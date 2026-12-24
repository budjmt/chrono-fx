"""Research only. Compute completed calendar years from the pinned Community pages."""
import csv
import json
import sys
from calendar import isleap
from collections import defaultdict
from datetime import date, timedelta
from decimal import Decimal as D
from pathlib import Path

root = Path(__file__).resolve().parent
cache = Path('.cache/research/R-148/coinmetrics')
with (root / "pilot.csv").open() as f:
    pilot = {r["asset"]: r for r in csv.DictReader(f)}
assert set(pilot) == set("BTC LTC ETH DOGE XRP SOL USDT USDC".split())
data = defaultdict(dict)
for i in range(1, 7):
    page = json.loads((cache / f"compare{i}.json").read_text())
    for row in page["data"]:
        asset = row["asset"].upper()
        if asset not in pilot:
            continue
        day = date.fromisoformat(row["time"][:10])
        value = D(row["PriceUSD"])
        assert day not in data[asset] and value.is_finite() and value > 0
        data[asset][day] = value

result = [["asset", "year", "daily_count", "sum_daily_USD", "mean_USD", "last_day_USD"]]
for asset in sorted(pilot):
    series = data[asset]
    assert min(series).isoformat() == pilot[asset]["first_day"]
    last = max(series)
    assert last.isoformat() == pilot[asset]["last_day"]
    assert len(series) == int(pilot[asset]["days"]) == (last - min(series)).days + 1
    for year in range(min(series).year, last.year + 1):
        start = date(year, 1, 1)
        end = date(year, 12, 31)
        if start < min(series) or end > last:
            continue
        n = 365 + isleap(year)
        total = sum(series[start+timedelta(i)] for i in range(n))
        if year == 2025:
            assert series[end] == D(pilot[asset]["USD_per_asset_2025_12_31"])
        result.append([asset, str(year), str(n), str(total), str(round(total/n, 12)), str(series[end])])
assert len([r for r in result if r[1] == "2025"]) == 8
if "--write" in sys.argv:
    with (root / "full-years.csv").open("w") as f:
        csv.writer(f, lineterminator="\n").writerows(result)
else:
    with (root / "full-years.csv").open() as f:
        assert list(csv.reader(f)) == result
print(len(result)-1, "complete price years checked")
