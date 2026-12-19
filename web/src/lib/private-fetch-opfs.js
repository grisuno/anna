// Browser OPFS storage adapter for private-fetch core.
// Main-thread async OPFS (Chromium; Firefox with OPFS). Random access via createWritable+seek.
// rename uses move() (O(1), preserves streaming RAM). For heavy use, move to a Worker with
// createSyncAccessHandle. Verify in a real browser with web/e2e/private.spec.ts.
export async function opfsStorage(rootName = "anna-private") {
  const rootDir = await navigator.storage.getDirectory();
  const root = await rootDir.getDirectoryHandle(rootName, { create: true });
  async function dirHandle(path, create) {
    let dir = root;
    for (const part of path.split("/").filter(Boolean)) dir = await dir.getDirectoryHandle(part, { create });
    return dir;
  }
  async function fileHandle(path, create) {
    const i = path.lastIndexOf("/");
    const dir = await dirHandle(i >= 0 ? path.slice(0, i) : "", create);
    return dir.getFileHandle(path.slice(i + 1), { create });
  }
  return {
    async ensureDir(dir) { if (dir) await dirHandle(dir, true); },
    async fileSize(p) { try { return (await (await fileHandle(p, false)).getFile()).size; } catch { return -1; } },
    async writeAt(p, offset, bytes) {
      const fh = await fileHandle(p, true);
      const w = await fh.createWritable({ keepExistingData: true });
      try { await w.seek(offset); await w.write(bytes); } finally { await w.close(); }
    },
    async truncate(p, size) {
      const fh = await fileHandle(p, true);
      const w = await fh.createWritable({ keepExistingData: false });
      try { await w.truncate(size); } finally { await w.close(); }
    },
    async readAt(p, offset, length) {
      const file = await (await fileHandle(p, false)).getFile();
      return new Uint8Array(await file.slice(offset, offset + length).arrayBuffer());
    },
    async readAll(p) { return new Uint8Array(await (await (await fileHandle(p, false)).getFile()).arrayBuffer()); },
    async writeAll(p, bytes) {
      const fh = await fileHandle(p, true);
      const w = await fh.createWritable({ keepExistingData: false });
      try { await w.write(bytes); } finally { await w.close(); }
    },
    async rename(a, b) {
      const fh = await fileHandle(a, false);
      const i = b.lastIndexOf("/");
      const destDir = await dirHandle(i >= 0 ? b.slice(0, i) : "", true);
      const destName = b.slice(i + 1);
      if (typeof fh.move === "function") { await fh.move(destDir, destName); return; }
      const data = await this.readAll(a); // fallback only (memory-bound)
      await this.writeAll(b, data);
      await this.remove(a);
    },
    async remove(p) {
      const i = p.lastIndexOf("/");
      const dir = await dirHandle(i >= 0 ? p.slice(0, i) : "", false);
      try { await dir.removeEntry(p.slice(i + 1), { recursive: false }); } catch {}
    },
    async exportFile(p) { return (await fileHandle(p, false)).getFile(); },
  };
}
