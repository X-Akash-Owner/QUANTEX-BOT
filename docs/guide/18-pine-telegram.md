<sub>[🏠 Home](../../README.md) · [📚 Docs](../README.md) · [📘 User Guide](../user-guide.md) · [🤖 Auto Trading](14-auto-trading.md) · [🧩 Studio](../studio.md) · [🔌 API](../../api/README.md) · [💰 Pricing](../pricing.md) · [📝 Changelog](../../CHANGELOG.md)</sub>

# 18 · Pine Script → Telegram

[⬅ Back to the User Guide](../user-guide.md)

> Send a Pine script's signals and results to your own Telegram bot: the telegram.* functions, every setting, signals that come before the candle closes and never repaint, one signal at a time, templates with letter styles, multi chart, and a full example script.


A Pine script on the [Live Chart](https://quantexbot.pro/live-chart) can send its **signals** and **results** to **your own Telegram bot** (a channel, group or private chat). The **script decides everything** with a few QUANTEX functions (`telegram.*`): entry, result, martingale, one signal at a time or many, username and templates. The user enters only a **bot token** and a **chat ID** in **Settings → Telegram**.

- A script **without** `telegram.*` has no Telegram settings: its Telegram tab says that the script has to be updated, with a link to this guide.
- `telegram.*` exists **only on QUANTEX**. TradingView does not know these functions, so a script that uses them runs on the QUANTEX Live Chart only.
- Signals go out only from charts that are **open** (in a browser tab, also in the background, or in the QUANTEX app). A chart that is not open sends nothing.
- **Live Chart → Auto Trading: coming soon.** For now Pine scripts send to Telegram only.

## Try it in two minutes

1. Open **Indicators → QUANTEX scripts** and add **QUANTEX TELEGRAM DEMO** (free, open source: you can read and copy its code).
2. Make a bot: in Telegram open **@BotFather**, send `/newbot`, pick a name, copy the **token** (`123456789:AA…`).
3. Add the bot to your channel or group **as an admin** (for a private chat, open the bot and press **Start**).
4. Find the **chat ID**: a public channel can use `@channelname`; otherwise forward a message from the chat to **@userinfobot** (or a similar bot) and copy the number. For channels and groups it starts with `-100`.
5. On the chart press the script's **⚙ Settings → Telegram**, paste the token and the chat ID and press **Send test**. A test signal and a test result arrive in your chat: the connection works.
6. Press **Save**. From now on every signal and result of the script goes to Telegram while this chart is open.

## Settings → Telegram

Only the bot token and the chat ID are always there. Everything else appears **only when the script asks for it**:

| Shown | When |
|---|---|
| On / off switch, **Bot token**, **Chat ID**, **Send test**, **Save**, **Remove** | always (for a script with `telegram.*`) |
| **Username** box | the script sets `username_edit = true` |
| Template switch with a **preview** (the message as Telegram shows it) | the script has **two or more** templates of a kind |
| Template **editor** (toolbar + text + preview) | the script sets `template_edit = true` |
| "Set by the script": entry, result candle / martingale, signals one at a time or many, username | always, read-only: they are changed in the script's **Inputs** |
| Live Chart → Auto Trading · Coming soon | always |

- **Send test** uses the token and chat ID **as typed**, saved or not, so you can check them before saving.
- The token is stored encrypted and is never sent back to the browser (only its last 4 characters are shown). Leave the token box empty to keep the saved one.
- With one template (or none) there is nothing to pick: the script's template (or QUANTEX's default) is used.

## The functions

Put them anywhere in the script (the demo puts them at the top). Every argument can be a fixed value or an `input.*`, so the user changes it in **Settings → Inputs**.

### telegram.setup()

```pine
telegram.setup(entry = "next", result = "candle", result_candle = 1, martingale = 1, signals = "multiple",
     username = "@mychannel", username_edit = false, template_edit = false)
```

