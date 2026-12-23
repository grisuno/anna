from __future__ import annotations

import gzip
import hashlib
import io
import json
import os
import sqlite3
import sys
import zlib
from dataclasses import dataclass
from pathlib import Path
from typing import Any, Callable, Iterator
from urllib.error import HTTPError, URLError
from urllib.request import Request, urlopen

from .bridge import normalize_md5

TORRENTS_ITEM = "aa-torrents-20260513"
TORRENTS_JSON_NAME = "annas-archive-torrents_20260513.json.gz"
TORRENTS_JSON_URL = f"https://archive.org/download/{TORRENTS_ITEM}/{TORRENTS_JSON_NAME}"
BYTEOFFSETS_BTIH = "c8d8a82d0770a5c284b392c2e0d479f6e1fb0865"
BYTEOFFSETS_NAME = (
    "annas_archive_meta__aacid__torrents_byteoffsets_records__"
    "20250712T225427Z--20250712T225427Z.jsonl.seekable.zst"
)
USER_AGENT = "anna-catalog/0.1"
BATCH_SIZE = 50_000

SCHEMA = """
CREATE TABLE torrents (
    id INTEGER PRIMARY KEY,
    name TEXT UNIQUE NOT NULL
);
CREATE TABLE offsets (
    md5 BLOB NOT NULL,
    torrent_id INTEGER NOT NULL,
    byte_start INTEGER NOT NULL,
    compressed INTEGER NOT NULL DEFAULT 0,
    compress_size INTEGER
);
"""
# The same md5 can live in several torrents, so the lookup index is not unique.
LOOKUP_INDEX = "CREATE INDEX offsets_md5 ON offsets(md5)"


class TorrentsError(ValueError):
    pass


@dataclass(frozen=True)
class TorrentInfo:
    name: str
    btih: str
    magnet: str
    group: str
    data_size: int
    num_files: int
    seeders: int | None = None


@dataclass(frozen=True)
class TorrentMatch:
    md5: str
    torrent: str
    btih: str
    magnet: str
    byte_start: int
    compressed: bool
    compress_size: int | None


def cache_dir() -> Path:
    override = os.environ.get("ANNA_CACHE_DIR")
    if override:
        return Path(override)
    from .config import load_config

    configured = load_config().cache_dir
    if configured:
        return Path(configured)
    base = os.environ.get("XDG_CACHE_HOME")
    return (Path(base) if base else Path.home() / ".cache") / "anna"


def torrents_json_path() -> Path:
    return cache_dir() / TORRENTS_JSON_NAME


def offsets_index_path() -> Path:
    return cache_dir() / "torrents.sqlite"


def sync_torrents(
    *,
    url: str = TORRENTS_JSON_URL,
    out: Path | str | None = None,
    opener: Callable[..., Any] | None = None,
    timeout: float = 60.0,
) -> Path:
    target = Path(out) if out else torrents_json_path()
    target.parent.mkdir(parents=True, exist_ok=True)
    request = Request(
        url,
        headers={"accept": "application/gzip, application/json", "user-agent": USER_AGENT},
    )
    open_fn = opener or urlopen
    try:
        with open_fn(request, timeout=timeout) as response:
            data = response.read()
    except HTTPError as exc:
        raise TorrentsError(f"torrents upstream {exc.code}") from exc
    except URLError as exc:
        raise TorrentsError(f"torrents unreachable: {exc.reason}") from exc
    except OSError as exc:
        raise TorrentsError(f"torrents unreachable: {exc}") from exc
    if data[:2] == b"\x1f\x8b":
        data = gzip.decompress(data)
    json.loads(data)
    target.write_bytes(data)
    return target


