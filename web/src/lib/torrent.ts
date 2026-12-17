import WebTorrent from "webtorrent";
import type { Torrent } from "webtorrent";
import { downloadBlob } from "./files";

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

export function addMagnet(magnet: string): Torrent {
  return torrentClient().add(magnet);
}

export async function saveTorrentFile(torrent: Torrent, name: string): Promise<void> {
  const file = torrent.files.find((candidate) => candidate.name === name);
  if (!file) throw new Error(`file ${name} not found in torrent`);
  downloadBlob(await file.blob(), name);
}
