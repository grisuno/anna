import { describe, expect, it } from "vitest";
import type { PublicClient } from "viem";
import { fetchEntries, filterEntries, normalizeLimit, type EntryView } from "../src/entries";

const registry = "0x0000000000000000000000000000000000000001" as const;

const base = {
  metadataCID: "ipfs://a",
  submitter: "0xaaa",
  timestamp: 1,
  license: 1,
  collectionId: "0x00",
  withdrawn: false,
};

describe("normalizeLimit", () => {
  it("clamps to the allowed range", () => {
    expect(normalizeLimit(undefined)).toBe(20);
    expect(normalizeLimit("0")).toBe(1);
    expect(normalizeLimit("999")).toBe(50);
    expect(normalizeLimit("abc")).toBe(20);
    expect(normalizeLimit("7.9")).toBe(7);
  });
});

describe("filterEntries", () => {
  const entries: EntryView[] = [
    { ...base, infohash: "0xABC" },
    { ...base, infohash: "0xdef", metadataCID: "ipfs://Report" },
  ];

  it("matches case-insensitively across fields", () => {
    expect(filterEntries(entries, "abc")).toHaveLength(1);
    expect(filterEntries(entries, "report")).toHaveLength(1);
    expect(filterEntries(entries, "ipfs://")).toHaveLength(2);
  });

  it("returns everything for an empty query", () => {
    expect(filterEntries(entries, "   ")).toHaveLength(2);
  });

  it("returns nothing when nothing matches", () => {
    expect(filterEntries(entries, "zzz")).toHaveLength(0);
  });
});

describe("fetchEntries", () => {
  it("paginates and maps structs", async () => {
    const infohashes = ["0x" + "11".repeat(32), "0x" + "22".repeat(32)];
    const client = {
      readContract: async ({
        functionName,
        args,
      }: {
        functionName: string;
        args?: readonly unknown[];
      }) => {
        if (functionName === "entryCount") return 3n;
        if (functionName === "infohashes") {
          const offset = Number(args?.[0] ?? 0);
          const limit = Number(args?.[1] ?? 0);
          return infohashes.slice(offset, offset + limit);
        }
        return {
          infohash: args?.[0],
          metadataCID: "ipfs://x",
          submitter: "0xabc",
          timestamp: 7n,
          license: 2,
          collectionId: "0x" + "00".repeat(32),
          withdrawn: false,
        };
      },
    } as unknown as PublicClient;
    const entries = await fetchEntries(client, registry, 0, 2);
    expect(entries).toHaveLength(2);
    expect(entries[0].infohash).toBe(infohashes[0]);
    expect(entries[0].timestamp).toBe(7);
    expect(entries[0].license).toBe(2);
  });

  it("returns empty when the offset is past the end", async () => {
    const client = { readContract: async () => 1n } as unknown as PublicClient;
    expect(await fetchEntries(client, registry, 5, 10)).toEqual([]);
  });
});
