import { Hono } from "hono";
import { cors } from "hono/cors";
import { collectionsAbi, registryAbi } from "./abi";
import {
  availabilityFor,
  groupEntriesByMd5,
  MAX_BRIDGE_ENTRIES,
  parseMd5List,
  registrySnapshot,
  type RegistrySnapshot,
} from "./bridge";
import { makeCache } from "./cache";
import {
  catalogTtl,
  fetchCatalog,
  normalizeCatalogLimit,
  normalizeCatalogOffset,
  normalizeCatalogQuery,
  type CatalogPage,
} from "./catalog";
import { cacheTtl, publicClient, type Env } from "./chain";
import { normalizeEnsName, resolveGatewayUrl } from "./ens";
import { fetchEntries, filterEntries, normalizeLimit, type EntryView } from "./entries";
import { isOriginAllowed } from "./tracker-protocol";
import { APP_CSS, APP_JS, INDEX_HTML } from "./ui";

const app = new Hono<{ Bindings: Env }>();

app.use("*", async (c, next) => {
  await next();
  c.header(
    "Content-Security-Policy",
    "default-src 'none'; script-src 'self'; style-src 'self'; connect-src 'self'; img-src data:; base-uri 'none'; form-action 'self'; frame-ancestors 'none'",
  );
  c.header("Referrer-Policy", "no-referrer");
  c.header("X-Content-Type-Options", "nosniff");
  c.header("Permissions-Policy", "geolocation=(), microphone=(), camera=()");
  c.header("Cross-Origin-Opener-Policy", "same-origin");
  c.header("Cross-Origin-Resource-Policy", "same-origin");
});

app.use("/api/*", (c, next) => {
  const origin = c.env.ALLOWED_ORIGIN;
  if (!origin) return next();
  return cors({ origin, allowMethods: ["GET", "OPTIONS"] })(c, next);
});

app.get("/", (c) => c.html(INDEX_HTML));
app.get("/app.css", (c) => c.body(APP_CSS, 200, { "content-type": "text/css; charset=utf-8" }));
app.get("/app.js", (c) => c.body(APP_JS, 200, { "content-type": "text/javascript; charset=utf-8" }));

app.get("/api/health", (c) => c.json({ ok: true, gateway: c.env.GATEWAY_NAME ?? "anna-gateway" }));

app.get("/api/entries", async (c) => {
  const query = c.req.query("q") ?? "";
  const offset = Math.max(0, Math.trunc(Number(c.req.query("offset") ?? 0)) || 0);
  const limit = normalizeLimit(c.req.query("limit"));
  const cache = makeCache(c.env);
  const key = `entries:${offset}:${limit}`;
  let entries = await cache.get<EntryView[]>(key);
  const cached = entries !== null;
  if (entries === null) {
    entries = await fetchEntries(publicClient(c.env), c.env.REGISTRY_ADDRESS, offset, limit);
    await cache.set(key, entries, cacheTtl(c.env));
  }
  return c.json({ entries: filterEntries(entries, query), offset, limit, cached });
});

app.get("/api/entries/:infohash", async (c) => {
  const infohash = c.req.param("infohash");
  if (!/^0x[0-9a-fA-F]{64}$/.test(infohash)) {
    return c.json({ error: "infohash must be 0x followed by 32 bytes" }, 400);
  }
  const entry = await publicClient(c.env).readContract({
    address: c.env.REGISTRY_ADDRESS,
    abi: registryAbi,
    functionName: "getEntry",
    args: [infohash as `0x${string}`],
  });
  return c.json({ entry });
});

app.get("/api/catalog", async (c) => {
  const query = normalizeCatalogQuery(c.req.query("q"));
  const offset = normalizeCatalogOffset(c.req.query("offset"));
  const limit = normalizeCatalogLimit(c.req.query("limit"));
  const cache = makeCache(c.env);
  const key = `catalog:${query}:${offset}:${limit}`;
  let page = await cache.get<CatalogPage>(key);
  const cached = page !== null;
  if (page === null) {
    try {
      page = await fetchCatalog(c.env, query, offset, limit);
    } catch (error) {
      console.error("catalog upstream error:", error instanceof Error ? error.message : error);
      return c.json({ error: "catalog unavailable" }, 502);
    }
    await cache.set(key, page, catalogTtl(c.env));
  }
  return c.json({ ...page, cached });
});

