# Derive scripts/data/sources/reinhart-months.json from Reinhart and Rogoff's workbook: the monthly
# parallel rate beside the official one, for the periods of high inflation sources/missing-months.ts uses.
# python3 reinhart-months.py <workbook.xls> <out.json>   (needs xlrd 2.0.1 on PYTHONPATH; then prettier --write)
import json, re, sys
import xlrd

# Workbook name, ISO 3166 code, and years. In the workbook's units: Nicaragua's are córdobas of 1991,
# Uganda's shillings of 1987.
WANTED = [
    ('AUSTRIA', 'AT', 1947, 1947),
    ('IRAQ', 'IQ', 1991, 1995),
    ("LAO PEOPLE'S DEM.REP", 'LA', 1985, 1985),
    ('NICARAGUA', 'NI', 1985, 1991),
    ('PARAGUAY', 'PY', 1952, 1952),
    ('UGANDA', 'UG', 1981, 1981),
    ('UGANDA', 'UG', 1985, 1988),
]

book = xlrd.open_workbook(sys.argv[1])


def months(sheet):
    s = book.sheet_by_name(sheet)
    names = s.row_values(3)
    out = {}
    for r in range(7, s.nrows):
        m = re.match(r'(\d{4})M(\d+)', str(s.cell_value(r, 0)))
        if not m:
            continue
        for c in range(1, s.ncols):
            v = s.cell_value(r, c)
            if isinstance(v, float):
                out[names[c], int(m[1]), int(m[2])] = v
    return out


official, parallel = months('official'), months('black')


def year(series, name, y):
    return [
        float(f'{series[name, y, m]:.6g}') if (name, y, m) in series else None
        for m in range(1, 13)
    ]


rows = {}
for name, iso, lo, hi in WANTED:
    for y in range(lo, hi + 1):
        rows.setdefault(iso, {})[str(y)] = [year(s, name, y) for s in (official, parallel)]
json.dump(
    {
        'source': "Reinhart and Rogoff, 'Exchange Rates (Official and Parallel)' workbook (carmenreinhart.com): the monthly sheets official and black",
        'columns': ['official rate, January to December', 'parallel rate, January to December'],
        'unit': 'local units per US dollar: córdobas of 1991 for Nicaragua, shillings of 1987 for Uganda',
        'rows': rows,
    },
    open(sys.argv[2], 'w'),
    ensure_ascii=False,
    indent='\t',
)
