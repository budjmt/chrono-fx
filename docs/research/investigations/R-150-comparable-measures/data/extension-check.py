"""Reconstruct research scenarios using only existing research tables."""
import csv
from fractions import Fraction as F
from pathlib import Path
import sys

base = Path(__file__).resolve().parents[2]


def file(task, name):
    folder, = base.glob(f"R-{task}-*/data")
    return folder / (name + ".csv")


def rows(task, name):
    with file(task, name).open() as f:
        return list(csv.DictReader(f))


def verify(task, name, table):
    dest = file(task, name)
    if __name__ == "__main__" and "--write" in sys.argv:
        with dest.open("w") as f:
            csv.writer(f, lineterminator="\n").writerows(table)
    with dest.open() as f:
        assert list(csv.reader(f)) == [list(map(str, r)) for r in table]


# Conditional unit match. The Osaka silver series quotes monme per 1,000 mon.
market = {r["year"]: r for r in rows(150,"cash-markets")}
rice = [r for r in rows(143,"osaka") if r["scope"] == "local"]
osaka = [["year","rice_record","monme_per_koku","monme_per_kanmon","mon_numerator","divisor","scope"]]
for r in rice:
    y = r["year"]
    price = F(r["monme_per_kyoto_rice_koku"])
    rate = market[y]["osaka_monme_per_kanmon"]
    if not rate or 1843 <= int(y) <= 1849 or y in ("1781", "1824"):
        continue
    mon = 1000 * price / F(rate)
    assert mon * F(rate) / 1000 == price
    osaka.append([y, r["record"], price, rate, mon.numerator, mon.denominator, "conditional"])
assert not any(r[0] == "1868" for r in osaka)
verify(143, "osaka-conditional", osaka)

# Compare matching baskets of months in both years. No October estimate.
monthly = {(r["series"], int(r["year"]), int(r["month"])): r for r in rows(149,"monthly")}
matched = [["series","year","months","excluded","USD_milli_sum","divisor","basis"]]
for code in sorted({k[0] for k in monthly}):
    assert monthly[code,2025,10]["flag"] == "X" and not monthly[code,2025,10]["USD_per_unit"]
    for y in range(1980, 2026):
        values = [monthly.get((code,y,m),{}).get("USD_per_unit") for m in range(1,13) if m != 10]
        if not all(values):
            continue
        total = sum(F(x) for x in values)*1000
        assert total.denominator == 1
        matched.append([code,y,11,10,total,11000,"matched months only"])
assert len([r for r in matched if r[1] == 2025]) == 3
verify(149, "matched-months", matched)

annual = rows(148,"full-years")
assert len({(r["asset"],r["year"]) for r in annual}) == len(annual)
for r in annual:
    y, n = int(r["year"]), int(r["daily_count"])
    assert 2011 <= y <= 2025 and n == 365 + (y % 4 == 0)
    assert abs(F(r["sum_daily_USD"])/n - F(r["mean_USD"])) <= F(1,2*10**12)
assert sum(r["year"] == "2025" for r in annual) == 8
market_ap = {r["item"]: int(r["tax_pengo"]) for r in rows(141,"szeged")}
assert market_ap["egg"] * 5 == market_ap["cabbage"]
tobacco = {r["period"]: r for r in rows(142,"virginia")}
assert tobacco["1630"]["relation"] == "below"
assert F(tobacco["1731"]["pence_per_lb"]) == F(12*12+6,100)
assert all(120*F(tobacco[d]["pence_per_lb"]) == 240 for d in ("1755-11-08","1758-10-12"))
funding = {(r["account"],r["counter"]): F(r["parity"]) for r in rows(145,"snapshot")
           if r["eligible_funding"] == "yes"}
assert funding == {("ACUD","USD"):1, ("ACUY","JPY"):1}
assert ("ACUE","EUR") not in funding
print(len(osaka)-1, "conditional Osaka observations,", len(matched)-1, "matched-month estimates")

issues = rows(147, "issues")
assert {r["unit"] for r in issues} == {"Pfennig","Mark","Goldmark"}
assert len({r["inventory"] for r in issues}) == 3
assert all(r["redemption"] == "unknown" for r in issues)
assert next(r["place"] for r in issues if r["unit"] == "Goldmark") == "Fürth"

