# R-124 handoff: Vietnam's cash and the Central Asian tenga

| Field                 | Value                                                                   |
| --------------------- | ----------------------------------------------------------------------- |
| Task                  | R-124                                                                   |
| From                  | Claude Code (Claude Opus 5.5)                                           |
| Date                  | 2026-12-19                                                              |
| Checkout and baseline | `main` at `a2b9f663`; committed data; no changes to the app or its data |
| Report                | [REPORT.md](REPORT.md)                                                  |

## Outcome

Both can be added. Vietnam's cash is one currency, the quan of 600 zinc cash, with dated rates from 1839 to 1934. The tenga is three currencies: Bukhara's has good rates,
and Khiva's and Kokand's have two dates or so each. **Nothing is to be added until the user decides.**

## Acceptance criteria

| Criterion                               | Met?   | Evidence                                                                                  |
| --------------------------------------- | ------ | ----------------------------------------------------------------------------------------- |
| Cash to the piastre, by metal and region | yes    | REPORT.md §1                                                                              |
| Tenga of each khanate, dated            | yes    | REPORT.md §§2–4; Khiva and Kokand thinly                                                   |
| A Russian measure fixing Bukhara's rate | yes    | REPORT.md §2: April 1901. Its text was not read, only accounts of it                      |
| Pictures                                | partly | All four have one; Khiva's is a note of 1918, not the silver coin                         |
| S1–S5                                   | partly | The press rates of 1890, 1894, 1933 and 1934 are from a transcription, not the page image |

## Proposed changes

Entries are suggestions, to be checked against the code when integrating. The codes are free. New `cite.ts` ids are placeholders.

1. **Currencies.** `scripts/data/older-currencies.ts`, or `sources/ancient.ts` where no economy is given (as the Tibetan tangka). No symbols.

   | Code    | Name            | Aliases                                                       | Issuer | Years                 | Units                                 |
   | ------- | --------------- | ------------------------------------------------------------- | ------ | --------------------- | ------------------------------------- |
   | `X-VNQ` | Vietnamese quan | ligature, string of cash, sapèque, văn, Annam, Tonkin, Cochinchina | VN     | 1812–1945             | 10 tiền; 600 zinc cash                |
   | `X-UZB` | Bukharan tenga  | tanga, таньга, теньга, Bukhara                                | UZ     | 1785–1920             | 64 pul (Masalsky, 1913; 44 in 1841)   |
   | `X-UZV` | Khivan tenga    | теньга, Khiva, Khwarazm                                       | UZ     | about 1815–1920       | 32 pul (Masalsky, 1913)               |
   | `X-UZQ` | Kokandi tenga   | kokan, кокан, Kokand, Khoqand                                 | UZ     | to 1876; start not researched | 64 chokha (Pashino, 1866)     |

   The years are Wikipedia's and Liganda's, apart from 1876. Confirm them with a quote before adding. The quan's 1812 is when Schroeder has zinc coin in use.

