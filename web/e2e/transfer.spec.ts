import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { expect, test } from "@playwright/test";

const HERE = dirname(fileURLToPath(import.meta.url));
const README = resolve(HERE, "../../README.md");

function sha256(path: string): string {
  return createHash("sha256").update(readFileSync(path)).digest("hex");
}

test("two browsers share the project README over WebTorrent", async ({ browser, baseURL }) => {
  const recordVideo =
    process.env.PLAYWRIGHT_VIDEO === "1"
      ? { dir: test.info().outputPath("video") }
      : undefined;
  const seederContext = await browser.newContext({ recordVideo });
  const downloaderContext = await browser.newContext({ recordVideo });
  const seeder = await seederContext.newPage();
  const downloader = await downloaderContext.newPage();

  let magnet = process.env.EXTERNAL_MAGNET ?? "";
  if (!magnet) {
    await seeder.goto(baseURL!);
    await seeder.locator("nav").getByRole("button", { name: "Seed" }).click();
    await seeder.locator('main input[type="file"]').first().setInputFiles(README);
    await seeder.locator("main").getByRole("button", { name: "Seed", exact: true }).click();

    const magnetField = seeder.locator("main .panel textarea[readonly]").first();
    await expect(magnetField).toHaveValue(/^magnet:\?/, { timeout: 60_000 });
    magnet = await magnetField.inputValue();
    expect(magnet).toContain("xt=urn:btih:");
  }

  await downloader.goto(baseURL!);
  await downloader.locator("nav").getByRole("button", { name: "Download" }).click();
  await downloader.getByPlaceholder("magnet:?xt=...").fill(magnet);
  await downloader.getByRole("button", { name: "Add", exact: true }).click();

  await expect
    .poll(
      async () =>
        downloader
          .locator("main progress")
          .evaluate((element) => (element as HTMLProgressElement).value)
          .catch(() => 0),
      { timeout: 120_000 },
    )
    .toBe(1);

  await expect(downloader.getByText("README.md")).toBeVisible();

  const downloadPromise = downloader.waitForEvent("download");
  await downloader.getByRole("button", { name: "Save", exact: true }).click();
  const download = await downloadPromise;
  const saved = test.info().outputPath("README.downloaded.md");
  await download.saveAs(saved);
  expect(sha256(saved)).toBe(sha256(README));

  await seederContext.close();
  await downloaderContext.close();
});
