#!/usr/bin/env node
// anna private-mode downloader: verified HTTP pieces, live webseed rotation,
// capability decryption (#k=), streaming pwrite reassembly. Zero deps.
import { createHash } from "node:crypto";
import {
  openSync, closeSync, writeSync, fsyncSync, ftruncateSync, mkdirSync,
  readFileSync, renameSync, rmSync, rmdirSync, statSync,
} from "node:fs";
import { dirname, join } from "node:path";
import { decryptFile, keyFromB64url } from "./anna_crypto.mjs";

function decode(input) {
  const buffer = Buffer.isBuffer(input) ? input : Buffer.from(input);
  let offset = 0;
  function value() {
    const marker = buffer[offset];
    if (marker === 0x69) {
      const end = buffer.indexOf(0x65, offset);
      const number = Number(buffer.subarray(offset + 1, end).toString());
      offset = end + 1;
      return number;
    }
    if (marker === 0x6c) {
      offset++;
      const list = [];
      while (buffer[offset] !== 0x65) list.push(value());
      offset++;
      return list;
    }
    if (marker === 0x64) {
      offset++;
      const dict = {};
      while (buffer[offset] !== 0x65) {
        const key = value().toString("latin1");
        dict[key] = value();
      }
      offset++;
      return dict;
    }
    const colon = buffer.indexOf(0x3a, offset);
    const length = Number(buffer.subarray(offset, colon).toString());
    const start = colon + 1;
    offset = start + length;
    return buffer.subarray(start, offset);
  }
  return value();
}

function encodeInfo(node) {
  if (Buffer.isBuffer(node)) return Buffer.concat([Buffer.from(`${node.length}:`), node]);
  if (typeof node === "number") return Buffer.from(`i${node}e`);
  if (Array.isArray(node)) return Buffer.concat([Buffer.from("l"), ...node.map(encodeInfo), Buffer.from("e")]);
  const keys = Object.keys(node).sort();
  return Buffer.concat([
    Buffer.from("d"),
    ...keys.flatMap((key) => [Buffer.from(`${Buffer.byteLength(key)}:${key}`), encodeInfo(node[key])]),
    Buffer.from("e"),
  ]);
}

// registry stores bytes32; v1 infohashes are zero-padded to 32 bytes. Canonicalize both sides.
function canon(value) {
  let h = String(value ?? "").replace(/^0x/i, "").toLowerCase();
  if (h.length === 40) h = "0".repeat(24) + h;
  if (!/^[0-9a-f]{64}$/.test(h)) throw new Error(`bad infohash: ${value}`);
  return h;
}

function safePath(components) {
  const parts = components.map((part) => part.toString());
  for (const part of parts) {
    if (part === "" || part === "." || part === ".." || /[/\\\0]/.test(part)) {
      throw new Error(`unsafe path in torrent: ${parts.join("/")}`);
    }
  }
  return parts.join("/");
}

const args = process.argv.slice(2);
let index = process.env.ANNA_GATEWAY_URL ?? "";
let pollMs = 5000;
let keyB64 = "";
const positional = [];
for (let i = 0; i < args.length; i++) {
  if (args[i] === "--index") index = args[++i];
  else if (args[i] === "--poll-ms") pollMs = Number(args[++i]);
  else if (args[i] === "--key") keyB64 = args[++i];
  else positional.push(args[i]);
}
let [source, outDir = "downloads"] = positional;
if (!source) {
  console.error("usage: fetch_private.mjs <file.torrent|infohash|magnet:...#k=KEY> [dir] [--index URL] [--key B64URL] [--poll-ms 5000]");
  process.exit(1);
}

