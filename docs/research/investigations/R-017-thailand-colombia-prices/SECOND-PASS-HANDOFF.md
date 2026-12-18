# R-017 handoff, second pass: prices in Thailand 1938–59 and Colombia 1931–37

| Field | Value |
| --- | --- |
| Task | R-017 |
| From | Claude Code (Opus 5.5), as a research agent |
| Date | 2026-12-17 |
| Checkout and baseline | `1dc25318`, `history-793a2fcedad2`; no local data changes. Both countries’ prices are the same at `80e4821d` (`history-07f7776f888b`) |
| Report | [SECOND-PASS-REPORT.md](SECOND-PASS-REPORT.md) |

## Outcome

Answered, with decisions left for the user. Colombia's 1932 join is right to within 0.02 points, but Clio's figures for
1933–36 are not supported and a food index can replace them. Thailand's 1942 is found (177 on 1938/39 = 100), and one
Bangkok index can carry prices from 1938 to 1960 without a break.

## Acceptance criteria

| Criterion | Met? | Evidence |
| --- | --- | --- |
| S1 excerpt, locator, URL and licence | partly | Report, "Sources found" and the tables; four licences are not verified |
| S2 comparison with the app | yes | Report, "Quantitative impact"; `data/second-pass-proposed.csv` |
| S3 tier and reason | yes | Report, "Proposed tier" sections |
| S4 gaps and attempts | yes | Report, "Unverified leads", "Gaps", "Searched without result" |
| S5 files | yes | This file, the report and `data/second-pass-*.csv` |

## Proposed changes

All entries go in `YEARBOOK_CPI`, `scripts/data/sources/un-yearbooks.ts`, and use the existing `chain: 'end'`. Order matters. New
source ids also need adding to the `YearbookCpi['source']` union there, to `SOURCES` in `scripts/data/sources/index.ts`,
and to `SHORT` in `scripts/data/build-history.ts`.

1. **Colombia 1932–36.** Place after the League's CO entry for 1923–31. Tier C. Replaces Clio (D in 1932, C after).

   ```ts
   {
   	area: 'CO',
   	source: 'banrep-revista',
   	where: 'nos. 98 (p. 440) and 110 (p. 451), and 1939, p. 307 (15 foods, 16 towns, 1923 = 100)',
   	values: { 1931: 70, 1932: 57, 1933: 58, 1934: 81, 1935: 84, 1936: 90, 1937: 91 },
   	replaces: [1932, 1936],
   	chain: 'end',
   	replaced:
   		'Replaces Clio Infra’s figures, which show prices rising 38% in 1933, where this index and the Contraloría’s for Bogotá rise 2%.',
   	tier: () => 'C',
   	scope: () => 'The index covers food only: 15 foods in 16 towns, unweighted.'
   }
   ```

2. **Delete `CPI_JOINS.CO`** in the same file. The entry above now links 1931 to 1932. Kept, it would scale the early years a second time.
3. **Colombia 1924–31, same file, League entry.** Add the scope "The index appears to cover food only, in 16 towns." and correct the comment that calls it a cost of living. Consider tier C, to match item 1.
4. **Thailand 1953–59.** First of three TH entries. Tier B. Source `un-syb-1961`, already in the app; widen its page range in `SOURCES` to include p. 485.

   ```ts
   {
   	area: 'TH',
   	source: 'un-syb-1961',
   	where: 'table 162, p. 485 (consumer prices, Bangkok, all items, 1953 = 100)',
   	values: { 1952: 90, 1953: 100, 1954: 100, 1955: 105, 1956: 111, 1957: 118, 1958: 124, 1959: 119, 1960: 118 },
   	replaces: [1953, 1959],
   	chain: 'end',
   	replaced: 'Replaces Clio Infra’s figures, which fall 7% in 1954 and are blank for 1957.',
   	tier: () => 'B',
   	scope: () => 'The index covers clerical workers and civil servants in Bangkok only.'
   }
   ```

5. **Thailand 1948–52.** Second. Tier B. The values are yearly means of the printed months (**derived**).

   ```ts
   {
   	area: 'TH',
   	source: 'th-syb-1945-55',
   	where: 'vol. 2, chapter XIV, table 3, p. 502 (cost of living, Bangkok, 1948 = 100, mean of the months)',
   	values: { 1948: 100, 1949: 96.1667, 1950: 99, 1951: 110.1667, 1952: 121.1667, 1953: 134.75 },
   	replaces: [1948, 1952],
   	chain: 'end',
   	replaced: 'Replaces Clio Infra’s figures.',
   	tier: () => 'B',
   	scope: () => 'The index covers low-salaried workers in Bangkok only.'
   }
   ```

