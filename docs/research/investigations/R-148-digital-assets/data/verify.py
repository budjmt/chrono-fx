"""Read-only API snapshot checks. No exchange prices copied into the report."""
from csv import writer
from datetime import date, datetime, timedelta, timezone
from decimal import Decimal as D
import json
from pathlib import Path
from statistics import median

out = Path(__file__).resolve().parent
cache = Path(".cache/research/R-148")
cm = cache / "coinmetrics"
pairs = dict(btc="XXBTZUSD", eth="XETHZUSD", doge="XDGUSD", ltc="XLTCZUSD",
             xrp="XXRPZUSD", sol="SOLUSD", usdc="USDCUSD", usdt="USDTZUSD")
names = dict(btc="Bitcoin", eth="Ethereum", doge="Dogecoin", ltc="Litecoin",
             xrp="XRP", sol="Solana", usdc="USDC (USD Coin)", usdt="Tether")
identity = json.loads((cm / "assets.json").read_text())["data"]
assert len(identity) == 8 and {r["asset"]: r["full_name"] for r in identity} == names
last = date(2026, 12, 21)
day = timedelta(days=1)
prices = {a: {} for a in names}
for i in range(1, 7):
    for row in json.loads((cm / f"compare{i}.json").read_text())["data"]:
        a = row["asset"]
        if a not in prices:
            continue
        assert row["time"][10:] == "T00:00:00.000000000Z"
        t, p = date.fromisoformat(row["time"][:10]), D(row["PriceUSD"])
        assert t not in prices[a] and t <= last and p.is_finite() and p > 0
        prices[a][t] = p
assert sum(map(len,prices.values())) == 34310

with (out / "verification.csv").open("w") as dest:
    w = writer(dest, lineterminator="\n")
    w.writerow(["asset","provider_name","kraken_key","first","last","days","median_abs_pct",
                "worst_date","worst_signed_pct","over_one_pct","previous_day_median_abs_pct"])
    for asset, pair in pairs.items():
        quotes = prices[asset]
        assert max(quotes) == last and len(quotes) == (last - min(quotes)).days + 1
        raw = json.loads((cache / "kraken" / (asset + ".json")).read_text())
        assert not raw["error"] and set(raw["result"]) == {pair, "last"}
        delta, shifted = {}, []
        for row in raw["result"][pair][:-1]:  # discard current, incomplete candle
            stamp, _, high, low, close, _, _, trades = row
            assert stamp % 86400 == 0 and trades > 0 and 0 < D(low) <= D(close) <= D(high)
            t = datetime.fromtimestamp(stamp, timezone.utc).date()
            assert t <= last and t not in delta
            delta[t] = (D(close) / quotes[t] - 1) * 100
            shifted.append(abs((D(close) / quotes[t-day] - 1) * 100))
        assert min(delta) == date(2025,1,1) and max(delta) == last and len(delta) == 720
        worst = max(delta, key=lambda d: abs(delta[d]))
        vals = list(map(abs, delta.values()))
        w.writerow([asset,names[asset],pair,min(delta),max(delta),len(delta),round(median(vals),6),
                    worst,round(delta[worst],6),sum(v > 1 for v in vals),round(median(shifted),6)])


def convert(qty, src, dst, t):
    if t > last or any(t not in prices.get(a, {}) for a in (src, dst)):
        return None
    return D(qty) * prices[src][t] / prices[dst][t]


for a in prices:
    assert convert(1,a,a,min(prices[a])-day) is None
    for b in prices:
        for q in ("1","0.00000001","100000000000"):
            v = convert(q,a,b,last)
            assert v > 0 and abs(convert(v,b,a,last) / D(q) - 1) < D("1e-24")
assert convert(1,"doge","btc",last+day) is None
assert convert(1,"btc","X-XBT",last) is None
assert round(convert(100,"usdt","usdc",date(2023,3,11)),2) == D("103.83")
del prices["usdt"][last-day]
assert convert(1,"btc","usdt",last-day) is None
print("Verified 8 identities, 5760 matched daily closes, 192 cross-rate round trips and rejection cases")
