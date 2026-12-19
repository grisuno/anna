import { test, expect } from "@playwright/test";
import { spawn, type ChildProcess } from "node:child_process";
import { existsSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { createServer } from "node:net";
import { tmpdir } from "node:os";
import { join, dirname } from "node:path";
import { createHash, randomBytes } from "node:crypto";
import { fileURLToPath } from "node:url";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..", "..");
const TOKEN = "ui-token";

function freePort(): Promise<number> {
  return new Promise((resolve) => {
    const probe = createServer();
    probe.listen(0, "127.0.0.1", () => {
      const { port } = probe.address() as { port: number };
      probe.close(() => resolve(port));
    });
  });
}

test("daemon ui: token hint, torrent table and a working file download", async ({ page }) => {
  const tmp = mkdtempSync(join(tmpdir(), "anna-daemon-ui-"));
  const port = await freePort();
  const payload = randomBytes(1 << 20);
  writeFileSync(join(tmp, "sample.bin"), payload);
  const expected = createHash("sha256").update(payload).digest("hex");
  const children: ChildProcess[] = [];
  const run = (args: string[], options: { cwd?: string; env?: NodeJS.ProcessEnv } = {}) => {
    const child = spawn("node", args, { stdio: "ignore", ...options });
    children.push(child);
    return child;
  };
  const auth = { authorization: `Bearer ${TOKEN}` };

  try {
    run([join(ROOT, "scripts/seed_node.mjs"), join(tmp, "sample.bin"), "--out-dir", join(tmp, "seed"), "--private"]);
    for (let i = 0; i < 60 && !existsSync(join(tmp, "seed/sample.bin.magnet")); i++) await new Promise((r) => setTimeout(r, 500));
    const magnet = readFileSync(join(tmp, "seed/sample.bin.magnet"), "utf8").trim();

    run([join(ROOT, "scripts/anna_daemon.mjs")], { cwd: tmp, env: { ...process.env, PORT: String(port), ANNA_DAEMON_TOKEN: TOKEN } });
    for (let i = 0; i < 60; i++) {
      try {
        if ((await fetch(`http://127.0.0.1:${port}/api/torrents`, { headers: auth })).ok) break;
      } catch {}
      await new Promise((r) => setTimeout(r, 250));
    }
    await fetch(`http://127.0.0.1:${port}/api/add`, { method: "POST", headers: auth, body: magnet });
    for (let i = 0; i < 60; i++) {
      const data = await (await fetch(`http://127.0.0.1:${port}/api/torrents`, { headers: auth })).json();
      if (data.torrents.some((torrent: { done: boolean }) => torrent.done)) break;
      await new Promise((r) => setTimeout(r, 500));
    }

    await page.goto(`http://127.0.0.1:${port}/`);
    await expect(page.getByText("token required")).toBeVisible({ timeout: 15_000 });
    await page.fill("#k", TOKEN);
    await page.locator("#k").press("Tab");
    await expect(page.getByRole("link", { name: "sample.bin" })).toBeVisible({ timeout: 15_000 });
    const downloadPromise = page.waitForEvent("download", { timeout: 15_000 });
    await page.getByRole("link", { name: "sample.bin" }).click();
    const download = await downloadPromise;
    expect(download.suggestedFilename()).toBe("sample.bin");
    const path = await download.path();
    expect(createHash("sha256").update(readFileSync(path)).digest("hex")).toBe(expected);
  } finally {
    for (const child of children) child.kill("SIGKILL");
    rmSync(tmp, { recursive: true, force: true });
  }
});
