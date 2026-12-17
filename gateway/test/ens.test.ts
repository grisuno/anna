import { describe, expect, it } from "vitest";
import { normalizeEnsName } from "../src/ens";

describe("normalizeEnsName", () => {
  it("normalizes .eth names", () => {
    expect(normalizeEnsName("Vitalik.eth")).toBe("vitalik.eth");
    expect(normalizeEnsName("anna.eth")).toBe("anna.eth");
  });

  it("rejects non .eth names", () => {
    expect(normalizeEnsName("anna.com")).toBeNull();
    expect(normalizeEnsName("localhost")).toBeNull();
  });

  it("rejects malformed names", () => {
    expect(normalizeEnsName(".eth")).toBeNull();
  });
});
