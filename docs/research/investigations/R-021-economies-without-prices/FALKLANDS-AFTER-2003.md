# R-021 · The Falklands' retail prices after 2003, in 1989, and before 1973

Research agent (Claude Code subagent), 2026-12-10. Research only: no data, code or authoritative document was
changed. Downloads are in the gitignored `.cache/research/R-021/falklands/`.

**Question.** Is there an openly usable, citable source for Stanley's Retail Price Index for the years the app
lacks: 1989, 2004 to the present, and before 1973? The app has the ILO _Year Book of Labour Statistics_ for
1973–88 and 1990–2002 and the UN _Statistical Yearbook_, 52nd issue, for 2003 ([ILO-YEARBOOKS.md](ILO-YEARBOOKS.md),
`scripts/data/sources/ilo-yearbooks.ts`).

**Answer.** No. No open source found prints a Stanley index level for any year after 2003, for 1989, or before
1972. Three more ILO editions (2004, 2005 and 2007) were read from the page images. They confirm the series to
2003, and they print 2003, 2004 and 2004–06 respectively as not available. The CIA _World Factbook_ (public
domain) gives two isolated annual rates after 2003, and is not fit for use. The government's own series remains
the only source for 2004 onwards, and its terms make it check-only.

## 1. New evidence: three more ILO editions

The earlier pass read the 1982–2003, 2006 and 2009 editions. The 2004, 2005 and 2007 editions had not been read.
All three are Internet Archive scans in the "Index to International Statistics" microfiche collection. Each row
below was read from the page image (`page/n{leaf}_w2400.jpg`), not the OCR.

