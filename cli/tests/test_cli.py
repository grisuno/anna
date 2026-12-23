import json

import pytest

from anna_cli.abi import encode_call
from anna_cli.main import main


def test_magnet_command(capsys):
    assert main(["magnet", "magnet:?xt=urn:btih:" + "11" * 20]) == 0
    out = capsys.readouterr().out
    assert "0x" + "00" * 12 + "11" * 20 in out


def test_magnet_json(capsys):
    assert main(["magnet", "magnet:?xt=urn:btmh:1220" + "ab" * 32 + "&dn=file", "--json"]) == 0
    out = capsys.readouterr().out
    assert '"name": "file"' in out
    assert '"infohash": "0x' + "ab" * 32 + '"' in out


def test_invalid_magnet_returns_error(capsys):
    assert main(["magnet", "https://example.com"]) == 1
    assert "not a magnet URI" in capsys.readouterr().err


def test_publish_dry_run_prints_calldata(capsys):
    code = main(
        [
            "publish",
            "magnet:?xt=urn:btih:" + "11" * 20,
            "--registry",
            "0x" + "00" * 20,
            "--metadata-cid",
            "ipfs://meta",
            "--dry-run",
        ]
    )
    assert code == 0
    out = capsys.readouterr().out
    assert "0x400e9743" in out
    assert '"collection": "0x' + "00" * 32 + '"' in out


def test_index_without_addresses_fails(capsys):
    assert main(["index", "--rpc", "http://127.0.0.1:1"]) == 1
    assert "need --registry and/or --collections" in capsys.readouterr().err


def test_keys_encrypt_decrypt_roundtrip(tmp_path):
    pytest.importorskip("kyber_py")
    pytest.importorskip("cryptography")
    identity = tmp_path / "id.json"
    assert main(["keys", "generate", "--out", str(identity)]) == 0
    assert (identity.stat().st_mode & 0o777) == 0o600
    source = tmp_path / "note.txt"
    source.write_text("hola anna")
    envelope = tmp_path / "note.anna"
    assert (
        main(["encrypt", "--recipient", str(identity), "--in", str(source), "--out", str(envelope)])
        == 0
    )
    output = tmp_path / "note.out"
    assert main(["decrypt", "--identity", str(identity), "--in", str(envelope), "--out", str(output)]) == 0
    assert output.read_text() == "hola anna"


def test_keys_generate_refuses_overwrite(tmp_path):
    identity = tmp_path / "id.json"
    identity.write_text("{}")
    assert main(["keys", "generate", "--out", str(identity)]) == 1


def test_torrent_create_writes_outputs(tmp_path, capsys):
    source = tmp_path / "note.txt"
    source.write_bytes(b"hola")
    out = tmp_path / "note.torrent"
    magnet = tmp_path / "note.magnet"
    code = main(
        [
            "torrent",
            "create",
            str(source),
            "--piece-length",
            "16",
            "--out",
            str(out),
            "--magnet-out",
            str(magnet),
            "--json",
        ]
    )
    assert code == 0
    payload = json.loads(capsys.readouterr().out)
    assert payload["name"] == "note.txt"
    assert payload["total_length"] == 4
    assert payload["info_hash"].startswith("0x")
    assert out.exists()
    assert magnet.read_text().startswith("magnet:?xt=urn:btih:")


def test_torrent_create_warns_on_local_tracker(tmp_path, capsys):
    source = tmp_path / "note.txt"
    source.write_bytes(b"hola")
    code = main(
        [
            "torrent",
            "create",
            str(source),
            "--piece-length",
            "16",
            "--tracker",
            "ws://127.0.0.1:8787/tracker",
            "--json",
        ]
    )
    assert code == 0
    assert "not reachable from other machines" in capsys.readouterr().err


def test_publish_update_dry_run_uses_update_metadata(capsys):
    magnet = "magnet:?xt=urn:btih:" + "11" * 20
    assert main(["publish", magnet, "--registry", "0x" + "00" * 20, "--metadata-cid", "ipfs://meta", "--update", "--dry-run"]) == 0
    payload = json.loads(capsys.readouterr().out)
    assert "collection" not in payload
    expected = "0x" + encode_call(
        "updateMetadata(bytes32,string,uint16)",
        "0x" + "00" * 12 + "11" * 20,
        "ipfs://meta",
        0,
    ).hex()
    assert payload["calldata"] == expected


def test_catalog_search_prints_records(capsys, monkeypatch):
    import io

    from anna_cli import catalog

    payload = {
        "num_rows_total": 1,
        "rows": [
            {
                "row": {
                    "md5": "a" * 32,
                    "title": "Don Quijote",
                    "author": "Cervantes",
                    "year": 1605,
                    "extension": "epub",
                }
            }
        ],
    }
    monkeypatch.setattr(
        catalog,
        "urlopen",
        lambda request, timeout=0: io.BytesIO(json.dumps(payload).encode()),
    )
    assert main(["catalog", "search", "cervantes", "--limit", "2"]) == 0
    out = capsys.readouterr().out
    assert "Don Quijote" in out
    assert "-- 1 of 1" in out


