import { createPublicClient, http, type Log } from "viem";
import {
  decodeCollectionsLog,
  decodeRegistryLog,
  IndexBuilder,
  type IndexDocument,
  type IndexEvent,
} from "./events";

export interface ScanEnv {
  RPC_URL: string;
  REGISTRY_ADDRESS: `0x${string}`;
  COLLECTIONS_ADDRESS?: `0x${string}`;
  INDEX_KV: KVNamespace;
  START_BLOCK?: string;
  LOG_WINDOW?: string;
  MAX_BLOCKS_PER_RUN?: string;
}

export interface ScanClient {
  getBlockNumber(): Promise<number>;
  getChainId(): Promise<number>;
  getLogs(args: { address: `0x${string}`; fromBlock: number; toBlock: number }): Promise<Log[]>;
}

export function viemScanClient(rpcUrl: string): ScanClient {
  const client = createPublicClient({ transport: http(rpcUrl) });
  return {
    getBlockNumber: async () => Number(await client.getBlockNumber()),
    getChainId: () => client.getChainId(),
    getLogs: ({ address, fromBlock, toBlock }) =>
      client.getLogs({ address, fromBlock: BigInt(fromBlock), toBlock: BigInt(toBlock) }),
  };
}

export interface ScanResult {
  fromBlock: number;
  toBlock: number;
  events: number;
}

export async function scanOnce(
  env: ScanEnv,
  client: ScanClient,
  latestOverride?: number,
): Promise<ScanResult> {
  const latest = latestOverride ?? (await client.getBlockNumber());
  const startBlock = Number(env.START_BLOCK ?? "0");
  const cursor = Number((await env.INDEX_KV.get("cursor:lastBlock")) ?? String(startBlock - 1));
  const fromBlock = Math.max(startBlock, cursor + 1);
  if (fromBlock > latest) return { fromBlock, toBlock: latest, events: 0 };

  const maxBlocks = Math.max(1, Number(env.MAX_BLOCKS_PER_RUN ?? "50000"));
  const toBlock = Math.min(latest, fromBlock + maxBlocks - 1);
  const previous = (await env.INDEX_KV.get("index:latest", "json")) as IndexDocument | null;
  const builder = IndexBuilder.fromDocument(previous ?? undefined);
  const window = Math.max(1, Number(env.LOG_WINDOW ?? "2000"));
  let events = 0;

  for (let start = fromBlock; start <= toBlock; start += window) {
    const end = Math.min(start + window - 1, toBlock);
    const [registryLogs, collectionsLogs] = await Promise.all([
      client.getLogs({ address: env.REGISTRY_ADDRESS, fromBlock: start, toBlock: end }),
      env.COLLECTIONS_ADDRESS
        ? client.getLogs({ address: env.COLLECTIONS_ADDRESS, fromBlock: start, toBlock: end })
        : Promise.resolve([] as Log[]),
    ]);
    const decoded: IndexEvent[] = [];
    for (const log of registryLogs) {
      const event = decodeRegistryLog(log);
      if (event) decoded.push(event);
    }
    for (const log of collectionsLogs) {
      const event = decodeCollectionsLog(log);
      if (event) decoded.push(event);
    }
    decoded.sort((a, b) => a.block - b.block || a.logIndex - b.logIndex);
    for (const event of decoded) {
      builder.apply(event);
      events++;
    }
  }

  const document = builder.toDocument({
    chainId: await client.getChainId(),
    fromBlock: previous?.fromBlock ?? fromBlock,
    toBlock,
  });
  await env.INDEX_KV.put("index:latest", JSON.stringify(document));
  await env.INDEX_KV.put("cursor:lastBlock", String(toBlock));
  return { fromBlock, toBlock, events };
}
