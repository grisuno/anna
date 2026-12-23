from __future__ import annotations

import hashlib
import json
import math
import os
import time
from dataclasses import asdict, dataclass
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from typing import Any
from urllib.parse import unquote, urlsplit

from .aa_torrents import TorrentInfo, load_torrents

IDENTITY_FILE = "node.json"
MANIFEST_FILE = "manifest.json"
MANIFEST_VERSION = 1
DEFAULT_REPLICATION = 5
HRW_PERSON = b"anna-hrw-v1"
MAX_TORRENTS = 500_000

SIZE_UNITS = {
    "": 1,
    "b": 1,
    "kb": 1000,
    "mb": 1000**2,
    "gb": 1000**3,
    "tb": 1000**4,
    "pb": 1000**5,
    "kib": 1024,
    "mib": 1024**2,
    "gib": 1024**3,
    "tib": 1024**4,
    "pib": 1024**5,
}


class NodeError(ValueError):
    pass


def parse_size(value: str) -> int:
    text = value.strip().lower().replace(" ", "")
    if not text:
        raise NodeError("empty size")
    unit = ""
    number = text
    for suffix in sorted(SIZE_UNITS, key=len, reverse=True):
        if suffix and text.endswith(suffix):
            number, unit = text[: -len(suffix)], suffix
            break
    try:
        amount = float(number)
    except ValueError as exc:
        raise NodeError(f"invalid size: {value}") from exc
    if not math.isfinite(amount) or amount < 0:
        raise NodeError(f"invalid size: {value}")
    return int(amount * SIZE_UNITS[unit])


def format_size(value: int) -> str:
    for suffix in ("PB", "TB", "GB", "MB", "KB"):
        unit = SIZE_UNITS[suffix.lower()]
        if value >= unit:
            return f"{value / unit:.1f} {suffix}"
    return f"{value} B"


def default_dir() -> Path:
    override = os.environ.get("ANNA_NODE_DIR")
    return Path(override) if override else Path.home() / ".anna"


@dataclass(frozen=True)
class NodeIdentity:
    node_id: str
    quota_bytes: int
    created_at: int


@dataclass(frozen=True)
class NodeSpec:
    node_id: str
    weight: int


@dataclass(frozen=True)
class Assignment:
    btih: str
    name: str
    data_size: int
    seeders: int | None
    replicas: tuple[str, ...]


def _validate_node_id(value: str) -> str:
    node_id = value.strip().lower()
    if len(node_id) != 64 or any(char not in "0123456789abcdef" for char in node_id):
        raise NodeError("node id must be 64 hex characters")
    return node_id


def identity_path(directory: Path | str) -> Path:
    return Path(directory) / IDENTITY_FILE


def manifest_path(directory: Path | str) -> Path:
    return Path(directory) / MANIFEST_FILE


def init_node(directory: Path | str, quota: int, *, force: bool = False) -> NodeIdentity:
    if quota <= 0:
        raise NodeError("quota must be positive")
    target = Path(directory)
    target.mkdir(parents=True, exist_ok=True, mode=0o700)
    path = identity_path(target)
    if path.exists() and not force:
        raise NodeError(f"{path} exists (use --force)")
    identity = NodeIdentity(
        node_id=os.urandom(32).hex(),
        quota_bytes=quota,
        created_at=int(time.time()),
    )
    payload = {"v": 1, **asdict(identity)}
    path.write_text(json.dumps(payload, indent=2) + "\n")
    path.chmod(0o600)
    return identity


def load_identity(directory: Path | str | None = None) -> NodeIdentity:
    path = identity_path(directory if directory is not None else default_dir())
    if not path.exists():
        raise NodeError(f"{path} not found: run anna node init")
    try:
        payload = json.loads(path.read_text())
    except json.JSONDecodeError as exc:
        raise NodeError(f"{path} is not valid json") from exc
    if not isinstance(payload, dict):
        raise NodeError(f"{path} has an unexpected shape")
    quota = payload.get("quota_bytes")
    if not isinstance(quota, int) or quota <= 0:
        raise NodeError(f"{path} has an invalid quota")
    created = payload.get("created_at")
    return NodeIdentity(
        node_id=_validate_node_id(str(payload.get("node_id") or "")),
        quota_bytes=quota,
        created_at=created if isinstance(created, int) else 0,
    )