| Argument | Values | Default | What it does |
|---|---|---|---|
| `entry` | `"next"` / `"running"` | `"next"` | `"next"`: the trade is the candle **after** the signal's candle. `"running"`: the trade starts **at once**, on the candle that shows the signal. |
| `result` | `"candle"` / `"script"` / `"none"` | `"candle"` | `"candle"`: the Live Chart reads the result from a candle (see `result_candle`), the moment it closes. `"script"`: the script says the result itself with `telegram.result()`. `"none"`: no results are sent. |
| `result_candle` | `0` … `5` | `1` | Which candle gives the result, counted from the signal's candle: `0` = the signal's own candle, `1` = the next candle, `2` = the one after… |
| `martingale` | `0` … `3` | `0` | Martingale steps for `result = "candle"`: after a loss the next candle is checked, up to this many times. A win after steps is sent as `WIN (MTG 1)` … |
| `signals` | `"multiple"` / `"single"` | `"multiple"` | `"multiple"`: every signal is sent, from every open chart, also several at the same time. `"single"`: after a signal **no other signal is sent until its result** (from any chart that runs this script). |
| `username` | text | empty | The username in the messages: fills `{username}`. |
| `username_edit` | `true` / `false` | `false` | Shows a **Username** box in Settings → Telegram; what the user types there replaces `username`. |
| `template_edit` | `true` / `false` | `false` | Shows the template **editor** in Settings → Telegram: the user may change the script's template (toolbar for bold, spoilers, letter styles …). |

Without `telegram.setup()` the defaults above are used. The last call on the chart wins. (`autotrade` is accepted and does nothing yet: Live Chart → Auto Trading is coming soon.)

### telegram.template()

```pine
telegram.template("signal", "Classic", "📊 {script}\n💷 {pair}\n⏰ {time}\n{arrow} {direction}")
telegram.template("result", "Classic", "{result_icon} {result}\n💷 {pair} · {direction}")
```

| Argument | What it is |
|---|---|
| `kind` | `"signal"` or `"result"`. |
| `name` | The name the user sees in the template switch (40 characters at most, each name once per kind). |
| `text` | The message, up to 3 000 characters, with `{placeholders}`, `\n` for a new line, HTML tags and any letters (see **Templates**). |

Up to 10 templates of each kind. With **two or more**, the user switches between them in Settings → Telegram and sees a preview. With **one**, it is used without a choice. With **none**, QUANTEX's default template is used.

### telegram.call() and telegram.put()

```pine
telegram.call(buySignal, "EMA cross up")
telegram.put(sellSignal, "EMA cross down")
```

`condition` true on a candle = a CALL / PUT signal on that candle. `message` (optional) fills `{message}`. Once a script uses `telegram.call` / `telegram.put`, only these are signals. A script that declares only `telegram.setup` / `telegram.template` keeps the older way: its `alertcondition()` / `alert()` and shapes or labels whose text says CALL / PUT / BUY / SELL.

### telegram.result()

```pine
telegram.result(resultCandleClosed, won ? "win" : "loss", step)
```

Only for `result = "script"`. `condition` true on a **closed** candle = a result; `outcome` is `"win"`, `"loss"` or `"draw"`; `martingale` (optional) is the step it was decided on. It is sent for a signal this chart sent (the oldest one still waiting). A script that sets `result = "script"` without `telegram.result()` is read from the WIN / LOSS text of its alerts, shapes and labels.

## When a signal is sent

- **At once.** The moment the script shows a signal on the running candle, it goes to Telegram. A script that marks only **closed** candles (`barstate.isconfirmed`) sends at the moment that candle closes.
- **Once per candle.** The same candle is sent once, even with the chart open in several tabs. Old candles (a tab that was asleep) are never sent.
- **Only open charts.** Each open chart sends its own signals: open the script on several markets (see **Multi chart**) and all of them send.

## Signals before the candle closes, without repainting

Traders want the signal **while the candle still runs** (for example with 30 to 20 seconds left) so there is time to enter the **next** candle. A condition on the running candle changes with every tick, so a normal script would show a mark and then take it away (repaint). The fix is to **fix the signal the moment it appears** with `varip`:

```pine
varip int liveFrom = 0     // time of the first candle this chart saw live
varip int lockT = 0        // time of the candle whose signal was fixed
varip int lockDir = 0      // 1 = CALL, -1 = PUT
if barstate.isrealtime and liveFrom == 0
    liveFrom := time
secLeft = (time_close - timenow) / 1000
inWindow = barstate.isrealtime and secLeft <= 30 and secLeft >= 20
if inWindow and lockT != time
    if callRaw
        lockT := time
        lockDir := 1
    else if putRaw
        lockT := time
        lockDir := -1
wasLive = liveFrom > 0 and time >= liveFrom
callSig = wasLive ? lockT == time and lockDir == 1 : callRaw
putSig = wasLive ? lockT == time and lockDir == -1 : putRaw
telegram.call(callSig)
telegram.put(putSig)
```

