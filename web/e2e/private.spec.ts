import { test, expect } from "@playwright/test";
import { createServer } from "node:http";
import { createReadStream, mkdtempSync, writeFileSync, readdirSync, statSync, rmSync } from "node:fs";
import { join, dirname } from "node:path";
import { tmpdir } from "node:os";
import { execFileSync } from "node:child_process";
import { randomBytes, createHash } from "node:crypto";
import { fileURLToPath } from "node:url";
import { encryptTree } from "../../scripts/encrypt_share.mjs";
import { newKey, keyToB64url } from "../../scripts/anna_crypto.mjs";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..", "..");

function parseRange(header: string | undefined, size: number) {
  const match = /^bytes=(\d*)-(\d*)$/.exec((header ?? "").trim());
  if (!match) return null;
  const [, rawStart, rawEnd] = match;
  const start = rawStart === "" ? Math.max(0, size - Number(rawEnd)) : Number(rawStart);
  const end = rawEnd === "" ? size - 1 : Math.min(Number(rawEnd), size - 1);
  if (start >= size || start > end) return "invalid" as const;
  return { start, end };
}

test("private panel downloads, rotates and decrypts over the webseed", async ({ page }) => {
  const tmp = mkdtempSync(join(tmpdir(), "anna-pw-"));
  const srcDir = join(tmp, "mi-carpeta");
  const payload = randomBytes(300 * 1024);
  execFileSync("mkdir", ["-p", srcDir]);
  writeFileSync(join(srcDir, "payload.bin"), payload);
  const expectedSha = createHash("sha256").update(payload).digest("hex");

  const master = newKey();
  const staging = join(tmp, "staging", "anna-1234abcd");
  const { manifest } = encryptTree(srcDir, staging, master);

  const torrent = JSON.parse(execFileSync("python3", ["-c", `
import base64, json, sys
from anna_cli.torrent import create_torrent
c = create_torrent(sys.argv[1], private=True)
print(json.dumps({"infohash": c.info_hash.hex(), "name": c.name, "magnet": c.magnet,
                  "torrent_b64": base64.b64encode(c.torrent).decode()}))`, staging], {
    env: { ...process.env, PYTHONPATH: join(ROOT, "cli", "src") },
    maxBuffer: 64 * 1024 * 1024,
  }).toString());

  const entries = readdirSync(staging).sort().map((blob) => ({
    path: `${torrent.name}/${blob}`,
    name: blob,
    abs: join(staging, blob),
  }));
  const state = { entries: [] as unknown[] };
  let url = "";
  const server = createServer((req, res) => {
    const requestUrl = new URL(req.url ?? "/", "http://x");
    res.setHeader("access-control-allow-origin", "*");
    res.setHeader("access-control-expose-headers", "accept-ranges, content-range, content-length");
    if (req.method === "OPTIONS") {
      res.writeHead(204, {
        "access-control-allow-methods": "GET, HEAD, OPTIONS",
        "access-control-allow-headers": "range",
      });
      return res.end();
    }
    if (requestUrl.pathname === "/api/entries") {
      res.writeHead(200, { "content-type": "application/json" });
      return res.end(JSON.stringify(state));
    }
    if (!requestUrl.pathname.startsWith("/webseed/")) { res.writeHead(404); return res.end(); }
    const [, , hash, ...segments] = requestUrl.pathname.replace(/\/{2,}/g, "/").split("/");
    if (hash.toLowerCase() !== torrent.infohash) { res.writeHead(404); return res.end(); }
    const wanted = segments.map(decodeURIComponent).filter(Boolean).join("/");
    const file = entries.find((entry) => entry.path === wanted)
      ?? entries.find((entry) => entry.path === `${torrent.name}/${wanted}`);
    if (!file) { res.writeHead(404); return res.end(); }
    const size = statSync(file.abs).size;
    const range = parseRange(req.headers.range, size);
    if (range === "invalid") { res.writeHead(416, { "content-range": `bytes */${size}` }); return res.end(); }
    if (range) {
      res.writeHead(206, {
        "content-range": `bytes ${range.start}-${range.end}/${size}`,
        "content-length": range.end - range.start + 1,
        "accept-ranges": "bytes",
        "access-control-allow-origin": "*",
      });
      return createReadStream(file.abs, { start: range.start, end: range.end }).pipe(res);
    }
    res.writeHead(200, { "content-length": size, "access-ranges": "bytes", "access-control-allow-origin": "*" });
    createReadStream(file.abs).pipe(res);
  });
  await new Promise<void>((resolve) => server.listen(0, "127.0.0.1", resolve));
  url = `http://127.0.0.1:${(server.address() as { port: number }).port}`;
  state.entries = [{
    infohash: "0x" + "0".repeat(24) + torrent.infohash,
    metadataCID: "data:application/json;base64," + Buffer.from(JSON.stringify({
      name: torrent.name,
      magnet: `${torrent.magnet}&ws=${encodeURIComponent(url + "/webseed/" + torrent.infohash + "/")}`,
      torrentData: torrent.torrent_b64,
    })).toString("base64"),
  }];

  try {
    await page.goto("/");
    await page.getByRole("button", { name: "Private", exact: true }).click();
    await page.getByPlaceholder(/^magnet:/).fill(torrent.infohash);
    await page.getByPlaceholder(/^index URL/).fill(url);
    await page.getByPlaceholder(/^capability key/).fill(keyToB64url(master));
    await page.getByRole("button", { name: /fetch/i }).click();
    await expect(page.locator(".log")).toContainText("download complete", { timeout: 120_000 });
    await expect(page.locator(".log")).toContainText("decrypted");

    const files = await page.evaluate(async () => {
      const root = await navigator.storage.getDirectory();
      const found: string[] = [];
      const walk = async (dir: FileSystemDirectoryHandle, prefix: string) => {
        for await (const [name, handle] of (dir as unknown as AsyncIterable<[string, FileSystemHandle]>)) {
          if (handle.kind === "directory") await walk(handle as FileSystemDirectoryHandle, prefix + name + "/");
          else {
            const bytes = new Uint8Array(await (await (handle as FileSystemFileHandle).getFile()).arrayBuffer());
            const hex = [...new Uint8Array(await crypto.subtle.digest("SHA-256", bytes))].map((b) => b.toString(16).padStart(2, "0")).join("");
            found.push(prefix + name + ":" + hex);
          }
        }
      };
      await walk(root, "");
      return found;
    });
    expect(files.map((entry) => entry.split("/").slice(1).join("/"))).toEqual([`mi-carpeta/payload.bin:${expectedSha}`]);
    expect(manifest.files.length).toBe(1);
  } finally {
    server.close();
    rmSync(tmp, { recursive: true, force: true });
  }
});
