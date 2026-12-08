<sub>[🏠 Home](../../README.md) · [📚 Docs](../README.md) · [📘 User Guide](../user-guide.md) · [🤖 Auto Trading](14-auto-trading.md) · [🧩 Studio](../studio.md) · [🔌 API](../../api/README.md) · [💰 Pricing](../pricing.md) · [📝 Changelog](../../CHANGELOG.md)</sub>

# 15 · QUANTEX BOT for Windows

[⬅ Back to the User Guide](../user-guide.md)

> The Windows app for Auto Trading: install, sign in, every page explained with a picture — dashboard, signals, signal list, Telegram channel signals, money plans, trade setup and settings.


**QUANTEX BOT for Windows** runs Auto Trading on your computer: it signs in to your broker, takes the QUANTEX signals (or your own list, or a Telegram channel) and places every trade at its entry time with your amount, martingale, stop loss and take profit. It uses the same QUANTEX account, settings and history as the Telegram bot and the Android app.

| | |
|---|---|
| **Download** | [quantexbot.pro/desktop/download](https://quantexbot.pro/desktop/download) — Windows 10 / 11, 64-bit |
| **Brokers** | Quotex, Olymp Trade, Binolla, TradoWix |
| **Free** | 5 free auto trading signals every day, any strategy |
| **Paid** | A bot package: its daily signals, signal lists and Telegram channel signals |

## Install

1. Open [quantexbot.pro/desktop/download](https://quantexbot.pro/desktop/download). The file is **QUANTEX-BOT-Setup-x.x.x.exe** (about 80 MB).
2. If Chrome says the download is unusual, open the downloads list and choose **Keep** (the app is new, so Chrome does not know it yet).
3. Open the file. If Windows shows **"Windows protected your PC"**, press **More info → Run anyway**.
4. Choose where to install and press **Install**. The app opens when it is done; a desktop shortcut is made.
5. Sign in with your **QUANTEX account** (the same one as the website).

Updates come by themselves: when a new version is out the app shows it with **Install** (and **Later** when the update is optional). From version 1.1.5 the new version installs over the old one and the app opens again by itself — your sign-in and settings stay.

## Sign in to your broker

![Choose your broker and sign in](https://quantexbot.pro/assets/img/docs/en/desktop/broker-signin.webp)

On the **Auto trading** page pick **Quotex, Olymp Trade, Binolla or TradoWix**, enter the e-mail and password of your broker account and choose **Demo** or **Real**, then press **Sign in**. If the broker asks for a code (Olymp Trade, Quotex PIN), a box opens for it.

Your broker password is saved **only on this computer, encrypted**, and is sent only to the broker — never to QUANTEX. Start with **Demo** until you know your settings.

## Dashboard

![The dashboard while signed in](https://quantexbot.pro/assets/img/docs/en/desktop/dashboard.webp)

- **Top row:** session time, total signals, balance, scoreboard (wins · win rate · losses), lowest and highest profit of the run, account (Demo / Real) and the next signal.
- **Start / Stop:** starts or stops auto trading. Nothing is traded before you press Start.
- **Schedule operations start / end:** tick one and set a time to start or stop by itself.
- **Trade list:** every trade with its asset, prices, strategy, direction, amount and profit — green for a win, red for a loss. Signals from a loaded list wait here with a countdown.
- **Buttons on the left:** hide the balance, pause new trades, stop after the open trade, export the trades as CSV.
- **Demo / Real** (top right): switch the account. It is locked while auto trading runs.

## Signals

![Signal settings](https://quantexbot.pro/assets/img/docs/en/desktop/signals.webp)

Turn on **Automatic signals** and QUANTEX looks for signals for you; each one is traded at its entry time while auto trading runs. Choose where they come from (**QUANTEX bot strategies** or **QUANTEX Live Signal**), the **strategy**, **markets**, **timeframe** and **entry candle**, then press **Save**. The line under the form shows how many signals are left today.

## Signal list

![Signal list](https://quantexbot.pro/assets/img/docs/en/desktop/signal-list.webp)

Paste a future signal list in any common format (for example `M1 EURUSD-OTC 14:05 CALL`), choose the list's **time zone** and press **Load the list** — after the broker sign-in and **before Start**. Only markets your broker has are kept; the lines appear on the dashboard in time order with a countdown and are traded one by one. While a list is loaded the automatic signals stay off. **Stop** clears the list. Signal lists are for paid packages.

## Telegram (channel signals)

![Log in to Telegram in the bot](https://quantexbot.pro/assets/img/docs/en/desktop/telegram-login.webp)

Trade the signals of a Telegram channel or group you are in (admin or not):

1. Press **Login in the bot**. Telegram opens the QUANTEX bot on its TELEGRAM LOGIN screen.
2. Tap **LOGIN** there and enter your API ID and API hash (from my.telegram.org), your phone number and the code Telegram sends you.
3. Come back and press **Check status**. Your channels and groups appear.

![A connected channel](https://quantexbot.pro/assets/img/docs/en/desktop/telegram.webp)

Press **Connect** on the channel to trade and choose the **time zone** its signal times are written in. Signals in any format are read — bold, italic or special fonts, emoji, one signal over several lines or a whole list; a signal without a time goes on the next candle; result posts (WIN / LOSS / DOJI) are never traded. **Test a message** shows what is read from any post. While a channel is connected the automatic signals stay off.

## Money

![Money plans](https://quantexbot.pro/assets/img/docs/en/desktop/money.webp)

Two money management plans, one at a time: **SMART MONEY MANAGEMENT BY QUANTEX** (your number of trades and wins, amounts set from your balance) and **Last Candle Flow** (no signals: it trades the colour of the last candle). While a plan runs it sets the amounts and Trade setup is locked. They are the same plans as in the Android app.

## Trade setup

![Trade setup](https://quantexbot.pro/assets/img/docs/en/desktop/trade-setup.webp)

- **Trade amount:** the first trade of every signal, in dollars.
- **Martingale steps:** write **0** for no martingale, or **1 to 7** for up to that many MTG steps after a loss.
- **MTG multiplier:** the next amount after a loss = amount × multiplier (for example $1 → $2.20).
- **Loss limit / Profit limit:** counted from Start; auto trading stops by itself when one is reached (0 = off).
- **Max trades / Min payout:** stop after that many trades; skip markets that pay less.
- **Safety margin:** enter only at the candle's open price or better.
- **Wait for a win after a loss:** after a loss the next signals are only watched until one of them would have won.

Press **Save**. The settings belong to your QUANTEX account, so the bot and the Android app use the same.

## Settings

![Settings](https://quantexbot.pro/assets/img/docs/en/desktop/settings.webp)

- **UI design:** five layouts (Classic, Cargo Manifest, Cyber HUD, Core Reactor, Bead Pixel Studio).
- **Theme:** the colours; every theme keeps green wins and red losses.
- **History:** the stored trades of your account (bot, Android app and this computer).
- **Activity · Statistics · Sound:** what the app did, your results, and the sounds.
- **Updates:** your version and a manual check.

The buttons on top: **Capture screen** (saved to Pictures › QUANTEX), **Help and support** (a message to the QUANTEX team) and **Sign out**.

## If something goes wrong

| Problem | What to do |
|---|---|
| Chrome blocks the download | Downloads list → **Keep**. |
| "Windows protected your PC" | **More info → Run anyway**. |
| The antivirus removes the file | Allow it in the antivirus (or add the install folder as an exception), then download again from quantexbot.pro only. |
| A black window | Install the latest version from [the download page](https://quantexbot.pro/desktop/download). |
| The broker sign-in fails | Check the e-mail and password on the broker's own site first; for a code, enter it in the box that opens. |
| "Sign in to … first" | Sign in to your broker on the Auto trading page before loading a list or connecting a channel. |
| No trades after Start | Turn on Automatic signals (or load a list / connect a channel), check today's free signals or your package, and check Min payout. |
| The Telegram code does not arrive | It comes inside Telegram (the chat named "Telegram"). After many tries Telegram holds codes back for a few hours — wait, then try once. |

More help: **Help and support** in the app, or [contact us](https://quantexbot.pro/contact). See also [Auto Trading](14-auto-trading.md).

[⬅ Auto Trading (Android app)](14-auto-trading.md) · [Next: Indicator Marketplace ➡](16-indicator-marketplace.md)

---

<div align="center"><sub>QUANTEX · <a href="https://quantexbot.pro">quantexbot.pro</a> · <a href="https://t.me/QuantexBinaryTools_bot">@QuantexBinaryTools_bot</a> · <a href="https://t.me/quantexbot1">t.me/quantexbot1</a> · Trading involves risk — signals are analysis, not a guarantee.</sub></div>
