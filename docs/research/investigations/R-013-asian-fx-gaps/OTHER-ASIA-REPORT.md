# R-013: remaining Asian economies (research report, 2026-12-17)

For ChronoFX, task R-013 from `BACKLOG.md`. Builds on [REPORT.md](REPORT.md) and [HANDOFF.md](HANDOFF.md) (Japan and Thailand), which are unchanged. China is out of scope.
Researched by: Claude Code (Opus 5.5), as a research agent.

Baseline: revision `1aac62f5`, history `history-b6709f643017`. Every figure is in [data/other-asia-fx.csv](data/other-asia-fx.csv), with its formula, source, check, tier and the app's value.

Conventions: tiers as the app's. Rates are units of the currency per US dollar. **Derived** marks arithmetic of mine. "Image-checked" means read from the page image. "Text layer" means the page image was not read. Page numbers are printed ones unless marked PDF. Downloads are in the gitignored `.cache/research/R-013/`.

## Headline findings

1. **The Indochinese piastre (Cambodia, Laos, Vietnam) can be filled for 1917–1930 from the colony's own statistical yearbooks.** They print the dollar in piastres for 1923–30 and the piastre in gold francs for 1913–22. Cambodia 1931–40 and 1946–54 was already filled.
2. **Nepal has a printed annual series** of the market rate against the Indian rupee for 1933–51, except 1935, 1936 and 1940. The app's 1939 value is 8% above it.
3. **Afghanistan 1936–54 can be filled** from the 4-per-rupee peg and the IMF's 16.80 of October 1949. 1927–29, 1931 and 1933–34 stay gaps.
4. **The app's afghani for 1955–73 looks wrong.** Outside the years of change it is 0.8598 times the IMF's official rate: 14.4451 against 16.80, 17.1966 against 20, 38.6923 against 45.
5. **Indonesia 1946–49:** the Dutch-held areas' guilder was at par with the Netherlands guilder. No dollar rate was found for the Republic's own rupiah (ORI).
6. **Macau 1950–66** is about 5.75, from 5 escudos to the pataca. The evidence for 5 escudos is secondary.
7. **Vietnam:** IMF reports give the đồng's official rates for 1978–82. South Vietnam's official rates can be filled for 1962–66, 1970 and 1975, and roughly for 1971–74.
8. **Mongolia:** about 4.03 for 1943–49 and 4.00 for 1950–54. Most earlier years stay gaps.
9. **Cambodia 1975–79:** no rate. The state abolished money.

## What was really missing

| Economy | Listed gap | State in `history.json` |
| --- | --- | --- |
| Afghanistan (AFA) | 1927–54 | 1935 present. 1927–34 and 1936–54 missing |
| Nepal (NPR) | 1933–51 | 1939 present (D). The rest missing |
| Indonesia (X-IDP, X-NIG) | 1946–49 | Both missing |
| Mongolia (MNT) | before 1955 | 1925–54 missing |
| Cambodia (X-ICP, X-KHL) | before 1954 | 1931–40 and 1946–54 present. 1917–30 and 1941–45 missing |
| Cambodia | 1975–79 | No rate. X-KHL 1975 also missing |
| Vietnam (X-SVP, X-VNL, VNN) | before 1983 | X-SVP 1955–61 and 1967–69 present. X-SVP 1962–66 and 1970–75, X-VNL 1975–77 and VNN 1978–82 missing. North Vietnam's đồng is not in the catalogue (R-024) |
| Macau (MOP) | 1950–66 | All missing |

## Sources found

