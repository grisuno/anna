import { mkdirSync, writeFileSync } from "node:fs";
import { basename, join } from "node:path";
import WebTorrent from "webtorrent";

const args = process.argv.slice(2);
const target = args[0];
if (!target) {
  console.error("usage: node seed_node.mjs <file-or-folder> [--tracker url] [--out-dir dir]");
  process.exit(2);
}

let tracker = null;
let outDir = null;
const webseeds = [];
let isPrivate = false;
for (let index = 1; index < args.length; index++) {
  if (args[index] === "--tracker") tracker = args[++index];
  else if (args[index] === "--out-dir") outDir = args[++index];
  else if (args[index] === "--webseed") webseeds.push(args[++index]);
  else if (args[index] === "--private") isPrivate = true;
  else {
    console.error(`unknown option: ${args[index]}`);
    process.exit(2);
  }
}

const client = new WebTorrent(isPrivate ? { dht: false } : {});
client.on("error", (error) => console.error("seeder error:", error));

client.seed(
  target,
  {
    announce: tracker ? [tracker] : [],
    ...(webseeds.length ? { urlList: webseeds } : {}),
    ...(isPrivate ? { private: true } : {}),
  },
  (torrent) => {
  const name = basename(torrent.name || target);
  if (outDir) {
    mkdirSync(outDir, { recursive: true });
    writeFileSync(join(outDir, `${name}.magnet`), torrent.magnetURI + "\n");
    writeFileSync(join(outDir, `${name}.torrent`), torrent.torrentFile);
    writeFileSync(
      join(outDir, `${name}.seed.json`),
      JSON.stringify(
        {
          magnet: torrent.magnetURI,
          webseeds,
          infoHash: torrent.infoHash,
          files: torrent.files.map((file) => ({ name: file.name, length: file.length })),
        },
        null,
        2,
      ) + "\n",
    );
  }
    console.log("SEED_READY");
    console.log(`magnet   ${torrent.magnetURI}`);
    console.log(`infohash ${torrent.infoHash}`);
    console.log(`files    ${torrent.files.length}`);
  },
);

function stop() {
  if (client.destroyed) process.exit(0);
  client.destroy(() => process.exit(0));
}
process.on("SIGINT", stop);
process.on("SIGTERM", stop);
