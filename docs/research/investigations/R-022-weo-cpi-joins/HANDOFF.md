# R-022 handoff: IMF WEO prices left out for disagreement

| Field                 | Value                                                                                                      |
| --------------------- | ---------------------------------------------------------------------------------------------------------- |
| Task                  | R-022                                                                                                      |
| From                  | Claude Code (Opus 5.5), as a research agent                                                                |
| Date                  | 2026-12-17                                                                                                 |
| Checkout and baseline | `1aac62f5`, history `history-b6709f643017`, WEO 9.0.0 (2026-10-13). Local change: `BACKLOG.md`, not mine   |
| Report                | [REPORT.md](REPORT.md)                                                                                     |

## Outcome

Answered for eight economies. For Yemen the answer is that neither index can be shown right after 2014. In five economies the
app's own index has a wrong year, so the fix is to replace that year, not only to join WEO. The largest is Mongolia: amounts
of 1992–94 come out 36% too low today, at tier A for 1994. I recommend applying
[`data/proposed.patch`](data/proposed.patch) now: decisions 1 and 2 are settled, and decision 3 does not affect it.

## Acceptance criteria

| Criterion (from TASK.md)                       | Met?   | Evidence                                                                                                  |
| ---------------------------------------------- | ------ | --------------------------------------------------------------------------------------------------------- |
| 1. Annual changes compared; all nine disposed  | yes    | REPORT "Main tables"; [`data/weo-cpi-joins.csv`](data/weo-cpi-joins.csv)                                  |
| 2, S1. Sources, locators, excerpts, terms      | partly | REPORT "Sources found". Eight sources were read from the text layer only; some licences are unstated      |
| 2, S2. Compared with the app; independent check | partly | Laos 1981–87, Kazakhstan 1992 and São Tomé 1990–94 have no second source independent of the IMF          |
| 3, S3. Tier and reason; impact measured        | yes    | Below; REPORT "Quantitative impact"                                                                       |
| 4, S4. Dispositions, failed searches, gaps     | yes    | REPORT "Gaps", "Searched without result"                                                                  |
| S5. Files                                      | yes    | This folder                                                                                               |

## Proposed changes

The patch holds the exact text of all of these. The price entries go in `YEARBOOK_CPI` in
`scripts/data/sources/un-yearbooks.ts`, before the `GW` entry. Order matters for Mongolia: its 1994 entry comes first.

| #   | Area | Entry                                                                                                  | Tier | Replaces                        | Reason for the tier                                       |
| --- | ---- | ------------------------------------------------------------------------------------------------------ | ---- | ------------------------------- | --------------------------------------------------------- |
| 1   | MN   | `wb-mng-1997`, `replaces: [1994, 1994]`, `chain: 'end'`; 1993 1,339.73, 1994 2,513.083, 1995 3,939.75  | B    | 15.805 (A); moves 1992–93 ×0.638 | Official months, but as printed by the World Bank         |
| 2   | MN   | `imf-weo`, `replaces: [1990, 1991]`                                                                    | C    | none                            | Early WEO years; 1991 roughly confirmed                   |
| 3   | AM   | `wb-arm-1996`, `replaces: [1992, 1993]`; 33.3417, 1,277.667, 64,389.77 for 1992–94                     | C    | 0.46203 (D) for 1993            | Official months, across a currency change in hyperinflation |
| 4   | KH   | `wb-khm-1999`, `replaces: [1989, 1994]`; 186.71, 458.825, 1,241.45, 2,424.75, 5,151.1, 4,785.75, 5,121 | C    | 44.8684 (A) for 1994            | Four months stand for each year                           |
| 5   | ST   | `imf-weo`, `replaces: [1986, 1996]`                                                                    | C    | 8.6446 (A) for 1996             | "no reliable price index"                                 |
| 6   | MZ   | `wb-moz-1990`, `replaces: [1980, 1986]`; 100 … 260.6, 718.6 for 1980–87                                | C    | 0.23962, 0.457794 (B), 1985–86  | Largely Maputo; WEO differs by up to 38%                  |
| 7   | LA   | `imf-weo`, `replaces: [1981, 1987]`                                                                    | C    | none                            | IMF staff estimates                                       |
| 8   | KZ   | `imf-weo`, `replaces: [1992, 1992]`                                                                    | C    | none                            | IMF: not confirmed by national sources                    |

The build turns years where prices more than doubled to D by itself.

9. **Files:** `scripts/data/sources/index.ts` (four `SOURCES` records), `scripts/data/build-history.ts` (four `SHORT` names),
   `src/lib/data/source-context.ts` (four records) and the `source` type in `un-yearbooks.ts`. All are in the patch.
