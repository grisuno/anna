import { encodeAbiParameters, encodeEventTopics, parseAbiItem, type Log } from "viem";
import { describe, expect, it } from "vitest";
import { scanOnce, type ScanClient, type ScanEnv } from "../src/scan";

const REGISTRY = ("0x" + "aa".repeat(20)) as `0x${string}`;
const COLLECTIONS = ("0x" + "bb".repeat(20)) as `0x${string}`;

class FakeKV {
  store = new Map<string, string>();

  async get(key: string, type?: string): Promise<unknown> {
    const value = this.store.get(key);
    if (value === undefined) return null;
    return type === "json" ? JSON.parse(value) : value;
  }

  async put(key: string, value: string): Promise<void> {
    this.store.set(key, value);
  }
}

function publishedLog(block: bigint, address: string): Log {
  const event = parseAbiItem(
    "event Published(bytes32 indexed infohash, address indexed submitter, bytes32 indexed collectionId, string metadataCID, uint16 license, uint64 timestamp)",
  );
  const topics = encodeEventTopics({
    abi: [event],
    eventName: "Published",
    args: {
      infohash: ("0x" + "11".repeat(32)) as `0x${string}`,
      submitter: ("0x" + "a1".repeat(20)) as `0x${string}`,
      collectionId: ("0x" + "22".repeat(32)) as `0x${string}`,
    },
  });
  const data = encodeAbiParameters(
    [{ type: "string" }, { type: "uint16" }, { type: "uint64" }],
    ["ipfs://meta", 1, 10n],
  );
  return {
    address: address as `0x${string}`,
    topics,
    data,
    blockNumber: block,
    blockHash: "0x" + "00".repeat(32),
    transactionHash: "0x" + "ab".repeat(32),
    transactionIndex: 0,
    logIndex: 0,
    removed: false,
  } as Log;
}

function fakeClient(options: { latest: number; logs?: Log[]; failAt?: number }) {
  const calls: { address: string; from: number; to: number }[] = [];
  const client: ScanClient = {
    getBlockNumber: async () => options.latest,
    getChainId: async () => 31337,
    getLogs: async ({ address, fromBlock, toBlock }) => {
      calls.push({ address, from: fromBlock, to: toBlock });
      if (options.failAt !== undefined && fromBlock >= options.failAt) throw new Error("rpc down");
      return (options.logs ?? []).filter(
        (log) =>
          log.address === address &&
          Number(log.blockNumber) >= fromBlock &&
          Number(log.blockNumber) <= toBlock,
      );
    },
  };
  return { calls, client };
}

function env(kv: FakeKV, overrides: Partial<ScanEnv> = {}): ScanEnv {
  return {
    RPC_URL: "http://localhost",
    REGISTRY_ADDRESS: REGISTRY as `0x${string}`,
    COLLECTIONS_ADDRESS: COLLECTIONS as `0x${string}`,
    INDEX_KV: kv as unknown as KVNamespace,
    START_BLOCK: "0",
    LOG_WINDOW: "25",
    ...overrides,
  };
}

describe("scanOnce", () => {
  it("windows RPC calls, indexes events and stores a cursor", async () => {
    const kv = new FakeKV();
    const { calls, client } = fakeClient({ latest: 60, logs: [publishedLog(5n, REGISTRY)] });
    const result = await scanOnce(env(kv), client);
    expect(result).toEqual({ fromBlock: 0, toBlock: 60, events: 1 });
    expect(calls.filter((call) => call.address === REGISTRY).map((call) => [call.from, call.to])).toEqual([
      [0, 24],
      [25, 49],
      [50, 60],
    ]);
    expect(await kv.get("cursor:lastBlock")).toBe("60");
    const document = (await kv.get("index:latest", "json")) as {
      entries: { infohash: string }[];
      toBlock: number;
    };
    expect(document.entries).toHaveLength(1);
    expect(document.toBlock).toBe(60);
  });

  it("does nothing when already up to date", async () => {
    const kv = new FakeKV();
    kv.store.set("cursor:lastBlock", "60");
    const { calls, client } = fakeClient({ latest: 60 });
    const result = await scanOnce(env(kv), client);
    expect(result.events).toBe(0);
    expect(calls).toHaveLength(0);
  });

  it("resumes from the cursor and keeps previous entries", async () => {
    const kv = new FakeKV();
    const first = fakeClient({ latest: 10, logs: [publishedLog(5n, REGISTRY)] });
    await scanOnce(env(kv), first.client);
    const second = fakeClient({ latest: 20 });
    const result = await scanOnce(env(kv), second.client);
    expect(result.fromBlock).toBe(11);
    expect(second.calls[0]?.from).toBe(11);
    const document = (await kv.get("index:latest", "json")) as { entries: unknown[]; fromBlock: number };
    expect(document.entries).toHaveLength(1);
    expect(document.fromBlock).toBe(0);
  });

  it("respects MAX_BLOCKS_PER_RUN", async () => {
    const kv = new FakeKV();
    const { client } = fakeClient({ latest: 60 });
    const result = await scanOnce(env(kv, { MAX_BLOCKS_PER_RUN: "20" }), client);
    expect(result.toBlock).toBe(19);
    expect(await kv.get("cursor:lastBlock")).toBe("19");
  });

  it("does not advance the cursor when a window fails", async () => {
    const kv = new FakeKV();
    const { client } = fakeClient({ latest: 60, failAt: 25 });
    await expect(scanOnce(env(kv), client)).rejects.toThrow("rpc down");
    expect(await kv.get("cursor:lastBlock")).toBeNull();
    expect(await kv.get("index:latest")).toBeNull();
  });
});
