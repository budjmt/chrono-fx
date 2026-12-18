# R-077: The florin in sterling, 1290–1350 (research report, 2026-12-17)

For ChronoFX, the open part of task R-077 in `BACKLOG.md`. Builds on [REPORT.md](REPORT.md) (the check against
Spufford) and on [R-053](../R-053-florin-sterling-1300/REPORT.md), not repeated.
Researched by: Claude Code (Claude Opus 5.5) as a research agent.

Conventions: tiers as the app's. **Derived** marks arithmetic of mine, with the formula. "Image-checked" means read
from the page image. Baseline: `1aac62f5`, `history-b6709f643017`. Downloads: `.cache/research/R-077/`.
Spufford (through MEMDB) is used only to check. No proposed value rests on it.

## Headline findings

1. **The main cause in 1294–1323 is the gold:silver ratio, not England's coin.** The app holds Florence's ratio flat
   at 10.80 for 1302–1323, then jumps to 13.75 in 1324. English records put the florin at 34 to 37½ pence in
   1307–1314, which is a ratio of 12.9 to 14.3 (**derived**).
2. **There are citable, public-domain sources.** The best is the king's own account of Clement V's loan of March
   1314: 160,000 florins, "each florin of the value of 3s. 1½d. sterling", for £25,000. The sum works out exactly.
   The app gives 28.4 pence for that year, 24% low.
3. **The higher ratio is not only English.** Papal accounts put the florin at 24 Venetian grossi in 1309, 1317 and
   1321–23, a ratio of 14.4 (**derived**). The app's 10.80 would give 18, Venice's rate of 1284.
4. **Proposal (revised the same day):** replace Florence's held ratios for 1291–1323 with 11.42 (1292, England), 13.48
   (1302, gros tournois), 14.40 (1309, Venice), 14.27 (1314, England) and 14.40 (1317 and 1321–1323, Venice). Other
   years are joined, at tier E. The median gap to Spufford for 1285–1323 narrows from −27.7% to −4.5% in sterling, and
   from −9.9% to +1.1% in livres tournois.
5. **1324–1336 needs no change.** The app is 9% low against Spufford, and within 0.4% of the papal camera's 38 pence
   of 1332–33. Wear and bill charges are possible causes of the rest.
6. **1337–1349 stays about 19% low, for another reason.** Papal transfers give 36 to 40 pence in 1338–39, while gold
   had fallen in Florence. Scholarship says the florin was overvalued in England then. A change to the world ratio would
   be wrong here. The same goes for 1351–1374: England's own ratio closes the sterling gap but makes the livre worse.

## How the app reaches its figure

Pence per florin = 3.499 g × ratio ÷ the penny's silver. Each input comes from the anchors in `history.json`
(`fx.X-XFF`, `fx.XAU`, `fx.GBP`). Both the ordinary and the metal method use them.

| Year | Florin, g gold | Ratio (Cipolla, Florence) | Penny, g silver (Allen) | App, pence | Dated source, pence | App against source |
| ---- | -------------- | ------------------------- | ----------------------- | ---------- | ------------------- | ----------------- |
| 1292 | 3.499          | 10.60                     | 1.332                   | 27.9       | 30                  | −7.1%             |
| 1307 | 3.499          | 10.80                     | 1.332                   | 28.4       | 34                  | −16.5%            |
| 1314 | 3.499          | 10.80                     | 1.332                   | 28.4       | 37.5                | −24.3%            |
| 1325 | 3.499          | 13.75                     | 1.332                   | 36.1       | 40.5                | −10.8%            |
| 1332 | 3.499          | 14.40                     | 1.332                   | 37.8       | 38                  | −0.4%             |
| 1338 | 3.499          | 12.80                     | 1.332                   | 33.6       | 40                  | −15.9%            |
| 1344 | 3.499          | 11.40                     | 1.219                   | 32.7       | 36                  | −9.1%             |

## What each input could explain

In 1314 the app's figure must rise by 32.1% to reach 37½ pence. All effects are **derived**.

