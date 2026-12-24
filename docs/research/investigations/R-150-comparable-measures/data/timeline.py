"""Assemble the revised research selection. No network, no production writes."""
import csv
from collections import defaultdict, Counter
from decimal import Decimal as D, localcontext
from fractions import Fraction as F
from pathlib import Path
import sys

here=Path(__file__).resolve().parent
units={"bread":"kg","rice":"kg","energy":"kWh","skilled-labour":"day"}
series=defaultdict(dict)
rows=[]


def read(name):
    with (here/(name+".csv")).open() as f:
        return list(csv.DictReader(f))


def add(g,y,m,c,value,kind,tier,ref,end=None,period=None):
    end=end or y
    assert end>=y and value>0 and ref and tier in ("C","D","E")
    period=period or (str(y) if y==end else f"{y}-{end}")
    row=(g,y,end,period,m,c,units[g],value.numerator,value.denominator,kind,tier,ref)
    for year in range(y,end+1):
        assert year not in series[g], (g,year)
        series[g][year]=row
    rows.append(row)


for r in read("bread-backcast"):
    y=int(r["year"])
    if y >= 1264:
        continue
    wage = F(r["craft_pence_day"])*F(r["silver_per_penny"])
    level = F("0.063495")+F("0.031045")*wage+F("1.22592")*F(r["wheat_silver_per_litre"])
    value = level/F(r["silver_per_penny"])/240
    assert value == F(int(r["GBP_kg_numerator"]), int(r["divisor"]))
    assert not r["source_CO"]
    add("bread",y,"London with English wage proxy","GBP",value,"model","E",
        "London Prices BP/BR row "+r["price_row"]+" and Building Wages table 4 p54")

for r in read("london-bread"):
    y=int(r["year"])
    if y>1817:
        continue
    value=F(int(r["pence_per_kg_num"]),int(r["divisor"]))/240
    add("bread",y,"London","GBP",value,"predicted" if y<1545 else "loaf",
        "E" if y<1545 else "D","London Prices "+("CO/BP" if y<1545 else "BF")+" row "+r["row"])

# Preserve the DANS record number but never use its displaced dates.
silver=F("31.1034768")
for r in read("china-decades"):
    y=int(r["start"])
    if y>=1601:
        continue
    add("rice",y,"China","XAG",F(r["g_silver_per_hL"])/82/silver,
        "decadal, modelled mass","E","Peng rice series B"+r["workbook_row"],int(r["end"]))

# Selected years are lookup boundaries. Period retains the full published window.
for r in read("kyoto"):
    first,last=int(r["first"]),int(r["last"])
    assert last-first==19
    if r["selected_first"]:
        lo,hi=int(r["selected_first"]),int(r["selected_last"])
        assert first<=lo<=hi<=last
        add("rice",lo,"Kyoto","native-mon",F(r["composite_mon_per_sho"])/F("0.97375"),
            "20-year composite, local only","E","Kyoto table 2 p9",hi,f"{first}-{last}")

for r in read("japan-gap"):
    add("rice",int(r["period"][:4]),r["market"],"JPY",F(r["JPY_per_ten_kg"])/10,
        r["basis"],r["tier"],r["locator"],period=r["period"])

osaka={int(r["year"]):F(r["monme_per_koku"]) for r in read("osaka-check")}
for r in read("japan-rice"):
    y=int(r["year"])
    if r["catalogue_candidate"]=="unmapped":
        continue
    m="Osaka" if 1701<=y<=1867 else "Japan"
    if y in osaka:
        add("rice",y,m,"X-JPM",osaka[y]/150,"market per koku","D",f"koku of rice B{y-1611}")
        continue
    add("rice",y,m,r["catalogue_candidate"],F(r["per_kg"]),r["flag"] if r["flag"]=="imputed"
        else "compiled retail","E" if r["flag"]=="imputed" else "D","Japan D"+r["row"])

for r in read("korea-rice"):
    y=int(r["lunar_year"])
    if 1868<=y<=1870:
        add("rice",y,"Korea","XAG",F(r["g_silver_per_kg"])/silver,"lunar year","D",
            "Price summary C"+r["row"],period=f"lunar {y}")

for r in read("tokyo"):
    y=int(r["period"][:4])
    assert int(r["showa"])+1925==y
    if r["role"]=="reference":
        add("rice",y,"Tokyo","JPY",F(r["JPY_per_ten_kg"])/10,
            "ration" if y==1944 else "dated price","D",r["source"],period=r["period"])

for r in read("benchmarks"):
    g,y=r["measure"],int(r["year"])
    if g not in units or g=="skilled-labour":
        continue
    use=False
    if g=="bread":
        use=y<2017 and r["role"]=="reference"
    if g=="rice":
        use=r["market"]=="Bangkok"
    if g=="energy":
        use=1920<=y<2010 and r["role"]=="reference"
    if use:
        kind="annual"
        if g=="energy" and y in (1950,1960):
            kind="coverage break"
        add(g,y,r["market"],r["currency"],F(int(r["numerator"]),int(r["divisor"])),
            kind,r["tier"],r["locator"])

