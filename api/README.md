<sub>[🏠 Home](../README.md) · [📚 Docs](../docs/README.md) · [📘 User Guide](../docs/user-guide.md) · [🤖 Auto Trading](../docs/guide/14-auto-trading.md) · [🧩 Studio](../docs/studio.md) · [🔌 API](README.md) · [💰 Pricing](../docs/pricing.md) · [📝 Changelog](../CHANGELOG.md)</sub>

# 🔌 QUANTEX Developer API

> This page is the full API documentation, generated from the live API catalog. Always-current HTML version:
> [quantexbot.pro/docs/api](https://quantexbot.pro/docs/api) · OpenAPI 3.1: [openapi.json](openapi.json) ·
> AI apps: [MCP server](mcp-server.md) · Code: [examples](../examples/README.md)

> [!IMPORTANT]
> **Live prices = ONE WebSocket:** `wss://live.quantexbot.pro/v1/ticks?api_key=YOUR_KEY&broker=quotex&pairs=EURUSD_otc`.
> The old Server-Sent Events tick stream (`/v1/stream/ticks`) and the ticket socket answer **410 Gone from 14 December 2026**.

Base URL: `https://api.quantexbot.pro/v1` · OpenAPI: https://api.quantexbot.pro/v1/openapi.json · Generated 2026-12-08 08:33 UTC from the live API catalog.

## Introduction

The QUANTEX API gives your apps, charts and Telegram bots the same market data QUANTEX uses: the brokers and their OTC / Live pairs, current payouts, OHLC candles in 17 timeframes (M1, M2, M3, M4, M5, M7, M9, M10, M15, M20, M22, M30, M35, M40, M50, H1, H4; up to 5,000 candles per request), historical candles and live ticks. Every endpoint, parameter and example is listed in the **Endpoint reference** below.


It also makes live signals on request with the strategy, timeframe and market you choose (or the best market, automatically), checks their results, runs your own signal runners for webhooks, and gives future signal lists, the signal checker and the economic news calendar.


> Binary options trading carries high risk. Data from the API is analysis, not a guarantee.

## Quick start

1. [Create an account](https://quantexbot.pro/register) and confirm your email address.
2. Open **Dashboard → API keys**, create a key and copy it (it is shown only once).
3. Make your first request:

```bash
curl "https://api.quantexbot.pro/v1/pairs?broker=quotex&market=otc&open=true" \
  -H "Authorization: Bearer qx_live_YOUR_KEY"
```

The answer is JSON:

```json
{"ok": true, "data": [{"symbol": "EURUSD_otc", "name": "EUR/USD (OTC)", "market": "otc", "category": "currency", "open": true, "payout": 87, "updated_at": "2026-10-05T10:00:00Z"}], "meta": {"request_id": "req_…", "broker": "quotex", "count": 1}}
```

## Testing in the browser

A browser address bar cannot send headers, so for a quick test of a **GET** endpoint you can put the key in the address instead (`api_key=`). Paste the address into the browser and press Enter — the answer is shown as readable JSON:

```
https://api.quantexbot.pro/v1/pairs?broker=quotex&market=otc&open=true&api_key=qx_live_YOUR_KEY
```

More addresses to try:

```
https://api.quantexbot.pro/v1/payouts?broker=quotex&min=85&api_key=qx_live_YOUR_KEY
https://api.quantexbot.pro/v1/candles?broker=quotex&pair=EURUSD_otc&tf=M1&limit=5&api_key=qx_live_YOUR_KEY
https://api.quantexbot.pro/v1/account?api_key=qx_live_YOUR_KEY
```

- Works for **GET** requests only. POST endpoints need the header (use the Python or Node.js example, or a tool such as Postman).
- A key in an address is saved in the browser history and can appear in logs. Use a **separate test key** with only the permissions it needs, and never put `api_key=` in apps, bots or shared links — send the header there.
- `https://api.quantexbot.pro/v1/status` needs no key at all.

## Authentication

Send your API key in the `Authorization` header of every request:

```
Authorization: Bearer qx_live_<prefix>_<secret>
```

`GET /v1/status` and `GET /v1/openapi.json` need no key. Never put a key in front-end code, a public repository, a chat or a screenshot — anyone with the key can use your quota.

## API keys

Step by step with pictures: [API keys and your first request](../docs/website/api-keys.md).

![API key](https://quantexbot.pro/assets/img/docs/en/api/create-key.webp)

> **In the picture:** **1** Name · **2** Permissions · **3** Allowed IP addresses · **4** Expires · **5** Create key

![API key](https://quantexbot.pro/assets/img/docs/en/api/key-created.webp)

> **In the picture:** **1** Your key — shown only once · **2** Copy

- Create and manage keys in **Dashboard → API keys**. The number of keys depends on your plan.
- **Permissions:** give each key only what it needs (for example `markets:read`, `payouts:read`, `candles:read`).
- **Allowed IP addresses:** optionally limit a key to your server's IP addresses or ranges.
- **Expiry:** optionally let a key expire after 30, 90, 180 or 365 days.
- **New secret:** replaces the secret and keeps the settings; the old secret stops working at once.
- **Revoke:** stops a key for good. If a key ever leaks, revoke it and create a new one.

QUANTEX stores only a hash of each key, so a lost key cannot be shown again — create a new one.

## Base URL and versioning

```
https://api.quantexbot.pro/v1
```

The version is part of the path. A change that would break existing code gets a new version (`/v2`) and `/v1` keeps working for a while. Times are always UTC (ISO 8601, e.g. `2026-10-05T10:00:00Z`).

## Response format

Every response is JSON with the same envelope.

A successful response:

```json
{"ok": true, "data": {}, "meta": {"request_id": "req_…"}}
```

An error response:

```json
{"ok": false, "error": {"code": "validation_failed", "message": "Some parameters are invalid.", "fields": {"pair": ["The pair field is required."]}}, "meta": {"request_id": "req_…"}}
```

Always check `ok` first. When `ok` is `false`, `error.code` tells you what went wrong. Quote `meta.request_id` (also in the `X-Request-Id` header) when you contact support. All error codes are listed in the reference below.

## Rate limits

Each plan has a number of requests per minute and per month for the whole account (all keys together). See the [pricing](https://quantexbot.pro/pricing) page for the plans.

Every answer tells you where you stand:

| Header | Meaning |
|---|---|
| `X-RateLimit-Limit` | requests allowed per minute |
| `X-RateLimit-Remaining` | requests left this minute |
| `X-Quota-Limit` | requests allowed this month |
| `X-Quota-Remaining` | requests left this month (resets on the 1st, UTC) |

When a limit is reached the API answers `429` (`rate_limited` or `quota_exceeded`) with a `Retry-After` header in seconds. Wait that long before trying again. Data is cached for a few seconds, so asking for the same thing more often than every 5–10 seconds only uses quota.

## Examples

Python (requests):

```python
import requests

API = "https://api.quantexbot.pro/v1"
HEADERS = {"Authorization": "Bearer qx_live_YOUR_KEY"}

r = requests.get(f"{API}/payouts", params={"broker": "quotex", "market": "otc", "min": 85}, headers=HEADERS, timeout=15)
body = r.json()
if body["ok"]:
    for pair in body["data"]:
        print(pair["name"], pair["payout"], "%")
else:
    print("Error:", body["error"]["code"], body["error"]["message"])
```

Node.js (18+):

```javascript
const API = "https://api.quantexbot.pro/v1";
const res = await fetch(`${API}/candles?broker=quotex&pair=EURUSD_otc&tf=M1&limit=5`, {
  headers: { "Authorization": "Bearer qx_live_YOUR_KEY" },
});
const body = await res.json();
if (body.ok) for (const c of body.data.candles) console.log(c.time, c.open, c.high, c.low, c.close);
else console.error(body.error.code, body.error.message);
```


Node.js (18+):

```javascript
const API = "https://api.quantexbot.pro/v1";
const res = await fetch(`${API}/checker`, {
  method: "POST",
  headers: { "Authorization": "Bearer qx_live_YOUR_KEY", "Content-Type": "application/json" },
  body: JSON.stringify({ broker: "quotex", mtg: 1, date: "today", timezone: 6, text: "M1 EURUSD-OTC 14:05 CALL\nM1 GBPUSD-OTC 14:20 PUT" }),
});
const body = await res.json();
if (body.ok) console.log(body.data.summary);
else console.error(body.error.code, body.error.message);
```



PHP:

```php
<?php
$ch = curl_init('https://api.quantexbot.pro/v1/news?impact=high&days=1');
curl_setopt_array($ch, [CURLOPT_RETURNTRANSFER => true, CURLOPT_HTTPHEADER => ['Authorization: Bearer qx_live_YOUR_KEY'], CURLOPT_TIMEOUT => 15]);
$body = json_decode(curl_exec($ch), true);
foreach ($body['ok'] ? $body['data']['events'] : [] as $event) {
    echo $event['time'], ' ', $event['currency'], ' ', $event['title'], ' → ', $event['bias'] ?? 'no bias', PHP_EOL;
}
```


## Telegram bot integration

A small Python bot that posts the best-paying open OTC pairs to your Telegram channel every 10 minutes. Make your bot an admin of the channel first.

```python
import time
import requests

QX_KEY = "qx_live_YOUR_KEY"              # Dashboard → API keys (permission: payouts:read)
BOT_TOKEN = "123456:ABC..."              # from @BotFather
CHANNEL = "@your_channel"

def best_pairs():
    r = requests.get("https://api.quantexbot.pro/v1/payouts",
                     params={"broker": "quotex", "market": "otc", "min": 85},
                     headers={"Authorization": f"Bearer {QX_KEY}"}, timeout=15)
    body = r.json()
    if not body["ok"]:
        raise RuntimeError(body["error"]["message"])
    return [p for p in body["data"] if p["open"]][:10]

while True:
    try:
        lines = [f"{p['name']} — {p['payout']}%" for p in best_pairs()]
        text = "Top OTC payouts now:\n" + "\n".join(lines) if lines else "No pair pays 85%+ right now."
        requests.post(f"https://api.telegram.org/bot{BOT_TOKEN}/sendMessage",
                      json={"chat_id": CHANNEL, "text": text}, timeout=15)
    except Exception as exc:
        print("skipped:", exc)
    time.sleep(600)
```


The same pattern works for the checker: collect your signals during the day, send them to `POST /v1/checker` in the evening and post the summary.



## Live signals and results

Ask for a signal whenever you want one, with **your** settings:

```bash
curl -X POST "https://api.quantexbot.pro/v1/signals" \
  -H "Authorization: Bearer qx_live_YOUR_KEY" -H "Content-Type: application/json" \
  -d '{"broker": "quotex", "mode": "auto", "timeframe": "M1", "strategy": "hybrid", "mtg": 1}'
```

| Field | Values |
|---|---|
| `broker` | `quotex` (default), `tradowix`, `binolla`, `olymptrade`, `pocketoption` |
| `mode` | `auto` (default): the best market of the broker right now · `manual`: the market in `pair` |
| `pair` | a symbol from `/v1/pairs`, e.g. `EURUSD_otc` (manual mode) |
| `timeframe` | `M1` (default), `M2`, `M3`, `M5`, `M15` |
| `strategy` | a key from `GET /v1/strategies` (default `hybrid`). The list can change; always read the keys from there |
| `mtg` | martingale steps used for the result, `0`–`3` (default `0`) |

- **201** = a signal: `pair`, `direction` (`CALL` / `PUT`), `entry_at` (the next candle, at least 15 s ahead), `expiry_at`, `payout`, `confidence`, `strategy`, `status: pending`.
- **200** with `status: no_signal` = no good setup right now; try again after `retry_after_seconds` (about 30 s) or at the next candle.
- The **result is checked automatically** after the last candle (with your martingale steps) and comes with the **same id**: `WIN` (`mtg_level` 0 = direct, 1–3 = the martingale step that won), `LOSS`, `DRAW` or `NO_DATA`.

Your signals and their results, in order:

```bash
curl "https://api.quantexbot.pro/v1/signals/live?since=0" -H "Authorization: Bearer qx_live_YOUR_KEY"
```

- `active` — your signals waiting for entry or running.
- `events` — `signal.created` and `signal.result`, oldest first. Remember `next_cursor` and send it as `since` next time (every 2–5 seconds).
- `GET /v1/signals/{id}` returns one signal; `GET /v1/results?date=YYYY-MM-DD` returns a day's results with wins, losses and the win rate (30 days back).
- Every account sees only its own signals.

A Python loop: one signal at a time, posted to your Telegram channel with its result:

```python
import time, requests

API = "https://api.quantexbot.pro/v1"
QX = {"Authorization": "Bearer qx_live_YOUR_KEY"}       # permission: signals:read
BOT, CHANNEL = "123456:ABC...", "@your_channel"
SETTINGS = {"broker": "quotex", "mode": "auto", "timeframe": "M1", "strategy": "hybrid", "mtg": 1}

def tg(text):
    requests.post(f"https://api.telegram.org/bot{BOT}/sendMessage", json={"chat_id": CHANNEL, "text": text}, timeout=15)

while True:
    s = requests.post(f"{API}/signals", json=SETTINGS, headers=QX, timeout=90).json()["data"]
    if s.get("status") == "no_signal":
        time.sleep(s["retry_after_seconds"]); continue
    tg(f"{s['name']} {s['timeframe']} {s['direction']} at {s['entry_at'][11:16]} UTC")
    while s["status"] != "settled":                               # wait for the result
        time.sleep(10)
        s = requests.get(f"{API}/signals/{s['id']}", headers=QX, timeout=15).json()["data"]
    tg(f"{s['name']}: {s['result']}")
```



## Runners and webhooks

A **runner** is your own analyzer on the QUANTEX server: it keeps making signals with its settings — one at a time, the next one after the result — and every signal and result goes to your webhooks, the stream and `/v1/signals/live`. Your server does not have to ask at all.

1. **Dashboard → API → Webhooks** → add your `https://` address.
2. Start a runner, there under **Signal runners**, or with the API:

```bash
curl -X POST "https://api.quantexbot.pro/v1/runners" \
  -H "Authorization: Bearer qx_live_YOUR_KEY" -H "Content-Type: application/json" \
  -d '{"name": "EURUSD M1", "broker": "quotex", "mode": "manual", "pair": "EURUSD_otc", "timeframe": "M1", "strategy": "hybrid", "mtg": 1}'
```

- The same settings as `POST /v1/signals` plus a `name`. Pro: 3 runners, Business: 10.
- `GET /v1/runners` lists them with their signals, wins, losses and win rate; `PATCH /v1/runners/{id}` with `{"active": false}` stops one, `{"active": true}` starts it again; `DELETE /v1/runners/{id}` removes it.

Each delivery is a POST with JSON `{"id", "type", "created_at", "data": {signal}}` (`type` = `signal.created` or `signal.result`):

- Check the header `X-Quantex-Signature: t=<unix time>,v1=<hex>`: HMAC-SHA256 of `"<t>.<raw body>"` with your webhook secret (shown once when you create it). Refuse requests older than 5 minutes.
- Answer with any 2xx status within 5 seconds. A failed delivery is tried again after 1, 5 and 30 minutes; after 10 deliveries in a row failed the webhook is turned off and you get an email.
- `X-Quantex-Event` holds the event type and `X-Quantex-Delivery` a delivery id (the same on every retry). Use **Send test** to try your endpoint.



## Signal stream (Server-Sent Events)

`GET /v1/stream/signals` keeps the connection open and sends every event of your account the moment it is made (`id:` is the cursor, `event:` the type, `data:` the event JSON). After 5 minutes the server ends the stream with `event: reconnect`; reconnect with the `Last-Event-ID` header and nothing is missed. At most 2 open streams per account.

```bash
curl -N "https://api.quantexbot.pro/v1/stream/signals?broker=quotex" -H "Authorization: Bearer qx_live_YOUR_KEY"
```



## Future signals

`POST /v1/future` makes a future signal list with the same generators as the bot's **Future Signal** (OTC, Live, Blackout, Whiteout). It answers `202` with a job at once; ask `GET /v1/jobs/{id}` every few seconds until `status` is `done` (or `failed` with the reason).

```bash
curl -X POST "https://api.quantexbot.pro/v1/future" \
  -H "Authorization: Bearer qx_live_YOUR_KEY" -H "Content-Type: application/json" \
  -d '{"mode": "otc", "start": "18:00", "end": "22:00", "timezone": 6, "filter": "non", "direction": "both", "level": "high", "pairs": ["EURUSD_otc", "USDJPY_otc"]}'
```


## Usage guide

- **Dashboard → API overview** shows your plan, limits and today's activity; **API usage** shows requests per day and per endpoint; **API logs** lists every request of the last 90 days (request bodies and keys are never stored).
- **My APIs** shows which endpoint groups your plan includes. Endpoints outside your plan answer `403 plan_upgrade_required`; upgrade in **Billing → Upgrade plan**.
- Questions? Visit the [contact](https://quantexbot.pro/contact) page; news about the API is posted on the [main channel](https://t.me/bdtraderpro).


- Live signals, results and future lists need the **signals:read** / **future:generate** permissions on the key; webhooks and the stream are in the Pro and Business plans.

## Market data: candles, history and live ticks

QUANTEX records the price feed of every QUOTEX, TRADOWIX, BINOLLA, OLYMP TRADE and POCKET OPTION pair (OTC and Live) on the QUANTEX servers, around the clock. The Market Data API gives you that data directly. Every plan has its own request limits per minute, per day and per month (see **Request limits** below):

| Plan | Price | What you get |
|---|---|---|
| Candle Basic | 15 USDT / month | Live candle data in 17 timeframes: M1, M2, M3, M4, M5, M7, M9, M10, M15, M20, M22, M30, M35, M40, M50, H1, H4 (`/v1/candles`, up to 5,000 candles per request) for **1 broker** of your choice, plus pairs and payouts |
| Candle Data API | 30 USDT / month | The same for **2 brokers** of your choice |
| Full Market Data API | 50 USDT / month | **All five brokers** + **historical data** (`/v1/history`, every stored day) + **live tick data** (the live socket, `/v1/ticks`) |

The brokers of Candle Basic and Candle Data API are chosen when buying; asking another broker answers `403 broker_not_in_plan`.

Live tick data exists for **QUOTEX**, **TRADOWIX**, **BINOLLA**, **OLYMP TRADE** and **POCKET OPTION**.

### How the data is recorded

- **Ticks:** every price update of the broker is recorded with the price, its time in milliseconds (UTC) and the running M1 candle as it was at that tick. The **live socket** (see below) pushes every one of them, in order, the moment it happens. `/v1/ticks` gives only the newest tick at the moment you ask.
- **Candle borders:** a tick belongs to the minute of its own time: an M1 candle holds the ticks from second 00.000 up to, but not including, the next 00.000. Open is the first tick, close the last. Candles built from the live socket's ticks this way match `/v1/candles`. A closed candle can be read there 1 to 2 seconds after the minute ends.
- **Candles:** every minute that closes is stored as an M1 candle (open, high, low, close, the payout when it opened, and whether the chart was open). M5 to H4 are built from these M1 candles, so all timeframes agree with each other.
- **History:** every day is kept on the QUANTEX servers. `/v1/history` returns every closed candle of a range of UTC days (M1: up to 7 days per request, M5 and higher: up to 31 days).

All times are UTC. `epoch` is in seconds, `epoch_ms` in milliseconds.

### Live prices: ONE socket

There is one way to get live prices, and it is the fastest one:

```
wss://live.quantexbot.pro/v1/ticks?api_key=YOUR_KEY&broker=quotex&pairs=EURUSD_otc,BTCUSD_otc
```

Open this address with any WebSocket client. That is all: no ticket, no second request, no reconnect every hour. Every tick of your pairs (up to 20 per socket) is pushed to you the moment the broker sends it, in order, none skipped. The key can also go in the header `Authorization: Bearer YOUR_KEY`.

Messages (JSON):

| message | when |
|---|---|
| `{"type":"ready","broker":"quotex","pairs":[...]}` | right after you connect |
| `{"type":"ticks","count":N,"ticks":[{tick}, ...]}` | every new tick: all ticks since the last message, oldest first (usually 1, more in a busy moment) |
| `{"type":"error","code":"...","message":"..."}` | something is wrong; the socket then closes |

Close codes: `4001` key missing or invalid, `4003` the plan has no live ticks or has ended, `4022` wrong pairs, `4029` too many open sockets (5 per account) or request limit reached, `4008` your program stopped reading. If the connection drops, connect again and load the missed minutes from `/v1/candles`. Opening a socket counts as **one request** (then one per hour while it stays open); the ticks are free.

**Never put your key in a public web page.** For a website: your server opens ONE socket and passes the ticks on to your visitors (see the example program *Live candle chart on your website*).

### Tick format

```json
{
  "symbol": "EURUSD_otc",
  "available": true,
  "price": 1.16834,
  "bid": 1.16831,
  "ask": 1.16837,
  "time": "2026-10-05T10:31:24.318Z",
  "epoch_ms": 1791196284318,
  "fresh": true,
  "candle": {"timeframe": "M1", "time": "2026-10-05T10:31:00Z", "epoch": 1791196260,
             "open": 1.16812, "high": 1.1684, "low": 1.16809, "close": 1.16834, "seconds_left": 36}
}
```

| field | meaning |
|---|---|
| `price` | last traded price shown on the broker chart |
| `bid` / `ask` | sell / buy price when the broker sends them (otherwise `null`) |
| `time`, `epoch_ms` | exact time of the tick (UTC, milliseconds) |
| `fresh` | `false` when no new tick came for 2 minutes (market closed or paused) |
| `available` | `false` when there is no tick for this pair right now |
| `candle` | the broker's running M1 candle; `close` is always the tick price. `null` when the broker sent no candle with the tick |

### Build a live chart that matches the broker

1. Load the history: `GET /v1/candles?broker=quotex&pair=EURUSD_otc&tf=M1&limit=1000` (or `/v1/history` for whole days).
2. Open the live socket: `wss://live.quantexbot.pro/v1/ticks?api_key=YOUR_KEY&broker=quotex&pairs=EURUSD_otc`.
3. For every tick of a `ticks` message: when `tick.candle.epoch` equals the epoch of your last candle, replace that candle; when it is newer, the previous candle has closed, so append the new one.
4. For M5 and higher, put each M1 update into its bucket (`epoch - epoch % (minutes * 60)`), the same way the API builds them.

```js
// Node.js 22+ (built-in WebSocket). Run it on your own server: never put the key in a public page.
const KEY = 'qx_live_…';
const base = 'https://api.quantexbot.pro/v1';
const pair = 'EURUSD_otc';

const res = await fetch(`${base}/candles?broker=quotex&pair=${pair}&tf=M1&limit=500`, {headers: {Authorization: `Bearer ${KEY}`}});
const candles = (await res.json()).data.candles;           // oldest first
draw(candles);

function connect() {
  const ws = new WebSocket(`wss://live.quantexbot.pro/v1/ticks?api_key=${KEY}&broker=quotex&pairs=${pair}`);
  ws.onmessage = (e) => {
    const msg = JSON.parse(e.data);
    if (msg.type === 'error') return console.error(msg.code, msg.message);
    if (msg.type !== 'ticks') return;
    for (const t of msg.ticks) {                                                 // every tick, oldest first
      if (!t.candle) continue;
      const last = candles[candles.length - 1];
      if (last && last.epoch === t.candle.epoch) Object.assign(last, t.candle);  // same minute: update it
      else candles.push({...t.candle});                                           // new minute: the last one closed
    }
    draw(candles);
  };
  ws.onclose = () => setTimeout(connect, 2000);                                  // connection lost: connect again
}
connect();
```

```python
# Python: one day of M1 history, then every live tick of two pairs.
# pip install requests websocket-client
import json, requests, websocket
KEY = "qx_live_…"
day = requests.get("https://api.quantexbot.pro/v1/history", headers={"Authorization": "Bearer " + KEY},
                   params={"broker": "quotex", "pair": "EURUSD_otc", "tf": "M1", "from": "2026-10-04"}).json()["data"]
print(day["count"], "candles")
ws = websocket.create_connection("wss://live.quantexbot.pro/v1/ticks?api_key=" + KEY + "&broker=quotex&pairs=EURUSD_otc,BTCUSD_otc")
while True:
    msg = json.loads(ws.recv())
    if msg["type"] == "ticks":
        for t in msg["ticks"]:
            print(t["symbol"], t["price"], t["time"])
```

### Request limits

No plan has unlimited requests. Every plan has a limit per minute, per day (resets at 00:00 UTC) and per month:

| Plan | Per minute | Per day | Per month |
|---|---|---|---|
| Candle Basic | 1,200 | 100,000 | 1,000,000 |
| Candle Data API | 2,400 | 2,000,000 | 60,000,000 |
| Full Market Data API | 6,000 | 6,000,000 | 180,000,000 |

Every answer carries `X-RateLimit-Limit` / `X-RateLimit-Remaining` (minute), `X-Daily-Limit` / `X-Daily-Remaining` (day) and `X-Quota-Limit` / `X-Quota-Remaining` (month). When a limit is used up the answer is `429` with `rate_limited`, `daily_quota_exceeded` or `quota_exceeded` and a `Retry-After` header.

**Live prices: use the live socket, do not poll.** Asking `/v1/ticks` every second costs 86,400 requests a day. The live socket is **one request when it opens** (then one per hour, 24 a day), however many ticks it carries. Build your candles from the ticks (see above) and ask `/v1/candles` only when your software starts or a pair changes.

A trading software that reads candles of several pairs once a minute (for example 20 pairs = 20 requests a minute, 28,800 a day) fits the Candle Data API all day long.

## Complete examples

Whole programs, tested against the API, in Python, Node.js and PHP. Put the key in the environment variable QX_API_KEY (or in the file where it says so) and run them.

### Telegram bot: checker, live signals, candles, news

One bot with every API tool: best payouts, live price, candles, the result checker, today's results, high impact news, future signal lists, and your live signals (from your signal runners) posted to your chat with their WIN / LOSS as a reply.

Endpoint groups: Brokers & pairs, Payouts, Candles (OHLC), Live ticks, Signal checker, Live signals & results, Future signals, Economic news. Result: Open your bot in Telegram and send /help. Start a signal runner (Dashboard → API → Webhooks → Signal runners, or POST /v1/runners), then send /live on in a chat or channel (the bot must be an admin of a channel): every new signal of your account and its result is posted there.

#### Python — install: `pip install requests` · set `QX_API_KEY` · set `TG_BOT_TOKEN` · run: `python bot.py`

`bot.py`:

```python
"""
QUANTEX API - complete Telegram bot (Python 3.9+)

Commands
  /pairs                       best paying open OTC pairs
  /price EURUSD_otc            newest live tick of a pair
  /candles EURUSD_otc M5 10    the last candles of a pair
  /check  (+ your list)        WIN / LOSS of a signal list (result checker)
  /results                     today's results of the QUANTEX live signals
  /news                        today's high impact news with direction
  /future 18:00 22:00          a future signal list
  /live on | /live off         post your account's signals (your runners) and their results here

Run
  pip install requests
  export QX_API_KEY="qx_live_..."        (Windows: set QX_API_KEY=qx_live_...)
  export TG_BOT_TOKEN="123456:ABC..."    (from @BotFather)
  python bot.py
"""
import json
import os
import threading
import time
from datetime import datetime, timedelta, timezone

import requests

QX_API = os.environ.get("QX_API", "https://api.quantexbot.pro/v1")
QX_KEY = os.environ["QX_API_KEY"]
TG_API = os.environ.get("TG_API", "https://api.telegram.org") + "/bot" + os.environ["TG_BOT_TOKEN"]
BROKER = os.environ.get("QX_BROKER", "quotex")           # quotex, tradowix, binolla, olymptrade or pocketoption
TZ = float(os.environ.get("QX_TZ", "6"))                  # your UTC offset, e.g. 6 for Bangladesh
SUBSCRIBERS_FILE = "subscribers.json"

http = requests.Session()
http.headers["Authorization"] = f"Bearer {QX_KEY}"
lock = threading.Lock()


class QuantexError(Exception):
    pass


# ---------------------------------------------------------------- QUANTEX API
def qx(method, path, params=None, body=None):
    """Call the QUANTEX API and return `data`, or raise QuantexError."""
    for attempt in range(3):
        r = http.request(method, QX_API + path, params=params, json=body, timeout=30)
        if r.status_code == 429 and attempt < 2:              # rate limit: wait as told, then retry
            time.sleep(int(r.headers.get("Retry-After", "5")))
            continue
        answer = r.json()
        if answer.get("ok"):
            return answer["data"]
        raise QuantexError(f"{answer['error']['code']}: {answer['error']['message']}")


# ---------------------------------------------------------------- Telegram
def tg(method, **params):
    r = requests.post(f"{TG_API}/{method}", json=params, timeout=40)
    return r.json().get("result")


def reply(chat_id, text, reply_to=None):
    for start in range(0, len(text), 4000):                  # Telegram allows 4096 characters
        msg = tg("sendMessage", chat_id=chat_id, text=text[start:start + 4000],
                 reply_to_message_id=reply_to, allow_sending_without_reply=True)
    return msg


# ---------------------------------------------------------------- helpers
def local_time(iso):
    """'2026-10-05T10:31:00Z' -> '16:31' in your timezone."""
    t = datetime.fromisoformat(iso.replace("Z", "+00:00")) + timedelta(hours=TZ)
    return t.strftime("%H:%M")


def arrow(direction):
    return "🟢 CALL" if direction in ("CALL", "BUY") else "🔴 PUT"


def result_icon(result, level=0):
    if result == "WIN":
        return "✅ WIN" if not level else f"✅ WIN (MTG {level})"
    return {"LOSS": "❌ LOSS", "NO_DATA": "⚪ NO DATA"}.get(result, result)


# ---------------------------------------------------------------- commands
HELP = """QUANTEX bot
/pairs - best paying open OTC pairs
/price EURUSD_otc - live price
/candles EURUSD_otc M5 10 - last candles
/check + your list on the next lines - WIN / LOSS
/results - today's QUANTEX results
/news - high impact news today
/future 18:00 22:00 - future signal list
/live on | /live off - live signals in this chat"""


def cmd_help(args, text):
    return HELP


def cmd_pairs(args, text):
    pairs = qx("GET", "/payouts", {"broker": BROKER, "market": "otc"})
    lines = [f"{p['name']:<18} {p['payout']}%" for p in pairs if p["open"]][:15]
    return "Best payouts now:\n" + "\n".join(lines) if lines else "No open pair right now."


def cmd_price(args, text):
    if not args:
        return "Write: /price EURUSD_otc"
    data = qx("GET", "/ticks", {"broker": BROKER, "pairs": args[0]})
    t = data["ticks"][0]
    if not t["available"]:
        return f"{args[0]}: no live price right now."
    c = t.get("candle") or {}
    out = f"{t['symbol']}  {t['price']}\n{local_time(t['time'])} (your time)"
    if c:
        out += f"\nM1 candle: O {c['open']}  H {c['high']}  L {c['low']}  · {c['seconds_left']}s left"
    return out


def cmd_candles(args, text):
    if not args:
        return "Write: /candles EURUSD_otc M5 10"
    pair = args[0]
    tf = args[1].upper() if len(args) > 1 else "M1"
    limit = int(args[2]) if len(args) > 2 else 10
    data = qx("GET", "/candles", {"broker": BROKER, "pair": pair, "tf": tf, "limit": min(limit, 30)})
    lines = []
    for c in data["candles"]:
        color = "🟢" if c["close"] >= c["open"] else "🔴"
        lines.append(f"{local_time(c['time'])} {color} O {c['open']}  C {c['close']}")
    ups = sum(1 for c in data["candles"] if c["close"] >= c["open"])
    return f"{pair} {tf} - last {len(lines)} candles ({ups} up, {len(lines) - ups} down)\n" + "\n".join(lines)


def cmd_check(args, text):
    # Everything after the first line is the list, e.g. "M1 EURUSD-OTC 14:05 CALL"
    signals = "\n".join(text.splitlines()[1:]).strip()
    if not signals:
        return "Send /check and your list on the next lines:\n/check\nM1 EURUSD-OTC 14:05 CALL\nM1 USDJPY-OTC 14:20 PUT"
    data = qx("POST", "/checker", body={"broker": BROKER, "text": signals, "mtg": 1, "date": "today", "timezone": TZ})
    lines = [f"{r['time']} {r['pair']} {arrow(r['direction'])} → {result_icon(r['result'], r.get('mtg_level') or 0)}"
             for r in data["results"]]
    s = data["summary"]
    lines.append(f"\nWins {s['wins']} · Losses {s['losses']} · Win rate {s['win_rate']}%")
    if data.get("rejected"):
        lines.append(f"Not understood: {len(data['rejected'])} line(s)")
    return "\n".join(lines)


def cmd_results(args, text):
    data = qx("GET", "/results", {"broker": BROKER})
    s = data["summary"]
    if not s["total"]:
        return f"No settled QUANTEX signal yet on {data['date']} (UTC)."
    return (f"QUANTEX live signals {data['date']} (UTC)\n"
            f"Signals {s['total']} · Wins {s['wins']} · MTG wins {s['mtg_wins']} · Losses {s['losses']}\n"
            f"Win rate {s['win_rate']}% (direct {s['win_rate_no_mtg']}%)")


def cmd_news(args, text):
    data = qx("GET", "/news", {"impact": "high", "days": 1, "timezone": TZ})
    lines = []
    for e in data["events"]:
        bias = {"bullish": "⬆️", "bearish": "⬇️"}.get(e.get("bias"), "•")
        lines.append(f"{local_time(e['time'])} {e['currency']} {bias} {e['title']}")
    return "High impact news today:\n" + "\n".join(lines) if lines else "No high impact news left today."


def cmd_future(args, text):
    start, end = (args + ["00:00", "23:59"])[:2] if args else ("00:00", "23:59")
    job = qx("POST", "/future", body={"mode": "otc", "broker": BROKER, "start": start, "end": end,
                                       "timezone": TZ, "system": 1, "strategy": 1, "quantity": 2})
    for _ in range(30):                                      # the list is usually ready in a few seconds
        time.sleep(2)
        job = qx("GET", f"/jobs/{job['id']}")
        if job["status"] in ("done", "failed"):
            break
    if job["status"] != "done":
        return "The list is not ready: " + ((job.get("error") or {}).get("message") or job["status"])
    sig = job["result"]["signals"]
    lines = [f"{s['time']} {s['pair']} {arrow(s['direction'])}" for s in sig]
    return f"Future signals {start}-{end}:\n" + "\n".join(lines) if lines else "No signal in this time range."


def cmd_live(args, text, chat_id):
    with lock:
        subs = load_subscribers()
        if args and args[0].lower() == "off":
            subs.discard(chat_id)
            answer = "Live signals stopped for this chat."
        else:
            subs.add(chat_id)
            answer = "Live signals are on. Every new QUANTEX signal and its result is posted here."
        save_subscribers(subs)
    return answer


COMMANDS = {"start": cmd_help, "help": cmd_help, "pairs": cmd_pairs, "price": cmd_price, "candles": cmd_candles,
            "check": cmd_check, "results": cmd_results, "news": cmd_news, "future": cmd_future}


def handle(message):
    text = message.get("text") or ""
    if not text.startswith("/"):
        return
    chat_id = message["chat"]["id"]
    first = text.splitlines()[0].split()
    name, args = first[0][1:].split("@")[0].lower(), first[1:]
    try:
        if name == "live":
            answer = cmd_live(args, text, chat_id)
        elif name in COMMANDS:
            answer = COMMANDS[name](args, text)
        else:
            answer = "Unknown command. Send /help"
    except QuantexError as e:
        answer = f"⚠️ {e}"
    except Exception as e:                                    # network problem etc.
        answer = f"⚠️ Try again in a moment ({type(e).__name__})"
    reply(chat_id, answer, message["message_id"])


# ---------------------------------------------------------------- live signals
def load_subscribers():
    try:
        with open(SUBSCRIBERS_FILE) as f:
            return set(json.load(f))
    except (OSError, ValueError):
        return set()


def save_subscribers(subs):
    with open(SUBSCRIBERS_FILE, "w") as f:
        json.dump(sorted(subs), f)


def live_signals_loop():
    cursor = None
    posted = {}                                               # signal id -> {chat id: message id}
    while True:
        try:
            params = {"broker": BROKER}
            if cursor is not None:
                params["since"] = cursor
            data = qx("GET", "/signals/live", params)
            if cursor is not None:                            # the first answer only sets the cursor
                with lock:
                    subs = load_subscribers()
                for ev in data["events"]:
                    s = ev["signal"]
                    if ev["type"] == "signal.created":
                        text = (f"📊 {s['pair']} · {s['timeframe']}\n{arrow(s['direction'])}\n"
                                f"Entry {local_time(s['entry_at'])} · Payout {s['payout']}% · Confidence {s['confidence']}%")
                        posted[s["id"]] = {c: (reply(c, text) or {}).get("message_id") for c in subs}
                    elif ev["type"] == "signal.result":
                        sent = posted.pop(s["id"], {})
                        for c in subs:
                            reply(c, f"{s['pair']} {s['direction']} → {result_icon(s['result'], s.get('mtg_level') or 0)}", sent.get(c))
            cursor = data["next_cursor"]
        except Exception as e:
            print("signals:", e)
        time.sleep(3)


# ---------------------------------------------------------------- main
def main():
    me = tg("getMe")
    print(f"Bot @{me['username']} is running. Press Ctrl+C to stop.")
    threading.Thread(target=live_signals_loop, daemon=True).start()
    offset = 0
    while True:
        try:
            updates = tg("getUpdates", offset=offset, timeout=25) or []
        except requests.RequestException:
            time.sleep(3)
            continue
        for u in updates:
            offset = u["update_id"] + 1
            if "message" in u:
                threading.Thread(target=handle, args=(u["message"],), daemon=True).start()


if __name__ == "__main__":
    main()
```

#### Node.js — set `QX_API_KEY` · set `TG_BOT_TOKEN` · run: `node bot.js`

`bot.js`:

```javascript
/*
 * QUANTEX API - complete Telegram bot (Node.js 18+, no packages needed)
 *
 * Commands
 *   /pairs                       best paying open OTC pairs
 *   /price EURUSD_otc            newest live tick of a pair
 *   /candles EURUSD_otc M5 10    the last candles of a pair
 *   /check  (+ your list)        WIN / LOSS of a signal list (result checker)
 *   /results                     today's results of the QUANTEX live signals
 *   /news                        today's high impact news with direction
 *   /future 18:00 22:00          a future signal list
 *   /live on | /live off         post your account's signals (your runners) and their results here
 *
 * Run
 *   export QX_API_KEY="qx_live_..."        (Windows: set QX_API_KEY=qx_live_...)
 *   export TG_BOT_TOKEN="123456:ABC..."    (from @BotFather)
 *   node bot.js
 */
const fs = require("fs");

const QX_API = process.env.QX_API || "https://api.quantexbot.pro/v1";
const QX_KEY = process.env.QX_API_KEY;
const TG_API = (process.env.TG_API || "https://api.telegram.org") + "/bot" + process.env.TG_BOT_TOKEN;
const BROKER = process.env.QX_BROKER || "quotex"; // quotex, tradowix, binolla, olymptrade or pocketoption
const TZ = Number(process.env.QX_TZ || 6);         // your UTC offset, e.g. 6 for Bangladesh
const SUBSCRIBERS_FILE = "subscribers.json";
if (!QX_KEY || !process.env.TG_BOT_TOKEN) throw new Error("Set QX_API_KEY and TG_BOT_TOKEN first.");

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

class QuantexError extends Error {}

// ---------------------------------------------------------------- QUANTEX API
/** Call the QUANTEX API and return `data`, or throw QuantexError. */
async function qx(method, path, params = {}, body = null) {
  const url = new URL(QX_API + path);
  for (const [k, v] of Object.entries(params)) url.searchParams.set(k, v);
  for (let attempt = 0; attempt < 3; attempt++) {
    const res = await fetch(url, {
      method,
      headers: { Authorization: `Bearer ${QX_KEY}`, "Content-Type": "application/json" },
      body: body ? JSON.stringify(body) : undefined,
      signal: AbortSignal.timeout(30000),
    });
    if (res.status === 429 && attempt < 2) { // rate limit: wait as told, then retry
      await sleep(Number(res.headers.get("Retry-After") || 5) * 1000);
      continue;
    }
    const answer = await res.json();
    if (answer.ok) return answer.data;
    throw new QuantexError(`${answer.error.code}: ${answer.error.message}`);
  }
}

// ---------------------------------------------------------------- Telegram
async function tg(method, params = {}) {
  const res = await fetch(`${TG_API}/${method}`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(params),
    signal: AbortSignal.timeout(40000),
  });
  return (await res.json()).result;
}

async function reply(chatId, text, replyTo) {
  let msg;
  for (let i = 0; i < text.length; i += 4000) { // Telegram allows 4096 characters
    msg = await tg("sendMessage", {
      chat_id: chatId, text: text.slice(i, i + 4000),
      reply_to_message_id: replyTo, allow_sending_without_reply: true,
    });
  }
  return msg;
}

// ---------------------------------------------------------------- helpers
/** "2026-10-05T10:31:00Z" -> "16:31" in your timezone. */
function localTime(iso) {
  const t = new Date(Date.parse(iso) + TZ * 3600000);
  return t.toISOString().slice(11, 16);
}
const arrow = (d) => (d === "CALL" || d === "BUY" ? "🟢 CALL" : "🔴 PUT");
function resultIcon(result, level = 0) {
  if (result === "WIN") return level ? `✅ WIN (MTG ${level})` : "✅ WIN";
  return { LOSS: "❌ LOSS", NO_DATA: "⚪ NO DATA" }[result] || result;
}

// ---------------------------------------------------------------- commands
const HELP = `QUANTEX bot
/pairs - best paying open OTC pairs
/price EURUSD_otc - live price
/candles EURUSD_otc M5 10 - last candles
/check + your list on the next lines - WIN / LOSS
/results - today's QUANTEX results
/news - high impact news today
/future 18:00 22:00 - future signal list
/live on | /live off - live signals in this chat`;

const commands = {
  start: async () => HELP,
  help: async () => HELP,

  async pairs() {
    const pairs = await qx("GET", "/payouts", { broker: BROKER, market: "otc" });
    const lines = pairs.filter((p) => p.open).slice(0, 15).map((p) => `${p.name.padEnd(18)} ${p.payout}%`);
    return lines.length ? "Best payouts now:\n" + lines.join("\n") : "No open pair right now.";
  },

  async price(args) {
    if (!args[0]) return "Write: /price EURUSD_otc";
    const data = await qx("GET", "/ticks", { broker: BROKER, pairs: args[0] });
    const t = data.ticks[0];
    if (!t.available) return `${args[0]}: no live price right now.`;
    let out = `${t.symbol}  ${t.price}\n${localTime(t.time)} (your time)`;
    if (t.candle) out += `\nM1 candle: O ${t.candle.open}  H ${t.candle.high}  L ${t.candle.low}  · ${t.candle.seconds_left}s left`;
    return out;
  },

  async candles(args) {
    if (!args[0]) return "Write: /candles EURUSD_otc M5 10";
    const [pair, tf = "M1", limit = "10"] = args;
    const data = await qx("GET", "/candles", { broker: BROKER, pair, tf: tf.toUpperCase(), limit: Math.min(Number(limit), 30) });
    const lines = data.candles.map((c) => `${localTime(c.time)} ${c.close >= c.open ? "🟢" : "🔴"} O ${c.open}  C ${c.close}`);
    const ups = data.candles.filter((c) => c.close >= c.open).length;
    return `${pair} ${tf.toUpperCase()} - last ${lines.length} candles (${ups} up, ${lines.length - ups} down)\n` + lines.join("\n");
  },

  async check(args, text) {
    // Everything after the first line is the list, e.g. "M1 EURUSD-OTC 14:05 CALL"
    const signals = text.split("\n").slice(1).join("\n").trim();
    if (!signals) return "Send /check and your list on the next lines:\n/check\nM1 EURUSD-OTC 14:05 CALL\nM1 USDJPY-OTC 14:20 PUT";
    const data = await qx("POST", "/checker", {}, { broker: BROKER, text: signals, mtg: 1, date: "today", timezone: TZ });
    const lines = data.results.map((r) => `${r.time} ${r.pair} ${arrow(r.direction)} → ${resultIcon(r.result, r.mtg_level || 0)}`);
    const s = data.summary;
    lines.push(`\nWins ${s.wins} · Losses ${s.losses} · Win rate ${s.win_rate}%`);
    if (data.rejected && data.rejected.length) lines.push(`Not understood: ${data.rejected.length} line(s)`);
    return lines.join("\n");
  },

  async results() {
    const data = await qx("GET", "/results", { broker: BROKER });
    const s = data.summary;
    if (!s.total) return `No settled QUANTEX signal yet on ${data.date} (UTC).`;
    return `QUANTEX live signals ${data.date} (UTC)\n` +
      `Signals ${s.total} · Wins ${s.wins} · MTG wins ${s.mtg_wins} · Losses ${s.losses}\n` +
      `Win rate ${s.win_rate}% (direct ${s.win_rate_no_mtg}%)`;
  },

  async news() {
    const data = await qx("GET", "/news", { impact: "high", days: 1, timezone: TZ });
    const lines = data.events.map((e) => `${localTime(e.time)} ${e.currency} ${{ bullish: "⬆️", bearish: "⬇️" }[e.bias] || "•"} ${e.title}`);
    return lines.length ? "High impact news today:\n" + lines.join("\n") : "No high impact news left today.";
  },

  async future(args) {
    const [start = "00:00", end = "23:59"] = args;
    let job = await qx("POST", "/future", {}, { mode: "otc", broker: BROKER, start, end, timezone: TZ, system: 1, strategy: 1, quantity: 2 });
    for (let i = 0; i < 30 && !["done", "failed"].includes(job.status); i++) { // usually ready in a few seconds
      await sleep(2000);
      job = await qx("GET", `/jobs/${job.id}`);
    }
    if (job.status !== "done") return "The list is not ready: " + ((job.error && job.error.message) || job.status);
    const lines = job.result.signals.map((s) => `${s.time} ${s.pair} ${arrow(s.direction)}`);
    return lines.length ? `Future signals ${start}-${end}:\n` + lines.join("\n") : "No signal in this time range.";
  },

  async live(args, text, chatId) {
    const subs = loadSubscribers();
    if ((args[0] || "").toLowerCase() === "off") subs.delete(chatId);
    else subs.add(chatId);
    saveSubscribers(subs);
    return subs.has(chatId)
      ? "Live signals are on. Every new QUANTEX signal and its result is posted here."
      : "Live signals stopped for this chat.";
  },
};

async function handle(message) {
  const text = message.text || "";
  if (!text.startsWith("/")) return;
  const chatId = message.chat.id;
  const [first, ...args] = text.split("\n")[0].trim().split(/\s+/);
  const name = first.slice(1).split("@")[0].toLowerCase();
  let answer;
  try {
    answer = commands[name] ? await commands[name](args, text, chatId) : "Unknown command. Send /help";
  } catch (e) {
    answer = e instanceof QuantexError ? `⚠️ ${e.message}` : `⚠️ Try again in a moment (${e.name})`;
  }
  await reply(chatId, answer, message.message_id);
}

// ---------------------------------------------------------------- live signals
function loadSubscribers() {
  try { return new Set(JSON.parse(fs.readFileSync(SUBSCRIBERS_FILE, "utf8"))); } catch { return new Set(); }
}
function saveSubscribers(subs) {
  fs.writeFileSync(SUBSCRIBERS_FILE, JSON.stringify([...subs]));
}

async function liveSignalsLoop() {
  let cursor = null;
  const posted = new Map(); // signal id -> { chat id: message id }
  for (;;) {
    try {
      const params = { broker: BROKER };
      if (cursor !== null) params.since = cursor;
      const data = await qx("GET", "/signals/live", params);
      if (cursor !== null) { // the first answer only sets the cursor
        const subs = loadSubscribers();
        for (const ev of data.events) {
          const s = ev.signal;
          if (ev.type === "signal.created") {
            const text = `📊 ${s.pair} · ${s.timeframe}\n${arrow(s.direction)}\n` +
              `Entry ${localTime(s.entry_at)} · Payout ${s.payout}% · Confidence ${s.confidence}%`;
            const ids = {};
            for (const c of subs) ids[c] = ((await reply(c, text)) || {}).message_id;
            posted.set(s.id, ids);
          } else if (ev.type === "signal.result") {
            const ids = posted.get(s.id) || {};
            posted.delete(s.id);
            for (const c of subs) await reply(c, `${s.pair} ${s.direction} → ${resultIcon(s.result, s.mtg_level || 0)}`, ids[c]);
          }
        }
      }
      cursor = data.next_cursor;
    } catch (e) {
      console.error("signals:", e.message);
    }
    await sleep(3000);
  }
}

// ---------------------------------------------------------------- main
async function main() {
  const me = await tg("getMe");
  console.log(`Bot @${me.username} is running. Press Ctrl+C to stop.`);
  liveSignalsLoop();
  let offset = 0;
  for (;;) {
    let updates;
    try {
      updates = (await tg("getUpdates", { offset, timeout: 25 })) || [];
    } catch {
      await sleep(3000);
      continue;
    }
    for (const u of updates) {
      offset = u.update_id + 1;
      if (u.message) handle(u.message).catch((e) => console.error(e));
    }
  }
}

main();
```

#### PHP — set `QX_API_KEY` · set `TG_BOT_TOKEN` · run: `php bot.php`

`bot.php`:

```php
<?php
/*
 * QUANTEX API - complete Telegram bot (PHP 8.0+, curl extension)
 *
 * Commands
 *   /pairs                       best paying open OTC pairs
 *   /price EURUSD_otc            newest live tick of a pair
 *   /candles EURUSD_otc M5 10    the last candles of a pair
 *   /check  (+ your list)        WIN / LOSS of a signal list (result checker)
 *   /results                     today's results of the QUANTEX live signals
 *   /news                        today's high impact news with direction
 *   /future 18:00 22:00          a future signal list
 *   /live on | /live off         post your account's signals (your runners) and their results here
 *
 * Run (from a terminal, it keeps running)
 *   export QX_API_KEY="qx_live_..."        (Windows: set QX_API_KEY=qx_live_...)
 *   export TG_BOT_TOKEN="123456:ABC..."    (from @BotFather)
 *   php bot.php
 */

$QX_API = getenv('QX_API') ?: 'https://api.quantexbot.pro/v1';
$QX_KEY = getenv('QX_API_KEY') ?: exit("Set QX_API_KEY first.\n");
$TG_API = (getenv('TG_API') ?: 'https://api.telegram.org').'/bot'.(getenv('TG_BOT_TOKEN') ?: exit("Set TG_BOT_TOKEN first.\n"));
$BROKER = getenv('QX_BROKER') ?: 'quotex';          // quotex, tradowix, binolla, olymptrade or pocketoption
$TZ = (float) (getenv('QX_TZ') ?: 6);              // your UTC offset, e.g. 6 for Bangladesh
const SUBSCRIBERS_FILE = __DIR__.'/subscribers.json';

class QuantexError extends Exception {}

// ---------------------------------------------------------------- QUANTEX API
/** Call the QUANTEX API and return `data`, or throw QuantexError. */
function qx(string $method, string $path, array $params = [], ?array $body = null): array
{
    global $QX_API, $QX_KEY;
    $url = $QX_API.$path.($params ? '?'.http_build_query($params) : '');
    for ($attempt = 0; $attempt < 3; $attempt++) {
        $ch = curl_init($url);
        $retryAfter = 5;
        curl_setopt_array($ch, [
            CURLOPT_RETURNTRANSFER => true,
            CURLOPT_TIMEOUT => 30,
            CURLOPT_CUSTOMREQUEST => $method,
            CURLOPT_HTTPHEADER => ['Authorization: Bearer '.$QX_KEY, 'Content-Type: application/json'],
            CURLOPT_POSTFIELDS => $body !== null ? json_encode($body) : null,
            CURLOPT_HEADERFUNCTION => function ($ch, $line) use (&$retryAfter) {
                if (stripos($line, 'Retry-After:') === 0) { $retryAfter = (int) trim(substr($line, 12)); }
                return strlen($line);
            },
        ]);
        $raw = curl_exec($ch);
        $status = curl_getinfo($ch, CURLINFO_RESPONSE_CODE);
        curl_close($ch);
        if ($raw === false) {
            throw new RuntimeException('QUANTEX API not reachable');
        }
        if ($status === 429 && $attempt < 2) {            // rate limit: wait as told, then retry
            sleep(max(1, $retryAfter));
            continue;
        }
        $answer = json_decode($raw, true);
        if (! empty($answer['ok'])) {
            return $answer['data'];
        }
        throw new QuantexError($answer['error']['code'].': '.$answer['error']['message']);
    }
    throw new QuantexError('rate_limited: too many requests');
}

// ---------------------------------------------------------------- Telegram
function tg(string $method, array $params = [])
{
    global $TG_API;
    $ch = curl_init("$TG_API/$method");
    curl_setopt_array($ch, [
        CURLOPT_RETURNTRANSFER => true,
        CURLOPT_TIMEOUT => 40,
        CURLOPT_POST => true,
        CURLOPT_HTTPHEADER => ['Content-Type: application/json'],
        CURLOPT_POSTFIELDS => json_encode($params),
    ]);
    $raw = curl_exec($ch);
    curl_close($ch);

    return $raw === false ? null : (json_decode($raw, true)['result'] ?? null);
}

function reply($chatId, string $text, ?int $replyTo = null)
{
    $msg = null;
    foreach (mb_str_split($text, 4000) as $part) {     // Telegram allows 4096 characters
        $msg = tg('sendMessage', ['chat_id' => $chatId, 'text' => $part,
            'reply_to_message_id' => $replyTo, 'allow_sending_without_reply' => true]);
    }

    return $msg;
}

// ---------------------------------------------------------------- helpers
/** "2026-10-05T10:31:00Z" -> "16:31" in your timezone. */
function toLocal(string $iso): string
{
    global $TZ;

    return gmdate('H:i', strtotime($iso) + (int) round($TZ * 3600));
}

function arrow(string $d): string
{
    return in_array($d, ['CALL', 'BUY'], true) ? '🟢 CALL' : '🔴 PUT';
}

function resultIcon(string $result, int $level = 0): string
{
    if ($result === 'WIN') {
        return $level ? "✅ WIN (MTG $level)" : '✅ WIN';
    }

    return ['LOSS' => '❌ LOSS', 'NO_DATA' => '⚪ NO DATA'][$result] ?? $result;
}

// ---------------------------------------------------------------- commands
const HELP = "QUANTEX bot
/pairs - best paying open OTC pairs
/price EURUSD_otc - live price
/candles EURUSD_otc M5 10 - last candles
/check + your list on the next lines - WIN / LOSS
/results - today's QUANTEX results
/news - high impact news today
/future 18:00 22:00 - future signal list
/live on | /live off - live signals in this chat";

function command(string $name, array $args, string $text, $chatId): string
{
    global $BROKER, $TZ;
    switch ($name) {
        case 'start':
        case 'help':
            return HELP;

        case 'pairs':
            $lines = [];
            foreach (qx('GET', '/payouts', ['broker' => $BROKER, 'market' => 'otc']) as $p) {
                if ($p['open'] && count($lines) < 15) {
                    $lines[] = str_pad($p['name'], 18).' '.$p['payout'].'%';
                }
            }
            return $lines ? "Best payouts now:\n".implode("\n", $lines) : 'No open pair right now.';

        case 'price':
            if (! isset($args[0])) { return 'Write: /price EURUSD_otc'; }
            $t = qx('GET', '/ticks', ['broker' => $BROKER, 'pairs' => $args[0]])['ticks'][0];
            if (! $t['available']) { return "$args[0]: no live price right now."; }
            $out = "{$t['symbol']}  {$t['price']}\n".toLocal($t['time']).' (your time)';
            if ($c = $t['candle']) {
                $out .= "\nM1 candle: O {$c['open']}  H {$c['high']}  L {$c['low']}  · {$c['seconds_left']}s left";
            }
            return $out;

        case 'candles':
            if (! isset($args[0])) { return 'Write: /candles EURUSD_otc M5 10'; }
            $tf = strtoupper($args[1] ?? 'M1');
            $data = qx('GET', '/candles', ['broker' => $BROKER, 'pair' => $args[0], 'tf' => $tf, 'limit' => min((int) ($args[2] ?? 10), 30)]);
            $lines = [];
            $ups = 0;
            foreach ($data['candles'] as $c) {
                $up = $c['close'] >= $c['open'];
                $ups += $up ? 1 : 0;
                $lines[] = toLocal($c['time']).' '.($up ? '🟢' : '🔴')." O {$c['open']}  C {$c['close']}";
            }
            return "$args[0] $tf - last ".count($lines)." candles ($ups up, ".(count($lines) - $ups)." down)\n".implode("\n", $lines);

        case 'check':
            // Everything after the first line is the list, e.g. "M1 EURUSD-OTC 14:05 CALL"
            $signals = trim(implode("\n", array_slice(explode("\n", $text), 1)));
            if ($signals === '') {
                return "Send /check and your list on the next lines:\n/check\nM1 EURUSD-OTC 14:05 CALL\nM1 USDJPY-OTC 14:20 PUT";
            }
            $data = qx('POST', '/checker', [], ['broker' => $BROKER, 'text' => $signals, 'mtg' => 1, 'date' => 'today', 'timezone' => $TZ]);
            $lines = [];
            foreach ($data['results'] as $r) {
                $lines[] = "{$r['time']} {$r['pair']} ".arrow($r['direction']).' → '.resultIcon($r['result'], (int) ($r['mtg_level'] ?? 0));
            }
            $s = $data['summary'];
            $lines[] = "\nWins {$s['wins']} · Losses {$s['losses']} · Win rate {$s['win_rate']}%";
            if (! empty($data['rejected'])) { $lines[] = 'Not understood: '.count($data['rejected']).' line(s)'; }
            return implode("\n", $lines);

        case 'results':
            $data = qx('GET', '/results', ['broker' => $BROKER]);
            $s = $data['summary'];
            if (! $s['total']) { return "No settled QUANTEX signal yet on {$data['date']} (UTC)."; }
            return "QUANTEX live signals {$data['date']} (UTC)\n"
                ."Signals {$s['total']} · Wins {$s['wins']} · MTG wins {$s['mtg_wins']} · Losses {$s['losses']}\n"
                ."Win rate {$s['win_rate']}% (direct {$s['win_rate_no_mtg']}%)";

        case 'news':
            $lines = [];
            foreach (qx('GET', '/news', ['impact' => 'high', 'days' => 1, 'timezone' => $TZ])['events'] as $e) {
                $bias = ['bullish' => '⬆️', 'bearish' => '⬇️'][$e['bias'] ?? ''] ?? '•';
                $lines[] = toLocal($e['time'])." {$e['currency']} $bias {$e['title']}";
            }
            return $lines ? "High impact news today:\n".implode("\n", $lines) : 'No high impact news left today.';

        case 'future':
            [$start, $end] = [$args[0] ?? '00:00', $args[1] ?? '23:59'];
            $job = qx('POST', '/future', [], ['mode' => 'otc', 'broker' => $BROKER, 'start' => $start, 'end' => $end,
                'timezone' => $TZ, 'system' => 1, 'strategy' => 1, 'quantity' => 2]);
            for ($i = 0; $i < 30 && ! in_array($job['status'], ['done', 'failed'], true); $i++) {
                sleep(2);                                   // usually ready in a few seconds
                $job = qx('GET', '/jobs/'.$job['id']);
            }
            if ($job['status'] !== 'done') { return 'The list is not ready: '.($job['error']['message'] ?? $job['status']); }
            $lines = array_map(fn ($s) => "{$s['time']} {$s['pair']} ".arrow($s['direction']), $job['result']['signals']);
            return $lines ? "Future signals $start-$end:\n".implode("\n", $lines) : 'No signal in this time range.';

        case 'live':
            $subs = loadSubscribers();
            if (strtolower($args[0] ?? '') === 'off') {
                $subs = array_values(array_diff($subs, [$chatId]));
                saveSubscribers($subs);
                return 'Live signals stopped for this chat.';
            }
            saveSubscribers(array_values(array_unique([...$subs, $chatId])));
            return 'Live signals are on. Every new QUANTEX signal and its result is posted here.';
    }

    return 'Unknown command. Send /help';
}

function handle(array $message): void
{
    $text = $message['text'] ?? '';
    if ($text === '' || $text[0] !== '/') {
        return;
    }
    $first = preg_split('/\s+/', trim(explode("\n", $text)[0]));
    $name = strtolower(explode('@', substr($first[0], 1))[0]);
    try {
        $answer = command($name, array_slice($first, 1), $text, $message['chat']['id']);
    } catch (QuantexError $e) {
        $answer = '⚠️ '.$e->getMessage();
    } catch (Throwable $e) {
        $answer = '⚠️ Try again in a moment';
    }
    reply($message['chat']['id'], $answer, $message['message_id']);
}

// ---------------------------------------------------------------- live signals
function loadSubscribers(): array
{
    return is_file(SUBSCRIBERS_FILE) ? (json_decode(file_get_contents(SUBSCRIBERS_FILE), true) ?: []) : [];
}

function saveSubscribers(array $subs): void
{
    file_put_contents(SUBSCRIBERS_FILE, json_encode($subs));
}

/** One round of /v1/signals/live; $cursor and $posted keep their values between calls. */
function checkSignals(?int &$cursor, array &$posted): void
{
    global $BROKER;
    $params = ['broker' => $BROKER] + ($cursor !== null ? ['since' => $cursor] : []);
    $data = qx('GET', '/signals/live', $params);
    if ($cursor !== null) {                              // the first answer only sets the cursor
        $subs = loadSubscribers();
        foreach ($data['events'] as $ev) {
            $s = $ev['signal'];
            if ($ev['type'] === 'signal.created') {
                $text = "📊 {$s['pair']} · {$s['timeframe']}\n".arrow($s['direction'])."\n"
                    .'Entry '.toLocal($s['entry_at'])." · Payout {$s['payout']}% · Confidence {$s['confidence']}%";
                foreach ($subs as $c) {
                    $posted[$s['id']][$c] = reply($c, $text)['message_id'] ?? null;
                }
            } elseif ($ev['type'] === 'signal.result') {
                foreach ($subs as $c) {
                    reply($c, "{$s['pair']} {$s['direction']} → ".resultIcon($s['result'], (int) ($s['mtg_level'] ?? 0)), $posted[$s['id']][$c] ?? null);
                }
                unset($posted[$s['id']]);
            }
        }
    }
    $cursor = $data['next_cursor'];
}

// ---------------------------------------------------------------- main
$me = tg('getMe') ?? exit("Telegram token is not valid.\n");
echo "Bot @{$me['username']} is running. Press Ctrl+C to stop.\n";
$offset = 0;
$cursor = null;
$posted = [];
$nextSignals = 0;
while (true) {
    // Short long-poll (2 s) so the live signals are checked every few seconds too.
    foreach (tg('getUpdates', ['offset' => $offset, 'timeout' => 2]) ?? [] as $u) {
        $offset = $u['update_id'] + 1;
        if (isset($u['message'])) {
            handle($u['message']);
        }
    }
    if (time() >= $nextSignals) {
        try {
            checkSignals($cursor, $posted);
        } catch (Throwable $e) {
            echo 'signals: ', $e->getMessage(), "\n";
        }
        $nextSignals = time() + 3;
    }
}
```

### Live candle chart on your website

A page with a moving candle chart (M1 to H4) and a pair list, fed by candles and live ticks. A small server file adds your key, so visitors never see it, and shares one answer between all visitors.

Endpoint groups: Brokers & pairs, Candles (OHLC), Live ticks. Result: A live chart that moves with every tick, like the broker’s. Choose the pair and the timeframe at the top.

#### PHP — Copy index.html and api.php into a folder of your website (XAMPP: C:\xampp\htdocs\chart). Open api.php and write your key in the line with qx_live_PUT_YOUR_KEY_HERE. Then open http://localhost/chart/index.html (or your domain).

`index.html`:

```html
<!doctype html>
<!--
  QUANTEX API - live candle chart for your own website

  The page asks YOUR server (api.php, server.js or server.py in this folder) for data.
  Your server adds the API key, so the key is never visible in the browser.
  Live prices: server.js / server.py keep ONE QUANTEX live socket open and pass every tick on to all visitors
  at once (do=events, a Server-Sent Events stream), so the chart moves tick by tick like the broker's.
  api.php (plain PHP cannot keep a socket open) feeds the same stream from /v1/ticks a few times a second.
  Chart library: TradingView Lightweight Charts (free, keep its attribution).
-->
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Live chart</title>
<script src="https://unpkg.com/lightweight-charts@5.0.9/dist/lightweight-charts.standalone.production.js"></script>
<style>
  :root { color-scheme: dark; --bg: #0b1020; --panel: #121933; --line: #222b4d; --text: #e6e9f5; --muted: #8a93b5; --up: #22c55e; --down: #ef4444; --accent: #3b82f6; }
  * { box-sizing: border-box; }
  body { margin: 0; font: 14px/1.4 system-ui, sans-serif; background: var(--bg); color: var(--text); }
  .bar { display: flex; flex-wrap: wrap; align-items: center; gap: 8px; padding: 10px 14px; background: var(--panel); border-bottom: 1px solid var(--line); }
  select, button { font: inherit; color: var(--text); background: var(--bg); border: 1px solid var(--line); border-radius: 8px; padding: 6px 10px; cursor: pointer; }
  button[aria-pressed="true"] { background: var(--accent); border-color: var(--accent); color: #fff; }
  .price { margin-left: auto; font-weight: 700; font-size: 18px; font-variant-numeric: tabular-nums; }
  .price.up { color: var(--up); } .price.down { color: var(--down); }
  .status { color: var(--muted); font-size: 12px; }
  #chart { height: calc(100vh - 56px); min-height: 360px; }
</style>
</head>
<body>
<div class="bar">
  <select id="pair" aria-label="Pair"></select>
  <span id="tfs"></span>
  <span class="status" id="status">loading…</span>
  <span class="price" id="price">–</span>
</div>
<div id="chart"></div>

<script>
const API = "api.php";                       // the same address works with api.php, server.js and server.py
const TF_SECONDS = { M1: 60, M2: 120, M3: 180, M4: 240, M5: 300, M7: 420, M9: 540, M10: 600, M15: 900, M20: 1200, M22: 1320,
  M30: 1800, M35: 2100, M40: 2400, M50: 3000, H1: 3600, H4: 14400 };
let pair = new URLSearchParams(location.search).get("pair") || "EURUSD_otc";
let tf = "M1";
let bars = [];
let session = 0;                             // changes when the pair or timeframe changes

const $ = (id) => document.getElementById(id);
const chart = LightweightCharts.createChart($("chart"), {
  autoSize: true,
  localization: { locale: navigator.language && !navigator.language.includes("@") ? navigator.language : "en-US" },
  layout: { background: { color: "#0b1020" }, textColor: "#8a93b5" },
  grid: { vertLines: { color: "#161e3b" }, horzLines: { color: "#161e3b" } },
  timeScale: { timeVisible: true, secondsVisible: false },
});
const series = chart.addSeries(LightweightCharts.CandlestickSeries, {
  upColor: "#22c55e", downColor: "#ef4444", borderVisible: false, wickUpColor: "#22c55e", wickDownColor: "#ef4444",
});

async function get(query) {
  const res = await fetch(`${API}?${new URLSearchParams(query)}`);
  const body = await res.json();
  if (!body.ok) throw new Error(body.error);
  return body.data;
}

/** Candles from the server: [[epoch, open, high, low, close], ...], oldest first. */
const toBars = (rows) => rows.map(([time, open, high, low, close]) => ({ time, open, high, low, close }));

async function load() {
  const my = ++session;
  $("status").textContent = "loading…";
  bars = toBars(await get({ do: "candles", pair, tf, limit: 500 }));
  // M5 and higher: the API sends closed candles only, so build the running one from M1 candles.
  if (tf !== "M1" && bars.length) {
    const sec = TF_SECONDS[tf];
    const start = Math.floor(Date.now() / 1000 / sec) * sec;
    const m1 = toBars(await get({ do: "candles", pair, tf: "M1", limit: sec / 60 })).filter((b) => b.time >= start);
    if (m1.length) {
      bars.push({ time: start, open: m1[0].open, close: m1[m1.length - 1].close,
        high: Math.max(...m1.map((b) => b.high)), low: Math.min(...m1.map((b) => b.low)) });
    }
  }
  if (my !== session) return;
  // Show as many decimals as the pair has (EUR/USD 5, BTC/USD 2 ...).
  const dec = Math.min(6, Math.max(2, ...bars.slice(-50).map((b) => (String(b.close).split(".")[1] || "").length)));
  series.applyOptions({ priceFormat: { type: "price", precision: dec, minMove: 1 / 10 ** dec } });
  series.setData(bars);
  chart.timeScale().scrollToRealTime();
  $("status").textContent = `${pair} · ${tf}`;
}

/** One live tick: update the last candle, or start a new one when its period begins. */
function applyTick(t) {
  const sec = TF_SECONDS[tf];
  const now = Math.floor(t.epoch_ms / 1000);
  const bucket = now - (now % sec);
  let last = bars[bars.length - 1];
  if (last && bucket < last.time) return;
  if (!last || bucket > last.time) {
    const open = t.candle && t.candle.epoch === bucket ? t.candle.open : last ? last.close : t.price;
    last = { time: bucket, open, high: Math.max(open, t.price), low: Math.min(open, t.price), close: t.price };
    bars.push(last);
  } else {
    last.high = Math.max(last.high, t.price);
    last.low = Math.min(last.low, t.price);
    last.close = t.price;
  }
  if (tf === "M1" && t.candle && t.candle.epoch === bucket) {   // M1: the broker's own candle is exact
    Object.assign(last, { open: t.candle.open, high: t.candle.high, low: t.candle.low, close: t.candle.close });
  }
  series.update({ ...last });
  const el = $("price");
  el.className = "price " + (last.close >= last.open ? "up" : "down");
  el.textContent = t.price;
}

let live = null;
/** Live ticks pushed by your server: every tick, oldest first. EventSource reconnects by itself. */
function listen() {
  if (live) live.close();
  live = new EventSource(`${API}?${new URLSearchParams({ do: "events", pair })}`);
  live.onmessage = (e) => {
    for (const t of JSON.parse(e.data)) if (t.symbol === pair && t.available !== false) applyTick(t);
  };
  live.onerror = () => { $("status").textContent = "reconnecting…"; };
  live.onopen = () => { $("status").textContent = `${pair} · ${tf}`; };
}

async function start() {
  const pairs = await get({ do: "pairs" });
  $("pair").innerHTML = pairs.map((p) => `<option value="${p.symbol}">${p.name} · ${p.payout}%</option>`).join("");
  if (!pairs.some((p) => p.symbol === pair) && pairs.length) pair = pairs[0].symbol;
  $("pair").value = pair;
  $("pair").onchange = () => { pair = $("pair").value; load(); listen(); };

  $("tfs").innerHTML = Object.keys(TF_SECONDS).map((x) => `<button type="button" data-tf="${x}">${x}</button>`).join(" ");
  const mark = () => document.querySelectorAll("[data-tf]").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.tf === tf)));
  $("tfs").onclick = (e) => { if (e.target.dataset.tf) { tf = e.target.dataset.tf; mark(); load(); } };
  mark();

  await load();
  listen();
}
start().catch((e) => { $("status").textContent = "Error: " + e.message; });
</script>
</body>
</html>
```

`api.php`:

```php
<?php
/*
 * QUANTEX API - data for index.html (PHP 8.0+, curl extension)
 *
 * Put index.html and this file in one folder of your website (XAMPP: htdocs/chart).
 * Write your key below (or set QX_API_KEY). The browser never sees the key.
 *   api.php?do=pairs                       open pairs with payout
 *   api.php?do=candles&pair=..&tf=M1       candles [[epoch, open, high, low, close], ...]
 *   api.php?do=events&pair=..              live ticks as a Server-Sent Events stream (what index.html listens to)
 * Answers are cached for a moment, so 1 or 1000 visitors make the same few API requests.
 * Plain PHP cannot keep the QUANTEX live socket open, so do=events reads /v1/ticks 4 times a second (shared by all
 * visitors through the cache) for 60 seconds; the browser then opens the stream again by itself. For tick-by-tick
 * charts use server.js or server.py: they keep ONE live socket open (wss://live.quantexbot.pro/v1/ticks).
 */
const QX_API = 'https://api.quantexbot.pro/v1';
const BROKER = 'quotex';                                   // quotex, tradowix, binolla, olymptrade or pocketoption
$key = getenv('QX_API_KEY') ?: 'qx_live_PUT_YOUR_KEY_HERE';
$api = getenv('QX_API') ?: QX_API;

header('Content-Type: application/json');
header('Cache-Control: no-store');

function answer(bool $ok, $data): void
{
    echo json_encode($ok ? ['ok' => true, 'data' => $data] : ['ok' => false, 'error' => $data]);
    exit;
}

/** GET from the QUANTEX API, with a small file cache shared by all visitors. */
function quantex(string $path, array $query, float $cacheSeconds)
{
    global $key, $api;
    $file = sys_get_temp_dir().'/qx-'.md5($path.'?'.http_build_query($query)).'.json';
    $cached = is_file($file) ? json_decode((string) file_get_contents($file), true) : null;
    if ($cached && microtime(true) - $cached['t'] < $cacheSeconds) {
        return $cached['d'];
    }
    $ch = curl_init($api.$path.'?'.http_build_query($query));
    curl_setopt_array($ch, [CURLOPT_RETURNTRANSFER => true, CURLOPT_TIMEOUT => 15, CURLOPT_HTTPHEADER => ["Authorization: Bearer $key"]]);
    $body = json_decode((string) curl_exec($ch), true);
    curl_close($ch);
    if (empty($body['ok'])) {
        answer(false, $body['error']['message'] ?? 'QUANTEX API not reachable');
    }
    file_put_contents($file, json_encode(['t' => microtime(true), 'd' => $body['data']]), LOCK_EX);

    return $body['data'];
}

// Only accept what the page needs: nobody can use your key for anything else.
$pair = preg_match('/^[A-Za-z0-9_]{3,30}$/', $_GET['pair'] ?? '') ? $_GET['pair'] : null;
$tf = in_array($_GET['tf'] ?? 'M1', ['M1', 'M2', 'M3', 'M4', 'M5', 'M7', 'M9', 'M10', 'M15', 'M20', 'M22', 'M30', 'M35', 'M40', 'M50', 'H1', 'H4'], true) ? ($_GET['tf'] ?? 'M1') : 'M1';
$limit = max(1, min(1000, (int) ($_GET['limit'] ?? 500)));

switch ($_GET['do'] ?? '') {
    case 'pairs':
        $pairs = quantex('/pairs', ['broker' => BROKER, 'open' => 'true'], 60);
        usort($pairs, fn ($a, $b) => ($b['payout'] ?? 0) <=> ($a['payout'] ?? 0));
        answer(true, array_map(fn ($p) => ['symbol' => $p['symbol'], 'name' => $p['name'], 'payout' => $p['payout']], $pairs));

    case 'candles':
        $pair || answer(false, 'pair missing');
        $data = quantex('/candles', ['broker' => BROKER, 'pair' => $pair, 'tf' => $tf, 'limit' => $limit], 5);
        answer(true, array_map(fn ($c) => [$c['epoch'], $c['open'], $c['high'], $c['low'], $c['close']], $data['candles']));

    case 'events':
        $pair || answer(false, 'pair missing');
        header('Content-Type: text/event-stream');
        header('X-Accel-Buffering: no');
        @set_time_limit(70);
        $last = null;
        $end = time() + 60;
        while (time() < $end && ! connection_aborted()) {
            $tick = quantex('/ticks', ['broker' => BROKER, 'pairs' => $pair], 0.25)['ticks'][0] ?? null;
            if ($tick && ($tick['epoch_ms'] ?? null) !== $last) {
                $last = $tick['epoch_ms'] ?? null;
                echo 'data: '.json_encode([$tick])."

";
            } else {
                echo ": ping

";
            }
            @ob_flush();
            flush();
            usleep(250000);
        }
        exit;
}
answer(false, 'unknown request');
```

#### Node.js — set `QX_API_KEY` · run: `node server.js`

`index.html`:

```html
<!doctype html>
<!--
  QUANTEX API - live candle chart for your own website

  The page asks YOUR server (api.php, server.js or server.py in this folder) for data.
  Your server adds the API key, so the key is never visible in the browser.
  Live prices: server.js / server.py keep ONE QUANTEX live socket open and pass every tick on to all visitors
  at once (do=events, a Server-Sent Events stream), so the chart moves tick by tick like the broker's.
  api.php (plain PHP cannot keep a socket open) feeds the same stream from /v1/ticks a few times a second.
  Chart library: TradingView Lightweight Charts (free, keep its attribution).
-->
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Live chart</title>
<script src="https://unpkg.com/lightweight-charts@5.0.9/dist/lightweight-charts.standalone.production.js"></script>
<style>
  :root { color-scheme: dark; --bg: #0b1020; --panel: #121933; --line: #222b4d; --text: #e6e9f5; --muted: #8a93b5; --up: #22c55e; --down: #ef4444; --accent: #3b82f6; }
  * { box-sizing: border-box; }
  body { margin: 0; font: 14px/1.4 system-ui, sans-serif; background: var(--bg); color: var(--text); }
  .bar { display: flex; flex-wrap: wrap; align-items: center; gap: 8px; padding: 10px 14px; background: var(--panel); border-bottom: 1px solid var(--line); }
  select, button { font: inherit; color: var(--text); background: var(--bg); border: 1px solid var(--line); border-radius: 8px; padding: 6px 10px; cursor: pointer; }
  button[aria-pressed="true"] { background: var(--accent); border-color: var(--accent); color: #fff; }
  .price { margin-left: auto; font-weight: 700; font-size: 18px; font-variant-numeric: tabular-nums; }
  .price.up { color: var(--up); } .price.down { color: var(--down); }
  .status { color: var(--muted); font-size: 12px; }
  #chart { height: calc(100vh - 56px); min-height: 360px; }
</style>
</head>
<body>
<div class="bar">
  <select id="pair" aria-label="Pair"></select>
  <span id="tfs"></span>
  <span class="status" id="status">loading…</span>
  <span class="price" id="price">–</span>
</div>
<div id="chart"></div>

<script>
const API = "api.php";                       // the same address works with api.php, server.js and server.py
const TF_SECONDS = { M1: 60, M2: 120, M3: 180, M4: 240, M5: 300, M7: 420, M9: 540, M10: 600, M15: 900, M20: 1200, M22: 1320,
  M30: 1800, M35: 2100, M40: 2400, M50: 3000, H1: 3600, H4: 14400 };
let pair = new URLSearchParams(location.search).get("pair") || "EURUSD_otc";
let tf = "M1";
let bars = [];
let session = 0;                             // changes when the pair or timeframe changes

const $ = (id) => document.getElementById(id);
const chart = LightweightCharts.createChart($("chart"), {
  autoSize: true,
  localization: { locale: navigator.language && !navigator.language.includes("@") ? navigator.language : "en-US" },
  layout: { background: { color: "#0b1020" }, textColor: "#8a93b5" },
  grid: { vertLines: { color: "#161e3b" }, horzLines: { color: "#161e3b" } },
  timeScale: { timeVisible: true, secondsVisible: false },
});
const series = chart.addSeries(LightweightCharts.CandlestickSeries, {
  upColor: "#22c55e", downColor: "#ef4444", borderVisible: false, wickUpColor: "#22c55e", wickDownColor: "#ef4444",
});

async function get(query) {
  const res = await fetch(`${API}?${new URLSearchParams(query)}`);
  const body = await res.json();
  if (!body.ok) throw new Error(body.error);
  return body.data;
}

/** Candles from the server: [[epoch, open, high, low, close], ...], oldest first. */
const toBars = (rows) => rows.map(([time, open, high, low, close]) => ({ time, open, high, low, close }));

async function load() {
  const my = ++session;
  $("status").textContent = "loading…";
  bars = toBars(await get({ do: "candles", pair, tf, limit: 500 }));
  // M5 and higher: the API sends closed candles only, so build the running one from M1 candles.
  if (tf !== "M1" && bars.length) {
    const sec = TF_SECONDS[tf];
    const start = Math.floor(Date.now() / 1000 / sec) * sec;
    const m1 = toBars(await get({ do: "candles", pair, tf: "M1", limit: sec / 60 })).filter((b) => b.time >= start);
    if (m1.length) {
      bars.push({ time: start, open: m1[0].open, close: m1[m1.length - 1].close,
        high: Math.max(...m1.map((b) => b.high)), low: Math.min(...m1.map((b) => b.low)) });
    }
  }
  if (my !== session) return;
  // Show as many decimals as the pair has (EUR/USD 5, BTC/USD 2 ...).
  const dec = Math.min(6, Math.max(2, ...bars.slice(-50).map((b) => (String(b.close).split(".")[1] || "").length)));
  series.applyOptions({ priceFormat: { type: "price", precision: dec, minMove: 1 / 10 ** dec } });
  series.setData(bars);
  chart.timeScale().scrollToRealTime();
  $("status").textContent = `${pair} · ${tf}`;
}

/** One live tick: update the last candle, or start a new one when its period begins. */
function applyTick(t) {
  const sec = TF_SECONDS[tf];
  const now = Math.floor(t.epoch_ms / 1000);
  const bucket = now - (now % sec);
  let last = bars[bars.length - 1];
  if (last && bucket < last.time) return;
  if (!last || bucket > last.time) {
    const open = t.candle && t.candle.epoch === bucket ? t.candle.open : last ? last.close : t.price;
    last = { time: bucket, open, high: Math.max(open, t.price), low: Math.min(open, t.price), close: t.price };
    bars.push(last);
  } else {
    last.high = Math.max(last.high, t.price);
    last.low = Math.min(last.low, t.price);
    last.close = t.price;
  }
  if (tf === "M1" && t.candle && t.candle.epoch === bucket) {   // M1: the broker's own candle is exact
    Object.assign(last, { open: t.candle.open, high: t.candle.high, low: t.candle.low, close: t.candle.close });
  }
  series.update({ ...last });
  const el = $("price");
  el.className = "price " + (last.close >= last.open ? "up" : "down");
  el.textContent = t.price;
}

let live = null;
/** Live ticks pushed by your server: every tick, oldest first. EventSource reconnects by itself. */
function listen() {
  if (live) live.close();
  live = new EventSource(`${API}?${new URLSearchParams({ do: "events", pair })}`);
  live.onmessage = (e) => {
    for (const t of JSON.parse(e.data)) if (t.symbol === pair && t.available !== false) applyTick(t);
  };
  live.onerror = () => { $("status").textContent = "reconnecting…"; };
  live.onopen = () => { $("status").textContent = `${pair} · ${tf}`; };
}

async function start() {
  const pairs = await get({ do: "pairs" });
  $("pair").innerHTML = pairs.map((p) => `<option value="${p.symbol}">${p.name} · ${p.payout}%</option>`).join("");
  if (!pairs.some((p) => p.symbol === pair) && pairs.length) pair = pairs[0].symbol;
  $("pair").value = pair;
  $("pair").onchange = () => { pair = $("pair").value; load(); listen(); };

  $("tfs").innerHTML = Object.keys(TF_SECONDS).map((x) => `<button type="button" data-tf="${x}">${x}</button>`).join(" ");
  const mark = () => document.querySelectorAll("[data-tf]").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.tf === tf)));
  $("tfs").onclick = (e) => { if (e.target.dataset.tf) { tf = e.target.dataset.tf; mark(); load(); } };
  mark();

  await load();
  listen();
}
start().catch((e) => { $("status").textContent = "Error: " + e.message; });
</script>
</body>
</html>
```

`server.js`:

```javascript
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
```

#### Python — install: `pip install flask requests websocket-client` · set `QX_API_KEY` · run: `python server.py`

`index.html`:

```html
<!doctype html>
<!--
  QUANTEX API - live candle chart for your own website

  The page asks YOUR server (api.php, server.js or server.py in this folder) for data.
  Your server adds the API key, so the key is never visible in the browser.
  Live prices: server.js / server.py keep ONE QUANTEX live socket open and pass every tick on to all visitors
  at once (do=events, a Server-Sent Events stream), so the chart moves tick by tick like the broker's.
  api.php (plain PHP cannot keep a socket open) feeds the same stream from /v1/ticks a few times a second.
  Chart library: TradingView Lightweight Charts (free, keep its attribution).
-->
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Live chart</title>
<script src="https://unpkg.com/lightweight-charts@5.0.9/dist/lightweight-charts.standalone.production.js"></script>
<style>
  :root { color-scheme: dark; --bg: #0b1020; --panel: #121933; --line: #222b4d; --text: #e6e9f5; --muted: #8a93b5; --up: #22c55e; --down: #ef4444; --accent: #3b82f6; }
  * { box-sizing: border-box; }
  body { margin: 0; font: 14px/1.4 system-ui, sans-serif; background: var(--bg); color: var(--text); }
  .bar { display: flex; flex-wrap: wrap; align-items: center; gap: 8px; padding: 10px 14px; background: var(--panel); border-bottom: 1px solid var(--line); }
  select, button { font: inherit; color: var(--text); background: var(--bg); border: 1px solid var(--line); border-radius: 8px; padding: 6px 10px; cursor: pointer; }
  button[aria-pressed="true"] { background: var(--accent); border-color: var(--accent); color: #fff; }
  .price { margin-left: auto; font-weight: 700; font-size: 18px; font-variant-numeric: tabular-nums; }
  .price.up { color: var(--up); } .price.down { color: var(--down); }
  .status { color: var(--muted); font-size: 12px; }
  #chart { height: calc(100vh - 56px); min-height: 360px; }
</style>
</head>
<body>
<div class="bar">
  <select id="pair" aria-label="Pair"></select>
  <span id="tfs"></span>
  <span class="status" id="status">loading…</span>
  <span class="price" id="price">–</span>
</div>
<div id="chart"></div>

<script>
const API = "api.php";                       // the same address works with api.php, server.js and server.py
const TF_SECONDS = { M1: 60, M2: 120, M3: 180, M4: 240, M5: 300, M7: 420, M9: 540, M10: 600, M15: 900, M20: 1200, M22: 1320,
  M30: 1800, M35: 2100, M40: 2400, M50: 3000, H1: 3600, H4: 14400 };
let pair = new URLSearchParams(location.search).get("pair") || "EURUSD_otc";
let tf = "M1";
let bars = [];
let session = 0;                             // changes when the pair or timeframe changes

const $ = (id) => document.getElementById(id);
const chart = LightweightCharts.createChart($("chart"), {
  autoSize: true,
  localization: { locale: navigator.language && !navigator.language.includes("@") ? navigator.language : "en-US" },
  layout: { background: { color: "#0b1020" }, textColor: "#8a93b5" },
  grid: { vertLines: { color: "#161e3b" }, horzLines: { color: "#161e3b" } },
  timeScale: { timeVisible: true, secondsVisible: false },
});
const series = chart.addSeries(LightweightCharts.CandlestickSeries, {
  upColor: "#22c55e", downColor: "#ef4444", borderVisible: false, wickUpColor: "#22c55e", wickDownColor: "#ef4444",
});

async function get(query) {
  const res = await fetch(`${API}?${new URLSearchParams(query)}`);
  const body = await res.json();
  if (!body.ok) throw new Error(body.error);
  return body.data;
}

/** Candles from the server: [[epoch, open, high, low, close], ...], oldest first. */
const toBars = (rows) => rows.map(([time, open, high, low, close]) => ({ time, open, high, low, close }));

async function load() {
  const my = ++session;
  $("status").textContent = "loading…";
  bars = toBars(await get({ do: "candles", pair, tf, limit: 500 }));
  // M5 and higher: the API sends closed candles only, so build the running one from M1 candles.
  if (tf !== "M1" && bars.length) {
    const sec = TF_SECONDS[tf];
    const start = Math.floor(Date.now() / 1000 / sec) * sec;
    const m1 = toBars(await get({ do: "candles", pair, tf: "M1", limit: sec / 60 })).filter((b) => b.time >= start);
    if (m1.length) {
      bars.push({ time: start, open: m1[0].open, close: m1[m1.length - 1].close,
        high: Math.max(...m1.map((b) => b.high)), low: Math.min(...m1.map((b) => b.low)) });
    }
  }
  if (my !== session) return;
  // Show as many decimals as the pair has (EUR/USD 5, BTC/USD 2 ...).
  const dec = Math.min(6, Math.max(2, ...bars.slice(-50).map((b) => (String(b.close).split(".")[1] || "").length)));
  series.applyOptions({ priceFormat: { type: "price", precision: dec, minMove: 1 / 10 ** dec } });
  series.setData(bars);
  chart.timeScale().scrollToRealTime();
  $("status").textContent = `${pair} · ${tf}`;
}

/** One live tick: update the last candle, or start a new one when its period begins. */
function applyTick(t) {
  const sec = TF_SECONDS[tf];
  const now = Math.floor(t.epoch_ms / 1000);
  const bucket = now - (now % sec);
  let last = bars[bars.length - 1];
  if (last && bucket < last.time) return;
  if (!last || bucket > last.time) {
    const open = t.candle && t.candle.epoch === bucket ? t.candle.open : last ? last.close : t.price;
    last = { time: bucket, open, high: Math.max(open, t.price), low: Math.min(open, t.price), close: t.price };
    bars.push(last);
  } else {
    last.high = Math.max(last.high, t.price);
    last.low = Math.min(last.low, t.price);
    last.close = t.price;
  }
  if (tf === "M1" && t.candle && t.candle.epoch === bucket) {   // M1: the broker's own candle is exact
    Object.assign(last, { open: t.candle.open, high: t.candle.high, low: t.candle.low, close: t.candle.close });
  }
  series.update({ ...last });
  const el = $("price");
  el.className = "price " + (last.close >= last.open ? "up" : "down");
  el.textContent = t.price;
}

let live = null;
/** Live ticks pushed by your server: every tick, oldest first. EventSource reconnects by itself. */
function listen() {
  if (live) live.close();
  live = new EventSource(`${API}?${new URLSearchParams({ do: "events", pair })}`);
  live.onmessage = (e) => {
    for (const t of JSON.parse(e.data)) if (t.symbol === pair && t.available !== false) applyTick(t);
  };
  live.onerror = () => { $("status").textContent = "reconnecting…"; };
  live.onopen = () => { $("status").textContent = `${pair} · ${tf}`; };
}

async function start() {
  const pairs = await get({ do: "pairs" });
  $("pair").innerHTML = pairs.map((p) => `<option value="${p.symbol}">${p.name} · ${p.payout}%</option>`).join("");
  if (!pairs.some((p) => p.symbol === pair) && pairs.length) pair = pairs[0].symbol;
  $("pair").value = pair;
  $("pair").onchange = () => { pair = $("pair").value; load(); listen(); };

  $("tfs").innerHTML = Object.keys(TF_SECONDS).map((x) => `<button type="button" data-tf="${x}">${x}</button>`).join(" ");
  const mark = () => document.querySelectorAll("[data-tf]").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.tf === tf)));
  $("tfs").onclick = (e) => { if (e.target.dataset.tf) { tf = e.target.dataset.tf; mark(); load(); } };
  mark();

  await load();
  listen();
}
start().catch((e) => { $("status").textContent = "Error: " + e.message; });
</script>
</body>
</html>
```

`server.py`:

```python
"""
QUANTEX API - server for index.html (Python 3.8+, Flask)

Serves index.html and the data it needs. Your key stays on the server.
Live prices: ONE QUANTEX live socket (wss://live.quantexbot.pro/v1/ticks) for the 20 pairs with the best payout,
shared by every visitor: each tick is passed on to all open charts the moment it arrives (do=events).
Candles and pairs are cached for a moment, so 1 or 1000 visitors make the same few API requests.

Run
  pip install flask requests websocket-client
  export QX_API_KEY="qx_live_..."      (Windows: set QX_API_KEY=qx_live_...)
  python server.py                     then open http://localhost:8000
"""
import json
import os
import queue
import re
import threading
import time
from urllib.parse import urlencode

import requests
import websocket
from flask import Flask, Response, jsonify, request, send_from_directory

QX_API = os.environ.get("QX_API", "https://api.quantexbot.pro/v1")
QX_LIVE = os.environ.get("QX_LIVE", "wss://live.quantexbot.pro/v1/ticks")
KEY = os.environ["QX_API_KEY"]
BROKER = os.environ.get("QX_BROKER", "quotex")              # quotex, tradowix, binolla, olymptrade or pocketoption
TIMEFRAMES = ("M1", "M2", "M3", "M4", "M5", "M7", "M9", "M10", "M15", "M20", "M22", "M30", "M35", "M40", "M50", "H1", "H4")
http = requests.Session()
http.headers["Authorization"] = f"Bearer {KEY}"
app = Flask(__name__)
cache, lock = {}, threading.Lock()
viewers = []                                                # open do=events streams: (pair, queue)


class ApiError(Exception):
    pass


def quantex(path, params, cache_seconds):
    """GET from the QUANTEX API, cached and shared by all visitors."""
    key = path + repr(sorted(params.items()))
    with lock:
        hit = cache.get(key)
        if hit and time.time() - hit[0] < cache_seconds:
            return hit[1]
    body = http.get(QX_API + path, params=params, timeout=15).json()
    if not body.get("ok"):
        raise ApiError(body["error"]["message"])
    with lock:
        cache[key] = (time.time(), body["data"])
    return body["data"]


def best_pairs():
    """The pairs the chart offers: open, best payout first, at most 20 (one live socket carries 20 pairs)."""
    pairs = sorted(quantex("/pairs", {"broker": BROKER, "open": "true"}, 60), key=lambda p: -(p["payout"] or 0))[:20]
    return [{"symbol": p["symbol"], "name": p["name"], "payout": p["payout"]} for p in pairs]


def live_socket():
    """ONE live socket for everybody; every tick goes to the charts of its pair. Reconnects by itself."""
    while True:
        try:
            pairs = ",".join(p["symbol"] for p in best_pairs())
            ws = websocket.create_connection(QX_LIVE + "?" + urlencode({"api_key": KEY, "broker": BROKER, "pairs": pairs}), timeout=60)
            while True:
                msg = json.loads(ws.recv())
                if msg["type"] == "error":
                    print("live socket:", msg["code"], msg["message"])
                elif msg["type"] == "ticks":
                    with lock:
                        targets = list(viewers)
                    for pair, q in targets:
                        mine = [t for t in msg["ticks"] if t.get("symbol") == pair]
                        if mine:
                            q.put(mine)
        except Exception as exc:
            print("live socket closed:", exc)
        time.sleep(2)


@app.get("/")
def index():
    return send_from_directory(os.path.dirname(os.path.abspath(__file__)), "index.html")


@app.get("/api.php")                                      # same address as the PHP version
def api():
    # Only accept what the page needs: nobody can use your key for anything else.
    pair = request.args.get("pair", "")
    pair = pair if re.fullmatch(r"[A-Za-z0-9_]{3,30}", pair) else None
    tf = request.args.get("tf", "M1")
    tf = tf if tf in TIMEFRAMES else "M1"
    limit = max(1, min(1000, int(request.args.get("limit", "500") or 500)))
    what = request.args.get("do")
    if what == "events" and pair:
        return Response(events(pair), mimetype="text/event-stream", headers={"Cache-Control": "no-store"})
    try:
        if what == "pairs":
            return jsonify(ok=True, data=best_pairs())
        if what == "candles":
            if not pair:
                raise ApiError("pair missing")
            data = quantex("/candles", {"broker": BROKER, "pair": pair, "tf": tf, "limit": limit}, 5)
            return jsonify(ok=True, data=[[c["epoch"], c["open"], c["high"], c["low"], c["close"]] for c in data["candles"]])
        raise ApiError("unknown request")
    except (ApiError, requests.RequestException) as e:
        return jsonify(ok=False, error=str(e))


def events(pair):
    q = queue.Queue()
    me = (pair, q)
    with lock:
        viewers.append(me)
    try:
        yield ": live\n\n"
        while True:
            try:
                yield "data: " + json.dumps(q.get(timeout=20)) + "\n\n"
            except queue.Empty:
                yield ": ping\n\n"
    finally:
        with lock:
            viewers.remove(me)


if __name__ == "__main__":
    threading.Thread(target=live_socket, daemon=True).start()
    app.run(host="0.0.0.0", port=int(os.environ.get("PORT", "8000")), threaded=True)
```

### Result checker from a file

Write your signals in signals.txt (one per line, the same format as the bot) and get WIN / LOSS / NO DATA for each one with martingale, the win rate and a results.csv for Excel.

Endpoint groups: Signal checker. Result: A table with the result of each signal, the summary and results.csv in the folder.

#### Python — install: `pip install requests` · set `QX_API_KEY` · run: `python checker.py`

`checker.py`:

```python
"""
QUANTEX API - result checker from a file (Python 3.8+)

Reads signals.txt (one signal per line, e.g. "M1 EURUSD-OTC 14:05 CALL"),
checks every signal with POST /v1/checker and writes results.csv.

Run
  pip install requests
  export QX_API_KEY="qx_live_..."      (Windows: set QX_API_KEY=qx_live_...)
  python checker.py                    today, times in UTC+6
  python checker.py 2026-10-04 5.5     another day and timezone
"""
import csv
import os
import sys

import requests

QX_API = os.environ.get("QX_API", "https://api.quantexbot.pro/v1")
KEY = os.environ["QX_API_KEY"]

day = sys.argv[1] if len(sys.argv) > 1 else "today"        # today, yesterday or YYYY-MM-DD (30 days back)
tz = float(sys.argv[2]) if len(sys.argv) > 2 else 6        # UTC offset of the times in the list

with open("signals.txt", encoding="utf-8") as f:
    text = f.read()

r = requests.post(f"{QX_API}/checker", timeout=60,
                  headers={"Authorization": f"Bearer {KEY}"},
                  json={"broker": "quotex", "text": text, "mtg": 1, "date": day, "timezone": tz})
answer = r.json()
if not answer["ok"]:
    sys.exit(f"Error {answer['error']['code']}: {answer['error']['message']}")

data = answer["data"]
print(f"{'TIME':<6} {'PAIR':<14} {'DIR':<5} RESULT")
for x in data["results"]:
    mtg = f" (MTG {x['mtg_level']})" if x["result"] == "WIN" and x.get("mtg_level") else ""
    print(f"{x['time']:<6} {x['pair']:<14} {x['direction']:<5} {x['result']}{mtg}")

s = data["summary"]
print(f"\nTotal {s['total']} | Wins {s['wins']} | Losses {s['losses']} | No data {s['no_data']} | Win rate {s['win_rate']}%")
for line in data["rejected"]:
    print("Not understood:", line)

with open("results.csv", "w", newline="", encoding="utf-8") as f:
    w = csv.writer(f)
    w.writerow(["time", "pair", "direction", "timeframe", "result", "mtg_level", "payout"])
    for x in data["results"]:
        w.writerow([x["time"], x["pair"], x["direction"], x["timeframe"], x["result"], x.get("mtg_level"), x.get("payout")])
print("Saved results.csv")
```

`signals.txt`:

```text
M1 EURUSD-OTC 14:05 CALL
M1 USDJPY-OTC 14:20 PUT
M5 GBPUSD-OTC 15:00 CALL
```

#### Node.js — set `QX_API_KEY` · run: `node checker.js`

`checker.js`:

```javascript
/*
 * QUANTEX API - result checker from a file (Node.js 18+, no packages needed)
 *
 * Reads signals.txt (one signal per line, e.g. "M1 EURUSD-OTC 14:05 CALL"),
 * checks every signal with POST /v1/checker and writes results.csv.
 *
 * Run
 *   export QX_API_KEY="qx_live_..."      (Windows: set QX_API_KEY=qx_live_...)
 *   node checker.js                      today, times in UTC+6
 *   node checker.js 2026-10-04 5.5       another day and timezone
 */
const fs = require("fs");

const QX_API = process.env.QX_API || "https://api.quantexbot.pro/v1";
const KEY = process.env.QX_API_KEY;
const day = process.argv[2] || "today";        // today, yesterday or YYYY-MM-DD (30 days back)
const tz = Number(process.argv[3] || 6);       // UTC offset of the times in the list

(async () => {
  const text = fs.readFileSync("signals.txt", "utf8");
  const res = await fetch(`${QX_API}/checker`, {
    method: "POST",
    headers: { Authorization: `Bearer ${KEY}`, "Content-Type": "application/json" },
    body: JSON.stringify({ broker: "quotex", text, mtg: 1, date: day, timezone: tz }),
  });
  const answer = await res.json();
  if (!answer.ok) {
    console.error(`Error ${answer.error.code}: ${answer.error.message}`);
    process.exit(1);
  }

  const data = answer.data;
  console.log(`${"TIME".padEnd(6)} ${"PAIR".padEnd(14)} ${"DIR".padEnd(5)} RESULT`);
  for (const x of data.results) {
    const mtg = x.result === "WIN" && x.mtg_level ? ` (MTG ${x.mtg_level})` : "";
    console.log(`${x.time.padEnd(6)} ${x.pair.padEnd(14)} ${x.direction.padEnd(5)} ${x.result}${mtg}`);
  }
  const s = data.summary;
  console.log(`\nTotal ${s.total} | Wins ${s.wins} | Losses ${s.losses} | No data ${s.no_data} | Win rate ${s.win_rate}%`);
  for (const line of data.rejected) console.log("Not understood:", line);

  const rows = [["time", "pair", "direction", "timeframe", "result", "mtg_level", "payout"]];
  for (const x of data.results) rows.push([x.time, x.pair, x.direction, x.timeframe, x.result, x.mtg_level ?? "", x.payout ?? ""]);
  fs.writeFileSync("results.csv", rows.map((r) => r.join(",")).join("\n") + "\n");
  console.log("Saved results.csv");
})();
```

`signals.txt`:

```text
M1 EURUSD-OTC 14:05 CALL
M1 USDJPY-OTC 14:20 PUT
M5 GBPUSD-OTC 15:00 CALL
```

#### PHP — set `QX_API_KEY` · run: `php checker.php`

`checker.php`:

```php
<?php
/*
 * QUANTEX API - result checker from a file (PHP 8.0+, curl extension)
 *
 * Reads signals.txt (one signal per line, e.g. "M1 EURUSD-OTC 14:05 CALL"),
 * checks every signal with POST /v1/checker and writes results.csv.
 *
 * Run
 *   export QX_API_KEY="qx_live_..."      (Windows: set QX_API_KEY=qx_live_...)
 *   php checker.php                      today, times in UTC+6
 *   php checker.php 2026-10-04 5.5       another day and timezone
 */
$api = getenv('QX_API') ?: 'https://api.quantexbot.pro/v1';
$key = getenv('QX_API_KEY');
$day = $argv[1] ?? 'today';               // today, yesterday or YYYY-MM-DD (30 days back)
$tz = (float) ($argv[2] ?? 6);            // UTC offset of the times in the list

$ch = curl_init("$api/checker");
curl_setopt_array($ch, [
    CURLOPT_RETURNTRANSFER => true,
    CURLOPT_TIMEOUT => 60,
    CURLOPT_POST => true,
    CURLOPT_HTTPHEADER => ["Authorization: Bearer $key", 'Content-Type: application/json'],
    CURLOPT_POSTFIELDS => json_encode(['broker' => 'quotex', 'text' => file_get_contents(__DIR__.'/signals.txt'),
        'mtg' => 1, 'date' => $day, 'timezone' => $tz]),
]);
$answer = json_decode((string) curl_exec($ch), true);
curl_close($ch);
if (empty($answer['ok'])) {
    exit('Error '.($answer['error']['code'] ?? 'network').': '.($answer['error']['message'] ?? 'no answer')."\n");
}

$data = $answer['data'];
printf("%-6s %-14s %-5s %s\n", 'TIME', 'PAIR', 'DIR', 'RESULT');
foreach ($data['results'] as $x) {
    $mtg = $x['result'] === 'WIN' && ! empty($x['mtg_level']) ? " (MTG {$x['mtg_level']})" : '';
    printf("%-6s %-14s %-5s %s%s\n", $x['time'], $x['pair'], $x['direction'], $x['result'], $mtg);
}
$s = $data['summary'];
echo "\nTotal {$s['total']} | Wins {$s['wins']} | Losses {$s['losses']} | No data {$s['no_data']} | Win rate {$s['win_rate']}%\n";
foreach ($data['rejected'] as $line) {
    echo 'Not understood: ', is_string($line) ? $line : json_encode($line), "\n";
}

$f = fopen(__DIR__.'/results.csv', 'w');
fputcsv($f, ['time', 'pair', 'direction', 'timeframe', 'result', 'mtg_level', 'payout']);
foreach ($data['results'] as $x) {
    fputcsv($f, [$x['time'], $x['pair'], $x['direction'], $x['timeframe'], $x['result'], $x['mtg_level'] ?? '', $x['payout'] ?? '']);
}
fclose($f);
echo "Saved results.csv\n";
```

`signals.txt`:

```text
M1 EURUSD-OTC 14:05 CALL
M1 USDJPY-OTC 14:20 PUT
M5 GBPUSD-OTC 15:00 CALL
```

### Download historical candles to CSV

Downloads every closed candle of a date range for one pair and saves it as CSV, for Excel, backtests or your own database. Long ranges are fetched in parts automatically.

Endpoint groups: Historical candles. Result: A file like EURUSD_otc_M1_2026-09-01_2026-09-30.csv with time, open, high, low, close, payout and volume.

#### Python — install: `pip install requests` · set `QX_API_KEY` · run: `python export.py EURUSD_otc M1 2026-09-01 2026-09-30`

`export.py`:

```python
"""
QUANTEX API - download historical candles to a CSV file (Python 3.8+)

GET /v1/history gives every closed candle of whole UTC days. M1 allows 7 days
per request, M5 and higher 31 days, so a long range is fetched in parts.

Run
  pip install requests
  export QX_API_KEY="qx_live_..."      (Windows: set QX_API_KEY=qx_live_...)
  python export.py EURUSD_otc M1 2026-09-01 2026-09-30
  -> EURUSD_otc_M1_2026-09-01_2026-09-30.csv
"""
import csv
import os
import sys
import time
from datetime import date, timedelta

import requests

QX_API = os.environ.get("QX_API", "https://api.quantexbot.pro/v1")
KEY = os.environ["QX_API_KEY"]
BROKER = os.environ.get("QX_BROKER", "quotex")

if len(sys.argv) < 5:
    sys.exit("Use: python export.py PAIR TIMEFRAME FROM TO   e.g. EURUSD_otc M1 2026-09-01 2026-09-30")
pair, tf, first, last = sys.argv[1], sys.argv[2].upper(), date.fromisoformat(sys.argv[3]), date.fromisoformat(sys.argv[4])
step = 7 if tf == "M1" else 31                              # days per request

http = requests.Session()
http.headers["Authorization"] = f"Bearer {KEY}"
out = f"{pair}_{tf}_{first}_{last}.csv"

with open(out, "w", newline="") as f:
    w = csv.writer(f)
    w.writerow(["time_utc", "epoch", "open", "high", "low", "close", "payout", "volume"])
    day, total = first, 0
    while day <= last:
        to = min(day + timedelta(days=step - 1), last)
        r = http.get(f"{QX_API}/history", timeout=120,
                     params={"broker": BROKER, "pair": pair, "tf": tf, "from": day.isoformat(), "to": to.isoformat()})
        if r.status_code == 429:                            # too many requests: wait and ask again
            time.sleep(int(r.headers.get("Retry-After", "5")))
            continue
        answer = r.json()
        if not answer["ok"]:
            sys.exit(f"Error {answer['error']['code']}: {answer['error']['message']}")
        for c in answer["data"]["candles"]:
            w.writerow([c["time"], c["epoch"], c["open"], c["high"], c["low"], c["close"], c["payout"], c["volume"]])
        total += answer["data"]["count"]
        print(f"{day} .. {to}: {answer['data']['count']} candles")
        day = to + timedelta(days=1)

print(f"Saved {total} candles to {out}")
```

#### Node.js — set `QX_API_KEY` · run: `node export.js EURUSD_otc M1 2026-09-01 2026-09-30`

`export.js`:

```javascript
/*
 * QUANTEX API - download historical candles to a CSV file (Node.js 18+, no packages needed)
 *
 * GET /v1/history gives every closed candle of whole UTC days. M1 allows 7 days
 * per request, M5 and higher 31 days, so a long range is fetched in parts.
 *
 * Run
 *   export QX_API_KEY="qx_live_..."      (Windows: set QX_API_KEY=qx_live_...)
 *   node export.js EURUSD_otc M1 2026-09-01 2026-09-30
 *   -> EURUSD_otc_M1_2026-09-01_2026-09-30.csv
 */
const fs = require("fs");

const QX_API = process.env.QX_API || "https://api.quantexbot.pro/v1";
const KEY = process.env.QX_API_KEY;
const BROKER = process.env.QX_BROKER || "quotex";
const [pair, tfArg, first, last] = process.argv.slice(2);
if (!last) {
  console.error("Use: node export.js PAIR TIMEFRAME FROM TO   e.g. EURUSD_otc M1 2026-09-01 2026-09-30");
  process.exit(1);
}
const tf = tfArg.toUpperCase();
const step = tf === "M1" ? 7 : 31; // days per request
const DAY = 86400000;
const iso = (ms) => new Date(ms).toISOString().slice(0, 10);
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

(async () => {
  const out = `${pair}_${tf}_${first}_${last}.csv`;
  const file = fs.createWriteStream(out);
  file.write("time_utc,epoch,open,high,low,close,payout,volume\n");
  let day = Date.parse(first);
  const end = Date.parse(last);
  let total = 0;
  while (day <= end) {
    const to = Math.min(day + (step - 1) * DAY, end);
    const url = new URL(`${QX_API}/history`);
    url.search = new URLSearchParams({ broker: BROKER, pair, tf, from: iso(day), to: iso(to) });
    const res = await fetch(url, { headers: { Authorization: `Bearer ${KEY}` } });
    if (res.status === 429) { // too many requests: wait and ask again
      await sleep(Number(res.headers.get("Retry-After") || 5) * 1000);
      continue;
    }
    const answer = await res.json();
    if (!answer.ok) {
      console.error(`Error ${answer.error.code}: ${answer.error.message}`);
      process.exit(1);
    }
    for (const c of answer.data.candles) {
      file.write([c.time, c.epoch, c.open, c.high, c.low, c.close, c.payout ?? "", c.volume].join(",") + "\n");
    }
    total += answer.data.count;
    console.log(`${iso(day)} .. ${iso(to)}: ${answer.data.count} candles`);
    day = to + DAY;
  }
  file.end();
  console.log(`Saved ${total} candles to ${out}`);
})();
```

#### PHP — set `QX_API_KEY` · run: `php export.php EURUSD_otc M1 2026-09-01 2026-09-30`

`export.php`:

```php
<?php
/*
 * QUANTEX API - download historical candles to a CSV file (PHP 8.0+, curl extension)
 *
 * GET /v1/history gives every closed candle of whole UTC days. M1 allows 7 days
 * per request, M5 and higher 31 days, so a long range is fetched in parts.
 *
 * Run
 *   export QX_API_KEY="qx_live_..."      (Windows: set QX_API_KEY=qx_live_...)
 *   php export.php EURUSD_otc M1 2026-09-01 2026-09-30
 *   -> EURUSD_otc_M1_2026-09-01_2026-09-30.csv
 */
$api = getenv('QX_API') ?: 'https://api.quantexbot.pro/v1';
$key = getenv('QX_API_KEY');
$broker = getenv('QX_BROKER') ?: 'quotex';
if ($argc < 5) {
    exit("Use: php export.php PAIR TIMEFRAME FROM TO   e.g. EURUSD_otc M1 2026-09-01 2026-09-30\n");
}
[, $pair, $tf, $first, $last] = $argv;
$tf = strtoupper($tf);
$step = $tf === 'M1' ? 7 : 31;                    // days per request

$out = "{$pair}_{$tf}_{$first}_{$last}.csv";
$file = fopen($out, 'w');
fputcsv($file, ['time_utc', 'epoch', 'open', 'high', 'low', 'close', 'payout', 'volume']);
$day = new DateTimeImmutable($first, new DateTimeZone('UTC'));
$end = new DateTimeImmutable($last, new DateTimeZone('UTC'));
$total = 0;
while ($day <= $end) {
    $to = min($day->modify('+'.($step - 1).' days'), $end);
    $query = http_build_query(['broker' => $broker, 'pair' => $pair, 'tf' => $tf, 'from' => $day->format('Y-m-d'), 'to' => $to->format('Y-m-d')]);
    $ch = curl_init("$api/history?$query");
    curl_setopt_array($ch, [CURLOPT_RETURNTRANSFER => true, CURLOPT_TIMEOUT => 120, CURLOPT_HTTPHEADER => ["Authorization: Bearer $key"]]);
    $answer = json_decode((string) curl_exec($ch), true);
    $status = curl_getinfo($ch, CURLINFO_RESPONSE_CODE);
    curl_close($ch);
    if ($status === 429) {                          // too many requests: wait and ask again
        sleep(5);
        continue;
    }
    if (empty($answer['ok'])) {
        exit('Error '.($answer['error']['code'] ?? 'network').': '.($answer['error']['message'] ?? 'no answer')."\n");
    }
    foreach ($answer['data']['candles'] as $c) {
        fputcsv($file, [$c['time'], $c['epoch'], $c['open'], $c['high'], $c['low'], $c['close'], $c['payout'], $c['volume']]);
    }
    $total += $answer['data']['count'];
    echo $day->format('Y-m-d'), ' .. ', $to->format('Y-m-d'), ": {$answer['data']['count']} candles\n";
    $day = $to->modify('+1 day');
}
fclose($file);
echo "Saved $total candles to $out\n";
```

### Receive signals with webhooks

Instead of asking every few seconds, QUANTEX sends each new signal and its result to your server. This receiver checks the signature, ignores repeats and forwards the signal to Telegram.

Endpoint groups: Webhooks & runners. Result: Every new signal and result is printed (and posted to your Telegram chat when TG_BOT_TOKEN and TG_CHAT are set).

#### Python — install: `pip install flask requests` · set `QX_WEBHOOK_SECRET` · run: `python webhook.py`

`webhook.py`:

```python
"""
QUANTEX API - webhook receiver (Python 3.8+, Flask)

QUANTEX POSTs every new signal (signal.created) and its result (signal.result)
to your https:// address. This server checks the signature and forwards the
signal to your Telegram channel.

Run
  pip install flask requests
  export QX_WEBHOOK_SECRET="whsec_..."   (shown once when you add the webhook)
  export TG_BOT_TOKEN="123456:ABC..."    (optional: post to Telegram)
  export TG_CHAT="@your_channel"         (optional)
  python webhook.py                      listens on port 8000, path /quantex
Then put it behind https (nginx, Caddy, Cloudflare Tunnel ...) and add
https://your-domain/quantex in Dashboard -> API -> Webhooks.
"""
import hashlib
import hmac
import json
import os
import time

import requests
from flask import Flask, abort, request

SECRET = os.environ["QX_WEBHOOK_SECRET"].encode()
TG_TOKEN = os.environ.get("TG_BOT_TOKEN")
TG_CHAT = os.environ.get("TG_CHAT")
app = Flask(__name__)
seen = set()                                   # delivery ids already handled (retries send the same id)


def valid_signature(raw: bytes, header: str) -> bool:
    """X-Quantex-Signature: t=<unix time>,v1=<hex HMAC-SHA256 of "<t>.<raw body>">"""
    parts = dict(p.split("=", 1) for p in header.split(",") if "=" in p)
    t, sig = parts.get("t", ""), parts.get("v1", "")
    if not t.isdigit() or abs(time.time() - int(t)) > 300:          # older than 5 minutes: refuse
        return False
    expected = hmac.new(SECRET, f"{t}.".encode() + raw, hashlib.sha256).hexdigest()
    return hmac.compare_digest(expected, sig)


@app.post("/quantex")
def quantex():
    raw = request.get_data()                   # the raw bytes: the signature is made over them
    if not valid_signature(raw, request.headers.get("X-Quantex-Signature", "")):
        abort(401)
    delivery = request.headers.get("X-Quantex-Delivery")
    if delivery in seen:
        return "", 200                         # already handled
    seen.add(delivery)

    event = json.loads(raw)
    s = event["data"]
    if event["type"] == "signal.created":
        text = f"📊 {s['pair']} {s['timeframe']} {s['direction']} - entry {s['entry_at'][11:16]} UTC, payout {s['payout']}%"
    elif event["type"] == "signal.result":
        text = f"{s['pair']} {s['direction']}: {s['result']}" + (f" (MTG {s['mtg_level']})" if s.get("mtg_level") else "")
    else:                                      # "ping" from the Send test button
        text = "QUANTEX webhook test received ✅"
    print(text)
    if TG_TOKEN and TG_CHAT:
        requests.post(f"https://api.telegram.org/bot{TG_TOKEN}/sendMessage", json={"chat_id": TG_CHAT, "text": text}, timeout=4)
    return "", 200                             # answer 2xx within 5 seconds


if __name__ == "__main__":
    app.run(host="0.0.0.0", port=int(os.environ.get("PORT", "8000")))
```

#### Node.js — set `QX_WEBHOOK_SECRET` · run: `node webhook.js`

`webhook.js`:

```javascript
/*
 * QUANTEX API - webhook receiver (Node.js 18+, no packages needed)
 *
 * QUANTEX POSTs every new signal (signal.created) and its result (signal.result)
 * to your https:// address. This server checks the signature and forwards the
 * signal to your Telegram channel.
 *
 * Run
 *   export QX_WEBHOOK_SECRET="whsec_..."   (shown once when you add the webhook)
 *   export TG_BOT_TOKEN="123456:ABC..."    (optional: post to Telegram)
 *   export TG_CHAT="@your_channel"         (optional)
 *   node webhook.js                        listens on port 8000, path /quantex
 * Then put it behind https (nginx, Caddy, Cloudflare Tunnel ...) and add
 * https://your-domain/quantex in Dashboard -> API -> Webhooks.
 */
const http = require("http");
const crypto = require("crypto");

const SECRET = process.env.QX_WEBHOOK_SECRET;
const { TG_BOT_TOKEN, TG_CHAT } = process.env;
const seen = new Set(); // delivery ids already handled (retries send the same id)

/** X-Quantex-Signature: t=<unix time>,v1=<hex HMAC-SHA256 of "<t>.<raw body>"> */
function validSignature(raw, header = "") {
  const parts = Object.fromEntries(header.split(",").map((p) => p.split("=", 2)));
  const t = parts.t || "", sig = parts.v1 || "";
  if (!/^\d+$/.test(t) || Math.abs(Date.now() / 1000 - Number(t)) > 300) return false; // older than 5 minutes
  const expected = crypto.createHmac("sha256", SECRET).update(`${t}.`).update(raw).digest("hex");
  return sig.length === expected.length && crypto.timingSafeEqual(Buffer.from(sig), Buffer.from(expected));
}

http.createServer((req, res) => {
  if (req.method !== "POST" || req.url !== "/quantex") { res.writeHead(404).end(); return; }
  const chunks = [];
  req.on("data", (c) => chunks.push(c));
  req.on("end", async () => {
    const raw = Buffer.concat(chunks); // the raw bytes: the signature is made over them
    if (!validSignature(raw, req.headers["x-quantex-signature"])) { res.writeHead(401).end(); return; }
    const delivery = req.headers["x-quantex-delivery"];
    res.writeHead(200).end(); // answer 2xx within 5 seconds, then do the work
    if (seen.has(delivery)) return;
    seen.add(delivery);

    const event = JSON.parse(raw);
    const s = event.data;
    let text;
    if (event.type === "signal.created") {
      text = `📊 ${s.pair} ${s.timeframe} ${s.direction} - entry ${s.entry_at.slice(11, 16)} UTC, payout ${s.payout}%`;
    } else if (event.type === "signal.result") {
      text = `${s.pair} ${s.direction}: ${s.result}` + (s.mtg_level ? ` (MTG ${s.mtg_level})` : "");
    } else {
      text = "QUANTEX webhook test received ✅"; // "ping" from the Send test button
    }
    console.log(text);
    if (TG_BOT_TOKEN && TG_CHAT) {
      await fetch(`https://api.telegram.org/bot${TG_BOT_TOKEN}/sendMessage`, {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ chat_id: TG_CHAT, text }),
      }).catch((e) => console.error("telegram:", e.message));
    }
  });
}).listen(Number(process.env.PORT || 8000), () => console.log("Waiting for QUANTEX webhooks on /quantex"));
```

#### PHP — Upload webhook.php to your website, open it and write your webhook secret (and, if you like, your bot token and chat). Add its https:// address in Dashboard → API → Webhooks and press Send test.

`webhook.php`:

```php
<?php
/*
 * QUANTEX API - webhook receiver (PHP 8.0+)
 *
 * Put this file on your website (e.g. https://your-domain/quantex-webhook.php)
 * and add that address in Dashboard -> API -> Webhooks. QUANTEX POSTs every new
 * signal (signal.created) and its result (signal.result); this file checks the
 * signature and forwards the signal to your Telegram channel.
 *
 * Settings: write them below, or set them as environment variables.
 */
