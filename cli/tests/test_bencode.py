import random

import pytest

from anna_cli.bencode import BencodeError, decode, encode


def test_known_vectors():
    assert encode(42) == b"i42e"
    assert encode("spam") == b"4:spam"
    assert encode(b"spam") == b"4:spam"
    assert encode([1, "a"]) == b"li1e1:ae"
    assert encode({"b": 2, "a": 1}) == b"d1:ai1e1:bi2ee"
    assert encode({"a": [1, 2]}) == b"d1:ali1ei2eee"


def test_roundtrip():
    value = {"name": "anna", "pieces": b"\x00\x01", "files": [{"length": 3, "path": ["a", "b"]}]}
    assert encode(decode(encode(value))) == encode(value)
    assert decode(b"d1:ai1ee") == {b"a": 1}


def test_rejects_unsupported_types():
    for value in (True, 1.5, None, {"a": object()}):
        with pytest.raises(BencodeError):
            encode(value)


def test_decode_reports_truncated_input():
    with pytest.raises(BencodeError, match="unexpected end"):
        decode(b"")


def test_decode_rejects_malformed_input():
    for raw in (b"", b"i42", b"4:sp", b"x", b"i1ei2e", b"d1:ae"):
        with pytest.raises(BencodeError):
            decode(raw)




def _random_value(rng, depth=0):
    kinds = ["int", "bytes", "list"] + (["dict"] if depth < 2 else [])
    kind = rng.choice(kinds)
    if kind == "int":
        return rng.randint(-10**6, 10**6)
    if kind == "bytes":
        return bytes(rng.randrange(256) for _ in range(rng.randrange(0, 12)))
    if kind == "list":
        return [_random_value(rng, depth + 1) for _ in range(rng.randrange(0, 4))]
    return {
        bytes(rng.randrange(97, 123) for _ in range(rng.randrange(1, 5))): _random_value(
            rng, depth + 1
        )
        for _ in range(rng.randrange(0, 4))
    }


def test_roundtrip_deterministic_fuzz():
    rng = random.Random(1234)
    for _ in range(300):
        value = _random_value(rng)
        assert decode(encode(value)) == value


def test_decode_only_raises_bencode_error_on_garbage():
    rng = random.Random(99)
    for _ in range(500):
        raw = bytes(rng.randrange(256) for _ in range(rng.randrange(0, 24)))
        try:
            decode(raw)
        except BencodeError:
            pass
