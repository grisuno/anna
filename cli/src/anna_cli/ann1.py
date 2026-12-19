"""ANN1 capability envelopes: chunked AES-256-GCM with a per-blob HKDF key.

Mirror of scripts/anna_crypto.mjs so native-client downloads (KTorrent and
friends) can be decrypted with `anna decrypt-cap`:

    "ANN1" (4) + baseNonce (8) + chunks of (ciphertext <= 1 MiB + 16-byte tag)
    chunk i nonce = baseNonce || BE32(i)
    key = HKDF-SHA256(master, salt="", info="anna-cap-v1/" + label, 32)
"""

from __future__ import annotations

import json
from pathlib import Path

MAGIC = b"ANN1"
CHUNK = 1 << 20


class Ann1Error(RuntimeError):
    pass


def _aesgcm():
    try:
        from cryptography.hazmat.primitives.ciphers.aead import AESGCM
    except ImportError as exc:  # pragma: no cover - depends on extras
        raise Ann1Error("install anna-cli[crypto] (cryptography)") from exc
    return AESGCM


def _hkdf():
    try:
        from cryptography.hazmat.primitives import hashes
        from cryptography.hazmat.primitives.kdf.hkdf import HKDF
    except ImportError as exc:  # pragma: no cover - depends on extras
        raise Ann1Error("install anna-cli[crypto] (cryptography)") from exc
    return HKDF, hashes


def key_from_b64url(value: str) -> bytes:
    import base64

    raw = value.strip()
    padded = raw + "=" * (-len(raw) % 4)
    key = base64.urlsafe_b64decode(padded)
    if len(key) != 32:
        raise Ann1Error("capability key must be 32 bytes (base64url)")
    return key


def derive_key(master: bytes, label: str) -> bytes:
    HKDF, hashes = _hkdf()
    return HKDF(algorithm=hashes.SHA256(), length=32, salt=b"", info=f"anna-cap-v1/{label}".encode()).derive(master)


def _nonce(base: bytes, index: int) -> bytes:
    return base + index.to_bytes(4, "big")


def decrypt_bytes(data: bytes, key: bytes) -> bytes:
    if len(data) < 12 or data[:4] != MAGIC:
        raise Ann1Error("not an ANN1 envelope")
    base = data[4:12]
    aes = _aesgcm()(key)
    out = bytearray()
    position = 12
    index = 0
    while position < len(data):
        end = min(position + CHUNK + 16, len(data))
        chunk = data[position:end]
        if len(chunk) < 17:
            raise Ann1Error("truncated ANN1 envelope")
        try:
            out += aes.decrypt(_nonce(base, index), chunk, None)
        except Exception as exc:
            raise Ann1Error(f"decrypt failed (wrong key or corrupt data) at chunk {index}") from exc
        position = end
        index += 1
    return bytes(out)


def decrypt_file(src: Path, dst: Path, master: bytes, label: str) -> int:
    key = derive_key(master, label)
    dst.parent.mkdir(parents=True, exist_ok=True)
    try:
        return _decrypt_file_into(src, dst, key)
    except Exception:
        dst.unlink(missing_ok=True)
        raise


def _decrypt_file_into(src: Path, dst: Path, key: bytes) -> int:
    with src.open("rb") as handle:
        head = handle.read(12)
        if len(head) < 12 or head[:4] != MAGIC:
            raise Ann1Error(f"not an ANN1 envelope: {src}")
        base = head[4:12]
        aes = _aesgcm()(key)
        written = 0
        index = 0
        with dst.open("wb") as out:
            while True:
                chunk = handle.read(CHUNK + 16)
                if not chunk:
                    break
                if len(chunk) < 17:
                    raise Ann1Error(f"truncated ANN1 envelope: {src}")
                try:
                    plain = aes.decrypt(_nonce(base, index), chunk, None)
                except Exception as exc:
                    raise Ann1Error(f"decrypt failed (wrong key or corrupt data) at chunk {index}") from exc
                out.write(plain)
                written += len(plain)
                index += 1
    return written


def _safe_component(part: str) -> str:
    if part in ("", ".", "..") or any(char in part for char in ("/", "\\", "\0")):
        raise Ann1Error(f"unsafe path component: {part!r}")
    return part


def decrypt_share(in_dir: Path, out_dir: Path, master: bytes, keep_blobs: bool = False) -> dict:
    entries = [path for path in in_dir.rglob("*") if path.is_file()]
    manifests = [path for path in entries if path.name == "m.anna"]
    if len(manifests) != 1:
        raise Ann1Error(f"expected exactly one m.anna under {in_dir}, found {len(manifests)}")
    manifest_path = manifests[0]
    manifest = json.loads(decrypt_bytes(manifest_path.read_bytes(), derive_key(master, "m.anna")))
    if manifest.get("v") != 1 or not isinstance(manifest.get("files"), list):
        raise Ann1Error("bad anna manifest")
    root = Path(_safe_component(str(manifest.get("name", ""))))
    decrypted = []
    used_blobs = []
    for entry in manifest["files"]:
        blob = _safe_component(str(entry.get("blob", "")))
        rel_parts = [(_safe_component(part)) for part in str(entry.get("path", "")).split("/")]
        matches = [path for path in entries if path.name == blob]
        if len(matches) != 1:
            raise Ann1Error(f"blob {blob} not found (or ambiguous) under {in_dir}")
        source = matches[0]
        target = out_dir / root.joinpath(*rel_parts)
        length = decrypt_file(source, target, master, blob)
        if length != int(entry.get("length", -1)):
            target.unlink(missing_ok=True)
            raise Ann1Error(f"length mismatch for {'/'.join(rel_parts)}")
        used_blobs.append(source)
        decrypted.append(str(target))
    if not keep_blobs:
        for source in used_blobs:
            source.unlink(missing_ok=True)
        manifest_path.unlink(missing_ok=True)
    return {"root": str(out_dir / root), "files": decrypted}