for r in read("canada-bread"):
    per_loaf=F(int(r["monthly_cents_sum"]),int(r["divisor"]))
    add("bread",int(r["year"]),"Canada","CAD",per_loaf/F("0.675"),
        "12 months, standardised loaf","C","Statistics Canada v1353834326")

for r in read("ny-power"):
    y=int(r["first"])
    ref="Edison p"+r["printed_page"]+(" and Lighting p19" if y<=1883 else "")
    add("energy",y,"New York City","USD",F(r["cents_per_kWh"])/100,
        r["basis"],r["tier"],ref,int(r["last"]))
with localcontext() as ctx:
    ctx.prec=40
    for y in range(1884,1890):
        cents=D(24)*(D(20)/24)**(D(y-1883)/7)
        add("energy",y,"New York City","USD",F(cents.quantize(D("0.000000001")))/100,
            "model","E","Lighting p19 to Edison p139")
for y,cents in enumerate(("11.54 11.72 11.88 12.13 12.52 12.65 12.55 12.89 12.87 13.01 "
                          "13.15 13.66 15.04 16.00 16.48 17.23").split(),2010):
    add("energy",y,"US EIA residential","USD",F(cents)/100,"annual","C",
        "EIA MER 9.8 2021-12" if y<2015 else "EIA EPA 2.4 2025")

g="skilled-labour"
athens,rome,egypt=read("early-carpenters")
assert F(athens["source_amount"])/14==F(athens["day_factor"])==1
assert F(rome["day_factor"])==50 and F(egypt["day_factor"])==F(16,250)
add(g,-408,"Athens",athens["money"],F(athens["day_factor"]),"recorded days","C",
    athens["locator"],-407,athens["period"])
add(g,1208,"Southwark","GBP",F(6,2*240),"recorded days","C",
    "Winchester pipe roll p60 lines 34 and 39",1209,"1208-1209")
for r in read("english-carpenters"):
    y=int(r["first"])
    p=r["pence"]
    fraction="⅛¼⅜½⅝¾⅞"
    pennies=F(int(p.rstrip(fraction)))+F(fraction.find(p[-1])+1,8)
    if r["period"]=="week":
        pennies=(pennies+12*int(r["shillings"]))/6
    assert pennies==F(int(r["daily_pence_num"]),int(r["divisor"]))
    add(g,y,"England","GBP",pennies/240,"period "+r["period"],"D",
        "History of Agriculture "+r["volume"]+" p"+r["page"],int(r["last"]))


other={}
for r in read("portugal-check"):
    key=(r["market"],int(r["year"]))
    assert key not in other
    other[key]=(F(r["daily_reis"]),r["market"]+" B"+r["row"])


def trades(m,c,first,last,quotes):
    for y in range(first,last+1):
        if y in quotes:
            amount,ref,period=quotes[y]
            add(g,y,m,c,amount,"daily" if c=="X-PTR" else "union hourly x8","D",ref,period=period)
            continue
        alt=next((town for town in ("Porto","Évora","Coimbra") if (town,y) in other),None)
        if alt is not None:
            value,ref=other[alt,y]
            add(g,y,alt,c,value,"daily", "D",ref)
            continue
        a,b=max(i for i in quotes if i<y),min(i for i in quotes if i>y)
        assert y==1763 and b-a==2 and quotes[a][0]==quotes[b][0]==300
        with localcontext() as ctx:
            ctx.prec=40
            def dec(q):
                return D(q.numerator)/D(q.denominator)
            v=dec(quotes[a][0])*dec(quotes[b][0]/quotes[a][0])**(D(y-a)/D(b-a))
            add(g,y,m,c,F(v.quantize(D("0.000000001"))),"model","E",f"{m} {a} to {b}")


lis={int(r["year"]):(F(r["reis_per_day"]),"Lisbon B"+r["row"],r["year"]) for r in read("lisbon")}
trades("Lisbon","X-PTR",1703,1910,lis)
chi={}
for r in read("chicago"):
    for y,v in enumerate(r["successive_hourly_quotes"].split(),int(r["first_year"])):
        assert y not in chi
        chi[y]=(8*F(v)/(100 if r["unit"]=="cents" else 1),
                "BLS "+r["bulletin"]+" PDF "+r["pdf_page"],str(y)+("-"+r["month"] if r["month"] else ""))
assert set(range(1907,1971))-chi.keys()=={1931,1934}
for r in read("chicago-crosscheck"):
    y=int(r["year"])
    day=8*F(r["hourly_cents"])/100
    if y==1931:
        chi[y]=(day,"BLS Monthly Labor Review 1933-09 p662 Carpenters",str(y))
    else:
        assert chi[y][0]==day
for r in read("carpenter-gap"):
    if r["market"]!="Chicago":
        assert r["period"]=="1931-05"
        continue
    year=int(r["period"][:4])
    assert year not in chi
    add(g,year,r["market"],"USD",F(r["USD_per_hour"])*8,r["basis"]+" x8","D",
        r["locator"],period=r["period"])
