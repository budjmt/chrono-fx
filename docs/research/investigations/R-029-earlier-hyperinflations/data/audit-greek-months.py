"""Audit Table II from its local, image-checked OCR text. Write the full table to the ignored cache."""

import argparse
import csv
import re
from datetime import datetime
from pathlib import Path
from statistics import mean


def read_table(text):
    year = None
    rows = []
    for line in text.splitlines():
        line = line.strip()
        if re.fullmatch(r"194[0-4]", line):
            year = int(line)
            continue
        label, _, values = line.partition(" ")
        if year is None:
            continue
        try:
            month = 0 if label == "Average" else datetime.strptime(label, "%B").month
        except ValueError:
            continue
        readings = [int(value.replace(",", "")) for value in re.findall(r"[0-9][0-9,]*", values)]
        missing_circulation = year == 1941 and month in {4, 5}
        if missing_circulation:
            # These two cells are blank with superscript footnote 1 in the image.
            readings = readings[:2] + [None]
        if len(readings) != 3:
            raise ValueError(f"Unexpected number of columns in {year}-{month:02d}: {line}")
        rows.append((year, month, *readings))
    dates = [(1940, 0)] + [(year, month) for year in range(1941, 1945) for month in range(1, 13)]
    if [row[:2] for row in rows] != dates:
        raise ValueError("Table II must contain the 1940 mean and all 48 months in order")
    return rows


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("ocr", type=Path, help="OCR text of printed p. 645 (PDF p. 3)")
    args = parser.parse_args()
    base, *months = read_table(args.ocr.read_text())
    base_amount = base[2]
    cache = Path(".cache/research/R-029")
    cache.mkdir(parents=True, exist_ok=True)
    with (cache / "greece-table-ii.csv").open("w", newline="") as file:
        output = csv.writer(file)
        output.writerow(["month", "basket_drachmas_printed", "cost_index_printed", "circulation_index_printed"])
        for year, month, amount, index, circulation in months:
            output.writerow([f"{year}-{month:02d}", amount, index, circulation])
    for year in range(1941, 1945):
        levels = [row[3] for row in months if row[0] == year]
        print(year, "12 price months", f"mean index {mean(levels):.9g}")
    for year, month, amount, index, _ in months:
        implied = 100 * amount / base_amount
        # Ignore differences that fit half an index unit at low printed precision, or 0.1%.
        if abs(index - implied) > max(0.5, 0.001 * index):
            print(f"{year}-{month:02d} printed index {index}; amount-derived {implied:.6g}")
    for previous, current in zip(months, months[1:]):
        _, _, _, previous_index, _ = previous
        year, month, _, index, _ = current
        if (year, month) in {(1944, 10), (1944, 11), (1944, 12)}:
            factor = index / previous_index
            print(f"{year}-{month:02d} month-on-month {factor:.6g} times, {100 * (factor - 1):.4g}%")


if __name__ == "__main__":
    main()
