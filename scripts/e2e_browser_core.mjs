#!/usr/bin/env node
// E2E for web/src/lib/private-fetch.js running on Node: the exact same module and
// WebCrypto the browser uses, with the fs storage adapter and a local range server.
// Covers bytes32 bootstrap, live rotation, resume, wrong key, no key, traversal, magnet#k.
import { createServer } from "node:http";
import { createReadStream, mkdirSync, writeFileSync, readFileSync, rmSync, readdirSync, statSync } from "node:fs";
import { join, dirname, relative } from "node:path";
import { execFileSync } from "node:child_process";
import { createHash, randomBytes } from "node:crypto";
import { fileURLToPath } from "node:url";
import { privateFetch } from "../web/src/lib/private-fetch.js";
import { nodeStorage } from "../web/src/lib/private-fetch-node.js";
import { encryptTree } from "./encrypt_share.mjs";
import { newKey, keyToB64url } from "./anna_crypto.mjs";

const ROOT = dirname(dirname(fileURLToPath(import.meta.url)));
const TMP = join(ROOT, ".e2e-browser-core-tmp");
rmSync(TMP, { recursive: true, force: true });
mkdirSync(TMP, { recursive: true });
const ok = (name) => console.log(`PASS ${name}`);
const fail = (name, detail) => { console.error(`FAIL ${name}: ${detail}`); process.exit(1); };

function sha256(p) { return createHash("sha256").update(readFileSync(p)).digest("hex"); }
function walk(dir, base = dir, out = []) {
  for (const name of readdirSync(dir).sort()) {
    const p = join(dir, name);
    if (statSync(p).isDirectory()) walk(p, base, out);
    else out.push({ rel: relative(base, p), sha: sha256(p) });
  }
  return out;
}
function makeTree(dir, spec) {
  for (const [rel, size] of spec) {
    const p = join(dir, rel);
    mkdirSync(dirname(p), { recursive: true });
    const chunk = randomBytes(1 << 20);
    const buf = Buffer.alloc(size);
    for (let o = 0; o < size; o += chunk.length) chunk.copy(buf, o, 0, Math.min(chunk.length, size - o));
    writeFileSync(p, buf);
  }
}

function createTorrent(path) {
  const py = `
import base64, json, sys
from anna_cli.torrent import create_torrent
c = create_torrent(sys.argv[1], private=True)
print(json.dumps({
  "infohash": c.info_hash.hex(), "name": c.name, "magnet": c.magnet,
  "torrent_b64": base64.b64encode(c.torrent).decode(),
}))`;
  const out = execFileSync("python3", ["-c", py, path], {
    env: { ...process.env, PYTHONPATH: join(ROOT, "cli", "src") },
    maxBuffer: 64 * 1024 * 1024,
  });
  return JSON.parse(out.toString());
}

function parseRange(header, size) {
  const match = /^bytes=(\d*)-(\d*)$/.exec((header ?? "").trim());
  if (!match) return null;
  const [, rawStart, rawEnd] = match;
  let start = rawStart === "" ? Math.max(0, size - Number(rawEnd)) : Number(rawStart);
  let end = rawEnd === "" ? size - 1 : Math.min(Number(rawEnd), size - 1);
  if (start >= size || start > end) return "invalid";
  return { start, end };
}
function startServer({ state, serveDir, torrent, dieAfter = Infinity, onDeath }) {
  const sockets = new Set();
  const files = torrent.fileList;
  let hits = 0;
  let dead = false;
  const kill = () => { if (dead) return; dead = true; for (const s of sockets) s.destroy(); server.close(); };
  const server = createServer((req, res) => {
    const url = new URL(req.url, "http://x");
    if (url.pathname === "/api/entries") {
      res.writeHead(200, { "content-type": "application/json" });
      return res.end(JSON.stringify({ entries: state.entries }));
    }
    if (!url.pathname.startsWith("/webseed/")) { res.writeHead(404); return res.end(); }
    res.setHeader("access-control-allow-origin", "*");
    if (++hits >= dieAfter) { onDeath?.(); queueMicrotask(kill); }
    const [, , hash, ...segments] = url.pathname.replace(/\/{2,}/g, "/").split("/");
    if (hash.toLowerCase() !== torrent.infohash) { res.writeHead(404); return res.end(); }
    const wanted = segments.map(decodeURIComponent).filter(Boolean).join("/");
    let file = files.find((f) => f.path === wanted);
    if (!file && files.length === 1) {
      const only = files[0];
      if (!wanted || wanted === only.name || wanted.endsWith("/" + only.name)) file = only;
    }
    if (!file && wanted) {
      file = files.find((f) => f.path === `${torrent.name}/${wanted}`)
        ?? files.find((f) => f.path.replace(`${torrent.name}/`, "") === wanted);
    }
    if (!file) { res.writeHead(404); return res.end(); }
    const abs = file.abs;
    const size = statSync(abs).size;
    const range = parseRange(req.headers.range, size);
    if (range === "invalid") { res.writeHead(416, { "content-range": `bytes */${size}` }); return res.end(); }
    if (range) {
      res.writeHead(206, {
        "content-range": `bytes ${range.start}-${range.end}/${size}`,
        "content-length": range.end - range.start + 1,
        "accept-ranges": "bytes",
      });
      return require_read_stream(res, abs, range);
    }
    res.writeHead(200, { "content-length": size, "accept-ranges": "bytes" });
    require_read_stream(res, abs, null);
  });
  server.on("connection", (s) => { sockets.add(s); s.on("close", () => sockets.delete(s)); });
  return new Promise((resolve) => server.listen(0, "127.0.0.1", () => resolve({
    kill, url: `http://127.0.0.1:${server.address().port}`,
  })));
}
function require_read_stream(res, abs, range) {
  const stream = range
    ? createReadStream(abs, { start: range.start, end: range.end })
    : createReadStream(abs);
  stream.pipe(res);
}

