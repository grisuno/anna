import { describe, expect, it } from "vitest";
import type { PublicClient } from "viem";
import {
  availabilityFor,
  groupEntriesByMd5,
  md5FromMetadataCid,
  normalizeMd5,
  parseMd5List,
  registrySnapshot,
} from "../src/bridge";
import type { EntryView } from "../src/entries";

const MD5 = "0c32068adef42521e257df1358dace57";
const registry = "0x0000000000000000000000000000000000000001" as const;

const entry: EntryView = {
  infohash: "0x" + "11".repeat(32),
  metadataCID: `ipfs://bafy#md5=${MD5}`,
  submitter: "0xaaa",
  timestamp: 1,
  license: 1,
  collectionId: "0x00",
  withdrawn: false,
};

describe("normalizeMd5", () => {
  it("lowercases and validates", () => {
    expect(normalizeMd5(" " + MD5.toUpperCase() + " ")).toBe(MD5);
    expect(normalizeMd5("nope")).toBeNull();
    expect(normalizeMd5(undefined)).toBeNull();
  });
});

describe("md5FromMetadataCid", () => {
  it("reads the fragment", () => {
    expect(md5FromMetadataCid(`ipfs://bafy#x=1&md5=${MD5}`)).toBe(MD5);
  });

  it("ignores missing or invalid values", () => {
    expect(md5FromMetadataCid("ipfs://bafy")).toBeNull();
    expect(md5FromMetadataCid("ipfs://bafy#md5=nothex")).toBeNull();
    expect(md5FromMetadataCid("")).toBeNull();
  });
});

describe("parseMd5List", () => {
  it("dedupes and drops invalid values", () => {
    expect(parseMd5List(`${MD5},${MD5.toUpperCase()},nope,${"a".repeat(32)}`)).toEqual([
      MD5,
      "a".repeat(32),
    ]);
    expect(parseMd5List(undefined)).toEqual([]);
  });
});

describe("groupEntriesByMd5 / availabilityFor", () => {
  it("joins entries by md5 and filters to the requested set", () => {
    const grouped = groupEntriesByMd5([entry, { ...entry, infohash: "0x" + "22".repeat(32) }, { ...entry, metadataCID: "ipfs://plain" }]);
    expect(grouped[MD5]).toHaveLength(2);
    expect(availabilityFor(grouped, [MD5, "b".repeat(32)])).toEqual({ [MD5]: grouped[MD5] });
  });
});

describe("registrySnapshot", () => {
  it("caps the number of entries it reads", async () => {
    const limits: number[] = [];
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
          limits.push(Number(args?.[1] ?? 0));
          return ["0x" + "11".repeat(32)];
        }
        return {
          metadataCID: `ipfs://x#md5=${MD5}`,
          submitter: "0xabc",
          timestamp: 7n,
          license: 0,
          collectionId: "0x" + "00".repeat(32),
          withdrawn: false,
        };
      },
    } as unknown as PublicClient;
    const snapshot = await registrySnapshot(client, registry, 2);
    expect(snapshot.count).toBe(3);
    expect(snapshot.entries).toHaveLength(1);
    expect(limits).toEqual([2]);
  });

  it("skips chain reads when the registry is empty", async () => {
    const client = { readContract: async () => 0n } as unknown as PublicClient;
    expect(await registrySnapshot(client, registry)).toEqual({ entries: [], count: 0 });
  });
});
