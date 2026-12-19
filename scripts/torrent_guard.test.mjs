// Adversarial tests for the daemon torrent intake guard. Run: node --test scripts/torrent_guard.test.mjs
import { test } from "node:test";
import assert from "node:assert/strict";
import { spawn } from "node:child_process";
import { createServer } from "node:net";
import { mkdtempSync, readdirSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { assertPublicUrl, decodeBounded, inspectAdd, isPrivateAddress } from "./torrent_guard.mjs";

function enc(value) {
  if (Buffer.isBuffer(value)) return Buffer.concat([Buffer.from(`${value.length}:`), value]);
  if (typeof value === "string") return enc(Buffer.from(value));
  if (typeof value === "number") return Buffer.from(`i${value}e`);
  if (Array.isArray(value)) return Buffer.concat([Buffer.from("l"), ...value.map(enc), Buffer.from("e")]);
  const keys = Object.keys(value).sort();
  return Buffer.concat([Buffer.from("d"), ...keys.flatMap((key) => [enc(Buffer.from(key)), enc(value[key])]), Buffer.from("e")]);
}

const validInfo = (over = {}) => ({
  name: Buffer.from("ok.bin"),
  "piece length": 16384,
  pieces: Buffer.alloc(20),
  length: 100,
  ...over,
});
const validTorrent = (info = validInfo()) => enc({ info });
const H = "a".repeat(40);

test("accepts a valid torrent", async () => {
  const result = await inspectAdd(validTorrent());
  assert.ok(result instanceof Uint8Array);
});

test("rejects a .. path component", async () => {
  const info = validInfo({ length: undefined, files: [{ length: 10, path: [Buffer.from(".."), Buffer.from("evil.bin")] }] });
  delete info.length;
  await assert.rejects(() => inspectAdd(validTorrent(info)), /unsafe path/);
});

test("rejects absolute and separator-laden paths", async () => {
  for (const part of ["/etc", "a/b", "a\\b"]) {
    const info = validInfo({ length: undefined, files: [{ length: 10, path: [Buffer.from(part)] }] });
    delete info.length;
    await assert.rejects(() => inspectAdd(validTorrent(info)), /unsafe path/);
  }
});

test("rejects NUL bytes in names", async () => {
  await assert.rejects(() => inspectAdd(validTorrent(validInfo({ name: Buffer.from("a\0b") }))), /unsafe path/);
});

test("rejects non-canonical dicts (duplicate and unsorted keys)", () => {
  assert.throws(() => decodeBounded(Buffer.from("d1:ai1e1:ai2ee")), /non-canonical/);
  assert.throws(() => decodeBounded(Buffer.from("d1:bi1e1:ai2ee")), /non-canonical/);
});

test("rejects string lengths past the end", () => {
  assert.throws(() => decodeBounded(Buffer.from("999999999999:x")), /past the end/);
});

test("rejects deep nesting", () => {
  const bomb = Buffer.from("l".repeat(200) + "e".repeat(200));
  assert.throws(() => decodeBounded(bomb), /too deep/);
});

test("rejects too many entries", () => {
  const list = Buffer.from("l" + "i1e".repeat(200) + "e");
  assert.throws(() => decodeBounded(list, { ...{ maxBytes: 1e6, maxDepth: 8, maxEntries: 100, maxFiles: 10, maxPathDepth: 4, maxFileLength: 1e9 } }), /too many entries/);
});

test("rejects too many files", async () => {
  const files = Array.from({ length: 11 }, (_, index) => ({ length: 1, path: [Buffer.from(`f${index}`)] }));
  const info = validInfo({ length: undefined, files, pieces: Buffer.alloc(20) });
  delete info.length;
  await assert.rejects(
    () => inspectAdd(validTorrent(info), { limits: { maxBytes: 1e6, maxDepth: 8, maxEntries: 1e5, maxFiles: 10, maxPathDepth: 4, maxFileLength: 1e9 } }),
    /more than 10 files/,
  );
});

test("rejects negative lengths and piece mismatches", async () => {
  await assert.rejects(() => inspectAdd(validTorrent(validInfo({ length: -5 }))), /bad file length/);
  await assert.rejects(() => inspectAdd(validTorrent(validInfo({ pieces: Buffer.alloc(40) }))), /piece count/);
  await assert.rejects(() => inspectAdd(validTorrent(validInfo({ pieces: Buffer.alloc(21) }))), /multiple of 20/);
});

test("rejects trailing bytes", () => {
  assert.throws(() => decodeBounded(Buffer.concat([validTorrent(), Buffer.from("junk")])), /trailing bytes/);
});

test("rejects SSRF webseeds and trackers", async () => {
  for (const target of ["http://169.254.169.254/latest/meta-data", "http://127.0.0.1:1/", "http://[::1]/", "http://10.0.0.1/", "file:///etc/passwd"]) {
    const magnet = `magnet:?xt=urn:btih:${H}&ws=${encodeURIComponent(target)}`;
    await assert.rejects(() => inspectAdd(magnet), /private address|local name|scheme not allowed|invalid URL/, target);
  }
  await assert.rejects(() => inspectAdd(`magnet:?xt=urn:btih:${H}&tr=${encodeURIComponent("ftp://example.com/x")}`), /scheme not allowed/);
  await assert.rejects(() => inspectAdd(`magnet:?xt=urn:btih:${H}&ws=${encodeURIComponent("http://localhost:6880/")}`), /local name/);
});

test("accepts a public webseed", async () => {
  await inspectAdd(`magnet:?xt=urn:btih:${H}&ws=${encodeURIComponent("https://example.com/webseed/")}`);
});

test("classifies private addresses", () => {
  for (const address of ["127.0.0.1", "10.1.2.3", "169.254.169.254", "172.16.0.1", "192.168.1.1", "::1", "fd00::1", "fe80::1", "::ffff:127.0.0.1"]) {
    assert.equal(isPrivateAddress(address), true, address);
  }
  for (const address of ["8.8.8.8", "1.1.1.1", "2606:4700::1111"]) {
    assert.equal(isPrivateAddress(address), false, address);
  }
});

test("daemon rejects malicious adds before WebTorrent sees them", async () => {
  const tmp = mkdtempSync(join(tmpdir(), "anna-guard-"));
  const port = await new Promise((resolve) => {
    const probe = createServer();
    probe.listen(0, "127.0.0.1", () => { const { port } = probe.address(); probe.close(() => resolve(port)); });
  });
  const child = spawn(process.execPath, [join(import.meta.dirname, "anna_daemon.mjs")], {
    cwd: tmp,
    env: { ...process.env, PORT: String(port), ANNA_DAEMON_TOKEN: "test-token", ANNA_DAEMON_DOWNLOAD_DIR: join(tmp, "dl") },
    stdio: ["ignore", "pipe", "pipe"],
  });
  try {
    await new Promise((resolve, reject) => {
      const timer = setTimeout(() => reject(new Error("daemon did not start")), 15000);
      child.stdout.on("data", (chunk) => { if (String(chunk).includes("anna daemon:")) { clearTimeout(timer); resolve(); } });
      child.on("exit", () => reject(new Error("daemon exited")));
    });
    const post = (body) => fetch(`http://127.0.0.1:${port}/api/add`, {
      method: "POST",
      headers: { authorization: "Bearer test-token" },
      body,
    });
    const evil = validTorrent((() => {
      const info = validInfo({ length: undefined, files: [{ length: 10, path: [Buffer.from(".."), Buffer.from("evil.bin")] }] });
      delete info.length;
      return info;
    })());
    assert.equal((await post(evil)).status, 400);
    const ssrf = `magnet:?xt=urn:btih:${H}&ws=${encodeURIComponent("http://169.254.169.254/")}`;
    assert.equal((await post(ssrf)).status, 400);
    assert.equal((await post(validTorrent())).status, 200);
    assert.equal((await fetch(`http://127.0.0.1:${port}/api/add`, { method: "POST", body: validTorrent() })).status, 401);
    assert.equal((await fetch(`http://127.0.0.1:${port}/api/torrents`)).status, 401);
    assert.equal((await fetch(`http://127.0.0.1:${port}/api/torrents`, { headers: { authorization: "Bearer test-token" } })).status, 200);
    assert.equal((await fetch(`http://127.0.0.1:${port}/api/file?hash=x&path=y`)).status, 401);
    const stray = readdirSync(tmp).filter((name) => name !== "dl");
    assert.deepEqual(stray, [], `unexpected files next to the sandbox: ${stray}`);
  } finally {
    child.kill("SIGKILL");
    rmSync(tmp, { recursive: true, force: true });
  }
});

test("rejects backslash components (windows traversal)", async () => {
  for (const part of ["..\\evil", "a\\b"]) {
    const info = validInfo({ length: undefined, files: [{ length: 10, path: [Buffer.from(part)] }] });
    delete info.length;
    await assert.rejects(() => inspectAdd(validTorrent(info)), /unsafe path/);
  }
});

test("fails closed when a hostname cannot be resolved", async () => {
  await assert.rejects(() => assertPublicUrl("http://nope.invalid/", { resolve: true }), /could not resolve/);
});

test("metadata guard destroys a torrent with unsafe paths", async () => {
  const { guardMetadata } = await import("./torrent_guard.mjs");
  const evil = {
    name: "../evil",
    files: [{ path: "../evil/x.bin", length: 10 }],
    destroyed: false,
    destroy() { this.destroyed = true; },
  };
  assert.throws(() => guardMetadata(evil), /unsafe path/);
  assert.equal(evil.destroyed, true);
  const good = { name: "ok", files: [{ path: "ok/a.bin", length: 10 }], destroyed: false, destroy() { this.destroyed = true; } };
  assert.deepEqual(guardMetadata(good), { name: "ok", totalLength: 10 });
  assert.equal(good.destroyed, false);
});
