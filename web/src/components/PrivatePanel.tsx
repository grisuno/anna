import { useState } from "react";
import { privateFetch, type PrivateProgressEvent } from "../lib/private-fetch";
import { opfsStorage } from "../lib/private-fetch-opfs";

export function PrivatePanel() {
  const [source, setSource] = useState("");
  const [index, setIndex] = useState("");
  const [key, setKey] = useState("");
  const [lines, setLines] = useState<string[]>([]);
  const [links, setLinks] = useState<{ name: string; url: string }[]>([]);
  const [busy, setBusy] = useState(false);

  const append = (line: string) => setLines((current) => [...current.slice(-40), line]);

  const run = async () => {
    if (!source.trim()) return;
    setBusy(true);
    setLines([]);
    setLinks([]);
    try {
      const storage = await opfsStorage(`anna-${Date.now()}`);
      const onProgress = (event: PrivateProgressEvent) => {
        if (event.type === "progress") append(`${event.percent?.toFixed(1)}% ${event.verified}/${event.piecesCount} pieces`);
        else if (event.type === "webseed") append(`webseed rotated: ${event.webseed}`);
        else if (event.type === "resumed") append(`resumed: ${event.skipped} pieces skipped`);
        else if (event.type === "encrypted-no-key") append("encrypted share: no key provided, ciphertext only");
        else if (event.type === "decrypted") append(`decrypted ${event.files?.length ?? 0} file(s) -> ${event.root}`);
        else if (event.type === "done") append(`download complete: ${event.totalLength} bytes`);
      };
      const result = await privateFetch({
        source: source.trim(),
        index: index.trim(),
        key: key.trim(),
        storage,
        onProgress,
      });
      const next = [];
      for (const path of result.files) {
        const file = await storage.exportFile(path);
        next.push({ name: path.split("/").pop() ?? path, url: URL.createObjectURL(file) });
      }
      setLinks(next);
    } catch (error) {
      append("ERROR: " + (error instanceof Error ? error.message : String(error)));
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="panel">
      <h2>Private fetch</h2>
      <p className="hint">
        Encrypted shares over ephemeral webseed domains: verified pieces, live rotation,
        in-browser decryption. Paste a magnet with <code>#k=</code> or an infohash plus the index URL.
      </p>
      <textarea
        rows={2}
        value={source}
        onChange={(event) => setSource(event.target.value)}
        placeholder="magnet:?xt=urn:btih:...&ws=...#k=KEY  or  <infohash>"
      />
      <input value={index} onChange={(event) => setIndex(event.target.value)} placeholder="index URL (needed for infohash/magnet bootstrap)" />
      <input value={key} onChange={(event) => setKey(event.target.value)} placeholder="capability key (base64url), optional if the magnet carries #k=" />
      <button onClick={() => void run()} disabled={busy || !source.trim()}>
        {busy ? "fetching..." : "fetch"}
      </button>
      {lines.length > 0 && <pre className="log">{lines.join("\n")}</pre>}
      {links.map((link) => (
        <div key={link.url}>
          <a href={link.url} download={link.name}>
            download {link.name}
          </a>
        </div>
      ))}
    </div>
  );
}