$secret = getenv('QX_WEBHOOK_SECRET') ?: 'whsec_PUT_YOUR_SECRET_HERE';   // shown once when you add the webhook
$tgToken = getenv('TG_BOT_TOKEN') ?: '';                                  // optional: post to Telegram
$tgChat = getenv('TG_CHAT') ?: '';                                        // optional, e.g. @your_channel

$raw = file_get_contents('php://input');           // the raw body: the signature is made over it

// X-Quantex-Signature: t=<unix time>,v1=<hex HMAC-SHA256 of "<t>.<raw body>">
parse_str(str_replace(',', '&', $_SERVER['HTTP_X_QUANTEX_SIGNATURE'] ?? ''), $sig);
$t = $sig['t'] ?? '';
$expected = hash_hmac('sha256', $t.'.'.$raw, $secret);
if (! ctype_digit($t) || abs(time() - (int) $t) > 300 || ! hash_equals($expected, $sig['v1'] ?? '')) {
    http_response_code(401);
    exit;
}

// Retries send the same delivery id: handle each one once.
$delivery = preg_replace('/[^A-Za-z0-9_-]/', '', $_SERVER['HTTP_X_QUANTEX_DELIVERY'] ?? '');
$seenFile = sys_get_temp_dir().'/quantex-delivery-'.$delivery;
if ($delivery === '' || file_exists($seenFile)) {
    http_response_code(200);
    exit;
}
touch($seenFile);

