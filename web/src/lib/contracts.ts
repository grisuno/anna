import { parseAbi } from "viem";

export const registryAbi = parseAbi([
  "function publish(bytes32 infohash, string metadataCID, uint16 license, bytes32 collectionId) returns (uint256)",
]);

export const collectionsAbi = parseAbi([
  "function createCollection(string name, string metadataCID) returns (bytes32)",
  "function setRole(bytes32 id, address member, uint8 role)",
  "function archiveCollection(bytes32 id)",
]);
