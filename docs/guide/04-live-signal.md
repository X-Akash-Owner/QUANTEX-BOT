<sub>[🏠 Home](../../README.md) · [📚 Docs](../README.md) · [📘 User Guide](../user-guide.md) · [🤖 Auto Trading](14-auto-trading.md) · [🧩 Studio](../studio.md) · [🔌 API](../../api/README.md) · [💰 Pricing](../pricing.md) · [📝 Changelog](../../CHANGELOG.md)</sub>

# 4 · Live Signal

[⬅ Back to the User Guide](../user-guide.md)

> Get Manual or Auto signals inside your chat with the bot, set your Owner Name and run Group Live Signal.


**Live Signal** gives you signals **inside your own chat with the bot**, with a chart and an automatic result. There are two modes: **Manual** (you pick the market, one signal now) and **Auto** (the bot keeps finding signals for you).

| | |
|---|---|
| **Plan** | All plans |
| **Daily allowance** | FREE 5 · STARTER 25 · PLUS 60 · INFINITY unlimited (shared with Live Session) |
| **Shown at the top** | `N/M SIGNALS REMAINING TODAY` |

---

## Open Live Signal

Tap **LIVE SIGNAL** (choose your broker if asked). Screen **📡 LIVE SIGNAL**:

| Button | What it does |
|---|---|
| **MANUAL SIGNAL** | One signal for a market you choose |
| **AUTO SIGNAL** | Continuous signals found by the bot |
| **Setting** | Change the **Owner Name** printed at the bottom of every signal |
| **Back** | Main menu |

---

## A · MANUAL SIGNAL

### Step 1 — Market type
| Button | What it does |
|---|---|
| **OTC MARKET** | Lists open OTC markets |
| **LIVE MARKET** | Lists open real markets |
| **Back** | Back to Live Signal |

### Step 2 — Pick a market
Every open market is listed with its **current payout**, e.g. `EUR/USD-OTC (92%)`. Use the page buttons to see more. Tap one.

- *"This market is currently closed."*: choose another.
- *"⏳ This market is cooling down for four minutes after a signal."*: the same market cannot be signalled again for 4 minutes. Choose another.

### Step 3 — Timeframe
**M1 · M2 · M3 · M5** (or **BACK**).

### Step 4 — Analysis and the signal
The bot shows **🔍 Analyzing (pair) — Scanning market data…**, runs the analyzer, and waits for the final confirmation window near the end of the current candle. You then receive the signal card:

- pair, **CALL ⬆ / PUT ⬇**, entry time, timeframe, payout, confidence, owner name, and a chart.

Open the trade at the **entry time** with the selected expiry. After the candle closes you automatically receive the **result** (WIN / LOSS / DOJI) with a chart.

> **One signal at a time.** Until the current signal's result arrives you see *"⚠️ Signal Pending Result — You cannot create a new signal until the previous signal's result is received."*

---

## B · AUTO SIGNAL

If Auto Signal is already running you see **🤖 Auto Signal Already Running** with **STOP AUTO SIGNAL**.

### Step 1 — Choose the mode

**🚀 AUTO SIGNAL · CHOOSE MODE**:

| Button | What it does |
|---|---|
| **REGULAR SIGNAL SYSTEM** | Scans many markets with the strategy you choose and sends the best setup it finds (steps 2–6 below) |
| **ONE MARKET SIGNAL** | You pick **one market**; every signal is for that market only (see **One Market Signal** below) |
| **Back** | Back to Live Signal |

### Step 2 — Strategy type and strategy

**SELECT STRATEGY TYPE**: **INDICATOR BASED** or **PATTERN BASED** (a bot with only one kind skips this step). Then **SELECT ANALYZER MODE** lists the strategies, each with its short description and the market it is made for:

| Strategy | Kind | Made for | In short |
|---|---|---|---|
| **QUANTUM SCAN** | Indicator | Trend following | Dynamic MTF • structure • practical signals |
| **SMART FOCUS** | Indicator | Trend following + reversal | Smart market analyzer • best quality |
| **HYBRID ENGINE** | Indicator | Trend following | MTF • structure • trap • score 75+ |
| **Hybrid Engine V2 Astra** | Indicator | Reversal • ranging | RSI strategy • RSI level flow • auto |
| **QUANTEX TURBO** | Indicator | Trend following | MACD cross • EMA 50 trend • closed candles |
| **HYBRID ENGINE V3** | Indicator | All markets (auto) | Best of 12 strategies, chosen per market |
| **WT POWER** | Indicator | Ranging | AI DNA with 34+ strategies |
| **WT POWER V2** | Indicator | Reversal + trend following | AI DNA with 34+ strategies |
| **QUANTEX SUPERIOR** | Indicator | Trend following + reversal | 13 strategies • ADX zones • best score |
| **3 CANDLE PATTERN** | Pattern | Trend following (momentum) | Pure candlestick pattern • no indicator • 1 step MTG |

