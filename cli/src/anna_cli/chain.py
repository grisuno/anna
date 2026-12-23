from __future__ import annotations

import os
import time

from .abi import encode_call
from .rpc import Rpc

WEI_PER_ETH = 10**18


class ChainError(RuntimeError):
    pass


def load_key(env: str = "ANNA_PRIVATE_KEY") -> str:
    key = os.environ.get(env)
    if not key:
        raise ChainError(f"set {env} (or use --anonymous)")
    return key if key.startswith("0x") else "0x" + key


def address_of(private_key: str) -> str:
    from eth_account import Account

    return Account.from_key(private_key).address


def wait_receipt(
    rpc: Rpc,
    tx_hash: str,
    timeout: float = 120.0,
    confirmations: int = 1,
    finalized: bool = False,
) -> dict:
    deadline = time.monotonic() + timeout
    receipt = None
    needed = max(1, confirmations)
    while time.monotonic() < deadline:
        if receipt is None:
            receipt = rpc.call("eth_getTransactionReceipt", [tx_hash])
            if receipt and int(receipt.get("status", "0x1"), 16) != 1:
                raise ChainError(f"transaction reverted: {tx_hash}")
        if receipt:
            mined = int(receipt.get("blockNumber") or "0x0", 16)
            if finalized:
                block = rpc.call("eth_getBlockByNumber", ["finalized", False])
                if block and int(block.get("number") or "0x0", 16) >= mined:
                    return receipt
            elif rpc.block_number() >= mined + needed - 1:
                return receipt
        time.sleep(0.5)
    raise ChainError(f"timed out waiting for receipt of {tx_hash}")


def build_transaction(rpc: Rpc, private_key: str, to: str, data: bytes, value: int) -> dict:
    from eth_account import Account

    account = Account.from_key(private_key)
    transaction: dict = {
        "to": to,
        "data": "0x" + data.hex(),
        "value": value,
        "nonce": int(rpc.call("eth_getTransactionCount", [account.address, "pending"]), 16),
        "chainId": rpc.chain_id(),
    }
    estimate = {"from": account.address, "to": to, "value": hex(value), "data": transaction["data"]}
    transaction["gas"] = int(rpc.call("eth_estimateGas", [estimate]), 16)
    block = rpc.call("eth_getBlockByNumber", ["latest", False])
    base_fee = int(block.get("baseFeePerGas") or "0x0", 16)
    if base_fee:
        tip = 1_500_000_000
        transaction["maxFeePerGas"] = 2 * base_fee + tip
        transaction["maxPriorityFeePerGas"] = tip
        transaction["type"] = 2
    else:
        transaction["gasPrice"] = int(rpc.call("eth_gasPrice"), 16)
    return transaction


def sign_transaction(private_key: str, transaction: dict) -> str:
    from eth_account import Account

    signed = Account.from_key(private_key).sign_transaction(transaction)
    raw = getattr(signed, "raw_transaction", None)
    if raw is None:
        raw = signed.rawTransaction
    return "0x" + raw.hex()


def broadcast_raw(
    rpc: Rpc,
    raw: str,
    confirm: bool = True,
    confirmations: int = 1,
    finalized: bool = False,
) -> str:
    tx_hash = rpc.call("eth_sendRawTransaction", [raw])
    if confirm:
        wait_receipt(rpc, tx_hash, confirmations=confirmations, finalized=finalized)
    return tx_hash


def _send(
    rpc: Rpc,
    private_key: str,
    to: str,
    data: bytes,
    value: int,
    confirm: bool,
    confirmations: int = 1,
) -> str:
    transaction = build_transaction(rpc, private_key, to, data, value)
    return broadcast_raw(
        rpc,
        sign_transaction(private_key, transaction),
        confirm=confirm,
        confirmations=confirmations,
    )


def send_call(
    rpc: Rpc,
    private_key: str,
    to: str,
    signature: str,
    *args: object,
    value: int = 0,
    confirm: bool = True,
) -> str:
    return _send(rpc, private_key, to, encode_call(signature, *args), value, confirm)


def sign_call(
    rpc: Rpc,
    private_key: str,
    to: str,
    signature: str,
    *args: object,
    value: int = 0,
) -> str:
    transaction = build_transaction(rpc, private_key, to, encode_call(signature, *args), value)
    return sign_transaction(private_key, transaction)


def send_value(rpc: Rpc, private_key: str, to: str, amount_wei: int, confirm: bool = True) -> str:
    return _send(rpc, private_key, to, b"", amount_wei, confirm)


def call_uint(rpc: Rpc, to: str, signature: str, *args: object) -> int:
    data = encode_call(signature, *args)
    result = rpc.call("eth_call", [{"to": to, "data": "0x" + data.hex()}, "latest"])
    return int(result, 16) if result and result != "0x" else 0
