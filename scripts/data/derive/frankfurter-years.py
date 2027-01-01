#!/usr/bin/env python3
"""Yearly average exchange rates from central banks' daily ones, for a year no database has yet (R-183).

Run after the year has ended:  python3 -I scripts/data/derive/frankfurter-years.py 2026
It writes scripts/data/sources/frankfurter-years.json, and prints how far the same sum for the year
before is from the rate in static/data/core/history.json. About 25 small requests.

Each figure is the mean of twelve monthly averages (Frankfurter, v2, group=month), as the World Bank
averages its own. A year without all twelve months is refused. Drop a year from the file once the
World Bank has it: the build prefers the World Bank's in any case.
"""
import json
import sys
import time
import urllib.request
from pathlib import Path

ROOT = Path(__file__).resolve().parents[3]
OUT = ROOT / 'scripts/data/sources/frankfurter-years.json'
API = 'https://api.frankfurter.dev/v2/rates'

# Where the blend of all central banks was more than 0.5% from the official average of the year
# before, the currency's own central bank. Its name is in sources/frankfurter-years.ts.
OWN = {
    'AFN': 'dab.transfer', 'AOA': 'bna', 'BWP': 'bob', 'BYN': 'nbrb', 'CDF': 'bcccd', 'FJD': 'rbf',
    'GMD': 'cbg', 'IQD': 'cbi', 'IRR': 'cbiir', 'LAK': 'bol.reference', 'LBP': 'bdl', 'LRD': 'cbllr',
    'MZN': 'bm', 'TOP': 'nrbt', 'TZS': 'bota', 'VUV': 'rbv', 'WST': 'cbs',
}
# People pay far more than the official rate: sources/market-years.ts and venezuela-parallel.ts.
MARKET = set('BIF CUP ERN ETB KPW LYD MMK MWK SDG SOS SSP TMT VES YER'.split())
# Gold and silver are the World Bank's. The Gibraltar pound is a pound sterling.
SKIP = {'USD', 'XAU', 'XAG', 'XPT', 'XPD', 'GIP'}


def get(**query):
    url = API + '?' + '&'.join(f'{k}={v}' for k, v in query.items())
    req = urllib.request.Request(url, headers={'User-Agent': 'chrono-fx (research)'})
    time.sleep(0.3)
    with urllib.request.urlopen(req, timeout=60) as r:
        return json.load(r)


def yearly(year, rows):
    months = {}
    for r in rows:
        if r['date'][:4] == str(year):
            months.setdefault(r['quote'], {}).setdefault(r['date'][5:7], []).append(r['rate'])
    return {
        q: sum(sum(v) / len(v) for v in m.values()) / 12 for q, m in months.items() if len(m) == 12
    }


def averages(year, wanted):
    span = {'base': 'USD', 'from': f'{year}-01-01', 'to': f'{year}-12-31'}
    blend = yearly(year, get(**span, group='month'))
    out = {q: v for q, v in blend.items() if q in wanted and q not in OWN}
    for q, bank in OWN.items():
        out.update(yearly(year, get(**span, group='month', quotes=q, providers=bank)))
    # The new Syrian pound of 2026 is a hundred old ones, which the first days of the year still quote.
    if year == 2026:
        daily = get(**span, quotes='SYP')
        for r in daily:
            if r['rate'] > 2000:
                r['rate'] /= 100
        out.update(yearly(year, daily))
    if 'GBP' in out:
        out['GIP'] = out['GBP']
    return {q: float(f'{v:.6g}') for q, v in sorted(out.items())}


def main():
    year = int(sys.argv[1])
    catalog = json.loads((ROOT / 'static/data/core/catalog.json').read_text())
    wanted = {
        c['id'] for c in catalog['currencies']
        if c.get('validTo') is None and c['id'] not in MARKET | SKIP
    }
    made, before = averages(year, wanted), averages(year - 1, wanted)
    fx = json.loads((ROOT / 'static/data/core/history.json').read_text())['fx']
    for q in sorted(wanted | set(OWN)):
        s = fx.get(q)
        i = year - 1 - s['start'] if s else -1
        known = s['values'][i] if s and 0 <= i < len(s['values']) else None
        if q not in made:
            if known:
                print(f'{q}: no whole {year}')
        elif not known or q not in before:
            print(f'{q}: {year} {made[q]}, {year - 1} {before.get(q)}, unchecked')
        elif abs(before[q] / known - 1) > 0.005:
            print(f'{q}: {year - 1} {before[q]} against {known}, {100 * (before[q] / known - 1):+.2f}%')
    years = json.loads(OUT.read_text()) if OUT.exists() else {}
    years[str(year)] = made
    OUT.write_text(json.dumps(years, indent='\t', sort_keys=True) + '\n')
    print(len(made), 'currencies')


main()
