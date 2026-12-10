# R-011 · Which Taiwan exchange rate did the IMF report, 1950–57?

Research report, 2026-12-08 | ChronoFX | Taiwan portion only | Researched by ChatGPT (GPT-6.2)

**Disposition: substantive identification; partial evidence verification; not ready to close R-011.** Suggested destination: `docs/research/incoming/2026-12-08-R-011-deep-research.md` (or the Taiwan investigation's `REPORT.md` after verification). No repository modifications made. This report uses the eight baseline values supplied in the task; I did not verify a production commit. The project rules are `spec.md` §§4.2, 6.3, D11–D12 and `PROTOCOL.md` §§5–7. Austria, Israel and France are outside this report.

## 1. Headline findings

1. **The seven numbers are an exact match to the IMF-derived annual end-of-period (EOP) series**, including all the repeated pairs. A contemporary statistical year label is not proof of a period average. The modern IMF ER dataset distinguishes EOP from period average, and the legacy IFS mapping distinguishes `ENDE_XDC_USD_RATE` from `ENDA_XDC_USD_RATE`. An independently retrieved mirror of the IMF data reproduces every shipped value (S1–S3 below). The app's original IMF download/vintage and Taiwan-specific original IFS note remain unverified.
2. The numerical sequence is best interpreted as **selected bank selling rates for US dollars**, progressively incorporating certificates and import charges: late-1950 general bank selling quote 10.30; 1951–52 certificate selling quote 15.65; 1953–54 taxable-import selling quote 18.78; 1955–56 other-import selling quote 32.28. It is not a uniform market rate, a buying rate, a legal IMF par-value sequence, or an observed annual average of all transactions. The early classifications are supported by historical schedules; the later class is explicitly named in a UN table. Exact IMF selection rationale awaits the country note.
3. **The 1957 seam is a source/transaction-class change.** The IMF-derived EOP series still gives 32.28 in 1957, and a UN table explicitly lists 32.28 for other imports in each of 1955–57, alongside 24.78 for government imports. PWT 11.0 gives 24.78 in all of 1956–58. Its number matches a preferential government-import selling quote, not a market-wide rate. A 1959 World Bank report gives conflicting import numbers for end-1957; this conflict needs checking, not averaging away.
4. **Recommendation: downgrade all eight observations to C for general-purpose conversion and disclose their restricted scope.** Keep the current values only as labeled interim benchmarks if the maintainer permits an exception to the annual-average rule. Do not describe them as annual means. If a year-end proxy is not permitted, leave the corresponding general annual series gaps rather than manufacture data. In 1952 and possibly 1954, the selected selling quote was sufficiently stable that a narrow-class annual mean may equal the endpoint, but continuity and exemptions must be verified in the original schedules. Do not substitute PWT wholesale.
5. A Taiwanese doctoral thesis provides a monthly official-selling and Taipei market-quotation series through 1953; contemporary IMF annual reports explain the 1953–56 tax and certificate arrangements. The Taiwan historical statistics archive lists scans of all seven financial yearbooks (1950–56) with individual links, but the viewers did not expose the pages. The one successfully image-checked contemporary report (World Bank, 1959, p.16) independently confirms the 1950 buy/sell distinction and a subsequent multiplicity of rates. Most other PDF evidence below is text-layer evidence only; all proposed numerical citations require page-image verification before integration.

## 2. Definitions, provenance and period

All rates below are **New Taiwan dollars per US dollar** (NTD/USD), not dollars per NTD. Contemporary sources use NT$, not modern ISO codes. Bank *selling* means the customer buys USD (the direction appropriate for the user's NTD-to-USD example). Bank *buying* means the customer sells USD; its reciprocal is shown for comparison only and not as an available USD-purchase quote. Certificate prices expressed in NTD per USD of entitlement are components, not standalone FX rates. An effective rate here means the cost or receipt inclusive of compulsory charges, mixed settlement and/or certificates, not a trade-weighted nominal effective exchange rate index.

### 2.1 Exact series fingerprint

S1, Statizoid's IMF ER mirror, identifies the indicator as “Domestic currency per US dollar (End-of-period (EoP))”, updated 2026-08-18, retrieved by that site 2026-11-27. The year-keyed HTML table is a directly read secondary copy of official data, not the original official file. S2, IMF Exchange Rates (ER), confirms both aggregation modes exist. S3, IMF's 2018 IFS mapping table, gives the following legacy identifiers (text-layer reading, PDF p.26; printed page not confirmed):

| Definition | Legacy print line/code | Legacy API indicator |
|---|---|---|
| USD rate, end of period | `..AE.ZF...` | `ENDE_XDC_USD_RATE` |
| USD rate, period average | `..RF.ZF...` | `ENDA_XDC_USD_RATE` |

The old descriptor for both lines in that generic mapping is Market Rate. This generic title cannot override the historical transaction-class evidence. A Taiwanese Economic Data Center IFS catalogue (S4) identifies `TWN.XDC_USD.EOP_RT.A` as an annual USD end-period indicator for the economy it calls Taiwan Province of China. `TWN` is the economy key in that catalogue; do not substitute mainland `CHN` data. The S4 catalogue is not proof of the exact current IMF API dimension ordering or of a particular vintage. The original IFS country number, historical printed table and current portal full SDMX key have not been verified.

| Year | Supplied app value / tier | S1 EOP cell (year key) | Difference in rate | PWT 11.0 `xr` via S11 |
|---|---:|---:|---:|---:|
| 1950 | 10.30 / A | 10.30 | 0 | unavailable |
| 1951 | 15.65 / A | 15.65 | 0 | 10.30 |
| 1952 | 15.65 / A | 15.65 | 0 | 10.30 |
| 1953 | 18.78 / A | 18.78 | 0 | 15.55 |
| 1954 | 18.78 / A | 18.78 | 0 | 15.55 |
| 1955 | 32.28 / A | 32.28 | 0 | 15.55 |
| 1956 | 32.28 / A | 32.28 | 0 | 24.78 |
| 1957 | 24.78 / B | 32.28 | +7.50 | 24.78 |

All seven target observations agree to the displayed precision. This is strong evidence of series identity but does not prove which vintage or loader supplied them. A mirror, IFS catalogue and generic IMF mapping are shared provenance, not independent confirmation of the economic meaning. The mirror's annual EOP observations are year-end observations, not repeated quotations generated by interpolation. Repeated values are consistent with administered tariffs; whether there were intervening revisions is a separate question.

### 2.2 Currency transition

Taiwan's 15 June 1949 reform introduced NTD in place of old Taiwan dollars, 40,000 old to 1 new (S5, S6, S19). The initial official exchange basis was 5 NTD/USD. The World Bank (S5, image-checked p.16) describes a 20% par / 80% certificate export settlement and full certificate requirement for imports in the initial system. The preferential basis and market certificate price could differ. The 5 rate was abolished during 1950; the late-1950 bank rates were 10.25 buying and 10.30 selling. A secondary monetary chronology gives 14 January 1950 as the end of the old-note exchange period (S19); the legal extension itself has not been opened. None of the eight target values needs a 40,000 adjustment. Do not combine pre-reform Taiwan-dollar observations or mainland gold/silver yuan rates with this series.

## 3. Target-year dispositions

Evidence grades in this report: **I** = image-checked source; **T** = opened, extracted text/table only (not image-checked); **M** = read machine-readable/HTML table; **L** = lead only. These evidence labels are separate from ChronoFX tiers. Every row has the corresponding S1 EOP cell in §2.1; the evidence below identifies the transaction class, independently where possible.

| Target year | Source locator and numerical evidence | Economic interpretation and recommended disposition |
|---|---|---|
| 1950 | S5, p.16 (PDF p.25), I: 10.25 export, 10.30 import by fall. S7, pp.255–257 (PDF pp.267–269, verify mapping), December row 10.30, T. | **10.30, C**, late-year Bank of Taiwan USD selling benchmark. Not annual: earlier rates changed from 5 through 7.50, 8 and higher. Request full 1950 monthly/daily bank schedules and exact effective dates. |
| 1951 | S7, p.256, December selling cell 15.65, T; S8, slide 12, year-end private imports/outward remittances 15.65, T; S9, April reform narrative. | **15.65, C**, year-end certificate-based bank selling rate for ordinary private imports/remittances; government/aid preferential rates were different. Request April–May circulars and December schedule. No whole-year average verified. |
| 1952 | S7, pp.256–257, Jan–Dec bank-selling column 15.65, T; S10, 5 January 1953 schedule gives certificate selling 15.65. | **15.65, C**, selected certificate selling rate. All 12 monthly quotations match; likely fixed for this class in 1952, not general FX. Request 1952 annual financial yearbook and daily/weekly revisions to establish continuous tariff, class and mean. |
| 1953 | S10, printed p.92/PDF p.108, T: 15.65 certificate selling, defence tax of 20% from 12 September. S13, IMF 1954 report p.96/PDF p.108, T. S7 December selling 18.78. | **18.78, C**, year-end taxed private-import selling rate, derived as 15.65 × 1.20. Not applicable to exempt imports; not the annual average. Conditional time-weighted calculation in §4. |
| 1954 | S14, IMF 1955 report pp.105–106/PDF p.117 onward, T: tax extended in June; S15, UN table 31, printed p.163/PDF p.171, other-import selling 18.78 at end of 1954. | **18.78, C**, taxable import selling rate; underlying certificate 15.65, buying 15.55. Fixed taxable tariff may have applied all year for some imports, not all payments. Obtain full-year exemptions, retention scheme, and June tax circular. |
| 1955 | S15 table 31, 1955 other imports 32.28, government imports 24.78, T. S14 and S16 describe March and September certificate reforms. S17, p.8, gives a conflicting 31.69 effective private-import calculation at end-1955. | **32.28, C**, reported other-import selling rate at year-end, not basic BOT rate or annual mean; exact certificate/tax decomposition not established. Obtain September schedule and December IFS/Bank tables. Do not substitute 31.69 on present evidence. |
| 1956 | S15 table 31, 1956 other imports 32.28 and government imports 24.78, T; S16 IMF report p.107/PDF p.121, T, documents variable certificate prices, defence tax and special official rates. | **32.28, C**, end-year other-import selling benchmark, not a market rate. Fixed endpoint does not prove no changes in the underlying certificate price or transaction mix. Acquire 1956 yearbook, 1957 IMF report and monthly schedules. |

Proposed note text, to be used only once original figures and rights are cleared:

- 1950: `Year-end Bank of Taiwan USD selling rate, following several changes during 1950; not an annual average.`
- 1951–52: `Year-end exchange-certificate selling rate for selected private payments; preferential and other rates coexisted. Not a representative market rate.`
- 1953–54: `Year-end taxable import selling rate, including a 20% defence charge on the 15.65 NTD/USD certificate rate; exemptions applied.`
- 1955–56: `Year-end other-import selling rate in the multiple exchange-rate and certificate system; government imports and foreign-exchange purchases used other rates.`

C is justified by the project's controlled-rate category, not by demoting official evidence to a secondary source. If original evidence cannot be acquired, these remain research proposals, not ready-to-ship curation entries. The numerical changes recommended for the interim values are zero; the changes are classification, annual-period disclosure and tier. If the app cannot accurately label a proxy, prefer an unavailable general annual rate to an A-rated false average.

## 4. Dated schedules, alternatives, and annual-average tests

### 4.1 1950–52

S17, printed p.7 (PDF p.9), reports official quote revisions to 7.50 on 14 February 1950 and 8.00 on 18 April; S7 monthly series records additional revisions. S5 independently confirms 10.30 selling by fall. S7's NTD official USD selling column is identified in its note as `美匯官價（臺銀賣出）` (official USD rate, Bank of Taiwan selling); the parallel quote is identified as `美匯市價（北市買出）` in the extracted text (Taipei market rate, exact buy/sell wording needs image-check). S7's citations trace the official values to Chen (1953), pp.12–20 through May 1951 and Yuan (1998), pp.235–245 thereafter; market values to Chen (1953), pp.96–123. This is a secondary transcription from local sources, not an original Bank statement.

Monthly observations in S7 (month dates only; source sampling within month unknown; not daily averages):

| Year / class | Jan | Feb | Mar | Apr | May | Jun | Jul | Aug | Sep | Oct | Nov | Dec |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| 1950 official selling | 5 | 7.50 | 7.55 | 8 | 8.35 | 9.85 | 10.35 | 10.35 | 10.30 | 10.30 | 10.30 | 10.30 |
| 1951 official selling | 10.30 | — | — | 15.95 | 15.65 | 15.65 | 15.65 | 15.65 | 15.65 | 15.65 | 15.65 | 15.65 |
| 1952 official selling | 15.65 | 15.65 | 15.65 | 15.65 | 15.65 | 15.65 | 15.65 | 15.65 | 15.65 | 15.65 | 15.65 | 15.65 |
| 1953 official selling | 15.65 | 15.65 | 15.65 | 15.65 | 15.65 | 15.65 | 15.65 | 15.65 | 18.78 | 18.78 | 18.78 | 18.78 |

This table is provisional text-layer transcription, check only. For 1951, missing February/March official observations and April's apparent 15.95 (versus Wu's 15.85, below) preclude an annual reconstruction. The exact month statistic and changes within months must be checked. A simple equal-weight average of the 12 1950 observations is 9.0125, not 10.30. That is a **sample-quote mean, not a proven daily or transaction-weighted annual average**. In 1952 the same calculation yields 15.65. For 1953 the monthly-quote mean is 16.693333…, distinct from the conditional daily calculation below. These means are sensitivity checks only, not proposed replacement observations.

For April 1951 S17 (pp.7–8, PDF pp.9–10) gives public export 10.25, private export 14.73, public/US-aid imports 10.25, private imports 15.85. The public import quote is suspicious because it equals the buying quote; verify before use. S9 reports a policy basis of 10.35 and a 15.60 certificate price with categories based on import eligibility, and a private-export 20/80 mixed settlement. S8's **end-1951** table gives government/aid import selling 10.30, private imports/private outward remittance selling 15.65, inbound remittance buying 15.55, and mixed export buying rates 10.25/12.37/14.49. These need not contradict the April values because the dates differ; the April 15.85 versus monthly 15.95 conflict is unresolved. Do not treat certificate rates in different years as identically defined instruments.

S7's December market observations are 14.20 (1950), 27.00 (1951) and 23.10 (1952). These are locality-specific monthly quotes, not annual means or a universal lawful retail rate. S18's table 38 separately reports black-market numbers 11.82 (1950), 27.00 (1951), 23.11 (1952), 26.49 (1953), 30.31 (1954) and 38.53 (1955–57 grouped); timing is not established, so do not treat these as annual values. The closeness of 1951–52 figures may indicate shared underlying observations. S20 cites Ho (1978) for annual average market figures in 1953–57, which should be verified directly before any replacement.

### 4.2 1953–54: basic rate versus tax-inclusive selling rate

S10 records the 5 January 1953 settlement basis, official quote 10.30 and certificate buy/sell 15.55/15.65. Rice/sugar export settlement retained a 20/80 mixture. S13 (IMF annual report for 1954) reports the effective mixed export buying rate 14.49, then elimination of that mixture at the beginning of 1954. The buying rate of 14.49 is consistent with 0.2 × 10.25 + 0.8 × 15.55 = 14.49. Using the *selling* quote 10.30 instead would incorrectly produce 14.50.

From 12 September 1953, most private imports bore a 20% defence tax; certain direct industrial supplies and equipment were exempt (S10). The selling cost is 15.65 + 3.13 = **18.78**. The UN and IMF statements that receipts/payments were settled at certificate rates in early 1954 refer to the settlement basis, not necessarily the all-in purchase cost. S14 confirms the extension of the tax to most other purchases in June 1954.

**Conditional derived daily average, 1953 taxable private import class:** if the same class used 15.65 from 1 January through 11 September and 18.78 from 12 September through 31 December, with calendar-day weights 254 and 111 (365 total), then `(254*15.65 + 111*18.78)/365 = 16.601863014…`. This assumes the January 5 changes did not alter the selected class on January 1–4 and no other revisions; it is not a verified full-year daily mean. The S7 Jan–Aug quotations at 15.65 and Sep–Dec 18.78 support but do not prove the assumption. January 1–4 and exemptions must be checked against original regulations. A transaction-weighted mean requires volumes and is a different statistic. For 1954 a fixed taxable-import tariff of 18.78 over 365 days would give 18.78, but do not claim full-year coverage for all imports.

### 4.3 1955–56: certificate component, special payments and competing selling rates

S14 (IMF 1955) and S21 (UN 1955 survey p.78) describe the 1 March 1955 reform. The buy/sell basis remained 15.55/15.65 (midpoint 15.60). Certain government or essential transactions did not require the added certificate, whereas other importers and outward remitters could need entitlement for the full exchange amount. Exporters earned certificate portions varying with the export category. The IMF describes 6.00 as the announced certificate price on 10 March; UN describes a committee fixing it on 8 March (decision versus announcement, not necessarily contradiction). Certificates also traded at fluctuating prices. S16 records the September 1955 revision, market quotations 7–15, and March 1956 endpoint 12.40. It also reports that the preferential rate for diplomats and US armed services went from 34 to 36 in December 1955; direction/eligibility details need the full country schedule.

Under the S21 example for full certificate requirement and taxed selling, `r = 15.65 + 0.20*15.65 + c = 18.78+c`. At certificate cost 6 this is 24.78, at 12.40 it is 31.18, at 12.90 it is 31.68, and at 13.50 it would be 32.28. The last is a **reverse-engineered implied component, not an observed 13.50 certificate quote**. The market certificate range 7–15 would imply 25.78–33.78 for the full-charge class, if formula and tax base hold. Do not treat that range as a market USD exchange rate or extrapolate it to exemptions. Wu (S17, p.8) gives 31.69 (12.90 certificate) in prose; 31.68 is the arithmetic using the exact 15.65 basis. The one-cent discrepancy is minor; the difference from the UN endpoint 32.28 is material to provenance. The UN and S8 may be recording different classes/fixed versus market components, or different observation dates. The underlying source must settle it.

S15 is a contemporary official statistical compilation, not a verified direct BOT return. Its relevant header is `End of period`, Taiwan exchange rates, buying versus selling, table 31. The following is the key comparison (text extraction; annual private export and non-trade buying column alignments need checking):

| Rate class (bank side) | 1954 | 1955 | 1956 | 1957 |
|---|---:|---:|---:|---:|
| Other imports, selling | 18.78 | 32.28 | 32.28 | 32.28 |
| Government imports, selling | 18.78 | 24.78 | 24.78 | 24.78 |
| Sugar/rice exports, buying | 15.55 | 20.35 | 20.35 | 20.35 |
| Private other exports, buying | 15.55 | 26.35 | 26.35 | uncertain alignment |
| Non-trade, selling | 15.65 | 24.78 | 24.78 | 24.78 |

The earlier UN bulletin (S12, p.54) agrees on the sugar/rice, private export, government import and non-trade rows, with 29.05 private non-trade buying in 1955–57 in the text extraction; S15 has differing detail for non-trade buying. Keep these as separate printed vintages, not independent measurements. S15's 1957 other-import rate also conflicts with S5's image-checked 29.05 private-import quote (§5). Thus the class label is strong but an exact, universally applicable rate is not.

No full 1955 or 1956 annual-average series is derived: changes in certificates, taxes and eligibility prevent an honest day-weighted schedule without more dates. No verified tourist cash buying/selling tariff has been acquired. The diplomatic/military preferential rate is not automatically a tourist rate. The World Bank distinguishes a narrow parallel market for dollar notes, gold, unauthorized imports and travel/education funds (S5, p.17; text-layer only for p.17).

## 5. Separate 1957 seam check

PWT 11.0 (S11) annual `xr`, Taiwan (`TWN` in the workbook, to verify), appears in FRED as `XRNCUSTWA618NRUG`, annual NTD/USD, last updated 2026-02-04. The exact date-keyed cells 1956-01-01, 1957-01-01 and 1958-01-01 are each 24.78. The January timestamps index annual observations and are not transaction dates. The older PWT 7.1 FRED series `FXRATETWA618NUPN` has the same early values; it is shared lineage, not independent evidence. PWT's series descriptor is `Exchange Rate (market+estimated)`, not a Taiwan-specific explanation of this historical source or its averaging. PWT 11.0 main workbook and source crosswalk have not been read. Its 1957 rate equals the UN government-import selling figure at end-1957; the contemporaneous private/other-import series continued at 32.28 in the UN compilation and the IMF EOP mirror. Therefore the seam is an inter-series change, not evidence of 23% currency appreciation.

- Same-class IMF EOP 1956 to 1957: 32.28 to 32.28, zero change.
- Same-class UN government-import EOP 1956 to 1957: 24.78 to 24.78, zero change.
- Mixed app sequence: 32.28 to 24.78 = −23.23% in NTD/USD; implied NTD-to-USD result increases 30.27% from $30.98 to $40.36 for NT$1,000. This is mechanical arithmetic, not an observed appreciation.

**Conflicting independent report:** IBRD, *Economic Report on China (Taiwan)*, 17 June 1959, S5, p.16/PDF p.25, explicitly image-checked. Its end-1957 rate table lists government export 20.35, private export 26.35, government import **24.68**, private import **29.05**. These are actually printed that way, not a text-extraction error. The discrepancy with UN 24.78/32.28 could be a different class or tax basis, reporting error, or a mix-up of bank-side figures; cannot resolve without the underlying schedules. IMF's 1958 annual report chapter VI (S22, search lead) gives the April 1958 essential-import selling quote 24.78 and describes removal of the 20% defence charge and consolidation to two effective rates. That supports 24.78 as preferential, but does not alone certify the 1957 PWT period. In November 1958 further unification took place, and S5 notes additional exchange reform. The seam is not a redenomination.

**Recommendation for 1957:** retain 24.78 provisionally at C, label `PWT annual exchange-rate proxy; matches the year-end preferential government-import selling rate. Multiple rates; averaging and source basis unverified. Not comparable to the preceding IMF other-import rate.` If the maintainer chooses an explicitly EOP other-import series instead, 32.28 is the like-for-like *benchmark* (also C), but only after the IMF original/UN table image and conflict are checked; it is not a verified annual-average replacement. Do not smooth the join or infer depreciation/appreciation from these different rates.


## 6. Conversion impact: NT$1,000 into contemporary USD

Derived calculations, not observations. For rate `r` in NTD/USD, `U=1000/r`; `ΔU=1000/r−1000/r_app`; `%ΔU=100*(r_app/r−1)`. The absolute change in dollars is shown with direction; percentages refer to the USD result, not the rate. Values rounded only for display. A buying-side reciprocal is a mathematical equivalent, not necessarily a purchasable USD amount. Market benchmarks with uncertain dates and conditional arithmetic are deliberately identified. The table includes text-layer alternatives pending image verification, not just the more secure image-checked ones. The baseline row has zero difference in every year.

| Year | Alternative rate NTD/USD | Class / evidence | USD per NT$1,000 | ΔUSD | ΔUSD % |
|---|---:|---|---:|---:|---:|
| 1950 | 10.3 | Supplied baseline | 97.09 | +0.00 | +0.00% |
| 1950 | 5 | Early-year official basis (S5, S7) | 200.00 | +102.91 | +106.00% |
| 1950 | 7.5 | Feb 14 revision (S17) | 133.33 | +36.25 | +37.33% |
| 1950 | 7.55 | March quotation (S7) | 132.45 | +35.36 | +36.42% |
| 1950 | 8 | Apr 18 revision (S17) | 125.00 | +27.91 | +28.75% |
| 1950 | 8.35 | May quotation (S7) | 119.76 | +22.67 | +23.35% |
| 1950 | 9.85 | June quotation (S7) | 101.52 | +4.44 | +4.57% |
| 1950 | 10.35 | July/August quotations (S7) | 96.62 | -0.47 | -0.48% |
| 1950 | 10.25 | Late-year bank buying (S5, I) | 97.56 | +0.47 | +0.49% |
| 1950 | 14.2 | December Taipei market (S7) | 70.42 | -26.66 | -27.46% |
| 1950 | 11.82 | Market benchmark, timing unclear (S18) | 84.60 | -12.49 | -12.86% |
| 1950 | 9.0125 | Equal-month sample mean (derived S7) | 110.96 | +13.87 | +14.29% |
| 1951 | 15.65 | Supplied baseline | 63.90 | +0.00 | +0.00% |
| 1951 | 10.3 | Government/aid selling (S8); PWT annual proxy (S11) | 97.09 | +33.19 | +51.94% |
| 1951 | 10.25 | Public export buying (S8, S17); April public import quote disputed (S17) | 97.56 | +33.66 | +52.68% |
| 1951 | 12.37 | Mixed export buying (S8) | 80.84 | +16.94 | +26.52% |
| 1951 | 14.49 | Private export buying, year-end (S8) | 69.01 | +5.12 | +8.01% |
| 1951 | 15.55 | Inward remittance buying (S8) | 64.31 | +0.41 | +0.64% |
| 1951 | 14.73 | April private export buying (S17) | 67.89 | +3.99 | +6.25% |
| 1951 | 15.85 | April private import selling (S17) | 63.09 | -0.81 | -1.26% |
| 1951 | 15.95 | April monthly selling cell, conflicting (S7) | 62.70 | -1.20 | -1.88% |
| 1951 | 27 | December Taipei market (S7); S18 benchmark | 37.04 | -26.86 | -42.04% |
| 1952 | 15.65 | Supplied baseline | 63.90 | +0.00 | +0.00% |
| 1952 | 10.3 | PWT annual proxy (S11) | 97.09 | +33.19 | +51.94% |
| 1952 | 23.1 | December Taipei market (S7) | 43.29 | -20.61 | -32.25% |
| 1952 | 23.11 | Market benchmark, timing unclear (S18) | 43.27 | -20.63 | -32.28% |
| 1953 | 18.78 | Supplied baseline | 53.25 | +0.00 | +0.00% |
| 1953 | 10.3 | January official basis (S10) | 97.09 | +43.84 | +82.33% |
| 1953 | 15.65 | January certificate selling (S10); preferential selling (S12) | 63.90 | +10.65 | +20.00% |
| 1953 | 15.55 | Certificate buying; PWT annual proxy (S10, S11) | 64.31 | +11.06 | +20.77% |
| 1953 | 14.49 | Mixed rice/sugar export buying (S13) | 69.01 | +15.76 | +29.61% |
| 1953 | 26.49 | Market benchmark, timing unclear (S18) | 37.75 | -15.50 | -29.11% |
| 1953 | 16.601863 | Conditional day-weighted taxable import mean (derived S7, S10) | 60.23 | +6.99 | +13.12% |
| 1953 | 16.693333 | Equal-month sample mean (derived S7) | 59.90 | +6.66 | +12.50% |
| 1954 | 18.78 | Supplied baseline | 53.25 | +0.00 | +0.00% |
| 1954 | 15.65 | Base certificate selling/non-trade selling S15 (conflicts S12) | 63.90 | +10.65 | +20.00% |
| 1954 | 15.55 | Certificate buying/PWT proxy (S11–S15) | 64.31 | +11.06 | +20.77% |
| 1954 | 30.31 | Market benchmark, timing unclear (S18) | 32.99 | -20.26 | -38.04% |
| 1955 | 32.28 | Supplied baseline | 30.98 | +0.00 | +0.00% |
| 1955 | 15.55 | Base buying/PWT proxy (S11, S14) | 64.31 | +33.33 | +107.59% |
| 1955 | 15.65 | Base selling (S14) | 63.90 | +32.92 | +106.26% |
| 1955 | 24.78 | Government import selling (S12, S15); fixed certificate scenario | 40.36 | +9.38 | +30.27% |
| 1955 | 20.35 | Sugar/rice export buying (S12, S15) | 49.14 | +18.16 | +58.62% |
| 1955 | 26.35 | Other export buying (S12, S15) | 37.95 | +6.97 | +22.50% |
| 1955 | 29.05 | Non-trade private buying (S12; alignment provisional) | 34.42 | +3.44 | +11.12% |
| 1955 | 21.95 | Non-trade buying (S15; alignment provisional) | 45.56 | +14.58 | +47.06% |
| 1955 | 31.69 | Private import rate (S17) | 31.56 | +0.58 | +1.86% |
| 1955 | 31.68 | Derived 12.90 certificate scenario; S8 quote | 31.57 | +0.59 | +1.89% |
| 1955 | 25.87 | Export effective receipt (S17) | 38.65 | +7.68 | +24.78% |
| 1955 | 34 | Special diplomatic/military rate, before Dec (S16) | 29.41 | -1.57 | -5.06% |
| 1955 | 36 | Special diplomatic/military rate, Dec (S16) | 27.78 | -3.20 | -10.33% |
| 1955 | 25.78 | Conditional full-charge cost at certificate 7 (derived S16, S21) | 38.79 | +7.81 | +25.21% |
| 1955 | 33.78 | Conditional full-charge cost at certificate 15 (derived S16, S21) | 29.60 | -1.38 | -4.44% |
| 1955 | 38.53 | Grouped 1955–57 market benchmark, NOT year-specific (S18) | 25.95 | -5.03 | -16.22% |
| 1956 | 32.28 | Supplied baseline | 30.98 | +0.00 | +0.00% |
| 1956 | 24.78 | Government import selling/PWT annual proxy (S11, S15) | 40.36 | +9.38 | +30.27% |
| 1956 | 20.35 | Sugar/rice export buying (S12, S15) | 49.14 | +18.16 | +58.62% |
| 1956 | 26.35 | Other export buying (S12, S15) | 37.95 | +6.97 | +22.50% |
| 1956 | 29.05 | Non-trade private buying (S12; alignment provisional) | 34.42 | +3.44 | +11.12% |
| 1956 | 24.68 | Non-trade buying (S15; alignment provisional) | 40.52 | +9.54 | +30.79% |
| 1956 | 31.18 | March conditional full-charge cost (derived S16, S21) | 32.07 | +1.09 | +3.53% |
| 1956 | 38.53 | Grouped 1955–57 market benchmark, NOT year-specific (S18) | 25.95 | -5.03 | -16.22% |
| 1957 | 24.78 | Supplied baseline | 40.36 | +0.00 | +0.00% |
| 1957 | 32.28 | IMF EOP / UN other-import selling (S1, S15) | 30.98 | -9.38 | -23.23% |
| 1957 | 24.68 | Government import selling (S5, I); non-trade buying (S15) | 40.52 | +0.16 | +0.41% |
| 1957 | 29.05 | Private import selling (S5, I); non-trade private buying (S12) | 34.42 | -5.93 | -14.70% |
| 1957 | 20.35 | Government export buying (S5, I; S12) | 49.14 | +8.78 | +21.77% |
| 1957 | 26.35 | Private export buying (S5, I; S12) | 37.95 | -2.40 | -5.96% |
| 1957 | 38.53 | Grouped 1955–57 market benchmark, NOT year-specific (S18) | 25.95 | -14.40 | -35.69% |

A lower quote may improve accuracy for its named transaction class, but not for a generic customer. The 1950 bank-side spread alone is small; the early-year and late-year difference is substantial. The 1951–52 market quotes imply appreciably fewer dollars than the app, while preferential imports imply appreciably more. The conditional 1953 average illustrates the cost of treating a late-year tax-inclusive rate as a yearly average. The 1955–57 differences among legal categories are large even without a black-market adjustment. The appropriate change now is confidence and label, not an unconditional numerical replacement. No verified annual market series or representative trade-volume weights were acquired.

## 7. Source and rights register

Access date for this investigation: 2026-12-08. I = image checked; T = text extraction only; M = HTML/machine-readable; L = unverified lead. PDF pages are one-based; `#page=` is a navigation aid, not proof of pagination. Where a printed page has not been confirmed, that is stated. No original scans or datasets are bundled in this report. Rights decisions below are conservative research recommendations, not legal determinations. Public availability alone does not confer a redistribution licence.

| Key | Bibliographic reference and exact locator | Access | Reuse / recommendation |
|---|---|---|---|
| S1 | Statizoid. (2026). *Taiwan: Domestic currency per US dollar (End-of-period (EoP))*; annual year-keyed table, 1950–57. https://economy.statizoid.com/stat/domestic-currency-per-us-dollar-end-of-period-eop/taiwan/ | M | Mirror terms not established; check only. Obtain values directly from IMF for shipping. |
| S2 | International Monetary Fund. (n.d.). *Exchange Rates (ER)* [Data set]. https://data.imf.org/Datasets/ER | M, dataset metadata only | IMF data policy below; original observations not downloaded. |
| S3 | International Monetary Fund. (2018). IFS series mapping, eLibrary publication ISBN 9781484354162, PDF p.26; printed page and full publication title not established. https://www.elibrary.imf.org/downloadpdf/display/book/9781484354162/9781484354162.pdf#page=26 | T | Metadata check only; IMF publication not an openly licensed scan. |
| S4 | Taiwan Economic Data Center. (n.d.). *IMF 國際金融統計 (IFS) 資料庫*, Taiwan Province of China, annual catalogue, key `TWN.XDC_USD.EOP_RT.A`. https://net-imf.tedc.org.tw/search/view2.php?book=Taiwan+Province+of+China&db=IMF&desc=IMF+%E5%9C%8B%E9%9A%9B%E9%87%91%E8%9E%8D%E7%B5%B1%E8%A8%88+%28IFS%29+%E8%B3%87%E6%96%99%E5%BA%AB&freq=A | L/M partial catalogue | Third-party catalogue; subscription/data rights not established; check only. |
| S5 | Tolley, H. E. (1959, June 17). *Economic report on China (Taiwan)* (Report FE-11). International Bank for Reconstruction and Development. p.16 (PDF p.25), p.17 (PDF p.26). https://documents1.worldbank.org/curated/en/542851468304871069/pdf/FE110Green0Cov0a00Taiwan00Box02664B.pdf#page=25 | I p.16; T p.17 | Publicly disclosed historic report; specific open licence not established, check only; short factual citations. |
| S6 | National Taipei University of Business Library. (2023, September 14). *金融改革與進口替代：混亂中求穩定（1945–1960）* [Financial reform and import substitution]. https://library.ntub.edu.tw/wSite/ct?ctNode=2945&mp=1&xItem=12146 | M | No explicit open licence established; check only. Confirms June 1949 and 40,000:1. |
| S7 | Lin, Z.-X. (林子新). (2013). *Encompassing villages with cities: China's nation-state revolution and Taiwan's urban-rural reverse (1945–1953)* [Doctoral dissertation, National Taiwan University]. Monthly table, approx. printed pp.255–257, PDF pp.267–269; verify page mapping. https://tdr.lib.ntu.edu.tw/bitstream/123456789/6211/1/ntu-102-1.pdf#page=268 | T | Repository access is not a data reuse grant. Check only; obtain original Chen/Yuan tables. |
| S8 | Wu, T.-M. (吳聰敏). (2023, November 6). *外匯管制* [Foreign exchange controls, lecture slides]. National Taiwan University, slide 12. https://homepage.ntu.edu.tw/~ntut019/te400/bm-T4A-ExRate-Taichung-2023.pdf#page=12 | T | No open licence established; check only. |
| S9 | Hong, S.-Y. (洪紹洋). (Date to verify). 1950年代美援小型民營工業貸款與匯率制度之變革：以中央政府與臺灣省議會之折衝為中心. Taiwan Historica journal, vol.61 no.3, article beginning p.331, PDF p.13 (printed p.343 by offset; verify). https://www.th.gov.tw/new_site/05publish/03publishquery/02journal/01download.php?COLLECNUM=401061309#page=13 | T | Publication licence unverified; check only. |
| S10 | United Nations ECAFE. (1955). *Economic survey of Asia and the Far East 1954*. p.92, PDF p.108. https://repository.unescap.org/bitstream/handle/20.500.12870/1661/ESCAP-1955-FS-Economic-survey-Asia-Far-East-1954.pdf?isAllowed=y&sequence=1#page=108 | T | UN publication, no explicit open licence for this edition established; check only. |
| S11 | Groningen Growth and Development Centre. (2025, October 7). *Penn World Table version 11.0* [Data set]. https://doi.org/10.34894/FABVLR ; https://www.rug.nl/ggdc/productivity/pwt/?lang=en ; FRED annual table `XRNCUSTWA618NRUG`: https://fred.stlouisfed.org/data/XRNCUSTWA618NRUG . Methodology citation: Feenstra, R. C., Inklaar, R., & Timmer, M. P. (2015). The next generation of the Penn World Table. *American Economic Review, 105*(10), 3150–3182. https://doi.org/10.1257/aer.20130954 . Older FRED PWT 7.1 series https://fred.stlouisfed.org/data/FXRATETWA618NUPN . | M, FRED cells; workbook not read | PWT 11.0 explicitly CC BY 4.0, https://creativecommons.org/licenses/by/4.0/ ; attribution and indication of changes. Use official versioned workbook for distribution, subject to source-specific exceptions. Earlier PWT is shared provenance, not another confirmation. |
| S12 | United Nations ECAFE. (1959, September). *Economic bulletin for Asia and the Far East*, 10(2), table 17, p.54/PDF p.56. https://repository.unescap.org/server/api/core/bitstreams/ed74e370-c9c9-4a45-b424-82bfb606a821/content#page=56 | T | No edition-specific open licence established; check only. |
| S13 | International Monetary Fund. (1954). *Annual report of the Executive Directors for the fiscal year ended April 30, 1954*, p.96/PDF p.108. https://www.imf.org/external/pubs/ft/ar/archive/pdf/ar1954.pdf#page=108 | T | IMF copyright; publication marked not for redistribution; check only, short citations. |
| S14 | International Monetary Fund. (1955). *Annual report of the Executive Directors for the fiscal year ended April 30, 1955*, pp.105–106/PDF pp.117–118. https://www.imf.org/external/pubs/ft/ar/archive/pdf/ar1955.pdf#page=117 | T | Same as S13. |
| S15 | United Nations ECAFE. (1961). *Economic survey of Asia and the Far East 1960*, table 31, p.163/PDF p.171. https://digitallibrary.un.org/record/3939777/files/Survey1960.pdf#page=171 . Compare December 1959 bulletin table 16, p.82/PDF p.83: https://repository.unescap.org/server/api/core/bitstreams/30ecbca2-f452-4b37-8c36-307de85f3e79/content#page=83 | T | No edition-specific open licence established; check only. Related UN tables likely share underlying returns. |
| S16 | International Monetary Fund. (1956). *Annual report of the Executive Directors for the fiscal year ended April 30, 1956*, p.107/PDF p.121. https://www.imf.org/external/pubs/ft/ar/archive/pdf/ar1956.pdf#page=121 | T | Same as S13. |
| S17 | Wu, T.-M. (2016, March). *From economic controls to export expansion in postwar Taiwan: 1946–1960* (RIETI Discussion Paper 16-E-028), pp.7–8/PDF pp.9–10. https://dl.ndl.go.jp/view/prepareDownload?contentNo=1&itemId=info%3Andljp%2Fpid%2F11349254#page=10 | T | No explicit open licence verified; check only. Figure 4 cites Chen (1956), Ho (1978), Lin (1973). |
| S18 | Steinhoff, M. (1980). *Prestige and profit: The development of entrepreneurial abilities in Taiwan, 1880–1972* (ANU monograph 20), table 38, PDF p.123, printed page not verified. https://openresearch-repository.anu.edu.au/server/api/core/bitstreams/49faac01-e104-4c90-9080-928ce13b33f1/content#page=123 | T | Copyright notice limits reproduction; research/check only. Market timing unclear. |
| S19 | Liganda. (n.d.). *Monetary history — China (Taiwan)*, second Taiwanese dollar, timeline. https://liganda.ch/ligmohi/TW_ccyunit.html | M | Unverified rights and secondary chronology; check only. Not a substitute for reform law. |
| S20 | Strathclyde thesis, title/author/date not verified, PDF p.57, search lead citing Ho for 1953–57 market averages. https://stax.strath.ac.uk/downloads/wm117p28d?locale=en#page=57 . Underlying work: Ho, S. P. S. (1978). *Economic development of Taiwan, 1860–1970*. Yale University Press. | L | No licence established; acquire original Ho for check, not redistribution. |
| S21 | United Nations ECAFE. (1956). *Economic survey of Asia and the Far East 1955*, pp.78–79/PDF pp.95–96. https://www.unescap.org/sites/default/files/publications/Economic%20survey%20of%20Asia%20and%20the%20Far%20East%201955.pdf#page=95 | T | UN publication; check only pending rights. |
| S22 | International Monetary Fund. (1958). *Annual report*, chapter VI. https://www.elibrary.imf.org/display/book/9781616351700/ch006.xml ; also (1957), chapter VII https://www.elibrary.imf.org/display/book/9781616351694/ch07.xml | L | Search leads, original pages not confirmed; check only. |

**IMF rights:** https://www.imf.org/en/about/copyright-and-terms (opened). The IMF terms allow use and redistribution of IMF data subject to attribution, integrity, disclosure of material changes and applicable restrictions, with separate treatment of third-party data and commercial use. This supports ChronoFX's non-commercial use of verified IMF data, not bulk republication of IMF reports or unverified mirror content. Preserve the original dataset identifier, retrieval date, edition, and all transformations. The non-commercial status is not by itself a licence for UN, university or book datasets. Obtain explicit permission or an applicable licence before shipping a new transcribed series if the source terms do not support it.

## 8. Acquisition requests, unsuccessful searches and verification gates

### 8.1 Original IMF and contemporary Taiwanese sources

**Download (manual step):** IMF *International Financial Statistics*, June 1958 edition, eLibrary https://www.elibrary.imf.org/display/book/9781513533049/9781513533049.xml — `ifs-1958-06.pdf`; page could not be opened. Obtain the China/Taiwan country page, table heading, notes, annual 1950–57 columns and both EOP and period-average definitions. If not retrospectively complete, request December and following January IFS issues for 1950–57 and any revised annual supplement, with both lines AE and RF and the actual country identifier. Seek a library holding the historical IFS bound volumes or IMF Archives https://www.imf.org/en/About/Archives . Do not assume a country number. Compare the modern ER export for Taiwan, local-currency-per-USD, annual EOP and period-average series, including full SDMX key, attributes, observation status and all available metadata. Save the raw export and retrieval date. Portal: https://data.imf.org/Datasets/ER ; documentation https://data.imf.org/en/Documents .

**Download (manual step):** IMF *Annual Report on Exchange Restrictions*, 1951 and 1952 editions, respectively https://www.elibrary.imf.org/display/book/9781475548846/9781475548846.xml and https://www.elibrary.imf.org/display/book/9781475548549/9781475548549.xml ; save `areaer-1951.pdf`, `areaer-1952.pdf` and acquire 1953–58 editions as needed. Country pages and appendices must show buying/selling, exceptions, certificate assignment, taxes, effective dates and type of payment. The two eLibrary pages could not be opened during this work.

Taiwan Institute for Economic History archive list: https://tieha.org.tw/%E5%8E%9F%E5%A7%8B%E8%AA%BF%E6%9F%A5%E6%9B%B8 . The archive links individual financial yearbooks (金融年報 / financial yearbook series; verify exact title and issuing body from each title page). All seven Drive viewers returned loading/sign-in shells rather than readable pages. The same archive lists provincial statistical abstracts 1946–67. These are concrete acquisition routes, not a claim to have seen the tables.

| Year | Download (manual step): yearbook scan URL | Suggested local filename | Specific pages to acquire |
|---|---|---|---|
| 1950 | https://drive.google.com/file/d/1UPkyFSYq4NJTaop1LaeYXps75aYlhFc1/view | `taiwan-finance-1950.pdf` | Currency reform, monthly bank buy/sell, February/April revisions, dates of summer rates, market cash |
| 1951 | https://drive.google.com/file/d/11qbA0GtA5NV7kOm12Z0F57BW_GvdN1u0/view | `taiwan-finance-1951.pdf` | April 11 and May certificate schedules, government/aid vs private imports, remittances |
| 1952 | https://drive.google.com/file/d/1FTJS1V0ErsvTK01QDveo8KLmLVmKtcpc/view | `taiwan-finance-1952.pdf` | Full-year 15.65 selling schedule, exceptions and market quotations |
| 1953 | https://drive.google.com/file/d/1TmHeHpTiD-djVDH3_oFDIKP8ttZjEhkW/view | `taiwan-finance-1953.pdf` | January 1–5, September 12 defence tax, affected import classes |
| 1954 | https://drive.google.com/file/d/1fxXJLeOP67y1qC_H28rmgfUnrwm5zJWF/view | `taiwan-finance-1954.pdf` | January 1 mixed-rate abolition, June tax extension, exemptions |
| 1955 | https://drive.google.com/file/d/1LwQUER7y8PX1hdxOOEkvSgHU_vUV00yw/view | `taiwan-finance-1955.pdf` | March and September reforms, certificate auctions and fixed prices, December 32.28 derivation |
| 1956 | https://drive.google.com/file/d/10kYFuZKtsljknNO5oVpnc2apIXNbimDo/view | `taiwan-finance-1956.pdf` | March and December certificate values, private/government imports, remittances, 32.28 and 24.78 |

For 1957 seek the next edition plus 1958 retrospective tables from the same archive, Bank of Taiwan, Ministry of Finance, and Taiwan provincial government; request the original December 1957 rate schedule to settle the World Bank/UN discrepancy. Ask specifically for `外匯匯率`, `美匯官價`, `臺銀買入／賣出`, `外匯證明書`, `國防捐`, `進口結匯`, `匯款`, `現鈔`, with date ranges and transaction-category footnotes. Retrieve the 1949 currency reform regulation (`新臺幣發行辦法`) and the old-note exchange extension for the exact legal transition. Rights of digitized yearbooks and underlying documents are unresolved; seek the publisher/archive policy. Save scans outside the repository as `.cache/sources/r011/`, and record both physical page and PDF page before quoting.

### 8.2 Other leads and dead ends

| Search/access route tried | Result / what to do next |
|---|---|
| Exact strings `Taiwan 15.65 18.78 32.28 exchange rate`, `Taiwan 1950 10.30 1951 exchange rate IMF`, and Chinese `臺灣 外匯 15.65 18.78 32.28` / certificate and defence-tax terms | Found S1 and historical schedules; no original IFS vintage. |
| IMF ER dataset and historical IFS June 1958 issue; legacy series identifiers; DBnomics candidate URLs https://db.nomics.world/IMF/IFS/A.TW.ENDE_XDC_USD_RATE and https://db.nomics.world/IMF/IFS/A.TW.ENDA_XDC_USD_RATE | Portal metadata accessible but no original Taiwan export; historical issue inaccessible; both candidate DBnomics paths failed. Do not treat these guessed dimension paths as valid series keys. |
| DGBAS exchange-rate catalogue, daily-average key `RX$AVG.a`: https://net.tedc.org.tw/search/view2.php?db=DGBAS&desc=%E8%A1%8C%E6%94%BF%E9%99%A2%E4%B8%BB%E8%A8%88%E8%99%95%E9%A0%90%E6%B8%AC%E8%B3%87%E6%96%99%E5%BA%AB ; central bank https://www.cbc.gov.tw/tw/np-520-1.html | No target-year values obtained; CBC monthly material starts in 1960 on that route. Ask for archival predecessor Bank of Taiwan tables. |
| Bank of Taiwan historical rates https://rate.bot.com.tw/xrt/history?Lang=zh-TW ; public-data catalogue https://data.gov.tw/en/datasets/105011 | No demonstrated 1950–57 coverage; present-day series not a solution. |
| NTU thesis source notes (S7); Wu figure 4 notes (S17) | Acquire Chen (1953), pp.12–20 and 96–123; Yuan (1998), pp.235–245; Chen (1956), pp.100–101; Ho (1978), pp.394–396; Lin (1973), p.46. Full bibliographic details for Chen/Yuan/Lin must be checked from the cited works' bibliographies. Do not count copies as independent evidence. |
| Searches for Taiwan black-market annual averages, 1953–57 | S20 search lead attributes 26.49, 30.31, 39.84, 38.53, 38.40 to an underlying Ho series; original not read, so not incorporated as verified alternatives. Obtain full title, page, monthly aggregation, and original provider. S18 grouped period is not evidence of each year. |
| PWT 11.0 https://doi.org/10.34894/FABVLR and FRED `XRNCUSTWA618NRUG` | Annual cells read via FRED, underlying workbook and country-source crosswalk not inspected. Download `pwt110.xlsx` from official record; extract Taiwan `xr`, check source and flags, inspect documentation for any specific early-year convention; ask GGDC if historical source is not documented. |
| GitHub repository https://github.com/budjmt/chrono-fx ; connector fetch of `scripts/data/sources/imf.ts`, raw source and M0 data-source notes | Fetch returned 404 or no accessible content; did not obtain a commit hash or original loader/cache. Ask integration agent to inspect actual file names and loader's aggregation selection, pin commit and raw IMF export. Baseline in report is user-supplied. |
| PDF screenshot attempts for UN, IMF, academic PDFs | Most failed or returned inaccessible; only S5 p.16 successfully checked by image. Text extraction may misalign rows and columns. No OCR-only numerical citation should be integrated as verified. Obtain page images of S3, S7–S10, S12–S18 and S21 at specified locations. |

## 9. Integration handoff (proposal only)

1. Verify shipped `history.fx` TWD segment and source loader at a pinned commit. Confirm source ID, exact series selection, period and priority. Re-run with the original source cached; compare 1950–57 against both EOP and average series, no rescaling. If the loader used EOP for other economies, flag a separate systematic audit rather than broaden R-011 here.
2. Add or revise exchange-control coverage for TWD 1950–57, using `scripts/data/curation.ts` / `EXCHANGE_CONTROLS` if consistent with the actual code. Proposed years and values are in §3 and §5. No executable patch or fabricated citation object is supplied: original image verification is outstanding. For a user-facing annual converter, recommend C for these controlled and nonrepresentative observations. If the project's strict annual-average rule bars these proxies, keep the original benchmarks in research only and mark annual FX missing until a supported replacement is acquired. Do not relabel a year-end number as a yearly average.
3. Suggested notes, subject to original confirmation: 1950 `Late-year Bank of Taiwan US-dollar selling quote; changed during year.` 1951–52 `Year-end certificate-based selling rate for ordinary private imports/remittances; preferential rates differed.` 1953–54 `Year-end taxable-import selling rate including 20% defence charge; exemptions and other rates applied.` 1955–56 `Year-end other-import selling quote in a multiple-rate system; certificate charges and preferential rates differed.` 1957 `PWT annual proxy matching the preferential government-import endpoint; source/period differs from preceding years.` Add a seam note, not an interpolation or redenomination. A source-authority tag alone is insufficient to convey representativeness.
4. Candidate regression tests after approval: same-year NT$1,000 → USD for each retained value from §6, result tier C, warning visible; 1956–57 source seam disclosed; 1953 conditional average not shipped as official; no factor 40,000 applied; no conversion forced through an unavailable annual mean. Use §6 as arithmetic tests, not external verification. Preserve the inverse distinction between change in NTD/USD and change in USD result.
5. Update the Taiwan subtask status to handed-off for review or blocked on the acquisitions above, not done. The broader Austria/Israel/France task remains untouched. Rights reviewer must approve any new dataset, and quote checker must inspect exact page images. No production files, repository status or branches have been changed here.

**Acceptance audit:** all seven target years and the seam have a disposition and evidence trail, but original IMF cells/vintage and country-specific definition were not acquired; national yearbook pages and most original page images remain missing; actual annual mean not established except conditional/sample calculations; no verified tourist-cash schedule; PWT source-level historical definition unverified; UN versus IBRD conflict unresolved; no pinned production commit; new-source reuse permissions not established. Thus the report resolves the most likely endpoint series and selected transaction classes with substantial corroboration, but it does not fully meet S1–S5 or justify closing the task. The interim tier downgrade and choice of retaining labeled benchmarks versus null annual gaps are recommendations for the maintainer, not decisions implemented in ChronoFX.
