from anna_cli.abi import (
    decode_address,
    decode_string,
    encode_abi,
    encode_call,
    encode_string,
    read_word,
)


def test_publish_selector_matches_foundry():
    calldata = encode_call(
        "publish(bytes32,string,uint16,bytes32)",
        "0x" + "11" * 32,
        "ipfs://meta",
        2,
        "0x" + "22" * 32,
    )
    assert calldata[:4].hex() == "400e9743"


def test_create_collection_selector_matches_foundry():
    assert encode_call("createCollection(string,string)", "a", "b")[:4].hex() == "176b9b75"


def test_set_role_selector_matches_foundry():
    assert encode_call("setRole(bytes32,address,uint8)", "0x" + "00" * 32, "0x" + "11" * 20, 1)[
        :4
    ].hex() == "802f0c32"


def test_string_roundtrip():
    for value in ("", "a", "x" * 32, "x" * 33, "ipfs://bafybeigdyrzt"):
        assert decode_string(encode_string(value), 0) == value


def test_encode_abi_mixed_head_and_tail():
    data = encode_abi(["string", "uint16", "uint64"], ["abc", 7, 42])
    assert decode_string(data, read_word(data, 0)) == "abc"
    assert read_word(data, 1) == 7
    assert read_word(data, 2) == 42


def test_encode_abi_two_strings():
    data = encode_abi(["string", "string", "uint64"], ["name", "ipfs://meta", 123])
    assert decode_string(data, read_word(data, 0)) == "name"
    assert decode_string(data, read_word(data, 1)) == "ipfs://meta"
    assert read_word(data, 2) == 123


def test_decode_address_from_topic():
    topic = bytes.fromhex("00" * 12 + "a" * 40)
    assert decode_address(topic) == "0x" + "a" * 40


def test_address_masks_to_160_bits():
    encoded = encode_abi(["address"], ["0x" + "ff" * 32])
    assert encoded == b"\x00" * 12 + b"\xff" * 20
