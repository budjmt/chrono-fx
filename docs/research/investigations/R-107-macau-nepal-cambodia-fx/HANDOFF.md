# R-107 handoff: Macau 1936–49, Nepal before 1932, Cambodia 1974

| Field                 | Value                                                                                                                                                                  |
| --------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Task                  | R-107                                                                                                                                                                  |
| From                  | Claude Code (Claude Opus 5.5), as a research agent                                                                                                                     |
| Date                  | 2026-12-17                                                                                                                                                             |
| Checkout and baseline | `1dc25318e08e814bb7fdbe156ea898e642c76e68`, `history-793a2fcedad2`; the rates used are unchanged at `1be64a1e`. Other sessions' uncommitted files were present, untouched |
| Report                | [REPORT.md](REPORT.md)                                                                                                                                                 |

## Outcome

Two questions are answered and one is answered in part. **Cambodia:** 391.125 averages January to August only; weighted by days, 1974 is
689.2. **Macau:** the rate in use was par with the Hong Kong dollar, not the escudo rate; what the decree of 1949 said was
not found in a primary text. **Nepal:** 1.28 for 1926–32; for 1878–1925 sources conflict and the user must choose. Suggested status: `handed-off`.

## Acceptance criteria

| Criterion                                     | Met?   | Evidence                                                                                                                            |
| --------------------------------------------- | ------ | ----------------------------------------------------------------------------------------------------------------------------------- |
| S1 excerpt, locator, licence, unit, direction | yes    | [data/inputs.csv](data/inputs.csv); licences not stated by Liganda, Chan, Ding and AMCM are marked so                               |
| S2 comparison, independent check, impact      | partly | REPORT "Comparison", "Cross-checks". Macau is checked in 3 of 10 years. Nepal 1878–1925 has no dated check that agrees with 1.28       |
| S3 tier and reason                            | yes    | REPORT "Main tables"                                                                                                                |
| S4 what was not found                         | yes    | REPORT "Gaps", "Searched without result"                                                                                            |
| S5 figures, report, handoff                   | yes    | This folder; [data/derive.py](data/derive.py) recomputes the figures                                                                 |
| 1974 weighted by the dates of each change     | yes    | [data/cambodia-1974.csv](data/cambodia-1974.csv)                                                                                    |

## Proposed changes

None of these entries has been built or run through `pnpm data:citations`.

1. **File:** `scripts/data/cite.ts` · **`BOOKS`**, new entry. Copy the PDF to `.cache/books/` first. It has no page numbers, so pages are the PDF's.

   ```ts
   'us-treasury-rates-1974': {
   	citation:
   		'US Department of the Treasury, Bureau of Government Financial Operations, Treasury Reporting Rates of Exchange, 1974 lists and amendments (pages of the PDF)',
   	url: 'https://www.govinfo.gov/content/pkg/GOVPUB-T63_100-953ef7e79a66697c1c6e99309a5d200c/pdf/GOVPUB-T63_100-953ef7e79a66697c1c6e99309a5d200c.pdf',
   	file: '.cache/books/us-treasury-rates-1974.pdf',
   	offset: 0
   },
   ```

2. **File:** `scripts/data/curation.ts` · **`FX_EXCLUDE`**, new entry, so that the part-year averages go.

   ```ts
   {
   	id: 'X-KHL',
   	years: [1974, 1974],
   	source: '*',
   	why: '391.125 is the mean of January to August (five months at 375, three at 418). The sources have no month after the change of 18 September 1974.'
   },
   ```

3. **File:** `scripts/data/curation.ts` · **`FX_PEGS`**, new entry · **Tier:** C · **Replaces:** 391.125 (A) · **Evidence:** REPORT "Cambodia, 1974".

   ```ts
   {
   	id: 'X-KHL',
   	to: 'USD',
   	ratio: 689.2,
   	years: [1974, 1974],
   	tier: 'C',
   	note: 'Derived: an average weighted by days. The official rate was 375, then 418 from June. From 18 September the riel had a market rate: 1,100, then the US Treasury’s 1,280 for October, 1,475 for November and 1,650 for December.',
   	cite: book('us-treasury-rates-1974', 19, [
   		'for November and December transactions',
   		'Khmer Republic - Cambodian riels 1,475.'
   	])
   },
   ```

