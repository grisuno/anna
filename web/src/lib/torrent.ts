import WebTorrent from "webtorrent";
import type { Torrent } from "webtorrent";
import { downloadBlob } from "./files";
import { magnetFromInfohash } from "./magnet";

let client: WebTorrent | null = null;

export function torrentClient(): WebTorrent {
  if (!client) {
    client = new WebTorrent();
    client.on("error", (error) => console.error("torrent client error", error));
  }
  return client;
}

export interface Seeded {
  magnetURI: string;
  infoHash: string;
}

export function seedFile(file: File, trackers: string[]): Promise<Seeded> {
  return new Promise((resolve, reject) => {
    const torrent = torrentClient().seed(file, { announce: trackers }, (ready) =>
      resolve({ magnetURI: ready.magnetURI, infoHash: ready.infoHash }),
    );
    torrent.on("error", reject);
  });
}

export interface TorrentSnapshot {
  progress: number;
  downloadSpeed: number;
  uploadSpeed: number;
  peers: number;
  done: boolean;
  files: { name: string; length: number }[];
}

export function snapshot(torrent: Torrent): TorrentSnapshot {
  return {
    progress: torrent.progress,
    downloadSpeed: torrent.downloadSpeed,
    uploadSpeed: torrent.uploadSpeed,
    peers: torrent.numPeers,
    done: torrent.done,
    files: torrent.files.map((file) => ({ name: file.name, length: file.length })),
  };
}

export function addSource(source: string | Uint8Array, trackers: string[] = []): Torrent {
  if (source instanceof Uint8Array) {
    return torrentClient().add(source, { announce: trackers });
  }
  const [base] = source.trim().split("#");
  if (/^magnet:/i.test(base)) {
    return torrentClient().add(base, { announce: trackers });
  }
  if (/^(0x)?[0-9a-f]{40}$/i.test(base) || /^(0x)?[0-9a-f]{64}$/i.test(base)) {
    return torrentClient().add(magnetFromInfohash(base, { trackers }));
  }
  throw new Error("paste a magnet link, an infohash or choose a .torrent file");
}

export async function saveTorrentFile(torrent: Torrent, name: string): Promise<void> {
  const file = torrent.files.find((candidate) => candidate.name === name);
  if (!file) throw new Error(`file ${name} not found in torrent`);
  downloadBlob(await file.blob(), name);
}
