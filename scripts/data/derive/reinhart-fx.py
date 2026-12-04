# Derive scripts/data/sources/reinhart-fx.json from Reinhart and Rogoff's workbook: yearly averages of
# the official and the parallel rate, for the countries and years sources/reinhart-fx.ts uses.
# python3 reinhart-fx.py <workbook.xls> <out.json>   (needs xlrd 2.0.1 on PYTHONPATH; then prettier --write)
import json, re, sys
import xlrd

# Workbook name, ISO 3166 code, years, and the factor from the workbook's unit to the one used here.
WANTED = [
    ('CHINA,P.R.: MAINLAND', 'CN', 1950, 1956, 1),
    ('INDONESIA', 'ID', 1950, 1966, 1),
    ('JAPAN', 'JP', 1946, 1949, 1),
    ('THAILAND', 'TH', 1948, 1950, 1),
    ('PERU', 'PE', 1946, 1956, 1e9),  # new soles; here the sol of 1863-1985
    ('PARAGUAY', 'PY', 1946, 1951, 1),
    ('PAKISTAN', 'PK', 1948, 1949, 1),
    ('GERMANY', 'DE', 1949, 1949, 1),
    ('TURKEY', 'TR', 1946, 1946, 1),
    ('TURKEY', 'TR', 1950, 1959, 1),
    ('GREECE', 'GR', 1946, 1950, 1),
    ('SPAIN', 'ES', 1949, 1949, 1),
    ('VENEZUELA, REP. BOL.', 'VE', 1950, 1959, 1),
    ('DOMINICAN REPUBLIC', 'DO', 1947, 1947, 1),
    ('NICARAGUA', 'NI', 1946, 1987, 5e9),  # in córdobas of 1991; here those of 1912-1988
    ('CHILE', 'CL', 1946, 1956, 1e6),  # in pesos of 1975; here those of 1817-1960
    ('BOLIVIA', 'BO', 1950, 1959, 1e9),  # in bolivianos of 1987; here those before 1963
    ('LEBANON', 'LB', 1948, 1956, 1),
    ('URUGUAY', 'UY', 1957, 1959, 1e6),  # in pesos of 1993; here those before 1975
    ('ICELAND', 'IS', 1950, 1950, 100),  # in krónur of 1981; here those before
    ('IRAN, I.R. OF', 'IR', 1955, 1957, 1),
    ('KOREA', 'KR', 1950, 1955, 10),  # in won of 1962; here the hwan of 1953-62
]
# Parts of years: from the Deutsche Mark's first full month, and the rate the war left.
PARTS = [
    ('GERMANY', 'DE', '1948M7-12', 1948, 7, 12),
    ('SWEDEN', 'SE', '1946M1', 1946, 1, 1),
    ('TURKEY', 'TR', '1946M1', 1946, 1, 1),
]
MIN_MONTHS = 6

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


def mean(series, name, year, a, b, factor, need):
    v = [series[name, year, m] for m in range(a, b + 1) if (name, year, m) in series]
    return float(f'{factor * sum(v) / len(v):.6g}') if len(v) >= need else None


rows = {}
for name, iso, lo, hi, f in WANTED:
    for y in range(lo, hi + 1):
        rows.setdefault(iso, {})[str(y)] = [
            mean(s, name, y, 1, 12, f, MIN_MONTHS) for s in (official, parallel)
        ]
for name, iso, key, y, a, b in PARTS:
    rows.setdefault(iso, {})[key] = [
        mean(s, name, y, a, b, 1, b - a + 1) for s in (official, parallel)
    ]
json.dump(
    {
        'source': "Reinhart and Rogoff, 'Exchange Rates (Official and Parallel)' workbook (carmenreinhart.com): averages of the monthly sheets official and black, years with at least 6 months",
        'columns': ['official rate', 'parallel rate'],
        'unit': 'local units per US dollar, in the unit of the time except Indonesia (the rupiah of 1965), China (the yuan of 1955) and Greece (the drachma of 1954)',
        'rows': rows,
    },
    open(sys.argv[2], 'w'),
    indent='\t',
)
print(sum(len(v) for v in rows.values()), 'rows')