| Edition | Identifier | Leaf | Table, printed page | Base | Falklands (Malvinas) (Stanley), as printed |
| ------- | ---------- | ---- | ------------------- | ---- | ------------------------------------------ |
| 2004 | [micro_IA40706413_0108](https://archive.org/details/micro_IA40706413_0108) | n1129 | 7A, p. 1113 | 2000 = 100 | 1994 81.7, 1995 84.5, 1996 88.8, 1997 89.8, 1998 92.1, 1999 96.0 (footnote 1), 2000 100.0, 2001 101.3, 2002 102.0, 2003 "..." |
| 2005 | [micro_IA40706416_0238](https://archive.org/details/micro_IA40706416_0238) | n1117 | 7A, p. 1101 | 2000 = 100 | 1995 84.5, 1996 88.8, 1997 89.8, 1998 92.1, 1999 96.0 (footnote 1), 2000 100.0, 2001 101.3, 2002 102.0, 2003 103.2, 2004 "..." |
| 2007 | [micro_IA40706422_0280](https://archive.org/details/micro_IA40706422_0280) | n1180 | 7A, p. 1165 | 2000 = 100 | 1997 89.8, 1998 92.1, 1999 96.0 (footnote 1), 2000 100.0, 2001 101.3, 2002 102.0, 2003 103.2, 2004 "...", 2005 "...", 2006 "..." |

Footnote 1 in all three is "Series linked to former series." The 2005 edition's notes on the same page are
"Explanations and sources: see p. 1093"; the 2004 edition's are on p. 1105 and the 2007 edition's on p. 1157.
Those pages were not read.

- **The 2008 edition** ([micro_IA40706425_0268](https://archive.org/details/micro_IA40706425_0268)): its OCR text
  has no "Falkland" anywhere. Checked by OCR only, not from the images. The 2006 and 2009 editions don't list the
  Falklands in table 7A (earlier pass).
- **Result:** the ILO's last printed Falklands figure is 2003 = 103.2 (2000 = 100). That is the same figure, on the
  same base, as the UN _Statistical Yearbook_, 52nd issue, table 33, p. 389, which the app already uses for 2003.
  The 2005 and 2007 editions are a second, independent printing of it.
- **Licence:** as for the other ILO editions already used: a printed ILO statistical yearbook, figures cited with
  table and page. The scans are on the Internet Archive.

### Against the government's series (check-only)

The government's workbook (`.cache/research/R-021/islands/fk-xls.source`, sheet `hist  `, column G, the linked
January 1971 series), as annual means of the four dated quarters in column C. **Derived**: rebased =
mean(G, year) ÷ mean(G, 2000) × 100; difference = printed − rebased.

| Year | Mean of G | Rebased (2000 = 100) | ILO 2004 / 2005 | Difference | Change, G | Change, ILO |
| ---- | --------: | -------------------: | --------------: | ---------: | --------: | ----------: |
| 1994 | 766.002 | 81.69 | 81.7 | +0.01 | +0.61% | |
| 1995 | 792.417 | 84.51 | 84.5 | −0.01 | +3.45% | +3.43% |
| 1996 | 832.353 | 88.77 | 88.8 | +0.03 | +5.04% | +5.09% |
| 1997 | 842.342 | 89.83 | 89.8 | −0.03 | +1.20% | +1.13% |
| 1998 | 863.754 | 92.12 | 92.1 | −0.02 | +2.54% | +2.56% |
| 1999 | 891.401 | 95.07 | 96.0 | +0.93 | +3.20% | +4.23% |
| 2000 | 937.657 | 100.00 | 100.0 | 0.00 | +5.19% | +4.17% |
| 2001 | 950.222 | 101.34 | 101.3 | −0.04 | +1.34% | +1.30% |
| 2002 | 956.160 | 101.97 | 102.0 | +0.03 | +0.62% | +0.69% |
| 2003 | 967.613 | 103.19 | 103.2 | +0.01 | +1.20% | +1.18% |

Every year agrees within 0.04 points except 1999, the rebase year already recorded in ILO-YEARBOOKS.md (the
yearbooks' "series linked to former series" footnote). 1998–2000 together agree. The government's 2003 change
(+1.20%) matches the 2003 figure the app already has (+1.18%).

## 2. The CIA _World Factbook_ (public domain)

A work of the US Government, so in the public domain in the US. Read from yearly Wayback Machine captures of the
Falklands page (`cia.gov/library/publications/the-world-factbook/geos/fk.html`, 2007–2020;
`cia.gov/the-world-factbook/countries/falkland-islands-islas-malvinas/`, 2021–2025). The live Factbook archive
page now redirects to a story announcing the Factbook's end ("spotlighting-the-world-factbook-as-we-bid-a-fond-farewell").

| Captures | "Inflation rate (consumer prices)" as printed |
| -------- | --------------------------------------------- |
| 2007-06-12 to 2012-01-11 | "3.6% (1998)" |
| 2013-01-16 to 2017-01-13 | "1.2% (2003)" (2013–15 also repeat "3.6% (1998)") |
| 2018-01-14 to 2024-01-04 | "1.4% (2014 est.)" |

The 2020-04-01, 2023-01-06 and 2025-01-21 captures are short pages without the field.

**Against the government's series (derived, annual means of G or N):** 1998 +2.54% against the Factbook's 3.6%;
2003 +1.20% against 1.2% (agrees); 2014 +1.27% (G) or +1.26% (N, mean 2014 101.812 ÷ mean 2013 100.541) against
1.4%. December to December 2014 on N is +1.31% (102.234 ÷ 100.908). **Not recommended:** two isolated rates after
2003, one of them an estimate that matches neither the annual nor the December measure, and a 1998 figure that is
a point off. An isolated rate can't be chained into the series without the years either side.

## 3. Before 1973

- **The index starts in 1971.** ILO _Sources and Methods_, vol. 1 ([FK page](https://webapps.ilo.org/ilostat-files/SSM/SSM1/E/FK.html)):
  "Official base 1 January 1971 = 100", "The index relates to wage earners' families living in Stanley", weights
  "derived from a household expenditure survey conducted in 1971". Prices "are collected by agents at the end of
  the last month of each quarter". It also says: "A new series (base 1 July 1989 = 100) is now computed". The page
  is undated. The ILO 1982 edition's 1972 is a June–December average (already left out).
- **ILO yearbooks of 1954 and 1957** (Internet Archive, `tdl.37014-…-1954`, `tdl.37016-…-1957`, OCR text): no
  Falklands entry. The 1961 scan (`bwb_W9-COE-365`) has no usable OCR and wasn't read.
- **UN, _Information from Non-Self-Governing Territories_, A/4089/Add.5, 14 April 1959** (UN Digital Library
  [record 840664](https://digitallibrary.un.org/record/840664)), the Falklands' summary, 15 pp.: wage rates for
  1947, 1953 and 1957, with a footnote "Including cost of living 11s.3d. for 1947, 26s.3d. for 1953" (a
  cost-of-living bonus, p. 11, OCR). No price index.
- **Not reached:** the Falklands' Colonial Annual Reports 1956–65 and 1966–75 and the 1967 Guillebaud _Economic
  Survey_, all on the Falkland Islands National Archives' site, which returned HTTP 403 (below). They might
  describe a cost-of-living measure before 1971. There is no sign of an index before 1971 in any source read.

## 4. 1989

Nothing new. The ILO 1990, 1992 and 1994 editions print it as not available (earlier pass). The government's
workbook has dated quarters only from 30 June 1989 (`hist!C82`), so even it has no four-quarter mean for 1989.
_Sources and Methods_ names the July 1989 base of the new series, which is consistent with the break.

## 5. Sources searched without result

| Source | Result |
| ------ | ------ |
| ILO _Year Book_ 2004, 2005, 2007 (above) | Confirm 1994–2003; nothing after 2003. |
| ILO _Year Book_ 2008 (`micro_IA40706425_0268`) | No Falklands in the OCR text. |
| UN Special Committee working papers, "Falkland Islands (Malvinas)": A/AC.109/2009/13, A/AC.109/2013/14, A/AC.109/2014/15 (UN Digital Library records 652566, 747058, 768163) | No inflation, price index or cost-of-living figure in any of the three. |
| UNCTAD annual consumer price indices (dataset `CPIA`, via one DBnomics API call) | The dataset's 425 economies don't include the Falklands (or Saint Helena or Gibraltar). |
| UK Department for Business and Trade, _Falkland Islands trade and investment factsheet_, 2026-11-06 ([PDF](https://assets.publishing.service.gov.uk/media/6ae9eabf0243022607c49a89/falklands-trade-and-investment-factsheet-2026-11-06.pdf)), OGL 3.0 ("This publication is licensed under the terms of the Open Government Licence 3.0 except where otherwise stated") | Trade only; no price index. |
| UK CSSF, _Overseas Territories – Sustainable Economic Development_ 2017 programme summary (gov.uk) | Two-page budget summary; no statistics. |
| EU documents on the OCTs: Pacific multi-country MIP 2021–27 (international-partnerships.ec.europa.eu); Caribbean RIP, 11th EDF (capacity4dev) | Other regions; no Falklands prices. |
| EU, _Programming Document of the Falkland Islands, 11th EDF_ (Annex II, "Falkland islands at a glance") | Only copy found is on gtai.de, which served a bot check (Radware). Not retried. Unread lead: Annex II may give a few years' inflation. |
| Commonwealth Secretariat, _Small States: Economic Review and Basic Statistics_ | Not found online; it covers sovereign states, so the Falklands are probably not in it. Unverified. |
| FIG, _State of the Falkland Islands Economy 2020_ (April 2021, [Legislative Assembly copy](https://www.assembly.gov.fk/jdownloads/2021%20General%20Election/State%20of%20the%20Economy.pdf)) | RPI on pp. 3–5, 9–10, 39–48 and elsewhere. No reuse statement anywhere in its 86 pages, so the FIG terms apply (check-only). |
| FIG, _Statistical Year Book 2014_ and the 2020 report at their falklands.gov.fk addresses | HTTP 404 (the site moved to gov.fk). |
| Web searches for academic papers with a Falklands RPI table, CC BY | None found. |
| ILOSTAT, UN SYB CSVs, _Monthly Bulletin_ to 2017, FAOSTAT, later UN yearbooks | Already searched without result (BACKLOG R-021). |

## 6. Inaccessible, and not retried

- **Falkland Islands National Archives** (`nationalarchives.gov.fk`): the Colonial Annual Reports 1956–65 and
  1966–75 returned HTTP 403 (Cloudflare). Not retried, and their Wayback copies weren't used.
- **gtai.de**: bot check on the 11th EDF programming document.
- **capacity4dev.europa.eu**, one document: HTTP 403.
- **documents.un.org**: its robots.txt disallows `/api` and `/doc`. One PDF (A/AC.109/2009/13) was fetched there
  before the robots.txt was read. It was deleted and fetched again from the UN Digital Library, whose robots.txt
  allows it (crawl delay 5 s, respected).
- **api.db.nomics.world**: its robots.txt disallows all paths. One query was made before the robots.txt was read.
  Its answer (the UNCTAD dataset's list of economies) is recorded above. No further calls were made.
- **Wayback listing of the FIG policy site** (`falklands.gov.fk/policy/`): the CDX query didn't finish in several
  minutes and was stopped. Anything archived there would fall under FIG's terms anyway.

## 7. The government's terms

Unchanged from [ISLANDS-REPORT.md](ISLANDS-REPORT.md). gov.fk Terms and Conditions §3 (cached
`islands/fk-terms.source`): "All content on this website, including text, images, logos, and documents, is the
property of the Falkland Islands Government unless otherwise stated. You may view, download, and print content for
personal, non-commercial use only. Any other use requires written permission." No FIG publication read in this pass
"otherwise states". The 2020 economy report carries no licence or reuse statement.

## 8. Recommendations

1. **Integrate no new years.** No open source prints the Falklands' index for 1989, 2004 onwards, or before 1972.
2. **Optional, tier B unchanged:** cite the ILO 2005 edition (table 7A, p. 1101) and the 2007 edition (p. 1165)
   beside the UN 52nd issue for 2003 = 103.2. The value and base are the same, so nothing in `history.json` would
   change. The 2004 edition (p. 1113) confirms 1994–2002, matching the 1994 and 2003 editions already used.
3. **Don't use the _World Factbook_ rates** (§2).
4. **2004 onwards needs the government's permission.** The user would need to write to FIG's Policy and Economic
   Development team for written permission to republish the RPI history (terms §3). The comparison in
   ISLANDS-REPORT.md (G for 1990–2012, N from 2014, 2013 left out) is ready if permission is given. That is a
   decision for the user.
5. **Leads left open, for a future task:** the 11th EDF programming document's Annex II, from an EU host
   (EUR-Lex or the Commission), and its licence (Commission reuse decision 2011/833/EU); the Falklands' Colonial
   Annual Reports 1956–75, from a copy outside the National Archives' site (the UK National Archives, CO 1069 or the
   HMSO series), for anything before 1971; the ILO _Year Book_ of the 1970s (none found on the Internet Archive),
   for 1971–72 on the 1971 base.
