import { describe, expect, it } from "vitest";
import {
  infohashFromMagnet,
  magnetFromInfohash,
  registryInfohash,
  trackerUrlFor,
} from "../src/lib/magnet";

const V2 = "ab".repeat(32);
const V1 = "11".repeat(20);

function xtOf(uri: string): string {
  return new URLSearchParams(uri.slice(uri.indexOf("?") + 1)).get("xt") ?? "";
}

describe("registryInfohash", () => {
  it("left pads v1 hashes to bytes32", () => {
    expect(registryInfohash(V1)).toBe("0x" + "00".repeat(12) + V1);
  });

  it("keeps v2 hashes", () => {
    expect(registryInfohash("0x" + V2)).toBe("0x" + V2);
  });

  it("rejects other lengths", () => {
    expect(() => registryInfohash("abcd")).toThrow();
  });
});

describe("magnetFromInfohash", () => {
  it("builds btmh magnets for v2 hashes", () => {
    const uri = magnetFromInfohash("0x" + V2, { name: "file.txt", trackers: ["wss://t"] });
    expect(xtOf(uri)).toBe(`urn:btmh:1220${V2}`);
    expect(uri).toContain("dn=file.txt");
    expect(uri).toContain("tr=wss%3A%2F%2Ft");
  });

  it("builds btih magnets for left padded v1 hashes", () => {
    const uri = magnetFromInfohash("0x" + "00".repeat(12) + V1);
    expect(xtOf(uri)).toBe(`urn:btih:${V1}`);
  });

  it("rejects short hashes", () => {
    expect(() => magnetFromInfohash("0x1234")).toThrow();
  });
});

describe("infohashFromMagnet", () => {
  it("roundtrips v2", () => {
    expect(infohashFromMagnet(magnetFromInfohash("0x" + V2))).toBe("0x" + V2);
  });

  it("roundtrips v1 as a padded bytes32", () => {
    expect(infohashFromMagnet(magnetFromInfohash("0x" + "00".repeat(12) + V1))).toBe(
      "0x" + "00".repeat(12) + V1,
    );
  });

  it("rejects unsupported magnets", () => {
    expect(() => infohashFromMagnet("magnet:?dn=no-xt")).toThrow();
  });
});

describe("trackerUrlFor", () => {
  it("maps http to ws and strips trailing slashes", () => {
    expect(trackerUrlFor("http://127.0.0.1:8787/")).toBe("ws://127.0.0.1:8787/tracker");
    expect(trackerUrlFor("https://gateway.example")).toBe("wss://gateway.example/tracker");
  });
});
