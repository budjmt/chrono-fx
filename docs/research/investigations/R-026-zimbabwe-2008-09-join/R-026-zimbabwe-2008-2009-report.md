# R-026: Zimbabwe, November 2008–early 2009

Research report for ChronoFX — 2026-12-07 (America/New_York)  
Researcher: ChatGPT (GPT-6.2)  
Proposed status: **handed-off for review, substantive gap remains open**. Not an integrated change or a completed task.  
Suggested destination: `docs/research/investigations/R-026-zimbabwe-2008-2009/REPORT.md` (or the incoming directory pending verification).

Scope: late November 2008, December 2008, January 2009 and the join into the US-dollar price series. This report uses the supplied CONTEXT, PROTOCOL, REPORT-TEMPLATE, BACKLOG R-026 and spec §§4.2, 6.3–6.4, plus read-only repository inspection. All arithmetic labelled **derived** is this report's work. Monetary units are as printed unless explicitly normalized. Page-image verification is identified separately from text-layer verification. No source PDFs are bundled. No production data or repository files were changed. References are keyed below; explicit URLs allow a subsequent agent to reproduce the investigation without this conversation.

## 1. Headline findings and dispositions

| Target | Disposition | Evidence and proposed treatment |
|---|---|---|
| Late November 2008 | **Retain the price gap after 14 November.** | FEWS NET has a November USD maize observation, and a contemporaneous retail report describes rapidly changing local-dollar prices near the November/December boundary. Neither gives a representative late-November ZWR basket matched to the 14 November index. Do not relabel the existing 14 November estimate as a month-end observation. |
| December 2008 | **Direct price evidence located; no defensible ZWR CPI extension.** | FEWS NET USD maize grain 0.85/kg; the first USD-based official CPI appears to have December 2008 = 100. A reported Consumer Council basket is ZWR 86.4 billion (USD 288 in parentheses). The latter is not demonstrated to be an independent dual-price survey. Verify the original price sheets. |
| January 2009 | **USD CPI candidate located; do not fill the ZWR price gap with it.** | CSO-derived January index 97.7 on December 2008 = 100 (−2.3%); FEWS NET and the RBZ document USD consumer prices. Obtain the original CSO release, sampling and annual-average metadata before proposing monthly USD observations for public distribution. No representative ZWR basket chain recovered. |
| Early-2009 join | **Do not replace the estimated join or upgrade its D tier.** | No verified survey supplies independently observed ZWR and USD prices for an identical dated representative basket, connected to both index runs. A promising December CCZ report fails the independence and payment-mode tests. The existing join is a macroeconomic proxy, not a documented changeover price ratio. |

**Important correction to the supplied baseline:** the repository implementation retrieved for this investigation already uses the approximately **1.39** price-level proxy, not the 2.01 GDP proxy. The prose in `docs/m6-spec.md` §11 still says that 2.01 is used. The supplied baseline is therefore consistent with stale documentation, not with the inspected code. Section 6 quantifies both baselines without assuming the live deployment matches either.

A separate result is the extraordinary divergence in payment instruments. On 5 January a research paper reports ZWR 7 billion/USD in cash and ZWR 2 quadrillion/USD through RTGS: approximately **285,714 times** apart. The distinction is economic, not merely a different denomination. Neither series is a consumer price index.

## 2. Source and licence register

Access date for all consulted web sources: 2026-12-07. “Check only” is a conservative project disposition, not a legal conclusion about isolated facts. Public readability does not establish permission to redistribute a full table or series. Unknown licences must not be treated as open licences. Short excerpts are supplied to permit verification; sources themselves are not redistributed.

