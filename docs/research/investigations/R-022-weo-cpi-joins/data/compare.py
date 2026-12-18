#!/usr/bin/env python3
"""R-022: year-on-year price changes near each WEO join, side by side.

Reads (never writes) the app's history.json and the pipeline's cached World Bank, IMF monthly and WEO files,
and the independent figures transcribed below. Writes weo-cpi-joins.csv beside itself.

Run from the repository root:
  python3 docs/research/investigations/R-022-weo-cpi-joins/data/compare.py
"""
import csv
import json
from collections import defaultdict
from pathlib import Path

HERE = Path(__file__).resolve().parent
ROOT = HERE.parents[4]
CACHE = ROOT / '.cache/sources'
A2 = dict(ARM='AM', KAZ='KZ', LAO='LA', MNG='MN', MOZ='MZ', KHM='KH', STP='ST', SSD='SS', YEM='YE')
NAME = dict(ARM='Armenia', KAZ='Kazakhstan', LAO='Laos', MNG='Mongolia', MOZ='Mozambique', KHM='Cambodia',
            STP='São Tomé and Príncipe', SSD='South Sudan', YEM='Yemen')
SPAN = dict(ARM=(1992, 1996), KAZ=(1992, 1997), LAO=(1980, 2001), MNG=(1990, 1998), MOZ=(1980, 1990),
            KHM=(1986, 1999), STP=(1980, 2001), SSD=(2011, 2025), YEM=(2011, 2025))

# Monthly or quarterly index values as printed; annual averages and changes are derived from them.
PRINTED = {
    # World Bank (1996), Armenia: Confronting Poverty Issues, annex table 2, January 1993 = 100 (text layer;
    # every monthly change recomputed and equal to the printed one).
    'ARM': {
        1992: [11.8, 13.8, 15.7, 19.0, 25.2, 30.6, 35.4, 36.7, 37.1, 43.1, 56.7, 75.0],
        1993: [100.0, 141.7, 165.2, 187.9, 233.3, 300.3, 334.5, 416.8, 477.2, 742.6, 3993.6, 8238.9],
        1994: [15035.9, 17817.6, 25746.4, 40421.8, 63260.2, 69016.9, 67774.6, 70282.2, 74710.0, 82330.4, 94433.0,
               151848.2],
        1995: [157770.3, 159032.5, 160940.9, 172367.7, 185812.3, 186927.2, 178328.6, 174583.7, 174409.1, 181385.4,
               186282.8, 200440.3],
    },
    # World Bank (1997), Mongolia CEM, annex table 27, 16 January 1991 = 100 (image-checked).
    'MNG': {
        1994: [2013, 2153, 2225, 2281, 2292, 2293, 2639, 2604, 2703, 2902, 2994, 3058],
        1995: [3167, 3252, 3411, 3483, 3654, 3661, 4237, 4258, 4380, 4506, 4586, 4682],
        1996: [4839, 5134, 5149, 5278, 5364, 5366, 5430, 5667, 6758, 6990, 7180, 7432],
    },
    # World Bank (1999), Cambodia PER vol. 2, table 6, March 1988 = 100: March, June, September, December
    # (image-checked). 1989 is each 1990 value divided by one plus its printed yearly change.
    'KHM': {
        1989: [293.2 / 2.285, 378.7 / 2.432, 558.9 / 2.505, 604.5 / 2.523],
        1990: [293.2, 378.7, 558.9, 604.5],
        1991: [925.0, 1137.4, 1767.8, 1135.6],
        1992: [1360.6, 1971.1, 3224.3, 3143.0],
        1993: [6003.8, 5651.2, 4832.4, 4117.0],
        1994: [4299.0, 4588.0, 5064.0, 5192.0],
        1995: [4794.0, 5030.0, 5463.0, 5197.0],
    },
    # World Bank (1990), Mozambique vol. 2, table 4.c, 1980 = 100, annual (image-checked).
    'MOZ': {y: [v] for y, v in zip(range(1980, 1990),
                                   [100.0, 103.8, 122.4, 136.8, 157.1, 232.1, 260.6, 718.6, 1113.8, 1559.4])},
}
# Annual changes as printed.
CHANGE = {
    'KAZ': {1993: 1662.3, 1994: 1892.0, 1995: 176.3, 1996: 39.1, 1997: 17.4},  # EBRD TR 2001, p. 161
    'LAO': {1982: 70.4, 1983: 62.5, 1984: 27.2, 1985: 114.7, 1986: 35.0, 1987: 6.1,  # WB 1988, table 8.4, p. 178
            1989: 59.5, 1990: 35.7, 1991: 13.4, 1992: 9.9, 1993: 6.3},  # Lao central bank, WB 1994, table 8.1
    'MNG': {1991: 120.0, 1993: 268, 1997: 37, 1998: 9},  # WB 1992, table 4.1; WB 2001, p. 23
    'STP': {1987: 25, 1988: 40, 1989: 36, 1990: 34,  # WB 1990 (P-5323 text); WB 1991
            1996: 42.0, 1997: 69.0, 1998: 42.1, 1999: 16.3},  # IMF/authorities, interim PRSP 2000, table 2
    'YEM': {2021: 31.5, 2022: 29.8, 2023: 0.9, 2024: 33.9, 2025: 20.0},  # WB Yemen Economic Monitor Dec 2026, t. 1.2
}
SOURCE = dict(
    ARM='Armenia Department of Statistics, in World Bank 15693-AM (1996), table 2 (mean of 12 months)',
    KAZ='EBRD Transition Report 2001, p. 161', LAO='1982-87 IMF estimates in World Bank (1988), table 8.4; '
    '1989-93 Lao Central Bank in World Bank (1994), table 8.1',
    MNG='1994-96 State Statistical Office in World Bank (1997), table 27 (mean of 12 months); 1991 World Bank (1992), '
    'table 4.1; 1993, 1997-98 World Bank (2001), p. 23',
    MOZ='Government of Mozambique in World Bank (1990) vol. 2, table 4.c',
    KHM='National Bank of Cambodia in World Bank (1999) vol. 2, table 6 (mean of 4 quarter-end months)',
    STP='1987-90 World Bank (1990, 1991); 1996-99 interim PRSP (2000), table 2',
    SSD='NBS press releases: the IMF monthly series has the same yearly changes (Dec 2022 -11.6, Dec 2023 5.8, '
    'Jun 2024 97.3)',
    YEM='World Bank, Yemen Economic Monitor (December 2026), table 1.2')
