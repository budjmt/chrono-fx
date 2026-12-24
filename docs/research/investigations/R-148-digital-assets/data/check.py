"""Check daily price coverage. Run from the repository root with python3 -I."""
import csv
import json
from datetime import date, timedelta
from decimal import Decimal as D
from pathlib import Path

out = Path(__file__).resolve().parent
cache = Path('.cache/research/R-148')
cm = cache/'coinmetrics'
assets = ('btc','eth','doge','xrp','sol')
samples = ('2025-01-01','2025-06-01','2025-12-31')
recent = json.loads((cm/'recent.json').read_text())
assert not recent.get('next_page_url')
day = timedelta(days=1)
with (out/'coverage.csv').open('w') as f, (out/'quotes.csv').open('w') as q:
    cw, qw = [csv.writer(dest,lineterminator='\n') for dest in (f,q)]
    cw.writerow(['asset','first','archive_end','archive_days','through','positive_days',
                 'missing_days','next_day_reference_checks','reference_cells'])
    qw.writerow(['asset','day','PriceUSD','PriceBTC','units_per_usd_fallback','fallback_diff_pct'])
    for asset in assets:
        prices, relative, ref = {}, {}, {}
        with (cm/(asset+'.csv')).open() as file:
            for row in csv.DictReader(file):
                t = date.fromisoformat(row['time'])
                for key, data in [('PriceUSD',prices),('PriceBTC',relative),('ReferenceRateUSD',ref)]:
                    if row.get(key):
                        v = D(row[key])
                        assert v.is_finite() and v > 0 and t not in data
                        data[t] = v
        if not prices:
            cw.writerow([asset,'','',0,'',0,'',0,len(ref)])
            continue
        last, size = max(prices), len(prices)
        checks = [prices[t-day] == v for t,v in ref.items() if t-day in prices]
        assert checks and all(checks)
        extra = [r for r in recent['data'] if r['asset'] == asset]
        assert len(extra) == 213
        for row in extra:
            t = date.fromisoformat(row['time'][:10])
            v = D(row['PriceUSD'])
            assert v.is_finite() and v > 0
            if t == last:
                assert prices[t] == v
            else:
                assert t > last and t not in prices
                prices[t] = v
        assert max(prices) == date(2026,12,21)
        gaps = (max(prices)-min(prices)).days+1-len(prices)
        cw.writerow([asset,min(prices),last,size,max(prices),len(prices),gaps,len(checks),len(ref)])
        if asset == 'btc':
            bitcoin = prices
        for stamp in samples:
            t = date.fromisoformat(stamp)
            assert abs(relative[t]*bitcoin[t]/prices[t]-1) < D('1e-10')
            snapshot = json.loads((cache/'exchange'/(stamp+'.json')).read_text(),parse_float=D)
            assert snapshot['date'] == stamp
            rate = snapshot['usd'][asset]
            assert rate > 0
            if stamp == '2025-06-01' and asset != 'xrp':
                inverse = json.loads((cache/'exchange'/('check-'+asset+'.json')).read_text(),parse_float=D)
                assert inverse['date'] == stamp and abs(rate*inverse[asset]['usd']-1) < D('1e-6')
            qw.writerow([asset,stamp,prices[t],relative[t],rate,round(100*(1/rate/prices[t]-1),5)])
        p1,p2,p3 = [prices[date.fromisoformat(s)] for s in samples]
        print(asset,'100 USD held to June, then December',round(100*p2/p1,2),round(100*p3/p1,2))
