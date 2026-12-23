from __future__ import annotations

import argparse
import json
import os
import stat
import sys
import time
from pathlib import Path

from . import __version__
from .aa_torrents import (
    TORRENTS_JSON_URL,
    TorrentsError,
    extract_verified,
    load_torrents,
    offsets_index_path,
    sync_torrents,
    torrents_json_path,
)
from .aa_torrents import build_index as build_torrents_index
from .aa_torrents import lookup as lookup_torrent_offsets
from .aa_torrents import print_matches as print_torrent_matches
from .abi import encode_abi, encode_call
from .ann1 import Ann1Error, decrypt_share, key_from_b64url
from .bridge import with_md5
from .catalog import (
    DEFAULT_CONFIG,
    DEFAULT_DATASET,
    DEFAULT_SPLIT,
    CatalogError,
    fetch_catalog,
    format_detail,
    format_record,
    locate_archive,
    lookup_md5,
)
from .chain import (
    ChainError,
    address_of,
    broadcast_raw,
    call_uint,
    load_key,
    send_call,
    send_value,
    sign_call,
)
from .config import load_config
from .crypto import (
    CryptoUnavailable,
    b64d,
    decrypt,
    encrypt,
    generate_identity,
    pack_envelope,
    public_key_of,
    secret_key_of,
    unpack_envelope,
)
from .doctor import run_checks
from .events import decode_collections_log, decode_registry_log
from .index import dedupe_events, merge_events, to_json
from .ipfs import IpfsError, add_to_apis, cat_from_apis
from .keccak import keccak256
from .magnet import MagnetError, parse_magnet
from .node import (
    DEFAULT_REPLICATION,
    MAX_TORRENTS,
    NodeError,
    NodeSpec,
    default_dir,
    fill,
    format_size,
    init_node,
    load_identity,
    load_manifest,
    load_nodes,
    load_universe,
    parse_size,
    plan,
    write_manifest,
)
from .pure import clamp
from .rpc import Rpc, RpcError
from .seed import SeedUnavailable, seed_forever
from .seed import create_torrent as create_libtorrent_torrent
from .torrent import create_torrent, is_local_url

LICENSES = {
    "unknown": 0,
    "cc0": 1,
    "cc-by": 2,
    "cc-by-sa": 3,
    "mit": 4,
    "apache-2.0": 5,
    "proprietary": 6,
}
ROLES = {"none": 0, "viewer": 1, "editor": 2, "owner": 3}
ZERO_COLLECTION = "0x" + "00" * 32
EXIT_OK = 0
EXIT_USAGE = 1
EXIT_NETWORK = 2
EXIT_CRYPTO = 3
EXIT_CHAIN = 4
DEFAULT_RPC = os.environ.get("ANNA_RPC_URL", "http://127.0.0.1:8545")


def _write_secret(path: Path, text: str) -> None:
    path.write_text(text)
    path.chmod(stat.S_IRUSR | stat.S_IWUSR)


def _require_address(value: str | None, env_name: str, label: str) -> str:
    address = value or os.environ.get(env_name)
    if not address:
        raise ValueError(f"{label} address required: pass --{label} or set {env_name}")
    return address


def cmd_magnet(args: argparse.Namespace) -> int:
    magnet = parse_magnet(args.uri)
    payload = {
        "infohash": magnet.infohash_hex,
        "v1": magnet.v1.hex() if magnet.v1 else None,
        "v2": magnet.v2.hex() if magnet.v2 else None,
        "name": magnet.name,
        "trackers": list(magnet.trackers),
        "webseeds": list(magnet.webseeds),
    }
    if args.json:
        print(json.dumps(payload, indent=2, sort_keys=True))
        return 0
    print(f"infohash  {payload['infohash']}")
    if payload["name"]:
        print(f"name      {payload['name']}")
    for tracker in payload["trackers"]:
        print(f"tracker   {tracker}")
    return 0


