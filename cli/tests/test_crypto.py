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


def test_envelope_is_self_describing(identity):
    envelope = encrypt(b"x", [public_key_of(identity)])
    assert envelope["kem"] == "ML-KEM-768"
    assert envelope["suite"] == "HKDF-SHA256+AES-256-GCM"


def test_rejects_unknown_kem_or_suite(identity):
    import copy

    envelope = encrypt(b"x", [public_key_of(identity)])
    for field, value in (("kem", "X25519"), ("suite", "AES-128-GCM")):
        tampered = copy.deepcopy(envelope)
        tampered[field] = value
        with pytest.raises(ValueError):
            decrypt(tampered, secret_key_of(identity))


def test_old_envelopes_without_kem_fields_still_decrypt(identity):
    import copy

    envelope = encrypt(b"legacy", [public_key_of(identity)])
    legacy = copy.deepcopy(envelope)
    del legacy["kem"]
    del legacy["suite"]
    assert decrypt(legacy, secret_key_of(identity)) == b"legacy"


def _drop_recipients(envelope):
    del envelope["recipients"]


def _empty_recipients(envelope):
    envelope["recipients"] = []


def _null_payload(envelope):
    envelope["payload"] = None


def _payload_without_data(envelope):
    envelope["payload"] = {"nonce": "AA=="}


def _recipient_without_kem_ct(envelope):
    del envelope["recipients"][0]["kem_ct"]


def _bad_version(envelope):
    envelope["v"] = 2


def _bad_alg(envelope):
    envelope["alg"] = "other"


@pytest.mark.parametrize(
    "mutate",
    [
        _drop_recipients,
        _empty_recipients,
        _null_payload,
        _payload_without_data,
        _recipient_without_kem_ct,
        _bad_version,
        _bad_alg,
    ],
)
def test_malformed_envelopes_fail_cleanly(identity, mutate):
    import copy

    envelope = copy.deepcopy(encrypt(b"x", [public_key_of(identity)]))
    mutate(envelope)
    with pytest.raises(ValueError):
        decrypt(envelope, secret_key_of(identity))


def test_non_object_envelope_rejected(identity):
    with pytest.raises(ValueError):
        decrypt("not a dict", secret_key_of(identity))


@pytest.mark.parametrize("target", ["kem_ct", "nonce", "data", "payload_nonce", "payload_data"])
def test_flipping_any_sealed_byte_is_rejected(identity, target):
    import copy

    envelope = encrypt(b"x", [public_key_of(identity)])
    tampered = copy.deepcopy(envelope)
    if target == "kem_ct":
        holder = tampered["recipients"][0]
        raw = bytearray(b64d(holder["kem_ct"]))
    elif target in ("nonce", "data"):
        holder = tampered["recipients"][0]
        raw = bytearray(b64d(holder[target]))
    elif target == "payload_nonce":
        holder = tampered["payload"]
        raw = bytearray(b64d(holder["nonce"]))
    else:
        holder = tampered["payload"]
        raw = bytearray(b64d(holder["data"]))
    raw[0] ^= 1
    key = "payload_data" if target == "payload_data" else target
    if target == "payload_nonce":
        key = "nonce"
    if target == "payload_data":
        key = "data"
    holder[key] = b64e(bytes(raw))
    with pytest.raises(Exception):
        decrypt(tampered, secret_key_of(identity))


def test_container_roundtrip_and_legacy_fallback(identity):
    import json

    from anna_cli.crypto import pack_envelope, unpack_envelope

    envelope = encrypt(b"x", [public_key_of(identity)])
    packed = pack_envelope(envelope)
    assert packed[:4] == b"ANNA"
    assert unpack_envelope(packed) == envelope
    assert unpack_envelope(json.dumps(envelope).encode()) == envelope


def test_container_rejects_bad_header(identity):
    from anna_cli.crypto import pack_envelope, unpack_envelope

    envelope = encrypt(b"x", [public_key_of(identity)])
    good = pack_envelope(envelope)
    for mutate in (
        lambda data: data.__setitem__(4, 2),
        lambda data: data.__setitem__(5, 9),
        lambda data: data.__setitem__(6, 9),
        lambda data: data.__setitem__(8, data[8] + 1),
    ):
        bad = bytearray(good)
        mutate(bad)
        with pytest.raises(ValueError):
            unpack_envelope(bytes(bad))
    with pytest.raises(ValueError):
        unpack_envelope(b"ANNA")
    with pytest.raises(ValueError):
        unpack_envelope(b"not json")
