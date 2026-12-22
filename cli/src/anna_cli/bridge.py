from __future__ import annotations

import re
from urllib.parse import parse_qsl, urlencode

MD5_RE = re.compile(r"^[0-9a-f]{32}$")


class BridgeError(ValueError):
    pass


def normalize_md5(value: str) -> str:
    md5 = value.strip().lower()
    if not MD5_RE.fullmatch(md5):
        raise BridgeError("md5 must be 32 hex characters")
    return md5


def with_md5(metadata_cid: str, md5: str) -> str:
    """Attach the catalog md5 to a metadata URI as a query-style fragment.

    The fragment is client-side only, so the on-chain CID keeps resolving the
    same document while indexers can read the md5 without fetching it.
    """
    cid = metadata_cid.strip()
    if not cid:
        raise BridgeError("metadata cid is empty")
    value = normalize_md5(md5)
    base, _, fragment = cid.partition("#")
    pairs = [(key, item) for key, item in parse_qsl(fragment, keep_blank_values=True) if key != "md5"]
    pairs.append(("md5", value))
    return f"{base}#{urlencode(pairs)}"


def md5_from_metadata_cid(metadata_cid: str) -> str | None:
    _, _, fragment = metadata_cid.partition("#")
    for key, value in parse_qsl(fragment, keep_blank_values=True):
        if key == "md5":
            candidate = value.strip().lower()
            return candidate if MD5_RE.fullmatch(candidate) else None
    return None
