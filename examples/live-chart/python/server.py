"""
QUANTEX API - server for index.html (Python 3.8+, Flask)

Serves index.html and the data it needs. Your key stays on the server.
Live prices: ONE QUANTEX live socket (wss://live.quantexbot.pro/v1/ticks) for the 20 pairs with the best payout,
shared by every visitor: each tick is passed on to all open charts the moment it arrives (do=events).
Candles and pairs are cached for a moment, so 1 or 1000 visitors make the same few API requests.

Run
  pip install flask requests websocket-client
  export QX_API_KEY="qx_live_..."      (Windows: set QX_API_KEY=qx_live_...)
  python server.py                     then open http://localhost:8000
"""
import json
import os
import queue
import re
import threading
import time
from urllib.parse import urlencode

import requests
import websocket
from flask import Flask, Response, jsonify, request, send_from_directory

QX_API = os.environ.get("QX_API", "https://api.quantexbot.pro/v1")
QX_LIVE = os.environ.get("QX_LIVE", "wss://live.quantexbot.pro/v1/ticks")
KEY = os.environ["QX_API_KEY"]
BROKER = os.environ.get("QX_BROKER", "quotex")              # quotex, tradowix, binolla, olymptrade or pocketoption
TIMEFRAMES = ("M1", "M2", "M3", "M4", "M5", "M7", "M9", "M10", "M15", "M20", "M22", "M30", "M35", "M40", "M50", "H1", "H4")
http = requests.Session()
http.headers["Authorization"] = f"Bearer {KEY}"
app = Flask(__name__)
cache, lock = {}, threading.Lock()
viewers = []                                                # open do=events streams: (pair, queue)


class ApiError(Exception):
    pass


def quantex(path, params, cache_seconds):
    """GET from the QUANTEX API, cached and shared by all visitors."""
    key = path + repr(sorted(params.items()))
    with lock:
        hit = cache.get(key)
        if hit and time.time() - hit[0] < cache_seconds:
            return hit[1]
    body = http.get(QX_API + path, params=params, timeout=15).json()
    if not body.get("ok"):
        raise ApiError(body["error"]["message"])
    with lock:
        cache[key] = (time.time(), body["data"])
    return body["data"]


def best_pairs():
    """The pairs the chart offers: open, best payout first, at most 20 (one live socket carries 20 pairs)."""
    pairs = sorted(quantex("/pairs", {"broker": BROKER, "open": "true"}, 60), key=lambda p: -(p["payout"] or 0))[:20]
    return [{"symbol": p["symbol"], "name": p["name"], "payout": p["payout"]} for p in pairs]


def live_socket():
    """ONE live socket for everybody; every tick goes to the charts of its pair. Reconnects by itself."""
    while True:
        try:
            pairs = ",".join(p["symbol"] for p in best_pairs())
            ws = websocket.create_connection(QX_LIVE + "?" + urlencode({"api_key": KEY, "broker": BROKER, "pairs": pairs}), timeout=60)
            while True:
                msg = json.loads(ws.recv())
                if msg["type"] == "error":
                    print("live socket:", msg["code"], msg["message"])
                elif msg["type"] == "ticks":
                    with lock:
                        targets = list(viewers)
                    for pair, q in targets:
                        mine = [t for t in msg["ticks"] if t.get("symbol") == pair]
                        if mine:
                            q.put(mine)
        except Exception as exc:
            print("live socket closed:", exc)
        time.sleep(2)


@app.get("/")
def index():
    return send_from_directory(os.path.dirname(os.path.abspath(__file__)), "index.html")


@app.get("/api.php")                                      # same address as the PHP version
def api():
    # Only accept what the page needs: nobody can use your key for anything else.
    pair = request.args.get("pair", "")
    pair = pair if re.fullmatch(r"[A-Za-z0-9_]{3,30}", pair) else None
    tf = request.args.get("tf", "M1")
    tf = tf if tf in TIMEFRAMES else "M1"
    limit = max(1, min(1000, int(request.args.get("limit", "500") or 500)))
    what = request.args.get("do")
    if what == "events" and pair:
        return Response(events(pair), mimetype="text/event-stream", headers={"Cache-Control": "no-store"})
    try:
        if what == "pairs":
            return jsonify(ok=True, data=best_pairs())
        if what == "candles":
            if not pair:
                raise ApiError("pair missing")
            data = quantex("/candles", {"broker": BROKER, "pair": pair, "tf": tf, "limit": limit}, 5)
            return jsonify(ok=True, data=[[c["epoch"], c["open"], c["high"], c["low"], c["close"]] for c in data["candles"]])
        raise ApiError("unknown request")
    except (ApiError, requests.RequestException) as e:
        return jsonify(ok=False, error=str(e))


def events(pair):
    q = queue.Queue()
    me = (pair, q)
    with lock:
        viewers.append(me)
    try:
        yield ": live\n\n"
        while True:
            try:
                yield "data: " + json.dumps(q.get(timeout=20)) + "\n\n"
            except queue.Empty:
                yield ": ping\n\n"
    finally:
        with lock:
            viewers.remove(me)


if __name__ == "__main__":
    threading.Thread(target=live_socket, daemon=True).start()
    app.run(host="0.0.0.0", port=int(os.environ.get("PORT", "8000")), threaded=True)
