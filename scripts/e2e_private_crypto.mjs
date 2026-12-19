#!/usr/bin/env node
// E2E for anna private mode: bytes32 bootstrap, live rotation, capability crypto,
// traversal guard, streaming RAM bound. Zero npm deps; uses the real anna Python
// torrent creator (cli/src) and mirrors anna_daemon.mjs's webseed serving logic.
import { createServer } from "node:http";
import { createReadStream, mkdirSync, writeFileSync, readFileSync, rmSync, readdirSync, statSync } from "node:fs";
import { join, dirname, relative } from "node:path";
import { spawn, execFileSync } from "node:child_process";
import { createHash, randomBytes } from "node:crypto";
import { fileURLToPath } from "node:url";
import { encryptTree } from "./encrypt_share.mjs";
import { newKey, keyToB64url } from "./anna_crypto.mjs";

const ROOT = dirname(dirname(fileURLToPath(import.meta.url)));
const SCRIPTS = join(ROOT, "scripts");
const TMP = join(ROOT, ".e2e-crypto-tmp");
rmSync(TMP, { recursive: true, force: true });
mkdirSync(TMP, { recursive: true });
const NODE = process.execPath;
const ok = (name) => console.log(`PASS ${name}`);
const fail = (name, detail) => { console.error(`FAIL ${name}: ${detail}`); process.exit(1); };