| Key | Source | Licence or terms | Use | URL |
| --- | --- | --- | --- | --- |
| ASI1 | Gouvernement général de l'Indochine (1927), *Annuaire statistique de l'Indochine, 1913 à 1922*, p. 155 (PDF 83) | "Domaine public" (Aix-Marseille library record for the series) | Shippable | <https://seadelt.net/Asset/Source/Document_ID-3_No-01.pdf>; record <https://odyssee.univ-amu.fr/items/show/791> |
| ASI2 | The same (1931), volume for 1923–1929, pp. 204–207 (PDF 102–103) | As above | Shippable | <https://seadelt.net/Asset/Source/Document_ID-244_No-01.PDF> |
| NRB3 | Maskay, N. M. (2007), *A Study of the Trends in the Nepalese-Indian Currency Exchange Rate during the Period of 1932–1960*, NRB/WP/3, p. 12 (PDF 15) | © Nepal Rastra Bank; no open licence seen | Figures with citation; see decisions | <https://www.nrb.org.np/contents/uploads/2019/12/NRB_Working_Paper-NRB-WP-03-Aug_2007_A_Study_of_the_Trends_in_the_Nepalese-Indian_Currency_Exchange_Rate_during_the_Period_of_1932-1960-Nephil_Matangi_Maskay.pdf> |
| AR1950 | IMF, *Annual Report 1950*, pp. 53–54, 88–89 | © IMF; already cited by the app | Figures with citation | `imf-ar-1950` in `cite.ts` |
| AR1961–76 | IMF, *Annual Reports* 1961–63, 1973–76 | As above | Figures with citation | `imf-ar-…` |
| AREAER | IMF, *Annual Report on Exchange Arrangements* 1981–83, Viet Nam | As above | Figures with citation | `imf-areaer-…` |
| ER | IMF, Exchange Rates dataset, USD per SDR, annual average (used for X-VNL 1977 and as a check) | IMF data terms, as the app's ER source | Shippable as now | `https://api.imf.org/external/sdmx/2.1/data/IMF.STA,ER/USA.USD_XDR.PA_RT.A` |
| IFDP9 | Lang (1972), Federal Reserve IFDP 9, pp. 5–10 | US government work | Shippable | `frb-ifdp-9` |
| SYB55 | UN, *Statistical Yearbook 1955*, pp. 380, 388–389, 462, 464 | No licence stated; already cited | Check, figures | `un-syb-1955` |
| BIS | BIS, WS_XRU, Viet Nam, end of period | As the app's BIS source | Check, derived | `bis-xru.csv` |
| CIA56 | CIA, *OCI Handbook: Mongolian People's Republic* (1956), CIA-RDP79T01049A001600050001-8, PDF 2 | US government work | Shippable | CIA reading room, by document number |
| CIA45 | CIA translation of a Tokyo book of January 1945, CIA-RDP80-00809A000600330462-2, pp. 4–5 | Translation by US government; the Japanese book's rights not checked | Figures with citation | CIA reading room, by document number |
| CAM | "The Demise of Afghanistan's Jewish Community and the Soviet Refugee Crisis (1932–1936)", *Iranian Studies*, note 7 | © publisher; note read on the abstract page | Figures with citation | <https://www.cambridge.org/core/journals/iranian-studies/article/abs/demise-of-afghanistans-jewish-community-and-the-soviet-refugee-crisis-19321936/AB0D4D87BD579A292FAE649C0C330D3B> |
| MAC | *The Macau Economy*, ch. 4; author not identified | Not stated | Check only | <https://www.macaudata.mo/macaubook/book219/html/03301.htm> |
| LIG | liganda.ch, monetary history tables | Not stated | Check only; dates of changes | <https://liganda.ch/ligmohi/AF_ccyunit.html> and sister pages |
| SGN | Saigon black-market table, after Reedy, *IBNS Journal* 22(2) | Not stated | Check only | <https://art-hanoi.com/library/rates/> |

## Main tables

### Indochinese piastre (X-ICP), 1917–1930 and 1941–45

Image-checked.

| Year | Printed | Proposed | Tier |
| --- | --- | --- | --- |
| 1917 | 3.25 gold francs | 1.594 | B |
| 1918 | 3.92 | 1.321 | B |
| 1919 | 4.58 | 1.131 | B |
| 1920 | 4.19 | 1.236 | B |
| 1921 | 2.64 | 1.962 | B |
| 1922 | 2.82 | 1.837 | B |
| 1923–30 | 1.93, 1.92, 1.77, 1.84, 1.99, 2.01, 2.22, 2.56 piastres per dollar | as printed | A |

- 1923–30: ASI2 p. 206, table VIII: "Valeur du dollar-or en piastres (moyenne par mois) de 1923 à 1930". Its note: "D'après le prix de vente par la Banque de l'Indochine à Saigon des traites à vue sur New-York." These are annual averages of a bank's selling rate, published by the government. A, because an official source prints the dollar rate itself.
- 1917–22: ASI1 p. 155, table IV: "Valeur de la piastre en francs-or". Its note says each value is 5.18 times the piastre in paper francs, divided by the gold dollar in paper francs. So **derived**: 5.18 ÷ the printed value. B, because one step of arithmetic is mine. The underlying rate is the government's daily official one, which followed the bank's selling rate (p. 151).
- 1941–45: the 10-franc peg lasted to December 1945 (LIG). With the app's franc it gives 5.00 for 1941–44 and 4.95 for 1945, **derived**. D and optional: a nominal rate under Japanese occupation, with no dollar dealings found.

### Nepal (NPR), 1933–51

