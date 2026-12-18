# R-110: The livre tournois 1350–1374 against dated florin prices in France (research report, 2026-12-17)

Follows [R-105](../R-105-florin-1324-1374/REPORT.md), finding 5, not repeated.
Researched by: Claude Code (Claude Opus 5.5). Baseline: `fcea39a6`.

Conventions: tiers as the app's. **Derived** marks arithmetic of mine, with the formula. Spufford (through MEMDB)
is used only to check. No proposed value rests on it. Its quotations are summarised here, not listed, because
MEMDB's terms forbid reuse; `data/compare-quotations.py` lists them from the cached copy.

**Integrated 2026-12-18** (the user's choice): the proposal below, as written.

## Headline findings

1. **The gap that opened R-110 was mostly a flaw in R-105's check.** That script read a quotation's year with
   `Number()`, so every quotation dated to the month or day ("1361.01.12") was dropped, and the "+47%" for the sous
   tournois in 1350–1374 rested on the few dated to the year alone. Fixed in
   `../R-105-florin-1324-1374/data/check-florin-lira.mts`, and its table rerun against the data before R-105
   (`5cc4e974^`). R-105's own conclusions hold, a little more firmly: the florin in pence for 1350–1374 goes from
   −15.2% to −0.2% (reported as −2.3%), in Florentine soldi from −15.3% to 0.0%, and in soldi for 1320–1336 from
   +17.6% to −0.2%.
2. **1361–1374 fits.** Compared quotation by quotation with Wailly's standard in force on the date (not the yearly
   average), Spufford's 18 quotations of the florin in sous tournois are a median 0.6% from the app since R-105,
   against 15.0% low before it. The app's livre is 38.7 g of silver from December 1360 (Wailly's pied 24, B) and the
   florin about 20 sous. The quotations run from 12⅔ (Beaune 1362) to 34 (Marseilles 1365); the Languedoc's run 16 to
   16½ and Toulouse's are mostly 20.
3. **The gold franc does not settle it.** The franc of 1360 was a livre, and English Wikipedia ("French franc",
   2026-12-17) gives 63 to the mark of fine gold, 3.885 g. Against Wailly's livre of 38.7 g that is a mint ratio of
   about 10.0 in France (**derived**, 38.7 / 3.885), below Florence's 10.8–11.3, and puts the florin at gold parity,
   18 sous (**derived**, 20 × 3.499 / 3.885). The market's quotations, at a median of 20, follow Florence's ratio
   rather than France's. Shaw's 12.0 for France in 1361 (p. 33, his table of the mark coined into livres) assumes a
   heavier livre (5 livres to the mark of silver, about 47–49 g) than Wailly's; with it the florin would be about
   16½ sous, 18% below the quotations' median. Wailly is kept.
4. **1348–1360 cannot be fitted by any yearly series.** The quotations (77) are a median 53% below the app since
   R-105 (31% before), but they hardly follow the coinage at all. Toulouse's quotations are mostly 20 to 25 sous while
   Wailly's livre goes from 11.6 g to 33.2 g; the Curia books 10½ sous in 1349 and 1355. On the same days in August
   1358 the florin is 20 sous at Toulouse, 40 at the Curia and 42 at Montauban, where the standard in force gives 68.
   Only Montauban's figures move with the mutations, months late and by much less. These are local moneys of account
   and accounting rates, not the price of the royal livre of the day, which is what Wailly's standards measure.
   No change to the values is proposed.
5. **The tiers start a few years late.** Wailly's standards are C from 1352 to 1360 ("the law ran ahead of the
   coins", `UNSETTLED` in `scripts/data/sources/wailly.ts`), but the mutations start in December 1348: Wailly has
   three standards in 1349, two in 1350 and six in 1351, and the livre falls from 42 g (1348) to 17 g (end of 1351).
   The quotations depart from the app from 1349 just as from 1352. 1340–1343 (three, three, one and two standards)
   fit the quotations (R-105's check: +7.9% for 1337–1349) and stay B.
6. **1375–1380 is outside the task.** Five quotations, a median 17% below the app (16⅔ sous at Dijon and in
   Burgundy, against about 19½), unchanged by R-105. Left as a note: there is no second source.

## Proposal

- `scripts/data/sources/wailly.ts`, `UNSETTLED`: `[1352, 1360]` becomes `[1349, 1360]`. The livre tournois's
  points for 1349, 1350 and 1351 go from B to C, with the C note ("standards changed often, or Wailly calculated
  them"). No value changes.
- A golden test: the livre at 1350 is C, at 1348 and 1361 B.

## Sources tried

- Schäfer, _Die Ausgaben der apostolischen Kammer unter Benedikt XII., Klemens VI. und Innocenz VI. (1335–1362)_
  (1914; Internet Archive `dieausgabendera00churgoog`, open), text downloaded to `.cache/research/R-110/`. Its
  preface (p. XII) refers to the history of exchange rates in vol. 2 (the 1911 volume, already used by R-077), and
  has no table of its own. Its accounts give conversions entry by entry. Not read further: Spufford's Curia
  quotations for these years come from the same accounts.
- Shaw (1895), p. 33: the mark of silver and of gold coined into livres, 1309–1475 (image-checked). Used in
  finding 3.
- English and French Wikipedia on the franc à cheval and the franc à pied (2026-12-17): the franc's 3.885 g
  (English) and 3.88 g at 24 carats (French). The franc à pied's weight is not given.

## Not done

- Wailly's own figure for the gros of December 1360 against Wikipedia's (84 to the mark, 15 deniers, which would
  give a livre of 44.7 g, **derived**, 16 × 2.79). The text layer of the scan is unreadable there, and the
  quotations of finding 2 favour Wailly's 38.7 g.
