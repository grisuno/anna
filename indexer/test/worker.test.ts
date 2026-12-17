import { describe, expect, it } from "vitest";
import worker, { type Env } from "../src/worker";

class FakeKV {
  store = new Map<string, string>();

  async get(key: string): Promise<string | null> {
    return this.store.get(key) ?? null;
  }

  async put(key: string, value: string): Promise<void> {
    this.store.set(key, value);
  }
}

function makeEnv(): Env {
  return { INDEX_KV: new FakeKV() as unknown as KVNamespace } as Env;
}

describe("indexer worker", () => {
  it("reports health with the cursor", async () => {
    const env = makeEnv();
    await env.INDEX_KV.put("cursor:lastBlock", "42");
    const response = await worker.fetch(new Request("https://indexer.test/health"), env);
    expect(await response.json()).toEqual({ ok: true, cursor: "42" });
  });

  it("serves the index when present and 404 otherwise", async () => {
    const env = makeEnv();
    const empty = await worker.fetch(new Request("https://indexer.test/index.json"), env);
    expect(empty.status).toBe(404);
    await env.INDEX_KV.put("index:latest", '{"version":1}');
    const response = await worker.fetch(new Request("https://indexer.test/index.json"), env);
    expect(response.headers.get("content-type")).toBe("application/json");
    expect(await response.text()).toBe('{"version":1}');
  });

  it("returns 404 for unknown routes", async () => {
    const response = await worker.fetch(new Request("https://indexer.test/nope"), makeEnv());
    expect(response.status).toBe(404);
  });
});