10. **No change:** South Sudan (keep the World Bank to 2024, no 2025) and Yemen (keep the end at 2014). `WEO_TAIL` stays as it is.

The note a reader sees is built from these fields. Mongolia 1994, for example: "1994 uses Mongolia’s State Statistical
Office's index, chained to World Bank at 1995. Source: Mongolia’s State Statistical Office, table 27 (World Bank, 1997). The
World Bank’s index changes base between December 1994 and January 1995."

## Proposed golden tests

Values from the patched scratch build:

```ts
it('prices where the World Bank and the WEO disagreed (R-022)', () => {
	near(amount(run(1000, 'MNT', 1994, 'MNT', 1995)), 1000 * (3939.75 / 2513.083), 0.001); // was 1000.4
	near(amount(run(1000, 'MNT', 1994, 'MNT', 2025)), 31675, 0.001); // was 20213
	near(amount(run(1, 'AMD', 1993, 'AMD', 1994)), 64389.77 / 1277.667, 0.001); // was 34.7
	near(amount(run(1000, 'KHR', 1994, 'KHR', 1995)), 1000 * (5121 / 4785.75), 0.001); // was 992
	near(amount(run(1000, 'STD', 1996, 'STD', 1997)), 1690.5, 0.001); // was 1358
	near(amount(run(100, 'MZM', 1986, 'MZM', 1987)), 100 * (718.6 / 260.6), 0.001); // was 191
	near(amount(run(1000, 'LAK', 1985, 'LAK', 1986)), 1350, 0.001); // was unavailable
	const r = run(1000, 'MNT', 1994, 'MNT', 2025);
	expect(r.ok && r.tier).toBe('B');
	// Neither index is shown right, so these stay unavailable.
	expect(run(100, 'SSP', 2024, 'SSP', 2025).ok).toBe(false);
	expect(run(1000, 'YER', 2014, 'YER', 2025).ok).toBe(false);
});
```

This block passes on the patched copy, and so does the existing golden file (409 tests).

## Quantitative impact

See [REPORT.md](REPORT.md#quantitative-impact). Largest change to an existing result: +56.7% (1,000 tögrög of 1994 in 2025,
20,213 to 31,675). 31 new economy-years, 6 replaced, 2 moved. No exchange rate and no other economy's prices change.

## Decisions needed

1. **May figures from disclosed World Bank reports of 1990–99 ship?** The reports state no licence. The app already ships figures
   from printed UN yearbooks and IMF reports. **Decided by the user, 2026-12-17: yes, with the source named.** The patch names it in each entry, `SOURCES` record and context.
2. **Mozambique: the government's index or WEO for 1980–86?** **Decided by the user, 2026-12-17: the government's index**, as in the patch. Two World Bank reports have its profile. WEO would give 1980 a value 28% lower.
3. **Yemen after 2014.** _Recommended:_ leave it blank. [R-009](../R-009-stale-price-indices/REPORT.md) has since reported and agrees:
   nothing it found can be joined. The patch leaves it blank, so no decision is needed unless the user prefers the other option: WEO from 2015 at D, labelled as
   covering the areas governed from Aden. It would raise prices ×13.4 by 2024, against ×8.6 in an older version.

## Documents to update

- `data-backlog.md` §5, "More prices from the IMF World Economic Outlook": replace the "Left out" list with these outcomes.
- `m0-data-sources.md`: a dated pass from the report's main tables, and the four new sources.
- `BACKLOG.md` and `INDEX.md`: status and link (left to the coordinating session).

## Not checked

- IMF country reports: imf.org refuses automated requests. A person could download the Recent Economic Developments reports for
  Armenia, Cambodia, Laos and São Tomé.
- Armenia's table against its page image. The served PDF lacks the annex. A complete copy would settle it.
- `pnpm check`, `pnpm lint`, the whole test suite and the interface with the patch applied.

## Follow-up tasks

1. World Bank years that average only some months, outside this task: Costa Rica 1973–74, Dominica 1964, Myanmar 2003, Rwanda
   1995 and 1997, Saudi Arabia 1980, Chad 1983–86. Check each, and consider a build check against the IMF's months.
2. Breaks of base inside IMF monthly price data elsewhere, like Mongolia's January 1995. The app's monthly figures use this source.
3. South Sudan's 2025 average, once the statistics office or the World Bank publishes the full year.

## Review (filled in by Claude Code)

2026-12-17, coordinating session: the patch still applies cleanly (`git apply --check`). Its sources weren't re-read, and it
isn't integrated. `data/conversion-effects.ts` now passes `pnpm lint`.

Integrated the same day. `BACKLOG.md` has the status.
