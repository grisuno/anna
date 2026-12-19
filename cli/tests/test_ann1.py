from __future__ import annotations

import base64
import json
from pathlib import Path

import pytest

from anna_cli.ann1 import Ann1Error, decrypt_bytes, decrypt_share, decrypt_file, derive_key
from anna_cli.main import main

MASTER = bytes(range(32))
MASTER_B64URL = base64.urlsafe_b64encode(MASTER).decode().rstrip("=")

# Produced by scripts/anna_crypto.mjs (encryptFile) with MASTER and label "vec.bin".
NODE_VECTOR_ENVELOPE = bytes.fromhex(
    "414e4e31754eebd333d6164fc4b522995d3aa87b7f5c10cf3a42fd8cb3dc878a985680a3477519512417593e61714e4b501f8a4a66b8d887c4190a"
)
NODE_VECTOR_PLAINTEXT = bytes.fromhex("68656c6c6f20616e6e61206361706162696c69747920656e76656c6f706520")


def _aesgcm():
    from cryptography.hazmat.primitives.ciphers.aead import AESGCM

    return AESGCM


def encrypt_bytes(data: bytes, master: bytes, label: str, base: bytes = b"\x01" * 8) -> bytes:
    aes = _aesgcm()(derive_key(master, label))
    out = bytearray(b"ANN1" + base)
    for index, offset in enumerate(range(0, len(data), 1 << 20)):
        nonce = base + index.to_bytes(4, "big")
        out += aes.encrypt(nonce, data[offset : offset + (1 << 20)], None)
    return bytes(out)


def test_decrypts_the_node_vector():
    assert decrypt_bytes(NODE_VECTOR_ENVELOPE, derive_key(MASTER, "vec.bin")) == NODE_VECTOR_PLAINTEXT


def test_roundtrips_multi_chunk():
    payload = bytes(range(256)) * ((1 << 20) // 128 + 500)
    envelope = encrypt_bytes(payload, MASTER, "multi.bin")
    assert decrypt_bytes(envelope, derive_key(MASTER, "multi.bin")) == payload


def test_rejects_a_wrong_key():
    with pytest.raises(Ann1Error, match="decrypt failed"):
        decrypt_bytes(NODE_VECTOR_ENVELOPE, derive_key(b"\x00" * 32, "vec.bin"))


def test_rejects_a_bad_header():
    with pytest.raises(Ann1Error, match="not an ANN1"):
        decrypt_bytes(b"XXXX" + b"\x00" * 8, MASTER)


def _build_share(root: Path) -> dict:
    staging = root / "in"
    staging.mkdir(parents=True)
    blobs = {"0.bin": b"first file", "1.bin": b"second file"}
    manifest = {"v": 1, "name": "mi-carpeta", "files": []}
    for index, (blob, content) in enumerate(blobs.items()):
        (staging / blob).write_bytes(encrypt_bytes(content, MASTER, blob))
        manifest["files"].append({"blob": blob, "path": f"sub/f{index}.txt" if index else "f0.txt", "length": len(content)})
    (staging / "m.anna").write_bytes(encrypt_bytes(json.dumps(manifest).encode(), MASTER, "m.anna"))
    return blobs


def test_decrypt_share_rebuilds_the_tree(tmp_path: Path):
    blobs = _build_share(tmp_path)
    result = decrypt_share(tmp_path / "in", tmp_path / "out", MASTER)
    assert (tmp_path / "out" / "mi-carpeta" / "f0.txt").read_bytes() == blobs["0.bin"]
    assert (tmp_path / "out" / "mi-carpeta" / "sub" / "f1.txt").read_bytes() == blobs["1.bin"]
    assert len(result["files"]) == 2
    assert not any(p.name.endswith(".bin") for p in (tmp_path / "in").iterdir())
    assert not (tmp_path / "in" / "m.anna").exists()


def test_decrypt_share_keeps_blobs_when_asked(tmp_path: Path):
    _build_share(tmp_path)
    decrypt_share(tmp_path / "in", tmp_path / "out", MASTER, keep_blobs=True)
    assert (tmp_path / "in" / "m.anna").exists()
    assert (tmp_path / "in" / "0.bin").exists()


def test_decrypt_share_rejects_a_wrong_key(tmp_path: Path):
    _build_share(tmp_path)
    with pytest.raises(Ann1Error, match="decrypt failed"):
        decrypt_share(tmp_path / "in", tmp_path / "out", b"\x00" * 32)


def test_cli_decrypt_cap(tmp_path: Path, capsys):
    blobs = _build_share(tmp_path)
    code = main(["decrypt-cap", "--key", MASTER_B64URL, "--in", str(tmp_path / "in"), "--out", str(tmp_path / "out")])
    assert code == 0
    assert "decrypted 2 file(s)" in capsys.readouterr().out
    assert (tmp_path / "out" / "mi-carpeta" / "f0.txt").read_bytes() == blobs["0.bin"]
