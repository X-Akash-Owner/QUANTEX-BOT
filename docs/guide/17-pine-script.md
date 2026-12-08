<sub>[🏠 Home](../../README.md) · [📚 Docs](../README.md) · [📘 User Guide](../user-guide.md) · [🤖 Auto Trading](14-auto-trading.md) · [🧩 Studio](../studio.md) · [🔌 API](../../api/README.md) · [💰 Pricing](../pricing.md) · [📝 Changelog](../../CHANGELOG.md)</sub>

# 17 · Pine Script

[⬅ Back to the User Guide](../user-guide.md)

> Run TradingView-style Pine Script indicators on the website Live Chart: plots, signals, zones, labels, tables, inputs and alerts, with a Settings button for every script. What is supported and what is not yet.


The [Live Chart](https://quantexbot.pro/live-chart) runs **Pine Script** indicators (v4, v5 and v6 syntax) next to [QX Script](19-qx-script.md). Paste a script you know from TradingView, press **Check**, and it draws on the QUANTEX candles: lines, histograms, fills, CALL / PUT shapes, labels, boxes and zones, lines, tables (dashboards) and background colours, on the price chart or in its own panel.

QUANTEX reads the script with its own interpreter and never runs it as program code, so a published script cannot reach your account or data.

## Add a script

1. Open **Indicators → My scripts** and press **New script**, or **Upload file** (`.pine` / `.txt`, up to 100 KB).
2. Paste the Pine code (or pick an example under **Examples…**) and press **Check**. You see what the script draws (plots, shapes, labels, boxes, tables, inputs, alerts) or the line of the first error.
3. Press **Save & add to chart**. Tick **Publish** to share it with all users in **Community**.
4. **Open source** (on by default): others can read and copy the code. Switch it off to publish a **protected** script: others can add it and change its inputs and style, but the code is never sent to them (only a packed program the chart runs). Only Pine Script can be protected. (The packed program hides the text, comments and names; someone very determined could still study its logic.)

In **My scripts** each script has a switch: **on** shows it on this chart, **off** hides it and keeps its settings. **Edit**, **Delete** and **Publish** work as before. Charts that show a script take the new version when you save it.

## Settings of a script

Every indicator name on the chart has a **⚙ Settings** button (also in the indicator's menu and in **Indicators → On the chart**):

| Tab | What you can change |
|---|---|
| **Inputs** | every `input.*()` of the script: numbers (with their min / max / step), on / off, lists (`options`), text, colours with opacity, price source (`close`, `hl2` …), time. Grouped and on one row as `group` / `inline` say. |
| **Style** | each plot: show / hide, colour, opacity, width and style (line, step line, histogram, columns, area, circles, crosses); each shape, level (`hline`), fill, background and bar colour: show / hide and colour. |
| **Display** | only what the script draws: labels, lines, boxes / zones, tables / panels and alert notes on / off. Where a panel sits and how big its text is are set by the script itself (for example a "Panel position" input), so it looks the way its author made it. |

Changes apply at once and are kept in this browser. **Reset to defaults** goes back to the values written in the script.

## QUANTEX scripts (store)

**Indicators → QUANTEX** lists the scripts made by QUANTEX. **Free** ones have an **Add** button. A **paid** script shows its price: **Buy** opens **Dashboard → Chart scripts**, where you choose Binance Pay or USDT (TRC20 / BEP20), send the exact amount and paste the transaction ID, as for a plan. When the payment is confirmed the script is yours for good (one payment, lifetime access) and **Add** appears. **Open source** scripts can be copied to **My scripts**; **protected** ones run and keep their own settings, without showing the code.

## Telegram

A script can send its signals and results to your own Telegram bot with the QUANTEX `telegram.*` functions (**⚙ Settings → Telegram**), also signals that come before the candle closes and never repaint. A script without them shows how to add them. Every function, setting and a full example script: [Pine Script → Telegram](18-pine-telegram.md). Live Chart → Auto Trading: coming soon.

## What works

| Part | Supported |
|---|---|
| Language | variables, `var`, `varip`, `:=` `+=` …, `if` / `else if` / `else`, `switch`, `for … to … by`, `for … in`, `while`, `break` / `continue`, ternary `?:`, `and` / `or` / `not`, history `x[n]` of any value, your own functions (also several lines, defaults, named arguments, tuples `[a, b] = f()`), `type` (objects), `method`, `enum` |
| Inputs | `input()`, `input.int`, `.float`, `.bool`, `.string`, `.color`, `.source`, `.timeframe`, `.session`, `.symbol`, `.time`, `.price`, `.text_area`, `.enum` |
| ta.* | `sma` `ema` `rma` `wma` `hma` `swma` `alma` `linreg` `stdev` `variance` `dev` `highest` `lowest` `highestbars` `lowestbars` `range` `change` `mom` `roc` `rsi` `tr` `atr` `stoch` `cci` `wpr` `cmo` `tsi` `cog` `median` `percentrank` `correlation` `macd` `bb` `bbw` `kc` `kcw` `dmi` `supertrend` `sar` `crossover` `crossunder` `cross` `rising` `falling` `barssince` `valuewhen` `pivothigh` `pivotlow` `cum` `max` `min`, and `math.sum` |
| Other | `math.*`, `str.*` (`format`, `tostring`, `split` …), `color.*` (`new`, `rgb`, `from_gradient` …), `array.*`, `map.*`, `nz` `na` `fixnan`, `time` / `timestamp` / `year` … `hour` / `minute`, `timeframe.*`, `syminfo.*`, `barstate.*`, `bar_index`, `last_bar_index` |
| Drawing | `plot` (all styles, colour per candle, `offset`), `plotshape`, `plotchar`, `plotarrow`, `plotcandle`, `plotbar`, `hline`, `fill` (also gradient), `bgcolor`, `barcolor`, `label.*`, `line.*`, `box.*`, `linefill.*`, `table.*` (cells, colours, merged cells), `chart.point.*` |
| Alerts | `alertcondition()` and `alert()`: when they fire on the newest candle the chart shows a note (switch it off under **Display**) |

Pine v4 names without a namespace (`sma()`, `security()`, `study()`, `iff()`, `input(…, type=input.integer)`) work too.

## Not supported yet

| Feature | What happens |
|---|---|
| `request.security()` with **another timeframe or symbol** | returns `na` and shows a warning (the chart's own timeframe works) |
| other `request.*` (financial, economic, dividends …) | `na` with a warning |
| `strategy.*` orders and the Strategy Tester | the script runs, plots and drawings show, orders are ignored (warning) |
| real volume | the broker sends none, so `volume` is an **estimate**: the range of each candle in ticks, which moves like the tick volume TradingView shows for forex. `ta.vwap` (from the start of each day, or `anchor`, with `stdev_mult` bands), `ta.obv`, `ta.accdist`, `ta.pvt`, `ta.mfi` and `ta.vwma` work on it, so results can differ a little from TradingView. `ta.nvi`, `ta.pvi`, `ta.wad`, `ta.wvad`, `ta.iii` are `na`. |
| `matrix.*`, `polyline.*`, `import` of libraries | an error that names the feature |
| `varip` tick memory | keeps its value through the ticks of the live candle and after the candle closes (numbers, true / false, text; arrays and objects work like `var`). Candles from before the chart was opened have no record of their ticks |

A warning appears in the editor after **Check** and in the **Settings** dialog.

## Limits

100 000 characters per script, the last 5 000 candles, up to 500 labels, lines and boxes per script (`max_labels_count` …, default 50), 100 000 loop steps per candle and 10 scripts on one chart. Scripts run in the background of the page (a Web Worker), so even a heavy script does not freeze the chart; a script that calculates too much stops with a message.

> Pine Script® is a trademark of TradingView, Inc. QUANTEX is not affiliated with TradingView; this is an independent implementation of the documented language. Signals from scripts are analysis, not a guarantee. Binary options carry a high risk.

[⬅ Indicator Marketplace](16-indicator-marketplace.md) · [Next: Pine Script → Telegram ➡](18-pine-telegram.md)

---

<div align="center"><sub>QUANTEX · <a href="https://quantexbot.pro">quantexbot.pro</a> · <a href="https://t.me/QuantexBinaryTools_bot">@QuantexBinaryTools_bot</a> · <a href="https://t.me/quantexbot1">t.me/quantexbot1</a> · Trading involves risk — signals are analysis, not a guarantee.</sub></div>
