<sub>[🏠 Home](../README.md) · [📚 Docs](README.md) · [📘 User Guide](user-guide.md) · [🤖 Auto Trading](guide/14-auto-trading.md) · [🧩 Studio](studio.md) · [🔌 API](../api/README.md) · [💰 Pricing](pricing.md) · [📝 Changelog](../CHANGELOG.md)</sub>

# 🏗️ Architecture

How the QUANTEX parts fit together (simplified, no internal details).

```
 Brokers (QUOTEX · OLYMP TRADE · POCKET OPTION · TRADOWIX · BINOLLA)
        │  live prices + candles
        ▼
 Market data collectors ── candle store (one database per broker, automatic repair)
        │                         │
        │ live ticks              │ candles / history
        ▼                         ▼
 Live Relay (WebSocket)     Signal engines (strategies, One Market, Future Signal ML / AI, news)
   wss://live.quantexbot.pro       │
        │                          ▼
        │                 Telegram bot @QuantexBinaryTools_bot ── Q-BOT STUDIO bots
        │                          │
        ▼                          ▼
 Website + Developer API (api.quantexbot.pro/v1) + MCP server
        │
        ▼
 QUANTEX Android app · QUANTEX BOT for Windows  ── auto trading runs ON THE DEVICE
```

| Part | Role |
|---|---|
| **Collectors** | Keep a live connection to each broker, store every closed candle and stream ticks |
| **Live Relay** | Pushes every tick over WebSocket to the Live Chart and to API customers (one socket) |
| **Signal engines** | Strategies on closed candles, Future Signal machine-learning models and AI system, news engine |
| **Telegram bot** | The main product: sessions, signals, lists, checkers, tools, payments; also runs Q-BOT STUDIO bots |
| **Website** | Accounts, docs, billing, Live Signal / Future Signals without Telegram, Live Chart, marketplace, status |
| **Developer API** | REST + WebSocket + webhooks + signal stream; per-plan limits; OpenAPI 3.1; MCP server for AI apps |
| **Apps** | Android and Windows: signals, news push, and auto trading on the user's own broker account — the broker sign-in never leaves the device; the server only decides the signals |

**Security:** broker passwords are never stored on QUANTEX servers; secrets live in server environment files; API keys
are hashed; payments are verified on-chain or through Binance.


---

<div align="center"><sub>QUANTEX · <a href="https://quantexbot.pro">quantexbot.pro</a> · <a href="https://t.me/QuantexBinaryTools_bot">@QuantexBinaryTools_bot</a> · <a href="https://t.me/quantexbot1">t.me/quantexbot1</a> · Trading involves risk — signals are analysis, not a guarantee.</sub></div>
