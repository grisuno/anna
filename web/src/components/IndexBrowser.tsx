import { useCallback, useEffect, useState } from "react";
import { GATEWAY_URL, LICENSES } from "../lib/config";
import { getEntries, type EntryView } from "../lib/gateway";
import { magnetFromInfohash, trackerUrlFor } from "../lib/magnet";

export function IndexBrowser({ onDownload }: { onDownload: (magnet: string) => void }) {
  const [query, setQuery] = useState("");
  const [entries, setEntries] = useState<EntryView[]>([]);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const load = useCallback(async (search: string) => {
    setLoading(true);
    setError("");
    try {
      setEntries(await getEntries(search));
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : String(cause));
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void load("");
  }, [load]);

  return (
    <section>
      <h2>Index</h2>
      <p className="hint">
        Read from the on-chain registry through the gateway. The gateway is a cache, not an
        authority: every entry can be re-derived from chain events.
      </p>
      <form
        onSubmit={(event) => {
          event.preventDefault();
          void load(query);
        }}
      >
        <input
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="infohash, CID, submitter or collection"
        />
        <button type="submit">Search</button>
      </form>
      {loading && <p className="hint">Loading...</p>}
      {error && <p className="warn">{error}</p>}
      <table>
        <thead>
          <tr>
            <th>Infohash</th>
            <th>Metadata</th>
            <th>License</th>
            <th>Submitter</th>
            <th>Status</th>
            <th></th>
          </tr>
        </thead>
        <tbody>
          {entries.map((entry) => (
            <tr key={entry.infohash}>
              <td className="mono">
                {entry.infohash.slice(0, 10)}...{entry.infohash.slice(-8)}
              </td>
              <td className="mono">
                {entry.metadataCID.length > 40
                  ? entry.metadataCID.slice(0, 37) + "..."
                  : entry.metadataCID}
              </td>
              <td>{LICENSES[entry.license] ?? entry.license}</td>
              <td className="mono">{entry.submitter.slice(0, 8)}...</td>
              <td className={entry.withdrawn ? "warn" : "ok"}>
                {entry.withdrawn ? "withdrawn" : "active"}
              </td>
              <td>
                <button
                  onClick={() =>
                    onDownload(
                      magnetFromInfohash(entry.infohash, {
                        trackers: [trackerUrlFor(GATEWAY_URL)],
                      }),
                    )
                  }
                >
                  Download
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      {!loading && !error && entries.length === 0 && (
        <p className="hint">No entries yet. Seed a file and publish it.</p>
      )}
      <p className="hint">
        Gateway: <span className="mono">{GATEWAY_URL}</span>
      </p>
    </section>
  );
}
