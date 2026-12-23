import pytest

from anna_cli.aa_torrents import cache_dir
from anna_cli.config import Config, config_path, load_config
from anna_cli.main import build_parser


def write(tmp_path, text):
    path = tmp_path / "config.toml"
    path.write_text(text)
    return path


def test_missing_config(tmp_path, monkeypatch):
    monkeypatch.setenv("ANNA_CONFIG", str(tmp_path / "nope.toml"))
    assert load_config() == Config()
    assert config_path() == tmp_path / "nope.toml"


def test_xdg_path(tmp_path, monkeypatch):
    monkeypatch.delenv("ANNA_CONFIG", raising=False)
    monkeypatch.setenv("XDG_CONFIG_HOME", str(tmp_path))
    assert config_path() == tmp_path / "anna" / "config.toml"


def test_parse_table(tmp_path):
    path = write(
        tmp_path,
        '[anna]\nrpc = "http://node:8545"\nregistry = "0xabc"\ncollections = "0xdef"\ncache_dir = "/data/anna"\n',
    )
    config = load_config(path)
    assert config.rpc == "http://node:8545"
    assert config.registry == "0xabc"
    assert config.collections == "0xdef"
    assert config.cache_dir == "/data/anna"


def test_top_level_keys(tmp_path):
    assert load_config(write(tmp_path, 'rpc = "http://x"\n')).rpc == "http://x"


def test_invalid_toml(tmp_path):
    with pytest.raises(ValueError, match="valid toml"):
        load_config(write(tmp_path, "rpc = ["))


def test_cli_defaults_from_config(tmp_path, monkeypatch):
    registry = "0x" + "11" * 20
    collections = "0x" + "22" * 20
    path = write(
        tmp_path,
        f'[anna]\nrpc = "http://cfg:8545"\nregistry = "{registry}"\ncollections = "{collections}"\n',
    )
    monkeypatch.setenv("ANNA_CONFIG", str(path))
    for name in ("ANNA_RPC_URL", "ANNA_REGISTRY_ADDRESS", "ANNA_COLLECTIONS_ADDRESS"):
        monkeypatch.delenv(name, raising=False)
    args = build_parser().parse_args(["index"])
    assert args.rpc == "http://cfg:8545"
    assert args.registry == registry
    assert args.collections == collections


def test_env_wins_over_config(tmp_path, monkeypatch):
    path = write(tmp_path, '[anna]\nrpc = "http://cfg:8545"\n')
    monkeypatch.setenv("ANNA_CONFIG", str(path))
    monkeypatch.setenv("ANNA_RPC_URL", "http://env:8545")
    assert build_parser().parse_args(["index"]).rpc == "http://env:8545"


def test_cache_dir_from_config(tmp_path, monkeypatch):
    target = tmp_path / "cache"
    path = write(tmp_path, f'[anna]\ncache_dir = "{target}"\n')
    monkeypatch.setenv("ANNA_CONFIG", str(path))
    monkeypatch.delenv("ANNA_CACHE_DIR", raising=False)
    assert cache_dir() == target
