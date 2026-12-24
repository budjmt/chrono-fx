"""Offline acceptance examples from the handoff extracts. No cache reads or writes."""
import csv
import runpy
from datetime import date
from fractions import Fraction as F
from pathlib import Path

base = Path(__file__).resolve().parents[2]


def source(task, name):
    path, = base.glob(f"R-{task:03}-*/data/{name}")
    return path


def records(task, name):
    with source(task, name + ".csv").open() as f:
        return list(csv.DictReader(f))


def keyed(rows, *keys):
    index = {tuple(r[k] for k in keys): r for r in rows}
    assert len(index) == len(rows), keys
    return index


# Place and unit remain part of the key even for the same currency.
ppp = keyed(records(63, "benchmark"), "economy", "unit")
assert len(ppp) == 6
assert {(r["year"],r["measure"],r["release"]) for r in ppp.values()} == {
    ("2021","PA.NUS.PRVT.PP","2026-12-16")}
h = {k:F(r["local_per_international_dollar"]) for k,r in ppp.items()}
assert round(100*h["PRT","EUR"]/h["DEU","EUR"],2) == F("82.47")
assert round(100*h["IND","INR"]/h["USA","USD"],2) == F("1946.90")

samples = keyed(records(141,"sample"), "date")
assert ("1946-07-14",) not in samples
assert F(samples["1946-07-31",]["P_per_AP"]) * 200000000 == 4*10**29
assert F(samples["1946-07-13",]["AP_per_USD"]) == 19000000

osaka = keyed(records(143,"osaka"),"year")
native = keyed(records(149,"historical"),"record")
assert len(osaka) == 54
for (year,), r in osaka.items():
    original = native[r["record"],]
    assert original["Item_Years"] == year and original["Variety"] == "Glutinous"
    assert original["Original Measure"] == "Kyoto Rice Koku"
    assert original["Item_Value_Original"] == r["monme_per_kyoto_rice_koku"]
    assert (r["scope"] == "local") == (1818 <= int(year) <= 1867)

holdings = keyed(records(148,"pilot"),"asset")
assert {k[0] for k in holdings} == set("BTC ETH DOGE LTC XRP SOL USDC USDT".split())
quotes = keyed(records(148,"options-sample"),"asset","day")
for (a,), row in holdings.items():
    assert (date.fromisoformat(row["last_day"])-date.fromisoformat(row["first_day"])).days+1 == int(row["days"])
    start = F(quotes[a.lower(),"2025-01-01"]["PriceUSD"])
    for day, month in [("2025-06-01","June"),("2025-12-31","December")]:
        end = F(quotes[a.lower(),day]["PriceUSD"])
        assert round(100*end/start,2) == F(row["USD_100_held_to_"+month])
assert round(100*F(quotes["usdt","2023-03-11"]["PriceUSD"])/F(quotes["usdc","2023-03-11"]["PriceUSD"]),2) == F("103.83")

annual = keyed(records(149,"ratios"),"series","year")
assert len(annual) == 131
for code, expected in [("APU0000701312","20.22"),("APU0000702111","38.73"),("APU000072610","29.28")]:
    def price(y):
        r = annual[code,y]
        return F(r["sum_milli_USD"])/F(r["divisor"])
    assert round(10*price("2024")/price("1980"),2) == F(expected)
    assert (code,"2025") not in annual

for task, name in [(146,"redemption.py"),(150,"check.py"),(150,"local_examples.py"),(150,"join.py")]:
    runpy.run_path(str(source(task, name)))
runpy.run_path(str(source(150,"timeline.py")))
runpy.run_path(str(source(150,"priority.py")))
runpy.run_path(str(source(150,"mon-markets.py")))
runpy.run_path(str(source(150,"extension-check.py")))
runpy.run_path(str(source(142,"coverage.py")))
runpy.run_path(str(source(143,"barley.py")))
runpy.run_path(str(source(149,"quarters.py")))
runpy.run_path(str(source(143,"regional.py")))
runpy.run_path(str(source(150,"links.py")))
runpy.run_path(str(source(150,"lisbon-check.py")))
print("Offline examples checked across all eleven handoffs.")
