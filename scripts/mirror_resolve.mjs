// Builds the ordered webseed candidate list for fetch_private: the torrent's
// url-list first, then --webseed extras, then IPFS mirror gateways.

export function normalizeWebseed(url) {
  try {
    const parsed = new URL(url);
    if (!parsed.pathname.endsWith("/")) {
      const last = parsed.pathname.split("/").pop() ?? "";
      parsed.pathname = last.includes(".")
        ? parsed.pathname.replace(/\/[^/]*$/, "/")
        : parsed.pathname + "/";
    }
    return parsed.toString();
  } catch {
    return url;
  }
}

export function resolveCandidates({ webseed = "", extraWebseeds = [], ipfsGateways = [], mirrors = [] }) {
  const list = [];
  for (const base of [webseed, ...extraWebseeds].filter(Boolean)) list.push({ url: normalizeWebseed(base) });
  for (const gateway of ipfsGateways) {
    for (const mirror of mirrors) {
      if (mirror?.kind !== "ipfs" || !mirror?.cid) continue;
      list.push({
        url: normalizeWebseed(`${gateway.replace(/\/$/, "")}/ipfs/${mirror.cid}/`),
        mirror: `ipfs://${mirror.cid}`,
      });
    }
  }
  return list;
}