6. **Thailand 1938–47.** Third. C, but D for 1939 and 1943 and B for 1946–47.

   ```ts
   {
   	area: 'TH',
   	source: 'ibrd-thailand-1950',
   	where: 'p. 15 (cost of living, Bangkok, April 1938 to March 1939 = 100)',
   	values: {
   		1938: 100, 1939: 100, 1940: 113, 1941: 131, 1942: 177, 1943: 225,
   		1944: 470, 1945: 902, 1946: 1070, 1947: 1250, 1948: 1250
   	},
   	replaces: [1938, 1947],
   	chain: 'end',
   	replaced: 'Replaces Clio Infra’s figures, which show prices rising 18% in 1945, where this index rises 92%.',
   	tier: (y) => (y === 1939 || y === 1943 ? 'D' : y < 1946 ? 'C' : 'B'),
   	scope: (y) =>
   		[
   			'The index covers Bangkok only, and may understate wartime prices.',
   			y === 1939 && 'The figure is the UN’s, a whole number the same as 1938’s.',
   			y === 1942 && 'The figure is from Ingram, printed by Huff (2020), p. 344; the UN yearbooks agree.',
   			y === 1943 && 'Estimated from the UN yearbooks’ whole numbers (218–228). Ingram gives 265.'
   		]
   			.filter(Boolean)
   			.join(' ')
   }
   ```

   1939, 1942 and 1943 are not in the IBRD report, so their notes must name the real source, as above. Cite HUFF2020 and UN 1952 and 1958 in the source entry too.

7. **`CLIO_PRICE_RUNS`, `scripts/data/curation.ts`:** change `{ economy: 'TH', years: [1902, 1941] }` to
   `{ economy: 'TH', years: [1902, 1937], joined: true, why: 'These years follow the prices of rice and cloth only.' }`. This is required with item 6: left at 1941, the run overlaps the new entry and the build throws. Without `joined` the run stays apart, with a break at 1938.

## Proposed golden tests

With `run(...)` as in `src/lib/domain/golden.test.ts`, each to 0.1%:

| Call | Expected | Tier |
| --- | --- | --- |
| `run(100, 'COP', 1931, 'COP', 1932, 'itc')` | 81.4286 | C |
| `run(100, 'COP', 1932, 'COP', 1933, 'itc')` | 101.754 | C |
| `run(100, 'COP', 1931, 'COP', 1937, 'itc')` | 130.000 | C |
| `run(100, 'THB', 1941, 'THB', 1942, 'itc')` | 135.115 | C |
| `run(100, 'THB', 1944, 'THB', 1945, 'itc')` | 191.915 | C |
| `run(100, 'THB', 1948, 'THB', 2025, 'itc')` | 1905.98 | B |

Line 59 of that file expects THB 1930 → SAR 2020 to fail by every method. If the early run is joined, the method that
inflates in baht may succeed, so that test will need another example.

## Quantitative impact

See the report. The largest changes are COP 1932→33 (−26.5%), THB 1944→45 (+62.7%) and, for Colombia, −13.4% on every conversion
by prices from 1932 or earlier to 1937 or later. One year is newly covered, Thailand 1942. The builder itself was not run.

## Decisions needed

1. **Replace Clio with a food index for Colombia 1932–36?** I recommend yes, at C. The alternative is to keep the 2026-12-10 join, which is sound for 1932 but leaves the unsupported 38% rise in 1933.
2. **Thailand 1943: about 225 (UN) or 265 (Ingram)?** I recommend 225 at D, with both in the note: two official yearbooks agree on it. The contract foods lean towards 265. Only conversions to or from 1943 change.
3. **Join Thailand's 1902–37 proxy at 1938, or leave a break?** I recommend joining it. It agrees with 18 foods within 14% over 1915–38 and 1931–38. It is still rice and cloth only, and the join gives those years conversions to today.
4. **Licences.** The terms of the Revista, the IBRD report and the Thai yearbooks are not verified. Only single figures are used. If the last two are refused, the UN yearbooks cover the same index in whole numbers.

## Documents to update

- `docs/research/data-backlog.md` §2: both rows. Thailand's says the UN figures are too coarse to chain and that nothing covers 1940–41; UN 1952 and the IBRD do.
- `docs/research/m0-data-sources.md`: the bullet "Colombia 1924–31 prices" (food only; 1932–36 now covered) and "Not in the yearbooks: a Siam cost-of-living series", which is true of the League's yearbooks only.
- The comment on the League's CO entry in `un-yearbooks.ts`, which says nothing covers 1932–36.

## Not checked

- Ingram p. 164 and the Bank of Thailand's report for 1945. A library copy of either would settle 1943.
- The Uniandes paper CEDE 2008-25, behind a bot check. To download by hand: `https://repositorio.uniandes.edu.co/bitstream/handle/1992/8084/dcede2008-25.pdf`.
- The full build, `pnpm data:validate` and the interface.

## Follow-up tasks

- Read Ingram (1955), p. 164, and settle Thailand 1939 and 1943.
- Check whether Clio Infra's Colombian figures for 1933–36 are dated a year early: its 38% rise in 1933 matches the 1934 rise in both indices.

## Review (filled in by Claude Code)

**2026-12-18: accepted and integrated in full,** with the user's yes to all four decisions. Two differences from the proposal: 1944 is D by the
app's own rule (prices more than doubled), so 1944 to 1945 is D; and the golden test on line 59 now uses the Cuban peso.
