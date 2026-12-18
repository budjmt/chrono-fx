"""R-001: the app's yearly CPI growth against the national offices' own series.

Run from the repository root with `python3 -I`; reads static/data/core/history.json and the downloads
in .cache/research/R-001/ (addresses in 2026-12-18-national-offices.md). Writes the CSV beside it.
A gap counts only beyond what rounding in the office's printed index can explain (`slack`).
"""
import csv, json, re, sys
from collections import defaultdict
C = '.cache/research/R-001/'
H = json.load(open('static/data/core/history.json'))

def app(cc):
    s = H['cpi'][cc]
    return {s['start'] + i: v for i, v in enumerate(s['values']) if v is not None}

def yearly(rows, n):
    d = defaultdict(list)
    for y, v in rows: d[y].append(v)
    return {y: sum(v) / n for y, v in d.items() if len(v) == n}

def au():
    r = csv.DictReader(open(C + 'au-flow/data'))
    return yearly([(int(x['TIME_PERIOD'][:4]), float(x['OBS_VALUE'])) for x in r if x['OBS_VALUE']], 4), .005
def br():
    s = json.load(open(C + 'br/data'))[0]['resultados'][0]['series'][0]['serie']
    return yearly([(int(k[:4]), float(v)) for k, v in s.items() if v not in ('...', '-')], 12), 0
def es():
    d = json.load(open(C + 'es-full/data'))
    s = next(x for x in d if 'ndice. ' in x['Nombre'] and 'ariaci' not in x['Nombre'])
    return yearly([(x['Anyo'], x['Valor']) for x in s['Data'] if x['Valor'] is not None], 12), .0005
def fr():
    t = open(C + 'fr-all/data', encoding='utf-8').read()
    i = t.index('IDBANK="001759970"'); b = t[i:t.index('</Series>', i)]
    o = [(re.search(r'TIME_PERIOD="(\d{4})', x).group(1), re.search(r'OBS_VALUE="([^"]+)"', x).group(1)) for x in re.findall(r'<Obs [^>]+>', b)]
    return yearly([(int(y), float(v)) for y, v in o if v != 'NaN'], 12), .005
def jp():
    rows = [l.split(',') for l in open(C + 'jp/data', encoding='cp932', errors='replace')]
    return yearly([(int(r[0][:4]), float(r[1])) for r in rows if re.fullmatch(r'\d{6}', r[0])], 12), .05
def se():
    # One wide row, a column a month: the shadow index; the fixed index numbers are blank (..) here.
    h, v = list(csv.reader(open(C + 'se-m/data', encoding='latin-1')))[:2]
    rows = [(int(m.group(1)), float(x)) for k, x in zip(h, v) if (m := re.fullmatch(r'CPI, Shadow Index numbers (\d{4})M\d\d', k)) and x not in ('..', '')]
    return yearly(rows, 12), .005
def de():
    # Destatis's index as the Bundesbank republishes it: the office's own long table refused the script (404).
    rows = [l.split(',') for l in open(C + 'de-bbk/data', encoding='utf-8-sig')]
    return yearly([(int(r[0][:4]), float(r[1])) for r in rows if re.fullmatch(r'\d{4}-\d\d', r[0]) and r[1] not in ('', '.')], 12), .05
def za():
    import subprocess
    t = subprocess.run([sys.argv[1], '-I', '-c', "import pymupdf,sys;d=pymupdf.open(sys.argv[1],filetype='pdf');print(d[0].get_text())", C + 'za/data'], capture_output=True, text=True).stdout
    out = {}
    for m in re.finditer(r'(?m)^((?:19|20)\d\d) *\n((?:\d+,\d *\n){13})', t):
        out[int(m.group(1))] = float(m.group(2).split('\n')[12].replace(',', '.'))
    return out, .05
def pdf_text(path):
    import subprocess
    return subprocess.run([sys.argv[1], '-I', '-c', "import pymupdf,sys;d=pymupdf.open(sys.argv[1],filetype='pdf');print('\\n'.join(p.get_text() for p in d))", path], capture_output=True, text=True).stdout
def it():
    # Istat's coefficients bring a year's money to 2025, by the index for workers' families (FOI): the index is their inverse.
    c = {int(y): float(v.replace('.', '').replace(',', '.')) for y, v in re.findall(r'\b((?:18|19|20)\d\d)\s+(\d[\d.]*,\d{3})', pdf_text(C + 'it-coef/data'))}
    return {y: 100 / v for y, v in c.items()}, 'it'