def load_torrents(path: Path | str | None = None) -> dict[str, TorrentInfo]:
    source = Path(path) if path else torrents_json_path()
    if not source.exists():
        raise TorrentsError(f"{source} not found: run anna catalog torrents sync")
    raw = source.read_bytes()
    if raw[:2] == b"\x1f\x8b":
        raw = gzip.decompress(raw)
    try:
        payload = json.loads(raw)
    except json.JSONDecodeError as exc:
        raise TorrentsError("torrents list is not valid json") from exc
    if not isinstance(payload, list):
        raise TorrentsError("torrents list has an unexpected shape")
    torrents: dict[str, TorrentInfo] = {}
    for item in payload:
        if not isinstance(item, dict):
            continue
        url = str(item.get("url") or "")
        name = url.rsplit("/", 1)[-1] or str(item.get("display_name") or "")
        btih = str(item.get("btih") or "").lower()
        if not name or len(btih) != 40:
            continue
        torrents.setdefault(
            name,
            TorrentInfo(
                name=name,
                btih=btih,
                magnet=str(item.get("magnet_link") or ""),
                group=str(item.get("group_name") or ""),
                data_size=int(item.get("data_size") or 0),
                num_files=int(item.get("num_files") or 0),
                seeders=item.get("seeders") if isinstance(item.get("seeders"), int) else None,
            ),
        )
    return torrents


def _iter_lines(source: Path) -> Iterator[str]:
    if source.suffix == ".zst":
        try:
            from compression import zstd
        except ImportError as exc:
            raise TorrentsError(
                "reading .zst needs Python 3.14+ (compression.zstd); decompress it first"
            ) from exc
        opener = getattr(zstd, "open", None)
        handle = opener(source, "rb") if opener else zstd.ZstdFile(source, "rb")
        with handle:
            with io.TextIOWrapper(handle, encoding="utf-8") as text:
                yield from text
        return
    with open(source, encoding="utf-8") as handle:
        yield from handle


def parse_record(payload: Any) -> dict[str, Any] | None:
    if not isinstance(payload, dict):
        return None
    record = payload.get("metadata")
    if not isinstance(record, dict):
        record = payload
    md5 = str(record.get("md5") or "").strip().lower()
    torrent = str(record.get("torrent_filename") or "").strip()
    start = record.get("byte_start")
    if len(md5) != 32 or any(char not in "0123456789abcdef" for char in md5):
        return None
    if not torrent or not isinstance(start, int) or isinstance(start, bool):
        return None
    compress_size = record.get("compress_size")
    return {
        "md5": md5,
        "torrent": torrent,
        "byte_start": start,
        "compressed": 1 if record.get("compressed") else 0,
        "compress_size": compress_size if isinstance(compress_size, int) else None,
    }


def build_index(
    source: Path | str,
    db_path: Path | str | None = None,
    *,
    force: bool = False,
    progress: Callable[[int], None] | None = None,
) -> int:
    source_path = Path(source)
    if not source_path.exists():
        raise TorrentsError(f"{source_path} not found")
    target = Path(db_path) if db_path else offsets_index_path()
    if target.exists():
        if not force:
            raise TorrentsError(f"{target} exists (use --force)")
        target.unlink()
    target.parent.mkdir(parents=True, exist_ok=True)
    connection = sqlite3.connect(target)
    total = 0
    try:
        connection.execute("PRAGMA journal_mode=WAL")
        connection.execute("PRAGMA synchronous=NORMAL")
        connection.executescript(SCHEMA)
        torrent_ids: dict[str, int] = {}
        batch: list[tuple[bytes, int, int, int, int | None]] = []
        for line in _iter_lines(source_path):
            line = line.strip()
            if not line:
                continue
            try:
                parsed = parse_record(json.loads(line))
            except json.JSONDecodeError:
                continue
            if parsed is None:
                continue
            torrent_id = torrent_ids.get(parsed["torrent"])
            if torrent_id is None:
                cursor = connection.execute(
                    "INSERT INTO torrents(name) VALUES (?)", (parsed["torrent"],)
                )
                torrent_id = int(cursor.lastrowid)
                torrent_ids[parsed["torrent"]] = torrent_id
            batch.append(
                (
                    bytes.fromhex(parsed["md5"]),
                    torrent_id,
                    parsed["byte_start"],
                    parsed["compressed"],
                    parsed["compress_size"],
                )
            )
            if len(batch) >= BATCH_SIZE:
                connection.executemany(
                    "INSERT INTO offsets(md5, torrent_id, byte_start, compressed, compress_size)"
                    " VALUES (?, ?, ?, ?, ?)",
                    batch,
                )
                total += len(batch)
                batch.clear()
                if progress:
                    progress(total)
        if batch:
            connection.executemany(
                "INSERT INTO offsets(md5, torrent_id, byte_start, compressed, compress_size)"
                " VALUES (?, ?, ?, ?, ?)",
                batch,
            )
            total += len(batch)
        connection.execute(LOOKUP_INDEX)
        connection.commit()
        connection.execute("PRAGMA wal_checkpoint(TRUNCATE)")
    finally:
        connection.close()
    return total


