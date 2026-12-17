import { useState } from "react";
import { encodeFunctionData } from "viem";
import { GATEWAY_URL, LICENSES, REGISTRY_ADDRESS, ZERO_COLLECTION } from "../lib/config";
import { registryAbi } from "../lib/contracts";
import { encrypt, parsePublicKeys } from "../lib/crypto";
import { trackerUrlFor } from "../lib/magnet";
import { seedFile, type Seeded } from "../lib/torrent";
import type { Wallet } from "../lib/useWallet";
import { sendTransaction } from "../lib/wallet";

export function SeedPanel({ wallet }: { wallet: Wallet }) {
  const [file, setFile] = useState<File | null>(null);
  const [recipients, setRecipients] = useState("");
  const [seeded, setSeeded] = useState<Seeded | null>(null);
  const [metadataCid, setMetadataCid] = useState("");
  const [license, setLicense] = useState(2);
  const [collectionId, setCollectionId] = useState<string>(ZERO_COLLECTION);
  const [status, setStatus] = useState("");
  const [error, setError] = useState("");

  const start = async () => {
    if (!file) {
      setError("Choose a file first.");
      return;
    }
    setError("");
    setSeeded(null);
    setStatus("Preparing...");
    try {
      let input: File = file;
      const keys = parsePublicKeys(recipients);
      if (keys.length > 0) {
        setStatus("Encrypting with ML-KEM-768...");
        const envelope = await encrypt(new Uint8Array(await file.arrayBuffer()), keys);
        input = new File([JSON.stringify(envelope)], `${file.name}.anna`, {
          type: "application/json",
        });
      }
      setStatus("Seeding over WebRTC...");
      const result = await seedFile(input, [trackerUrlFor(GATEWAY_URL)]);
      setSeeded(result);
      setStatus(`Seeding ${input.name}. Keep this tab open.`);
    } catch (cause) {
      setStatus("");
      setError(cause instanceof Error ? cause.message : String(cause));
    }
  };

  const publish = async () => {
    if (!seeded) return;
    if (!wallet.address) {
      setError("Connect a wallet to publish.");
      return;
    }
    if (!metadataCid) {
      setError("Metadata CID is required.");
      return;
    }
    if (!/^0x[0-9a-fA-F]{64}$/.test(collectionId)) {
      setError("Collection id must be 32 bytes of hex.");
      return;
    }
    setError("");
    try {
      const data = encodeFunctionData({
        abi: registryAbi,
        functionName: "publish",
        args: [
          `0x${seeded.infoHash}` as `0x${string}`,
          metadataCid,
          license,
          collectionId as `0x${string}`,
        ],
      });
      const tx = await sendTransaction(REGISTRY_ADDRESS, data, wallet.address);
      setStatus(`Published in ${tx}`);
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : String(cause));
    }
  };

  return (
    <section>
      <h2>Seed</h2>
      <p className="hint">
        Files leave your browser only through WebRTC. With recipient keys, the file is encrypted
        locally before seeding.
      </p>
      <label>
        File
        <input type="file" onChange={(event) => setFile(event.target.files?.[0] ?? null)} />
      </label>
      <label>
        Recipient public keys (optional, comma separated)
        <textarea
          value={recipients}
          onChange={(event) => setRecipients(event.target.value)}
          placeholder="ML-KEM-768 base64 public keys"
          rows={3}
        />
      </label>
      <button onClick={() => void start()} disabled={!file}>
        Seed
      </button>
      {seeded && (
        <div className="panel">
          <p className="ok">Magnet</p>
          <textarea readOnly value={seeded.magnetURI} rows={3} />
          <p className="mono">infohash {seeded.infoHash}</p>
          <label>
            Metadata CID
            <input
              value={metadataCid}
              onChange={(event) => setMetadataCid(event.target.value)}
              placeholder="ipfs://..."
            />
          </label>
          <label>
            License
            <select value={license} onChange={(event) => setLicense(Number(event.target.value))}>
              {LICENSES.map((name, index) => (
                <option key={name} value={index}>
                  {name}
                </option>
              ))}
            </select>
          </label>
          <label>
            Collection id
            <input
              value={collectionId}
              onChange={(event) => setCollectionId(event.target.value)}
              className="mono"
            />
          </label>
          <button onClick={() => void publish()}>Publish to registry</button>
        </div>
      )}
      {status && <p className="hint">{status}</p>}
      {error && <p className="warn">{error}</p>}
    </section>
  );
}