def ch():
    # The Federal Statistical Office's yearly means on the base of June 1914 (column B), printed to one decimal.
    import zipfile
    x = zipfile.ZipFile(C + 'ch-xls/data').read('xl/worksheets/sheet2.xml').decode(); out = {}
    for row in re.findall(r'<row [^>]*>(.*?)</row>', x, re.S):
        c = {k: v for k, a, v in re.findall(r'<c r="([A-Z]+)\d+"([^>]*)>(?:<f>[^<]*</f>)?<v>([^<]*)</v>', row) if 't="s"' not in a}
        if 'B' in c and 'A' in c and 1914 <= float(c['A']) <= 2030: out[int(float(c['A']))] = float(c['B'])
    return out, .05
def mx():
    # The official gazette's monthly index, January 1969 to June 2018: blocks of years, a line a month.
    import html
    s = html.unescape(re.sub(r'<[^>]+>', ' ', open(C + 'mx-dof/data', encoding='utf-8', errors='replace').read())).split()
    M = 'Enero Febrero Marzo Abril Mayo Junio Julio Agosto Septiembre Octubre Noviembre Diciembre'.split()
    years, rows, i = [], [], 0
    while i < len(s):
        if re.fullmatch(r'(19|20)\d\d', s[i]):
            j = i
            while j < len(s) and re.fullmatch(r'(19|20)\d\d', s[j]): j += 1
            if j < len(s) and s[j] == 'Enero': years = [int(y) for y in s[i:j]]
            i = j; continue
        if s[i] in M and years:
            j = i + 1; k = 0
            while j < len(s) and re.fullmatch(r'\d+\.\d{6,}', s[j]): rows.append((years[k], float(s[j]))); j += 1; k += 1
            i = j; continue
        i += 1
    return yearly(rows, 12), 0
def nl():
    v = json.load(open(C + 'nl/data'))['value']
    return {int(x['Perioden'][:4]): x['JaarmutatieCPI_1'] for x in v if x['Perioden'].endswith('JJ00') and x['JaarmutatieCPI_1'] is not None}

w = csv.writer(open('docs/research/investigations/R-001-national-cpi/data/national-offices-2026-12-18.csv', 'w', newline=''), lineterminator='\n')
w.writerow(['economy', 'year', 'office_growth_pct', 'app_growth_pct', 'app_minus_office_pp', 'rounding_slack_pp'])
def report(cc, rows):
    for y, a, b, s in rows: w.writerow([cc, y, round(a, 3), round(b, 3), round(b - a, 3), round(s, 3)])
    big = [(y, round(b - a, 2)) for y, a, b, s in rows if abs(b - a) > .5 + s]
    sound = [r for r in rows if r[3] < .25]
    mx = max(sound, key=lambda r: abs(r[2] - r[1])) if sound else None
    print(f"{cc} {rows[0][0]}-{rows[-1][0]} ({len(rows)} years; {len(sound)} with slack under 0.25): over 0.5 pp beyond rounding: {big or 'none'}; largest gap where precise: {mx and (mx[0], round(mx[2]-mx[1],2))}")
for cc, f in dict(AU=au, BR=br, DE=de, ES=es, FR=fr, JP=jp, SE=se, ZA=za, IT=it, CH=ch, MX=mx).items():
    off, err = f(); a = app(cc); rows = []
    for y in sorted(off):
        if y >= 1961 and y - 1 in off and y in a and y - 1 in a:
            g = 100 * (off[y] / off[y - 1] - 1)
            # A coefficient's third decimal, or the index's printed place.
            slack = .05 * (off[y] + off[y - 1]) / 100 if err == 'it' else 100 * 2 * err / off[y - 1]
            rows.append((y, g, 100 * (a[y] / a[y - 1] - 1), slack))
    report(cc, rows)
def it_nic():
    # Istat's index for all households (NIC), the headline one: yearly rates, 1955-2010, table 21.8.
    import subprocess
    s = subprocess.run([sys.argv[1], '-I', '-c', "import pymupdf,sys;d=pymupdf.open(sys.argv[1],filetype='pdf');print(d[34].get_text())", C + 'it-cap21/data'], capture_output=True, text=True).stdout
    return {int(y): float(v.replace(',', '.')) for y, v in re.findall(r'\b((?:19|20)\d\d)\s+(-?\d+,\d)\b', s)}
o = it_nic(); a = app('IT'); report('IT-NIC', [(y, o[y], 100 * (a[y] / a[y - 1] - 1), .05) for y in sorted(o) if y >= 1961])
# Earlier years, from each office's older tables.
import csv as _csv, html as _html, json as _json, subprocess as _sp
s = _html.unescape(re.sub(r'\s+', ' ', re.sub(r'<[^>]+>', ' ', open(C + 'fr-tab/data', encoding='utf-8').read())))
s = s[s.index('1950 11,1'):]; s = s[:s.index('Note')]
o = {int(y): float(v.replace(',', '.')) for y, v in re.findall(r'\b(\d{4}) (-?\d+,\d)', s)}  # Insee's yearly rates, 1950-2013
a = app('FR'); report('FR-old', [(y, o[y], 100 * (a[y] / a[y - 1] - 1), .05) for y in sorted(o) if y >= 1961])
# West Germany, all private households, 1995 = 100: the first column from the left at x = 187.
s = _sp.run([sys.argv[1], '-I', '-c', '''import pymupdf,sys,re
w=pymupdf.open(sys.argv[1],filetype='pdf')[1].get_text('words')
for y in w:
    if re.fullmatch(r'19\\d\\d',y[4]) and y[0]<50:
        for v in w:
            if 180<v[0]<200 and abs(v[1]-y[1])<3 and ',' in v[4]: print(y[4],v[4])''', C + 'de-lr06/data'], capture_output=True, text=True).stdout
