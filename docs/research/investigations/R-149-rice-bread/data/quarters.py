"""Complete BLS calendar quarters, without filling missing months."""
from collections import Counter
import csv
from fractions import Fraction as F
from pathlib import Path
import sys

folder=Path(__file__).resolve().parent
with (folder/'monthly.csv').open() as f:
    source=list(csv.DictReader(f))
quotes={(r['series'],int(r['year']),int(r['month'])):F(r['USD_per_unit'])
        for r in source if r['USD_per_unit']}
result=[['series','year','quarter','USD_milli_sum','divisor']]
for series in sorted({k[0] for k in quotes}):
    for year in range(1978,2026):
        for q in range(1,5):
            values=[quotes.get((series,year,m)) for m in range(3*q-2,3*q+1)]
            if None in values:
                continue
            total=sum(values)*1000
            assert total.denominator==1 and total>0
            result.append([series,str(year),str(q),str(total),'3000'])
if __name__=='__main__' and '--write' in sys.argv:
    with (folder/'quarters.csv').open('w') as f:
        csv.writer(f,lineterminator='\n').writerows(result)
with (folder/'quarters.csv').open() as f:
    assert list(csv.reader(f))==result
index={(a,y,q):int(total) for a,y,q,total,d in result[1:]}
assert len(index)==len(result)-1
with (folder/'ratios.csv').open() as f:
    for r in csv.DictReader(f):
        assert sum(index[r['series'],r['year'],str(q)] for q in range(1,5))==int(r['sum_milli_USD'])
assert sum(y=='2025' for a,y,q in index)==9 and not any(y=='2025' and q=='4' for a,y,q in index)
print('Complete quarters',dict(Counter(a for a,y,q in index)))
