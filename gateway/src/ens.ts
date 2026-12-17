import { createPublicClient, http } from "viem";
import { mainnet } from "viem/chains";
import { normalize } from "viem/ens";
import type { Env } from "./chain";

export const GATEWAY_TEXT_KEY = "anna.gateway";

export function normalizeEnsName(name: string): string | null {
  if (!name.endsWith(".eth")) return null;
  try {
    return normalize(name);
  } catch {
    return null;
  }
}

export async function resolveGatewayUrl(env: Env, name: string): Promise<string | null> {
  if (!env.MAINNET_RPC_URL) throw new Error("MAINNET_RPC_URL is not configured");
  const client = createPublicClient({ chain: mainnet, transport: http(env.MAINNET_RPC_URL) });
  return client.getEnsText({ name, key: GATEWAY_TEXT_KEY });
}
