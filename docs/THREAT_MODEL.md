# Threat model

## Security goals

1. **Integrity**: content matches its infohash; index data matches chain events.
2. **Confidentiality**: metadata and files stay private unless the publisher
   chooses to make them public; the chain only stores commitments.
3. **Availability**: no single gateway, tracker or indexer is required; all can
   be redeployed or rebuilt.
4. **Anonymity by default**: no accounts, cookies, telemetry or mandatory
   identity; publishing works from an ephemeral address.
5. **Post-quantum confidentiality**: E2E encryption uses ML-KEM-768.

## Trust assumptions

| Component | Can it lie? | Mitigation |
| --- | --- | --- |
| L2 chain (Base) | Ordering/finality assumptions | Standard L2 trust; verify receipts yourself |
| RPC provider | Yes: wrong logs, censorship | Use your own node or multiple RPCs; indexers can cross-check |
| Gateway | Yes: stale/forged index | Rebuild from chain (`anna index`, `indexer/`); verify infohash on download |
| IPFS/Arweave pin | Availability, not integrity | CIDs verify content; pin on multiple providers |
| Tracker DO | Sees peer IDs, IPs (as any tracker) | Self-host or use public trackers; WebRTC exposes IPs to peers |
| WebTorrent peers | Receive your IP; can serve junk | Piece hashes reject junk; use a VPN for IP privacy |
| Wallet / RPC for writes | Sees address and IP | Ephemeral keys, relayer, or own node |
| Browser localStorage | XSS could steal keys | Strict CSP, no third-party scripts; passkey wrapping is roadmap |

## Adversaries

- **Malicious gateway/RPC**: tries to inject entries or hide them. Client-side
  verification of chain logs and torrent hashes defeats injection; availability
  is handled by re-deployment.
- **Network observer**: sees gateway/tracker/RPC connections. Mitigations:
  HTTPS/WSS, no identifiers, ephemeral keys, optional Tor/VPN; traffic analysis
  remains possible.
- **Malicious peer**: serves corrupted pieces. BitTorrent verifies every piece.
- **Malicious file content**: downloads are data, not code. The UI never executes
  downloaded files.
- **Spam/Sybil publisher**: cheap addresses flood the registry. Mitigations:
  reputation counters, moderation withdraw/restore, client-side filtering; no
  on-chain stake yet (roadmap).
- **Censor/moderator**: can delist from an index. Because events are public,
  delisting is transparent; clients can apply their own policy or run their own
  indexer.
- **Quantum adversary (harvest now, decrypt later)**: content/metadata
  encryption is ML-KEM-768. Wallet signatures and BitTorrent v2 hashes remain
  classical (roadmap: ML-DSA wallets).

## What "zero-knowledge" means here

Implemented: the chain learns nothing about content beyond a CID, an infohash,
an address and a timestamp; metadata/files can be encrypted client-side; the
gateway is stateless and learns nothing about keys.

Not implemented: zero-knowledge proofs of membership or ownership. Roles and
submitters are public on-chain. Anyone claiming full anonymity against the
chain itself would be wrong: ephemeral publishing hides identity, but funding
and timing can link addresses.

## Key management

- Browser: ML-KEM identity in `localStorage`; export/import JSON; never sent to
  the gateway.
- CLI: identity JSON written with `0600`; private keys read from
  `ANNA_PRIVATE_KEY` (environment), never argv; ephemeral publish keys saved with
  `0600`.
- Lost keys cannot be recovered: envelopes are decryptable only by recipients.

## Residual risks

- WebRTC reveals IP addresses to peers and trackers.
- Public metadata CIDs reveal content if the publisher does not encrypt.
- Wallet signatures are not post-quantum.
- A compromised browser/extension defeats client-side crypto.
- Moderation is a trusted role; zero-trust clients must decide whether to honor
  the withdrawn flag.
- The PoC has not been audited.

## Private webseed mode (encrypted, tunnel-only)

Who sees what in `share_local.sh --private` + `fetch_private.mjs`:

| Actor | Sees | Does not see |
|-------|------|--------------|
| Downloader | ephemeral CF domains, infohash, ciphertext | seeder IP, peer IPs, real file location |
| Seeder (daemon) | requests arriving via its local tunnel | downloader IP (the daemon does not read `CF-Connecting-IP`/`X-Forwarded-For`) |
| Cloudflare | downloader IP, seeder tunnel IP, ciphertext | `#k=` (never leaves the client), plaintext |
| Chain / index | infohash, encrypted `torrentData`, ephemeral domains, address | `#k=`, real names, IPs |

- Topology privacy: no tracker, no DHT, no LSD, no PEX, no peers between each
  other; the only "peer" is the daemon behind its tunnel. Participants never
  learn each other's IPs.
- Content confidentiality: files are encrypted (AES-256-GCM per 1 MiB chunk,
  HKDF-derived per blob) before torrentizing; the capability key lives in the
  magnet fragment `#k=` and is never sent to the index, the chain or the tunnel.
  Without `#k=` a downloader gets ciphertext only.
- Honest limits: Cloudflare still sees the downloader's IP - it is the chosen
  intermediary. Use `--proxy socks5://127.0.0.1:9050` (or `ANNA_PROXY`) to route
  index and webseed traffic through Tor; there is deliberately no silent
  fallback to a direct connection when the proxy is unreachable. Tor costs
  speed (minutes per MB). KTorrent can fetch the blobs but cannot decrypt them;
  that is inherent to encrypted shares.
- The daemon validates webseed/tracker URLs (literal IPs, local names, DNS) but a rebinding DNS can still change its answer between validation and connection; contain egress with a firewall/netns for high-risk setups.

## Onion data path (--onion)

- Gateway and webseed run as Tor onion services: no Cloudflare in the path, no exit node for onion rendezvous, stable addresses derived from the service keys.
- The downloader reaches both through a Tor SOCKS proxy (`--proxy socks5h://127.0.0.1:9070`); Tor Browser covers the browser case.
- Honest limits: the seeder ISP can see Tor usage (bridges/obfs4 for high risk); the gateway host still talks to its Base RPC provider; the on-chain entry links the infohash to the onion (the onion is a locator, not an IP); global adversaries can still correlate timing/volume.

## Catalog and torrent metadata

- The book catalog is remote metadata, not content. Searches go to the gateway (or
  directly to the Hugging Face datasets-server from the CLI), so the operator and
  the dataset host learn the queries and the requester IP. Use `--proxy`/Tor for
  index traffic if that matters.
- `anna publish --md5` puts the md5 in the metadata URI fragment. Fragments are
  client-side for retrieval but are stored verbatim on-chain: the link between a
  registry entry and a catalog record is public by design. Skip `--md5` when
  unlinkability matters more than discoverability.
- The local torrent index (`catalog torrents index`) is a sqlite file in the
  user's cache: it records what the user looked up, never what they downloaded.
- Seeding over BitTorrent exposes the node IP to peers, trackers and the DHT
  unless the swarm is private. anna's ML-KEM encryption protects content, not
  network identity; use a VPN/I2P/Tor transport for that.
- Byte ranges from `torrents_byteoffsets_records` identify a file inside a
  container torrent. Fetching exactly that range still requires a client that
  speaks piece ranges; ordinary clients download whole files.
