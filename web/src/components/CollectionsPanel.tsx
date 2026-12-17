import { useCallback, useEffect, useState } from "react";
import { encodeFunctionData } from "viem";
import { COLLECTIONS_ADDRESS, ROLE_NAMES } from "../lib/config";
import { collectionsAbi } from "../lib/contracts";
import { getCollections, getMembers, type CollectionView, type MemberView } from "../lib/gateway";
import type { Wallet } from "../lib/useWallet";
import { sendTransaction } from "../lib/wallet";

export function CollectionsPanel({ wallet }: { wallet: Wallet }) {
  const [collections, setCollections] = useState<CollectionView[]>([]);
  const [selected, setSelected] = useState("");
  const [members, setMembers] = useState<MemberView[]>([]);
  const [name, setName] = useState("");
  const [metadataCid, setMetadataCid] = useState("");
  const [member, setMember] = useState("");
  const [role, setRole] = useState(1);
  const [status, setStatus] = useState("");
  const [error, setError] = useState("");

  const refresh = useCallback(async () => {
    try {
      setCollections(await getCollections());
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : String(cause));
    }
  }, []);

  const refreshMembers = useCallback(async (id: string) => {
    if (!id) {
      setMembers([]);
      return;
    }
    try {
      setMembers(await getMembers(id));
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : String(cause));
    }
  }, []);

  useEffect(() => {
    void refresh();
  }, [refresh]);

  useEffect(() => {
    void refreshMembers(selected);
  }, [refreshMembers, selected]);

  const run = async (action: () => Promise<`0x${string}`>, label: string) => {
    if (!wallet.address) {
      setError("Connect a wallet first.");
      return;
    }
    setError("");
    try {
      const tx = await action();
      setStatus(`${label}: ${tx}`);
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : String(cause));
    }
  };

  const create = () =>
    run(async () => {
      const data = encodeFunctionData({
        abi: collectionsAbi,
        functionName: "createCollection",
        args: [name, metadataCid],
      });
      return sendTransaction(COLLECTIONS_ADDRESS, data, wallet.address!);
    }, "createCollection");

  const grant = () =>
    run(async () => {
      const data = encodeFunctionData({
        abi: collectionsAbi,
        functionName: "setRole",
        args: [selected as `0x${string}`, member as `0x${string}`, role],
      });
      return sendTransaction(COLLECTIONS_ADDRESS, data, wallet.address!);
    }, "setRole");

  const archive = (id: string) =>
    run(async () => {
      const data = encodeFunctionData({
        abi: collectionsAbi,
        functionName: "archiveCollection",
        args: [id as `0x${string}`],
      });
      return sendTransaction(COLLECTIONS_ADDRESS, data, wallet.address!);
    }, "archiveCollection");

  return (
    <section>
      <h2>Collections</h2>
      <p className="hint">
        Collections are signed on-chain workspaces with owner, editor and viewer roles. Metadata
        can be an encrypted envelope: the chain only stores a CID.
      </p>
      <div className="panel">
        <label>
          Name
          <input value={name} onChange={(event) => setName(event.target.value)} />
        </label>
        <label>
          Metadata CID
          <input
            value={metadataCid}
            onChange={(event) => setMetadataCid(event.target.value)}
            placeholder="ipfs://..."
          />
        </label>
        <button onClick={() => void create()} disabled={!name || !metadataCid}>
          Create collection
        </button>
      </div>
      <table>
        <thead>
          <tr>
            <th>Id</th>
            <th>Name</th>
            <th>Creator</th>
            <th>Status</th>
            <th></th>
          </tr>
        </thead>
        <tbody>
          {collections.map((collection) => (
            <tr key={collection.id}>
              <td className="mono">
                {collection.id.slice(0, 10)}...{collection.id.slice(-6)}
              </td>
              <td>{collection.name}</td>
              <td className="mono">{collection.creator.slice(0, 8)}...</td>
              <td className={collection.archived ? "warn" : "ok"}>
                {collection.archived ? "archived" : "active"}
              </td>
              <td>
                <button onClick={() => setSelected(collection.id)}>Select</button>
                <button onClick={() => void archive(collection.id)}>Archive</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {selected && (
        <div className="panel">
          <p className="mono">selected {selected}</p>
          <table>
            <thead>
              <tr>
                <th>Member</th>
                <th>Role</th>
              </tr>
            </thead>
            <tbody>
              {members.map((item) => (
                <tr key={item.address}>
                  <td className="mono">{item.address}</td>
                  <td>{ROLE_NAMES[item.role] ?? item.role}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <label>
            Member address
            <input
              value={member}
              onChange={(event) => setMember(event.target.value)}
              placeholder="0x..."
              className="mono"
            />
          </label>
          <label>
            Role
            <select value={role} onChange={(event) => setRole(Number(event.target.value))}>
              <option value={0}>none</option>
              <option value={1}>viewer</option>
              <option value={2}>editor</option>
              <option value={3}>owner</option>
            </select>
          </label>
          <button onClick={() => void grant()} disabled={!member}>
            Set role
          </button>
        </div>
      )}
      <p className="hint">Refresh after a transaction confirms to see on-chain changes.</p>
      <button onClick={() => void refresh()}>Refresh</button>
      {status && <p className="hint">{status}</p>}
      {error && <p className="warn">{error}</p>}
    </section>
  );
}
