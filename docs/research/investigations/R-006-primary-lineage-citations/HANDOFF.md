# R-006 handoff: Lineage citations to strengthen

| Field | Value |
| --- | --- |
| Task | R-006 |
| From | Claude Code (Opus 5.5), as a research agent |
| Date | 2026-12-17 |
| Checkout and baseline | `main` at `1dc25318`, history `history-793a2fcedad2`; nothing committed |
| Report | [REPORT.md](REPORT.md), [data/primary-lineage.csv](data/primary-lineage.csv), [data/weak-links.csv](data/weak-links.csv) |

## Outcome

Partly answered. The five named targets are settled, Madagascar at its present tier. 65 of the 283 links below A that
convert and date from 1900 on have a better source: 21 can go to A at once, 29 can by the rule the user settled on 2026-12-17 (decision 1), and 15 keep their
tier. No ratio changes. Six dates change. 218 links are untouched; suggested status `handed-off`, with a new task for the rest.

## Acceptance criteria

| Criterion (from TASK.md) | Met? | Evidence |
| --- | --- | --- |
| 1. Named links and both amendments | yes | REPORT.md, "The named targets". The gap for Madagascar's law is logged |
| 2. Source, locator, excerpt, units, reuse | partly | CSV, one row per link. Site licences were not examined one by one |
| 3. Impact of proposed changes | yes | REPORT.md, "Quantitative impact" |
| 4. Disposition, failures, deferred parts | yes | CSV `disposition`; `weak-links.csv` `status`; REPORT.md, "Gaps" and "Searched without result" |

## Proposed changes

All are in `scripts/data/lineage.ts`. Keep every ratio. Replace the present citation (Wikipedia, for most) with the source named, using
the quote, locator and URL in the CSV row. New sources need an entry in `scripts/data/cite.ts`; the IMF reports, the BCEAO history
and the Bundesbank metadata are already there.

1. **Tier A, on a law or official decision (21):** `CSK→CZK`, `CSK→SKK`, `ARA→ARS`, `ARL→ARP`, `CLE→CLP`, `UYP→UYU`, `BOL→BOP`, `BOP→BOB`, `MXP→MXN`, `PEI→PEN`, `ECS→USD`, `SVC→USD`, `VEF→X-VEL`, `X-VEL→VES`, `TRL→TRY`, `PLZ→PLN`, `X-PLM→X-PLL`, `HRD→HRK`, `UAK→UAH`, `X-AUP→AUD`, `ILR→ILS`. They replace tier B, except `CSK→SKK`,
   which replaces C. In `CSK→SKK`, drop the note "not checked against a Slovak source".
2. **Tier A, on a central bank's later account or an IMF report of the time (29; decision 1):** `BRR→BRL`, `ARM→ARL`, `ARP→ARA`, `X-BRS→BRZ`, `BRZ→BRB`, `BRC→BRN`, `BRN→BRE`, `BRE→BRR`, `LVR→LVL`, `KRO→KRH`, `KRH→KRW`, `X-IDP→IDR`, `X-ZAP→ZAR`, `X-CLS→CLE`, `X-FRR→FRF`, `ISJ→ISK`, `PES→PEI`, `GWP→XOF`, `GNS→GNF`, `VNN→VND`, `YUD→YUN`, `X-YUF→YUD`, `LTT→LTL`, `MDC→MDL`, `ZRN→CDF`, `X-NGP→NGN`, `X-GMP→GMD`, `X-MWP→MWK`, `GWE→GWP`.
3. **Same tier, better citation (15):** `MGF→MGA`, `VEB→VEF`, `X-LYP→LYD`, `UGS→UGX`, `X-NZP→NZD`, `ILP→ILR`, `X-GRC→GRD`, `X-UYN→UYP`, `X-CNR→CNY`, `X-CSR→CSK`, `X-SUB→X-SUL`, `X-DEP→X-DER`, `X-HUP→HUF`, `X-ATK→X-ATC`, `RUR→KGS`.
4. **Dates:**

