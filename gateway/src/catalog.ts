export const HF_DATASETS_SERVER = "https://datasets-server.huggingface.co";
export const DEFAULT_CATALOG_DATASET =
  "maurienne-ai/annas_archive_index_2026-02-08_parquet";
export const DEFAULT_CATALOG_CONFIG = "default";
export const DEFAULT_CATALOG_SPLIT = "train";
export const DEFAULT_CATALOG_LIMIT = 20;
export const MAX_CATALOG_LIMIT = 50;
export const MAX_CATALOG_QUERY = 200;

export interface CatalogRecord {
  md5: string;
  title: string;
  author: string;
  publisher: string;
  year: number | null;
  language: string;
  extension: string;
  filesize: number | null;
  collection: string;
  id: string;
}

export interface CatalogPage {
  records: CatalogRecord[];
  total: number;
  offset: number;
  limit: number;
}

export interface CatalogEnv {
  CATALOG_DATASET?: string;
  CATALOG_CACHE_TTL_SECONDS?: string;
  HF_TOKEN?: string;
}

export function normalizeCatalogQuery(raw: string | undefined): string {
  return (raw ?? "").replace(/\s+/g, " ").trim().slice(0, MAX_CATALOG_QUERY);
}

export function normalizeCatalogLimit(raw: string | undefined): number {
  const value = Number(raw ?? DEFAULT_CATALOG_LIMIT);
  if (!Number.isFinite(value)) return DEFAULT_CATALOG_LIMIT;
  return Math.min(MAX_CATALOG_LIMIT, Math.max(1, Math.trunc(value)));
}

export function normalizeCatalogOffset(raw: string | undefined): number {
  const value = Number(raw ?? 0);
  if (!Number.isFinite(value) || value < 0) return 0;
  return Math.trunc(value);
}

export function catalogUrl(
  env: CatalogEnv,
  query: string,
  offset: number,
  limit: number,
): string {
  const params = new URLSearchParams({
    dataset: env.CATALOG_DATASET || DEFAULT_CATALOG_DATASET,
    config: DEFAULT_CATALOG_CONFIG,
    split: DEFAULT_CATALOG_SPLIT,
    offset: String(Math.max(0, Math.trunc(offset))),
    length: String(Math.min(MAX_CATALOG_LIMIT, Math.max(1, Math.trunc(limit)))),
  });
  const normalized = normalizeCatalogQuery(query);
  if (normalized) params.set("query", normalized);
  return `${HF_DATASETS_SERVER}/${normalized ? "search" : "rows"}?${params.toString()}`;
}

function text(value: unknown): string {
  return value === null || value === undefined ? "" : String(value);
}

function integer(value: unknown): number | null {
  return typeof value === "number" && Number.isFinite(value) ? Math.trunc(value) : null;
}

export function parseCatalog(
  payload: unknown,
  offset = 0,
  limit = DEFAULT_CATALOG_LIMIT,
): CatalogPage {
  if (typeof payload !== "object" || payload === null) {
    throw new Error("catalog returned an unexpected payload");
  }
  const data = payload as {
    rows?: Array<{ row?: Record<string, unknown> }>;
    num_rows_total?: unknown;
  };
  const rows = Array.isArray(data.rows) ? data.rows : [];
  const records = rows.map((item) => {
    const row = item?.row ?? {};
    return {
      md5: text(row.md5),
      title: text(row.title),
      author: text(row.author),
      publisher: text(row.publisher),
      year: integer(row.year),
      language: text(row.language),
      extension: text(row.extension),
      filesize: integer(row.filesize),
      collection: text(row.collection),
      id: text(row.id),
    };
  });
  return {
    records,
    total: typeof data.num_rows_total === "number" ? data.num_rows_total : records.length,
    offset,
    limit,
  };
}

export async function fetchCatalog(
  env: CatalogEnv,
  query: string,
  offset: number,
  limit: number,
  fetchImpl: typeof fetch = fetch,
): Promise<CatalogPage> {
  const headers: Record<string, string> = { accept: "application/json" };
  if (env.HF_TOKEN) headers.authorization = `Bearer ${env.HF_TOKEN}`;
  const response = await fetchImpl(catalogUrl(env, query, offset, limit), { headers });
  if (!response.ok) throw new Error(`catalog upstream ${response.status}`);
  return parseCatalog(await response.json(), offset, limit);
}

export function catalogTtl(env: CatalogEnv): number {
  const parsed = Number(env.CATALOG_CACHE_TTL_SECONDS ?? "3600");
  return Number.isFinite(parsed) && parsed > 0 ? parsed : 3600;
}
