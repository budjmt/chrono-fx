# R-020 handoff: Hungary 1914–24, Romania 1941–70, Bulgaria 1941–80, Poland 1938–45

| Field | Value |
| --- | --- |
| Task | R-020, the four price series still open |
| From | Claude Code (Claude Opus 5.5), as a research agent |
| Date | 2026-12-17 |
| Checkout and baseline | `main` at `1aac62f5`, `history-b6709f643017`; no change to the app or its data |
| Report | [EAST-EUROPE-REPORT.md](EAST-EUROPE-REPORT.md) |

## Outcome

Partly answered. Four groups of years can go in now from image-checked tables: Bulgaria 1942–47, Romania 1941–47,
Poland 1939 and Hungary 1914–24 (the last as derived averages, which also correct 1924). Bulgaria 1948–79 and the
bridges for Bulgaria and Poland need a choice from the user. The user has chosen 25 to 1 for Bulgaria's 1952 reform. Romania 1948–69 and Poland 1940–44 stay open.

## Acceptance criteria

| Criterion | Met? | Evidence |
| --- | --- | --- |
| S1: quote or record, locator and terms for each claim | partly | Report, "Sources found" and country sections. Botos, Pogány and the Bulgarian paper state no licence |
| S4: failures logged, with what would settle them | yes | Report, "Gaps" and "Searched without result" |
| S5: deliverables | yes | Report, this file, two CSVs and the script in `data/` |
| Overlap check at each join | yes | Report, country sections |
| Printed tables read from the page image | partly | All proposed UN, NICB and Botos figures. Not the *International Labour Review* averages, used only as a check |

## Proposed changes

All values are in [data/east-europe-proposed.csv](data/east-europe-proposed.csv). The `YEARBOOK_CPI` entries below take
the printed or averaged index, and the builder scales it. They have not been run through the builder.

**Sources.** In `scripts/data/sources/index.ts` (`SOURCES`), with contexts in `src/lib/data/source-context.ts` and the
new keys in the `source` union of `un-yearbooks.ts`:

- `un-syb-1948`: "United Nations, Statistical Yearbook 1948, table 138", pp. 367–369, "United Nations publication".
- `un-syb-1951`: "United Nations, Statistical Yearbook 1951, table 155", p. 429, the same licence.
- `nicb-1927`: "National Industrial Conference Board, The Cost of Living in Foreign Countries (1927), table 43", p. 207,
  "Public domain in the United States (published 1927)".
- `csii-2023`, only if decision 2 is yes. Widen the detail of `un-syb-1961` to include p. 480.

1. **File:** `scripts/data/sources/un-yearbooks.ts`, `YEARBOOK_CPI` · **Tier:** C · **Replaces:** nothing
   ```ts
   {
   	area: 'BG', source: 'un-syb-1948', where: 'table 138, p. 367 (cost of living, 1937 = 100)',
   	values: { 1941: 143, 1942: 189, 1943: 240, 1944: 359, 1945: 540, 1946: 607, 1947: 675 },
   	tier: () => 'C',
   	scope: () => 'Official prices. Goods were scarce and black markets widespread, so many people paid more.'
   }
   ```
   Evidence: report, Bulgaria. It chains at 1941.
2. **File:** the same · **Tier:** C to 1944, D from 1945 · **Replaces:** RO 1941 (154.545, B), which becomes 158.492
   ```ts
   {
   	area: 'RO', source: 'un-syb-1948', where: 'table 138, p. 369 (cost of living, Bucharest, 1937 = 100)',
   	values: { 1940: 152, 1941: 218, 1942: 321, 1943: 434, 1944: 651, 1945: 3852, 1946: 23700, 1947: 303568 },
   	replaces: [1941, 1941],
   	replaced: 'Replaces Clio Infra’s figure for 1941, so that 1940–47 follow one index.',
   	tier: (y) => (y < 1945 ? 'C' : 'D'),
   	scope: (y) => y === 1947
   		? 'Bucharest only. The average covers part of the year, in lei from before the August reform.'
   		: 'Bucharest only.'
   }
   ```
   The break at 1970 stays. Check that the `separate: [1921, 1941]` entry does not put Clio's 1941 back. That the 1947
   months come before the reform is my inference from their size.
