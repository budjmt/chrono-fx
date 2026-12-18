# R-077 handoff: the florin in sterling

| Field                 | Value                                                                   |
| --------------------- | ----------------------------------------------------------------------- |
| Task                  | R-077 (the part still open)                                             |
| From                  | Claude Code (Claude Opus 5.5), as a research agent                      |
| Date                  | 2026-12-17                                                              |
| Checkout and baseline | `main` at `1aac62f5`, `history-b6709f643017`, data files unchanged      |
| Report                | [FLORIN-REPORT.md](FLORIN-REPORT.md) ([REPORT.md](REPORT.md) untouched) |

## Outcome

Answered for 1291–1323 and 1324–1336; partly for 1337–1349. The app's 1302–1323 ratio is Florence's, held flat at
10.80 until 1324. Prices of the florin in English, Venetian and French silver put it at 13.5 to 14.4 by 1302–1323.
Recommendation: replace the ratio for 1291–1323 and leave later years alone. The points were revised the same day, when
the Venetian and French evidence was added.

## Acceptance criteria

| Criterion | Met? | Evidence |
| --------- | ---- | -------- |
| S1 | Yes, one caveat | `data/florin-sterling-sources.csv` and `data/florin-other-silver.csv`: quote and locator for each figure. Papadopoli was read in the text edition the app cites. Rogers II p. 532 was read from its text layer, and I p. 177 (same figure) from the image |
| S2 | Yes | FLORIN-REPORT.md, "Quantitative impact" and "Cross-checks done" |
| S3 | Yes | "Main table: proposed points" |
| S4 | Yes | "Gaps", "Searched without result" |
| S5 | Yes | This file, FLORIN-REPORT.md, `data/` |
| Proposed ratios with tiers | Yes for 1291–1323 | None proposed for 1337–1349 |

## Proposed changes

1. **File:** `scripts/data/sources/allen-unger.ts`, `florenceGoldRatios()`. **Change:** stop Florence's run at 1290
   and resume it at 1324. **Replaces:** 10.60 (1291–1295), 10.00 (1296–1301) and 10.80 (1302–1323), all C.
2. **File:** `scripts/data/sources/ancient.ts`, the `XAU` series. **Entries:** anchors, value 1 ÷ ratio. Ratio = the
   florin's price × the coin's fine silver ÷ 3.499 g. Use the year's penny (1.3318 g), the file's `GROSSO` (2.1 g) and
   3.93 g for the gros tournois (Schäfer p. 122\*).

   | Years | Price | Ratio | Tier | Cite |
   | ----- | ----- | ----- | ---- | ---- |
   | 1292 | 30 pence | 11.42 | C | Turner p. 118: "Item, pro lxviij. florinis emptis, pretii florini ij.s. vj.d." |
   | 1302 | 12 gros tournois | 13.48 | D | Schäfer p. 123\*: "12 tur. gross. = 1 fl." |
   | 1309 | 24 grossi | 14.40 | C | Schäfer p. 127\*: "6 s. venet. gross. = 3 fl., 24 venet. gross. = 1 fl." |
   | 1314 | 37½ pence | 14.27 | C | _Cal. Patent Rolls 1313–17_ p. 205: "160,000 gold florins, each florin of the value of 3s. 1½d. sterling" |
   | 1317 | 24 grossi | 14.40 | C | Schäfer p. 127\*: "2 s. venet. gross. arg. = 1 fl." |
   | 1321–1323 | 24 grossi | 14.40 | C | Schäfer p. 127\*: "2 s. gross. venet. (24 venet.) = 1 fl." |

   **Note text (1309):** "Gold at 14.40 times its weight in silver, 1309: the florin at 24 Venetian grossi of 2.1 g in
   the papal accounts."
3. **File:** `scripts/data/cite.ts`. Add Turner 1841, the Patent Rolls volume and Schäfer 1911 to `BOOKS`. PDF page =
   printed page + 110 and + 14; for Schäfer's starred pages, + 18. The PDFs are in `.cache/research/R-077/ia/`
   (`turner.pdf`, `cplrE2-2.pdf`, `schafer-img.pdf`). Register them in `SOURCES` and `source-context.ts`. Schäfer's 3
   and 8 look alike, and the scan's text confuses them, so check digits on the image.

