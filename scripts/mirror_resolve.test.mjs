// Candidate ordering for IPFS mirrors plus one end-to-end failover to a mirror.
import { test } from "node:test";
import assert from "node:assert/strict";
import { spawn } from "node:child_process";
import { createServer } from "node:http";
import { mkdtempSync, writeFileSync, readFileSync, rmSync, statSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, dirname } from "node:path";
import { createHash, randomBytes } from "node:crypto";
import { execFileSync } from "node:child_process";
import { fileURLToPath } from "node:url";
import { normalizeWebseed, resolveCandidates } from "./mirror_resolve.mjs";

const ROOT = dirname(fileURLToPath(import.meta.url));

test("orders url-list, --webseed extras and mirror gateways", () => {
  const list = resolveCandidates({
    webseed: "http://a/webseed/h/",
    extraWebseeds: ["http://b/webseed/h"],
    ipfsGateways: ["https://gw1", "https://gw2/"],
    mirrors: [{ kind: "ipfs", cid: "bafyX" }, { kind: "arweave", cid: "ignored" }],
  });
  assert.deepEqual(list.map((candidate) => candidate.url), [
    "http://a/webseed/h/",
    "http://b/webseed/h/",
    "https://gw1/ipfs/bafyX/",
    "https://gw2/ipfs/bafyX/",
  ]);
  assert.equal(list[2].mirror, "ipfs://bafyX");
  assert.equal(list[0].mirror, undefined);
});

test("ignores empty bases and malformed mirrors", () => {
  assert.deepEqual(resolveCandidates({ webseed: "", extraWebseeds: [], ipfsGateways: ["https://gw"], mirrors: [{ kind: "ipfs" }] }), []);
  assert.deepEqual(resolveCandidates({}), []);
});

test("normalizes bare origins without mangling", () => {
  assert.equal(normalizeWebseed("http://127.0.0.1:1234"), "http://127.0.0.1:1234/");
  assert.equal(normalizeWebseed("https://host/webseed/h/file.bin"), "https://host/webseed/h/");
  assert.equal(normalizeWebseed("https://host/webseed/h"), "https://host/webseed/h/");
});

test("fetch_private fails over from a dead webseed to an ipfs mirror", async () => {
  const tmp = mkdtempSync(join(tmpdir(), "anna-mirror-"));
  const payload = randomBytes(400 * 1024);
  writeFileSync(join(tmp, "payload.bin"), payload);
  const expected = createHash("sha256").update(payload).digest("hex");
  const meta = JSON.parse(execFileSync("python3", ["-c", `
import base64, json, sys
from anna_cli.torrent import create_torrent
c = create_torrent(sys.argv[1], private=True)
print(json.dumps({"infohash": c.info_hash.hex(), "magnet": c.magnet,
                  "torrent_b64": base64.b64encode(c.torrent).decode()}))`, join(tmp, "payload.bin")], {
    env: { ...process.env, PYTHONPATH: join(ROOT, "..", "cli", "src") },
    maxBuffer: 64 * 1024 * 1024,
  }).toString());

  const size = payload.length;
  const mirror = createServer((req, res) => {
    const url = new URL(req.url, "http://x");
    if (!url.pathname.startsWith("/ipfs/bafytest/")) { res.writeHead(404); return res.end(); }
    const match = /^bytes=(\d+)-(\d+)$/.exec(req.headers.range ?? "");
    const [start, end] = match ? [Number(match[1]), Math.min(Number(match[2]), size - 1)] : [0, size - 1];
    res.writeHead(match ? 206 : 200, {
      "content-length": String(end - start + 1),
      "content-range": `bytes ${start}-${end}/${size}`,
      ...(match ? {} : { "accept-ranges": "bytes" }),
    });
    res.end(payload.subarray(start, end + 1));
  });
  await new Promise((resolve) => mirror.listen(0, "127.0.0.1", resolve));
  const mirrorUrl = `http://127.0.0.1:${mirror.address().port}`;

  const deadPort = await new Promise((resolve) => {
    const probe = createServer();
    probe.listen(0, "127.0.0.1", () => { const { port } = probe.address(); probe.close(() => resolve(port)); });
  });
  const deadWs = `http://127.0.0.1:${deadPort}/webseed/${meta.infohash}/`;
  const index = createServer((req, res) => {
    const entry = {
      infohash: "0x" + "0".repeat(24) + meta.infohash,
      metadataCID: "data:application/json;base64," + Buffer.from(JSON.stringify({
        name: "payload.bin",
        magnet: `${meta.magnet}&ws=${encodeURIComponent(deadWs)}`,
        torrentData: meta.torrent_b64,
        mirrors: [{ kind: "ipfs", cid: "bafytest" }],
      })).toString("base64"),
    };
    res.writeHead(200, { "content-type": "application/json" });
    res.end(JSON.stringify({ entries: [entry] }));
  });
  await new Promise((resolve) => index.listen(0, "127.0.0.1", resolve));
  const indexPath = `http://127.0.0.1:${index.address().port}`;

  try {
    const out = join(tmp, "out");
    const child = spawn(process.execPath, [
      join(ROOT, "fetch_private.mjs"), meta.infohash, out,
      "--index", indexPath, "--ipfs-gateway", mirrorUrl, "--poll-ms", "50",
    ]);
    let log = "";
    child.stdout.on("data", (data) => { log += data; });
    child.stderr.on("data", (data) => { log += data; });
    const code = await new Promise((resolve) => child.on("close", resolve));
    assert.equal(code, 0, log);
    assert.match(log, /mirror: ipfs:\/\/bafytest via/);
    assert.equal(createHash("sha256").update(readFileSync(join(out, "payload.bin"))).digest("hex"), expected);
    assert.equal(statSync(join(out, "payload.bin")).size, size);
  } finally {
    mirror.close();
    index.close();
    rmSync(tmp, { recursive: true, force: true });
  }
});