function entryFor(torrent, wsBase, keyB64) {
  const magnet = `${torrent.magnet}&ws=${encodeURIComponent(wsBase + "/webseed/" + torrent.infohash + "/")}` + (keyB64 ? `#k=${keyB64}` : "");
  const payload = { name: torrent.name, magnet, torrentData: torrent.torrent_b64 };
  return {
    infohash: "0x" + "0".repeat(24) + torrent.infohash,
    metadataCID: "data:application/json;base64," + Buffer.from(JSON.stringify(payload)).toString("base64"),
  };
}

const state = { entries: [] };

// ---- 1) encryption -> torrent -> bytes32 bootstrap -> rotation -> decrypt
const srcDir = join(TMP, "mi-carpeta");
makeTree(srcDir, [["a.bin", 300 * 1024], ["sub/b.bin", 1536 * 1024], ["c.txt", 700 * 1024]]);
const master = newKey();
const staging = join(TMP, "staging", "anna-deadbeef");
const { manifest } = encryptTree(srcDir, staging, master);
const torrent = createTorrent(staging);
torrent.fileList = readdirSync(staging).sort().map((blob) => ({
  path: `${torrent.name}/${blob}`,
  name: blob,
  length: statSync(join(staging, blob)).size,
  abs: join(staging, blob),
}));

const B = await startServer({ state, serveDir: staging, torrent });
const entry = entryFor(torrent, B.url, keyToB64url(master));
state.entries = [entry];
const estimatedPieces = Math.ceil(manifest.files.reduce((s, f) => s + f.length, 0) / 262144) + 1;
const events = [];
const A = await startServer({
  state, serveDir: staging, torrent,
  dieAfter: Math.max(2, Math.floor(estimatedPieces / 2)),
  onDeath: () => { state.entries = [entryFor(torrent, B.url, keyToB64url(master))]; },
});
state.entries = [entryFor(torrent, A.url, keyToB64url(master))];
const out1 = join(TMP, "out1");
const r1 = await privateFetch({
  source: torrent.infohash, index: B.url, key: keyToB64url(master),
  storage: nodeStorage(out1), pollMs: 300, onProgress: (e) => events.push(e),
});
if (!r1.decrypted) fail("bootstrap+rotation+decrypt", JSON.stringify(r1));
if (!events.some((e) => e.type === "webseed" && e.webseed.startsWith(B.url))) fail("rotation", JSON.stringify(events));
const got = walk(join(out1, "mi-carpeta")).map((f) => `${f.rel}:${f.sha}`).sort();
const want = walk(srcDir).map((f) => `${f.rel}:${f.sha}`).sort();
if (JSON.stringify(got) !== JSON.stringify(want)) fail("sha256 tree", JSON.stringify({ got, want }));
ok("browser core: bytes32 bootstrap + rotation + WebCrypto decrypt (multi-file, sha256 identical)");

