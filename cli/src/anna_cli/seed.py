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
    creator = lt.create_torrent(storage)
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


def make_seed_session(settings: dict | None = None):
    """Session with DHT, LSD and port mapping on, so a seeder is discoverable."""
    lt = _libtorrent()
    values = {
        "listen_interfaces": "0.0.0.0:6881",
        "enable_dht": True,
        "enable_lsd": True,
    }
    values.update(settings or {})
    return lt.session(values)


def resume_file(resume_dir: str | Path, info_hash) -> Path:
    return Path(resume_dir) / f"{info_hash}.fastresume"


def seed_persistent(
    torrent_bytes: bytes,
    save_path: str,
    resume_dir: str | Path,
    settings: dict | None = None,
    poll: float = 30.0,
    iterations: int | None = None,
) -> None:
    """Seed and keep fastresume data, reloading it on the next start."""
    lt = _libtorrent()
    info = lt.torrent_info(lt.bdecode(torrent_bytes))
    session = make_seed_session(settings)
    target = Path(resume_dir)
    target.mkdir(parents=True, exist_ok=True)
    path = resume_file(target, info.info_hash())
    params = {"ti": info, "save_path": str(Path(save_path).resolve())}
    if path.exists():
        resumed = lt.read_resume_data(path.read_bytes())
        resumed.update(params)
        params = resumed
    handle = session.add_torrent(params)
    count = 0
    try:
        while iterations is None or count < iterations:
            time.sleep(poll)
            count += 1
            handle.save_resume_data()
            for alert in session.pop_alerts():
                if isinstance(alert, lt.save_resume_data_alert):
                    path.write_bytes(lt.write_resume_data_buf(alert.params))
    except KeyboardInterrupt:
        pass
    finally:
        session.pause()
