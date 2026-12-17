export function registryInfohash(infoHash: string): `0x${string}` {
  const hex = infoHash.replace(/^0x/, "").toLowerCase();
  if (/^[0-9a-f]{40}$/.test(hex)) return `0x${"00".repeat(12)}${hex}`;
  if (/^[0-9a-f]{64}$/.test(hex)) return `0x${hex}`;
  throw new Error("infohash must be 20 or 32 bytes of hex");
}

export function magnetFromInfohash(
  infohash: string,
  options: { name?: string; trackers?: string[] } = {},
): string {
  const hex = infohash.replace(/^0x/, "").toLowerCase();
  if (!/^[0-9a-f]{64}$/.test(hex)) throw new Error("infohash must be 32 bytes of hex");
  const params = new URLSearchParams();
  if (hex.startsWith("00".repeat(12))) {
    params.set("xt", `urn:btih:${hex.slice(24)}`);
  } else {
    params.set("xt", `urn:btmh:1220${hex}`);
  }
  if (options.name) params.set("dn", options.name);
  for (const tracker of options.trackers ?? []) params.append("tr", tracker);
  return `magnet:?${params.toString()}`;
}

export function infohashFromMagnet(uri: string): string {
  const query = uri.slice(uri.indexOf("?") + 1);
  const params = new URLSearchParams(query);
  for (const xt of params.getAll("xt")) {
    if (xt.startsWith("urn:btmh:1220")) {
      const hex = xt.slice("urn:btmh:1220".length);
      if (/^[0-9a-fA-F]{64}$/.test(hex)) return "0x" + hex.toLowerCase();
    }
    if (xt.startsWith("urn:btih:")) {
      const payload = xt.slice("urn:btih:".length);
      if (/^[0-9a-fA-F]{40}$/.test(payload)) {
        return "0x" + "00".repeat(12) + payload.toLowerCase();
      }
    }
  }
  throw new Error("magnet has no supported xt parameter");
}

export function trackerUrlFor(gateway: string): string {
  return `${gateway.replace(/^http/, "ws").replace(/\/$/, "")}/tracker`;
}
