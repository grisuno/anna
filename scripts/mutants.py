#!/usr/bin/env python3
from __future__ import annotations

import argparse
import os
import shutil
import subprocess
import sys
import tempfile
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent

MUTATIONS = [
    (">=", ">"),
    ("<=", "<"),
    ("==", "!="),
    ("!=", "=="),
    ("+ 1", "+ 0"),
    ("- 1", "- 0"),
    (" and ", " or "),
    (" or ", " and "),
]

PYTHON_TARGETS = {
    "src/anna_cli/magnet.py": "tests/test_magnet.py",
    "src/anna_cli/abi.py": "tests/test_abi.py",
    "src/anna_cli/index.py": "tests/test_index.py",
    "src/anna_cli/bencode.py": "tests/test_bencode.py",
    "src/anna_cli/torrent.py": "tests/test_torrent.py",
}

SOLIDITY_TARGETS = ["src/Registry.sol", "src/Collections.sol"]


def mutate(source: str):
    lines = source.splitlines(keepends=True)
    for number, line in enumerate(lines, 1):
        stripped = line.lstrip()
        if stripped.startswith("//") or stripped.startswith("#"):
            continue
        for old, new in MUTATIONS:
            if old not in line:
                continue
            yield number, old, new, "".join(lines[: number - 1] + [line.replace(old, new, 1)] + lines[number:])


def run_python(project: Path, test_file: str) -> int:
    env = os.environ.copy()
    env["PYTHONPATH"] = str(project / "src")
    env["PYTHONDONTWRITEBYTECODE"] = "1"
    try:
        result = subprocess.run(
            [sys.executable, "-m", "pytest", test_file, "-q", "-p", "no:cacheprovider"],
            cwd=project,
            env=env,
            capture_output=True,
            text=True,
            timeout=180,
        )
    except subprocess.TimeoutExpired:
        return 124
    return result.returncode


def run_forge(project: Path) -> int:
    try:
        result = subprocess.run(
            ["forge", "test", "-q"],
            cwd=project,
            capture_output=True,
            text=True,
            timeout=300,
        )
    except subprocess.TimeoutExpired:
        return 124
    return result.returncode


def python_mutants() -> list[str]:
    survivors: list[str] = []
    killed = 0
    with tempfile.TemporaryDirectory() as tmp:
        project = Path(tmp) / "cli"
        shutil.copytree(
            ROOT / "cli",
            project,
            ignore=shutil.ignore_patterns("__pycache__", ".pytest_cache", "*.egg-info"),
        )
        for target, test_file in PYTHON_TARGETS.items():
            if run_python(project, test_file) != 0:
                raise SystemExit(f"baseline tests fail for {test_file}")
            path = project / target
            original = path.read_text()
            for number, old, new, mutated in mutate(original):
                path.write_text(mutated)
                try:
                    failed = run_python(project, test_file) != 0
                finally:
                    path.write_text(original)
                if failed:
                    killed += 1
                else:
                    survivors.append(f"{target}:{number} {old!r} -> {new!r}")
    print(f"python mutants killed: {killed}, survived: {len(survivors)}")
    for survivor in survivors:
        print(f"  SURVIVED {survivor}")
    return survivors


def solidity_mutants() -> list[str]:
    if shutil.which("forge") is None:
        raise SystemExit("forge not found (install Foundry)")
    survivors: list[str] = []
    killed = 0
    with tempfile.TemporaryDirectory() as tmp:
        project = Path(tmp) / "contracts"
        shutil.copytree(
            ROOT / "contracts",
            project,
            ignore=shutil.ignore_patterns("out", "cache", "broadcast"),
        )
        if run_forge(project) != 0:
            raise SystemExit("baseline forge tests fail")
        for target in SOLIDITY_TARGETS:
            path = project / target
            original = (ROOT / "contracts" / target).read_text()
            for number, old, new, mutated in mutate(original):
                path.write_text(mutated)
                try:
                    failed = run_forge(project) != 0
                finally:
                    path.write_text(original)
                if failed:
                    killed += 1
                else:
                    survivors.append(f"{target}:{number} {old!r} -> {new!r}")
    print(f"solidity mutants killed: {killed}, survived: {len(survivors)}")
    for survivor in survivors:
        print(f"  SURVIVED {survivor}")
    return survivors


def main() -> int:
    parser = argparse.ArgumentParser(description="run mutation tests for contracts and CLI")
    parser.add_argument("--lang", choices=["solidity", "python", "all"], default="all")
    args = parser.parse_args()
    survivors: list[str] = []
    if args.lang in ("solidity", "all"):
        survivors += solidity_mutants()
    if args.lang in ("python", "all"):
        survivors += python_mutants()
    return 1 if survivors else 0


if __name__ == "__main__":
    raise SystemExit(main())
