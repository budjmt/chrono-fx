"""Reconcile source calendars and extract the long-run price candidates. Run at project root."""
from fractions import Fraction as F
from pathlib import Path
from collections import Counter
import csv
import sys
from xml.etree import ElementTree as ET
from zipfile import ZipFile

here = Path(__file__).resolve().parent
cache = Path(".cache/research/R-150/extended")
tools = Path(".cache/research/xls-tools")
sys.path.insert(0,str(next(tools.glob("xlrd-2.0.2-*.whl"))))
import xlrd


def read(path):
    with path.open() as f:
        return list(csv.DictReader(f))


def write(name, header, rows):
    with (here/name).open("w") as f:
        writer = csv.writer(f,lineterminator="\n")
        writer.writerow(header.split())
        writer.writerows(rows)


def book(file,index,name):
    with ZipFile(cache/file) as z:
        sheets = ET.fromstring(z.read("xl/workbook.xml")).find("{*}sheets")
        assert sheets[index-1].get("name") == name
        strings = ["".join(x.itertext()) for x in ET.fromstring(z.read("xl/sharedStrings.xml"))]
        rows, formulas, styles = {}, {}, {}
        for _,row in ET.iterparse(z.open(f"xl/worksheets/sheet{index}.xml")):
            if not row.tag.endswith("}row"):
                continue
            number = int(row.get("r"))
            values = {}
            for c in row.findall("{*}c"):
                address = c.get("r")
                v = c.findtext("{*}v")
                if not v:
                    continue
                values[address.rstrip("0123456789")] = strings[int(v)] if c.get("t")=="s" else v
                formulas[address] = c.findtext("{*}f")
                styles[address] = c.get("s")
            rows[number] = values
            row.clear()
        return rows,formulas,styles


# Source order recovers the break in the decadal calendar. Do not use catalogue midpoints.
with Path(".cache/sources/allen-unger-commodities.tab").open(encoding="latin1") as f:
    peng = [(i,r) for i,r in enumerate(csv.reader(f),1) if r[:3]==["Rice","Peng","Shanghai"]]
sheet = xlrd.open_workbook(str(cache/"cn.xls")).sheet_by_name("Peng rice series")
assert sheet.cell_value(28,1)=="hectoliter"
decades = []
for row in range(30,115):
    label, price = sheet.row_values(row-1)[:2]
    y = int(label.split("-")[0])
    if row == 65:
        assert label == "1411-20" and price.strip()=="*"
        continue
    n,source = peng[len(decades)]
    assert source[3]=="Hectolitre" and F(source[8])==F(str(price))
    assert y-int(source[7])+4 == (0 if row < 60 else 100)
    decades.append([y,y+9,label,row,source[8],n,source[7]])
assert len(decades)==len(peng)==84
write("china-decades.csv","start end printed_period workbook_row g_silver_per_hL dans_record dans_year",decades)

uk,formulas,_ = book("uk.xlsx",1,"Prices")
assert uk[6]["BF"]=="Pence/4 lbs" and uk[9]["CO"]=="Bread (predicted)"
assert formulas["BS297"]=="BP297*(BF297/4)/0.453592"
assert formulas["CO16"]=="0.063495+(0.016949+0.014096)*Wages!P14+1.22592*BR16"
bread = []
for n in range(16,667):
    r = uk[n]
    y = int(r["A"])
    assert y==1248+n
    if y < 1545:
        assert "BF" not in r and r["CQ"] == r["CO"]
        # Grams of silver per kg divided by grams of silver per penny.
        price = F(r["CO"]) / F(r["BP"])
        raw,basis = r["CO"],"predicted g Ag/kg"
    else:
        raw,basis = r["BF"],"pence/4 lb"
        price = F(raw)/(4*F("0.45359237"))
        if "BP" in r and "BS" in r:
            assert abs(price*F(r["BP"])/F(r["BS"])-1)<F(1,1000000)
    assert price>0
    bread.append([y,n,raw,basis,r.get("BP",""),price.numerator,price.denominator])