let requestedHash = "";
let magnetWebseed = "";
if (source.startsWith("magnet:")) {
  const [query, fragment = ""] = source.split("#");
  const params = new URLSearchParams(query.split("?")[1] ?? "");
  const xt = params.get("xt") ?? "";
  if (!xt.startsWith("urn:btih:")) throw new Error("magnet needs xt=urn:btih:<40 hex>");
  requestedHash = canon(xt.slice("urn:btih:".length));
  magnetWebseed = params.get("ws") ?? "";
  const k = new URLSearchParams(fragment).get("k");
  if (k && !keyB64) keyB64 = k;
} else if (/^(0x)?([0-9a-f]{40}|[0-9a-f]{64})$/i.test(source)) {
  requestedHash = canon(source);
}

async function entryFromIndex(hashCanon) {
  if (!index) throw new Error("an infohash or magnet source needs --index");
  const response = await fetch(index.replace(/\/$/, "") + "/api/entries");
  const data = await response.json();
  return data.entries.find((item) => canon(item.infohash) === hashCanon);
}
function payloadOf(entry) {
  const metadata = entry?.metadataCID ?? "";
  if (!metadata.startsWith("data:application/json;base64,")) return null;
  return JSON.parse(Buffer.from(metadata.split(",", 2)[1], "base64").toString());
}

const metainfoBytes = requestedHash
  ? await (async () => {
      const entry = await entryFromIndex(requestedHash);
      if (!entry) throw new Error(`infohash ${requestedHash} is not in the index`);
      const payload = payloadOf(entry);
      if (!payload?.torrentData) throw new Error(`entry ${requestedHash} metadata has no torrentData`);
      return Buffer.from(payload.torrentData, "base64");
    })()
  : readFileSync(source);

const metainfo = decode(metainfoBytes);
const info = metainfo.info;
const pieceLength = info["piece length"];
const totalLength = info.length ?? info.files.reduce((sum, file) => sum + file.length, 0);
const hashes = [];
for (let offset = 0; offset + 20 <= info.pieces.length; offset += 20) {
  hashes.push(info.pieces.subarray(offset, offset + 20).toString("hex"));
}
const piecesCount = hashes.length;
const infoHash = createHash("sha1").update(encodeInfo(info)).digest("hex");
if (requestedHash && canon(infoHash) !== requestedHash) {
  throw new Error(`torrent from the index hashes to ${infoHash}, expected ${requestedHash}`);
}

const files = info.files
  ? info.files.map((file) => ({ length: file.length, path: safePath(file.path) }))
  : [{ length: info.length, path: safePath([info.name]) }];
let streamOffset = 0;
for (const file of files) {
  file.offset = streamOffset;
  streamOffset += file.length;
}

function normalizeWebseed(url) {
  try {
    const parsed = new URL(url);
    if (!parsed.pathname.endsWith("/")) {
      const last = parsed.pathname.split("/").pop() ?? "";
      parsed.pathname = last.includes(".")
        ? parsed.pathname.replace(/\/[^/]*$/, "/")
        : parsed.pathname + "/";
    }
    return parsed.toString();
  } catch {
    return url;
  }
}

let webseed = "";
const urlList = metainfo["url-list"];
if (urlList) {
  const first = Array.isArray(urlList) ? urlList[0] : urlList;
  webseed = first.toString();
}
if (magnetWebseed) webseed = magnetWebseed;
if (webseed) webseed = normalizeWebseed(webseed);

async function refreshIndex() {
  if (!index) return;
  try {
    const payload = payloadOf(await entryFromIndex(canon(infoHash)));
    if (!payload?.magnet) return;
    const ws = new URLSearchParams(payload.magnet.split("#")[0].split("?")[1]).get("ws");
    const next = ws ? normalizeWebseed(ws) : "";
    if (next && next !== webseed) {
      webseed = next;
      console.log(`\nwebseed: ${webseed}`);
    }
  } catch {}
}

function fileUrl(file) {
  if (files.length === 1) {
    return webseed.replace(/\/$/, "") + "/" + encodeURIComponent(file.path);
  }
  return webseed + file.path.split("/").map(encodeURIComponent).join("/");
}