function sha256(p) { return createHash("sha256").update(readFileSync(p)).digest("hex"); }
function walk(dir, base = dir, out = []) {
  for (const n of readdirSync(dir).sort()) {
    const p = join(dir, n);
    if (statSync(p).isDirectory()) walk(p, base, out);
    else out.push({ rel: relative(base, p), sha: sha256(p), size: statSync(p).size });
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

function createTorrent(path, { privateFlag = true } = {}) {
  const py = `
import json, sys
from anna_cli.torrent import create_torrent
c = create_torrent(sys.argv[1], private=${privateFlag ? "True" : "False"})
print(json.dumps({
  "infohash": c.info_hash.hex(), "name": c.name, "magnet": c.magnet,
  "torrent_b64": __import__("base64").b64encode(c.torrent).decode(),
  "files": [{"path": "/".join(f.path), "length": f.length} for f in c.files],
}))`;
  const out = execFileSync("python3", ["-c", py, path], {
    env: { ...process.env, PYTHONPATH: join(ROOT, "cli", "src") },
    maxBuffer: 64 * 1024 * 1024,
  });
  return JSON.parse(out.toString());
}

function parseRange(header, size) {
  if (!header) return null;
  const match = /^bytes=(\d*)-(\d*)$/.exec(header.trim());
  if (!match) return null;
  const [, rawStart, rawEnd] = match;
  if (rawStart === "" && rawEnd === "") return "invalid";
  let start, end;
  if (rawStart === "") {
    const suffix = Number(rawEnd);
    if (suffix === 0) return "invalid";
    start = Math.max(0, size - suffix); end = size - 1;
  } else {
    start = Number(rawStart);
    end = rawEnd === "" ? size - 1 : Math.min(Number(rawEnd), size - 1);
  }
  if (start >= size || start > end) return "invalid";
  return { start, end };
}
function serveFile(req, res, abs, size) {
  const headers = { "accept-ranges": "bytes", "content-type": "application/octet-stream" };
  const range = parseRange(req.headers.range, size);
  if (range === "invalid") { res.writeHead(416, { ...headers, "content-range": `bytes */${size}` }); return res.end(); }
  if (range) {
    headers["content-range"] = `bytes ${range.start}-${range.end}/${size}`;
    headers["content-length"] = String(range.end - range.start + 1);
    res.writeHead(206, headers);
    return createReadStream(abs, { start: range.start, end: range.end }).pipe(res);
  }
  headers["content-length"] = String(size);
  res.writeHead(200, headers);
  createReadStream(abs).pipe(res);
}
function startServer({ state, serveDir, torrent, dieAfter = Infinity, onDeath }) {
  const sockets = new Set();
  let hits = 0;
  const multi = torrent.files.length > 1 || torrent.multi;
  const list = torrent.files.map((f) => ({
    path: multi ? `${torrent.name}/${f.path}` : f.path,
    name: f.path.split("/").pop(),
    length: f.length,
    abs: join(serveDir, f.path),
  }));
  let dead = false;
  const kill = () => { if (dead) return; dead = true; for (const s of sockets) s.destroy(); server.close(); };
  const server = createServer((req, res) => {
    const url = new URL(req.url, "http://x");
    if (url.pathname === "/api/entries") {
      res.writeHead(200, { "content-type": "application/json" });
      return res.end(JSON.stringify({ entries: state.entries }));
    }
    const norm = url.pathname.replace(/\/{2,}/g, "/");
    if (norm.startsWith("/webseed/")) {
      res.setHeader("access-control-allow-origin", "*");
      if (req.method !== "GET" && req.method !== "HEAD") { res.writeHead(405); return res.end(); }
      if (++hits >= dieAfter) { onDeath?.(); queueMicrotask(() => kill()); }
      const [, , hash, ...segments] = norm.split("/");
      if (hash.toLowerCase() !== torrent.infohash) { res.writeHead(404); return res.end("not found"); }
      const wanted = segments.map(decodeURIComponent).filter(Boolean).join("/");
      let file = list.find((e) => e.path === wanted);
      if (!file && list.length === 1) {
        const only = list[0];
        if (!wanted || wanted === only.name || wanted.endsWith("/" + only.name)) file = only;
      }
      if (!file && wanted) {
        file = list.find((e) => e.path === `${torrent.name}/${wanted}`)
          ?? list.find((e) => e.path.replace(`${torrent.name}/`, "") === wanted);
      }
      if (!file) { res.writeHead(404); return res.end("not found"); }
      if (req.method === "HEAD") { res.writeHead(200, { "accept-ranges": "bytes", "content-length": String(file.length) }); return res.end(); }
      return serveFile(req, res, file.abs, file.length);
    }
    res.writeHead(404); res.end("not found");
  });
  server.on("connection", (s) => { sockets.add(s); s.on("close", () => sockets.delete(s)); });
  return new Promise((resolve) => server.listen(0, "127.0.0.1", () => resolve({ server, port: server.address().port, kill, url: `http://127.0.0.1:${server.address().port}` })));
}

function makeEntry(torrent, webseedUrl, keyB64) {
  const magnet = `${torrent.magnet}&ws=${encodeURIComponent(webseedUrl + "/webseed/" + torrent.infohash + "/")}` + (keyB64 ? `#k=${keyB64}` : "");
  const payload = { name: torrent.name, magnet, torrentData: torrent.torrent_b64 };
  const cid = "data:application/json;base64," + Buffer.from(JSON.stringify(payload)).toString("base64");
  return { infohash: "0x" + "0".repeat(24) + torrent.infohash, metadataCID: cid, withdrawn: false };
}
function setWs(entry, url, torrent) {
  const p = JSON.parse(Buffer.from(entry.metadataCID.split(",")[1], "base64").toString());
  p.magnet = p.magnet.replace(/ws=[^&#]*/, `ws=${encodeURIComponent(url + "/webseed/" + torrent.infohash + "/")}`);
  entry.metadataCID = "data:application/json;base64," + Buffer.from(JSON.stringify(p)).toString("base64");
}

function runClient(args, { timeoutMs = 90000 } = {}) {
  return new Promise((resolve) => {
    const child = spawn(NODE, [join(SCRIPTS, "fetch_private.mjs"), ...args], { cwd: TMP });
    let out = "", err = "";
    child.stdout.on("data", (d) => { out += d; });
    child.stderr.on("data", (d) => { err += d; });
    const t = setTimeout(() => child.kill("SIGKILL"), timeoutMs);
    child.on("exit", (code) => { clearTimeout(t); resolve({ code, out, err }); });
  });
}

const state = { entries: [] };

// 1) multi-file: encrypt -> torrent -> bytes32 bootstrap -> rotate A->B -> decrypt
const srcDir = join(TMP, "mi-carpeta");
makeTree(srcDir, [["a.bin", 300 * 1024], ["sub/b.bin", 1536 * 1024], ["c.txt", 700 * 1024]]);
const master = newKey();
const staging = join(TMP, "staging-multi", "anna-deadbeef");
const { manifest } = encryptTree(srcDir, staging, master);
const t1 = createTorrent(staging);
t1.multi = true;
const B = await startServer({ state, serveDir: staging, torrent: t1 });
const entry = makeEntry(t1, B.url, keyToB64url(master));
state.entries = [entry];
const totalPieces = Math.ceil(manifest.files.reduce((s, f) => s + f.length, 0) / 262144) + 1;
const A = await startServer({
  state, serveDir: staging, torrent: t1,
  dieAfter: Math.max(2, Math.floor(totalPieces / 2)),
  onDeath: () => { setWs(state.entries[0], B.url, t1); console.log("  [A died, index -> B]"); },
});
setWs(entry, A.url, t1);
const out1 = join(TMP, "out1");
const r1 = await runClient([t1.infohash, out1, "--index", B.url, "--poll-ms", "300", "--key", keyToB64url(master)]);
if (r1.code !== 0) fail("bootstrap+rotation+decrypt", r1.err || r1.out);
if (!r1.out.includes(`webseed: ${B.url}`)) fail("rotation log", r1.out);
const got = walk(join(out1, "mi-carpeta")).map((f) => `${f.rel}:${f.sha}`).sort();
const want = walk(srcDir).map((f) => `${f.rel}:${f.sha}`).sort();
if (JSON.stringify(got) !== JSON.stringify(want)) fail("sha256 tree", JSON.stringify({ got, want }));
if (readdirSync(out1).some((n) => n.startsWith("anna-") || n.endsWith(".bin") || n === "m.anna")) fail("blob cleanup", readdirSync(out1).join(","));
ok("T10b bytes32 bootstrap + T7 rotation + T11 decrypt (multi-file, sha256 identical)");

// 2) wrong key
const r2 = await runClient([t1.infohash, join(TMP, "out2"), "--index", B.url, "--key", keyToB64url(newKey())]);
if (r2.code === 0 || !/decrypt failed/.test(r2.err)) fail("wrong key rejected", `code=${r2.code} err=${r2.err}`);
ok("T11 wrong key rejected (GCM auth), no plaintext");

// 3) no key -> ciphertext only
const r3 = await runClient([t1.infohash, join(TMP, "out3"), "--index", B.url]);
if (r3.code !== 0 || !r3.out.includes("encrypted share")) fail("no-key mode", r3.err || r3.out);
if (walk(join(TMP, "out3")).some((f) => f.rel.endsWith("c.txt"))) fail("no-key leaked plaintext", "");
ok("T11 no key: blobs only, nothing decrypted");

// 4) traversal torrent
const pyEvil = `
import base64, json, hashlib
from anna_cli.bencode import encode
info = {b"name": b"evil", b"piece length": 16384, b"pieces": b"\\x00"*20,
        b"files": [{b"length": 10, b"path": [b"..", b"evil.bin"]}]}
meta = {b"info": info}
ih = hashlib.sha1(encode(info)).hexdigest()
print(json.dumps({"infohash": ih, "b64": base64.b64encode(encode(meta)).decode()}))`;
const evil = JSON.parse(execFileSync("python3", ["-c", pyEvil], { env: { ...process.env, PYTHONPATH: join(ROOT, "cli", "src") } }).toString());
state.entries.push({
  infohash: "0x" + "0".repeat(24) + evil.infohash,
  metadataCID: "data:application/json;base64," + Buffer.from(JSON.stringify({ name: "evil", magnet: `magnet:?xt=urn:btih:${evil.infohash}`, torrentData: evil.b64 })).toString("base64"),
});
const r4 = await runClient([evil.infohash, join(TMP, "out4"), "--index", B.url]);
if (r4.code === 0 || !/unsafe path/.test(r4.err)) fail("traversal guard", `code=${r4.code} err=${r4.err}`);
ok("T10 traversal guard (../evil.bin rejected before any write)");

// 5) magnet with #k fragment, single-file content
const srcFile = join(TMP, "solo.bin");
makeTree(TMP, [["solo.bin", 1200 * 1024]]);
const master2 = newKey();
const staging2 = join(TMP, "staging-solo", "anna-cafe1234");
encryptTree(srcFile, staging2, master2);
const t2 = createTorrent(staging2);
t2.multi = true;
const C = await startServer({ state, serveDir: staging2, torrent: t2 });
state.entries.push(makeEntry(t2, C.url, keyToB64url(master2)));
const magnetArg = `magnet:?xt=urn:btih:${t2.infohash}&ws=${encodeURIComponent(C.url + "/webseed/" + t2.infohash + "/")}#k=${keyToB64url(master2)}`;
const r5 = await runClient([magnetArg, join(TMP, "out5"), "--index", B.url]);
if (r5.code !== 0) fail("magnet#k bootstrap", r5.err || r5.out);
if (sha256(join(TMP, "out5", "solo.bin", "solo.bin")) !== sha256(srcFile)) fail("magnet#k sha256", "");
ok("T11 magnet#k= as capability link (fragment never sent to server)");

// 6) RAM bound: big file through pwrite + streaming decrypt (E2E_BIG_MB, default 64)
const BIG_MB = Number(process.env.E2E_BIG_MB ?? 64);
const bigDir = join(TMP, "big");
makeTree(bigDir, [["big.bin", BIG_MB * 1024 * 1024]]);
const master3 = newKey();
const staging3 = join(TMP, "staging-big", "anna-big00000");
encryptTree(join(bigDir, "big.bin"), staging3, master3);
const t3 = createTorrent(staging3);
t3.multi = true;
const D = await startServer({ state, serveDir: staging3, torrent: t3 });
state.entries.push(makeEntry(t3, D.url, keyToB64url(master3)));
const r6 = await runClient([t3.infohash, join(TMP, "out6"), "--index", B.url, "--key", keyToB64url(master3)]);
if (r6.code !== 0) fail("big download", r6.err || r6.out);
const rss = Number((r6.out.match(/rss (\d+)MB/) ?? [])[1] ?? 9999);
const rssLimit = Number(process.env.E2E_RSS_LIMIT ?? 180);
if (rss > rssLimit) fail("T12 RAM bound", `rss=${rss}MB for ${BIG_MB}MB file (limit ${rssLimit})`);
if (sha256(join(TMP, "out6", "big.bin", "big.bin")) !== sha256(join(bigDir, "big.bin"))) fail("big sha256", "");
ok(`T12 streaming pwrite + decrypt: ${BIG_MB}MB with rss ${rss}MB`);

A.kill(); B.kill(); C.kill(); D.kill();
rmSync(TMP, { recursive: true, force: true });
console.log("E2E_PRIVATE_CRYPTO_OK");
