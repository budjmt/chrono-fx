"""Build the four narrow examples from pinned observations. No network or workbook macros."""
import csv
import json
import re
import xml.etree.ElementTree as ET
from datetime import date, timedelta
from pathlib import Path
from zipfile import ZipFile

here = Path(__file__).resolve().parent
cache = Path(".cache/research/R-150")
levels = []


def add(series, place, period, currency, unit, basis, amount, divisor, tier, record):
    assert int(amount) > 0 and int(divisor) > 0 and record
    levels.append((series,place,period,currency,unit,basis,amount,divisor,tier,record))


with ZipFile(cache / "ons/rent.xlsx") as z:
    assert 'name="Table 1"' in z.read("xl/workbook.xml").decode()
    strings = ["".join(x.itertext()) for x in ET.fromstring(z.read("xl/sharedStrings.xml"))]
    dates = []
    with z.open("xl/worksheets/sheet4.xml") as sheet:
        for _, row in ET.iterparse(sheet):
            if not row.tag.endswith("}row"):
                continue
            n = row.get("r")
            data = {}
            for c in row.findall("{*}c"):
                col = re.sub("[0-9]", "", c.get("r"))
                if col not in ("A","B","C","L"):
                    continue
                text = c.findtext("{*}v")
                data[col] = strings[int(text)] if c.get("t") == "s" else text
            row.clear()
            if n == "3":
                assert data == dict(A="Time period", B="Area code", C="Area name", L="Rental price one bed")
            if data.get("B") != "E92000001":
                continue
            assert data["C"] == "England"
            d = date(1899,12,30) + timedelta(days=int(data["A"]))
            assert d.day == 1
            dates.append(12*d.year + d.month)
            add("PIPR-20261216","E92000001",d.isoformat()[:7],"GBP","month","private one-bedroom stock",
                data["L"],1,"C",f"ONS Table 1 L{n}")
assert dates == list(range(12*2015+1,12*2026+12))

land = json.loads((cache / "eurostat/land.json").read_text())
assert land["updated"].startswith("2026-11-24")
assert land["id"] == ["freq","unit","agriprod","geo","time"]
for y in (2023,2024):
    i = 0
    for dimension, width, label in zip(land["id"],land["size"],["A","EUR_HA","ARA","ES",str(y)]):
        i = i*width + land["dimension"][dimension]["category"]["index"][label]
    assert str(i) not in land["status"]
    add("apri_lprc-20261124","ES",str(y),"EUR","ha","arable sale national mean",
        land["value"][str(i)],1,"C",f"Eurostat A.EUR_HA.ARA.ES cell {i}")

with (here / "../../R-149-rice-bread/data/ratios.csv").open() as f:
    for r in csv.DictReader(f):
        if r["series"] == "APU000072610":
            assert r["unit"] == "electricity_kWh"
            add(r["series"],"US city average",r["year"],"USD","kWh","retail electricity mean",
                r["sum_milli_USD"],r["divisor"],"C","R-149 ratios.csv " + r["year"])

# Page observations, linked and quoted in REPORT.md.
for t, cents in (("2021-05",2320),("2023-05",2709)):
    add("OEWS-47-2031","US",t,"USD","hour","employee carpenter median",
        cents,100,"B","BLS 47-2031 hourly 50th percentile " + t)
assert len(levels) == len({r[:3] for r in levels}) == 192
with (here / "levels.csv").open("w") as f:
    w = csv.writer(f, lineterminator="\n")
    w.writerow(["series","place","period","currency","unit","definition","numerator","divisor","tier","record"])
    w.writerows(levels)
print(len(levels), "observations including", len(dates), "England rent months")