| Input | Effect on the app's figure | Verdict |
| ----- | -------------------------- | ------- |
| Gold:silver ratio | +27% at Florence's own 1324 ratio (13.75 ÷ 10.80); +32% at 14.27 | The main cause |
| Mint weight and fineness of the penny | +1% with Shaw's 22 grains (p. 44) for the app's 22.2; −1.3% with Wikipedia's 1.349 g | Negligible |
| Wear | Up to +2.6%. The rule recited by Ruding (p. 199) still accepted pennies "much worn, which should fail only of six pennies in the twenty shillings" (2.5%) | Small. Clipped coin was worse, but no average weight was found |
| Weight of real florins | −2%. In 1292, 272 florins weighed 4 marks and 204 weighed 3: 68 to the mark, 3.43 g at a Tower mark of 233.3 g | Widens the gap slightly |
| Crockards and pollards | Only about 1299–1300. Rogers (I, p. 178): for a time they passed "at half their nominal value" and "in the year 1299 they were called in" | Possibly part of the 39 pence of February 1300 (an **inference**), though gold was also rising. Not a cause in 1302–1323 |
| Loan or bill terms | A loan was reckoned at 48 pence in November 1313, against 37½ in March 1314 (+28%) | Explains single high quotations, not the run. In 1331 London exchange was dearer (44½) than the papal transfers (40) |
| Florin overvalued in England | Up to about +19% in 1337–1349 | The likely cause then (Allen 1999, p. 131) |

Independent support for a higher ratio comes from Florence itself. Shaw (p. 308, from Zanetti) has the florin
circulating at 40 soldi in 1296 and 51 in 1302. The app gives 32.7 and 39.8, and the revised proposal 39.9 and 49.6.
Shaw's table of ratios (p. 40) gives 12.1 for Burgundy in 1303, 13.62 for Florence and 13.99 for Venice in 1324.
But it also gives 10.88 for Florence in 1305. I read that as the mint's legal ratio (an **inference**).

## Evidence from outside England

Added after the user asked for more support. If only English coin were at fault, good silver coins elsewhere would
still fit 10.80. They don't. Full rows: [data/florin-other-silver.csv](data/florin-other-silver.csv). Ratio = coins ×
fine silver ÷ 3.499 g (**derived**).

| Coin | Florin's price | Ratio | Source |
| ---- | -------------- | ----- | ------ |
| Venetian grosso (2.1 g, as the app has it) | 18 in 1284 (the ducat) | 10.8 | Papadopoli: "Il ducato è valutato 18 grossi" |
|  | about 18½ in 1290, 20 in 1297 | 11.1, 12.0 | Schäfer p. 127\*, both derived by him |
|  | 24 in 1309, 1317, 1321–23 | 14.4 | Schäfer p. 127\*: "6 s. venet. gross. = 3 fl., 24 venet. gross. = 1 fl." |
| Gros tournois (3.93 g, Schäfer p. 122\*) | 12 in 1302 and 1307 | 13.5 | Schäfer p. 123\*: "12 tur. gross. = 1 fl." |
|  | 13, 12½, 13 in 1316, 1317, 1318 | 14.0–14.6 | Schäfer p. 123\* |
| Sterling, papal accounts | 40 pence in 1321, 41 in 1323 | 15.2, 15.6 | Schäfer p. 117\*: "3 s. 5 d. = 41 sterling. = 1 fl." |

- **Venice is the cleanest test.** Papadopoli says the grosso kept "sempre dello stesso peso". He also says the
  ducat rose against silver after 1284, until the decree of 1328 "confermò tale aumento" at 24 grossi. So 24 was the
  market's price before it was the law's.
- **Uncoined silver points the same way.** In Venice in 1321–23 a mark of pure silver sold for 9 soldi of grossi
  (Schäfer p. 45\*), or 4½ florins: a ratio of about 15 at his mark of 233.8 to 237.5 g.
- **Why Florence's figure differs** is an **inference**: 10.80 looks like a mint or legal price, held flat by the app
  until the next one.

**Evidence that fits less well:**

- The College of Cardinals reckoned 10 gros to the florin up to 1302 (Schäfer p. 123\*), against 12 in another 1302
  source. Hence tier D for 1302.
- A mark of silver at 5 florins in 1317 (p. 45\*) gives only 12.8 to 14.0, depending on which mark is meant.
- The clerks also reckoned 5 florins to the mark sterling (32 pence) in England in 1301, 1302, 1317 and 1326. The
  same figure in 1326, when payments ran at 41½ to 43 pence, shows a fixed reckoning and not a price.
- Schäfer prints "13 venet. gross." for 1291 with "(!)". Not used.
- England's 34 pence (1307) and 35.4 (1309) are 8% and 7% below the revised proposal. They are now checks, because one
  is a sale of three florins and the other a derived rate.

Schäfer is a secondary compilation. He cites each account by folio, and I haven't seen the manuscripts.

## Sources found

