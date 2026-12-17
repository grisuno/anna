import { describe, expect, it } from "vitest";
import { safeFileName } from "../src/lib/files";

describe("safeFileName", () => {
  it("strips directories and traversal", () => {
    expect(safeFileName("../../etc/passwd")).toBe("passwd");
    expect(safeFileName("a/b/c.txt")).toBe("c.txt");
    expect(safeFileName("a\\b\\c.txt")).toBe("c.txt");
  });

  it("strips control characters", () => {
    expect(safeFileName("bad\u0000name.txt")).toBe("badname.txt");
  });

  it("falls back for empty or dot names", () => {
    expect(safeFileName("")).toBe("download.bin");
    expect(safeFileName("..")).toBe("download.bin");
    expect(safeFileName("dir/")).toBe("download.bin");
    expect(safeFileName(".", "x.bin")).toBe("x.bin");
  });
});
