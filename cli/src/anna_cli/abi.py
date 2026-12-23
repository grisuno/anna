from __future__ import annotations

from .keccak import keccak256

WORD = 32


def word(value: int) -> bytes:
    return value.to_bytes(WORD, "big")


def as_word(value: object) -> int:
    if isinstance(value, bool):
        return int(value)
    if isinstance(value, int):
        return value
    if isinstance(value, (bytes, bytearray)):
        return int.from_bytes(bytes(value), "big")
    if isinstance(value, str):
        raw = value[2:] if value.startswith("0x") else value
        if len(raw) % 2:
            raw = "0" + raw
        return int.from_bytes(bytes.fromhex(raw), "big") if raw else 0
    raise TypeError(f"cannot encode {type(value)!r} as ABI word")


def encode_string(value: str) -> bytes:
    raw = value.encode()
    padding = (-len(raw)) % WORD
    return word(len(raw)) + raw + b"\x00" * padding


def encode_abi(types: list[str], values: list[object]) -> bytes:
    head_length = WORD * len(types)
    head: list[int] = []
    tail = b""
    for abi_type, value in zip(types, values, strict=True):
        if abi_type == "string":
            head.append(head_length + len(tail))
            tail += encode_string(str(value))
        elif abi_type == "bytes":
            raw = value if isinstance(value, (bytes, bytearray)) else bytes.fromhex(str(value).removeprefix("0x"))
            raw = bytes(raw)
            head.append(head_length + len(tail))
            tail += word(len(raw)) + raw + b"\x00" * ((-len(raw)) % WORD)
        elif abi_type == "address":
            head.append(as_word(value) & ((1 << 160) - 1))
        else:
            head.append(as_word(value))
    return b"".join(word(item) for item in head) + tail


def encode_call(signature: str, *values: object) -> bytes:
    _, _, rest = signature.partition("(")
    types = [item.strip() for item in rest.rstrip(")").split(",") if item.strip()]
    if len(types) != len(values):
        raise ValueError(f"{signature} expects {len(types)} arguments, got {len(values)}")
    return keccak256(signature.encode())[:4] + encode_abi(types, list(values))


def read_word(data: bytes, index: int) -> int:
    return int.from_bytes(data[index * WORD : (index + 1) * WORD], "big")


def decode_string(data: bytes, offset: int) -> str:
    length = int.from_bytes(data[offset : offset + WORD], "big")
    return bytes(data[offset + WORD : offset + WORD + length]).decode()


def decode_address(topic: bytes) -> str:
    return "0x" + bytes(topic)[-20:].hex()
