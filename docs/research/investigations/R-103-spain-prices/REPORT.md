# R-103: report

Researched 2026-12-17 by Claude Code, after R-102 (the user's request, "continue"). Baseline `main` at `014ac92`.

## Source found

Maluquer de Motes, _La inflación en España. Un índice de precios de consumo, 1830-2012_ (Banco de España, Estudios
de Historia Económica 64, 2013), appendix A1: the "Nuevo Índice de Precios de Consumo", yearly, 1830–2012.

- pp. 98–99 (PDF 99–100): the general index for 1830–1935 on 1830 = 100, 1913 = 100 and July 1936 = 100, to two
  decimals.
- p. 104 (PDF 105): the general index for 1830–2012 on one base, rounded to whole numbers (1830 = 158, 1913 = 237).
- The two agree within 0.6% in all 92 years they share that were read.
- Read from the Bank of Spain's PDF (www.bde.es); the Bank's repository of the 1830–2020 series (repositorio.bde.es)
  rejects scripted requests ("Request Rejected"), and was left.
- **Licence:** p. 3, "Se permite la reproducción para fines docentes o sin ánimo de lucro, siempre que se cite la
  fuente. © Banco de España, Madrid, 2013" (reproduction for teaching or non-profit purposes is allowed if the
  source is cited). For the user to decide whether the app can ship it.

## Comparison (1913 = 100)

| Year | App (Clio Infra) | Maluquer | Macrohistory |
| ---- | ---------------- | -------- | ------------ |
| 1870 | 103.7            | 85.7     | 82.7         |
| 1896 | 105.5            | 89.9     | 75.8         |
| 1900 | 106.9            | 96.2     | 96.7         |
| 1918 | 144.4            | 156.1    | 218.1        |
| 1920 | 178.7            | 189.9    | 227.6        |
| 1930 | 173.3            | 170.5    | 173.0        |
| 1940 | 285.9            | 313.9    | 292.1        |
| 1945 | 408.6            | 484.8    | 535.7        |
| 1950 | 797.3            | 933.3    | 962.4        |

- Before 1913 Clio is nearly flat where Maluquer and Macrohistory both rise about 17–21% from 1870; to 1950 Clio rises less
  than either. Macrohistory departs from Maluquer only in 1917–1920 (1918: 218 against 156).
- Over 1954–1960 (the app's BIS years) the app rises 1.499-fold and Maluquer 1.502-fold, so the two join cleanly
  at 1954.
- So Clio's Spanish series is neither of the other two, and both of those are against it.

## Proposal (for the user)

Replace `cpi.ES` for 1830–1953 with Maluquer's index (pp. 98–99 to 1935, p. 104 for 1936–1953), joined at 1954,
tier B; before 1830 Clio's rates continue from Maluquer's 1830. Effect on a peseta converted to today: one of 1870
is worth 38% more, 1900 27% more, 1913 14% more, 1930 16% more; 1945 4% less. The `ACCEPTED` entry for Spain in
`check-macrohistory.ts` would then go (1870–1950: −34% becomes about −6%, derived).

Needs the user's decision on the licence ("non-profit, source cited") first.