$event = json_decode($raw, true);
$s = $event['data'];
if ($event['type'] === 'signal.created') {
    $text = "📊 {$s['pair']} {$s['timeframe']} {$s['direction']} - entry ".substr($s['entry_at'], 11, 5)." UTC, payout {$s['payout']}%";
} elseif ($event['type'] === 'signal.result') {
    $text = "{$s['pair']} {$s['direction']}: {$s['result']}".(! empty($s['mtg_level']) ? " (MTG {$s['mtg_level']})" : '');
} else {
    $text = 'QUANTEX webhook test received ✅';         // "ping" from the Send test button
}
file_put_contents(__DIR__.'/quantex-events.log', date('c').' '.$text."\n", FILE_APPEND);

if ($tgToken && $tgChat) {
    $ch = curl_init("https://api.telegram.org/bot$tgToken/sendMessage");
    curl_setopt_array($ch, [CURLOPT_RETURNTRANSFER => true, CURLOPT_TIMEOUT => 4, CURLOPT_POST => true,
        CURLOPT_HTTPHEADER => ['Content-Type: application/json'],
        CURLOPT_POSTFIELDS => json_encode(['chat_id' => $tgChat, 'text' => $text])]);
    curl_exec($ch);
    curl_close($ch);
}
http_response_code(200);                            // answer 2xx within 5 seconds
```

## Endpoint reference

Every answer is JSON: `{"ok": true, "data": …, "meta": {"request_id": "req_…"}}` or `{"ok": false, "error": {"code", "message"}, "meta": {…}}`. Send the key as `Authorization: Bearer qx_live_…` (or `?api_key=` on GET, for quick tests in a browser).

### `GET /v1/status`

Status of the API, data feeds, Telegram bot and payments, and open incidents (the same as quantexbot.pro/status). status: operational, degraded, partial_outage, major_outage or maintenance; each component: operational, degraded, down or unknown. No key needed.

- No API key needed.

Example `data`:

```json
{
    "status": "operational",
    "api_version": "v1",
    "server_time": "2026-10-05T10:00:00Z",
    "components": {
        "api": "operational",
        "market_data": "operational",
        "website": "operational",
        "telegram_bot": "operational",
        "payments": "operational",
        "signal_engine": "operational"
    },
    "incidents": [],
    "page": "https://quantexbot.pro/status"
}
```

### `GET /v1/account`

Your plan, its limits, what you used and the key in use.

- Key permission (scope): `account:read` · endpoint group: `account` · plans: Developer, Starter, Pro, Business, Candle Basic, Candle Data API, Full Market Data API

Example `data`:

```json
{
    "plan": {
        "key": "market_data",
        "name": "Market Data",
        "expires_at": "2026-11-04T10:00:00Z"
    },
    "limits": {
        "requests_per_minute": 60,
        "requests_per_month": 100000,
        "api_keys": 2
    },
    "usage": {
        "month": 1520,
        "month_remaining": 98480,
        "resets_at": "2026-11-01T00:00:00Z"
    },
    "groups": [
        "markets",
        "payouts",
        "account",
        "candles",
        "history",
        "ticks"
    ],
    "key": {
        "name": "My bot",
        "prefix": "Ab12Cd34",
        "scopes": [
            "markets:read",
            "candles:read"
        ]
    }
}
```

### `GET /v1/usage`

Requests per day and per endpoint.

- Key permission (scope): `account:read` · endpoint group: `account` · plans: Developer, Starter, Pro, Business, Candle Basic, Candle Data API, Full Market Data API

| parameter | in | type | required | description |
|---|---|---|---|---|
| `days` | query | integer | no | Number of days, 1-90. Default: 30. |

Example `data`:

```json
{
    "days": [
        {
            "date": "2026-10-05",
            "requests": 320,
            "errors": 2
        }
    ],
    "endpoints": [
        {
            "endpoint": "pairs",
            "requests": 210,
            "errors": 0
        }
    ]
}
```

### `GET /v1/brokers`

Supported brokers and whether their data feed is live.

- Key permission (scope): `markets:read` · endpoint group: `markets` · plans: Developer, Starter, Pro, Business, Candle Basic, Candle Data API, Full Market Data API

Example `data`:

```json
[
    {
        "id": "quotex",
        "name": "QUOTEX",
        "status": "operational",
        "pairs": 92,
        "open_pairs": 61,
        "markets": [
            "live",
            "otc"
        ],
        "updated_at": "2026-10-05T10:00:00Z"
    }
]
```

### `GET /v1/pairs`

Pairs of a broker: OTC or Live, category, open now, current payout.

- Key permission (scope): `markets:read` · endpoint group: `markets` · plans: Developer, Starter, Pro, Business, Candle Basic, Candle Data API, Full Market Data API

| parameter | in | type | required | description |
|---|---|---|---|---|
| `broker` | query | string | no | Broker: quotex, tradowix, binolla, olymptrade or pocketoption (the ones your plan covers: Candle Basic 1, Candle Data 2, Full Market Data all 4; otherwise error broker_not_in_plan). One of: quotex, tradowix, binolla, olymptrade, pocketoption. Default: quotex. |
| `market` | query | string | no | otc, live or all. One of: all, otc, live. Default: all. |
| `open` | query | boolean | no | true = only pairs that are open now. Default: false. |

Example `data`:

```json
[
    {
        "symbol": "EURUSD_otc",
        "name": "EUR/USD (OTC)",
        "market": "otc",
        "category": "currency",
        "open": true,
        "payout": 87,
        "updated_at": "2026-10-05T10:00:00Z"
    }
]
```

### `GET /v1/payouts`

Current payout % of every pair, highest first.

- Key permission (scope): `payouts:read` · endpoint group: `payouts` · plans: Developer, Starter, Pro, Business, Candle Basic, Candle Data API, Full Market Data API

| parameter | in | type | required | description |
|---|---|---|---|---|
| `broker` | query | string | no | Broker: quotex, tradowix, binolla, olymptrade or pocketoption (the ones your plan covers: Candle Basic 1, Candle Data 2, Full Market Data all 4; otherwise error broker_not_in_plan). One of: quotex, tradowix, binolla, olymptrade, pocketoption. Default: quotex. |
| `market` | query | string | no | otc, live or all. One of: all, otc, live. Default: all. |
| `min` | query | integer | no | Only pairs paying at least this % (0-100). Default: 0. |

Example `data`:

```json
[
    {
        "symbol": "BTCUSD_otc",
        "name": "BTC/USD (OTC)",
        "market": "otc",
        "payout": 92,
        "open": true,
        "updated_at": "2026-10-05T10:00:00Z"
    }
]
```

### `GET /v1/candles`

OHLC candles (UTC), oldest first. M1 gives every stored minute (only closed minutes are stored). M5 and higher give only closed candles: the running candle is left out until its period has ended (at 12:23 the newest M5 candle is the one of 12:15; 12:20 arrives complete after 12:25). Without date: the most recent candles; with date: that UTC day (within your plan's history). Brokers give no real volume, so volume is an activity score: the candle's range (60 %) and body (40 %) against the average of the 20 candles before it, x100 (100 = normal, 0 when fewer than 20 earlier candles). payout = the broker's payout % when the candle opened.

- Key permission (scope): `candles:read` · endpoint group: `candles` · plans: Pro, Business, Candle Basic, Candle Data API, Full Market Data API

| parameter | in | type | required | description |
|---|---|---|---|---|
| `broker` | query | string | no | Broker: quotex, tradowix, binolla, olymptrade or pocketoption (the ones your plan covers: Candle Basic 1, Candle Data 2, Full Market Data all 4; otherwise error broker_not_in_plan). One of: quotex, tradowix, binolla, olymptrade, pocketoption. Default: quotex. |
| `pair` | query | string | yes | Pair symbol from /v1/pairs, e.g. EURUSD_otc. |
| `tf` | query | string | no | Timeframe. One of: M1, M2, M3, M4, M5, M7, M9, M10, M15, M20, M22, M30, M35, M40, M50, H1, H4. Default: M1. |
| `limit` | query | integer | no | Number of candles (newest last). Without date: up to 5000 (every plan; more is refused), default 100. With date: 1-1440, default the whole day (M1: 1440 candles). Default: 100. |
| `date` | query | string | no | UTC day, YYYY-MM-DD. |

Example `data`:

```json
{
    "broker": "quotex",
    "symbol": "EURUSD_otc",
    "timeframe": "M1",
    "candles": [
        {
            "time": "2026-10-05T07:27:00Z",
            "chart_open": true,
            "epoch": 1791185220,
            "open": 17800.91,
            "high": 17801.26,
            "low": 17799.7,
            "close": 17800.03,
            "payout": 89,
            "volume": 87
        },
        {
            "time": "2026-10-05T07:28:00Z",
            "chart_open": true,
            "epoch": 1791185280,
            "open": 17800.03,
            "high": 17800.08,
            "low": 17798.43,
            "close": 17798.6,
            "payout": 89,
            "volume": 124
        }
    ]
}
```

### `GET /v1/history`

Historical OHLC candles (UTC) of a range of days, oldest first, straight from the QUANTEX servers: every closed candle of every day, the same data the QUANTEX checker uses. M1: up to 7 days per request (10 080 candles); M5 and higher: up to 31 days. Same fields as /v1/candles. How far back you may ask depends on your plan (error history_limit).

- Key permission (scope): `history:read` · endpoint group: `history` · plans: Pro, Business, Full Market Data API

| parameter | in | type | required | description |
|---|---|---|---|---|
| `broker` | query | string | no | Broker: quotex, tradowix, binolla, olymptrade or pocketoption (the ones your plan covers: Candle Basic 1, Candle Data 2, Full Market Data all 4; otherwise error broker_not_in_plan). One of: quotex, tradowix, binolla, olymptrade, pocketoption. Default: quotex. |
| `pair` | query | string | yes | Pair symbol from /v1/pairs, e.g. EURUSD_otc. |
| `tf` | query | string | no | Timeframe. One of: M1, M2, M3, M4, M5, M7, M9, M10, M15, M20, M22, M30, M35, M40, M50, H1, H4. Default: M1. |
| `from` | query | string | yes | First UTC day, YYYY-MM-DD. |
| `to` | query | string | no | Last UTC day, YYYY-MM-DD (default: the same as from). |

Example `data`:

```json
{
    "broker": "quotex",
    "symbol": "EURUSD_otc",
    "timeframe": "M1",
    "from": "2026-10-03",
    "to": "2026-10-04",
    "count": 2880,
    "candles": [
        {
            "time": "2026-10-03T00:00:00Z",
            "chart_open": true,
            "epoch": 1790985600,
            "open": 1.16782,
            "high": 1.16801,
            "low": 1.16775,
            "close": 1.16796,
            "payout": 88,
            "volume": 0
        }
    ]
}
```

### `GET /v1/ticks`

The newest live tick of up to 20 pairs (QUOTEX, TRADOWIX, BINOLLA, OLYMP TRADE and POCKET OPTION): price, bid, ask and the exact time in milliseconds (UTC), plus the broker's running M1 candle (open, high, low, close = price, seconds_left). Put it on top of /v1/candles and your chart moves exactly like the broker's. fresh=false: no new tick for 2 minutes (market closed or paused). available=false: no tick for this pair right now. This is the price right now, one answer per request. For a live chart use the live socket (wss://live.quantexbot.pro/v1/ticks): every tick is pushed to you the moment it happens, with nothing to ask.

- Key permission (scope): `ticks:read` · endpoint group: `ticks` · plans: Business, Full Market Data API

| parameter | in | type | required | description |
|---|---|---|---|---|
| `broker` | query | string | no | Broker: quotex, tradowix, binolla, olymptrade or pocketoption. One of: quotex, tradowix, binolla, olymptrade, pocketoption. Default: quotex. |
| `pairs` | query | string | yes | Up to 20 pair symbols, comma-separated, e.g. EURUSD_otc,BTCUSD_otc. |

Example `data`:

```json
{
    "broker": "quotex",
    "server_time": "2026-10-05T10:31:24.512Z",
    "ticks": [
        {
            "symbol": "EURUSD_otc",
            "available": true,
            "price": 1.16834,
            "bid": 1.16831,
            "ask": 1.16837,
            "time": "2026-10-05T10:31:24.318Z",
            "epoch_ms": 1791196284318,
            "fresh": true,
            "candle": {
                "timeframe": "M1",
                "time": "2026-10-05T10:31:00Z",
                "epoch": 1791196260,
                "open": 1.16812,
                "high": 1.1684,
                "low": 1.16809,
                "close": 1.16834,
                "seconds_left": 36
            }
        }
    ]
}
```

### `WS wss://live.quantexbot.pro/v1/ticks`