def cmd_publish(args: argparse.Namespace) -> int:
    magnet = parse_magnet(args.magnet)
    registry = _require_address(args.registry, "ANNA_REGISTRY_ADDRESS", "registry")
    license_id = LICENSES[args.license]
    metadata_cid = with_md5(args.metadata_cid, args.md5) if args.md5 else args.metadata_cid
    if args.dry_run:
        if args.update:
            calldata = encode_call(
                "updateMetadata(bytes32,string,uint16)",
                magnet.infohash_hex,
                metadata_cid,
                license_id,
            )
            payload = {
                "registry": registry,
                "infohash": magnet.infohash_hex,
                "metadata_cid": metadata_cid,
                "license": args.license,
                "calldata": "0x" + calldata.hex(),
            }
        else:
            calldata = encode_call(
                "publish(bytes32,string,uint16,bytes32)",
                magnet.infohash_hex,
                metadata_cid,
                license_id,
                args.collection,
            )
            payload = {
                "registry": registry,
                "infohash": magnet.infohash_hex,
                "metadata_cid": metadata_cid,
                "license": args.license,
                "collection": args.collection,
                "calldata": "0x" + calldata.hex(),
            }
        print(json.dumps(payload, indent=2, sort_keys=True))
        return 0

    rpc = Rpc(args.rpc)
    anonymous = args.anonymous or not os.environ.get(args.key_env)
    if anonymous:
        from eth_account import Account

        ephemeral = Account.create()
        if args.fund:
            funder = load_key(args.key_env)
            send_value(rpc, funder, ephemeral.address, int(args.fund * 10**18))
        balance = int(rpc.call("eth_getBalance", [ephemeral.address, "latest"]), 16)
        if balance == 0:
            raise ChainError(
                f"ephemeral {ephemeral.address} has no funds; "
                f"fund it or pass --fund with a funded {args.key_env}"
            )
        key = "0x" + ephemeral.key.hex()
        out = Path(args.anon_key_out or f"anna-ephemeral-{ephemeral.address}.json")
        _write_secret(
            out,
            json.dumps(
                {
                    "address": ephemeral.address,
                    "private_key": key,
                    "created_at": int(time.time()),
                    "warning": "secret key, keep offline",
                },
                indent=2,
            )
            + "\n",
        )
        print(f"anonymous submitter {ephemeral.address} (key saved to {out})", file=sys.stderr)
    else:
        key = load_key(args.key_env)
    if args.sign_only:
        if args.update:
            raw = sign_call(
                rpc,
                key,
                registry,
                "updateMetadata(bytes32,string,uint16)",
                magnet.infohash_hex,
                metadata_cid,
                license_id,
            )
        else:
            raw = sign_call(
                rpc,
                key,
                registry,
                "publish(bytes32,string,uint16,bytes32)",
                magnet.infohash_hex,
                metadata_cid,
                license_id,
                args.collection,
            )
        print(json.dumps({"raw_tx": raw}, indent=2, sort_keys=True))
        return 0
    if args.update:
        tx = send_call(
            rpc,
            key,
            registry,
            "updateMetadata(bytes32,string,uint16)",
            magnet.infohash_hex,
            metadata_cid,
            license_id,
        )
    else:
        tx = send_call(
            rpc,
            key,
            registry,
            "publish(bytes32,string,uint16,bytes32)",
            magnet.infohash_hex,
            metadata_cid,
            license_id,
            args.collection,
        )
    print(tx)
    return 0


def _load_checkpoint(path: str, registry: str | None, collections: str | None) -> dict | None:
    checkpoint = json.loads(Path(path).read_text())
    if not isinstance(checkpoint, dict) or checkpoint.get("v") != 1:
        raise ValueError(f"{path} has an unsupported checkpoint format")
    if checkpoint.get("registry") != registry or checkpoint.get("collections") != collections:
        raise ValueError(f"{path} belongs to different contracts")
    if not isinstance(checkpoint.get("next_block"), int):
        raise ValueError(f"{path} has no next_block")
    return checkpoint


def cmd_index(args: argparse.Namespace) -> int:
    addresses = []
    if args.registry:
        addresses.append((args.registry, decode_registry_log))
    if args.collections:
        addresses.append((args.collections, decode_collections_log))
    if not addresses:
        raise ValueError("need --registry and/or --collections")
    rpc = Rpc(args.rpc)
    to_block = args.to_block if args.to_block is not None else rpc.block_number()
    from_block = args.from_block if args.from_block is not None else 0
    checkpoint = None
    if args.checkpoint and args.from_block is None and Path(args.checkpoint).exists():
        checkpoint = _load_checkpoint(args.checkpoint, args.registry, args.collections)
        from_block = max(from_block, checkpoint["next_block"])
    if from_block > to_block:
        print(f"nothing to index: checkpoint is at block {from_block}", file=sys.stderr)
        return 0
    events = []
    step = clamp(args.step, 1, 100_000)
    for address, decoder in addresses:
        for start in range(from_block, to_block + 1, step):
            end = min(start + step - 1, to_block)
            for log in rpc.get_logs(address, [], start, end):
                event = decoder(log)
                if event:
                    events.append(event)
    events = dedupe_events(sorted(events, key=lambda item: (item["block"], item["log_index"])))
    index = merge_events(events)
    index.chain_id = rpc.chain_id()
    index.from_block = from_block
    index.to_block = to_block
    text = json.dumps(to_json(index), indent=2, sort_keys=True) + "\n"
    if args.checkpoint:
        Path(args.checkpoint).write_text(
            json.dumps(
                {
                    "v": 1,
                    "registry": args.registry,
                    "collections": args.collections,
                    "chain_id": index.chain_id,
                    "next_block": to_block + 1,
                },
                indent=2,
                sort_keys=True,
            )
            + "\n"
        )
    if args.out:
        Path(args.out).write_text(text)
        print(f"indexed {len(events)} events ({from_block}..{to_block}) -> {args.out}", file=sys.stderr)
    if args.print_index or not args.out:
        print(text, end="")
    return 0


