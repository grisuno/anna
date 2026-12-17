import { useCallback, useState } from "react";
import type { Address } from "viem";
import { connectWallet } from "./wallet";

export interface Wallet {
  address: Address | null;
  chainId: number | null;
  error: string | null;
  connect: () => Promise<void>;
}

export function useWallet(): Wallet {
  const [address, setAddress] = useState<Address | null>(null);
  const [chainId, setChainId] = useState<number | null>(null);
  const [error, setError] = useState<string | null>(null);
  const connect = useCallback(async () => {
    try {
      const state = await connectWallet();
      setAddress(state.address);
      setChainId(state.chainId);
      setError(null);
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : String(cause));
    }
  }, []);
  return { address, chainId, error, connect };
}
