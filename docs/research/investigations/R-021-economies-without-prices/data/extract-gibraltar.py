"""Derive annual means from the October 2026 Gibraltar IRP calculator."""

import argparse
import csv
import re
from collections import defaultdict
from datetime import date
from pathlib import Path
from statistics import fmean

import xlrd


parser = argparse.ArgumentParser(description=__doc__)
parser.add_argument("workbook", type=Path)
parser.add_argument("output", type=Path)
args = parser.parse_args()

workbook = xlrd.open_workbook(args.workbook)
sheet = workbook.sheet_by_name("IRP Calculator")
months = {"Jan": 1, "Apr": 4, "Jul": 7, "Oct": 10}
dates = [
    date(year, month, 1)
    for year in range(1973, 2027)
    for month in months.values()
    if (year, month) >= (1973, 7)
]
years = defaultdict(list)
for row, expected in enumerate(dates, start=6):
    period, value = sheet.row_values(row)[22:24]
    if isinstance(period, float):
        actual = xlrd.xldate_as_datetime(period, workbook.datemode).date()
    else:
        month, short_year = re.fullmatch(r"(Jan|Apr|Jul|Oct) (\d{2})", period).groups()
        year = int(short_year)
        actual = date((2000 if year <= 26 else 1900) + year, months[month], 1)
    if actual != expected or not isinstance(value, float) or value <= 0:
        raise ValueError(f"Unexpected IRP observation in row {row + 1}: {actual}, {value}")
    years[actual.year].append((row + 1, value))

with args.output.open("w", newline="", encoding="utf-8") as output:
    writer = csv.writer(output, lineterminator="\n")
    writer.writerow(("year", "quarter_count", "source_cells", "annual_mean_jul_1973_100"))
    for year, observations in years.items():
        first, last = observations[0][0], observations[-1][0]
        annual_mean = fmean(value for _, value in observations) if len(observations) == 4 else None
        writer.writerow((year, len(observations), f"X{first}:X{last}", annual_mean))
