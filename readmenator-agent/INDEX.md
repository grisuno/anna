# Index

| File | Purpose | Subsystem | Symbols | Used by |
|------|---------|-----------|---------|---------|
| `cli/src/anna_cli/__init__.py` | - | anna_cli | 0 | 0 |
| `cli/src/anna_cli/aa_torrents.py` | extract_verified: Pull the file at a byte offset out of a container and verify its md5. | anna_cli | 15 | 6 |
| `cli/src/anna_cli/abi.py` | - | anna_cli | 8 | 3 |
| `cli/src/anna_cli/ann1.py` | ANN1 capability envelopes: chunked AES-256-GCM with a per-blob HKDF key. | anna_cli | 11 | 2 |
| `cli/src/anna_cli/bencode.py` | - | anna_cli | 4 | 3 |
| `cli/src/anna_cli/bridge.py` | with_md5: Attach the catalog md5 to a metadata URI as a query-style fragment. | anna_cli | 4 | 2 |
| `cli/src/anna_cli/catalog.py` | - | anna_cli | 24 | 1 |
| `cli/src/anna_cli/chain.py` | - | anna_cli | 12 | 1 |
| `cli/src/anna_cli/completions.py` | - | anna_cli | 4 | 2 |
| `cli/src/anna_cli/config.py` | - | anna_cli | 4 | 2 |
| `cli/src/anna_cli/crypto.py` | unpack_envelope: Read the versioned binary container, or a legacy bare-JSON envelope. | anna_cli | 16 | 1 |
| `cli/src/anna_cli/doctor.py` | - | anna_cli | 7 | 2 |
| `cli/src/anna_cli/events.py` | - | anna_cli | 8 | 1 |
| `cli/src/anna_cli/index.py` | dedupe_events: Drop repeated logs by (tx, logIndex), keeping the first occurrence. | anna_cli | 7 | 1 |
| `cli/src/anna_cli/ipfs.py` | expected_raw_cid_v1: CIDv1 for a single raw block (files up to the default chunk size). | anna_cli | 7 | 2 |
| `cli/src/anna_cli/keccak.py` | - | anna_cli | 3 | 4 |
| `cli/src/anna_cli/magnet.py` | - | anna_cli | 5 | 1 |
| `cli/src/anna_cli/main.py` | - | anna_cli | 36 | 0 |
| `cli/src/anna_cli/node.py` | - | anna_cli | 29 | 3 |
| `cli/src/anna_cli/pure.py` | - | anna_cli | 2 | 2 |
| `cli/src/anna_cli/rpc.py` | - | anna_cli | 8 | 3 |
| `cli/src/anna_cli/seed.py` | make_seed_session: Session with DHT, LSD and port mapping on, so a seeder is discoverable. | anna_cli | 7 | 3 |
| `cli/src/anna_cli/torrent.py` | - | anna_cli | 9 | 1 |
| `cli/src/anna_cli/transport.py` | SamTransport: I2P SAM v3 STREAM client (HELLO, SESSION CREATE, STREAM CONNECT). | anna_cli | 12 | 1 |
| `cli/tests/test_aa_torrents.py` | - | tests | 16 | 0 |
| `cli/tests/test_abi.py` | - | tests | 8 | 0 |
| `cli/tests/test_ann1.py` | - | tests | 14 | 0 |
| `cli/tests/test_bencode.py` | - | tests | 8 | 0 |
| `cli/tests/test_bridge.py` | - | tests | 6 | 0 |
| `cli/tests/test_catalog.py` | - | tests | 17 | 0 |
| `cli/tests/test_chain.py` | - | tests | 23 | 0 |
| `cli/tests/test_cli.py` | - | tests | 31 | 0 |
| `cli/tests/test_completions.py` | - | tests | 3 | 0 |
| `cli/tests/test_config.py` | - | tests | 9 | 0 |
| `cli/tests/test_crypto.py` | - | tests | 22 | 0 |
| `cli/tests/test_doctor.py` | - | tests | 9 | 0 |
| `cli/tests/test_encryption_bdd.py` | - | tests | 8 | 0 |
| `cli/tests/test_events.py` | - | tests | 9 | 0 |
| `cli/tests/test_index.py` | - | tests | 8 | 0 |
| `cli/tests/test_ipfs.py` | - | tests | 14 | 0 |
| `cli/tests/test_keccak.py` | - | tests | 3 | 0 |
| `cli/tests/test_laws.py` | - | tests | 6 | 0 |
| `cli/tests/test_magnet.py` | - | tests | 6 | 0 |
| `cli/tests/test_node.py` | - | tests | 15 | 0 |
| `cli/tests/test_publish_bdd.py` | - | tests | 9 | 0 |
| `cli/tests/test_seed.py` | - | tests | 12 | 0 |
| `cli/tests/test_torrent.py` | - | tests | 13 | 0 |
| `cli/tests/test_transport.py` | - | tests | 9 | 0 |
| `cli/tests/test_vectors.py` | - | tests | 4 | 0 |
| `contracts/lib/forge-std/scripts/vm.py` | - | misc | 75 | 0 |
| `deploy/cloudflared_tunnel.sh` | - | deploy | 1 | 0 |
| `deploy/install_cloudflared.sh` | - | deploy | 0 | 0 |
| `deploy/install_kubo.sh` | - | deploy | 0 | 0 |
| `deploy/ipfs_mirror.sh` | - | deploy | 0 | 0 |
| `gateway/src/abi.ts` | - | src | 0 | 3 |
| `gateway/src/bridge.ts` | - | src | 7 | 2 |
| `gateway/src/catalog.ts` | - | src | 9 | 2 |
| `gateway/src/chain.ts` | - | src | 2 | 1 |
| `gateway/src/ens.ts` | - | src | 2 | 2 |
| `gateway/src/entries.ts` | - | src | 3 | 3 |
| `gateway/src/index.ts` | - | src | 0 | 0 |
| `gateway/src/tracker-protocol.ts` | - | src | 5 | 3 |
| `gateway/src/tracker.ts` | - | src | 9 | 1 |
| `gateway/src/ui.ts` | - | src | 4 | 2 |
| `gateway/test/bridge.test.ts` | - | test | 0 | 0 |
| `gateway/test/catalog.test.ts` | - | test | 0 | 0 |
| `gateway/test/ens.test.ts` | - | test | 0 | 0 |
| `gateway/test/entries.test.ts` | - | test | 0 | 0 |
| `gateway/test/tracker-protocol.test.ts` | - | test | 0 | 0 |
| `gateway/test/tracker.test.ts` | - | test | 7 | 0 |
| `gateway/test/ui.test.ts` | - | test | 0 | 0 |
| `indexer/src/events.ts` | - | indexer_src | 8 | 2 |
| `indexer/src/scan.ts` | - | indexer_src | 3 | 2 |
| `indexer/src/worker.ts` | - | indexer_src | 2 | 0 |
| `indexer/test/events.test.ts` | - | indexer_test | 7 | 0 |
| `indexer/test/scan.test.ts` | - | indexer_test | 10 | 0 |
| `indexer/test/worker.test.ts` | - | indexer_test | 4 | 0 |
| `scripts/check_no_rce.py` | - | scripts | 1 | 0 |
| `scripts/demo_f0.sh` | - | scripts | 2 | 0 |
| `scripts/e2e_bootstrap_index.sh` | Bootstraps a download from the real on-chain index: publishes an entry with anna publish against... | scripts | 1 | 0 |
| `scripts/e2e_browser.sh` | - | scripts | 3 | 0 |
| `scripts/e2e_ipfs_mirror_local.sh` | Prueba: 1) el gateway IPFS sirve como webseed (Range incluido), 2) failover daemon->mirror a... | scripts | 2 | 0 |
| `scripts/e2e_local.sh` | - | scripts | 3 | 0 |
| `scripts/e2e_webseed_retry_local.sh` | Proves webseed failover in fetch_private: the torrent's url-list points at daemon A, --webseed... | scripts | 1 | 0 |
| `scripts/e2e_webseed_rotation.sh` | - | scripts | 4 | 0 |
| `scripts/e2e_webseed_swap_local.sh` | Proves the client-side webseed hot-swap without cloudflared: aria2 starts downloading from... | scripts | 2 | 0 |
| `scripts/interop_crypto.sh` | - | scripts | 0 | 0 |
| `scripts/interop_torrent.sh` | - | scripts | 0 | 0 |
| `scripts/mutants.py` | - | scripts | 6 | 0 |
| `scripts/onion_up.sh` | Dedicated tor instance exposing local ports as onion services. usage: onion_up.sh <workdir>... | scripts | 0 | 0 |
| `scripts/resilient_tracker.sh` | - | scripts | 2 | 0 |
| `scripts/sandbox.sh` | - | scripts | 0 | 0 |
| `scripts/share_local.sh` | - | scripts | 6 | 0 |
| `web/e2e/daemon.spec.ts` | - | e2e | 2 | 0 |
| `web/e2e/private.spec.ts` | - | e2e | 2 | 0 |
| `web/e2e/transfer.spec.ts` | - | e2e | 1 | 0 |
| `web/playwright.config.ts` | - | web | 0 | 0 |
| `web/src/App.tsx` | - | web_src | 2 | 0 |
| `web/src/components/CatalogPanel.tsx` | - | components | 3 | 1 |
| `web/src/components/CollectionsPanel.tsx` | - | components | 5 | 1 |
| `web/src/components/DownloadPanel.tsx` | - | components | 5 | 1 |
| `web/src/components/IdentityPanel.tsx` | - | components | 5 | 1 |
| `web/src/components/IndexBrowser.tsx` | - | components | 1 | 1 |
| `web/src/components/PrivatePanel.tsx` | - | components | 4 | 1 |
| `web/src/components/SeedPanel.tsx` | - | components | 3 | 1 |
| `web/src/components/WalletBar.tsx` | - | components | 1 | 1 |
| `web/src/lib/config.ts` | - | lib | 5 | 7 |
| `web/src/lib/contracts.ts` | - | lib | 0 | 2 |
| `web/src/lib/crypto.ts` | - | lib | 15 | 5 |
| `web/src/lib/files.ts` | - | lib | 2 | 4 |
| `web/src/lib/gateway.ts` | - | lib | 6 | 4 |
| `web/src/lib/magnet.ts` | - | lib | 4 | 5 |
| `web/src/lib/private-fetch-node.js` | Node storage adapter for private-fetch core (fs-backed random access). | lib | 13 | 0 |
| `web/src/lib/private-fetch-opfs.d.ts` | - | lib | 1 | 0 |
| `web/src/lib/private-fetch-opfs.js` | Browser OPFS storage adapter for private-fetch core. | lib | 13 | 1 |
| `web/src/lib/private-fetch.d.ts` | - | lib | 4 | 0 |
| `web/src/lib/private-fetch.js` | anna private-mode fetch core: platform-agnostic (browser + Node), zero deps. | lib | 23 | 1 |
| `web/src/lib/storage.ts` | - | lib | 3 | 2 |
| `web/src/lib/torrent.ts` | - | lib | 5 | 2 |
| `web/src/lib/useWallet.ts` | - | lib | 1 | 1 |
| `web/src/lib/wallet.ts` | - | lib | 6 | 4 |
| `web/src/main.tsx` | - | web_src | 0 | 0 |
| `web/test/crypto.test.ts` | - | web_test | 0 | 0 |
| `web/test/files.test.ts` | - | web_test | 0 | 0 |
| `web/test/gateway.test.ts` | - | web_test | 0 | 0 |
| `web/test/interop.test.ts` | - | web_test | 0 | 0 |
| `web/test/magnet.test.ts` | - | web_test | 1 | 0 |
| `web/vite.config.ts` | - | web | 0 | 0 |
