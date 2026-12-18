import { useEffect, useState } from "react";
import type { Torrent } from "webtorrent";
import { decrypt, secretKeyOf } from "../lib/crypto";
import { downloadBlob } from "../lib/files";
import { loadIdentity } from "../lib/storage";
import { GATEWAY_URL } from "../lib/config";
import { trackerUrlFor } from "../lib/magnet";
import { addSource, saveTorrentFile, snapshot, type TorrentSnapshot } from "../lib/torrent";

export function DownloadPanel({ initialMagnet }: { initialMagnet: string }) {
  const [magnet, setMagnet] = useState(initialMagnet);
  const [torrent, setTorrent] = useState<Torrent | null>(null);
  const [state, setState] = useState<TorrentSnapshot | null>(null);
  const [error, setError] = useState("");

  useEffect(() => {
    setMagnet(initialMagnet);
  }, [initialMagnet]);

  useEffect(() => {
    if (!torrent) return;
    setState(snapshot(torrent));
    const timer = setInterval(() => setState(snapshot(torrent)), 500);
    return () => clearInterval(timer);
  }, [torrent]);

  const start = () => {
    try {
      setError("");
      setTorrent(addSource(magnet, [trackerUrlFor(GATEWAY_URL)]));
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : String(cause));
    }
  };

  const addTorrentFile = async (file: File) => {
    try {
      setError("");
      setTorrent(
        addSource(new Uint8Array(await file.arrayBuffer()), [trackerUrlFor(GATEWAY_URL)]),
      );
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : String(cause));
    }
  };

  const save = async (name: string) => {
    if (!torrent) return;
    try {
      await saveTorrentFile(torrent, name);
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : String(cause));
    }
  };

  const decryptFile = async (file: File) => {
    try {
      const identity = loadIdentity();
      if (!identity) throw new Error("Generate or import an identity first.");
      const envelope = JSON.parse(await file.text());
      const plaintext = await decrypt(envelope, secretKeyOf(identity));
      const copy = new Uint8Array(plaintext.length);
      copy.set(plaintext);
      downloadBlob(new Blob([copy]), file.name.replace(/\.anna$/, ""));
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : String(cause));
    }
  };

  return (
    <section>
      <h2>Download</h2>
      <p className="hint">
        Peers are discovered through the gateway tracker and transferred over WebRTC. The
        infohash is the content root: WebTorrent verifies every piece.
      </p>
      <form
        onSubmit={(event) => {
          event.preventDefault();
          start();
        }}
      >
        <input
          value={magnet}
          onChange={(event) => setMagnet(event.target.value)}
          placeholder="magnet:?xt=... or an infohash"
          className="mono"
        />
        <button type="submit">Add</button>
      </form>
      <div className="panel">
        <p className="hint">Or open a .torrent file directly.</p>
        <input
          type="file"
          accept=".torrent,application/x-bittorrent"
          onChange={(event) => {
            const file = event.target.files?.[0];
            if (file) void addTorrentFile(file);
          }}
        />
      </div>
      {state && (
        <div className="panel">
          <progress value={state.progress} max={1} />
          <p className="hint">
            {(state.progress * 100).toFixed(1)}% · {(state.downloadSpeed / 1024).toFixed(1)} KiB/s
            down · {(state.uploadSpeed / 1024).toFixed(1)} KiB/s up · {state.peers} peers
            {state.done ? " · complete" : ""}
          </p>
          <table>
            <thead>
              <tr>
                <th>File</th>
                <th>Size</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              {state.files.map((file) => (
                <tr key={file.name}>
                  <td className="mono">{file.name}</td>
                  <td>{file.length} bytes</td>
                  <td>
                    <button onClick={() => void save(file.name)} disabled={!state.done}>
                      Save
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
      <div className="panel">
        <p className="hint">Decrypt a downloaded .anna envelope with your local identity.</p>
        <input
          type="file"
          accept=".anna,application/json"
          onChange={(event) => {
            const file = event.target.files?.[0];
            if (file) void decryptFile(file);
          }}
        />
      </div>
      {error && <p className="warn">{error}</p>}
    </section>
  );
}
