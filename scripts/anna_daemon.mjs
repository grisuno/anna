#!/usr/bin/env node
import { randomBytes, timingSafeEqual } from "node:crypto";
import { mkdtempSync } from "node:fs";
import { createServer } from "node:http";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { pathToFileURL } from "node:url";
import WebTorrent from "webtorrent";
import { guardMetadata, inspectAdd } from "./torrent_guard.mjs";

const port = Number(process.env.PORT ?? 6880);
const generatedToken = !process.env.ANNA_DAEMON_TOKEN;
const token = process.env.ANNA_DAEMON_TOKEN ?? randomBytes(16).toString("hex");
const downloadDir = process.env.ANNA_DAEMON_DOWNLOAD_DIR ?? mkdtempSync(join(tmpdir(), "anna-daemon-"));
const maxAddBytes = 16 * 1024 * 1024;

function authorized(req) {
  if (!token) return true;
  const given = Buffer.from((req.headers.authorization ?? "").replace(/^Bearer /i, ""));
  const expected = Buffer.from(token);
  return given.length === expected.length && timingSafeEqual(given, expected);
}
export const client = new WebTorrent();
client.on("error", (error) => console.error("daemon error:", error));

const page = `<!doctype html>
<html><head><meta charset="utf-8"><title>anna daemon</title>
<style>
:root{--bg:#05010d;--fg:#e8f9ff;--cyan:#00f0ff;--pink:#ff2bd6}
*{box-sizing:border-box}
body{background:radial-gradient(circle at 20% 0%,#1a0b2e 0,var(--bg) 55%);color:var(--fg);font:14px/1.5 ui-monospace,Menlo,monospace;max-width:860px;margin:2rem auto;padding:0 1rem;min-height:100vh}
h1{color:var(--cyan);text-transform:uppercase;letter-spacing:.18em;text-shadow:0 0 12px var(--cyan)}
textarea,input{background:#0b0518;border:1px solid var(--cyan);color:var(--fg);padding:.5rem;box-shadow:0 0 8px #00f0ff33}
textarea{width:100%;height:4.5rem;font-family:inherit;resize:vertical}
button{background:var(--pink);border:0;color:#0b0518;font-weight:700;padding:.5rem 1.2rem;text-transform:uppercase;letter-spacing:.1em;box-shadow:0 0 14px #ff2bd680;cursor:pointer}
table{width:100%;border-collapse:collapse;margin-top:1.5rem}
th{color:var(--pink);text-transform:uppercase;font-size:.75rem;letter-spacing:.12em}
td,th{border-bottom:1px solid #2a1445;padding:.45rem;text-align:left}
a{color:var(--cyan)}
progress{accent-color:var(--pink);width:130px}
</style>
</head><body>
<h1>anna daemon</h1>
<p>Paste a magnet link, an infohash or open a .torrent file. Files stream from this machine only.</p>
<form id="f"><textarea id="m" placeholder="magnet:?xt=... or infohash"></textarea>
<p><input type="file" id="t" accept=".torrent,application/x-bittorrent"> <input type="password" id="k" placeholder="token (if set)"> <button>Add</button> <span id="s"></span></p></form>
<table><thead><tr><th>Name</th><th>Progress</th><th>Peers</th><th>Files</th></tr></thead><tbody id="rows"></tbody></table>
<script>
const f=document.getElementById("f"),m=document.getElementById("m"),t=document.getElementById("t"),k=document.getElementById("k"),s=document.getElementById("s"),rows=document.getElementById("rows");
k.value=localStorage.getItem("anna-token")||"";
k.addEventListener("change",()=>localStorage.setItem("anna-token",k.value));
f.addEventListener("submit",async(e)=>{e.preventDefault();
  const file=t.files[0];
  const body=file?await file.arrayBuffer():m.value.trim();
  if(!body||(!file&&!m.value.trim()))return;
  const res=await fetch("/api/add",{method:"POST",body,headers:k.value?{authorization:"Bearer "+k.value}:{}});
  s.textContent=res.ok?"":"add failed: "+res.status;
  if(!res.ok)return;
  m.value="";t.value="";});
async function poll(){
  const res=await fetch("/api/torrents",{headers:k.value?{authorization:"Bearer "+k.value}:{}});
  if(res.status===401){rows.replaceChildren();const tr=document.createElement("tr");const td=document.createElement("td");td.textContent="token required: paste it above";td.colSpan=4;tr.append(td);rows.append(tr);return;}
  const data=await res.json();
  rows.replaceChildren();
  for(const tor of data.torrents){
    const tr=document.createElement("tr");
    const name=document.createElement("td");name.textContent=tor.name;tr.append(name);
    const prog=document.createElement("td");const p=document.createElement("progress");p.value=tor.progress;p.max=1;tr.append(prog);prog.append(p,document.createTextNode(" "+(tor.progress*100).toFixed(0)+"%"));
    const peers=document.createElement("td");peers.textContent=String(tor.peers);tr.append(peers);
    const files=document.createElement("td");
    for(const file of tor.files){
      if(tor.done){const a=document.createElement("a");a.href="#";a.textContent=file.path;a.addEventListener("click",async(event)=>{event.preventDefault();
        const res=await fetch("/api/file?hash="+tor.infoHash+"&path="+encodeURIComponent(file.path),{headers:k.value?{authorization:"Bearer "+k.value}:{}});
        if(!res.ok){s.textContent="download failed: "+res.status;return;}
        const url=URL.createObjectURL(await res.blob());const link=document.createElement("a");link.href=url;link.download=file.name;link.click();
        setTimeout(()=>URL.revokeObjectURL(url),60000);});files.append(a);}
      else {files.append(document.createTextNode(file.path+" "));}
      files.append(document.createElement("br"));
    }
    tr.append(files);rows.append(tr);
  }
}
setInterval(poll,1000);poll();
</script></body></html>`;

