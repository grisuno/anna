import { TARGET_CHAIN_ID } from "../lib/config";
import type { Wallet } from "../lib/useWallet";
import { switchChain } from "../lib/wallet";

export function WalletBar({ wallet }: { wallet: Wallet }) {
  return (
    <div className="wallet">
      {wallet.address ? (
        <>
          <span className="mono">
            {wallet.address.slice(0, 6)}...{wallet.address.slice(-4)}
          </span>
          <span className={wallet.chainId === TARGET_CHAIN_ID ? "ok" : "warn"}>
            chain {wallet.chainId}
          </span>
          {wallet.chainId !== TARGET_CHAIN_ID && (
            <button onClick={() => void switchChain(TARGET_CHAIN_ID)}>Switch chain</button>
          )}
        </>
      ) : (
        <button onClick={() => void wallet.connect()}>Connect wallet</button>
      )}
      {wallet.error && <span className="warn">{wallet.error}</span>}
    </div>
  );
}
