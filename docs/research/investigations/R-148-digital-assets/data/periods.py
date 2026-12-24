"""Compare complete months against daily prices and previously checked annual totals."""
from collections import defaultdict
from calendar import monthrange
from decimal import Decimal
from pathlib import Path
import csv
import runpy
import sys

root = Path(__file__).resolve().parent
# Avoid propagating the writer flag to the annual verifier.
write = '--write' in sys.argv
args = sys.argv
try:
    sys.argv = [args[0]]
    state = runpy.run_path(str(root/'calendar.py'))
finally:
    sys.argv = args

result = [['asset','month','daily_count','sum_daily_USD','mean_USD','last_day_USD']]
for asset,series in sorted(state['data'].items()):
    months=defaultdict(list)
    for day in sorted(series):
        months[day.year,day.month].append(series[day])
    start=len(result)
    for (y,m),values in sorted(months.items()):
        n = monthrange(y,m)[1]
        if len(values)!=n:
            assert (y,m) in (min(months),max(months))
            continue
        total = sum(values)
        result.append([asset,f'{y}-{m:02}',str(n),str(total),str(round(total/n,12)),str(values[-1])])
    print(asset,result[start][1],result[-1][1],len(result)-start)
for asset,y,n,total,mean,last in state['result'][1:]:
    rows = [r for r in result[1:] if r[0]==asset and r[1][:4]==y]
    assert len(rows)==12 and sum(int(r[2]) for r in rows)==int(n)
    assert sum(Decimal(r[3]) for r in rows)==Decimal(total)
    assert Decimal(rows[-1][-1])==Decimal(last)
dest=root/'full-months.csv'
if write:
    with dest.open('w') as f:
        csv.writer(f,lineterminator='\n').writerows(result)
with dest.open() as f:
    assert list(csv.reader(f))==result
print(len(result)-1,'complete UTC months')
