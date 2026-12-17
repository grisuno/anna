import type { Env } from "./chain";
import { chooseTargets, parseTrackerMessage } from "./tracker-protocol";

interface Attachment {
  peerId: string;
  infoHash: string;
}

const MAX_ROOM_SOCKETS = 1000;

export class TrackerRoom implements DurableObject {
  constructor(
    private readonly ctx: DurableObjectState,
    private readonly env: Env,
  ) {}

  async fetch(request: Request): Promise<Response> {
    if (request.headers.get("Upgrade") !== "websocket") {
      return new Response("expected websocket", { status: 426 });
    }
    if (this.ctx.getWebSockets().length >= MAX_ROOM_SOCKETS) {
      return new Response("tracker room is full", { status: 503 });
    }
    const pair = new WebSocketPair();
    const [client, server] = Object.values(pair) as [WebSocket, WebSocket];
    this.ctx.acceptWebSocket(server);
    return new Response(null, { status: 101, webSocket: client });
  }

  webSocketMessage(ws: WebSocket, message: string | ArrayBuffer): void {
    if (typeof message !== "string") return;
    const parsed = parseTrackerMessage(message);
    if (!parsed) return;
    const sockets = this.ctx.getWebSockets();

    if (parsed.kind === "answer") {
      const target = sockets.find(
        (socket) =>
          this.peerIdOf(socket) === parsed.toPeerId && this.infoHashOf(socket) === parsed.infoHash,
      );
      if (target && target !== ws) {
        this.send(target, {
          action: "announce",
          info_hash: parsed.infoHash,
          peer_id: parsed.peerId,
          answer: parsed.answer,
          offer_id: parsed.offerId,
        });
      }
      return;
    }

    ws.serializeAttachment({ peerId: parsed.peerId, infoHash: parsed.infoHash } satisfies Attachment);
    const room = sockets.filter((socket) => this.infoHashOf(socket) === parsed.infoHash);
    if (parsed.offers.length > 0) {
      const targets = chooseTargets(
        room,
        parsed.peerId,
        (socket) => this.peerIdOf(socket),
        Math.min(parsed.numwant, parsed.offers.length),
      );
      if (targets.length > 0) {
        parsed.offers.forEach((offer, position) => {
          const target = targets[position % targets.length];
          if (!target) return;
          this.send(target, {
            action: "announce",
            info_hash: parsed.infoHash,
            peer_id: parsed.peerId,
            offer: offer.offer,
            offer_id: offer.offerId,
          });
        });
      }
    }
    this.send(ws, {
      action: "announce",
      info_hash: parsed.infoHash,
      interval: 120,
      complete: 0,
      incomplete: room.length,
    });
  }

  webSocketClose(ws: WebSocket, code: number, reason: string, wasClean: boolean): void {
    try {
      ws.close(wasClean ? 1000 : code, reason);
    } catch {}
  }

  private peerIdOf(socket: WebSocket): string | null {
    return this.attachmentOf(socket)?.peerId ?? null;
  }

  private infoHashOf(socket: WebSocket): string | null {
    return this.attachmentOf(socket)?.infoHash ?? null;
  }

  private attachmentOf(socket: WebSocket): Attachment | null {
    return socket.deserializeAttachment() as Attachment | null;
  }

  private send(socket: WebSocket, payload: Record<string, unknown>): void {
    try {
      socket.send(JSON.stringify(payload));
    } catch {}
  }
}
