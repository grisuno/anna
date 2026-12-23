import json

import pytest

from anna_cli.aa_torrents import TorrentInfo
from anna_cli.main import main
from anna_cli.node import (
    NodeError,
    NodeSpec,
    fill,
    format_size,
    init_node,
    load_identity,
    load_manifest,
    load_nodes,
    parse_size,
    plan,
    rank_nodes,
    write_manifest,
)

NODES = [
    NodeSpec("a" * 64, 100),
    NodeSpec("b" * 64, 200),
    NodeSpec("c" * 64, 300),
]


def universe(count=6):
    return {
        f"t{index}.torrent": TorrentInfo(
            name=f"t{index}.torrent",
            btih=f"{index:040x}",
            magnet=f"magnet:?xt=urn:btih:{index:040x}",
            group="zlib",
            data_size=(index + 1) * 100,
            num_files=1,
            seeders=index,
        )
        for index in range(count)
    }


def test_parse_size():
    assert parse_size("200GB") == 200_000_000_000
    assert parse_size("1 GiB") == 1024**3
    assert parse_size("1.5tb") == 1_500_000_000_000
    assert parse_size("1024") == 1024
    with pytest.raises(NodeError):
        parse_size("many")
    with pytest.raises(NodeError):
        parse_size("-1GB")


def test_format_size():
    assert format_size(200_000_000_000) == "200.0 GB"
    assert format_size(512) == "512 B"


def test_init_and_load_identity(tmp_path):
    identity = init_node(tmp_path, parse_size("10GB"))
    assert len(identity.node_id) == 64
    path = tmp_path / "node.json"
    assert (path.stat().st_mode & 0o777) == 0o600
    assert load_identity(tmp_path) == identity
    with pytest.raises(NodeError, match="force"):
        init_node(tmp_path, 1)
    assert init_node(tmp_path, 1, force=True).quota_bytes == 1


def test_load_identity_missing(tmp_path):
    with pytest.raises(NodeError, match="node init"):
        load_identity(tmp_path)


def test_load_nodes(tmp_path):
    path = tmp_path / "nodes.json"
    path.write_text(
        json.dumps(
            [
                {"node_id": "a" * 64, "weight": 100},
                {"node_id": "b" * 64, "quota_bytes": 200},
            ]
        )
    )
    assert load_nodes(path) == [NodeSpec("a" * 64, 100), NodeSpec("b" * 64, 200)]
    path.write_text(json.dumps([{"node_id": "nope", "weight": 1}]))
    with pytest.raises(NodeError):
        load_nodes(path)


def test_rank_nodes_is_deterministic_and_distinct():
    first = rank_nodes("some.torrent", NODES, 2)
    assert first == rank_nodes("some.torrent", NODES, 2)
    assert len(first) == 2
    assert len(set(first)) == 2
    assert set(first) <= {node.node_id for node in NODES}


def test_weight_influences_top_choice():
    counts = {node.node_id: 0 for node in NODES}
    for index in range(200):
        counts[rank_nodes(f"k{index}", NODES, 1)[0]] += 1
    assert counts["c" * 64] > counts["b" * 64] > counts["a" * 64]


def test_plan_assigns_replicas():
    assignments = plan(universe(), NODES, replication=2)
    assert [item.name for item in assignments] == sorted(item.name for item in assignments)
    assert all(len(item.replicas) == 2 for item in assignments)


def test_plan_replication_clamped_to_nodes():
    assignments = plan(universe(2), NODES[:2], replication=9)
    assert all(len(item.replicas) == 2 for item in assignments)


def test_fill_respects_quota_and_rarity():
    assignments = plan(universe(), NODES, replication=3)
    selected, used = fill(assignments, "a" * 64, quota=350)
    assert used <= 350
    sizes = [item.data_size for item in selected]
    assert sizes == sorted(sizes)
    assert used == sum(sizes)


def test_fill_skips_items_that_do_not_fit():
    assignments = plan(universe(3), NODES[:1], replication=1)
    selected, used = fill(assignments, "a" * 64, quota=250)
    assert [item.data_size for item in selected] == [100]
    assert used == 100


def test_manifest_roundtrip(tmp_path):
    identity = init_node(tmp_path, 500)
    assignments = plan(universe(), NODES, replication=2)
    selected, used = fill(assignments, identity.node_id, identity.quota_bytes)
    write_manifest(
        tmp_path,
        identity,
        selected,
        used,
        nodes=NODES,
        replication=2,
        source="test",
    )
    manifest = load_manifest(tmp_path)
    assert manifest["node_id"] == identity.node_id
    assert manifest["used_bytes"] == used
    assert len(manifest["assignment"]) == len(selected)


def test_cli_init_assign_status(tmp_path, capsys):
    torrents = tmp_path / "torrents.json"
    torrents.write_text(
        json.dumps(
            [
                {
                    "url": "https://example/files/zlib/a.torrent",
                    "btih": "1" * 40,
                    "magnet_link": "magnet:?xt=urn:btih:" + "1" * 40,
                    "data_size": 100,
                    "num_files": 1,
                    "seeders": 2,
                }
            ]
        )
    )
    directory = tmp_path / "node"
    assert main(["node", "init", "--quota", "10GB", "--dir", str(directory)]) == 0
    assert main(["node", "assign", "--dir", str(directory), "--torrents", str(torrents)]) == 0
    out = capsys.readouterr().out
    assert "assigned    1 torrents" in out
    assert main(["node", "status", "--dir", str(directory), "--json"]) == 0
    payload = json.loads(capsys.readouterr().out)
    assert payload["manifest"]["assignment"][0]["btih"] == "1" * 40


def test_node_server_serves_manifest_and_ranges(tmp_path):
    import json
    import threading
    import urllib.error
    import urllib.request

    from anna_cli.node import NodeError, make_node_server

    storage = tmp_path / "files"
    storage.mkdir()
    (storage / "a.bin").write_bytes(b"0123456789")
    (tmp_path / "manifest.json").write_text(json.dumps({"v": 1, "node_id": "abc"}))

    with pytest.raises(NodeError):
        make_node_server(tmp_path / "empty", port=0)

    server = make_node_server(tmp_path, port=0, storage=storage)
    thread = threading.Thread(target=server.serve_forever, daemon=True)
    thread.start()
    try:
        base = f"http://127.0.0.1:{server.server_address[1]}"
        manifest = json.loads(urllib.request.urlopen(base + "/manifest.json").read())
        assert manifest["node_id"] == "abc"
        assert urllib.request.urlopen(base + "/healthz").read() == b'{"ok": true}'
        assert urllib.request.urlopen(base + "/a.bin").read() == b"0123456789"
        request = urllib.request.Request(base + "/a.bin", headers={"Range": "bytes=2-5"})
        with urllib.request.urlopen(request) as response:
            assert response.status == 206
            assert response.read() == b"2345"
            assert response.headers["Content-Range"] == "bytes 2-5/10"
        with pytest.raises(urllib.error.HTTPError) as excinfo:
            urllib.request.urlopen(base + "/..%2fmanifest.json")
        assert excinfo.value.code == 404
    finally:
        server.shutdown()
        server.server_close()
