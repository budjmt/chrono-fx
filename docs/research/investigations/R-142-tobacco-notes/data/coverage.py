"""Check printed row transcriptions and union. Optional --write updates pointers only."""
from collections import defaultdict
import csv
from pathlib import Path
import sys
from fractions import Fraction as F

root = Path(__file__).resolve().parent
data = {}
for name in ('chesapeake','farm','probate','quotations'):
    data[name] = defaultdict(list)
    with (root/(name+'.csv')).open() as f:
        for row in csv.DictReader(f):
            data[name][int(row['year'])].append(row)
early,farm,probate,va=data.values()
assert len(early)==30 and all(F(r[0]['mean_sterling_d_per_lb'])*20%1==0 for r in early.values())
assert sorted(farm)==list(range(1659,1711)) and sorted(probate)==list(range(1711,1776))
assert {y for y,v in probate.items() if len(v)>1}=={1772,1773}
for y,v in probate.items():
    if y in (1772,1773):
        assert len({r['n'] for r in v})==1
        assert [r['Z582'] for r in v]==['66 2/3','33 1/3']
    for row in v:
        assert int(row['n'])>=8
        assert bool(row['low_d'])==(y not in (1747,1749,1762))
        assert F(row['low_d'] or '0') <= F(row['mean_d']) <= F(row['high_d'])
# Each cell gives the number of candidates in a named file, never a price.
table=[['year',*data,'sterling_reference']]
for y in range(1615,1790):
    counts = [len(d.get(y,[])) for d in data.values()]
    ref = next((n for n in ('chesapeake','farm','probate') if y in data[n]),'')
    table.append([str(y),*map(str,counts),ref])
assert [r[0] for r in table[1:] if not any(map(int,r[1:5]))]==['1616','1627','1650']
assert sum(bool(r[-1]) for r in table[1:])==147
target=root/'coverage.csv'
if '--write' in sys.argv:
    with target.open('w') as f:
        csv.writer(f,lineterminator='\n').writerows(table)
with target.open() as f:
    assert list(csv.reader(f))==table
print('172 tobacco year labels, 147 with sterling comparisons, two dual valuations')
