"""Read the NBS market grids and compute annual diagnostics on matched dates."""

import argparse
import csv
import json
import re
from bisect import bisect_right
from calendar import monthrange
from datetime import date, timedelta
from pathlib import Path
from statistics import fmean
from xml.etree import ElementTree as ET
from zipfile import ZipFile

import pypdfium2


parser = argparse.ArgumentParser(description=__doc__)
parser.add_argument("downloads", type=Path)
parser.add_argument("history", type=Path)
parser.add_argument("annual_output", type=Path)
parser.add_argument("--local-cell-audit", type=Path)
args = parser.parse_args()

MONTHS = re.compile("Januar|Februar|Mart|April|Maj|Juni|Juli|Avgust|Septembar|Oktobar|Novembar|Decembar")
FIRST_NEW_DINAR = date(1994, 1, 24)


def day_grid(page):
    page_text = page.get_textpage()
    chars = [page_text.get_text_range(i, 1) or "\x00" for i in range(page_text.count_chars())]
    if any(len(char) != 1 for char in chars) or page.get_rotation() != 90:
        raise ValueError("Unexpected PDF layout")
    text = "".join(chars)

    def column_centre(start, end):
        boxes = [page_text.get_charbox(i) for i in range(start, end)]
        return (min(box[1] for box in boxes) + max(box[3] for box in boxes)) / 2

    headers = []
    for span in (range(1, 17), range(17, 32)):
        days = r"\s+".join(f"({day})" for day in span)
        headers.append(re.search(rf"(?m)^(\d{{4}})\s+{days}\s*\n", text))
    first, second = headers
    year = int(first.group(1))
    if int(second.group(1)) != year:
        raise ValueError("The two grids disagree on the year")
    raw = {}
    for header, end in [(first, second.start()), (second, len(text))]:
        anchors = {
            int(header.group(i)): column_centre(*header.span(i))
            for i in range(2, len(header.groups()) + 1)
        }
        rows = list(MONTHS.finditer(text, header.end(), end))
        if len(rows) != 12:
            raise ValueError(f"Month rows in {year}: {len(rows)}")
        for month, row in enumerate(rows, 1):
            start = row.end()
            stop = rows[month].start() if month < 12 else text.find("\n", start, end)
            if stop == -1:
                stop = end
            for token in re.finditer(r"\S+", text[start:stop]):
                centre = column_centre(start + token.start(), start + token.end())
                day = min(anchors, key=lambda d: abs(anchors[d] - centre))
                if (month, day) in raw or abs(anchors[day] - centre) > 14:
                    raise ValueError(f"Ambiguous alignment in {year} {month}/{day}")
                raw[month, day] = token.group()
    return year, raw


def workbook_rates(path):
    ns = "{http://schemas.openxmlformats.org/spreadsheetml/2006/main}"
    with ZipFile(path) as workbook:
        sheet = ET.fromstring(workbook.read("xl/worksheets/sheet1.xml"))
    values = {}
    for row in sheet.findall(f".//{ns}row"):
        if int(row.get("r")) < 4:
            continue
        cells = {c.get("r")[0]: c.findtext(ns + "v") for c in row.findall(ns + "c")}
        if all(cells.get(column) is None for column in "BCD"):
            continue
        effective = date(1899, 12, 30) + timedelta(days=int(cells["B"]))
        if effective in values:
            raise ValueError(f"Duplicate NBS official rate on {effective}")
        values[effective] = float(cells["C"]), float(cells["D"])
    return values


official = workbook_rates(args.downloads / "nbs-official-1990-2001.xlsx")
effective_dates = sorted(official)
market = {}
cells = []
exceptions = {}
for file in sorted(args.downloads.glob("nbs-market-*.pdf")):
    for page_no, page in enumerate(pypdfium2.PdfDocument(file), 1):
        year, raw = day_grid(page)
        if year in market:
            raise ValueError(f"Duplicate market grid for {year}")
        market[year] = []
        for month in range(1, 13):
            for day in range(1, 32):
                value = raw.get((month, day))
                locator = f"{year:04}-{month:02}-{day:02}"
                if day > monthrange(year, month)[1]:
                    if value is not None:
                        exceptions[locator] = f"invalid calendar day: {value}"
                    continue
                when = date(year, month, day)
                if value is None:
                    exceptions[locator] = "blank"
                    continue
                if when < FIRST_NEW_DINAR:
                    cells.append((when, value, "pre-YUM", file.name, page_no))
                    continue
                normalised = value.replace(",", ".")
                if when == date(1999, 4, 8) and value == "11.5.":
                    exceptions[locator] = f"normalised trailing punctuation: {value} -> 11.50"
                    normalised = "11.50"
                rate = float(normalised)
                market[year].append((when, rate))
                cells.append((when, value, rate, file.name, page_no))

assert sorted(market) == list(range(1994, 2001))
assert sum(len(rates) for rates in market.values()) == 2529
historic = json.loads(args.history.read_text())["fx"]["YUM"]
with args.annual_output.open("w", newline="", encoding="utf-8") as out:
    writer = csv.writer(out, lineterminator="\n")
    writer.writerow(("year", "first_eligible_date", "matched_days", "shipped_tier",
                     "shipped_yum_per_usd", "official_yum_per_dem_mean",
                     "official_yum_per_usd_mean", "market_yum_per_dem_mean",
                     "market_derived_yum_per_usd_mean", "market_minus_shipped_pct",
                     "mean_matched_dem_premium_pct"))
    for year, quotes in sorted(market.items()):
        official_dem, official_usd, market_usd, daily_premiums = [], [], [], []
        for when, rate_dem in quotes:
            day = effective_dates[bisect_right(effective_dates, when) - 1]
            day_dem, day_usd = official[day]
            official_dem.append(day_dem)
            official_usd.append(day_usd)
            market_usd.append(rate_dem * day_usd / day_dem)
            daily_premiums.append(100 * (rate_dem / day_dem - 1))
        shipped = historic["values"][year - historic["start"]]
        tier = next(s[3] for s in historic["segments"] if s[0] <= year <= s[1])
        values = [fmean(official_dem), fmean(official_usd), fmean(rate for _, rate in quotes),
                  fmean(market_usd), 100 * (fmean(market_usd) / shipped - 1), fmean(daily_premiums)]
        writer.writerow((year, quotes[0][0], len(quotes), tier, shipped, *(f"{v:.6f}" for v in values)))

if args.local_cell_audit:
    with args.local_cell_audit.open("w", newline="", encoding="utf-8") as out:
        writer = csv.writer(out, lineterminator="\n")
        writer.writerow(("date", "raw_market_cell", "normalised_market_cell", "source_file", "pdf_page"))
        writer.writerows(cells)

for locator, note in sorted(exceptions.items()):
    print(locator, note)
