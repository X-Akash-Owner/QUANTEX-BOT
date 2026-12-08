<sub>[🏠 Home](../README.md) · [📚 Docs](README.md) · [📘 User Guide](user-guide.md) · [🤖 Auto Trading](guide/14-auto-trading.md) · [🧩 Studio](studio.md) · [🔌 API](../api/README.md) · [💰 Pricing](pricing.md) · [📝 Changelog](../CHANGELOG.md)</sub>

# 💰 Pricing

Prices in **USDT**. Pay with **Binance Pay**, a **Binance off-chain transfer** or **USDT (TRC20 / BEP20)** — in the bot
(**UPGRADE**) or on the website ([quantexbot.pro/pricing](https://quantexbot.pro/pricing)). Activation is automatic.

**Upgrading** a package: you pay the new price minus the unused paid days of your current package and get a full new period.

---

## Plan availability at a glance (Bot Access packages)

Bot Access packages are bought inside the Telegram bot with **UPGRADE**. In the table, "Yes" = available, a number = available with a daily limit, "View only" = you can open it but not change anything, and "—" = not available.

| Feature | FREE | STARTER $18 | PLUS $32 | INFINITY $49 |
|---|---|---|---|---|
| Live Signal (Manual + Auto) | 5 / day | 25 / day | 60 / day | Unlimited |
| Live Session | — | Yes ¹ | Yes ¹ | Yes ¹ |
| Schedule Session | — | Yes | Yes | Yes |
| Premium Emoji Mode (sessions) | — | Yes ² | Yes ² | Yes ² |
| OTC / Live / Blackout / Whiteout FS | 2 lists / day | 3 / day | 10 / day | Unlimited |
| AXTIRON FS | Set by admin ³ | 3 / day | 10 / day | Unlimited |
| AI Filter · News Signal | Set by admin ³ | Yes | Yes | Yes |
| Future Live | 3 sessions | Yes | Yes | Yes |
| Future Live custom header / username | — | Yes | Yes | Yes |
| Signal Checkers (all 4) | Yes | Yes | Yes | Yes |
| TZ Converter · Live Payouts | Yes | Yes | Yes | Yes |
| Live Chart + 2 free indicators + drawings | Yes | Yes | Yes | Yes |
| Live Chart **QUANTEX EXPERT V1** and **AXTIRON TR V1** | — | — | Yes | Yes |
| Settings: timezones, primary broker | Yes | Yes | Yes | Yes |
| Settings: **edit** templates and titles | View only | View only | Yes | Yes |
| Web Control | View only | View only | Yes | Yes |
| Q-BOT STUDIO ⁴ | — | — | — | 1 bot (limited) |
| Free Bots · HUB · Referral · Reviews | Yes | Yes | Yes | Yes |

¹ Live Session signals count toward the same daily allowance as Live Signal (25 / 60 / unlimited).
² Also needs your Telegram account connected via **OTHERS → Login**.
³ The admin decides the FREE allowance for these features (it can also be 0). Your current numbers are always shown in **MY PROFILE**.
⁴ Q-BOT STUDIO has its own **Studio packages**: FREE (trial), LITE $30, PRO $55 and ELITE $80 per 30 days (yearly $300 / $550 / $800), bought in **Q-BOT STUDIO → SUBSCRIBE** in the bot. INFINITY includes 1 Studio bot. See [Q-BOT STUDIO](guide/13-qbot-studio.md).

> Limits are defaults and may be changed by the admin. The bot always shows your real remaining allowance. Allowances reset every day at **12:00 AM (midnight)**.

## Words used in this guide

| Word | Meaning |
|---|---|
| **OTC market** | Broker-generated market that is open 24/7, including weekends (names end in `-OTC`) |
| **Live market** | Real interbank market, open on weekdays only |
| **Timeframe (M1, M5 …)** | Candle length / trade expiry in minutes |
| **CALL / PUT** | UP / DOWN trade |
| **MTG (Martingale)** | A recovery trade on the next candle after a loss. *MTG 1* = one recovery step, *MTG 2* = two |
| **DOJI** | A candle that closes at its open price, reported separately (neither win nor loss) |
| **Payout** | The % profit the broker pays on a winning trade |
| **Partial** | A summary report of results so far (wins, losses, win rate) |
| **Back** | Every screen has a **Back** / **BACK** button that returns to the previous screen without losing what you chose |
| **/cancel** | Type it any time the bot is waiting for text, to stop the current input |

> Binary options trading carries a high level of risk. Signals are analysis, not a guarantee. Trade only with money you can afford to lose.

---

## Website Signal package

**$25 / 30 days**: unlimited Live Signal and Future Signals on the website and in the Android app (no Telegram needed).
Without it, the website and app have their own free daily limit, separate from the Telegram bot.

## Auto Trading

Auto Trading runs in the **QUANTEX Android app** and **QUANTEX BOT for Windows**. Free users get **5 auto trading signals
every day**; PLUS and INFINITY include auto trading. See [Auto Trading](guide/14-auto-trading.md) and
[Windows app](guide/15-windows-app.md).

## Q-BOT STUDIO packages

FREE (trial), **LITE $30**, **PRO $55** and **ELITE $80** per 30 days (yearly $300 / $550 / $800), bought in
**Q-BOT STUDIO → SUBSCRIBE** in the bot. INFINITY includes 1 Studio bot. Details: [Q-BOT STUDIO](guide/13-qbot-studio.md).

## Developer API plans

New API customers can start a **3-day free trial** of the Full Market Data API. Every plan has per-minute, per-day and
per-month limits (no unlimited plans); a live tick connection counts as one request.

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

Full API documentation: [api/README.md](../api/README.md)


---

<div align="center"><sub>QUANTEX · <a href="https://quantexbot.pro">quantexbot.pro</a> · <a href="https://t.me/QuantexBinaryTools_bot">@QuantexBinaryTools_bot</a> · <a href="https://t.me/quantexbot1">t.me/quantexbot1</a> · Trading involves risk — signals are analysis, not a guarantee.</sub></div>
