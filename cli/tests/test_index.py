from anna_cli.index import merge_events, reputation, to_json

ALICE = "0x" + "a1" * 20
BOB = "0x" + "b0" * 20
INFOHASH = "0x" + "11" * 32
COLLECTION = "0x" + "22" * 32


def base(kind: str, event: str, **extra) -> dict:
    data = {"kind": kind, "event": event, "block": 1, "tx": "0x", "log_index": 0}
    data.update(extra)
    return data


def events() -> list[dict]:
    return [
        base(
            "registry",
            "Published",
            infohash=INFOHASH,
            metadata_cid="ipfs://a",
            license=1,
            collection_id=COLLECTION,
            submitter=ALICE,
            timestamp=10,
        ),
        base(
            "registry",
            "MetadataUpdated",
            infohash=INFOHASH,
            metadata_cid="ipfs://b",
            license=2,
            submitter=ALICE,
        ),
        base(
            "registry",
            "MetadataUpdated",
            infohash="0x" + "99" * 32,
            metadata_cid="ipfs://orphan",
            license=0,
            submitter=BOB,
        ),
        base(
            "registry",
            "Published",
            infohash=INFOHASH,
            metadata_cid="ipfs://duplicate",
            license=0,
            collection_id=COLLECTION,
            submitter=BOB,
            timestamp=11,
        ),
        base(
            "collections",
            "CollectionCreated",
            collection_id=COLLECTION,
            creator=ALICE,
            name="research",
            metadata_cid="ipfs://c",
            created_at=5,
        ),
        base(
            "collections",
            "MemberChanged",
            collection_id=COLLECTION,
            member=BOB,
            role=2,
            changed_by=ALICE,
        ),
        base(
            "collections",
            "MemberChanged",
            collection_id=COLLECTION,
            member=BOB,
            role=0,
            changed_by=ALICE,
        ),
        base("registry", "Withdrawn", infohash=INFOHASH, submitter=ALICE),
    ]


def test_merge_dedupes_and_folds_updates():
    index = merge_events(events())
    assert len(index.entries) == 1
    assert index.duplicates == 1
    assert index.ignored == 1
    entry = index.entries[INFOHASH]
    assert entry["metadata_cid"] == "ipfs://b"
    assert entry["license"] == 2
    assert entry["updates"] == 1
    assert entry["withdrawn"] is True
    assert entry["submitter"] == ALICE


def test_restore_clears_withdrawn():
    index = merge_events(events() + [base("registry", "Restored", infohash=INFOHASH, moderator=BOB)])
    assert index.entries[INFOHASH]["withdrawn"] is False


def test_member_roles_and_export():
    index = merge_events(events())
    payload = to_json(index)
    collection = payload["collections"][0]
    assert collection["members"] == {ALICE: "owner"}
    assert payload["entries"][0]["infohash"] == INFOHASH
    assert payload["duplicates"] == 1
    assert payload["ignored"] == 1


def test_reputation_counts():
    stats = reputation(merge_events(events()))
    assert stats[ALICE] == {"published": 1, "withdrawn": 1, "collections_created": 1}
    assert BOB not in stats


def test_archive_flag():
    index = merge_events(
        events()
        + [base("collections", "CollectionArchived", collection_id=COLLECTION, archived_by=ALICE)]
    )
    assert index.collections[COLLECTION]["archived"] is True


def test_dedupe_events_by_tx_and_log_index():
    from anna_cli.index import dedupe_events

    events = [
        {"tx": "0xaa", "log_index": 1, "block": 1},
        {"tx": "0xaa", "log_index": 1, "block": 1},
        {"tx": "0xaa", "log_index": 2, "block": 1},
        {"tx": "", "log_index": 0, "block": 2},
        {"tx": "", "log_index": 0, "block": 2},
    ]
    assert len(dedupe_events(events)) == 4
