# R-139 handoff: more currencies the catalogue lacks

| Field    | Value                                                     |
| -------- | --------------------------------------------------------- |
| Task     | R-139                                                     |
| From     | Claude Code (Claude Opus 5.5), with six research subagents, 2026-12-20 |
| Baseline | `main` at `9a1e4b6f`; nothing in the app changed          |
| Report   | [REPORT.md](REPORT.md)                                    |

## Decisions for the user

1. **Which to add.** Recommended: the twelve in the table below.
2. **Huizi convention.** Market prices are in coins, and the app's Song cash counts in written cash at the short
   string (1,000 written = 770 coins). Recommended: convert at 1,000 × N / 770, so the figures don't overstate the
   fall by 23%.
3. **Baochao.** Recommended: Peng's market prices where he has them, otherwise his official ones. The official
   prices stood above the market.
4. **Armenia's code.** Recommended: `X-AMT`, by today's Armenia. The alternative is `X-XAT`, as the kingdom lay in
   today's Turkey.
5. **Portugal's old standard.** Recommended: 15.8 g a libra, from Afonso III's dinheiro novo, before 1367. Henriques
   also gives 11.08 g for 1367.
6. **Liberia, if added.** Follow its coin, at par with the US dollar, or its paper. Recommended: coin, with the paper
   described in a note.
7. **Aliases.** Recommended: add them to `X-DEL` (Hamburg mark courant), `GBP` and `X-XSD` (the Ionian names),
   `CHF` (Bern livre) and `X-GBP-ZA` (Kruger pond).

## Proposed entries

The codes were checked free in `catalog.json` on 2026-12-20. Values are in grams of fine metal per unit unless the
hub says otherwise. Each notes file has the quotes and pages.

| Code    | Name                            | Years     | Hub   | Values (tier)                                                                                          | Series                                   |
| ------- | ------------------------------- | --------- | ----- | ------------------------------------------------------------------------------------------------------ | ---------------------------------------- |
| `X-CNH` | Song huizi                      | 1160–1276 | `X-CNW` | cash a string, by year (D to 1210, E after)                                                          | [china-japan-huizi.csv](data/china-japan-huizi.csv) |
| `X-CNP` | Ming baochao (Da Ming baochao)  | 1375–1505 | XAG   | 37.3 × silver oz a string (C to 1436, D after)                                                        | [china-japan-baochao.csv](data/china-japan-baochao.csv) |
| `X-DEB` | Bremen thaler (Thaler Gold)     | 1750–1872 | XAU   | 1.20 (B); 1.1905 from 1857 (A)                                                                        | [north-europe-series.csv](data/north-europe-series.csv) |
| `X-CHG` | Genevan florin                  | 1750–1838 | XAG   | 2.138 to 1798 (C); none 1799–1815; 2.079 from 1816 (B)                                                 | [north-europe-series.csv](data/north-europe-series.csv) |
| `X-ITN` | Neapolitan ducat (extend)       | from 1442 | XAG   | 33.28, 32.87 (1510), 28.79 (1542) (C); 27.40 (1596, D); 25.93 (1684, B); 23.57 (1688, C); 19.65 (1691, B) | [extensions-naples-ducat.csv](data/extensions-naples-ducat.csv) |
| `X-ITO` | Sicilian onza (extend)          | from 1531 | XAG   | 81.22 (B); 74.94 (1545, C); 81.22 (1565, C); none 1607–1696; 62.41 (1697, C)                            | [extensions-sicily-onza.csv](data/extensions-sicily-onza.csv) |
| `X-MMS` | Burmese kyat (silver)           | 1752–1885 | XAG   | 13.5 (D to 1794, C after)                                                                              | in the extensions notes                  |
| `X-SEM` | Swedish mark (mark penningar)   | 1277–1533 | XAG   | a value every year (C; D where the table is in italics)                                                | [medieval-europe-swedish-mark.csv](data/medieval-europe-swedish-mark.csv) |
| `X-PTL` | Portuguese libra                | 1248–1434 | XAG   | 15.8 to 1366 (D); then Henriques's table (C from 1372)                                                 | [medieval-europe-portuguese-libra.csv](data/medieval-europe-portuguese-libra.csv) |
| `X-AMT` | Cilician Armenian tram          | 1198–1375 | XAG   | 2.73 to 1271 (C); about 2.0 and 1.4 (D); 1.65 in the 1320s–30s (C); under 0.9 from 1365 (E)              | [medieval-asia-tram.csv](data/medieval-asia-tram.csv) |
| `X-XTA` | Trebizond asper                 | 1238–1461 | XAG   | 2.79 to 1297 (C); coin weights after (D)                                                              | [medieval-asia-trebizond-asper.csv](data/medieval-asia-trebizond-asper.csv) |
| `X-BDT` | Bengal Sultanate tanka          | 1338–1576 | XAG   | 10.64 to 1410 (C); 10.35 at 962 fine for Aʿzam Shah's third type; D after 1410                          | [medieval-asia-bengal-tanka.csv](data/medieval-asia-bengal-tanka.csv) |

