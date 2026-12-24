"""Rebuild the annual reference series from the pinned research inputs. See CONSOLIDATION.md."""
from collections import defaultdict
from fractions import Fraction as F
import csv
import json
from pathlib import Path
import re
from xml.etree import ElementTree as ET
from zipfile import ZipFile

here = Path(__file__).resolve().parent
food = here.parent.parent / "R-149-rice-bread/data"
cache = Path(".cache/research/R-150")
sources = Path(".cache/sources")
lb = F("0.45359237")
rows = []
keys = set()


def read(path):
    with path.open() as f:
        return list(csv.DictReader(f))


def add(measure, year, market, currency, raw, basis, per, unit, tier, locator,
        primary=True, period=None):
    # Price per reference unit = original quote times scale, with no early rounding.
    price = F(raw) * per
    key = (measure, year, market)
    assert key not in keys and price > 0
    keys.add(key)
    rows.append((measure, year, "reference" if primary else "local", market,
                 period or year, currency, unit, price.numerator, price.denominator,
                 raw, basis, tier, locator))


# Annual prices with a stated mass only. Keep the original currency of account.
au = {
    (26431,26482): ("Bread","England","","England British Pound","English Pence","GBP",1/(240*lb)),
    (106558,106622): ("Bread","Sydney","","Kilogram","English Pence","GBP",F(1,240)),
    (44263,44580): ("Rice","England","","England British Pound","English Pence","GBP",1/(240*lb)),
    (97687,97740): ("Rice","San Francisco","","England British Pound","US Penny","USD",1/(100*lb)),
    (18902,18947): ("Rice","Calcutta","British Imperial","British India Maund","British Rupee","INR",1/(F(576,7)*lb)),
}
with (sources / "allen-unger-commodities.tab").open(encoding="latin1") as f:
    for i,r in enumerate(csv.DictReader(f),2):
        for (lo,hi), (good,market,grade,unit,money,code,scale) in au.items():
            if not lo <= i <= hi:
                continue
            assert [r[k] for k in ["Commodity","Market","Variety","Original Measure","Original Currency"]] == [
                good,market,grade,unit,money]
            y = int(r["Item_Years"])
            primary = (market == "England" or (market == "Sydney" and 1870 <= y <= 1912)
                       or (market == "San Francisco" and y >= 1870)
                       or (market == "Calcutta" and y >= 1901))
            add(good.lower(),y,market,code,r["Item_Value_Original"],money+" per "+unit,
                scale,"kg","D",f"DANS 183974 record {i}",primary)
assert len(rows) == sum(b-a+1 for a,b in au)

for r in read(here/"bread-e188.csv"):
    y = int(r["year"])
    add("bread",y,"US cities","USD",r["US_cents_per_lb"],"cents per lb",1/(100*lb),
        "kg","C","Historical Statistics E188")
with (cache/"ons/bread.csv").open() as f:
    data = dict(csv.reader(f))
assert data["CDID"] == "CZOH" and data["Unit"] == "Pence" and "800g" in data["Title"]
assert data["Release date"] == "16-12-2026"
for y in range(1971,2025):
    add("bread",y,"UK","GBP",data[str(y)],"pence per 800 g",F(1,80),
        "kg","C","ONS CZOH annual")


def pink_sheet(file, column, heading_row, date_format):
    with ZipFile(sources/file) as z:
        strings = ["".join(t.itertext()) for t in ET.fromstring(z.read("xl/sharedStrings.xml"))]
        result = {}
        for _,row in ET.iterparse(z.open("xl/worksheets/sheet2.xml")):
            if not row.tag.endswith("}row"):
                continue
            n = int(row.get("r"))
            def cell(col):
                c = row.find(f"{{*}}c[@r='{col}{n}']")
                if c is None:
                    return ""
                v = c.findtext("{*}v")
                return strings[int(v)] if c.get("t") == "s" else v or ""
            date, value = cell("A"), cell(column)
            if n == heading_row:
                assert value.strip() == "Rice, Thai 5%"
            if n == heading_row+1:
                assert value == "($/mt)"
            if re.fullmatch(date_format,date):
                assert date not in result and F(value)>0
                result[date] = (F(value),n)
            row.clear()
    return result