NRB3 appendix 1, image-checked: "Data are obtained from Pant (1964) for 1926 - 1959." and "Data for 1935, 1936 and 1940 were not available." Annual averages (p. 5) of a "flexible, market determined exchange rate, free of government control" (p. 2).

| Year | NPR per INR | NPR per USD (derived) | Year | NPR per INR | NPR per USD (derived) |
| --- | --- | --- | --- | --- | --- |
| 1933 | 1.29 | 4.159 | 1944 | 0.91 | 3.020 |
| 1934 | 1.31 | 3.456 | 1945 | 0.83 | 2.755 |
| 1937 | 1.44 | 3.862 | 1946 | 0.71 | 2.355 |
| 1938 | 1.44 | 3.946 | 1947 | 0.84 | 2.785 |
| 1939 | 1.48 | 4.447 | 1948 | 1.03 | 3.414 |
| 1941 | 1.28 | 4.247 | 1949 | 1.04 | 3.754 |
| 1942 | 1.24 | 4.116 | 1950 | 1.04 | 4.952 |
| 1943 | 0.96 | 3.186 | 1951 | 1.09 | 5.190 |

C: a central bank paper quoting a 1964 dissertation, with no independent series, turned into dollars through the rupee.

### Afghanistan (AFA), 1927–54

| Year | Proposed | Basis | Tier |
| --- | --- | --- | --- |
| 1930, 1932 | 6.06, 12.90 | 2.17 and 3.4 per Indian rupee, derived. CAM: "Between 1930 and 1932, the Afghani fell from 2.17 to 3.4 against the Indian rupee", citing a 1937 economic report. Market or official not stated | D, optional |
| 1936–46 | 10.66 to 13.28 | 4 per Indian rupee, derived, as the app has for 1935 | C |
| 1947–48 | 13.26 | The same. LIG has 13.44 in April 1947 and 14.17 in December 1948, so it may be up to 6% low | D |
| 1949 | 14.57 | 291 days at 14.000 and 74 at 16.800, derived | C |
| 1950–54 | 16.80 | Official buying rate | C |

AR1950 p. 88, image-checked: "AFGHANISTAN Oct 19 1949 Afghani 5.952 7.143 16.800 14.000", with note a, "Official buying rate." These are official rates beside a free market in Kabul, hence C. 1950–54 rests on no change being recorded until 1956 (LIG).

### Indonesia, 1946–49

AR1950 pp. 53–54 (p. 53 image-checked, p. 54 text layer): "the official exchange rate of that area had been kept at par with that of the Netherlands since shortly after the end of the war. Accordingly, the Indonesian guilder was devalued in September 1949 to the same extent as the Netherlands guilder." So X-NIG = NLG: 2.645, 2.648, 2.655 and 2.896. C: official, for areas under Dutch control, and "shortly after" leaves early 1946 open.

The Republic issued its own money from October 1946. I found no dollar rate for it, so X-IDP 1946–49 stays a gap.

### Macau (MOP), 1950–66

Wikipedia's table gives 5 escudos from 1949 and 4.75 from 1967. LIG dates the change to 19 September 1949. **Derived**, escudo ÷ 5: 5.75, with 5.71 in 1958–59. C: an official cross rate from secondary sources, with no decree found. MAC says only "a realigned official rate of one pataca exchanged for 5.5 escudos" and that in 1949 "the pataca also devaluated in order to maintain a stable exchange rate with the Hong Kong dollar".

### Vietnam

| Currency, years | Proposed | Basis | Tier |
| --- | --- | --- | --- |
| X-SVP 1962–65 | 60 | BIS year-ends of 59.7. The BIS figure is 0.995 of the official rate when that is known (34.82 for 35, 117.41 for 118), so 60, derived | C |
| X-SVP 1966 | 91.3 | 60 to 17 June, then 118 (80 plus a 38 surtax, IFDP9 p. 5). Day from LIG | C |
| X-SVP 1970 | 118 | IFDP9 p. 5: "This rate remained unchanged until October 1970". The parity stayed at 118, with a parallel 275 (p. 7) | C |
| X-SVP 1971–74 | 275, 437.5, 507.5, 617.5 | The import rate for 1971, then midpoints of year-end rates, derived | D, optional |
| X-SVP 1975 | 755 | AR1975 p. 70, image-checked: "Viet-Nam piastre 755.00", in the table for 30 June 1975 | C |
| X-VNL 1975, 1976, 1977 | 1.51, 1.85, 1.825 | LIG; AR1976 table for 30 June 1976, p. 72, "South Viet-Nam dong 1.85" (image-checked); LIG's 2.131 per SDR, derived | D, C, D |
| VNN 1978 | 2.17 | Dated quotation, 3 May 1978 | C |
| VNN 1979 | 2.023 | Midpoint of BIS year-ends (2.034, 2.012), derived | D |
| VNN 1980 | 2.069 | 309 days at 2.012 (end of 1979), 57 at 2.379, derived | C |
| VNN 1981 | 5.755 | 186 days at 2.59 (midpoint of 2.379 and 2.8), 179 at 9.045, derived | C |
| VNN 1982 | 9.35 | Midpoint of 9.045 (July 1981) and 9.660 (31 December 1982), derived | C |

