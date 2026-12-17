import createTorrent from "create-torrent";
import parseTorrent from "parse-torrent";

const target = process.argv[2];
const pieceLength = Number(process.argv[3]);
if (!target || !pieceLength) throw new Error("usage: node torrent_compare.mjs <path> <pieceLength>");

createTorrent(target, { pieceLength }, async (error, buffer) => {
  if (error) {
    console.error(error);
    process.exit(1);
  }
  const parsed = await parseTorrent(buffer);
  console.log(
    JSON.stringify({
      infoHash: parsed.infoHash,
      pieceLength: parsed.pieceLength,
      length: parsed.length,
      files: (parsed.files ?? []).map((file) => ({ path: file.path, length: file.length })),
    }),
  );
});
