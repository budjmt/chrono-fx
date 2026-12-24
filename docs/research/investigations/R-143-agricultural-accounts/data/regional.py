"""Build research-only koku tables from the two GPIH workbooks."""
import csv
import sys
from pathlib import Path
from fractions import Fraction as F

here = Path(__file__).resolve().parent
cache = here.parents[4] / '.cache/research/R-150/extended'
other = here.parents[1] / 'R-150-comparable-measures/data'


def read(path):
    with path.open() as f:
        return {int(r['year']): r for r in csv.DictReader(f)}


def write_or_check(name, data):
    path = here / name
    if sys.argv[1:] == ['--write']:
        with path.open('w') as f:
            csv.writer(f, lineterminator='\n').writerows(data)
    with path.open() as f:
        assert list(csv.reader(f)) == [list(map(str, row)) for row in data]


def workbook(name, sheet):
    import xlrd
    return xlrd.open_workbook(str(cache / name)).sheet_by_name(sheet)


if __name__ == '__main__' and '--offline' not in sys.argv:
    early = workbook('koku-early.xls', 'starches')
    late = workbook('koku.xls', 'koku of rice')
    table = [['year','early_osaka_B','osaka_B','otsu_C','banshu_D','fukuchiyama_E',
              'hiroshima_F','bocho_G','saga_H','kumamoto_I','edo_J','osaka_converted_K',
              'nagoya_L','shinshu_M','aizu_N','dewa_O']]
    for y in range(1600,1868):
        a, b = '', ['']*14
        if y <= 1650:
            assert early.cell_value(y-1593,0) == y
            a = early.cell_value(y-1593,1)
        if y >= 1620:
            assert late.cell_value(y-1612,0) == y
            b = late.row_values(y-1612)[1:15]
        table.append([y,a,*b])
    write_or_check('regional.csv',table)

prices = read(here / 'regional.csv')
cash = read(other / 'cash-markets.csv')
osaka = read(other / 'osaka-check.csv')
assert list(prices) == list(range(1600,1868))
assert [y for y,r in prices.items() if not any(v for k,v in r.items() if k!='year')] == [1604,1606]
assert all(F(r['monme_per_koku']) == F(prices[y]['osaka_B']) for y,r in osaka.items())
assert all(F(v)>0 for r in prices.values() for v in r.values() if v)
print('Koku columns', {k:sum(bool(r[k]) for r in prices.values()) for k in prices[1600]})
out = [['year','market_monme_per_koku','converted_ryo_per_koku','implied_monme_per_ryo',
        'kobe_monme_per_ryo','rounding_check','monme_per_kanmon','conditional_mon_per_koku']]
hold = {1781,1824,*range(1843,1850)}
for y in range(1701,1868):
    p = F(prices[y]['osaka_B'])
    gold = prices[y]['osaka_converted_K']
    silver = cash.get(y,{}).get('osaka_monme_per_ryo','')
    rate = cash.get(y,{}).get('osaka_monme_per_kanmon','')
    implied = p / F(gold) if gold else ''
    check = ''
    if implied and silver:
        # Sensitivity only. Assume rounding to the nearest 0.1 and 0.01.
        low = (p-F('0.05'))/(F(gold)+F('0.005'))
        high = (p+F('0.05'))/(F(gold)-F('0.005'))
        check = 'inside' if low <= F(silver) <= high else 'outside'
    mon = 1000*p/F(rate) if rate and y not in hold else ''
    if mon:
        assert mon*F(rate)/1000 == p
    out.append([y,prices[y]['osaka_B'],gold,implied,silver,check,rate,mon])
assert sum(bool(r[-1]) for r in out[1:]) == 109
write_or_check('market-comparisons.csv',out)
print('Osaka ratio tests',[(v,sum(r[5]==v for r in out)) for v in ('inside','outside')])

reference = [['year','market','monme_per_koku','basis','source_cell','tier']]
for y,r in prices.items():
    if y <= 1650:
        name,key,basis,cell = 'Osaka','early_osaka_B','early compilation','starches B'+str(y-1592)
    elif y <= 1700:
        name,key,basis,cell = 'Hiroshima','hiroshima_F','merchant','koku F'+str(y-1611)
    else:
        name,key,basis,cell = 'Osaka','osaka_B','market','koku B'+str(y-1611)
    reference.append([y,name,r[key],basis if r[key] else 'missing',cell,'D' if r[key] else ''])
assert sum(bool(r[2]) for r in reference[1:]) == 266
write_or_check('koku-reference.csv',reference)
assert sum(r[5]=='outside' for r in out)==94
assert sum(r[5]=='inside' for r in out)==19
assert sum(bool(v) for r in prices.values() for k,v in r.items() if k!='year') == 2568

# Keep distinct place and source for the two non-workbook prices.
extended = [reference[0]]
for r in reference[1:]:
    y = r[0]
    if y in (1604,1606):
        assert not r[2]
        r = [y, 'Japan, locality uncertain', '8.71' if y==1604 else '20.00',
             'compiled quote' if y==1604 else 'eighth month lot',
             'NDL944305 p29 Keicho '+str(y-1595), 'D']
    extended.append(r)
assert all(F(r[2]) > 0 for r in extended[1:])
assert F(extended[7][2]) == 30/F('1.5')
write_or_check('koku-extended.csv',extended)

# The B-only scenario never consumes the inconsistent converted C column.
glutinous = read(here / 'osaka.csv')
retest = [['year','basis','monme_per_koku','silver_per_kanmon','mon_per_koku','tier']]
for y in [1824,*range(1843,1850)]:
    rate = cash[y]['osaka_monme_per_kanmon']
    for kind, price in [('market',prices[y]['osaka_B']),
                        ('glutinous',glutinous[y]['monme_per_kyoto_rice_koku'])]:
        answer = 1000 * F(price) / F(rate)
        assert answer * F(rate) == 1000 * F(price)
        retest.append([y,kind,price,rate,answer,'E'])
write_or_check('cash-retest.csv',retest)