AREAER 1981 p. 446 (image-checked): "On May 3, 1978 … a new currency, the Vietnamese Dong, was introduced, with an official exchange rate of D 2.66358 = SDR 1, equivalent to D 2.17 = US$1". AREAER 1982: "On July 6, 1981 the official rate for the dong was adjusted to D 10.37883 = SDR 1; and the middle rate for the U.S. dollar was changed to D 9.045 = US$1" (p. 468), from 2.8 (p. 470). I used dollar rates, not the SDR pegs, because the IMF says "the exchange rate between the dong and the U.S. dollar has been maintained within relatively narrow margins, while the rate for the SDR has been left to fluctuate". C except 1979, because the rates were administered and premiums applied to many transactions.

South Vietnam's free market was far above the official rate. IFDP9 table II (image-checked) averages 393 for 1970 and 383 for January to November 1971, derived.

### Mongolia (MNT), before 1955

| Years | Proposed | Basis | Tier |
| --- | --- | --- | --- |
| 1926–27 | 2.16 | 0.90 rouble per tögrög, with the app's rouble | D, optional |
| 1929 | 2.02 | 0.96 rouble | D, optional |
| 1943–49 | 4.033 | 1.314 roubles at 5.300 per dollar, derived | D |
| 1950–54 | 4.00 | The app's 1955 rate carried back | C |

- CIA45 p. 5, image-checked: "The gold standard replaced the silver in 1928. The rate of exchange increased from one tugrik equaling 90 kopeks to one tugrik equaling 96 kopeks. At present, 1943, one tugrik equals one ruble and 31 kopek, in Soviet money."
- CIA56, image-checked: "One tugrik to 1.314 rubles. Based on a ruble-dollar relationship, one tugrik is equal to US$ .248."
- AR1950 p. 89, image-checked: "U.S.S.R. Feb 28 1950 Ruble 0.250 0.189 4.000 5.300".

1928 is left out because the rate changed at an unknown date. 1930–42 stays a gap: the app has no rouble rate, and CIA45 (p. 1, read by OCR) also gives US$.5146 for 1940, which does not fit 1.31 roubles.

### Cambodia, 1975–79

- X-KHL 1975: AR1975 p. 69, image-checked: "Khmer Republic riel 1,675.00", a market rate in the table for 30 June 1975. Footnote 2 reads "Latest market rates available", so it probably dates from before April. D.
- April 1975 to March 1980: **no rate**. LIG records a government resolution of 30 May 1975 abolishing money and banking, and a new riel on 20 March 1980, defined as 1 kg of rice. The app's own link note says the country "had no monetary system". The UN's 4 per dollar for 1974–79 repeats the 1980 rate and should be rejected.

## Comparison with the app

| Currency, year | App now | Source here | Difference | Note |
| --- | --- | --- | --- | --- |
| NPR 1939 | 4.808 (D) | 4.447 | −7.5% | The app's 1.60 per rupee is not an annual average |
| NPR 1952–55 | 6.095 (C), 7.095 (A), 8.31 (A) | 6.24, 7.33, 7.81, 8.43 | +1% to +20% | The app has official rates; these are market rates. Keep the app's |
| AFA 1955, 1957–62 | 14.445, 17.197 (C) | 16.80, 20.00 | +16.3% | See headline 4 |
| AFA 1964–73 | 38.692 (C) | 45.00 (par value agreed March 1963) | +16.3% | The same factor |
| MOP 1949 | 4.686 (C) | 4.889 | +4.3% | 5 escudos after the September devaluation |

## Quantitative impact

- **New currency-years:** 99 to add, after the user's decisions of 2026-12-17: the 95 recommended and X-SVP 1971–74. The other 12 marked optional here are left out. One value replaced (NPR 1939), and MOP 1949 if approved.
- **By tier, to add:** A 8, B 6, C 70, D 15. Counts come from the CSV's `decision` column.
- **Representative results** (derived): 100 Nepalese rupees in 1946 become US$42.47, where the app now has no rate. 1,000 piastres in 1926 become US$543. 100 afghanis in 1950 become US$5.95. 100 patacas in 1960 become US$17.39.
- **Largest correction, if approved:** the afghani of 1955–73. 1,000 afghanis in 1957 would be US$50.00, not US$58.15 (−14%).
- **Risk:** X-ICP would step from 2.56 (1930) to the app's 2.55 (1931), so there is no break. NPR 1951 to 1952 goes from a market 5.19 to an official 6.095, which should be noted in the app. No builder or test was run.

