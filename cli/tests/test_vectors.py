import json
from pathlib import Path

import pytest

pytest.importorskip("cryptography")

from anna_cli.crypto import aes_gcm_decrypt, aes_gcm_encrypt, hkdf_sha256  # noqa: E402

VECTORS = Path(__file__).parent / "vectors"


def load(name):
    return json.loads((VECTORS / name).read_text())


def test_hkdf_sha256_rfc5869():
    for case in load("hkdf_rfc5869_sha256.json")["cases"]:
        okm = hkdf_sha256(
            bytes.fromhex(case["ikm"]),
            bytes.fromhex(case["salt"]),
            bytes.fromhex(case["info"]),
            case["length"],
        )
        assert okm.hex() == case["okm"]


def test_aes_256_gcm_nist():
    for case in load("aes_gcm_nist.json")["cases"]:
        key = bytes.fromhex(case["key"])
        nonce = bytes.fromhex(case["iv"])
        plaintext = bytes.fromhex(case["pt"])
        aad = bytes.fromhex(case["aad"])
        sealed = aes_gcm_encrypt(key, nonce, plaintext, aad)
        assert sealed.hex() == case["ct"] + case["tag"]
        assert aes_gcm_decrypt(key, nonce, sealed, aad) == plaintext


def test_mlkem768_cctv():
    pytest.importorskip("kyber_py")
    from kyber_py.ml_kem import ML_KEM_768

    case = load("mlkem768_cctv.json")
    ek = bytes.fromhex(case["ek"])
    dk = bytes.fromhex(case["dk"])
    ciphertext = bytes.fromhex(case["c"])
    shared_secret = bytes.fromhex(case["shared_secret"])
    message = bytes.fromhex(case["m"])
    assert (len(ek), len(dk), len(ciphertext), len(shared_secret)) == (1184, 2400, 1088, 32)
    # Deterministic encapsulation from the official message (FIPS 203 Algorithms 16/17).
    key, produced = ML_KEM_768._encaps_internal(ek, message)
    assert produced == ciphertext
    assert key == shared_secret
    assert ML_KEM_768.decaps(dk, ciphertext) == shared_secret
