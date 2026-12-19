// Node storage adapter for private-fetch core (fs-backed random access). Test/CLI use.
import { openSync, closeSync, writeSync, readSync, statSync, mkdirSync, ftruncateSync, readFileSync, writeFileSync, renameSync, rmSync } from "node:fs";
import { join, dirname } from "node:path";

export function nodeStorage(root) {
  const fds = new Map();
  const abs = (p) => join(root, p);
  const fd = (p) => { if (!fds.has(p)) fds.set(p, openSync(abs(p), "r+")); return fds.get(p); };
  return {
    async ensureDir(dir) { if (dir) mkdirSync(abs(dir), { recursive: true }); },
    async fileSize(p) { try { return statSync(abs(p)).size; } catch { return -1; } },
    async writeAt(p, offset, bytes) {
      mkdirSync(dirname(abs(p)), { recursive: true });
      const h = fd(p);
      let off = 0;
      const buf = Buffer.from(bytes.buffer ?? bytes, bytes.byteOffset ?? 0, bytes.length);
      while (off < buf.length) off += writeSync(h, buf, off, buf.length - off, offset + off);
    },
    async truncate(p, size) {
      mkdirSync(dirname(abs(p)), { recursive: true });
      if (fds.has(p)) { closeSync(fds.get(p)); fds.delete(p); }
      const h = openSync(abs(p), "w"); ftruncateSync(h, size); closeSync(h);
    },
    async readAt(p, offset, length) {
      const h = openSync(abs(p), "r");
      try {
        const buf = Buffer.alloc(length); let got = 0;
        while (got < length) { const n = readSync(h, buf, got, length - got, offset + got); if (n === 0) break; got += n; }
        return new Uint8Array(buf.subarray(0, got));
      } finally { closeSync(h); }
    },
    async readAll(p) { return new Uint8Array(readFileSync(abs(p))); },
    async writeAll(p, bytes) { mkdirSync(dirname(abs(p)), { recursive: true }); writeFileSync(abs(p), Buffer.from(bytes)); },
    async rename(a, b) { if (fds.has(a)) { closeSync(fds.get(a)); fds.delete(a); } mkdirSync(dirname(abs(b)), { recursive: true }); renameSync(abs(a), abs(b)); },
    async remove(p) { if (fds.has(p)) { closeSync(fds.get(p)); fds.delete(p); } rmSync(abs(p), { force: true }); },
    close() { for (const h of fds.values()) closeSync(h); fds.clear(); },
  };
}
