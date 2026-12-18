"""R-107: derive rates.csv and cambodia-1974.csv from inputs.csv and the app's baseline values.

Run from the repository root: python3 docs/research/investigations/R-107-macau-nepal-cambodia-fx/data/derive.py
It reads the baseline with `git show`, and writes only beside itself.
"""

import csv
import json
import subprocess
from datetime import date
from pathlib import Path

BASELINE = "1dc25318"
HERE = Path(__file__).resolve().parent
history = json.loads(
    subprocess.check_output(["git", "show", f"{BASELINE}:static/data/core/history.json"])
)
inputs = {r["key"]: float(r["value"]) for r in csv.DictReader(open(HERE / "inputs.csv", encoding="utf-8"))}


def app(code, year):
    """The app's value and tier at the baseline (units per US dollar)."""
    s = history["fx"][code]
    i = year - s["start"]
    if i < 0 or i >= len(s["values"]) or s["values"][i] is None:
        return None, ""
    tier = next((g[3] for g in s["segments"] if g[0] <= year <= g[1]), "")
    return s["values"][i], tier


def days(a, b):
    """Days from a to b, both included."""
    return (date.fromisoformat(b) - date.fromisoformat(a)).days + 1


def mean(steps):
    total = sum(days(a, b) for a, b, _ in steps)
    assert total == 365, total
    return sum(days(a, b) * v for a, b, v in steps) / total


rows = []


def add(code, year, proposed, nature, tier, formula, check, decision):
    v, t = app(code, year)
    diff = "" if v is None else f"{(proposed / v - 1) * 100 + 0:.2f}".replace("-0.00", "0.00")
    rows.append(
        [code, year, "" if proposed is None else f"{proposed:.6g}", f"{code} per USD", nature, tier, formula, check,
         "" if v is None else f"{v:.6g}", t, diff, decision]
    )


# Macau: par with the Hong Kong dollar, the open-market rate, where the app has a Hong Kong rate.
for y in range(1936, 1950):
    hkd, _ = app("HKD", y)
    pte, _ = app("PTE", y)
    official = f"official: PTE/5.5 = {pte / 5.5:.6g}, PTE/5 = {pte / 5:.6g}"
    imp = []
    for flow in ("import", "export"):
        k = f"un-{flow}-pataca-{y}"
        if k in inputs:
            imp.append(f"UN {flow}s {inputs[k] / inputs[f'un-{flow}-usd-{y}']:.4g}")
    check = "; ".join(imp + [official])
    if hkd is None:
        add("MOP", y, pte / 5.5, "official", "D", "PTE per USD / 5.5", check, "keep the value; tier C to D")
    else:
        add("MOP", y, hkd, "market", "C", "HKD per USD x 1", check, "replace")

# Nepal: mohars (two to the rupee) at 1.28 rupees to the Indian rupee.
for y in range(1878, 1932):
    inr, _ = app("INR", y)
    if inr is None or app("X-NPM", y)[0] is None:
        continue
    ratio = 2 * inputs["npr-inr-1926-32"]
    landon = 2 * inputs["npr-inr-landon-market"] * inr
    nature = "market annual average" if y >= 1926 else "official fixing"
    add("X-NPM", y, ratio * inr, nature, "C", f"INR per USD x {ratio:g}", f"Landon's 1.24 gives {landon:.6g}",
        "replace" if y >= 1926 else "replace (user's decision)")
inr32, _ = app("INR", 1932)
add("NPR", 1932, inputs["npr-inr-1926-32"] * inr32, "market annual average", "C", "INR per USD x 1.28", "NPR 1933 is at 1.29", "add")

# Cambodia, 1974.
BIS1, BIS2 = inputs["khr-bis-jan-may"], inputs["khr-bis-jun-aug"]
LATE = [
    ("1974-10-01", "1974-10-31", inputs["khr-treasury-oct"]),
    ("1974-11-01", "1974-11-30", inputs["khr-treasury-nov"]),
    ("1974-12-01", "1974-12-31", inputs["khr-treasury-dec"]),
]
SEP = ("1974-09-18", "1974-09-30", inputs["khr-liganda-sep"])
cases = {
    "proposed": [("1974-01-01", "1974-05-31", BIS1), ("1974-06-01", "1974-09-17", BIS2), SEP, *LATE],
    "275 on 1 and 2 January (Liganda)": [("1974-01-01", "1974-01-02", inputs["khr-liganda-jan"]), ("1974-01-03", "1974-05-31", BIS1), ("1974-06-01", "1974-09-17", BIS2), SEP, *LATE],
    "418.3 from 1 May (Treasury)": [("1974-01-01", "1974-04-30", BIS1), ("1974-05-01", "1974-09-17", inputs["khr-treasury-may"]), SEP, *LATE],
    "1280 from 18 September": [("1974-01-01", "1974-05-31", BIS1), ("1974-06-01", "1974-09-17", BIS2), (SEP[0], SEP[1], inputs["khr-treasury-oct"]), *LATE],
    "1100 held to the end of the year": [("1974-01-01", "1974-05-31", BIS1), ("1974-06-01", "1974-09-17", BIS2), ("1974-09-18", "1974-12-31", SEP[2])],
    "418 held to 30 September": [("1974-01-01", "1974-05-31", BIS1), ("1974-06-01", "1974-09-30", BIS2), *LATE],
}
with open(HERE / "cambodia-1974.csv", "w", newline="", encoding="utf-8") as f:
    w = csv.writer(f, lineterminator="\n")
    w.writerow(["case", "from", "to", "days", "riels_per_usd", "day_weighted_mean_1974"])
    for name, steps in cases.items():
        for a, b, v in steps:
            w.writerow([name, a, b, days(a, b), f"{v:g}", f"{mean(steps):.2f}"])
old = (5 * BIS1 + 3 * BIS2) / 8
low, high = min(map(mean, cases.values())), max(map(mean, cases.values()))
add("X-KHL", 1974, round(mean(cases["proposed"]), 1), "official to 17 September, then market", "C", "day-weighted mean (cambodia-1974.csv)",
    f"other readings {low:.1f} to {high:.1f}; the app's value is (5x375+3x418)/8 = {old:g}", "replace")

with open(HERE / "rates.csv", "w", newline="", encoding="utf-8") as f:
    w = csv.writer(f, lineterminator="\n")
    w.writerow(["currency", "year", "proposed", "unit", "nature", "tier", "formula", "check", "app_value", "app_tier", "difference_percent", "decision"])
    w.writerows(rows)

for k in ("import", "export"):
    for y in (1937, 1938, 1948, 1951, 1952):
        a, b = inputs.get(f"un-{k}-pataca-{y}"), inputs.get(f"un-{k}-usd-{y}")
        if a and b:
            h = app("HKD", y)[0]
            print(k, y, f"{a / b:.3f}", f"rounding {(a - .05) / (b + .05):.3f}-{(a + .05) / (b - .05):.3f}", "HKD", h, f"{(a / b / h - 1) * 100:+.1f}%", "app", app("MOP", y)[0], f"{(a / b / app('MOP', y)[0] - 1) * 100:+.1f}%")
for n, s in cases.items():
    print(n, round(mean(s), 2))
pre, post = app("PTE", 1948)[0] / 5.5, app("PTE", 1950)[0] / 5
print("1949 official, 261 days at 5.5 and 104 at 5:", round((261 * pre + 104 * post) / 365, 4), pre, post)
print("rows", len(rows), "by currency", {c: sum(r[0] == c for r in rows) for c in ("MOP", "X-NPM", "NPR", "X-KHL")})
