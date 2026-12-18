"""R-078: writes the CSVs here and prints every derived figure in REPORT.md.
Inputs are transcribed from page images; locators are in the CSVs. Run: python3 derive.py"""
import csv, json, math, os, statistics as st
H = os.path.dirname(os.path.abspath(__file__))
GY, RMB = 3_000_000, 100_000          # fabi per gold yuan; gold yuan per old renminbi
F = GY * RMB                          # fabi per old renminbi

def write(name, head, rows):
    with open(os.path.join(H, name), 'w', newline='', encoding='utf-8') as f:
        w = csv.writer(f, lineterminator='\n'); w.writerow(head); w.writerows(rows)

gm = lambda xs: math.exp(st.fmean(math.log(x) for x in xs))

# 1. National indices, China Handbook 1950, pp. 442-443, 447. Jan-June 1937 = 100, fabi.
years = range(1937, 1947)
whole = dict(zip(years, [103,131,220,513,1296,3900,12541,43197,163160,378539]))
retail = dict(zip(years, [103,130,213,503,1294,4027,14041,48781,190723,425487]))
w47 = [755000,1102885,1219439,1390200,1968567,2483000,3122400,3439200,3836800,5931300,7686500,10340000]
r47 = [846333,1219224,1322008,1471260,2097700,2638800,3325500,3672100,4252800,6133500,7864400,10598400]
w48 = [13790500,18440400,30155000,39553000,53969000,102210000]
r48 = [14322200,19329000,31155000,40822000,56438000,108160000]
whole[1947], retail[1947] = st.fmean(w47), st.fmean(r47)
# Shanghai, 1958 compilation: table two p. 153 (wholesale, 1936=100), p. 330 (cost of living, 1936=100)
t2 = {1937:118.6,1938:142.6,1939:232.0,1940:505.7,1941:1099.3,1942:3452.6,1943:14361.8,1944:100739.4,1946:519900,1947:4025000}
col = {1937:119.08,1938:150.62,1939:197.52,1940:428.35,1941:826.84,1942:1993.56,1943:7225.65,1944:47750.45,1945:6058103,1946:406476.68,1947:3015669.48}
CRB = range(1942, 1946)
write('annual-indices.csv',
  ['year','national_retail_fabi','national_wholesale_fabi','shanghai_wholesale','shanghai_cost_of_living','shanghai_currency','kind','locator'],
  [[y, round(retail[y]), round(whole[y]), t2.get(y,''), col.get(y,''), 'CRB yuan' if y in CRB else 'fabi',
    'annual average' + ('; national columns derived, mean of 12 printed months' if y==1947 else '') + ('; Shanghai cost of living mixes CRB (Jan-Aug) and fabi (Sep-Dec)' if y==1945 else ''),
    'China Handbook 1950 pp. 443, 442 (Jan-Jun 1937=100); Shanghai 1958 pp. 153, 330 (1936=100)'] for y in range(1937,1948)])

# 2. Months: Shanghai wholesale, table four, pp. 173-174 (Jan-Jun 1937 = 1), then pp. 448-449 (Jun 1949 = 100)
t4 = {1946:[1603,2136,3444,3260,3605,3782,4072,4425,5077,6184,6331,6816],
      1947:[8178,13098,13866,16699,25840,29057,33594,36493,46357,72934,82613,100630],
      1948:[138450,186500,320820,379060,512470,1078100,2995500,5645700,2.3933,3.5864,27.8640,39.7940],
      1949:[154.80,1193.40,5128.70,142100,12122000]}
post = {1949:[100,204.61,231.11,270.29,383.58,892.41,1192.28],
        1950:[1434.80,2097.90,2242.93,1871.29,1806.83,2015.20,2206.46,2293.78,2384.27,2522.74,2655.61,2621.94]}
usd = {1947:[6755,12129,14000,16250,27204,36826,43060,42280,51500,87000,109400,149600],
       1948:[178900,213250,411154,661154,1166923,2290000,6430000,10700000,4.5,9,38.5,75.7],
       1949:[289,1884.34,8898.46,813880,23280000]}