## Cross-checks done

- **Piastre:** the same method gives 2.072 for 1913 and 2.000 for 1916, against the app's 2.070 and 2.020. 1914 is 3.6% apart. For 1917–22, the printed paper-franc averages with the app's franc agree within 3%. The UN prints 45.04 cents for 1929, or 2.220, the same as ASI2.
- **Nepal:** the app's 1955 value is within 1.5% of the series. A US country study's range of 71 to 177 rupees equals the table's extremes, but probably has the same root.
- **Indonesia:** SYB55 p. 462 (image-checked) prints 37.59 cents for 1948 and to August 1949, then 26.25. That is 2.660 and 3.810, within 0.3% of par with the guilder.
- **Macau:** 5.75 is 0.6% above the Hong Kong dollar's 5.714. **The UN's trade tables do not confirm it.** Imports in patacas divided by imports in dollars give 4.78 for 1951 and 7.37 for 1952 (344.3 ÷ 72.0 and 294.9 ÷ 40.0). For 1937, 1938 and 1948 they give 3.27, 3.34 and 3.96, close to the Hong Kong dollar and not to the app's 4.05, 4.10 and 4.52.
- **Vietnam:** the UN's IMF-based 1981 figure is 5.884, 2% above mine. Averages through the SDR pegs give 2.062, 2.098, 5.760 and 9.401 for 1979–82, all within 2%. The IMF has 475 on 16 July 1973 and 620 on 12 July 1974, against midpoints of 507.5 and 617.5.
- **Mongolia:** 1.314 ÷ 5.300 = 0.2479, which is the CIA's printed .248.

## Problems found in sources

- The IMF kept South Vietnam's piastre at 35 in its accounts to 1966, although the BIS shows about 60 from 1962. LIG follows 35. I prefer 60, but the date of the 1962 change is not sourced.
- BIS year-ends for 1975–79 fit 8 new đồng per VND unit, not the 10 that fits 1983–84.
- SGN and IFDP9 disagree on the Saigon black market: 405 against 350 for August 1971.
- LIG has the tögrög at par with the rouble throughout, which would give 5.30 for 1946–49. Both CIA papers say 1.31.
- NRB3 gives 1.28 Nepalese rupees per Indian rupee for 1926–32. The app's X-NPM uses 1.20 for 1919–31.

## Unverified leads

- Guha (1964), "Economic Development of Afghanistan—1929–1961". A search extract gives about 9–10 afghanis per dollar in 1934 and 13.04 in the war. The site refused access (403).
- Pant (1964), the dissertation behind the Nepal series. Not searched for.
- IMF, *Annual Reports on Exchange Restrictions* 1950–77. The archive.org copies are for lending only and were not opened.
- A CIA report of free-market rates in Batavia on 31 December 1948. A search extract shows about 11.80 for the US dollar. The page gave no readable text.

## Gaps

| Gap | What would settle it |
| --- | --- |
| AFA 1927–29, 1931, 1933–34 | The India Office economic report (IOL L/PS/12/1552), or Fry's *The Afghan Economy* |
| NPR 1935, 1936, 1940 | Nothing known; the source itself says not available |
| X-IDP 1946–49 | A Bank Indonesia history of 1945–49 |
| MNT 1925, 1928, 1930–42 | Soviet or Mongolian bank bulletins |
| MOP decree of 1949 | The Macau official gazette, or Banco Nacional Ultramarino's records |
| X-SVP 1962 date, 1971–74 averages | IMF exchange restrictions reports |

## Searched without result

- UN yearbooks 1957–61 (OCR text): no Nepal, Afghanistan, pataca or Mongolia in the exchange tables. League yearbooks 1929–44: no annual piastre rate before 1930.
- Clio Infra: nothing for Macau, Afghanistan before 1955, Mongolia or Cambodia.
- Web searches for the pataca decree, afghani tables of the 1930s and 1940s, tögrög and rouble rates, North Vietnam's dollar rate, and the ORI: no primary source.
- Bassino and Nakagawa's paper on Indochina's exchange rates describes the yearbook series but prints no annual rates.
- IMF eLibrary: 403, as recorded in REPORT.md.
