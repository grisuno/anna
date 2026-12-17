from anna_cli.abi import encode_abi
from anna_cli.events import (
    COLLECTIONS_TOPICS,
    REGISTRY_TOPICS,
    decode_collections_log,
    decode_registry_log,
)

INFOHASH = "0x" + "11" * 32
COLLECTION_ID = "0x" + "22" * 32
ALICE = "0x" + "a1" * 20
BOB = "0x" + "b0" * 20


def topic(raw: bytes) -> str:
    return "0x" + raw.hex()


def address_topic(address: str) -> str:
    return "0x" + "00" * 12 + address[2:]


def log(topics: list[str], data: bytes, block: int = 16, index: int = 1) -> dict:
    return {
        "topics": topics,
        "data": "0x" + data.hex(),
        "blockNumber": hex(block),
        "transactionHash": "0x" + "ab" * 32,
        "logIndex": hex(index),
    }


def test_decode_published():
    event = decode_registry_log(
        log(
            [
                topic(REGISTRY_TOPICS["Published"]),
                INFOHASH,
                address_topic(ALICE),
                COLLECTION_ID,
            ],
            encode_abi(["string", "uint16", "uint64"], ["ipfs://meta", 2, 1_700_000_000]),
        )
    )
    assert event is not None
    assert event["event"] == "Published"
    assert event["infohash"] == INFOHASH
    assert event["submitter"] == ALICE
    assert event["collection_id"] == COLLECTION_ID
    assert event["metadata_cid"] == "ipfs://meta"
    assert event["license"] == 2
    assert event["timestamp"] == 1_700_000_000
    assert event["block"] == 16
    assert event["log_index"] == 1


def test_decode_metadata_updated():
    event = decode_registry_log(
        log(
            [topic(REGISTRY_TOPICS["MetadataUpdated"]), INFOHASH, address_topic(ALICE)],
            encode_abi(["string", "uint16"], ["ipfs://new", 3]),
        )
    )
    assert event is not None
    assert event["metadata_cid"] == "ipfs://new"
    assert event["license"] == 3


def test_decode_withdrawn():
    event = decode_registry_log(
        log([topic(REGISTRY_TOPICS["Withdrawn"]), INFOHASH, address_topic(ALICE)], b"")
    )
    assert event is not None
    assert event["event"] == "Withdrawn"
    assert event["submitter"] == ALICE


def test_decode_collection_created():
    event = decode_collections_log(
        log(
            [
                topic(COLLECTIONS_TOPICS["CollectionCreated"]),
                COLLECTION_ID,
                address_topic(ALICE),
            ],
            encode_abi(["string", "string", "uint64"], ["research", "ipfs://meta", 123]),
        )
    )
    assert event is not None
    assert event["collection_id"] == COLLECTION_ID
    assert event["creator"] == ALICE
    assert event["name"] == "research"
    assert event["metadata_cid"] == "ipfs://meta"
    assert event["created_at"] == 123


def test_decode_member_changed():
    event = decode_collections_log(
        log(
            [
                topic(COLLECTIONS_TOPICS["MemberChanged"]),
                COLLECTION_ID,
                address_topic(BOB),
                address_topic(ALICE),
            ],
            encode_abi(["uint8"], [2]),
        )
    )
    assert event is not None
    assert event["member"] == BOB
    assert event["changed_by"] == ALICE
    assert event["role"] == 2


def test_unknown_topic_returns_none():
    assert decode_registry_log(log(["0x" + "99" * 32], b"")) is None
    assert decode_collections_log(log(["0x" + "99" * 32], b"")) is None
