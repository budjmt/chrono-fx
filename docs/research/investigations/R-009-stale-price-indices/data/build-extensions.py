"""Build the R-009 tables from the downloads in .cache/research/R-009/ and the committed history.

Run from the repository root: python3 -I docs/research/investigations/R-009-stale-price-indices/data/build-extensions.py
Reads only; writes the CSVs beside it. Figures typed in below were read from page images (see REPORT.md).
"""
import csv, json, os, statistics as st

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.abspath(os.path.join(HERE, *[os.pardir] * 5))
CACHE = os.path.join(ROOT, '.cache/research/R-009')
M = 'January February March April May June July August September October November December'.split()

hist = json.load(open(os.path.join(ROOT, 'static/data/core/history.json')))
def app(e):
    s = hist['cpi'][e]
    return {s['start'] + i: v for i, v in enumerate(s['values']) if v is not None}

fao = {}
with open(os.path.join(CACHE, 'fao/extract.csv'), encoding='utf-8') as f:
    for x in csv.DictReader(f):
        if 'General' in x['Item']:
            fao.setdefault(x['Area'], {}).setdefault(int(x['Year']), {})[x['Months']] = (float(x['Value']), x['Flag'])
def fao_year(area, months=M):
    """Mean of the months; only years with all of them."""
    return {y: st.mean(d[m][0] for m in months) for y, d in fao[area].items() if all(m in d for m in months)}
QUARTERS = ['March', 'June', 'September', 'December']  # the Cayman Islands' index is quarterly

# Statistics offices' own annual averages, read from page images or the office's workbook.
CBS = {2000: 56.4, 2001: 57.4, 2002: 57.7, 2003: 58.6, 2004: 59.4, 2005: 61.8, 2006: 63.8, 2007: 65.7, 2008: 70.2, 2009: 71.4,
       2010: 73.4, 2011: 75.1, 2012: 77.5, 2013: 78.6, 2014: 79.7, 2015: 79.4, 2016: 79.3, 2017: 80.6, 2018: 82.7, 2019: 84.8,
       2020: 86.7, 2021: 90.0, 2022: 96.6, 2023: 100.0, 2024: 102.6, 2025: 104.7}
ESO = {2010: 96.4, 2011: 97.6, 2012: 98.8, 2013: 100.9, 2014: 102.2, 2015: 99.8, 2016: 99.1, 2017: 101.1, 2018: 104.2,
       2019: 110.4, 2020: 111.5, 2021: 115.2, 2022: 126.1, 2023: 131.0, 2024: 134.2, 2025: 136.0}
ISEE = {2010: None, 2011: 92.44627898543727, 2012: 94.0637859637539, 2013: 95.26555730017172, 2014: 95.4359407599663,
        2015: 95.98041057148767, 2016: 96.53548202050739, 2017: 97.86750204619041, 2018: 99.16544537991452,
        2019: 99.4153411209466, 2020: 98.8937690389323, 2021: 99.50932200670333, 2022: 103.18145405368843,
        2023: 104.96937453092703, 2024: 105.98734015091081, 2025: 107.06978154870866}
PSC = {2010: 100, 2011: 106.30, 2012: 145.07, 2013: 264.54, 2014: 324.17, 2015: 448.84, 2016: 662.95, 2017: 782.78, 2018: 790.14,
       2019: 896.16, 2020: 1919.67, 2021: 4201.13, 2022: 6876.54, 2023: 15811.56, 2024: 32879.23, 2025: 24138.64}
PSC_Q = {2020: (1215.9, 1624.5, 2185.0, 2653.3), 2021: (3359.7, 3976.7, 4480.4, 4987.7), 2022: (5576.9, 6419.0, 7125.9, 8384.4),
         2023: (10609.3, 12461.9, 16626.9, 23548.2), 2024: (26770.7, 29844.8, 34450.5, 40451.0), 2025: (34132.3, 22367.2, 19501.1, 20554.0)}
for y, q in PSC_Q.items():
    assert abs(st.mean(q) / PSC[y] - 1) < 2e-4, (y, st.mean(q), PSC[y])
# World Bank, Macro Poverty Outlook: Eritrea's annual CPI inflation, per cent (latest edition giving the year as history).
MPO_ER = {2020: 5.6, 2021: 6.6, 2022: 7.4, 2023: 6.4, 2024: 4.1, 2025: 3.9}
er = {2019: 100.0}
for y, r in MPO_ER.items():
    er[y] = er[y - 1] * (1 + r / 100)

