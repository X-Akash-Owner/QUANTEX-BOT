# Download historical candles to CSV — Node.js

Downloads every closed candle of a date range for one pair and saves it as CSV, for Excel, backtests or your own database. Long ranges are fetched in parts automatically.

Endpoint groups: Historical candles. Result: A file like EURUSD_otc_M1_2026-09-01_2026-09-30.csv with time, open, high, low, close, payout and volume.

**How to run:** set `QX_API_KEY` · run: `node export.js EURUSD_otc M1 2026-09-01 2026-09-30`

Files: [`export.js`](export.js)

Needs **Full Market Data API** or **Pro** (historical candles).

Full documentation: [api/README.md](../../../api/README.md)
