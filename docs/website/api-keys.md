<sub>[🏠 Home](../../README.md) · [📚 Docs](../README.md) · [📘 User Guide](../user-guide.md) · [🤖 Auto Trading](../guide/14-auto-trading.md) · [🧩 Studio](../studio.md) · [🔌 API](../../api/README.md) · [💰 Pricing](../pricing.md) · [📝 Changelog](../../CHANGELOG.md)</sub>

# API keys and your first request

[⬅ Back to the Website overview](../website.md)

> Create a QUANTEX API key, send your first request, and see usage, logs and webhooks — step by step with pictures.


The **Developer API** (`https://api.quantexbot.pro/v1`) gives your own apps and bots QUANTEX market data and signals. You need a website account with a verified email. The free **Developer** plan is included; more requests and endpoints come with a [paid plan](https://quantexbot.pro/pricing). New customers can also [try a paid plan free for 3 days](billing.md): the trial creates the key for you.

## 1. Open API keys

![API keys in the menu](https://quantexbot.pro/assets/img/docs/en/api/open-keys.webp)

> **In the picture:** **1** Dashboard → API → API keys

## 2. Create a key

![Create a key](https://quantexbot.pro/assets/img/docs/en/api/create-key.webp)

> **In the picture:** **1** A name, so you know where the key is used (e.g. "Telegram bot") · **2** Permissions: tick only what the key needs · **3** Allowed IP addresses (optional): only these servers may use the key · **4** Expires: never, or after a number of days · **5** Create key

## 3. Copy the key — it is shown only once

![The new key](https://quantexbot.pro/assets/img/docs/en/api/key-created.webp)

> **In the picture:** **1** Your key (qx_live_…) · **2** Copy

QUANTEX stores only a fingerprint of the key and can never show it again. Keep it in a safe place (an environment variable on your server), never in a chat, a screenshot or a public repository.

## 4. Send your first request

The quickest test is your browser: put the key in the address with `api_key=` (GET requests only, use a test key):

```
https://api.quantexbot.pro/v1/pairs?broker=quotex&market=otc&api_key=qx_live_YOUR_KEY
```

![First request in the browser](https://quantexbot.pro/assets/img/docs/en/api/test-browser.webp)

> **In the picture:** **1** The address with your key · **2** The answer: ok = true and the data

In your own code send the key in a header instead:

```bash
curl "https://api.quantexbot.pro/v1/pairs?broker=quotex&market=otc" -H "Authorization: Bearer qx_live_YOUR_KEY"
```

Every answer has the same shape: `{"ok": true, "data": …, "meta": …}`, or `{"ok": false, "error": {"code", "message"}}`. All endpoints and examples: [API documentation](../../api/README.md).

## 5. Manage your keys

![A key in the list](https://quantexbot.pro/assets/img/docs/en/api/key-list.webp)

> **In the picture:** **1** Edit: name, permissions, IP addresses · **2** New secret: a new key, the old one stops at once · **3** Revoke: the key stops for good

## 6. Your plan, usage and logs

![API overview](https://quantexbot.pro/assets/img/docs/en/api/overview.webp)

> **In the picture:** **1** API overview: your plan, limits and today’s activity · **2** Quick start with your base URL

![My APIs](https://quantexbot.pro/assets/img/docs/en/api/my-apis.webp)

> **In the picture:** **1** My APIs: which endpoint groups your plan includes

![API usage](https://quantexbot.pro/assets/img/docs/en/api/usage.webp)

> **In the picture:** **1** API usage: requests per day and per endpoint · **2** API logs: every request of the last 90 days

![API logs](https://quantexbot.pro/assets/img/docs/en/api/logs.webp)

> **In the picture:** **1** Filter the log by status, endpoint or key

## 7. Webhooks (Pro and Business)

QUANTEX can send every new signal and its result to your server the moment it happens.

![Add a webhook](https://quantexbot.pro/assets/img/docs/en/api/webhooks.webp)

> **In the picture:** **1** Your https address · **2** Create webhook

Every new signal and result of your account is sent there. **Signal runners** below keep making signals for you:

![Signal runners](https://quantexbot.pro/assets/img/docs/en/api/runners.webp)

> **In the picture:** **1** Your runner: settings, signals, wins, losses; Stop / Delete · **2** Mode: Auto (best market) or one market · **3** Strategy · **4** Timeframe · **5** Start runner

Each delivery is signed with `X-Quantex-Signature`; check it with the secret shown once after you create the webhook. **Send test** checks the address.

---

<div align="center"><sub>QUANTEX · <a href="https://quantexbot.pro">quantexbot.pro</a> · <a href="https://t.me/QuantexBinaryTools_bot">@QuantexBinaryTools_bot</a> · <a href="https://t.me/quantexbot1">t.me/quantexbot1</a> · Trading involves risk — signals are analysis, not a guarantee.</sub></div>
