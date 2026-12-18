# R-109 handoff: Annual prices averaged from part of a year, and breaks of base in IMF months

| Field                 | Value                                                                                                                          |
| --------------------- | ------------------------------------------------------------------------------------------------------------------------------ |
| Task                  | R-109                                                                                                                          |
| From                  | Claude Code (Opus 5.5), as a research agent                                                                                    |
| Date                  | 2026-12-17                                                                                                                     |
| Checkout and baseline | `1dc25318`, `history-793a2fcedad2`, `monthly-288d136a9cb2`; World Bank file of 2026-11-11, WEO 9.0.0. No local changes of mine outside this folder |
| Report                | [REPORT.md](REPORT.md)                                                                                                         |

## Outcome

Answered. Fourteen economies in the app have a real fault, and in nine of them every earlier year moves. I recommend applying
[`data/proposed.patch`](data/proposed.patch) now: the user has settled both decisions below. The smaller cases under "Gaps" in the report stay unsettled, with no change proposed.

## Acceptance criteria

| Criterion (from TASK.md)                       | Met?   | Evidence                                                                                                                                 |
| ---------------------------------------------- | ------ | ---------------------------------------------------------------------------------------------------------------------------------------- |
| 1. R-022's named cases settled                 | yes    | REPORT, "The cases R-022 named"                                                                                                          |
| 2. Every economy screened by year              | yes    | [`annual-screen.csv`](data/annual-screen.csv); twelve economies have no IMF months and were compared with the WEO only                    |
| 3. Months screened; app's months named         | yes    | [`monthly-jumps.csv`](data/monthly-jumps.csv); REPORT, finding 6                                                                         |
| 4. Afghanistan                                 | yes    | REPORT, "Afghanistan"                                                                                                                    |
| 5. Each fault sourced, with effect             | partly | Georgia and Rwanda have no source outside the IMF; DR Congo's and Iraq's outside sources partly rest on it                               |
| 6. Build check; loader                         | yes    | Below                                                                                                                                    |
| S1–S4                                          | yes    | REPORT. The EBRD, ECLAC, Iraq and Moldova sources were read from the text, not the page image                                             |
| S5. Files                                      | yes    | This folder                                                                                                                              |

## Proposed changes

The patch holds the exact text. The entries go in `YEARBOOK_CPI` in `scripts/data/sources/un-yearbooks.ts`, before Lesotho's 1997–98 entry.

| #   | Area | Entry                                                                                  | Tier | Replaces (app value, tier)                        |
| --- | ---- | -------------------------------------------------------------------------------------- | ---- | ------------------------------------------------- |
| 1   | CD   | `imf-weo`, `replaces: [2009, 2009]`, `chain: 'end'`                                    | B    | 93.3707 (A); moves 1963–2008 ×0.610               |
| 2   | RO   | `wb-rou-1991`, `[1990, 1990]`, `'end'`; 100, 105.1, 105.1 × 2.611 for 1989–91          | B    | 0.0233889 (D); moves the years to 1989 ×2.746     |
| 3   | LS   | `cbl-2009`, `[2009, 2009]`, `'end'`; 90.0915, 96.6682, 100 for 2008–10                 | B    | 102.465 (A); moves 1973–2008 ×0.731               |
| 4   | DJ   | `imf-weo`, `[2012, 2012]`, `'end'`                                                     | B    | 108.989 (A); moves 1979–2011 ×0.861               |
| 5   | BZ   | `imf-weo`, `[1998, 2005]`                                                              | B    | eight years (A)                                   |
| 6   | IQ   | `imf-weo`, `[2006, 2006]`, `'end'`                                                     | B    | 90.1582 (A); moves the years to 2005 ×0.687       |
| 7   | KE   | `imf-weo`, `[2006, 2008]`, `'end'`                                                     | B    | three years (A); moves 1947–2005 ×1.231           |
| 8   | NG   | `cbn-2002`, `[1984, 1987]`; 67.9, 94.8, 100, 105.4, 116.1 for 1983–87                  | B    | four years (A)                                    |
| 9   | HR   | `imf-cpi`, `[1986, 1992]`; twelve-month means                                          | B    | seven years (A, D); the build makes 1987–92 D     |
| 10  | GH   | `imf-weo`, `[1999, 2004]`, `'end'`                                                     | B    | six years (A); moves 1948–98 ×1.141               |
| 11  | MV   | `imf-weo`, `[2002, 2005]`, `'end'`                                                     | B    | four years (A); moves 1980–2001 ×0.951            |
| 12  | GE   | `imf-weo`, `[2002, 2002]`, `'end'`                                                     | B    | 60.6648 (A); moves 1994–2001 ×0.962               |
| 13  | RW   | `imf-weo`, `[1994, 1995]`                                                              | C    | 25.5578 (B), 36.0489 (A)                          |
| 14  | AL   | `imf-weo`, `[2002, 2002]`                                                              | B    | 82.3813 (A)                                       |

Tier B: an official index, but taken from another publication or joined by it. Rwanda is C: no prices were recorded for a year.
Moved years keep their tier, as Lesotho's 1997–98 entry already does. In the samples, a conversion that crosses the join shows B.

15. **Files:** three `SOURCES` records, four `SHORT` names, three source contexts and the `source` type. All are in the patch.
16. **WEO loader** (`imfWeoCpi()` in `scripts/data/sources/index.ts`): read "FY2025/26" through the dataset's own note. "FY(t-1/t) = CY(t)" gives 2026,
    "FY(t/t+1) = CY(t)" gives 2025. Then drop any year not yet over at the WEO's date, so 2026 is never added. Burma 2020–24 should come from
    [R-009](../R-009-stale-price-indices/HANDOFF.md), which has the statistics office's figures. What is left is Bangladesh 1980–85 and Afghanistan 2002–03 and 2025. Use tier C
    for these, because a fiscal year stands in for a calendar year. This is not in the patch.

