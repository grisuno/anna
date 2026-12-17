import { scanOnce, viemScanClient, type ScanEnv } from "./scan";

export interface Env extends ScanEnv {}

export default {
  async scheduled(
    _controller: ScheduledController,
    env: Env,
    ctx: ExecutionContext,
  ): Promise<void> {
    ctx.waitUntil(
      scanOnce(env, viemScanClient(env.RPC_URL))
        .then((result) => console.log("indexer scan", JSON.stringify(result)))
        .catch((error) =>
          console.error("indexer scan failed", error instanceof Error ? error.message : error),
        ),
    );
  },

  async fetch(request: Request, env: Env): Promise<Response> {
    const url = new URL(request.url);
    if (url.pathname === "/health") {
      return Response.json({ ok: true, cursor: await env.INDEX_KV.get("cursor:lastBlock") });
    }
    if (url.pathname === "/index.json") {
      const index = await env.INDEX_KV.get("index:latest");
      if (!index) return new Response("no index yet", { status: 404 });
      return new Response(index, {
        headers: {
          "content-type": "application/json",
          "cache-control": "public, max-age=60",
          "x-content-type-options": "nosniff",
        },
      });
    }
    return new Response("not found", { status: 404 });
  },
} satisfies ExportedHandler<Env>;
