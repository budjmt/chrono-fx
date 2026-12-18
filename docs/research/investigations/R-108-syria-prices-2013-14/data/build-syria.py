"""Rebuild the R-108 tables from the saved downloads. Run: python3 -I build-syria.py <repo root>

Reads .cache/research/R-108 (bulletins of Syria's statistics bureau from web.archive.org; the IMF's
monthly index) and static/data/core/history.json. Writes the CSV files beside this script.
"""

import csv
import glob
import html
import json
import os
import re
import sys

ROOT = sys.argv[1]
HERE = os.path.dirname(os.path.abspath(__file__))
CACHE = os.path.join(ROOT, ".cache/research/R-108")

GOVERNORATES = (
    "Damascus,Damascus Rural,Homs,Hama,Tartous,Lattakia,Idleb,Aleppo,Rakka,Deir-ez-Zor,Hasakeh,Sweida,Dar'a,Quneitra"
).split(",")
MONTHS = "January February March April May June July August September October November December".split()

# The commission's study of 2026, table 3 (p. 12), as transcribed and image-checked by R-009.
COMMISSION = {
    2010: 100, 2011: 106.3, 2012: 145.07, 2013: 264.54, 2014: 324.17, 2015: 448.84,
    2016: 662.95, 2017: 782.78, 2018: 790.14, 2019: 896.16, 2020: 1919.67, 2021: 4201.13,
    2022: 6876.54, 2023: 15811.56, 2024: 32879.23, 2025: 24138.64,
}  # fmt: skip
OLD_2010 = 142.10  # the bureau's average for 2010 on 2005 = 100 (cpi-2010 page)


def rows(path):
    text = open(path, "rb").read().decode("cp1256", "replace")
    for tr in re.findall(r"<tr.*?</tr>", text, flags=re.S | re.I):
        cells = re.findall(r"<td.*?</td>", tr, flags=re.S | re.I)
        cells = [re.sub(r"\s+", " ", html.unescape(re.sub(r"<[^>]+>", "", c))).strip() for c in cells]
        yield [c for c in cells if c]


def all_items(path):
    """The numbers of the "all commodities" row, without its weight of 1000."""
    for r in rows(path):
        if len(r) > 5 and re.match(r"جميع\s*السلع", r[0]):
            return [float(c) for c in r[1:] if re.fullmatch(r"-?\d+(\.\d+)?", c)][1:]


def title(path):
    return " ".join(" ".join(r) for r in list(rows(path))[:3])


new, new_annual, old, by_gov, files = {}, {}, {}, [], {}
for f in sorted(glob.glob(CACHE + "/cbs/2*.htm")):
    values = all_items(f)
    if not values:
        continue
    head, name = title(f), os.path.basename(f)
    by_months = re.search(r"by months during (\d{4}) Year basis \(2010=100\)", head)
    governorates = re.search(r"by governorates during (\w+) (\d{4}) ?\((2005|2010)=100\)", head)
    if by_months and len(values) == 13:
        y = int(by_months[1])
        new_annual[y] = values[12]
        for m, v in enumerate(values[:12], 1):
            new[y, m] = v
            files["new", y, m] = name
    elif governorates and len(values) == 15:
        m, y, base = MONTHS.index(governorates[1]) + 1, int(governorates[2]), int(governorates[3])
        if base == 2005:
            assert old.get((y, m), values[14]) == values[14], (y, m, "captures differ")
            old[y, m] = values[14]
            files["old", y, m] = name
        row = [f"{y}-{m:02}", base, *values, name]
        if row[:-1] not in [r[:-1] for r in by_gov]:
            by_gov.append(row)

imf = {}
for r in csv.DictReader(open(CACHE + "/imf/syr-all.csv", encoding="utf-8")):
    if r["COICOP_1999"] == "_T" and r["TYPE_OF_TRANSFORMATION"] == "IX" and r["OBS_VALUE"]:
        y, m = r["TIME_PERIOD"].split("-M")
        imf[int(y), int(m)] = float(r["OBS_VALUE"])


def mean(series, y):
    v = [series[y, m] for m in range(1, 13) if (y, m) in series]
    return sum(v) / 12 if len(v) == 12 else None


def num(v, n=2):
    return "" if v is None else f"{v:.{n}f}"


def write(name, header, body):
    with open(os.path.join(HERE, name), "w", encoding="utf-8", newline="") as f:
        w = csv.writer(f, lineterminator="\n")
        w.writerow(header)
        w.writerows(body)


