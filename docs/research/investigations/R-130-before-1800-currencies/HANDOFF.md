# R-130 handoff: currencies still missing, before 1800

| Field                 | Value                                                                   |
| --------------------- | ----------------------------------------------------------------------- |
| Task                  | R-130                                                                   |
| From                  | Claude Code (Claude Opus 5.5)                                           |
| Date                  | 2026-12-19                                                              |
| Checkout and baseline | `main` at `ec7f621e`; committed data; no changes to the app or its data |
| Report                | [REPORT.md](REPORT.md)                                                  |

## Outcome

Eight currencies are drafted in full, in ranked order. Recommended: places 1 to 5 and 7 now, 8 with a thin value range, and 6 once its units and a picture are confirmed. The Conventionsthaler needs only an alias. **Nothing is to be
added until the user decides.** (The user chose all eight on 2026-12-19: see the review at the end.)

## Acceptance criteria

| Criterion                                         | Met?   | Evidence                                                                                                   |
| ------------------------------------------------- | ------ | ---------------------------------------------------------------------------------------------------------- |
| At least five proposed in full                    | yes    | REPORT.md §§1–8; entries below                                                                             |
| Failed searches recorded                          | yes    | REPORT.md, "Not proposed" and "Searches that failed or were refused"                                       |
| Existing currencies checked first                 | yes    | REPORT.md, "Already in the app"                                                                            |
| S1–S5 (quotes, licences, comparison, tiers, gaps) | partly | Five sources were read as text, spreadsheet or chart, not on a page image. See "Not checked"               |

## Proposed entries

Entries go beside the other metal-valued currencies in `scripts/data/sources/ancient.ts`, as `Standard[]`. All eight codes are free. Years are inclusive.

| Rank | Code    | Name; aliases                                                                        | Issuer     | Years     | Units                                | Hub | Symbol      |
| ---- | ------- | ------------------------------------------------------------------------------------ | ---------- | --------- | ------------------------------------ | --- | ----------- |
| 1    | `X-CNZ` | Yuan paper money (guan); Zhongtong chao, Zhiyuan chao, jiaochao, 中統鈔, Marco Polo | CN         | 1260–1368 | 1,000 wén                            | XAG | 貫, after   |
| 2    | `X-DEI` | Reichsthaler; Reichstaler, rixdollar, specie thaler, Holy Roman Empire               | DE, AT     | 1566–1750 | none: the coin                       | XAG | none        |
| 3    | `X-DEL` | Lübeck mark; mark lübisch, Lübische Mark, Wendish mark, Lübeck, Hanseatic League     | DE         | 1226–1875 | 16 schillings, 192 pfennigs          | XAG | none        |
| 4    | `X-NLL` | Lion dollar; leeuwendaalder, Löwentaler, esedi gurush, dog dollar                    | NL         | 1575–1713 | none: the coin                       | XAG | none        |
| 5    | `X-CZG` | Prague groschen; pražský groš, grosz praski, Bohemian groschen                       | CZ         | 1300–1547 | 12 parvi                             | XAG | none        |
| 6    | `X-PLT` | Prussian mark; Teutonic Order, Mark preußisch                                        | PL         | 1374–1528 | 60 schillings (confirm)              | XAG | none        |
| 7    | `X-XAM` | Almoravid dinar; marabotin, morabitino                                               | none       | 1058–1147 | none                                 | XAU | none        |
| 8    | `X-INY` | Vijayanagara pagoda; varaha, hun, pardao                                             | IN         | 1336–1646 | 2 pratapas, 20 fanams                | XAU | none        |

## Values

[data/values.csv](data/values.csv) has every point with its tier, source and formula. In short:

