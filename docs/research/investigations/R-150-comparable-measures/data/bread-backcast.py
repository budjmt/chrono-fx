"""Reproduce a short conditional model extension with a 16-year overlap check."""
from fractions import Fraction as F
from pathlib import Path
from xml.etree import ElementTree as ET
from zipfile import ZipFile
import csv
import sys

here = Path(__file__).resolve().parent
with ZipFile(".cache/research/R-150/extended/uk.xlsx") as book:
    def sheet(i):
        tree = ET.fromstring(book.read(f"xl/worksheets/sheet{i}.xml"))
        return {c.get("r"): c for c in tree.iterfind(".//{*}c")}
    prices, wages = sheet(1), sheet(2)
assert prices["CO16"].findtext("{*}f") == "0.063495+(0.016949+0.014096)*Wages!P14+1.22592*BR16"
with (here/"building.csv").open() as f:
    rates = {int(r["first"]):r["craft_pence_day"] for r in csv.DictReader(f)}
assert not rates[1230]
result = [["year","price_row","silver_per_penny","wheat_silver_per_litre","craft_pence_day",
           "GBP_kg_numerator","divisor","source_CO","relative_gap_percent"]]
errors = []
for year in range(1259,1280):
    row = year-1248
    def value(cells, col, n):
        return cells[f"{col}{n}"].findtext("{*}v")
    assert int(value(prices,"A",row)) == int(value(wages,"A",row-2)) == year
    silver, wheat = [value(prices,c,row) for c in ("BP","BR")]
    rate = rates[year//10*10]
    def model(wage_ag):
        return F("0.063495") + F("0.031045")*wage_ag + F("1.22592")*F(wheat)
    estimate = model(F(rate)*F(silver))
    g = estimate / F(silver) / 240
    actual, reference = value(wages,"P",row-2), value(prices,"CO",row)
    gap = ""
    if year < 1264:
        assert not actual and not reference
    else:
        assert abs(model(F(actual))-F(reference)) < F(1,10**12)
        diff = 100*(estimate/F(reference)-1)
        errors.append(abs(diff))
        gap = f"{float(diff):.6f}"
    result.append([year,row,silver,wheat,rate,g.numerator,g.denominator,reference or "",gap])
print("Mean absolute and maximum absolute percentage gap", float(sum(errors)/len(errors)), float(max(errors)))
path = here/"bread-backcast.csv"
if "--write" in sys.argv:
    with path.open("w") as f:
        csv.writer(f,lineterminator="\n").writerows(result)
with path.open() as f:
    assert list(csv.reader(f)) == [list(map(str,r)) for r in result]