// ---- 2) resume after a simulated crash
const out2 = join(TMP, "out2");
let calls = 0;
const crashingFetch = (url, init) => {
  if (url.includes("/webseed/") && ++calls > 12) return Promise.reject(new Error("simulated crash"));
  return fetch(url, init);
};
await privateFetch({
  source: torrent.infohash, index: B.url, key: keyToB64url(master),
  storage: nodeStorage(out2), pollMs: 20, fetchImpl: crashingFetch,
}).then(() => fail("resume", "the crashing run completed instead of failing")).catch(() => {});
const resumedEvents = [];
const r2 = await privateFetch({
  source: torrent.infohash, index: B.url, key: keyToB64url(master),
  storage: nodeStorage(out2), pollMs: 300, onProgress: (e) => resumedEvents.push(e),
});
const skipped = resumedEvents.find((e) => e.type === "resumed")?.skipped ?? 0;
if (!r2.decrypted || skipped <= 0) fail("resume", `decrypted=${r2.decrypted} skipped=${skipped}`);
if (JSON.stringify(walk(join(out2, "mi-carpeta")).map((f) => `${f.rel}:${f.sha}`).sort()) !== JSON.stringify(want)) fail("resume sha256", "");
ok(`browser core: resume after kill (${skipped} pieces skipped, sha256 identical)`);

// ---- 3) wrong key
await privateFetch({
  source: torrent.infohash, index: B.url, key: keyToB64url(newKey()),
  storage: nodeStorage(join(TMP, "out3")), pollMs: 300,
}).then(() => fail("wrong key", "was accepted")).catch((e) => {
  if (!/decrypt failed/.test(e.message)) fail("wrong key", e.message);
});
ok("browser core: wrong key rejected (GCM auth)");

// ---- 4) no key -> ciphertext only
const r4 = await privateFetch({
  source: torrent.infohash, index: B.url,
  storage: nodeStorage(join(TMP, "out4")), pollMs: 300,
});
if (!r4.encrypted || r4.decrypted) fail("no key", JSON.stringify(r4));
if (readdirSync(join(TMP, "out4"), { recursive: true }).some((n) => String(n).endsWith("c.txt"))) fail("no key", "plaintext leaked");
ok("browser core: no key -> ciphertext only");

// ---- 5) traversal guard
const evil = JSON.parse(execFileSync("python3", ["-c", `
import base64, hashlib, json
from anna_cli.bencode import encode
info = {b"name": b"evil", b"piece length": 16384, b"pieces": b"\\x00"*20,
        b"files": [{b"length": 10, b"path": [b"..", b"evil.bin"]}]}
ih = hashlib.sha1(encode(info)).hexdigest()
print(json.dumps({"infohash": ih, "b64": base64.b64encode(encode({b"info": info})).decode()}))`], {
  env: { ...process.env, PYTHONPATH: join(ROOT, "cli", "src") },
}).toString());
state.entries.push({
  infohash: "0x" + "0".repeat(24) + evil.infohash,
  metadataCID: "data:application/json;base64," + Buffer.from(JSON.stringify({
    name: "evil", magnet: `magnet:?xt=urn:btih:${evil.infohash}`, torrentData: evil.b64,
  })).toString("base64"),
});
await privateFetch({ source: evil.infohash, index: B.url, storage: nodeStorage(join(TMP, "out5")), pollMs: 300 })
  .then(() => fail("traversal", "was accepted"))
  .catch((e) => { if (!/unsafe path/.test(e.message)) fail("traversal", e.message); });
if (statSync(join(TMP, "evil.bin"), { throwIfNoEntry: false })) fail("traversal", "a file escaped the storage root");
ok("browser core: traversal guard");

// ---- 6) magnet#k capability link
const magnetK = `${torrent.magnet}&ws=${encodeURIComponent(B.url + "/webseed/" + torrent.infohash + "/")}#k=${keyToB64url(master)}`;
const r6 = await privateFetch({
  source: magnetK, index: B.url, storage: nodeStorage(join(TMP, "out6")), pollMs: 300,
});
if (!r6.decrypted) fail("magnet#k", JSON.stringify(r6));
ok("browser core: magnet#k= capability link");

A.kill(); B.kill();
rmSync(TMP, { recursive: true, force: true });
console.log("E2E_BROWSER_CORE_OK");
