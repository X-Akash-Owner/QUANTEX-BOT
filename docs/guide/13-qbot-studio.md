<sub>[🏠 Home](../../README.md) · [📚 Docs](../README.md) · [📘 User Guide](../user-guide.md) · [🤖 Auto Trading](14-auto-trading.md) · [🧩 Studio](../studio.md) · [🔌 API](../../api/README.md) · [💰 Pricing](../pricing.md) · [📝 Changelog](../../CHANGELOG.md)</sub>

# 13 · Q-BOT STUDIO

[⬅ Back to the User Guide](../user-guide.md)

> Q-BOT STUDIO is live: build your own branded signal bot in 8 steps, choose a Studio package (FREE, LITE, PRO, ELITE), set its strategy in Studio Web and run its admin panel.


**Q-BOT STUDIO** lets you create **your own branded Telegram signal bot** that runs on the QUANTEX engine. No coding and no server: you give a bot token, choose templates and features, and tap **DEPLOY**.

> **Q-BOT STUDIO is live.** It has its **own Studio packages** (FREE trial, LITE, PRO, ELITE), separate from the Bot Access packages. The INFINITY Bot Access package still includes 1 Studio bot. Prices and the full comparison: [Pricing → Q-BOT STUDIO](https://quantexbot.pro/pricing#studio).

## Studio packages

| Package | Price | Bots | Brokers for your users | Menu features | Strategy sources |
|---|---|---|---|---|---|
| **FREE** (trial) | Free | 1 | QUOTEX only | 2 (Live Signal, OTC future signals) | Main bot analyzer (1) |
| **INFINITY** | Included with INFINITY Bot Access | 1 | QUOTEX only | 9 | Main bot analyzer (1) |
| **LITE** | $30 / 30 days · $300 / year | 1 | QUOTEX only | 11 | Main bot (2) + pre-made |
| **PRO** | $55 / 30 days · $550 / year | 2 | Any 2 | 18 | Main bot (3) + pre-made + styles + custom |
| **ELITE** | $80 / 30 days · $800 / year | 3 | All 3 (QUOTEX, TRADOWIX, BINOLLA, OLYMP TRADE, POCKET OPTION) | 21 (all) | Everything + Builder, and a second strategy button |

- **ELITE includes the main bot's INFINITY:** while your Studio ELITE runs, the main QUANTEX bot gives you the **INFINITY** package (everything in the main bot). A STARTER / PLUS you bought stays and counts again when ELITE ends.
- **Buying:** in the QUANTEX bot open **Q-BOT STUDIO → SUBSCRIBE → UPGRADE**, choose the package (monthly or yearly) and pay with **Binance Pay** or **USDT (TRC20 / BEP20)**. The package starts as soon as the payment is confirmed. The same package extends from its current expiry; a different package starts a fresh period.
- **FREE:** one bot runs **7 days in every 30** (from its first deploy), **16 hours a day** (4 h on, 2 h rest), on the **owner's main-account daily limit** (FREE: 5 Live + 2 Future), shared by the owner, all users and the main bot; when it is used up the bot gives no more signals that day. Its look stays default and its admin panel has no licences, broadcasts or bans.
- **INFINITY:** the bot runs **6 hours, rests 2 hours** (18 hours a day).
- **Templates:** FREE, INFINITY and LITE bots keep **TEMPLATE 01** for the welcome, about, help, signal, result and chart templates (you can preview all of them). PRO and ELITE can use every template. Future-signal templates are open for everyone.

| Features by package | FREE | INFINITY | LITE | PRO | ELITE |
|---|---|---|---|---|---|
| Live Session | — | ✅ | ✅ | ✅ | ✅ |
| Schedule Session | — | — | ✅ | ✅ | ✅ |
| Live / OTC / Blackout / Whiteout checkers | — | Live + OTC | ✅ all 4 | ✅ all 4 | ✅ all 4 |
| Live Signal | ✅ | ✅ | — | ✅ | ✅ |
| Live Payouts | — | ✅ | — | ✅ | ✅ |
| News Signal | — | — | — | ✅ | ✅ |
| Future signals | OTC | OTC | — | OTC + Live | All 5 |
| TZ Converter | — | — | ✅ | ✅ | ✅ |
| Telegram login (premium emoji in live sessions) | — | — | — | ✅ | ✅ |
| Profile · About · Reviews · Help | — | Profile · About · Help | ✅ | ✅ | ✅ |

**Templates included:** 5 Welcome + 5 About + 5 Help = **15 ready-made message templates**, 22 menu features in 6 groups (21 selectable; REFERRAL is not available in Studio bots yet), button renaming and colours, signal templates, chart branding and **Studio Web** with a live preview.

---

## Studio home

Tap **Q-BOT STUDIO** on the main menu. The home screen shows **SYSTEM STATUS**: bots used / limit, running bots, your plan and access.

| Button | What it does |
|---|---|
| **CREATE** | Starts the 8-step wizard to build a new bot |
| **MYBOTS** | Lists your bots (🟢 running / 🔴 stopped) to manage them |
| **ANALYTICS** | Users, active today, actions today and total actions for each bot (**PREV / NEXT** between bots) |
| **SUBSCRIBE** | Your Studio plan, bots used and your bot limit, with **UPGRADE** |
| **HELP** | Step-by-step Studio help |
| **Back** | Main menu |

> If the Studio is under maintenance you see **⚠️ UNDER MAINTENANCE** until the admin turns it back on.
> If you have no Studio access or your limit is reached, **CREATE** shows **🔒 Bot limit reached** with **UPGRADE** and **MYBOTS**.

---

## Before you start: get a bot token

1. Open **@BotFather** in Telegram and send **`/newbot`**.
2. Choose a display name and a username ending in **`bot`** (e.g. `MySignalsBot`).
3. BotFather sends a **token** like `1234567890:AAEabc...xyz`. Copy it.

⚠️ Never share your token with anyone else.

---

## CREATE — the 8 steps

### Step 1 / 8 — BOT TOKEN
Paste the full token. The bot checks it (**🔍 CHECKING BOT TOKEN… ▰▰▰**) and deletes your message for safety.

- Wrong format or invalid token: **❌ INVALID BOT TOKEN** (send it again).
- Token already used by another user: revoke it in BotFather, generate a new one and try again.

### Step 2 / 8 — BOT VERIFIED + BRAND NAME
Shows your bot's name, @username and ID. Send your **brand name** (max **32** characters). The brand name **replaces "QUANTEX" everywhere** in your bot: menus, welcome message, signal and result cards, chart titles, watermarks and partial reports. To keep the bot's current name, simply send that name.

### Step 3 / 8 — SUPPORT ACCOUNT
The Telegram account your users contact. It is used on every Support / Contact Owner button.

| Button | What it does |
|---|---|
| *(send `@username`)* | Sets that account (5+ characters, letters/numbers/underscore) |
| **USE MY PROFILE USERNAME** | Uses your own Telegram username |
| **SKIP** | Uses your own account |
| **Back** | Back to Step 2 |

### Step 4 / 8 — WELCOME MESSAGE (5 templates)
The message users see on `/start`.

| Template | Style |
|---|---|
| **TEMPLATE 01** | Clean & Professional |
| **TEMPLATE 02** | Modern & Premium |
| **TEMPLATE 03** | AI & Futuristic |
| **TEMPLATE 04** | Luxury & Elite |
| **TEMPLATE 05** | Bold & Powerful |

Tap a template → a **preview** with your brand name appears → **CONFIRM** to apply it, or **BACK** to choose another.

### Step 5 / 8 — ABOUT MESSAGE (5 templates)
Shown when users tap **ABOUT**: **1 PROFESSIONAL** (clean & professional), **2 AI STYLE** (modern & tech), **3 PREMIUM** (luxury & elegant), **4 SMART** (short & powerful), **5 TEMPLATE 05**. Preview → **CONFIRM** / **BACK**.

### Step 6 / 8 — HELP MESSAGE (5 templates)
Shown on the **HELP** button: **TEMPLATE 01 – 05**. Preview → **CONFIRM** / **BACK**.

### Step 7 / 8 — SELECT FEATURES
Every feature you select becomes a **button in your bot's main menu**. Unselected features stay hidden. A progress bar shows `selected / 22`. You can only tick the features your package includes.

| Button | What it does |
|---|---|
| **CORE n/2** · **CHECKERS n/4** · **FUTURE SIGNALS n/5** · **SIGNALS n/3** · **TOOLS n/4** · **USER n/5** | Opens that group |
| **SELECTALL** / **CLEARALL** | Select or clear everything |
| **NEXT** | Go to Step 8 |

Inside a group: tap a feature to tick ✅ / untick ▫️, **Select Group**, **Clear Group**, **DONE**.

| Group | Features |
|---|---|
| **CORE** | START LIVE SESSION · SCHEDULE SESSION |
| **CHECKERS** | LIVE CHECKER · OTC CHECKER · BLACKOUT CHECKER · WHITEOUT CHECKER |
| **FUTURE SIGNALS** | OTC MARKET FS · LIVE MARKET FS · BLACKOUT FS · WHITEOUT FS · FUTURE LIVE · AXTIRON FS |
| **SIGNALS** | LIVE SIGNAL · LIVE PAYOUTS · NEWS SIGNAL |
| **TOOLS** | TZ CONVERTER |
| **USER** | MY PROFILE · ABOUT · REVIEWS · TELEGRAM · HELP · 🔒 REFERRAL *(not available in Studio bots yet)* |

Your users' **UPGRADE** button shows your bot's own plans and a **CONTACT OWNER** button: you sell access to your users yourself and give it with licences (see the admin panel below).

### Step 8 / 8 — CHANNEL MEMBERSHIP (Force Join)
Do users have to join your channel before using the bot?

| Button | What it does |
|---|---|
| **ENABLE** | Set your channel: first add your bot as an **admin** of the channel, then send `@yourchannel`, a `https://t.me/yourchannel` link, or **forward a post** (for private channels) |
| **SKIP** | No force join (you can enable it later) |

With Force Join ON, non-members see a **JOIN** card instead of the menu, and users who leave are asked to rejoin.

### REVIEW & DEPLOY
Shows bot, @username, brand, support, active features, welcome template and force-join status.

| Button | What it does |
|---|---|
| **DEPLOY** | Registers the token, applies everything and **starts your bot** |
| **FEATURES** / **WELCOME** / **FORCEJOIN** | Go back and change that part |
| **Back** | Back to Step 8 |

**✅ YOUR BOT IS LIVE** shows your bot link. Open it and send `/start`: you will see your custom menu. Button: **MYBOTS**.

---

## MY BOTS — manage a bot

Tap a bot in **MYBOTS**. The detail screen shows status (RUNNING / STOPPED), title, number of features, users (total / active today), deploy date and any error.

| Button | What it does |
|---|---|
| **START BOT** / **STOP BOT** | Turns the bot on or off |
| **CUSTOMIZE** | Opens all customisation options (below) |
| **CHANGE TOKEN** | Send a new BotFather token (e.g. after revoking the old one) |
| **ANALYTICS** | Total users, active today, actions today/total, signals today/total |
| **DELETE BOT** | Asks for **CONFIRM**. Stops the bot and erases its features, branding, wording and analytics. The Telegram bot itself stays in your BotFather account. **Cannot be undone** |
| **Back** | Back to My Bots |

### CUSTOMIZE

The screen summarises brand, support, welcome template, number of changed template fields and force-join status. **All changes apply from the very next message.**

| Button | What you can change |
|---|---|
| **WELCOME** | Pick another of the 5 Welcome templates (preview → confirm) or **RESET** to default |
| **ABOUT** | Pick one of the About templates or write your own About text; **RESET** |
| **HELP** | Pick one of the 5 Help templates |
| **SUPPORT** | Send a new support `@username` |
| **BRAND** | Send a new title (max 32). It replaces "QUANTEX" in every place you have not customised yourself |
| **BUTTONS** | Rename any menu button (max 30 characters, emojis allowed, e.g. `🔥 VIP SIGNAL`) and set its colour **Green / Blue / Red**. **RESET** restores a button or all buttons. The button keeps doing the same job |
| **FEATURES** | Tick / untick features by group, then **SAVE**. Changes reach the bot immediately |
| **TEMPLATES** | Signal templates for **Live Session**, **Live Signal** and **Checker & Future Signal**: Signal Title, Result Title, Chart Title, Chart Watermark, Username, Partial Title, Partial Footer (and Checker / Future titles). Each shows default, current and max length. **RESET** per field or per template |
| **MESSAGES** | Other texts: Home footer note, Signal title, Result title, Partial title, Checker title, Profile title, Pricing title, **Custom AI prompt** (an extra instruction for this bot's AI confirmation) and **Notification template** (default announcement text). 2–80 characters each |
| **CHART** | Chart title and watermark for Live Session and Live Signal charts, so screenshots carry your name |
| **FORCEJOIN** | **SETUP** / **CHANGE** the channel and **Turn ON / Turn OFF**. Keep the bot an admin there, or the check stops working |
| **EMOJI:ON / EMOJI:OFF** | Turn premium (animated) emojis in your bot's messages on or off |
| **STUDIO CONTROL** | Opens **Studio Web** (the Creator Panel): Overview, Brand, Features, Strategy, Texts and Buttons tabs with a **Live Preview**, then **Publish** (see below) |

---

## STUDIO WEB — the Creator Panel

Open it from **MY BOTS → (your bot) → CUSTOMIZE → STUDIO CONTROL**. Every change is shown in a **Live Preview**; tap **Publish** to apply it to your bot.

| Tab | What you set |
|---|---|
| **Overview** | Bot status, package, users and activity |
| **Brand** | Brand name, support account, chart title and watermark |
| **Features** | Which menu features your bot shows (by group, within your package) |
| **Strategy** | Which strategy your bot's Live Signal / Live Session uses (below) |
| **Texts** | Welcome, About, Help and every other message text |
| **Buttons** | Button names and colours |

### Strategy sources

| Source | What it is | Packages |
|---|---|---|
| **MAIN BOT** | The QUANTEX analyzers (Quantum Scan, Smart Focus, Hybrid Engine and more); choose which ones your users may pick (FREE / INFINITY 1, LITE 2, PRO 3, ELITE 5) | All |
| **PRE-MADE** | 10 ready strategies: RSI Reversal, EMA Cross, Bollinger Bounce, MACD Cross, Stochastic Cross, RSI + EMA, RSI + Bollinger, EMA + Bollinger, MACD + EMA, RSI + EMA + Bollinger | LITE, PRO, ELITE |
| **STYLES** | 7 trading styles: Reversal, Trend Following, Pullback, Supply / Demand Rejection, Breakout, Momentum, Range Bounce | PRO, ELITE |
| **CUSTOM** | Tick indicators yourself (RSI, EMA 9/21, Bollinger Bands, MACD, Stochastic); a signal needs all of them to agree | PRO, ELITE |
| **BUILDER** | 20 indicators (RSI, EMA, SMA, Bollinger, MACD, Stochastic, CCI, Williams %R, ADX, Parabolic SAR, Keltner, Donchian, Momentum, ROC, SuperTrend, Ichimoku, Awesome Oscillator, TRIX, Aroon …): switch any on, change their values and choose how many must agree | ELITE |

**ELITE** can add a **second strategy button** and give both strategy buttons their own names and descriptions.

---

## Your bot's ADMIN PANEL

Inside **your own bot**, you (the owner) are the admin. Send **`/admin`** there.

**🛠 ADMIN PANEL** shows users (total / today), licensed users, banned users, actions today and the access mode.

| Button | What it does |
|---|---|
| **ADMIN WEB** | Opens the full web admin (Overview, Users, Limits, Logs, Bot Control) |
| **USERS** | Everyone who used your bot (15 per page, **PREV / NEXT**) with their IDs and last activity |
| **LICENSES** | List of licensed users with tier and days left. **LICENSE** to add one |
| **BROADCAST** | Send a message (HTML allowed) to all non-banned users. You get a report: sent / failed |
| **BANNED** | List of banned users |
| **STATS** | Users, active today, actions today, signals today, actions total |
| **Access: OPEN / LICENSED** | **OPEN** = anyone may use the bot (as FREE tier). **LICENSED** = only users you licensed. Tap to switch |
| **LOGS** | Last 25 events of your bot |
| **GUIDE** | List of admin commands |

### Giving licences to your users
Tap **LICENSE** and send `user_id days [tier]`:

| Example | Result |
|---|---|
| `123456789 30` | 30 days, INFINITY tier (default) |
| `123456789 7 plus` | 7 days on PLUS |
| `123456789 permanent` | Never expires |

The user is notified (*"🎉 You've been given access"*). Tiers: `free · starter · plus · infinity`.

### Admin commands (inside your bot)

| Command | What it does |
|---|---|
| `/admin` | Open the panel |
| `/stats` | Users, activity, licences |
| `/users` | Everyone who used your bot |
| `/broadcast` | Message everyone (or reply to a message with it) |
| `/ban <id>` · `/unban <id>` · `/banlist` | Ban management |
| `/addlicense <id> <days> [tier]` · `/addlicense <id> permanent` | Give a licence |
| `/removelicense <id>` · `/checklicense <id>` · `/licensedusers` | Licence management |
| `/access open` · `/access licensed` | Who may use the bot |

### ADMIN WEB extras

| Tab | What you can do |
|---|---|
| **Overview** | Total users, licensed, banned, today |
| **Users** | Search users, **Grant License** (days + plan), **Remove License**, **Ban / Unban** |
| **Limits** | Set daily **Live** and **Future** limits for each tier of your bot (`-1` = unlimited), **Save**, and **Reset All User Limits** |
| **Logs** | Full live log viewer |
| **Bot Control** | Bot status and **Start / Stop**, **Access Mode** (Open · Everyone / Licensed Only), **Send Announcement** |

Everything here belongs to your bot only: its users, licences, bans and limits. As the owner you are never limited inside your own bot. Group Live Signal (`/start_live_signal`) is also controlled by you in your bot (see [Live Signal](04-live-signal.md)).

[⬅ Free bots](12-free-bots.md) · [Next: Auto Trading (Android app) ➡](14-auto-trading.md)

---

<div align="center"><sub>QUANTEX · <a href="https://quantexbot.pro">quantexbot.pro</a> · <a href="https://t.me/QuantexBinaryTools_bot">@QuantexBinaryTools_bot</a> · <a href="https://t.me/quantexbot1">t.me/quantexbot1</a> · Trading involves risk — signals are analysis, not a guarantee.</sub></div>
