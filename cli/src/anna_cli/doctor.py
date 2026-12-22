from __future__ import annotations

import importlib.util
import shutil
import sys
from dataclasses import dataclass
from pathlib import Path
from typing import Callable

from .aa_torrents import cache_dir
from .node import default_dir, identity_path

OK = "ok"
WARN = "warn"
FAIL = "fail"
MIN_PYTHON = (3, 11)


@dataclass(frozen=True)
class Check:
    name: str
    status: str
    detail: str


def check_python(minimum: tuple[int, int] = MIN_PYTHON) -> Check:
    version = sys.version_info[:2]
    status = OK if version >= minimum else FAIL
    return Check("python", status, f"{version[0]}.{version[1]} (need >= {minimum[0]}.{minimum[1]})")


def check_optional(module: str, extra: str) -> Check:
    found = importlib.util.find_spec(module) is not None
    detail = "installed" if found else f"missing (pip install 'anna-p2p[{extra}]')"
    return Check(module, OK if found else WARN, detail)


def check_secret(path: Path) -> Check:
    if not path.exists():
        return Check(str(path), WARN, "not created yet")
    mode = path.stat().st_mode & 0o777
    status = OK if mode & 0o077 == 0 else FAIL
    return Check(str(path), status, f"mode {oct(mode)}")


def check_cache(path: Path) -> Check:
    target = path if path.exists() else path.parent
    if not target.exists():
        return Check(str(path), WARN, "not created yet")
    usage = shutil.disk_usage(target)
    status = OK if usage.free > 10**9 else WARN
    return Check(str(path), status, f"{usage.free / 10**9:.1f} GB free")


def check_rpc(url: str, rpc_factory: Callable[[str], object]) -> Check:
    try:
        block = int(getattr(rpc_factory(url), "block_number")())
    except Exception as exc:
        return Check(f"rpc {url}", FAIL, str(exc)[:120])
    return Check(f"rpc {url}", OK, f"block {block}")


def run_checks(
    rpc_url: str | None = None,
    rpc_factory: Callable[[str], object] | None = None,
) -> list[Check]:
    checks = [
        check_python(),
        check_optional("eth_account", "chain"),
        check_optional("kyber_py", "crypto"),
        check_optional("cryptography", "crypto"),
        check_optional("libtorrent", "seed"),
        check_secret(identity_path(default_dir())),
        check_cache(cache_dir()),
    ]
    if rpc_url and rpc_factory is not None:
        checks.append(check_rpc(rpc_url, rpc_factory))
    return checks
