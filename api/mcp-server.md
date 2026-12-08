<sub>[🏠 Home](../README.md) · [📚 Docs](../docs/README.md) · [📘 User Guide](../docs/user-guide.md) · [🤖 Auto Trading](../docs/guide/14-auto-trading.md) · [🧩 Studio](../docs/studio.md) · [🔌 API](README.md) · [💰 Pricing](../docs/pricing.md) · [📝 Changelog](../CHANGELOG.md)</sub>

# MCP server — QUANTEX for AI apps

[⬅ Back to the Developer API](README.md)

> Connect Claude, ChatGPT, Cursor and other AI apps to QUANTEX market data and signals.


The QUANTEX MCP server gives AI apps the [Developer API](README.md) as tools. Ask in plain words, for example *"Show the best Quotex OTC payouts right now"*, and the app gets the answer from QUANTEX.

## Server address

```
https://api.quantexbot.pro/mcp
```

- **Transport:** Streamable HTTP
- **Sign-in:** OAuth (your QUANTEX account) or an API key
- **Tools:** the endpoints of your API plan

## Connect Claude

1. In Claude open **Settings → Connectors → Add custom connector**.
2. Name: `QUANTEX` · URL: `https://api.quantexbot.pro/mcp`
3. Press **Connect**, sign in to QUANTEX and press **Allow**.

## Connect with an API key

Apps that send their own headers use an [API key](../docs/website/api-keys.md).

**Claude Code**

```
claude mcp add --transport http quantex https://api.quantexbot.pro/mcp --header "Authorization: Bearer qx_live_YOUR_KEY"
```

**Cursor** (`~/.cursor/mcp.json`)

```json
{
  "mcpServers": {
    "quantex": {
      "url": "https://api.quantexbot.pro/mcp",
      "headers": { "Authorization": "Bearer qx_live_YOUR_KEY" }
    }
  }
}
```

ChatGPT (developer mode), VS Code, Windsurf and other apps that support remote MCP servers connect the same way: the server address, then OAuth or the `Authorization` header.

## Tools

| Tool | What it does |
|---|---|
| `get_account`, `get_usage` | Your plan, limits and usage |
| `get_status` | Status of the API and data feeds |
| `list_brokers`, `list_pairs` | Brokers and their pairs |
| `get_payouts` | Current payouts |
| `get_candles`, `get_history` | Candles (17 timeframes) and historical days |
| `get_ticks` | Latest live price of each pair |
| `get_news` | Economic news calendar |
| `check_signals` | WIN / LOSS of a signal list, with martingale steps |
| `list_strategies`, `create_signal`, `get_signal`, `list_live_signals`, `get_results` | Live signals and their results |
| `create_future_signals`, `get_future_job` | Future signal lists |
| `list_runners`, `create_runner`, `update_runner`, `delete_runner` | Runners that send signals to your webhooks |

The app sees only the tools of your plan. Each tool takes the same parameters as its [API endpoint](README.md).

## Requests and limits

Every tool call is one request of your API plan, with the same limits per minute, per day and per month. Calls are shown in **Dashboard → API usage** and **API logs**.

## Disconnect

An app connected with OAuth appears in **Dashboard → API keys** as **MCP · app name**. Revoke that key to disconnect the app.

---

<div align="center"><sub>QUANTEX · <a href="https://quantexbot.pro">quantexbot.pro</a> · <a href="https://t.me/QuantexBinaryTools_bot">@QuantexBinaryTools_bot</a> · <a href="https://t.me/quantexbot1">t.me/quantexbot1</a> · Trading involves risk — signals are analysis, not a guarantee.</sub></div>
