// anna capability crypto: AES-256-GCM, chunked streaming, HKDF per blob. Zero deps.
// Format: "ANN1" (4) + baseNonce (8) + chunks of (ciphertext <= 1 MiB + 16-byte tag).
// Chunk i nonce = baseNonce || BE32(i). Key = HKDF-SHA256(master, info="anna-cap-v1/"+label).
import { createCipheriv, createDecipheriv, hkdfSync, randomBytes } from "node:crypto";
import { openSync, closeSync, readSync, writeSync, statSync, fsyncSync, rmSync } from "node:fs";

export const CHUNK = 1 << 20;
const MAGIC = Buffer.from("ANN1");

export const newKey = () => randomBytes(32);
export const keyToB64url = (k) => Buffer.from(k).toString("base64url");
export function keyFromB64url(s) {
  const k = Buffer.from(String(s), "base64url");
  if (k.length !== 32) throw new Error("capability key must be 32 bytes (base64url)");
  return k;
}
export function deriveKey(master, label) {
  return Buffer.from(hkdfSync("sha256", master, Buffer.alloc(0), `anna-cap-v1/${label}`, 32));
}
function nonce(base, i) {
  const n = Buffer.alloc(12);
  Buffer.from(base).copy(n, 0);
  n.writeUInt32BE(i >>> 0, 8);
  return n;
}
function writeAll(fd, buf) {
  let off = 0;
  while (off < buf.length) off += writeSync(fd, buf, off, buf.length - off);
}

export function encryptFile(src, dst, master, label) {
  const key = deriveKey(master, label);
  const base = randomBytes(8);
  const inFd = openSync(src, "r");
  const outFd = openSync(dst, "w");
  try {
    writeAll(outFd, MAGIC);
    writeAll(outFd, base);
    const buf = Buffer.alloc(CHUNK);
    let i = 0;
    for (;;) {
      const n = readSync(inFd, buf, 0, CHUNK, null);
      if (n === 0) break;
      const c = createCipheriv("aes-256-gcm", key, nonce(base, i++));
      writeAll(outFd, Buffer.concat([c.update(buf.subarray(0, n)), c.final(), c.getAuthTag()]));
    }
    fsyncSync(outFd);
  } finally {
    closeSync(inFd);
    closeSync(outFd);
  }
}

export function decryptFile(src, dst, master, label) {
  const key = deriveKey(master, label);
  const size = statSync(src).size;
  if (size < 12) throw new Error("not an ANN1 envelope");
  const inFd = openSync(src, "r");
  const outFd = openSync(dst, "w");
  try {
    const head = Buffer.alloc(12);
    if (readSync(inFd, head, 0, 12, 0) !== 12 || !head.subarray(0, 4).equals(MAGIC)) {
      throw new Error("not an ANN1 envelope");
    }
    const base = head.subarray(4, 12);
    const buf = Buffer.alloc(CHUNK + 16);
    let i = 0;
    let pos = 12;
    while (pos < size) {
      const want = Math.min(CHUNK + 16, size - pos);
      const n = readSync(inFd, buf, 0, want, pos);
      if (n < 17) throw new Error("truncated ANN1 envelope");
      pos += n;
      const d = createDecipheriv("aes-256-gcm", key, nonce(base, i++));
      d.setAuthTag(buf.subarray(n - 16, n));
      let plain;
      try {
        plain = Buffer.concat([d.update(buf.subarray(0, n - 16)), d.final()]);
      } catch {
        throw new Error(`decrypt failed (wrong key or corrupt data) at chunk ${i - 1}`);
      }
      writeAll(outFd, plain);
    }
    fsyncSync(outFd);
  } catch (e) {
    closeSync(inFd);
    closeSync(outFd);
    rmSync(dst, { force: true });
    throw e;
  }
  closeSync(inFd);
  closeSync(outFd);
}