2. **Rates.** `scripts/data/curation.ts`, `FX_PEGS`. Leave the years between empty.

   | id      | to      | ratio               | years        | tier | Basis                                                                                      |
   | ------- | ------- | ------------------- | ------------ | ---- | ------------------------------------------------------------------------------------------ |
   | `X-VNQ` | `XAG`   | 5 ÷ (37.75 ÷ 31.1034768) | 1839    | D    | 5 to the ounce of silver, Schroeder p. 337; the lượng of 37.75 g from Lacroix, taken as fine |
   | `X-VNQ` | `X-FRR` | 1                   | 1863–1868    | C    | Cochinchina's Treasury, Lacroix p. 209                                                     |
   | `X-VNQ` | `MXP`   | 6.5                 | 1872–1874    | C    | Bình Thuận, middle of 6 to 7, Schroeder pp. 281–282                                        |
   | `X-VNQ` | `MXP`   | 7                   | 1879         | C    | Saigon, middle of 6½ to 7½, Schroeder pp. 312–313                                          |
   | `X-VNQ` | `MXP`   | 6.69                | 1885         | C    | Tonkin, mean of 7 places, Paulus p. 617                                                    |
   | `X-VNQ` | `X-ICP` | 7.07                | 1890         | C    | Tonkin, mean of 15 places, _L'Avenir du Tonkin_, 1 March 1890                              |
   | `X-VNQ` | `X-ICP` | 8                   | 1894         | C    | Tonkin, top of 7 to 8, _Note_ p. 34; 8.2 to 8.4 in Hanoi that August                        |
   | `X-VNQ` | `X-ICP` | 6                   | 1898         | C    | Hanoi, Schroeder p. 312                                                                    |
   | `X-VNQ` | `X-ICP` | 4.9                 | 1904         | C    | Thái Bình, July and August, Schroeder p. 647                                               |
   | `X-VNQ` | `X-ICP` | 7                   | 1933         | C    | Annam, _L'Éveil économique_, 5 February 1933                                               |
   | `X-VNQ` | `X-ICP` | 6.5                 | 1934         | C    | Annam, ordinance of 21 February; the market gave 7½ to over 8                               |
   | `X-UZB` | `X-RUA` | 21 ÷ 14.35          | 1841         | C    | Khanykov p. 147                                                                            |
   | `X-UZB` | `X-RUE` | 5                   | 1873–1889    | C    | Khoroshkhin (1876); Becker p. 158, "usually around 20 kopeks"                                       |
   | `X-UZB` | `X-RUE` | 100 ÷ 16            | 1894         | C    | Becker p. 158                                                                              |
   | `X-UZB` | `X-RUE` | 100 ÷ 14.5          | 1895         | C    | Logofet II, p. 71                                                                          |
   | `X-UZB` | `X-RUE` | 100 ÷ 15            | 1899         | C    | Logofet II, p. 71; Becker has 15.4                                                         |
   | `X-UZB` | `X-RUE` | 100 ÷ 15            | 1901–1913    | B    | Fixed in April 1901: Logofet II, p. 71; Masalsky p. 554                                     |
   | `X-UZV` | `X-RUA` | 28 ÷ 16             | 1840         | D    | _Описание Хивинского ханства_ p. 76: "up to" 16 roubles the tilla                           |
   | `X-UZV` | `X-RUE` | 5                   | 1903–1913    | C    | The market's rate: Masalsky p. 554; Becker p. 161 has 19 to 20½                             |
   | `X-UZQ` | `X-RUE` | 5                   | 1866–1875    | C    | Pashino p. 155; _Материалы_ II (1873); Schuyler II, p. 57 has about 16 to 17                |

   The quotes are in REPORT.md. Each quan note should say which region it is for, and that the rate moved by province and season. Check that pegs to `X-RUA` and `XAG` are followed on to the dollar.

3. **Links,** `informational: true` in `scripts/data/lineage.ts`: `X-VNQ` → `X-ICP`. For the tengas, `X-UZQ` → `X-RUE` in 1876 at 5 to the rouble, C. None for Bukhara or Khiva: the rate of 1920 rests on Liganda alone.
4. **Pictures.** `scripts/data/overrides.ts`; the files and licences are in REPORT.md, "Pictures". Icons: `Gia Long Thong Bao Hai Mat.jpg`, `Buxoro kumush tangasi. silver coin.jpg`, `500 Tingov or 100 Rubles - Khiva Khanate
   (1918) 01.jpg`, `Silver tenga of Muhammad Khudayar.jpg`. Caption Bukhara's with its reign, Haydar's, 1800–1826.

## Proposed golden tests

