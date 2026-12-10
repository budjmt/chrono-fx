"""Rebuild the Austria research CSV from the verified ZBW workbook and Fed page 57.

Run from the repository root with python3 -I, passing the workbook and output paths.
The spreadsheet is opened as data. No workbook formulas or macros are executed.
"""

import csv
import datetime
import hashlib
import io
import json
import sys
import xml.etree.ElementTree as ET
import zipfile
from collections import defaultdict
from decimal import Decimal
from pathlib import Path
from statistics import mean


NS = {"m": "http://schemas.openxmlformats.org/spreadsheetml/2006/main"}
EXPECTED_SHA = "5f6546912bdef86acee8269cad82eab9f68a08d1b77104b8f35c5a47e585e195"

# Image-checked Austria column, Federal Reserve Bulletin, January 1928, p. 57.
# The January–June 1921 cells are blank. Preserve the original decimal places.
FED_CENTS = {
    1921: ["", "", "", "", "", "", "0.1417", "0.1193", "0.0936", "0.0561", "0.0360", "0.0387"],
    1922: ["0.0325", "0.0281", "0.0150", "0.0134", "0.0112", "0.0067", "0.0038", "0.0017"] + ["0.0014"] * 4,
    1923: ["0.0014"] * 12,
    1924: ["0.0014"] * 12,
}

workbook = Path(sys.argv[1]).read_bytes()
assert hashlib.sha256(workbook).hexdigest() == EXPECTED_SHA
with zipfile.ZipFile(io.BytesIO(workbook)) as archive:
    strings = ["".join(element.itertext()) for element in ET.fromstring(archive.read("xl/sharedStrings.xml"))]
    sheet = ET.fromstring(archive.read("xl/worksheets/sheet2.xml"))


def value(cell):
    raw = cell.findtext("m:v", namespaces=NS)
    return strings[int(raw)] if raw is not None and cell.get("t") == "s" else raw


cells = {cell.attrib["r"]: value(cell) for cell in sheet.findall("m:sheetData/m:row/m:c", NS)}
assert "Juli 1914 = 1" in cells["B4"]
assert cells["D4"] == "Kronen"
history = json.loads(Path("static/data/core/history.json").read_text())
prices = history["cpi"]["AT"]
rates = history["fx"]["X-ATK"]
rows = []
by_year = defaultdict(list)

for row in range(89, 137):
    date = datetime.date(1899, 12, 30) + datetime.timedelta(days=int(cells[f"A{row}"]))
    crown_index = Decimal(cells[f"D{row}"]).quantize(Decimal("0.01")).normalize()
    linked = Decimal(cells[f"B{row}"])
    assert abs(linked - crown_index * 100) < Decimal("0.000001")
    cents = FED_CENTS[date.year][date.month - 1]
    per_usd = Decimal(100) / Decimal(cents) if cents else None
    by_year[date.year].append(crown_index)
    rows.append((date, row, crown_index, cents, per_usd))

assert len({date for date, *_ in rows}) == 48
assert sum(rate is not None for *_, rate in rows) == 42
annual = {year: Decimal(str(prices["values"][year - prices["start"]])) for year in by_year}
annual_fx = {year: rates["values"][year - rates["start"]] for year in by_year}
means = {year: mean(values) for year, values in by_year.items()}

fields = (
    "economy", "month", "currency", "price_measure", "price_base", "raw_price_index", "price_locator",
    "app_yearly_cpi", "app_scale_candidate", "fx_cents_per_krone", "fx_krone_per_usd", "fx_locator",
    "app_yearly_krone_per_usd", "stable_year", "disposition",
)
with Path(sys.argv[2]).open("w", newline="") as output:
    writer = csv.writer(output, lineterminator="\n")
    writer.writerow(fields)
    for date, row, price, cents, per_usd in rows:
        year = date.year
        writer.writerow((
            "AT", date.strftime("%Y-%m"), "X-ATK", "KHPI 26 crown retail price index", "July 1914 = 1",
            format(price, "f"), f"Monatswerte ab 1914!D{row}", annual[year],
            format(price * annual[year] / means[year], ".12g"), cents,
            format(per_usd, ".8g") if per_usd is not None else "",
            "Federal Reserve Bulletin January 1928 p. 57, Austria column" if cents else "Blank on printed Fed page 57",
            annual_fx[year], 1914,
            "1924 follow-up; outside shipped episode" if year == 1924 else "CPI and FX candidate" if cents else "CPI candidate; compatible monthly FX unverified",
        ))

for year, average in means.items():
    observed_fx = [rate for date, *_, rate in rows if date.year == year and rate is not None]
    print(year, "price mean", average, "price scale", annual[year] / average,
          "FX count", len(observed_fx), "mean derived FX", mean(observed_fx), "shipped FX", annual_fx[year])
