"""R-109: screen the World Bank's yearly consumer prices against the IMF's months, and the months for breaks of base.

Run from the repository root:  python3 -I docs/research/investigations/R-109-part-year-prices/data/screen.py
Reads .cache/sources/ (never downloads) and the app's history.json at the baseline commit. Writes four CSVs beside itself.
"""

import collections
import csv
import json
import math
import pathlib
import subprocess

HERE = pathlib.Path(__file__).resolve().parent
ROOT = HERE.parents[4]
CACHE = ROOT / ".cache/sources"
BASE = "1dc25318"
END = 2025  # the last full year

# Settled by hand; the evidence is in REPORT.md. (economy, first year, last year): verdict
VERDICTS = {
    ("COD", 2009, 2010): "FAULT: change of base, January 2010",
    ("LSO", 2009, 2010): "FAULT: change of base, March 2009",
    ("DJI", 2013, 2013): "FAULT: change of base, January 2013",
    ("IRQ", 2007, 2007): "FAULT: old and new weights not linked",
    ("IRQ", 2008, 2009): "harmless: new weights against the WEO's old ones",
    ("BLZ", 1998, 2006): "FAULT: changes of 2002-09 repeated four years early",
    ("ROU", 1990, 1991): "FAULT: 1990 is not a full year's average",
    ("RWA", 1994, 1996): "FAULT: 1995 is April to December; 1994 taken from Clio Infra",
    ("NGA", 1984, 1988): "FAULT: years are not the mean of their months",
    ("HRV", 1985, 1993): "FAULT: rounded to one or two digits",
    ("GHA", 1999, 2004): "FAULT: disagrees with official inflation",
    ("GHA", 2009, 2012): "unsettled: perhaps a later official revision in the WEO",
    ("KEN", 2006, 2009): "FAULT: superseded index (the user chose the revised one)",
    ("GEO", 2003, 2003): "FAULT: 4% drop of level",
    ("ALB", 2002, 2003): "FAULT: 2002 is not the mean of its months",
    ("MDV", 2002, 2005): "FAULT: the rise of 2004 is missing",
    ("CRI", 1973, 1975): "harmless: equals the Central Bank's period average",
    ("DMA", 1964, 1964): "harmless: five months, flat prices; not in the app",
    ("MMR", 2003, 2003): "harmless: one month missing, 0.02%",
    ("SAU", 1980, 1980): "harmless: one month missing",
    ("RWA", 1997, 1997): "harmless: two months missing, 0.6%",
    ("TCD", 1983, 1986): "harmless: at most 1.2%; not in the app",
    ("AFG", 2004, 2005): "harmless: ten months in 2004, about 2%",
    ("MDA", 1992, 1994): "harmless: equals the official monthly rates",
    ("COD", 2012, 2012): "harmless: follows 2011's rise; the WEO is the odd one",
    ("NGA", 1976, 1978): "harmless: the central bank's table agrees with the World Bank",
    ("LSO", 1999, 1999): "harmless: one month, but its changes match the WEO's",
    ("TZA", 1978, 1980): "harmless: quarterly figures",
    ("BHR", 1975, 1976): "unsettled: the index starts in mid-year",
    ("BHS", 1972, 1972): "unsettled: the index starts in mid-year",
    ("BWA", 1975, 1975): "unsettled: the index starts in mid-year",
    ("PAN", 1974, 1974): "unsettled: the index starts in mid-year",
    ("MRT", 1985, 1985): "unsettled: the index starts in mid-year",
    ("COD", 1986, 1988): "unsettled",
    ("COD", 1996, 1997): "unsettled",
    ("HTI", 1993, 1997): "unsettled",
    ("ETH", 1996, 1997): "unsettled",
    ("SLE", 2006, 2007): "unsettled",
    ("LBR", 2004, 2005): "unsettled",
    ("COM", 2013, 2014): "unsettled",
    ("BOL", 1967, 1968): "unsettled",
    ("PRY", 1961, 1964): "unsettled",
    ("KWT", 1990, 1991): "unsettled",
    ("MAC", 1998, 1998): "unsettled",
    ("SRB", 1994, 1995): "unsettled",
}
R022 = {"ARM", "KAZ", "LAO", "MNG", "MOZ", "KHM", "STP", "SSD", "YEM"}
# One-month jumps read as changes of base or a run on another base.
BREAKS = {
    ("COD", 2010, 1): "change of base; copied into the yearly figures",
    ("LSO", 2009, 3): "change of base; copied into the yearly figures",
    ("DJI", 2013, 1): "change of base; copied into the yearly figures",
    ("MNG", 1995, 1): "change of base; copied into the yearly figures (R-022)",
    ("GIN", 2007, 1): "wrong month; already fixed in the app (CPI_MONTH_FIXES)",
    ("MMR", 1973, 1): "months of 1970-72 on another base; the yearly figures are right",
    ("SYC", 1985, 9): "months to March 1991 on another base; the yearly figures are right",
    ("SYC", 1991, 4): "end of that run",
    ("LBY", 1978, 1): "15 months high; the yearly figures copy them (no other source)",
    ("LBY", 1979, 4): "end of that run",
}