| Key | Source | Licence | Use | URL |
| --- | ------ | ------- | --- | --- |
| CPR | _Calendar of the Patent Rolls, Edward II, 1313–1317_ (1898), pp. 45, 205 | Public domain by age | Shippable | <https://archive.org/details/calendarofpaten02grea> |
| Turner | T. H. Turner (ed.), _Manners and Household Expenses of England_ (1841), pp. 113–118 | Public domain | Shippable | <https://archive.org/details/cu31924027939820> |
| Bliss | W. H. Bliss (ed.), _Calendar of Entries in the Papal Registers: Papal Letters_, II, 1305–1342 (1895) | Public domain by age | Shippable | <https://archive.org/details/calendarofentrie02lond> |
| Schäfer | K. H. Schäfer, _Die Ausgaben der apostolischen Kammer unter Johann XXII._ (Paderborn, 1911), pp. 45\*, 117\*, 122\*–127\* | Public domain by age (author 1871–1945) | Shippable | <https://archive.org/details/dieausgabendera00schgoog> |
| Papadopoli | N. Papadopoli Aldobrandini, _Le monete di Venezia_, I (1893) | Public domain | Shippable; held as `papadopoli-1893` | see `cite.ts` |
| Rogers | J. E. T. Rogers, _A History of Agriculture and Prices in England_, I and II (1866) | Public domain | Shippable; held as `rogers-1866`, `rogers-1866-2` | see `cite.ts` |
| LQ | _Liber quotidianus contrarotulatoris garderobae_ (1787), pp. 29–30 | Public domain | Context only | <https://archive.org/details/liberquotidianu00tophgoog> |
| Ruding | R. Ruding, _Annals of the Coinage_, 3rd ed., I (1840), pp. 199, 217–218 | Public domain | Context only | <https://archive.org/details/annalsofcoinageo01rudiuoft> |
| Shaw | W. A. Shaw, _The History of Currency_ (1895), pp. 40, 44, 308 | Public domain | Context only; held as `shaw-1895` | see `cite.ts` |
| Allen | M. R. Allen, _The Durham Mint_ (Durham PhD thesis, 1999), p. 131 | Author's copyright; quotation needs consent | Read, paraphrased only | <https://etheses.durham.ac.uk/id/eprint/4860/> |

## Main table: proposed points

All 21 English figures are in [data/florin-sterling-sources.csv](data/florin-sterling-sources.csv). Its "use" column
marks the first proposal, which had England's 1307 and 1309 as points. The table below replaces it.

