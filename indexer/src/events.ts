import { decodeEventLog, parseAbiItem, type Log } from "viem";

const registryAbi = [
  parseAbiItem(
    "event Published(bytes32 indexed infohash, address indexed submitter, bytes32 indexed collectionId, string metadataCID, uint16 license, uint64 timestamp)",
  ),
  parseAbiItem(
    "event MetadataUpdated(bytes32 indexed infohash, address indexed submitter, string metadataCID, uint16 license)",
  ),
  parseAbiItem("event Withdrawn(bytes32 indexed infohash, address indexed submitter)"),
  parseAbiItem("event Restored(bytes32 indexed infohash, address indexed moderator)"),
  parseAbiItem("event ModeratorChanged(address indexed moderator, bool enabled)"),
] as const;

const collectionsAbi = [
  parseAbiItem(
    "event CollectionCreated(bytes32 indexed id, address indexed creator, string name, string metadataCID, uint64 createdAt)",
  ),
  parseAbiItem(
    "event CollectionUpdated(bytes32 indexed id, address indexed editor, string name, string metadataCID)",
  ),
  parseAbiItem(
    "event MemberChanged(bytes32 indexed id, address indexed member, uint8 role, address indexed changedBy)",
  ),
  parseAbiItem("event CollectionArchived(bytes32 indexed id, address indexed archivedBy)"),
] as const;

export const ZERO_COLLECTION = "0x" + "00".repeat(32);

export interface IndexEvent {
  kind: "registry" | "collections";
  event: string;
  block: number;
  tx: string;
  logIndex: number;
  infohash?: string;
  collectionId?: string;
  submitter?: string;
  creator?: string;
  member?: string;
  metadataCid?: string;
  license?: number;
  timestamp?: number;
  role?: number;
  name?: string;
  createdAt?: number;
}

function base(log: Log, kind: IndexEvent["kind"]): Pick<IndexEvent, "kind" | "block" | "tx" | "logIndex"> {
  return {
    kind,
    block: Number(log.blockNumber ?? 0n),
    tx: log.transactionHash ?? "",
    logIndex: log.logIndex ?? 0,
  };
}

export function decodeRegistryLog(log: Log): IndexEvent | null {
  try {
    const decoded = decodeEventLog({ abi: registryAbi, data: log.data, topics: log.topics });
    const event = base(log, "registry");
    switch (decoded.eventName) {
      case "Published": {
        const args = decoded.args as {
          infohash: string;
          submitter: string;
          collectionId: string;
          metadataCID: string;
          license: number;
          timestamp: bigint;
        };
        return {
          ...event,
          event: "Published",
          infohash: args.infohash,
          submitter: args.submitter.toLowerCase(),
          collectionId: args.collectionId,
          metadataCid: args.metadataCID,
          license: args.license,
          timestamp: Number(args.timestamp),
        };
      }
      case "MetadataUpdated": {
        const args = decoded.args as { infohash: string; submitter: string; metadataCID: string; license: number };
        return {
          ...event,
          event: "MetadataUpdated",
          infohash: args.infohash,
          submitter: args.submitter.toLowerCase(),
          metadataCid: args.metadataCID,
          license: args.license,
        };
      }
      case "Withdrawn": {
        const args = decoded.args as { infohash: string; submitter: string };
        return { ...event, event: "Withdrawn", infohash: args.infohash, submitter: args.submitter };
      }
      case "Restored": {
        const args = decoded.args as { infohash: string; moderator: string };
        return { ...event, event: "Restored", infohash: args.infohash, submitter: args.moderator.toLowerCase() };
      }
      default:
        return null;
    }
  } catch {
    return null;
  }
}

export function decodeCollectionsLog(log: Log): IndexEvent | null {
  try {
    const decoded = decodeEventLog({ abi: collectionsAbi, data: log.data, topics: log.topics });
    const event = base(log, "collections");
    switch (decoded.eventName) {
      case "CollectionCreated": {
        const args = decoded.args as {
          id: string;
          creator: string;
          name: string;
          metadataCID: string;
          createdAt: bigint;
        };
        return {
          ...event,
          event: "CollectionCreated",
          collectionId: args.id,
          creator: args.creator.toLowerCase(),
          name: args.name,
          metadataCid: args.metadataCID,
          createdAt: Number(args.createdAt),
        };
      }
      case "CollectionUpdated": {
        const args = decoded.args as { id: string; editor: string; name: string; metadataCID: string };
        return {
          ...event,
          event: "CollectionUpdated",
          collectionId: args.id,
          member: args.editor.toLowerCase(),
          name: args.name,
          metadataCid: args.metadataCID,
        };
      }
      case "MemberChanged": {
        const args = decoded.args as { id: string; member: string; role: number; changedBy: string };
        return {
          ...event,
          event: "MemberChanged",
          collectionId: args.id,
          member: args.member.toLowerCase(),
          role: args.role,
          submitter: args.changedBy.toLowerCase(),
        };
      }
      case "CollectionArchived": {
        const args = decoded.args as { id: string; archivedBy: string };
        return {
          ...event,
          event: "CollectionArchived",
          collectionId: args.id,
          submitter: args.archivedBy.toLowerCase(),
        };
      }
      default:
        return null;
    }
  } catch {
    return null;
  }
}