def cmd_catalog_search(args: argparse.Namespace) -> int:
    records, total = fetch_catalog(
        args.query,
        offset=args.offset,
        limit=args.limit,
        dataset=args.dataset,
        config=args.config,
        split=args.split,
    )
    if args.json:
        payload = {
            "records": [record.to_dict() for record in records],
            "total": total,
            "offset": args.offset,
            "limit": args.limit,
            "dataset": args.dataset,
        }
        print(json.dumps(payload, indent=2, sort_keys=True))
        return 0
    for record in records:
        print(format_record(record))
    print(f"-- {len(records)} of {total}")
    return 0


def cmd_catalog_show(args: argparse.Namespace) -> int:
    records = lookup_md5(
        args.md5,
        dataset=args.dataset,
        config=args.config,
        split=args.split,
    )
    if args.json:
        print(json.dumps([record.to_dict() for record in records], indent=2, sort_keys=True))
        return 0
    if not records:
        print(f"anna: no catalog record for {args.md5}", file=sys.stderr)
        return 1
    print("\n\n".join(format_detail(record) for record in records))
    return 0


def cmd_catalog_locate(args: argparse.Namespace) -> int:
    records = lookup_md5(
        args.md5,
        dataset=args.dataset,
        config=args.config,
        split=args.split,
    )
    if not records:
        print(f"anna: no catalog record for {args.md5}", file=sys.stderr)
        return 1
    record = records[0]
    matches = locate_archive(record)
    torrent_matches = (
        lookup_torrent_offsets(record.md5, db_path=args.torrent_db) if record.md5 else []
    )
    if args.json:
        payload = {
            "record": record.to_dict(),
            "archive": [
                {
                    "ocaid": match.ocaid,
                    "item_url": match.item_url,
                    "file": match.file,
                    "url": match.url,
                    "size": match.size,
                    "private": match.private,
                    "exact": match.exact,
                }
                for match in matches
            ],
            "torrents": [
                {
                    "torrent": match.torrent,
                    "btih": match.btih,
                    "magnet": match.magnet,
                    "byte_start": match.byte_start,
                    "compressed": match.compressed,
                    "compress_size": match.compress_size,
                }
                for match in torrent_matches
            ],
        }
        print(json.dumps(payload, indent=2, sort_keys=True))
        return 0
    print(format_detail(record))
    print()
    for match in matches:
        state = "restricted" if match.private else "public"
        kind = "exact" if match.exact else "name"
        print(f"[{kind}/{state}] {match.url}")
        print(f"  item: {match.item_url}")
    print_torrent_matches(torrent_matches)
    if not matches and not torrent_matches:
        print("no archive.org copy found")
        print("try z-lib / libgen mirrors with the title, author or isbn13 above")
        if not args.torrent_db and not offsets_index_path().exists():
            if torrents_json_path().exists():
                print("tip: anna catalog torrents index <offsets.jsonl>")
            else:
                print("tip: anna catalog torrents sync && anna catalog torrents index <offsets.jsonl>")
    return 0


def cmd_broadcast(args: argparse.Namespace) -> int:
    raw = args.raw_tx if args.raw_tx.startswith("0x") else "0x" + args.raw_tx
    tx_hash = broadcast_raw(
        Rpc(args.rpc),
        raw,
        confirm=not args.no_confirm,
        confirmations=args.confirmations,
        finalized=args.finalized,
    )
    print(tx_hash)
    return 0


def cmd_doctor(args: argparse.Namespace) -> int:
    rpc_url = args.rpc or os.environ.get("ANNA_RPC_URL")
    checks = run_checks(rpc_url, Rpc)
    if args.json:
        print(
            json.dumps(
                [{"name": item.name, "status": item.status, "detail": item.detail} for item in checks],
                indent=2,
                sort_keys=True,
            )
        )
    else:
        for item in checks:
            print(f"{item.status:4} {item.name}: {item.detail}")
    return 1 if any(item.status == "fail" for item in checks) else 0


def cmd_node_init(args: argparse.Namespace) -> int:
    directory = Path(args.dir) if args.dir else default_dir()
    quota = parse_size(args.quota)
    identity = init_node(directory, quota, force=args.force)
    print(
        json.dumps(
            {
                "dir": str(directory),
                "node_id": identity.node_id,
                "quota": format_size(quota),
                "quota_bytes": quota,
            },
            indent=2,
            sort_keys=True,
        )
    )
    return 0


def cmd_node_assign(args: argparse.Namespace) -> int:
    directory = Path(args.dir) if args.dir else default_dir()
    identity = load_identity(directory)
    quota = parse_size(args.quota) if args.quota else identity.quota_bytes
    nodes = load_nodes(args.nodes) if args.nodes else [NodeSpec(identity.node_id, identity.quota_bytes)]
    if all(item.node_id != identity.node_id for item in nodes):
        raise NodeError("local node id is not present in --nodes")
    replication = max(1, args.replication)
    universe = load_universe(args.torrents, limit=args.max_torrents)
    assignments = plan(universe, nodes, replication=replication)
    selected, used = fill(assignments, identity.node_id, quota)
    path = write_manifest(
        directory,
        identity,
        selected,
        used,
        nodes=nodes,
        replication=replication,
        source=args.torrents or str(torrents_json_path()),
    )
    if args.json:
        print(json.dumps(load_manifest(directory), indent=2, sort_keys=True))
        return 0
    print(f"node        {identity.node_id[:16]}...")
    print(f"quota       {format_size(quota)}")
    print(f"assigned    {len(selected)} torrents, {format_size(used)}")
    print(f"replication {replication} of {len(nodes)} nodes")
    print(f"manifest    {path}")
    for item in selected[: max(0, args.limit)]:
        seeders = "?" if item.seeders is None else str(item.seeders)
        print(f"  {item.btih}  {item.name}  {format_size(item.data_size)}  seeders={seeders}")
    return 0


