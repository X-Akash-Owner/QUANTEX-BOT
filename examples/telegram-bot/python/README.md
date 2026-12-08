# Telegram bot: checker, live signals, candles, news — Python

One bot with every API tool: best payouts, live price, candles, the result checker, today's results, high impact news, future signal lists, and your live signals (from your signal runners) posted to your chat with their WIN / LOSS as a reply.

Endpoint groups: Brokers & pairs, Payouts, Candles (OHLC), Live ticks, Signal checker, Live signals & results, Future signals, Economic news. Result: Open your bot in Telegram and send /help. Start a signal runner (Dashboard → API → Webhooks → Signal runners, or POST /v1/runners), then send /live on in a chat or channel (the bot must be an admin of a channel): every new signal of your account and its result is posted there.

**How to run:** install: `pip install requests` · set `QX_API_KEY` · set `TG_BOT_TOKEN` · run: `python bot.py`

Files: [`bot.py`](bot.py)

Needs **Starter** or higher (candles: **Pro**).

Full documentation: [api/README.md](../../../api/README.md)
