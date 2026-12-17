import { createWalletClient, custom, type Address, type Hex } from "viem";

interface InjectedProvider {
  request(args: { method: string; params?: unknown[] }): Promise<unknown>;
}

export interface WalletState {
  address: Address | null;
  chainId: number | null;
}

export function injectedProvider(): InjectedProvider {
  const provider = (globalThis as { ethereum?: InjectedProvider }).ethereum;
  if (!provider) throw new Error("No EIP-1193 wallet found. Install MetaMask or similar.");
  return provider;
}

export async function connectWallet(): Promise<WalletState> {
  const provider = injectedProvider();
  const accounts = (await provider.request({ method: "eth_requestAccounts" })) as Address[];
  const chainId = Number(await provider.request({ method: "eth_chainId" }));
  return { address: accounts[0] ?? null, chainId };
}

export async function sendTransaction(to: Address, data: Hex, account: Address): Promise<Hex> {
  const client = createWalletClient({ account, transport: custom(injectedProvider()) });
  return client.sendTransaction({ to, data, account, chain: null });
}

export async function switchChain(chainId: number): Promise<void> {
  await injectedProvider().request({
    method: "wallet_switchEthereumChain",
    params: [{ chainId: "0x" + chainId.toString(16) }],
  });
}