- `timenow` is the chart's clock (the server's time) and `time_close` the end of the candle, so `secLeft` is the seconds left on the running candle. The chart runs such a script again **every second**.
- In the window (30 → 20 seconds left) the first tick where the condition is true **fixes** the signal: `lockT` / `lockDir` are `varip`, so they keep their value through the next ticks and the mark stays, even if the condition turns false.
- **QUANTEX also keeps `varip` after the candle closes** (and in this browser when the page is opened again), so a fixed mark never disappears or moves afterwards.
- Store candle **times** (`time`), never `bar_index`: `bar_index` moves when older candles load.
- Candles from **before** the chart was opened have no record of their seconds: `wasLive` is false there and the script shows their closed-candle version (`callRaw`). Every candle the chart saw live shows exactly what it showed live.
- With `entry = "next"` the trade is the next candle, `result_candle = 1`.

## Results

With `result = "candle"` the result is sent **the moment the result candle closes** (about a second after, so its last tick is counted), without waiting for the next candle:

| Result candle closes | Result |
|---|---|
| in the signal's direction (CALL: close > open, PUT: close < open) | **WIN** |
| against it | **LOSS** (with martingale: the next candle is checked, up to `martingale` times) |
| open = close (doji) | **DRAW** |

| Script type | Signal on candle | Trade candle | `result_candle` for a 1-candle trade |
|---|---|---|---|
| `entry = "next"` (signal while the candle runs, or on a closed candle) | N | N + 1 | `1` |
| `entry = "running"`, mark on the new candle | N | N | `0` |
| a 2-candle trade | | | add 1 |

The result is worked out in the open chart: if the chart is closed before the result candle closes, that result is not sent.

## One signal at a time

With `signals = "single"`, once a signal is sent no other signal of this script is sent — from this chart or any other open chart, on any market — until that signal's **result** is sent. Then the next signal may go. With `signals = "multiple"` (the default) every chart sends all of its signals, also at the same time. Settings → Telegram shows which one the script uses.

## Multi chart

On a computer, the **Multi chart** button (four squares at the top of the Live Chart) opens several charts in **one tab**, like a trading terminal:

- **Add chart** opens another chart (up to 9). Each chart has its own market, timeframe and scripts.
- Drag a chart by its **title**, resize it from its **edges or corner**, double-click the title to fill the page.
- **Tile** puts all charts in a neat grid, **Columns** side by side, **Cascade** one over another. The layout is kept in this browser.
- Every chart with a script that sends to Telegram works at the same time.

A chart in a **background tab** keeps sending while one of its scripts sends to Telegram. Browsers slow down background tabs, so for the most exact timing keep the chart's tab visible.

## Templates

### Placeholders