def monthly(path):
    out = collections.defaultdict(dict)
    with open(path) as f:
        for r in csv.DictReader(f):
            if r["OBS_VALUE"] not in ("", "NaN"):
                y, m = r["TIME_PERIOD"].split("-M")
                out[r["COUNTRY"]][int(y), int(m)] = float(r["OBS_VALUE"])
    return out


def filled(c, y):
    """Percent by which a part-year mean misses the year's mean once missing months are interpolated (in logs)."""
    s = {a * 12 + b - 1: math.log(v) for (a, b), v in M[c].items() if v > 0}
    full = []
    for t in range(y * 12, y * 12 + 12):
        lo = max((u for u in s if u <= t), default=None)
        hi = min((u for u in s if u >= t), default=None)
        if lo is None or hi is None or hi - lo > 24:
            return None
        full.append(math.exp(s[lo] if lo == hi else s[lo] + (s[hi] - s[lo]) * (t - lo) / (hi - lo)))
    part = [math.exp(s[t]) for t in range(y * 12, y * 12 + 12) if t in s]
    return (sum(part) / len(part) / (sum(full) / 12) - 1) * 100


def rate(s, y):
    """Change on the year before, percent."""
    return (s[y] / s[y - 1] - 1) * 100 if y in s and y - 1 in s else None


def fmt(v, n=6):
    return "" if v is None else f"{v:.{n}g}"


def write(name, head, rows):
    with open(HERE / name, "w", newline="") as f:
        w = csv.writer(f, lineterminator="\n")
        w.writerow(head)
        w.writerows(rows)
    print(name, len(rows))


M = monthly(CACHE / "imf-cpi-monthly.csv")
WB = collections.defaultdict(dict)
for d in json.loads((CACHE / "wb-FP.CPI.TOTL.json").read_text())[1]:
    if d["value"] is not None and d["countryiso3code"]:
        WB[d["countryiso3code"]][int(d["date"])] = d["value"]
WEO, LAST, BASIS = collections.defaultdict(dict), {}, {}
with open(CACHE / "imf-weo-pcpi.csv") as f:
    for r in csv.DictReader(f):
        LAST[r["COUNTRY"]] = r["LATEST_ACTUAL_ANNUAL_DATA"]
        BASIS[r["COUNTRY"]] = r["METHODOLOGY_NOTES"]
        if r["OBS_VALUE"]:
            WEO[r["COUNTRY"]][int(r["TIME_PERIOD"])] = float(r["OBS_VALUE"])
FISCAL = {c for c, v in LAST.items() if v.startswith("FY")}


def committed(path):
    return json.loads(subprocess.run(["git", "-C", str(ROOT), "show", f"{BASE}:{path}"], capture_output=True, check=True).stdout)


H = committed("static/data/core/history.json")
MON = committed("static/data/core/monthly.json")
codes = json.loads((ROOT / "node_modules/cldr-core/supplemental/codeMappings.json").read_text())
A2 = {v["_alpha3"]: k for k, v in codes["supplemental"]["codeMappings"].items() if len(k) == 2 and "_alpha3" in v}


def app(c, y):
    """The app's value, source and tier; three blanks if it has none."""
    s = H["cpi"].get(A2.get(c, ""))
    if s and 0 <= y - s["start"] < len(s["values"]) and s["values"][y - s["start"]] is not None:
        for g in s["segments"]:
            if g[0] <= y <= g[1]:
                return [fmt(s["values"][y - s["start"]]), H["sources"][g[2]]["id"], g[3]]
    return ["", "", ""]