### Proposed build check (text only)

Fail the history build when a World Bank price year in the app meets any of these and is not on a short accepted list, each entry with its reason:

- **a.** it averages fewer than 11 of the IMF's months (63 years today, 33 of them Ireland's and Tanzania's quarterly figures, to be exempted as a group);
- **b.** the ratio of the World Bank's year to the mean of the IMF's months moves by more than 2% from the year before (73 years);
- **c.** its change is over 10% from the WEO's, for economies whose WEO years are calendar years (30 years);
- **d.** three years in a row repeat three values from up to five years earlier;
- **e.** the IMF's months fall more than 10% in one month, and the year's change is over 4 points below the WEO's (5 years).

`screen.py` prints each list. Rule e finds DR Congo, Lesotho and Djibouti with only two others. Rule d finds Belize alone; it compares values to 1 part in 10,000. Only
rule b finds Nigeria, Croatia, Georgia and Albania, and only rule a finds Rwanda. No rule finds Kenya or the Maldives, which differ from the WEO by 8 to 10% in their worst year. Lowering
rule c to 4% would find them, at the cost of the 215 rows in [`weo-screen.csv`](data/weo-screen.csv).

## Proposed golden tests

These pass on the patched copy:

```ts
it('prices across hidden changes of base and part-year averages (R-109)', () => {
	near(amount(run(100, 'CDF', 2008, 'CDF', 2009)), 146.1, 0.001); // was 102.8
	near(amount(run(100, 'CDF', 2009, 'CDF', 2010)), 123.5, 0.001); // was 107.1
	near(amount(run(100, 'ROL', 1989, 'ROL', 1990)), 105.1, 0.001); // was 227.9
	near(amount(run(100, 'ROL', 1990, 'ROL', 1991)), 261.1, 0.001); // was 330.6
	near(amount(run(100, 'LSL', 2008, 'LSL', 2009)), 107.3, 0.001); // was 83.1
	near(amount(run(1000, 'DJF', 2012, 'DJF', 2013)), 1010.6, 0.001); // was 874.4
	near(amount(run(100, 'BZD', 2004, 'BZD', 2005)), 103.7, 0.001); // was 98.9
	near(amount(run(1000, 'IQD', 2006, 'IQD', 2007)), 1308, 0.001); // was 899
	near(amount(run(100, 'KES', 2007, 'KES', 2008)), 115.1, 0.001); // was 126.2
	near(amount(run(100, 'NGN', 1983, 'NGN', 1984)), (100 * 94.8) / 67.9, 0.001); // was 117.8
	near(amount(run(100, 'GHC', 2000, 'GHC', 2001)), 132.9, 0.001); // was 141.5
	near(amount(run(100, 'MVR', 2003, 'MVR', 2004)), 106.3, 0.001); // was 98.3
	near(amount(run(100, 'GEL', 2002, 'GEL', 2003)), 104.8, 0.001); // was 100.8
	near(amount(run(1000, 'RWF', 1994, 'RWF', 1995)), 1560, 0.001); // was 1410
	near(amount(run(1000, 'ALL', 2001, 'ALL', 2002)), 1055, 0.001); // was 1078
	const r = run(100, 'LSL', 2008, 'LSL', 2025);
	expect(r.ok && r.tier).toBe('B');
});
```

## Quantitative impact

See [REPORT.md](REPORT.md#quantitative-impact). 392 economy-years change: 41 replaced, 351 moved. The largest changes are −63.6% (100 lei of 1989 in 2025) and +63.8% (100
Congolese francs of 2005). No year is gained or lost. Monthly figures change with their years for CD, GE, GH, HR and RO.

## Decisions (both settled)

1. **Kenya 2006–08: the old official index or the revised one?** **Decided by the user, 2026-12-17: the revised one** (entry 7), as in the patch. The old one is what was published at the time, but the
   statistics bureau dropped its method in October 2009 for overstating price rises. It lowers amounts of 2005 and before by 18.8%.
2. **May figures from the Central Banks of Lesotho and Nigeria ship?** Neither report states a licence. **Decided by the user, 2026-12-17: yes, with the source named**, as decided for World Bank
   reports on 2026-12-17 (R-022). The patch names them in each entry, `SOURCES` record and context.

## Documents to update

- `m0-data-sources.md`: a dated pass, and the three new sources. Say that the World Bank's index is the IMF's yearly series, so the two are not independent.
- `data-backlog.md`: the unsettled cases in REPORT, "Gaps".
- `BACKLOG.md` and `INDEX.md`: status and link (left to the coordinating session).

## Not checked

- Statistics offices of Romania, Kenya, Ghana and Iraq: certificate errors or missing pages. A person could download their yearly tables.
- IMF country reports: imf.org refuses automated requests.
- `pnpm check` and the interface with the patch applied. The patch was tested with R-022's for conflicts only, not built together with it.

## Follow-up tasks

1. The unsettled cases, Libya 1978–79 first: prices there run about 20% high for 15 months, and the yearly figures copy it.
2. The 82 unexamined rows of `weo-screen.csv`.
3. Refresh the World Bank file: it has since revised Brunei, Equatorial Guinea and Luxembourg.
4. Croatia 1985, which stays rounded.

## Review (filled in by Claude Code)

2026-12-18: integrated (commit `R-109: …`), entries 1–15 as proposed. The printed pages for Romania, Lesotho and Nigeria and the means of the
months for Croatia, Lesotho and Nigeria were checked again. Entry 16, the build check and the unsettled cases are R-115.
