# R-013 handoff: remaining Asian economies

| Field | Value |
| --- | --- |
| Task | R-013 |
| From | Claude Code (Opus 5.5), as a research agent |
| Date | 2026-12-17 |
| Checkout and baseline | `1aac62f5`, history `history-b6709f643017`. Only `BACKLOG.md` was modified at the start, by another session |
| Report | [OTHER-ASIA-REPORT.md](OTHER-ASIA-REPORT.md); figures in [data/other-asia-fx.csv](data/other-asia-fx.csv) |

This covers the economies that [HANDOFF.md](HANDOFF.md) left open. The Japan and Thailand findings there stand.

## Outcome

Partly answered. 99 currency-years have an approved rate to add: the 95 recommended and X-SVP 1971–74. 12 more have a rough one that the user decided to leave out. The piastre for 1917–30 is the best-sourced. The Republic of Indonesia's rupiah, most of Mongolia before 1943 and Afghanistan before 1936 remain gaps. Cambodia 1976–79 should have no rate.

## Acceptance criteria

| Criterion (from TASK.md) | Met? | Evidence |
| --- | --- | --- |
| S1 excerpt, locator, licence, unit, direction | partly | Report, "Sources found" and "Main tables". A few pages were read from the text layer only ("Not checked"). Licences are not stated for NRB3, MAC, LIG and SGN |
| S2 comparison, independent check, impact | partly | Report, "Comparison", "Cross-checks" and "Quantitative impact". Nepal has no independent check, and Macau's check does not confirm the rate |
| S3 tier and reason | yes | Report, "Main tables"; CSV `tier` |
| S4 what was not found | yes | Report, "Gaps" and "Searched without result" |
| S5 CSV, report, handoff | yes | The three `OTHER-ASIA` and `other-asia` files |

## Proposed changes

All entries go in `FX_PEGS` in `scripts/data/curation.ts`, unless stated. Rates to `USD` are written as `ratio`. Page numbers in `book()` are the printed ones; set each new book's `offset` from the PDF pages given. **The CSV holds every yearly value.**

1. **`scripts/data/cite.ts`, new books:** `asi-1913-22` (p. 155 = PDF 83), `asi-1923-29` (p. 206 = PDF 103; two printed pages per PDF page, so an offset will not fit the whole book), `nrb-wp-3` (p. 12 = PDF 15), `cia-mongolia-1956` (PDF 2), `cia-mongolia-1945` (p. 5 = PDF 5). ASI2 and both CIA files have no text layer, so `pnpm data:citations` needs OCR text for them.
2. **X-ICP 1923–30, A.** To `USD`: 1.93, 1.92, 1.77, 1.84, 1.99, 2.01, 2.22, 2.56. Note: "The average price in piastres of sight drafts on New York, sold by the Banque de l'Indochine in Saigon." Cite: asi-1923-29, 206, "Valeur du dollar-or en piastres (moyenne par mois) de 1923 à 1930".
3. **X-ICP 1917–22, B.** To `USD`: `5.18 / 3.25`, `5.18 / 3.92`, `5.18 / 4.58`, `5.18 / 4.19`, `5.18 / 2.64`, `5.18 / 2.82`. Note: "Derived from the official rate. The colony's yearbook gives the piastre in gold francs, reckoned at 5.18 to the gold dollar." Cite: asi-1913-22, 155, "Valeur de la piastre en francs-or".
4. **NPR 1933, 1934, 1937–39, 1941–51, C.** To `INR`: the CSV's ratios (1.29, 1.31, 1.44, 1.44, 1.48, 1.28, 1.24, 0.96, 0.91, 0.83, 0.71, 0.84, 1.03, 1.04, 1.04, 1.09). **Replaces** the NPR 1939 entry (1.6, D). Note: "Derived from the market rate against the Indian rupee, an annual average among money changers." Cite: nrb-wp-3, 12, "Data are obtained from Pant (1964) for 1926 - 1959."
5. **AFA.** Widen the 1935 entry (4 to `INR`) to 1935–46, C; add 1947–48 at the same ratio, D; add 1949 to `USD`, `(291 * 14 + 74 * 16.8) / 365`, C; add 1950–54 to `USD`, 16.8, C. Note for 1936–48: "The official rate of 4 to the Indian rupee, carried forward. A free market in Kabul differed." Extra cite for 1936 on: Wikipedia, "such a preferential official fixed exchange rate continued to be practiced". Cite for 1949–54: imf-ar-1950, 88, "16.800".
6. **`EXCHANGE_CONTROLS`:** start AFA in 1935, not 1955.
7. **X-NIG 1946–49, C.** To `NLG`, ratio 1. Note: "At par with the Netherlands guilder, in the areas under Dutch control. The Republic's own rupiah has no rate." Cite: imf-ar-1950, 53 and 54, "the official exchange rate of that area had been kept at par with".
8. **MOP 1950–66, C.** To `PTE`, ratio `1 / 5`. Note: "Derived from a fixed rate. The pataca was 5 Portuguese escudos from September 1949." Cite: Wikipedia, "Macanese pataca", the 1949 row of its table.
9. **X-SVP, C.** 1962–65: 60. 1966: `(168 * 60 + 197 * 118) / 365`. Widen the 1967–69 entry to 1970. 1975: 755, cite imf-ar-1975, 70, "755.00".
10. **X-VNL 1976, C.** 1.85, cite imf-ar-1976, 72, "1.85".
11. **VNN 1978–82.** To `USD`: 2.17 (C), 2.023 (D), 2.069, 5.755, 9.3525 (all C); formulas in the CSV. Cite imf-areaer-1981, 446; imf-areaer-1982, 468 and 470; imf-areaer-1983, 498.
12. **MNT, to `USD`.** 1943–49: `5.3 / 1.314`, D. 1950–54: 4, C. Cite cia-mongolia-1956 and imf-ar-1950, 89.
13. **X-KHL 1975, D.** 1675, cite imf-ar-1975, 69, "1,675.00".
14. **Cambodia 1976–79: add nothing.** Suggested note: "No rate: the Khmer Rouge government abolished money in 1975, and a new riel came only in March 1980." Keep the UN's 4 per dollar for 1974–79 out.
15. **X-SVP 1971–74, D** (approved). To `USD`: 275, 437.5, 507.5, 617.5; formulas and sources in the CSV. Note for 1971: the import rate, beside a parity of 118.
16. **Not to be added** (decided): AFA 1930 and 1932; MNT 1926, 1927 and 1929; X-ICP 1941–45; X-VNL 1975 and 1977. They stay in the CSV as evidence.

