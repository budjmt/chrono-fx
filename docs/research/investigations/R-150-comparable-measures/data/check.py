"""Decision prototype. All prices in the labelled local currency per canonical unit.
Record keys and limits are in REPORT.md. No implicit crosswalks."""
import csv
import re
from pathlib import Path
from dataclasses import dataclass, replace
from decimal import Decimal as D, InvalidOperation

@dataclass(frozen=True)
class Price:
    series: str
    place: str
    date: str
    currency: str
    unit: str
    definition: str
    price: str
    tier: str
    usable: bool = True
    kind: str = "level"


def valid(r):
    if not (all([r.place, r.series, r.date, r.definition, r.unit, r.currency])
            and r.kind == "level" and r.usable and r.tier in ("A","B","C","D","E")
            and re.fullmatch(r"[0-9]{4}(-(0[1-9]|1[0-2]))?",r.date)):
        return False
    try:
        return D(r.price).is_finite() and D(r.price) > 0
    except (TypeError, InvalidOperation):
        return False


def price_for(amount, a, b):
    if not valid(a) or not valid(b) or not D(amount).is_finite() or D(amount) < 0:
        return None
    # No crosswalk or currency change is approved for these particular series.
    def key(r):
        return (r.series,r.place,r.unit,r.definition,r.currency,len(r.date))
    if key(a) != key(b):
        return None
    quantity = D(amount) / D(a.price)
    return quantity, quantity * D(b.price), b.currency, max(a.tier, b.tier)


def bounds(amount, a, b):
    if amount < 0 or any(lo <= 0 or hi < lo for lo,hi in (a,b)):
        return None
    return D(amount)*b[0]/a[1], D(amount)*b[1]/a[0]


def check(a, b, amount, expected, mismatch):
    q, result, unit, tier = price_for(amount, a, b)
    assert abs(result - D(expected)) < D('0.005')
    assert abs(price_for(result, b, a)[1] - D(amount)) < D('0.000001')
    assert price_for(amount, a, mismatch) is None
    for changes in (dict(price='0'),dict(price=''),dict(usable=False),dict(place=''),
                    dict(price='NaN'),dict(unit='unknown'),dict(series='new-definition'),
                    dict(kind='index'),dict(currency='wrong'),dict(price='[x]'),dict(date='2024-13'),
                    dict(date='2024' if len(b.date) == 7 else '2024-10')):
        assert price_for(amount, a, replace(b, **changes)) is None
    print(a.series, q, a.unit, round(result,2), unit, tier)

land = Price('apri_lprc','ES','2023','EUR','ha','sale, arable, national mean','12421','C')
check(land,replace(land,date='2024',price='12778'),'24842','25556',
      replace(land,definition='lease, arable, annual'))
rent = Price('PIPR','Great Britain','2024-09','GBP','month','private, one bedroom, mean','1039','C')
check(rent,replace(rent,date='2024-11',price='1060'),'2078','2120',
      replace(rent,place='United Kingdom',date='2025-11',price='1107'))
power = Price('APU000072610','US city average','1980','USD','kWh','retail electricity','0.060','B')
check(power,replace(power,date='2024',price=str(D('2.108')/12),tier='C'),'10','29.28',
      replace(power,definition='fuel input'))
wage = Price('OEWS 47-2031','US','2021-05','USD','hour','employee carpenter, median','23.20','B')
check(wage,replace(wage,date='2023-05',price='27.09'),'232','270.90',
      replace(wage,definition='contractor bill'))

# Synthetic bounds, with no assumed centre.
assert bounds(100,(4,5),(6,8)) == (120,200)
assert bounds(100,(0,5),(6,8)) is None
assert bounds(100,(4,5),(8,6)) is None
assert price_for(-1,land,land) is None
assert price_for(1,land,replace(land,place="PT")) is None

with Path(__file__).with_name("levels.csv").open() as source:
    levels = [Price(r["series"],r["place"],r["period"],r["currency"],r["unit"],r["definition"],
                    str(D(r["numerator"])/D(r["divisor"])),r["tier"]) for r in csv.DictReader(source)]
assert len(levels) == len({(r.series,r.place,r.date) for r in levels}) == 192
index = {(r.series,r.date):r for r in levels}
for series,t1,t2,amount,expected in [
    ("PIPR-20261216","2024-09","2024-11",2178,2224),
    ("apri_lprc-20261124","2023","2024",24842,25556),
    ("OEWS-47-2031","2021-05","2023-05",232,"270.90"),
    ("APU000072610","1980","2024",10,"29.28")
]:
    a, b = index[series,t1], index[series,t2]
    check(a,b,amount,expected,replace(b,definition="unknown"))
accepted = 0
for a in levels:
    for b in levels:
        value = price_for(100,a,b)
        if a.series == b.series:
            assert value and abs(price_for(value[1],b,a)[1]-100) < D("1e-20")
            accepted += 1
        else:
            assert value is None
print(accepted,"reversible same-series pairs,",len(levels)**2-accepted,"cross-series pairs rejected")