FAO_SRC = 'FAOSTAT, Consumer Price Indices (CP), General, 2015 = 100; release of 2026-10-20'
MAIN = {
    'CW': ('Curaçao', fao_year('Curaçao'), FAO_SRC, '2015 = 100', lambda y: 'A', 'CC BY 4.0'),
    'KY': ('Cayman Islands', fao_year('Cayman Islands', QUARTERS), FAO_SRC + '; mean of March, June, September, December', '2015 = 100', lambda y: 'A' if y < 2025 else 'B', 'CC BY 4.0'),
    'NC': ('New Caledonia', fao_year('New Caledonia'), FAO_SRC, '2015 = 100', lambda y: 'A', 'CC BY 4.0'),
    'MM': ('Myanmar (Burma)', fao_year('Myanmar'), FAO_SRC, '2015 = 100', lambda y: 'A' if y < 2022 else 'B' if y < 2024 else 'C', 'CC BY 4.0'),
    # Syria: B (2020-21) and C (2022-25) by source; the build lowers years when prices more than doubled to D (spec 6.4).
    'SY': ('Syria', PSC, 'Syrian Planning and Statistics Commission, inflation study 2010-2025 (2026), table 3', '2010 = 100', lambda y: 'C' if y in (2022, 2025) else 'D', 'All rights reserved; figures cited'),
    'ER': ('Eritrea', er, 'World Bank, Macro Poverty Outlook (Oct 2022 to Oct 2026 editions), annual rates chained', '2019 = 100', lambda y: 'C' if y < 2022 else 'D', 'Non-commercial reproduction with attribution'),
}
# World Bank annual rates for Syria: Syria Economic Monitor, Winter 2022/23, table 2 (2020, 2021); Macro Poverty Outlook, October 2026 (2023-2025).
WB_SY = {2020: 114.2, 2021: 118.8, 2023: 130.0, 2024: 108.0, 2025: -27.0}
CHECK = {'CW': ('CBS Curaçao', CBS), 'KY': ('ESO Cayman Islands', ESO), 'NC': ('ISEE', {k: v for k, v in ISEE.items() if v}),
         'SY': ('FAOSTAT', fao_year('Syrian Arab Republic')), 'ER': None, 'MM': None}

with open(os.path.join(HERE, 'stale-cpi-extensions.csv'), 'w', newline='', encoding='utf-8') as f:
    w = csv.writer(f, lineterminator='\n')
    w.writerow('economy,name,shipped_last_year,shipped_last_value,shipped_tier_to_today,year,source_value,source_base,change_on_year_before_pct,joined_value_2010_100,proposed_tier,check_source,check_change_pct,source,licence'.split(','))
    for e, (name, s, src, base, tier, lic) in MAIN.items():
        a = app(e); last = max(a); k = a[last] / s[last]
        for y in sorted(v for v in s if v > last and v <= 2025):
            c = CHECK[e]; cc = ''
            if c and y in c[1] and y - 1 in c[1]: cc = f'{(c[1][y] / c[1][y - 1] - 1) * 100:.2f}'
            w.writerow([e, name, last, f'{a[last]:.3f}', 'D (stale)', y, f'{s[y]:.4f}', base, f'{(s[y] / s[y - 1] - 1) * 100:.2f}',
                        f'{s[y] * k:.3f}', tier(y), c[0] if c else '', cc, src, lic])
    w.writerow(['YE', 'Yemen', 2014, f'{app("YE")[2014]:.3f}', 'D (stale)', '', '', '', '', '', '', '', '', 'No open series after 2014 that can be joined, apart from the IMF WEO (R-022); see yemen-evidence.csv', ''])

with open(os.path.join(HERE, 'overlap-check.csv'), 'w', newline='', encoding='utf-8') as f:
    w = csv.writer(f, lineterminator='\n')
    w.writerow('economy,year,app_change_pct,new_source_change_pct,difference_points,check_source,check_change_pct'.split(','))
    for e, (name, s, *_r) in MAIN.items():
        a = app(e); worst = 0
        for y in sorted(a):
            if y - 1 in a and y in s and y - 1 in s:
                p, q = [(d[y] / d[y - 1] - 1) * 100 for d in (a, s)]
                worst = max(worst, abs(p - q)); c = CHECK[e]
                cc = f'{(c[1][y] / c[1][y - 1] - 1) * 100:.2f}' if c and y in c[1] and y - 1 in c[1] else ''
                w.writerow([e, y, f'{p:.2f}', f'{q:.2f}', f'{q - p:.2f}', c[0] if c else '', cc])
        print(e, 'worst overlap difference, points', round(worst, 2), '| factor', max(a), '->2025', round(s[2025] / s[max(a)], 3))
    a = app('ER'); p = (a[2019] / a[2018] - 1) * 100
    w.writerow(['ER', 2019, f'{p:.2f}', '1.3', f'{1.3 - p:.2f}', '', ''])

with open(os.path.join(HERE, 'monthly-extract.csv'), 'w', newline='', encoding='utf-8') as f:
    w = csv.writer(f, lineterminator='\n'); w.writerow('area,year,month,general_cpi_2015_100,faostat_flag'.split(','))
    for area, y0 in (('Curaçao', 2019), ('Cayman Islands', 2016), ('New Caledonia', 2016), ('Myanmar', 2019), ('Syrian Arab Republic', 2019), ('Yemen', 2014)):
        for y in sorted(fao[area]):
            if y >= y0:
                for i, m in enumerate(M):
                    if m in fao[area][y]: w.writerow([area, y, i + 1, *fao[area][y][m]])

with open(os.path.join(HERE, 'syria-comparison.csv'), 'w', newline='', encoding='utf-8') as f:
    w = csv.writer(f, lineterminator='\n'); w.writerow('year,app_index_2010_100,commission_index_2010_100,commission_change_pct,world_bank_change_pct,faostat_2015_100,faostat_change_pct,commission_over_2019,faostat_over_2019'.split(','))
    a = app('SY'); g = fao_year('Syrian Arab Republic'); pc = lambda d, y: f'{(d[y] / d[y - 1] - 1) * 100:.1f}' if y in d and y - 1 in d else ''
    for y in range(2010, 2026):
        w.writerow([y, f'{a[y]:.2f}' if y in a else '', PSC[y], pc(PSC, y), WB_SY.get(y, ''), f'{g[y]:.2f}' if y in g else '', pc(g, y),
                    f'{PSC[y] / PSC[2019]:.3f}', f'{g[y] / g[2019]:.3f}' if y in g else ''])
