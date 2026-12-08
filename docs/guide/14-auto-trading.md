<sub>[🏠 Home](../../README.md) · [📚 Docs](../README.md) · [📘 User Guide](../user-guide.md) · [🤖 Auto Trading](14-auto-trading.md) · [🧩 Studio](../studio.md) · [🔌 API](../../api/README.md) · [💰 Pricing](../pricing.md) · [📝 Changelog](../../CHANGELOG.md)</sub>

# 14 · Auto Trading (Android app)

[⬅ Back to the User Guide](../user-guide.md)

> Auto Trading in the QUANTEX Android app: how it works, the five brokers, every setting, SMART MONEY MANAGEMENT and Last Candle Flow.


**Auto Trading** places trades on **your own broker account** automatically — from the QUANTEX signals, from your own signal list, or with the **Last Candle Flow** money management — with your trade amount, stop loss and take profit. It works in the **QUANTEX Android app** and in **QUANTEX BOT for Windows**.

| | |
|---|---|
| **Where** | The **QUANTEX Android app** (the round button in the middle of the bottom bar) and **[QUANTEX BOT for Windows](https://quantexbot.pro/apps)**. Auto trading is not in the Telegram bot. |
| **Who** | **Everyone.** Free: **5 auto trades a day** on any strategy. **PLUS** / **INFINITY** bot packages or the website **Signal package**: unlimited, with signal lists (future signals). |
| **Brokers** | QUOTEX, TRADOWIX, BINOLLA, OLYMP TRADE and POCKET OPTION (demo or real account) |
| **App** | **[Download the QUANTEX app](https://quantexbot.pro/app/download)** (Android, version 1.1.12 or newer) |

## How to start

1. Download and install the QUANTEX app.
2. Sign in with your QUANTEX account. To use your bot package, connect Telegram (**Menu → Telegram**).
3. Tap the round **Auto Trading** button, choose your broker and sign in on the broker's own sign-in page (shown inside the app).
4. Choose demo or real, your trade amount, stop loss and take profit, then tap **Start trading**.

## How it works

- **QUANTEX decides, your phone trades.** The QUANTEX server makes the decisions (which signal, which market, which amount, when to stop). About 25 seconds before each entry it sends the order to your phone, and your phone places it on your broker account at the exact second, from your own internet connection.
- **Every result comes back.** Your phone reports each order and its result; the dashboard, the log, the money management sheet and the history update at once.
- **Signals follow your broker.** The signals made for auto trading are always for the broker you signed in to — not the broker chosen in the Telegram bot. While auto trading runs, the app's **Live Signal** switches to that broker by itself.
- **Your own entry setting.** The signals use the **Entry candle** of the app's Signal settings, not the entry setting of the Telegram bot.

## Brokers

| Broker | Notes |
|---|---|
| **QUOTEX** | Fixed-time orders on the candle; orders for a candle are taken until 30 s before its close. |
| **TRADOWIX** | One-minute orders opened at the candle open close at the candle close. |
| **BINOLLA** | Orders from the open of the candle; late broker confirmations are still recognised. |
| **OLYMP TRADE** | Every market has its own shortest trade. OTC and composite indices (ASIA_X, OIL_X…) take 5 s or more, so orders close with the candle. Markets such as WTI or metals need **60 s or more**: an order placed after the candle opened then runs 60 s and closes a moment after the candle. Markets that need an hour or more (e.g. FTSE 100) are never used for signals. |
| **POCKET OPTION** | Trades are **timers**: a trade runs its time from the second it opens (there is no "until 30 s before the close"). Every order goes **straight at the candle's open** and closes with that candle — so with Pocket Option there is **no safety margin, account safety or MTG safety** (the app hides them). App 1.1.18 or newer. |

## Why your account is safe

- **QUANTEX never gets your broker password.** You sign in on your broker's own page. Your password goes only to your broker; QUANTEX does not receive it and does not store it.
- **Your broker sign-in stays on your phone.** It is never kept on our servers, so nobody else can trade with your account.
- **You are always in control.** You choose demo or real, you start and stop trading, and you set your own limits. Stop loss and take profit end trading by themselves.
- **Sign out at any time.** Signing out of the broker, or of the app, removes the broker sign-in from your phone at once.
- **A protected app.** What the app keeps on your phone is encrypted, it talks to QUANTEX only over secure connections, and you can lock it with your fingerprint or screen lock (**Menu → Security**).
- **Only the official app.** Download QUANTEX only from **quantexbot.pro**. QUANTEX will never ask for your broker password — not in Telegram, not by email, not in support.

## While it runs

- Every order is placed at its entry time. The phone keeps trading in the background, even with the screen locked — keep it switched on and online, allow notifications and turn off battery limits for the app.
- The **Running trades** card on the dashboard shows each open order live: winning or losing, the amount and the time left.
- Trading stops by itself at your stop loss, take profit or daily limit.
- The dashboard, the log and the history show every trade with its result.

## Settings explained

The app keeps its own texts short. This is what every Auto Trading setting does.

### Dashboard

- **Start / Stop** starts or stops auto trading. **Demo / Real** chooses the account it trades on.
- The chips under the button show your **amount**, **MTG** and **auto signals** at a glance. Tap one to change it.

### Signals → Signal settings

- **Auto signals**: while auto trading runs, signals start by themselves and are traded.
- **Signals from**: the **bot strategies**, or the app's **Live Signal**. Live Signal picks the best market for each trade and uses your Live Signal limit.
- **Strategy**: the analyzer that makes the signals. **QX Auto TF** picks each trade's timeframe (M1–M5) itself.
- **Market**: All, OTC only, Live markets only, or **80%+** (only markets paying 80 % or more).
- **Timeframe**: the candle size of the signals (M1, M2, M3, M5).
- **Entry candle**: **Normal** trades the next candle. **+1** or **+2 candles** trades one or two candles later.

### Signals → Signal list

Paste your own signals, one per line, for example `M1 EURUSD-OTC 14:05 CALL`. Choose the **market** and the **time zone** your list is written in, then tap **Load signals**.

### Settings → Trade

- **Amount type / Trade amount**: a fixed USD amount, or a percentage of your balance.
- **Martingale (MTG)**: after a lost trade, one more order on the next candle. **MTG steps** is how many MTG orders a signal may take; **MTG amount** multiplies the last amount (×2.2 = 2.2 times). When Martingale is **off**, no MTG order is placed at all.
- **Recovery mode**: after a lost signal (with its MTG), the next signal does not start from the first amount. It goes on with the next amount (the last amount × the MTG multiplier), and so does every order after it, until a signal wins. Then it starts from the first amount again. The amounts grow fast: with ×2, six lost orders in a row need 63 times the first amount. If the next amount is more than your balance, it starts again from the first amount.
- **Stop loss / Take profit**: trading stops by itself when the session's loss or profit reaches this amount. Leave empty to turn it off.

When a money management plan runs (**Money** tab), the amount, MTG, Recovery mode, stop loss and take profit come from the plan and cannot be changed here.

### Settings → Entry protection

- **Account safety**: not every trade goes on the exact second. Some go at the candle open, others wait for a better price than the open. A trade whose better price does not come is skipped.
- **Safety margin**: a PUT waits for the price to go above the candle's open, a CALL for it to go below, within the first seconds of the candle — a better entry. If it does not come, the trade is skipped.
- **Safety on MTG**: the same wait for MTG orders. Off: the MTG order goes right as the next candle opens.
- **Pocket Option**: these three settings do not exist there — every order goes straight at the candle's open, MTG orders too.

### Settings → Filters & sources

- **Payout filter**: only markets paying at least the minimum payout you choose are traded.
- **Live Signal / Live Session / Signal list**: which signal sources are traded. Only signals for your broker are traded, on the timeframe they were sent with.

### Settings → Limits

- **Max trades at once** and **Signals per day**: leave empty for no limit.
- **Skip after a loss**: after a lost trade (with its MTG), the next signals are only watched. When a watched signal wins, the one after it is traded again — no back-to-back losses.

## Money management (Money tab)

Both plans are **off** until you turn on their switch; only one plan runs at a time. Turn a plan off with **Stop** — the trade amount and MTG come from Settings again.

### SMART MONEY MANAGEMENT BY QUANTEX

You choose the **total trades**, the **wins needed** and the **rounds**. The **profit target is set by itself: 1.5 % of your balance for every win needed** — for example $100, 4 wins in 10 trades → target **$6**. More wins needed means a bigger target; more trades gives more room for losses.

- **Every trade** = the target still to make ÷ the wins still needed ÷ the payout. With $100, 4 wins and an 85 % payout each trade is about **$1.77**; after a win the amount stays the same.
- **After a loss** the next trade wins back **everything lost since the last win** plus its own share of the target: $1.77 lost → the next trade is about $3.85.
- After each win the rest of the target is shared again over the wins still needed.
- The plan **stops by itself** at the profit target, when the wins can no longer come in the trades left, or when the next amount would be more than the money left.
- **MTG** in the plan: one MTG order after a loss, worked out the same way and counted as a trade.

Example ($100, 4 wins in 10 trades, target $6, payout 85 %): four wins in a row → +$6. Four losses in a row ($1.77, $3.85, $8.38, $18.24) and then a win ($39.70) → back to +$1.50, and three more wins reach the target. Many losses in a row make the amounts grow fast — that is the risk of every recovery plan.

### Last Candle Flow

Auto trading **without signals and without a strategy**. Turning it on shows a strong risk warning first: without a stop loss it can use your whole balance.

- **You set:** the **trade amount** (USD, e.g. 1.5, or a % of your balance), a **profit target** (empty = no target, it goes on) and a **stop loss** (empty = your whole balance).
- **Start market:** pick a market, or leave **Auto · best payout**. Your market is used while it pays **85 % or more**.
- **Markets to use:** tick **Currency**, **Stocks**, **Crypto** and/or **Commodities**. Only the ticked kinds are used; with all ticked, the best payout of all markets. Stocks include indices; gold, silver, oil and gas are commodities.
- **Direction:** every order goes the way the **last closed candle** went — green → UP, red → DOWN.
- **After a loss:** the next order goes **at once** on the next candle, the other way (the candle closed against the trade), with an amount that wins back **every loss since the last win plus one normal profit**: $1.50 lost → the next order is about $3.27 at 85 %. An order whose decision came a few seconds late still goes, to the close of that candle.
- **After a win:** the next order goes with the colour of the candle that just closed, but only at a good price: the price must move against that direction from the candle's open by part of the last candle's **body** (wicks do not count), while **35 seconds or more** of the candle are left. If that price does not come, the candle is skipped and the next one is used.
- **Market changes:** never while losses are being won back. After a win, a market that pays under 85 % (or closes) is changed for the best payout of the ticked kinds, after a one-minute gap.
- **While it runs** the **Signals** and **Settings** tabs are paused: no bot signal, Live Signal or signal list is traded. **Stop** brings everything back.
- It stops by itself at the profit target, at the stop loss, or when the next recovery amount no longer fits the stop loss or your balance.

## Signal lists (future signals)

- **Sign in to your broker first**, then paste the list and load it — **before Start**. While auto trading runs, a list cannot be loaded.
- Only the **markets your broker has** are kept; the others are left out and named. Lines already past are left out too.
- The loaded signals appear **on the Auto trading dashboard by time**, each with a **countdown** to its trade. Press **Start**: they are traded **one after another** and turn **green** (profit) or **red** (loss).
- **A list runs alone:** while it is loaded, automatic signals of any strategy are off and cannot be turned on.
- **Stop clears the list.** Load it again (or another one) before the next Start; after Stop the automatic signals can be used again.

## Free and paid

| | Free | PLUS · INFINITY · Signal package |
|---|---|---|
| Auto trades | **5 a day** (any strategy) | Unlimited |
| Signal lists (future signals) | — | Yes |
| Money management, stop loss, take profit | Yes | Yes |

After the 5th free trade, auto trading stops by itself and tells you. The free trades come back at **00:00 (UTC+6)**.

## Time zones

- **The bot's signals** carry the exact moment of the entry, not only a clock time. Your phone or computer can be set to any time zone: the order still goes at the right second. The times in the app are shown in your own device's time zone.
- **The broker's clock** is learnt from its live prices, so a device clock a few seconds or minutes wrong does not move your entries.
- **Changing the time zone in the Telegram bot** only changes how times are written in its messages. Auto trading does not use those written times, so it keeps working the same.
- **A signal list** is plain text, so it needs its time zone: pick the zone the list was written in (**Time zone of the list**). In QUANTEX BOT for Windows it starts at your bot's **Future Signal** time zone; if you wrote or copied the list from somewhere else, choose that zone.


Trading carries high risk. Signals are analysis, not a guarantee, and every recovery plan can lose a large part of the balance in a long losing run — only trade with money you can afford to lose. Try every setting on a **demo** account first.

[⬅ Q-BOT STUDIO](13-qbot-studio.md) · [Next: QUANTEX BOT for Windows ➡](15-windows-app.md)

---

<div align="center"><sub>QUANTEX · <a href="https://quantexbot.pro">quantexbot.pro</a> · <a href="https://t.me/QuantexBinaryTools_bot">@QuantexBinaryTools_bot</a> · <a href="https://t.me/quantexbot1">t.me/quantexbot1</a> · Trading involves risk — signals are analysis, not a guarantee.</sub></div>
