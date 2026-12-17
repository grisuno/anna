import pytest

pytest.importorskip("kyber_py")
pytest.importorskip("cryptography")

from anna_cli.crypto import (  # noqa: E402
    b64d,
    b64e,
    decrypt,
    encrypt,
    generate_identity,
    public_key_of,
    secret_key_of,
)


@pytest.fixture(scope="module")
def identity():
    return generate_identity()


def test_roundtrip(identity):
    envelope = encrypt(b"secret payload", [public_key_of(identity)])
    assert envelope["alg"] == "ML-KEM-768+HKDF-SHA256+AES-256-GCM"
    assert decrypt(envelope, secret_key_of(identity)) == b"secret payload"


def test_multi_recipient(identity):
    other = generate_identity()
    envelope = encrypt(b"shared", [public_key_of(identity), public_key_of(other)])
    assert len(envelope["recipients"]) == 2
    assert decrypt(envelope, secret_key_of(identity)) == b"shared"
    assert decrypt(envelope, secret_key_of(other)) == b"shared"


def test_wrong_identity_rejected(identity):
    envelope = encrypt(b"secret", [public_key_of(identity)])
    with pytest.raises(ValueError):
        decrypt(envelope, secret_key_of(generate_identity()))


def test_tampered_payload_rejected(identity):
    envelope = encrypt(b"secret", [public_key_of(identity)])
    raw = bytearray(b64d(envelope["payload"]["data"]))
    raw[0] ^= 1
    envelope["payload"]["data"] = b64e(bytes(raw))
    with pytest.raises(Exception):
        decrypt(envelope, secret_key_of(identity))


def test_tampered_recipient_list_rejected(identity):
    envelope = encrypt(b"secret", [public_key_of(identity)])
    envelope["recipients"].append(dict(envelope["recipients"][0]))
    with pytest.raises(Exception):
        decrypt(envelope, secret_key_of(identity))


def test_requires_recipient(identity):
    with pytest.raises(ValueError):
        encrypt(b"secret", [])