## Proposed golden tests

Using `run(amount, from, year, to, year)` as in `golden.test.ts`:

- `run(1, 'USD', 1926, 'X-ICP', 1926)` ≈ 1.84 (±0.001), tier A.
- `run(1, 'USD', 1920, 'X-ICP', 1920)` ≈ 1.2363 (±0.001), tier B.
- `run(1, 'INR', 1946, 'NPR', 1946)` ≈ 0.71 (±0.0001), tier C.
- `run(1, 'INR', 1939, 'NPR', 1939)` ≈ 1.48. This replaces the 1.6 in the current test (line 329).
- `run(1, 'USD', 1952, 'AFA', 1952)` ≈ 16.8, tier C.
- `run(1, 'USD', 1960, 'MOP', 1960)` ≈ 5.75 (±0.001), tier C.
- `run(1, 'USD', 1981, 'VNN', 1981)` ≈ 5.755 (±0.01), tier C.
- NPR 1935, 1936 and 1940, and X-IDP 1946–49, have no rate.

## Quantitative impact

See the report's section. The largest new coverage is the piastre (14 years) and Nepal (15 new years and one replacement). The largest possible correction is −14% to dollar values of the afghani. I ran no builder or test.

## Decisions needed

**Decided 2026-12-17 by the user:** 1 (correct the afghani, as a separate task), 4 (cite the Nepal paper's figures) and 5 (add Macau 1950–66, leave 1949 until the decree is found), 2 (Indonesia's rate goes on the NI guilder; the rupiah stays empty for 1946–49), 3 (South Vietnam shows official rates, with the black-market figure in the note) and 6 (of the optional D rates, add only X-SVP 1971–74), each as recommended. None is open.

1. **Afghani 1955–73.** Correct it to the IMF's 16.80, 20 and 45, or leave it? I recommend correcting it as a separate task, after finding where 0.8598 comes from. Until then, adding 16.80 for 1954 beside the app's 14.45 for 1955 shows a false rise.
2. **Indonesia.** Put the Dutch-controlled areas' rate on the NI guilder, and leave the rupiah empty? I recommend yes.
3. **South Vietnam.** Official or free-market rates? I recommend official, as the app has now, with the free-market figure in the note.
4. **Nepal's source.** Are figures from a copyrighted central bank paper acceptable, cited? I recommend yes: the app already treats IMF reports this way.
5. **Macau.** Accept 5 escudos on secondary evidence, and change 1949 from 4.686 to 4.889? I recommend adding 1950–66 and leaving 1949 until the decree is found.
6. **The optional D rates.** I recommend leaving them out, except perhaps X-SVP 1971–74, which would close a run.

## Documents to update

- `docs/research/data-backlog.md` §5, the Asian gaps: narrow the list to the report's "Gaps".
- `docs/research/m0-data-sources.md`: add the Indochina yearbooks, the Nepal paper and the CIA papers.
- `BACKLOG.md` and `INDEX.md`: not edited, as the task asked.

## Not checked

- Read from the text layer, not the page image: imf-ar-1950 p. 54; imf-ar-1961 to 1963; IFDP 9 pp. 7 and 10.
- The licences of NRB3, MAC, LIG and SGN.
- The dates of the 1962 and 1966 piastre changes against an official source.

## Follow-up tasks

- **Afghani 1955–79:** find why the World Bank and app series is 0.8598 of the official rate, and correct it.
- **Macau 1936–49:** the UN's trade tables imply about 3.3 (1937–38) and 4.0 (1948), not the app's 4.05–4.52. Find which rate was in use.
- **Nepal before 1932:** 1.28 or 1.20 Nepalese rupees per Indian rupee (X-NPM)?
- **Cambodia 1974:** the app's 391.125 may miss the change to 1,100 in September 1974.

## Review (filled in by Claude Code)

2026-12-17, coordinating session: sample checked, not integrated. The Nepalese ratios match NRB working paper 3, p. 12, and the
CSV has the 99 rows to add. The other sources weren't re-read.

2026-12-17, integrated as proposed, with R-106. Departures: X-SVP 1962–65 cites the BIS alone, since the digit before 1966 in IFDP 9,
p. 5 can't be read (60 or 80); the Mongolian rate of 1950–54 is also borne out by the CIA handbook's budget of 1952 (402 million tögrögs,
"about US$100 million"). The afghani's factor runs to 1994, not 1973: see R-106 in BACKLOG.md.
