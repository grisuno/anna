from __future__ import annotations

import itertools
import json
import urllib.error
import urllib.request


class RpcError(RuntimeError):
    pass


class Rpc:
    def __init__(self, url: str, timeout: float = 30.0) -> None:
        self.url = url
        self.timeout = timeout
        self._ids = itertools.count(1)

    def call(self, method: str, params: list | tuple = ()) -> object:
        payload = json.dumps(
            {"jsonrpc": "2.0", "id": next(self._ids), "method": method, "params": list(params)}
        ).encode()
        request = urllib.request.Request(
            self.url, data=payload, headers={"content-type": "application/json"}
        )
        try:
            with urllib.request.urlopen(request, timeout=self.timeout) as response:
                body = json.loads(response.read())
        except urllib.error.URLError as exc:
            raise RpcError(f"cannot reach {self.url}: {exc}") from exc
        if "error" in body:
            error = body["error"]
            raise RpcError(error.get("message", str(error)) if isinstance(error, dict) else str(error))
        return body.get("result")

    def block_number(self) -> int:
        return int(self.call("eth_blockNumber"), 16)

    def chain_id(self) -> int:
        return int(self.call("eth_chainId"), 16)

    def get_logs(self, address: str, topics: list, from_block: int, to_block: int) -> list[dict]:
        return self.call(
            "eth_getLogs",
            [
                {
                    "address": address,
                    "topics": topics,
                    "fromBlock": hex(from_block),
                    "toBlock": hex(to_block),
                }
            ],
        )

    def get_code(self, address: str) -> str:
        return self.call("eth_getCode", [address, "latest"])