const send = (res, code, type, body) => {
  res.writeHead(code, { "content-type": type });
  res.end(body);
};

export function parseRange(header, size) {
  if (!header) return null;
  const match = /^bytes=(\d*)-(\d*)$/.exec(header.trim());
  if (!match) return null;
  const [, rawStart, rawEnd] = match;
  if (rawStart === "" && rawEnd === "") return "invalid";
  let start;
  let end;
  if (rawStart === "") {
    const suffix = Number(rawEnd);
    if (suffix === 0) return "invalid";
    start = Math.max(0, size - suffix);
    end = size - 1;
  } else {
    start = Number(rawStart);
    end = rawEnd === "" ? size - 1 : Math.min(Number(rawEnd), size - 1);
  }
  if (start >= size || start > end) return "invalid";
  return { start, end };
}

export function serveFile(req, res, file, disposition) {
  const size = file.length;
  const headers = { "accept-ranges": "bytes", "content-type": "application/octet-stream" };
  if (disposition) headers["content-disposition"] = disposition;
  const range = parseRange(req.headers.range, size);
  if (range === "invalid") {
    res.writeHead(416, { ...headers, "content-range": `bytes */${size}` });
    res.end();
    return;
  }
  if (range) {
    headers["content-range"] = `bytes ${range.start}-${range.end}/${size}`;
    headers["content-length"] = String(range.end - range.start + 1);
    res.writeHead(206, headers);
    file.createReadStream({ start: range.start, end: range.end }).pipe(res);
    return;
  }
  headers["content-length"] = String(size);
  res.writeHead(200, headers);
  file.createReadStream().pipe(res);
}

