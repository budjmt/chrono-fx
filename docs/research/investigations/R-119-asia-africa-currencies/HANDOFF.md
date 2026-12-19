# R-119 handoff: Currencies still missing, Asia and Africa

| Field                 | Value                                                                         |
| --------------------- | ----------------------------------------------------------------------------- |
| Task                  | [R-119](../../BACKLOG.md#r-119)                                               |
| From                  | Claude Code (Opus 5.5)                                                        |
| Date                  | 2026-12-18                                                                    |
| Checkout and baseline | `main` at `8beef1a5`, its committed `static/data/`                            |
| Report                | [REPORT.md](REPORT.md)                                                        |

## Outcome

Answered. Nine proposals are drafted in full; the rest are recorded with the reason. The user chose all nine on 2026-12-19, and they are integrated (see Review).
**Recommended: ranks 1 to 6**, which are seven new currencies and the longer Saudi riyal. Tibet can join them: the user settled its issuer on 2026-12-19.

## Acceptance criteria

| Criterion                                             | Met?   | Evidence                                                                          |
| ----------------------------------------------------- | ------ | --------------------------------------------------------------------------------- |
| At least five proposed in full, or searches recorded  | yes    | REPORT.md, "Main tables" and "Gaps"                                               |
| Dates, units, issuer, predecessor, successor, value   | yes    | REPORT.md and the table below                                                     |
| Every figure quoted with its page and source (S1–S5)  | partly | Some quotes were read in the scan's text layer only, and some lack a printed page |
| Symbol, if one was in use                             | partly | Found for Hyderabad and Zanzibar's rupee; searched for the others                 |
| Picture whose licence allows it                       | yes    | REPORT.md, each section                                                           |

## Proposed changes

Codes are suggestions and free at the baseline. All entries go in `OLDER` in `scripts/data/older-currencies.ts`, except the riyal.

| Code    | Name                           | Issuer | Years     | Units                | From                  | To, with ratio (old per new)         |
| ------- | ------------------------------ | ------ | --------- | -------------------- | --------------------- | ------------------------------------ |
| `X-INO` | Hyderabad rupee                | IN     | 1854–1959 | 16 annas, 192 pai    | –                     | `INR` 1959, 7/6, B                   |
| `X-KRJ` | Korean yang                    | KR, KP | 1633–1905 | 100 mun              | –                     | `X-KRW` 1905, 10, B                  |
| `X-KRW` | Korean won (1905–1910)         | KR, KP | 1905–1910 | 100 chon             | `X-KRJ`               | `X-KRY` 1910, 1, B                   |
| `X-TZS` | Zanzibar ryal                  | TZ     | 1882–1908 | 136 pysa             | –                     | `X-TZZ` 1908, 1/2.125, B             |
| `X-TZZ` | Zanzibar rupee                 | TZ     | 1908–1935 | 100 cents            | `X-TZS`               | `X-EAS` 1936, 1/1.5, B               |
| `X-ETM` | Ethiopian birr (1894–1936)     | ET     | 1894–1936 | 16 gersh; 100 metonnyas from 1931 | –        | `ITL` 1936, 1/3, C; `ETB` informational |
| `X-KER` | East African rupee             | KE, UG | 1906–1920 | 100 cents            | –                     | `X-EAF` 1920, 1, B                   |
| `X-XTB` | Tibetan tangka                 | Tibet (`X-TIB`) | to 1941 | 15 skar            | –                     | none                                 |

1. **Values at a fixed rate:** entries in the pegs list of `scripts/data/curation.ts` (ratio: units per unit of `to`).

   | Id      | To    | Ratio     | Years     | Tier |
   | ------- | ----- | --------- | --------- | ---- |
   | `X-INO` | `INR` | 7/6       | 1904–1930 | C    |
   | `X-INO` | `INR` | 7/6       | 1931–1950 | B    |
   | `X-KRJ` | `JPY` | 5         | 1894–1896 | C    |
   | `X-KRJ` | `JPY` | 10.175    | 1905      | C    |
   | `X-KRW` | `JPY` | 1         | 1905–1910 | B    |
   | `X-TZS` | `INR` | 1/2.125   | 1882–1907 | C    |
   | `X-TZZ` | `INR` | 1         | 1908–1935 | B    |
   | `X-KER` | `INR` | 1         | 1906–1920 | C    |
   | `X-XTB` | `INR` | 3         | 1906–1919 | C    |

2. **Value by silver:** `X-ETM` in `scripts/data/ancient.ts`, hub `XAG`, 23.443 g, 1894–1936, C. `X-ATT` is the model.
3. **Saudi riyal:** start `SAR` in 1928. Add dated values for 1928 (C), December 1933 (C) and 1943 (B). Leave the years between without one unless the
   app's rule for dated anchors covers them. The link `X-ATT` → `SAR` is dated 1952 and would move to 1928, with its ratio and note rewritten for the coin of 1928.
4. **East African florin:** replace the informational link `INR` → `X-EAF` in `scripts/data/lineage.ts` with `X-KER` → `X-EAF`. Its note says the East African rupee is not in the catalogue.
5. **Symbols:** `X-INO` "O.S. Rs.", citing CEN; `X-TZZ` "Rs.", citing ZBB. None for the others.
6. **Histories:** quoted passages in `scripts/data/sources/histories.ts`, from the quotes in REPORT.md.
7. **Pictures:** in `scripts/data/overrides.ts`, the files below.

   | Code    | Commons file | Licence |
   | ------- | ------------ | ------- |
   | `X-INO` | `Silver Rupee from the Hyderabad State of India, issued during the reign of Mir Osman Ali Khan.jpg` (crop) | CC BY-SA 4.0 |
   | `SAR`   | `1 Riyal - Abd al-Azīz Saudi Arabia 1935.png` | CC0 |
   | `X-KRJ` | `5 yang - Joseon (開國五百一年) - National Institute of Korean History (國史 編纂 委員會) Obverse.jpg` | Public domain |
   | `X-KRW` | `Korea half won 1905.jpg` | Public domain |
   | `X-TZS` | `1ryal1299Zanzibar.jpg` | CC BY-SA 4.0 |
   | `X-TZZ` | `Zanzibar 1 Rupee banknote 1920.jpg` | Public domain |
   | `X-ETM` | `1932EthioBIrr.JPG` | CC BY 3.0 |
   | `X-KER` | `1cent BritishEastAfrica 1913.png` | CC0 |
   | `X-XTB` | `Tibetan Gaden Tangka.jpg` | CC BY-SA 3.0 |

## Proposed golden tests

Tolerance 1%: 100 `X-INO` in 1909 = 27.85 USD (C); 100 `SAR` in 1943 = 30.00 USD (B); 100 `X-KRJ` in 1895 = 10.18 USD (C); 100 `X-TZZ` in 1920 = 38.48 USD (B);
100 `X-ETM` in 1913 = 46.16 USD (C); 100 `X-KER` in 1913 = 32.43 USD (C).

## Quantitative impact

[REPORT.md](REPORT.md#quantitative-impact). Coverage only: no existing rate changes. Link changes touch `X-EAF` and `X-ATT`.

## Decisions needed

1. **Which to add.** Recommended: ranks 1 to 6.
2. **Codes.** Recommended: as in the table. `X-KRW` is close to `KRW`; `X-KRE` is free if that would confuse.
3. **The riyal:** extend `SAR` (recommended) or add a separate currency to 1951.
4. **Tibet: decided by the user, 2026-12-19.** Its issuer is Tibet. That needs an issuer code of the app's own, `X-TIB`, named "Tibet", beside `X-BYZ` and `X-BAB`
   in `scripts/data/overrides.ts`. The currency's code stays `X-XTB`.

## Documents to update

On integration: the M0 notes (a dated pass), BACKLOG.md and TODO.md if it lists missing currencies.

## Not checked

- From the text layer only: PARK, BELL, SYB 1913 on Uganda, and DIG p. 15. Read the page images before citing them.
- Printed page numbers for SYB 1896 (Zanzibar), SYB 1913 (Uganda) and SYB 1934 (Saudi Arabia).
- Whether the three pictures marked public domain are rightly marked. The 5 yang photograph comes from a Korean institute's website.
- No builders, tests or data checks were run on these proposals.

## Follow-up tasks

- Vietnam's cash from a colonial source, such as the *Note sur la circulation monétaire* of 1894.
- The Bukharan and Khivan tenga from Russian sources.

## Review (filled in by Claude Code)

2026-12-19: integrated, all nine, as the user decided. Departures from the proposal:

- **Pictures of the yang:** the 5 yang comes from an institute's website and the ¼ yang from an eBay dealer, whose photographs stay out (the user's decision, R-121). Cash coins photographed
  by Commons users are used instead. The won has a CC0 half won of 1905, and Hyderabad a clean photograph of both sides (CC BY 3.0).
- **The riyal in December 1933:** 23 to the pound at that month's 5.1159 dollars (Federal Reserve, _Banking and Monetary Statistics_, p. 681), 4.496 to the dollar.
- **Links:** Japan's yen to the Korean yen is now shown and not used to convert; the won leads into it instead.
- **Hyderabad and the Indian rupee:** the link between them is shown and not used to convert. The Indian rupee is much older, so it isn't Hyderabad's under a new name.
- **Local money:** the builder takes the newest currency in use as a country's own, so Hyderabad's rupee would have taken over India's published rates for 1916–1958. It and
  Zanzibar's two are now exempt, as Newfoundland's dollar was (`scripts/data/build-history.ts`). No existing currency's rates changed, apart from the riyal's new years.
- **Tibet:** its tangka starts in 1763, when the first were struck in Tibet, and lists no economy.

The text-layer quotes were looked up in their sources again: census, bulletin, year-books, Walsh and Bell all read as quoted. PARK is not cited in the app. Printed page numbers are still
missing for the year-books' Zanzibar (1896) and Saudi Arabia (1934).
