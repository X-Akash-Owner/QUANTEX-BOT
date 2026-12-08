<sub>[🏠 Home](../../README.md) · [📚 Docs](../README.md) · [📘 User Guide](../user-guide.md) · [🤖 Auto Trading](14-auto-trading.md) · [🧩 Studio](../studio.md) · [🔌 API](../../api/README.md) · [💰 Pricing](../pricing.md) · [📝 Changelog](../../CHANGELOG.md)</sub>

# 5 · Strategies

[⬅ Back to the User Guide](../user-guide.md)

> Every QUANTEX strategy and the market it is made for (trend following, reversal or ranging), and how One Market Signal works.

Live Session, Schedule Session, Auto Signal (**REGULAR SIGNAL SYSTEM**) and Group Live Signal ask you to choose a **strategy**. First the **strategy type**:

- **INDICATOR BASED**: strategies built on technical analysis (9 strategies).
- **PATTERN BASED**: pure candlestick patterns (premium users).

A bot that has only one kind skips this step (for example many Q-BOT STUDIO bots). Every strategy line in the bot shows the market it is made for (**MARKET : TREND FOLLOWING / REVERSAL / RANGING**).

---

## All strategies

| Strategy | Kind | Made for |
|---|---|---|
| **QUANTUM SCAN** | Indicator based | Trend following |
| **SMART FOCUS** | Indicator based | Trend following + reversal |
| **HYBRID ENGINE** | Indicator based | Trend following |
| **Hybrid Engine V2 Astra** | Indicator based | Reversal • ranging |
| **QUANTEX TURBO** | Indicator based | Trend following |
| **HYBRID ENGINE V3** | Indicator based | All markets (picks per market automatically) |
| **WT POWER** | Indicator based | Ranging |
| **WT POWER V2** | Indicator based | Reversal + trend following |
| **QUANTEX SUPERIOR** | Indicator based | Trend following + reversal |
| **3 CANDLE PATTERN** | Pattern based | Trend following (momentum) |

The admin can switch any strategy off; switched-off strategies are hidden. **PATTERN BASED** strategies are for premium users (the admin can put them in maintenance).

## Which one for which market?

| Market right now | Good choice |
|---|---|
| **Trending** (clear moves in one direction) | QUANTUM SCAN, HYBRID ENGINE, QUANTEX TURBO, 3 CANDLE PATTERN |
| **Turning / reversing** | Hybrid Engine V2 Astra, WT POWER V2, SMART FOCUS, QUANTEX SUPERIOR |
| **Ranging** (sideways) | WT POWER, Hybrid Engine V2 Astra |
| **Not sure** | HYBRID ENGINE V3 (chooses per market automatically) |

## Common rules

- Only **closed candles** are used for decisions; the trade is for the **next candle** (the admin can switch the entry timing).
- Untradeable candles (dojis, abnormal candles) are filtered out.
- A market that just gave a signal cools down for a few minutes.
- Low-payout markets can be excluded with **AVOID UNDER 80%**.
- Martingale: **1, 2 or 3 steps** in Auto Signal (set in Live Signal **Setting**); other places use 1 step.

## One Market Signal

Auto Signal → **ONE MARKET SIGNAL** works on one market you pick: it finds the market's primary trend first, then sends **trend following** signals one after another, with **CHANGE PAIR** under every result. See [Live Signal → One Market Signal](04-live-signal.md).

## Website and app

The website and app **Live Signal** offer their own trend-following strategies plus **QUANTEX SUPERIOR**.

> Signals are analysis, not a guarantee. No strategy wins every trade; trade only with money you can afford to lose.

[⬅ Live Signal](04-live-signal.md) · [Next: Future Signals ➡](06-future-signals.md)

---

<div align="center"><sub>QUANTEX · <a href="https://quantexbot.pro">quantexbot.pro</a> · <a href="https://t.me/QuantexBinaryTools_bot">@QuantexBinaryTools_bot</a> · <a href="https://t.me/quantexbot1">t.me/quantexbot1</a> · Trading involves risk — signals are analysis, not a guarantee.</sub></div>
