import { describe, expect, it, vi } from "vitest";
import {
  catalogTtl,
  catalogUrl,
  fetchCatalog,
  normalizeCatalogLimit,
  normalizeCatalogOffset,
  normalizeCatalogQuery,
  parseCatalog,
} from "../src/catalog";

const payload = {
  num_rows_total: 2,
  rows: [
    {
      row: {
        md5: "a".repeat(32),
        title: "Don Quijote",
        author: "Cervantes",
        publisher: "Imprenta",
        year: 1605,
        language: "es",
        extension: "epub",
        filesize: 1024,
        collection: "aarecords",
        id: "md5:" + "a".repeat(32),
      },
    },
    { row: { title: "sin md5" } },
  ],
};

describe("normalizeCatalogQuery", () => {
  it("collapses whitespace and caps length", () => {
    expect(normalizeCatalogQuery("  don   quijote ")).toBe("don quijote");
    expect(normalizeCatalogQuery("x".repeat(500))).toHaveLength(200);
    expect(normalizeCatalogQuery(undefined)).toBe("");
  });
});

describe("normalizeCatalogLimit / offset", () => {
  it("clamps to the allowed range", () => {
    expect(normalizeCatalogLimit(undefined)).toBe(20);
    expect(normalizeCatalogLimit("0")).toBe(1);
    expect(normalizeCatalogLimit("999")).toBe(50);
    expect(normalizeCatalogLimit("abc")).toBe(20);
    expect(normalizeCatalogOffset("-3")).toBe(0);
    expect(normalizeCatalogOffset("40")).toBe(40);
  });
});

describe("catalogUrl", () => {
  it("uses search with an encoded query", () => {
    const url = catalogUrl({}, "don quijote", 10, 5);
    expect(url.startsWith("https://datasets-server.huggingface.co/search?")).toBe(true);
    expect(url).toContain("query=don+quijote");
    expect(url).toContain("offset=10");
    expect(url).toContain("length=5");
  });

  it("uses rows without a query and honours the dataset override", () => {
    const url = catalogUrl({ CATALOG_DATASET: "org/other" }, "  ", 0, 20);
    expect(url).toContain("/rows?");
    expect(url).toContain("dataset=org%2Fother");
  });
});

describe("parseCatalog", () => {
  it("maps rows and keeps the total", () => {
    const page = parseCatalog(payload, 5, 10);
    expect(page.total).toBe(2);
    expect(page.offset).toBe(5);
    expect(page.records[0].title).toBe("Don Quijote");
    expect(page.records[0].year).toBe(1605);
    expect(page.records[1].md5).toBe("");
    expect(page.records[1].year).toBeNull();
  });

  it("rejects unexpected payloads", () => {
    expect(() => parseCatalog(null)).toThrow("unexpected");
  });
});

describe("fetchCatalog", () => {
  it("queries the datasets server and parses the page", async () => {
    const fetchMock = vi.fn(
      async (_url: string, _init?: RequestInit) =>
        new Response(JSON.stringify(payload), { status: 200 }),
    );
    const page = await fetchCatalog(
      {},
      "cervantes",
      0,
      20,
      fetchMock as unknown as typeof fetch,
    );
    expect(page.records[0].author).toBe("Cervantes");
    expect(fetchMock.mock.calls[0][0]).toContain("query=cervantes");
  });

  it("sends the hugging face token when configured", async () => {
    const fetchMock = vi.fn(
      async (_url: string, _init?: RequestInit) =>
        new Response(JSON.stringify(payload), { status: 200 }),
    );
    await fetchCatalog({ HF_TOKEN: "hf_x" }, "", 0, 20, fetchMock as unknown as typeof fetch);
    expect(fetchMock.mock.calls[0][1]).toMatchObject({
      headers: { authorization: "Bearer hf_x" },
    });
  });

  it("throws on upstream errors", async () => {
    const fetchMock = vi.fn(async () => new Response("nope", { status: 503 }));
    await expect(
      fetchCatalog({}, "", 0, 20, fetchMock as unknown as typeof fetch),
    ).rejects.toThrow("catalog upstream 503");
  });
});

describe("catalogTtl", () => {
  it("defaults to one hour", () => {
    expect(catalogTtl({})).toBe(3600);
    expect(catalogTtl({ CATALOG_CACHE_TTL_SECONDS: "60" })).toBe(60);
    expect(catalogTtl({ CATALOG_CACHE_TTL_SECONDS: "nope" })).toBe(3600);
  });
});
