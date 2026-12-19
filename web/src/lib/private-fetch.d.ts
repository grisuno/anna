export interface PrivateProgressEvent {
  type: "progress" | "webseed" | "resumed" | "encrypted-no-key" | "decrypted" | "done";
  verified?: number;
  piecesCount?: number;
  percent?: number;
  webseed?: string;
  skipped?: number;
  totalLength?: number;
  root?: string;
  files?: string[];
}

export interface PrivateFetchResult {
  infoHash: string;
  totalLength: number;
  decrypted: boolean;
  encrypted?: boolean;
  root?: string;
  files: string[];
}

export interface PrivateStorage {
  ensureDir(dir: string): Promise<void>;
  fileSize(path: string): Promise<number>;
  writeAt(path: string, offset: number, bytes: Uint8Array): Promise<void>;
  truncate(path: string, size: number): Promise<void>;
  readAt(path: string, offset: number, length: number): Promise<Uint8Array>;
  readAll(path: string): Promise<Uint8Array>;
  writeAll(path: string, bytes: Uint8Array): Promise<void>;
  rename(from: string, to: string): Promise<void>;
  remove(path: string): Promise<void>;
}

export function privateFetch(options: {
  source: string;
  index?: string;
  key?: string;
  storage: PrivateStorage;
  pollMs?: number;
  onProgress?: (event: PrivateProgressEvent) => void;
  fetchImpl?: typeof fetch;
}): Promise<PrivateFetchResult>;

export function canon(value: unknown): string;
export function safePath(components: Array<Uint8Array | string>): string;
export function normalizeWebseed(url: string): string;