The admin can switch any strategy off; switched-off strategies are hidden. **PATTERN BASED** strategies are for premium users (the admin can put them in maintenance).

Details: [Strategies](05-strategies.md).

### Step 3 — Pair filter
| Button | What it does |
|---|---|
| **AVOID UNDER 80%** | Uses every open market whose payout is **80% or higher** |
| **ACTIVE ALL MARKET** | Uses all open markets (OTC + Live) |
| **SELECT MANUALLY** | Opens a market list: tap markets to pick them, **Select All**, **Clear**, then **Confirm Selection (N)** |
| **ACTIVE LIVE MARKET** | Opens the list of real (non-OTC) markets to pick from, then **Confirm Selection** |
| **Back** | Back |

### Step 4 — Entry timing, timeframe and martingale
Choose the entry timing, the timeframe (**M1 · M2 · M3 · M5**) and the **martingale: 1, 2 or 3 steps**.

### Step 5 — Save or skip
**SAVE SETTINGS** keeps your choice for next time (with **QUICK START** on in Live Signal **Setting**, the next Auto Signal goes straight to the last screen). **SKIP** uses it only this time.

### Step 6 — START ANALYSIS
The summary screen shows your settings; tap **START ANALYSIS**. You see **Q-BOT AI SIGNAL SCANNER ONLINE** (pinned) with **STOP ANALYSIS**. Each signal comes with a chart, then its result.

After every result you get:

| Button | What it does |
|---|---|
| **SEND PARTIAL** | A summary of results so far. Inside it: **RESET PARTIAL** and **STOP PROGRAMME** |
| **STOP AUTO SIGNAL** | Stops after the current check (a signal already sent still gets its result) |

### One Market Signal

1. **ONE MARKET SIGNAL** lists only the markets that are **open now with 80% payout or more**, highest payout first, e.g. `EURUSD_OTC (92%)`.
2. Tap a market. The bot first finds the market's **PRIMARY TREND** (UPTREND / DOWNTREND / SIDEWAYS, STRONG when EMA 7 › 21 › 50 are in order) and shows it in the pinned **ONE MARKET SIGNAL · ONLINE** message.
3. Signals follow the primary trend and use **EMA 7 / 21 / 50 only**: an EMA 7 / 21 cross with the trend, a pullback to EMA 21 that closes back with the trend, or the trend itself while EMA 7 stays on the trend side. The next signal comes right after each result. Nothing extra is written under the signal.
4. Every result has **CHANGE PAIR**: pick another market and the running analysis switches to it at once (**PAIR CHANGED**, with the new market's primary trend). **STOP ANALYSIS** ends it.

> Auto Signal stops by itself when your daily allowance is used up, and shows **Upgrade** / **BACK HOME**.

---

## C · Setting: Owner Name

**Setting** shows **⚙️ LIVE SIGNAL SETTINGS — OWNER NAME**.

1. Tap **Change owner name**.
2. Send the name you want at the bottom of each signal, e.g. `@yourusername` (or `/cancel`).
3. You see **✅ OWNER NAME UPDATED!**

---

## D · Group Live Signal (for bot owners)

Live Signal can also run **inside a Telegram group**. This is controlled by the **owner of the bot**, so it is mainly used with your own bot made in [Q-BOT STUDIO](13-qbot-studio.md):

1. Add your bot to the group as an **admin**.
2. In the group, the owner sends **`/start_live_signal`**.
3. The group menu **📡 GROUP LIVE SIGNAL** offers **MANUAL SIGNAL**, **AUTO SIGNAL**, **BROKER** (choose QUOTEX / TRADOWIX / BINOLLA / OLYMP TRADE / POCKET OPTION), **SETTINGS** (owner name) and **BACK**.
4. Set up the mode like in Manual Signal / Auto Signal above, review the summary and tap **CONFIRM & START**.
5. Control buttons in the group:

| Button | What it does |
|---|---|
| **START LIVE SIGNAL** | Starts (or shows the setup menu) |
| **SEND PARTIAL** | Posts a partial; **RESET PARTIAL** clears it |
| **SIGNAL STATUS** | Shows whether it is running and its settings |
| **STOP LIVE SIGNAL** | Stops the group signals |

If the bot is not an admin it says *"ADD THIS BOT AS A GROUP ADMIN, THEN TRY AGAIN."* Other group members cannot press the controls.

[⬅ Schedule Session](03-schedule-session.md) · [Next: Strategies ➡](05-strategies.md)

---

<div align="center"><sub>QUANTEX · <a href="https://quantexbot.pro">quantexbot.pro</a> · <a href="https://t.me/QuantexBinaryTools_bot">@QuantexBinaryTools_bot</a> · <a href="https://t.me/quantexbot1">t.me/quantexbot1</a> · Trading involves risk — signals are analysis, not a guarantee.</sub></div>
