export const MAX_MESSAGE_LENGTH = 128 * 1024;
export const MAX_PEERS = 10;
export const MAX_ID_LENGTH = 128;
export const MAX_SDP_LENGTH = 64 * 1024;

export interface AnnounceOffer {
  offer: string;
  offerId: string;
}

export interface AnnounceMessage {
  kind: "announce";
  infoHash: string;
  peerId: string;
  offers: AnnounceOffer[];
  numwant: number;
}

export interface AnswerMessage {
  kind: "answer";
  infoHash: string;
  peerId: string;
  toPeerId: string;
  answer: string;
  offerId: string;
}

export type TrackerMessage = AnnounceMessage | AnswerMessage;

function text(value: unknown, max: number): string | null {
  return typeof value === "string" && value.length > 0 && value.length <= max ? value : null;
}

export function parseTrackerMessage(raw: string): TrackerMessage | null {
  if (raw.length > MAX_MESSAGE_LENGTH) return null;
  let data: unknown;
  try {
    data = JSON.parse(raw);
  } catch {
    return null;
  }
  if (!data || typeof data !== "object" || Array.isArray(data)) return null;
  const message = data as Record<string, unknown>;
  if (message.action !== "announce") return null;
  const infoHash = text(message.info_hash, MAX_ID_LENGTH);
  const peerId = text(message.peer_id, MAX_ID_LENGTH);
  if (!infoHash || !peerId) return null;

  const answer = text(message.answer, MAX_SDP_LENGTH);
  const toPeerId = text(message.to_peer_id, MAX_ID_LENGTH);
  const offerId = text(message.offer_id, MAX_ID_LENGTH);
  if (answer && toPeerId && offerId) {
    return { kind: "answer", infoHash, peerId, toPeerId, answer, offerId };
  }

  const offers: AnnounceOffer[] = [];
  if (Array.isArray(message.offers)) {
    for (const item of message.offers.slice(0, MAX_PEERS)) {
      if (!item || typeof item !== "object") continue;
      const candidate = item as Record<string, unknown>;
      const offer = text(candidate.offer, MAX_SDP_LENGTH);
      const id = text(candidate.offer_id, MAX_ID_LENGTH);
      if (offer && id) offers.push({ offer, offerId: id });
    }
  }
  const rawNumwant = Number(message.numwant);
  const numwant = Number.isFinite(rawNumwant)
    ? Math.min(MAX_PEERS, Math.max(0, Math.trunc(rawNumwant)))
    : MAX_PEERS;
  return { kind: "announce", infoHash, peerId, offers, numwant };
}

export function chooseTargets<T>(
  candidates: T[],
  self: string,
  peerOf: (candidate: T) => string | null,
  count: number,
): T[] {
  const unique = new Map<string, T>();
  for (const candidate of candidates) {
    const peerId = peerOf(candidate);
    if (!peerId || peerId === self || unique.has(peerId)) continue;
    unique.set(peerId, candidate);
  }
  return [...unique.values()].slice(0, Math.max(0, count));
}
