#!/usr/bin/env node
// Read-only webseed data plane for the Tor onion. No control endpoints. Zero deps.
// Serves <stagingDir> under /webseed/<infohash>/<path> with Range + CORS.
import { createServer } from "node:http";
import { createReadStream, readdirSync, lstatSync } from "node:fs";
import { join, basename, relative } from "node:path";

const [stagingDir, infoHash, portArg] = process.argv.slice(2);
if (!stagingDir || !infoHash) {
  console.error("usage: webseed_onion.mjs <stagingDir> <infohash> [port]");
  process.exit(1);
}
const port = Number(portArg ?? 6880);
const torrentName = basename(stagingDir);
const files = [];
(function walk(dir) {
  for (const n of readdirSync(dir).sort()) {
    const p = join(dir, n);
    const s = lstatSync(p);
    if (s.isSymbolicLink()) continue;
    if (s.isDirectory()) walk(p);
    else if (s.isFile()) files.push({
      path: `${torrentName}/${relative(stagingDir, p).split(/[\\/]/).join("/")}`,
      name: n, length: s.size, abs: p,
    });
  }
})(stagingDir);

function parseRange(header, size) {
  if (!header) return null;
  const m = /^bytes=(\d*)-(\d*)$/.exec(header.trim());
  if (!m) return null;
  const [, a, b] = m;
  if (a === "" && b === "") return "invalid";
  let start, end;
  if (a === "") { const n = Number(b); if (!n) return "invalid"; start = Math.max(0, size - n); end = size - 1; }
  else { start = Number(a); end = b === "" ? size - 1 : Math.min(Number(b), size - 1); }
  return (start >= size || start > end) ? "invalid" : { start, end };
}

const server = createServer((req, res) => {
  const url = new URL(req.url, "http://x");
  const norm = url.pathname.replace(/\/{2,}/g, "/");
  if (!norm.startsWith("/webseed/")) { res.writeHead(404); return res.end("not found"); }
  res.setHeader("access-control-allow-origin", "*");
  res.setHeader("access-control-expose-headers", "accept-ranges, content-length, content-range");
  if (req.method === "OPTIONS") {
    res.setHeader("access-control-allow-methods", "GET, HEAD");
    res.setHeader("access-control-allow-headers", "range");
    res.writeHead(204); return res.end();
  }
  if (req.method !== "GET" && req.method !== "HEAD") { res.writeHead(405); return res.end(); }
  const [, , hash, ...seg] = norm.split("/");
  if (hash.toLowerCase() !== infoHash.toLowerCase()) { res.writeHead(404); return res.end("not found"); }
  const wanted = seg.map(decodeURIComponent).filter(Boolean).join("/");
  let f = files.find((e) => e.path === wanted);
  if (!f && files.length === 1) { const o = files[0]; if (!wanted || wanted === o.name || wanted.endsWith("/" + o.name)) f = o; }
  if (!f && wanted) f = files.find((e) => e.path === `${torrentName}/${wanted}`)
    ?? files.find((e) => e.path.replace(`${torrentName}/`, "") === wanted);
  if (!f) { res.writeHead(404); return res.end("not found"); }
  if (req.method === "HEAD") { res.writeHead(200, { "accept-ranges": "bytes", "content-length": String(f.length) }); return res.end(); }
  const headers = { "accept-ranges": "bytes", "content-type": "application/octet-stream" };
  const r = parseRange(req.headers.range, f.length);
  if (r === "invalid") { res.writeHead(416, { ...headers, "content-range": `bytes */${f.length}` }); return res.end(); }
  if (r) {
    headers["content-range"] = `bytes ${r.start}-${r.end}/${f.length}`;
    headers["content-length"] = String(r.end - r.start + 1);
    res.writeHead(206, headers);
    return createReadStream(f.abs, { start: r.start, end: r.end }).pipe(res);
  }
  headers["content-length"] = String(f.length);
  res.writeHead(200, headers);
  createReadStream(f.abs).pipe(res);
});
server.on("error", (error) => {
  console.error(`webseed onion backend failed on port ${port}: ${error.message}`);
  process.exit(1);
});
server.listen(port, "127.0.0.1", () => console.log(`webseed onion backend: http://127.0.0.1:${port} (${files.length} files)`));
