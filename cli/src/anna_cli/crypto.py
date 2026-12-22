from __future__ import annotations

import base64
import os

ALG = "ML-KEM-768+HKDF-SHA256+AES-256-GCM"
IDENTITY_ALG = "ML-KEM-768"
KEM = "ML-KEM-768"
SUITE = "HKDF-SHA256+AES-256-GCM"
VERSION = 1
AAD_PREFIX = "anna-e2e-v1"


class CryptoUnavailable(RuntimeError):
    pass


def _require():
    try:
        from cryptography.hazmat.primitives import hashes
        from cryptography.hazmat.primitives.ciphers.aead import AESGCM
        from cryptography.hazmat.primitives.kdf.hkdf import HKDF
        from kyber_py.ml_kem import ML_KEM_768
    except ImportError as exc:
        raise CryptoUnavailable("install anna-cli[crypto] (kyber-py, cryptography)") from exc
    return ML_KEM_768, AESGCM, HKDF, hashes


def b64e(raw: bytes) -> str:
    return base64.b64encode(raw).decode()


def b64d(text: str) -> bytes:
    return base64.b64decode(text)


def generate_identity() -> dict:
    ml_kem, _, _, _ = _require()
    public_key, secret_key = ml_kem.keygen()
    return {
        "v": VERSION,
        "alg": IDENTITY_ALG,
        "public_key": b64e(public_key),
        "secret_key": b64e(secret_key),
    }


def public_key_of(identity: dict) -> bytes:
    return b64d(identity["public_key"])


def secret_key_of(identity: dict) -> bytes:
    return b64d(identity["secret_key"])


def hkdf_sha256(ikm: bytes, salt: bytes, info: bytes, length: int = 32) -> bytes:
    _, _, hkdf, hashes = _require()
    return hkdf(algorithm=hashes.SHA256(), length=length, salt=salt, info=info).derive(ikm)


def aes_gcm_encrypt(key: bytes, nonce: bytes, data: bytes, aad: bytes = b"") -> bytes:
    _, aesgcm, _, _ = _require()
    return aesgcm(key).encrypt(nonce, data, aad)


def aes_gcm_decrypt(key: bytes, nonce: bytes, data: bytes, aad: bytes = b"") -> bytes:
    _, aesgcm, _, _ = _require()
    return aesgcm(key).decrypt(nonce, data, aad)


def _derive(shared_secret: bytes, kem_ciphertext: bytes) -> bytes:
    return hkdf_sha256(shared_secret, kem_ciphertext, b"anna-e2e-v1", 32)


def _aad(alg: str, recipients: list[dict]) -> bytes:
    parts = [f"{AAD_PREFIX}|{alg}"]
    parts.extend(f"{item['kem_ct']}:{item['nonce']}:{item['data']}" for item in recipients)
    return "|".join(parts).encode()


def encrypt(plaintext: bytes, public_keys: list[bytes]) -> dict:
    ml_kem, aesgcm, _, _ = _require()
    if not public_keys:
        raise ValueError("at least one recipient public key is required")
    content_key = os.urandom(32)
    recipients = []
    for public_key in public_keys:
        shared_secret, kem_ciphertext = ml_kem.encaps(public_key)
        wrap_key = _derive(shared_secret, kem_ciphertext)
        nonce = os.urandom(12)
        wrapped = aes_gcm_encrypt(wrap_key, nonce, content_key, kem_ciphertext)
        recipients.append({"kem_ct": b64e(kem_ciphertext), "nonce": b64e(nonce), "data": b64e(wrapped)})
    nonce = os.urandom(12)
    ciphertext = aes_gcm_encrypt(content_key, nonce, plaintext, _aad(ALG, recipients))
    return {
        "v": VERSION,
        "alg": ALG,
        "kem": KEM,
        "suite": SUITE,
        "recipients": recipients,
        "payload": {"nonce": b64e(nonce), "data": b64e(ciphertext)},
    }


def decrypt(envelope: dict, secret_key: bytes) -> bytes:
    ml_kem, aesgcm, _, _ = _require()
    if not isinstance(envelope, dict):
        raise ValueError("envelope must be an object")
    if envelope.get("v") != VERSION or envelope.get("alg") != ALG:
        raise ValueError("unsupported envelope format")
    if envelope.get("kem", KEM) != KEM or envelope.get("suite", SUITE) != SUITE:
        raise ValueError("unsupported envelope suite")
    recipients = envelope.get("recipients")
    if not isinstance(recipients, list) or not recipients:
        raise ValueError("envelope has no recipients")
    for recipient in recipients:
        if not isinstance(recipient, dict) or not {"kem_ct", "nonce", "data"} <= recipient.keys():
            raise ValueError("malformed recipient")
    payload = envelope.get("payload")
    if not isinstance(payload, dict) or not {"nonce", "data"} <= payload.keys():
        raise ValueError("malformed payload")
    content_key = None
    for recipient in recipients:
        kem_ciphertext = b64d(recipient["kem_ct"])
        shared_secret = ml_kem.decaps(secret_key, kem_ciphertext)
        try:
            content_key = aes_gcm_decrypt(
                _derive(shared_secret, kem_ciphertext),
                b64d(recipient["nonce"]),
                b64d(recipient["data"]),
                kem_ciphertext,
            )
            break
        except Exception:
            continue
    if content_key is None:
        raise ValueError("no recipient key in this envelope matches the identity")
    return aes_gcm_decrypt(
        content_key,
        b64d(payload["nonce"]),
        b64d(payload["data"]),
        _aad(envelope["alg"], recipients),
    )
