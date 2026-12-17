import { encodeAbiParameters, encodeEventTopics, parseAbiItem, type Log } from "viem";
import { describe, expect, it } from "vitest";
import {
  decodeCollectionsLog,
  decodeRegistryLog,
  IndexBuilder,
  type IndexEvent,
} from "../src/events";

const INFOHASH = ("0x" + "11".repeat(32)) as `0x${string}`;
const COLLECTION = ("0x" + "22".repeat(32)) as `0x${string}`;
const ALICE = ("0x" + "a1".repeat(20)) as `0x${string}`;
const BOB = ("0x" + "b0".repeat(20)) as `0x${string}`;

function log(address: string, topics: unknown, data: `0x${string}`, block = 10n): Log {
  return {
    address: address as `0x${string}`,
    topics: topics as Log["topics"],
    data,
    blockNumber: block,
    blockHash: (("0x" + "00".repeat(32)) as `0x${string}`) as `0x${string}`,
    transactionHash: ("0x" + "ab".repeat(32)) as `0x${string}`,
    transactionIndex: 0,
    logIndex: 1,
    removed: false,
  };
}

describe("decodeRegistryLog", () => {
  it("decodes Published", () => {
    const event = parseAbiItem(
      "event Published(bytes32 indexed infohash, address indexed submitter, bytes32 indexed collectionId, string metadataCID, uint16 license, uint64 timestamp)",
    );
    const topics = encodeEventTopics({
      abi: [event],
      eventName: "Published",
      args: { infohash: INFOHASH, submitter: ALICE, collectionId: COLLECTION },
    });
    const data = encodeAbiParameters(
      [{ type: "string" }, { type: "uint16" }, { type: "uint64" }],
      ["ipfs://meta", 2, 1_700_000_000n],
    );
    const decoded = decodeRegistryLog(log(ALICE, topics, data));
    expect(decoded).toMatchObject({
      kind: "registry",
      event: "Published",
      infohash: INFOHASH,
      submitter: ALICE,
      collectionId: COLLECTION,
      metadataCid: "ipfs://meta",
      license: 2,
      timestamp: 1_700_000_000,
      block: 10,
    });
  });

  it("decodes Withdrawn and rejects unknown events", () => {
    const withdrawn = parseAbiItem("event Withdrawn(bytes32 indexed infohash, address indexed submitter)");
    const topics = encodeEventTopics({
      abi: [withdrawn],
      eventName: "Withdrawn",
      args: { infohash: INFOHASH, submitter: ALICE },
    });
    expect(decodeRegistryLog(log(ALICE, topics, "0x"))?.event).toBe("Withdrawn");
    const unknown = parseAbiItem("event ModeratorChanged(address indexed moderator, bool enabled)");
    const unknownTopics = encodeEventTopics({
      abi: [unknown],
      eventName: "ModeratorChanged",
      args: { moderator: ALICE },
    });
    expect(decodeRegistryLog(log(ALICE, unknownTopics, ("0x" + "00".repeat(32)) as `0x${string}`))).toBeNull();
  });
});

describe("decodeCollectionsLog", () => {
  it("decodes MemberChanged", () => {
    const event = parseAbiItem(
      "event MemberChanged(bytes32 indexed id, address indexed member, uint8 role, address indexed changedBy)",
    );
    const topics = encodeEventTopics({
      abi: [event],
      eventName: "MemberChanged",
      args: { id: COLLECTION, member: BOB, changedBy: ALICE },
    });
    const data = encodeAbiParameters([{ type: "uint8" }], [2]);
    expect(decodeCollectionsLog(log(ALICE, topics, data))).toMatchObject({
      kind: "collections",
      event: "MemberChanged",
      collectionId: COLLECTION,
      member: BOB,
      role: 2,
      submitter: ALICE,
    });
  });
});

describe("IndexBuilder", () => {
  const event = (fields: Partial<IndexEvent> & Pick<IndexEvent, "kind" | "event">): IndexEvent => ({
    block: 1,
    tx: "0x",
    logIndex: 0,
    ...fields,
  });

  function populated(): IndexBuilder {
    const builder = new IndexBuilder();
    builder.apply(
      event({
        kind: "registry",
        event: "Published",
        infohash: INFOHASH,
        metadataCid: "ipfs://a",
        license: 1,
        collectionId: COLLECTION,
        submitter: ALICE,
        timestamp: 10,
      }),
    );
    builder.apply(
      event({
        kind: "registry",
        event: "MetadataUpdated",
        infohash: INFOHASH,
        metadataCid: "ipfs://b",
        license: 2,
      }),
    );
    builder.apply(
      event({
        kind: "registry",
        event: "Published",
        infohash: INFOHASH,
        metadataCid: "ipfs://duplicate",
        submitter: BOB,
      }),
    );
    builder.apply(
      event({
        kind: "registry",
        event: "MetadataUpdated",
        infohash: "0x" + "99".repeat(32),
        metadataCid: "ipfs://orphan",
      }),
    );
    builder.apply(
      event({
        kind: "collections",
        event: "CollectionCreated",
        collectionId: COLLECTION,
        creator: ALICE,
        name: "research",
        metadataCid: "ipfs://c",
        createdAt: 5,
      }),
    );
    builder.apply(
      event({
        kind: "collections",
        event: "MemberChanged",
        collectionId: COLLECTION,
        member: BOB,
        role: 2,
      }),
    );
    builder.apply(
      event({
        kind: "collections",
        event: "MemberChanged",
        collectionId: COLLECTION,
        member: BOB,
        role: 0,
      }),
    );
    builder.apply(event({ kind: "registry", event: "Withdrawn", infohash: INFOHASH }));
    return builder;
  }

  it("dedupes, folds updates and computes reputation", () => {
    const document = populated().toDocument({ chainId: 31337, fromBlock: 0, toBlock: 9 });
    expect(document.entries).toHaveLength(1);
    expect(document.duplicates).toBe(1);
    expect(document.ignored).toBe(1);
    const entry = document.entries[0];
    expect(entry.metadataCid).toBe("ipfs://b");
    expect(entry.license).toBe(2);
    expect(entry.updates).toBe(1);
    expect(entry.withdrawn).toBe(true);
    expect(document.collections[0].members).toEqual({ [ALICE]: 3 });
    expect(document.reputation[ALICE]).toEqual({
      published: 1,
      withdrawn: 1,
      collectionsCreated: 1,
    });
  });

  it("restores withdrawn entries and roundtrips documents", () => {
    const builder = populated();
    builder.apply(event({ kind: "registry", event: "Restored", infohash: INFOHASH }));
    const document = builder.toDocument({ chainId: 31337, fromBlock: 0, toBlock: 9 });
    expect(document.entries[0].withdrawn).toBe(false);
    const again = IndexBuilder.fromDocument(document).toDocument({
      chainId: 31337,
      fromBlock: 0,
      toBlock: 9,
    });
    expect(again).toEqual(document);
  });
});
