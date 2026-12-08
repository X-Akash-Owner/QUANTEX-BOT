<sub>[🏠 Home](../../README.md) · [📚 Docs](../README.md) · [📘 User Guide](../user-guide.md) · [🤖 Auto Trading](14-auto-trading.md) · [🧩 Studio](../studio.md) · [🔌 API](../../api/README.md) · [💰 Pricing](../pricing.md) · [📝 Changelog](../../CHANGELOG.md)</sub>

# 19 · QX Script

[⬅ Back to the User Guide](../user-guide.md)

> Write, upload and publish your own indicators and CALL / PUT signals for the website Live Chart with QX Script.


**QX Script** is a small, safe language for your own indicators on the [Live Chart](https://quantexbot.pro/live-chart). Open **Indicators → My scripts**, press **New script** (or **Upload file**), press **Check**, then **Save & add to chart**. Tick **Publish** to share a script with every QUANTEX user in **Community**.

Scripts are read by the chart itself and never run as program code, so a published script cannot reach your account or data.

**Pine Script** works on the same chart too: see [Pine Script on QUANTEX](17-pine-script.md).

## A first script

```
indicator("EMA cross", overlay=true)
fast = ema(close, 9)
slow = ema(close, 21)
plot(fast, "Fast", #22c55e)
plot(slow, "Slow", #ef4444)
signal(crossover(fast, slow), "CALL")
signal(crossunder(fast, slow), "PUT")
```

Every line is either `name = expression` or a function call. `//` starts a comment.

## Values

| Name | Meaning |
|---|---|
| `open` `high` `low` `close` | the candle prices |
| `hl2` `hlc3` `ohlc4` | (high+low)/2, (high+low+close)/3, (open+high+low+close)/4 |
| `bar_index` `time` | candle number, candle time (UTC seconds) |
| `close[1]` | the value one candle back (any value can be shifted: `x[3]`) |
| `na` `true` `false` | no value, 1, 0 |

Operators: `+ - * / %`, `> < >= <= == !=`, `and or not` (or `&& || !`), and `condition ? a : b`.

## Functions

| Function | Result |
|---|---|
| `sma(x, n)` `ema(x, n)` `wma(x, n)` `rma(x, n)` | moving averages |
| `stdev(x, n)` `highest(x, n)` `lowest(x, n)` `sum(x, n)` | over the last n candles |
| `change(x, n)` `mom(x, n)` `roc(x, n)` | difference, momentum, rate of change % |
| `rsi(x, n)` `atr(n)` `tr()` `stoch(close, high, low, n)` | oscillators |
| `crossover(a, b)` `crossunder(a, b)` `cross(a, b)` | 1 on the candle where a crosses b |
| `barssince(cond)` `valuewhen(cond, x)` | candles since cond, last x when cond |
| `abs` `sqrt` `log` `exp` `pow` `round` `floor` `ceil` `sign` `max` `min` `avg` `nz` `na` `iff` | maths |

Lengths `n` go from 1 to 2000.

## Output

| Call | Shows |
|---|---|
| `indicator("Title", overlay=true)` | name; `overlay=false` opens a panel under the chart (e.g. for RSI) |
| `plot(x, "Title", #color, width)` | a line (up to 20) |
| `histogram(x, "Title")` | bars around zero |
| `hline(70, "Title", #color)` | a fixed level |
| `signal(cond, "CALL")` | an arrow on each candle where cond is true: `CALL`/`BUY` up, `PUT`/`SELL` down, other text a dot |

## Limits

300 lines, 20 000 characters, 20 plots and 10 scripts on one chart. Errors show the line number when you press **Check**.

> Signals from scripts are analysis, not a guarantee. Binary options carry a high risk.

[⬅ Pine Script → Telegram](18-pine-telegram.md) · [Next: Referral & promo codes ➡](20-referral-and-promo-codes.md)

---

<div align="center"><sub>QUANTEX · <a href="https://quantexbot.pro">quantexbot.pro</a> · <a href="https://t.me/QuantexBinaryTools_bot">@QuantexBinaryTools_bot</a> · <a href="https://t.me/quantexbot1">t.me/quantexbot1</a> · Trading involves risk — signals are analysis, not a guarantee.</sub></div>
