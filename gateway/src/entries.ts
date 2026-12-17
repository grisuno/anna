import type { Address, PublicClient } from "viem";
import { registryAbi } from "./abi";

export interface EntryView {
  infohash: string;
  metadataCID: string;
  submitter: string;
  timestamp: number;
  license: number;
  collectionId: string;
  withdrawn: boolean;
}

export const DEFAULT_LIMIT = 20;
export const MAX_LIMIT = 50;

export function normalizeLimit(raw: string | undefined): number {
  const value = Number(raw ?? DEFAULT_LIMIT);
  if (!Number.isFinite(value)) return DEFAULT_LIMIT;
  return Math.min(MAX_LIMIT, Math.max(1, Math.trunc(value)));
}

export function filterEntries(entries: EntryView[], query: string): EntryView[] {
  const needle = query.trim().toLowerCase();
  if (!needle) return entries;
  return entries.filter((entry) =>
    [entry.infohash, entry.metadataCID, entry.submitter, entry.collectionId].some((field) =>
      field.toLowerCase().includes(needle),
    ),
  );
}

export async function fetchEntries(
  client: PublicClient,
  registry: Address,
  offset: number,
  limit: number,
): Promise<EntryView[]> {
  const count = await client.readContract({
    address: registry,
    abi: registryAbi,
    functionName: "entryCount",
  });
  if (BigInt(offset) >= count) return [];
  const page = await client.readContract({
    address: registry,
    abi: registryAbi,
    functionName: "infohashes",
    args: [BigInt(offset), BigInt(limit)],
  });
  return Promise.all(
    page.map(async (infohash) => {
      const entry = await client.readContract({
        address: registry,
        abi: registryAbi,
        functionName: "getEntry",
        args: [infohash],
      });
      return {
        infohash,
        metadataCID: entry.metadataCID,
        submitter: entry.submitter,
        timestamp: Number(entry.timestamp),
        license: Number(entry.license),
        collectionId: entry.collectionId,
        withdrawn: entry.withdrawn,
      };
    }),
  );
}
