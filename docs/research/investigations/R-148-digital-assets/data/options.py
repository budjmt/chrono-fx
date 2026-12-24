"""Run from the repository root with python3 -I. See ../OPTIONS.md for the cached requests."""
import csv
import json
from collections import defaultdict
from datetime import date, timedelta
from decimal import Decimal as D
from pathlib import Path

out = Path(__file__).resolve().parent
cache = Path('.cache/research/R-148')
cm = cache / 'coinmetrics'
prices = defaultdict(dict)
for i in range(1, 7):
    page = json.loads((cm / f'compare{i}.json').read_text())
    assert bool(page.get('next_page_url')) == (i < 6)
    for row in page['data']:
        a = row['asset']
        day = date.fromisoformat(row['time'][:10])
        value = D(row['PriceUSD'])
        assert value.is_finite() and value > 0 and day not in prices[a]
        prices[a][day] = value
assert set(prices) == set('xrp ltc usdt usdc sol bch xlm xmr ada bnb btc eth doge'.split())
meta = {r['asset']: r['metrics'][0]['frequencies'][0] for r in json.loads((cm/'options.json').read_text())['data']}
start, end = date(2021,1,1), date(2025,12,31)
span = timedelta(days=30)
snapshots = {d: json.loads((cache/'exchange'/f'{d}.json').read_text(),parse_float=D)
             for d in ('2025-01-01','2025-06-01','2025-12-31')}
with (out/'options.csv').open('w') as f, (out/'options-sample.csv').open('w') as sample:
    w, sw = [csv.writer(dest, lineterminator='\n') for dest in (f,sample)]
    w.writerow(['asset','first_day','last_day','days','windows','doublings','halvings',
                'largest_gain_pct','gain_end','largest_loss_pct','loss_end','max_abs_fallback_gap_pct'])
    sw.writerow(['asset','day','PriceUSD','fallback_units_per_USD','difference_pct'])
    for asset, p in sorted(prices.items(), key=lambda item: min(item[1])):
        first,last = min(p),max(p)
        assert first.isoformat() == meta[asset]['min_time'][:10] and first <= start
        assert meta[asset]['frequency'] == '1d' and meta[asset]['community']
        assert last == date(2026,12,21) and len(p) == (last-first).days+1
        gaps = []
        for stamp,s in snapshots.items():
            v = p[date.fromisoformat(stamp)]
            assert s['date'] == stamp
            quote = s['usd'].get(asset)
            diff = 100*(1/quote/v-1) if quote else None
            if diff is not None:
                gaps.append(abs(diff))
            sw.writerow([asset,stamp,v,quote,round(diff,5) if diff is not None else None])
        moves = [(p[t]/p[t-span], t) for t in p if start+span <= t <= end]
        assert len(moves) == (end-start-span).days+1
        gain, up = max(moves)
        loss, down = min(moves)
        w.writerow([asset,first,last,len(p),len(moves),sum(m>=2 for m,t in moves),
                    sum(m<=D('0.5') for m,t in moves),round(100*(gain-1),2),up,
                    round(100*(loss-1),2),down,round(max(gaps),5) if len(gaps)==3 else None])
        # One event can end the worst decline and start the largest rebound.
        events = {up-span,up,down-span,down}
        if asset in ("usdc","usdt"):
            events.add(date(2023,3,11))
        for t in sorted(events):
            if t.isoformat() not in snapshots:
                sw.writerow([asset,t,p[t],None,None])

# User-approved scope. Compare equal starting USD amounts, keeping token counts fixed.
pilot = ('btc', 'eth', 'doge', 'ltc', 'xrp', 'sol', 'usdc', 'usdt')
with (out/'pilot.csv').open('w') as f:
    w = csv.writer(f, lineterminator='\n')
    w.writerow(['asset','first_day','last_day','days','USD_per_asset_2025_01_01',
                'USD_per_asset_2025_06_01','USD_per_asset_2025_12_31',
                'USD_100_held_to_June','USD_100_held_to_December'])
    for asset in pilot:
        p = prices[asset]
        a, b, c = [p[date.fromisoformat(t)] for t in snapshots]
        assert all(s['usd'][asset] > 0 for s in snapshots.values())
        w.writerow([asset.upper(),min(p),max(p),len(p),a,b,c,round(100*b/a,2),round(100*c/a,2)])
t = date(2023,3,11)
usdt, usdc = prices['usdt'][t], prices['usdc'][t]
assert round(100*usdt,2) == D('100.78') and round(100*usdc,2) == D('97.06')
print(sum(len(prices[a]) for a in pilot), 'daily records. 100 USDT in USDC:', round(100*usdt/usdc,2))
