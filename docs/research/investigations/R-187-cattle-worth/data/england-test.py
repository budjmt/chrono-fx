"""How far off is a carried value? The tests of REPORT.md, on England's ox (england-ox.csv).

Hold: one decade's value is used for another, 50 to 200 years away.
Fill: the values at both ends of a gap are known, and the decades between are worked out from them.
Each line gives the median error, the error that nine in ten stay under, and the worst. 1.20 is 20% off.
"""
import csv
import math
import os
from statistics import median

here = os.path.dirname(os.path.abspath(__file__))
rows = list(csv.DictReader(open(os.path.join(here, 'england-ox.csv'))))
series = {
    'silver': [float(r['silver_g']) for r in rows],
    'wheat': [float(r['wheat_hl']) for r in rows],
    'prices': [float(r['ox_in_prices_of_1400_pence']) for r in rows],
}


def line(errors):
    e = sorted(math.exp(abs(x)) for x in errors)
    return f'{median(e):.2f} / {e[int(0.9 * (len(e) - 1))]:.2f} / {e[-1]:.2f}'


for name, v in series.items():
    log = [math.log(x) for x in v]
    for n in (5, 10, 15, 20):
        hold = [log[i + n] - log[i] for i in range(len(log) - n)]
        fill = [
            log[i + j] - ((1 - j / n) * log[i] + j / n * log[i + n])
            for i in range(len(log) - n)
            for j in range(1, n)
        ]
        print(f'{name:7} {n * 10} years   hold {line(hold)}   fill {line(fill)}')
