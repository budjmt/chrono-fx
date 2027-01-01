# Derive scripts/data/sources/parallel-premia.json from Reinhart and Rogoff's workbook.
# python3 premia.py <workbook.xls> <out.json>   (needs xlrd 2.0.1 on PYTHONPATH)
import xlrd,re,collections,json,sys
ISO={'ALGERIA':'DZ','ARGENTINA':'AR','AUSTRALIA':'AU','AUSTRIA':'AT','BELGIUM':'BE','BENIN':'BJ','BOLIVIA':'BO','BOTSWANA':'BW','BRAZIL':'BR','BURUNDI':'BI','CANADA':'CA','CHILE':'CL','CHINA,:HONG KONG':'HK','CHINA,P.R.: MAINLAND':'CN','COLOMBIA':'CO','CONGO, DEM. REP. OF':'CD','COSTA RICA':'CR','CYPRUS':'CY','DENMARK':'DK','DOMINICAN REPUBLIC':'DO','ECUADOR':'EC','EGYPT':'EG','EL SALVADOR':'SV','FINLAND':'FI','FRANCE':'FR','GAMBIA, THE':'GM','GERMANY':'DE','GHANA':'GH','GREECE':'GR','GUATEMALA':'GT','GUINEA':'GN','GUYANA':'GY','HAITI':'HT','HONDURAS':'HN','ICELAND':'IS','INDIA':'IN','INDONESIA':'ID','IRAN, I.R. OF':'IR','IRAQ':'IQ','IRELAND':'IE','ISRAEL':'IL','ITALY':'IT','JAMAICA':'JM','JAPAN':'JP','JORDAN':'JO','KENYA':'KE','KOREA':'KR','KUWAIT':'KW',"LAO PEOPLE'S DEM.REP":'LA','LEBANON':'LB','LESOTHO':'LS','LIBERIA':'LR','LIBYA':'LY','MADAGASCAR':'MG','MALAWI':'MW','MALAYSIA':'MY','MALTA':'MT','MAURITANIA':'MR','MAURITIUS':'MU','MEXICO':'MX','MOROCCO':'MA','MYANMAR':'MM','NEPAL':'NP','NETHERLANDS':'NL','NEW ZEALAND':'NZ','NICARAGUA':'NI','NIGERIA':'NG','NORWAY':'NO','PAKISTAN':'PK','PARAGUAY':'PY','PERU':'PE','PHILIPPINES':'PH','PORTUGAL':'PT','SAUDI ARABIA':'SA','SINGAPORE':'SG','SOUTH AFRICA':'ZA','SPAIN':'ES','SRI LANKA':'LK','SURINAME':'SR','SWAZILAND':'SZ','SWEDEN':'SE','SWITZERLAND':'CH','SYRIAN ARAB REPUBLIC':'SY','TANZANIA':'TZ','THAILAND':'TH','TUNISIA':'TN','TURKEY':'TR','UGANDA':'UG','UNITED KINGDOM':'GB','URUGUAY':'UY','VENEZUELA, REP. BOL.':'VE','ZAMBIA':'ZM','ZIMBABWE':'ZW'}
b=xlrd.open_workbook(sys.argv[1])
def annual(sheet):
  s=b.sheet_by_name(sheet); names=s.row_values(3)
  yr=collections.defaultdict(lambda: collections.defaultdict(list))
  for r in range(7,s.nrows):
    m=re.match(r'(\d{4})M(\d+)',str(s.cell_value(r,0)))
    if not m: continue
    for c in range(1,s.ncols):
      v=s.cell_value(r,c)
      if isinstance(v,float) and names[c] in ISO: yr[ISO[names[c]]][int(m.group(1))].append(v)
  return {a:{y:sum(v)/len(v) for y,v in ys.items() if len(v)>=6} for a,ys in yr.items()}
prem=annual('PREMIA%'); off=annual('official')
out={}
for a in sorted(prem):
  rows={}
  for y,p in sorted(prem[a].items()):
    # Libya, 1955: the workbook's months fall in a straight line from 3.69 to 0.37, so they are no market's (R-174).
    if (a,y)==('LY',1955): continue
    o=off.get(a,{}).get(y)
    if o: rows[str(y)]=[round(p,1), float(f'{o:.6g}')]
  out[a]=rows
json.dump({'source':"Reinhart and Rogoff, 'Exchange Rates (Official and Parallel)' workbook (carmenreinhart.com): annual averages of the monthly sheets PREMIA% and official, years with at least 6 months",'columns':['premium % over the official rate','official rate, local units per US dollar, units of the time'],'rows':out},open(sys.argv[2],'w'),separators=(',',':'))
print(len(out),'countries',sum(len(v) for v in out.values()),'country-years')

# Ilzetzki–Reinhart–Rogoff "Unified market" flags (optional 3rd/4th args): years with a dual,
# multiple or parallel market for 6 months or more, by ISO alpha-2 (via CLDR's code mappings).
if len(sys.argv) > 4:
    import zipfile, html
    cm = json.load(open(sys.argv[4]))['supplemental']['codeMappings']
    a3 = {v['_alpha3']: k for k, v in cm.items() if '_alpha3' in v and len(k) == 2}
    z = zipfile.ZipFile(sys.argv[3])
    ss = [html.unescape(''.join(re.findall(r'<t[^>]*>(.*?)</t>', si, re.S))) for si in re.findall(r'<si>(.*?)</si>', z.read('xl/sharedStrings.xml').decode(), re.S)]
    rows = []
    for r in re.finditer(r'<row[^>]*>(.*?)</row>', z.read('xl/worksheets/sheet2.xml').decode(), re.S):
        d = {}
        for c in re.finditer(r'<c r="([A-Z]+)\d+"([^>]*?)(?:/>|>(.*?)</c>)', r.group(1), re.S):
            v = re.search(r'<v>(.*?)</v>', c.group(3) or '')
            if v: d[c.group(1)] = ss[int(v.group(1))] if 't="s"' in c.group(2) else v.group(1)
        rows.append(d)
    codes = rows[5]
    months = collections.defaultdict(lambda: collections.defaultdict(int))
    for d in rows[10:]:
        m = re.match(r'(\d{4})M(\d+)', d.get('A', ''))
        if not m: continue
        for col, code in codes.items():
            if col != 'A' and code in a3 and d.get(col) in ('0', '1'):
                months[a3[code]][int(m.group(1))] += int(d[col])
    dual = {a: sorted(y for y, n in ys.items() if n >= 6) for a, ys in months.items()}
    covered = {a: [min(ys), max(ys)] for a, ys in months.items()}
    data = json.load(open(sys.argv[2]))
    data['dual'] = {a: dual[a] for a in sorted(dual)}
    data['dualCovered'] = {a: covered[a] for a in sorted(covered)}
    data['dualSource'] = "Ilzetzki, Reinhart and Rogoff, 'Unified market analysis 1946–2021' (ilzetzki.com/irr-data), sheet Unified: years with a dual, multiple or parallel market in 6 or more months"
    json.dump(data, open(sys.argv[2], 'w'), separators=(',', ':'))
    print(len(dual), 'countries with dual-market flags')
