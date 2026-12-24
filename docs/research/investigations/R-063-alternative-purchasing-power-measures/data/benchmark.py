"""Verify only the reviewed 2021 benchmark. Currency metadata alone cannot backcast a unit."""
import csv
import json
from fractions import Fraction as F
from pathlib import Path

here = Path(__file__).resolve().parent
cache = Path(".cache/research/R-063/wdi")
# Manually checked against the ICP 2021 regional lists cited in REPORT.md.
units = dict(USA=("USD","U.S. dollar"), GBR=("GBP","Pound sterling"), IND=("INR","Indian rupee"),
             JPN=("JPY","Japanese yen"), DEU=("EUR","Euro"), PRT=("EUR","Euro"))
raw = json.loads((cache / "units.json").read_text())
assert raw["pages"] == 1 and raw["source"][0]["id"] == "2"
variables = raw["source"][0]["concept"][0]["variable"]
assert len(variables) == len(units)
for v in variables:
    currency, = [m["value"] for m in v["metatype"] if m["id"] == "CurrencyUnit"]
    assert currency == units[v["id"]][1]
code = "PA.NUS.PRVT.PP"
meta, rows = json.loads((cache / (code + ".json")).read_text(), parse_float=str)
release = "2026-12-16"
assert meta["lastupdated"] == release and meta["sourceid"] == "2"
with (here / "example.csv").open() as f:
    example = {r["economy"]: r for r in csv.DictReader(f)}
assert set(example) == {v["id"] for v in variables} == set(units)
factors = {}
with (here / "benchmark.csv").open("w") as f:
    w = csv.writer(f, lineterminator="\n")
    w.writerow(["release","measure","year","economy","unit","currency_name","region",
                "local_per_international_dollar","obs_status","proposed_tier"])
    for area, (unit, name) in units.items():
        r, = [r for r in rows if r["countryiso3code"] == area and r["date"] == "2021"]
        assert r["indicator"]["id"] == code and r["obs_status"] == ""
        assert F(r["value"]) == F(example[area][code]) > 0 and example[area]["unit"] == unit
        key = (release, code, 2021, area, unit)
        factors[key] = F(r["value"])
        w.writerow([*key, name, "Asia-Pacific" if area == "IND" else "Eurostat-OECD", r["value"], "", "B"])


def compare(q, src, dst):
    if src not in factors or dst not in factors or src[:3] != dst[:3]:
        return None
    return F(q) * factors[dst] / factors[src]


for a in factors:
    for b in factors:
        assert compare(compare(100,a,b),b,a) == 100
        for c in factors:
            assert compare(compare(100,a,c),c,b) == compare(100,a,b)
        for i,bad in enumerate(("other","PA.NUS.PPP",2020,"","TRL")):
            changed = (*a[:i],bad,*a[i+1:])
            assert compare(100,changed,b) is None and compare(100,b,changed) is None
de, pt = [k for k in factors if k[-1] == "EUR"]
assert round(compare(100,de,pt),2) == F("82.47")
print("6 participating economies, 36 routes, 216 triangle checks and 360 rejection tests")
