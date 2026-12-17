import { describe, expect, it } from "vitest";
import {
  decrypt,
  encrypt,
  fromBase64,
  generateIdentity,
  parsePublicKeys,
  publicKeyOf,
  secretKeyOf,
  toBase64,
} from "../src/lib/crypto";

const encoder = new TextEncoder();
const decoder = new TextDecoder();

describe("PQ envelope", () => {
  it("roundtrips a payload", async () => {
    const identity = generateIdentity();
    const envelope = await encrypt(encoder.encode("secret"), [publicKeyOf(identity)]);
    expect(envelope.alg).toBe("ML-KEM-768+HKDF-SHA256+AES-256-GCM");
    expect(decoder.decode(await decrypt(envelope, secretKeyOf(identity)))).toBe("secret");
  });

  it("supports multiple recipients", async () => {
    const alice = generateIdentity();
    const bob = generateIdentity();
    const envelope = await encrypt(encoder.encode("shared"), [
      publicKeyOf(alice),
      publicKeyOf(bob),
    ]);
    expect(envelope.recipients).toHaveLength(2);
    expect(decoder.decode(await decrypt(envelope, secretKeyOf(alice)))).toBe("shared");
    expect(decoder.decode(await decrypt(envelope, secretKeyOf(bob)))).toBe("shared");
  });

  it("rejects a wrong identity", async () => {
    const alice = generateIdentity();
    const bob = generateIdentity();
    const envelope = await encrypt(encoder.encode("secret"), [publicKeyOf(alice)]);
    await expect(decrypt(envelope, secretKeyOf(bob))).rejects.toThrow();
  });

  it("rejects tampered payloads", async () => {
    const identity = generateIdentity();
    const envelope = await encrypt(encoder.encode("secret"), [publicKeyOf(identity)]);
    const raw = fromBase64(envelope.payload.data);
    raw[0] ^= 1;
    envelope.payload.data = toBase64(raw);
    await expect(decrypt(envelope, secretKeyOf(identity))).rejects.toThrow();
  });

  it("parses public keys and rejects wrong sizes", () => {
    const identity = generateIdentity();
    expect(parsePublicKeys(identity.public_key)).toHaveLength(1);
    expect(parsePublicKeys("")).toHaveLength(0);
    expect(() => parsePublicKeys("AAAA")).toThrow();
  });
});