THE way to get live prices: one WebSocket address, open it and every tick of your pairs is pushed to you the moment the broker sends it, in order, none skipped. No ticket, no second step, no reconnect every hour: the socket stays open as long as your plan runs. Every message is JSON. First {"type":"ready","broker","pairs"}, then {"type":"ticks","count":N,"ticks":[...]} - all ticks that happened since the last message, oldest first (usually 1, more in a busy moment), each the same object as in /v1/ticks plus broker. Each tick carries the running M1 candle, so a chart draws itself: same candle.epoch = update the last candle, newer epoch = the last one closed, append. When something is wrong you get {"type":"error","code","message"} and the socket closes: 4001 key missing or invalid, 4003 plan has no live ticks or the plan ended, 4022 wrong pairs, 4029 too many open sockets (max 5 per account) or request limit reached, 4008 your program stopped reading. If the connection drops, connect again (load the missed minutes from /v1/candles). Opening the socket counts as one request (then one per hour while it stays open); the ticks themselves are free.

- Key permission (scope): `ticks:read` · endpoint group: `ticks` · plans: Business, Full Market Data API

| parameter | in | type | required | description |
|---|---|---|---|---|
| `api_key` | query | string | yes | Your API key (or send the header Authorization: Bearer YOUR_KEY). |
| `broker` | query | string | no | Broker: quotex, tradowix, binolla, olymptrade or pocketoption. One of: quotex, tradowix, binolla, olymptrade, pocketoption. Default: quotex. |
| `pairs` | query | string | yes | Up to 20 pair symbols, comma-separated, e.g. EURUSD_otc,BTCUSD_otc. |