- 1 `X-VNQ` in 1865 → 1 `X-FRR`, tier C.
- 8 `X-VNQ` in 1894 → 1 `X-ICP`; 15.39 `X-VNQ` to the dollar, ±0.1%.
- 49 `X-VNQ` in 1904 → 10 `X-ICP`.
- 100 `X-UZB` in 1880 → 20 `X-RUE`, tier C; in 1910 → 15 `X-RUE`, tier B.
- 100 `X-UZV` in 1910 → 20 `X-RUE`, tier C: not the same as Bukhara's.
- `X-VNQ` in 1850 and `X-UZB` in 1915 → no rate.

## Quantitative impact

New currencies only. No builder or repository test was run. [data/derive.mjs](data/derive.mjs) gives the dollar values from the committed data.

## Decisions needed

1. **Add the quan?** Recommended: yes, as one currency counted in zinc. The alternative, one for each region, would leave each with three or four years.
2. **Add the Bukharan tenga?** Recommended: yes.
3. **Add the Khivan and Kokandi tengas?** Recommended: yes, as separate currencies. They are the thinnest, and leaving them out loses little.
4. **Whose are the tengas?** Recommended: Uzbekistan, which holds all three capitals. That follows the rule above `HISTORICAL_POLITIES` in `overrides.ts`, that a state within one of today's countries is filed under
   it. The khanates also ran into Tajikistan, Turkmenistan and Kyrgyzstan. The alternative is an issuer of their own, as the user chose for Tibet.

## Documents to update

On integration: `m0-data-sources.md` (a dated pass), `data-backlog.md`, `TODO.md`, and the R-119 report's gap, which this closes.

## Not checked

- **The page images of the press cuttings** (1890, 1894, 1896, 1897, 1933, 1934). Gallica has the newspapers, and refuses scripts.
- **The text of the 1901 memorandum and letter.** Zhukovskii's appendix VII would settle it.
- **Pages read as text only:** Schroeder p. 280, Pashino p. 155, _Материалы_ II, Becker p. 160. Read the images before quoting them.
- **Khiva's silver coin:** no weight or fineness, and no free picture.
- `pnpm data:citations` was not run: no citation was added.

## Follow-up tasks

None needed. If the quan is added, the _Bulletin économique de l'Indochine_ (1898 on) could fill in yearly rates for Tonkin.

## Review (filled in by Claude Code)

**Integrated 2026-12-19,** all four, as the user decided ("All four, but strengthen the khiva and kokand"). Departures from the proposal:

- **Khiva** has four more dates, from a second search: 1819 (C, by silver), 1858 (C, 7d.) and 1873–75 (C). 1903–13 is raised to B, since three accounts agree. The rate for 1840 is dropped: its source
  repeats Muravyov's of 1819.
- **Kokand** is B for 1869–76, by the Russian decree of 1869. 1866–68 stays C. It starts in 1862, the date on the coin pictured; Khiva starts in 1819. Both are in `data-starts.ts`.
- **Bukhara's** 20 kopeks starts in 1869, with the decree, not in 1873. 1841 is taken through the silver rouble at 3½ paper roubles, as assignat values aren't rates a peg can use.
- **Issuer:** Uzbekistan for the three tengas, as recommended. The flags of today's states are not shown.
- **Sub-units:** 64 pul in Bukhara and 32 in Khiva, about 1913. None for Kokand, whose copper had no fixed rate.
- **No value for the quan in 1941:** Wikipedia has 4 strings to the piastre by the ordinance of 24 August 1941, but the app has no piastre rate that year.
- **No link from the quan to the piastre.** They ran side by side, and no changeover was found.
- **Checks:** `pnpm data:citations` passes. The rates through the rouble show the lower of two tiers, so Kokand's dollar values are C.

**The limits, 2026-12-19,** at the user's request ("try to address limits"). What was added is in the report's last section. Not used:

- **Local prices for the quan's own years.** No yearly rice prices in quan were found. The index is for the piastre.
- **The Bukharan chronicle's rates and prices for 1917–20,** until the edition it comes from is found.
- **Mirza Salimbek's prices,** for the reason in the report's fourth pass. His rate for 1917–18 is used.
