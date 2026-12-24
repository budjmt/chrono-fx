# R-133 · Coins and banknotes of currencies that have ended

Claude Code, 2026-12-24. Data: [lists.csv](lists.csv).

(a) The infobox fields now cover 170 ended currencies, not 151 (more have been added since). All 170 are decided in lists.csv:
**128 have a list, 42 a reason why not.**

- No list, 42: 19 share the infobox of a currency in use; 22 share that of another ended one, or a copy of it; the tūmān's (X-IRT) lists today's rial pieces.
  The four Yugoslav dinars of 1920–92 are among the 22: their infobox repeats the list of the dinar of 1994 (the text gives 10, 20 and 50 para for 1990, not 1 and 5).
- Years: from the first listed piece, or the currency's start if later, to its end. Where the text dates the pieces later than the currency, that year is used with a
  quote, all found in the cached article. Otherwise the years are **the currency's own, from the catalog: a default, not a dated finding**. The CSV's basis columns say which.
- The article dates none for four lists: the notes of X-AHG and X-OTL, and both of X-JPM. The page says "Formerly used".
- Pieces left out as never used, or another currency's: DDM's M200 and M500; X-XCD's coins; X-IDJ's coins; X-SVP's 50 đồng; X-PAP's prutot;
  X-ZWF's bond coins of 2014 (its own coins are given from the text); X-ARE's notes, which are X-ARC's.

(b) Change:
- New `scripts/data/sources/ended-coins-and-notes.ts`: the decision for each, with citations wired into `data:citations`.
- `denominations.ts`: `withEnded`; "10&nbsp;000" read as 10,000; more singulars; "2/6" no longer written "£2/6".
- `types.ts`: `DenominationGroup.years`. New `src/lib/format/denominations.ts`, with a test, and `CurrencyDetail.svelte` uses it.
- On the page: "Used 1959–1970: 5/–", "Rarely used, 1913–1966: £20…". An ended currency with no decision here (21 have lists from other infobox fields: ATS, DEM, FRF…)
  now says "Formerly used", where it looked in use.
- Effect: 190 → 302 currencies with lists; none in use changes; none is lost.

(c) Discrepancies left as the infobox has them, unsettled: SDD's SD 10,000 (the text stops at 5,000); X-AFR lacks the text's 10 rupees; X-BCD lacks its $100;
X-GHN's £1,000 is not in the text. BRN's 20 centavos was dropped, being absent from the text.
Everything here rests on Wikipedia, as R-127's lists mostly do; no issuer's page was checked. Two articles (Sudanese dinar, Equatorial Guinean ekwele) have no cached
extract, so `data:citations` will fetch them; their quotes were checked against the cached wikitext only.
Not studied: the coins of the 42, though some articles' text gives them (X-AOP, X-VNL, X-UAO, YUN), a possible later task.

(d) Questions: none that block.