| Link | Now | Proposed | Note text |
| --- | --- | --- | --- |
| `GWE→GWP` | 1975-02-28 | 1976-02-28 | At par with the Portuguese escudo |
| `UGS→UGX` | 1987-05-18 | 1987-05-15 | The reform of 15 May 1987 (decision 2) |
| `BRZ→BRB` | 1967 | 1967-02-13 | Resolution 47 of 8 February 1967 |
| `X-MWP→MWK` | 1971 | 1971-02-15 | |
| `X-LYP→LYD` | 1971 | 1971-09-01 | |
| `X-CNR→CNY` | 1955 | 1955-03-01 | The old notes ceased on 10 May 1955 |

5. **`BRC→BRN`: keep 1989-01-15.** Add the note "Provisional Measure 32 of 15 January 1989, published on 16 January". Moving
   the date would change January 1989 by -67.9% (REPORT.md, "Quantitative impact").
6. **`MGF→MGA`:** add the note "The ariary was the unit from 31 July 2003; accounts changed on 1 January 2005".
7. **Amendments 106 and 107:** no change.

## Proposed golden tests

- `run(1000, 'GWE@1975-06', 'USD@1975-06')` in `golden-months.test.ts`: 39.1494, tolerance 1e-5, tier A. It fails today.
- `run(1000, 'GWP@1975-06', 'USD@1975-06')`: 39.1494, tier A.
- `run(1000, 'BRC@1989-01', 'USD@1989-01')`: 1.10186, tier C, to guard item 5.

## Quantitative impact

No amount that converts today changes. Ten months of 1975 for Guinea-Bissau start to convert. 14 of 61 test conversions rise from B to A with every
proposed tier, 10 of them on the laws alone. Details in REPORT.md, "Quantitative impact". After integration, run the full suite: only the domain's
`convert` was exercised here.

## Decisions

1. **Settled by the user, 2026-12-17:** a central bank's own later account, and an IMF report of the time, count as tier A
   for a changeover. Apply it where the text gives both day and ratio, as was recommended; the links in item 3 stay as listed. This matches
   `MAF→MAD`, `MLF→XOF` and `X-XWP→X-NGP`, which are A already.
2. **Settled by the user, 2026-12-17:** Uganda's reform is dated 15 May 1987, as the IMF and World Bank reports give it. The tier
   stays B, as recommended: the app's 18 May is unexplained and may be the day exchange began.

## Documents to update

- `docs/spec.md` §6.3 or `docs/research/sourcing-guide.md`: the rule of decision 1.

- `docs/research/data-backlog.md` §4: the Czech, Slovak and ISO rows can close; the Madagascar row should name Law 2003-004.
- `docs/research/m0-data-sources.md`: the new sources and this pass.

## Not checked

- Law 2003-004 of Madagascar. Someone could save it by hand from the National Assembly's site.
- Uruguay's Decree-Law 14.316, behind a login.
- Official gazette copies for Bolivia and Venezuela; republications were read.
- The 464 untouched links in `weak-links.csv`: 218 from 1900 on that convert, 50 older and 196 informational.

## Follow-up tasks

- Apply the rule of decision 1 to links left at B before it, such as `ALK→ALL`, which R-005 put at B on the Bank of Albania's history.
- The 218 untouched links, by rank, in packets of about 20. Start with the 53 of rank 2.
- Let a changeover after the 15th use the month's own rate when the old currency's monthly series has ended (`BRC`, January 1989).

## Review (filled in by Claude Code)

2026-12-18, integrated: all 65 links, the six dates and the three tests. Departures:

- Seven sources in item 3 don't state the ratio (`X-LYP→LYD`, `X-NZP→NZD`, `X-UYN→UYP`, `X-CNR→CNY`, `X-HUP→HUF`, `X-ATK→X-ATC`) or cover
  only the first step (`X-DEP→X-DER`). Wikipedia stays their source and the new document is listed beside it.
- `ILP→ILR`, `X-GRC→GRD`, `X-CSR→CSK`, `X-SUB→X-SUL` and `RUR→KGS` take the new source and keep Wikipedia beside it, for the day or the note.
- `ECS→USD` is A for the law's ratio. The day, 13 March 2000, isn't printed in the copy read.
- The late-in-month rule for `BRC` (follow-up 3) is left as it is. The untouched links are R-113.
