<sub>[🏠 Home](../../README.md) · [📚 Docs](../README.md) · [📘 User Guide](../user-guide.md) · [🤖 Auto Trading](14-auto-trading.md) · [🧩 Studio](../studio.md) · [🔌 API](../../api/README.md) · [💰 Pricing](../pricing.md) · [📝 Changelog](../../CHANGELOG.md)</sub>

# 6 · Future Signals

[⬅ Back to the User Guide](../user-guide.md)

> Generate, filter and auto-post future signal lists: OTC, Live, Blackout and Whiteout FS, AXTIRON FS, AI Filter and Future Live.


A **future signal list** is a list of trades for later today, e.g. `M1 EURUSD-OTC 14:35 CALL`. You copy the list and take each trade at its time. QUANTEX-BOT has several generators plus tools to filter and auto-post lists.

| Feature | What it makes | Plan |
|---|---|---|
| **OTC MARKET FS** | A list for OTC markets | FREE 2 · STARTER 3 · PLUS 10 lists/day · INFINITY unlimited |
| **LIVE MARKET FS** | A list for real markets | same allowance |
| **BLACKOUT FS** | A blackout-style list | same allowance |
| **WHITEOUT FS** | A whiteout-style list | same allowance |
| **AXTIRON FS** | A premium list for one chart, 1–5 hours | STARTER 3 · PLUS 10/day · INFINITY unlimited · FREE: admin allowance |
| **AI FILTER** | Keeps only the strongest signals of any list | Paid plans · FREE: admin allowance |
| **FUTURE LIVE** | Posts your list live to a channel with results | FREE 3 sessions · paid unlimited |

All times use the timezone set in **SETTINGS → CHANGE TIMEZONE** for that feature.

---

## OTC / LIVE / BLACKOUT / WHITEOUT FS

These four buttons work the same way. Tap one (choose broker if asked).

Each list follows the market: a market in a strong trend gets signals with the trend first and then for the turn back, so one market does not get the same direction for the whole list. Signals come from every chosen market; a market can repeat a few minutes apart and several markets can share a minute. No list can guarantee a win, so use small amounts.

> If the admin paused a mode you see *"THIS FUTURE SIGNAL MODE IS TEMPORARILY UNAVAILABLE."*

### First — Choose the system

Two systems make the list. The screen explains both; tap one.

