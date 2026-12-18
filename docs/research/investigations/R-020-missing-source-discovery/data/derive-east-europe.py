"""R-020: writes the two derived tables from the figures transcribed in east-europe-prices.csv's
sources. Reads static/data/core/history.json; writes only this folder. Run: python3 -I derive-east-europe.py
The method for each country is in ../EAST-EUROPE-REPORT.md."""
import csv, json, os
from math import log, exp
here = os.path.dirname(os.path.abspath(__file__))
root = os.path.abspath(os.path.join(here, *[os.pardir] * 5))
H = json.load(open(os.path.join(root, 'static/data/core/history.json')))
def app(c, y):
    s = H['cpi'][c]; i = y - s['start']
    return s['values'][i] if 0 <= i < len(s['values']) else None

prices, prop = [], []
def rec(c, y, period, v, food, base, src, loc, checked, note=''):
    prices.append([c, y, period, v, food, base, src, loc, checked, note])
def out(c, y, v, tier, kind, method):
    a = app(c, y)
    prop.append([c, y, f'{v:.6g}', tier, kind, '' if a is None else f'{a:.6g}',
                 '' if a is None else f'{100 * (v / a - 1):+.1f}', method])
lm = lambda a, b: (b - a) / log(b / a)   # mean of a log-linear path from a to b
trap = lambda c: sum((c[i] + c[i + 1]) / 2 for i in range(len(c) - 1)) / (len(c) - 1)

# ---- Hungary -------------------------------------------------------------------------------
GAL = {1914: 132.66, 1915: 189.59, 1916: 270.82, 1917: 445.93, 1918: 678.51, 1919: 2116.54,
       1920: 4279.87, 1921: 5823.57, 1922: 27982.73, 1923: 574100, 1924: 2082100}
JUN = {1924: 1895100, 1925: 2018100, 1926: 1858100}
for y, v in GAL.items():
    rec('HU', y, 'Dec 31', v, '', 'July 1914=100', 'nicb-1927', 'table 43, p. 207', 'image',
        'printed as per cent of increase; 100 added' + ('; printed in thousands' if y > 1922 else ''))
for y, v in JUN.items():
    rec('HU', y, 'June 30' if y < 1926 else 'June 26', v, '', 'July 1914=100', 'nicb-1927', 'table 43, p. 207', 'image', 'printed as per cent of increase in thousands; 100 added')
OFF = [17103, 16784, 16556, 16134, 15823, 16440, 16165, 16126, 15354, 15253, 14330, 14274, 14743]
for i, v in enumerate(OFF):
    rec('HU', 1924 if i == 0 else 1925, 'month-end ' + ('12' if i == 0 else f'{i:02}'), v, '', '1913=1', 'nicb-1927', 'table 42, p. 205', 'image', 'Central Statistical Office, housing included')
M = {1922: [3.15, 10.45, 10.96, 13.12, 2.94, 18.52, 4.54, 69.31, 23.91, 20.10, -0.28, 6.08],
     1923: [13.04, 13.42, 33.64, 28.41, 19.16, 52.30, 93.95, 49.26, 17.86, 10.71, 7.10, 11.93],
     1924: [20.99, 60.43, 33.75, 5.76, 11.70, 10.56, 2.26, 0.55, 0.014, 2.08, 3.32, 1.38]}
for y, m in M.items():
    for i, v in enumerate(m):
        loc = 'table 6, p. 118' if y == 1922 or i == 0 else 'table 7, p. 124' if y == 1923 or i < 4 else 'table 8, p. 128' if i < 6 else 'table 9, p. 132'
        rec('HU', y, f'change in month {i + 1:02}, %', v, '', 'previous month', 'botos', loc, 'image', "Gál's index (Szakszervezeti Értesítő)")
def path(start, changes, end):
    """Chain the monthly changes and spread the closing error evenly over the months."""
    c = [start]
    for x in changes: c.append(c[-1] * (1 + x / 100))
    k = end / c[-1]; n = len(changes)
    return [v * k ** (i / n) for i, v in enumerate(c)], k
hu = {1914: (100 + lm(100, GAL[1914])) / 2}
for y in range(1915, 1921): hu[y] = lm(GAL[y - 1], GAL[y])
jul = GAL[1920] * (1 - .0782)
hu[1921] = (7 * lm(GAL[1920], jul) + 5 * lm(jul, GAL[1921])) / 12
err = {}
for y in (1922, 1923):
    p, err[y] = path(GAL[y - 1], M[y], GAL[y]); hu[y] = trap(p)
