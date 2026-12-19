// Bounded bencode decoding and validation for untrusted torrent input.
// The daemon must run this BEFORE handing anything to WebTorrent, which parses
// leniently and writes files to disk.
import dns from "node:dns/promises";
import net from "node:net";

export const LIMITS = {
  maxBytes: 10 * 1024 * 1024,
  maxDepth: 32,
  maxEntries: 100_000,
  maxFiles: 2000,
  maxPathDepth: 16,
  maxFileLength: 2 ** 40,
};

export function decodeBounded(input, limits = LIMITS) {
  const buffer = Buffer.isBuffer(input) ? input : Buffer.from(input);
  if (buffer.length > limits.maxBytes) throw new Error(`torrent exceeds ${limits.maxBytes} bytes`);
  let offset = 0;
  let entries = 0;
  function value(depth) {
    if (depth > limits.maxDepth) throw new Error("bencode nesting too deep");
    if (++entries > limits.maxEntries) throw new Error("bencode has too many entries");
    const marker = buffer[offset];
    if (marker === 0x69) {
      const end = buffer.indexOf(0x65, offset);
      if (end < 0) throw new Error("unterminated integer");
      const raw = buffer.subarray(offset + 1, end).toString();
      if (!/^(0|-?[1-9][0-9]*)$/.test(raw)) throw new Error(`non-canonical integer: ${raw}`);
      offset = end + 1;
      return Number(raw);
    }
    if (marker === 0x6c) {
      offset++;
      const list = [];
      while (buffer[offset] !== 0x65) {
        if (offset >= buffer.length) throw new Error("unterminated list");
        list.push(value(depth + 1));
      }
      offset++;
      return list;
    }
    if (marker === 0x64) {
      offset++;
      const dict = {};
      let previous = null;
      while (buffer[offset] !== 0x65) {
        if (offset >= buffer.length) throw new Error("unterminated dict");
        const key = value(depth + 1);
        if (!Buffer.isBuffer(key)) throw new Error("dict key is not a string");
        if (previous !== null && key.compare(previous) <= 0) {
          throw new Error(`non-canonical dict key order: ${key.toString("latin1")}`);
        }
        previous = Buffer.from(key);
        dict[key.toString("latin1")] = value(depth + 1);
      }
      offset++;
      return dict;
    }
    if (marker >= 0x30 && marker <= 0x39) {
      const colon = buffer.indexOf(0x3a, offset);
      if (colon < 0) throw new Error("unterminated string length");
      const raw = buffer.subarray(offset, colon).toString();
      if (!/^(0|[1-9][0-9]*)$/.test(raw)) throw new Error(`non-canonical string length: ${raw}`);
      const length = Number(raw);
      const start = colon + 1;
      if (start + length > buffer.length) throw new Error("string runs past the end of the torrent");
      offset = start + length;
      return buffer.subarray(start, offset);
    }
    throw new Error(`unexpected bencode marker at offset ${offset}`);
  }
  const result = value(0);
  if (offset !== buffer.length) throw new Error("trailing bytes after the torrent");
  return result;
}

function validateComponent(part) {
  if (part.length === 0 || part.length > 255) throw new Error("bad path component length");
  const text = part.toString("latin1");
  if (text === "." || text === ".." || /[/\\\0]/.test(text)) throw new Error(`unsafe path component: ${JSON.stringify(text)}`);
}

export function validateMetainfo(metainfo, limits = LIMITS) {
  if (!metainfo || typeof metainfo !== "object" || Array.isArray(metainfo)) throw new Error("torrent is not a dict");
  const info = metainfo.info;
  if (!info || typeof info !== "object" || Array.isArray(info)) throw new Error("torrent has no info dict");
  const pieceLength = info["piece length"];
  if (!Number.isSafeInteger(pieceLength) || pieceLength <= 0) throw new Error("bad piece length");
  if (!Buffer.isBuffer(info.name)) throw new Error("info.name must be a string");
  validateComponent(info.name);
  const files = [];
  if (info.files !== undefined) {
    if (!Array.isArray(info.files) || info.files.length === 0) throw new Error("info.files must be a non-empty list");
    if (info.files.length > limits.maxFiles) throw new Error(`torrent has more than ${limits.maxFiles} files`);
    for (const entry of info.files) {
      if (!entry || typeof entry !== "object" || Array.isArray(entry)) throw new Error("bad file entry");
      if (!Number.isSafeInteger(entry.length) || entry.length < 0 || entry.length > limits.maxFileLength) {
        throw new Error("bad file length");
      }
      if (!Array.isArray(entry.path) || entry.path.length === 0) throw new Error("file without path");
      if (entry.path.length > limits.maxPathDepth) throw new Error("file path too deep");
      for (const part of entry.path) {
        if (!Buffer.isBuffer(part)) throw new Error("path component must be a string");
        validateComponent(part);
      }
      files.push({ length: entry.length, path: entry.path.map((part) => part.toString("latin1")).join("/") });
    }
  } else {
    if (!Number.isSafeInteger(info.length) || info.length < 0 || info.length > limits.maxFileLength) throw new Error("bad file length");
    files.push({ length: info.length, path: info.name.toString("latin1") });
  }
  let total = 0;
  for (const file of files) {
    total += file.length;
    if (!Number.isSafeInteger(total)) throw new Error("total length overflow");
  }
  if (!Buffer.isBuffer(info.pieces) || info.pieces.length % 20 !== 0) throw new Error("info.pieces must be a multiple of 20 bytes");
  if (info.pieces.length !== Math.ceil(total / pieceLength) * 20) throw new Error("piece count does not match the file sizes");
  return { name: info.name.toString("latin1"), totalLength: total, files };
}

