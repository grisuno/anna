const url = process.argv[2];
if (!url) throw new Error("usage: node tracker_smoke.mjs ws://host/tracker");
const infoHash = "aa".repeat(32);

const alice = new WebSocket(url);
const bob = new WebSocket(url);
const messages = [];

function once(socket, event) {
  return new Promise((resolve, reject) => {
    const timer = setTimeout(() => reject(new Error(`timeout waiting for ${event}`)), 5000);
    socket.addEventListener(
      event,
      () => {
        clearTimeout(timer);
        resolve();
      },
      { once: true },
    );
    socket.addEventListener(
      "error",
      () => {
        clearTimeout(timer);
        reject(new Error(`websocket error waiting for ${event}`));
      },
      { once: true },
    );
  });
}

function announce(socket, peerId, offers = []) {
  socket.send(
    JSON.stringify({
      action: "announce",
      info_hash: infoHash,
      peer_id: peerId,
      offers,
      numwant: 10,
    }),
  );
}

async function waitFor(predicate, label) {
  const deadline = Date.now() + 5000;
  while (Date.now() < deadline) {
    if (messages.some(predicate)) return messages.find(predicate);
    await new Promise((resolve) => setTimeout(resolve, 25));
  }
  throw new Error(`timeout waiting for ${label}`);
}

await Promise.all([once(alice, "open"), once(bob, "open")]);
alice.addEventListener("message", (event) => messages.push(JSON.parse(event.data)));
bob.addEventListener("message", (event) => messages.push(JSON.parse(event.data)));

announce(alice, "peer-a");
announce(bob, "peer-b");
await new Promise((resolve) => setTimeout(resolve, 100));

announce(alice, "peer-a", [{ offer: "sdp-a", offer_id: "o1" }]);
const offer = await waitFor((message) => message.offer === "sdp-a", "offer relay");

bob.send(
  JSON.stringify({
    action: "announce",
    info_hash: infoHash,
    peer_id: "peer-b",
    to_peer_id: "peer-a",
    answer: "sdp-b",
    offer_id: offer.offer_id,
  }),
);
await waitFor((message) => message.answer === "sdp-b", "answer relay");

alice.close();
bob.close();
console.log("tracker relay OK");