a, e1 = path(GAL[1923], M[1924][:6], JUN[1924]); b, e2 = path(JUN[1924], M[1924][6:], GAL[1924])
hu[1924] = trap(a + b[1:]); err['1924a'], err['1924b'] = e1, e2
dec25 = GAL[1924] * (1 - .095)
hu[1925] = (lm(GAL[1924], JUN[1925]) + lm(JUN[1925], dec25)) / 2
print('HU closing factors', {k: round(v, 3) for k, v in err.items()}, 'averages', {k: round(v, 1) for k, v in hu.items()})
print('HU 1925 on the official shape', trap(OFF) * (GAL[1924] / OFF[0] + JUN[1925] / OFF[6]) / 2)
for y in range(1914, 1925):
    out('HU', y, app('HU', 1925) * hu[y] / hu[1925], 'D' if y < 1922 else 'C', 'derived',
        f"Gál's index, year's mean {hu[y]:.1f} on July 1914=100, chained at 1925 ({hu[1925]:.0f})")

# ---- Bulgaria ------------------------------------------------------------------------------
BGA = {1929: 172, 1930: 157, 1931: 138, 1932: 126, 1933: 117, 1934: 110, 1935: 102, 1936: 98, 1937: 100, 1938: 103, 1939: 106,
       1940: 118, 1941: 143, 1942: 189, 1943: 240, 1944: 359, 1945: 540, 1946: 607, 1947: 675}
BGF = dict(zip(BGA, [170, 139, 109, 100, 95, 95, 93, 94, 100, 108, 110, 124, 156, 219, 294, 464, 703, 798, 908]))
for y, v in BGA.items(): rec('BG', y, 'year', v, BGF[y], '1937=100', 'un-syb-1948', 'table 138, p. 367', 'image', 'new index (1939=100) spliced to the old one at 1938/39')
BGR = {1952: 108, 1953: 100, 1954: 89, 1955: 84, 1956: 77, 1957: 77, 1958: 77, 1959: 76}
for (y, v), f in zip(BGR.items(), [104, 100, 88, 84, 79, 80, 80, 80]):
    rec('BG', y, 'year', v, f, '1953=100', 'un-syb-1961', 'table 162, p. 480', 'image', 'same figures in the 1959 edition, table 165, p. 440; 1952-58 there. No footnote on coverage')
# Digitised from the bitmap of figure 2 (1800 x 2400 px), right-hand axis; one pixel is 8.9 points.
FIG = {1942: 119.9, 1943: 155.1, 1944: 226.5, 1945: 356.3, 1946: 380.1, 1948: 463.3, 1950: 592.4, 1951: 686.0, 1953: 681.5, 1955: 577.6,
       1958: 534.5, 1960: 525.6, 1962: 543.4, 1963: 556.8, 1965: 556.8, 1968: 556.8, 1970: 574.6, 1972: 574.6, 1973: 574.6, 1975: 579.1,
       1977: 586.5, 1978: 592.4, 1980: 706.8, 1982: 712.7, 1985: 739.4, 1987: 766.1}
for y, v in FIG.items(): rec('BG', y, 'year', v, '', '1924=100', 'csii-2023', 'figure 2, p. 248', 'digitised', 'derived: read off the chart; plus or minus 1 pixel = ' + ('2' if y < 1945 else '9') + ' points')
# UN index over chart, the years before the 1952 reform that both give:
ks = [BGA[y] / FIG[y] for y in range(1942, 1947)]; k = sum(ks) / len(ks)
print('BG UN/chart 1942-46', [round(x, 3) for x in ks], 'mean', round(k, 3), ' retail/chart', [round(BGR[y] / FIG[y], 4) for y in (1953, 1955, 1958)])
g0 = app('BG', 1941) / BGA[1941]
for y in range(1942, 1948): out('BG', y, g0 * BGA[y], 'C', 'derived', 'UN index chained at 1941')
J = FIG[1980] / (BGA[1947] / k)          # 1980 over 1947, prices taken at 25 old to 1 new in 1952
print('BG prices 1980/1947', round(J, 3), 'range', [round(FIG[1980] / (BGA[1947] / x), 3) for x in (min(ks), max(ks))], 'in lineage units at 100:1', round(4 * J, 2))
def interp(d, y):
    if y in d: return d[y]
    lo = max(x for x in d if x < y); hi = min(x for x in d if x > y)
    return exp(log(d[lo]) + (log(d[hi]) - log(d[lo])) * (y - lo) / (hi - lo))
k53 = sum(BGR[y] / FIG[y] for y in (1953, 1955, 1958)) / 3
new = {y: v / k53 for y, v in BGR.items()}                   # UN index on the chart's scale
late = {**{y: v for y, v in FIG.items() if y >= 1960}, 1959: new[1959]}
a80 = app('BG', 1980) / FIG[1980]
for y in range(1948, 1980):
    if y < 1952: v, m, t = interp({**FIG, 1947: BGA[1947] / k}, y), 'chart' + ('' if y in FIG else ', interpolated'), 'D'
    elif y < 1960: v, m, t = new[y], 'UN consumer price index on the chart scale', 'C'
    else: v, m, t = interp(late, y), 'chart' + ('' if y in late else ', interpolated'), 'D'
    # With BGO -> BGM at 25 to 1, the ratio prices went over at (the user's choice, 2026-12-17), no step is needed.
    out('BG', y, v * a80, t, 'derived', m + ', chained at 1980')

