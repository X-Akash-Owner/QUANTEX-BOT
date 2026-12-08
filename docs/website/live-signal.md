<sub>[🏠 Home](../../README.md) · [📚 Docs](../README.md) · [📘 User Guide](../user-guide.md) · [🤖 Auto Trading](../guide/14-auto-trading.md) · [🧩 Studio](../studio.md) · [🔌 API](../../api/README.md) · [💰 Pricing](../pricing.md) · [📝 Changelog](../../CHANGELOG.md)</sub>

# Live Signal on the website

[⬅ Back to the Website overview](../website.md)

> Generate QUANTEX Live Signals on quantexbot.pro: market, timeframe, martingale, confidence, chart, automatic results, history export and the website's own daily limit.


**[Live Signal](https://quantexbot.pro/dashboard/live-signal)** gives you the same signals as the QUANTEX Telegram bot, right on the website dashboard. It is made by the bot's own engine.

| | |
|---|---|
| **Where** | Dashboard → Signals → Live Signal |
| **Needs** | A free website account. **No Telegram account is needed** (you can still connect it in Dashboard → Telegram for the bot packages) |
| **Daily limit** | **The website's own limit**, separate from the Telegram bot: FREE 5 a day, STARTER 25, PLUS 60, INFINITY unlimited (a connected Telegram account with a bot package gets that package's number). The **Signal package** (25 USDT / 30 days, Dashboard → Signal package) makes it unlimited. Resets at 00:00 (UTC+6). |
| **Markets** | QUOTEX Live and OTC markets with their current payout |

## How to make a signal

![Live Signal controls](https://quantexbot.pro/assets/img/docs/en/live/controls.webp)

> **In the picture:** **1** Markets · **2** Timeframe · **3** Martingale · **4** Auto (see below) · **5** Generate signal

![Choosing a market](https://quantexbot.pro/assets/img/docs/en/live/markets.webp)

> **In the picture:** **1** Search · **2** All / Live / OTC · **3** Filter markets: only the markets with a setup now · **4** A market with its payout

1. Open **Dashboard → Live Signal**.
2. Tap the **Markets** box and pick a market (search by name, filter All / Live / OTC). The payout is shown next to every market.
3. Pick the **timeframe** (M1, M2, M3, M5, M15).
4. Pick **Martingale**: **No MTG**, **MTG 1**, **MTG 2** or **MTG 3**.
5. Tap **Generate signal**. The engine reads the live chart and gives the direction (CALL / PUT), the entry time and a full market read.

On a phone the **Generate signal** button also stays at the bottom of the screen while you scroll.

## Auto: no market to pick, one signal after another

Tick **Auto** and the button becomes **Start Auto**. You do not need to pick a market: every open market of the chosen broker is scanned and the best signal is given. After each result the next signal comes by itself, until your daily limit; then Auto stops with a message.

![Auto running](https://quantexbot.pro/assets/img/docs/en/live/auto-run.webp)

> **In the picture:** **1** Auto ticked · **2** Stop Auto: stops the run · **3** The run: which signal it is

- When no market has a good signal, Auto looks again 30 seconds later.
- A refresh does not stop it (in the same browser). Untick **Auto** or press **Stop Auto** to stop.

## Confidence and "avoid this market"

Every signal has a **confidence** score from 0 to 100 (setup quality):

- **75+** strong setup · **60–74** good setup · **50–59** fair setup
- **Below 50**: the market is too risky right now. You get **"Not available — avoid this market"** and **it does not count** toward your daily limit.

Confidence describes how clean the setup is. It is not a promise of a win.

## The signal card

![The signal card](https://quantexbot.pro/assets/img/docs/en/live/signal-card.webp)

> **In the picture:** **1** Direction · **2** Entry time · **3** Countdown · **4** Confidence · **5** Chart of the last candles

- Direction (CALL ↑ / PUT ↓), entry and expiry time, payout and martingale
- A countdown: **Entry in**, **Trade running**, then each **MTG** step
- A chart of the **last 35 candles** with price and time axes, **support / resistance** zones, **BOS** (break of structure) and **SWEEP** (liquidity sweep) marks and the direction arrow
- Market condition: trend, trend strength, volatility, RSI, Bollinger position, setup type
- Analysis notes from the engine

## Results (with martingale)

![A result](https://quantexbot.pro/assets/img/docs/en/live/result.webp)

> **In the picture:** **1** The result · **2** Every step: trade and martingale

The result is checked **automatically** — even if you refresh the page or close it. The server checks every minute.

| Your choice | Result names |
|---|---|
| No MTG | **NON-MTG WIN** · **NON-MTG LOSS** |
| MTG 1–3 | **DIRECT WIN** (first candle) · **MTG 1 / 2 / 3 WIN** (the step that won) · **MTG n LOSS** |

When a result arrives you get a **result pop-up** with the entry time, open price, close price and every candle step. After the result the chart zooms to the last 15 candles and highlights the trade candles (✓ win, ✕ loss).

## One signal at a time

While a signal is running you cannot make another one. If you tap **Generate** again you see **"A signal is already running"** with a **See pending signal** button. When the result arrives you can generate the next signal.

## History, print and PDF

![History](https://quantexbot.pro/assets/img/docs/en/live/history.webp)

> **In the picture:** **1** Today's signals · **2** Print · **3** Download PDF

**Your recent signals** lists entry time, market, direction, MTG, open price, close price and result. Use **Print**, **Download PDF** or **CSV** to export your history (last 7, 30, 90 or 365 days) with a summary: signals, wins, direct wins, MTG wins, losses and win rate.

## Settings

The gear button sets your **time zone** (all times on the page), default **timeframe**, **martingale** and **broker**.

## More signals

- Get the **[Signal package](https://quantexbot.pro/dashboard/signal-package)** for unlimited signals on the website and in the app (25 USDT / 30 days, no Telegram needed).
- Earn **promo codes** with the **[Referral](https://quantexbot.pro/dashboard/referral)** program, and apply them on **[Promo codes](https://quantexbot.pro/dashboard/promo)**.

---

<div align="center"><sub>QUANTEX · <a href="https://quantexbot.pro">quantexbot.pro</a> · <a href="https://t.me/QuantexBinaryTools_bot">@QuantexBinaryTools_bot</a> · <a href="https://t.me/quantexbot1">t.me/quantexbot1</a> · Trading involves risk — signals are analysis, not a guarantee.</sub></div>
