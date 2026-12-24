"""Recheck the two distinct series. Requires xlrd in the source environment."""
import csv
import sys
from pathlib import Path
import xlrd

root = Path(__file__).resolve().parent
book = xlrd.open_workbook('.cache/research/R-150/extended/kr.xls')
source = book.sheet_by_name('Rice 1713-1900')
table = [['year_label','season','source_row','silver_g_per_kg','inputs']]
for row in range(9,385):
    year, season, *values = source.row_values(row-1)
    assert int(year) == 1713+(row-9)//2 and season == ('s' if row%2 else 'f')
    if values[-1] == '':
        continue
    assert values[-1] > 0
    inputs = ''.join(col for col,v in zip('CEFGHIJKL',[values[0],*values[2:10]]) if v!='')
    assert inputs
    table.append([int(year),season,row,format(values[-1],'.12g'),inputs])
assert len(table)==344
with (root/'korea-rice.csv').open() as f:
    annual={int(r['lunar_year']):r['g_silver_per_kg'] for r in csv.DictReader(f)}
summary = book.sheet_by_name('Price summary 1713-1910')
for year in range(1713,1911):
    q = summary.cell_value(year-1691, 2)
    assert (q=='') == (year not in annual)
    if q!='':
        assert abs(q-float(annual[year])) < 1e-9
dest = root/'korea-seasons.csv'
if '--write' in sys.argv:
    with dest.open('w') as f:
        csv.writer(f,lineterminator='\n').writerows(table)
with dest.open() as f:
    assert list(csv.reader(f)) == [list(map(str,r)) for r in table]
print(len(table)-1, 'seasonal rice prices checked')