# ---- Romania -------------------------------------------------------------------------------
ROA = {1933: 84, 1934: 81, 1935: 87, 1936: 93, 1937: 100, 1938: 105, 1939: 112, 1940: 152, 1941: 218, 1942: 321, 1943: 434, 1944: 651, 1945: 3852, 1946: 23700, 1947: 303568}
ROF = [82, 78, 86, 95, 100, 107, 115, 164, 272, 416, 578, 875, 6418, 41729, 559803]
for (y, v), f in zip(ROA.items(), ROF): rec('RO', y, 'part year' if y == 1947 else 'year', v, f, '1937=100', 'un-syb-1948', 'table 138, p. 369', 'image', 'Bucharest' + ('; "Based on fewer than 12 months"' if y == 1947 else ''))
for y in range(1941, 1948): out('RO', y, app('RO', 1940) * ROA[y] / ROA[1940], 'C' if y < 1945 else 'D', 'derived', 'UN index, Bucharest, chained at 1940' + ('; part of the year only' if y == 1947 else ''))

# ---- Poland --------------------------------------------------------------------------------
PLA = {1929: (161, 180), 1936: (94, 89), 1937: (100, 100), 1945: (7597, 10946), 1946: (9108, 12667), 1947: (12134, 15864), 1948: (12849, 16584)}
for y, (v, f) in PLA.items(): rec('PL', y, 'part year' if y == 1945 else 'year', v, f, '1937=100', 'un-syb-1948', 'table 138, p. 368', 'image', 'Warsaw' + ('; "Based on fewer than 12 months"' if y == 1945 else ''))
for y, v in {1936: 94, 1937: 100, 1938: 98, 1939: 97}.items(): rec('PL', y, 'part year' if y == 1939 else 'year', v, '', '1937=100', 'un-syb-1951', 'table 155, p. 429', 'image', 'Warsaw' + ('; fewer than 12 months' if y == 1939 else ''))
for p, v, f in (('July 1939', 100, 100), ('Jan 1943', 4060, 5250), ('Oct 1944', 9060, 11800)): rec('PL', int(p[-4:]), p, v, f, 'July 1939=100', 'pts-gg', 'p. 141', 'image', 'Kraków, cost of living')
out('PL', 1939, app('PL', 1938) * 97 / 98, 'C', 'derived', 'UN index, Warsaw, part of the year, chained at 1938')
print('PL 1945/1938', 7597 / 98, '1946/1938', 9108 / 98)

for name, head, rows in (('east-europe-prices.csv', 'economy,year,period,all_items,food,base,source,locator,read_from,note', prices),
                         ('east-europe-proposed.csv', 'economy,year,proposed_index,tier,kind,app_now,difference_pct,method', prop)):
    with open(os.path.join(here, name), 'w', newline='') as f:
        w = csv.writer(f, lineterminator='\n'); w.writerow(head.split(',')); w.writerows(rows)
print(len(prices), len(prop))
# ---- Representative results ------------------------------------------------------------------
P = {(r[0], r[1]): float(r[2]) for r in prop}; L = 2025 if app('HU', 2025) else 2024
v = lambda c, y: P.get((c, y)) or app(c, y)
print('latest', L, app('BG', L), app('RO', L), app('PL', L), app('HU', L))
print('1,000 korona 1923 ->', 1000 / 12500 / 4e29 * app('HU', L) / v('HU', 1923), 'HUF;  1922', 1000 / 12500 / 4e29 * app('HU', L) / v('HU', 1922))
for nm, d in (('now', app('HU', 1924)), ('proposed', v('HU', 1924))): print('1,000,000 korona 1924', nm, 1e6 / 12500 / 4e29 * app('HU', L) / d)
for y in (1940, 1943, 1947):
    i47 = app('BG', 1980) / J      # 1947 level on the 1980 run's units
    print('1,000 leva', y, '->', 1000 / 2.5e5 * app('BG', L) / (i47 * v('BG', y) / v('BG', 1947)), 'BGN')
print('1,000 leva 1955 ->', 1000 / 1e4 * app('BG', L) / v('BG', 1955)); print('100 leva 1965 ->', 100 / 1e3 * app('BG', L) / v('BG', 1965))
print('1,000 lei 1940 in 1943 lei', 1000 * v('RO', 1943) / v('RO', 1940), ' in 1946', 1000 * v('RO', 1946) / v('RO', 1940))
print('100 zl 1938 in 1946 zl', 100 * 9108 / 98, '; today', 100 / (100 / 3) / 1e4 * app('PL', L) / (app('PL', 1945) / (7597 / 98)))
