// anna private-mode fetch core: platform-agnostic (browser + Node), zero deps.
// Uses globalThis.crypto.subtle (WebCrypto) + fetch + a storage adapter.
// Verified HTTP pieces (SHA-1), live webseed rotation, resume, ANN1 capability decrypt.
const CHUNK = 1 << 20;
const MAGIC = [0x41, 0x4e, 0x4e, 0x31]; // "ANN1"
const enc = new TextEncoder();

function bdecode(bytes) {
  let o = 0;
  const val = () => {
    const m = bytes[o];
    if (m === 0x69) { const e = bytes.indexOf(0x65, o); const n = Number(str(bytes.subarray(o + 1, e))); o = e + 1; return n; }
    if (m === 0x6c) { o++; const l = []; while (bytes[o] !== 0x65) l.push(val()); o++; return l; }
    if (m === 0x64) { o++; const d = {}; while (bytes[o] !== 0x65) { const k = str(val()); d[k] = val(); } o++; return d; }
    const c = bytes.indexOf(0x3a, o); const len = Number(str(bytes.subarray(o, c))); const s = c + 1; o = s + len;
    return bytes.subarray(s, o);
  };
  return val();
}
const str = (b) => new TextDecoder("latin1").decode(b);
function bencodeInfo(node) {
  if (node instanceof Uint8Array) return cat([enc.encode(`${node.length}:`), node]);
  if (typeof node === "number") return enc.encode(`i${node}e`);
  if (Array.isArray(node)) return cat([enc.encode("l"), ...node.map(bencodeInfo), enc.encode("e")]);
  const keys = Object.keys(node).sort();
  return cat([enc.encode("d"), ...keys.flatMap((k) => [enc.encode(`${enc.encode(k).length}:${k}`), bencodeInfo(node[k])]), enc.encode("e")]);
}
function cat(arrs) { let n = 0; for (const a of arrs) n += a.length; const out = new Uint8Array(n); let o = 0; for (const a of arrs) { out.set(a, o); o += a.length; } return out; }
const hex = (b) => [...b].map((x) => x.toString(16).padStart(2, "0")).join("");

export function canon(value) {
  let h = String(value ?? "").replace(/^0x/i, "").toLowerCase();
  if (h.length === 40) h = "0".repeat(24) + h;
  if (!/^[0-9a-f]{64}$/.test(h)) throw new Error(`bad infohash: ${value}`);
  return h;
}
export function safePath(components) {
  const parts = components.map((p) => (p instanceof Uint8Array ? str(p) : String(p)));
  for (const p of parts) if (p === "" || p === "." || p === ".." || /[/\\\0]/.test(p)) throw new Error(`unsafe path in torrent: ${parts.join("/")}`);
  return parts.join("/");
}
export function normalizeWebseed(url) {
  try {
    const u = new URL(url);
    if (!u.pathname.endsWith("/")) {
      const last = u.pathname.split("/").pop() ?? "";
      u.pathname = last.includes(".") ? u.pathname.replace(/\/[^/]*$/, "/") : u.pathname + "/";
    }
    return u.toString();
  } catch { return url; }
}
const b64urlToBytes = (s) => { const b = atob(String(s).replace(/-/g, "+").replace(/_/g, "/")); const u = new Uint8Array(b.length); for (let i = 0; i < b.length; i++) u[i] = b.charCodeAt(i); return u; };

async function sha1(data) { return hex(new Uint8Array(await crypto.subtle.digest("SHA-1", data))); }
async function blobKey(master, label) {
  const mk = await crypto.subtle.importKey("raw", master, "HKDF", false, ["deriveBits"]);
  const bits = await crypto.subtle.deriveBits({ name: "HKDF", hash: "SHA-256", salt: new Uint8Array(0), info: enc.encode(`anna-cap-v1/${label}`) }, mk, 256);
  return crypto.subtle.importKey("raw", bits, { name: "AES-GCM" }, false, ["decrypt"]);
}
function nonce(base, i) { const n = new Uint8Array(12); n.set(base, 0); new DataView(n.buffer).setUint32(8, i >>> 0); return n; }

async function decryptFile(storage, src, dst, master, label) {
  const key = await blobKey(master, label);
  const size = await storage.fileSize(src);
  if (size < 12) throw new Error("not an ANN1 envelope");
  const head = await storage.readAt(src, 0, 12);
  for (let i = 0; i < 4; i++) if (head[i] !== MAGIC[i]) throw new Error("not an ANN1 envelope");
  const base = head.subarray(4, 12);
  await storage.truncate(dst, 0);
  let pos = 12, i = 0, out = 0;
  while (pos < size) {
    const want = Math.min(CHUNK + 16, size - pos);
    const buf = await storage.readAt(src, pos, want);
    if (buf.length < 17) throw new Error("truncated ANN1 envelope");
    pos += buf.length;
    let plain;
    try {
      plain = new Uint8Array(await crypto.subtle.decrypt({ name: "AES-GCM", iv: nonce(base, i++), tagLength: 128 }, key, buf));
    } catch { throw new Error(`decrypt failed (wrong key or corrupt data) at chunk ${i - 1}`); }
    await storage.writeAt(dst, out, plain);
    out += plain.length;
  }
  return out;
}