| Code    | Values                                                                                     | Tier      | `reach`                                                                 |
| ------- | ------------------------------------------------------------------------------------------ | --------- | ----------------------------------------------------------------------- |
| `X-CNZ` | 18.65 g silver to 1278, 7.46 to 1286, 3.73 to 1302, 1.49 in 1309–1311, 1.24 by 1330–1346   | C, then D | Join across short gaps. No value after 1346                             |
| `X-DEI` | 25.984 g silver to 1621, 25.746 after                                                      | B, then C | None needed                                                             |
| `X-DEL` | 110 g silver in 1226, 64.6 in 1350, 24.6 in 1433, 18.3 in 1506, 13.4 in 1539–1562, 6.88 from 1725 | D, C, D, C | Must not join 1562 to 1725: use a `reach` under 163, the default 100 will do |
| `X-NLL` | 20.760 g silver to 1605, 20.571 after                                                      | C, then B | None needed                                                             |
| `X-CZG` | 3.66 g silver in 1300 falling to 1.26 by 1485                                              | D         | The default joins 1419 to 1471 at E. The silver fell and rose between: prefer a `reach` of 10 |
| `X-PLT` | 86.1 g silver in 1374, 66.4 in 1409, 15.4 in 1528                                          | C         | Default                                                                 |
| `X-XAM` | 3.687 g gold                                                                               | C         | None needed                                                             |
| `X-INY` | 2.887 g gold, 1510–1565                                                                    | C         | 0. No value before 1510 or after 1565                                   |

## Links

All informational: shown, not used to convert. Ratios are old units per new unit.

| From → to           | Date | Ratio                  | Tier | Note                                                                                                       |
| ------------------- | ---- | ---------------------- | ---- | ---------------------------------------------------------------------------------------------------------- |
| `X-CNW` → `X-CNZ`   | 1260 | 1,000                  | D    | A guan is nominally 1,000 cash. The notes were set against silver, not coin                                |
| `X-XRG` → `X-DEI`   | 1566 | 0.906667               | C    | Derived: 68 kreuzer against the gold gulden's 75 of 1559 (Shaw, p. 367). Two ordinances seven years apart  |
| `X-DEI` → `X-ATT`   | 1750 | 0.908                  | C    | Derived: 23.39 / 25.746. The Convention standard of 1750                                                   |
| `X-DEI` → `X-DET`   | 1750 | 0.649                  | C    | Derived: 16.704 / 25.746. Prussia's lighter thaler kept the name                                           |
| `X-DEL` → `X-DEG`   | 1875 | 0.833333               | D    | Derived: 2½ marks courant to the thaler (Shaw, p. 385), which was three gold marks                         |
| `NLG` → `X-NLL`     | 1606 | 1.9                    | B    | 1 guilder 18 stuivers (Shaw, p. 356)                                                                       |
| `X-INY` → `X-INH`   | 1643 | 1                      | D    | The same kind of coin, carried on by later mints. Not an exchange                                          |

The Almoravid dinar gave the Castilian maravedí (`X-ESM`) its name. That belongs in the history, not in a link: the coins are a century apart. No links for `X-CZG` or `X-PLT` until a dated rate is found.

## Draft histories

Quotes and pages are in REPORT.md. Each line marked with a section number rests on that section's quotes.

- **Yuan paper money** (§1). Kublai Khan issued these notes in 1260, two strings to the ounce of silver. "Before 1277–78, there was little fluctuation in the value of notes." Then the government printed far more to pay for its conquest of
  southern China. In 1287 a new note was made worth five of the old. Prices went on being counted in the old unit, which lost over nine-tenths of its silver value by 1346. Marco Polo described the notes, made from the bark "of the Mulberry Tree".
- **Reichsthaler** (§2). The imperial diet at Augsburg made one large silver coin legal across the Holy Roman Empire in 1566, "8 to the mark". Many states struck it at nearly the same silver for almost two centuries, while their small
  money lost value against it. Austria replaced it with the lighter Conventionsthaler in 1750, and Prussia with a lighter coin of the same name.
- **Lübeck mark** (§3). The money of account of Lübeck and its neighbours, sixteen schillings to the mark. Hamburg, Wismar and Lüneburg shared the standard. It lost about nine-tenths of its silver between 1226 and 1562. From 1725 Hamburg used "the
  so-called Lübeck standard", 34 marks to the mark of fine silver.
- **Lion dollar** (§4). Holland struck it from 1575, during the revolt against Spain, with less silver than other dollars and at a price that helped pay for the war. From about 1620 it was struck mostly for trade with the Ottoman Empire. It also passed in
  the American colonies. The Romanian leu and the Bulgarian lev are named after it.
- **Prague groschen** (§5). Wenceslaus II began it about 1300 with silver from Kutná Hora. It was used across central Europe and counted in threescores. By 1485 it held a third of its first silver. Ferdinand I ended the coinage in 1547, and the coins were
  legal until 1644.
