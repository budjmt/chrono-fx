# R-009 handoff: Price indices that stopped

| Field                 | Value                                                                                     |
| --------------------- | ----------------------------------------------------------------------------------------- |
| Task                  | R-009                                                                                     |
| From                  | Claude Code (Opus 5.5), as a research agent                                               |
| Date                  | 2026-12-17                                                                                |
| Checkout and baseline | `main` at `1aac62f5`, history `history-b6709f643017`; nothing outside this folder changed |
| Report                | [REPORT.md](REPORT.md)                                                                    |

## Outcome

Mostly answered. Six of the seven economies can run to 2025, with 42 new annual values. Four come from FAOSTAT under CC BY 4.0 (Curaçao,
the Cayman Islands, New Caledonia, Burma), Eritrea from the World Bank's published rates, and Syria from its statistics commission,
which the user has decided to ship with attribution. Yemen keeps its end at 2014: nothing found here can be joined, and R-022 found the same of the World
Economic Outlook.

## Acceptance criteria

| Criterion                                              | Met?   | Evidence                                                                                                                          |
| ------------------------------------------------------ | ------ | --------------------------------------------------------------------------------------------------------------------------------- |
| TASK 1: every new year or gap; overlap; stale tag      | yes    | REPORT "Main tables", "Comparison with the app"; `data/stale-cpi-extensions.csv`, `data/overlap-check.csv`                          |
| TASK 2 and S1: source, locator, quote, terms           | partly | REPORT "Sources found". No reuse terms found for Curaçao's office or SCPR (both used as checks); printed tables read from images    |
| TASK 3 and S2: comparison and impact                   | partly | REPORT "Quantitative impact", computed from the series. No build was run. Eritrea has no independent check                         |
| TASK 4 and S4: disposition, failed searches            | yes    | REPORT "Gaps", "Searched without result", "Unverified leads"                                                                      |
| S3: tiers with reasons                                 | yes    | REPORT "Main tables"                                                                                                              |
| S5: deliverables                                       | yes    | `REPORT.md`, `HANDOFF.md`, `data/`                                                                                                |

## Proposed changes

Values are source values; the build does the join. They are in `data/stale-cpi-extensions.csv`, column `source_value`, made by
`data/build-extensions.py`.

1. **File:** `scripts/data/sources/stale-cpi.ts` (new) · **Replaces:** nothing; each series has no value after its last year.

   ```ts
   /** Indices that stop early in the World Bank's data, carried on from another source (R-009). Each starts at the join year. */
   export interface CpiTail {
   	source: 'faostat-cp' | 'sy-psc-2026' | 'wb-mpo-er';
   	values: Record<number, number>;
   	tier: (y: number) => Tier;
   	note: (y: number) => string | undefined;
   }
   export const CPI_TAILS: Record<string, CpiTail> = {
   	CW: {
   		source: 'faostat-cp',
   		values: { 2019: 106.8948, 2020: 109.2367, 2021: 113.2945, 2022: 121.6833, 2023: 125.978, 2024: 129.3088, 2025: 131.895 },
   		tier: () => 'A',
   		note: () => undefined
   	},
   	KY: {
   		source: 'faostat-cp',
   		values: { 2016: 99.1757, 2017: 101.1045, 2018: 104.4522, 2019: 110.377, 2020: 111.5087, 2021: 115.218, 2022: 126.1277, 2023: 130.969, 2024: 134.3162, 2025: 136.6583 },
   		tier: (y) => (y < 2025 ? 'A' : 'B'),
   		note: (y) => `The mean of the year’s four quarters.${y === 2025 ? ' The statistics office has since revised 2025 down by about 0.5%.' : ''}`
   	},
   	NC: {
   		source: 'faostat-cp',
   		values: { 2016: 100.5794, 2017: 101.9577, 2018: 103.3286, 2019: 103.587, 2020: 103.0307, 2021: 103.689, 2022: 107.5131, 2023: 109.3626, 2024: 110.4283, 2025: 111.5552 },
   		tier: () => 'A',
   		note: () => undefined
   	},
   	MM: {
   		source: 'faostat-cp',
   		values: { 2019: 130.168, 2020: 135.0981, 2021: 143.5211, 2022: 178.5829, 2023: 228.5574, 2024: 294.1676, 2025: 356.5501 },
   		tier: (y) => (y < 2022 ? 'A' : y < 2024 ? 'B' : 'C'),
   		note: (y) =>
   			y < 2022
   				? undefined
   				: y < 2024
   					? 'FAO estimated the months from August 2022; they stay within 2% of the statistics office’s averages to March 2024.'
   					: 'FAO estimated these months. The statistics office’s own figures, as found, stop in March 2024.'
   	},
   	ER: {
   		source: 'wb-mpo-er',
   		values: { 2019: 100, 2020: 105.6, 2021: 112.5696, 2022: 120.8998, 2023: 128.6373, 2024: 133.9115, 2025: 139.134 },
   		tier: (y) => (y < 2022 ? 'C' : 'D'),
   		note: (y) =>
   			`World Bank staff’s inflation rates, to one decimal, for Asmara only.${y < 2022 ? '' : ' From 2022 they repeat or build on its forecasts of October 2022.'}`
   	},
   	// Decision 1: ship with attribution.
   	SY: {
   		source: 'sy-psc-2026',
   		values: { 2019: 896.16, 2020: 1919.67, 2021: 4201.13, 2022: 6876.54, 2023: 15811.56, 2024: 32879.23, 2025: 24138.64 },
   		tier: (y) => (y < 2022 ? 'B' : 'C'),
   		note: (y) =>
   			y < 2022
   				? undefined
   				: 'An independent survey of Syrian prices gives a different path: 28% lower in 2024, 10% higher in 2025.'
   	}
   };
   ```

   **Evidence:** REPORT "Main tables".

