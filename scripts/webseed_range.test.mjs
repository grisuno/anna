import assert from "node:assert/strict";
import { createReadStream, mkdtempSync, writeFileSync } from "node:fs";
import { createServer } from "node:http";
import { tmpdir } from "node:os";
import { join } from "node:path";
import test, { after } from "node:test";
import { client, parseRange, serveFile } from "./anna_daemon.mjs";

after(() => client.destroy());

test("parseRange", () => {
  assert.equal(parseRange(undefined, 100), null);
  assert.equal(parseRange("bytes=0-9", 100).start, 0);
  assert.equal(parseRange("bytes=0-9", 100).end, 9);
  assert.equal(parseRange("bytes=90-", 100).end, 99);
  assert.equal(parseRange("bytes=-10", 100).start, 90);
  assert.equal(parseRange("bytes=50-500", 100).end, 99);
  assert.equal(parseRange("bytes=-500", 100).start, 0);
  assert.equal(parseRange("bytes=100-", 100), "invalid");
  assert.equal(parseRange("bytes=20-10", 100), "invalid");
  assert.equal(parseRange("bytes=-", 100), "invalid");
  assert.equal(parseRange("bytes=0-1,5-6", 100), null);
  assert.equal(parseRange("items=0-1", 100), null);
});

async function withServer(fn) {
  const dir = mkdtempSync(join(tmpdir(), "anna-range-"));
  const path = join(dir, "blob.bin");
  const content = Buffer.from(Array.from({ length: 4096 }, (_, i) => i % 251));
  writeFileSync(path, content);
  const file = {
    length: content.length,
    createReadStream: ({ start, end } = {}) => createReadStream(path, { start, end }),
  };
  const server = createServer((req, res) => serveFile(req, res, file));
  await new Promise((resolve) => server.listen(0, "127.0.0.1", resolve));
  const base = `http://127.0.0.1:${server.address().port}`;
  try {
    await fn(base, content);
  } finally {
    await new Promise((resolve) => server.close(resolve));
  }
}

test("serveFile", async () => {
  await withServer(async (base, content) => {
    const full = await fetch(base);
    assert.equal(full.status, 200);
    assert.equal(full.headers.get("accept-ranges"), "bytes");
    assert.equal(full.headers.get("content-length"), String(content.length));
    assert.deepEqual(Buffer.from(await full.arrayBuffer()), content);

    const part = await fetch(base, { headers: { range: "bytes=0-1023" } });
    assert.equal(part.status, 206);
    assert.equal(part.headers.get("content-range"), `bytes 0-1023/${content.length}`);
    assert.equal(part.headers.get("content-length"), "1024");
    assert.deepEqual(Buffer.from(await part.arrayBuffer()), content.subarray(0, 1024));

    const tail = await fetch(base, { headers: { range: "bytes=-16" } });
    assert.equal(tail.status, 206);
    assert.deepEqual(Buffer.from(await tail.arrayBuffer()), content.subarray(content.length - 16));

    const bad = await fetch(base, { headers: { range: `bytes=${content.length}-` } });
    assert.equal(bad.status, 416);
    assert.equal(bad.headers.get("content-range"), `bytes */${content.length}`);
  });
});