def load_nodes(path: Path | str) -> list[NodeSpec]:
    try:
        payload = json.loads(Path(path).read_text())
    except json.JSONDecodeError as exc:
        raise NodeError("nodes file is not valid json") from exc
    if not isinstance(payload, list):
        raise NodeError("nodes file must be a json list")
    nodes: list[NodeSpec] = []
    for item in payload:
        if not isinstance(item, dict):
            raise NodeError("each node must be an object")
        weight = item.get("weight", item.get("quota_bytes"))
        if not isinstance(weight, int) or weight <= 0:
            raise NodeError("each node needs a positive weight or quota_bytes")
        nodes.append(NodeSpec(node_id=_validate_node_id(str(item.get("node_id") or "")), weight=weight))
    if not nodes:
        raise NodeError("nodes file is empty")
    return nodes


def _unit(node_id: str, key: str) -> float:
    digest = hashlib.blake2b(
        bytes.fromhex(node_id) + b"\x00" + key.encode(),
        digest_size=8,
        person=HRW_PERSON,
    ).digest()
    return (int.from_bytes(digest, "big") + 1) / 2**64


def rendezvous_score(node_id: str, key: str, weight: int) -> float:
    if weight <= 0:
        return float("-inf")
    return -weight / math.log(_unit(node_id, key))


def rank_nodes(key: str, nodes: list[NodeSpec], replication: int) -> tuple[str, ...]:
    ordered = sorted(
        nodes,
        key=lambda node: (-rendezvous_score(node.node_id, key, node.weight), node.node_id),
    )
    return tuple(node.node_id for node in ordered[: max(1, min(replication, len(ordered)))])


def plan(
    torrents: dict[str, TorrentInfo],
    nodes: list[NodeSpec],
    replication: int = DEFAULT_REPLICATION,
) -> list[Assignment]:
    if not nodes:
        raise NodeError("at least one node is required")
    assignments = []
    for name in sorted(torrents):
        info = torrents[name]
        assignments.append(
            Assignment(
                btih=info.btih,
                name=name,
                data_size=info.data_size,
                seeders=info.seeders,
                replicas=rank_nodes(name, nodes, replication),
            )
        )
    return assignments


def _rarity_key(assignment: Assignment) -> tuple[int, str]:
    return (assignment.seeders if assignment.seeders is not None else 0, assignment.name)


def fill(
    assignments: list[Assignment],
    node_id: str,
    quota: int,
) -> tuple[list[Assignment], int]:
    mine = [item for item in assignments if node_id in item.replicas]
    mine.sort(key=_rarity_key)
    selected: list[Assignment] = []
    used = 0
    for item in mine:
        if used + item.data_size > quota:
            continue
        selected.append(item)
        used += item.data_size
    return selected, used


def write_manifest(
    directory: Path | str,
    identity: NodeIdentity,
    selected: list[Assignment],
    used: int,
    *,
    nodes: list[NodeSpec],
    replication: int,
    source: str,
) -> Path:
    path = manifest_path(directory)
    payload = {
        "v": MANIFEST_VERSION,
        "node_id": identity.node_id,
        "quota_bytes": identity.quota_bytes,
        "used_bytes": used,
        "replication": replication,
        "node_count": len(nodes),
        "torrents_source": source,
        "generated_at": int(time.time()),
        "assignment": [
            {
                "btih": item.btih,
                "name": item.name,
                "data_size": item.data_size,
                "seeders": item.seeders,
                "replicas": list(item.replicas),
            }
            for item in selected
        ],
    }
    path.write_text(json.dumps(payload, indent=2) + "\n")
    return path


