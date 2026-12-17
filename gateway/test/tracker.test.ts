import { describe, expect, it } from "vitest";
import type { Env } from "../src/chain";
import { TrackerRoom } from "../src/tracker";

class FakeSocket {
  sent: Record<string, unknown>[] = [];
  attachment: unknown = null;

  send(data: string): void {
    this.sent.push(JSON.parse(data) as Record<string, unknown>);
  }

  serializeAttachment(value: unknown): void {
    this.attachment = value;
  }

  deserializeAttachment(): unknown {
    return this.attachment;
  }
}

const HASH_A = "aa".repeat(32);
const HASH_B = "bb".repeat(32);

function makeRoom(sockets: FakeSocket[]): TrackerRoom {
  const ctx = {
    getWebSockets: () => sockets,
    acceptWebSocket: (socket: FakeSocket) => sockets.push(socket),
  } as unknown as DurableObjectState;
  return new TrackerRoom(ctx, {} as Env);
}

function announce(
  peerId: string,
  infoHash: string,
  offers: { offer: string; offer_id: string }[] = [],
  numwant = 10,
): string {
  return JSON.stringify({
    action: "announce",
    info_hash: infoHash,
    peer_id: peerId,
    offers,
    numwant,
  });
}

function asSocket(socket: FakeSocket): WebSocket {
  return socket as unknown as WebSocket;
}

describe("TrackerRoom", () => {
  it("relays an offer and its answer between peers", () => {
    const alice = new FakeSocket();
    const bob = new FakeSocket();
    const room = makeRoom([alice, bob]);
    room.webSocketMessage(asSocket(alice), announce("peer-a", HASH_A));
    room.webSocketMessage(asSocket(bob), announce("peer-b", HASH_A));
    alice.sent.length = 0;
    bob.sent.length = 0;

    room.webSocketMessage(
      asSocket(alice),
      announce("peer-a", HASH_A, [{ offer: "sdp-a", offer_id: "o1" }]),
    );
    expect(bob.sent).toHaveLength(1);
    expect(bob.sent[0]).toMatchObject({ peer_id: "peer-a", offer: "sdp-a", offer_id: "o1" });
    expect(alice.sent.at(-1)).toMatchObject({ incomplete: 2 });

    room.webSocketMessage(
      asSocket(bob),
      JSON.stringify({
        action: "announce",
        info_hash: HASH_A,
        peer_id: "peer-b",
        to_peer_id: "peer-a",
        answer: "sdp-b",
        offer_id: "o1",
      }),
    );
    expect(alice.sent.at(-1)).toMatchObject({
      peer_id: "peer-b",
      answer: "sdp-b",
      offer_id: "o1",
    });
  });

  it("isolates swarms by info hash", () => {
    const alice = new FakeSocket();
    const mallory = new FakeSocket();
    const room = makeRoom([alice, mallory]);
    room.webSocketMessage(asSocket(alice), announce("peer-a", HASH_A));
    room.webSocketMessage(asSocket(mallory), announce("peer-m", HASH_B));
    mallory.sent.length = 0;

    room.webSocketMessage(
      asSocket(alice),
      announce("peer-a", HASH_A, [{ offer: "sdp-a", offer_id: "o1" }]),
    );
    expect(mallory.sent).toHaveLength(0);
    expect(alice.sent.at(-1)).toMatchObject({ incomplete: 1 });
  });

  it("never relays an offer back to its sender", () => {
    const alice = new FakeSocket();
    const room = makeRoom([alice]);
    room.webSocketMessage(
      asSocket(alice),
      announce("peer-a", HASH_A, [{ offer: "sdp-a", offer_id: "o1" }]),
    );
    expect(alice.sent.filter((message) => "offer" in message)).toHaveLength(0);
  });

  it("ignores answers for unknown peers and malformed messages", () => {
    const alice = new FakeSocket();
    const room = makeRoom([alice]);
    room.webSocketMessage(asSocket(alice), announce("peer-a", HASH_A));
    alice.sent.length = 0;
    room.webSocketMessage(
      asSocket(alice),
      JSON.stringify({
        action: "announce",
        info_hash: HASH_A,
        peer_id: "peer-a",
        to_peer_id: "peer-x",
        answer: "sdp",
        offer_id: "o1",
      }),
    );
    room.webSocketMessage(asSocket(alice), "not json");
    expect(alice.sent).toHaveLength(0);
  });
});
