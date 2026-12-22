import hashlib
import math
import os

import pytest

from anna_cli.bencode import decode
from anna_cli.magnet import parse_magnet
from anna_cli.torrent import (
    TorrentError,
    build_magnet,
    choose_piece_length,
    create_torrent,
    is_local_url,
)


def test_single_file_torrent(tmp_path):
    source = tmp_path / "note.txt"
    source.write_bytes(b"hola anna" * 100)
    created = create_torrent(source, trackers=["ws://tracker.example"], piece_length=1024)
    assert created.name == "note.txt"
    assert created.total_length == source.stat().st_size
    assert len(created.info_hash) == 20
    assert created.magnet.startswith("magnet:?xt=urn:btih:")
    assert "tr=ws%3A%2F%2Ftracker.example" in created.magnet

    metainfo = decode(created.torrent)
    assert metainfo[b"announce"] == b"ws://tracker.example"
    assert metainfo[b"info"][b"name"] == b"note.txt"
    assert metainfo[b"info"][b"length"] == source.stat().st_size
    assert metainfo[b"info"][b"piece length"] == 1024
    assert hashlib.sha1(
        encode_info(metainfo[b"info"])
    ).digest() == created.info_hash


def encode_info(info):
    from anna_cli.bencode import encode

    return encode(info)


def test_folder_torrent_sorts_and_spans_files(tmp_path):
    root = tmp_path / "bundle"
    (root / "sub").mkdir(parents=True)
    (root / "a.txt").write_bytes(b"a" * 10)
    (root / "sub" / "b.txt").write_bytes(b"b" * 30)
    created = create_torrent(root, piece_length=16)
    assert [file.path for file in created.files] == [("a.txt",), ("sub", "b.txt")]
    assert created.total_length == 40
    expected_pieces = math.ceil(40 / 16)
    metainfo = decode(created.torrent)
    assert len(metainfo[b"info"][b"pieces"]) == expected_pieces * 20
    assert metainfo[b"info"][b"files"][1][b"path"] == [b"sub", b"b.txt"]
    assert b"length" not in metainfo[b"info"]


def test_magnet_roundtrips_through_registry_parser(tmp_path):
    source = tmp_path / "note.txt"
    source.write_bytes(b"data")
    created = create_torrent(source, piece_length=16)
    magnet = parse_magnet(created.magnet)
    assert magnet.v1 == created.info_hash
    assert magnet.infohash_hex == "0x" + "00" * 12 + created.info_hash.hex()


def test_webseeds_land_in_metainfo_and_magnet(tmp_path):
    source = tmp_path / "note.txt"
    source.write_bytes(b"data")
    url = "https://seed.example/webseed/"
    created = create_torrent(source, piece_length=16, webseeds=[url])
    metainfo = decode(created.torrent)
    assert metainfo[b"url-list"] == [url.encode()]
    assert parse_magnet(created.magnet).webseeds == (url,)


def test_deterministic_for_same_content(tmp_path):
    source = tmp_path / "note.txt"
    source.write_bytes(b"same")
    first = create_torrent(source, piece_length=16)
    second = create_torrent(source, piece_length=16)
    assert first.info_hash == second.info_hash
    assert first.torrent == second.torrent


def test_private_flag(tmp_path):
    source = tmp_path / "note.txt"
    source.write_bytes(b"data")
    created = create_torrent(source, piece_length=16, private=True)
    assert decode(created.torrent)[b"info"][b"private"] == 1


def test_rejects_invalid_inputs(tmp_path):
    with pytest.raises(TorrentError):
        create_torrent(tmp_path / "missing")
    empty = tmp_path / "empty"
    empty.mkdir()
    with pytest.raises(TorrentError):
        create_torrent(empty)
    source = tmp_path / "note.txt"
    source.write_bytes(b"data")
    for piece_length in (0, 3, 15, 32 * 1024 * 1024):
        with pytest.raises(TorrentError, match="piece length"):
            create_torrent(source, piece_length=piece_length)


def test_symlinks_are_not_shared(tmp_path):
    target = tmp_path / "target.txt"
    target.write_bytes(b"secret")
    link = tmp_path / "link.txt"
    os.symlink(target, link)
    with pytest.raises(TorrentError):
        create_torrent(link)
    folder = tmp_path / "folder"
    folder.mkdir()
    (folder / "real.txt").write_bytes(b"real")
    os.symlink(target, folder / "link.txt")
    created = create_torrent(folder, piece_length=16)
    assert [file.path for file in created.files] == [("real.txt",)]


def test_choose_piece_length_scales():
    assert choose_piece_length(0) == 256 * 1024
    assert choose_piece_length(10) == 16 * 1024
    large = choose_piece_length(100 * 1024**3)
    assert large >= 256 * 1024
    assert large & (large - 1) == 0


def test_build_magnet_validates_hash():
    with pytest.raises(TorrentError):
        build_magnet(b"short")
    uri = build_magnet(b"\x11" * 20, "name", ["ws://t"])
    assert uri == "magnet:?xt=urn:btih:" + "11" * 20 + "&dn=name&tr=ws%3A%2F%2Ft"


def test_is_local_url():
    for url in (
        "ws://127.0.0.1:8787/tracker",
        "ws://localhost:8787/tracker",
        "wss://foo.localhost/tracker",
        "ws://192.168.1.10:8787/tracker",
        "ws://10.0.0.2/tracker",
        "ws://172.16.5.4/tracker",
    ):
        assert is_local_url(url), url
    for url in (
        "wss://tracker.example/tracker",
        "wss://anna-gateway-a.account.workers.dev/tracker",
        "wss://172.32.0.1/tracker",
        "wss://tracker.openwebtorrent.com",
    ):
        assert not is_local_url(url), url


def test_v1_infohash_matches_create_torrent_oracle(tmp_path):
    import json
    from pathlib import Path

    vector = json.loads(
        (Path(__file__).parent / "vectors" / "torrent_v1_create_torrent.json").read_text()
    )
    source = tmp_path / vector["name"]
    source.write_bytes(bytes.fromhex(vector["content_hex"]))
    made = create_torrent(source, piece_length=vector["piece_length"])
    assert made.info_hash.hex() == vector["infohash"]
