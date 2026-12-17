from __future__ import annotations

import time
from pathlib import Path


class SeedUnavailable(RuntimeError):
    pass


def _libtorrent():
    try:
        import libtorrent as lt
    except ImportError as exc:
        raise SeedUnavailable("install anna-cli[seed] (libtorrent) to create torrents") from exc
    return lt


def create_torrent(
    path: str,
    trackers: list[str] | None = None,
    webseeds: list[str] | None = None,
) -> tuple[str, bytes]:
    lt = _libtorrent()
    file_path = Path(path).resolve()
    if not file_path.exists():
        raise FileNotFoundError(path)
    storage = lt.file_storage()
    lt.add_files(storage, str(file_path))
    creator = lt.create_torrent(storage, flags=lt.create_torrent.v2_only)
    for tracker in trackers or []:
        creator.add_tracker(tracker)
    for webseed in webseeds or []:
        creator.add_url_seed(webseed)
    lt.set_piece_hashes(creator, str(file_path.parent))
    torrent_bytes = lt.bencode(creator.generate())
    info = lt.torrent_info(lt.bdecode(torrent_bytes))
    return lt.make_magnet_uri(info), torrent_bytes


def seed_forever(torrent_bytes: bytes, save_path: str) -> None:
    lt = _libtorrent()
    info = lt.torrent_info(lt.bdecode(torrent_bytes))
    session = lt.session({"listen_interfaces": "0.0.0.0:6881"})
    session.add_torrent({"ti": info, "save_path": str(Path(save_path).resolve())})
    try:
        while True:
            time.sleep(5)
    except KeyboardInterrupt:
        session.pause()
