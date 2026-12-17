from __future__ import annotations

import base64
from dataclasses import dataclass
from urllib.parse import parse_qs, urlsplit


class MagnetError(ValueError):
    pass


@dataclass(frozen=True)
class Magnet:
    infohash: bytes
    v1: bytes | None
    v2: bytes | None
    name: str | None
    trackers: tuple[str, ...]
    webseeds: tuple[str, ...]

    @property
    def infohash_hex(self) -> str:
        return "0x" + self.infohash.hex()


def _parse_xt(value: str) -> tuple[str, bytes]:
    if value.startswith("urn:btmh:"):
        payload = value[len("urn:btmh:") :]
        try:
            raw = bytes.fromhex(payload)
        except ValueError as exc:
            raise MagnetError("btmh multihash is not valid hex") from exc
        if len(raw) != 34 or raw[0] != 0x12 or raw[1] != 0x20:
            raise MagnetError("only sha2-256 btmh multihashes are supported")
        return "v2", raw[2:]
    if value.startswith("urn:btih:"):
        payload = value[len("urn:btih:") :]
        try:
            if len(payload) == 40:
                raw = bytes.fromhex(payload)
            elif len(payload) == 32:
                raw = base64.b32decode(payload.upper())
            else:
                raise MagnetError("btih must be 40 hex chars / 32 base32 chars")
        except ValueError as exc:
            raise MagnetError("btih is not valid hex/base32") from exc
        if len(raw) != 20:
            raise MagnetError("btih must decode to 20 bytes")
        return "v1", raw
    raise MagnetError(f"unsupported xt urn: {value}")


def parse_magnet(uri: str) -> Magnet:
    split = urlsplit(uri.strip())
    if split.scheme != "magnet":
        raise MagnetError("not a magnet URI")
    params = parse_qs(split.query)
    v1: bytes | None = None
    v2: bytes | None = None
    for xt in params.get("xt", []):
        kind, raw = _parse_xt(xt)
        if kind == "v1":
            v1 = raw
        else:
            v2 = raw
    if v2 is not None:
        infohash = v2
    elif v1 is not None:
        infohash = b"\x00" * 12 + v1
    else:
        raise MagnetError("magnet URI has no xt parameter")
    return Magnet(
        infohash=infohash,
        v1=v1,
        v2=v2,
        name=(params.get("dn") or [None])[0],
        trackers=tuple(params.get("tr", [])),
        webseeds=tuple(params.get("ws", [])),
    )