Example message:

```json
{
    "type": "ticks",
    "count": 1,
    "ticks": [
        {
            "broker": "quotex",
            "symbol": "EURUSD_otc",
            "available": true,
            "price": 1.16834,
            "bid": 1.16831,
            "ask": 1.16837,
            "time": "2026-10-05T10:31:24.318Z",
            "epoch_ms": 1791196284318,
            "fresh": true,
            "candle": {
                "timeframe": "M1",
                "time": "2026-10-05T10:31:00Z",
                "epoch": 1791196260,
                "open": 1.16812,
                "high": 1.1684,
                "low": 1.16809,
                "close": 1.16834,
                "seconds_left": 36
            }
        }
    ]
}
```

### `POST /v1/checker`

Check a signal list: WIN / LOSS / NO_DATA for each signal, with martingale (MTG) steps.

- Key permission (scope): `checker:run` · endpoint group: `checker` · plans: Starter, Pro, Business

JSON body:

| field | type | required | description |
|---|---|---|---|
| `broker` | string | no | quotex, tradowix, binolla, olymptrade or pocketoption (default quotex). |
| `signals` | array | no | Up to 200 objects: {"pair":"EURUSD_otc","time":"14:05","direction":"BUY","timeframe":"M1"}. Direction BUY/CALL or PUT/SELL. |
| `text` | string | no | Or paste a list in the bot format, one per line: "M1 EURUSD-OTC 14:05 CALL". |
| `mtg` | integer | no | Martingale steps 0-3 (default 1). |
| `date` | string | no | today, yesterday or YYYY-MM-DD (last 30 days). |
| `timezone` | number | no | UTC offset of the signal times in hours, e.g. 6 or -3 (default 6). |

