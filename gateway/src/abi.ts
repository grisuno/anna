import { parseAbi } from "viem";

export const registryAbi = parseAbi([
  "function entryCount() view returns (uint256)",
  "function infohashes(uint256 offset, uint256 limit) view returns (bytes32[])",
  "function getEntry(bytes32 infohash) view returns ((bytes32 infohash, string metadataCID, address submitter, uint64 timestamp, uint16 license, bytes32 collectionId, bool withdrawn))",
  "function isPublished(bytes32 infohash) view returns (bool)",
]);

export const collectionsAbi = parseAbi([
  "function collectionCount() view returns (uint256)",
  "function collectionAt(uint256 index) view returns ((bytes32 id, address creator, string name, string metadataCID, uint64 createdAt, bool archived))",
  "function getCollection(bytes32 id) view returns ((bytes32 id, address creator, string name, string metadataCID, uint64 createdAt, bool archived))",
  "function roleOf(bytes32 id, address member) view returns (uint8)",
  "function membersOf(bytes32 id) view returns (address[])",
]);
