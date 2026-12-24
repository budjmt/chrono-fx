"""Reconstruct the two Virginia quote bases from the cached HTML."""
import csv, html, re, sys
from pathlib import Path
from fractions import Fraction as F

here = Path(__file__).resolve().parent
cache = here.parents[4] / '.cache/research/R-150/extended'
s = (cache / 'va.html').read_text().split('<table summary="Prices">')[1].split('</table>')[0]
out = [['year','page','basis','printed','derived_pence','warning']]
page = 46
for row in s.split('</tr>')[1:]:
    cols = [' '.join(html.unescape(re.sub('<[^>]+>', '', cell)).split())
            for cell in re.findall('<td.*?>(.*?)</td>',row,re.S)]
    if not cols:
        continue
    year, a,b,c,d,_ = cols
    if year.startswith('['):
        page = int(year[1:3])
        year = year[4:]
    if any([a,b,c,d]):
        assert bool(a+b) != bool(c+d)
        price = (a+b+c+d).replace(' ','')
        sh,p = re.fullmatch(r'(?:(.+?)s)?(?:([0-9/-]+)d)?',price.replace(',','')).groups()
        value = int(sh or '0') * 12 + sum(F(x) for x in (p or '0').split('-'))
        warning = ('compare narrative' if year in ('1625','1630','1736','1775') else
                   'wartime basis' if 1776 <= int(year) <= 1782 else '')
        out.append([year,str(page),'lb' if a+b else 'cwt',price,str(value),warning])
    if '[49]' in cols[-1]:
        page = 49
dest = here / 'quotations.csv'
if sys.argv[1:] == ['--write']:
    with dest.open('w') as f:
        csv.writer(f,lineterminator='\n').writerows(out)
assert list(csv.reader(dest.open())) == out
print(len(out)-1,[(key,sum(x[2]==key for x in out)) for key in ['lb','cwt']])
