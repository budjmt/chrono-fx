"""Check Table 1 independently and emit a labelled research selection to stdout."""
import csv
from fractions import Fraction as F
from pathlib import Path
import sys

folder = Path(__file__).resolve().parent
with (folder / "cash-markets.csv").open(encoding="utf-8") as stream:
    raw = list(csv.DictReader(stream))
assert [int(r["year"]) for r in raw] == [1733, *range(1736, 1868)]
index = {}
with (folder / "edo-index.csv").open() as stream:
    for row in csv.DictReader(stream):
        for y,v in enumerate(row["successive_tenths_base_100"].split(),int(row["first"])):
            assert y not in index
            index[y] = None if v == "-" else F(v)/10
assert list(index) == [int(r["year"]) for r in raw]
values = [F(r["edo_mon_per_ryo"]) for r in raw if 1810 <= int(r["year"]) <= 1814]
base = sum(values)/len(values)
assert base == 6798
ratios, converted, choices, disagreements = set(), set(), [], set()
for row in raw:
    year = int(row["year"])
    a, b, c, e, ratio = [F(row[key]) if row[key] else None for key in (
        "osaka_monme_per_ryo", "osaka_monme_per_kanmon", "osaka_mon_per_ryo_converted",
        "edo_mon_per_ryo", "printed_E_over_C")]
    if ratio:
        assert c and e
        if abs(e/c - ratio) > F("0.001"):
            ratios.add(year)
    if c:
        assert a and b
        # Allow rounding of the two printed inputs and the converted result.
        delta = F("0.005")
        if not (1000*(a-delta)/(b+delta)-F("0.5") <= c <=
                1000*(a+delta)/(b-delta)+F("0.5")):
            converted.add(year)
    assert bool(index[year]) == bool(e)
    if e:
        if abs(100*e/base-index[year]) > F("0.05"):
            disagreements.add(year)
        if year in ratios or year in disagreements:
            assert (year in ratios) != (year in disagreements)
            choices.append([year, "Edo", int(e), "midrange", "D",
                            "ratio differs" if year in ratios else "index differs"])
        else:
            choices.append([year, "Edo", int(e), "midrange", "C", ""])
    elif c and year not in converted:
        choices.append([year, "Osaka", int(c), "converted midrange", "D", ""])
assert disagreements == {1761}
assert ratios == {1759, 1805}, ratios
assert converted == {1781, 1824, *range(1843, 1850)}, converted
assert [r[0] for r in choices if r[1] == "Osaka"] == [1851, 1856, 1865, 1866]
assert len(choices) == 133
assert sum(bool(r["osaka_monme_per_kanmon"]) for r in raw) == 118
assert sum(bool(r["printed_E_over_C"]) for r in raw) == 112
header = ["year", "market", "mon_per_ryo", "basis", "tier","warning"]
if __name__ == "__main__":
    if sys.argv[1:] == ["--strict"]:
        choices = [row for row in choices if not row[-1]]
        assert len(choices) == 130
    writer = csv.writer(sys.stdout, lineterminator="\n")
    writer.writerows([header, *choices])
else:
    with (folder / "mon-selection.csv").open(encoding="utf-8") as stream:
        assert list(csv.reader(stream)) == [header, *[list(map(str, r)) for r in choices]]
