# R-117: Events for currencies in use, and events since 2000 (report, 2026-12-18)

For ChronoFX, task [R-117](../../BACKLOG.md#r-117). Builds on R-100. Researched and integrated by Claude Code (Opus 5.5) the same day.
**Derived** marks arithmetic of mine.

## Answer

The app gains 232 events in 103 currencies: 101 devaluations, 60 pegs, 59 floats, 11 revaluations and a floor. Of these, 181 are tier A and 51
tier B, and 141 are from 2000 on, where the app had 54. They are listed in [data/events.csv](data/events.csv) and held, with their quotes, in
`scripts/data/currency-events-modern.ts`.

Of the 57 currencies in use that had no event, 34 now have one or more. The other 23 are explained below.

25 of the events replace one held before, most of them to give its day, its rate or an official source. Two were wrong:

- **Slovak koruna, 2008:** the ERM II rate was 30.1260 to the euro from 29 May (ECB), not 33.8545.
- **Hryvnia, 2000:** the app had a devaluation. The IMF has none: on 22 February 2000 the central bank confirmed a float.

Other dates changed: Kuwait's return to a basket is 20 May 2007 (central bank), not 16 June; Venezuela's changes of 2011 and 2013 are 11 January
and 8 February (IMF); Argentina's band is 11 April 2025 (central bank).

## Why 23 have no event

Most are the latest name of an older currency, whose events are on the older one's line. "Bundesbank" is its list of each country's arrangement
as the IMF classed it (`bundesbank-metadata`), by page. No move was found for these; that isn't proof there was none.

| Code | Since | Why none |
| ---- | ----- | -------- |
| AFN | 2002 | Managed or floating since it was issued; only the IMF's label changed (p. 2) |
| BYN | 2016 | Managed, then floating; only the label changed. The rouble's falls of 2009–2015 are on BYR |
| EUR | 1999 | Has floated since its start. No dated change |
| GHS | 2007 | Managed or floating throughout (p. 98) |
| KGS | 1993 | Floated from its start in May 1993; later entries are labels (p. 138) |
| KHR | 1980 | Managed float from 1993, the first entry (p. 44); nothing dated found before it |
| MGA | 1983 | Floated in May 1994, when the Malagasy franc was the currency of account (p. 151); no change since |
| MRU | 2018 | Managed since it was issued (p. 160) |
| MZN | 2006 | Managed or floating since it was issued (p. 168) |
| PEN | 1991 | Has floated throughout. The float of 9 August 1990 belongs to the inti (p. 193) |
| RON | 2005 | Floating since it was issued; the float of November 2004 is on ROL (p. 199) |
| RSD | 2006 | Floating, then held steady in practice (p. 214). The changes of 2000–2001 are on YUM |
| SHP | 1917 | At par with sterling throughout, which the lineage shows |
| SLE | 2022 | Managed since it was issued (p. 217) |
| STN | 2018 | Carries on the dobra's euro peg of 2010, which is on STD (p. 211) |
| SYP | 2026 | Issued in January 2026; the devaluations of 2022 and 2023 are on X-SYL |
| TJS | 2000 | Managed since it was issued; no official day found for its falls (p. 237) |
| TRY | 2005 | Has floated throughout; the float of 22 February 2001 is on TRL (p. 249) |
| VES | 2021 | Managed since it was issued; no dated change found |
| XCG | 2025 | Took over the Antillean guilder's peg at par, which the lineage shows |
| ZMW | 2013 | Managed or floating since it was issued (p. 269) |
| XAU, XAG | | Metals, out of scope |

## Sources

| Source | Used for | Terms |
| ------ | -------- | ----- |
| IMF, exchange-arrangements reports, 1981–1999 and the overviews of 2012–2014, 2016 and 2017 | Dated changes by country | © IMF; short quotes |
| IMF, country reports, working and occasional papers, 2000–2025 | Single changes | © IMF; short quotes |
| Central banks and governments: the ECB, the Bank of Israel, the central banks of Argentina, Azerbaijan, Bolivia, Botswana, Brazil, Colombia, Czechia, Hungary, Iceland, Iraq, Kuwait, Libya, Nigeria, Russia, Slovakia, Suriname, Turkey, Ukraine, Uzbekistan and others; Argentine and Venezuelan law | Their own changes | Each site's; short quotes |
| Deutsche Bundesbank, _Metadata on the exchange rate statistics_ (2025) | Days with no better source, B | As recorded for R-100 |
| World Bank and CEPAL country reports; a few studies and a market report | Where the official text wasn't found, mostly B | Short quotes |
| Wikipedia | Where nothing else was found: Zimbabwe 1999–2007, the pataca, Cuba 2011 and 2021, Turkmenistan 2015, the Cayman dollar, the laws of Bahrain and Qatar, B | CC BY-SA; quoted |

Downloads are in the gitignored `.cache/research/R-117/` and `.cache/books/`.

## Rules followed

- R-100's: the date is the day the change took effect; small moves of a crawl, changes of a basket's weights and wider bands alone are left out.
- The IMF's changes of label ("stabilised", "crawl-like", and every entry dated 30 April 2008) are not events. Morocco's wider band of 2018 and
  China's new way of setting its daily rate on 11 August 2015 are left out for the same reasons.
- Events of one year and kind with only a month each are one event, with the months in the text (Congo 2000, Sudan 2018).
- Some events are from before 2000 for currencies outside the 57, beyond the task's scope. The same sources gave them with a full quote, so they were
  kept: China 1986–1994, Jordan 1988–1990, Slovakia, Hungary, Romania, Ukraine and others.
- Rates in SDRs are in the text only, as the catalog has no code for the SDR.

## Checks

- Every quote (256) was found in its source by `cite.ts`, on the page cited for PDFs.
- Rates were compared with the app's yearly averages. The ones that differ come from a change late or early in the year, or from a country with several
  official rates (Venezuela 2010 and Cuba 2022: the app's series follow the other rate).

## Doubts

- **Percentages** are as the source counts them. Some count local currency per dollar (Ethiopia 2017, Nigeria 2020), which gives a larger figure than
  the loss of value.
- **By year or month only:** 40 events have no day. South Sudan's float is "mid-December" 2015; its day is when the IMF reclassified it.
- **Egypt 2001:** the study dates the second change to September; the IMF's monthly rates move in August. The text names no month.
- **North Korea 2002:** one source says 1 August, another 1 July. Dated by year.
- **Macedonia 1997:** the World Bank says 15.5%, IMF papers of the time 14%.
- **Suriname 2016:** the debt office says 10 May; the IMF says March, seen only in a search result.
- **Slovakia 1998:** the central bank's 2 October is used; the IMF and the Bundesbank have the 1st.
- **Kazakhstan 2009:** the market report misprints its year as 2008. The IMF confirms early February 2009.
- **Scans:** Burundi 2002, Congo 1998–2001, Eritrea 2001, Iran 2002, Bangladesh 2003, Kazakhstan 1999 and Yugoslavia 2000 are read by OCR.

## Searched without a citable result

Cuba's floating rate of December 2025; Lebanon's 89,500 of 2024; Pakistan 1999 and May 2019; Morocco 25 April 2001; Bangladesh May 2025; Solomon Islands
2002; Venezuela March 2016; Fiji 20 January 1998; Zimbabwe's rate after 27 September 2024; Egypt's official rate of August 2001. The sources exist or
are reported, but couldn't be opened or saved.

## Files a person could download

Save each in `.cache/sources/` under the name given. Sites refused automated requests or answered with a bot check.

| Save as | What | Where |
| ------- | ---- | ----- |
| `areaer2000.pdf` … `areaer2011.pdf` | IMF, _Annual Report on Exchange Arrangements and Exchange Restrictions_, 2000 to 2011 | IMF eLibrary; 2009 is `https://www.elibrary.imf.org/fileasset/downloads/9781589068643.pdf` |
| `areaer2015.pdf` | The same, 2015 | IMF eLibrary |
| `areaer2019.pdf` | The same, 2019 | `https://www.elibrary.imf.org/fileasset/downloads/9781498324571.pdf` |
| `areaer2021.pdf` | The same, 2021 | `https://www.elibrary.imf.org/fileasset/downloads/9781513598956.pdf` |
| `areaer2023.pdf` | The same, 2023 | `https://www.elibrary.imf.org/fileasset/downloads/AEIEA2023001-S001.pdf` |
| `areaer2020.pdf`, `areaer2022.pdf`, `areaer2024.pdf` | The same, 2020, 2022 and 2024 | IMF eLibrary |
| `imf-pn0180.html` | Morocco, 25 April 2001 | `https://www.imf.org/external/np/sec/pn/2001/pn0180.htm` |
| `imf-pn01116.html` | Egypt, 2001 | `https://www.imf.org/external/np/sec/pn/2001/pn01116.htm` |
| `imf-pn06135.html` | Costa Rica, 17 October 2006 | `https://www.imf.org/external/np/sec/pn/2006/pn06135.htm` |
| `imf-pn0897.html` | Turkmenistan, 1 May 2008 | `https://www.imf.org/external/np/sec/pn/2008/pn0897.htm` |
| `imf-ury-2002.html` | Uruguay, 20 June 2002 | `https://www.imf.org/external/np/loi/2002/ury/02/index.htm` |

The yearly reports matter most: they would date to the day the events that have only a year, and settle most of the list above.