rows=[]; cont={}
for y in t4:
    for m,v in enumerate(t4[y],1):
        g = (y,m) >= (1948,9); c = v*(GY if g else 1); cont[y,m]=c
        rows.append([f'{y}-{m:02d}', v, 'Jan-Jun 1937=1', 'gold yuan' if g else 'fabi', f'{c:.6g}',
          usd.get(y,[''] * 12)[m-1], 'mean of 5th, 15th, 25th', 'pp. 173-174; dollar p. 117' if y>1946 else 'pp. 173-174'])
for y in post:
    for m,v in enumerate(post[y], 6 if y==1949 else 1):
        rows.append([f'{y}-{m:02d}', v, 'Jun 1949=100', 'renminbi (old)', '', '', 'monthly', 'pp. 448-449'])
write('shanghai-wholesale-monthly.csv', ['month','index_as_printed','base','currency','fabi_continuous_1937H1_is_1_derived','dollar_market_rate_units_per_usd','kind','locator_shanghai_1958'], rows)
write('national-monthly-1947-48.csv', ['month','retail','wholesale','base','currency','locator'],
  [[f'1947-{i+1:02d}',r,w,'Jan-Jun 1937=100','fabi','China Handbook 1950 pp. 443, 442'] for i,(r,w) in enumerate(zip(r47,w47))]+
  [[f'1948-{i+1:02d}',r,w,'Jan-Jun 1937=100','fabi','China Handbook 1950 p. 447'] for i,(r,w) in enumerate(zip(r48,w48))])

# 3. The same goods in 1937 and 1941 (fabi) and 1950 (new renminbi, x 10,000 for old)
# name, p.early, 1937, 1941, units of 1950 quotation in one early unit, p.1950, 1950, Jun 1949, index 1950, remark
G=[('Rice, japonica',213,12.202,146.528,1.56,474,14.7828,.7700,1919.8,'156 shijin; grade differs'),
 ('Wheat',213,6.069,49.288,1,472,10.1363,.3904,2596.4,'Kunshan wheat from 1940'),
 ('Wheat flour',213,4.073,28.146,49*.9072/44,470,7.1524,.3344,2138.9,'49 lb bag; 44 shijin bag; brand differs'),
 ('Soya beans',213,6.301,50.679,1,478,12.6908,.8435,1504.5,'Dalian, then Chongming'),
 ('Pork',221,37.979,236.958,1.1730,486,61.2511,3.4354,1782.9,'117.30 shijin'),
 ('Sugar, white',229,24.083,127.967,1.2317,484,62.9673,2.4658,2553.6,'Dutch Indies; Soviet. 123.17 shijin'),
 ('Cotton, raw',229,39.273,290.826,1,560,85.5504,5.2908,1617.0,''),
 ('Cotton yarn, 20s',229,275.693,1695.465,1,490,546.4778,29.2700,1867.0,'bale; brand differs'),
 ('Cotton sheeting, 12 lb',237,9.713,57.672,1,492,24.0855,1.2268,1963.3,'bolt; Longtou brand from 1940'),
 ('Ramie',245,32.375,487.083,1.2096,558,59.6743,3.6120,1652.1,'120.96 shijin; origin differs'),
 ('Pig iron',245,134.333,1299.167,1,524,204.0715,13.7047,1489.1,'tonne'),
 ('Bituminous coal',253,15.104,419.458,1,498,38.0128,4.4984,845.0,'tonne; Kaiping/Kailan dust'),
 ('Cement',261,7.996,104.167,375*.45359237/1000,510,80.8028,5.7440,1406.7,'375 lb barrel; tonne'),
 ('Window glass',269,11.175,217.000,1,512,18.3864,2.6667,689.5,'100 square feet'),
 ('Soda ash',269,8.271,154.500,1.2096/1.6,536,19.1503,1.3371,1432.2,'120.96 shijin; 160 shijin bag'),
 ('Bean cake',277,2.465,17.494*62.5/54.5,62.5*.9072/100,554,7.4201,.5448,1362.0,'62.5 lb piece; 1941 piece was 54.5 lb, scaled up'),
 ('Tobacco leaf, Xuchang',277,34.875,290.317,.9072,556,56.7281,3.1287,1813.2,'100 lb; grade differs'),
 ('Cigarettes',277,6.543,36.981,5,542,1.5223,.0404,3768.1,'per 1,000; carton of 200; brand differs'),
 ('Tung oil',277,43.029,708.958,.8448,552,62.3741,4.2649,1462.5,'84.48 shijin barrel'),
 ('Hides, cattle',285,75.750,1027.583,1.2096,562,88.7039,5.9786,1483.7,'120.96 shijin'),
 ('Newsprint',285,5.359,53.000,1,540,23.3422,.5876,3972.5,'ream; size and make differ'),
 ('Soap',285,6.854,54.813,1,534,15.8301,1.1790,1342.7,'case of 120 bars; brand differs')]
