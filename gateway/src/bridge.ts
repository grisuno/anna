import type { Address, PublicClient } from "viem";
import { registryAbi } from "./abi";
import { fetchEntries, type EntryView } from "./entries";

const MD5_RE = /^[0-9a-f]{32}$/;

export const MAX_AVAILABILITY_MD5 = 50;
export const MAX_BRIDGE_ENTRIES = 200;

export interface RegistrySnapshot {
  entries: EntryView[];
  count: number;
}

export function normalizeMd5(raw: string | undefined): string | null {
  const value = (raw ?? "").trim().toLowerCase();
  return MD5_RE.test(value) ? value : null;
}

export function md5FromMetadataCid(metadataCID: string): string | null {
  const hash = metadataCID.indexOf("#");
  if (hash === -1) return null;
  for (const [key, value] of new URLSearchParams(metadataCID.slice(hash + 1))) {
    if (key === "md5") return normalizeMd5(value);
  }
  return null;
}

export function parseMd5List(raw: string | undefined): string[] {
  const seen = new Set<string>();
  for (const part of (raw ?? "").split(",")) {
    const md5 = normalizeMd5(part);
    if (md5) seen.add(md5);
    if (seen.size >= MAX_AVAILABILITY_MD5) break;
  }
  return [...seen];
}

export function groupEntriesByMd5(entries: EntryView[]): Record<string, EntryView[]> {
  const grouped: Record<string, EntryView[]> = {};
  for (const entry of entries) {
    const md5 = md5FromMetadataCid(entry.metadataCID);
    if (!md5) continue;
    (grouped[md5] ??= []).push(entry);
  }
  return grouped;
}

export function availabilityFor(
  grouped: Record<string, EntryView[]>,
  md5s: string[],
): Record<string, EntryView[]> {
  const result: Record<string, EntryView[]> = {};
  for (const md5 of md5s) {
    if (grouped[md5]) result[md5] = grouped[md5];
  }
  return result;
}

export async function registrySnapshot(
  client: PublicClient,
  registry: Address,
  max = MAX_BRIDGE_ENTRIES,
): Promise<RegistrySnapshot> {
  const count = Number(
    await client.readContract({
      address: registry,
      abi: registryAbi,
      functionName: "entryCount",
    }),
  );
  const entries = count > 0 ? await fetchEntries(client, registry, 0, Math.min(count, max)) : [];
  return { entries, count };
}
