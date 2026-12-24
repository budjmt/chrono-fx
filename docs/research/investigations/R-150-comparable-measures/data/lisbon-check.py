"""Compare city substitution and interpolation on withheld Portuguese observations."""
from pathlib import Path
import csv
import sys
from math import exp, log
from statistics import median, mean

here = Path(__file__).resolve().parent


def source(name):
    with (here / name).open() as stream:
        return list(csv.DictReader(stream))


lisbon = {int(r["year"]):float(r["reis_per_day"]) for r in source("lisbon.csv")}
local = {(r["market"],int(r["year"])):float(r["daily_reis"]) for r in source("portugal-check.csv")}
assert 1763 not in lisbon and lisbon[1762] == lisbon[1764] == 300


def endpoints(y, hidden):
    lo = max(t for t in lisbon if t < y and t not in hidden)
    hi = min(t for t in lisbon if t > y and t not in hidden)
    return lo, hi


def bridge(y, lo, hi):
    if lisbon[lo] == lisbon[hi]:
        return lisbon[lo]
    return exp((log(lisbon[lo])*(hi-y)+log(lisbon[hi])*(y-lo))/(hi-lo))


# Withhold each overlapping Lisbon value. Never use the target in the calibration.
for town in ("Porto","Évora"):
    overlap = sorted(y for t,y in local if t == town and y in lisbon and 1703 <= y <= 1770)
    errors = [[],[],[]]
    for y in overlap:
        lo,hi = endpoints(y,{y})
        factor = median(lisbon[t]/local[town,t] for t in overlap if t != y)
        for e,v in zip(errors,[local[town,y],local[town,y]*factor,bridge(y,lo,hi)]):
            e.append(100*abs(v/lisbon[y]-1))
    print(town,len(overlap),[(round(mean(e),2),round(median(e),2)) for e in errors])

# Also hide contiguous runs to test the longest six-year gap.
for width in (1,2,3,6):
    errors=[]
    for first in range(1703,1772-width):
        hidden=set(range(first,first+width))
        if not hidden.issubset(lisbon):
            continue
        lo,hi=endpoints(first,hidden)
        errors.extend(100*abs(bridge(y,lo,hi)/lisbon[y]-1) for y in hidden)
    print("width",width,"comparisons",len(errors),"mean abs %",round(mean(errors),2))

output=[["year","left","right","reis_day_scenario","published_alt_city","published_alt_reis","tier"]]
for year in range(1703,1911):
    if year in lisbon:
        continue
    lo,hi=endpoints(year,set())
    assert hi-lo <= 7
    estimate=bridge(year,lo,hi)
    assert min(lisbon[lo],lisbon[hi])-1e-8 <= estimate <= max(lisbon[lo],lisbon[hi])+1e-8
    place = next((m for m in ("Porto","Évora","Coimbra") if (m,year) in local),"")
    output.append([year,lo,hi,f"{estimate:.6f}",place,local.get((place,year),""),"E"])
assert len(output)==28 and [r[0] for r in output if not r[4]] == [1763]
assert sum(r[4]=="Porto" for r in output)==23
path=here/"lisbon-scenarios.csv"
if __name__=="__main__" and "--write" in sys.argv:
    with path.open("w") as stream:
        csv.writer(stream,lineterminator="\n").writerows(output)
with path.open() as stream:
    assert list(csv.reader(stream)) == [list(map(str,r)) for r in output]
