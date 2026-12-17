from __future__ import annotations

import json
import os
import urllib.request
from pathlib import Path


class IpfsError(RuntimeError):
    pass


def add_file(api: str, path: str, timeout: float = 60.0, pin: bool = True) -> str:
    data = Path(path).read_bytes()
    boundary = "----anna" + os.urandom(12).hex()
    filename = os.path.basename(path)
    head = (
        f"--{boundary}\r\n"
        f'Content-Disposition: form-data; name="file"; filename="{filename}"\r\n'
        f"Content-Type: application/octet-stream\r\n\r\n"
    ).encode()
    body = head + data + f"\r\n--{boundary}--\r\n".encode()
    request = urllib.request.Request(
        f"{api.rstrip('/')}/api/v0/add?pin={'true' if pin else 'false'}",
        data=body,
        headers={"Content-Type": f"multipart/form-data; boundary={boundary}"},
    )
    try:
        with urllib.request.urlopen(request, timeout=timeout) as response:
            lines = response.read().decode().strip().splitlines()
    except OSError as exc:
        raise IpfsError(f"IPFS API error: {exc}") from exc
    if not lines:
        raise IpfsError("empty IPFS response")
    return json.loads(lines[-1])["Hash"]
