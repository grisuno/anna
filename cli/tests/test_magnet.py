import base64

import pytest

from anna_cli.magnet import MagnetError, parse_magnet

V2_HEX = "ab" * 32


def test_parse_v2_magnet():
    magnet = parse_magnet(
        f"magnet:?xt=urn:btmh:1220{V2_HEX}&dn=file.txt&tr=wss%3A%2F%2Ftracker.example"
    )
    assert magnet.infohash_hex == "0x" + V2_HEX
    assert magnet.v2.hex() == V2_HEX
    assert magnet.v1 is None
    assert magnet.name == "file.txt"
    assert magnet.trackers == ("wss://tracker.example",)


def test_parse_v1_hex_magnet_left_pads():
    magnet = parse_magnet("magnet:?xt=urn:btih:" + "11" * 20)
    assert magnet.v1 == bytes.fromhex("11" * 20)
    assert magnet.infohash_hex == "0x" + "00" * 12 + "11" * 20


def test_parse_v1_base32_magnet():
    payload = base64.b32encode(bytes.fromhex("22" * 20)).decode()
    magnet = parse_magnet("magnet:?xt=urn:btih:" + payload)
    assert magnet.v1 == bytes.fromhex("22" * 20)


def test_v2_wins_when_both_present():
    magnet = parse_magnet(f"magnet:?xt=urn:btih:{'11' * 20}&xt=urn:btmh:1220{V2_HEX}")
    assert magnet.infohash_hex == "0x" + V2_HEX
    assert magnet.v1 is not None
    assert magnet.v2 is not None


def test_multiple_trackers_and_webseeds():
    magnet = parse_magnet(
        "magnet:?xt=urn:btih:"
        + "11" * 20
        + "&tr=wss%3A%2F%2Fa&tr=udp%3A%2F%2Fb&ws=https%3A%2F%2Fmirror"
    )
    assert magnet.trackers == ("wss://a", "udp://b")
    assert magnet.webseeds == ("https://mirror",)


@pytest.mark.parametrize(
    "uri",
    [
        "https://example.com",
        "magnet:?dn=no-xt",
        "magnet:?xt=urn:btih:1234",
        "magnet:?xt=urn:btih:" + "zz" * 20,
        "magnet:?xt=urn:btmh:1221" + V2_HEX,
        "magnet:?xt=urn:btmh:1320" + V2_HEX,
        "magnet:?xt=urn:btmh:1220" + "ab" * 31,
        "magnet:?xt=urn:sha256:" + V2_HEX,
    ],
)
def test_invalid_magnets(uri):
    with pytest.raises(MagnetError):
        parse_magnet(uri)
