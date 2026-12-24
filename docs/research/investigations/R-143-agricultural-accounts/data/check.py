"""Check the rice join against the raw file and R-149. Run from the repository root."""
import csv
import json
from fractions import Fraction
from pathlib import Path

here = Path(__file__).resolve().parent
catalog = json.loads(Path("static/data/core/catalog.json").read_text())["currencies"]
monme = next(c for c in catalog if c["id"] == "X-JPM")
assert monme["validTo"] == 1868 and "Osaka" in monme["aliases"]
with (here / "../../R-149-rice-bread/data/historical.csv").open() as f:
    ref = {int(r["record"]): r for r in csv.DictReader(f) if r["Market"] == "Osaka"}
prices = {}
with Path(".cache/sources/allen-unger-commodities.tab").open(encoding="latin1") as f:
    for i, r in enumerate(csv.DictReader(f), 2):
        if r["Market"] != "Osaka" or r["Commodity"] != "Rice":
            continue
        match = ref.pop(i)
        assert all(k == "record" or r[k] == v for k, v in match.items())
        if r["Variety"] != "Glutinous":
            assert r["Original Measure"] != "Kyoto Rice Koku"
            continue
        assert r["Original Measure"] == "Kyoto Rice Koku" and r["Original Currency"] == "Osaka Monme"
        assert "(Table 8)" in r["Source_Raw"]
        y, p = int(r["Item_Years"]), r["Item_Value_Original"]
        assert y not in prices and Fraction(p) > 0
        prices[y] = (i, p)
assert not ref and sorted(prices) == list(range(1818, 1872))
with (here / "osaka.csv").open("w") as out:
    w = csv.writer(out, lineterminator="\n")
    w.writerow(["year", "record", "monme_per_kyoto_rice_koku", "scope"])
    eligible = {}
    for y, (i, p) in sorted(prices.items()):
        candidate = monme["validFrom"] <= y < monme["validTo"]
        w.writerow([y, i, p, "local" if candidate else "transition" if y == 1868 else "outside"])
        if candidate:
            eligible[y] = Fraction(p)
assert len(eligible) == 50 and eligible[1818] == Fraction("75.2") and eligible[1819] == 67
for x in eligible.values():
    for y in eligible.values():
        assert (1 / x * y) / y * x == 1
print(len(eligible), "local rice prices,", len(eligible)**2, "ordered comparisons checked")
