from __future__ import annotations


class BencodeError(ValueError):
    pass


def encode(value: object) -> bytes:
    if isinstance(value, bool):
        raise BencodeError("bencode has no booleans")
    if isinstance(value, int):
        return b"i" + str(value).encode() + b"e"
    if isinstance(value, bytes):
        return str(len(value)).encode() + b":" + value
    if isinstance(value, str):
        return encode(value.encode())
    if isinstance(value, (list, tuple)):
        return b"l" + b"".join(encode(item) for item in value) + b"e"
    if isinstance(value, dict):
        items = []
        for key in sorted(value, key=lambda item: item.encode() if isinstance(item, str) else item):
            if not isinstance(key, (str, bytes)):
                raise BencodeError("dict keys must be string/bytes")
            items.append(encode(key))
            items.append(encode(value[key]))
        return b"d" + b"".join(items) + b"e"
    raise BencodeError(f"cannot bencode {type(value)!r}")


def decode(data: bytes) -> object:
    value, offset = _decode(data, 0)
    if offset != len(data):
        raise BencodeError("trailing data")
    return value


def _decode(data: bytes, offset: int) -> tuple[object, int]:
    if offset >= len(data):
        raise BencodeError("unexpected end of input")
    token = data[offset : offset + 1]
    if token == b"i":
        end = data.find(b"e", offset)
        if end < 0:
            raise BencodeError("unterminated integer")
        try:
            return int(data[offset + 1 : end]), end + 1
        except ValueError as exc:
            raise BencodeError("invalid integer") from exc
    if token == b"l":
        items = []
        offset += 1
        while data[offset : offset + 1] != b"e":
            value, offset = _decode(data, offset)
            items.append(value)
        return items, offset + 1
    if token == b"d":
        result: dict = {}
        offset += 1
        while data[offset : offset + 1] != b"e":
            key, offset = _decode(data, offset)
            if not isinstance(key, bytes):
                raise BencodeError("dictionary keys must be strings")
            value, offset = _decode(data, offset)
            result[key] = value
        return result, offset + 1
    if token.isdigit():
        colon = data.find(b":", offset)
        if colon < 0:
            raise BencodeError("missing string separator")
        try:
            length = int(data[offset:colon])
        except ValueError as exc:
            raise BencodeError("invalid string length") from exc
        start = colon + 1
        if start + length > len(data):
            raise BencodeError("string exceeds input")
        return data[start : start + length], start + length
    raise BencodeError(f"invalid token at offset {offset}")
