# Derive scripts/data/sources/seemhn.json from the yearly tables of the South-East European Monetary
# History Network's data volume (2014): the columns sources/seemhn.ts uses, as printed.
# python3 seemhn.py <folder with Data_*.xlsx> <out.json>   (standard library only; then prettier --write)
# The workbooks: https://bankofalbania.org/Publications/SEEMHN/SEEMHN_Data_Volume
import glob, json, re, sys, zipfile
import xml.etree.ElementTree as ET

NS = '{http://schemas.openxmlformats.org/spreadsheetml/2006/main}'
REL = '{http://schemas.openxmlformats.org/officeDocument/2006/relationships}id'
# Workbook, sheet prefix, series codes.
WANTED = [
    ('GREECE', 'GR', ['GR3A_A', 'GR3C_A', 'GR5A_A']),
    ('OTTOMAN_EMPIRE', 'OE', ['OE3B_A']),
    ('BULGARIA', 'BG', ['BG3A_A', 'BG3D_A', 'BG5A_A', 'BG5C_A', 'BG5D_A']),
    ('ROMANIA', 'RO', ['RO3C_A', 'RO3F_A', 'RO3G_A', 'RO5A_A']),
    ('SERBIA_YUGOSLAVIA', 'SE', ['SE3A_A']),
    ('SERBIA_YUGOSLAVIA', 'YU', ['YU3A_A']),
    ('ALBANIA', 'AL', ['AL3C_A', 'AL5B_A', 'AL5F_A']),
]


def sheet(path, prefix):
    z = zipfile.ZipFile(path)
    strings = [
        ''.join(t.text or '' for t in si.iter(NS + 't'))
        for si in ET.fromstring(z.read('xl/sharedStrings.xml'))
    ]
    rels = {r.get('Id'): r.get('Target') for r in ET.fromstring(z.read('xl/_rels/workbook.xml.rels'))}
    for s in ET.fromstring(z.read('xl/workbook.xml')).iter(NS + 'sheet'):
        if s.get('name').startswith(prefix + ' data tables A'):
            target = rels[s.get(REL)].lstrip('/')
            target = target if target.startswith('xl/') else 'xl/' + target
            for row in ET.fromstring(z.read(target)).iter(NS + 'row'):
                cells = {}
                for c in row:
                    v = c.find(NS + 'v')
                    if v is None or v.text is None:
                        continue
                    n = 0
                    for ch in re.match('[A-Z]+', c.get('r'))[0]:
                        n = n * 26 + ord(ch) - 64
                    cells[n] = strings[int(v.text)] if c.get('t') == 's' else v.text
                yield cells


out = {}
for book, prefix, codes in WANTED:
    rows = list(sheet(glob.glob(f'{sys.argv[1]}/Data_*_{book}_*.xlsx')[0], prefix))
    for code in codes:
        head, col = next(
            (i, c) for i, r in enumerate(rows) for c, v in r.items() if str(v).strip() == code
        )
        # The year is in the nearest column to the left that has years below the code.
        year = next(
            c for c in range(col - 1, 0, -1)
            if sum(bool(re.fullmatch(r'1[89]\d\d', str(r.get(c, '')).strip())) for r in rows[head:]) > 8
        )
        series = {}
        for r in rows[head + 1 :]:
            y = str(r.get(year, '')).strip()
            try:
                v = float(r.get(col, ''))
            except ValueError:
                continue
            if re.fullmatch(r'1[89]\d\d', y) and v > 0:
                series[y] = float(f'{v:.6g}')
        out[code] = series
json.dump(out, open(sys.argv[2], 'w'), indent='\t')
print({k: (min(v), max(v), len(v)) for k, v in out.items()})
