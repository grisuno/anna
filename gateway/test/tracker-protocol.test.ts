import { describe, expect, it } from "vitest";
import {
  chooseTargets,
  isOriginAllowed,
  MAX_PEERS,
  parseTrackerMessage,
} from "../src/tracker-protocol";

const announce = {
  action: "announce",
  info_hash: "ab".repeat(32),
  peer_id: "peer-a",
  numwant: 50,
  offers: [
    { offer: "offer-1", offer_id: "1" },
    { offer: "offer-2", offer_id: "2" },
  ],
};

describe("parseTrackerMessage", () => {
  it("parses an announce and caps numwant", () => {
    const parsed = parseTrackerMessage(JSON.stringify(announce));
    expect(parsed).not.toBeNull();
    if (parsed?.kind !== "announce") throw new Error("expected announce");
    expect(parsed.peerId).toBe("peer-a");
    expect(parsed.offers).toHaveLength(2);
    expect(parsed.numwant).toBe(MAX_PEERS);
  });

  it("parses an answer", () => {
    const parsed = parseTrackerMessage(
      JSON.stringify({
        action: "announce",
        info_hash: "ab".repeat(32),
        peer_id: "peer-b",
        to_peer_id: "peer-a",
        answer: "answer-sdp",
        offer_id: "1",
      }),
    );
    expect(parsed?.kind).toBe("answer");
    if (parsed?.kind !== "answer") throw new Error("expected answer");
    expect(parsed.toPeerId).toBe("peer-a");
    expect(parsed.answer).toBe("answer-sdp");
  });

  it("accepts simple-peer signal objects", () => {
    const parsed = parseTrackerMessage(
      JSON.stringify({
        ...announce,
        offers: [{ offer: { type: "offer", sdp: "v=0" }, offer_id: "1" }],
      }),
    );
    if (parsed?.kind !== "announce") throw new Error("expected announce");
    expect(parsed.offers[0].offer).toEqual({ type: "offer", sdp: "v=0" });
  });

  it("drops invalid offers", () => {
    const parsed = parseTrackerMessage(
      JSON.stringify({ ...announce, offers: [{ offer: 1 }, { offer: "ok", offer_id: "3" }] }),
    );
    if (parsed?.kind !== "announce") throw new Error("expected announce");
    expect(parsed.offers).toEqual([{ offer: "ok", offerId: "3" }]);
  });

  it.each([
    "not json",
    "{}",
    JSON.stringify({ action: "announce" }),
    JSON.stringify({ action: "announce", info_hash: "x", peer_id: "" }),
    JSON.stringify({ action: "other", info_hash: "x", peer_id: "y" }),
    "x".repeat(129 * 1024),
    JSON.stringify([1, 2, 3]),
  ])("rejects malformed input %s", (raw) => {
    expect(parseTrackerMessage(raw)).toBeNull();
  });
});

describe("chooseTargets", () => {
  const candidates = [
    { socket: 1, peerId: "a" },
    { socket: 2, peerId: "b" },
    { socket: 3, peerId: "b" },
    { socket: 4, peerId: null },
    { socket: 5, peerId: "self" },
  ];

  it("excludes self, dedupes and caps", () => {
    const targets = chooseTargets(candidates, "self", (c) => c.peerId, 5);
    expect(targets.map((t) => t.peerId)).toEqual(["a", "b"]);
  });

  it("returns at most count", () => {
    expect(chooseTargets(candidates, "self", (c) => c.peerId, 1)).toHaveLength(1);
    expect(chooseTargets(candidates, "self", (c) => c.peerId, 0)).toHaveLength(0);
  });
});

describe("isOriginAllowed", () => {
  it("allows native clients and same-origin pages", () => {
    expect(isOriginAllowed(undefined, "https://gw.example")).toBe(true);
    expect(isOriginAllowed("https://gw.example", "https://gw.example")).toBe(true);
  });

  it("allows the configured origin only", () => {
    expect(isOriginAllowed("http://localhost:5173", "https://gw.example", "http://localhost:5173")).toBe(true);
    expect(isOriginAllowed("https://evil.example", "https://gw.example", "http://localhost:5173")).toBe(false);
    expect(isOriginAllowed("https://evil.example", "https://gw.example")).toBe(false);
  });
});