assert F(market["1738"]["osaka_monme_per_kanmon"]) == F("21.70")
assert F(market["1779"]["osaka_monme_per_kanmon"]) == F("9.99")
assert "1734" not in market and "1735" not in market

forest = rows(146, "forest")
assert len(forest) == 10
assert [F(forest[0][key])/5 for key in ("quantity_low", "quantity_high")] == [10,12]
assert forest[2]["unit"] == "small rod bundle"
amole = rows(146, "amole")
assert len(amole) == 53
assert all(0 < F(r["bars_min"]) <= F(r["bars_max"]) for r in amole)
assert [(r["bars_min"],r["bars_max"]) for r in amole
        if r["place"] == "Sokota"] == [("50","60"),("60","80"),("45","50")]
assert len(rows(146, "eastern")) == 9
assert len(rows(144, "eastern")) == 14

fees = rows(142, "maryland")
assert [12*int(r["fee_shillings"]) + int(r["fee_pence"]) for r in fees] == [90,112,210]
assert [int(r["derived_total_pence"]) for r in fees] == [90,112,210]
assert all("1761" not in r["session"] for r in fees)

tobacco = rows(142, 'quotations')
assert len({r['year'] for r in tobacco}) == len(tobacco) == 120
assert sum(r['basis']=='lb' for r in tobacco) == 82
assert sum(r['basis']=='cwt' for r in tobacco) == 38
amounts = {r['year']:F(r['derived_pence']) for r in tobacco}
assert amounts['1666']==F(6,5) and amounts['1781']==24000
york = rows(144,'york')
assert [int(r['year']) for r in york]==[1716,*range(1720,1771,5)]
for r in york:
    assert int(r['blankets_mb'])%7 == 0
    assert abs(sum(int(r[k]) for k in list(r)[2:6])-int(r['all_goods_mb']))<=1
assert len(rows(144,'gifts')) == 3
ng = rows(146,'nigeria')
assert len(ng)==18 and all(0<int(r['low_per_shilling'])<=int(r['high_per_shilling']) for r in ng)
assert {r['object'] for r in ng if r['period']=='1916'}=={'Igbiki group','Awarawu'}
assert len(rows(147,'branches'))==19
assert all('unissued'==r['record'] for r in rows(147,'branches') if r['type']=='3')
assert [F(r['amount'])/100 for r in rows(147,'additional') if r['issuer']=='Wörgl']==[F('0.01'),F('0.05'),F('0.1')]
annual = [r for r in rows(145,'sri-lanka') if r['role']=='annual']
assert [int(r['period']) for r in annual]==list(range(2014,2024))
assert annual[7]['transactions']=='6307'
assert F(annual[5]['receipts'])-F(annual[5]['payments'])==-460622
assert round(100*(47/3301-1),1)==-98.6

covers = rows(141,'covers')
assert len(covers)==27 and len(set(r['date'] for r in covers))==26
ap = {r['date']:int(r['price']) for r in covers if r['role']=='selected' and r['unit']=='adópengő'}
assert len(ap)==22 and '1946-07-23' not in ap
assert ap['1946-07-31']==1000*ap['1946-07-05']
assert F(3200000,ap['1946-07-26'])==F('3.2')

available = rows(141,'availability')
assert len({r['date'] for r in available}) == len(available) == 212
assert all(r['tax_multiplier']=='1' for r in available)
assert sum(r['selected_private_quote']=='1' for r in available)==27
assert {r['date'] for r in available if r['szeged_AP_cover']=='1'} == set(ap)
assert sum(r['date'] in ap and r['selected_private_quote']=='1' for r in available)==18
farm = rows(142,'farm')
assert [int(r['year']) for r in farm] == list(range(1659,1711))
assert len(set(amounts) | {r['year'] for r in farm})==143
for i,r in enumerate(farm):
    if i<24:
        assert r['basis']=='indirect' and not r['low'] and not r['high']
    else:
        assert r['basis']=='inventory'
        assert F(r['low'])<=F(r['sterling_pence_per_lb'])<=F(r['high'])
