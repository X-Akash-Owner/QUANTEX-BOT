# 🧪 QUANTEX Developer API — code examples

Complete programs you can copy, tested against the API, regenerated from the live documentation. Put your key in the environment variable `QX_API_KEY` (or in the file where it says so; create the key in [Dashboard → API keys](https://quantexbot.pro/dashboard/api/keys)) and never write a key into code you share.

| Example | Language | Files |
|---|---|---|
| [Telegram bot: checker, live signals, candles, news](telegram-bot/python/) | Python | `bot.py` |
| [Telegram bot: checker, live signals, candles, news](telegram-bot/node/) | Node.js | `bot.js` |
| [Telegram bot: checker, live signals, candles, news](telegram-bot/php/) | PHP | `bot.php` |
| [Live candle chart on your website](live-chart/php/) | PHP | `index.html`, `api.php` |
| [Live candle chart on your website](live-chart/node/) | Node.js | `index.html`, `server.js` |
| [Live candle chart on your website](live-chart/python/) | Python | `index.html`, `server.py` |
| [Result checker from a file](result-checker/python/) | Python | `checker.py`, `signals.txt` |
| [Result checker from a file](result-checker/node/) | Node.js | `checker.js`, `signals.txt` |
| [Result checker from a file](result-checker/php/) | PHP | `checker.php`, `signals.txt` |
| [Download historical candles to CSV](export-candles/python/) | Python | `export.py` |
| [Download historical candles to CSV](export-candles/node/) | Node.js | `export.js` |
| [Download historical candles to CSV](export-candles/php/) | PHP | `export.php` |
| [Receive signals with webhooks](webhooks/python/) | Python | `webhook.py` |
| [Receive signals with webhooks](webhooks/node/) | Node.js | `webhook.js` |
| [Receive signals with webhooks](webhooks/php/) | PHP | `webhook.php` |
| [curl.md](curl.md) | shell | One request per endpoint |

- **Live prices** in every example use ONE live socket: `wss://live.quantexbot.pro/v1/ticks`.
- **Telegram bot**: Needs **Starter** or higher (candles: **Pro**). **Live candle chart**: Needs **Full Market Data API** or **Business** (live ticks). **Result checker**: Needs **Starter** or higher. **Download historical candles**: Needs **Full Market Data API** or **Pro** (historical candles). **Receive signals with webhooks**: Needs **Pro** or **Business**.

Full documentation: [api/README.md](../api/README.md) · OpenAPI: [api/openapi.json](../api/openapi.json)