def cmd_completions(args: argparse.Namespace) -> int:
    from .completions import bash_completion, zsh_completion

    script = bash_completion(build_parser()) if args.shell == "bash" else zsh_completion(build_parser())
    print(script, end="")
    return 0


def cmd_node_run(args: argparse.Namespace) -> int:
    from .node import run_node

    run_node(args.dir, args.host, args.port, args.storage)
    return 0


def cmd_node_status(args: argparse.Namespace) -> int:
    directory = Path(args.dir) if args.dir else default_dir()
    identity = load_identity(directory)
    manifest = load_manifest(directory)
    if args.json:
        payload = {
            "node_id": identity.node_id,
            "quota_bytes": identity.quota_bytes,
            "manifest": manifest,
        }
        print(json.dumps(payload, indent=2, sort_keys=True))
        return 0
    print(f"node     {identity.node_id}")
    print(f"quota    {format_size(identity.quota_bytes)}")
    if manifest:
        count = len(manifest.get("assignment") or [])
        used = int(manifest.get("used_bytes") or 0)
        print(f"assigned {count} torrents, {format_size(used)}")
        print(f"manifest v{manifest.get('v')} generated {manifest.get('generated_at')}")
    else:
        print("manifest none (run anna node assign)")
    return 0


def cmd_catalog_extract(args: argparse.Namespace) -> int:
    records = lookup_md5(
        args.md5,
        dataset=args.dataset,
        config=args.config,
        split=args.split,
    )
    if not records:
        print(f"anna: no catalog record for {args.md5}", file=sys.stderr)
        return 1
    record = records[0]
    matches = lookup_torrent_offsets(record.md5, db_path=args.torrent_db)
    if not matches:
        raise TorrentsError(
            "no torrent offsets for this md5 (run anna catalog torrents index)"
        )
    out = Path(args.out)
    if out.exists() and not args.force:
        raise ValueError(f"{out} exists (use --force)")
    result = extract_verified(
        Path(args.container), matches, record.md5, record.filesize, out
    )
    print(
        f"verified {record.md5} -> {out} "
        f"({result.size} bytes, {result.match.torrent} @ {result.match.byte_start})"
    )
    return 0


def cmd_catalog_torrents_sync(args: argparse.Namespace) -> int:
    path = sync_torrents(url=args.url or TORRENTS_JSON_URL, out=args.out)
    torrents = load_torrents(path)
    print(f"synced {len(torrents)} torrents -> {path}")
    return 0


def cmd_catalog_torrents_index(args: argparse.Namespace) -> int:
    def progress(count: int) -> None:
        print(f"indexed {count} records", file=sys.stderr)

    total = build_torrents_index(
        Path(args.file),
        Path(args.db) if args.db else None,
        force=args.force,
        progress=progress,
    )
    target = args.db or offsets_index_path()
    print(f"indexed {total} offset records -> {target}")
    return 0


def cmd_keys_generate(args: argparse.Namespace) -> int:
    out = Path(args.out)
    if out.exists() and not args.force:
        raise ValueError(f"{out} exists (use --force)")
    identity = generate_identity()
    _write_secret(out, json.dumps(identity, indent=2) + "\n")
    print(json.dumps({"identity": str(out), "public_key": identity["public_key"]}, indent=2))
    return 0


def cmd_encrypt(args: argparse.Namespace) -> int:
    if Path(args.recipient).exists():
        public_key = public_key_of(json.loads(Path(args.recipient).read_text()))
    else:
        public_key = b64d(args.recipient)
    envelope = encrypt(Path(args.input).read_bytes(), [public_key])
    Path(args.out).write_bytes(pack_envelope(envelope))
    print(f"encrypted {args.input} -> {args.out} ({len(envelope['recipients'])} recipient)")
    return 0


def cmd_decrypt(args: argparse.Namespace) -> int:
    identity = json.loads(Path(args.identity).read_text())
    envelope = unpack_envelope(Path(args.input).read_bytes())
    Path(args.out).write_bytes(decrypt(envelope, secret_key_of(identity)))
    print(f"decrypted {args.input} -> {args.out}")
    return 0


def cmd_decrypt_cap(args: argparse.Namespace) -> int:
    try:
        result = decrypt_share(Path(args.input), Path(args.out), key_from_b64url(args.key), keep_blobs=args.keep_blobs)
    except Ann1Error as error:
        print(f"error: {error}", file=sys.stderr)
        return 1
    for path in result["files"]:
        print(path)
    print(f"decrypted {len(result['files'])} file(s) -> {result['root']}")
    return 0


