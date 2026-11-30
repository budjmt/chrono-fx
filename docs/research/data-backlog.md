# Data backlog (2026-11-30)

Open data work after the data audit and the review fixes. Each item says what the app does now, what's
missing, and what would close it. Hand-curated data lives in `scripts/data/curation.ts` and
`scripts/data/overrides.ts`; every entry there must carry a citation with a verbatim quote, checked by
`pnpm data:citations` (see `scripts/data/cite.ts`). `pnpm data:validate` checks the committed data.

## 1. Values removed for lack of a sourced replacement

The app now says "no rate available" for these instead of showing a wrong number.

| Series                 | Years     | Why removed                                                                                                | What would fix it                                                                                                                                                   |
| ---------------------- | --------- | ---------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Reichsmark (`X-RM`) FX | 1924      | Clio Infra's value is in paper marks (×10¹²).                                                              | A sourced 1924 annual average in Reichsmarks/Rentenmarks per USD, e.g. Federal Reserve, _Banking and Monetary Statistics 1914–1941_ (1943), foreign exchange table. |
| Reichsmark FX          | 1941      | Clio Infra's 19.7/USD is 8× its own 1940 value.                                                            | Same Fed volume (1941 New York quotations), or Deutsche Bundesbank historical series.                                                                               |
| Iraqi dinar FX         | 1971–2002 | World Bank and BIS give ~2,000/USD (0.357 in 1970, no lineage change between): an unidentified later unit. | IMF IFS official rate in dinars of the time (IFS line `rf`), or Central Bank of Iraq.                                                                               |
| Liberian dollar FX     | 1974–1997 | World Bank and BIS give a constant 46.44/USD for two decades (1.0 through 1973).                           | IMF IFS official rate, plus a parallel-market source for the 1980s–90s (the official rate was likely nominal).                                                      |
| Lao kip FX             | 1979      | Value (367.5) is in the old kip; 1980 is 10.                                                               | A 1979 figure in new kip, or a lineage link for the December 1979 kip reform with its ratio.                                                                        |
| Israeli pound IMF par  | 1948–49   | Cited to IMF Annual Report 1949, Appendix XVII, which doesn't list Israel (member from 1954).              | A primary source for the 1948–49 Israeli pound par (Bank of Israel, or the Palestine Currency Board).                                                               |

## 2. Price-index problems handled conservatively

