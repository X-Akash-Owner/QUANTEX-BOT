<sub>[🏠 Home](../../README.md) · [📚 Docs](../README.md) · [📘 User Guide](../user-guide.md) · [🤖 Auto Trading](../guide/14-auto-trading.md) · [🧩 Studio](../studio.md) · [🔌 API](../../api/README.md) · [💰 Pricing](../pricing.md) · [📝 Changelog](../../CHANGELOG.md)</sub>

# Future Signals on the website

[⬅ Back to the Website overview](../website.md)

> Make QUANTEX future signal lists on quantexbot.pro: OTC, Live, Blackout and Whiteout mode, time window, markets, timeframe, strategy, timeline, Copy and the website's own daily limit.


**[Future Signals](https://quantexbot.pro/dashboard/future-signals)** makes a list of trades for later today — the same lists as the QUANTEX Telegram bot, made by the bot's own engine — right on the website dashboard.

| | |
|---|---|
| **Where** | Dashboard → Signals → Future Signals |
| **Needs** | A free website account. **No Telegram account is needed** (you can still connect it in Dashboard → Telegram for the bot packages) |
| **Daily limit** | **The website's own limit**, separate from the Telegram bot: FREE 2 lists a day, STARTER 3, PLUS 10, INFINITY unlimited (a connected Telegram account with a bot package gets that package's number). The **Signal package** (25 USDT / 30 days, Dashboard → Signal package) makes it unlimited. Resets at 00:00 (UTC+6). |
| **How it works** | Each strategy reads the current candles of every chosen market and follows the market's movement: a market in a strong trend gets signals with the trend first, then for the turn back |

## How to make a list

![Future Signals form](https://quantexbot.pro/assets/img/docs/en/future/form.webp?v=3)

> **In the picture:** **1** Mode: OTC, Live, Blackout or Whiteout · **2** Broker · **3** Generate signals

1. Open **Dashboard → Future Signals**.
2. Pick the **mode** at the top: **OTC MARKET**, **LIVE MARKET**, **BLACKOUT** or **WHITEOUT**, and the **Broker**.
3. **Time window**: set **Start** and **End** (or tap **+1h**, **+2h**, **+4h**, **Until 23:59**) and your **Time zone**. Signals start 2 minutes after now.
4. **Markets**: tick the markets you want (search by name, **Select all** / **Clear**).
5. **Timeframe**: **M1**, **M2**, **M3** or **M5** (how long each trade runs).
6. **Strategy**: **TURBO EDGE** (trend following), **SHADOW STRIKE** (reversal), **PHANTOM EDGE** (ranging) or **MARKET HUNTER** (breakout). The strategy decides CALL or PUT.
7. Check the **Signal blueprint** on the right and tap **Generate signals**. It is usually ready in a few seconds.

## The result

![Future Signals result](https://quantexbot.pro/assets/img/docs/en/future/result.webp?v=3)

> **In the picture:** **1** Signals, CALL / PUT, markets and the next signal · **2** The timeline of every market · **3** The list · **4** Copy the list

- **Signal timeline**: every market is a lane with its signals as dots; **Next signal** counts down to the next entry. Past signals fade.
- **Terminal**: the list itself, one line per signal, e.g. `M1 EURUSD-OTC 14:35 BUY`.
- **Copy** copies the whole list in the bot's format (title, date, time zone, mode and every signal) — ready to paste into Telegram or a note. **Clear** empties the list.
- The last list stays on the page when you come back on the same device.

## Blackout and Whiteout

These lists give **times only**, no direction:

- **Blackout**: at the signal time, trade **against** the colour of the candle before the entry (green before → PUT, red before → CALL).
- **Whiteout**: trade **with** the colour of the candle before the entry (green → CALL, red → PUT).

## Good to know

- If few entry times pass the checks, the list is short or empty. Try more markets, a longer window or another strategy.
- **LIVE MARKET** shows no markets while the real markets are closed at the broker (nights and weekends). Use **OTC MARKET** then.
- *"Limit not available right now"* means the bot could not be reached for a moment; try again shortly.
- The **AI Filter** in the Telegram bot can check any list again on the last 30 days of history.

---

<div align="center"><sub>QUANTEX · <a href="https://quantexbot.pro">quantexbot.pro</a> · <a href="https://t.me/QuantexBinaryTools_bot">@QuantexBinaryTools_bot</a> · <a href="https://t.me/quantexbot1">t.me/quantexbot1</a> · Trading involves risk — signals are analysis, not a guarantee.</sub></div>
