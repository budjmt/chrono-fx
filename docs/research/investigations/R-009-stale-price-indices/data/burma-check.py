"""Compare FAOSTAT's monthly index for Burma with the Central Statistical Organization's rebased index
(Myanmar Statistical Yearbook 2024, table 15.04, p. 574, read from the page image). Run from anywhere."""
import csv, os, statistics as st
HERE = os.path.dirname(os.path.abspath(__file__))
f = {}
for x in csv.DictReader(open(os.path.join(HERE, 'monthly-extract.csv'), encoding='utf-8')):
    if x['area'] == 'Myanmar': f[int(x['year']), int(x['month'])] = (float(x['general_cpi_2015_100']), x['faostat_flag'])
def span(y, m, n): return [((y * 12 + m - 1 + i) // 12, (y * 12 + m - 1 + i) % 12 + 1) for i in range(n)]
CSO = [('2019-2020', span(2019, 10, 12), 117.40), ('2020-2021', span(2020, 10, 12), 121.51), ('2021-2022 (Oct-Mar)', span(2021, 10, 6), 135.88),
       ('2022-2023 (Apr-Mar)', span(2022, 4, 12), 162.11), ('2023-2024 (Apr-Mar)', span(2023, 4, 12), 206.53)]
with open(os.path.join(HERE, 'burma-check.csv'), 'w', newline='', encoding='utf-8') as o:
    w = csv.writer(o, lineterminator='\n')
    w.writerow(['period', 'cso_2017_100', 'faostat_mean_2015_100', 'months_imputed_by_fao', 'ratio', 'ratio_to_first'])
    first = None
    for name, months, cso in CSO:
        mean = st.mean(f[m][0] for m in months); r = mean / cso; first = first or r
        row = [name, cso, f'{mean:.3f}', sum(f[m][1] == 'I' for m in months), f'{r:.5f}', f'{r / first:.4f}']
        w.writerow(row); print(*row)
