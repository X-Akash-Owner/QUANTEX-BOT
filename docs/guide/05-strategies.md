<sub>[🏠 Home](../../README.md) · [📚 Docs](../README.md) · [📘 User Guide](../user-guide.md) · [🤖 Auto Trading](14-auto-trading.md) · [🧩 Studio](../studio.md) · [🔌 API](../../api/README.md) · [💰 Pricing](../pricing.md) · [📝 Changelog](../../CHANGELOG.md)</sub>

# 5 · Strategies

[⬅ Back to the User Guide](../user-guide.md)

> Every QUANTEX strategy: what it does, the market it is made for, and how One Market Signal works.

Live Session, Schedule Session, Auto Signal (**REGULAR SIGNAL SYSTEM**) and Group Live Signal ask you to choose a **strategy**. First the **strategy type**:

- **INDICATOR BASED**: strategies built on technical indicators (9 strategies).
- **PATTERN BASED**: pure candlestick patterns, no indicator (premium users).

A bot that has only one kind skips this step (for example many Q-BOT STUDIO bots). Every strategy line in the bot shows what it does and the market it is made for (**MARKET : TREND FOLLOWING / REVERSAL / RANGING**).

---

## All strategies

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

## Common rules

- Only **closed candles** are used for decisions; the trade is for the **next candle** (the admin can switch the entry timing).
- **Candle-quality filters** reject untradeable candles: dojis, wickless candles, abnormally big candles and very small bodies.
- A market that just gave a signal cools down for a few minutes.
- Low-payout markets can be excluded with **AVOID UNDER 80%**.
- Martingale: **1, 2 or 3 steps** in Auto Signal (set in Live Signal **Setting**); other places use 1 step.

## How the main strategies decide

**QUANTUM SCAN** — multi-timeframe structure (higher timeframe trend, swing structure, momentum) with practical filters, so it sends more signals. **Best for:** traders who want many signals.

**SMART FOCUS** — looks for the single best market of the moment and only sends top-quality setups (trend and reversal). **Best for:** fewer, cleaner signals.

**HYBRID ENGINE** — multi-timeframe trend, structure and trap detection; a setup needs a score of 75+. **Best for:** trend traders.

**Hybrid Engine V2 Astra** — RSI levels and RSI level flow, tuned per market automatically. **Best for:** ranging and reversal markets.

**QUANTEX TURBO** — MACD cross in the direction of the EMA 50 trend, on closed candles only.

**HYBRID ENGINE V3** — 12 candidate strategies are tested per market and the best one is used for that market; markets are re-checked automatically.

**WT POWER / WT POWER V2** — WaveTrend based "AI DNA" logic with 34+ strategies; V2 also follows trends.

**QUANTEX SUPERIOR** — 13 strategies scored inside ADX zones; the best score decides. Also on the website and app Live Signal and in the API.

**3 CANDLE PATTERN** — the last three closed candles form the pattern; entry on the next candle with 1 step MTG. No indicators.

## One Market Signal

Auto Signal → **ONE MARKET SIGNAL** works on one market you pick: primary trend first, then **EMA 7 / 21 / 50** signals with that trend, one after another, with **CHANGE PAIR** under every result. See [Live Signal → One Market Signal](04-live-signal.md).

## Website and app strategies

The website and app **Live Signal** also offer the trend strategies **EMA RIDE**, **ST BREAK** and **PSAR 200**, plus **QUANTEX SUPERIOR**.

> Signals are analysis, not a guarantee. No strategy wins every trade; trade only with money you can afford to lose.

[⬅ Live Signal](04-live-signal.md) · [Next: Future Signals ➡](06-future-signals.md)

---

<div align="center"><sub>QUANTEX · <a href="https://quantexbot.pro">quantexbot.pro</a> · <a href="https://t.me/QuantexBinaryTools_bot">@QuantexBinaryTools_bot</a> · <a href="https://t.me/quantexbot1">t.me/quantexbot1</a> · Trading involves risk — signals are analysis, not a guarantee.</sub></div>
