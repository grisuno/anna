import { describe, expect, it } from "vitest";
import { APP_CSS, APP_JS, INDEX_HTML } from "../src/ui";

describe("gateway UI", () => {
  it("uses external assets so the CSP can stay strict", () => {
    expect(INDEX_HTML).not.toContain("<script>");
    expect(INDEX_HTML).toContain('src="/app.js"');
    expect(INDEX_HTML).toContain('href="/app.css"');
    expect(INDEX_HTML).not.toContain("onclick=");
  });

  it("renders untrusted values with textContent only", () => {
    expect(APP_JS).not.toContain("innerHTML");
    expect(APP_JS).toContain("textContent");
  });

  it("ships dark-mode styles", () => {
    expect(APP_CSS).toContain("color-scheme: dark");
  });
});
