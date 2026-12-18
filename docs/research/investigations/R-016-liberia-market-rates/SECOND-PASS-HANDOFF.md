# R-016 handoff, second pass: Liberia's market exchange rate, 1992–94

| Field                 | Value                                                                                                                   |
| --------------------- | ----------------------------------------------------------------------------------------------------------------------- |
| Task                  | R-016                                                                                                                   |
| From                  | Claude Code (Opus 5.5), as a research agent                                                                             |
| Date                  | 2026-12-17                                                                                                              |
| Checkout and baseline | `1dc25318`, history `history-793a2fcedad2`; Liberian values unchanged at `80e4821d`. Other sessions' files were present |
| Report                | [SECOND-PASS-REPORT.md](SECOND-PASS-REPORT.md)                                                                          |
| Data                  | [second-pass-quotations.csv](data/second-pass-quotations.csv), [second-pass-years.csv](data/second-pass-years.csv)      |

## Outcome

Partly answered. Keep the gaps in 1992, 1993 and 1994. The market rate was 8 in January 1991, 7 in January 1992, reportedly 45 at the
end of 1993, and 50 in May 1995. That shows when the Liberian dollar fell, but no year has enough dated quotations for
an average. Two IMF papers of 1994–95, which need a person to download them, could settle 1994.

## Acceptance criteria

| Criterion                                      | Met?   | Evidence                                                                                                             |
| ---------------------------------------------- | ------ | -------------------------------------------------------------------------------------------------------------------- |
| Account for 1992–94 and the two boundary years | yes    | Report, "What each year supports" and "Comparison with the app"                                                      |
| Consistency with 1991 and 1995 shown           | yes    | Report, "Comparison with the app"                                                                                    |
| Say which note, place and date                 | partly | Dates and places given. No quotation names the note; inferences are marked                                           |
| S1: quote and locator for each claim           | partly | Seven of eight quotations opened, five of them image-checked. The 45 of end-1993 is a search extract, marked as such |
| S2: compared with the current data             | yes    | Report, "Comparison with the app"                                                                                    |
| S3: tier and reason for proposed values        | yes    | No value proposed; the reason is given for each year                                                                 |
| S4: what could not be found, and what would do | yes    | Report, "Unverified leads" and "Searched without result"                                                             |
| S5: CSV, report and handoff                    | yes    | These files                                                                                                          |

## Proposed changes

No change to values or tiers.

1. **File:** `scripts/data/curation.ts`, `FX_EXCLUDE`, `LRD` 1992–94 · **Entry:** keep it, with its citation. The text of `why` could
   read: "The official parity (1.00) was nominal: the market rate was 7 per dollar in January 1992 and 50 by May 1995, and no source
   found gives enough dated market rates for an average in these years." · **Tier:** none · **Replaces:** the present `why`, which has "50 by October 1995". The present citation
   supports 7 and the October figure, not May 1995, so leave "October" unless FBIS is registered as a source. ·
   **Evidence:** Q02, Q06.

## Proposed golden tests

None new. The existing test that 1993 has no value (`golden.test.ts`, "restores Iraq's and Liberia's official rates…") could also cover 1992 and 1994.

## Quantitative impact

None on conversions. See the [report](SECOND-PASS-REPORT.md#quantitative-impact).

## Decisions

1. **Keep the gaps?** **Decided by the user, 2026-12-17: yes, for all three years.** The alternative is to show about 47.5 for 1994 at tier D, the midpoint
   between 45 and 50. I advise against it while there is no quotation from 1994 and the 45 is unread.
2. **Would one dated 1994 rate be enough for a tier D figure?** Recommended: yes, if it is for Monrovia and lies between about 40
   and 55, labelled as the Liberty note's rate. This matters only once the IMF papers are in hand.

## Documents to update

- `docs/research/m0-data-sources.md`, the line on parallel premia: "Liberia 1992–94 (4.50–4.95, against 42 in 1995)". Reinhart and Rogoff give 4.95 for
  1992, 4.50 for 1993 and nothing for 1994. Each year is one value repeated twelve times, and it is below AFP's dated rates. The 42 is
  the mean of six months of 1995, June to December without August.
- `docs/research/data-backlog.md`: the same correction to "Liberia 1992–94: their parallel rate (4.95, 4.50)". Under §1, replace "IMF
  staff reports on Liberia" with the two papers named below.
- `docs/research/BACKLOG.md`, R-016: the same correction to the question, and a link to this handoff.
- R-016's first-pass files say the Reinhart–Rogoff workbook was not acquired. It is in `.cache/sources/`.

## Not checked

**Download (manual step), in this order.** Save under `.cache/research/R-016/manual/`.

1. Search <https://archivescatalog.imf.org/> for "Liberia Further Review Following Declaration of Ineligibility". Two papers:
   **August 1994** (pp. 3–5 and 7) as `imf-liberia-1994-08.pdf`, and **February 1995** (pp. 2–3) as `imf-liberia-1995-02.pdf`. I don't have their document
   numbers. Reviews of 1992 and 1993 under the same title, if listed, would help with those years.
2. <https://www.refworld.org/reference/countryrep/writenet/1994/en/96699>, saved as `writenet-liberia-1994.html`. Check the sentence
   with "45:1", and its source.
3. _World Currency Yearbook_, 27th edition, p. 106: borrow at <https://archive.org/details/worldcurrencyyea00phil>. Note the free-market
   rates for 1990–93 and whether they are year-end.

## Follow-up tasks

None needed. The manual step belongs to R-016. Suggested status: **`blocked`**, on the IMF download.

## Review (filled in by Claude Code)
