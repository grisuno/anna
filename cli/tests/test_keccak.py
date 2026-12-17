from anna_cli.keccak import keccak256

VECTORS = {
    b"": "c5d2460186f7233c927e7db2dcc703c0e500b653ca82273b7bfad8045d85a470",
    b"abc": "4e03657aea45a94fc7d47ba826c8d667c0d1e6e33a64a036ec44f58fa12d6c45",
    b"a" * 135: "34367dc248bbd832f4e3e69dfaac2f92638bd0bbd18f2912ba4ef454919cf446",
    b"a" * 136: "a6c4d403279fe3e0af03729caada8374b5ca54d8065329a3ebcaeb4b60aa386e",
    b"a" * 137: "d869f639c7046b4929fc92a4d988a8b22c55fbadb802c0c66ebcd484f1915f39",
    b"a" * 200: "96ea54061def936c4be90b518992fdc6f12f535068a256229aca54267b4d084d",
}


def test_known_vectors():
    for data, expected in VECTORS.items():
        assert keccak256(data).hex() == expected


def test_event_topic_matches_foundry():
    topic = keccak256(b"Published(bytes32,address,bytes32,string,uint16,uint64)")
    assert "0x" + topic.hex() == "0x30a3531acd10da5f7546c9a81f0061254e102ddb91d80a3afa28cb5a33007bea"


def test_always_32_bytes():
    for size in (0, 1, 31, 32, 33, 1000):
        assert len(keccak256(b"x" * size)) == 32