o = {int(l.split()[0]): float(l.split()[1].replace(',', '.')) for l in s.splitlines()}
a = app('DE'); report('DE-west', [(y, 100 * (o[y] / o[y - 1] - 1), 100 * (a[y] / a[y - 1] - 1), 10 / o[y - 1]) for y in sorted(o) if y - 1 in o])
# Spain: the yearly rate of each month, weighted by the year before's months (chained from the monthly rates).
d = {x['Nombre'].strip(): {(q['Anyo'], q['FK_Periodo']): q['Valor'] for q in x['Data']} for x in _json.load(open(C + 'es-rates/data'))}
mo, an = d['Nacional. Índice general. Variación mensual.'], d['Nacional. Índice general. Variación anual.']
lev = {(1961, 1): 1.0}; prev = 1.0
for k in sorted(mo): prev *= 1 + mo[k] / 100; lev[k] = prev
o = {}
for y in range(1962, 2025):
    if all((y, m) in an and (y - 1, m) in lev for m in range(1, 13)): o[y] = sum(an[y, m] * lev[y - 1, m] for m in range(1, 13)) / sum(lev[y - 1, m] for m in range(1, 13))
a = app('ES'); report('ES-old', [(y, o[y], 100 * (a[y] / a[y - 1] - 1), .05) for y in sorted(o)])
# Sweden: the long index, July 1914 = 100, a month a column.
r = list(_csv.reader(open(C + 'se-long/data', encoding='utf-8-sig')))
rows = [(int(h.split()[1][:4]), float(v)) for h, v in zip(r[0], r[1]) if h.startswith('Index') and v not in ('', '..')]
o = yearly(rows, 12); a = app('SE'); report('SE-long', [(y, 100 * (o[y] / o[y - 1] - 1), 100 * (a[y] / a[y - 1] - 1), 10 / o[y - 1]) for y in sorted(o) if y >= 1961 and y - 1 in o and y in a])
o = nl(); a = app('NL'); report('NL', [(y, o[y], 100 * (a[y] / a[y - 1] - 1), .05) for y in sorted(o) if y in a and y - 1 in a and y >= 1961])

# India: the OECD's and the IMF's months over April-March years, against the Reserve Bank's two columns.
def fy(rows):
    d = defaultdict(list)
    for p, v in rows:
        y, m = int(p[:4]), int(p[-2:]); d[y if m >= 4 else y - 1].append(v)
    return {y: sum(v) / 12 for y, v in d.items() if len(v) == 12}
r = csv.reader(open(C + 'oecd-in/data', encoding='utf-8-sig')); h = next(r); ti, vi = h.index('TIME_PERIOD'), h.index('OBS_VALUE')
oecd = fy([(x[ti], float(x[vi])) for x in r if re.fullmatch(r'\d{4}-\d\d', x[ti]) and x[vi]])
imf = fy([(x['TIME_PERIOD'].replace('-M', '-'), float(x['OBS_VALUE'])) for x in csv.DictReader(open(C + 'imf-in/data', encoding='utf-8-sig')) if x['OBS_VALUE']])
IW = {2011: 195, 2012: 215, 2013: 236, 2014: 251, 2015: 265, 2016: 276, 2017: 284, 2018: 300, 2019: 323, 2020: 118 * 2.88, 2021: 124 * 2.88, 2022: 131 * 2.88, 2023: 138 * 2.88, 2024: 143 * 2.88}
CO = {2011: 93.3, 2012: 102.5, 2013: 112.2, 2014: 118.9, 2015: 124.7, 2016: 130.3, 2017: 135.0, 2018: 139.6, 2019: 146.3, 2020: 155.3, 2021: 163.8, 2022: 174.7, 2023: 184.1, 2024: 192.6}
G = lambda s, y: round(100 * (s[y] / s[y - 1] - 1), 1) if y in s and y - 1 in s else None
print('India, April-March: year | RBI industrial workers | OECD || RBI combined | IMF')
for y in range(2012, 2025): print(f'{y}-{(y+1)%100:02d} | {G(IW,y)} | {G(oecd,y)} || {G(CO,y)} | {G(imf,y)}')