write("london-bread.csv","year row level basis g_silver_per_penny pence_per_kg_num divisor",bread)

jp,_,styles = book("jp.xlsx",10,"Japan")
notes,_,_ = book("jp.xlsx",1,"Sources & Notes")
assert "silver monme up to 1867" in notes[7]["A"] and "imputed" in notes[9]["D"]
assert jp[6]["D"]=="kilo of" and jp[8]["D"]=="rice"
rice=[]
for n in range(11,350):
    r = jp[n]
    y = int(r["A"])
    assert y == n+1589 and F(r["D"])>0
    assert styles[f"D{n}"] in ("65","66")
    code = "X-JPM" if 1601<=y<=1867 else "JPY" if y>=1871 else "unmapped"
    rice.append([y,n,r["D"],"monme" if y<=1867 else "yen",code,
                 "imputed" if styles[f"D{n}"]=="66" else "unmarked"])
assert [a[0] for a in rice if a[-1]=="imputed"]==[1604,1606]
write("japan-rice.csv","year row per_kg money_candidate catalogue_candidate flag",rice)
print("Decades, bread and rice",len(decades),len(bread),len(rice))

# For 2025 only, show an available-month estimate beside the complete-year series.
food = here.parent.parent / "R-149-rice-bread/data"
bls = read(food/"monthly.csv")
available = []
for measure,code in [("bread","APU0000702111"),("energy","APU000072610"),("rice","APU0000701312")]:
    quotes = [list(r.values()) for r in bls if list(r.values())[:2]==[code,"2025"]]
    assert [int(r[2]) for r in quotes] == list(range(1,13))
    assert [int(r[2]) for r in quotes if not r[3]] == [10]
    total = sum(F(r[3]) for r in quotes if r[3])
    mean = total/11
    price = mean if measure=="energy" else mean/F("0.45359237")
    available.append([measure,code,"2025","2025-10",11,int(total*1000),
                      price.numerator,price.denominator,"kWh" if measure=="energy" else "kg"])
write("bls-2025.csv","measure series year missing months total_milli_USD numerator divisor unit",available)

# Geometric interpolation, kept separate from the source prices.
from decimal import Decimal as D, localcontext
residential = {int(r["year"]):r["US_cents_per_kWh"] for r in read(here/"electricity-s116.csv")}
residential[1883]="24"
power=[]
for y in range(1883,1920):
    a = max(i for i in residential if i<=y)
    b = min(i for i in residential if i>=y)
    if a==b:
        price = residential[y]
        flag = "lighting estimate" if y==1883 else "published"
    else:
        with localcontext() as ctx:
            ctx.prec = 40
            t = D(y-a)/D(b-a)
            value = D(residential[a])*(D(residential[b])/D(residential[a]))**t
            price = str(value.quantize(D("0.000000001")))
        flag = "model"
    power.append([y,a,b,residential[a],residential[b],price,flag,
                  "E" if y<1902 else "D" if a!=b else "C"])
assert Counter(r[-2] for r in power)=={"model":32,"published":4,"lighting estimate":1}
write("early-power.csv","year left right left_cents right_cents US_cents_per_kWh type tier",power)

lis,_,_ = book("carp.xlsx",1,"Daily wages Lisbon")
assert lis[4]["B"].strip().startswith("Carpenters Lisbon")
lisbon = [(int(r["A"]),n,r["B"]) for n,r in lis.items() if r.get("A","").isdigit() and "B" in r]
assert len(lisbon)==237 and all(F(x)>0 for y,n,x in lisbon)
write("lisbon.csv","year row reis_per_day",lisbon)

from io import TextIOWrapper


def hourly(table,vector):
    with ZipFile(cache/f"{table}.zip") as z:
        with TextIOWrapper(z.open(f"{table}.csv"),encoding="utf-8-sig") as f:
            rates = {}
            for r in csv.DictReader(f):
                if r["VECTOR"]!=vector:
                    continue
                assert r["GEO"]=="Toronto, Ontario" and r["Construction trades"]=="Carpenter"
                assert r["Type of wage rates"]=="Basic construction union wage rates"
                assert r["UOM"]=="Dollars" and r["STATUS"]=="" and r["SYMBOL"]==""
                assert r["REF_DATE"] not in rates and F(r["VALUE"])>0
                rates[r["REF_DATE"]] = F(r["VALUE"])
            return rates


