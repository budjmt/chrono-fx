"""Compare official national and World Bank all-items CPI on a 2010 scale."""

import argparse
import csv
import io
import json
from pathlib import Path
from zipfile import ZipFile


parser = argparse.ArgumentParser(description=__doc__)
parser.add_argument("input", type=Path)
parser.add_argument("history", type=Path)
parser.add_argument("output", type=Path)
args = parser.parse_args()

us = {}
for file in sorted(args.input.glob("bls-*.json")):
    response = json.loads(file.read_text())
    assert response["status"] == "REQUEST_SUCCEEDED"
    series, = response["Results"]["series"]
    assert series["seriesID"] == "CUUR0000SA0"
    for record in series["data"]:
        if record["period"] == "M13":
            year = int(record["year"])
            if year in us:
                raise ValueError(f"Duplicate BLS annual observation {year}")
            us[year] = float(record["value"])
with ZipFile(args.input / "statcan-18100005.zip") as archive:
    with archive.open("18100005.csv") as member:
        canada = {
            int(row["REF_DATE"]): float(row["VALUE"])
            for row in csv.DictReader(io.TextIOWrapper(member, encoding="utf-8-sig"))
            if row["VECTOR"] == "v41693271" and row["VALUE"]
        }

history = json.loads(args.history.read_text())
years = range(1960, 2026)


def growth(series, year):
    old = series.get(year - 1)
    new = series.get(year)
    return 100 * (new / old - 1) if old and new else None


def value(value):
    return f"{value:.8f}" if value is not None else None


with args.output.open("w", newline="", encoding="utf-8") as out:
    writer = csv.writer(out, lineterminator="\n")
    writer.writerow(("economy", "year", "national_series", "national_vintage", "national_native_value",
                     "national_2010_eq_100", "wdi_series", "wdi_vintage", "wdi_2010_eq_100",
                     "shipped_2010_eq_100", "shipped_source", "shipped_tier",
                     "national_growth_pct", "wdi_growth_pct", "wdi_minus_national_growth_pp",
                     "disposition"))
    for e, wb, national, series, vintage in [
        ("US", "usa", us, "BLS CUUR0000SA0 M13", "retrieved 2026-12-09, 2025 annual final"),
        ("CA", "can", canada, "StatCan 18-10-0005-01 v41693271", "2026-01-19"),
    ]:
        metadata, rows = json.loads((args.input / f"wdi-{wb}.json").read_text())
        wdi = {int(row["date"]): row["value"] for row in rows}
        app = history["cpi"][e]
        assert set(years) <= national.keys() and set(years) <= wdi.keys()
        for year in years:
            shipped = app["values"][year - app["start"]]
            segment = next(s for s in app["segments"] if s[0] <= year <= s[1])
            national_growth, wdi_growth = growth(national, year), growth(wdi, year)
            gap = None if national_growth is None or wdi_growth is None else wdi_growth - national_growth
            if wdi[year] is None:
                disposition = "WDI missing; shipped source is BIS"
            elif gap is None:
                disposition = "No 1959 WDI level for growth comparison"
            elif abs(gap) > 0.5:
                disposition = "Investigate gap; threshold not sustained by itself"
            else:
                disposition = "Within 0.5 pp threshold"
            writer.writerow((
                e, year, series, vintage, national[year], value(national[year] / national[2010] * 100),
                "FP.CPI.TOTL", metadata["lastupdated"], value(wdi[year]), shipped,
                history["sources"][segment[2]]["id"], segment[3],
                value(national_growth), value(wdi_growth), value(gap), disposition,
            ))