def test_publish_dry_run_embeds_md5(capsys):
    md5 = "0c32068adef42521e257df1358dace57"
    magnet = "magnet:?xt=urn:btih:" + "11" * 20
    assert (
        main(
            [
                "publish",
                magnet,
                "--registry",
                "0x" + "00" * 20,
                "--metadata-cid",
                "ipfs://meta",
                "--md5",
                md5,
                "--dry-run",
            ]
        )
        == 0
    )
    payload = json.loads(capsys.readouterr().out)
    assert payload["metadata_cid"] == f"ipfs://meta#md5={md5}"
    expected = "0x" + encode_call(
        "publish(bytes32,string,uint16,bytes32)",
        "0x" + "00" * 12 + "11" * 20,
        f"ipfs://meta#md5={md5}",
        0,
        "0x" + "00" * 32,
    ).hex()
    assert payload["calldata"] == expected


def test_catalog_torrents_sync(capsys, monkeypatch, tmp_path):
    import gzip
    import io

    from anna_cli import aa_torrents

    torrents = [
        {
            "url": "https://example/files/zlib/a.torrent",
            "btih": "1" * 40,
            "magnet_link": "magnet:?xt=urn:btih:" + "1" * 40,
        }
    ]
    body = gzip.compress(json.dumps(torrents).encode())
    monkeypatch.setattr(
        aa_torrents,
        "urlopen",
        lambda request, timeout=0: io.BytesIO(body),
    )
    out = tmp_path / "torrents.json"
    assert main(["catalog", "torrents", "sync", "--out", str(out)]) == 0
    assert "synced 1 torrents" in capsys.readouterr().out
    assert aa_torrents.load_torrents(out)["a.torrent"].btih == "1" * 40


def test_version_flag(capsys):
    with pytest.raises(SystemExit) as exc:
        main(["--version"])
    assert exc.value.code == 0
    assert capsys.readouterr().out.strip()


def test_index_checkpoint_resumes(monkeypatch, tmp_path, capsys):
    import importlib

    main_module = importlib.import_module("anna_cli.main")
    calls = []

    class FakeRpc:
        def __init__(self, url):
            self.url = url

        def block_number(self):
            return 12

        def get_logs(self, address, topics, start, end):
            calls.append((start, end))
            return []

        def chain_id(self):
            return 8453

    monkeypatch.setattr(main_module, "Rpc", FakeRpc)
    registry = "0x" + "00" * 20
    checkpoint = tmp_path / "checkpoint.json"
    out = tmp_path / "index.json"
    base = ["index", "--registry", registry, "--rpc", "http://127.0.0.1:1", "--out", str(out)]
    assert main(base + ["--checkpoint", str(checkpoint)]) == 0
    assert calls == [(0, 12)]
    assert json.loads(checkpoint.read_text())["next_block"] == 13
    calls.clear()
    assert main(base + ["--checkpoint", str(checkpoint)]) == 0
    assert calls == []
    assert main(["index", "--registry", "0x" + "11" * 20, "--rpc", "http://127.0.0.1:1", "--out", str(out), "--checkpoint", str(checkpoint)]) == 1
    assert "different contracts" in capsys.readouterr().err


def test_exit_codes(monkeypatch):
    import anna_cli.main as main_module
    from anna_cli.chain import ChainError
    from anna_cli.crypto import CryptoUnavailable
    from anna_cli.rpc import RpcError

    magnet = "magnet:?xt=urn:btih:" + "11" * 20
    for error, code in (
        (RpcError("down"), 2),
        (ChainError("reverted"), 4),
        (CryptoUnavailable("missing"), 3),
        (ValueError("bad"), 1),
    ):
        def handler(args, error=error):
            raise error

        monkeypatch.setattr(main_module, "cmd_magnet", handler)
        assert main(["magnet", magnet]) == code


def test_broadcast_cli(monkeypatch, capsys):
    import anna_cli.main as main_module

    sent = []

    class FakeRpc:
        def __init__(self, url):
            pass

        def call(self, method, params):
            sent.append((method, params))
            return "0xabc"

    monkeypatch.setattr(main_module, "Rpc", FakeRpc)
    assert main(["broadcast", "--raw-tx", "0x1234", "--no-confirm"]) == 0
    assert sent == [("eth_sendRawTransaction", ["0x1234"])]
    assert "0xabc" in capsys.readouterr().out


def test_publish_sign_only(monkeypatch, capsys):
    import anna_cli.main as main_module

    calls = []

    class FakeRpc:
        def __init__(self, url):
            pass

        def call(self, method, params):
            calls.append(method)
            if method == "eth_getTransactionCount":
                return "0x1"
            if method == "eth_estimateGas":
                return "0x5208"
            if method == "eth_getBlockByNumber":
                return {"baseFeePerGas": "0x3b9aca00"}
            raise AssertionError(method)

        def chain_id(self):
            return 8453

    monkeypatch.setattr(main_module, "Rpc", FakeRpc)
    monkeypatch.setenv("ANNA_PRIVATE_KEY", "0x" + "11" * 32)
    magnet = "magnet:?xt=urn:btih:" + "11" * 20
    code = main(
        [
            "publish",
            magnet,
            "--registry",
            "0x" + "00" * 20,
            "--metadata-cid",
            "ipfs://m",
            "--sign-only",
        ]
    )
    assert code == 0
    payload = json.loads(capsys.readouterr().out)
    assert payload["raw_tx"].startswith("0x")
    assert "eth_sendRawTransaction" not in calls