3. **File:** the same, after the Hungarian `lon-syb-1931-32` entry · **Tier:** D to 1921, C for 1922–24 ·
   **Replaces:** HU 1924 (5.95478e-31, B), which becomes 4.57629e-31
   ```ts
   {
   	area: 'HU', source: 'nicb-1927', where: 'table 43, p. 207 (Benő Gál’s index, Budapest, July 1914 = 100)',
   	// Year averages derived in R-020 (data/derive-east-europe.py).
   	values: {
   		1914: 107.8, 1915: 159.4, 1916: 227.8, 1917: 351.1, 1918: 554.1, 1919: 1264, 1920: 3072,
   		1921: 4407, 1922: 13932, 1923: 221705, 1924: 1636329, 1925: 2000185
   	},
   	separate: [1914, 1925],
   	tier: (y) => (y < 1922 ? 'D' : 'C'),
   	scope: (y) => y < 1922
   		? 'Budapest only. Averaged from year-end figures; rents were frozen and many prices controlled.'
   		: 'Budapest only. Averaged from the monthly changes Botos gives for the same index; rents were held down.'
   }
   ```
   It must chain at 1925. `unexplainedMoves` may mark years D unless the inflation is a known episode (R-029).
   1914–18 serves no currency, as `X-AHK` uses Austria's prices; leaving those years out loses nothing today.
4. **Poland 1939:** `un-syb-1951`, table 155, p. 429, Warsaw: 1938 = 98, 1939 = 97, so 98.98 in the app's units · **Tier:** C ·
   **Note:** "Warsaw, part of the year." Poland's run before the war comes from `CLIO_PRICE_RUNS`, which is applied
   after `YEARBOOK_CPI`, so this needs a small change in the builder.
5. **Bulgaria 1948–79, if decision 2 is yes.** One entry with the `proposed_index` values for 1948–79 and 1980 =
   0.0222373; tier C for 1952–59 (`un-syb-1961`, p. 480), D for the rest (`csii-2023`, figure 2, p. 248).
   `CPI_BREAKS.BG` moves from 1980 to 1948, and:
   ```ts
   BG: {
   	at: 1948, years: [1947, 1948], ratio: 1.073,
   	note: 'From 1948 prices are read off a chart in a study of 2023, and are official prices. They could be out by a few per cent a year, and say little about goods that were scarce.'
   }
   ```
   The values are for the 25 to 1 link of change 7, so apply that first or with it. At 100 to 1, 1948–51 would have to be
   divided by four.
6. **Poland's bridge, if decision 3 is yes.** `CPI_JOINS.PL`: `at: 1945, years: [1938, 1945], ratio: 7597 / 98`.
   Note: "The UN's index for Warsaw has both sides of the war on one base. Its 1945 covers part of the year, and the
   Polish statistical office's free-market prices give 87 times 1938 where this gives 77.5."

7. **File:** `scripts/data/lineage.ts`, the `BGO → BGM` link · **Tier:** C, as for Poland 1950 · **Replaces:** 100, B (Wikipedia).
   Decided by the user, 2026-12-17.
   - Ratio 25, date 1952-05-12 unchanged. `csii-2023`, p. 249, table 1, row "Prices", column 1952: Z = 4·Y/100 (image-checked;
     rows "Wages" and "Rent" are the same).
   - Note: "Prices, wages and rents were converted at 25 old leva to 1 new (used here, so prices run on); people’s cash
     was exchanged at 100 to 1, and savings at 25 to 100." The cash rate is on p. 241: "For individuals’ cash, the ratio of 100:1 was used."
   - The excerpt the app already shows for `BGM` (`scripts/data/sources/histories.ts`) agrees: "Prices for goods were replaced
     at a rate of 25:1." It also gives 100 to 1 for the currency, so nothing there needs changing.
   - This can go in without changes 1 and 5, and whatever is decided about the chart. It needs the paper in `BOOKS` (`cite.ts`).

## Proposed golden tests

With the default method, `itc`. Check the tiers against the built data.