async function fetchRange(url, start, end) {
  const response = await fetch(url, {
    headers: { Range: `bytes=${start}-${end}` },
    signal: AbortSignal.timeout(30000),
  });
  if (response.status === 206) return Buffer.from(await response.arrayBuffer());
  if (response.status === 200 && start === 0) {
    return Buffer.from(await response.arrayBuffer()).subarray(0, end + 1);
  }
  throw new Error(`HTTP ${response.status} for ${url} (${start}-${end})`);
}

async function fetchPiece(index) {
  const start = index * pieceLength;
  const end = Math.min(start + pieceLength, totalLength) - 1;
  const spans = [];
  for (const file of files) {
    const fileStart = file.offset;
    const fileEnd = file.offset + file.length - 1;
    if (fileEnd < start || fileStart > end) continue;
    spans.push({ file, from: Math.max(start, fileStart) - fileStart, to: Math.min(end, fileEnd) - fileStart });
  }
  const chunks = [];
  for (const span of spans) {
    chunks.push({ span, data: await fetchRange(fileUrl(span.file), span.from, span.to) });
  }
  return chunks;
}

function writeAllAt(fd, buf, position) {
  let off = 0;
  while (off < buf.length) off += writeSync(fd, buf, off, buf.length - off, position + off);
}

function decryptShare(master) {
  const manifestFile = files.find((f) => f.path === "m.anna" || f.path.endsWith("/m.anna"));
  const manifestTarget = join(outDir, manifestFile.path);
  const tmp = join(outDir, ".m.anna.json");
  decryptFile(manifestTarget, tmp, master, "m.anna");
  let manifest;
  try {
    manifest = JSON.parse(readFileSync(tmp, "utf8"));
  } finally {
    rmSync(tmp, { force: true });
  }
  if (manifest.v !== 1 || !Array.isArray(manifest.files)) throw new Error("bad anna manifest");
  const rootName = safePath([manifest.name]);
  for (const entry of manifest.files) {
    const blob = safePath([entry.blob]);
    const rel = safePath(String(entry.path).split("/"));
    const blobFile = files.find((f) => f.path === blob || f.path.endsWith("/" + blob));
    if (!blobFile) throw new Error(`manifest blob missing from torrent: ${blob}`);
    const target = join(outDir, rootName, rel);
    mkdirSync(dirname(target), { recursive: true });
    decryptFile(join(outDir, blobFile.path), target + ".part", master, blob);
    if (statSync(target + ".part").size !== entry.length) throw new Error(`length mismatch for ${rel}`);
    renameSync(target + ".part", target);
  }
  // cleanup: remove only the blob files we decrypted, never the output root
  for (const entry of manifest.files) {
    const blob = safePath([entry.blob]);
    const blobFile = files.find((f) => f.path === blob || f.path.endsWith("/" + blob));
    if (blobFile) rmSync(join(outDir, blobFile.path), { force: true });
  }
  rmSync(manifestTarget, { force: true });
  const blobDir = dirname(manifestTarget);
  if (blobDir !== outDir && blobDir.startsWith(outDir + "/")) {
    try { rmdirSync(blobDir); } catch {}
  }
  console.log(`decrypted: ${manifest.files.length} file(s) -> ${join(outDir, rootName)}`);
}

const resumePath = join(outDir, ".anna-resume.json");

function loadResume() {
  try {
    const saved = JSON.parse(readFileSync(resumePath, "utf8"));
    if (saved.infohash !== infoHash || saved.pieceLength !== pieceLength || saved.totalLength !== totalLength) return null;
    if (!Array.isArray(saved.verified) || saved.verified.length !== piecesCount) return null;
    if (!Array.isArray(saved.files) || saved.files.length !== files.length) return null;
    for (let i = 0; i < files.length; i++) {
      if (saved.files[i].path !== files[i].path || saved.files[i].length !== files[i].length) return null;
    }
    return saved.verified.map(Boolean);
  } catch {
    return null;
  }
}