- **Prussian mark** (§6). The money of account of the Teutonic Order's state on the Baltic. It lost most of its silver in the years after 1410, recovered in part, and fell again from the 1440s.
- **Almoravid dinar** (§7). The Almoravids took Sijilmasa, where West African gold reached Morocco, and struck dinars there within two years. They "circulated widely beyond the reach of the empire". Christian Spain called them "marabotins"
  and "maravedís", and Castile's maravedí kept the name.
- **Vijayanagara pagoda** (§8). "Throughout the great southern empire the principal coin was the gold varáha or pagoda and its half the pratápa" (Codrington, p. 91). Goa struck its own gold S. Thomé to equal it. After the defeat at Talikota in 1565 the
  empire's former vassals coined pagodas of varying fineness. The Madras pagoda came later.

## Pictures

| Code    | Commons file                                                                     | Licence      | Looked at                                  |
| ------- | -------------------------------------------------------------------------------- | ------------ | ------------------------------------------ |
| `X-CNZ` | Yuan dynasty banknote with its printing plate 1287.jpg                           | CC BY-SA 3.0 | yes: plate and print of the 2-guan note    |
| `X-DEI` | Kurfürst August, Reichstaler 1575.JPG                                            | CC BY-SA 3.0 | yes: both sides, dated                     |
| `X-DEL` | 48 Schilling of Lübeck 1752.jpg                                                  | CC0          | yes: both sides, a piece of three marks    |
| `X-NLL` | Holland Leeuwendaalder 1480529.jpg                                               | CC BY-SA 2.5 | yes: both sides, 1585, CNG's photograph    |
| `X-CZG` | Prague Groschen, Bohemia, 14th century - Bode-Museum - DSC02611.JPG              | CC0          | yes: the lion side                         |
| `X-PLT` | none found                                                                       | —            | —                                          |
| `X-XAM` | Coin of Almoravid ruler Ali ibn Yusuf, struck at the Isbiliya (Seville) mint.jpg | CC BY-SA 2.5 | yes: both sides, CNG's photograph          |
| `X-INY` | Vijayanagara Coins 1.jpg                                                         | PD (India)   | yes: a grey plate of fifteen small coins   |

## Proposed golden tests

Each checks the metal, so each uses the app's own metal price.