toronto = hourly("18100139","v1014032047")
old = hourly("18100046","v39641")
print("Toronto revision count",sum(v!=toronto[d] for d,v in old.items()),"of",len(old))
assert max(toronto)=="2026-06"
write("toronto.csv","year monthly_cents_sum divisor",[
    [y,int(sum(toronto[f"{y}-{m:02}"] for m in range(1,13))*100),1200] for y in range(1971,2026)])

koku = xlrd.open_workbook(str(cache/"jr.xls")).sheet_by_name("koku of rice")
assert koku.cell_value(7,1)=="Osaka"
prices = {y:F(p) for y,n,p,*_ in rice}
checks=[]
for row in range(90,257):
    date,v = koku.row_values(row-1)[:2]
    assert int(date)==1611+row
    checks.append([int(date),row,str(v),float(abs(F(str(v))-prices[int(date)]*150))])
print("Osaka largest absolute difference per koku",max(c[-1] for c in checks))
assert max(c[-1] for c in checks)<0.001
write("osaka-check.csv","year row monme_per_koku abs_error",checks)

korea = xlrd.open_workbook(str(cache/"kr.xls")).sheet_by_index(1)
assert korea.cell_value(3,2)=="Polished Rice" and korea.cell_value(4,2)=="g Ag per kg"
kr = [(int(korea.cell_value(n-1,0)),n,korea.cell_value(n-1,2)) for n in range(23,221)
      if korea.cell_value(n-1,2)!=""]
assert set(range(1713,1911))-{y for y,_,_ in kr}=={1729,1737,1818}
write("korea-rice.csv","lunar_year row g_silver_per_kg",kr)

with ZipFile(cache/"cadbread.zip") as z:
    with TextIOWrapper(z.open("18100245.csv"),encoding="utf-8-sig") as f:
        canada = {}
        for r in csv.DictReader(f):
            if r["VECTOR"]!="v1353834326":
                continue
            assert r["GEO"]=="Canada" and r["Products"]=="White bread, 675 grams"
            assert r["UOM"]=="Dollars" and r["STATUS"]==r["SYMBOL"]==""
            assert r["REF_DATE"] not in canada and F(r["VALUE"])>0
            canada[r["REF_DATE"]]=F(r["VALUE"])
assert len(canada)==118 and max(canada)=="2026-10"
write("canada-bread.csv","year monthly_cents_sum divisor",[
    [y,int(sum(canada[f"{y}-{m:02}"] for m in range(1,13))*100),1200] for y in range(2017,2026)])

# Additional Portuguese market checks for the Lisbon gaps.
pt=[]
for file,market,header in [
    ("C_skilled-workers-and-unskilled-workers.xlsx","Coimbra",5),
    ("E_Skilled-and-unskilled-workers-3.xls","Évora",4),
    ("P_Skilled-and-unskilled-workers.xlsx","Porto",3)]:
    if file.endswith(".xls"):
        tab=xlrd.open_workbook(str(cache/file)).sheet_by_index(0)
        assert tab.cell_value(header-1,1).startswith("Carpenters "+market)
        pairs=[(i+1,*tab.row_values(i)[:2]) for i in range(header,tab.nrows)]
    else:
        tab,_,_=book(file,1,"Folha1" if market=="Coimbra" else "Wages in Porto")
        assert tab[header]["B"].startswith("Carpenters "+market)
        pairs=[(i,r.get("A",""),r.get("B","")) for i,r in tab.items() if i>header]
    for n,y,v in pairs:
        if str(y).removesuffix(".0").isdigit() and 1703<=int(y)<=1770 and str(v).strip():
            assert F(str(v))>0
            pt.append([int(y),market,n,str(v).removesuffix(".0")])
write("portugal-check.csv","year market row daily_reis",pt)