4. **File:** `scripts/data/curation.ts` · **`FX_PEGS`**, two new entries, the same but for the years: `[1936, 1941]` and `[1946, 1949]` · **Tier:** C ·
   **Replaces:** 4.031–5.011 and 4.489–4.686 (C) · **Evidence:** REPORT "Macau, 1936–49".

   ```ts
   {
   	id: 'MOP',
   	to: 'HKD',
   	ratio: 1,
   	years: [1936, 1941],
   	tier: 'C',
   	note: 'The open-market rate, par with the Hong Kong dollar. The official rate against the Portuguese escudo was used for few transactions. The UN’s trade values imply nearly the same: 3.27 patacas to the dollar in 1937, 3.34 in 1938 and 3.96 in 1948.',
   	cite: read(
   		'Chan, S. S. (2000). The Macau Economy. University of Macau Press, ch. 4',
   		'https://www.macaudata.mo/macaubook/book219/html/03301.htm',
   		'the exchange rate stability between the pataca and the Hong Kong dollar in the open market remained intact'
   	)
   },
   ```

   For 1946–49, cite the same page with "in practice maintained a stable exchange rate relationship with the Hong Kong dollar".

5. **File:** `scripts/data/curation.ts` · **`FX_PEGS`**, the existing `MOP` to `PTE` entry at `1 / 5.5`: change `years` to `[1942, 1945]` and `tier` to `'D'` ·
   **Replaces:** the same values at C. Suggested note: "The official rate, 5.50 Portuguese escudos. Macau’s monetary authority has 5
   until 1946. The market’s link with the Hong Kong dollar was broken during the occupation of Hong Kong, so the rate in use isn’t known."

6. **File:** `scripts/data/curation.ts` · **`FX_PEGS`**, new entry · **Tier:** C · **Replaces:** nothing (gives 4.85585) · **Evidence:** REPORT "Nepal".

   ```ts
   {
   	id: 'NPR',
   	to: 'INR',
   	ratio: 1.28,
   	years: [1932, 1932],
   	tier: 'C',
   	note: 'Derived from the market rate against the Indian rupee, an annual average among money changers.',
   	cite: book('nrb-wp-3', 12, ['Data are obtained from Pant (1964) for 1926 - 1959.', '1932 1.28'])
   },
   ```

7. **File:** `scripts/data/curation.ts` · **`FX_PEGS`**, the `X-NPM` entry: end it at 1877, and add one at `ratio: 2.56` for `[1878, 1931]` · **Tier:** C ·
   **Replaces:** 2.4. This is decision 2 below; if the user keeps 1.20 before 1926, use `[1926, 1931]` and end the old entry at 1925.

   ```ts
   {
   	id: 'X-NPM',
   	to: 'INR',
   	ratio: 2.56,
   	years: [1878, 1931],
   	tier: 'C',
   	note: 'Derived from 128 Nepalese rupees of two mohars to 100 Indian rupees, fixed in 1877 and held to 1932, says Nepal’s central bank; its table has 1.28 for each year from 1926. Landon (1928) puts the exchange at around 124, and the mint par at 120½.',
   	cite: book('nrb-wp-3', 2, 'at 128 NC for 100 IC')
   },
   ```

## Proposed golden tests