Example `data`:

```json
{
    "broker": "quotex",
    "date": "2026-10-05",
    "timezone": 6,
    "mtg": 1,
    "results": [
        {
            "pair": "EURUSD_otc",
            "time": "14:05",
            "direction": "BUY",
            "timeframe": "M1",
            "result": "WIN",
            "mtg_level": 0,
            "payout": 87
        }
    ],
    "summary": {
        "total": 1,
        "wins": 1,
        "losses": 0,
        "no_data": 0,
        "win_rate": 100,
        "mtg_breakdown": [
            1,
            0
        ]
    },
    "rejected": []
}
```

### `GET /v1/news`

Upcoming economic events with the expected direction (bias) and the pairs to trade. The direction combines forecast vs previous, how the market reacted to past releases of the same event, the trend and AI; unclear news is skipped, and a currency / pair never gets two directions at the same minute. days=1 is the rest of today (in your timezone), 2 adds tomorrow, 3 the day after.

- Key permission (scope): `news:read` · endpoint group: `news` · plans: Developer, Starter, Pro, Business

| parameter | in | type | required | description |
|---|---|---|---|---|
| `days` | query | integer | no | 1-3 days ahead. Default: 1. |
| `impact` | query | string | no | high, medium or all (low impact news gives no signal). One of: all, high, medium. Default: all. |
| `currency` | query | string | no | Comma-separated currencies, e.g. USD,EUR. |
| `timezone` | query | number | no | UTC offset used for "today" (default 6). Default: 6. |

