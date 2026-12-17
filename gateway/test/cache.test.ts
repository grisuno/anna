import { describe, expect, it } from "vitest";
import { KvCache, MemoryCache } from "../src/cache";

describe("MemoryCache", () => {
  it("stores and expires entries", async () => {
    let now = 1000;
    const cache = new MemoryCache(() => now);
    await cache.set("k", { a: 1 }, 10);
    expect(await cache.get("k")).toEqual({ a: 1 });
    now += 10_000;
    expect(await cache.get("k")).toBeNull();
  });

  it("returns null for missing keys", async () => {
    expect(await new MemoryCache().get("missing")).toBeNull();
  });
});

function fakeKv() {
  const store = new Map<string, string>();
  return {
    store,
    get: async (key: string) => store.get(key) ?? null,
    put: async (key: string, value: string) => {
      store.set(key, value);
    },
  } as unknown as KVNamespace;
}

describe("KvCache", () => {
  it("writes through to KV and memory", async () => {
    const kv = fakeKv();
    const cache = new KvCache(kv, new MemoryCache());
    await cache.set("k", [1, 2], 120);
    expect(JSON.parse((kv as unknown as { store: Map<string, string> }).store.get("k")!)).toEqual([
      1, 2,
    ]);
    expect(await cache.get("k")).toEqual([1, 2]);
  });

  it("reads from KV when memory is cold", async () => {
    const kv = fakeKv();
    (kv as unknown as { store: Map<string, string> }).store.set("k", JSON.stringify({ warm: true }));
    const cache = new KvCache(kv, new MemoryCache());
    expect(await cache.get("k")).toEqual({ warm: true });
  });

  it("returns null when KV is empty", async () => {
    const cache = new KvCache(fakeKv(), new MemoryCache());
    expect(await cache.get("k")).toBeNull();
  });
});