function saveResume(bitmap) {
  const tmp = resumePath + ".tmp";
  const payload = {
    infohash: infoHash,
    pieceLength,
    totalLength,
    verified: bitmap,
    files: files.map((file) => ({ path: file.path, length: file.length })),
  };
  const fd = openSync(tmp, "w");
  try {
    writeSync(fd, Buffer.from(JSON.stringify(payload)));
    fsyncSync(fd);
  } finally {
    closeSync(fd);
  }
  renameSync(tmp, resumePath);
}

async function main() {
  mkdirSync(outDir, { recursive: true });
  const loaded = loadResume();
  const state = loaded ?? new Array(piecesCount).fill(false);
  const resumed = state.filter(Boolean).length;
  for (const file of files) {
    file.target = join(outDir, file.path);
    file.part = file.target + ".part";
    mkdirSync(dirname(file.target), { recursive: true });
    let size = -1;
    try { size = statSync(file.part).size; } catch {}
    if (resumed > 0 && size === file.length) {
      file.fd = openSync(file.part, "r+");
    } else {
      if (size >= 0) rmSync(file.part, { force: true });
      file.fd = openSync(file.part, "w");
      ftruncateSync(file.fd, file.length);
      const first = Math.floor(file.offset / pieceLength);
      const last = Math.floor((file.offset + file.length - 1) / pieceLength);
      for (let piece = first; piece <= last; piece++) state[piece] = false;
    }
  }
  if (resumed > 0) console.log(`resumed: ${resumed} pieces skipped`);
  await refreshIndex();
  const interval = setInterval(refreshIndex, pollMs);
  interval.unref();
  console.log(`pieces: ${piecesCount} length: ${totalLength} webseed: ${webseed}`);
  let verified = 0;
  const started = Date.now();
  for (let piece = 0; piece < piecesCount; piece++) {
    if (state[piece]) continue;
    let attempt = 0;
    for (;;) {
      try {
        const chunks = await fetchPiece(piece);
        const data = Buffer.concat(chunks.map((c) => c.data));
        const digest = createHash("sha1").update(data).digest("hex");
        if (digest !== hashes[piece]) throw new Error(`piece ${piece} hash mismatch`);
        let consumed = 0;
        for (const { span, data: chunk } of chunks) {
          writeAllAt(span.file.fd, chunk, span.from);
          consumed += chunk.length;
        }
        if (consumed !== data.length) throw new Error("internal span mismatch");
        state[piece] = true;
        verified++;
        if (verified % 32 === 0) saveResume(state);
        if (verified % 8 === 0 || verified === piecesCount) {
          const percent = ((verified / piecesCount) * 100).toFixed(1);
          process.stdout.write(`\r${percent}% ${verified}/${piecesCount} pieces`);
        }
        break;
      } catch (error) {
        attempt++;
        if (attempt >= 30) {
          for (const file of files) closeSync(file.fd);
          throw error;
        }
        await refreshIndex();
        await new Promise((resolve) => setTimeout(resolve, Math.min(1000 * attempt, pollMs)));
      }
    }
  }
  clearInterval(interval);
  for (const file of files) {
    fsyncSync(file.fd);
    closeSync(file.fd);
    renameSync(file.part, file.target);
  }
  rmSync(resumePath, { force: true });
  const rss = Math.round(process.resourceUsage().maxRSS / 1024);
  console.log(`\ndone: ${totalLength} bytes in ${((Date.now() - started) / 1000).toFixed(1)}s (rss ${rss}MB)`);
  const encrypted = files.some((f) => f.path === "m.anna" || f.path.endsWith("/m.anna"));
  if (encrypted) {
    if (!keyB64) {
      console.log("encrypted share (m.anna): pass --key or magnet#k= to decrypt; blobs left in place");
    } else {
      decryptShare(keyFromB64url(keyB64));
    }
  }
}

main().catch((error) => {
  console.error(error.message ?? error);
  if (error.cause) console.error(error.cause);
  process.exit(1);
});
