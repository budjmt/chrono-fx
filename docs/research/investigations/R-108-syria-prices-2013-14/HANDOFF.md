# R-108 handoff: Syria's prices in 2013 and 2014

| Field                 | Value                                                                                  |
| --------------------- | -------------------------------------------------------------------------------------- |
| Task                  | R-108                                                                                  |
| From                  | Claude Code (Opus 5.5), as a research agent                                            |
| Date                  | 2026-12-17                                                                             |
| Checkout and baseline | `main` at `1dc25318`, history `history-793a2fcedad2`; nothing outside this folder changed |
| Report                | [REPORT.md](REPORT.md)                                                                 |

## Outcome

Answered. The commission is right: the statistics bureau's own monthly tables average to its figures in every year from 2011 to 2016. The app is wrong from
2013, because the IMF joined the bureau's old index (2005 = 100) to its new one (2010 = 100) without rescaling, and the World Bank averages the IMF's
months. The two part in October 2012. **Recommended:** replace Syria's 2011–2019 with the commission's index, tier B.

## Acceptance criteria

| Criterion (from TASK.md)                     | Met?   | Evidence                                                                                                            |
| -------------------------------------------- | ------ | ------------------------------------------------------------------------------------------------------------------- |
| 1. Month and cause of the parting            | yes    | REPORT "Where the series part"; `data/syria-monthly.csv`                                                            |
| 2. Choice rests on the bureau's own figures  | yes    | REPORT "Annual figures proposed", "The bureau's reports of the time"                                                |
| 3. Wartime coverage                          | partly | REPORT "What the index covers in wartime". How prices were collected outside government control isn't published     |
| 4. Exact proposal, conversions, 2020–2025    | yes    | Below; REPORT "Quantitative impact"                                                                                 |
| S1. Excerpts, locators, licences             | partly | REPORT "Sources found". No reuse terms found for the bureau's pages; those of four sources used as checks not read |
| S2–S5                                        | yes    | REPORT; no build was run                                                                                            |

## Proposed changes

They build on R-009's `CPI_TAILS`, as it stands in the coordinating session's worktree on 2026-12-17.

1. **File:** `scripts/data/sources/stale-cpi.ts`, `CPI_TAILS.SY` · **Tier:** B for 2011–2021 (2020 and 2021 still fall to D, as prices more than doubled), C for 2022–2025 ·
   **Replaces:** 104.753, 143.200, 200.526, 222.437, 307.989, 454.916, 537.143, 542.198 and 614.947 for 2011–2019, all A.

   ```ts
   SY: {
   	source: 'sy-psc-2026',
   	// From 2011, not 2019: the World Bank's index joins 2005 = 100 to 2010 = 100 without rescaling (R-108).
   	lead: 'Syria’s official index, with 2010 as its base. It replaces the World Bank’s from 2011, which joined two bases without rescaling and ran 31% too low from 2014.',
   	values: {
   		2010: 100,
   		2011: 106.3,
   		2012: 145.07,
   		2013: 264.54,
   		2014: 324.17,
   		2015: 448.84,
   		2016: 662.95,
   		2017: 782.78,
   		2018: 790.14,
   		2019: 896.16,
   		2020: 1919.67,
   		2021: 4201.13,
   		2022: 6876.54,
   		2023: 15811.56,
   		2024: 32879.23,
   		2025: 24138.64
   	},
   	tier: (y) => (y < 2022 ? 'B' : 'C'),
   	note: … // as now
   }
   ```

   **Evidence:** REPORT "Annual figures proposed".

2. **Same file,** `CpiTail`: add `/** Replaces the note's first sentence, where the tail corrects years as well as adding them. */ lead?: string;`.

3. **File:** `scripts/data/build-history.ts`, the `CPI_TAILS` block. The loop already writes every year after the first, so it will replace 2011–2019 by itself.
   Only the note needs a change, or it would say that the World Bank's index "stops in 2010":

   ```ts
   note: [tail.lead ?? `${…}’s index stops in ${at}; carried on with ${…}’s, chained at ${at}.`, tail.note(y)]
   ```

4. **File:** `src/lib/data/source-context.ts`, `sy-psc-2026`: "Syria’s official consumer price index for 2011–2025, from a study its statistics commission
   published in 2026." Its tier, C now, could become B, as most of its years would be. In `sources/index.ts` nothing changes.

The wrong IMF months (October 2012 to September 2013) aren't shown in the app, which has no monthly prices for Syria then. If it ever
does, they need leaving out, and the months from October 2013 need multiplying by 1.4573 to join the earlier ones.

## Proposed golden tests

With R-009's `rise` helper:

```ts
near(rise('SY', 2010, 2012), 1.4507, 1e-3);
near(rise('SY', 2012, 2013), 264.54 / 145.07, 1e-3); // not 1.40: the IMF's change of base
near(rise('SY', 2013, 2014), 324.17 / 264.54, 1e-3); // not 1.11
near(rise('SY', 2010, 2019), 8.9616, 1e-3); // not 6.15
near(rise('SY', 2014, 2019), 896.16 / 324.17, 1e-3); // the same before and after
```

Pin the tiers: SY 2012, 2013 and 2019 B, 2020 D. The exchange rate `X-SYL` keeps its tier in 2013, A.

## Quantitative impact

See [REPORT.md](REPORT.md#quantitative-impact). Nine values replaced, none added. Carried by Syrian prices, amounts from 2010 or earlier rise by 45.7% when taken to 2014 or
later, and amounts from 2013 by 10.5%. 100 pounds of 2010 become 896 in 2019, not 615.

**R-009's 2020–2025:** if they are integrated first, chained at 2019, their levels rise by 45.73% with this change (2025: from 16,564.0 to 24,138.6, with 2010 = 100). Yearly
changes and conversions between 2014 and 2025 stay the same to within 0.01%. The order of the two integrations doesn't matter.

## Decisions needed

Both are settled.

1. **Use the commission's figures for 2011–2019 too?** The user's decision of 2026-12-17 to ship them with attribution was about 2020–2025. The site says all rights are reserved.
   **Decided by the user, 2026-12-17: yes, use them, with attribution.** The alternative, kept as the record of what was considered, was to rescale the World Bank's figures: multiply 2014–2019 by 1.4573 and leave out 2013, which the IMF's months can't give.
2. **Tier B or C for 2015–2019?** The index is official, but SCPR and an LSE study both put prices higher. **Decided by the user, 2026-12-17: B,** "official figures with a caveat", because neither gives a series
   to set against it.

## Documents to update

- `data-backlog.md` §5, "Indexes that stopped": add that Syria's 2011–2019 were replaced, and why.
- `m0-data-sources.md`: a dated pass with the break of base and the monthly proof.
- R-009's [REPORT.md](../R-009-stale-price-indices/REPORT.md) says "Nothing found says which is right". This report settles it.

## Not checked

- No build, `data:validate` or `data:citations` was run, and the TypeScript hasn't been compiled.
- The bureau's months for 2017–2019. The IMF's annual means for those years equal the commission's.

## Follow-up tasks

- **The same fault elsewhere (fits R-109):** in the IMF's monthly CPI, find series marked 2010 = 100 (`REFERENCE_PERIOD` `2010A`) whose months don't average 100 in 2010. Syria's average 145.73.
- **Syria's official index against independent estimates, 2015–2021:** read the LSE paper of 2020 and SCPR's surveys, and see whether the tier should fall.

## Review (filled in by Claude Code)

2026-12-17: integrated by Claude Code (commit `R-108: …`), as proposed. The monthly break and the table’s figures were checked again.
