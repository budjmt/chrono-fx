"""Reproduce the WDI extract and comparisons. Run from the repository root with python3 -I."""
import csv
import gzip
import json
import math
from pathlib import Path

out = Path(__file__).resolve().parent
cache = Path('.cache/research/R-063/wdi')
history = json.loads(Path('static/data/core/history.json').read_text())
assert history['version'] == 'history-5f955500625e'
meta, regions = json.loads((cache / 'countries.json').read_text())
assert meta['pages'] == 1 and meta['total'] == len(regions)
areas = {r['id'] for r in regions if r['region']['id'] != 'NA'}
codes = ['PA.NUS.PRVT.PP', 'PA.NUS.PPP', 'NY.GDP.PCAP.CN']
series = {}
for code in codes:
    meta, data = json.loads((cache / (code + '.json')).read_text())
    assert meta['pages'] == 1 and meta['total'] == len(data)
    assert meta['lastupdated'] == '2026-12-16' and meta['sourceid'] == '2'
    observations = series[code] = {}
    for row in data:
        assert row['indicator']['id'] == code
        area, year, value = row['countryiso3code'], int(row['date']), row['value']
        if area not in areas or value is None or value <= 0:
            continue
        assert (area, year) not in observations and math.isfinite(value)
        observations[area, year] = value
    print(code, len(observations), 'positive cells', len({a for a,y in observations}),
          'economies', min(y for a,y in observations), max(y for a,y in observations))
    if code.startswith('PA.'):
        assert all(v == 1 for (a,y),v in observations.items() if a == 'USA')

with (out / 'coverage.csv').open('w') as f:
    writer = csv.writer(f, lineterminator='\n')
    writer.writerow(['year', *codes])
    for year in sorted({y for records in series.values() for a,y in records}):
        writer.writerow([year, *[sum(y == year for a,y in records) for records in series.values()]])

def factors(area):
    return [series[code][area, 2021] for code in codes]

with (out / 'example.csv').open('w') as f:
    writer = csv.writer(f, lineterminator='\n')
    writer.writerow(['year','economy','unit',*codes,'units_per_USD','fx_tier',
                     'fx_100','household_100','gdp_ppp_100','output_share_100',
                     'household_minus_fx','difference_pct'])
    for area, unit in [('USA','USD'),('GBR','GBP'),('IND','INR'),('JPN','JPY'),
                       ('DEU','EUR'),('PRT','EUR')]:
        fx = history['fx'][unit]
        rate = fx['values'][2021-fx['start']]
        tier, = [s[3] for s in fx['segments'] if s[0] <= 2021 <= s[1]]
        values = factors(area)
        amounts = [100 * b / a for a,b in zip(factors('USA'), values)]
        delta = amounts[0] - 100 * rate
        writer.writerow([2021,area,unit,*values,rate,tier,*[round(n,6) for n in
                         [100*rate,*amounts,delta,100*delta/(100*rate)]]])

# Cross rates must be reversible and must agree via a third place.
for i in range(3):
    def convert(amount, source, target):
        return amount / factors(source)[i] * factors(target)[i]
    direct = convert(100, 'GBR', 'IND')
    assert math.isclose(convert(direct,'IND','GBR'), 100)
    assert math.isclose(convert(convert(100,'GBR','JPN'),'JPN','IND'), direct)
    print('DEU to PRT', codes[i], convert(100,'DEU','PRT'))

# Recheck R-035's implicit conversion factors from matched hourly earnings cells.
earnings = {}
with gzip.open('.cache/r035/EAR_EHRA_SEX_OCU_CUR_NB_A.csv.gz', 'rt') as f:
    for row in csv.DictReader(f):
        if row['sex'] != 'SEX_T' or row['classif1'] != 'OCU_ISCO08_9':
            continue
        if row['classif2'] not in ('CUR_TYPE_LCU', 'CUR_TYPE_PPP') or not row['obs_value']:
            continue
        key = row['ref_area'], int(row['time']), row['source'], row['obs_status']
        target = earnings.setdefault(key, {})
        assert row['classif2'] not in target
        target[row['classif2']] = float(row['obs_value'])
with (out / 'wages.csv').open('w') as f:
    writer = csv.writer(f, lineterminator='\n')
    writer.writerow(['economy','year','source','status','hourly_local','hourly_ppp',
                     'implied_ppp','wdi_household','difference_pct','hours_for_USD100_equivalent'])
    for (area,year,source,status), pair in sorted(earnings.items()):
        if (year != 2024 or area not in ('USA','GBR','IND','NGA')) and (
                year != 2025 or area not in ('USA','GBR','IND')):
            continue
        local, ppp = pair['CUR_TYPE_LCU'], pair['CUR_TYPE_PPP']
        factor = series[codes[0]].get((area,year))
        writer.writerow([area,year,source,status,local,ppp,round(local/ppp,6),factor,
                         round(100*(local/ppp/factor-1),6) if factor else None,round(100/ppp,6)])
for kind in ['CUR_TYPE_LCU', 'CUR_TYPE_PPP']:
    points = [(area,year) for (area,year,_,_),row in earnings.items() if row.get(kind,0) > 0]
    print(kind,len(set(a for a,y in points)),min(y for a,y in points),max(y for a,y in points))
