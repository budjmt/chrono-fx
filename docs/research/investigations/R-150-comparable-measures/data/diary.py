"""Read-only coverage check. No daily records or prices exported."""
import collections
import csv
import re
import statistics
import xml.etree.ElementTree as ET
import zipfile
from fractions import Fraction as F
from pathlib import Path

folder = Path(__file__).resolve().parent
cache = folder.parents[4] / '.cache/research/R-150/extended'


def diary():
    with zipfile.ZipFile(cache / 'kinsei.xlsx') as book:
        strings = [''.join(n.itertext()) for n in ET.fromstring(book.read('xl/sharedStrings.xml'))]
        for _, row in ET.iterparse(book.open('xl/worksheets/sheet1.xml')):
            if not row.tag.endswith('}row'):
                continue
            data = {}
            for cell in row:
                v = cell.findtext('{*}v')
                if v:
                    data[cell.get('r').rstrip('0123456789')] = strings[int(v)] if cell.get('t')=='s' else v
            row.clear()
            if re.match(r'^1[78]\d\d', data.get('B','')):
                yield int(data['B'][:4]), data


def num(s):
    return F(s) if s and re.fullmatch(r'\d+(?:\.\d+)?',s) and F(s)>0 else None


cash, gold, pairs = (collections.defaultdict(list) for _ in range(3))
for year,d in diary():
    if not 1787 <= year <= 1867:
        continue
    for low,high,memo,target in [('H','I','J',gold), ('K','L','M',cash)]:
        if target is gold and year>=1859:
            continue
        a,b = num(d.get(low)),num(d.get(high,d.get(low)))
        if d.get(memo) or not a or not b or b < a:
            continue
        target[year].append((a+b)/2)
        if target is cash and num(d.get('N')) and re.fullmatch(r'[一-龯]{1,5}米', d.get('O','')):
            pairs[year].append(1000*num(d['N'])/((a+b)/2))

for name,series,end in [('gold',gold,1858),('cash',cash,1867),('paired',pairs,1867)]:
    print(name,len(series),sum(map(len,series.values())),sorted(set(range(1787,end+1))-series.keys()))

with (folder.parent.parent/'R-143-agricultural-accounts/data/market-comparisons.csv').open() as f:
    prices = {int(r['year']):r for r in csv.DictReader(f)}
errors = collections.defaultdict(list)
for year,quotes in gold.items():
    row = prices[year]
    if len(quotes)<100 or not row['rounding_check']:
        continue
    for key in ['kobe_monme_per_ryo','implied_monme_per_ryo']:
        centre = statistics.median(quotes)
        errors[key].append(abs(F(row[key])/centre - 1))
for key, values in errors.items():
    print(key, len(values),round(100*float(statistics.median(values)),3))
print('Withheld years with paired dates', [(y,len(pairs.get(y,[]))) for y in [1824,*range(1843,1850)]])

for y in [1824,*range(1843,1850)]:
    quote = F(prices[y]['monme_per_kanmon'])
    values = cash[y]
    print(y, 'in observed range', min(values)<=quote<=max(values),
          'within 5% of daily median', abs(quote/statistics.median(values)-1)<=F(1,20))
    assert min(values)<=quote<=max(values)
    assert abs(quote/statistics.median(values)-1)<=F(1,20)
assert (len(pairs),sum(map(len,pairs.values()))) == (62,14036)
assert len(errors['kobe_monme_per_ryo']) == 53
