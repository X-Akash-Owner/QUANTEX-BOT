<div align="center">

<img src="assets/banner.png" alt="QUANTEX BOT — smart trading signals, market data &amp; auto trading" width="100%" />

<br/>

[![Telegram Bot](https://img.shields.io/badge/Telegram-@QuantexBinaryTools__bot-26A5E4?style=for-the-badge&logo=telegram&logoColor=white)](https://t.me/QuantexBinaryTools_bot)
[![Website](https://img.shields.io/badge/Website-quantexbot.pro-2F6BFF?style=for-the-badge&logo=googlechrome&logoColor=white)](https://quantexbot.pro)
[![Developer API](https://img.shields.io/badge/API-api.quantexbot.pro-8B5CF6?style=for-the-badge&logo=fastapi&logoColor=white)](api/README.md)
[![Channel](https://img.shields.io/badge/Channel-@quantexbot1-26A5E4?style=for-the-badge&logo=telegram&logoColor=white)](https://t.me/quantexbot1)

![Version](https://img.shields.io/badge/version-6.0-00E58F?style=flat-square&labelColor=0B1220)
![Brokers](https://img.shields.io/badge/brokers-QUOTEX%20·%20OLYMP%20TRADE%20·%20POCKET%20OPTION%20·%20TRADOWIX%20·%20BINOLLA-FFB400?style=flat-square&labelColor=0B1220)
![Markets](https://img.shields.io/badge/markets-OTC%20%26%20Live-00B894?style=flat-square&labelColor=0B1220)
![Languages](https://img.shields.io/badge/languages-EN%20·%20বাংলা%20·%20PT-5B8CFF?style=flat-square&labelColor=0B1220)
![License](https://img.shields.io/badge/license-commercial-FF4757?style=flat-square&labelColor=0B1220)

**Live status:** [![Telegram bot](https://img.shields.io/badge/dynamic/json?url=https%3A%2F%2Fapi.quantexbot.pro%2Fv1%2Fstatus&query=%24.data.components.telegram_bot&label=Telegram%20bot&style=flat-square&labelColor=0B1220&color=00E58F)](https://quantexbot.pro/status) [![Signal engine](https://img.shields.io/badge/dynamic/json?url=https%3A%2F%2Fapi.quantexbot.pro%2Fv1%2Fstatus&query=%24.data.components.signal_engine&label=Signal%20engine&style=flat-square&labelColor=0B1220&color=00E58F)](https://quantexbot.pro/status) [![API](https://img.shields.io/badge/dynamic/json?url=https%3A%2F%2Fapi.quantexbot.pro%2Fv1%2Fstatus&query=%24.data.components.api&label=API&style=flat-square&labelColor=0B1220&color=00E58F)](https://quantexbot.pro/status) [![Market data](https://img.shields.io/badge/dynamic/json?url=https%3A%2F%2Fapi.quantexbot.pro%2Fv1%2Fstatus&query=%24.data.components.market_data&label=Market%20data&style=flat-square&labelColor=0B1220&color=00E58F)](https://quantexbot.pro/status) [![Website](https://img.shields.io/badge/dynamic/json?url=https%3A%2F%2Fapi.quantexbot.pro%2Fv1%2Fstatus&query=%24.data.components.website&label=Website&style=flat-square&labelColor=0B1220&color=00E58F)](https://quantexbot.pro/status) [![Payments](https://img.shields.io/badge/dynamic/json?url=https%3A%2F%2Fapi.quantexbot.pro%2Fv1%2Fstatus&query=%24.data.components.payments&label=Payments&style=flat-square&labelColor=0B1220&color=00E58F)](https://quantexbot.pro/status)

**Binary options signals, auto trading, your own signal bot and live market data — in one platform.**

[**Get started**](docs/getting-started.md) ·
[**User guide**](docs/user-guide.md) ·
[**Auto Trading**](docs/guide/14-auto-trading.md) ·
[**Windows app**](docs/guide/15-windows-app.md) ·
[**Q-BOT STUDIO**](docs/studio.md) ·
[**Developer API**](api/README.md) ·
[**Pricing**](docs/pricing.md) ·
[**Changelog**](CHANGELOG.md)

</div>

---

## Overview

**QUANTEX BOT** is a trading-signal platform for **QUOTEX · OLYMP TRADE · POCKET OPTION · TRADOWIX · BINOLLA**, covering OTC and Live markets. Everything starts in the
Telegram bot [@QuantexBinaryTools_bot](https://t.me/QuantexBinaryTools_bot). Around it there are a website, an Android
app, a Windows app, a no-code bot builder, a Developer API and an MCP server for AI apps.

| | Product | Status | What it does |
|:-:|---|:-:|---|
| 📡 | **[Telegram signal bot](docs/user-guide.md)** | 🟢 Live | Live Session, Live Signal (incl. **One Market Signal**), Future Signals, checkers, news signals, tools and a live chart |
| 📱 | **[QUANTEX Android app](docs/guide/14-auto-trading.md)** | 🟢 Live · 1.1.18 | Signals, news and **Auto Trading** on your own broker account — the broker sign-in stays on your phone |
| 🖥️ | **[QUANTEX BOT for Windows](docs/guide/15-windows-app.md)** | 🟢 Live · 1.1.12 | Auto Trading on your PC: QUANTEX signals, your own lists and Telegram channel signals |
| 🧩 | **[Q-BOT STUDIO](docs/studio.md)** | 🟢 Live | Build and run **your own branded signal bot**, with its own admin panel and Studio Web |
| 🌐 | **[Website](docs/website.md)** | 🟢 Live | Accounts, Live Signal and Future Signals without Telegram, Live Chart with Pine Script, Indicator Marketplace, billing, status |
| 🔌 | **[Developer API](api/README.md)** | 🟢 Live · v1 | Market data (candles, history, live ticks over ONE WebSocket) and signals (your own signals and runners, future lists, checker, news, webhooks) |
| 🤖 | **[MCP server](api/mcp-server.md)** | 🟢 Live | Connect Claude, ChatGPT, Cursor and other AI apps to QUANTEX data |
| 👑 | **VIP Membership** | 🟢 Live | VIP access for verified QUOTEX traders, checked by the separate QUANTEX VIP BOT |

> [!NOTE]
> **New in v6.0** (8 December 2026):
> - **Two new brokers:** OLYMP TRADE and POCKET OPTION — five brokers everywhere (signals, Live Chart, API, auto trading).
> - **Auto Signal → ONE MARKET SIGNAL:** pick one market (80%+ payout), primary trend first, then trend-following signals, **CHANGE PAIR** under every result. The other mode is now called **REGULAR SIGNAL SYSTEM**.
> - **Future Signals:** choose the **OLD SYSTEM** (machine learning) or the **NEW SYSTEM** (AI models + AI FILTER).
> - **New strategies:** QUANTEX SUPERIOR, WT POWER V2, 3 CANDLE PATTERN (pattern based).
> - **QUANTEX BOT for Windows**, Android app **1.1.18**, **Indicator Marketplace**, **Pine Script → Telegram**, **MCP server**.
> - **API:** ONE live tick WebSocket, daily limits on every plan, a 3-day free trial.
>
> See the [changelog](CHANGELOG.md).

---

## Highlights

<table>
<tr>
<td width="50%" valign="top">

### 📡 Signals
- **10 strategies**: 9 indicator based (QUANTUM SCAN → QUANTEX SUPERIOR) and **3 CANDLE PATTERN**
- **Auto Signal**: REGULAR SIGNAL SYSTEM or **ONE MARKET SIGNAL**, martingale 1–3 steps, quick start
- **Live Session** to your channels — several sessions at once by package
- **Future Signals**: OLD (ML) / NEW (AI) system, AI FILTER, AXTIRON FS, Future Live
- **News Signal** from the economic calendar, with AI analysis
- Signal checkers for Live, OTC, Blackout and Whiteout lists

</td>
<td width="50%" valign="top">

### 🤖 Auto Trading
- In the **Android app** and **QUANTEX BOT for Windows**
- Five brokers: QUOTEX, OLYMP TRADE, POCKET OPTION, TRADOWIX, BINOLLA
- QUANTEX signals, your own signal lists, Telegram channel signals
- **SMART MONEY MANAGEMENT**, Last Candle Flow, custom plans, recovery mode
- Stop loss / take profit, payout floor, account safety
- Free users: 5 auto trading signals every day

</td>
</tr>
<tr>
<td width="50%" valign="top">

### 🧩 Q-BOT STUDIO
- Your own Telegram signal bot on the QUANTEX engine
- Packages FREE / LITE / PRO / ELITE, user limits, custom access
- Message templates and chart templates, Silent Mode
- Share / transfer a bot, up to 5 strategy buttons
- Own admin panel and Admin Web

</td>
<td width="50%" valign="top">

### 🔌 For developers
- REST API: brokers, pairs, payouts, candles (17 timeframes), history, ticks
- **ONE live socket** for every tick: `wss://live.quantexbot.pro/v1/ticks`
- Your own signals and runners, webhooks, signal stream, checker, news
- OpenAPI 3.1, examples in Python / Node.js / PHP, **MCP server**
- 3-day free trial of the Full Market Data API

</td>
</tr>
</table>

---

## Supported brokers

| Broker | Signals | Live Chart | API data | Auto Trading |
|---|:-:|:-:|:-:|:-:|
| **QUOTEX** | ✅ | ✅ | ✅ | ✅ |
| **OLYMP TRADE** | ✅ | ✅ | ✅ | ✅ |
| **POCKET OPTION** | ✅ | ✅ | ✅ | ✅ |
| **TRADOWIX** | ✅ | ✅ | ✅ | ✅ |
| **BINOLLA** | ✅ | ✅ | ✅ | ✅ |

Every market: [docs/supported-markets.md](docs/supported-markets.md).

---

## Quick start

1. Open [@QuantexBinaryTools_bot](https://t.me/QuantexBinaryTools_bot) and send `/start`.
2. Join [@bdtraderpro](https://t.me/bdtraderpro) and [@quantexbot1](https://t.me/quantexbot1) and tap **Verify** (premium users skip this).
3. Choose your broker and take your first **Live Signal**.
4. Want auto trading? Install the **QUANTEX app** (Android) or **QUANTEX BOT for Windows** — [download](https://quantexbot.pro/desktop/download).
5. Developer? Create an API key at [quantexbot.pro/dashboard/api/keys](https://quantexbot.pro/dashboard/api/keys) and read [api/README.md](api/README.md).

---

## Plans

| Bot package | Price / 30 days | Live Signal | Future lists |
|---|---|---|---|
| FREE | $0 | 5 / day | 2 / day |
| STARTER | $18 | 25 / day | 3 / day |
| PLUS | $32 | 60 / day | 10 / day |
| INFINITY | $49 | Unlimited | Unlimited |

Website Signal package $25 · Q-BOT STUDIO from $30 · API plans from $0 (Developer) — see [docs/pricing.md](docs/pricing.md).

---

## Documentation

| | |
|---|---|
| 🚀 [Getting started](docs/getting-started.md) | 📘 [User guide (20 chapters)](docs/user-guide.md) |
| ✨ [All features](docs/features.md) | 📊 [Signal guide](docs/signal-guide.md) |
| 🌐 [Website](docs/website.md) | 🔌 [Developer API](api/README.md) · [OpenAPI](api/openapi.json) |
| 🧪 [Code examples](examples/README.md) | 🤖 [MCP server](api/mcp-server.md) |
| 🏗️ [Architecture](docs/architecture.md) | ❓ [FAQ](docs/faq.md) |
| 🗺️ [Roadmap](docs/roadmap.md) | 📝 [Changelog](CHANGELOG.md) |

Always-current online docs in English, বাংলা and Português: [quantexbot.pro/docs](https://quantexbot.pro/docs).

---

## Support

- Telegram channel: [@quantexbot1](https://t.me/quantexbot1) · main channel [@bdtraderpro](https://t.me/bdtraderpro)
- Website: [quantexbot.pro/contact](https://quantexbot.pro/contact) · Status: [quantexbot.pro/status](https://quantexbot.pro/status)

> [!WARNING]
> Binary options trading carries a high level of risk. Signals are analysis, not a guarantee. Trade only with money you can afford to lose.

<div align="center"><sub>© 2026 QUANTEX · Commercial software · <a href="https://quantexbot.pro">quantexbot.pro</a></sub></div>


---

<div align="center"><sub>QUANTEX · <a href="https://quantexbot.pro">quantexbot.pro</a> · <a href="https://t.me/QuantexBinaryTools_bot">@QuantexBinaryTools_bot</a> · <a href="https://t.me/quantexbot1">t.me/quantexbot1</a> · Trading involves risk — signals are analysis, not a guarantee.</sub></div>