months = pink_sheet("wb-cmo-monthly.xlsx","AG",5,r"\d{4}M\d\d")
annual = pink_sheet("wb-cmo-annual.xlsx","AE",7,r"\d{4}")
assert len(months) == 803 and max(months) == "2026M11"
diffs = []
for y in range(1960,2026):
    quotes = [months[f"{y}M{m:02}"] for m in range(1,13)]
    mean = sum(v for v,n in quotes)/12
    diffs.append((abs(mean-annual[str(y)][0]),y))
    add("rice",y,"Bangkok","USD",mean,"USD per tonne",F(1,1000),"kg","C",
        f"Pink Sheet AG{quotes[0][1]}:AG{quotes[-1][1]}")
print("Largest monthly vs annual difference in USD/t", max(diffs))

# Local US series stay independently selectable. No borrowing a year from another market.
for r in read(food/"ratios.csv"):
    good = {"rice_lb":"rice","bread_lb":"bread","electricity_kWh":"energy"}[r["unit"]]
    scale = F(1) if good == "energy" else 1/lb
    add(good,int(r["year"]),"US city average","USD",F(int(r["sum_milli_USD"]),int(r["divisor"])),
        "USD per "+r["unit"],scale,"kWh" if good == "energy" else "kg","C",
        "BLS "+r["series"],good == "energy" and int(r["year"]) >= 2010)

for r in read(here/"electricity-s116.csv"):
    y = int(r["year"])
    add("energy",y,"US residential","USD",r["US_cents_per_kWh"],"cents per kWh",
        F(1,100),"kWh","C","Historical Statistics S116")

for r in read(here/"electricity-eia.csv"):
    y = int(r["year"])
    add("energy",y,"US EIA residential","USD",r["US_cents_per_kWh"],"cents per kWh",
        F(1,100),"kWh","C",("EIA 8.10 residential nominal "+r["flag"]).strip(),1971 <= y <= 2009)

land = json.loads((cache/"eurostat/land.json").read_text())
assert land["id"] == ["freq","unit","agriprod","geo","time"]
assert land["updated"].startswith("2026-11-24")
for y in range(2011,2025):
    i = 0
    for dim,width,label in zip(land["id"],land["size"],["A","EUR_HA","ARA","ES",str(y)]):
        i = i*width + land["dimension"][dim]["category"]["index"][label]
    assert str(i) not in land["status"]
    add("land",y,"Spain","EUR",land["value"][str(i)],"EUR per ha",1,"ha","C",
        f"Eurostat apri_lprc A.EUR_HA.ARA.ES cell {i}")

rent = defaultdict(dict)
for r in read(here/"levels.csv"):
    if r["series"] == "PIPR-20261216":
        assert r["place"] == "E92000001" and r["currency"] == "GBP" and r["unit"] == "month"
        y,m = map(int,r["period"].split("-"))
        assert m not in rent[y]
        rent[y][m] = F(int(r["numerator"]),int(r["divisor"]))
assert len(rent[2026]) == 11
for y in range(2015,2026):
    assert set(rent[y]) == set(range(1,13))
    add("rent",y,"England","GBP",sum(rent[y].values())/12,"GBP per month",1,"month","C",
        "ONS PIPR E92000001 one bed column L, Jan-Dec")

for r in read(here/"carpenters-d730.csv"):
    add("skilled-labour",int(r["year"]),"US manufacturing","USD",r["USD_per_day"],
        "USD per recorded day",1,"day","D","Historical Statistics D730")
for y,price in enumerate(["23.20","24.71","27.09","28.51","29.12"],2021):
    add("skilled-labour",y,"US employees","USD",price,"USD per hour",8,"day","C",
        "BLS OEWS 47-2031 median",period=f"{y}-05")

with (here/"benchmarks.csv").open("w") as f:
    w = csv.writer(f,lineterminator="\n")
    w.writerow(["measure","year","role","market","period","currency","unit","numerator",
                "divisor","source_price","basis","tier","locator"])
    w.writerows(sorted(rows,key=lambda r:(r[0],r[1],r[2]!="reference",r[3])))
print(len(rows),"rows,",sum(r[2]=="reference" for r in rows),"reference points")
