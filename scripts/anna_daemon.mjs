#!/usr/bin/env node
import { createServer } from "node:http";
import WebTorrent from "webtorrent";

const port = Number(process.env.PORT ?? 6880);
const client = new WebTorrent();
client.on("error", (error) => console.error("daemon error:", error));

const page = `<!doctype html>
<html><head><meta charset="utf-8"><title>anna daemon</title>
<style>body{font:14px system-ui;max-width:820px;margin:2rem auto;padding:0 1rem}textarea{width:100%;height:4rem;font-family:monospace}table{width:100%;border-collapse:collapse;margin-top:1rem}td,th{border-bottom:1px solid #ddd;padding:.35rem;text-align:left}progress{width:120px}</style>
</head><body>
<h1>anna daemon</h1>
<p>Paste a magnet link, an infohash or open a .torrent file. Files stream from this machine only.</p>
<form id="f"><textarea id="m" placeholder="magnet:?xt=... or infohash"></textarea>
<p><input type="file" id="t" accept=".torrent,application/x-bittorrent"> <button>Add</button></p></form>
<table><thead><tr><th>Name</th><th>Progress</th><th>Peers</th><th>Files</th></tr></thead><tbody id="rows"></tbody></table>
<script>
const f=document.getElementById("f"),m=document.getElementById("m"),t=document.getElementById("t"),rows=document.getElementById("rows");
f.addEventListener("submit",async(e)=>{e.preventDefault();
  const file=t.files[0];
  const body=file?await file.arrayBuffer():m.value.trim();
  if(!body||(!file&&!m.value.trim()))return;
  await fetch("/api/add",{method:"POST",body});
  m.value="";t.value="";});
async function poll(){
  const data=await (await fetch("/api/torrents")).json();
  rows.replaceChildren();
  for(const tor of data.torrents){
    const tr=document.createElement("tr");
    const name=document.createElement("td");name.textContent=tor.name;tr.append(name);
    const prog=document.createElement("td");const p=document.createElement("progress");p.value=tor.progress;p.max=1;tr.append(prog);prog.append(p,document.createTextNode(" "+(tor.progress*100).toFixed(0)+"%"));
    const peers=document.createElement("td");peers.textContent=String(tor.peers);tr.append(peers);
    const files=document.createElement("td");
    for(const file of tor.files){
      if(tor.done){const a=document.createElement("a");a.href="/api/file?hash="+tor.infoHash+"&path="+encodeURIComponent(file.path);a.textContent=file.path;a.download=file.name;files.append(a);}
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

const server = createServer(async (req, res) => {
  const url = new URL(req.url, `http://${req.headers.host}`);
  if (req.method === "GET" && url.pathname === "/") {
    return send(res, 200, "text/html; charset=utf-8", page);
  }
  if (req.method === "POST" && url.pathname === "/api/add") {
    const chunks = [];
    for await (const chunk of req) chunks.push(chunk);
    const body = Buffer.concat(chunks);
    const text = body.toString("utf8").trim();
    try {
      const torrent =
        text.startsWith("magnet:") || /^(0x)?[0-9a-f]{40,64}$/i.test(text)
          ? client.add(text)
          : client.add(new Uint8Array(body));
      return send(res, 200, "application/json", JSON.stringify({ infoHash: torrent.infoHash ?? null }));
    } catch (error) {
      return send(res, 400, "application/json", JSON.stringify({ error: String(error) }));
    }
  }
  if (req.method === "GET" && url.pathname === "/api/torrents") {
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
    const torrent = client.torrents.find((entry) => entry.infoHash === url.searchParams.get("hash"));
    const file = torrent?.files.find((entry) => entry.path === url.searchParams.get("path"));
    if (!file) return send(res, 404, "text/plain", "not found");
    res.writeHead(200, {
      "content-type": "application/octet-stream",
      "content-disposition": `attachment; filename="${file.name}"`,
    });
    file.createReadStream().pipe(res);
    return;
  }
  send(res, 404, "text/plain", "not found");
});

server.listen(port, "127.0.0.1", () => {
  console.log(`anna daemon: http://127.0.0.1:${port}`);
});
