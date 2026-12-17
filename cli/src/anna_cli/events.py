from __future__ import annotations

from .abi import decode_address, decode_string, read_word
from .keccak import keccak256

REGISTRY_EVENT_SIGNATURES = {
    "Published": "Published(bytes32,address,bytes32,string,uint16,uint64)",
    "MetadataUpdated": "MetadataUpdated(bytes32,address,string,uint16)",
    "Withdrawn": "Withdrawn(bytes32,address)",
    "Restored": "Restored(bytes32,address)",
    "ModeratorChanged": "ModeratorChanged(address,bool)",
}

COLLECTIONS_EVENT_SIGNATURES = {
    "CollectionCreated": "CollectionCreated(bytes32,address,string,string,uint64)",
    "CollectionUpdated": "CollectionUpdated(bytes32,address,string,string)",
    "MemberChanged": "MemberChanged(bytes32,address,uint8,address)",
    "CollectionArchived": "CollectionArchived(bytes32,address)",
}

REGISTRY_TOPICS = {name: keccak256(sig.encode()) for name, sig in REGISTRY_EVENT_SIGNATURES.items()}
COLLECTIONS_TOPICS = {name: keccak256(sig.encode()) for name, sig in COLLECTIONS_EVENT_SIGNATURES.items()}
REGISTRY_NAMES = {topic: name for name, topic in REGISTRY_TOPICS.items()}
COLLECTIONS_NAMES = {topic: name for name, topic in COLLECTIONS_TOPICS.items()}


def _topics(log: dict) -> list[bytes]:
    return [bytes.fromhex(topic[2:] if topic.startswith("0x") else topic) for topic in log.get("topics", [])]


def _data(log: dict) -> bytes:
    raw = log.get("data", "0x")
    return bytes.fromhex(raw[2:] if raw.startswith("0x") else raw)


def _hex(raw: bytes) -> str:
    return "0x" + bytes(raw).hex()


def _int(value: object) -> int:
    if isinstance(value, int):
        return value
    if isinstance(value, str):
        return int(value, 16) if value.startswith("0x") else int(value)
    return 0


def _base(log: dict, kind: str, name: str) -> dict:
    return {
        "kind": kind,
        "event": name,
        "block": _int(log.get("blockNumber", 0)),
        "tx": log.get("transactionHash", ""),
        "log_index": _int(log.get("logIndex", 0)),
    }


def decode_registry_log(log: dict) -> dict | None:
    topics = _topics(log)
    if not topics:
        return None
    name = REGISTRY_NAMES.get(topics[0])
    if name is None:
        return None
    data = _data(log)
    event = _base(log, "registry", name)
    if name == "Published":
        event.update(
            infohash=_hex(topics[1]),
            submitter=decode_address(topics[2]),
            collection_id=_hex(topics[3]),
            metadata_cid=decode_string(data, read_word(data, 0)),
            license=read_word(data, 1),
            timestamp=read_word(data, 2),
        )
    elif name == "MetadataUpdated":
        event.update(
            infohash=_hex(topics[1]),
            submitter=decode_address(topics[2]),
            metadata_cid=decode_string(data, read_word(data, 0)),
            license=read_word(data, 1),
        )
    elif name == "Withdrawn":
        event.update(infohash=_hex(topics[1]), submitter=decode_address(topics[2]))
    elif name == "Restored":
        event.update(infohash=_hex(topics[1]), moderator=decode_address(topics[2]))
    elif name == "ModeratorChanged":
        event.update(moderator=decode_address(topics[1]), enabled=bool(read_word(data, 0)))
    return event


def decode_collections_log(log: dict) -> dict | None:
    topics = _topics(log)
    if not topics:
        return None
    name = COLLECTIONS_NAMES.get(topics[0])
    if name is None:
        return None
    data = _data(log)
    event = _base(log, "collections", name)
    if name == "CollectionCreated":
        event.update(
            collection_id=_hex(topics[1]),
            creator=decode_address(topics[2]),
            name=decode_string(data, read_word(data, 0)),
            metadata_cid=decode_string(data, read_word(data, 1)),
            created_at=read_word(data, 2),
        )
    elif name == "CollectionUpdated":
        event.update(
            collection_id=_hex(topics[1]),
            editor=decode_address(topics[2]),
            name=decode_string(data, read_word(data, 0)),
            metadata_cid=decode_string(data, read_word(data, 1)),
        )
    elif name == "MemberChanged":
        event.update(
            collection_id=_hex(topics[1]),
            member=decode_address(topics[2]),
            changed_by=decode_address(topics[3]),
            role=read_word(data, 0),
        )
    elif name == "CollectionArchived":
        event.update(collection_id=_hex(topics[1]), archived_by=decode_address(topics[2]))
    return event


def decode_log(log: dict) -> dict | None:
    return decode_registry_log(log) or decode_collections_log(log)
