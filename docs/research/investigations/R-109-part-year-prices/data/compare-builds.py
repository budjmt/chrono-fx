"""R-109: list every price year that proposed.patch changes, from two built copies of the app.

Run:  python3 -I compare-builds.py <app root> <patched copy's root>      (writes proposed-values.csv beside itself)
The app root must hold the baseline's static/data (history-793a2fcedad2).
"""

import csv
import json
import pathlib
import sys

HERE = pathlib.Path(__file__).resolve().parent


def prices(root):
    h = json.loads((pathlib.Path(root) / "static/data/core/history.json").read_text())
    out = {}
    for e, s in h["cpi"].items():
        for a, b, src, tier, *_ in s["segments"]:
            for y in range(a, b + 1):
                if s["values"][y - s["start"]] is not None:
                    out[e, y] = (s["values"][y - s["start"]], h["sources"][src]["id"], tier)
    return out


now, new = prices(sys.argv[1]), prices(sys.argv[2])
assert now.keys() == new.keys(), "a year was gained or lost"
with open(HERE / "proposed-values.csv", "w", newline="") as f:
    w = csv.writer(f, lineterminator="\n")
    w.writerow(["economy", "year", "app_value", "app_source", "app_tier", "proposed_value", "proposed_source", "proposed_tier", "factor", "kind"])
    n = {}
    for (e, y), (v, src, tier) in sorted(new.items()):
        old = now[e, y]
        if abs(v / old[0] - 1) > 1e-6 or (src, tier) != old[1:]:
            kind = "moved" if (src, tier) == old[1:] else "replaced"
            n[kind] = n.get(kind, 0) + 1
            w.writerow([e, y, old[0], old[1], old[2], v, src, tier, f"{v / old[0]:.4f}", kind])
print(n)