VERDICT = dict(
    ARM='supported join at 1994 to the statistics office; World Bank 1993 wrong',
    KAZ='supported join at 1993 for 1992 only; WEO 1994 wrong',
    LAO='supported join at 1988 for 1981-87; WEO 1990 and 2000 wrong',
    MNG='both wrong: World Bank 1995, WEO 1994; use the statistics office for 1994-95, WEO for 1990-91',
    MOZ='WEO not used; government index for 1980-86, joined at 1987',
    KHM='World Bank 1994 is October-December only; central-bank index for 1989-94, joined at 1995; WEO not used',
    STP='World Bank 1996 is December only; supported join to WEO at 1997 for 1986-96',
    SSD='World Bank right to 2024; WEO not joined (gap stays at 2025)',
    YEM='neither shown right after 2014; series keeps its end at 2014 (R-009)')


def change(series, y):
    return (series[y] / series[y - 1] - 1) * 100 if y in series and y - 1 in series else None


def main():
    history = json.loads((ROOT / 'static/data/core/history.json').read_text())
    wb, weo, months, actual = (defaultdict(dict) for _ in range(4))
    for d in json.loads((CACHE / 'wb-FP.CPI.TOTL.json').read_text())[1]:
        if d['value'] is not None and d['countryiso3code'] in A2:
            wb[d['countryiso3code']][int(d['date'])] = d['value']
    vintage = ''
    with open(CACHE / 'imf-weo-pcpi.csv') as f:
        for r in csv.DictReader(f):
            if r['COUNTRY'] in A2 and int(r['TIME_PERIOD']) <= int(r['LATEST_ACTUAL_ANNUAL_DATA']):
                weo[r['COUNTRY']][int(r['TIME_PERIOD'])] = float(r['OBS_VALUE'])
                vintage = f"{r['DATAFLOW']} published {r['PUBLICATION_DATE'][:10]}"
    with open(CACHE / 'imf-cpi-monthly.csv') as f:
        for r in csv.DictReader(f):
            if r['COUNTRY'] in A2 and r['OBS_VALUE'] and r['COICOP_1999'] == '_T':
                months[r['COUNTRY']].setdefault(int(r['TIME_PERIOD'][:4]), []).append(float(r['OBS_VALUE']))

    fmt = lambda v, d=2: '' if v is None else f'{v:.{d}f}'
    with open(HERE / 'weo-cpi-joins.csv', 'w', newline='') as f:
        w = csv.writer(f, lineterminator='\n')
        w.writerow(['economy', 'year', 'app_index', 'app_change_pct', 'world_bank_change_pct', 'weo_index',
                    'weo_change_pct', 'weo_minus_app_points', 'imf_months_in_year', 'imf_months_mean_change_pct',
                    'independent_change_pct', 'independent_source', 'weo_vintage', 'app_version', 'join_verdict'])
        for c, a2 in A2.items():
            cpi = history['cpi'][a2]
            app = {cpi['start'] + i: v for i, v in enumerate(cpi['values']) if v is not None}
            mean = {y: sum(v) / len(v) for y, v in months[c].items() if len(v) == 12}
            own = {y: sum(v) / len(v) for y, v in PRINTED.get(c, {}).items()}
            for y in range(SPAN[c][0], SPAN[c][1] + 1):
                ind = change(own, y)
                if ind is None:
                    ind = CHANGE.get(c, {}).get(y)
                p, q = change(app, y), change(weo[c], y)
                has = ind is not None or (c == 'SSD' and y <= 2024)
                w.writerow([NAME[c], y, app.get(y, ''), fmt(p), fmt(change(wb[c], y)), weo[c].get(y, ''), fmt(q),
                            fmt(q - p) if p is not None and q is not None else '', len(months[c].get(y, [])),
                            fmt(change(mean, y)), fmt(ind, 1), SOURCE[c] if has else '', vintage, history['version'],
                            VERDICT[c]])


if __name__ == '__main__':
    main()
