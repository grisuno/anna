from __future__ import annotations

from dataclasses import dataclass, field
from typing import Iterable

from .pure import role_name


@dataclass
class Index:
    entries: dict[str, dict] = field(default_factory=dict)
    collections: dict[str, dict] = field(default_factory=dict)
    members: dict[str, dict[str, int]] = field(default_factory=dict)
    chain_id: int = 0
    from_block: int = 0
    to_block: int = 0
    event_count: int = 0
    duplicates: int = 0
    ignored: int = 0


def apply_event(index: Index, event: dict) -> bool:
    kind = event.get("kind")
    name = event.get("event")
    if kind == "registry":
        infohash = event["infohash"]
        if name == "Published":
            if infohash in index.entries:
                index.duplicates += 1
                return False
            index.entries[infohash] = {
                "infohash": infohash,
                "metadata_cid": event["metadata_cid"],
                "license": event["license"],
                "collection_id": event["collection_id"],
                "submitter": event["submitter"],
                "timestamp": event["timestamp"],
                "withdrawn": False,
                "updates": 0,
            }
            return True
        entry = index.entries.get(infohash)
        if entry is None:
            index.ignored += 1
            return False
        if name == "MetadataUpdated":
            entry["metadata_cid"] = event["metadata_cid"]
            entry["license"] = event["license"]
            entry["updates"] += 1
        elif name == "Withdrawn":
            entry["withdrawn"] = True
        elif name == "Restored":
            entry["withdrawn"] = False
        else:
            index.ignored += 1
            return False
        return True

    if kind == "collections":
        collection_id = event["collection_id"]
        if name == "CollectionCreated":
            if collection_id in index.collections:
                index.duplicates += 1
                return False
            index.collections[collection_id] = {
                "collection_id": collection_id,
                "creator": event["creator"],
                "name": event["name"],
                "metadata_cid": event["metadata_cid"],
                "created_at": event["created_at"],
                "archived": False,
                "updates": 0,
            }
            index.members.setdefault(collection_id, {})[event["creator"]] = 3
            return True
        collection = index.collections.get(collection_id)
        if collection is None:
            index.ignored += 1
            return False
        if name == "CollectionUpdated":
            collection["name"] = event["name"]
            collection["metadata_cid"] = event["metadata_cid"]
            collection["updates"] += 1
        elif name == "MemberChanged":
            roles = index.members.setdefault(collection_id, {})
            if event["role"]:
                roles[event["member"]] = event["role"]
            else:
                roles.pop(event["member"], None)
        elif name == "CollectionArchived":
            collection["archived"] = True
        else:
            index.ignored += 1
            return False
        return True

    index.ignored += 1
    return False


def dedupe_events(events: Iterable[dict]) -> list[dict]:
    """Drop repeated logs by (tx, logIndex), keeping the first occurrence.

    Events without a transaction hash are never deduped: they cannot be told
    apart safely.
    """
    seen: set[tuple[str, int]] = set()
    result: list[dict] = []
    for event in events:
        tx = event.get("tx") or ""
        if tx:
            key = (tx, int(event.get("log_index") or 0))
            if key in seen:
                continue
            seen.add(key)
        result.append(event)
    return result


def merge_events(events: Iterable[dict]) -> Index:
    index = Index()
    for event in events:
        index.event_count += 1
        apply_event(index, event)
    return index


def reputation(index: Index) -> dict[str, dict[str, int]]:
    stats: dict[str, dict[str, int]] = {}

    def bucket(address: str) -> dict[str, int]:
        return stats.setdefault(address, {"published": 0, "withdrawn": 0, "collections_created": 0})

    for entry in index.entries.values():
        item = bucket(entry["submitter"])
        item["published"] += 1
        if entry["withdrawn"]:
            item["withdrawn"] += 1
    for collection in index.collections.values():
        bucket(collection["creator"])["collections_created"] += 1
    return dict(sorted(stats.items()))


def to_json(index: Index) -> dict:
    collections = []
    for collection_id in sorted(index.collections):
        collection = dict(index.collections[collection_id])
        collection["members"] = {
            address: role_name(role)
            for address, role in sorted(index.members.get(collection_id, {}).items())
        }
        collections.append(collection)
    return {
        "version": 1,
        "chain_id": index.chain_id,
        "from_block": index.from_block,
        "to_block": index.to_block,
        "event_count": index.event_count,
        "duplicates": index.duplicates,
        "ignored": index.ignored,
        "entries": [index.entries[key] for key in sorted(index.entries)],
        "collections": collections,
        "reputation": reputation(index),
    }
