#!/usr/bin/env python3
from __future__ import annotations

import re
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
TARGETS = ["cli/src", "gateway/src", "indexer/src", "web/src"]
EXTENSIONS = {".py", ".ts", ".tsx", ".js", ".mjs", ".cjs"}
PATTERNS = [
    (r"\bsubprocess\b", "subprocess"),
    (r"\bos\.system\b", "os.system"),
    (r"\bos\.exec", "os.exec"),
    (r"\beval\s*\(", "eval"),
    (r"\bexec\s*\(", "exec"),
    (r"\b__import__\b", "__import__"),
    (r"\bpickle\.loads?\b", "pickle.load"),
    (r"\bctypes\b", "ctypes"),
    (r"shell\s*=\s*True", "shell=True"),
    (r"\bchild_process\b", "child_process"),
    (r"\bnew Function\b", "new Function"),
    (r"\binnerHTML\b", "innerHTML"),
    (r"dangerouslySetInnerHTML", "dangerouslySetInnerHTML"),
]


def main() -> int:
    offenders: list[str] = []
    for target in TARGETS:
        base = ROOT / target
        if not base.is_dir():
            continue
        for path in base.rglob("*"):
            if not path.is_file() or path.suffix not in EXTENSIONS:
                continue
            text = path.read_text(errors="ignore")
            for pattern, label in PATTERNS:
                if re.search(pattern, text):
                    offenders.append(f"{path.relative_to(ROOT)}: {label}")
    if offenders:
        print("forbidden execution primitives found:")
        for offender in offenders:
            print(f"  {offender}")
        return 1
    print("no-RCE scan OK: no execution primitives in content paths")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