app.get("/api/availability", async (c) => {
  const md5s = parseMd5List(c.req.query("md5"));
  if (md5s.length === 0) {
    return c.json({ entries: {}, truncated: false, checked: 0, cached: false });
  }
  const cache = makeCache(c.env);
  const key = `bridge:registry:${MAX_BRIDGE_ENTRIES}`;
  let snapshot = await cache.get<RegistrySnapshot>(key);
  const cached = snapshot !== null;
  if (snapshot === null) {
    try {
      snapshot = await registrySnapshot(publicClient(c.env), c.env.REGISTRY_ADDRESS);
    } catch (error) {
      console.error(
        "availability upstream error:",
        error instanceof Error ? error.message : error,
      );
      return c.json({ error: "registry unavailable" }, 502);
    }
    await cache.set(key, snapshot, cacheTtl(c.env));
  }
  return c.json({
    entries: availabilityFor(groupEntriesByMd5(snapshot.entries), md5s),
    truncated: snapshot.count > snapshot.entries.length,
    checked: md5s.length,
    cached,
  });
});

app.get("/api/collections", async (c) => {
  const client = publicClient(c.env);
  const count = await client.readContract({
    address: c.env.COLLECTIONS_ADDRESS,
    abi: collectionsAbi,
    functionName: "collectionCount",
  });
  const limit = normalizeLimit(c.req.query("limit"));
  const total = Number(count);
  const collections = [];
  for (let index = 0; index < Math.min(total, limit); index++) {
    collections.push(
      await client.readContract({
        address: c.env.COLLECTIONS_ADDRESS,
        abi: collectionsAbi,
        functionName: "collectionAt",
        args: [BigInt(index)],
      }),
    );
  }
  return c.json({ collections, total });
});

app.get("/api/collections/:id", async (c) => {
  const id = c.req.param("id");
  if (!/^0x[0-9a-fA-F]{64}$/.test(id)) {
    return c.json({ error: "collection id must be 0x followed by 32 bytes" }, 400);
  }
  const collection = await publicClient(c.env).readContract({
    address: c.env.COLLECTIONS_ADDRESS,
    abi: collectionsAbi,
    functionName: "getCollection",
    args: [id as `0x${string}`],
  });
  return c.json({ collection });
});

app.get("/api/collections/:id/members", async (c) => {
  const id = c.req.param("id");
  if (!/^0x[0-9a-fA-F]{64}$/.test(id)) {
    return c.json({ error: "collection id must be 0x followed by 32 bytes" }, 400);
  }
  const client = publicClient(c.env);
  const members = await client.readContract({
    address: c.env.COLLECTIONS_ADDRESS,
    abi: collectionsAbi,
    functionName: "membersOf",
    args: [id as `0x${string}`],
  });
  const roles = await Promise.all(
    members.map(async (address) => ({
      address,
      role: Number(
        await client.readContract({
          address: c.env.COLLECTIONS_ADDRESS,
          abi: collectionsAbi,
          functionName: "roleOf",
          args: [id as `0x${string}`, address],
        }),
      ),
    })),
  );
  return c.json({ members: roles });
});

app.get("/api/resolve/:name", async (c) => {
  const name = normalizeEnsName(c.req.param("name"));
  if (!name) return c.json({ error: "only normalized .eth names are supported" }, 400);
  if (!c.env.MAINNET_RPC_URL) {
    return c.json({ error: "ENS resolution is not configured on this gateway" }, 503);
  }
  const cache = makeCache(c.env);
  const key = `ens:${name}`;
  let url = await cache.get<string>(key);
  if (url === null) {
    url = (await resolveGatewayUrl(c.env, name)) ?? "";
    await cache.set(key, url, 300);
  }
  return c.json({ name, url: url || null });
});

app.get("/tracker", async (c) => {
  if (c.req.header("Upgrade") !== "websocket") {
    return c.text("expected websocket", 426);
  }
  const origin = c.req.header("Origin");
  const requestOrigin = new URL(c.req.url).origin;
  if (!isOriginAllowed(origin, requestOrigin, c.env.ALLOWED_ORIGIN)) {
    return c.text("origin not allowed", 403);
  }
  const room = c.env.TRACKER.get(c.env.TRACKER.idFromName("lobby"));
  return room.fetch(c.req.raw);
});

app.notFound((c) => c.json({ error: "not found" }, 404));

app.onError((error, c) => {
  console.error("gateway error:", error instanceof Error ? error.message : error);
  return c.json({ error: "internal error" }, 500);
});

export { TrackerRoom } from "./tracker";

export default app;