out=[]; a37=[]; a41=[]; a3741=[]
for n,p,a,b,u,q,c,j,ix,rem in G:
    assert abs(c/j*100/ix-1)<.003, (n,c/j*100,ix)   # printed price relative agrees
    r37,r41=c*1e4*u/a, c*1e4*u/b; a37.append(r37);a41.append(r41);a3741.append(b/a)
    out.append([n,a,round(b,3),f'p. {p}',c,round(c*1e4,1),f'p. {q}',round(u,5),round(r37),round(r41),rem])
write('matched-goods-1937-1941-1950.csv',['good','price_1937_fabi','price_1941_fabi','locator_early','price_1950_new_rmb','price_1950_old_rmb_derived','locator_1950','units_1950_per_early_unit','multiple_1950_over_1937_old_rmb_per_fabi_derived','multiple_1950_over_1941_old_rmb_per_fabi_derived','remark'],out)
def show(t,x):
    s=st.stdev(map(math.log,x))/math.sqrt(len(x)); q=st.quantiles(x,n=4)
    print(f'{t}: n={len(x)} geomean={gm(x):.4g} median={st.median(x):.4g} IQR {q[0]:.4g}-{q[2]:.4g} range {min(x):.4g}-{max(x):.4g} gm +-2se {gm(x)*math.exp(-2*s):.4g}-{gm(x)*math.exp(2*s):.4g}')
show('1950/1937',a37);show('1950/1941',a41);show('1941/1937',a3741)
food=[0,1,2,3,4,5]; cons=food+[8,17,21]
print('food 1950/1937',gm([a37[i] for i in food]),' consumer goods',gm([a37[i] for i in cons]))

# 4. Second route: through May and June 1949
M=[('Rice, japonica',298,175333333/1.56,7700),('Rice, indica',298,142333333/1.56,6192),('Wheat flour',298,35600000/44.5*44,3344),
 ('Salt',302,65866667,4389),('Sugar, white',302,157666667,24658),('Cotton yarn, 20s',302,1567000000,292700),('Cotton sheeting, 12 lb',306,110166667,12268),
 ('Blue cloth',304,144666667,17798),('Anthracite',306,836666667,41117),('Bituminous coal',306,275000000,44984),('Pig iron',308,890000000,137047),
 ('Bricks',310,1658000000,133327),('Cigarettes',312,1370000000/250,404),('Soap',312,101500000,11790),('Hides, cattle',312,424894333,59786),('Tung oil',313,298333333,42649)]
rel=[j/(m/RMB) for _,_,m,j in M]
write('link-may-june-1949.csv',['good','may_1949_gold_yuan_unit_matched','locator_may','june_1949_old_rmb','june_over_may_at_100000_to_1_derived'],[[n,round(m),f'p. {p}',j,round(r,2)] for (n,p,m,j),r in zip(M,rel)])
show('Jun/May 1949',rel)
may=12122000/RMB; chain=may*gm(rel)*21.7947
print('May 1949 level old RMB',may,' June',may*gm(rel),' 1950 by chain on 1937H1',chain,' low/high quartile',may*st.quantiles(rel,n=4)[0]*21.7947,may*st.quantiles(rel,n=4)[2]*21.7947)
print('rice only: 1950/1937', a37[0], 'Cost-of-living route June x 16.7553:',may*gm(rel)*16.7553)