export interface IndexEntry {
  infohash: string;
  metadataCid: string;
  license: number;
  collectionId: string;
  submitter: string;
  timestamp: number;
  withdrawn: boolean;
  updates: number;
}

export interface IndexCollection {
  id: string;
  creator: string;
  name: string;
  metadataCid: string;
  createdAt: number;
  archived: boolean;
  updates: number;
  members: Record<string, number>;
}

export interface Reputation {
  published: number;
  withdrawn: number;
  collectionsCreated: number;
}

export interface IndexDocument {
  version: 1;
  chainId: number;
  fromBlock: number;
  toBlock: number;
  eventCount: number;
  duplicates: number;
  ignored: number;
  entries: IndexEntry[];
  collections: IndexCollection[];
  reputation: Record<string, Reputation>;
}

export class IndexBuilder {
  entries = new Map<string, IndexEntry>();
  collections = new Map<string, IndexCollection>();
  duplicates = 0;
  ignored = 0;
  eventCount = 0;

  static fromDocument(document?: IndexDocument): IndexBuilder {
    const builder = new IndexBuilder();
    if (!document) return builder;
    for (const entry of document.entries) builder.entries.set(entry.infohash, { ...entry });
    for (const collection of document.collections) {
      builder.collections.set(collection.id, { ...collection, members: { ...collection.members } });
    }
    builder.duplicates = document.duplicates;
    builder.ignored = document.ignored;
    builder.eventCount = document.eventCount;
    return builder;
  }

  apply(event: IndexEvent): boolean {
    this.eventCount++;
    if (event.kind === "registry") {
      const infohash = event.infohash;
      if (!infohash) {
        this.ignored++;
        return false;
      }
      if (event.event === "Published") {
        if (this.entries.has(infohash)) {
          this.duplicates++;
          return false;
        }
        this.entries.set(infohash, {
          infohash,
          metadataCid: event.metadataCid ?? "",
          license: event.license ?? 0,
          collectionId: event.collectionId ?? ZERO_COLLECTION,
          submitter: event.submitter ?? "",
          timestamp: event.timestamp ?? 0,
          withdrawn: false,
          updates: 0,
        });
        return true;
      }
      const entry = this.entries.get(infohash);
      if (!entry) {
        this.ignored++;
        return false;
      }
      if (event.event === "MetadataUpdated") {
        entry.metadataCid = event.metadataCid ?? entry.metadataCid;
        entry.license = event.license ?? entry.license;
        entry.updates++;
      } else if (event.event === "Withdrawn") {
        entry.withdrawn = true;
      } else if (event.event === "Restored") {
        entry.withdrawn = false;
      } else {
        this.ignored++;
        return false;
      }
      return true;
    }

    const collectionId = event.collectionId;
    if (!collectionId) {
      this.ignored++;
      return false;
    }
    if (event.event === "CollectionCreated") {
      if (this.collections.has(collectionId)) {
        this.duplicates++;
        return false;
      }
      this.collections.set(collectionId, {
        id: collectionId,
        creator: event.creator ?? "",
        name: event.name ?? "",
        metadataCid: event.metadataCid ?? "",
        createdAt: event.createdAt ?? 0,
        archived: false,
        updates: 0,
        members: event.creator ? { [event.creator]: 3 } : {},
      });
      return true;
    }
    const collection = this.collections.get(collectionId);
    if (!collection) {
      this.ignored++;
      return false;
    }
    if (event.event === "CollectionUpdated") {
      collection.name = event.name ?? collection.name;
      collection.metadataCid = event.metadataCid ?? collection.metadataCid;
      collection.updates++;
    } else if (event.event === "MemberChanged") {
      if (!event.member) {
        this.ignored++;
        return false;
      }
      if (event.role) collection.members[event.member] = event.role;
      else delete collection.members[event.member];
    } else if (event.event === "CollectionArchived") {
      collection.archived = true;
    } else {
      this.ignored++;
      return false;
    }
    return true;
  }

  toDocument(meta: { chainId: number; fromBlock: number; toBlock: number }): IndexDocument {
    const entries = [...this.entries.values()].sort((a, b) => a.infohash.localeCompare(b.infohash));
    const collections = [...this.collections.values()].sort((a, b) => a.id.localeCompare(b.id));
    const reputation: Record<string, Reputation> = {};
    const bucket = (address: string): Reputation =>
      (reputation[address] ??= { published: 0, withdrawn: 0, collectionsCreated: 0 });
    for (const entry of entries) {
      const item = bucket(entry.submitter);
      item.published++;
      if (entry.withdrawn) item.withdrawn++;
    }
    for (const collection of collections) bucket(collection.creator).collectionsCreated++;
    return {
      version: 1,
      chainId: meta.chainId,
      fromBlock: meta.fromBlock,
      toBlock: meta.toBlock,
      eventCount: this.eventCount,
      duplicates: this.duplicates,
      ignored: this.ignored,
      entries,
      collections,
      reputation,
    };
  }
}
