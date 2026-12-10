"""Compare two DGBAS annual CPI releases with the shipped ChronoFX series."""

import argparse
import csv
import json
from pathlib import Path

import xlrd


parser = argparse.ArgumentParser(description=__doc__)
parser.add_argument("downloads", type=Path)
parser.add_argument("history", type=Path)
parser.add_argument("output", type=Path)
args = parser.parse_args()


def read_workbook(filename, tab, year_offset=0):
    sheet = xlrd.open_workbook(args.downloads / filename).sheet_by_name(tab)
    observations = {}
    for i in range(sheet.nrows):
        row = sheet.row_values(i)
        year = row[0]
        if isinstance(year, float):
            observations[int(year) + year_offset] = (i + 1, row[1:13], row[13])
    return observations


english = read_workbook("cpiidx.xls", "Sheet1")
chinese = read_workbook("cpispl.xls", "CPI", 1911)
published_growth = read_workbook("cpiidxc.xls", "Sheet1")
history = json.loads(args.history.read_text())["cpi"]["TW"]
shipped = dict(enumerate(history["values"], history["start"]))
first, last = 1959, 2025
assert set(english) == set(chinese) == set(range(first, last + 2))
assert set(shipped) == set(range(1951, last + 1))
main = {}
for year in range(first, last + 1):
    _, months, index = english[year]
    assert (months, index) == chinese[year][1:]
    assert all(isinstance(value, float) and value > 0 for value in months)
    main[year] = index

factor = main[first] / shipped[first]
candidate = {year: value * factor for year, value in shipped.items() if year < first} | main


def precise(value):
    return f"{value:.8f}" if value is not None else None


def growth(series, year):
    return 100 * (series[year] / series[year - 1] - 1) if year - 1 in series else None


with args.output.open("w", newline="", encoding="utf-8") as output:
    writer = csv.writer(output, lineterminator="\n")
    writer.writerow((
        "year", "shipped_index_2021_eq_100", "shipped_measure", "shipped_tier",
        "proposed_index_2021_eq_100", "proposed_measure", "proposed_tier",
        "level_difference", "level_difference_pct", "shipped_growth_pct",
        "proposed_growth_pct", "growth_difference_pp", "dgbas_published_growth_pct",
        "dgbas_english_annual_cell", "dgbas_chinese_annual_cell", "proposed_source_terms",
    ))
    for year, current in shipped.items():
        proposed = candidate[year]
        old_growth = growth(shipped, year)
        new_growth = growth(candidate, year)
        old_measure, old_tier = ("PWT 11.0 household deflator", "C") if year < 1980 else ("IMF WEO CPI", "B")
        if year < first:
            new_measure, new_tier, terms = "PWT 11.0 household deflator linked at 1959", "C", "CC BY 4.0 (existing)"
        elif year <= 1980:
            new_measure, new_tier, terms = "DGBAS linked urban CPI", "B", "OGDL-Taiwan-1.0"
        else:
            new_measure, new_tier, terms = "DGBAS national CPI", "A", "OGDL-Taiwan-1.0"
        writer.writerow((
            year, current, old_measure, old_tier, f"{proposed:.8f}", new_measure, new_tier, f"{proposed-current:.8f}",
            f"{100*(proposed/current-1):.8f}", precise(old_growth), precise(new_growth),
            precise(None if old_growth is None else new_growth - old_growth),
            published_growth[year][2] if year in published_growth else None,
            f"Sheet1!N{english[year][0]}" if year in main else None,
            f"CPI!N{chinese[year][0]}" if year in main else None, terms,
        ))