- `BGO` 1940 → `BGO` 1944: 1,000 leva → 3,104, within 0.5%, tier C or lower.
- `X-ROE` 1940 → `X-ROE` 1943: 1,000 lei → 2,855, within 0.5%.
- `X-HUK` 1924 → `X-HUK` 1925: 1,000 → 1,222, within 1%. The app's present figure gives 939.
- With change 7: the `BGO → BGM` link has ratio 25 and tier C.
- With change 5: `BGM` 1955 → `BGN` 2025: 1,000 → 894, within 1%, tier D or lower.
- With changes 1, 5 and 7: `BGO` 1947 → `BGN` 2025: 1,000 → 48, within 2%, tier D. It guards the 25 to 1 link and the index together.

## Quantitative impact

[Report, "Quantitative impact"](EAST-EUROPE-REPORT.md#quantitative-impact). 55 new years, 24 of them from the chart. Largest
change to an existing result: Hungary 1924, 30% more in today's money. These are computed by formula, not by the app.
The risk is that official prices in Bulgaria look firmer than they were.

## Decisions needed

1. **Settled 2026-12-17: 25 to 1** (change 7). The question was Bulgaria's 1952 link, 100 to 1 or 25 to 1. The app uses the prices' ratio for Poland (100:3) and Romania (20), but the
   cash ratio for Bulgaria. Prices and wages went at 25 to 1. The user chose 25, with the cash rate in
   the note. Results by prices are the same either way, if the index is scaled to match; sums carried through the link without an index change fourfold.
2. **Use figures read off the Bulgarian authors' chart?** The alternative is to keep 1948–51 and 1960–79 blank, and leave 1952–59
   unjoined. **Recommended:** ask the authors for the table first, and use the chart at D if they don't answer. The
   paper states no licence.
3. **Bridge Poland across the war?** Changes no result while the 1940 and 1945 links are informational, as the exchanges
   were capped per person. **Recommended:** add the join, and decide separately whether prices may cross those links.
4. **Botos's monthly changes** shape Hungary's averages for 1922–24, and his article states no licence. **Recommended:** use
   them as cited facts; only derived averages would ship.

## Documents to update

- `docs/research/data-backlog.md`, "No file found": replace these four with what is left, Romania 1948–69, Poland
  1940–44, and Bulgaria 1948–51 and 1960–79 in printed figures.
- `docs/research/m0-data-sources.md`: the new sources, and the chart-reading method if used.
- `docs/research/OUTREACH.md`: a request to the Bulgarian authors (decision 2).
- `docs/research/BACKLOG.md` and `INDEX.md`: for the coordinating session.

## Not checked

- The proposed entries against the builder, the tests or the app.
- The League's 1929 footnote to its Hungarian 1924 figure; the 1924 fault rests on the NICB table, not on it.
- The *International Labour Review* averages from the page image.
- Which prices Gál and the Bucharest index collected, official or market.
- nsi.bg, revistadestatistica.ro and insse.ro, which were down or refused the connection.

## Follow-up tasks

- Retail prices in Romania 1950–70 from a printed statistical yearbook.
- Food prices in the General Government 1941–44, from the Polish office's volume of 1971 (a library copy).
- `X-HUK` dollar rates for 1922–23: they rise 5.4 times where prices rise 15.9 times. Compare the Budapest and Zürich quotations.

## Review (filled in by Claude Code)

2026-12-17, coordinating session: sample checked, not integrated. Bulgaria 1941–47 matches the UN yearbook of 1948, p. 367 (page
image), and the derivation script reproduces the example results. The other sources weren't re-read. Decisions 2, 3 and 4 are open.

Integrated the same day in part: changes 1, 2, 4 and 7. Changes 3, 5 and 6 wait for the user’s decisions (4, 2 and 3). `BACKLOG.md` has the status.

2026-12-19, with the user's decisions (2: leave blank until the authors answer; 3 and 4: yes): changes 3 and 6 integrated. I re-read the NICB table (p. 207),
the UN's Warsaw figures (1948, p. 368; 1951, p. 429) on the page images and Botos's tables 6–9 in the text layer, and the script gives the same averages. Departures:
Hungary is two entries, so that 1922–24 cite Botos, and the app's rule for years when prices more than double makes those years D, not C.
Change 5 is dropped for 1948–52; the UN's figures already cover 1953–79.