- 2 `X-CNZ` in 1265 → 37.3 g of silver (1.1992 oz), ±0.5%, tier C.
- 10 `X-CNZ` in 1290 → the same 37.3 g, ±0.5%, tier C.
- 1 `X-DEI` in 1600 → 25.984 g of silver (0.8354 oz), ±0.5%, tier B.
- 1 `X-DEI` in 1745 → 0.991 `X-ATT`, ±0.5%, tier C.
- 1 `X-DEL` in 1403 → 45.681 g of silver (1.4687 oz), ±0.5%, tier C. In 1650: no value.
- 1 `X-NLL` in 1606 → 1.88 `NLG`, ±2%, tier B (the tariff's 1.9).
- 60 `X-CZG` in 1400 → 105.6 g of silver (3.395 oz), ±1%, tier D.
- 1 `X-PLT` in 1409 → 66.387 g of silver (2.1344 oz), ±0.5%, tier C.
- 1 `X-XAM` in 1100 → 3.687 g of gold (0.1185 oz), ±0.5%, tier C.
- 1 `X-INY` in 1550 → 2.887 g of gold (0.0928 oz), ±0.5%, tier C. In 1600: no value.

## Quantitative impact

New currencies only; no existing figure should change. Not measured, as no builder was run. On integration, check that `NLG`, `X-ATT`, `X-DET`, `X-XRG` and `X-INH` keep their present routes.

## Decisions needed

1. **Which to add.** Recommended: places 1 to 5 and 7 now, and 8 with its value limited to 1510–1565. Hold the Prussian mark.
2. **The codes above.** `X-CNZ` is for Zhongtong, `X-DEI` for the imperial thaler. The Almoravid dinar takes an `X-X` code, as the Abbasid dinar does.
3. **The Prague groschen's chart.** Recommended: accept it at D until Żabiński or Smolík is seen. The other choice is to wait.
4. **The LSE sheets**, which state no licence. Recommended: use the figures with a citation, as facts, and don't copy the sheets.
5. **Aliases.** Recommended: move "Lübeck" from `X-DEH` to `X-DEL`, and add "Conventionsthaler" to `X-ATT`.

## Documents to update

On integration: m0-data-sources.md (a dated pass, with LSE, the 2024 Almoravid study and the Dutch yearbook as new sources), deep-history-backlog.md, TODO.md and `cite.ts` (new ids).

## Not checked

- Read as text, spreadsheet or chart only: the LSE sheets, the Almoravid study, the Dutch yearbooks, Head, Wikipedia, the groschen chart, and Peng p. 520.
- The Prussian mark's units and the reform of 1528; Lübeck's last day in 1875; "24 groschen" behind the Reichsthaler of 1622.
- Symbols: only the Yuan note was looked at for one.
- `pnpm data:citations` has nothing to test yet: no citation was added.

## Follow-up tasks

[R-137](../../BACKLOG.md#r-137), opened 2026-12-20, for the currencies that lacked a fineness. The books to request are in [OUTREACH.md](../../OUTREACH.md), 15 and 16. Candidates when this was handed over: the Swiss cantons' money; Aegina, Corinth and Tyre once a fineness is found; the Jin and Song paper money; the Swedish riksdaler before 1776.

## Review (Claude Code, 2026-12-19)

Integrated: the user chose all eight, and accepted the decisions above as recommended. Departures from the proposal:

- **Prussian mark, units:** confirmed. "galt die Mark gleich 60 Schilling zu 12 Pfennig oder 48 Groschen zu 15 Pfennig, also gleich 720 Pfennig" (M. Foltz, _Geschichte des Danziger Stadthaushalts_, 1912, p. 17, page
  image; <https://archive.org/details/geschichtedesdan00foltuoft>). The groschen later changed to 20 to the mark, so only the schilling and pfennig are given.
- **Prussian mark, end:** 1528 ended its separate standard, not the mark. Foltz, p. 119: from then Prussian and Polish coins were of one standard, the mark 20 groschen and the złoty 30. So there is a link to `X-PLO` at 1½ marks (B).
  Danzig still paid in marks in the 1550s (p. 139).
- **Prussian mark, good and light:** the report's inference that LSE follows the good mark fails from 1450. Sixty times Foltz's schilling gives 54 g for 1416, and 31 and 21 g for the 1450s, against LSE's 55, 31 and 21; the schillings of
  the 1450s were the light money. The entry says so.
- **Prussian mark, symbol and picture:** "m." after the number, from Danzig's records of 1419 as Foltz prints them (p. 57); the manuscript was not seen. The icon is a schilling of Michael Küchmeister (CC BY-SA 4.0), with a halbschoter for the gallery (public domain).
- **Lion dollar link:** cited to Dutch Wikipedia's 38 stuivers, whose text can be checked, with Shaw's same figure in the note.
- **Pagoda:** only the pratapa is given as a unit. The fanam's number rests on one traveller of 1443.
- **Pagoda picture:** the plate of 1936 is used. `Coins of history Andhra Pradesh (Vijayanagara era).JPG`, now seen, is a photograph of an exhibition poster: not used.

Added later on 2026-12-19:

- **Lübeck mark, 1609–1724 (D):** Shaw's table of the thaler at Hamburg (p. 104, page image) and Hamburg's standards of 1667 and 1690–1724 (p. 385). Hamburg's mark stands in for Lübeck's. The years between are joined across.
- **Prague groschen:** the chart was tested against Spufford's florin rates, check only, and holds. Pošvář (1981) then gave the silver of 1469, backed the chart for 1384–1407, and corrected 1483–84 (REPORT.md §5).
- **Almoravid dinar:** Locatelli (2025), p. 33, gives 22 carats and 4.10 g in theory, or 3.76 g of gold, and 3.54–3.63 g for survivors. The app's 3.69 g lies between.

Still open: Żabiński or Smolík for the Prague groschen's other years, which no free copy was found of; its value in 1427–1468; a source for Lübeck's own mark in the 17th century (a study of the schilling's revaluation of 1622 is a lead, not seen); its weight before 1350; and a
citable rate tying the groschen or the dinar to another currency, as MEMDB is for checking only.
