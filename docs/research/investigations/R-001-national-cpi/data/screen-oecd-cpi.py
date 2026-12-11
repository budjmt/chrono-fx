"""Screen WDI CPI against the OECD's national all-items CPI (R-001). Args: oecd.csv wdi.json out.csv"""
import csv, json, sys
from collections import defaultdict
oecd = defaultdict(dict)
for r in csv.DictReader(open(sys.argv[1], encoding='utf-8')):
    if r['OBS_VALUE']:
        oecd[r['REF_AREA']][int(r['TIME_PERIOD'])] = float(r['OBS_VALUE'])
meta, rows = json.load(open(sys.argv[2]))
wdi = defaultdict(dict)
for r in rows:
    if r['value'] is not None:
        wdi[r['countryiso3code']][int(r['date'])] = float(r['value'])
g = lambda s, y: 100 * (s[y] / s[y - 1] - 1) if y in s and y - 1 in s else None
out = csv.writer(open(sys.argv[3], 'w', newline=''), lineterminator='\n')
out.writerow(['economy', 'year', 'oecd_growth_pct', 'wdi_growth_pct', 'wdi_minus_oecd_pp'])
for c in sorted(oecd):
    gaps = []
    for y in range(1960, 2026):
        a, b = g(oecd[c], y), g(wdi[c], y)
        d = None if a is None or b is None else b - a
        out.writerow([c, y, a and round(a, 4), b and round(b, 4), d if d is None else round(d, 4)])
        gaps.append((y, d))
    have = [y for y, d in gaps if d is not None]
    big = [(y, round(d, 2)) for y, d in gaps if d is not None and abs(d) > 0.5]
    # runs of three or more consecutive years over 0.5 pp
    runs, cur = [], []
    for y, d in gaps:
        if d is not None and abs(d) > 0.5: cur.append(y)
        else:
            if len(cur) >= 3: runs.append((cur[0], cur[-1]))
            cur = []
    if len(cur) >= 3: runs.append((cur[0], cur[-1]))
    mx = max((abs(d) for _, d in gaps if d is not None), default=None)
    print(f"{c}: {have[0] if have else '-'}–{have[-1] if have else '-'} ({len(have)} yrs), >0.5pp in {len(big)} yrs, runs≥3: {runs}, max {mx and round(mx,2)}")
    if big and len(big) <= 12: print('   ', big)
