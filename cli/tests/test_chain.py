import pytest

pytest.importorskip("eth_account")

from anna_cli.chain import (  # noqa: E402
    ChainError,
    broadcast_raw,
    build_transaction,
    sign_transaction,
    wait_receipt,
)

KEY = "0x" + "11" * 32


class ReceiptRpc:
    def __init__(self, head):
        self.head = head

    def call(self, method, params):
        assert method == "eth_getTransactionReceipt"
        return {"status": "0x1", "blockNumber": hex(16)}

    def block_number(self):
        return self.head


class RevertedRpc:
    def call(self, method, params):
        return {"status": "0x0", "blockNumber": "0x10"}


class TxRpc:
    def __init__(self, base_fee="0x3b9aca00"):
        self.base_fee = base_fee

    def call(self, method, params=None):
        return {
            "eth_getTransactionCount": "0x7",
            "eth_estimateGas": "0x5208",
            "eth_getBlockByNumber": {"baseFeePerGas": self.base_fee} if self.base_fee else {},
            "eth_gasPrice": "0x3b9aca00",
        }[method]

    def chain_id(self):
        return 8453


class BroadcastRpc:
    def __init__(self):
        self.sent = []

    def call(self, method, params):
        assert method == "eth_sendRawTransaction"
        self.sent.append(params[0])
        return "0xdead"


def test_wait_receipt_with_confirmations():
    assert wait_receipt(ReceiptRpc(16), "0xaa")["blockNumber"] == hex(16)
    assert wait_receipt(ReceiptRpc(17), "0xaa", confirmations=2)["blockNumber"] == hex(16)


def test_wait_receipt_reverted():
    with pytest.raises(ChainError, match="reverted"):
        wait_receipt(RevertedRpc(), "0xaa")


def test_build_transaction_eip1559():
    tx = build_transaction(TxRpc(), KEY, "0x" + "22" * 20, b"\x01", 0)
    assert tx["nonce"] == 7
    assert tx["chainId"] == 8453
    assert tx["type"] == 2
    assert tx["maxPriorityFeePerGas"] == 1_500_000_000
    assert tx["maxFeePerGas"] == 2 * 10**9 + 1_500_000_000


def test_build_transaction_legacy():
    tx = build_transaction(TxRpc(base_fee=None), KEY, "0x" + "22" * 20, b"", 0)
    assert tx["gasPrice"] == 10**9
    assert "type" not in tx


def test_sign_transaction_binds_chain_id():
    from eth_account import Account

    tx = {
        "to": "0x" + "22" * 20,
        "data": "0x",
        "value": 0,
        "nonce": 0,
        "gas": 21000,
        "gasPrice": 10**9,
        "chainId": 8453,
    }
    raw = sign_transaction(KEY, tx)
    assert Account.recover_transaction(raw) == Account.from_key(KEY).address
    assert raw != sign_transaction(KEY, {**tx, "chainId": 1})


def test_broadcast_raw_without_confirm():
    rpc = BroadcastRpc()
    assert broadcast_raw(rpc, "0x1234", confirm=False) == "0xdead"
    assert rpc.sent == ["0x1234"]


class FinalizedRpc:
    def __init__(self, finalized_block):
        self.finalized_block = finalized_block

    def call(self, method, params):
        if method == "eth_getTransactionReceipt":
            return {"status": "0x1", "blockNumber": hex(16)}
        assert method == "eth_getBlockByNumber"
        assert params[0] == "finalized"
        return {"number": hex(self.finalized_block)}


def test_wait_receipt_waits_for_finalized():
    assert wait_receipt(FinalizedRpc(17), "0xaa", finalized=True)["blockNumber"] == hex(16)
