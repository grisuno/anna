from __future__ import annotations

import hashlib
import os
from dataclasses import dataclass
from pathlib import Path
from urllib.parse import quote, urlsplit

from .bencode import encode as bencode

DEFAULT_PIECE_LENGTH = 256 * 1024
MAX_PIECE_LENGTH = 16 * 1024 * 1024


class TorrentError(ValueError):
    pass


@dataclass(frozen=True)
class TorrentFile:
    path: tuple[str, ...]
    length: int


@dataclass(frozen=True)
class CreatedTorrent:
    name: str
    info_hash: bytes
    magnet: str
    torrent: bytes
    piece_length: int
    files: tuple[TorrentFile, ...]
    total_length: int


def is_local_url(url: str) -> bool:
    host = (urlsplit(url).hostname or "").lower()
    if not host:
        return False
    if host in {"localhost", "127.0.0.1", "0.0.0.0", "::1"}:
        return True
    if host.endswith(".localhost") or host.endswith(".local"):
        return True
    if host.startswith("127.") or host.startswith("10.") or host.startswith("192.168."):
        return True
    if host.startswith("169.254."):
        return True
    if host.startswith("172."):
        parts = host.split(".")
        if len(parts) > 1 and parts[1].isdigit() and 16 <= int(parts[1]) <= 31:
            return True
    return False


def build_magnet(
    info_hash: bytes,
    name: str | None = None,
    trackers: list[str] | None = None,
    webseeds: list[str] | None = None,
) -> str:
    if len(info_hash) != 20:
        raise TorrentError("v1 infohash must be 20 bytes")
    parts = [f"xt=urn:btih:{info_hash.hex()}"]
    if name:
        parts.append("dn=" + quote(name, safe=""))
    for tracker in trackers or []:
        parts.append("tr=" + quote(tracker, safe=""))
    for webseed in webseeds or []:
        parts.append("ws=" + quote(webseed, safe=""))
    return "magnet:?" + "&".join(parts)


def choose_piece_length(total: int) -> int:
    length = DEFAULT_PIECE_LENGTH
    while total // length > 2000 and length < MAX_PIECE_LENGTH:
        length *= 2
    while total and total // length < 1 and length > 16 * 1024:
        length //= 2
    return length


def collect_files(root: Path) -> tuple[str, list[TorrentFile]]:
    if root.is_symlink():
        raise TorrentError("refusing to share a symlink")
    resolved = root.resolve()
    if not resolved.exists():
        raise TorrentError(f"path does not exist: {root}")
    if resolved.is_file():
        return resolved.name, [TorrentFile((resolved.name,), resolved.stat().st_size)]
    if not resolved.is_dir():
        raise TorrentError("path must be a regular file/directory")
    files: list[TorrentFile] = []
    for directory, dirnames, filenames in os.walk(resolved, followlinks=False):
        dirnames.sort()
        for filename in sorted(filenames):
            full = Path(directory) / filename
            if full.is_symlink() or not full.is_file():
                continue
            relative = full.relative_to(resolved)
            files.append(TorrentFile(tuple(relative.parts), full.stat().st_size))
    if not files:
        raise TorrentError("directory has no regular files")
    return resolved.name, files


def _hash_pieces(root: Path, files: list[TorrentFile], piece_length: int) -> tuple[bytes, int]:
    single = root.is_file()
    digests = bytearray()
    buffer = bytearray()
    total = 0
    for file in files:
        path = root if single else root / Path(*file.path)
        with path.open("rb") as handle:
            while chunk := handle.read(min(piece_length, 1024 * 1024)):
                total += len(chunk)
                buffer += chunk
                while True:
                    piece = bytes(buffer[:piece_length])
                    if len(piece) < piece_length:
                        break
                    digests += hashlib.sha1(piece).digest()
                    del buffer[:piece_length]
    if buffer:
        digests += hashlib.sha1(bytes(buffer)).digest()
    return bytes(digests), total


def create_torrent(
    path: str | Path,
    *,
    trackers: list[str] | None = None,
    webseeds: list[str] | None = None,
    piece_length: int | None = None,
    private: bool = False,
) -> CreatedTorrent:
    root = Path(path)
    name, files = collect_files(root)
    resolved = root.resolve()
    total = sum(file.length for file in files)
    chosen = piece_length if piece_length is not None else choose_piece_length(total)
    if chosen <= 0 or chosen & (chosen - 1) or chosen > MAX_PIECE_LENGTH:
        raise TorrentError("piece length must be a power of two up to 16 MiB")

    pieces, hashed_total = _hash_pieces(resolved, files, chosen)
    if hashed_total != total:
        raise TorrentError("files changed while hashing")

    info: dict = {"name": name, "piece length": chosen, "pieces": pieces}
    if resolved.is_file():
        info["length"] = total
    else:
        info["files"] = [{"length": file.length, "path": list(file.path)} for file in files]
    if private:
        info["private"] = 1

    info_bytes = bencode(info)
    info_hash = hashlib.sha1(info_bytes).digest()
    metainfo: dict = {"info": info, "created by": "anna"}
    if trackers:
        metainfo["announce"] = trackers[0]
        metainfo["announce-list"] = [[tracker] for tracker in trackers]
    if webseeds:
        metainfo["url-list"] = list(webseeds)
    torrent = bencode(metainfo)
    magnet = build_magnet(info_hash, name, trackers, webseeds)
    return CreatedTorrent(
        name=name,
        info_hash=info_hash,
        magnet=magnet,
        torrent=torrent,
        piece_length=chosen,
        files=tuple(files),
        total_length=total,
    )