| Placeholder | Example | Signal | Result |
|---|---|---|---|
| `{pair}` | EUR/USD (OTC) | ✓ | ✓ |
| `{direction}` | CALL / PUT | ✓ | ✓ |
| `{arrow}` | 🟢⬆️ / 🔴⬇️ | ✓ | ✓ |
| `{time}` | 14:05 (entry time, your time zone) | ✓ | ✓ |
| `{date}` | 2026-11-20 | ✓ | ✓ |
| `{timeframe}` | M1, M5, H1 | ✓ | ✓ |
| `{price}` | 1.08542 | ✓ | |
| `{script}` | the script's name | ✓ | ✓ |
| `{username}` | @yourname (`username` of the script, or the user's) | ✓ | ✓ |
| `{message}` | the `message` of telegram.call / put | ✓ | |
| `{broker}` | QUOTEX | ✓ | ✓ |
| `{result}` | WIN, LOSS, DRAW, WIN (MTG 1) | | ✓ |
| `{result_icon}` | ✅ ❌ ⚪ | | ✓ |
| `{mtg}` | MTG 1 (empty without martingale) | | ✓ |

A line whose placeholders are all empty is left out (for example the `{username}` line when there is no username).

### Bold, italic, spoilers…

Telegram formatting works with HTML tags: `<b>bold</b>`, `<i>italic</i>`, `<u>underline</u>`, `<s>strike</s>`, `<code>mono</code>`, `<pre>block</pre>`, `<tg-spoiler>spoiler</tg-spoiler>`, `<blockquote>quote</blockquote>`, `<a href="https://…">link</a>`. A template Telegram cannot read as HTML (for example a tag that is not closed) is sent as plain text.

### Letter styles

Any letters work: paste 𝐁𝐨𝐥𝐝, 𝓢𝓬𝓻𝓲𝓹𝓽 or any other style straight into a template. Placeholders can take a style too, so the values change with the text: `{pair|sansbold}` → 𝗘𝗨𝗥/𝗨𝗦𝗗.

| Style | Looks like | | Style | Looks like |
|---|---|---|---|---|
| `bold` | 𝐐𝐔𝐀𝐍𝐓𝐄𝐗 𝟏𝟐𝟑 | | `script` | 𝓠𝓤𝓐𝓝𝓣𝓔𝓧 |
| `italic` | 𝑄𝑈𝐴𝑁𝑇𝐸𝑋 | | `double` | ℚ𝕌𝔸ℕ𝕋𝔼𝕏 𝟙𝟚𝟛 |
| `bolditalic` | 𝑸𝑼𝑨𝑵𝑻𝑬𝑿 | | `fraktur` | 𝕼𝖀𝕬𝕹𝕿𝕰𝖃 |
| `sans` | 𝖰𝖴𝖠𝖭𝖳𝖤𝖷 𝟣𝟤𝟥 | | `mono` | 𝚀𝚄𝙰𝙽𝚃𝙴𝚇 𝟷𝟸𝟹 |
| `sansbold` | 𝗤𝗨𝗔𝗡𝗧𝗘𝗫 𝟭𝟮𝟯 | | `smallcaps` | ǫᴜᴀɴᴛᴇx |
| `sansitalic` | 𝘘𝘜𝘈𝘕𝘛𝘌𝘟 | | `circled` | ⓆⓊⒶⓃⓉⒺⓍ ①②③ |
| `sansbolditalic` | 𝙌𝙐𝘼𝙉𝙏𝙀𝙓 | | | |

With `template_edit = true` the editor in Settings → Telegram has a toolbar: **B I U S Mono Spoiler Quote** wrap the selected text in the tag, **Aa Letters** changes the selected text (or all of it) to a style, and **Normal letters** changes it back. **Back to the script's template** drops the user's changes. Styled letters count double in Telegram's 4 096-character limit.

## Auto Trading

**Live Chart → Auto Trading is coming soon.** Pine script signals cannot be traded by the app's Auto Trading yet; for now they go to Telegram only. This guide will explain it when it is ready.

## The example script: QUANTEX TELEGRAM DEMO

A test script with every setting. Strategy: a fast EMA above / below a slow EMA, a strong candle in that direction and RSI on the same side. The signal comes while the candle runs (30 to 20 seconds before it closes) for the next candle, and never repaints. It is meant for testing the connection, **not** as a proven strategy.

```pine
//@version=6
// QUANTEX TELEGRAM DEMO: Pine Script → Telegram on the QUANTEX Live Chart.
// The telegram.* functions exist only on the QUANTEX Live Chart (TradingView does not know them).
// Guide: https://quantexbot.pro/docs/pine-telegram
// The signal comes while the candle is still running (by default 30 to 20 seconds before it closes) for a trade on the
// NEXT candle. The moment it appears it is fixed (varip): it never disappears, moves or changes afterwards.
indicator("QUANTEX TELEGRAM DEMO", overlay = true, max_labels_count = 300)

// ---------------------------------------------------------------- 1. Inputs (Settings → Inputs)
grpS = "Strategy"
fastLen = input.int(5, "Fast EMA", minval = 1, group = grpS)
slowLen = input.int(13, "Slow EMA", minval = 2, group = grpS)
rsiLen = input.int(7, "RSI length", minval = 2, group = grpS)
rsiMid = input.float(50, "RSI middle line", minval = 1, maxval = 99, group = grpS)
bodyMin = input.float(30, "Candle body at least (% of its range)", minval = 0, maxval = 100, group = grpS)

grpW = "Signal time"
entryIn = input.string("next", "Entry", options = ["next", "running"], group = grpW,
     tooltip = "next: the signal comes while the candle runs (the window below), the trade is the next candle. running: the signal comes at the start of a candle (decided on the candle that closed) and the trade is that candle.")
winFrom = input.int(30, "Signal window starts (seconds before the close)", minval = 5, maxval = 55, group = grpW)
winTo = input.int(20, "Signal window ends (seconds before the close)", minval = 1, maxval = 50, group = grpW)

grpT = "Telegram"
expiryIn = input.int(1, "Expiry (candles)", minval = 1, maxval = 5, group = grpT)
resultIn = input.string("candle", "Result", options = ["candle", "script", "none"], group = grpT,
     tooltip = "candle: the Live Chart reads the result candle the moment it closes. script: this script's own WIN / LOSS (telegram.result). none: no results.")
mtgIn = input.int(1, "Martingale steps", minval = 0, maxval = 3, group = grpT)
oneIn = input.string("multiple", "Signals", options = ["multiple", "single"], group = grpT,
     tooltip = "multiple: every open chart sends its signals. single: after a signal no other signal goes (from any chart with this script) until its result is sent.")
userIn = input.string("@quantex", "Username in the messages", group = grpT)
userEdit = input.bool(false, "Let the user change the username in Settings → Telegram", group = grpT)
tplEdit = input.bool(false, "Let the user edit the templates in Settings → Telegram", group = grpT)

isRun = entryIn == "running"
// the candle the result is read from, counted from the signal's candle (0 = that candle itself)
resCandle = (isRun ? 0 : 1) + expiryIn - 1

// ---------------------------------------------------------------- 2. Telegram rules (Settings → Telegram shows them)
telegram.setup(entry = entryIn, result = resultIn, result_candle = resCandle, martingale = mtgIn, signals = oneIn,
     username = userIn, username_edit = userEdit, template_edit = tplEdit)

// ---------------------------------------------------------------- 3. Templates (two or more: the user picks one)
telegram.template("signal", "Classic", "📊 {script}\n\n💷 PAIR: {pair}\n⏰ TIME: {time}\n⌛ EXPIRY: {timeframe}\n{arrow} DIRECTION: {direction}\n\n{username}")
telegram.template("signal", "Compact", "{arrow} {pair} · {timeframe} · {time} · {direction}\n{username}")
telegram.template("signal", "Styled", "🔥 <b>𝗤𝗨𝗔𝗡𝗧𝗘𝗫 𝗦𝗜𝗚𝗡𝗔𝗟</b>\n\n💷 {pair|sansbold}\n⏰ {time|sansbold} · {timeframe|sansbold}\n{arrow} <b>{direction|sansbold}</b>\n📝 {message}\n\n<i>{username}</i>")
telegram.template("result", "Classic", "{result_icon} {result}\n\n💷 {pair} · {direction}\n⏰ {time}\n\n{username}")
telegram.template("result", "Styled", "{result_icon} <b>{result|sansbold}</b>\n💷 {pair|sansbold} · {direction|sansbold}\n<i>{username}</i>")

// ---------------------------------------------------------------- 4. Strategy
emaF = ta.ema(close, fastLen)
emaS = ta.ema(close, slowLen)
rsi = ta.rsi(close, rsiLen)
rng = high - low
strong = rng > 0 and math.abs(close - open) / rng * 100 >= bodyMin
callRaw = emaF > emaS and close > open and strong and rsi > rsiMid
putRaw = emaF < emaS and close < open and strong and rsi < rsiMid
plot(emaF, "Fast EMA", color.new(color.teal, 0), 1)
plot(emaS, "Slow EMA", color.new(color.orange, 0), 1)

// ---------------------------------------------------------------- 5. One trade at a time
var int watchBar = na      // bar_index of the candle whose close gives the result
var int watchDir = 0       // 1 = CALL, -1 = PUT
var int watchStep = 0      // martingale step
var int wins = 0
var int losses = 0
var int draws = 0
free = na(watchBar)

// ---------------------------------------------------------------- 6. The signal, fixed the moment it appears
// varip keeps its value through the ticks of the live candle (QUANTEX also keeps it after the candle closes). Store
// candle times (time), never bar_index: bar_index moves when older candles load.
varip int liveFrom = 0     // time of the first candle this chart saw live
varip int lockT = 0        // time of the candle whose signal was fixed
varip int lockDir = 0      // 1 = CALL, -1 = PUT
if barstate.isrealtime and liveFrom == 0
    liveFrom := time
secLeft = (time_close - timenow) / 1000
inWindow = barstate.isrealtime and secLeft <= winFrom and secLeft >= winTo
if not isRun and inWindow and free and lockT != time
    if callRaw
        lockT := time
        lockDir := 1
    else if putRaw
        lockT := time
        lockDir := -1
wasLive = liveFrom > 0 and time >= liveFrom
// next: candles this chart saw live use the fixed signal; older candles (no record of their seconds) use their close
// running: decided on the candle that closed ([1]), shown on the new candle from its first tick
callSig = free and (isRun ? callRaw[1] : wasLive ? lockT == time and lockDir == 1 : callRaw)
putSig = free and not callSig and (isRun ? putRaw[1] : wasLive ? lockT == time and lockDir == -1 : putRaw)

msg = "EMA " + str.tostring(fastLen) + "/" + str.tostring(slowLen) + " · RSI " + str.tostring(isRun ? rsi[1] : rsi, "#.0")
telegram.call(callSig, msg)
telegram.put(putSig, msg)
plotshape(callSig, "CALL", shape.labelup, location.belowbar, color.new(color.teal, 0), text = "CALL", textcolor = color.white, size = size.small)
plotshape(putSig, "PUT", shape.labeldown, location.abovebar, color.new(color.red, 0), text = "PUT", textcolor = color.white, size = size.small)

if callSig or putSig
    watchDir := callSig ? 1 : -1
    watchStep := 0
    watchBar := bar_index + resCandle

// ---------------------------------------------------------------- 7. Result: the result candle has closed
if not na(watchBar) and bar_index == watchBar and barstate.isconfirmed
    won = watchDir == 1 ? close > open : close < open
    doji = close == open
    if won or doji or watchStep >= mtgIn
        outcome = doji ? "draw" : won ? "win" : "loss"
        telegram.result(true, outcome, watchStep)
        wins += outcome == "win" ? 1 : 0
        losses += outcome == "loss" ? 1 : 0
        draws += outcome == "draw" ? 1 : 0
        txt = (doji ? "DRAW" : won ? "WIN" : "LOSS") + (watchStep > 0 and won ? " MTG " + str.tostring(watchStep) : "")
        label.new(bar_index, watchDir == 1 ? high : low, txt, style = watchDir == 1 ? label.style_label_down : label.style_label_up,
             color = doji ? color.gray : won ? color.new(color.green, 0) : color.new(color.red, 0), textcolor = color.white, size = size.tiny)
        watchBar := na
    else
        watchStep += 1
        watchBar := bar_index + 1

// ---------------------------------------------------------------- 8. Panel
var table panel = table.new(position.top_right, 2, 6, color.new(#0f172a, 10), color.gray, 1, color.new(color.gray, 60), 1)
if barstate.islast
    total = wins + losses + draws
    table.cell(panel, 0, 0, "TELEGRAM DEMO", text_color = color.white, text_size = size.small)
    table.merge_cells(panel, 0, 0, 1, 0)
    table.cell(panel, 0, 1, "Signal", text_color = color.silver, text_size = size.small)
    table.cell(panel, 1, 1, isRun ? "Candle start" : str.tostring(winFrom) + "–" + str.tostring(winTo) + " s left", text_color = color.white, text_size = size.small)
    table.cell(panel, 0, 2, "Results", text_color = color.silver, text_size = size.small)
    table.cell(panel, 1, 2, str.tostring(total), text_color = color.white, text_size = size.small)
    table.cell(panel, 0, 3, "Win", text_color = color.silver, text_size = size.small)
    table.cell(panel, 1, 3, str.tostring(wins), text_color = color.teal, text_size = size.small)
    table.cell(panel, 0, 4, "Loss / Draw", text_color = color.silver, text_size = size.small)
    table.cell(panel, 1, 4, str.tostring(losses) + " / " + str.tostring(draws), text_color = color.red, text_size = size.small)
    table.cell(panel, 0, 5, "Win rate", text_color = color.silver, text_size = size.small)
    table.cell(panel, 1, 5, wins + losses > 0 ? str.tostring(wins / (wins + losses) * 100, "#.0") + " %" : "—", text_color = color.white, text_size = size.small)
```

### What each part does

**Header**: `//@version=6` is Pine v6. `indicator(…, overlay = true, max_labels_count = 300)` draws on the price chart and keeps up to 300 result labels.

**1. Inputs (Strategy)**: `input.int` / `input.float` are the strategy numbers: fast and slow EMA, RSI length, RSI middle line, the minimum candle body (% of its range).

**Signal time**: `entryIn` = `next` (the signal comes while the candle runs, the trade is the next candle) or `running` (the signal comes at the start of a candle, decided on the candle that closed, and the trade is that candle). `winFrom` / `winTo` = the window in seconds before the close in which a signal may come (30 → 20).

**Telegram**: `expiryIn` (trade length in candles), `resultIn` (candle / script / none), `mtgIn` (martingale steps), `oneIn` (multiple / single), `userIn` (the username in the messages), `userEdit` (show the Username box in Settings → Telegram), `tplEdit` (show the template editor).

`isRun` is true for a running-candle entry. `resCandle` = which candle gives the result: for `next` the trade candle is the candle after the signal (1), for `running` the signal's own candle (0); a longer expiry adds candles.

**2. telegram.setup()**: passes all these rules to the Live Chart. They come from inputs, so the user changes them in Settings → Inputs; Settings → Telegram shows them under "Set by the script", the Username box only when `userEdit` is on and the template editor only when `tplEdit` is on.

**3. telegram.template()**: three signal templates (Classic, Compact, Styled) and two result templates (Classic, Styled). Because there are two or more of each, Settings → Telegram shows a template switch with a preview. "Styled" uses HTML tags and letter styles (`{pair|sansbold}`).

**4. Strategy**: `ta.ema` and `ta.rsi` give the lines; `strong` = the candle's body is at least `bodyMin` % of its range; `callRaw` / `putRaw` are the buy / sell conditions of a candle. The two `plot` lines draw the EMAs.

**5. One trade at a time**: `var int watchBar` keeps the bar of the candle whose close gives the result (`na` = no open trade), `watchDir` its direction, `watchStep` its martingale step; `wins`, `losses`, `draws` count results for the panel. `free` = no trade is open, so a new signal may come.

**6. The signal, fixed the moment it appears**:
- `liveFrom`, `lockT`, `lockDir` are `varip`: they keep their value through the ticks of the live candle, and QUANTEX keeps them after it closes. They hold candle times, never `bar_index`.
- `liveFrom` = the first candle this chart saw live. `secLeft` = seconds left on the running candle (`time_close − timenow`). `inWindow` = the running candle is between `winFrom` and `winTo` seconds before its close.
- In the window, with no open trade and no signal fixed on this candle yet, the first tick where `callRaw` (or `putRaw`) is true fixes the signal: `lockT := time`, `lockDir := 1` (or −1). From then on it stays, whatever the next ticks do.
- `wasLive` = this candle was seen live. `callSig` / `putSig`: for `running` the condition of the closed candle (`callRaw[1]`); for `next` the fixed signal on candles seen live, and the closed-candle condition on older candles.
- `telegram.call` / `telegram.put` send the signals with a short message (EMAs and RSI); `plotshape` draws the CALL / PUT marks. When a signal comes, `watchBar` is set to the result candle.

**7. Result**: when the result candle has closed (`barstate.isconfirmed`): WIN if it closed with the signal, DRAW on open = close, otherwise LOSS or (with martingale steps left) the next candle is watched. `telegram.result` reports it (used when "Result" is `script`; with `candle` the Live Chart reads the candle itself), `label.new` draws WIN / LOSS / DRAW, and the counters go up.

**8. Panel**: a table in the top right with the signal time, the number of results, wins, losses / draws and the win rate of the loaded candles.

## When something goes wrong

| Message | What to do |
|---|---|
| This script has no Telegram settings | Add `telegram.*` to the script (see above) or use a script that has them. |
| The bot token is wrong | Copy the token again from @BotFather. |
| Chat not found | Check the chat ID; the bot must be in that chat. |
| The bot cannot post there | Make the bot an admin of the channel / group, or press Start in a private chat with it. |
| Telegram says too many messages | Telegram's own limit: fewer signals or fewer scripts on one chat. |
| Nothing arrives | The chart with the script must be open, the script shown (not hidden) and the switch on. With `signals = "single"` the next signal waits for the last one's result. |
| The result came late | Keep the chart's tab visible: browsers slow down background tabs. |

[⬅ Pine Script](17-pine-script.md) · [Next: QX Script ➡](19-qx-script.md)

---

<div align="center"><sub>QUANTEX · <a href="https://quantexbot.pro">quantexbot.pro</a> · <a href="https://t.me/QuantexBinaryTools_bot">@QuantexBinaryTools_bot</a> · <a href="https://t.me/quantexbot1">t.me/quantexbot1</a> · Trading involves risk — signals are analysis, not a guarantee.</sub></div>
