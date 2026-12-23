from __future__ import annotations

import os
import tomllib
from dataclasses import dataclass
from pathlib import Path


def config_path() -> Path:
    override = os.environ.get("ANNA_CONFIG")
    if override:
        return Path(override)
    base = os.environ.get("XDG_CONFIG_HOME")
    return (Path(base) if base else Path.home() / ".config") / "anna" / "config.toml"


@dataclass(frozen=True)
class Config:
    rpc: str | None = None
    registry: str | None = None
    collections: str | None = None
    cache_dir: str | None = None


def load_config(path: Path | str | None = None) -> Config:
    target = Path(path) if path else config_path()
    if not target.exists():
        return Config()
    try:
        with open(target, "rb") as handle:
            payload = tomllib.load(handle)
    except tomllib.TOMLDecodeError as exc:
        raise ValueError(f"{target} is not valid toml") from exc
    section = payload.get("anna", payload)
    if not isinstance(section, dict):
        raise ValueError(f"{target} must contain a table")

    def text(name: str) -> str | None:
        value = section.get(name)
        return value.strip() if isinstance(value, str) and value.strip() else None

    return Config(
        rpc=text("rpc"),
        registry=text("registry"),
        collections=text("collections"),
        cache_dir=text("cache_dir"),
    )
