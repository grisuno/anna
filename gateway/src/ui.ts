export const INDEX_HTML = `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="referrer" content="no-referrer">
<title>anna index</title>
<link rel="stylesheet" href="/app.css">
</head>
<body>
<header>
<h1>anna</h1>
<p class="sub">P2P file index. No accounts. No cookies. Keys stay in your browser.</p>
</header>
<main>
<form id="search" role="search">
<label for="q">Search by infohash, CID, submitter or collection</label>
<div class="row">
<input id="q" name="q" autocomplete="off" spellcheck="false" placeholder="0x... or ipfs://...">
<button type="submit">Search</button>
</div>
</form>
<section>
<div id="status" class="status">Loading latest entries...</div>
<table>
<thead>
<tr><th>Infohash</th><th>Metadata</th><th>License</th><th>Submitter</th><th>Status</th><th>Download</th></tr>
</thead>
<tbody id="entries"></tbody>
</table>
</section>
</main>
<footer>
<p>Verify everything: the infohash is the content root and the index can be rebuilt from chain events.</p>
</footer>
<script src="/app.js"></script>
</body>
</html>
`;

export const APP_CSS = `:root {
  color-scheme: dark;
  --bg: #0b0d10;
  --panel: #12161c;
  --line: #232a33;
  --text: #e6edf3;
  --muted: #8b98a5;
  --accent: #6ee7b7;
  --warn: #f59e0b;
}
* { box-sizing: border-box; }
body {
  margin: 0 auto;
  max-width: 1040px;
  padding: 2rem 1.25rem 4rem;
  background: var(--bg);
  color: var(--text);
  font: 15px/1.5 ui-sans-serif, system-ui, -apple-system, "Segoe UI", sans-serif;
}
header { border-bottom: 1px solid var(--line); padding-bottom: 1rem; margin-bottom: 1.5rem; }
h1 { margin: 0; font-size: 1.6rem; letter-spacing: -0.03em; }
.sub { margin: 0.35rem 0 0; color: var(--muted); }
form label { display: block; color: var(--muted); margin-bottom: 0.4rem; font-size: 0.85rem; }
.row { display: flex; gap: 0.5rem; }
input {
  flex: 1;
  padding: 0.65rem 0.8rem;
  background: var(--panel);
  border: 1px solid var(--line);
  border-radius: 8px;
  color: var(--text);
  font: inherit;
}
input:focus { outline: 2px solid var(--accent); outline-offset: 1px; }
button {
  padding: 0.65rem 1.1rem;
  border: 0;
  border-radius: 8px;
  background: var(--accent);
  color: #06281c;
  font: inherit;
  font-weight: 600;
  cursor: pointer;
}
.status { margin: 1.25rem 0 0.5rem; color: var(--muted); font-size: 0.9rem; }
table { width: 100%; border-collapse: collapse; font-size: 0.9rem; }
th, td { text-align: left; padding: 0.55rem 0.5rem; border-bottom: 1px solid var(--line); }
th { color: var(--muted); font-weight: 500; }
.mono { font-family: ui-monospace, SFMono-Regular, Menlo, monospace; }
.ok { color: var(--accent); }
.warn { color: var(--warn); }
footer { margin-top: 2.5rem; color: var(--muted); font-size: 0.85rem; }
@media (max-width: 640px) {
  table { display: block; overflow-x: auto; }
}
`;

export const APP_JS = `const LICENSES = ["unknown", "cc0", "cc-by", "cc-by-sa", "mit", "apache-2.0", "proprietary"];
const form = document.getElementById("search");
const input = document.getElementById("q");
const status = document.getElementById("status");
const tbody = document.getElementById("entries");

function cell(text, className) {
  const td = document.createElement("td");
  td.textContent = text;
  if (className) td.className = className;
  return td;
}

function magnetFor(infohash) {
  const hex = String(infohash || "").replace(/^0x/, "");
  const xt = hex.slice(0, 24) === "000000000000000000000000"
    ? "urn:btih:" + hex.slice(-40)
    : "urn:btmh:1220" + hex;
  const scheme = location.protocol === "https:" ? "wss" : "ws";
  return "magnet:?xt=" + xt + "&tr=" + encodeURIComponent(scheme + "://" + location.host + "/tracker");
}

function short(value, size) {
  const width = size || 10;
  if (!value || value.length <= width * 2 + 2) return value || "";
  return value.slice(0, width) + "..." + value.slice(-width);
}

async function load(query) {
  status.textContent = "Loading...";
  tbody.replaceChildren();
  try {
    const response = await fetch("/api/entries?limit=20&q=" + encodeURIComponent(query || ""));
    if (!response.ok) throw new Error("HTTP " + response.status);
    const data = await response.json();
    status.textContent = data.entries.length + " entr" + (data.entries.length === 1 ? "y" : "ies");
    for (const entry of data.entries) {
      const tr = document.createElement("tr");
      tr.append(cell(short(entry.infohash), "mono"));
      tr.append(cell(short(entry.metadataCID, 14), "mono"));
      tr.append(cell(LICENSES[entry.license] || String(entry.license)));
      tr.append(cell(short(entry.submitter), "mono"));
      tr.append(cell(entry.withdrawn ? "withdrawn" : "active", entry.withdrawn ? "warn" : "ok"));
      const magnetCell = document.createElement("td");
      const magnetLink = document.createElement("a");
      magnetLink.href = magnetFor(entry.infohash);
      magnetLink.textContent = "magnet";
      magnetCell.append(magnetLink);
      tr.append(magnetCell);
      tbody.append(tr);
    }
  } catch (error) {
    status.textContent = "Could not load the index: " + error.message;
  }
}

form.addEventListener("submit", (event) => {
  event.preventDefault();
  load(input.value);
});
load();
`;
