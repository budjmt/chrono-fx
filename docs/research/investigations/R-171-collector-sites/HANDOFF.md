# R-171 handoff: the twelve strongest currencies the catalogue lacks

| Field | Value |
| ----- | ----- |
| Task | R-171 |
| From | Claude Code (Claude Opus 5.6), with four research subagents |
| Date | 2026-12-25 |
| Checkout and baseline | `main` at `2cc030e1`; nothing in the app changed |
| Report | [REPORT.md](REPORT.md) (the comparison with the collectors' sites); the evidence for each currency is in [notes/](notes/) and [data/](data/) |

## Outcome

All twelve lines of the report's table 1 can be added: thirteen new entries, and `YER` carried back from 1990 to 1964. Two are thin (the Azerbaijani rouble and the first North Vietnamese đồng), and the Armenian rouble needs a choice about its unit.
On the way, four faults or doubts turned up in entries the app already has (below).

## Acceptance criteria

| Criterion | Met? | Evidence |
| --------- | ---- | -------- |
| S1, quotes and locators | yes | The notes. Some sources were read as text only, or are web pages without printed pages; the notes say which |
| S2, compared with the app | partly | Codes and neighbouring values were checked against the baseline. No build was run with the entries in |
| S3, tiers with reasons | yes | The notes, with the changes under "Departures" |
| S4, what could not be found | yes | The last section for each currency in the notes |
| S5, files | yes | This folder |

## Proposed entries

The codes were checked as unused in `catalog.json` on 2026-12-25. Tiers are in brackets.

| Code | Name | Years | Values | Evidence |
| ---- | ---- | ----- | ------ | -------- |
| `YER` (extend) | Yemeni rial | from 1964 | Rials per dollar: 1.40 in 1964 (D); 1.462 in 1965 to 5.0 in 1972 (B, market); 4.611 in 1973, 4.5625 for 1974–82, to 9.76 in 1989 (B) | [notes](notes/arabia-north-africa.md), [rates](data/arabia-north-africa-yemen-rial.csv), [prices](data/arabia-north-africa-yemen-cpi.csv) |
| `X-YEM` | Yemeni silver riyal | 1924–1964 | 23.389 g of silver, as the Maria Theresa thaler (C) | [notes](notes/arabia-north-africa.md), [data](data/arabia-north-africa-yemen-silver-riyal.csv) |
| `X-DZB` | Algerian budju | 1822–1851 | 1.85 francs in the 1820s (B); 1.80 in trade from 1830 (C), the tariff being 1.86 | [notes](notes/arabia-north-africa.md), [data](data/arabia-north-africa-budju.csv) |
| `X-SDM` | Mahdist dollar | 1885–1898 | 20.5 g of silver in 1885 (C); 17.6 g in 1887 (D); a fifth of a thaler about 1895 (B); 1896–98 held from it (D) | [notes](notes/arabia-north-africa.md), [data](data/arabia-north-africa-mahdist-dollar.csv) |
| `X-CNC` | Chinese customs gold unit | 1930–1948 | US$0.40 in 1930 (A); 0.405, 0.388, 0.504, 0.658, 0.676, 0.671, 0.666 for 1931–37 (B); 2.30 to 2.707 yuan for 1938–41 (C); 20 yuan from 1942 (B) | [notes](notes/east-asia.md), [data](data/east-asia-customs-gold-unit.csv) |
| `X-CNE` | Chinese Northeast yuan | 1945–1948 | 11 yuan in 1946 (C); 11.5 in 1947 (C) and 1948 (B) | [notes](notes/east-asia.md), [data](data/east-asia-northeast-yuan.csv) |
| `X-JPB` | Okinawan B yen | 1945–1958 | Per dollar: 10 in 1945 (D), 50 in 1947–48 (C), 140 in 1949 (C), 120 in 1950 (B) and to 1958 (A). 1946 at par with the yen (C) | [notes](notes/east-asia.md), [data](data/east-asia-b-yen.csv) |
| `X-MUL` | Livre of the Isles of France and Bourbon | 1723–1839 | Per Spanish dollar: 3.6 for 1729–59, 7.5 to 22.95 in paper for 1760–66, 5.3 in 1767, 6 from 1771, 10 from 1781 (B); paper of the 1790s apart (B to D) | [notes](notes/ocean-caucasus-tuva.md), [data](data/ocean-caucasus-tuva-livre.csv) |
| `X-AZR` | Azerbaijani rouble | 1918–1923 | Per pound: about 421 in 1919 (D), 769,000 in November 1921 (C); 2,000,000 per dollar in April 1922 (C) | [notes](notes/ocean-caucasus-tuva.md), [data](data/ocean-caucasus-tuva-azerbaijani-rouble.csv) |
| `X-AMR` | Armenian rouble | 1919–1923 | Per dollar: 175 in 1919 (D), 560 to about 28,000 within 1920 (E for the year), 178,571 in April 1921 and 3,000,000 by its end (E for the year) | [notes](notes/ocean-caucasus-tuva.md), [data](data/ocean-caucasus-tuva-armenian-rouble.csv) |
| `X-XTU` | Tuvan akşa | 1935–1944 | 1 Soviet rouble at issue (B); 3.5 at the end (B); held at par between (D) | [notes](notes/ocean-caucasus-tuva.md), [data](data/ocean-caucasus-tuva-tuvan-aksa.csv) |
| `X-IDB` | West Irian rupiah | 1963–1973 | Per dollar: 3.62 for 1963–64 (B) and 1965 (C), 35 in 1966 (E), 15 in 1967 (D), 29.6 in 1968 (D), 32.6 in 1969 (C), 23.66 in 1970 (C), 20.70 in 1971, 21.96 after (B) | [notes](notes/south-east-asia.md), [data](data/south-east-asia-west-irian-rupiah.csv) |
| `X-IDK` | Riau rupiah | 1963–1964 | 3.06 per dollar (A in 1963, B in 1964) | [notes](notes/south-east-asia.md), [data](data/south-east-asia-riau-rupiah.csv) |
| `X-VNT` | North Vietnamese đồng (1946–1951) | 1946–1951 | Per Indochinese piastre: 1 in 1946 (B), 1.75 about 1948 (D); none for 1947 and 1949–50 | [notes](notes/south-east-asia.md), [data](data/south-east-asia-first-vietnamese-dong.csv) |

Links, in old units per new unit unless said otherwise:

| Link | Date | Ratio | Tier |
| ---- | ---- | ----- | ---- |
| `X-ATT` → `X-YEM` | 1924 | 1 | C |
| `X-YEM` → `YER` | 1964 | 1, an inference; no source states it | D |
| `X-DZB` → `X-DZR` | 1851 | 1 / 1.86, by the tariff of 1830 | B |
| `X-CNC` → `X-CNG` | 1948-08-19 | 150,000 | B |
| `X-CNM` → `X-CNE` | 1945-12 | 1 | B |
| `X-CNE` → `X-CNG` | 1948-08-19 | 300,000 | A |
| `JPY` → `X-JPB` | 1948-07-21 | 1, in the Ryukyus only | B |
| `X-JPB` → `USD` | 1958-09-16 | 120 | A |
| `X-MUL` → `X-MUD` | 1810-12-06 | 10 | B |
| `X-MUL` → `X-REF` | 1839-07-16 | about 2; the ordinance was not seen | C |
| `X-AZR` → `X-XTR` | 1923-01-10 | 100 | A |
| `X-AMR` → `X-XTR` | 1923-01-10 | 150, in the notes of 1922, not those of 1919–21 | A |
| `X-XTU` → Soviet rouble | 1945-01-01 | 1 / 3.5 | B |
| `X-IDB` → `IDR` | 1971-02-18 | 1 / 18.9 | A |
| `X-XMB` → `X-IDK` | 1963-10-15 | 1 | A |
| `X-IDK` → `X-IDP` | 1964-07-01 | 1 / 164.17 | C |
| `X-ICP` → `X-VNT` | 1946-01-31 | 1; the piastre stayed in use | B |
| `X-VNT` → `X-VNO` | 1951-05-12 | 10 | A |

The Mahdist dollar has no known ratio to what came after it. The West Irian rupiah followed the New Guinea gulden at par, which the catalogue lacks.

### Departures from the notes

- **West Irian, 1966–67.** The notes put both years at 35, tier D. That is 3.5 times an official rate of 10. The source gives the 350 per cent as a level the black market rose to, and the official rate of 1966 is disputed, so 1966 is E here.
  For 1967 the way through Jakarta, used for 1968 and 1969, gives 14.96 (derived: the app's 149.583 rupiah to the dollar ÷ 10), so 1967 is 15, D.
- **Armenia, 1920 and 1921.** One figure for a year in which money lost most of its value is E.

## Faults and doubts in entries the app has

1. **`X-VNO`: 100 to 1 is wrong for 1951.** `older-currencies.ts` quotes Wikipedia. Decree 20/SL of 1951-05-12 says ten: "nay ấn định một đồng Việt Nam do Ngân hàng Quốc gia Việt Nam phát hành có giá trị bằng mười đồng do Bộ Tài chính phát hành"
   (quoted by Nguyễn Anh Huy, 2021, p. 39, page image). Tertrais agrees.
2. **`YDD` → `YER`: a better source.** The link is C, on a Wikipedia sentence marked "citation needed". The IMF's report for 1991, p. 547, gives "at YRls 26 = YD 1", from 1990-05-04. Tier A; the report is already in `cite.ts`.
3. **`X-CNM` → `X-CNU`** stands in for the Northeast yuan, and should give way to the two links above.
4. **`X-IDP`, 1963–64: a doubt.** The app has the official 45 to the dollar for all of 1963. The US Commerce Department gives a working rate of 315 from 1963-05-27 (_International Commerce_, 1963-09-23, p. 27). This is [R-172](../../BACKLOG.md#r-172).

## Quantitative impact

- **Coverage:** thirteen currencies, and 26 years more of the Yemeni rial (1964–89). North Yemen would get prices from 1972.
- **Changed values:** none, apart from the links above. The Northeast yuan converts to dollars only in 1947, because `X-CNU` has no rate for 1946 or 1948. The akşa needs a rate for the Soviet rouble, which the app has for 1924–29 and from 1936.
- **Not measured:** the effect on real conversions, since no build was run.

## Decisions needed

1. **Which to add.** Recommended: all.
2. **Armenia.** Notes of a new unit replaced the first ones at the end of 1921, and no source seen gives the ratio. Recommended: one entry, 1922 empty, the 150 of 1923 marked as being in the new notes. The alternative is two entries.
3. **Wording on West Irian and Okinawa.** Neither is in [sensitivities.md](../../../sensitivities.md). Recommended: "issued by Indonesia for the territory it administered from 1 May 1963", with Indonesia as issuer; for the B yen "issued by the United States military government in the Ryukyu Islands", with Japan as issuer.
   Have the `cultural-sensitivity-reviewer` read both, and the Caucasus and Tuva entries, before they go in.

Settled by the usual rules, and easily reversed: what trade paid rather than the official rate (West Irian 1966–70, the B yen in 1949, the budju from 1830, Riau's 164.17); the lower tier where in doubt.

## Documents to update on integration

BACKLOG.md, m0-data-sources.md (a dated pass), sensitivities.md, `licences.ts` for each new source, and golden tests for each rate above.

## Not checked

- **Symbols.** Only the two rupiahs (`IB Rp.`, `KR Rp.`), the đồng (`đ`), the B yen (`¥`) and the customs unit (`G.U.`, in English) were met in writing of the time. The others need a search.
- **Terms.** Not read for the Okinawa and Taiwan archives, Michigan State University and the Chongqing branch of the People's Bank.
- **Sources not open to us:** Job's article on the Mahdist coins (1920), Đặng Phong's economic history (vol. 1), Indonesia's Penetapan Presiden 3/1964, the French tariff of 1830 for Algiers. Each would firm up one entry.

## Review (Claude Code, 2026-12-25)

These were read again on the page image, or in the text where marked, against the notes. Every one agreed.

| Currency | Read again |
| -------- | ---------- |
| Yemen | World Bank 1973, table 9.2; the UN workbook, row 647 (data file); IMF 1991, p. 547 (text) |
| Algeria | Marcel, p. 454; Pamuk, p. 183 (text); the web page behind 1.80 (text) |
| Sudan | Slatin, pp. 541–542; Wingate, p. 595 |
| Customs gold unit | Becker, p. 156; China Year Book 1939, p. 30; China Handbook 1950, p. 471 |
| Northeast yuan | the US report, p. 3; the Presidential Gazette of 1948-08-20 |
| B yen | the mission's report, p. 34; Ordinance 6 |
| Livre | Laporte, p. 117; d'Unienville, p. 357; Prentout, p. 210 |
| Caucasus | Yurovsky, p. 58; FO 416/70, p. 51; Hovannisian, p. 10; _Near East Relief_, 1922-01-28, p. 4 |
| Tuva | Kharunova and Kharunov, for 3.5 (text); the decree as quoted by TIGPI (text) |
| West Irian | Garnaut and Manning, p. 33; both decrees (text); the 32.60 (text) |
| Riau | the decree, for 3.06 and 14.70 (text); liganda for 164.17 (text) |
| Đồng | decree 20/SL in Nguyễn Anh Huy, p. 39; Tertrais (text) |

Verdict: ready for the user's decision. Not integrated.
