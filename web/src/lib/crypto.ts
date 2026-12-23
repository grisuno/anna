import { ml_kem768 } from "@noble/post-quantum/ml-kem.js";

export interface Identity {
  v: number;
  alg: string;
  public_key: string;
  secret_key: string;
}

export interface Recipient {
  kem_ct: string;
  nonce: string;
  data: string;
}

export interface Envelope {
  v: number;
  alg: string;
  recipients: Recipient[];
  payload: { nonce: string; data: string };
}

export const IDENTITY_ALG = "ML-KEM-768";
export const ENVELOPE_ALG = "ML-KEM-768+HKDF-SHA256+AES-256-GCM";
const AAD_PREFIX = "anna-e2e-v1";
const CONTAINER_MAGIC = [0x41, 0x4e, 0x4e, 0x41];
const encoder = new TextEncoder();

export function unpackEnvelope(data: Uint8Array): Envelope {
  if (
    data.length >= CONTAINER_MAGIC.length &&
    CONTAINER_MAGIC.every((byte, position) => data[position] === byte)
  ) {
    if (data.length < 12) throw new Error("truncated anna envelope");
    const [version, kemId, suiteId] = data.subarray(4, 7);
    if (version !== 1 || kemId !== 1 || suiteId !== 1) {
      throw new Error("unsupported anna envelope header");
    }
    const length = ((data[8] << 24) | (data[9] << 16) | (data[10] << 8) | data[11]) >>> 0;
    const body = data.subarray(12);
    if (body.length !== length) throw new Error("anna envelope length mismatch");
    return JSON.parse(new TextDecoder().decode(body)) as Envelope;
  }
  return JSON.parse(new TextDecoder().decode(data)) as Envelope;
}

export function toBase64(bytes: Uint8Array): string {
  let binary = "";
  for (const byte of bytes) binary += String.fromCharCode(byte);
  return btoa(binary);
}

export function fromBase64(text: string): Uint8Array {
  const binary = atob(text);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i++) bytes[i] = binary.charCodeAt(i);
  return bytes;
}

export function generateIdentity(): Identity {
  const { publicKey, secretKey } = ml_kem768.keygen();
  return {
    v: 1,
    alg: IDENTITY_ALG,
    public_key: toBase64(publicKey),
    secret_key: toBase64(secretKey),
  };
}

function toBytes(value: Uint8Array): Uint8Array<ArrayBuffer> {
  const copy = new Uint8Array(value.length);
  copy.set(value);
  return copy;
}

export function publicKeyOf(identity: Identity): Uint8Array {
  return fromBase64(identity.public_key);
}

export function secretKeyOf(identity: Identity): Uint8Array {
  return fromBase64(identity.secret_key);
}

export function parsePublicKeys(text: string): Uint8Array[] {
  return text
    .split(/[\s,]+/)
    .map((item) => item.trim())
    .filter(Boolean)
    .map((item) => {
      const key = fromBase64(item);
      if (key.length !== 1184) throw new Error("ML-KEM-768 public keys are 1184 bytes");
      return key;
    });
}

async function deriveKey(sharedSecret: Uint8Array, kemCiphertext: Uint8Array): Promise<CryptoKey> {
  const material = await crypto.subtle.importKey("raw", toBytes(sharedSecret), "HKDF", false, [
    "deriveKey",
  ]);
  return crypto.subtle.deriveKey(
    {
      name: "HKDF",
      hash: "SHA-256",
      salt: toBytes(kemCiphertext),
      info: encoder.encode("anna-e2e-v1"),
    },
    material,
    { name: "AES-GCM", length: 256 },
    false,
    ["encrypt", "decrypt"],
  );
}

async function aesEncrypt(
  key: CryptoKey,
  nonce: Uint8Array,
  plaintext: Uint8Array,
  aad: Uint8Array,
): Promise<Uint8Array> {
  return new Uint8Array(
    await crypto.subtle.encrypt(
      { name: "AES-GCM", iv: toBytes(nonce), additionalData: toBytes(aad) },
      key,
      toBytes(plaintext),
    ),
  );
}

async function aesDecrypt(
  key: CryptoKey,
  nonce: Uint8Array,
  ciphertext: Uint8Array,
  aad: Uint8Array,
): Promise<Uint8Array> {
  return new Uint8Array(
    await crypto.subtle.decrypt(
      { name: "AES-GCM", iv: toBytes(nonce), additionalData: toBytes(aad) },
      key,
      toBytes(ciphertext),
    ),
  );
}

function aad(alg: string, recipients: Recipient[]): Uint8Array {
  const parts = [`${AAD_PREFIX}|${alg}`];
  for (const recipient of recipients) {
    parts.push(`${recipient.kem_ct}:${recipient.nonce}:${recipient.data}`);
  }
  return encoder.encode(parts.join("|"));
}

export async function encrypt(plaintext: Uint8Array, publicKeys: Uint8Array[]): Promise<Envelope> {
  if (publicKeys.length === 0) throw new Error("at least one recipient public key is required");
  const contentKey = crypto.getRandomValues(new Uint8Array(32));
  const contentCryptoKey = await crypto.subtle.importKey(
    "raw",
    toBytes(contentKey),
    "AES-GCM",
    false,
    ["encrypt", "decrypt"],
  );
  const recipients: Recipient[] = [];
  for (const publicKey of publicKeys) {
    const { cipherText: kemCiphertext, sharedSecret } = ml_kem768.encapsulate(publicKey);
    const wrapKey = await deriveKey(sharedSecret, kemCiphertext);
    const nonce = crypto.getRandomValues(new Uint8Array(12));
    const data = await aesEncrypt(wrapKey, nonce, contentKey, kemCiphertext);
    recipients.push({
      kem_ct: toBase64(kemCiphertext),
      nonce: toBase64(nonce),
      data: toBase64(data),
    });
  }
  const nonce = crypto.getRandomValues(new Uint8Array(12));
  const payload = await aesEncrypt(
    contentCryptoKey,
    nonce,
    plaintext,
    aad(ENVELOPE_ALG, recipients),
  );
  return {
    v: 1,
    alg: ENVELOPE_ALG,
    recipients,
    payload: { nonce: toBase64(nonce), data: toBase64(payload) },
  };
}

export async function decrypt(envelope: Envelope, secretKey: Uint8Array): Promise<Uint8Array> {
  if (envelope.v !== 1 || envelope.alg !== ENVELOPE_ALG) {
    throw new Error("unsupported envelope format");
  }
  let contentKey: Uint8Array | null = null;
  for (const recipient of envelope.recipients) {
    const kemCiphertext = fromBase64(recipient.kem_ct);
    const sharedSecret = ml_kem768.decapsulate(kemCiphertext, secretKey);
    const wrapKey = await deriveKey(sharedSecret, kemCiphertext);
    try {
      contentKey = await aesDecrypt(
        wrapKey,
        fromBase64(recipient.nonce),
        fromBase64(recipient.data),
        kemCiphertext,
      );
      break;
    } catch {
      continue;
    }
  }
  if (!contentKey) throw new Error("no recipient key matches this identity");
  const contentCryptoKey = await crypto.subtle.importKey(
    "raw",
    toBytes(contentKey),
    "AES-GCM",
    false,
    ["decrypt"],
  );
  return aesDecrypt(
    contentCryptoKey,
    fromBase64(envelope.payload.nonce),
    fromBase64(envelope.payload.data),
    aad(envelope.alg, envelope.recipients),
  );
}
