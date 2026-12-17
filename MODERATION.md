# Moderation

Moderation in anna is transparent, on-chain and non-destructive.

## Powers

- The `Registry` owner can appoint moderators (`setModerator`).
- Owner or moderators can `withdraw(infohash)` to delist an entry from indexes
  and `restore(infohash)` to undo it.
- Submitters can withdraw their own entries at any time.
- Moderators can also correct metadata (`updateMetadata`).
- Collections: owners manage roles; owners can archive a workspace.

Nothing is deleted: the entry, its history and every moderation action remain in
the event log. Indexers set `withdrawn: true`; clients choose whether to hide it.

## Notice and takedown flow

1. Report: open an issue (or contact the operator) with the infohash, a reason
   and, for rights complaints, evidence of ownership.
2. Review: the moderator checks the entry, the metadata CID and the complaint.
   Because metadata may be encrypted, the complaint must reference the infohash.
3. Action: withdraw with a transaction; record the tx hash in the issue.
4. Appeal: the submitter can reply; the moderator restores if the complaint is
   invalid. All actions are visible on-chain and in the index.
5. Transparency report: keep a public list of withdrawn infohashes and reasons.

## Limits

- Withdrawing does not remove content from torrents, peers or IPFS. It only
  changes the signal that indexes and clients display.
- A gateway or indexer may apply its own policy (or none). Zero-trust users can
  rebuild the index and ignore a moderator they disagree with.
- Reputation counters (`published`, `withdrawn`) make repeated abuse visible,
  but there is no stake-based anti-Sybil mechanism yet.
- Moderators are trusted roles. The contract cannot prove that a decision is
  fair; it only makes it auditable.