| Key | Full reference, edition, locator and access | Licence / distribution decision |
|---|---|---|
| H K | Hanke, S. H., & Kwok, A. K. F. (2009). On the measurement of Zimbabwe's hyperinflation. *Cato Journal, 29*(2), 353–364. Table 1, p. 355; discussion pp. 359–362. [Author paper PDF](https://www.centerforfinancialstability.org/hfs/Hanke_Kwok_Zimbabwes_Hyperinflation.pdf). Original journal article read; p. 359 image inspected (PDF p. 7, one-based). | Copyrighted journal article; no open dataset licence established. Existing app treatment is not a new licence ruling. Check only for new transcriptions pending rights review. |
| F | FEWS NET. (2009). *Zimbabwe Food Security Update: December 2008/January 2009*. p. 3, retail-price discussion and chart. [Original report](https://fews.net/sites/default/files/documents/reports/Zimbabwe_2009_01%20final.pdf). Page image p. 3 inspected. | [FEWS NET data and information use and attribution policy](https://help.fews.net/fdp/data-and-information-use-and-attribution-policy); [website policy](https://fews.net/privacy). Public data generally reusable with attribution, subject to third-party restrictions and applicable terms. Conditional candidate for a commodity-price benchmark/series; verify the underlying observations and rights, not a national CPI. |
| R | Reserve Bank of Zimbabwe (RBZ). (January 2009). *Monetary Policy Statement*. Printed pp. 68, 100–101, §§5.3–5.4. [Central-bank PDF](https://www.rbz.co.zw/documents/mps/mpsjan2009.pdf); [contemporary archived copy](https://www.zimbabwesituation.com/old/RBZ%20Monetary%20Policy%20Statement%20Jan%202009.pdf). Basket text checked in official copy; image retrieval failed for basket page (PDF p. 69). Redenomination page image inspected (PDF p. 101). | Official publication, licence unknown. Check only for basket; legal fact/citation to be reviewed separately. |
| I | International Monetary Fund. (2009, April 20). *Zimbabwe: 2009 Article IV Consultation—Staff Report; Public Information Notice on the Executive Board Discussion; and Statement by the Executive Director for Zimbabwe*. IMF Country Report No. 09/139. Figure 1, printed p. 8 (PDF p. 10). [Original report](https://www.imf.org/external/pubs/ft/scr/2009/cr09139.pdf). Figure image inspected. | Project spec §6.2 permits IMF data for non-commercial use with attribution; RBZ is the source of the figure. Confirm applicable rights for digitized RBZ data. Graph used as check only. |
| A | IASB staff. (2010, May). *IAS 29 Financial Reporting in Hyperinflationary Economies—Chronic hyperinflation*, IFRIC meeting, agenda paper 12. pp. 21–22, Zimbabwe exchange-rate table and narrative. [IFRS Foundation PDF](https://www.ifrs.org/content/dam/ifrs/meetings/2010/may/ifric/1005ap12obsifricias29chronichyperinflation.pdf). Both page images inspected. Staff paper, not an adopted accounting standard. | Copyright/underlying LSE, ZSE and Zfn data rights not established for redistribution. Check only. |
| M | Makochekanwa, A. (2009). *Clothed in rags by hyperinflation: The case of Zimbabwe*. MPRA Paper No. 28863. §4.2.5, printed p. 17 (PDF p. 18). [Author paper](https://mpra.ub.uni-muenchen.de/28863/1/clothed-in-rags-by-hyperinflation-the-case-of-Zimbabwe). Text checked; page-image retrieval failed. | Repository access is not an open data licence. Unknown; check only. |
| V | Zimbabwe Vulnerability Assessment Committee (ZimVAC). (2009). *Urban Food Security Assessment, January 2009*. pp. 7, 14. [Food and Nutrition Council report](https://www.fnc.org.zw/wp-content/uploads/2019/01/2009-ZimVac-Urban-Assessment.pdf). Text read; p. 14 image retrieval failed. | Unknown. Check only; request underlying market-price schedules and permission. |
| C1 | Al Jazeera. (2009, January 26). *Angst and fear in Zimbabwe*. Web article, economic-quagmire section. [Article](https://www.aljazeera.com/news/2009/1/26/angst-and-fear-in-zimbabwe). Contemporary report attributing basket to Consumer Council of Zimbabwe (CCZ), not CCZ original. | Copyrighted press; original CCZ data rights unknown. Check only. |
| C2 | Zimbabwe Independent. (2008, November 13/14). Contemporary article on CCZ foreign-currency basket; [Zimbabwe Situation archive, November 14](https://www.zimbabwesituation.com/old/nov14a_2008.html). Locate by CCZ and $280. | Press archive, rights unknown; check only. |
| C3 | The Herald/New Ziana. (2008, December 30). Contemporary report on CCZ foreign-currency basket; [Zimbabwe Situation archive, December 31](https://www.zimbabwesituation.com/old/dec31_2008.html). Locate by CCZ and foreign currency basket. | Press archive, rights unknown; check only. |
| C4 | The Standard. (2009, March 14). *Basic commodity prices down, utilities up*. [NewsDay archive](https://www.newsday.co.zw/thestandard/2009/03/14/basic-commodity-prices-down-utilities-up). January/February CCZ basket discussion. | Copyrighted press, CCZ data rights unknown; check only. |
| W | Brulliard, K. (2008, December 3 web / December 4 print URL). *Zimbabwe turns to the greenback*. The Washington Post. Opening paragraphs. [Article](https://www.washingtonpost.com/archive/national/2008/12/04/zimbabwe-turns-to-the-greenback/8451abc7-01cc-40e7-b61f-441ee85b8ee6/). | Copyrighted press. Isolated facts for check only; no price series permission. |
| L | Commercial Farmers Union of Zimbabwe (CFU), repost of *Dollarisation: Its impact, how did we survive?* Table of monthly CPI in discussion, source attributed to LEDRIZ/CSO. [Repost](https://cfuzim.org/dollarisation-its-impact-how-did-we-survive/). Original edition/date and underlying CSO file not established. | Unknown. Check only, not independent of CSO. |
| P | ChronoFX repository and supplied project context. See §6 for exact paths, record keys and blob hashes. [Repository](https://github.com/budjmt/chrono-fx). | Internal comparison only. Not external verification of historical observations or their licensing. |

## 3. Monetary units and separate exchange-rate observations

### 3.1 Which Zimbabwean dollar?

Use the currency in effect on the observation date, rather than a database's retrospective common label. In the scope of this report the native currency is the **third Zimbabwean dollar (ZWR)**, not the 2009 fourth or 2019 dollar. Repo identifiers for earlier and later issues are distinct.

| Period / event | Unit and ChronoFX ID | Old per new | Basis and caveat |
|---|---|---:|---|
| Before August 2006 | First dollar, ZWD | — | Existing project lineage; not independently re-audited. |
| August 2006 | Second dollar, `X-ZWN` | 1,000 first/second | Existing project lineage; project notes proposed ISO ZWN was not used. |
| 1 August 2008 | Third dollar, `ZWR` | 10^10 second/third | A, pp. 21–22; table's unit-change note. Consistent with repo. Thus one ZWR = 10^13 first dollars. |
| November 2008–January 2009 | ZWR cash notes and ZWR bank/RTGS balances | Same nominal unit, not interchangeable economically | I, Fig. 1; M, §4.2.5. The January 2009 100-trillion banknote is third-dollar currency. |
| February 2009 reform | Fourth dollar, `X-ZWF` (historical ZWL code) | 10^12 third/fourth | R, §5.3, p. 100: “removal of 12 zeroes, with immediate effect”. The February 2 effective date is consistent with existing lineage; precise day should be checked against the actual instrument. §5.4 allows co-circulation until June 30, 2009; this is an announced allowance, not proof that old notes were routinely accepted until then. |
| US-dollar economy | `X-USD-ZW` | No general contemporaneous fixed consumer exchange ratio established here | Existing code uses 250 fourth/USD from 2015 redemption as a lineage convention, equivalent to 2.5×10^14 third/USD or 2.5×10^27 first/USD. Do not mistake this for a January 2009 market rate or a matched basket. |

Legal ratios are separate from cash acceptability, RTGS conversion and the informal adoption of foreign currency. The RBZ announcement and the IASB discussion support the distinction; this is not a comprehensive monetary-law audit. The fourth dollar's legal instrument and 2015 redemption rules remain verification leads (§8).

### 3.2 Evidence: FX and accounting proxies (not consumer prices)

All numbers in this table are ZWR per USD unless expressly marked as existing app data. A source saying Z$ or ZWD during this interval is retained in the excerpt and normalized by period and the redenomination note. The source's underlying daily files are not in hand. Do not average across the columns.

| Period / date precision | Instrument / rate definition | Value | Source, locator, original table cell / excerpt | Proposed tier and disposition |
|---|---|---:|---|---|
| November 2008, month average | Cash FX | 773,367 | A, p. 21, cash rate column, November row | D check; retrospective compilation, intramonth dates/weights unknown. |
| November 2008, month average | Old Mutual implied rate (OMIR), share-price proxy; not a cash or directly executed bank quote | 75,700,617,933,333,300 | A, p. 21, OMIR column, November row | D check; stock-price mechanism and closure confound interpretation. |
| November 2008 | Bank/transfer FX, separate actual instrument | No precise value transcribed | I, Fig. 1, “Parallel transfer rate” versus “Parallel cash rate” | D graphical check; do not assign an exact daily or monthly observation from this figure. |
| December 2008, month average | Cash FX | 629,748,387 | A, p. 21, cash rate column, December row | D check. |
| December 2008, month-labelled average | OMIR accounting/share proxy | 13,091,290,322,580,600 | A, p. 21, OMIR column, December row | D check only. Post-closure value requires explanation; not a live ZSE observation or an RTGS transaction. |
| December 2008 / end of graph | Bank/transfer FX | No precise value transcribed; visually roughly 10^17 near the end | I, Fig. 1, transfer line; y-axis Zimbabwe dollars per US dollar, log scale | D graphical order-of-magnitude check only; exact date alignment not established. |
| 5 January 2009, day | Black-market cash FX | 7,000,000,000 | M, §4.2.5, p. 17: “black market cash exchange rate”; “US$1 to Z$7 billion” | C/D, isolated reported dealer rate with unclear sampling; check only. |
| 5 January 2009, day | RTGS / bank transfer FX | 2,000,000,000,000,000 | M, same paragraph: “RTGS rate was US$1 to Z$ 2 quadrillion” | C/D, reported bank instrument; check only. |
| Near November/December boundary, observation before December 3 publication | Black-market FX, payment mode unspecified | 1,100,000 | W, opening paragraphs: “1.1 million Zimbabwe dollars to one U.S. dollar” | D contextual check; not classify as confirmed cash. |
| November 2008, existing shipped value | Mixed press compilation / proxy | 669,000,000,000 | P, `monthly.fx.ZWR.values[3]` | Existing D. Neither a verified pure cash average nor a verified pure bank average. Audit upstream dates/instruments before replacement. |

**Derived comparisons, not additional observations:**

- 5 January: 2×10^15 / 7×10^9 = 285,714.29 (5.46 orders of magnitude). For a nominal ZWR 1 trillion, the cash quote would imply USD 142.86, while the RTGS quote implies USD 0.0005. This is an illustration of quote arithmetic, not evidence that either balance could actually be exchanged in that amount.
- A November OMIR/cash = 97,884,468,736 (~9.79×10^10); December = 20,788,128 (~2.08×10^7). These are ratios of reported averages for **different instruments**, not contemporaneous bank/cash spreads. December/November cash average = 814.29. None measures a consumer price rise.
- I's graph independently distinguishes the two parallel markets. The vertical separation is several orders of magnitude (roughly seven to eight near the end); do not infer exact observations without the underlying RBZ file. I and A cite different collection channels, but their underlying market observations may overlap. They cannot be assumed fully independent.
- M is not an original dealer ledger; its sampling and source chain remain unverified. It also has problematic hyperinflation terminology in its opening summary. Do not import its CPI assertions.
- A describes the exchange's November closure on p. 22; H K describes the RBZ's intervention on November 20, pp. 361–362. A's December OMIR number cannot simply be interpreted as a fresh cross-listed share price when trading was suspended. Determine whether stale quotations, extrapolation or another convention was used. The difference between closure dates can reflect the closure versus the intervention, not necessarily an error.

## 4. Direct consumer-price evidence and candidate indices

### 4.1 Original field/official reports, plus contemporary observations

These are prices, not exchange rates. Their basket, place, date and monetary unit constrain what can be inferred.

| Period | Value and unit | Coverage / observation type | Source, locator and original evidence | Disposition / proposed tier |
|---|---|---|---|---|
| November 2008 | USD 0.46/kg | Maize grain, Mbare market, Harare; month-labelled retail observation | F, p. 3: “USD 0.46/kg in November 2008 to USD 0.85/kg in December 2008. In January 2009 maize grain price went down to USD 0.57/kg.” | B/C commodity-price check; exact collection day, quote currency and conversion method need metadata. Not specifically late November. |
| December 2008 | USD 0.85/kg | Same market and commodity | F, p. 3, same passage | B/C commodity check; not CPI. |
| January 2009 | USD 0.57/kg | Same market and commodity | F, p. 3, same passage | B/C commodity check. |
| November 2008 | USD 12 per 12.5 kg | Maize meal, distinct from maize grain | F, p. 3, retail-price discussion | B/C check. |
| January 2009 | USD 6–8 per 12.5 kg | Maize meal | F, p. 3, same discussion | B/C check. |
| October 2008 | USD 43.45 | RBZ sample basic-commodity basket; not nationally weighted CPI | R, printed p. 68 (PDF p. 69); total row: “Totals 43.45 24.2 44.30%” | B/C check; original table text read, image still requires inspection. |
| 26 January 2009 | USD 24.20 | Same RBZ illustrative basket | R, same total row | B/C check; both columns USD, no ZWR bridge. |
| January 2009 | USD 0.60–1.00/kg | Urban food-security survey maize-price range, chiefly high-density/peri-urban survey frame | V, p. 14: “USD 0.6 /kg to USD 1 per Kg.” | C check; range, not nationally weighted mean; text-only verification. |
| Near November/December boundary | ZWR 17.6m → 19.2m | Cornmeal bag, same shop, within a day; package weight and exact day absent | W, opening paragraphs: “17.6 million to 19.2 million Zimbabwe dollars” | C/D contextual check; no monthly inference or matched USD basket. |
| 14 November 2008 | Existing reconstructed CPI endpoint | Stock-implied inflation, not field survey | H K, Table 1, p. 355, note: “The authors calculated rates for August 2008–14 November 2008.” | Retain existing D, exact date in explanatory note. No month-end assumption. |

**Derived price checks:** Mbare grain December/November = 0.85/0.46 = 1.8478 (+84.78%); January/December = 0.57/0.85 = 0.6706 (−32.94%); January/November = 1.2391 (+23.91%). Maize meal fell from USD 0.96/kg to USD 0.48–0.64/kg (−50% to −33.3%). The RBZ basket fell 24.20/43.45 − 1 = −44.30%. The reported shop's ZWR cornmeal price rose 19.2/17.6 − 1 = 9.09% in less than a day. The disparate directions and horizons are consistent with unstable relative prices, scarcity and dollarization. They are not interchangeable CPI estimates.

FEWS NET documents increasing foreign-currency use, with USD more common in northern markets and rand/pula in southern markets. USD presentation alone does not prove that every raw observation was a direct USD asking or paid price. Obtain raw currency and conversion metadata. RBZ and FEWS are separate publications/collection routes; their sample overlap is unknown. A USD maize price checks broad market conditions but not national CPI (and grain is not maize meal).

### 4.2 The best dual-money basket lead: Consumer Council of Zimbabwe

C1 (26 January 2009, economic-quagmire section) attributes to the CCZ a December family basket of **“86.4 billion Zimbabwean dollars (US $288) in December”**. It also gives a daily wage of **“$300 million (US$1) a day.”** Original currency is Zimbabwe dollars of the period (third dollar, ZWR); the article does not document a separate currency-price collection or specify cash/transfer, precise date, outlet, basket quantities or weights.

| Period | Value | Source / original evidence locator | Assessment |
|---|---:|---|---|
| By November 13, 2008 | USD 280 | C2, archived article, CCZ basket for six | Before target late-November interval; no matched ZWR basket located. Different South African comparator is not a second Zimbabwe payment currency. |
| December 2008 | ZWR 86.4bn; USD 288 in parentheses | C1, quote above | Candidate dual expression, not demonstrated dual observation. D check only. |
| December 30 report, discussing prior month | Rand-denominated basket comparison | C3, archived report, passage on CCZ foreign currency basket | Suggests an original November foreign-currency survey existed, but no contemporaneous matched ZWR prices located. South African comparator is a different market. |
| January 2009 | USD 381.23 total, USD 153.63 food | C4, January comparison in March 14 article | Secondary CCZ report; exact survey day unknown. D check. |
| February 2009 | USD 374.25 total, USD 122.65 food | C4, February comparison | Context for join, not in ZWR. D check. |

**Derived audit:** 86.4×10^9 / 288 = **300,000,000 ZWR/USD**, exactly the implied ratio from C1's wage expression. This is strong evidence that the USD figure may simply be a converted ZWR amount, not independently collected prices. It is not proof of the reporter's calculation. Do not infer PPP or national CPI from the parenthetical.

For comparison only, using A's December cash average would turn the quoted ZWR basket into USD 137.20, versus C1's USD 288 (2.10-fold difference in the rate). A's December OMIR would imply USD 0.00000660. Those calculations are deliberately mismatched by date and instrument to demonstrate why an FX-derived USD figure cannot settle the join, not to assert which basket price is correct.

C4's food component falls 20.17% January–February, total falls 1.83%; reported rounded utility components do not reproduce totals (January 153.63 + 214 = 367.63, not 381.23; February 122.65 + 239 = 361.65, not 374.25). The original component sheet is needed; no attempt was made to invent missing categories. C1–C4 are not four independent surveys: all refer to CCZ. Do not combine them into a new monthly CPI.

### 4.3 The early USD CPI series: credible candidate, not yet cleared for ingestion

H K, p. 362, reports official monthly declines in 2009 of 2.3% (January), 3.1% (February) and 3.0% (March). Its bibliography identifies the CSO release *Consumer Price Index (Dec 2008=100)–Feb 2009*, 25 March 2009, at the now-unavailable Ministry of Finance URL [original lead](http://www.mofed.gov.zw/Feb2009_CPI.pdf). The CFU repost L gives the monthly index levels. The two sources share the CSO underlying data, not independent measurements.

| Period | Candidate CPI, Dec 2008 = 100 | Record locator | Proposed treatment |
|---|---:|---|---|
| December 2008 | 100 | Base in cited CSO release title; L monthly table / H K reference | Baseline of **USD-era** series; do not treat as a measured ZWR index or assume a zero-month inflation change. |
| January 2009 | 97.7 | L, CPI table, January row; H K p. 362 | Candidate official-source observation via secondary evidence, B/C pending original verification and method/rights. |
| February 2009 | 94.6 | L, CPI table, February row; H K p. 362 | Cross-check only for this task. |
| March 2009 | 91.7 | L, CPI table, March row; H K p. 362 | Cross-check only. |

January: 97.7/100 − 1 = −2.3%. February: 94.6/97.7 − 1 = −3.17% (close to −3.1%; rounding/precise source values may account for the difference). March: 91.7/94.6 − 1 = −3.07% (close to −3.0%). Do not manufacture more precise original values from the rounded indices.

**Illustrative post-dollarization normalization, not a proposed data patch.** L's twelve 2009 monthly levels average 92.1167 (arithmetic mean; verify the full table and official annual definition before use). P's 2009 annual index is 97.066 on 2010 = 100. If both describe the same annual-average price series, scale by 97.066/92.1167 = 1.053729. December 2008 would then be 105.3729 and January 2009 102.9493 in the app's normalized index. This demonstrates how two USD monthly points might be added after original-source verification; it does **not** identify the ZWR-side link. The annual average, original currency collection method, weights, territorial/outlet coverage and publication revisions need to be checked. The candidate December and January prices are not evidence of a 95% fall from the existing November index (2307.92); the old side rests on an estimated splice and a radically different currency/payment setting.

## 5. Join method: what can be calculated and what is missing

### 5.1 Required overlap

Let `t0` be the 14 November old-index endpoint, `t` a precisely dated overlap survey, and `t2` a verified USD-era CPI date. For a fixed representative basket with quantities `q_i`, same products, outlets, geography and availability:

```
B_Z(t) = sum_i(q_i * p_i,ZWR(t))
B_U(t) = sum_i(q_i * p_i,USD(t))
Q(t)   = B_Z(t) / B_U(t)             # ZWR per USD, purchasing-power basket ratio
G      = B_Z(t) / B_Z(t0)            # old-currency basket inflation to overlap
H      = U(t2) / U(t)                # USD-era domestic CPI ratio
A_USD(t2) = A_ZWR(t0) * G / Q(t) * H
```

`Q` is a basket-price ratio, **not** an FX quote, legal redenomination or general redemption ratio. Cash and RTGS prices must each have their own `B_Z` and `Q` if available; do not mix the two inside one basket. If `t` differs from 14 November, a valid `G` or the actual matched basket cost at `t0` is essential. A December or January overlap alone cannot fill the intervening old-currency CPI gap. If a survey straddles the February reform, first normalize fourth dollars to ZWR using 10^12; note any differential payment terms.

The ChronoFX implementation follows legal/conventional lineage ratios. If it retains its existing convention `L = 250 × 10^12 = 2.5×10^14 ZWR per USD`, the required *index* ratio from `t0` to `t2` under that convention is:

```
I(t2) / I(t0) = G * (L / Q(t)) * H
A_USD(t2)     = (A_ZWR(t0) / L) * I(t2) / I(t0)
```

This algebra cancels the arbitrary lineage convention for a correctly measured basket bridge. It does not elevate the 2015 redemption to an actual 2009 exchange rate. To map this to `CPI_JOINS.ZW.ratio` (1996→2011), multiply the required index ratio by the correctly denominated existing old-side `I(t0)/I(1996)` and set `t2` to the exact 2011 annual or otherwise matched CPI reference. Check the monthly alignment calculation; do not silently combine a daily index with an annual average in hyperinflation.

### 5.2 Numerical sensitivity of the hypothetical basket candidate

C1's figures would imply `Q = 3×10^8 ZWR/USD` if independently priced, which has not been demonstrated. At a same-date overlap (`G=H=1`) a hypothetical 86.4bn ZWR basket would be USD 288, and `L/Q = 833,333.33`. The ratio is large because the selected lineage convention is far from the reported purchasing-power equivalence; it is not 833,333-fold measured inflation.

| Assumed Q (ZWR/USD) | Hypothetical USD equivalent of 86.4bn ZWR at same date | Index multiplier L/Q, assuming G=H=1 |
|---:|---:|---:|
| 150,000,000 (half candidate) | 576 | 1,666,666.67 |
| 300,000,000 (candidate) | 288 | 833,333.33 |
| 600,000,000 (double candidate) | 144 | 416,666.67 |

All rows are **derived sensitivity scenarios, not observations**. Changing `G` by a factor of ten changes the proposed conversion by ten; changing `Q` by a factor of ten changes it inversely. No finite defensible uncertainty interval is established for `G` or `Q` by the evidence currently available. Do not substitute the cash, RTGS or OMIR series to fill `G`. Even if the December CCZ pair were genuine, a same-basket 14 November anchor (or comparable ZWR index between dates) is still missing.

**Exact minimum evidence to settle the join:** an original dated CCZ/CSO/RBZ/ZimVAC market-price file showing (1) identical item quantities and specifications, (2) observed ZWR cash and USD cash prices separately, plus RTGS prices if collected, (3) locality, outlet and same-day observations/aggregation rules, (4) treatment of shortages, controlled prices and nonavailability, (5) weights and sample frame, (6) old-side price index or matched costs back to 14 November and the USD-side series at overlap, (7) rights to redistribute observations or an appropriately licensed derived index. If only a representative basket rather than a CPI is available, identify the join as a basket proxy (at best C, likely D in these conditions); a dual-money survey alone does not confer A.

## 6. Comparison with the inspected app data

### 6.1 Reproducible repository evidence

Read-only GitHub connector, default branch at retrieval. The following are **file blob hashes**, not a single verified commit SHA. The exact commit and live deployed manifest were not retrieved. This limits claims about the live site. The paths below are relative to [budjmt/chrono-fx](https://github.com/budjmt/chrono-fx); the links are navigational rather than immutable commit links. Use the hashes to verify the inspected versions locally (`git cat-file -p <blob>` if present).

| Path | Blob SHA | Locator / finding |
|---|---|---|
| [docs/m6-spec.md](https://github.com/budjmt/chrono-fx/blob/main/docs/m6-spec.md) | `1dc3ef097d331df75be12f04ddfa1fba166532b9` | §10 gaps; §11 lines 416–423: price-level proxy 1.39, GDP 2.01, consumption deflator 0.77, prose says “The middle one is used.” It means the middle-listed GDP proxy, not the numeric median. |
| [scripts/data/sources/un-yearbooks.ts](https://github.com/budjmt/chrono-fx/blob/main/scripts/data/sources/un-yearbooks.ts) | `8084baf0dce09e09b1782a319c524d2812fdc1dc` | Lines 702–720: explicitly uses price-level proxy, 1996/2011 anchors, and note describing a 39% rise. |
| [scripts/data/build-history.ts](https://github.com/budjmt/chrono-fx/blob/main/scripts/data/build-history.ts) | `242b061152a1b1738566a45d07e1aaf3fd2f3dd1` | Lines 1323–1334 `joinRuns`: scale older indices by `b / join.ratio / a`; mark first later observation D. |
| [scripts/data/sources/hyperinflations.ts](https://github.com/budjmt/chrono-fx/blob/main/scripts/data/sources/hyperinflations.ts) | `8b1f4f005a11c3fd5e8e52d85f944408ba7644a0` | Lines 187–191, 231, 291–314: press compilation, ZWR rates and November estimate for the 14th; all 2008 Zimbabwe prices rated D in this monthly run. |
| [static/data/core/history.json](https://github.com/budjmt/chrono-fx/blob/main/static/data/core/history.json) | `575f5056e512f14c57670e6eab6bfba8225ed3d8` | `cpi.ZW`, `fx.ZWR`, `fx.X-ZWF`, `fx.X-USD-ZW`; see comparison table. |
| [static/data/core/monthly.json](https://github.com/budjmt/chrono-fx/blob/main/static/data/core/monthly.json) | `ad963dc2b1eef55c6986e623c9131daf26552640` | `cpi.ZW`, `fx.ZWR`; see table. |
| [src/lib/domain/golden-months.test.ts](https://github.com/budjmt/chrono-fx/blob/main/src/lib/domain/golden-months.test.ts) | `c2c49a334ab116c4b7e1eee3f8dd243dc9987fc1` | Lines 83–88, Zimbabwe Hanke/Kwok test. |

The authoritative project specification supplied for this task says missing or unsourced values should not be introduced merely to produce a result. For this particular hyperinflation, general interpolation rules (§4.2) must not silently create an apparent observed December or January ZWR CPI. The monthly missing records and existing approximate annual join are distinct issues.

### 6.2 Current values versus proposed treatment

All CPI values in the next table are the app's stored, normalized, lineage-aware indices, **not native basket prices**. Index offsets are zero-based. `cpi.ZW` in annual data starts in 1926; monthly series starts January 2007. Annual data is normalized to 2010 = 100.

| Record / date | Inspected app value and tier | Recommendation | Difference / scope |
|---|---|---|---|
| Monthly CPI July 2008, offset 18 | 7.0356e-13, D | Retain | None |
| Monthly CPI October 2008, offset 21 | 0.0426931, D | Retain | None |
| Monthly CPI November 2008, offset 22 | 2307.92, D (14 Nov) | Retain exact date and note | None |
| Monthly CPI December 2008, offset 23 | null | Retain ZWR gap; USD base candidate in §4.3 | No approved numeric change |
| Monthly CPI January 2009, offset 24 | null | Retain ZWR gap; USD index candidate in §4.3 | No approved numeric change |
| Monthly FX ZWR November 2008, offset 3 (start Aug 2008) | 669e9, D | Retain pending instrument audit; make limitation explicit | Check source dates, series type, compilation and payment channel; do not treat cash/OMIR averages as substitutes |
| Monthly FX ZWR December/January | No records | No proposed single FX series | Separate cash/RTGS evidence could inform benchmarks, not fill CPI |
| Annual CPI 2007, offset 81 | 1.17261e-18, D | Retain | None |
| Annual CPI 2008, offset 82 | null | Retain | None |
| Annual CPI 2009, offset 83 | 97.066, D | Retain current join; original USD CPI verification separately | None |
| Annual CPI 2010 / 2011 | 100 / 103.466, A | Retain | None |
| Annual FX ZWR 2009 | 2.5e14, C | Existing convention, not January transaction rate | No change; check fallbacks |
| Annual FX X-ZWF 2009 | 250, C | Same redemption/lineage convention | No change |
| Annual FX X-USD-ZW 2009 | 1, A | Retain for USD unit itself | No change |

The current November FX number is about 865,049 times the IASB November cash average and about 113,155 times smaller than its November OMIR average. This is not a replacement test: the instruments and date coverage are not matched. It demonstrates the need to label the existing rate's nature accurately. A single mixed FX value cannot answer the question about a cash note versus a bank balance.

### 6.3 Current splice versus user-supplied baseline

Source P, `un-yearbooks.ts` lines 702–720, actual constants:

```ts
const ZW_DOLLAR_PRICES = (0.5201 / 0.5383) * (103.1568 / 71.9312);
const ZW_UNITS = 1000 * 1e10 * 1e12 * 250;
// CPI_JOINS.ZW: at: 2009, years: [1996, 2011]
ratio: (ZW_DOLLAR_PRICES * ZW_UNITS) / 10.0137
```

The comments identify World Bank relative price levels, US CPI and 1996 FX as the inputs; the original World Bank releases, edition, dataset observation keys and source revisions were not re-fetched in this task. The code inputs are **verified repository evidence only**, not independently verified primary observations. Specifically, the code's comments cite `PA.NUS.PPP × 2,498.7242`, 0.5383 and 0.5201; it also cites the PWT 11.0 household consumption deflator. Reproducing these macro proxies from original data and locating the original 2005 price survey would be a distinct audit.

**Derived:** exact code factor F = 1.3856164478856303; L_first = 2.5e27 first dollars/USD; ratio = F × L_first / 10.0137 = 3.45930187614e26. Under `joinRuns`, if only F changes and all other inputs remain fixed, the pre-2009 index scale is inversely proportional to F, and the *forward* domestic price-path result across the join is proportional to F. Reverse results are inversely proportional. These are algebraic sensitivities, not engine executions.

| Scenario (1996→2011 USD price factor) | Factor F | Forward cross-join relative to inspected implementation | Relative to supplied GDP baseline 2.01 |
|---|---:|---:|---:|
| GDP, user's baseline / stale spec | 2.01 | 1.45062 (+45.06%) | 1.00000 |
| Current World Bank price-level calculation | 1.38561645 (≈1.39) | 1.00000 | 0.68936 (−31.06%) |
| Penn World Table consumption deflator proxy | 0.77 | 0.55571 (−44.43%) | 0.38308 (−61.69%) |

Using the rounded 1.39 instead of the exact code calculation gives −30.85% relative to 2.01. The extreme spread is 2.01/0.77 = 2.61039, not a confidence interval. The current factor is the numerical median of the three, but that alone does not establish accuracy. The GDP proxy includes non-household activity; PWT consumption deflators and the World Bank price-level approach are conceptually different and may share national-account/ICP inputs. They are not three independent observations of a 2008/09 basket.

The earlier 2005 survey was rejected in the M6 specification because using official prices and market FX produced a join around tenfold out. The same §11 reports the market-dollar index around one-twentieth of PWT's by 2007. Those are project-reported diagnostics, not newly reproduced measurements. Do not resurrect that join or replace the current median proxy simply because another basket conversion looks plausible.

### 6.4 Representative conversions, affected observations, and risk to existing results

The stale M6 spec gives **100 ZWD in 1990 → USD in 2012: USD 59 through Zimbabwe prices, USD 72 through US prices**. This is a documented historical example, not a newly run conversion. If its domestic-price result of 59 used the 2.01 join and all other inputs remain unchanged, the sensitivity calculation yields:

| Join assumption | Conditional domestic-price result (USD) | US-price path |
|---|---:|---:|
| 2.01 | 59.00 (documented baseline) | 72 (documented baseline) |
| 1.38561645 | 40.67 | unchanged by the splice alone |
| 0.77 | 22.60 | unchanged by the splice alone |

This is not confirmation of the current app result. F9's method selection may switch paths, especially when D joins compete with better-tier FX paths. The displayed default, range and reciprocal result must be tested separately.

Affected observations if the splice were changed: `cpi.ZW` has 82 non-null annual points from 1926 through 2007; `monthly.cpi.ZW` has 23 pre-join non-null monthly points from January 2007 through November 2008. All are potential normalization effects, not 105 distinct user conversions. A uniform pre-join rescaling should cancel for same-side price ratios. Confirm that the monthly builder actually uses the same alignment and that cross-frequency paths also cancel. Post-join indices, other economies and same-date nominal FX should not change from a splice-only adjustment. The absence of a live run prevents quantifying the number of affected UI results or proving absence of regressions.

Protect these known golden tests (P, `golden-months.test.ts` lines 83–88):

- June→July 2008 inflation as a fractional increase of 26.0024, tolerance `1e-4`.
- July 2007→July 2008 inflation as a fractional increase of 2,311,508.8887, tolerance `0.03`.
- 10^10 second dollars July 2008 → third dollars August 2008, expected `4.685e9 / 1e8 = 46.85`, tolerance `0.01`.

These tests are based on the existing Hanke/Kwok series and legal denomination handling; they do not validate the early-2009 join. No test was executed here.

## 7. Integration recommendation (research handoff only)

1. **Do not change `CPI_JOINS.ZW`, its D rating, or the missing old-dollar observations.** There is no new qualified numeric replacement. Do not encode a new legal ZWR→USD exchange ratio from the CCZ basket lead.
2. Reconcile `docs/m6-spec.md` §11 with `un-yearbooks.ts`: the implemented factor is the median 1.38561645, not 2.01. Suggested prose: “The price-level proxy is used (about 1.39); GDP gives 2.01 and PWT consumption gives 0.77.” This is a documentation proposal, not an applied edit. Confirm actual deployed build before making assertions about the live site.
3. Track a separate USD-era December/January CPI verification item. The proposed data candidate in source units is `2008-12: 100`, `2009-01: 97.7`, December 2008 = 100, Zimbabwe USD-era CPI; no approved application entry until the original CSO release, weights, coverage, actual quote currencies, annual average and permissions are checked. Candidate normalization in §4.3 is provisional. December 2008 USD CPI must not automatically become a ZWR CPI point merely because the economy key is shared. The gap must remain distinguishable from a valid USD-era observation. If the data model cannot keep them apart, leave both monthly slots empty rather than misrepresent the series.
4. Treat F's three maize observations as independent commodity benchmarks, not general CPI. Keep payment-channel distinctions in provenance; any future cash/RTGS FX data should retain separate instrument identifiers (and date/aggregation information) rather than merge into a misleading common rate. If current schema cannot express multiple instruments, keep them as research evidence until the app team decides how to represent them.
5. Suggested note (not a code change): “Zimbabwe's November 2008 price estimate ends on the 14th. Later old-dollar consumer prices are missing. Cash and bank-transfer exchange rates diverged dramatically; neither measures consumer inflation. The join into the USD-era price index is estimated.” Use M's dated claim only after source/quote recheck; do not turn the 285,714× spread into a universal monthly spread.
6. App-side validation required: pin same-date ZWR cash versus bank examples (if supported); confirm old dollar code before February reform and fourth dollar after it; compare November 14 with November month-end labels; test December/January missing data fallback, interpolation and annual fallback; test pre→post and post→pre domestic paths; test USD-price and nominal-FX paths separately; run golden-months and full golden tests, `pnpm data:citations`, `pnpm data:validate`, and inspect the displayed source/tier notes. Enumerate affected observations and paths from a pinned commit; verify live manifest separately. No such tests or production modifications were performed here.

## 8. Unresolved items and inaccessible leads

| Priority | Original material sought / publisher or archive route | What was attempted and obtained | What would settle the question |
|---|---|---|---|
| 1 | CCZ monthly cost-of-living/low-income urban family basket, November–December 2008 and January 2009. [CCZ website](https://www.ccz.org.zw/), [contact route](https://www.ccz.org.zw/contact-us/). Contemporary newspaper archives C1–C4. | Searches for Zimbabwe CCZ December 2008 basket and dollarization price surveys produced the reported 86.4bn/288 pair and other CCZ foreign-currency comparisons. CCZ contact page was not successfully opened; no original price sheets recovered. | Obtain dated item-level schedules, weights, outlet lists, original prices by tender and calculation notes explaining whether parenthetical USD values are converted. Ask specifically for matched 14 November/late-November observations and January foreign-currency survey. Secure reuse permission. |
| 2 | Central Statistical Office (now ZIMSTAT), *Consumer Price Index (Dec 2008=100)–Feb 2009*, March 25, 2009. Original URL cited by H K: http://www.mofed.gov.zw/Feb2009_CPI.pdf . [Internet Archive route](https://web.archive.org/web/*/http://www.mofed.gov.zw/Feb2009_CPI.pdf), [ZIMSTAT](https://www.zimstat.co.zw/). | Original URL failed; H K and CFU repost recovered. No successful archived copy established. Archive wildcard is a route, not a verified snapshot. | **Download (manual step):** request original March 25 release from ZIMSTAT/statistical library or recover archived file at URL above, save as `.cache/sources/zimbabwe/Feb2009_CPI.pdf`. Also obtain Dec 2008 price collection basis, complete monthly 2009 release and revisions, original CPI weights and documentation; establish whether December represents observed USD prices, a converted index, or a retrospective base. |
| 3 | ZimVAC urban food-security assessment market-price annex/schedules, January 2009. [FNC document route](https://www.fnc.org.zw/documents/), V report. | V text read; p. 7 confirms price information was collected; p. 14 gives maize range but no complete dual-money sheet. Image fetch unsuccessful on relevant page. | Obtain raw market-price collection schedules, not only the household questionnaire: interview date, market, item, package, currency as reported, tender/payment method, conversion and sampling weights. |
| 4 | FEWS NET original market-price database and metadata for Harare/Mbare, November 2008–January 2009. [FEWS NET data explorer](https://fews.net/data). | Found F's original image-checked report and monthly values; did not retrieve observation-level data or instrument metadata. | Export records with original currency/units, observation dates, market, commodity, retail/wholesale definitions and USD conversion method; determine if ZWR and USD quotes coexist for identical dates/items. |
| 5 | RBZ original January 2009 MPS, price-comparison worksheet (R p. 68), FX dealer returns underlying IMF Fig. 1, and Zfn bulletins underlying IASB paper. [RBZ](https://www.rbz.co.zw/), [IMF report](https://www.imf.org/external/pubs/ft/scr/2009/cr09139.pdf), [IASB paper](https://www.ifrs.org/content/dam/ifrs/meetings/2010/may/ifric/1005ap12obsifricias29chronichyperinflation.pdf). | Official MPS text read, basket image failed; IMF graph and IASB tables inspected. No daily raw rate file found. | **Download (manual step):** save RBZ MPS as `.cache/sources/zimbabwe/mpsjan2009.pdf`; inspect printed p. 68 and differences between versions. Request FX series with actual cash versus RTGS quotes, sampling method, timestamps, code changes and aggregation; resolve December OMIR after closure. These settle FX only, not the basket splice. |
| 6 | CSO/ZIMSTAT/ILO CPI methodological descriptions, including [ILO 2013 Zimbabwe CPI metadata lead](https://webapps.ilo.org/ilostat-files/SSM/SSM1_NEW/E/ZWE_CPI_Descriptions%20-2013.pdf). | Search results identified later documentation; not successfully inspected in full. IMF statistical annex leads had differing descriptions of older weight bases; no reconciliation established. | Original 2008 and 2009 CPI methodology and weight tables, including definition of informal retail and foreign currency purchases. Later metadata may not retrospectively describe 2009. |
| 7 | February 2009 statutory redenomination instrument, 2015 demonetization notice, payment-mode rules. [RBZ archive route](https://www.rbz.co.zw/). | MPS §§5.3–5.4 read; exact legislative instrument and 2015 redemption notice not independently retrieved. Repo convention verified, not independently revalidated. | Find Gazette/SI and RBZ demonetization notice with exact legal dates and distinct cash-note versus bank-account rates; ensure the 250 fourth-dollar convention is not represented as contemporaneous market parity. |
| 8 | Original 2005 survey used in rejected join; World Bank WDI price levels, GDP current/constant USD and PWT 11.0 source observations. [World Bank WDI](https://databank.worldbank.org/source/world-development-indicators), [PWT](https://www.rug.nl/ggdc/productivity/pwt/). | Verified code constants and M6 rationale only. No original vintage observation rows or exact earlier survey located/checked in this pass. | Retrieve source versions, indicators, observation keys and transformations. Reproduce the three ratios and previous tenfold discrepancy before making any proxy selection changes. |

## 9. Searched without a usable matched basket / audit limitations

Search families pursued: late-2008 Zimbabwe consumer prices by tender; CCZ family basket November/December 2008 and January 2009; early-2009 official CPI and December 2008 base; RBZ January monetary-policy price tables; FEWS NET/WFP/ZimVAC market monitoring; IMF Article IV parallel transfer/cash rates; IAS 29 hyperinflation accounting and OMIR; contemporaneous press reports. Result: meaningful commodity, official-USD CPI leads and FX evidence, but no verified identical dated representative basket in both ZWR and USD connected to both index runs. This is a bounded search, not a claim that no such survey exists. No archive capture is claimed without having opened it. WFP raw files, original CCZ releases and original CSO December/January price files remain outstanding; these are the highest-value next searches.

Image inspection succeeded for FEWS NET p. 3, IASB pp. 21–22, IMF Figure 1, Hanke/Kwok p. 359, and RBZ redenomination p. 100. Other relevant original PDF text was inspected, but page images were not successfully obtained for all cited tables; those claims are explicitly provisional for ingestion. No OCR substitution is represented as image verification. Some reports have only month precision. Source permissions remain uncertain for most sources. The 2005 survey and all macro proxy inputs were not independently reproduced. Repo default-branch blobs were retrieved but the commit was not pinned and the live site was not tested. No independent verification of existing 2015 redemption rates was attempted to completion. The report makes a conservative methodological choice to reject converted parenthetical basket prices as a demonstrated overlap until original collection details are obtained. It does not claim the reported numbers are false.

**Acceptance accounting:** four target dispositions given; separate cash and bank FX records, direct consumer prices and calculation/sensitivity provided; existing data and tier comparison completed for inspected file versions; no verified replacement join; exact missing evidence and access routes specified. S1 remains incomplete for inaccessible originals and unestablished reuse rights; S2 is limited to blob-level comparison rather than commit-pinned engine validation; S3–S4 addressed as proposals and documented gaps; S5 supplied as a single report with integrated handoff section per user's requested format, not separate repository files. The research should remain open pending evidence and review, not marked done.
