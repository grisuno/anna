import { existsSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import {
  decrypt,
  encrypt,
  publicKeyOf,
  secretKeyOf,
  unpackEnvelope,
  type Identity,
} from "../src/lib/crypto";

const dir = process.env.ANNA_INTEROP_DIR;
const run = dir && existsSync(join(dir, "python-identity.json")) ? describe : describe.skip;

run("cross-language envelope", () => {
  it("decrypts a Python envelope and produces one Python can decrypt", async () => {
    const identity = JSON.parse(
      readFileSync(join(dir!, "python-identity.json"), "utf8"),
    ) as Identity;
    const envelope = unpackEnvelope(
      new Uint8Array(readFileSync(join(dir!, "python-envelope.json"))),
    );
    const plaintext = new TextDecoder().decode(await decrypt(envelope, secretKeyOf(identity)));
    expect(plaintext).toBe("interop from python");
    const reply = await encrypt(new TextEncoder().encode("interop from typescript"), [
      publicKeyOf(identity),
    ]);
    writeFileSync(join(dir!, "typescript-envelope.json"), JSON.stringify(reply));
  });
});
