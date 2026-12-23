# Architecture

## Components

1. **Content layer**: BitTorrent v2 (SHA-256 merkle) or WebTorrent for browser
   transfers. A magnet URI / infohash is the universal content id. The public DHT
   and WebRTC trackers provide discovery; the gateway's Durable Object tracker is
   an optional signaling relay.
2. **Registry**: `Registry.sol` on an L2. An entry is
   `{infohash, metadataCID, submitter, timestamp, license, collectionId, withdrawn}`.
   Full metadata lives off-chain (IPFS/Arweave), addressed by CID. Events are the
   source of truth; any indexer can replay them. The registry infohash is always
   32 bytes: v2 magnets use the SHA-256 multihash digest directly, and v1 magnets
   are left-padded with 12 zero bytes (so a v1 SHA-1 is `0x` + 24 zeros + 40 hex).
3. **Collections**: `Collections.sol` stores workspaces `{id, creator, name,
   metadataCID, createdAt, archived}` and per-member roles. Creation can be
   signed (EIP-712) for relayers.
4. **Gateway**: stateless Cloudflare Worker. Reads contracts through viem,
   caches public results in KV (or isolate memory), serves a strict-CSP search UI,
   resolves ENS, and hosts the tracker Durable Object. It holds no keys and has
   no accounts.
5. **Indexer**: cron Worker that walks logs in block windows, decodes events,
   dedupes, computes reputation and stores a JSON index in KV with a resumable
   cursor. The Python CLI implements the same reconstruction locally.
6. **Frontend**: React SPA. WebTorrent seeds/downloads directly between browsers;
   viem talks to the wallet for writes; ML-KEM identities and envelopes are handled
   in the browser.
7. **CLI**: Python tool for publishing, indexing, encryption, seeding and
   moderation. It speaks minimal JSON-RPC itself and signs transactions with
   `eth-account`; keys come from the environment, never argv.
8. **Catalog**: optional, remote book index. The gateway proxies the public
   Hugging Face datasets-server API behind `/api/catalog` with KV caching, the web
   UI searches it, and the CLI queries it directly. Nothing is mirrored: rows are
   fetched on demand from the published parquet index. Registry entries published
   with `#md5=<md5>` in their metadata URI are joined back to catalog rows, so a
   metadata index maps to seedable magnets.
9. **Node planner**: quota-based, coordinator-free storage assignment. Weighted
   rendezvous hashing over the torrent list decides replicas, then each node fills
   its declared quota rarest-first and writes a local manifest. No data is moved
   by the planner itself.

## Data flow: publish

```
file ──(optional ML-KEM encrypt)──▶ .anna envelope ──▶ WebTorrent seed ──▶ magnet/infohash
                                                                              │
metadata ──(optional encrypt)──▶ IPFS/Arweave ──▶ CID                          │
                                                   │                          │
                                                   ▼                          ▼
                                  wallet/CLI ──▶ Registry.publish(infohash, CID, license, collection)
                                                   │
                                                   ▼
                                       Published event ──▶ indexers/gateways
```

## Data flow: discover + download

```
gateway /api/entries ──▶ EntryView[] ──▶ UI builds magnet ──▶ WebTorrent.add
                                                                    │
                                              tracker DO relays WebRTC offers/answers
                                                                    │
                                                              peers exchange pieces
                                                                    │
                                                    verify SHA-256/SHA-1 piece hashes
                                                                    │
                                              optional .anna decrypt with local ML-KEM key
```

## Registry API

| Function | Purpose |
| --- | --- |
| `publish(bytes32 infohash, string metadataCID, uint16 license, bytes32 collectionId)` | add an entry, rejects duplicates and zero values |
| `updateMetadata(bytes32, string, uint16)` | submitter, moderator or owner |
| `withdraw(bytes32)` / `restore(bytes32)` | moderation delisting and appeal |
| `setModerator(address, bool)` / `transferOwnership(address)` | owner administration |
| `entryCount()`, `infohashes(offset, limit)`, `entryAt(i)`, `getEntry(hash)`, `isPublished(hash)` | indexer reads |

