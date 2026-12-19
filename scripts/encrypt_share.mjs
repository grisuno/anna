#!/usr/bin/env node
// anna private share: encrypt a file/folder into opaque blobs + encrypted manifest.
// Usage: encrypt_share.mjs <path> [--out DIR] [--key B64URL]
// Then: anna torrent create <staging> --private  and append "#k=<key>" to the magnet.
import { randomBytes } from "node:crypto";
import { mkdirSync, readdirSync, statSync, lstatSync, writeFileSync, rmSync } from "node:fs";
import { basename, join, relative } from "node:path";
import { encryptFile, newKey, keyToB64url, keyFromB64url } from "./anna_crypto.mjs";

function collect(root) {
  const st = lstatSync(root);
  if (st.isSymbolicLink()) throw new Error("refusing to share a symlink");
  if (st.isFile()) return [{ abs: root, rel: basename(root) }];
  if (!st.isDirectory()) throw new Error("path must be a file or directory");
  const out = [];
  const walk = (dir) => {
    for (const name of readdirSync(dir).sort()) {
      const abs = join(dir, name);
      const s = lstatSync(abs);
      if (s.isSymbolicLink()) throw new Error("refusing to share a symlink");
      if (s.isDirectory()) walk(abs);
      else if (s.isFile()) out.push({ abs, rel: relative(root, abs).split(/[\\/]/).join("/") });
    }
  };
  walk(root);
  if (!out.length) throw new Error("directory has no regular files");
  return out;
}

export function encryptTree(src, staging, master) {
  const files = collect(src);
  mkdirSync(staging, { recursive: true });
  const manifest = { v: 1, name: basename(src), files: [] };
  let total = 0;
  files.forEach((f, i) => {
    const blob = `${i}.bin`;
    encryptFile(f.abs, join(staging, blob), master, blob);
    const length = statSync(f.abs).size;
    total += length;
    manifest.files.push({ blob, path: f.rel, length });
  });
  const tmp = join(staging, ".m.tmp");
  writeFileSync(tmp, JSON.stringify(manifest));
  encryptFile(tmp, join(staging, "m.anna"), master, "m.anna");
  rmSync(tmp, { force: true });
  return { manifest, total };
}

const isMain = process.argv[1] && import.meta.url.endsWith(process.argv[1].split("/").pop());
if (isMain) {
  const args = process.argv.slice(2);
  let out = "anna-encrypted", keyB64 = "";
  const pos = [];
  for (let i = 0; i < args.length; i++) {
    if (args[i] === "--out") out = args[++i];
    else if (args[i] === "--key") keyB64 = args[++i];
    else pos.push(args[i]);
  }
  const src = pos[0];
  if (!src) {
    console.error("usage: encrypt_share.mjs <path> [--out DIR] [--key B64URL]");
    process.exit(1);
  }
  const master = keyB64 ? keyFromB64url(keyB64) : newKey();
  const staging = join(out, `anna-${randomBytes(4).toString("hex")}`);
  const { manifest, total } = encryptTree(src, staging, master);
  console.log(JSON.stringify({
    staging,
    key: keyToB64url(master),
    fragment: `#k=${keyToB64url(master)}`,
    files: manifest.files.length,
    plaintextBytes: total,
    next: `anna torrent create ${staging} --private --out share.torrent --magnet-out share.magnet  # then append the fragment to the magnet`,
  }, null, 2));
}