## Proposed golden tests

- `run(1, 'X-XFF', 1314, 'GBP', 1314, 'itc')` ≈ 37.5/240, tier C.
- `run(1, 'X-XFF', 1292, 'GBP', 1292, 'itc')` ≈ 30/240, tier C.
- `run(1, 'X-XFF', 1309, 'GBP', 1309, 'itc')` ≈ 37.84/240, tier C.
- `run(1, 'X-XFF', 1305, 'GBP', 1305, 'itc')` is tier E.
- `run(1, 'X-XFF', 1325, 'GBP', 1325, 'itc')` ≈ 36.1/240, unchanged.
- `run(1, 'X-XVD', 1300, 'X-XVL', 1300, 'cti')` unchanged.

The existing test "takes gold against silver each year 1252–1499 from the florin's price in Florence" needs a new title.

## Quantitative impact

The largest change is +33.3%: the florin goes from 28.4 to 37.8 pence in 1309 and 1317–1323. Every gold currency moves by the same
percentage against silver money, wheat and wages in 1291–1323: the florin, ducat, Venetian lira, hyperpyron and
Egyptian dinar. Regression risk: the florin in Florentine lire around 1320 moves away from Shaw's 51–60 soldi.

## Decisions needed

1. **Replace the shared gold:silver ratio for 1291–1323?** Recommended: yes, with the points above. England, Venice and
   the papal accounts in gros tournois all fall within about 9% of 14.4 from 1309. The alternative is a market rate for the florin
   to sterling only (`History.market`). That would break the florin's par with the ducat unless the ducat gets the same
   rate, and leave the florin at 18 Venetian grossi where the papal accounts have 24.
2. **Accept tier E for the joined years?** Recommended: yes. Holding each point until the next would keep a better
   tier but repeat the error that caused this gap.

## Documents to update

BACKLOG.md (R-077) and INDEX.md; a dated pass in m0-data-sources.md; deep-history-backlog.md, "Gold against silver,
1252–1499"; golden-refs.md line 123 ("No open, page-checked source for florin-to-sterling c. 1300"), now out of date.

## Not checked

- The average weight of circulating pennies, and mint charges.
- Papal Letters III (1342–1362), for rates after 1341.
- The proposal was run through the engine in memory. The builders and test suite were not run.

## Follow-up tasks

- The gold:silver ratio for 1337–1374. Florence's 9.40 for 1350–1374 is low beside England's 11.15 (1353) and
  France's 12.0 (1361) in Shaw p. 40, yet raising it worsens the livre tournois.
- The Florentine lira's silver in the 1320s: the app gives 75 soldi to the florin in 1325, Shaw 60 in 1324.

## Review (filled in by Claude Code)

2026-12-17: the user adopted the revised ratios for 1291–1323, with tier E for the joined years. Integrated in the
working tree, not yet committed, by the same session that did the research, so no second reviewer has checked it. All
six quotes pass `pnpm data:citations`. The three Venetian ones need corrections to the scan's OCR (`fixes` in
`cite.ts`), which were read from the page image. Departures from the handoff: none. `BACKLOG.md` and `INDEX.md` are left to the
coordinating session.

2026-12-17, second review by another Claude Code session, before the commit: the readings of Schäfer pp. 122\*, 123\* and
127\* were checked on the page images and agree (12 gros in 1302; 24 grossi in 1309, 1317 and 1321–23; 3.93 g of fine
silver). Turner's and the Patent Rolls' were checked by their sums: 68 florins for £8 10s. is 2s. 6d. each, and 160,000 at
3s. 1½d. is £25,000. The ratios were recomputed and agree. Page 127\* also gives the grosso 2.160 g of fine silver, where
the app has 2.1; that would put 24 grossi at 14.8, not 14.4. The app's figure was kept.
