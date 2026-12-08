<sub>[🏠 Home](../../README.md) · [📚 Docs](../README.md) · [📘 User Guide](../user-guide.md) · [🤖 Auto Trading](14-auto-trading.md) · [🧩 Studio](../studio.md) · [🔌 API](../../api/README.md) · [💰 Pricing](../pricing.md) · [📝 Changelog](../../CHANGELOG.md)</sub>

# 1 · Main menu

[⬅ Back to the User Guide](../user-guide.md)

> Joining the main channel, every main-menu button, choosing your broker and what daily limits mean.


## Open the bot

1. Open Telegram and search **@QuantexBinaryTools_bot**, or tap [t.me/QuantexBinaryTools_bot](https://t.me/QuantexBinaryTools_bot).
2. Send **`/start`**.
3. To use the bot you must be a member of our channels [t.me/bdtraderpro](https://t.me/bdtraderpro) and [t.me/quantexbot1](https://t.me/quantexbot1) (premium users do not need to join). Every update, new feature and announcement is posted there first. If you are not a member you see **🔐 Access Required**:

| Button | What it does |
|---|---|
| **📢 Join Channel** | Opens the main channel ([t.me/bdtraderpro](https://t.me/bdtraderpro)). Join it. |
| **✅ Verify Membership** | Checks that you joined. If yes you see *"✅ Verified! Welcome to QUANTEX BOT!"* and the main menu opens. If not, you see *"❌ Not joined yet!"* |

> If you ever leave the channel, the bot shows **⚠️ You have left the channel!** with **📢 Rejoin Channel** and **✅ Verify Membership**. Rejoin and verify to continue.

---

## The Main Menu: every button

The main menu is your home screen. **BACK HOME** / **HOME** on any screen brings you back here. **HOW IT WORKS** (the red button at the bottom) lists every button with its purpose inside the bot.

### Signals

| Button | What it opens | Plan | Guide |
|---|---|---|---|
| **START LIVE SESSION** | Auto signals posted to your own channel/group at every candle | STARTER+ | [Live Session](02-live-session.md) |
| **LIVE SIGNAL** | Manual Signal (the market you pick) or Auto Signal (the best market), with your entry timing and 1–3 MTG steps | Daily limit | [Live Signal](04-live-signal.md) |
| **SCHEDULE SESSION** | Starts and stops a Live Session by itself at set times and days | STARTER+ | [Schedule Session](03-schedule-session.md) |
| **FUTURE SIGNALS** | One button for the four future signal modes: **OTC MARKET FS**, **LIVE MARKET FS**, **BLACKOUT FS** and **WHITEOUT FS** | Daily limit | [Future Signals](06-future-signals.md) |
| **CHECKERS** | One button for the four checkers: **LIVE**, **OTC**, **BLACKOUT** and **WHITEOUT CHECKER** (WIN / LOSS / DOJI) | All | [Signal Checkers](07-checkers.md) |
| **FUTURE LIVE** | Paste your own list; each signal is sent live before its trade, with results | FREE: 3 sessions | [Future Signals](06-future-signals.md) |
| **AXTIRON FS** | Advanced future signals for one market | Daily limit | [Future Signals](06-future-signals.md) |
| **BUG SIGNAL** | Signals for the markets where the price feed shows unusual moves | Plan dependent | — |
| **NEWS SIGNAL** | CALL/PUT signals from the economic calendar: today's events, the next news signal and its result | Paid (FREE: admin allowance) | [Tools, News & Payouts](08-tools.md) |

### Market tools

| Button | What it opens | Plan |
|---|---|---|
| **LIVE CHART** | The live candle chart of any market, in the web app | All → [Live Chart](09-live-chart.md) |
| **LIVE PAYOUTS** | Current payout % of every market | All → [Tools, News & Payouts](08-tools.md) |
| **AI FILTER** | Keeps only the strongest signals of any future list (backtest, history, stability) | Paid (FREE: admin allowance) |
| **TZ CONVERTER** | Moves the times of a signal list to another time zone | All → [Tools, News & Payouts](08-tools.md) |
| **AUTO TRADING** | Shown when auto trading is open: sends the QUANTEX Android app, where auto trading runs | PLUS, INFINITY → [Auto Trading](14-auto-trading.md) |

### Web apps

| Button | What it opens |
|---|---|
| **QUANTEX HUB** | The QUANTEX community, news and tools (Mini App) |
| **WEB CONTROL** | Control your live sessions and settings in a browser-style panel (Mini App) |

### Account & more

| Button | What it opens | Guide |
|---|---|---|
| **MY PROFILE** | Your plan, daily limits, usage and account details | [Account, Payments & Extras](11-account.md) |
| **SETTINGS** | Broker, time zone, entry timing, templates and other preferences | [Settings](10-settings.md) |
| **REFERRAL** | Your invite link and points | [Account, Payments & Extras](11-account.md) |
| **FREE BOTS** | Free bots from QUANTEX | [Free Bots](12-free-bots.md) |
| **Get Premium Access** | Packages and prices; buy or renew | [Plans overview](../pricing.md) |
| **ABOUT** | What QUANTEX BOT is, its owner and its features | [Account, Payments & Extras](11-account.md) |
| **REVIEWS** | Your rating and other users' reviews | [Account, Payments & Extras](11-account.md) |
| **Q-BOT STUDIO** | Build and run your own branded bot (Studio packages FREE · LITE · PRO · ELITE; INFINITY: 1 bot) | [Q-BOT STUDIO](13-qbot-studio.md) |
| **TELEGRAM** | Telegram login, so your live sessions can use premium emoji | [Account, Payments & Extras](11-account.md) |
| **HOW IT WORKS** | Every main-menu button and what it does | — |

> Admins and sub-admins also see an **ADMIN PANEL** button. Normal users do not. The bot's timeframes are **M1, M2, M3 and M5**.

---

## Choosing your broker

QUANTEX-BOT supports **QUOTEX**, **TRADOWIX**, **BINOLLA**, **OLYMP TRADE** and **POCKET OPTION**. Most features first show:

**🌐 SELECT YOUR BROKER**: tap **QUOTEX**, **TRADOWIX**, **BINOLLA**, **OLYMP TRADE** or **POCKET OPTION**. The feature then continues with that broker's markets and payouts.

- If a broker is switched off by the admin you see *"This broker is currently unavailable."*
- To stop being asked every time, open **SETTINGS → PRIMARY BROKER**, pick your broker and turn **USE THIS BROKER IN ALL FEATURES** to **ON** (see [Settings](10-settings.md)).

The full list of markets per broker is in [Supported markets](https://quantexbot.pro/markets/otc).

---

## Daily limits and "ACCESS RESTRICTED"

- When a daily allowance is used up you see a message such as **⚠️ Daily Signal Limit Reached** with **Upgrade** and **BACK HOME**. Allowances reset at **12:00 AM (midnight)**.
- Features that need a paid plan (Live Session, Schedule) show **🔒 ACCESS RESTRICTED** with your Telegram ID and these buttons:

| Button | What it does |
|---|---|
| **Owner** | Opens a chat with the owner |
| **Upgrade** | Opens the plans page |
| **Promo Code** | Lets you type a promo code to activate a license |
| **Back** | Returns to the main menu |

[Next: Live Session ➡](02-live-session.md)

---

<div align="center"><sub>QUANTEX · <a href="https://quantexbot.pro">quantexbot.pro</a> · <a href="https://t.me/QuantexBinaryTools_bot">@QuantexBinaryTools_bot</a> · <a href="https://t.me/quantexbot1">t.me/quantexbot1</a> · Trading involves risk — signals are analysis, not a guarantee.</sub></div>
