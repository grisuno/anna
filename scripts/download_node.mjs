#!/usr/bin/env node
import WebTorrent from "webtorrent";

const [source, path = "downloads"] = process.argv.slice(2);
if (!source) {
  console.error("usage: download_node.mjs <magnet|.torrent> [dir]");
  process.exit(1);
}

const client = new WebTorrent();
const torrent = client.add(source, { path });
let last = 0;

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