Example `data`:

```json
{
    "events": [
        {
            "time": "2026-10-05T12:30:00Z",
            "currency": "USD",
            "impact": "high",
            "title": "CPI m/m",
            "forecast": "0.4%",
            "previous": "0.2%",
            "bias": "bullish",
            "confidence": 78,
            "bias_source": "analysis",
            "factors": {
                "fundamental": 0.66,
                "history": 0.6,
                "technical": 0.21
            },
            "pairs_up": [
                "USDJPY"
            ],
            "pairs_down": [
                "EURUSD"
            ]
        }
    ],
    "skipped": 1,
    "reason": null,
    "source": "ForexFactory economic calendar + QUANTEX analysis"
}
```

### `GET /v1/signals/live`

Your signals (made with POST /v1/signals and by your runners) and their results. active = signals waiting for entry or running. events = signal.created and signal.result, oldest first; ask again with since=next_cursor (every 2-5 s) to get only new events. Without since: the latest events. A signal has its entry and expiry time (UTC), so your bot can post it at once; its result arrives later with the same id. result: WIN (mtg_level 0 = direct, 1-3 = the martingale step that won), LOSS (after all your martingale steps), DRAW or NO_DATA.

- Key permission (scope): `signals:read` · endpoint group: `signals` · plans: Starter, Pro, Business