def cmd_ipfs_add(args: argparse.Namespace) -> int:
    apis = args.api or [os.environ.get("IPFS_API_URL", "http://127.0.0.1:5001")]
    print(add_to_apis(apis, args.file))
    return 0


def cmd_ipfs_cat(args: argparse.Namespace) -> int:
    apis = args.api or [os.environ.get("IPFS_API_URL", "http://127.0.0.1:5001")]
    data = cat_from_apis(apis, args.cid)
    if args.out:
        Path(args.out).write_bytes(data)
        print(f"{len(data)} bytes -> {args.out}", file=sys.stderr)
    else:
        sys.stdout.buffer.write(data)
    return 0


def cmd_torrent_create(args: argparse.Namespace) -> int:
    for tracker in args.tracker:
        if is_local_url(tracker):
            print(
                f"warning: tracker {tracker} is not reachable from other machines; "
                "use a public wss:// URL when sharing",
                file=sys.stderr,
            )
    if not args.tracker:
        print(
            "note: no tracker; desktop clients can use DHT, browser peers need a WebSocket tracker",
            file=sys.stderr,
        )
    created = create_torrent(
        args.path,
        trackers=args.tracker,
        piece_length=args.piece_length,
        private=args.private,
    )
    if args.out:
        Path(args.out).write_bytes(created.torrent)
    if args.magnet_out:
        Path(args.magnet_out).write_text(created.magnet + "\n")
    payload = {
        "name": created.name,
        "info_hash": "0x" + created.info_hash.hex(),
        "magnet": created.magnet,
        "piece_length": created.piece_length,
        "total_length": created.total_length,
        "files": [{"path": "/".join(file.path), "length": file.length} for file in created.files],
    }
    if args.json:
        print(json.dumps(payload, indent=2, sort_keys=True))
        return 0
    print(created.magnet)
    print(f"info_hash    {payload['info_hash']}", file=sys.stderr)
    print(f"files        {len(created.files)}", file=sys.stderr)
    print(f"total length {created.total_length} bytes", file=sys.stderr)
    if args.out:
        print(f"torrent      {args.out}", file=sys.stderr)
    if args.magnet_out:
        print(f"magnet       {args.magnet_out}", file=sys.stderr)
    return 0


def cmd_seed(args: argparse.Namespace) -> int:
    magnet, torrent_bytes = create_libtorrent_torrent(args.file, args.tracker, args.webseed)
    if args.torrent_out:
        Path(args.torrent_out).write_bytes(torrent_bytes)
    if args.out:
        Path(args.out).write_text(magnet + "\n")
    print(magnet)
    if not args.no_seed:
        seed_forever(torrent_bytes, str(Path(args.file).resolve().parent))
    return 0


def _submit(args, rpc, key, address, fn, *params) -> int:
    if getattr(args, "sign_only", False):
        raw = sign_call(rpc, key, address, fn, *params)
        print(json.dumps({"raw_tx": raw}, indent=2, sort_keys=True))
        return 0
    print(send_call(rpc, key, address, fn, *params))
    return 0


def cmd_collections_create(args: argparse.Namespace) -> int:
    rpc = Rpc(args.rpc)
    collections = _require_address(args.collections, "ANNA_COLLECTIONS_ADDRESS", "collections")
    key = load_key(args.key_env)
    creator = address_of(key)
    nonce = call_uint(rpc, collections, "nonces(address)", creator)
    predicted = "0x" + keccak256(
        encode_abi(["address", "uint256", "uint256", "address"], [creator, nonce, rpc.chain_id(), collections])
    ).hex()
    if args.sign_only:
        raw = sign_call(rpc, key, collections, "createCollection(string,string)", args.name, args.metadata_cid)
        print(json.dumps({"collection_id": predicted, "raw_tx": raw}, indent=2))
        return 0
    tx = send_call(rpc, key, collections, "createCollection(string,string)", args.name, args.metadata_cid)
    print(json.dumps({"collection_id": predicted, "tx": tx}, indent=2))
    return 0


def cmd_collections_grant(args: argparse.Namespace) -> int:
    rpc = Rpc(args.rpc)
    collections = _require_address(args.collections, "ANNA_COLLECTIONS_ADDRESS", "collections")
    key = load_key(args.key_env)
    return _submit(
        args, rpc, key, collections,
        "setRole(bytes32,address,uint8)", args.collection, args.member, ROLES[args.role],
    )


def cmd_collections_archive(args: argparse.Namespace) -> int:
    rpc = Rpc(args.rpc)
    collections = _require_address(args.collections, "ANNA_COLLECTIONS_ADDRESS", "collections")
    key = load_key(args.key_env)
    return _submit(args, rpc, key, collections, "archiveCollection(bytes32)", args.collection)


def cmd_moderate_withdraw(args: argparse.Namespace) -> int:
    rpc = Rpc(args.rpc)
    registry = _require_address(args.registry, "ANNA_REGISTRY_ADDRESS", "registry")
    key = load_key(args.key_env)
    return _submit(args, rpc, key, registry, "withdraw(bytes32)", args.infohash)