def auto(c, y, part, step):
    """A disposition from the numbers alone, where no case was settled by hand."""
    if part is not None and abs(part) <= 1:
        return "harmless: missing months change the mean by under 1%"
    if part is None and (step is None or abs(step) <= 1):
        return "harmless: the gap to the months hardly changes"
    a, b = rate(WB[c], y), rate(WEO[c], y)
    if a is not None and b is not None and abs(a - b) <= 1.5 and c not in FISCAL:
        return "harmless: the WEO agrees with the World Bank"
    return "unsettled: no second source" if b is None else "unsettled: the WEO differs"


def verdict(c, y):
    if c in R022:
        return "R-022"
    return next((v for (k, a, b), v in VERDICTS.items() if k == c and a <= y <= b), "")


# 1. Every year: the World Bank's value over the mean of the IMF's months.
rows, stats = [], collections.Counter()
steps = {}
for c in sorted(WB):
    n, mean = {}, {}
    for (y, _), v in M.get(c, {}).items():
        n[y] = n.get(y, 0) + 1
        mean[y] = mean.get(y, 0) + v
    ratio = {y: WB[c][y] / (mean[y] / n[y]) for y in WB[c] if y in mean}
    for y, r in sorted(ratio.items()):
        if y > END:
            continue
        stats["compared"] += 1
        step = (r / ratio[y - 1] - 1) * 100 if y - 1 in ratio else None
        steps[c, y] = step
        part, off = n[y] < 12, abs(r - 1) > 0.001
        stats["part"] += part
        stats["off"] += off and not part
        if not part and not off and not verdict(c, y):
            continue
        v = verdict(c, y)
        kind = f"{n[y]} months" if part else "constant offset" if step is not None and abs(step) <= 0.5 else "step" if step is not None else "first year"
        stats[kind if not part else "part-year"] += 1
        gap = filled(c, y) if part else None
        v = v or auto(c, y, gap if gap is not None else 99 if part else None, step)
        months = (mean[y] / n[y]) / (mean[y - 1] / n[y - 1]) * 100 - 100 if y - 1 in mean else None
        rows.append([c, y, n[y], fmt(WB[c][y]), fmt(mean[y] / n[y]), fmt((r - 1) * 100, 3), fmt(step, 3), kind, fmt(gap, 3),
                     fmt(rate(WB[c], y), 4), fmt(months, 4), fmt(rate(WEO[c], y), 4), *app(c, y), v])
write("annual-screen.csv", ["economy", "year", "imf_months", "world_bank", "mean_of_months", "difference_pct", "step_pct", "kind", "missing_months_effect_pct",
                            "wb_change_pct", "months_change_pct", "weo_change_pct", "app_value", "app_source", "app_tier", "verdict"], rows)
print(dict(stats))

# 2. Years whose World Bank change is over 4% away from the WEO's.
rows = []
for c in sorted(WB):
    for y in sorted(WB[c]):
        a, b = rate(WB[c], y), rate(WEO[c], y)
        if a is None or b is None or y > END:
            continue
        gap = ((1 + a / 100) / (1 + b / 100) - 1) * 100
        if abs(gap) > 4:
            why = verdict(c, y) or ("WEO year is a fiscal year" if c in FISCAL or "iscal year" in BASIS[c] else "")
            rows.append([c, y, fmt(a, 4), fmt(b, 4), fmt(gap, 3), *app(c, y), why or "not examined"])
write("weo-screen.csv", ["economy", "year", "wb_change_pct", "weo_change_pct", "gap_pct", "app_value", "app_source", "app_tier", "verdict"], rows)
print(collections.Counter(r[-1].split(":")[0] for r in rows))

# 3. One-month jumps: a fall of 8% or a rise of 15%, at least 10% away from the months on either side.
used = collections.defaultdict(set)
for e, s in MON["cpi"].items():
    y0, m0 = map(int, s["start"].split("-"))
    for g in s["segments"]:
        if MON["sources"][g[2]]["id"] == "imf-cpi":
            used[e] |= {divmod(y0 * 12 + m0 - 1 + i, 12) for i in range(g[0], g[1] + 1) if s["values"][i] is not None}