| Year | Florin's price | Ratio | Tier (why) | Source | Quote |
| ---- | -------------- | ----- | ---------- | ------ | ----- |
| 1292 | 30 pence | 11.42 | C (cash purchases of 544 florins; mint-weight pennies assumed) | Turner p. 118 | "Item, pro lxviij. florinis emptis, pretii florini ij.s. vj.d." |
| 1302 | 12 gros tournois | 13.48 | D (another source says 10; the gros's silver is uncertain) | Schäfer p. 123\* | "12 tur. gross. = 1 fl." |
| 1309 | 24 Venetian grossi | 14.40 | C (a stable coin, through a compilation) | Schäfer p. 127\* | "6 s. venet. gross. = 3 fl., 24 venet. gross. = 1 fl." |
| 1314 | 37½ pence | 14.27 | C (a very large official reckoning, but a loan's) | CPR p. 205 | "160,000 gold florins, each florin of the value of 3s. 1½d. sterling" |
| 1317 | 24 Venetian grossi | 14.40 | C | Schäfer p. 127\* | "2 s. venet. gross. arg. = 1 fl." |
| 1321–23 | 24 Venetian grossi | 14.40 | C | Schäfer p. 127\* | "2 s. gross. venet. (24 venet.) = 1 fl." |

**Left out:** 39 pence in February 1300 (LQ: "quolibet florino valente, 3 s. 3 d.") and 48 pence in 1313 (a loan's
terms). The papal rates of 1325–1339 and the English tariff of 1344 serve as checks.

## Quantitative impact

Run in memory with [data/check-florin-ratio.mts](data/check-florin-ratio.mts). Sample years for twelve pairs are in
[data/effect-of-proposal.csv](data/effect-of-proposal.csv).

| Florin in pence | App now | First proposal | Revised proposal | Change |
| --------------- | ------- | -------------- | ---------------- | ------ |
| 1292 | 27.9 (C) | 30.0 (C) | 30.0 (C) | +7.7% |
| 1300 | 26.3 (C) | 32.1 (E) | 34.3 (E) | +30.3% |
| 1302 | 28.4 (C) | 32.6 (E) | 35.4 (D) | +24.8% |
| 1305 | 28.4 (C) | 33.4 (E) | 36.4 (E) | +28.4% |
| 1309 | 28.4 (C) | 35.4 (D) | 37.8 (C) | +33.3% |
| 1314 | 28.4 (C) | 37.5 (C) | 37.5 (C) | +32.1% |
| 1320 | 28.4 (C) | 36.7 (E) | 37.8 (E) | +33.3% |
| 1323 | 28.4 (C) | 36.3 (E) | 37.8 (C) | +33.3% |
| 1325 on | unchanged | unchanged | unchanged | 0 |

The script gives every point tier C. The tiers above follow the table of points.

- **The ratio is shared.** Every gold currency moves by the same percentage against every silver one, and against
  wheat and days of work, in 1291–1323. That covers the florin, the ducat, the Venetian lira (valued through the
  ducat), the hyperpyron and the Egyptian dinar.
- **Nothing moves between two gold or two silver currencies.** The ducat in Venetian lire, settled on 2026-12-14, and
  the livre tournois in sterling stay as they are.
- **What gets worse:** the florin in Florentine lire around 1320, from 59 to 79 soldi. Shaw has 51 (1302) and 60
  (1324). The lira's benchmark for the 1320s looks too low in silver, as the app already gives 75 in 1325.
- **Coverage:** no new years. The change improves accuracy and lowers the stated tier for joined years.

## Cross-checks done

Median gap, app against Spufford, for years with quotations (check only):

| Pair and years | Now | First proposal | Revised proposal |
| -------------- | --- | -------------- | ---------------- |
| Sterling, 1285–1323 (16 years) | −27.7%, 0 within 10% | −7.8%, 10 within 10% | −4.5%, 12 within 10% |
| Tournois, 1285–1323 (25) | −9.9%, 10 within 10% | −3.1%, 11 within 10% | +1.1%, 13 within 10% |
| Tournois, 1302–1323 (14) | −25.4%, 2 within 10% | −6.4%, 4 within 10% | −3.3%, 7 within 10% |

Spufford's own florin in Venetian grossi is 18½ to 20 in 1290–1296 and 24 to 25 in 1300–1321. He may use some of the
same papal accounts, so this is not fully independent.

Later years, where both proposals leave the app as it is, and a test of England's 11.14 for 1351–1374 (rejected):

| Pair and years | Now | With England's 11.14 |
| -------------- | --- | -------------------- |
| Sterling, 1324–1336 (11) | −8.9% | same |
| Sterling, 1337–1349 (7) | −18.9% | same |
| Sterling, 1350–1374 (6) | −15.7% | −0.1% |
| Tournois, 1350–1374 (8) | +30.3% | +48.1% |

Nine of the twelve papal rates of 1325–1339 were checked against the sums printed with them, and agree. The other
three (February 1332, January 1333, October 1339) were read from the image only.

## Problems found in sources

- **Rogers's ratio for 1292 is unsafe.** He prints "270 flor" (II, p. 531) and "272 florins" (II, p. 610) as 53 oz
  odd, at about 12.5 to 1. The account says 272 florins weighing 4 marks (Turner, p. 117). Use Turner.
- **The papal calendar's fractions are hard to read.** For March 1327, only 40¼d and 47¼d reproduce the printed total
  (£211 18s 7½d).
- **Shaw and Cipolla differ for Florence in 1296:** 11.10 against the app's 10.00. Not resolved.

## Unverified leads

- Mate, "The role of gold coinage in the English economy, 1338–1400" (1978), and Allen, _Mints and Money in Medieval
  England_ (2012): not read. Either may give purchase prices for 1337–1350.
- Lunt and Graves, _Accounts Rendered by Papal Collectors in England, 1317–1378_ (1968): in copyright, not read. It
  may give rates in England for 1317–1325.
- The Gallerani contract of 1305 (R-053) still rests on a thesis's transcription.

## Gaps

- **No price from England itself was found for 1315–1324.** The sterling rates of 1321 and 1323 are papal.
- **1293–1301 is still joined.** Venice suggests a slower rise: its 1296 rating of 40 soldi _ad grossos_ is 18½ grossi
  (**derived**, 40 × 12 ÷ 26), though that was an official rate.
- **Average weight of circulating pennies:** not found. Hoard weights would settle the wear question.
- **Seigniorage and mint charges** were not measured.

## Searched without result

- _Calendar of Close Rolls_, 1296–1307 and 1313–1327, _Patent Rolls_, 1301–1307 and 1307–1324, and Devon's _Issues of
  the Exchequer_: full text searched for "florin". Only the CPR entries above give a usable rate. The scans' text is
  imperfect, so entries may be missed.
- _Close Rolls_ 1307–1313: the text returned 404. _Papal Letters_ III (1342–1362): 503, and not retried.
- UCL (Andrews thesis) and mises.org (English mint documents): 403, not pursued.
- Web searches for an open text of Crump and Hughes (1895) and for florin prices of 1311–1320: none.