OLD_SCALE = mean(imf, 2010) / OLD_2010
body = []
for y in range(2011, 2017):
    for m in range(1, 13):
        k, p = (y, m), (y, m - 1) if m > 1 else (y - 1, 12)
        body.append([
            f"{y}-{m:02}", num(old.get(k)), num(new.get(k), 1), num(imf.get(k), 4),
            num(imf[k] / old[k], 4) if k in old else "",
            num(imf[k] / new[k], 4) if k in new else "",
            num((imf[k] / imf[p] - 1) * 100, 3),
            num((new[k] / new[p] - 1) * 100, 3) if k in new and p in new else "",
            files.get(("old", y, m), ""), files.get(("new", y, m), ""),
        ])  # fmt: skip
write(
    "syria-monthly.csv",
    ["month", "bureau_2005_100", "bureau_2010_100", "imf_ix", "imf_over_bureau_2005", "imf_over_bureau_2010",
     "imf_change_pct", "bureau_2010_100_change_pct", "file_2005_100", "file_2010_100"],
    body,
)  # fmt: skip
write("syria-governorates.csv", ["month", "base", *GOVERNORATES, "country", "file"], sorted(by_gov))

history = json.load(open(ROOT + "/static/data/core/history.json", encoding="utf-8"))
s = history["cpi"]["SY"]
app = {y: s["values"][y - s["start"]] for y in range(2009, 2020)}
tail = {y: app[2019] * COMMISSION[y] / COMMISSION[2019] for y in range(2020, 2026)}
body = []
for y in range(2010, 2026):
    now = app.get(y) or tail[y]
    prev = COMMISSION.get(y - 1)
    now_prev = app.get(y - 1) or tail.get(y - 1)
    body.append([
        y, num(now, 3), num((now / now_prev - 1) * 100, 1), COMMISSION[y],
        num((COMMISSION[y] / prev - 1) * 100, 1) if prev else "",
        num((COMMISSION[y] / now - 1) * 100, 2), num(new_annual.get(y), 1), num(mean(imf, y)),
        "app" if y < 2020 else "R-009, chained at 2019",
    ])  # fmt: skip
write(
    "syria-annual.csv",
    ["year", "app_2010_100", "app_change_pct", "proposed_2010_100", "proposed_change_pct", "level_difference_pct",
     "bureau_2010_100_printed", "imf_ix_mean", "app_column_from"],
    body,
)  # fmt: skip

now = {**app, **tail}
new_index = {**COMMISSION, 2009: app[2009]}
us = history["cpi"]["US"]
us = {y: us["values"][y - us["start"]] for y in (2010, 2012, 2013, 2014, 2019, 2025)}
fx = history["fx"]["X-SYL"]
fx = {y: fx["values"][y - fx["start"]] for y in (2010, 2012, 2013, 2014, 2019, 2025)}
body = []
for a, b in ((2010, 2013), (2010, 2014), (2010, 2019), (2012, 2019), (2013, 2019), (2014, 2019),
             (2010, 2025), (2012, 2025), (2013, 2025), (2014, 2025), (2019, 2025)):  # fmt: skip
    n, p = now[b] / now[a], new_index[b] / new_index[a]
    body.append([
        a, b, num(100 * n, 1), num(100 * p, 1), num((p / n - 1) * 100, 1),
        num(fx[a] * n / fx[b], 3), num(fx[a] * p / fx[b], 3), num(us[b] / us[a], 3),
    ])  # fmt: skip
write(
    "sample-conversions.csv",
    ["from", "to", "100_pounds_now", "100_pounds_proposed", "change_pct", "usd1_by_syrian_prices_now",
     "usd1_by_syrian_prices_proposed", "usd1_by_us_prices"],
    body,
)  # fmt: skip

print("history", history["version"], "old months", len(old), "new months", len(new))
print("IMF 2010 mean", round(mean(imf, 2010), 4), "over bureau 142.10 =", round(OLD_SCALE, 5))
for y in range(2011, 2014):
    v = [old[y, m] for m in range(1, 13) if (y, m) in old]
    print("old base", y, len(v), "months, mean", round(sum(v) / len(v), 2) if v else None)
for y in sorted(new_annual):
    print("new base", y, "printed", new_annual[y], "mean", round(mean(new, y), 2), "commission", COMMISSION[y], "IMF", round(mean(imf, y), 2))
