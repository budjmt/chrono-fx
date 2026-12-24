"""Offline tests of the proposed selection and fixed-quantity rule. Run from any directory."""
import csv
import json
from collections import defaultdict
from fractions import Fraction as F
from pathlib import Path
from statistics import geometric_mean

here = Path(__file__).resolve().parent
units = dict(bread="kg", rice="kg", energy="kWh", land="ha", rent="month")
units["skilled-labour"] = "day"
reference = defaultdict(dict)
markets = defaultdict(dict)
with (here/"benchmarks.csv").open() as f:
    for r in csv.DictReader(f):
        g, m, y = r["measure"], r["market"], int(r["year"])
        assert r["role"] in ("reference","local") and r["tier"] in ("C","D")
        assert r["unit"] == units[g] and r["period"].split("-")[0] == str(y)
        assert y not in markets[g,m] and r["locator"]
        r["price"] = F(int(r["numerator"]),int(r["divisor"]))
        assert r["price"] > 0
        if r["locator"].endswith(" P"):
            assert r["role"] == "local"
            continue  # Retain provisional prices in the CSV for audit only.
        markets[g,m][y] = r
        if r["role"] == "reference":
            assert y not in reference[g]
            reference[g][y] = r

assert sum(map(len,markets.values())) == 1000
assert sum(map(len,reference.values())) == 796
assert set(reference) == set(units)
for name,a,b in [("land",2011,2024),("bread",1818,2024),("rent",2015,2025)]:
    assert set(reference[name]) == set(range(a,b+1))
assert set(reference["energy"]) == {1902,1907,1912,1917} | set(range(1920,2025))
assert set(reference["skilled-labour"]) == set(range(1860,1881)) | set(range(2021,2026))
rice = set(reference["rice"])
assert len(rice)==429 and min(rice)==1265
assert {y for y in rice if y>=1669} == set(range(1670,1915)) | set(range(1960,2026))


for measure,segments in {
    "bread": [(1869,"England"),(1912,"Sydney"),(1970,"US cities"),(2024,"UK")],
    "rice": [(1869,"England"),(1900,"San Francisco"),(1914,"Calcutta"),(2025,"Bangkok")],
    "energy": [(1970,"US residential"),(2009,"US EIA residential"),(2024,"US city average")],
    "skilled-labour": [(1880,"US manufacturing"),(2025,"US employees")],
    "land": [(2024,"Spain")],
    "rent": [(2025,"England")],
}.items():
    for year,row in reference[measure].items():
        assert row["market"] == next(m for cap,m in segments if year <= cap)


def reprice(amount, a, b):
    """Input and output in the two quoted currencies, before any outside FX steps."""
    if a["measure"] != b["measure"] or a["unit"] != b["unit"]:
        raise ValueError("Incompatible quantities")
    return amount / a["price"] * b["price"]


def compare(amount, measure, start, end, market=None):
    data = reference[measure] if market is None else markets[measure,market]
    a,b = data[start],data[end]
    lo,hi = sorted((start,end))
    flags = []
    if a["market"] != b["market"]:
        flags.append("market or series change")
    if measure == "energy" and any(lo < y <= hi for y in (1950,1960)):
        flags.append("coverage change")
    if any(y not in data for y in range(lo+1,hi)):
        flags.append("gap")
    if measure == "skilled-labour" and a["basis"] != b["basis"]:
        flags.append("recorded day vs eight hours")
    tier = "D" if flags or "D" in (a["tier"],b["tier"]) else "C"
    return reprice(amount,a,b), b["currency"], tier, flags


pairs = 0
for data in reference.values():
    for a in data.values():
        for b in data.values():
            assert reprice(reprice(10,a,b),b,a) == 10
            pairs += 1
print(pairs,"ordered reference pairs including same-year checks")
for g,y,m in [("rice",1669,None),("rice",1930,None),("rice",2001,"US city average"),
              ("bread",1970,"UK"),("skilled-labour",1900,None),("energy",1985,"US city average"),
              ("rent",2026,None),("land",2010,None),("energy",2010,"US EIA residential")]:
    try:
        compare(10,g,y,y,m)
    except KeyError:
        continue
    raise AssertionError((g,y,m))
for b in [reference["rice"][2024],dict(reference["bread"][2024],unit="loaf")]:
    try:
        reprice(1,reference["bread"][2024],b)
    except ValueError:
        continue
    raise AssertionError(b)
assert compare(F("1.65"),"skilled-labour",1860,2025) == (
    F("232.96"),"USD","D",["market or series change","gap","recorded day vs eight hours"])
assert compare(F("0.056"),"bread",1913,2024)[:3] == (F("0.45359237")*F("1.75"),"GBP","D")
assert compare(12325,"land",2011,2024) == (12778,"EUR","C",[])
assert compare(F("0.0739"),"energy",1985,1985) == (F("0.0739"),"USD","C",[])
for y in [1950,1960]:
    assert compare(1,"energy",y,y-1)[3] == ["coverage change"]
assert compare(1,"rice",1914,1960)[3] == ["market or series change","gap"]

# Diagnostic only. history.fx annual values are units per dollar. Ignore all anchors.
history = json.loads((here.parents[4]/"static/data/core/history.json").read_text(),parse_float=F)
assert history["version"] == "history-5f955500625e"


def usd(r):
    series = history["fx"][r["currency"]]
    i = int(r["year"]) - series["start"]
    if 0 <= i < len(series["values"]) and series["values"][i]:
        return r["price"] / series["values"][i]


for g,a,b in [("bread","England","Sydney"),("bread","Sydney","US cities"),
              ("bread","US cities","UK"),("bread","UK","US city average"),
              ("rice","England","San Francisco"),("rice","San Francisco","Calcutta"),
              ("rice","Calcutta","Bangkok"),("rice","Bangkok","US city average"),
              ("energy","US residential","US EIA residential"),
              ("energy","US EIA residential","US city average"),
              ("skilled-labour","US manufacturing","US employees")]:
    x,z = markets[g,a],markets[g,b]
    years = sorted(y for y in x.keys() & z.keys() if usd(x[y]) and usd(z[y]))
    ratios = [usd(z[y])/usd(x[y]) for y in years]
    print(g,a,"to",b,len(years),end=" ")
    if ratios:
        print(years[0],years[-1],"min/GM/max",
              *(format(float(t),".3f") for t in (min(ratios),geometric_mean(ratios),max(ratios))))
    else:
        print("no overlap")
for g,ref,local in [("energy","32.53","29.28"),("bread","23.33","38.73"),("rice","14.33","20.22")]:
    for market,expected in [(None,ref),("US city average",local)]:
        d = reference[g] if market is None else markets[g,market]
        result = round(10*usd(d[2024])/usd(d[1980]),2)
        assert result == F(expected)
        print(g,market or "reference","1980 to 2024 USD 10",float(result))