export async function privateFetch(opts) {
  const { source, index = "", key = "", storage, pollMs = 5000, onProgress = () => {}, fetchImpl = fetch } = opts;
  let requestedHash = "", magnetWebseed = "", keyB64 = key;
  if (source.startsWith("magnet:")) {
    const [query, fragment = ""] = source.split("#");
    const params = new URLSearchParams(query.split("?")[1] ?? "");
    const xt = params.get("xt") ?? "";
    if (!xt.startsWith("urn:btih:")) throw new Error("magnet needs xt=urn:btih:<40 hex>");
    requestedHash = canon(xt.slice(9));
    magnetWebseed = params.get("ws") ?? "";
    const k = new URLSearchParams(fragment).get("k");
    if (k && !keyB64) keyB64 = k;
  } else if (/^(0x)?([0-9a-f]{40}|[0-9a-f]{64})$/i.test(source)) requestedHash = canon(source);

  const getJson = async (url) => { const r = await fetchImpl(url); if (!r.ok) throw new Error(`HTTP ${r.status} for ${url}`); return r.json(); };
  const entryFromIndex = async (hc) => {
    if (!index) throw new Error("an infohash or magnet source needs an index URL");
    const data = await getJson(index.replace(/\/$/, "") + "/api/entries");
    return data.entries.find((it) => canon(it.infohash) === hc);
  };
  const payloadOf = (entry) => {
    const cid = entry?.metadataCID ?? "";
    if (!cid.startsWith("data:application/json;base64,")) return null;
    return JSON.parse(new TextDecoder().decode(b64urlToBytes(cid.split(",", 2)[1].replace(/\+/g, "-").replace(/\//g, "_"))));
  };

  let metainfoBytes;
  if (requestedHash) {
    const entry = await entryFromIndex(requestedHash);
    if (!entry) throw new Error(`infohash ${requestedHash} is not in the index`);
    const p = payloadOf(entry);
    if (!p?.torrentData) throw new Error(`entry ${requestedHash} metadata has no torrentData`);
    metainfoBytes = b64urlToBytes(p.torrentData.replace(/\+/g, "-").replace(/\//g, "_"));
  } else {
    metainfoBytes = await storage.readAll(source);
  }

  const metainfo = bdecode(metainfoBytes);
  const info = metainfo.info;
  const pieceLength = info["piece length"];
  const totalLength = info.length ?? info.files.reduce((s, f) => s + f.length, 0);
  const hashes = [];
  for (let o = 0; o + 20 <= info.pieces.length; o += 20) hashes.push(hex(info.pieces.subarray(o, o + 20)));
  const piecesCount = hashes.length;
  const infoHash = await sha1(bencodeInfo(info));
  if (requestedHash && canon(infoHash) !== requestedHash) throw new Error(`torrent from the index hashes to ${infoHash}, expected ${requestedHash}`);

  const files = info.files
    ? info.files.map((f) => ({ length: f.length, path: safePath(f.path) }))
    : [{ length: info.length, path: safePath([info.name]) }];
  let off = 0;
  for (const f of files) { f.offset = off; off += f.length; }

  let webseed = "";
  const ul = metainfo["url-list"];
  if (ul) webseed = str(Array.isArray(ul) ? ul[0] : ul);
  if (magnetWebseed) webseed = magnetWebseed;
  if (webseed) webseed = normalizeWebseed(webseed);

  const refreshIndex = async () => {
    if (!index) return;
    try {
      const p = payloadOf(await entryFromIndex(canon(infoHash)));
      if (!p?.magnet) return;
      const ws = new URLSearchParams(p.magnet.split("#")[0].split("?")[1]).get("ws");
      const next = ws ? normalizeWebseed(ws) : "";
      if (next && next !== webseed) { webseed = next; onProgress({ type: "webseed", webseed }); }
    } catch {}
  };
  const fileUrl = (f) => files.length === 1
    ? webseed.replace(/\/$/, "") + "/" + encodeURIComponent(f.path)
    : webseed + f.path.split("/").map(encodeURIComponent).join("/");
  const fetchRange = async (url, start, end) => {
    const r = await fetchImpl(url, { headers: { Range: `bytes=${start}-${end}` } });
    if (r.status === 206) return new Uint8Array(await r.arrayBuffer());
    if (r.status === 200 && start === 0) return new Uint8Array(await r.arrayBuffer()).subarray(0, end + 1);
    throw new Error(`HTTP ${r.status} for ${url} (${start}-${end})`);
  };
  const fetchPiece = async (idx) => {
    const start = idx * pieceLength, end = Math.min(start + pieceLength, totalLength) - 1;
    const spans = [];
    for (const f of files) {
      const fs = f.offset, fe = f.offset + f.length - 1;
      if (fe < start || fs > end) continue;
      spans.push({ file: f, from: Math.max(start, fs) - fs, to: Math.min(end, fe) - fs });
    }
    const chunks = [];
    for (const s of spans) chunks.push({ span: s, data: await fetchRange(fileUrl(s.file), s.from, s.to) });
    return chunks;
  };

  const resumePath = ".anna-resume.json";
  let state = new Array(piecesCount).fill(false);
  try {
    const saved = JSON.parse(new TextDecoder().decode(await storage.readAll(resumePath)));
    if (saved.infohash === infoHash && saved.pieceLength === pieceLength && saved.totalLength === totalLength
      && Array.isArray(saved.verified) && saved.verified.length === piecesCount
      && Array.isArray(saved.files) && saved.files.length === files.length
      && saved.files.every((f, i) => f.path === files[i].path && f.length === files[i].length)) {
      state = saved.verified.map(Boolean);
    }
  } catch {}
  const saveResume = async () => storage.writeAll(resumePath, enc.encode(JSON.stringify({
    infohash: infoHash, pieceLength, totalLength, verified: state, files: files.map((f) => ({ path: f.path, length: f.length })),
  })));

  for (const f of files) {
    f.part = f.path + ".part";
    await storage.ensureDir(f.path.includes("/") ? f.path.slice(0, f.path.lastIndexOf("/")) : "");
    const size = await storage.fileSize(f.part);
    const resumed = state.some(Boolean);
    if (!(resumed && size === f.length)) {
      await storage.truncate(f.part, f.length);
      const first = Math.floor(f.offset / pieceLength), last = Math.floor((f.offset + f.length - 1) / pieceLength);
      for (let p = first; p <= last; p++) state[p] = false;
    }
  }
  const resumedCount = state.filter(Boolean).length;
  if (resumedCount > 0) onProgress({ type: "resumed", skipped: resumedCount });

  await refreshIndex();
  const timer = setInterval(refreshIndex, pollMs);
  let verified = resumedCount;
  const saveEvery = Math.min(32, Math.max(1, Math.ceil(piecesCount / 4)));
  try {
    for (let piece = 0; piece < piecesCount; piece++) {
      if (state[piece]) continue;
      let attempt = 0;
      for (;;) {
        try {
          const chunks = await fetchPiece(piece);
          const data = cat(chunks.map((c) => c.data));
          if ((await sha1(data)) !== hashes[piece]) throw new Error(`piece ${piece} hash mismatch`);
          for (const { span, data: chunk } of chunks) await storage.writeAt(span.file.part, span.from, chunk);
          state[piece] = true;
          verified++;
          if (verified % saveEvery === 0) await saveResume();
          onProgress({ type: "progress", verified, piecesCount, percent: (verified / piecesCount) * 100 });
          break;
        } catch (e) {
          attempt++;
          if (attempt >= 30) throw e;
          await refreshIndex();
          await new Promise((r) => setTimeout(r, Math.min(1000 * attempt, pollMs)));
        }
      }
    }
  } finally { clearInterval(timer); }

  for (const f of files) await storage.rename(f.part, f.path);
  await storage.remove(resumePath);
  onProgress({ type: "done", totalLength });

  const encrypted = files.some((f) => f.path === "m.anna" || f.path.endsWith("/m.anna"));
  if (!encrypted) return { infoHash, totalLength, decrypted: false, files: files.map((f) => f.path) };
  if (!keyB64) { onProgress({ type: "encrypted-no-key" }); return { infoHash, totalLength, decrypted: false, encrypted: true, files: files.map((f) => f.path) }; }

  const master = b64urlToBytes(keyB64);
  if (master.length !== 32) throw new Error("capability key must be 32 bytes (base64url)");
  const manifestFile = files.find((f) => f.path === "m.anna" || f.path.endsWith("/m.anna"));
  const tmp = ".m.anna.json";
  await decryptFile(storage, manifestFile.path, tmp, master, "m.anna");
  const manifest = JSON.parse(new TextDecoder().decode(await storage.readAll(tmp)));
  await storage.remove(tmp);
  if (manifest.v !== 1 || !Array.isArray(manifest.files)) throw new Error("bad anna manifest");
  const rootName = safePath([manifest.name]);
  const outFiles = [];
  for (const entry of manifest.files) {
    const blob = safePath([entry.blob]);
    const rel = safePath(String(entry.path).split("/"));
    const blobFile = files.find((f) => f.path === blob || f.path.endsWith("/" + blob));
    if (!blobFile) throw new Error(`manifest blob missing from torrent: ${blob}`);
    const target = `${rootName}/${rel}`;
    await storage.ensureDir(target.slice(0, target.lastIndexOf("/")));
    const n = await decryptFile(storage, blobFile.path, target + ".part", master, blob);
    if (n !== entry.length) throw new Error(`length mismatch for ${rel}`);
    await storage.rename(target + ".part", target);
    outFiles.push(target);
  }
  for (const entry of manifest.files) {
    const blob = safePath([entry.blob]);
    const blobFile = files.find((f) => f.path === blob || f.path.endsWith("/" + blob));
    if (blobFile) await storage.remove(blobFile.path);
  }
  await storage.remove(manifestFile.path);
  onProgress({ type: "decrypted", root: rootName, files: outFiles });
  return { infoHash, totalLength, decrypted: true, root: rootName, files: outFiles };
}