```ts
it('the pataca at par with the Hong Kong dollar, 1936–41 and 1946–49', () => {
	for (const y of [1937, 1948]) {
		const r = run(1, 'MOP', y, 'HKD', y);
		near(amount(r), 1, 0.001);
		expect(r).toMatchObject({ tier: 'C' });
	}
	near(rate('MOP', 1937).value, 20.3 / 6.2, 0.02); // the UN's trade values, 3.274
	expect(rate('MOP', 1943).tier).toBe('D');
});

it('the riel of 1974 over the whole year', () => {
	near(rate('X-KHL', 1974).value, 689.2, 1e-4);
	expect(rate('X-KHL', 1974).tier).toBe('C');
});

it('the Nepalese rupee at 1.28 to the Indian rupee to 1932', () => {
	near(amount(run(1, 'INR', 1932, 'NPR', 1932)), 1.28, 1e-4);
	near(amount(run(1, 'INR', 1928, 'X-NPM', 1928)), 2.56, 1e-4);
	near(amount(run(1, 'INR', 1870, 'X-NPM', 1870)), 2.4, 1e-4);
});
```

`rate` is the helper beside the test "Macau, the two Vietnams and Mongolia"; put the first two tests there.

The test "Nepal’s mohar by its silver to 1834, then 2.4 to the Indian rupee" checks 1900 at 2.4. With change 7 that becomes 2.56.

## Quantitative impact

REPORT "Quantitative impact". The largest change is Cambodia in 1974, +76.2%. Macau's values fall by 7.1–21.8% in ten years. Nepal's mohar rises by
6.7%. One year is added. The main risk is losing Macau 1942–45 if change 5 drops the entry instead of shortening it.

## Decisions needed

**Settled 2026-12-17:** the user took all three recommendations ("go with your recommendations").

1. **Macau: the market rate or the official one?** Recommended: the market rate (changes 4 and 5). It is what trade and people used, and the UN's
   values agree. The other choice keeps 5.5 escudos for 1936–49. It should then fall to 5 from 19 September 1949, which makes 1949 about 4.87 (derived).
2. **Nepal, 1878–1925: 1.28 or 1.20?** This reopens the decision of 2026-12-17 under R-024, made against Wikipedia's 1.28 alone. Recommended: 1.28 from 1878, on
   the central bank's statement and its table from 1926. The other choice keeps 1.20 to 1925 and changes only 1926–31. In its favour, Landon
   has about 1.24 in 1928, and the bank's statement rests on a book not read here.
3. **Cambodia: accept an average that joins official and market rates?** Recommended: yes, at C. The other choice is to leave 1974 empty.

## Documents to update

- `docs/research/BACKLOG.md`: R-107's status, and R-024's line on the mohar if decision 2 changes it.
- `docs/research/INDEX.md`: a row for this folder.
- `docs/research/data-backlog.md`: the line "Cited fixed rates: the Andorran peseta, the pataca 1936–49, …".
- `docs/research/m0-data-sources.md`: a dated pass, with the Treasury's reporting rates as a new source.

## Not checked

- The decrees on the pataca, and Hamal (1994) and Pant (1964), were not seen.
- The League's trade yearbooks for 1937 and 1938 sit behind a bot check. The user could download them by hand (REPORT "Unverified leads").
- No builder, citation check or test was run on these proposals.

## Follow-up tasks

- **Other part-year averages in the BIS and IMF exchange rates:** look for years whose monthly series stops or has gaps while the annual average is
  still given. Cambodia 1974 is one. [R-109](../../BACKLOG.md#r-109) covers the same fault in prices, not in exchange rates.
- **Macau's retail prices, 1940–49:** Portugal's colonial yearbook for 1949 has an index on 1939 = 100 (table 78, p. 117). It was seen, not transcribed.
- **The US Treasury's reporting rates** as a check on other official rates of the 1970s.

## Review (filled in by Claude Code)

2026-12-17: integrated by Claude Code, the same session that did the research (commit `R-107: …`), with changes 1–7 as proposed,
and one the handoff had missed: `NPR: { validFrom: 1932 }` in `VALIDITY_FIXES`, without which 1932 could not be used.
So the evidence has had no independent review. The "Not checked" line on builders and tests applied before integration.
