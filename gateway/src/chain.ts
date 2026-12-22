import { createPublicClient, http, type Address, type PublicClient } from "viem";

export interface Env {
  RPC_URL: string;
  REGISTRY_ADDRESS: Address;
  COLLECTIONS_ADDRESS: Address;
  INDEX_CACHE?: KVNamespace;
  TRACKER: DurableObjectNamespace;
  MAINNET_RPC_URL?: string;
  GATEWAY_NAME?: string;
  CACHE_TTL_SECONDS?: string;
  ALLOWED_ORIGIN?: string;
  CATALOG_DATASET?: string;
  CATALOG_CACHE_TTL_SECONDS?: string;
  HF_TOKEN?: string;
}

export function publicClient(env: Env): PublicClient {
  return createPublicClient({ transport: http(env.RPC_URL) });
}

export function cacheTtl(env: Env): number {
  const parsed = Number(env.CACHE_TTL_SECONDS ?? "60");
  return Number.isFinite(parsed) && parsed > 0 ? parsed : 60;
}
