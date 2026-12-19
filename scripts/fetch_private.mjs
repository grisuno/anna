#!/usr/bin/env node
import { createHash } from "node:crypto";
import { createWriteStream, mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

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

const args = process.argv.slice(2);
let index = process.env.ANNA_GATEWAY_URL ?? "";
let pollMs = 5000;
const positional = [];
for (let i = 0; i < args.length; i++) {
  if (args[i] === "--index") index = args[++i];
  else if (args[i] === "--poll-ms") pollMs = Number(args[++i]);
  else positional.push(args[i]);
}
const [torrentPath, outDir = "downloads"] = positional;
if (!torrentPath) {
  console.error("usage: fetch_private.mjs <file.torrent> [dir] [--index URL] [--poll-ms 5000]");
  process.exit(1);
}

function canon(value) {
  let hash = String(value ?? "").replace(/^0x/i, "").toLowerCase();
  if (hash.length === 40) hash = "0".repeat(24) + hash;
  if (hash.length !== 64) throw new Error(`bad infohash: ${value}`);
  return hash;
}

function sameHash(left, right) {
  try {
    return canon(left) === canon(right);
  } catch {
    return false;
  }
}

const requestedHash = /^(0x)?([0-9a-f]{40}|[0-9a-f]{64})$/i.test(torrentPath) ? canon(torrentPath) : "";

async function torrentFromIndex(hash) {
  if (!index) throw new Error("an infohash source needs --index");
  const response = await fetch(index.replace(/\/$/, "") + "/api/entries");
  const data = await response.json();
  const entry = data.entries.find((item) => sameHash(item.infohash, hash));
  if (!entry) throw new Error(`infohash ${hash} is not in the index`);
  const metadata = entry.metadataCID ?? "";
  if (!metadata.startsWith("data:application/json;base64,")) {
    throw new Error(`entry ${hash} has no inline metadata`);
  }
  const payload = JSON.parse(Buffer.from(metadata.split(",", 2)[1], "base64").toString());
  if (!payload.torrentData) throw new Error(`entry ${hash} metadata has no torrentData`);
  return Buffer.from(payload.torrentData, "base64");
}

const metainfoBytes = requestedHash ? await torrentFromIndex(requestedHash) : readFileSync(torrentPath);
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
if (requestedHash && !sameHash(infoHash, requestedHash)) {
  throw new Error(`torrent from the index hashes to ${infoHash}, expected ${requestedHash}`);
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

const files = info.files
  ? info.files.map((file) => ({ length: file.length, path: safePath(file.path) }))
  : [{ length: info.length, path: safePath([info.name]) }];
let streamOffset = 0;
for (const file of files) {
  file.offset = streamOffset;
  streamOffset += file.length;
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

let webseed = "";
const urlList = metainfo["url-list"];
if (urlList) {
  const first = Array.isArray(urlList) ? urlList[0] : urlList;
  webseed = first.toString();
  if (!webseed.endsWith("/")) webseed += "/";
}

async function refreshIndex() {
  if (!index) return;
  try {
    const response = await fetch(index.replace(/\/$/, "") + "/api/entries");
    const data = await response.json();
    const entry = data.entries.find((item) => sameHash(item.infohash, infoHash));
    const metadata = entry?.metadataCID ?? "";
    if (!metadata.startsWith("data:application/json;base64,")) return;
    const payload = JSON.parse(Buffer.from(metadata.split(",", 2)[1], "base64").toString());
    const ws = new URLSearchParams(payload.magnet.split("?")[1]).get("ws");
    if (ws && ws !== webseed) {
      webseed = ws.endsWith("/") ? ws : ws.replace(/\/[^/]*$/, "/");
      console.log(`webseed: ${webseed}`);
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
  if (response.status === 206 || (response.status === 200 && start === 0)) {
    return Buffer.from(await response.arrayBuffer());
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
    chunks.push(await fetchRange(fileUrl(span.file), span.from, span.to));
  }
  return Buffer.concat(chunks);
}

function splitStream(streamPath) {
  const data = readFileSync(streamPath);
  for (const file of files) {
    const target = join(outDir, file.path);
    mkdirSync(dirname(target), { recursive: true });
    writeFileSync(target, data.subarray(file.offset, file.offset + file.length));
  }
}

async function main() {
  mkdirSync(outDir, { recursive: true });
  const streamPath = join(outDir, ".anna-partial");
  rmSync(streamPath, { force: true });
  const stream = createWriteStream(streamPath);
  await refreshIndex();
  const interval = setInterval(refreshIndex, pollMs);
  interval.unref();
  console.log(`pieces: ${piecesCount} length: ${totalLength} webseed: ${webseed}`);
  let verified = 0;
  const started = Date.now();
  for (let piece = 0; piece < piecesCount; piece++) {
    let attempt = 0;
    for (;;) {
      try {
        const data = await fetchPiece(piece);
        const digest = createHash("sha1").update(data).digest("hex");
        if (digest !== hashes[piece]) throw new Error(`piece ${piece} hash mismatch`);
        await new Promise((resolve, reject) => stream.write(data, (error) => (error ? reject(error) : resolve())));
        verified++;
        if (verified % 8 === 0 || verified === piecesCount) {
          const percent = ((verified / piecesCount) * 100).toFixed(1);
          process.stdout.write(`\r${percent}% ${verified}/${piecesCount} pieces`);
        }
        break;
      } catch (error) {
        attempt++;
        if (attempt >= 30) throw error;
        await refreshIndex();
        await new Promise((resolve) => setTimeout(resolve, Math.min(1000 * attempt, pollMs)));
      }
    }
  }
  await new Promise((resolve) => stream.end(resolve));
  clearInterval(interval);
  splitStream(streamPath);
  rmSync(streamPath, { force: true });
  console.log(`\ndone: ${totalLength} bytes in ${((Date.now() - started) / 1000).toFixed(1)}s`);
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
