import { useState } from "react";
import { generateIdentity, type Identity } from "../lib/crypto";
import { downloadBlob } from "../lib/files";
import { clearIdentity, loadIdentity, saveIdentity } from "../lib/storage";

export function IdentityPanel() {
  const [identity, setIdentity] = useState<Identity | null>(loadIdentity());
  const [error, setError] = useState("");

  const create = () => {
    const next = generateIdentity();
    saveIdentity(next);
    setIdentity(next);
    setError("");
  };

  const remove = () => {
    clearIdentity();
    setIdentity(null);
  };

  const exportIdentity = () => {
    if (!identity) return;
    downloadBlob(
      new Blob([JSON.stringify(identity, null, 2)], { type: "application/json" }),
      "anna-identity.json",
    );
  };

  const importIdentity = async (file: File) => {
    try {
      const parsed = JSON.parse(await file.text()) as Identity;
      if (!parsed.public_key || !parsed.secret_key) throw new Error("not an anna identity");
      saveIdentity(parsed);
      setIdentity(parsed);
      setError("");
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : String(cause));
    }
  };

  return (
    <section>
      <h2>Identity</h2>
      <p className="hint">
        ML-KEM-768 keypair for end-to-end encryption. It never leaves this browser unless you
        export it. Share only the public key.
      </p>
      {identity ? (
        <div className="panel">
          <label>
            Public key (share this)
            <textarea readOnly value={identity.public_key} rows={4} className="mono" />
          </label>
          <div className="row">
            <button onClick={() => void navigator.clipboard.writeText(identity.public_key)}>
              Copy public key
            </button>
            <button onClick={exportIdentity}>Export identity</button>
            <button onClick={remove}>Delete</button>
          </div>
        </div>
      ) : (
        <button onClick={create}>Generate identity</button>
      )}
      <div className="panel">
        <label>
          Import identity
          <input
            type="file"
            accept="application/json,.json"
            onChange={(event) => {
              const file = event.target.files?.[0];
              if (file) void importIdentity(file);
            }}
          />
        </label>
      </div>
      {error && <p className="warn">{error}</p>}
    </section>
  );
}
