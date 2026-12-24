"""From the repository root, verify HTML tables without executing downloaded code."""
import csv, json, re
from datetime import date, datetime, timedelta
from decimal import Decimal as D
from html import unescape
from pathlib import Path

cache = Path('.cache/research/R-141')
def rows(file):
    s = (cache/file).read_text()
    result = {}
    for rec in re.findall(r'<tr\b[^>]*>(.*?)</tr>', s, re.S|re.I):
        cells = [unescape(re.sub('<[^>]*>', '', x)).strip() for x in re.findall(
            r'<td\b[^>]*>(.*?)</td>',rec,re.S|re.I)]
        if not cells or not re.fullmatch(r'[1-7]/\d+/1946', cells[0]):
            continue
        t = datetime.strptime(cells[0],'%m/%d/%Y').date()
        assert t not in result
        result[t] = cells
    assert len(result)==212
    return result

def num(x):
    return D(x.replace('.','').replace(',','.')) if x else None

index = rows('index.html')
market = rows('a-hiperinflacio-merteke-aranyban-es-dollarban.html')
m = json.loads(Path('static/data/core/monthly.json').read_text(), parse_float=D)
assert m['version']=='monthly-77b433187735'
days = m['days']['X-HUP']
p = {date.fromisoformat(days['start'])+timedelta(i): v for i,v in enumerate(days['values'])}
# KSH, Hungarian Statistical Review special 15, p. 4, printed and PDF.
for month, rate in [(1,1),(4,44),(5,630),(6,160000),(7,7500000000)]:
    assert num(index[date(1946,month,1)][2])==rate
assert num(index[date(1946,7,31)][2])*200000000==D('4e29')
obs, comparisons = [], []
for t,r in sorted(index.items()):
    official = num(r[2])
    assert official and official>0
    if t.month != 7 or p[t] is None:
        continue
    ordinary, tax = map(num,market[t][3:5])
    assert tax>0 and (ordinary is None or ordinary==p[t])
    obs.append((t,r[2],market[t][3],market[t][4],official,tax,p[t]))
    if ordinary:
        comparisons.append((t, round(100*(tax*official/ordinary-1),4)))
print('index',len(index),'July tax quotes with existing day',len(obs),'overlaps',comparisons)
assert len(obs) == 27 and len(comparisons) == 12
assert set(index) == set(market) == {date(1946,1,1)+timedelta(i) for i in range(212)}
assert {t for t,*_ in obs} == {t for t in index if t.month == 7 and t.weekday() != 6}
assert all(not row[4] for t,row in market.items() if t.month < 7)
allowed = {t:tax for t,_,_,_,_,tax,_ in obs}
assert num(market[date(1946,7,14)][4]) == 23200000 and date(1946,7,14) not in allowed
assert allowed[date(1946,7,15)] == 28300000
assert dict(comparisons)[date(1946,7,2)] == 35
assert dict(comparisons)[date(1946,7,13)] == 0
hist = json.loads(Path("static/data/core/history.json").read_text())
assert hist["version"] == "history-5f955500625e"

base = Path(__file__).parent
with (base/'sample.csv').open() as f:
    saved = list(csv.reader(f))
assert saved[1:] == [list(map(str, row)) for row in obs if row[0].day in (1,9,13,15,31)]
with (base/'covers.csv').open() as f:
    covers = {date.fromisoformat(r['date']): D(r['price']) for r in csv.DictReader(f)
              if r['role']=='selected' and r['unit']=='adópengő'}
assert len(covers)==22
# Only availability flags leave this check. Keep private quotes local.
matched = {t:allowed[t]/covers[t] for t in allowed.keys() & covers.keys()}
assert len(matched)==18
assert matched[date(1946,7,13)]==950 and matched[date(1946,7,31)]==115
assert all(t.weekday()==6 for t in covers.keys()-matched.keys())
with (base/'availability.csv').open() as f:
    assert list(csv.reader(f))[1:] == [[str(t),'1',str(int(t in allowed)),str(int(t in covers))]
                                     for t in sorted(index)]
print(len(matched),'same-day cover and private quotation dates')