extended = rows(143,'koku-extended')
assert [int(r['year']) for r in extended]==list(range(1600,1868))
assert [F(r['monme_per_koku']) for r in extended if 'uncertain' in r['market']]==[F('8.71'),20]
retest = rows(143,'cash-retest')
assert len(retest)==16
assert {(int(r['year']),r['basis']) for r in retest}=={
    (y,b) for y in [1824,*range(1843,1850)] for b in ('market','glutinous')}
for r in retest:
    assert F(r['mon_per_koku'])*F(r['silver_per_kanmon'])==1000*F(r['monme_per_koku'])
simpson=rows(144,'simpson')
assert len({r['item'] for r in simpson})==len(simpson)==8
assert all(0<F(r['mb_low'])<=F(r['mb_high']) for r in simpson)
delivery,=rows(145,'deliveries')
assert delivery['delivery_from']=='1990-07-01' and delivery['delivery_through']=='1990-12-31'
assert F(delivery['DM_per_TR'])*100==234
bars=rows(146,'bars')
assert len(bars)==7 and F(bars[0]['low'])/F(bars[1]['low'])==8
assert bars[2]['unit']!=bars[3]['unit'] and F(bars[4]['low'])*F(bars[5]['low'])==32
southern=rows(146,'southern')
assert len(southern)==3 and int(southern[1]['grammes_low'])>int(southern[2]['grammes_high'])
grain=rows(147,'bonndorf')
assert [(r['commodity'],r['kg']) for r in grain if r['settlement']!='unknown']==[('rye','10')]
assert [r['kg'] for r in grain if r['commodity']=='wheat']==['5','10','20']
seasons=rows(150,'korea-seasons')
assert len({(r['year_label'],r['season']) for r in seasons})==len(seasons)==343
assert len({r['year_label'] for r in seasons})==182
summary_years={r['lunar_year'] for r in rows(150,'korea-rice')}
assert len(summary_years)==195
assert [(r['year_label'],r['season'],r['silver_g_per_kg']) for r in seasons
        if r['year_label'] not in summary_years]==[('1729','f','0.645975'),('1737','f','1.04755')]

cloth=rows(144,'dalasysla')
districts=rows(144,'districts')
assert [int(r['mid_may_from']) for r in cloth]==list(range(1875,1900))
assert sum(r['scope']=='Dalasýsla' for r in cloth)==19
assert len(districts)==8
assert {(r['district'],int(r['may16_from'])) for r in districts}=={
    (district,y) for district in ('Dalasýsla','Mýrasýsla') for y in range(1900,1904)}
for r in cloth+districts:
    boundary = 'mid_may' if 'scope' in r else 'may16'
    y = int(r[boundary+'_from'])
    assert int(r[boundary+'_until'])==y+1 and str(y) in r['source']
    for weave in ('cloth','plain'):
        p,total = [r[weave+'_aur_per_'+k] for k in ('ell','120')]
        missing = r.get('district')=='Dalasýsla' and (y==1900 or weave=='plain')
        assert (not p)==(not total)==missing
        if p:
            assert 120*int(p)==int(total)>0

gold = rows(150,"early-gold")
assert gold[0]["mon"]=="630" and not gold[1]["mon"]
assert F(gold[1]["hiki"])/F(gold[1]["kanmon"])==100

from calendar import monthrange
prices = rows(148,'full-months')
periods = {(r['asset'],r['month']):r for r in prices}
assert len(periods)==len(prices)==1118
for r in prices:
    y,m=map(int,r['month'].split('-'))
    n=int(r['daily_count'])
    assert n==monthrange(y,m)[1] and r['month']<='2026-11'
    assert abs(F(r['sum_daily_USD'])/n-F(r['mean_USD'])) <= F(1,2*10**12)
for r in rows(148,'full-years'):
    months=[periods[r['asset'],f"{r['year']}-{m:02}"] for m in range(1,13)]
    assert sum(F(t['sum_daily_USD']) for t in months)==F(r['sum_daily_USD'])
    assert months[-1]['last_day_USD']==r['last_day_USD']