| Button | System | How you use it |
|---|---|---|
| **OLD SYSTEM** | Machine learning (XGBoost, LightGBM and CatBoost learn from the market's candle history) | The list is ready to use straight away |
| **NEW SYSTEM** | AI models | 1. Generate the list · 2. Filter it with **AI FILTER** · 3. Use the final filtered list |

The steps below are the same for both. Only the differences are marked **(OLD SYSTEM)** / **(NEW SYSTEM)**. **Back** on the start time step returns here.

### Step 1 — Start time
Send `HH:MM`, e.g. `09:00`.

### Step 2 — End time
Send `HH:MM`, e.g. `23:59`. It must be after the start time.

---

### Step 3 — Markets

Shows the time range and how many markets are selected. Each market button shows its payout. Only markets that are open right now are listed.

| Button | What it does |
|---|---|
| **(market)** | Tap to select / unselect |
| **SELECT ALL** / **CLEAR ALL** | Select or clear every market |
| **CONTINUE (N)** | Next step (at least one market) |
| **Back** | Back |

> **LIVE MARKET FS shows no markets?** The real markets are closed at your broker at that moment (nights and weekends). **SELECT ALL** then has nothing to select. Use **OTC MARKET FS**, or come back when the real markets are open.

---

### Step 4 — AI model (NEW SYSTEM)

Select an AI model: **KIMI · DEEPSEEK · LUNA · QWEN · GLM**. Pick the one you like. The OLD SYSTEM has no AI model step: it goes straight to the timeframe.

---

### Step 5 — Timeframe

**M1 · M2 · M3 · M5**: how long each trade runs.

> **(OLD SYSTEM)** The machine learning models learn each timeframe again from time to time. If a timeframe is still learning you see a progress screen; it turns into **Continue** when it is ready, or tap **Change Timeframe**. No list is used up while you wait.

---

### Step 6 — Strategy

Tap a strategy and the list is made at once. Both systems have the same four strategies. In the OLD SYSTEM the green one did best in the newest training.

| Strategy | Type | What it does |
|---|---|---|
| **TURBO EDGE** | Trend following | Signals in the direction of the current trend |
| **SHADOW STRIKE** | Reversal | Signals where a stretched price turns back |
| **PHANTOM EDGE** | Ranging | Signals back to the middle of a sideways market |
| **MARKET HUNTER** | Breakout | Signals in the direction the price leaves a quiet range |

> The strategy decides the direction (CALL or PUT) of every signal. **BLACKOUT** and **WHITEOUT** lists give times only.

---

### The result

You receive the formatted list with its strategy line. The NEW SYSTEM adds the tip *"Use AI filter for better result"*. Buttons:

| Button | What it does |
|---|---|
| **USE AI FILTER** | Opens the AI model step of the **AI Filter** for this list (see below) |
| **Generate Again** | Starts this FS again |
| **BACK HOME** | Main menu |

---

## AXTIRON FS — "AXTIRON FUTURE SIGNAL V2 · MODE: LUNA"

A premium generator that studies **one open chart** in depth (about 30 days of local history) and keeps only time slots that pass a **multi-timeframe back-test**.

### Step 1 — Market type
| Button | What it does |
|---|---|
| **OTC MARKET** | Shows open OTC charts |
| **LIVE MARKET** | Shows open real-market charts |
| **SETTINGS** | Opens the AXTIRON settings (below) |
| **BACK** | Broker selection / main menu |

### SETTINGS screen
Shows mode **LUNA**, your timezone and the current choices:

| Button | Choices |
|---|---|
| **SELECT TIMEFRAME • M1** | **M1 · M2 · M3 · M5** |
| **SELECT HOURS • 2H** | **1 HOUR … 5 HOURS** (how far ahead the list goes) |
| **CHANGE TIMEZONE • UTC+6** | Pick your UTC offset |
| **BACK TO MARKETS** | Back to Step 1 |

### Step 2 — Pick a chart
*"Open charts: N — Tap a market to generate its future signals."* Use the page buttons for more. If none are open: **⚠️ NO OPEN CHART AVAILABLE** with **TRY AGAIN**.

### Step 3 — Your list
**PREMIUM FUTURE BY AXTIRON · VERSION 2 | MODE: LUNA**, then lines such as
`🚨 M1 EURUSD OTC 14:35 CALL`.

| Button | What it does |
|---|---|
| **GENERATE AGAIN** | Back to market selection |
| **BACK HOME** | Main menu |

Possible messages: *"NO STABLE FUTURE SLOT PASSED THE MULTI-TIMEFRAME BACKTEST"* (try later or another market), *"This chart is no longer open."*, or **⚠️ Daily AXTIRON FS Limit Reached** (with **BACK TO MARKETS** / **UPGRADE**).

---

## AI FILTER

The AI Filter checks every signal of a list on the **last 30 days** of history and on the market's current movement, and keeps only the strongest. A bigger list loses a bigger share.

### From a Future Signal list

Tap **USE AI FILTER** under the list, then select an AI model: **OPUS · CLAUDE · CHATGPT · GROK · GEMINI**. The filtered list comes as a new message; your list stays as it is.

### Any list (main menu → AI FILTER)

Paste **any** future list (from QUANTEX or elsewhere).

| Step | What you do | Buttons |
|---|---|---|
| **1 — Type** | Choose the kind of list | **OTC FUTURE SIGNAL FILTER** · **LIVE FUTURE SIGNAL FILTER** · **BLACKOUT SIGNAL FILTER** · **WHITEOUT SIGNAL FILTER** · **BACK HOME** |
| **2 — Paste** | Paste your list (any format) | **CHANGE UTC** (timezone of your list) · **Back** |
| **3 — Confirm** | *"N SIGNALS READY"* and the first lines of your list | **CONTINUE** · **UPLOAD AGAIN** · **Back** |
| **4 — AI model** | Select an AI model | **OPUS** · **CLAUDE** · **CHATGPT** · **GROK** · **GEMINI** · **BACK** |
| **5 — Result** | Progress, then the filtered list with the model's name | **FILTER ANOTHER** · **MAIN MENU** |

---

## FUTURE LIVE

Paste your own list and the bot **posts every signal to your channel at its exact time**, then posts the result automatically.

| Step | What you do | Buttons |
|---|---|---|
| **1 / 4 — Paste list** | Paste your list. All formats work, e.g. `05:50 USDIDR OTC PUT`, `USDCAD-OTC 05:53 PUT`, `M1 EURUSD_OTC 06:00 BUY`. FREE users see `N/3 sessions remaining` | **CHANGE SIGNAL TZ** · **Back** |
| **2 / 4 — Channel** | Send the channel Chat ID or forward a post. The bot must be an admin there | **Continue** (after *"✅ Channel verified!"*) · **Try Again** |
| **3 — Martingale** | Choose how results are counted | **MTG 1** · **MTG 2** · **NON MTG** |
| **3 — Payout filter** | Only signals with payout ≥ your minimum are posted | **75% · 80% · 85% · 88% · 90% · 92%** · **⏭ Skip Filter** |
| **4 — Template** | Choose the message style | **👑 QUANTEX CLASSIC** · **⚡ FLASH ALERT** · **💎 PRO TRADER** · **🌙 DARK PREMIUM** · **🎯 PRECISION** · **🚀 VIP EXCLUSIVE** |
| **5 — Preview** | See a sample message | **✅ Start Session** · **✏️ Customize Template** · **🎨 Change Template** · **Back** |

**✏️ Customize Template** (paid plans): **Change Header** (e.g. replace `👑 QUANTEX-BOT(FUTURE) 👑`), **Change Username** (your channel name without @), then **Save & Continue**. FREE users see *"Custom header and username require a license"* with **Upgrade** / **Continue Default**.

### While it runs
*"✅ Future Live Session Started! N signal(s) loaded."*

| Button | What it does |
|---|---|
| **View Signals** | Lists the remaining signals. Each has **🗑 Remove #n** to delete it |
| **Stop Session** | Stops posting (*"🛑 Future Live session stopped."*) |
| **GO HOME** | Main menu (the session keeps running) |

- Signals whose time has passed are skipped (*"All signals have already passed for today"* if none are left).
- **Safety:** after **3 losses in a row** the session pauses automatically (*"⏸ Session Auto-Paused"*).
- When the list is finished: *"✅ All signals processed! Session complete."*

[⬅ Strategies](05-strategies.md) · [Next: Signal checkers ➡](07-checkers.md)

---

<div align="center"><sub>QUANTEX · <a href="https://quantexbot.pro">quantexbot.pro</a> · <a href="https://t.me/QuantexBinaryTools_bot">@QuantexBinaryTools_bot</a> · <a href="https://t.me/quantexbot1">t.me/quantexbot1</a> · Trading involves risk — signals are analysis, not a guarantee.</sub></div>
