# R-105: Gold against silver 1324–1374, and the Florentine lira c. 1320 (research report, 2026-12-17)

Follows [R-077's florin report](../R-077-spufford-check/FLORIN-REPORT.md), not repeated.
Researched by: Claude Code (Claude Opus 5.5). Baseline: `a29b4c0f`.

Conventions: tiers as the app's. **Derived** marks arithmetic of mine, with the formula. "Image-checked" means read
from the page image. Downloads: `.cache/research/R-105/`. Spufford (through MEMDB) is used only to check. No proposed
value rests on it.

**Integrated 2026-12-17** (the user's choice: Zanetti's figures for both the ratio and the lira). As built, the
lira's years between Zanetti's points are joined by the build (the series' reach is now 20), so 1334–1336 runs from
1333's 16.39 g to Malanima's 14.4 g of 1337 rather than holding at 1333's figure as the check script assumed. The
livre tournois went to [R-110](../../BACKLOG.md#r-110).

**Corrected 2026-12-17 (R-110):** the check script dropped every Spufford quotation dated to the month or day
(`Number("1361.01.12")` is not a number). Fixed and rerun against the data before R-105; `data/effect-of-proposal.csv`
is the rerun. The conclusions hold: the florin in pence for 1350–1374 goes from −15.2% to −0.2% (reported below as
−2.3%), in soldi from −15.3% to 0.0% and, for 1320–1336, from +17.6% to −0.2%. Finding 5's figures for the livre
tournois are superseded by [R-110's report](../R-110-livre-tournois-1350-1374/REPORT.md).

## Headline findings

1. **Cipolla's ratio of 9.4 for 1350–1374 is too low.** Zanetti's table of the florin's value in soldi di piccioli
   (1775, I, pp. 289–291, image-checked) has 68 in 1352 and 1353, 69 in 1355 and 68¼ in 1370. Orsini (1760) has 68 in
   1352 and 1355 from Matteo Villani and a provision of 21 July 1355. At the app's own lira (Malanima, 11.5 g in the
   1350s, 11.1 g in the 1370s) that is a ratio of 11.17 to 11.34, and 10.83 in 1370 (**derived**). The app's 9.4 gives
   57 soldi. Shaw's ratios agree with the higher figure: Florence 10.91 (1347) and 10.77 (1375), Milan 10.59 (1350),
   England 11.15 (1353).
2. **The lira's silver for 1320–1336 is too low, not the ratio.** Zanetti has the florin at 65 7/12 soldi in 1322,
   66 1/12 and 66 11/12 in 1327, 60 in 1331 and 61 and 62 in 1333. At the ratios the app already has (13.75 to 14.4,
   which fit sterling within 1% in 1332 and Venice's 24 grossi), the lira held 14.5 to 16.8 g (**derived**), where
   Malanima has 12.8 g (1320–1329) and 14.4 g (1330–1339). The app now gives the florin at 70 to 79 soldi.
3. **The method checks out where Malanima is sound.** Zanetti's 63¼ soldi of 1319 gives 15.9 g, against Malanima's
   16.2 g; his 62 of 1337, 14.45 g against 14.4 g. Shaw's grossi give about 19.0 g (1305), 15.6 g (1314), 12.1 g
   (1345) and 11.7 g (1347) (**derived**, at a Florentine grain of 0.0491 g), against Malanima's 19.0, 16.2, 12.2 and
   12.2. The billon picciolo of 1325 gives 12.6 g as coined, Malanima's figure, but only 444 of the 540 pieces struck
   from a mark were paid out: the money passed above its metal, and the florin's price measures the lira as it passed.
4. **Shaw's p. 308 misreads Zanetti for 1324 and 1328.** Shaw prints 60 soldi in 1324 and 66s 1d in 1328. Zanetti's
   table has no value for 1324; 66s 1d is his 1327 and 60 his 1331. Shaw is not used for these years.
5. **The livre tournois gets worse, for reasons of its own.** In 1350–1360 France changed its coinage month by month,
   and Spufford has eight scattered quotations. They differ from the app's yearly figures by up to fourfold either way.
   In 1361–1374 there are two (16 and 21⅔ sous); the proposal moves one closer and the other further away. A separate
   question (finding 6 of R-077 said the same).
6. **1337–1349 stays.** Zanetti's and Villani's 62 soldi (1337), 65 (1343) and 62 (1345) give 12.8, 11.3 and 10.8 at
   Malanima's lira, which is Cipolla's 12.8, 11.4 and 11.0. The sterling gap there (−17%) is R-077's English
   overvaluation of the florin.

## The documents behind Zanetti's values

His notes (pp. 330–336; PDF pages 364–370), read from the scan's text layer (not yet checked against the images):

- **1322 (note 209):** a payment by the commune of "lire 5768., soldi uno, e dan. 1. Floren. Parv., che se ne pagarono
  in Fiorini 1759. d'Oro, a lire 3., soldi 5., e dan. 7. il Fiorino" (from Borghini's notes on the Riformagioni).
- **1351 (note 221):** "Il Fiorin d'Oro è valutato lire tre, soldi otto, e danari nove" (68¾ soldi), in a Balìa.
- **1380 (note 232):** Stefani's chronicle says the florin "bene 30. anni era stato da lire 3. soldi 5. o in quel
  torno", about 65 soldi for some thirty years, and had risen in the last seven to 75, then 72. At Malanima's lira,
  65 soldi is a ratio of 10.7 (**derived**): a little below Zanetti's yearly figures, far above 9.4.

## Proposal

The florin's value in soldi is the ordinary florin's (Zanetti's column II, "Fiorini vecchj, o stretti"), not the
sealed florin's.

| What | Years | Value | Tier | Source |
| ---- | ----- | ----- | ---- | ------ |
| Ratio | 1352, 1353 | 11.17 (68 soldi × 11.5 g ÷ 20 ÷ 3.499 g) | C | Zanetti p. 290, "3. 8. — 816"; Orsini p. xxv (Matteo Villani III 52) |
| Ratio | 1355 | 11.34 (69 soldi) | C | Zanetti p. 290, "3. 9. — 822"; Orsini p. xxv has 68 (the provision of 21 July) |
| Ratio | 1370 | 10.83 (68¼ soldi, 11.1 g) | C | Zanetti p. 290, "3. 8. 3 821" |
| Ratio | 1356–1369, 1371–1374 | joined, to Cipolla's 10.7 of 1375 | E | |
| Lira | 1322 | 15.37 g (20 × 3.499 × 14.4 ÷ 65 7/12) | C | Zanetti p. 290, "3. 5. 7 787" |
| Lira | 1327 | 14.47 g (13.75, 66½ soldi, the mean of his two) | C | Zanetti p. 290, "3. 6. 1 793" and "3. 6. 11 804" |
| Lira | 1331 | 16.80 g (14.4, 60 soldi) | C | Zanetti p. 290, "3. — — 720"; Orsini p. xxiv (Giovanni Villani X 196) |
| Lira | 1333 | 16.39 g (14.4, 61½ soldi) | C | Zanetti p. 290, "3. 1. — 732" and "3. 2. — 744"; Orsini p. xxiv (Borghini, 61) |
| Lira | other years, 1320–1336 | joined; from Malanima's 16.2 g of 1319, held at 1333's after it | E | |

The page images are the evidence: the scan's text layer garbles the table. Quotes would be checked by OCR of pp.
290–291, or the anchors cite the page with a short label if the OCR cannot read the columns.

## Effect

Median gap, app against Spufford, for years with quotations (check only). Run in memory with
[data/check-florin-lira.mts](data/check-florin-lira.mts); every year in
[data/effect-of-proposal.csv](data/effect-of-proposal.csv) (the Spufford column is blank where he has no quotation).

| Pair and years | Years | Now | Ratio only | Lira only | Both |
| -------------- | ----- | --- | ---------- | --------- | ---- |
| Pence, 1350–1374 | 6 | −15.2% | −2.3% | −15.2% | −2.3% |
| Soldi, 1350–1374 | 16 | −15.6% | 0.0% | −15.6% | 0.0% |
| Sous tournois, 1350–1374 | 8 | +23.6% | +46.9% | +23.6% | +46.9% |
| Soldi, 1320–1336 | 17 | +17.6% | +17.6% | −0.2% | −0.2% |
| Pence, 1320–1336 | 14 | −5.3% | same | same | same |
| Soldi and pence, 1337–1349 | | −0.1%, −16.8% | same | same | same |

Spufford's Florentine quotations may rest partly on Zanetti, so the soldi rows are not a fully independent check. The
pence rows are.

- **The ratio is shared** (R-077): every gold currency moves against every silver one, and against wheat and days of
  work, by up to +21% in 1350–1374 (11.34 ÷ 9.4).
- **The lira change moves only the lira**: amounts in Florentine lire in 1320–1336 are worth 13–31% more silver.

## Sources

| Key | Source | Licence | Use | URL |
| --- | ------ | ------- | --- | --- |
| Zanetti | G. A. Zanetti, _Nuova raccolta delle monete e zecche d'Italia_, I (Bologna, 1775), pp. 269–270, 289–291 | Public domain | Shippable | <https://archive.org/details/nuovaraccoltadel01zane> |
| Orsini | I. Orsini, _Storia delle monete della repubblica fiorentina_ (Florence, 1760), pp. xxiv–xxv | Public domain | Shippable | <https://archive.org/details/storiadelrepub00orsi> |
| Shaw | W. A. Shaw, _The History of Currency_ (1895), pp. 40, 306–309 | Public domain | Shippable; held as `shaw-1895` | see `cite.ts` |
| Spufford | P. Spufford, _Handbook of Medieval Exchange_ (1986), through MEMDB | MEMDB's terms forbid reuse | Check only | see R-077 |

## Leads not followed

- Cipolla, _The Monetary Policy of Fourteenth-Century Florence_ (1982), the origin of the 9.4: on the Internet Archive
  as a borrow-only item (<https://archive.org/details/monetarypolicyof00cipo>). It would say how he reached 9.4, perhaps
  from the grossi's silver rather than the florin's price in soldi.
- Cipolla's figure may come from a different measure (the grossi's silver); his book would say.
- Italian Wikipedia ("Fiorino d'oro", "Sistema monetario della Repubblica di Firenze"): no dated values for 1320–1380.
- UC Press's open e-books: Cipolla's book is not among them.

## Gaps

- No dated florin price in soldi for 1356–1369 or 1371–1374 apart from Spufford's.
- The livre tournois in 1350–1374 (finding 4): would need its own task.