const server = createServer(async (req, res) => {
  const url = new URL(req.url, `http://${req.headers.host}`);
  if (req.method === "GET" && url.pathname === "/") {
    return send(res, 200, "text/html; charset=utf-8", page);
  }
  if (req.method === "POST" && url.pathname === "/api/add") {
    if (!authorized(req)) return send(res, 401, "application/json", JSON.stringify({ error: "unauthorized" }));
    const chunks = [];
    let size = 0;
    for await (const chunk of req) {
      size += chunk.length;
      if (size > maxAddBytes) return send(res, 413, "application/json", JSON.stringify({ error: "body too large" }));
      chunks.push(chunk);
    }
    const body = Buffer.concat(chunks);
    try {
      const source = await inspectAdd(body, { resolveDns: true });
      const torrent = client.add(source, { path: downloadDir });
      torrent.on("metadata", () => {
        try {
          guardMetadata(torrent);
        } catch (error) {
          console.error("rejected torrent metadata:", error.message);
        }
      });
      return send(res, 200, "application/json", JSON.stringify({ infoHash: torrent.infoHash ?? null }));
    } catch (error) {
      return send(res, 400, "application/json", JSON.stringify({ error: String(error.message ?? error) }));
    }
  }
  if (req.method === "GET" && url.pathname === "/api/torrents") {
    if (!authorized(req)) return send(res, 401, "application/json", JSON.stringify({ error: "unauthorized" }));
    const torrents = client.torrents.map((torrent) => ({
      infoHash: torrent.infoHash,
      name: torrent.name,
      progress: torrent.progress,
      peers: torrent.numPeers,
      done: torrent.done,
      files: torrent.files.map((file) => ({ name: file.name, path: file.path, length: file.length })),
    }));
    return send(res, 200, "application/json", JSON.stringify({ torrents }));
  }
  if (req.method === "GET" && url.pathname === "/api/file") {
    if (!authorized(req)) return send(res, 401, "application/json", JSON.stringify({ error: "unauthorized" }));
    const torrent = client.torrents.find((entry) => entry.infoHash === url.searchParams.get("hash"));
    const file = torrent?.files.find((entry) => entry.path === url.searchParams.get("path"));
    if (!file) return send(res, 404, "text/plain", "not found");
    serveFile(req, res, file, `attachment; filename="${file.name}"`);
    return;
  }
  if (url.pathname.replace(/\/{2,}/g, "/").startsWith("/webseed/")) {
    res.setHeader("access-control-allow-origin", "*");
    res.setHeader("access-control-expose-headers", "accept-ranges, content-length, content-range");
    if (req.method === "OPTIONS") {
      res.setHeader("access-control-allow-methods", "GET, HEAD");
      res.setHeader("access-control-allow-headers", "range");
      res.writeHead(204);
      return res.end();
    }
    if (req.method === "GET" || req.method === "HEAD") {
      const [, , hash, ...segments] = url.pathname.replace(/\/{2,}/g, "/").split("/");
      const torrent = client.torrents.find((entry) => entry.infoHash === hash.toLowerCase());
      const wanted = segments.map(decodeURIComponent).filter(Boolean).join("/");
      let file = torrent?.files.find((entry) => entry.path === wanted);
      if (!file && torrent?.files.length === 1) {
        const only = torrent.files[0];
        if (!wanted || wanted === only.name || wanted.endsWith("/" + only.name)) file = only;
      }
      if (!file && torrent && wanted) {
        file =
          torrent.files.find((entry) => entry.path === `${torrent.name}/${wanted}`) ??
          torrent.files.find((entry) => entry.path.replace(`${torrent.name}/`, "") === wanted);
      }
      if (!file) return send(res, 404, "text/plain", "not found");
      if (req.method === "HEAD") {
        res.writeHead(200, { "accept-ranges": "bytes", "content-length": String(file.length) });
        return res.end();
      }
      serveFile(req, res, file);
      return;
    }
    return send(res, 405, "text/plain", "method not allowed");
  }
  send(res, 404, "text/plain", "not found");
});

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  server.listen(port, "127.0.0.1", () => {
    console.log(`anna daemon: http://127.0.0.1:${port}`);
    console.log(`download dir: ${downloadDir}`);
    if (generatedToken) console.log(`control token (generated): ${token}`);
  });
}
