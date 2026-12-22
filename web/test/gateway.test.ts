import { afterEach, describe, expect, it, vi } from "vitest";
import { checkAvailability, getEntries, searchCatalog } from "../src/lib/gateway";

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

  it("searches the catalog with pagination", async () => {
    const page = { records: [{ md5: "a".repeat(32), title: "Don Quijote" }], total: 1, offset: 0, limit: 20 };
    const fetchMock = vi.fn(
      async (_url: string, _init?: RequestInit) => new Response(JSON.stringify(page), { status: 200 }),
    );
    vi.stubGlobal("fetch", fetchMock);
    await expect(searchCatalog("cervantes")).resolves.toMatchObject({ total: 1 });
    expect(fetchMock.mock.calls[0][0]).toContain("/api/catalog?q=cervantes");
    expect(fetchMock.mock.calls[0][0]).toContain("offset=0");
    expect(fetchMock.mock.calls[0][0]).toContain("limit=20");
  });
});

describe("catalog bridge", () => {
  it("checks availability for a batch of md5s", async () => {
    const page = { entries: { ["a".repeat(32)]: [{ infohash: "0x1" }] }, truncated: false, checked: 1 };
    const fetchMock = vi.fn(
      async (_url: string, _init?: RequestInit) => new Response(JSON.stringify(page), { status: 200 }),
    );
    vi.stubGlobal("fetch", fetchMock);
    const md5 = "a".repeat(32);
    await expect(checkAvailability([md5])).resolves.toMatchObject({ checked: 1 });
    expect(fetchMock.mock.calls[0][0]).toContain(`/api/availability?md5=${md5}`);
  });

  it("skips the request without md5s", async () => {
    const fetchMock = vi.fn();
    vi.stubGlobal("fetch", fetchMock);
    await expect(checkAvailability([])).resolves.toEqual({ entries: {}, truncated: false, checked: 0 });
    expect(fetchMock).not.toHaveBeenCalled();
  });
});
