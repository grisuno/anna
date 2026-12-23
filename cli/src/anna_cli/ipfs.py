from __future__ import annotations

import base64
import hashlib
import json
import os
import urllib.parse
import urllib.request
from pathlib import Path

CHUNK_SIZE = 262144
RAW_CODEC = 0x55
SHA2_256 = 0x12


class IpfsError(RuntimeError):
    pass


def expected_raw_cid_v1(data: bytes) -> str:
    """CIDv1 for a single raw block (files up to the default chunk size)."""
    if len(data) > CHUNK_SIZE:
        raise IpfsError("file is larger than one chunk; cannot precompute its CID")
    digest = hashlib.sha256(data).digest()
    cid = bytes((1, RAW_CODEC, SHA2_256, len(digest))) + digest
    return "b" + base64.b32encode(cid).decode().lower().rstrip("=")


def _post(url: str, body: bytes | None, headers: dict[str, str], timeout: float) -> bytes:
    request = urllib.request.Request(url, data=b"" if body is None else body, headers=headers)
    try:
        with urllib.request.urlopen(request, timeout=timeout) as response:
            return response.read()
    except OSError as exc:
        raise IpfsError(f"IPFS API error: {exc}") from exc


def cat_file(api: str, cid: str, timeout: float = 60.0) -> bytes:
    arg = urllib.parse.quote(cid)
    return _post(f"{api.rstrip('/')}/api/v0/cat?arg={arg}", None, {}, timeout)


def cat_from_apis(apis: list[str], cid: str, timeout: float = 60.0) -> bytes:
    errors = []
    for api in apis:
        try:
            return cat_file(api, cid, timeout=timeout)
        except IpfsError as exc:
            errors.append(str(exc))
    raise IpfsError("no IPFS gateway returned the CID: " + "; ".join(errors[-3:]))


def add_file(
    api: str,
    path: str,
    timeout: float = 60.0,
    pin: bool = True,
    verify: bool = True,
) -> str:
    data = Path(path).read_bytes()
    boundary = "----anna" + os.urandom(12).hex()
    filename = os.path.basename(path)
    head = (
        f"--{boundary}\r\n"
        f'Content-Disposition: form-data; name="file"; filename="{filename}"\r\n'
        f"Content-Type: application/octet-stream\r\n\r\n"
    ).encode()
    body = head + data + f"\r\n--{boundary}--\r\n".encode()
    params = urllib.parse.urlencode(
        {"pin": "true" if pin else "false", "cid-version": "1", "raw-leaves": "true"}
    )
    raw = _post(
        f"{api.rstrip('/')}/api/v0/add?{params}",
        body,
        {"Content-Type": f"multipart/form-data; boundary={boundary}"},
        timeout,
    )
    lines = raw.decode(errors="replace").strip().splitlines()
    if not lines:
        raise IpfsError("empty IPFS response")
    try:
        cid = str(json.loads(lines[-1])["Hash"])
    except (json.JSONDecodeError, KeyError, TypeError) as exc:
        raise IpfsError("unexpected IPFS add response") from exc
    if verify:
        if len(data) <= CHUNK_SIZE:
            expected = expected_raw_cid_v1(data)
            if cid != expected:
                raise IpfsError(f"IPFS returned {cid}, expected {expected}")
        else:
            fetched = cat_file(api, cid, timeout=timeout)
            if hashlib.sha256(fetched).digest() != hashlib.sha256(data).digest():
                raise IpfsError("IPFS content does not match the local file")
    return cid


def add_to_apis(
    apis: list[str],
    path: str,
    timeout: float = 60.0,
    pin: bool = True,
    verify: bool = True,
) -> str:
    """Pin the same file on every API and require them to agree on the CID."""
    if not apis:
        raise IpfsError("at least one IPFS API is required")
    cids = []
    errors = []
    for api in apis:
        try:
            cids.append(add_file(api, path, timeout=timeout, pin=pin, verify=verify))
        except IpfsError as exc:
            errors.append(f"{api}: {exc}")
    if errors:
        raise IpfsError("anchoring failed: " + "; ".join(errors))
    unique = sorted(set(cids))
    if len(unique) != 1:
        raise IpfsError("IPFS nodes disagree on the CID: " + ", ".join(unique))
    return unique[0]