`infohashes` reverts with `OutOfRange` when `offset > total` and returns an empty
page when `offset == total`.

## Collections API

| Function | Purpose |
| --- | --- |
| `createCollection(string, string)` | create with the caller as owner |
| `createCollectionSigned(string, string, uint256 nonce, uint256 deadline, bytes sig)` | EIP-712 intent, relayable |
| `setRole(bytes32, address, Role)` | owner-only role grants |
| `updateCollection(bytes32, string, string)` | editor or owner |
| `archiveCollection(bytes32)` | owner; freezes changes |
| `getCollection`, `roleOf`, `membersOf`, `collectionAt`, `nonces`, `hashCollection`, `domainSeparator` | reads and signing helpers |

Roles are `None=0, Viewer=1, Editor=2, Owner=3`. The last owner cannot be demoted.

## Event schema

Registry: `Published`, `MetadataUpdated`, `Withdrawn`, `Restored`,
`ModeratorChanged`, `OwnershipTransferred`.
Collections: `CollectionCreated`, `CollectionUpdated`, `MemberChanged`,
`CollectionArchived`.

Indexers sort by `(blockNumber, logIndex)` and fold events:

- `Published` creates the entry (duplicate infohash is ignored and counted).
- `MetadataUpdated` replaces CID/license and increments `updates`.
- `Withdrawn`/`Restored` toggle the `withdrawn` flag.
- `CollectionCreated` creates the workspace with the creator as owner.
- `MemberChanged` sets or removes (role 0) a member.
- `CollectionArchived` freezes the workspace.

## Index document

`indexer/` and `cli/` both emit a versioned JSON document with chain id, block
range, counters (`eventCount`, `duplicates`, `ignored`), sorted entries,
collections with members, and per-submitter reputation
(`published`, `withdrawn`, `collectionsCreated`). The gateway can serve chain
reads directly or consume such a document.

## E2E envelope format

`.anna` files use a versioned container: `ANNA` magic, version, kem id, suite id,
flags, a big-endian u32 body length, then the JSON envelope. Readers accept both
the container and legacy bare-JSON envelopes, so old files keep decrypting.

```
{
  "v": 1,
  "alg": "ML-KEM-768+HKDF-SHA256+AES-256-GCM",
  "recipients": [{ "kem_ct": b64, "nonce": b64, "data": b64 }],
  "payload": { "nonce": b64, "data": b64 }
}
```

- Each recipient: `(shared, kem_ct) = ML-KEM-768.encaps(pk)`,
  `wrap_key = HKDF-SHA256(shared, salt=kem_ct, info="anna-e2e-v1")`,
  `data = AES-256-GCM(wrap_key, nonce, content_key, aad=kem_ct)`.
- Payload: `AES-256-GCM(content_key, nonce, plaintext, aad)` where
  `aad = "anna-e2e-v1|<alg>|<kem_ct>:<nonce>:<data>|..."` binds the recipient list.

Python (`kyber-py` + `cryptography`) and TypeScript (`@noble/post-quantum` +
WebCrypto) implementations interoperate; `scripts/interop_crypto.sh` proves it in
both directions.

## Tracker protocol

The Durable Object speaks the WebTorrent WebSocket announce protocol:

- `announce` with `offers[]`: the tracker relays each offer to another peer in
  the same swarm (by `info_hash`) and replies with peer counts.
- `announce` with `answer` + `to_peer_id`: relayed back to the offering peer.

Peers are isolated per info hash, self-relay is excluded, messages are validated
and capped (128 KiB, 10 peers, 64 KiB SDP), and a room is capped at 1000 sockets.
A single lobby DO keeps magnet construction simple; sharding by info hash is the
scaling path.

## Deploy topology

- Static frontend: Cloudflare Pages, IPFS, Arweave.
- Gateway/indexer: Workers with KV and Durable Objects; gateway names rotate
  (`anna-gateway-<slot>`) and ENS `anna.gateway` points at the current one.
- Contracts: Base Sepolia for development, Base mainnet for production.
