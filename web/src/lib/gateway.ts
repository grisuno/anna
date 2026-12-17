import { GATEWAY_URL } from "./config";

export interface EntryView {
  infohash: string;
  metadataCID: string;
  submitter: string;
  timestamp: number;
  license: number;
  collectionId: string;
  withdrawn: boolean;
}

export interface CollectionView {
  id: string;
  creator: string;
  name: string;
  metadataCID: string;
  createdAt: number;
  archived: boolean;
}

export interface MemberView {
  address: string;
  role: number;
}

async function getJson<T>(path: string): Promise<T> {
  const response = await fetch(GATEWAY_URL + path, { headers: { accept: "application/json" } });
  if (!response.ok) throw new Error(`gateway ${response.status}: ${await response.text()}`);
  return (await response.json()) as T;
}

export async function getEntries(query = ""): Promise<EntryView[]> {
  const params = new URLSearchParams({ q: query, limit: "50" });
  const data = await getJson<{ entries: EntryView[] }>(`/api/entries?${params.toString()}`);
  return data.entries;
}

export async function getCollections(): Promise<CollectionView[]> {
  const data = await getJson<{ collections: CollectionView[] }>("/api/collections?limit=50");
  return data.collections;
}

export async function getMembers(collectionId: string): Promise<MemberView[]> {
  const data = await getJson<{ members: MemberView[] }>(`/api/collections/${collectionId}/members`);
  return data.members;
}
