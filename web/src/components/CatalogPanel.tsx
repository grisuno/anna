import { useState } from "react";
import { GATEWAY_URL, TRACKER_URLS } from "../lib/config";
import { checkAvailability, searchCatalog, type CatalogRecord, type EntryView } from "../lib/gateway";
import { magnetFromInfohash } from "../lib/magnet";

const PAGE = 20;

function sizeLabel(bytes: number | null): string {
  if (bytes === null) return "";
  if (bytes < 1024 * 1024) return `${Math.max(1, Math.round(bytes / 1024))} KB`;
  if (bytes < 1024 ** 3) return `${(bytes / 1024 ** 2).toFixed(1)} MB`;
  return `${(bytes / 1024 ** 3).toFixed(1)} GB`;
}

export function CatalogPanel({ onDownload }: { onDownload: (magnet: string) => void }) {
  const [query, setQuery] = useState("");
  const [submitted, setSubmitted] = useState("");
  const [records, setRecords] = useState<CatalogRecord[]>([]);
  const [total, setTotal] = useState(0);
  const [offset, setOffset] = useState(0);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [searched, setSearched] = useState(false);
  const [available, setAvailable] = useState<Record<string, EntryView[]>>({});
  const [bridgeNote, setBridgeNote] = useState("");

  const load = async (search: string, nextOffset: number) => {
    setLoading(true);
    setError("");
    try {
      const page = await searchCatalog(search, nextOffset, PAGE);
      setRecords(page.records);
      setTotal(page.total);
      setOffset(nextOffset);
      setSubmitted(search);
      setSearched(true);
      const md5s = page.records.map((record) => record.md5).filter(Boolean);
      setAvailable({});
      setBridgeNote("");
      if (md5s.length > 0) {
        try {
          const availability = await checkAvailability(md5s);
          setAvailable(availability.entries);
          if (availability.truncated) {
            setBridgeNote("Registry scan capped: older entries may not be matched.");
          }
        } catch {
          setBridgeNote("Registry unavailable: P2P matches not checked.");
        }
      }
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : String(cause));
    } finally {
      setLoading(false);
    }
  };

  return (
    <section>
      <h2>Catalog</h2>
      <p className="hint">
        Search the public Anna's Archive metadata index. Nothing is hosted or mirrored here: the
        gateway asks the remote dataset on demand and caches the answer.
      </p>
      <form
        onSubmit={(event) => {
          event.preventDefault();
          void load(query, 0);
        }}
      >
        <input
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="title, author, ISBN, publisher"
        />
        <button type="submit" disabled={loading}>
          Search
        </button>
      </form>
      {loading && <p className="hint">Loading...</p>}
      {error && <p className="warn">{error}</p>}
      {searched && !loading && !error && records.length === 0 && (
        <p className="hint">No records for "{submitted}".</p>
      )}
      {records.length > 0 && (
        <>
          <table>
            <thead>
              <tr>
                <th>Title</th>
                <th>Author</th>
                <th>Year</th>
                <th>Publisher</th>
                <th>Lang</th>
                <th>Format</th>
                <th>Size</th>
                <th>MD5</th>
                <th>anna</th>
              </tr>
            </thead>
            <tbody>
              {records.map((record, position) => (
                <tr key={`${record.md5 || record.id || "row"}-${offset + position}`}>
                  <td>{record.title || "(untitled)"}</td>
                  <td>{record.author}</td>
                  <td>{record.year ?? ""}</td>
                  <td>{record.publisher}</td>
                  <td>{record.language}</td>
                  <td>{record.extension}</td>
                  <td>{sizeLabel(record.filesize)}</td>
                  <td className="mono">{record.md5}</td>
                  <td>
                    {(available[record.md5] ?? []).map((entry) => (
                      <button
                        key={entry.infohash}
                        title={`${entry.infohash}${entry.withdrawn ? " (withdrawn)" : ""}`}
                        onClick={() =>
                          onDownload(
                            magnetFromInfohash(entry.infohash, { trackers: TRACKER_URLS }),
                          )
                        }
                      >
                        Get
                      </button>
                    ))}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {bridgeNote && <p className="hint">{bridgeNote}</p>}
          <div className="pager">
            <button disabled={offset === 0 || loading} onClick={() => void load(submitted, Math.max(0, offset - PAGE))}>
              Previous
            </button>
            <span className="hint">
              {offset + 1}-{Math.min(offset + records.length, total)} of {total}
            </span>
            <button disabled={offset + PAGE >= total || loading} onClick={() => void load(submitted, offset + PAGE)}>
              Next
            </button>
          </div>
        </>
      )}
      <p className="hint">
        Gateway: <span className="mono">{GATEWAY_URL}</span>
      </p>
    </section>
  );
}
