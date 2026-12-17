import { afterEach, describe, expect, it, vi } from "vitest";
import { getEntries } from "../src/lib/gateway";

afterEach(() => {
  vi.unstubAllGlobals();
});

describe("gateway client", () => {
  it("parses entries", async () => {
    const fetchMock = vi.fn(
      async () => new Response(JSON.stringify({ entries: [{ infohash: "0x1" }] }), { status: 200 }),
    );
    vi.stubGlobal("fetch", fetchMock);
    await expect(getEntries("abc")).resolves.toEqual([{ infohash: "0x1" }]);
    expect(fetchMock).toHaveBeenCalledOnce();
  });

  it("throws on gateway errors", async () => {
    vi.stubGlobal("fetch", vi.fn(async () => new Response("boom", { status: 502 })));
    await expect(getEntries()).rejects.toThrow("gateway 502");
  });
});
