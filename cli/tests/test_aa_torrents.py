import gzip
import io
import json

import pytest

from anna_cli.aa_torrents import (
    TorrentsError,
    build_index,
    load_torrents,
    lookup,
    parse_record,
    sync_torrents,
)

MD5 = "0c32068adef42521e257df1358dace57"

TORRENTS = [
    {
        "url": "https://example/files/managed_by_aa/zlib/a.torrent",
        "display_name": "a.torrent",
        "btih": "1" * 40,
        "magnet_link": "magnet:?xt=urn:btih:" + "1" * 40,
        "group_name": "zlib",
        "data_size": 10,
        "num_files": 2,
    },
    {
        "url": "https://example/files/external/libgen_rs_fic/b.torrent",
        "btih": "2" * 40,
        "magnet_link": "magnet:?xt=urn:btih:" + "2" * 40,
        "group_name": "libgen_rs_fic",
    },
]

LINES = [
    {"aacid": "aacid__x", "metadata": {"md5": MD5, "torrent_filename": "a.torrent", "byte_start": 100}},
    {
        "md5": MD5,
        "torrent_filename": "b.torrent",
        "byte_start": 200,
        "compressed": True,
        "compress_size": 50,
    },
    {"md5": "CORRUPT:x.pdf", "torrent_filename": "a.torrent", "byte_start": 1},
    {"md5": "f" * 32, "torrent_filename": "unknown.torrent", "byte_start": 5},
    "not a dict",
]


def write_jsonl(path):
    path.write_text("\n".join(json.dumps(line) for line in LINES) + "\n")


def write_torrents(path):
    path.write_text(json.dumps(TORRENTS))


def test_parse_record_wrapped_and_raw():
    assert parse_record(LINES[0])["torrent"] == "a.torrent"
    assert parse_record(LINES[1])["compressed"] == 1
    assert parse_record(LINES[2]) is None
    assert parse_record("nope") is None


def test_load_torrents_keys_by_url_basename(tmp_path):
    path = tmp_path / "t.json"
    write_torrents(path)
    torrents = load_torrents(path)
    assert set(torrents) == {"a.torrent", "b.torrent"}
    assert torrents["a.torrent"].btih == "1" * 40


def test_load_torrents_reads_gzip(tmp_path):
    path = tmp_path / "t.json.gz"
    path.write_bytes(gzip.compress(json.dumps(TORRENTS).encode()))
    assert len(load_torrents(path)) == 2


def test_load_torrents_missing_file(tmp_path):
    with pytest.raises(TorrentsError, match="sync"):
        load_torrents(tmp_path / "missing.json")


def test_build_and_lookup(tmp_path):
    source = tmp_path / "offsets.jsonl"
    write_jsonl(source)
    database = tmp_path / "index.sqlite"
    assert build_index(source, database) == 3
    torrents_path = tmp_path / "t.json"
    write_torrents(torrents_path)
    matches = lookup(MD5, db_path=database, torrents=load_torrents(torrents_path))
    assert [match.torrent for match in matches] == ["a.torrent", "b.torrent"]
    assert matches[0].btih == "1" * 40
    assert matches[0].byte_start == 100
    assert matches[1].compressed is True
    assert matches[1].compress_size == 50


def test_build_refuses_existing_without_force(tmp_path):
    source = tmp_path / "offsets.jsonl"
    write_jsonl(source)
    database = tmp_path / "index.sqlite"
    database.write_text("occupied")
    with pytest.raises(TorrentsError, match="force"):
        build_index(source, database)
    assert build_index(source, database, force=True) == 3


def test_lookup_without_index(tmp_path):
    assert lookup(MD5, db_path=tmp_path / "missing.sqlite") == []


def test_lookup_unresolved_torrent_has_no_magnet(tmp_path):
    source = tmp_path / "offsets.jsonl"
    write_jsonl(source)
    database = tmp_path / "index.sqlite"
    build_index(source, database)
    matches = lookup(MD5, db_path=database, torrents={})
    assert matches
    assert all(match.magnet == "" for match in matches)


def test_sync_torrents(tmp_path):
    body = gzip.compress(json.dumps(TORRENTS).encode())

    def opener(request, timeout=0):
        return io.BytesIO(body)

    out = tmp_path / "list.json"
    path = sync_torrents(out=out, opener=opener)
    assert path == out
    assert len(load_torrents(out)) == 2
