"""Use exact prices per quantity, with no interpolation or mass inferred from volume."""
import csv
from collections import defaultdict
from fractions import Fraction as F
from pathlib import Path

here = Path(__file__).resolve().parent
monthly = defaultdict(dict)
with (here / "monthly.csv").open() as f:
    for row in csv.DictReader(f):
        key = row["series"], int(row["year"])
        m = int(row["month"])
        assert m not in monthly[key] and 1 <= m <= 12
        if row["flag"]:
            assert row["flag"] in ("X","absent") and not row["USD_per_unit"]
            monthly[key][m] = None
        else:
            monthly[key][m] = F(row["USD_per_unit"])
            assert monthly[key][m] > 0

levels = {}
with (here / "annual.csv").open() as f, (here / "ratios.csv").open("w") as dest:
    w = csv.writer(dest, lineterminator="\n")
    w.writerow(["series","year","unit","sum_milli_USD","divisor","tier"])
    for row in csv.DictReader(f):
        key = row["series"], int(row["year"])
        months = monthly.pop(key)
        assert len(months) == 12
        missing = [m for m in range(1,13) if months[m] is None]
        assert missing == list(map(int,row["missing_months"].split()))
        assert int(row["months"]) == 12 - len(missing)
        if missing:
            assert not row["mean_USD_per_unit"]
            continue
        total = 1000 * sum(months.values())
        assert total.denominator == 1
        p = total / 12000
        assert round(p,9) == F(row["mean_USD_per_unit"])
        levels[key] = p
        w.writerow([*key,row["unit"],total,12000,"B"])
assert not monthly and len(levels) == 131

rice, bread, power = "APU0000701312", "APU0000702111", "APU000072610"


def reprice(amount, a, b):
    if a[0] != b[0] or a not in levels or b not in levels:
        return None
    return amount / levels[a] * levels[b]


def weighed(amount, first, last):
    # Matched product and local lb assumed. Pairs are (ticket price, verified lb).
    if not all(p and n and p > 0 and n > 0 for p,n in (first,last)):
        return None
    return F(amount) * first[1] / first[0] * last[0] / last[1]


pairs = 0
for a in levels:
    for b in levels:
        v = reprice(10,a,b)
        if a[0] == b[0]:
            assert reprice(v,b,a) == 10
            pairs += 1
        else:
            assert v is None
for s, expected in [(rice,"20.22"),(bread,"38.73"),(power,"29.28")]:
    assert round(reprice(10,(s,1980),(s,2024)),2) == F(expected)
    assert reprice(10,(s,2025),(s,2024)) is None
for key in [(rice,2020), ("wheat",1980), ("Kyoto Rice Koku",1818)]:
    assert reprice(10,key,(rice,2024)) is None
assert reprice(10,("wheat",1980),(bread,1980)) is None
assert weighed(4,(4,2),(3,1)) == 6
assert weighed(4,(4,None),(3,1)) is None
assert weighed(11,(F("5.5"),4),(F("8.5"),4)) == 17
print(len(levels), "exact annual levels,", pairs, "ordered round trips and",
      len(levels)**2 - pairs, "incompatible pairs rejected")