for year,(amount,ref,period) in chi.items():
    if year>=1911:
        add(g,year,"Chicago","USD",amount,"union hourly x8","D",ref,period=period)
for r in read("toronto"):
    add(g,int(r["year"]),"Toronto","CAD",8*F(int(r["monthly_cents_sum"]),int(r["divisor"])),
        "union hourly x8","C","Statistics Canada v1014032047")

for g,y in [("bread",1259),("energy",1882),("skilled-labour",1263)]:
    assert set(series[g])==set(range(y,2026)) | ({-408,-407,1208,1209} if g=="skilled-labour" else set())
assert all(max(s)==2025 for s in series.values())
assert len(series)==4
for g,s in sorted(series.items()):
    print(g,len(set(s.values())),"periods",len(s),"covered year labels",
          dict(Counter(v[4] for v in s.values())))
print("Rice years unavailable",len(set(range(961,2026))-series["rice"].keys()))

header="measure from_year to_year period market currency unit numerator divisor basis tier locator".split()
if "--write" in sys.argv:
    with (here/"timeline.csv").open("w") as f:
        w=csv.writer(f,lineterminator="\n")
        w.writerow(header)
        w.writerows(sorted(rows))
else:
    with (here/"timeline.csv").open() as f:
        assert list(csv.reader(f))==[header]+[list(map(str,r)) for r in sorted(rows)]

# Check the meaning of each period and reprice across every source change in both directions.
def price(r):
    return F(r[7],r[8])


def cost(value,measure,start,end,model=True):
    a,b=series[measure][start],series[measure][end]
    if not model and any(v[9] in ("model","predicted","imputed","lamp-hour equivalent","20-year composite, local only",
                                  "decadal, modelled mass") for v in (a,b)):
        raise ValueError("estimate excluded")
    return value/price(a)*price(b)


assert len(rows)==1743
assert len(read("employee-medians"))==10
assert all(price(r)>0 and r[6]==units[r[0]] for r in rows)
assert len([r for r in rows if r[0]=="energy" and r[9]=="model"])==6
assert len([r for r in rows if r[0]=="skilled-labour" and r[9]=="model"])==1
assert len([r for r in rows if r[0]=="bread" and r[9]=="predicted"])==281
assert len([r for r in rows if r[4]=="China"])==53
assert series["rice"][1361] is series["rice"][1370]
assert set(series["rice"])==set(range(961,2026))
assert series["rice"][1265][4]=="Kyoto"
assert series["rice"][1265][3]=="1260-1279"
assert series["rice"][1360][3]=="1360-1379"
assert series["rice"][1420][3]=="1420-1439"
assert price(series["rice"][1949])==F("40.5")
assert price(series["rice"][1957])==87
assert price(series["skilled-labour"][1931])==13
assert all(series["skilled-labour"][y][4]=="Chicago" for y in range(1911,1971))
assert price(series["skilled-labour"][1934])==F("10.50")
assert Counter(series["skilled-labour"][y][4] for y in range(1703,1911))=={
    "Porto":23,"Évora":3,"Lisbon":182}
assert price(series["skilled-labour"][1763])==300
assert cost(F("12.4"),"rice",1261,2025)==F("0.97375")*F(2447,6000)
assert series["rice"][1868][4]=="Korea"
assert series["rice"][1944][9]=="ration"
assert series["rice"][1701][4]==series["rice"][1867][4]=="Osaka"
assert series["skilled-labour"][-408] is series["skilled-labour"][-407]
for measure,s in series.items():
    for y in s:
        assert cost(cost(10,measure,y,2025),measure,2025,y)==10
        if y-1 in s:
            assert cost(cost(10,measure,y-1,y),measure,y,y-1)==10
for measure,y in [("rice",960),("rice",2026),("skilled-labour",301),("skilled-labour",709),
                  ("energy",1881),("bread",1258),("energy",2026)]:
    assert y not in series[measure]
for measure,y in [("energy",1883),("energy",1889),("bread",1259),("bread",1264),("rice",961),
                  ("rice",1604),("skilled-labour",1763),("rice",1265)]:
    try:
        cost(1,measure,y,2025,False)
    except ValueError:
        continue
    raise AssertionError((measure,y))
assert cost(F("52.4"),"rice",1818,2025)==F("61.175")
assert cost(F("0.24"),"energy",1882,2025)==F("0.1723")
for year,cents in [(1890,20),(1901,20),(1902,15),(1904,15),(1905,10),
                   (1914,10),(1915,8),(1917,7),(1919,7),(1920,F("7.45"))]:
    assert price(series["energy"][year])*100==cents
assert cost(F("3.125")/240,"skilled-labour",1263,2025)==F(31108,75)
assert cost(F("1.8")/240,"bread",1545,2025)==4*F("0.45359237")*F(31,6)
print("Revised selection, exclusions and reversals verified.")

assert series["skilled-labour"][1208] is series["skilled-labour"][1209]
assert not set(range(1210,1263)).intersection(series["skilled-labour"])
assert cost(F(3,240),"skilled-labour",1208,1263) == F("3.125")/240
assert sum(r[0]=="bread" and r[9]=="model" for r in rows)==5