| Economy                     | Years        | Current handling                                                                                                           | What would fix it                                                                             |
| --------------------------- | ------------ | -------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------- |
| Greece                      | 1956         | Interpolated (1955–1957), rated D: the source shows −25% then +41%.                                                        | Bank of Greece / ELSTAT CPI for 1955–57.                                                      |
| Italy                       | 1929         | Interpolated (1928–1930), rated D: +33% then −25%.                                                                         | ISTAT historical CPI.                                                                         |
| South Korea                 | 1953–1959    | Rated D: chained back from 1960 with Clio's −20% rate for 1960, which the World Bank index doesn't bear out.               | Bank of Korea historical CPI for the 1950s.                                                   |
| Lesotho                     | 1997–98      | Dropped; 1999 declared a break (the World Bank index resumes 37% lower: a change of base).                                 | A consistent CPI for 1996–1999 (Bureau of Statistics Lesotho), or the two bases' link factor. |
| Hungary                     | before 1946  | No index (the chain can't cross the 1946 hyperinflation).                                                                  | A pengő-era CPI with a documented link to the forint (or a deliberate break).                 |
| Zimbabwe                    | 1926–1979    | No index (it had been chained back through the 2008 hyperinflation).                                                       | A Southern Rhodesia/Rhodesia CPI chained at 1980 or earlier.                                  |
| Thailand                    | before 1943  | No index (Clio blanks next to the 1942–43 wartime inflation).                                                              | Bank of Thailand / UN Statistical Yearbook prices for the 1940s.                              |
| Austria 1944, Colombia 1941 | single years | Clio blanks taken as 0% (Clio's documented convention), rated C. The audit suspected wartime inflation but gave no source. | A source showing the actual inflation for those years; then drop the fill.                    |

Clio Infra blanks are taken as 0% (a convention the pipeline's author checked against BIS) unless Clio's
own neighbouring years show more than 50% inflation or deflation. Rated C either way.

## 3. Curated lists needing a systematic source

- **Exchange controls (official rate ≠ market rate), rated C.** Only periods a quote supports are listed:
  Venezuela 2003–07 (VEB) and 2008–17 (VEF), China 1980–93, Myanmar 2001–12, Lebanon 2020–22,
  Syria 1961–89, Cuba 1994–2020, North Korea 1978–2000, East Germany 1948–90, Bulgaria 1962–89,
  Romania 1970–89. **Removed for lack of a supporting quote** (their official rates are rated as their
  source, usually A, which is likely too high): Argentina 1940–59 and 2012–15/2020–23, Brazil 1942–59,
  Spain 1946–59, Venezuela 1948–49 (oil rate), Burma/Myanmar before 2001, Iran 1980–92 and 2018–23,
  Syria after 2011, North Korea after 2000, Soviet Union, Poland, Hungary, Czechoslovakia, Albania,
  Reichsmark 1934–48. A systematic source would be far better than a list: the Ilzetzki–Reinhart–Rogoff
  exchange-rate classification (dual/parallel markets, multiple rates, parallel premia, 1940–2019+)
  would let the pipeline rate every country-year from data.
- **Extreme moves, rated D unless explained.** An exchange rate moving more than 10× in a year, or prices
  falling more than 20% in a year (from 1900). Explained by a quoted event: Myanmar 2012 (the float),
  Vietnam 1985 (the revaluation). **Unexplained, so rated D:** FX Guinea 1986 (GNS), Iran 1993, Mexico
  1917 (MXP), Turkmenistan 1996 (TMM); CPI Colombia 1902, 1921, 1931; Egypt 1921; Philippines 1946,
  1947; South Africa 1902. A source for each event (or showing a data error) settles it.
- **Pre-decimal pounds.** Notes are shown for GBP, IEP, FKP, GIP (to 1970), CYP (to 1954, 20 shillings
  of 9 piastres), MTP/MTL (to 1971) and the colonial pounds whose articles state "20 shillings, each of
  12 pence". **Left out** for lack of a quote stating their own subdivision: South African pound,
  Jamaican pound, Saint Helena pound (no decimalisation year).
- **Former country names** (search aliases) are each quoted from the country's article. Dropped for lack
  of a quote: Belgian Congo, Portuguese Timor; "Korea" and "North Korea" (CLDR has the current names).
- **High-inflation episodes (README §6.4, M6).** Years when prices more than double are rated D
  automatically. Still to do: the curated episode list with stable anchors, and monthly series (Germany
  1921–23, Austria/Hungary/Poland 1921–24, Greece 1941–44, Hungary 1945–46, China 1947–49, Latin America
  1970s–94, Yugoslavia 1992–94, former Soviet states 1992–95, Zimbabwe 2007–09, Venezuela 2016–).

## 4. Citations to strengthen

| Item                                            | Problem                                                                                                                                                                        | Better source                                                                         |
| ----------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------- |
| `CSK→CZK`, `CSK→SKK` (1993)                     | Par only implied by overstamped notes.                                                                                                                                         | Czech National Bank; Slovak currency act 1993.                                        |
| `MGF→MGA` (2005)                                | 5:1 only implied (a "5 francs (1 ariary)" coin).                                                                                                                               | Banque Centrale de Madagascar notice.                                                 |
| `NIC→NIO` (1991)                                | Ratio not in the cited article; rated D.                                                                                                                                       | Banco Central de Nicaragua, 1991 reform decree.                                       |
| `GNS→GNF`                                       | Wikipedia says 1985, ISO List Three withdrew GNS in Feb 1986 (used).                                                                                                           | Banque Centrale de la République de Guinée.                                           |
| `EUA→ECU`                                       | Rated B from Wikipedia.                                                                                                                                                        | Council Regulation (EEC) No 3180/78 (defines the ECU) → could be A.                   |
| Euro conversion rates                           | Cite the ECB page.                                                                                                                                                             | Council Regulation (EC) No 2866/98 and accession regulations (the legal instruments). |
| ~12 lineage dates                               | Exact day where the cited source gives only year or month (AON→AOR, ALK→ALL, GQE→XAF, BRB→BRC, X-SRP→X-RNP, both cedi links, X-DZF→DZD, MLF→XOF, X-BSP→BSD, ZRZ→ZRN, MTP→MTL). | A source for the day, or reduce the date to what the source gives.                    |
| IMF 1965, Table 46 (Trinidad and Tobago dollar) | Not verified: the PDF is behind bot protection.                                                                                                                                | Saved as `.cache/sources/ar1965.pdf`.                                          |
| ISO amendments 106, 107                         | The fax PDFs carry no year; 1999/2000 inferred from sequence.                                                                                                                  | ISO 4217 Maintenance Agency archive.                                                  |

## 5. Coverage gaps

- **Germany before 1924:** no Mark/Papiermark in the catalog, so the 1914–1923 rows of §6.4 can't be
  reached, and the app doesn't say why. Needs catalog entries, lineage (Mark → Papiermark → Rentenmark →
  Reichsmark, 10¹²:1) and monthly data (M6).
- **FX hub before 1914:** series are against USD only; README plans GBP and bullion hubs (M5).
- **Pre-ISO currency days** are mostly from Wikipedia (rated B); central-bank sources would lift them to A.