def load_manifest(directory: Path | str | None = None) -> dict[str, Any] | None:
    path = manifest_path(directory if directory is not None else default_dir())
    if not path.exists():
        return None
    try:
        payload = json.loads(path.read_text())
    except json.JSONDecodeError as exc:
        raise NodeError(f"{path} is not valid json") from exc
    if not isinstance(payload, dict) or payload.get("v") != MANIFEST_VERSION:
        raise NodeError(f"{path} has an unsupported format")
    return payload


def load_universe(path: Path | str | None = None, limit: int = MAX_TORRENTS) -> dict[str, TorrentInfo]:
    torrents = load_torrents(path)
    if len(torrents) > limit:
        names = sorted(torrents)[:limit]
        torrents = {name: torrents[name] for name in names}
    return torrents


CHUNK = 64 * 1024


class NodeRequestHandler(BaseHTTPRequestHandler):
    root: Path
    manifest: dict[str, Any]

    def log_message(self, fmt: str, *args: object) -> None:
        pass

    def _json(self, payload: dict[str, Any]) -> None:
        body = json.dumps(payload).encode()
        self.send_response(200)
        self.send_header("Content-Type", "application/json")
        self.send_header("Content-Length", str(len(body)))
        self.end_headers()
        self.wfile.write(body)

    def _target(self) -> Path | None:
        path = unquote(urlsplit(self.path).path).lstrip("/")
        target = (self.root / path).resolve()
        if self.root.resolve() not in target.parents or not target.is_file():
            return None
        return target

    def do_GET(self) -> None:
        if self.path == "/manifest.json":
            self._json(self.manifest)
            return
        if self.path == "/healthz":
            self._json({"ok": True})
            return
        target = self._target()
        if target is None:
            self.send_error(404)
            return
        size = target.stat().st_size
        start, end, status = 0, size - 1, 200
        header = self.headers.get("Range", "")
        if header.startswith("bytes="):
            first = header[len("bytes="):].split(",")[0]
            left, _, right = first.partition("-")
            try:
                if left:
                    start = int(left)
                    end = int(right) if right else size - 1
                elif right:
                    start = max(0, size - int(right))
            except ValueError:
                self.send_error(400)
                return
            start = max(0, start)
            end = min(end, size - 1)
            if start > end:
                self.send_error(416)
                return
            status = 206
        self.send_response(status)
        self.send_header("Content-Type", "application/octet-stream")
        self.send_header("Accept-Ranges", "bytes")
        self.send_header("Content-Length", str(end - start + 1))
        if status == 206:
            self.send_header("Content-Range", f"bytes {start}-{end}/{size}")
        self.end_headers()
        with open(target, "rb") as handle:
            handle.seek(start)
            remaining = end - start + 1
            while remaining > 0:
                chunk = handle.read(min(CHUNK, remaining))
                if not chunk:
                    break
                self.wfile.write(chunk)
                remaining -= len(chunk)


def make_node_server(
    directory: Path | str | None = None,
    host: str = "127.0.0.1",
    port: int = 8080,
    storage: Path | str | None = None,
) -> ThreadingHTTPServer:
    manifest = load_manifest(directory)
    if manifest is None:
        raise NodeError("no manifest: run anna node assign first")
    root = Path(storage) if storage is not None else Path(directory or default_dir()) / "files"
    root.mkdir(parents=True, exist_ok=True)
    handler = type("BoundNodeHandler", (NodeRequestHandler,), {"root": root, "manifest": manifest})
    return ThreadingHTTPServer((host, port), handler)


def run_node(
    directory: Path | str | None = None,
    host: str = "127.0.0.1",
    port: int = 8080,
    storage: Path | str | None = None,
) -> None:
    server = make_node_server(directory, host, port, storage)
    print(f"node http://{host}:{server.server_address[1]} root={server.RequestHandlerClass.root}")
    try:
        server.serve_forever()
    except KeyboardInterrupt:
        pass
    finally:
        server.server_close()