def cmd_moderate_restore(args: argparse.Namespace) -> int:
    rpc = Rpc(args.rpc)
    registry = _require_address(args.registry, "ANNA_REGISTRY_ADDRESS", "registry")
    key = load_key(args.key_env)
    return _submit(args, rpc, key, registry, "restore(bytes32)", args.infohash)


def build_parser() -> argparse.ArgumentParser:
    parser = argparse.ArgumentParser(prog="anna", description="P2P file collaboration CLI")
    parser.add_argument("--version", action="version", version=__version__)
    sub = parser.add_subparsers(dest="command", required=True)
    settings = load_config()
    default_rpc = os.environ.get("ANNA_RPC_URL") or settings.rpc or DEFAULT_RPC
    default_registry = os.environ.get("ANNA_REGISTRY_ADDRESS") or settings.registry
    default_collections = os.environ.get("ANNA_COLLECTIONS_ADDRESS") or settings.collections

    broadcast = sub.add_parser("broadcast", help="send a signed raw transaction")
    broadcast.add_argument("--raw-tx", required=True)
    broadcast.add_argument("--rpc", default=default_rpc)
    broadcast.add_argument("--no-confirm", action="store_true")
    broadcast.add_argument("--confirmations", type=int, default=1)
    broadcast.add_argument("--finalized", action="store_true")
    broadcast.set_defaults(func=cmd_broadcast)

    doctor = sub.add_parser("doctor", help="check optional dependencies, permissions and rpc")
    doctor.add_argument("--rpc", default=None)
    doctor.add_argument("--json", action="store_true")
    doctor.set_defaults(func=cmd_doctor)

    magnet = sub.add_parser("magnet", help="parse a magnet URI")
    magnet.add_argument("uri")
    magnet.add_argument("--json", action="store_true")
    magnet.set_defaults(func=cmd_magnet)

    publish = sub.add_parser("publish", help="publish a magnet in the on-chain registry")
    publish.add_argument("magnet")
    publish.add_argument("--metadata-cid", required=True)
    publish.add_argument("--md5", help="catalog md5 to embed in the metadata URI fragment")
    publish.add_argument("--license", choices=sorted(LICENSES), default="unknown")
    publish.add_argument("--collection", default=ZERO_COLLECTION)
    publish.add_argument("--update", action="store_true", help="update an existing entry instead of registering")
    publish.add_argument("--registry", default=default_registry)
    publish.add_argument("--rpc", default=default_rpc)
    publish.add_argument("--key-env", default="ANNA_PRIVATE_KEY")
    publish.add_argument("--anonymous", action="store_true")
    publish.add_argument("--fund", type=float, default=0.0)
    publish.add_argument("--anon-key-out")
    publish.add_argument("--dry-run", action="store_true")
    publish.add_argument("--sign-only", action="store_true", help="print the signed raw transaction")
    publish.set_defaults(func=cmd_publish)

    index = sub.add_parser("index", help="rebuild the index from chain events")
    index.add_argument("--registry", default=default_registry)
    index.add_argument("--collections", default=default_collections)
    index.add_argument("--rpc", default=default_rpc)
    index.add_argument("--from-block", type=int, default=None)
    index.add_argument("--to-block", type=int)
    index.add_argument("--step", type=int, default=10_000)
    index.add_argument("--out")
    index.add_argument("--checkpoint", help="resume from and update a JSON checkpoint")
    index.add_argument("--print", dest="print_index", action="store_true")
    index.set_defaults(func=cmd_index)

    catalog = sub.add_parser("catalog", help="search the public book catalog remotely")
    catalog_sub = catalog.add_subparsers(dest="catalog_command", required=True)
    catalog_search = catalog_sub.add_parser("search", help="search titles, authors, publishers")
    catalog_search.add_argument("query", nargs="?", default="")
    catalog_search.add_argument("--limit", type=int, default=10)
    catalog_search.add_argument("--offset", type=int, default=0)
    catalog_search.add_argument("--dataset", default=DEFAULT_DATASET)
    catalog_search.add_argument("--config", default=DEFAULT_CONFIG)
    catalog_search.add_argument("--split", default=DEFAULT_SPLIT)
    catalog_search.add_argument("--json", action="store_true")
    catalog_search.set_defaults(func=cmd_catalog_search)
    catalog_show = catalog_sub.add_parser("show", help="look up a record by md5")
    catalog_show.add_argument("md5")
    catalog_show.add_argument("--dataset", default=DEFAULT_DATASET)
    catalog_show.add_argument("--config", default=DEFAULT_CONFIG)
    catalog_show.add_argument("--split", default=DEFAULT_SPLIT)
    catalog_show.add_argument("--json", action="store_true")
    catalog_show.set_defaults(func=cmd_catalog_show)
    catalog_locate = catalog_sub.add_parser("locate", help="find a record's file on archive.org")
    catalog_locate.add_argument("md5")
    catalog_locate.add_argument("--dataset", default=DEFAULT_DATASET)
    catalog_locate.add_argument("--config", default=DEFAULT_CONFIG)
    catalog_locate.add_argument("--split", default=DEFAULT_SPLIT)
    catalog_locate.add_argument("--json", action="store_true")
    catalog_locate.add_argument("--torrent-db", help="sqlite index built by catalog torrents index")
    catalog_locate.set_defaults(func=cmd_catalog_locate)
    catalog_extract = catalog_sub.add_parser(
        "extract", help="extract and verify a file from a container torrent"
    )
    catalog_extract.add_argument("md5")
    catalog_extract.add_argument("--from", dest="container", required=True)
    catalog_extract.add_argument("--out", required=True)
    catalog_extract.add_argument("--torrent-db", default=None)
    catalog_extract.add_argument("--dataset", default=DEFAULT_DATASET)
    catalog_extract.add_argument("--config", default=DEFAULT_CONFIG)
    catalog_extract.add_argument("--split", default=DEFAULT_SPLIT)
    catalog_extract.add_argument("--force", action="store_true")
    catalog_extract.set_defaults(func=cmd_catalog_extract)
    catalog_torrents = catalog_sub.add_parser("torrents", help="manage the remote torrent index")
    torrents_sub = catalog_torrents.add_subparsers(dest="torrents_command", required=True)
    torrents_sync = torrents_sub.add_parser("sync", help="download Anna's Archive torrent list")
    torrents_sync.add_argument("--url", default=None)
    torrents_sync.add_argument("--out", default=None)
    torrents_sync.set_defaults(func=cmd_catalog_torrents_sync)
    torrents_index = torrents_sub.add_parser("index", help="index torrents_byteoffsets_records jsonl")
    torrents_index.add_argument("file")
    torrents_index.add_argument("--db", default=None)
    torrents_index.add_argument("--force", action="store_true")
    torrents_index.set_defaults(func=cmd_catalog_torrents_index)

    keys = sub.add_parser("keys", help="manage ML-KEM identities")
    keys_sub = keys.add_subparsers(dest="keys_command", required=True)
    keys_generate = keys_sub.add_parser("generate")
    keys_generate.add_argument("--out", default="anna-identity.json")
    keys_generate.add_argument("--force", action="store_true")
    keys_generate.set_defaults(func=cmd_keys_generate)

    encrypt_parser = sub.add_parser("encrypt", help="encrypt a file to ML-KEM recipients")
    encrypt_parser.add_argument("--recipient", required=True, help="base64 public key or identity JSON")
    encrypt_parser.add_argument("--in", dest="input", required=True)
    encrypt_parser.add_argument("--out", required=True)
    encrypt_parser.set_defaults(func=cmd_encrypt)

    decrypt_parser = sub.add_parser("decrypt", help="decrypt an anna envelope")
    decrypt_parser.add_argument("--identity", required=True)
    decrypt_parser.add_argument("--in", dest="input", required=True)
    decrypt_parser.add_argument("--out", required=True)
    decrypt_parser.set_defaults(func=cmd_decrypt)

    decrypt_cap = sub.add_parser("decrypt-cap", help="decrypt ANN1 capability blobs downloaded by any client")
    decrypt_cap.add_argument("--key", required=True, help="capability key (base64url, from magnet#k=)")
    decrypt_cap.add_argument("--in", dest="input", required=True, help="directory with m.anna and the blobs")
    decrypt_cap.add_argument("--out", required=True)
    decrypt_cap.add_argument("--keep-blobs", action="store_true")
    decrypt_cap.set_defaults(func=cmd_decrypt_cap)

    ipfs = sub.add_parser("ipfs", help="IPFS helpers")
    ipfs_sub = ipfs.add_subparsers(dest="ipfs_command", required=True)
    ipfs_add = ipfs_sub.add_parser("add")
    ipfs_add.add_argument("file")
    ipfs_add.add_argument("--api", action="append")
    ipfs_add.add_argument("--no-verify", action="store_true")
    ipfs_add.set_defaults(func=cmd_ipfs_add)
    ipfs_cat = ipfs_sub.add_parser("cat")
    ipfs_cat.add_argument("cid")
    ipfs_cat.add_argument("--out")
    ipfs_cat.add_argument("--api", action="append")
    ipfs_cat.set_defaults(func=cmd_ipfs_cat)

    torrent = sub.add_parser("torrent", help="create .torrent files and magnet links")
    torrent_sub = torrent.add_subparsers(dest="torrent_command", required=True)
    torrent_create = torrent_sub.add_parser("create", help="share a file or folder")
    torrent_create.add_argument("path")
    torrent_create.add_argument("--tracker", action="append", default=[])
    torrent_create.add_argument("--piece-length", type=int)
    torrent_create.add_argument("--private", action="store_true")
    torrent_create.add_argument("--out")
    torrent_create.add_argument("--magnet-out")
    torrent_create.add_argument("--json", action="store_true")
    torrent_create.set_defaults(func=cmd_torrent_create)

    seed = sub.add_parser("seed", help="create a torrent v2 and seed it (needs libtorrent)")
    seed.add_argument("file")
    seed.add_argument("--tracker", action="append", default=[])
    seed.add_argument("--webseed", action="append", default=[])
    seed.add_argument("--out")
    seed.add_argument("--torrent-out")
    seed.add_argument("--no-seed", action="store_true")
    seed.set_defaults(func=cmd_seed)

    collections = sub.add_parser("collections", help="manage collections")
    collections_sub = collections.add_subparsers(dest="collections_command", required=True)

    create = collections_sub.add_parser("create")
    create.add_argument("--name", required=True)
    create.add_argument("--metadata-cid", required=True)
    create.add_argument("--collections", default=default_collections)
    create.add_argument("--rpc", default=default_rpc)
    create.add_argument("--key-env", default="ANNA_PRIVATE_KEY")
    create.add_argument("--sign-only", action="store_true")
    create.set_defaults(func=cmd_collections_create)

    grant = collections_sub.add_parser("grant")
    grant.add_argument("collection")
    grant.add_argument("member")
    grant.add_argument("role", choices=sorted(ROLES))
    grant.add_argument("--collections", default=default_collections)
    grant.add_argument("--rpc", default=default_rpc)
    grant.add_argument("--key-env", default="ANNA_PRIVATE_KEY")
    grant.add_argument("--sign-only", action="store_true")
    grant.set_defaults(func=cmd_collections_grant)

    archive = collections_sub.add_parser("archive")
    archive.add_argument("collection")
    archive.add_argument("--collections", default=default_collections)
    archive.add_argument("--rpc", default=default_rpc)
    archive.add_argument("--key-env", default="ANNA_PRIVATE_KEY")
    archive.add_argument("--sign-only", action="store_true")
    archive.set_defaults(func=cmd_collections_archive)

    node = sub.add_parser("node", help="plan quota-based storage without a coordinator")
    node_sub = node.add_subparsers(dest="node_command", required=True)
    node_init = node_sub.add_parser("init", help="create the node identity and quota")
    node_init.add_argument("--quota", required=True, help="e.g. 200GB, 500GiB, 2TB")
    node_init.add_argument("--dir", default=None)
    node_init.add_argument("--force", action="store_true")
    node_init.set_defaults(func=cmd_node_init)
    node_assign = node_sub.add_parser("assign", help="plan which torrents this node keeps")
    node_assign.add_argument("--dir", default=None)
    node_assign.add_argument("--torrents", default=None, help="torrents json(.gz) from catalog torrents sync")
    node_assign.add_argument("--nodes", default=None, help="json list of {node_id, weight}")
    node_assign.add_argument("--replication", type=int, default=DEFAULT_REPLICATION)
    node_assign.add_argument("--quota", default=None, help="override the stored quota")
    node_assign.add_argument("--max-torrents", type=int, default=MAX_TORRENTS)
    node_assign.add_argument("--limit", type=int, default=20)
    node_assign.add_argument("--json", action="store_true")
    node_assign.set_defaults(func=cmd_node_assign)
    node_status = node_sub.add_parser("status", help="show identity, quota and manifest")
    node_status.add_argument("--dir", default=None)
    node_status.add_argument("--json", action="store_true")
    node_status.set_defaults(func=cmd_node_status)

    node_run = node_sub.add_parser("run", help="serve this node's files over HTTP")
    node_run.add_argument("--dir", default=None)
    node_run.add_argument("--host", default="127.0.0.1")
    node_run.add_argument("--port", type=int, default=8080)
    node_run.add_argument("--storage", default=None)
    node_run.set_defaults(func=cmd_node_run)

    completions = sub.add_parser("completions", help="print shell completions")
    completions.add_argument("shell", choices=["bash", "zsh"])
    completions.set_defaults(func=cmd_completions)

    moderate = sub.add_parser("moderate", help="moderate registry entries")
    moderate_sub = moderate.add_subparsers(dest="moderate_command", required=True)
    for name, handler, help_text in (
        ("withdraw", cmd_moderate_withdraw, "delist an entry from the index"),
        ("restore", cmd_moderate_restore, "restore a withdrawn entry"),
    ):
        item = moderate_sub.add_parser(name, help=help_text)
        item.add_argument("infohash")
        item.add_argument("--registry", default=default_registry)
        item.add_argument("--rpc", default=default_rpc)
        item.add_argument("--key-env", default="ANNA_PRIVATE_KEY")
        item.add_argument("--sign-only", action="store_true")
        item.set_defaults(func=handler)

    return parser


def main(argv: list[str] | None = None) -> int:
    parser = build_parser()
    args = parser.parse_args(argv)
    try:
        return args.func(args) or 0
    except CryptoUnavailable as exc:
        print(f"anna: {exc}", file=sys.stderr)
        return EXIT_CRYPTO
    except ChainError as exc:
        print(f"anna: {exc}", file=sys.stderr)
        return EXIT_CHAIN
    except (RpcError, CatalogError, TorrentsError, IpfsError) as exc:
        print(f"anna: {exc}", file=sys.stderr)
        return EXIT_NETWORK
    except (
        MagnetError,
        SeedUnavailable,
        NodeError,
        ValueError,
        FileNotFoundError,
        json.JSONDecodeError,
    ) as exc:
        print(f"anna: {exc}", file=sys.stderr)
        return EXIT_USAGE


if __name__ == "__main__":
    raise SystemExit(main())
