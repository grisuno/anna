# Security

anna treats everything shared over the network as bytes, never as code.

## No-RCE policy

- Shared content is hashed, encrypted, stored and served. It is never imported,
  evaluated, executed or passed to a shell.
- `scripts/check_no_rce.py` scans `cli/src`, `gateway/src`, `indexer/src` and
  `web/src` for `subprocess`, `os.system`, `eval`, `exec`, `__import__`,
  `pickle.load`, `ctypes`, `child_process`, `new Function`, `innerHTML` and
  `dangerouslySetInnerHTML`. CI fails on any hit.
- The gateway and indexer are read-only: they expose chain data and the tracker,
  with no write endpoint that executes anything.
- The web UI renders untrusted strings with `textContent` only and ships a strict
  CSP with no third-party scripts.
- Downloaded file names are sanitized to a basename before saving, so a torrent
  cannot write outside the download directory.
- The Python CLI has no subprocess calls; transaction signing uses
  `eth-account`, not an external command.

## Sandbox

For processing files you do not trust, run the CLI inside bubblewrap:

```bash
OUT=/tmp/share scripts/sandbox.sh .venv/bin/anna torrent create ./untrusted --out /tmp/share/u.torrent
```

The sandbox keeps the whole filesystem read-only, gives a private `/tmp`, mounts
only `OUT` writable, isolates PID/IPC/UTS/cgroups, drops the session and blocks
the network unless `SANDBOX_NET=1`. It is a confinement against writes,
execution tampering and exfiltration; it is not a confidentiality jail (files
remain readable) and it needs `bwrap` (bubblewrap).

## Residual risks

- BitTorrent/WebTorrent, viem and noble are third-party parsers: keep them
  updated.
- Seeding reveals your IP to peers; use a VPN if that matters.
- A compromised browser or extension defeats client-side encryption.
- The contracts and crypto have not been audited.

Report vulnerabilities privately to the repository owner instead of opening a
public issue with exploit details.