rows = []
for c, s in sorted(M.items()):
    lg = {y * 12 + m - 1: math.log(v) for (y, m), v in s.items() if v > 0}
    d = {t: lg[t] - lg[t - 1] for t in lg if t - 1 in lg}
    for t, x in sorted(d.items()):
        near = sorted(d[u] for u in range(t - 6, t + 7) if u != t and u in d)
        if not near or not (x < math.log(0.92) or x > math.log(1.15)) or abs(x - near[len(near) // 2]) < 0.1:
            continue
        y, m = t // 12, t % 12 + 1
        back = lg.get(t + 1) is not None and lg.get(t - 1) is not None and abs(lg[t + 1] - lg[t - 1]) < abs(x) / 3
        a2 = A2.get(c, "")
        rows.append([c, f"{y}-{m:02d}", fmt((math.exp(x) - 1) * 100, 3), fmt((math.exp(near[len(near) // 2]) - 1) * 100, 2),
                     "yes" if back else "", fmt(rate(WB[c], y), 4), fmt(rate(WEO[c], y), 4), "yes" if a2 in H["cpi"] else "",
                     "yes" if (y, m - 1) in used[a2] else "", BREAKS.get((c, y, m), "R-022" if c in R022 else "")])
write("monthly-jumps.csv", ["economy", "month", "jump_pct", "median_of_nearby_months_pct", "undone_next_month", "wb_change_pct", "weo_change_pct",
                            "in_app", "in_app_monthly", "verdict"], rows)

# 4. The economies the World Economic Outlook loader drops, and what they would add.
rows = []
for c in sorted(FISCAL):
    y1 = 2000 + int(LAST[c][-2:])
    s = H["cpi"].get(A2.get(c, ""))
    ys = [y for y in range(s["start"], s["start"] + len(s["values"])) if s["values"][y - s["start"]] is not None] if s else []
    last = max(ys) if ys else None
    gaps = [abs(math.log(WB[c][y] / WB[c][y - 1]) - math.log(WEO[c][y] / WEO[c][y - 1]))
            for y in range((last or 0) - 2, (last or 0) + 1) if all(k in t for t in (WB[c], WEO[c]) for k in (y, y - 1))]
    to = y1 if "FY(t-1/t) = CY(t)" in BASIS[c] else y1 - 1
    new = [y for y in range((last or to) + 1, to + 1) if y in WEO[c]]
    rows.append([c, LAST[c], to, "yes" if s else "", last or "", " ".join(map(str, new)), fmt(max(gaps) * 100, 3) if gaps else "",
                 "" if not new or not gaps else "yes" if max(gaps) <= 0.05 else "no"])
write("weo-fiscal-years.csv", ["economy", "last_actual", "last_actual_as_calendar_year", "in_app", "app_last_year", "years_weo_would_add",
                               "worst_gap_last_3_years_pct", "passes_the_builds_5pct_test"], rows)
for r in rows:
    print(r)

# 5. The proposed build check, run on the app's economies.
hits = collections.defaultdict(set)
for c in WB:
    if A2.get(c) not in H["cpi"] or c in R022:
        continue
    for y in WB[c]:
        if y > END or app(c, y)[1] != "wb-cpi":
            continue
        k = sum((y, m) in M.get(c, {}) for m in range(1, 13))
        if 0 < k < 11:
            hits["a: fewer than 11 months"].add((c, y))
        if steps.get((c, y)) is not None and abs(steps[c, y]) > 2:
            hits["b: step over 2%"].add((c, y))
        a, b = rate(WB[c], y), rate(WEO[c], y)
        if a is not None and b is not None and c not in FISCAL and abs(math.log((100 + a) / (100 + b))) > 0.1:
            hits["c: over 10% from the WEO"].add((c, y))
        for lag in range(1, 6):
            same = [(WB[c].get(y - i), WB[c].get(y - lag - i)) for i in range(3)]
            if all(None not in s and math.isclose(*s, rel_tol=1e-4) for s in same) and abs(rate(WB[c], y) or 0) > 0.5:
                hits["d: three years repeated"].add((c, y))
    for (y, m), v in M.get(c, {}).items():
        p = M[c].get((y, m - 1) if m > 1 else (y - 1, 12))
        a, b = rate(WB[c], y), rate(WEO[c], y)
        if p and v / p < 0.9 and a is not None and b is not None and b - a > 4:
            hits["e: monthly fall over 10%, and 4 points under the WEO"].add((c, y))
for k, v in sorted(hits.items()):
    print(k, len(v), " ".join(f"{c}{y}" for c, y in sorted(v)))
