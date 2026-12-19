#!/usr/bin/env node
// E2E for cross-restart resume: kill fetch_private mid-download, relaunch the
// same command and expect it to finish with an identical sha256 and to skip
// the verified pieces instead of downloading them again.
import { createServer } from "node:http";
import { createReadStream, mkdirSync, readFileSync, writeFileSync, rmSync } from "node:fs";
import { join, dirname } from "node:path";
import { spawn, execFileSync } from "node:child_process";
import { createHash, randomBytes } from "node:crypto";
import { fileURLToPath } from "node:url";

const ROOT = dirname(dirname(fileURLToPath(import.meta.url)));
const TMP = join(ROOT, ".e2e-resume-tmp");
rmSync(TMP, { recursive: true, force: true });
mkdirSync(TMP, { recursive: true });
const NODE = process.execPath;
const SIZE = Number(process.env.E2E_RESUME_MB ?? 20) * 1024 * 1024;
const KILL_AT = Number(process.env.E2E_RESUME_KILL_AT ?? 55);
const ok = (name) => console.log(`PASS ${name}`);
const fail = (name, detail) => { console.error(`FAIL ${name}: ${detail}`); process.exit(1); };
const sha256 = (buffer) => createHash("sha256").update(buffer).digest("hex");

const chunk = randomBytes(1 << 20);
const source = Buffer.alloc(SIZE);
for (let offset = 0; offset < SIZE; offset += chunk.length) {
  chunk.copy(source, offset, 0, Math.min(chunk.length, SIZE - offset));
}
const sourcePath = join(TMP, "payload.bin");
writeFileSync(sourcePath, source);

const server = createServer(async (req, res) => {
  await new Promise((resolve) => setTimeout(resolve, 50));
  const match = /^bytes=(\d+)-(\d+)$/.exec(req.headers.range ?? "");
  if (!match) {
    res.writeHead(200, { "content-length": SIZE, "accept-ranges": "bytes" });
    return createReadStream(sourcePath).pipe(res);
  }
  const start = Number(match[1]);
  const end = Math.min(Number(match[2]), SIZE - 1);
  res.writeHead(206, {
    "content-range": `bytes ${start}-${end}/${SIZE}`,
    "content-length": end - start + 1,
    "accept-ranges": "bytes",
  });
  createReadStream(sourcePath, { start, end }).pipe(res);
});
await new Promise((resolve) => server.listen(0, "127.0.0.1", resolve));
const origin = `http://127.0.0.1:${server.address().port}`;

const torrentPath = join(TMP, "payload.torrent");
execFileSync("python3", ["-c", `
import sys
from anna_cli.torrent import create_torrent
c = create_torrent(sys.argv[1], private=True, webseeds=[sys.argv[3]])
open(sys.argv[2], "wb").write(c.torrent)
`, sourcePath, torrentPath, origin], { env: { ...process.env, PYTHONPATH: join(ROOT, "cli", "src") } });

const outDir = join(TMP, "out");
const args = [torrentPath, outDir];

function runClient(onData) {
  return new Promise((resolve) => {
    const child = spawn(NODE, [join(ROOT, "scripts", "fetch_private.mjs"), ...args], { cwd: TMP });
    let out = "";
    let err = "";
    child.stdout.on("data", (data) => {
      out += data;
      onData?.(data.toString(), child);
    });
    child.stderr.on("data", (data) => { err += data; });
    child.on("exit", (code, signal) => resolve({ code, signal, out, err }));
  });
}

const first = await runClient((text, child) => {
  const percents = [...text.matchAll(/(\d{1,3}\.\d)%/g)];
  if (percents.length && Number(percents.at(-1)[1]) >= KILL_AT) child.kill("SIGKILL");
});
if (first.code === 0) fail("kill mid-download", "the first run finished before it could be killed");
if (!/pieces/.test(first.out)) fail("kill mid-download", `no progress before the kill: ${first.out}${first.err}`);

const second = await runClient();
if (second.code !== 0) fail("resumed run", second.err || second.out);
const skipped = Number((second.out.match(/resumed: (\d+) pieces skipped/) ?? [])[1] ?? 0);
if (skipped <= 0) fail("resume log", `expected "resumed: X pieces skipped" with X > 0, got: ${second.out}`);
if (sha256(source) !== sha256(readFileSync(join(outDir, "payload.bin")))) fail("sha256", "download differs from the source");
ok(`resume after SIGKILL: ${skipped} pieces skipped, sha256 identical`);


server.close();
rmSync(TMP, { recursive: true, force: true });
console.log("E2E_RESUME_OK");