# 5. Proposed yearly series (1941=100 as in the app now), and the join
hist=json.load(open(os.path.join(H,'../../../../../static/data/core/history.json')))
c=hist['cpi']['CN']; app={c['start']+i:v for i,v in enumerate(c['values'])}
X=gm(a37); k=app[1937]/retail[1937]
prop={y:retail[y]*k for y in range(1937,1948)}
ratio=X*F
scale=app[1950]/ratio/app[1937]
print('X',X,'ratio 1937-50 in fabi',ratio,'scale for years before 1950',scale)
write('proposed-series.csv',['year','app_now','option_a_1938_47_joined_1937','option_b_1942_47_joined_1941','option_a_on_1950_scale','change_on_year_before_national_retail','tier'],
 [[y,app[y] if app[y] is not None else '',f'{prop[y]:.6g}',f'{(100*retail[y]/retail[1941] if y>1941 else app[y]):.6g}',f'{prop[y]*scale:.6g}',round(retail[y]/retail[y-1],3) if y>1937 else '', 'C (as now)' if y==1937 else 'C' if retail[y]/retail[y-1]<2 else 'D (automatic: more than doubled)'] for y in range(1937,1948)]+
 [[y,'','','','','','blank; months only'] for y in (1948,1949)]+[[1950,app[1950],f'{app[1950]/scale:.6g}',f'{100*X*F*retail[1937]/retail[1941]:.6g}',app[1950],'','D (join)']])
print('option b ratio 1941-50 (national retail, via 1937):', X*F*retail[1937]/retail[1941], '; direct matched goods', gm(a41)*F)
print('app 1941/1937',app[1941]/app[1937],' retail',retail[1941]/retail[1937],' wholesale',whole[1941]/whole[1937],' Shanghai wholesale',t2[1941]/t2[1937],' COL',col[1941]/col[1937])
for n,s in (('app',app),('retail',retail),('whole',whole),('sh wh',t2),('sh col',col)): print(n,[round(s[y]/s[1937],3) for y in range(1937,1942)])
print('1946,1947 vs 1937: retail',retail[1946]/103,retail[1947]/103,'whole',whole[1946]/103,whole[1947]/103,'sh wh',t2[1946]/118.6,t2[1947]/118.6,'sh col',col[1946]/119.08,col[1947]/119.08,'t4 mean',st.fmean(t4[1946]),st.fmean(t4[1947]))
print('Shanghai w /national w, 1948 H1',[round(100*a/b,3) for a,b in zip(t4[1948],w48)])
m48=[r/100 for r in r48]+[cont[1948,m] for m in range(7,13)]
print('1948 mean of months fabi 1937H1=1',f'{st.fmean(m48):.4g}','Dec',f'{cont[1948,12]:.4g}','Jan',m48[0],'share of Nov-Dec',sum(m48[10:])/sum(m48))
print('ECAFE all-China Sep, Dec 1948 (1937=1): 4.05e6, 8.64e7; Shanghai',cont[1948,9],cont[1948,12])
print('1950 mean check',st.fmean(post[1950]),'1949 Jul-Dec',st.fmean(post[1949][1:]))
us={y:hist['cpi']['US']['values'][y-hist['cpi']['US']['start']] for y in (1937,1941,1950)}
fx=lambda i,y:hist['fx'][i]['values'][y-hist['fx'][i]['start']]
print('US CPI',us,'fx',fx('X-CNU',1937),fx('X-CNU',1941),fx('X-CNR',1950)); print('PPP 1937-50',fx('X-CNR',1950)/fx('X-CNU',1937)*us[1950]/us[1937],' 1941-50',fx('X-CNR',1950)/fx('X-CNU',1941)*us[1950]/us[1941])

# 6. Proposed months, fabi throughout, Jan-June 1937 = 1: national retail, then Shanghai wholesale joined at June 1948
j = (r48[5]/100)/t4[1948][5]
mm=[(1947,i+1,r/100,'national retail') for i,r in enumerate(r47)]+[(1948,i+1,r/100,'national retail') for i,r in enumerate(r48)]
mm+=[(1948,m,cont[1948,m]*j,'Shanghai wholesale, joined at June 1948') for m in range(7,13)]+[(1949,m,cont[1949,m]*j,'Shanghai wholesale, joined at June 1948') for m in range(1,6)]
write('proposed-months-1947-49.csv',['month','fabi_continuous_1937H1_is_1_derived','series','tier'],[[f'{y}-{m:02d}',f'{v:.6g}',s,'D'] for y,m,v,s in mm])
print('June 1948 join factor',j,' May 1949 ratio to 1937H1 in fabi',f'{mm[-1][2]:.4g}')
