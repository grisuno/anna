export interface Cache {
  get<T>(key: string): Promise<T | null>;
  set(key: string, value: unknown, ttlSeconds: number): Promise<void>;
}

interface Stored {
  value: unknown;
  expiresAt: number;
}

export class MemoryCache implements Cache {
  private store = new Map<string, Stored>();

  constructor(private readonly now: () => number = Date.now) {}

  async get<T>(key: string): Promise<T | null> {
    const item = this.store.get(key);
    if (!item) return null;
    if (item.expiresAt <= this.now()) {
      this.store.delete(key);
      return null;
    }
    return item.value as T;
  }

  async set(key: string, value: unknown, ttlSeconds: number): Promise<void> {
    this.store.set(key, { value, expiresAt: this.now() + ttlSeconds * 1000 });
    if (this.store.size > 500) {
      const cutoff = this.now();
      for (const [storedKey, stored] of this.store) {
        if (stored.expiresAt <= cutoff) this.store.delete(storedKey);
      }
    }
  }
}

export class KvCache implements Cache {
  constructor(
    private readonly kv: KVNamespace,
    private readonly fallback: Cache,
  ) {}

  async get<T>(key: string): Promise<T | null> {
    const warm = await this.fallback.get<T>(key);
    if (warm !== null) return warm;
    const text = await this.kv.get(key);
    if (text === null) return null;
    const value = JSON.parse(text) as T;
    await this.fallback.set(key, value, 60);
    return value;
  }

  async set(key: string, value: unknown, ttlSeconds: number): Promise<void> {
    await this.kv.put(key, JSON.stringify(value), { expirationTtl: Math.max(60, ttlSeconds) });
    await this.fallback.set(key, value, ttlSeconds);
  }
}

const memory = new MemoryCache();

export function makeCache(env: { INDEX_CACHE?: KVNamespace }): Cache {
  return env.INDEX_CACHE ? new KvCache(env.INDEX_CACHE, memory) : memory;
}
