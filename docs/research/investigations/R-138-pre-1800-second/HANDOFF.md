# R-138 handoff: four more currencies from before 1800

| Field    | Value                                            |
| -------- | ------------------------------------------------ |
| Task     | R-138                                            |
| From     | Claude Code (Claude Opus 5.5), 2026-12-20        |
| Baseline | `main` at `b8682b34`; nothing in the app changed |
| Report   | [REPORT.md](REPORT.md)                           |

## Decisions for the user

1. Which to add. Recommended: all four.
2. Roman Egypt by its rate to the denarius (recommended) or by its coin's silver.

## Proposed entries

The codes are proposals: check that each is free in `catalog.json`.

| Code    | Name; aliases                                                     | Years     | Hub | Tier | Source of values                                                                        |
| ------- | ----------------------------------------------------------------- | --------- | --- | ---- | --------------------------------------------------------------------------------------- |
| `X-ESR` | Spanish real (de vellón); real, maravedí, Castile                 | 1497–1864 | XAG | C    | [real-de-vellon.csv](data/real-de-vellon.csv), 3.196 from 1497; 1.222 for 1801–13; 1.19 from 1814 |
| `X-PLK` | Kraków grosz; grosz krakowski, half-grosz                         | 1369–1496 | XAG | C    | [krakow-grosz.csv](data/krakow-grosz.csv)                                               |
| `X-ITD` | Piedmontese lira; lira vecchia, scudo, Savoy                      | 1755–1816 | XAG | B, C from 1794 | 5.31121                                                                       |
| `X-EGR` | Drachma of Roman Egypt; Alexandrian tetradrachm                   | 20–296 CE | XAG | as the denarius, C at best | a quarter of `X-XRD`                                            |

Links:

- `X-ESM` → `X-ESR`, 1497, 34 (C). `X-ESR` → `X-ESE`, 1864, 10 (the escudo of 10 reales; cite before adding).
- `X-PLK` → `X-PLO`, 1497, 30 (C).
- `X-ITD` → `X-ITS`, 1816, 0.842 (B).
- `X-EGR` → `X-XRD`, 296, 4 (C).

Sub-units: the real 34 maravedís; the lira 20 soldi, 240 denari; the drachma 7 obols in Harper's account.

## Before integrating

- Find pictures, a history passage and a symbol for each. None was looked for.
- Read Kelly's pp. 316, 339 and 340 as page images. The quotations are from the text layer, with its errors corrected.
- The existing link `X-ESM` → `X-XSD` (272) stays.
- R-130's report is wrong about the Kraków grosz's source; see finding 4.

**Download (manual step):** <https://www.e-periodica.ch/digbib/view?pid=snr-003:2005:84>, the article by Butcher and Ponting (pp. 93–124), to `.cache/research/R-138/`. Useful, not required.
