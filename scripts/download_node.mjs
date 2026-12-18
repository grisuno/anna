#!/usr/bin/env node
import WebTorrent from "webtorrent";

const args = process.argv.slice(2);
const flags = new Set(args.filter((argument) => argument.startsWith("--")));
const [source, path = "downloads"] = args.filter((argument) => !argument.startsWith("--"));
if (!source) {
  console.error("usage: download_node.mjs <magnet|.torrent> [dir] [--no-lsd]");
  process.exit(1);
}

const client = new WebTorrent(flags.has("--no-lsd") ? { lsd: false, dht: false } : {});
const torrent = client.add(source, { path });
let last = 0;

const index = process.env.ANNA_GATEWAY_URL;
let currentWebseed = "";
let polling = false;
if (index) {
  setInterval(async () => {
    if (polling) return;
    polling = true;
    try {
      const response = await fetch(index.replace(/\/$/, "") + "/api/entries");
      const data = await response.json();
      const entry = data.entries.find((item) =>
        item.infohash.toLowerCase().endsWith(torrent.infoHash.toLowerCase()),
      );
      const metadata = entry?.metadataCID ?? "";
      if (!metadata.startsWith("data:application/json;base64,")) return;
      const payload = JSON.parse(Buffer.from(metadata.split(",", 2)[1], "base64").toString());
      const ws = new URLSearchParams(payload.magnet.split("?")[1]).get("ws");
      if (ws && ws !== currentWebseed) {
        currentWebseed = ws;
        torrent.addWebSeed(ws);
        console.log(`webseed: ${ws}`);
      }
    } catch {}
    polling = false;
  }, 5000).unref();
}

torrent.on("download", () => {
  const now = Date.now();
  if (now - last < 1000) return;
  last = now;
  const percent = (torrent.progress * 100).toFixed(1);
  const speed = (torrent.downloadSpeed / 1024).toFixed(0);
  process.stdout.write(`\r${percent}% peers=${torrent.numPeers} speed=${speed} KiB/s`);
});

torrent.on("done", () => {
  process.stdout.write("\n");
  console.log(`done: ${torrent.length} bytes from ${torrent.numPeers} peer(s)`);
  for (const file of torrent.files) {
    console.log(`${file.path} -> ${file.length} bytes`);
  }
  client.destroy(() => process.exit(0));
});

process.on("SIGINT", () => client.destroy(() => process.exit(130)));