export function isPrivateAddress(address) {
  if (net.isIPv4(address)) {
    const [a, b] = address.split(".").map(Number);
    return (
      a === 0 ||
      a === 10 ||
      a === 127 ||
      (a === 100 && b >= 64 && b <= 127) ||
      (a === 169 && b === 254) ||
      (a === 172 && b >= 16 && b <= 31) ||
      (a === 192 && b === 168) ||
      (a === 198 && (b === 18 || b === 19)) ||
      a >= 224
    );
  }
  if (net.isIPv6(address)) {
    const lower = address.toLowerCase();
    if (lower === "::" || lower === "::1") return true;
    if (/^f[cd][0-9a-f]{2}:/.test(lower)) return true;
    if (/^fe[89ab][0-9a-f]:/.test(lower)) return true;
    const dotted = lower.match(/^::ffff:(\d+\.\d+\.\d+\.\d+)$/);
    if (dotted) return isPrivateAddress(dotted[1]);
    const mapped = lower.match(/^::ffff:([0-9a-f]{1,4}):([0-9a-f]{1,4})$/);
    if (mapped) {
      const high = parseInt(mapped[1], 16);
      const low = parseInt(mapped[2], 16);
      return isPrivateAddress(`${high >> 8}.${high & 0xff}.${low >> 8}.${low & 0xff}`);
    }
    return false;
  }
  return false;
}

export async function assertPublicUrl(raw, { resolve = false } = {}) {
  let url;
  try {
    url = new URL(raw);
  } catch {
    throw new Error(`invalid URL: ${raw}`);
  }
  if (!["http:", "https:", "ws:", "wss:"].includes(url.protocol)) throw new Error(`URL scheme not allowed: ${url.protocol}`);
  const host = url.hostname.replace(/^\[|\]$/g, "");
  if (net.isIP(host)) {
    if (isPrivateAddress(host)) throw new Error(`URL points at a private address: ${raw}`);
    return url;
  }
  const name = host.toLowerCase();
  if (name === "localhost" || name.endsWith(".localhost") || name.endsWith(".local") || name.endsWith(".internal")) {
    throw new Error(`URL points at a local name: ${raw}`);
  }
  if (resolve) {
    let addresses = [];
    try {
      addresses = (await dns.lookup(name, { all: true })).map((entry) => entry.address);
    } catch {
      throw new Error(`could not resolve ${name}; refusing to trust an unresolvable host`);
    }
    for (const address of addresses) {
      if (isPrivateAddress(address)) throw new Error(`URL resolves to a private address (${address}): ${raw}`);
    }
  }
  return url;
}

const urlOptions = (resolveDns) => ({ resolve: resolveDns });

export function validateTorrentObject(torrent, limits = LIMITS) {
  const name = String(torrent?.name ?? "");
  for (const part of name.split("/")) validateComponent(Buffer.from(part));
  if (!Array.isArray(torrent?.files) || torrent.files.length === 0) throw new Error("torrent has no files");
  if (torrent.files.length > limits.maxFiles) throw new Error(`torrent has more than ${limits.maxFiles} files`);
  let total = 0;
  for (const file of torrent.files) {
    for (const part of String(file.path ?? "").split("/")) validateComponent(Buffer.from(part));
    if (!Number.isSafeInteger(file.length) || file.length < 0 || file.length > limits.maxFileLength) throw new Error("bad file length");
    total += file.length;
    if (!Number.isSafeInteger(total)) throw new Error("total length overflow");
  }
  return { name, totalLength: total };
}

export function guardMetadata(torrent, limits = LIMITS) {
  try {
    return validateTorrentObject(torrent, limits);
  } catch (error) {
    try { torrent.destroy(); } catch {}
    throw error;
  }
}

export async function inspectAdd(body, { resolveDns = false, limits = LIMITS } = {}) {
  const text = Buffer.isBuffer(body) ? body.toString("utf8").trim() : String(body).trim();
  if (text.startsWith("magnet:")) {
    const params = new URLSearchParams(text.split("?")[1] ?? "");
    if (!/^urn:btih:([0-9a-f]{40}|[0-9a-f]{64})$/i.test(params.get("xt") ?? "")) {
      throw new Error("magnet needs xt=urn:btih:<40 or 64 hex>");
    }
    for (const name of ["ws", "tr", "xs"]) {
      for (const raw of params.getAll(name)) await assertPublicUrl(raw, urlOptions(resolveDns));
    }
    return text;
  }
  if (/^(0x)?[0-9a-f]{40,64}$/i.test(text)) return text;
  const metainfo = decodeBounded(body, limits);
  validateMetainfo(metainfo, limits);
  const urls = [];
  const urlList = metainfo["url-list"];
  for (const item of Array.isArray(urlList) ? urlList : urlList ? [urlList] : []) {
    if (Buffer.isBuffer(item)) urls.push(item.toString());
  }
  if (Buffer.isBuffer(metainfo["announce"])) urls.push(metainfo["announce"].toString());
  const announceList = metainfo["announce-list"];
  if (Array.isArray(announceList)) {
    for (const tier of announceList) {
      if (!Array.isArray(tier)) continue;
      for (const item of tier) if (Buffer.isBuffer(item)) urls.push(item.toString());
    }
  }
  for (const raw of urls) await assertPublicUrl(raw, urlOptions(resolveDns));
  return new Uint8Array(body);
}
