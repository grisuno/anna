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
