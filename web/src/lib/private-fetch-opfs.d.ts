import type { PrivateStorage } from "./private-fetch";

export interface OpfsStorage extends PrivateStorage {
  exportFile(path: string): Promise<File>;
}

export function opfsStorage(rootName?: string): Promise<OpfsStorage>;