def lookup(
    md5: str,
    *,
    db_path: Path | str | None = None,
    torrents: dict[str, TorrentInfo] | None = None,
) -> list[TorrentMatch]:
    value = normalize_md5(md5)
    database = Path(db_path) if db_path else offsets_index_path()
    if not database.exists():
        return []
    connection = sqlite3.connect(f"file:{database}?mode=ro", uri=True)
    try:
        rows = connection.execute(
            "SELECT t.name, o.byte_start, o.compressed, o.compress_size"
            " FROM offsets o JOIN torrents t ON t.id = o.torrent_id"
            " WHERE o.md5 = ? ORDER BY o.byte_start",
            (bytes.fromhex(value),),
        ).fetchall()
    finally:
        connection.close()
    infos = torrents
    if infos is None:
        infos = load_torrents() if torrents_json_path().exists() else {}
    matches = []
    for name, start, compressed, compress_size in rows:
        info = infos.get(name)
        matches.append(
            TorrentMatch(
                md5=value,
                torrent=name,
                btih=info.btih if info else "",
                magnet=info.magnet if info else "",
                byte_start=int(start),
                compressed=bool(compressed),
                compress_size=compress_size,
            )
        )
    return matches


def print_matches(matches: list[TorrentMatch], out=sys.stdout) -> None:
    for match in matches:
        extra = f" compressed={match.compress_size}" if match.compressed else ""
        print(f"[torrent] {match.torrent} byte_start={match.byte_start}{extra}", file=out)
        if match.magnet:
            print(f"  magnet: {match.magnet}", file=out)
        else:
            print("  (torrent name not in the synced list: anna catalog torrents sync)", file=out)


VERIFY_CHUNK = 1024 * 1024
MAX_COMPRESSED = 512 * 1024 * 1024


@dataclass(frozen=True)
class ExtractedFile:
    size: int
    match: TorrentMatch


def extract_verified(
    container: Path,
    matches: list[TorrentMatch],
    md5: str,
    filesize: int | None,
    out: Path,
) -> ExtractedFile:
    """Pull the file at a byte offset out of a container and verify its md5."""
    value = normalize_md5(md5)
    with open(container, "rb") as handle:
        for match in matches:
            if match.compressed:
                if not match.compress_size or match.compress_size > MAX_COMPRESSED:
                    continue
                handle.seek(match.byte_start)
                raw = handle.read(match.compress_size)
                try:
                    candidate = zlib.decompress(raw, -15)
                except zlib.error:
                    continue
                if hashlib.md5(candidate).hexdigest() != value:
                    continue
                out.write_bytes(candidate)
                return ExtractedFile(size=len(candidate), match=match)
            if filesize is None or filesize <= 0:
                continue
            handle.seek(match.byte_start)
            digest = hashlib.md5()
            remaining = filesize
            with open(out, "wb") as target:
                while remaining > 0:
                    chunk = handle.read(min(VERIFY_CHUNK, remaining))
                    if not chunk:
                        break
                    digest.update(chunk)
                    target.write(chunk)
                    remaining -= len(chunk)
            if remaining == 0 and digest.hexdigest() == value:
                return ExtractedFile(size=filesize, match=match)
            out.unlink(missing_ok=True)
    raise TorrentsError(f"no torrent match verified md5 {value} in {container}")