| parameter | in | type | required | description |
|---|---|---|---|---|
| `since` | query | integer | no | Cursor from next_cursor of the last answer. |
| `limit` | query | integer | no | Events per answer, 1-500. Default: 100. |
| `broker` | query | string | no | Broker(s), comma-separated: quotex, tradowix, binolla, olymptrade, pocketoption. Empty = all. |
| `market` | query | string | no | otc, live or all. One of: all, otc, live. Default: all. |
| `tf` | query | string | no | Timeframe(s), comma-separated, e.g. M1,M5. Empty = all. |
| `pair` | query | string | no | Pair(s), comma-separated, e.g. EURUSD_otc. Empty = all. |

Example `data`:

```json
{
    "active": [],
    "events": [
        {
            "cursor": 1042,
            "type": "signal.result",
            "created_at": "2026-10-05T10:32:09Z",
            "signal": {
                "id": "sig_3f9a1c0d2b7e4a6f8c11",
                "broker": "quotex",
                "pair": "EURUSD_otc",
                "market": "otc",
                "timeframe": "M1",
                "direction": "CALL",
                "entry_at": "2026-10-05T10:31:00Z",
                "expiry_at": "2026-10-05T10:32:00Z",
                "entry_epoch": 1791196260,
                "payout": 87,
                "confidence": 82,
                "strategy": "hybrid",
                "mode": "auto",
                "mtg_steps": 1,
                "runner_id": null,
                "status": "settled",
                "result": "WIN",
                "mtg_level": 0,
                "result_at": "2026-10-05T10:32:09Z"
            }
        }
    ],
    "next_cursor": 1042
}
```

### `GET /v1/signals/{id}`

One of your signals by id, with its result when it is known (status pending, running or settled).

- Key permission (scope): `signals:read` · endpoint group: `signals` · plans: Starter, Pro, Business

| parameter | in | type | required | description |
|---|---|---|---|---|
| `id` | path | string | yes | Signal id (sig_…). |

Example `data`:

```json
{
    "id": "sig_3f9a1c0d2b7e4a6f8c11",
    "broker": "quotex",
    "pair": "EURUSD_otc",
    "market": "otc",
    "timeframe": "M1",
    "direction": "CALL",
    "entry_at": "2026-10-05T10:31:00Z",
    "expiry_at": "2026-10-05T10:32:00Z",
    "entry_epoch": 1791196260,
    "payout": 87,
    "confidence": 82,
    "strategy": "hybrid",
    "mode": "auto",
    "mtg_steps": 1,
    "runner_id": null,
    "status": "settled",
    "result": "WIN",
    "mtg_level": 0,
    "result_at": "2026-10-05T10:32:09Z"
}
```

### `GET /v1/strategies`

The strategies you can choose for POST /v1/signals and runners: key (send this) and name. The list can change; use the keys from here.

- Key permission (scope): `signals:read` · endpoint group: `signals` · plans: Starter, Pro, Business

Example `data`:

```json
[
    {
        "key": "hybrid",
        "name": "HYBRID ENGINE"
    },
    {
        "key": "normal",
        "name": "QUANTUM SCAN"
    },
    {
        "key": "smart_focus",
        "name": "SMART FOCUS"
    }
]
```

### `POST /v1/signals`

Make a live signal now with your settings: auto = the best market of the broker, manual = the market you name. Answers 201 with the signal (entry at the next candle, at least 15 s ahead) or 200 with status no_signal when no market has a good setup right now (try again in about 30 s). The result is checked automatically after the last candle (with your martingale steps) and comes as signal.result in /v1/signals/live, the stream and your webhooks. Can take up to a minute in auto mode.

- Key permission (scope): `signals:read` · endpoint group: `signals` · plans: Starter, Pro, Business
- Success status: 201

JSON body:

| field | type | required | description |
|---|---|---|---|
| `broker` | string | no | quotex (default), tradowix, binolla, olymptrade or pocketoption. |
| `mode` | string | no | auto (default): the best market of the broker; manual: the market in pair. |
| `pair` | string | no | Pair symbol from /v1/pairs, e.g. EURUSD_otc (manual mode). |
| `timeframe` | string | no | M1 (default), M2, M3, M5 or M15. |
| `strategy` | string | no | A key from /v1/strategies (default qsup, QUANTEX SUPERIOR). |
| `mtg` | integer | no | Martingale steps checked for the result, 0-3 (default 0). |

Example `data`:

```json
{
    "id": "sig_3f9a1c0d2b7e4a6f8c11",
    "broker": "quotex",
    "pair": "EURUSD_otc",
    "name": "EUR/USD (OTC)",
    "market": "otc",
    "timeframe": "M1",
    "direction": "CALL",
    "entry_at": "2026-10-05T10:31:00Z",
    "expiry_at": "2026-10-05T10:32:00Z",
    "entry_epoch": 1791196260,
    "payout": 87,
    "confidence": 82,
    "strategy": "hybrid",
    "mode": "auto",
    "mtg_steps": 1,
    "runner_id": null,
    "status": "pending",
    "result": null,
    "mtg_level": null,
    "result_at": null
}
```

### `GET /v1/runners`

Your runners. A runner is your own analyzer on the QUANTEX server: it keeps making signals with its settings, one at a time (the next one after the result), and every signal and result goes to your webhooks, the stream and /v1/signals/live.

- Key permission (scope): `signals:read` · endpoint group: `webhooks` · plans: Pro, Business

Example `data`:

```json
[
    {
        "id": "run_12",
        "name": "EURUSD M1",
        "broker": "quotex",
        "mode": "manual",
        "pair": "EURUSD_otc",
        "timeframe": "M1",
        "strategy": "hybrid",
        "mtg": 1,
        "active": true,
        "status": "looking_for_signal",
        "last_note": null,
        "stats": {
            "signals": 42,
            "wins": 30,
            "losses": 10,
            "win_rate": 75
        },
        "created_at": "2026-10-05T10:00:00Z"
    }
]
```

### `POST /v1/runners`

Start a runner with the same settings as POST /v1/signals plus a name. Pro: 3 runners, Business: 10.

- Key permission (scope): `signals:read` · endpoint group: `webhooks` · plans: Pro, Business
- Success status: 201

JSON body:

| field | type | required | description |
|---|---|---|---|
| `name` | string | yes | Your name for it, e.g. "EURUSD M1". |
| `broker` | string | no | quotex (default), tradowix, binolla, olymptrade or pocketoption. |
| `mode` | string | no | auto (default) or manual. |
| `pair` | string | no | Pair symbol (manual mode). |
| `timeframe` | string | no | M1 (default), M2, M3, M5 or M15. |
| `strategy` | string | no | A key from /v1/strategies (default qsup, QUANTEX SUPERIOR). |
| `mtg` | integer | no | Martingale steps 0-3 (default 0). |

Example `data`:

```json
{
    "id": "run_12",
    "name": "EURUSD M1",
    "broker": "quotex",
    "mode": "manual",
    "pair": "EURUSD_otc",
    "timeframe": "M1",
    "strategy": "hybrid",
    "mtg": 1,
    "active": true,
    "status": "looking_for_signal",
    "last_note": null,
    "stats": {
        "signals": 0,
        "wins": 0,
        "losses": 0,
        "win_rate": null
    },
    "created_at": "2026-10-05T10:00:00Z"
}
```

### `PATCH /v1/runners/{id}`

Stop or start a runner: {"active": false} / {"active": true}.

- Key permission (scope): `signals:read` · endpoint group: `webhooks` · plans: Pro, Business

| parameter | in | type | required | description |
|---|---|---|---|---|
| `id` | path | string | yes | Runner id (run_…). |

JSON body:

| field | type | required | description |
|---|---|---|---|
| `active` | boolean | yes | false = stop, true = start again. |

Example `data`:

```json
{
    "id": "run_12",
    "active": false,
    "status": "stopped"
}
```

### `DELETE /v1/runners/{id}`

Delete a runner. Its signals stay in your history.

- Key permission (scope): `signals:read` · endpoint group: `webhooks` · plans: Pro, Business

| parameter | in | type | required | description |
|---|---|---|---|---|
| `id` | path | string | yes | Runner id (run_…). |

Example `data`:

```json
{
    "deleted": true
}
```

### `GET /v1/results`

Your settled signals of one UTC day with a summary: wins, mtg_wins (won on a martingale step), losses, draws, win_rate (with your martingale steps) and win_rate_no_mtg. Up to 30 days back.

- Key permission (scope): `signals:read` · endpoint group: `signals` · plans: Starter, Pro, Business

| parameter | in | type | required | description |
|---|---|---|---|---|
| `date` | query | string | no | UTC day, YYYY-MM-DD (default today). |
| `limit` | query | integer | no | Signals in the list, 1-1000. Default: 500. |
| `broker` | query | string | no | Broker(s), comma-separated: quotex, tradowix, binolla, olymptrade, pocketoption. Empty = all. |
| `market` | query | string | no | otc, live or all. One of: all, otc, live. Default: all. |
| `tf` | query | string | no | Timeframe(s), comma-separated, e.g. M1,M5. Empty = all. |
| `pair` | query | string | no | Pair(s), comma-separated, e.g. EURUSD_otc. Empty = all. |

Example `data`:

```json
{
    "date": "2026-10-05",
    "summary": {
        "total": 48,
        "wins": 33,
        "mtg_wins": 9,
        "losses": 5,
        "no_data": 1,
        "win_rate": 89.36,
        "win_rate_no_mtg": 70.21
    },
    "results": [
        {
            "id": "sig_3f9a1c0d2b7e4a6f8c11",
            "broker": "quotex",
            "pair": "EURUSD_otc",
            "market": "otc",
            "timeframe": "M1",
            "direction": "CALL",
            "entry_at": "2026-10-05T10:31:00Z",
            "expiry_at": "2026-10-05T10:32:00Z",
            "entry_epoch": 1791196260,
            "payout": 87,
            "confidence": 82,
            "strategy": "hybrid",
            "mode": "auto",
            "mtg_steps": 1,
            "runner_id": null,
            "status": "settled",
            "result": "WIN",
            "mtg_level": 0,
            "result_at": "2026-10-05T10:32:09Z"
        }
    ]
}
```

### `POST /v1/future`

Make a future signal list with the QUANTEX future engine, the same as the bot's Future Signal. Pick the system: system=new (default) with a strategy, timeframe and AI model = the NEW SYSTEM (AI models; filter the list with AI FILTER in the bot for the final list); system=ml with a strategy and timeframe = the OLD SYSTEM (machine learning models XGBoost, LightGBM and CatBoost, a list ready to use). Without a strategy and system the older engine runs as before (every minute of the window back-tested on the last five days, with filter / direction / level). Answers 202 with a job at once; the list is usually ready in a few seconds (longer for many markets): GET /v1/jobs/{id}. Times are in the timezone you send; only times from now + 2 minutes are listed.

- Key permission (scope): `future:generate` · endpoint group: `future` · plans: Starter, Pro, Business
- Success status: 202

JSON body:

| field | type | required | description |
|---|---|---|---|
| `mode` | string | no | otc (default), live, blackout or whiteout (blackout / whiteout give times without a direction). |
| `broker` | string | no | quotex (default), tradowix, binolla, olymptrade or pocketoption. |
| `start` | string | no | From HH:MM (default 00:00), in your timezone. |
| `end` | string | no | To HH:MM (default 23:59), in your timezone. |
| `timezone` | number | no | UTC offset in hours, e.g. 6 or -3 (default 6). |
| `filter` | string | no | Martingale filter: non (default), mtg1 or mtg2 - a slot also counts as won when it wins within 1 / 2 martingale steps. |
| `direction` | string | no | call, put or both (default). Ignored for blackout / whiteout. |
| `level` | string | no | high (default, fewer and stronger signals) or medium (more signals). |
| `pairs` | array | no | Pairs to use, e.g. ["EURUSD_otc","USDJPY_otc"]. Empty = every open pair. |
| `system` | string | no | new (default) = NEW SYSTEM (AI models) or ml = OLD SYSTEM (machine learning, ready-to-use list; strategy defaults to turbo). If a timeframe is still learning, the job fails with ml_learning: try again in a few minutes. |
| `strategy` | string | no | Future Signal strategy (both systems): turbo (trend following), shadow (reversal), phantom (ranging) or hunter (breakout). Sending it turns the Future Signal on; filter, direction and level are then not used. |
| `timeframe` | integer | no | Future Signal: 1 (default), 2, 3 or 5 minutes per trade. Used only with strategy. |
| `model` | string | no | New Future Signal: AI model kimi, deepseek, luna, qwen or glm. Used only with strategy and system new. |

Example `data`:

```json
{
    "id": "9d2c4b1e-7a3f-4c58-9e0a-2b6d8f1c3a47",
    "type": "future",
    "status": "queued",
    "created_at": "2026-10-05T10:00:00Z",
    "finished_at": null,
    "params": {
        "mode": "otc",
        "broker": "quotex",
        "start": "18:00",
        "end": "22:00",
        "timezone": 6,
        "filter": "non",
        "direction": "both",
        "level": "high",
        "pairs": []
    },
    "poll": "https://api.quantexbot.pro/v1/jobs/9d2c4b1e-7a3f-4c58-9e0a-2b6d8f1c3a47"
}
```

### `GET /v1/jobs/{id}`

State of a future list job: queued, running, done (result.signals) or failed (error). Jobs are kept 7 days.

- Key permission (scope): `future:generate` · endpoint group: `future` · plans: Starter, Pro, Business

| parameter | in | type | required | description |
|---|---|---|---|---|
| `id` | path | string | yes | Job id from POST /v1/future. |

Example `data`:

```json
{
    "id": "9d2c4b1e-7a3f-4c58-9e0a-2b6d8f1c3a47",
    "type": "future",
    "status": "done",
    "created_at": "2026-10-05T10:00:00Z",
    "finished_at": "2026-10-05T10:00:04Z",
    "params": {
        "mode": "otc",
        "timezone": 6
    },
    "result": {
        "mode": "otc",
        "broker": "quotex",
        "timezone": 6,
        "date": "2026-10-05",
        "timeframe": "M1",
        "start": "18:00",
        "end": "22:00",
        "filter": "NON-MTG",
        "direction": "BOTH",
        "level": "HIGH",
        "pairs_scanned": 41,
        "reason": null,
        "signals": [
            {
                "pair": "EURUSD_otc",
                "time": "18:05",
                "time_utc": "2026-10-05T12:05:00Z",
                "direction": "CALL"
            }
        ]
    }
}
```

### `GET /v1/stream/signals`

Server-Sent Events: every new signal.created / signal.result of your account the moment it is made (id = cursor). The stream closes after 5 minutes with event "reconnect"; reconnect with the Last-Event-ID header (EventSource does this by itself) so nothing is missed. At most 2 open signal streams per account from one device; a closed stream frees its place within 45 seconds.

- Key permission (scope): `signals:read` · endpoint group: `stream` · plans: Pro, Business
- Content type: `text/event-stream`

| parameter | in | type | required | description |
|---|---|---|---|---|
| `since` | query | integer | no | Start after this cursor (default: only new events). |
| `broker` | query | string | no | Broker(s), comma-separated: quotex, tradowix, binolla, olymptrade, pocketoption. Empty = all. |
| `market` | query | string | no | otc, live or all. One of: all, otc, live. Default: all. |
| `tf` | query | string | no | Timeframe(s), comma-separated, e.g. M1,M5. Empty = all. |
| `pair` | query | string | no | Pair(s), comma-separated, e.g. EURUSD_otc. Empty = all. |

### `GET /v1/openapi.json`

This API described as an OpenAPI 3.1 file. No key needed.

- No API key needed.

## Error codes

| code | HTTP | meaning |
|---|---|---|
| `unauthenticated` | 401 | No API key was sent. |
| `invalid_api_key` | 401 | The API key is not valid. |
| `key_revoked` | 403 | The key was revoked. |
| `key_expired` | 403 | The key has expired. |
| `account_suspended` | 403 | The account is suspended. |
| `ip_not_allowed` | 403 | The request came from an IP address that is not on the key's list. |
| `insufficient_scope` | 403 | The key does not have the permission this endpoint needs (error.required_scope). |
| `plan_upgrade_required` | 403 | Your plan does not include this endpoint group (error.required_group). |
| `history_limit` | 403 | The requested date is older than your plan's candle history. |
| `broker_not_in_plan` | 403 | Your plan does not cover this broker (error.allowed_brokers lists the ones it does). |
| `ticks_not_supported` | 422 | This broker has no live tick feed: use candles. |
| `range_too_large` | 422 | The date range is too long (M1: 7 days, M5 and higher: 31 days per request). |
| `not_found` | 404 | The endpoint does not exist. |
| `endpoint_unavailable` | 404 | The endpoint is not available right now. |
| `pair_not_found` | 404 | The pair is not available at this broker. |
| `signal_not_found` | 404 | No signal with this id. |
| `job_not_found` | 404 | No job with this id for your account. |
| `runner_not_found` | 404 | No runner with this id for your account. |
| `market_closed` | 422 | The market is closed or has no fresh candles right now. |
| `unknown_strategy` | 422 | The strategy is not on the list of /v1/strategies. |
| `runner_limit` | 403 | Your plan has no room for another runner (Pro 3, Business 10). |
| `method_not_allowed` | 405 | Wrong HTTP method for this endpoint. |
| `payload_too_large` | 413 | The request body is larger than 64 KB. |
| `validation_failed` | 422 | Some parameters are invalid (error.fields lists them). |
| `rate_limited` | 429 | Too many requests this minute (Retry-After header). |
| `quota_exceeded` | 429 | The monthly quota is used up (error.resets_at). |
| `too_many_jobs` | 429 | Too many future lists in progress for this account; wait for one to finish. |
| `too_many_streams` | 429 | Too many open streams for this account from this device (a closed stream frees its place within 45 seconds). |
| `internal_error` | 500 | Server problem; quote meta.request_id to support. |
| `service_unavailable` | 503 | Market data is temporarily unavailable (Retry-After header). |
| `busy` | 503 | The data service is busy; retry in a few seconds. |

## Plans

| plan | price (USDT / month) | brokers | requests / minute | requests / day | requests / month | keys | endpoint groups |
|---|---|---|---|---|---|---|---|
| Developer | 0 | all 5 | 1000 | 30,000 | 300,000 | 1 | markets, payouts, news, account |
| Starter | 29 | all 5 | 6000 | 500,000 | 10,000,000 | 2 | markets, payouts, news, account, checker, signals, future |
| Pro | 79 | all 5 | 30000 | 5,000,000 | 100,000,000 | 5 | markets, payouts, news, account, checker, signals, future, candles, history, webhooks, stream |
| Business | 199 | all 5 | 100000 | 20,000,000 | 400,000,000 | 20 | markets, payouts, news, account, checker, signals, future, candles, history, webhooks, stream, ticks |
| Candle Basic | 15 | 1 (chosen when buying) | 1200 | 100,000 | 1,000,000 | 2 | markets, payouts, account, candles |
| Candle Data API | 30 | 2 (chosen when buying) | 2400 | 2,000,000 | 60,000,000 | 3 | markets, payouts, account, candles |
| Full Market Data API | 50 | all 5 | 6000 | 6,000,000 | 180,000,000 | 5 | markets, payouts, account, candles, history, ticks |

Binary options trading carries high risk. Data from the API is analysis, not a guarantee.

---

<div align="center"><sub>QUANTEX · <a href="https://quantexbot.pro">quantexbot.pro</a> · <a href="https://t.me/QuantexBinaryTools_bot">@QuantexBinaryTools_bot</a> · <a href="https://t.me/quantexbot1">t.me/quantexbot1</a> · Trading involves risk — signals are analysis, not a guarantee.</sub></div>
