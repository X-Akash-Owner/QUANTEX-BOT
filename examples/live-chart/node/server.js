/*
 * QUANTEX API - server for index.html (Node.js 22+, no packages needed)
 *
 * Serves index.html and the data it needs. Your key stays on the server.
 * Live prices: ONE QUANTEX live socket (wss://live.quantexbot.pro/v1/ticks) for the 20 pairs with the best payout,
 * shared by every visitor: each tick is passed on to all open charts the moment it arrives (do=events).
 * Candles and pairs are cached for a moment, so 1 or 1000 visitors make the same few API requests.
 *
 * Run
 *   export QX_API_KEY="qx_live_..."      (Windows: set QX_API_KEY=qx_live_...)
 *   node server.js                       then open http://localhost:8000
 */
const http = require("http");
const fs = require("fs");
const path = require("path");

const QX_API = process.env.QX_API || "https://api.quantexbot.pro/v1";
const QX_LIVE = process.env.QX_LIVE || "wss://live.quantexbot.pro/v1/ticks";
const KEY = process.env.QX_API_KEY;
const BROKER = process.env.QX_BROKER || "quotex"; // quotex, tradowix, binolla, olymptrade or pocketoption
const cache = new Map();

/** GET from the QUANTEX API, cached and shared by all visitors. */
async function quantex(apiPath, params, cacheSeconds) {
  const url = `${QX_API}${apiPath}?${new URLSearchParams(params)}`;
  const hit = cache.get(url);
  if (hit && Date.now() - hit.at < cacheSeconds * 1000) return hit.data;
  const body = await (await fetch(url, { headers: { Authorization: `Bearer ${KEY}` } })).json();
  if (!body.ok) throw new Error(body.error.message);
  cache.set(url, { at: Date.now(), data: body.data });
  return body.data;
}

/** The pairs the chart offers: open, best payout first, at most 20 (one live socket carries 20 pairs). */
async function pairs() {
  const list = await quantex("/pairs", { broker: BROKER, open: "true" }, 60);
  return [...list].sort((a, b) => (b.payout || 0) - (a.payout || 0)).slice(0, 20)
    .map((p) => ({ symbol: p.symbol, name: p.name, payout: p.payout }));
}

// ---- the live socket: one for everybody --------------------------------------------------------------
const viewers = new Set();   // open do=events streams: { res, pair }
let socketPairs = "";

async function openSocket() {
  try {
    socketPairs = (await pairs()).map((p) => p.symbol).join(",");
  } catch (e) {
    console.error("pairs:", e.message);
    return setTimeout(openSocket, 10000);
  }
  const ws = new WebSocket(`${QX_LIVE}?${new URLSearchParams({ api_key: KEY, broker: BROKER, pairs: socketPairs })}`);
  ws.onmessage = (e) => {
    const msg = JSON.parse(e.data);
    if (msg.type === "error") return console.error("live socket:", msg.code, msg.message);
    if (msg.type !== "ticks") return;
    for (const v of viewers) {            // each chart gets the ticks of its own pair
      const mine = msg.ticks.filter((t) => t.symbol === v.pair);
      if (mine.length) v.res.write(`data: ${JSON.stringify(mine)}\n\n`);
    }
  };
  ws.onclose = () => setTimeout(openSocket, 2000);   // connection lost: open it again (pairs list refreshed)
}

function events(req, res, pair) {
  res.writeHead(200, { "Content-Type": "text/event-stream", "Cache-Control": "no-store", Connection: "keep-alive" });
  res.write(": live\n\n");
  const v = { res, pair };
  viewers.add(v);
  const ping = setInterval(() => res.write(": ping\n\n"), 20000);
  req.on("close", () => { clearInterval(ping); viewers.delete(v); });
}

async function api(q) {
  // Only accept what the page needs: nobody can use your key for anything else.
  const pair = /^[A-Za-z0-9_]{3,30}$/.test(q.get("pair") || "") ? q.get("pair") : null;
  const tf = ["M1", "M2", "M3", "M4", "M5", "M7", "M9", "M10", "M15", "M20", "M22", "M30", "M35", "M40", "M50", "H1", "H4"].includes(q.get("tf")) ? q.get("tf") : "M1";
  const limit = Math.max(1, Math.min(1000, Number(q.get("limit")) || 500));
  const what = q.get("do");
  if (what === "pairs") return pairs();
  if (what === "candles") {
    if (!pair) throw new Error("pair missing");
    const data = await quantex("/candles", { broker: BROKER, pair, tf, limit }, 5);
    return data.candles.map((c) => [c.epoch, c.open, c.high, c.low, c.close]);
  }
  throw new Error("unknown request");
}

http.createServer(async (req, res) => {
  const url = new URL(req.url, "http://localhost");
  if (url.pathname === "/") {
    res.writeHead(200, { "Content-Type": "text/html; charset=utf-8" });
    fs.createReadStream(path.join(__dirname, "index.html")).pipe(res);
    return;
  }
  if (url.pathname !== "/api.php") { res.writeHead(404).end(); return; } // same address as the PHP version
  const pair = url.searchParams.get("pair") || "";
  if (url.searchParams.get("do") === "events" && /^[A-Za-z0-9_]{3,30}$/.test(pair)) return events(req, res, pair);
  let out;
  try {
    out = { ok: true, data: await api(url.searchParams) };
  } catch (e) {
    out = { ok: false, error: e.message };
  }
  res.writeHead(200, { "Content-Type": "application/json", "Cache-Control": "no-store" });
  res.end(JSON.stringify(out));
}).listen(Number(process.env.PORT || 8000), () => console.log("Open http://localhost:" + (process.env.PORT || 8000)));

openSocket();