Links (display ratios are old units per new unit):

- `X-CNW` → `X-CNH`, 1160 (informational); `X-CNH` → `X-CNZ`, 1276, 50 (Peng p. 425).
- `X-CNZ` → `X-CNP`, 1375 (regional); `X-CNP` → `X-CNW`, 1505 (regional).
- `X-DEB` → `X-DEG`, 1872-07-01, 0.30108 (A, the act of 1871-12-04, § 8).
- `X-CHG` → `CHF`, 1839, 2.1 (informational).
- `X-MMS` → `X-MMR`, 1886, 1 (C).
- `X-SEM` → `X-SED`, 1534, 4 (C).
- `X-PTL` → `X-PTR`, 1435, 35 (C).
- `X-AMT`, `X-XTA` and `X-BDT` have no heir named in a source, so each gets a regional successor: `X-OTA` for the first two, and `X-INM` (1576) for Bengal.

Sub-units:

- the huizi string of 770 coins;
- the thaler 72 grote of 5 schwaren;
- the florin 12 sols of 12 deniers;
- the kyat 4 mat, 8 mu;
- the Swedish mark 8 öre, 24 örtugar, 192 penningar;
- the libra 20 soldos, 240 dinheiros;
- the ducat 10 carlini, 100 grana;
- the onza 30 tarì.

## Before integrating

- **Pictures and history passages:** most were not found or not looked at, because Wikimedia rate-limited the agents. Find one of each per entry.
- **Quotations to check with `cite.ts`:** Claude Code checked a sample (REPORT.md). Check the rest with `cite.ts` as each entry is added, especially the Portuguese, Danish and Trebizond figures, which were not checked.
- **`X-PTR`:** correct its history excerpt (REPORT.md, finding 1).
- **`X-DEL` → `X-DEG`:** raise the link to A (finding 2).
- **Ilkhanid dinar:** if it is added, settle Ghazan's dirham first; Smith (JESHO 1969) is the source to get.

## Follow-up research (proposed tasks)

- Morocco, 1820–1878: Schroeter's table in *Merchants of Essaouira*.
- Liberia: the Statesman's Year-Books, read directly.
- The Golden Horde's silver by khan: Fedorov-Davydov.
- `X-DKM` before 1541: a Danish mint-standard table.
- Afghanistan, 1747–1890: Masson, Burnes and the consular reports.
- Serbia: a weight standard (Ivanišević).
- Sichuan iron cash, which would allow the jiaozi to be added.

## Integration review (Claude Code, 2026-12-20)

The user chose all twelve, with the recommended answers to the decisions above. Each research subagent drafted the
code for its own currencies (values, sources, links, sub-units, history, picture, golden tests), checking each
quotation on its page; Claude Code fitted the drafts in, built the data and ran the checks.

Departures from the proposals above:

- **Song huizi:** valued in written cash, its hub `X-CNW`, from 1166 (no figure for 1160–1165). Points 23 years apart are joined (1210–1233); 1234 and 1264 stand alone. The last point, 150 huizi to the Zhongtong guan in 1276, is quoted in `X-CNZ`. No picture: the one on Commons has no provenance.
- **Ming baochao:** Peng's official 0.0476 oz of 1413 is left out (four times the market price of the same reign), and so is the "0.9" of 1465 and 1487. C runs to 1447, as that range rests on the market price of 1436. The symbol 貫 is read from a Hongwu note.
- **Bremen thaler:** the Act's 1.1905 g from 1863, the year Bremen rated the krone at 8.4 thalers, not 1857.
- **Burmese kyat:** 13.52 g of flowered silver to 1856, then the rupee's 165 grains from Mindon's coinage of 1857.
- **Sicilian onza:** the lower fineness returned in 1609 (p. 335, page image); the gap still starts with the recoinage of 1607.
- **Trebizond asper:** 1349–1429 is left blank, as the coins' fineness is unknown; 1298–1348 and 1430–1461 come from rates to the hyperpyron (D).
- **Cilician tram:** 1351–1364 is blank.
- **Bengal tanka:** after 1410 the fineness of the earlier sultans is assumed (D). The Delhi tanka (`X-INT`) is shown as its predecessor, display only.
- **Portuguese libra:** João I's coins at their first and last emission, the years between interpolated (E).
- **Constants:** medieval Asia's Venetian and Genoese marks are no longer used; the Armenian mark comes from Pegolotti and Grierson.

Also done: `X-PTR`'s history now quotes Henriques on the reform of 1435–36 instead of Wikipedia's 840 dinheiros, and
the link `X-DEL` → `X-DEG` is tier A from the Coinage Act of 1871.