2. **File:** `scripts/data/build-history.ts`, right after the `extendWithWeo` call (in the block that begins "Gaps no other source
   fills"). These values should come before the World Economic Outlook for the same years, so use `base.set` even where that has filled a year.

   ```ts
   const tail = CPI_TAILS[e];
   if (tail) {
   	const at = Math.min(...Object.keys(tail.values).map(Number));
   	const scale = base.get(at)!.value / tail.values[at]!;
   	const by = SHORT[base.get(at)!.source] ?? base.get(at)!.source;
   	for (const [k, v] of Object.entries(tail.values)) {
   		const y = Number(k);
   		if (y > at)
   			base.set(y, {
   				value: v * scale,
   				source: tail.source,
   				tier: tail.tier(y),
   				note: [`${by}’s index stops in ${at}; carried on with ${SHORT[tail.source]}’s, chained at ${at}.`, tail.note(y)].filter(Boolean).join(' ')
   			});
   	}
   }
   ```

   Add to `SHORT`: `'faostat-cp': 'FAOSTAT'`, `'sy-psc-2026': 'Syria’s statistics commission'`, `'wb-mpo-er': 'The World Bank’s Macro
   Poverty Outlook'`. Reword if the note reads badly with "The".

3. **File:** `scripts/data/sources/index.ts`, `SOURCES`, and `src/lib/data/source-context.ts`, `CONTEXT` (group `prices`):

   | id            | name                                                                          | license                                                                          | context, tier                                                                                                                                                            |
   | ------------- | ----------------------------------------------------------------------------- | -------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
   | `faostat-cp`  | FAO, FAOSTAT: Consumer Price Indices                                          | `CC BY 4.0`                                                                      | A: "Consumer prices for Curaçao, the Cayman Islands, New Caledonia and Burma in the latest years, from the official indices FAO collects. It estimates Burma’s months from August 2022." |
   | `wb-mpo-er`   | World Bank, Macro Poverty Outlook: Eritrea (October 2022 to October 2026)     | `World Bank; non-commercial reproduction with full attribution`                  | C: "Eritrea’s inflation from 2020, as the World Bank’s staff estimate it for Asmara."                                                                                     |
   | `sy-psc-2026` | Syrian Planning and Statistics Commission, study of inflation 2010–2025 (2026) | `All rights reserved; figures cited`                                             | C: "Syria’s official consumer price index for 2020–2025, from a study its statistics commission published in 2026."                                                         |

   FAO asks for this citation: "FAO. [YYYY (year of last update)]. [Name of database: Name of dataset …]. [Accessed on [DD Month YYYY]].
   [URL] Licence: CC-BY-4.0." For `wb-mpo-er`, point `url` at the October 2026 sheet and name the editions in `detail`: 2020 and 2021,
   October 2022; 2022, April 2024; 2023, October 2024; 2024, October 2025; 2025, October 2026.

4. **High inflation in Syria: no entry needed, but check the effect.** The build finds that prices more than doubled in 2020, 2021, 2023 and
   2024. It rates those years' prices D, rates the old pound's exchange rates D for the same years (C now), and starts a
   high-inflation episode, which Syria doesn't have now. The fall of 2025 (× 0.734) is below `MIN_CPI_RATIO`, but
   `unexplainedMoves` skips it because 2024 is already D. So 2025 stays C. `data/stale-cpi-extensions.csv` shows these final tiers; the
   table above gives the tiers by source.

5. **No change for Yemen.** Its index still ends in 2014, and is D for today. This answers decision 3 in
   [R-022's handoff](../R-022-weo-cpi-joins/HANDOFF.md), which was waiting for this report.

## Proposed golden tests

Ratios within one economy's series, in the style of the ONS test:

```ts
const rise = (e: string, a: number, b: number) => {
	const s = history.cpi[e]!;
	return s.values[b - s.start]! / s.values[a - s.start]!;
};
near(rise('CW', 2019, 2025), 104.7 / 84.8, 2e-3); // Curaçao's statistics office
near(rise('KY', 2016, 2024), 134.2 / 99.1, 2e-3); // the Cayman Islands' statistics office
near(rise('NC', 2016, 2025), 107.0698 / 96.5355, 1e-3); // ISEE
near(rise('MM', 2020, 2021), 171.646 / 161.57, 1e-3); // Burma's statistics office
near(rise('ER', 2019, 2025), 1.39134, 1e-3);
near(rise('SY', 2019, 2025), 24138.64 / 896.16, 1e-3);
```

Pin the tiers: CW 2025 A, KY 2025 B, MM 2021 A, 2023 B and 2025 C, ER 2021 C and 2025 D, SY 2022 and 2025 C, and 2021 and 2024 D. Check also that a same-currency conversion
from each last year to today no longer carries the stale note, and that Yemen's still does. The XCG and the CFP franc use their economy as
a proxy (`economyProxy`), which may lower the tier shown; I didn't test it.

## Quantitative impact

See [REPORT.md](REPORT.md#quantitative-impact). 42 years added, no value changed; four of Syria's exchange rates go from C to D. The largest effect is Syria: prices × 26.9 from 2019 to 2025, where a
conversion to today now uses × 1. Regression risk is low elsewhere: only years after the present last ones are touched.

## Decisions needed

Decisions 1 and 3 are settled. Decision 2 asks for a follow-up task and blocks nothing here.

1. **Syria's source (licence).** The commission's figures are official and the only complete run, but its site says all rights are
   reserved. Options: (a) ship the six annual figures with attribution; (b) ask permission first; (c) use FAOSTAT (CC BY 4.0) for 2020 and
   2022–2025, with 2021 from the World Bank's 118.8%, C at best, accepting a change of source. **Decided by the user, 2026-12-17: (a), ship with attribution.** (b) and (c) are kept only as the record of what was considered.
2. **Syria in 2013–2014.** The same study contradicts the index the app already uses: 8.96 times from 2010 to 2019, against 6.15.
   **Recommended:** change nothing now, and open a follow-up task. The proposal above joins at 2019 and works either way.
3. **Eritrea on World Bank staff rates,** C for 2020–21 and D from 2022, or leave it stale. **Decided by the user, 2026-12-17: add them.** The tier for today
   stays D, but prices up about 39% since 2019 are nearer the truth than no rise at all.

## Documents to update

- `data-backlog.md` §5, "Indexes that stopped": close it for the six; leave Yemen with links to this report and R-022.
- `m0-data-sources.md`: a dated pass with the joins, the Cayman Islands' four-quarter rule and FAOSTAT's flags.
- `TODO.md`: check for a line on stale indices.
- `TASK.md` here names the baseline `844ba8c`; this work used `1aac62f5`.

## Not checked

- No build, `data:validate` or `data:citations` was run on the proposed entries. The TypeScript is a suggestion and hasn't been compiled.
- The October 2022 World Bank volume is the first to show 2020 and 2021 for Eritrea among those opened; earlier ones weren't all read.
- Burma 2024–2025 against an official index. **Download (manual step):** _Myanmar Statistical Yearbook 2025_, chapter 15, from
  https://mmsis.gov.mm/sub_menu/statistics/fileDb.jsp, if it is posted there, to `.cache/research/R-009/mm/`.
- Yemen's IMF report. **Download (manual step):** https://www.imf.org/-/media/files/publications/cr/2026/english/1yemea2026001-source-pdf.pdf
  to `.cache/research/R-009/ye/`. It may give annual averages from 2022.

## Follow-up tasks

- **Syria's index in 2013:** find the statistics bureau's monthly bulletins for 2013 and decide between the IMF's +40% and the commission's +82%.
- **World Economic Outlook loader:** 16 countries whose last actual year is written as a fiscal year are dropped (REPORT, "Problems found", 1). Related to R-022.
- **Curaçao before 2000:** the statistics office's table runs from 1970; the app starts in 2000. Check it against the Netherlands Antilles figures already used.

## Review (filled in by Claude Code)

2026-12-17, coordinating session: figures checked, not integrated. Syria's index for 2019–2025 matches figure 2 on p. 11 of the
commission's study, and all 42 joined values recompute. The other sources weren't re-read.

Integrated the same day. `BACKLOG.md` has the status.
