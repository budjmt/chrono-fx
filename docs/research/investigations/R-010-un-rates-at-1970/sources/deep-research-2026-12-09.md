---
task: R-010
source: ChatGPT GPT-6.2 research
received: 2026-12-09
prompt: investigations/R-010-un-rates-at-1970/DEEP-RESEARCH-PROMPT.md
status: filed
original_sha256: aebbf9fef938efbb5e64f7549960a12ffc5d62a72cb547c0a8d8658998d840f5
---

# R-010: Czechoslovakia and North Korea at the 1970 UN series boundary

Research date: 2026-12-09. For ChronoFX. Research only; no repository access or production edits. Baseline is the commissioning brief, not an independently inspected build or commit. Scope: 1968–72, four baseline observations and two joins. Tiers A/B/C/D/E follow the supplied specification §6.3; derived arithmetic is labelled. Project references: BACKLOG.md R-010; PROTOCOL.md §§5–7; spec.md §§4.2, 6.3 and D11–12. Public URLs below are portable. No archival PDFs are bundled. This is a partial resolution, not closure of the task.

## 1. Recommendation

Mark both 1969→1970 joins as changes in statistical basis, with the precise UN Main Aggregates (AMA) method unresolved. Keep the four existing values provisionally at C, with distinct source-segment notes; no new numerical observation or replacement is proposed. Do not present either jump as a currency reform, market devaluation, inflation or a comparable annual change. Retention is conditional on the integration reviewer recovering the original app source records; if a pre-existing value cannot be traced, reassess as D or omit rather than invent support. The notes are proposals, not claims that the repository supports a particular break mechanism.

* CSK: 7.20 was the official monetary parity, while 27.00 is independently documented as the 1970 period-average commercial rate. A historical commercial coefficient of 27 existed before the join. A contemporary, different UN national-income series used 16.20 in both years, a crucial counterexample to treating all UN exchange factors as identical.
* KPW: 1.2012 is consistent with the approximately 1.20 nominal/commercial rate, but its last digits are not recovered from the original 1969 source. A 1970 contemporary table explicitly reports 2.57 in a different category, noncommercial transactions with capitalist countries. The 2.57 figure also appears in a historical account spanning 1961–74. No annual averaging record for the AMA 1970 row was retrieved.
* Neither numerical match establishes which fallback or selection rule AMA actually used. The current AMA download failed; profile headers but not populated rows were accessible. No country-specific attribution to UNOP, PARE, IMF or another source can be made.
* No evidence found that a 1970 change in currency identity or denomination explains either jump. The historical rate categories coexist. This is not a comprehensive negative proof against every monetary policy change.

## 2. Observation dispositions

All figures are local currency units per USD. “App” means user-supplied baseline. Proposed rate unchanged; absolute and percentage differences from app are zero for all four. No annual value is newly covered. Evidence keys refer to §5; PDF table text checked unless explicitly marked image-checked.

| Currency/year | App / tier | Proposed / tier | Historical record and location | Disposition / limitation |
|---|---:|---:|---|---|
| CSK 1969 | 7.20 C | 7.20 C | S4, CNB exchange-rate history, “což implikovalo kurz 7,20 korun za jeden dolar” (implying 7.20 koruny per dollar); S9, March 1970 basic rate 7.20 | Retain with official-parity note. Exact upstream 1969 row not recovered. Annual rate is plausible for a parity held throughout the year, not independently transcribed annual record. Not universally applicable to transactions. |
| CSK 1970 | 27 C | 27 C | S5 Table 3.5, 1970 period average: official 7.20, commercial 27.00, noncommercial 16.20 | Retain with documented commercial-rate match; AMA row and actual selected basis unresolved. Independent annual-period corroboration, not attribution to AMA. |
| KPW 1969 | 1.2012 C | 1.2012 C | S7 Table 176, 1 April 1970 commercial USD 1.20; S8 1961–74 nominal 1.20; S10 Jan 1970 ruble quotation 74.93 per 100 won | Retain provisionally with nominal/commercial note and exact precision unverified. Cross-rate check near 1.2012 is not identical. Exact upstream 1969 row and annual aggregation not recovered. |
| KPW 1970 | 2.57 C | 2.57 C | S7 Table 176, North Korea row: USD commercial 1.20, noncommercial 2.57; S8 historical arrangements | Retain provisionally with contemporaneous noncommercial-rate match. The primary cross-check is a dated snapshot, not a year average. AMA row, source and annual treatment unresolved. |

### Join dispositions and proposed user-facing notes

| Join | Recommendation | Tier | Draft note (researcher's wording, not a source quotation) |
|---|---|---|---|
| CSK 1969→1970 | Mark break | C | Historical source changes in 1970. The earlier rate matches the official parity (7.20 CSK/USD); the later value matches a documented commercial rate (27 CSK/USD). The UN national-accounts conversion basis has not been established. These are not necessarily comparable exchange rates. |
| KPW 1969→1970 | Mark break | C | Historical source changes in 1970. The earlier rate approximates the nominal/commercial rate (1.20 KPW/USD); the later value matches a documented noncommercial rate (2.57 KPW/USD). Exact earlier precision and the UN conversion basis remain unverified. Do not interpret the change as a market devaluation. |

C reflects known ambiguity of applicability and basis, not validation of the original source records. D or a gap is appropriate if the review fails to locate evidence for the stored observations. No A upgrade is justified.

## 3. UN methodology and country-specific findings

### 3.1 What AMA documents

S1, UNSD Main Aggregates methodology, describes a hierarchy of IMF market rates, official/principal rates where appropriate, UN operational rates when IMF data are unavailable, and adjustments when ordinary rates are unsuitable for international comparison. Exact terms include “annual average of United Nations operational rates of exchange” and “price-adjusted rates of exchange (PARE)”. Operational rates can themselves reflect commercial, official or tourist quotations. This is a general methodology, not a country-level audit trail.

S2, UNSD formulas, specifies “using annual period-average exchange rates” for converting current-price data; constant-price data use the base-year rate. Thus a point quotation is not in itself a sufficient annual observation. National accounts conversion factors are intended to express macroeconomic aggregates, not necessarily an executable household cash exchange.

The January 2026 AMA release was visible on the site. The app's release vintage is unknown. AMA coverage starts in 1970; it does not supply the original app 1969 rows. The country-profile pages for codes 200 and 408 exposed headers for Year, Currency, AMA exchange rate (Value/Note), IMF based exchange rate (Value/Note), Population, but the dynamic populated rows were not obtained. The downloadable exchange-rates/population endpoint failed in the web client and the container could not resolve the host. The four app figures are therefore not independently recovered from their exact upstream rows. Country profile addresses:

- https://unstats.un.org/unsd/snaama/CountryProfile?ccode=200
- https://unstats.un.org/unsd/snaama/CountryProfile?ccode=408
- https://unstats.un.org/unsd/amaapi/api/file/30

Country national-accounts metadata (S3) do provide evidence about the estimation of the national-currency aggregates, not FX selection. CSK GDP 1970–79: “Derived by applying the growth of Net Material Product (MPS) backwards”. DPRK GDP 1970–74: “Derived by applying the average growth of GDP of 1971-1975 at 10.4%”. The latter refers to the Bank of Korea via the Korea Institute for National Unification. These do not establish the exchange-rate formula or identify a UNOP or PARE anchor. Neither GDP growth alone nor the fact that GDP is estimated identifies FX.

### 3.2 A different contemporary UN conversion system

S11: United Nations Statistical Office, *Survey of national income estimates for 1969–1975*, A/CN.2/R.373 (2 March 1977), Annex I Table 2, printed pp.26–27. Opened text record (units national currency per US dollar):

| Country | 1969 | 1970 | 1971 | 1972 |
|---|---:|---:|---:|---:|
| Czechoslovakia | 16.200 | 16.200 | 16.160 | 13.320 |

The methodological note for centrally planned economies refers to “annual averages of effective rates communicated to the Secretariat by the Governments of the Member States”. This is direct country-series evidence for a distinct UN compilation for the Committee on Contributions. S12, *National Product Data and Related Statistics* (3 May 1972), p.30, also gives 16.20 for both 1969 and 1970 in the exchange-rate row (koruny per US dollar). These are independent publications but potentially share national submissions and thus are not independent raw observations.

S11 Annex II Table 7, p.6, DPRK record: “National income estimates were made in US dollars.” This is not a KPW/USD observation and cannot verify 2.57. It illustrates why an original national-income table may not expose a domestic exchange conversion.

Do not substitute the Committee on Contributions series for AMA or describe it as AMA documentation. Its figures are evidence of an alternative statistical treatment. The modern AMA historical series may be a later reconstruction; its actual vintage and basis need to be traced independently.

### 3.3 Reproduction tests still required

1. Recover the exact AMA release used by the app, and the current workbook. Retain the original files privately, retrieval dates and SHA-256 hashes. Record country codes, native currency, year, AMA value/note, IMF value/note and the full relevant legend for 1970–72. Determine whether the notes are observation-level or inherited. Also recover the separate pre-1970 source and original 1968–69 records.
2. Obtain monthly/daily UN operational-rate histories for 1968–72, their validity dates and documentation of the aggregation convention. Recompute annual means using the documented weighting (do not assume equal monthly or day weighting). Check exact unrounded values; 27 or 2.57 alone is insufficient proof. Seek historical IMF market/official/principal input records and national submissions.
3. If PARE is named, recover the anchor date/rate and the local and US GDP deflators used by that vintage. Derived illustrative relative-price extrapolation test: r_t = r_a × (D_L,t / D_L,a) / (D_US,t / D_US,a), for LCU/USD, where a is the documented anchor. The actual UNSD adjustment implementation and any anchor selection must be followed, not assumed from this test. Inputs missing; cannot compute a country PARE here.
4. For the same country/year/release, divide current-price GDP in local currency by current-price GDP in USD, with both values scaled to the same units. This derived ratio can independently reproduce a conversion factor (subject to rounding and consistent scope); it cannot by itself determine how UNSD selected it. No matched raw GDP rows were obtained here.
5. Ask UNSD for country/year-specific source flags and original conversion inputs. If no direct attribution is supplied, require a documented reproducible input with unique matching basis, not just another publication using the same number.

## 4. Historical cross-checks, 1968–72

### 4.1 Czechoslovakia

S4, Czech National Bank historical account: the official gold content of the koruna was 0.123426 g, implying 7.20 CSK/USD. The history describes noncommercial conversion coefficients introduced in 1957 and internal commercial conversion coefficients introduced in 1967, with differing markups for convertible-currency and ruble areas. It dates the next change of the official USD parity to 23 December 1971 (6.63), followed by 6.58 on 1 June 1972. Thus an established controlled-rate system predates 1970. This is evidence against interpreting the app's 1970 discontinuity as an official parity change. It does not imply no change of trade practice.

S5, World Bank (1991), *Czechoslovakia: Transition to a Market Economy*, Table 3.5, exchange-rate table, source line “Source: CSFR authorities.” Period averages, koruny per US dollar, from the opened table text:

| Rate category | 1970 | 1971 | 1972 |
|---|---:|---:|---:|
| Official | 7.20 | 7.20 | 6.61 |
| Commercial | 27.00 | 27.00 | 24.79 |
| Noncommercial | 16.20 | 16.20 | 14.87 |

1970 year-end figures for these three categories are also 7.20, 27.00 and 16.20, so 1970 alone cannot distinguish averaging from year-end. The annual table corroborates the commercial number and exposes the noncommercial alternative. The same table's 1972 official year-end entry differs from the CNB chronology (6.63 versus 6.58); do not silently reconcile. Differences in quotation, dating or compilation could be involved. It does not affect the exact 1970 match. Parallel rates also existed; these listed rates do not establish market convertibility.

S6, Havlik and Levčík (1985), pp.29–30, on the 1967 foreign-trade arrangements: “The internal coefficients were fixed at 27.0 Kcs per 1 US $ and to 18 Kcs per 1 TR-Rouble.” This identifies an internal commercial conversion basis distinct from basic official parity. The paper distinguishes published trade valuation and internal conversion costs. It refers to decree 189/1966, not independently read. A fixed internal coefficient is not automatically a freely executable trade exchange rate or the annual effective commercial rate in every subsequent year. The documented 1967 start is particularly important: 27 did not originate as a new 1970 denomination.

S9, Familton (1970), Table 6, March 1970: basic 7.20, tourist 14.36–16.20, gold content 0.123426 g. S7, CIA Table 176, as of 1 April 1970: CSK commercial 7.20, noncommercial 14.36 USD; ruble columns 8 and 9.66. The CIA's commercial label refers to its trade-statistics convention, not the internal commercial cost coefficient in S6. These competing labels are substantive, not a reason to average the rates.

S13, US Treasury reporting rates, 31 December 1969, p.1, **image-checked**: “Czechoslovakia 14.35 Czechoslovak korunas” (foreign currency to $1.00). This is an accounting reporting rate for government purposes, not a market annual average. The CIA 14.36 and Treasury 14.35 are similar but not identical (derived +0.01, +0.0697% relative to 14.35).

Clearing check (derived): a basic official 8 CSK per ruble × 0.90 ruble/USD = 7.20 CSK/USD. The internal 18 CSK per transferable ruble × 0.90 = 16.20 arithmetically, but a Soviet official ruble cross and a transferable-ruble accounting unit are not automatically interchangeable. Conversely 18/27 = 0.6667 transferable ruble per USD as an implied coefficient ratio, not a market quote. S5's 1970 ruble table distinguishes official 8, commercial 18 and USSR-specific noncommercial 32.81. Do not convert actual trade transactions through an assumed ruble-dollar bridge. No independently verified clearing agreement supplies such a bridge for AMA.

### 4.2 North Korea

S7, CIA Directorate of Intelligence, *Economic Intelligence Statistical Handbook 1970*, Table 176, as of 1 April 1970, opened text record:

| Currency | USD commercial | USD noncommercial | Ruble commercial | Ruble noncommercial |
|---|---:|---:|---:|---:|
| North Korea, won | 1.20 | 2.57 | 1.33 | 1.44 |

The table defines the basic commercial column in relation to trade-statistics conversion: “Official rates unless otherwise indicated. These rates are used for converting trade statistics.” The other category includes diplomatic/tourist or related noncommercial transactions; do not infer universal cash convertibility. The record is a snapshot, not an annual mean, and an external intelligence compilation, not a DPRK central-bank original.

S8, Nautilus Institute, historical table for 1 January 1961–October 1974: “The nominal cross rate against the US dollar remained 1.20 North Korean won = US$1.” The same section records 2.57 won per USD for noncommercial transactions with capitalist countries and 1.44 won per ruble in a different category. Its retrospective chronology is consistent with both rates existing before and after 1970. It is secondary, with cited Korean sources not independently retrieved. The historical section gives no 1970 redenomination. A CIA 1961 handbook also appears to report 2.57 as a bank rate (S14, lead; precise table row not independently confirmed here). Do not turn the retrospective range into verified annual observations.

S10, DDR official statistical yearbook 1970, p.86 Table 61, accessible page transcription (not original image read): State Bank of the USSR quotation, January 1970, 74.93 rubles per 100 North Korean won. Derived with the official 0.90 ruble/USD cross (S7): 100 × 0.90 / 74.93 = 1.2011210463 KPW/USD. Difference from 1.2012 = −0.0000789537 KPW/USD, −0.006573%. This is strikingly close but not exact, and is January 1970 rather than an annual 1969 record. The app's 1.2012 could reflect a different quotation or rounding convention; do not attribute its provenance on this evidence. Using S7 rounded 1.33 won/ruble gives 1.197 won/USD, approximately 1.20. Its other 1.44 ruble column × 0.90 gives 1.296, not 2.57, confirming that an assumed single cross does not reproduce the noncommercial dollar rate. The yearbook also has a different dated dollar column (New York November 1969); do not confuse column dates. Exact 1969 source row is still missing.

The history of pre-1959 currency identity is excluded. No new lineage entry proposed. An official DPRK monetary or exchange-control decree for 1968–72 was not retrieved; the conclusion is category coexistence, not a complete institutional history.

## 5. Source register

All accessed 2026-12-09. “Text checked” means the opened original publication's indexed text layer or website was read; not a visual transcription. Table records from historical PDF text are provisional until page images are checked. For the UN documents and World Bank, CIA and IMF PDFs, screenshot requests were attempted but did not return usable page images; the Treasury page was the exception. Links to specific PDF pages use PDF page numbering, not necessarily printed numbering. Quoted excerpts are short; retain reference metadata in any integration.

| Key | Full reference and locator | Evidence access / use | Rights and redistribution |
|---|---|---|---|
| S1 | United Nations Statistics Division (UNSD). (2026 release, January). *National Accounts Main Aggregates Database*, methodology and download page. https://unstats.un.org/unsd/snaama/Index | Opened web text; hierarchy, not country application. Workbook not retrieved. | See S15. AMA workbook terms not independently confirmed; no new workbook redistribution. |
| S2 | UNSD. (n.d.). *National Accounts Main Aggregates Database: Formulas*. https://unstats.un.org/unsd/snaama/Metadata/Formulas | Opened web text; annual-average conversion and constant-price method. | Cite; methodology text not a dataset licence. |
| S3 | UNSD. (n.d.). *National Accounts Main Aggregates Database: Country metadata*, GDP entries. CSK https://unstats.un.org/unsd/snaama/Metadata/?countrycode=200&groupid=101 ; DPRK https://unstats.un.org/unsd/snaama/Metadata/?countrycode=408&groupid=201 | Opened web text; GDP estimation only. | Third-party inputs including Korean sources may carry separate rights. |
| S4 | Czech National Bank. (n.d.). *Kurzový vývoj a zlatá měna* [Exchange-rate developments and gold currency], historical monetary policy site. https://www.historie.cnb.cz/cs/menova_politika/prurezova_temata_menova_politika/3_kurzovy_vyvoj_a_zlata_mena.html | Opened Czech text; authority for parity chronology and controlled-rate arrangements. | No explicit open-data licence established on page; cite short factual excerpts, check only for dataset reuse pending permission. |
| S5 | World Bank. (1991, May). *Czechoslovakia: Transition to a market economy* (Country Study, Report 9675), Table 3.5, PDF p.181 and continuation. https://documents1.worldbank.org/curated/en/197971468746734285/pdf/multi-page.pdf#page=181 | Opened original PDF text; CSFR authorities' annual and end-period data. Image not retrieved. | Edition copyright notice reserves rights; request permission for systematic reproduction, do not apply modern World Bank dataset terms automatically. Check only. |
| S6 | Havlik, P., & Levčík, F. (1985, November). *The gross domestic product of Czechoslovakia, 1970–1980* (World Bank Staff Working Paper No. 772), pp.29–30, PDF p.45. https://documents1.worldbank.org/curated/en/944341468771717484/pdf/multi0page.pdf#page=45 | Opened original PDF text; internal coefficients, historical chronology. Image not retrieved. | No edition-specific open licence established. Check only; brief attributed quotation. |
| S7 | Central Intelligence Agency, Directorate of Intelligence, Office of Economic Research. (1970). *Economic intelligence statistical handbook 1970*, Table 176, as of 1 April 1970, PDF p.197, released 5 August 2003. https://www.cia.gov/readingroom/docs/CIA-RDP79S01091A000200010001-8.pdf#page=197 | Opened original declassified PDF text; dated rates and footnotes. Image not retrieved. | Original US federal-government authorship presumptively public domain in US; separately check third-party material. Cite agency, title, table and declassification record. No evidence of annual frequency for these snapshots. |
| S8 | Nautilus Institute. (n.d.). *DPRK Briefing Book: Tables of Modern Monetary Systems: Asia*, North Korea exchange arrangements, 1 January 1961–October 1974 section. https://nautilus.org/publications/books/dprkbb/economy/dprk-briefing-book-tables-of-modern-monetary-systems-asia/ | Opened retrospective text; secondary corroboration. Underlying Bank of Korea and Korean-authored works not read. | No explicit licence verified for reuse of the compilation or third-party tables. Check only. |
| S9 | Familton, R. J. (1970). East-West trade and payments relations. *IMF Staff Papers, 17*(1), Table 6, March 1970. https://www.elibrary.imf.org/downloadpdf/view/journals/024/1970/001/article-A005-en.pdf#page=15 | Opened original PDF text; contemporaneous basic and tourist quotations. Image not retrieved. | Journal article rights distinct from IMF data terms; no open redistribution grant verified. Check only. |
| S10 | Staatliche Zentralverwaltung für Statistik. (1970). *Statistisches Jahrbuch der Deutschen Demokratischen Republik 1970* (15th ed.), p.86, Table 61. https://www.gvoon.de/statistisches-jahrbuch-ddr-1970/seite-86-793192.html | Opened hosted transcription; ruble column, dates and numerical check. Original scan not visually inspected. | DDR-era publication and host rights not resolved. Check only, prefer official archive and original image. |
| S11 | United Nations Statistical Office. (1977, March 2). *Survey of national income estimates for 1969–1975* (A/CN.2/R.373), memorandum to Committee on Contributions, Annex I Table 2 pp.26–27; Annex II Table 7 p.6. https://digitallibrary.un.org/record/1476879/files/A_CN-2_R-373-EN.pdf | Opened original PDF text; alternative UN annual effective rates, DPRK USD-estimate footnote. Images not retrieved. | UN historical publication; no edition-specific data redistribution licence confirmed. Check only. |
| S12 | United Nations. (1972, May 3). *National product data and related statistics* (A/CN.2/R.300), p.30. https://digitallibrary.un.org/record/1476854/files/A_CN-2_R-300-EN.pdf#page=30 | Opened original PDF text; 16.20 in both years. Image not retrieved. | Historical UN publication; check only pending rights determination. |
| S13 | US Department of the Treasury, Bureau of Accounts. (1969, December 31). *Treasury reporting rates of exchange as of December 31, 1969*, p.1 (PDF p.47 of compilation). https://www.govinfo.gov/content/pkg/GOVPUB-T63_100-b95040d36de19b808aa3420c856ab3c3/pdf/GOVPUB-T63_100-b95040d36de19b808aa3420c856ab3c3.pdf#page=47 | **Original page image read.** Accounting snapshot. | US government original presumptively public domain in US; check any third-party components. Cite source. |
| S14 | CIA. (1961, June). *Economic intelligence statistical handbook 1961*, p.132, PDF p.164, foreign exchange rates table. | Lead only for exact 2.57 row: footnote text accessed, precise numerical row not independently confirmed. Locate via CIA Reading Room title search; see §8. | US government authorship as S7, subject to third-party caveat. |
| S15 | UNSD. (n.d.). *UNdata: Terms and conditions of use*. https://data.un.org/Host.aspx?Content=UNdataUse | Opened terms page; explicit permission with citation for UNdata. | Applies to UNdata; verify direct AMA workbook applicability and third-party restrictions. |

### Reuse recommendation

S15 states UNdata may be “copied freely, duplicated and further distributed provided that UN data is cited as the reference”. This is positive evidence for distribution of data obtained via UNdata with attribution. It is not automatic permission for all UN publications or for downloads from a separate portal. AMA points to broader UN website terms; the general terms search result suggested restrictions on redistribution, but the terms page was not successfully opened during this investigation. Lead: https://www.un.org/en/about-us/terms-of-use/ . Verify applicability to the exact workbook or obtain written clarification from UNSD, and separately inspect source-specific/third-party restrictions (IMF, Bank of Korea and others). Noncommercial status alone is not a grant. Historical factual observations and concise citations differ from reproducing a protected compilation; no new third-party table is proposed for shipping. Cite original authors and source editions. Existing AMA use requires its own licence review, not assumed resolved here.

## 6. Quantitative impact (all derived from supplied baseline)

Let r69 and r70 be local currency units per USD. Absolute change = r70 − r69; percentage change = 100 × (r70/r69 − 1). For 100 local units, nominal USD amount V_y = 100/r_y; USD percentage change = 100 × (r69/r70 − 1). No inflation step, no CPI inference, no claim of realizable purchasing power. Rounded only for display.

| Currency | Rate 1969 | Rate 1970 | Absolute change (LCU/USD) | Rate change | Rate factor | 100 LCU in 1969 (USD) | 100 LCU in 1970 (USD) | USD change | USD % change |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| CSK | 7.20 | 27.00 | +19.80 | +275.00% | 3.75 | 13.888889 | 3.703704 | −10.185185 | −73.3333% |
| KPW | 1.2012 | 2.57 | +1.3688 | +113.9527% | 2.139527 | 83.250083 | 38.910506 | −44.339577 | −53.2607% |

Reverse direction: 100 USD yields 720→2700 CSK (+1980) and 120.12→257 KPW (+136.88). These changes are in the displayed statistical conversion, not verified economic losses.

### Alternative-basis sensitivity, not proposed replacements

Formula for rate difference from baseline = 100 × (r_candidate/r_app − 1); USD conversion = 100/r_candidate. The difference of reciprocal USD conversions is not the negative of the rate difference.

| Scenario | App rate | Candidate | Absolute rate difference | Rate difference % | 100 local units USD | USD difference % vs app | Evidence limitation |
|---|---:|---:|---:|---:|---:|---:|---|
| CSK 1970 official | 27 | 7.20 | −19.80 | −73.3333% | 13.888889 | +275% | S5 annual figure is valid in official category, but not necessarily applicable to user question. |
| CSK 1969 alternative UN effective | 7.20 | 16.20 | +9.00 | +125% | 6.172840 | −55.5556% | S11/S12 different statistical purpose; not AMA. |
| CSK 1970 alternative UN effective | 27 | 16.20 | −10.80 | −40% | 6.172840 | +66.6667% | Same. Using both 16.20 values would eliminate the apparent nominal jump in this alternative series. |
| CSK 1969 internal coefficient | 7.20 | 27 | +19.80 | +275% | 3.703704 | −73.3333% | S6 pre-existing coefficient; no independently tabulated 1969 annual value. |
| KPW 1970 nominal/commercial | 2.57 | 1.20 | −1.37 | −53.3074% | 83.333333 | +114.1667% | S7 dated snapshot and S8 retrospective interval, not proven annual mean. |
| KPW 1969 rounded nominal | 1.2012 | 1.20 | −0.0012 | −0.0999001% | 83.333333 | +0.1% | Approximation, not recovered original precision. |

No sensitivity calculation implies that a candidate is superior for a general-purpose converter. The choice depends on the transaction concept, actual source and annual period.

## 7. Proposed handoff and integration review

Affected economies: historical Czechoslovakia (CSK) and DPRK (KPW); dates: four existing points in 1969–70, with contextual observations 1968–72 only. Newly covered observations: 0. Numeric change to existing baseline: 0 for each of four observations, hence 0% for same-year conversions if the notes-only proposal is adopted. Tier change: none. Proposed new methodological boundaries: two, at 1970. Documentation/reliability improvement: distinguish competing rate categories and expose unresolved AMA provenance. Quantitative accuracy improvement cannot be claimed without a transaction target and a verified applicable source.

Proposed logical entries (not code or a patch):

| Currency | Period | Value | Tier | Source label / proposed metadata |
|---|---:|---:|---|---|
| CSK | 1969 | 7.20 | C | Keep original source ID after recovery; add official-parity cross-check S4; exact upstream row pending. |
| CSK | 1970 | 27 | C | Keep AMA source ID after recovery; add S5 commercial-rate match and S6 historical context, selection unresolved. |
| KPW | 1969 | 1.2012 | C | Keep original source ID after recovery; add S7/S8 nominal category and precision caveat; S10 derived cross-check. |
| KPW | 1970 | 2.57 | C | Keep AMA source ID after recovery; add S7 dated noncommercial rate match and S8 continuity context; annual aggregation unverified. |

Relevant paths for reviewer to inspect: `static/data/core/history.json` (current values and segment IDs), the actual AMA loader under `scripts/data/sources/`, `scripts/data/curation.ts` (if the note mechanism belongs there), `src/lib/data/source-context.ts`, and golden tests. Exact loader/list names and current commit cannot be established without repository access. The supplied context describes segment notes; split provenance/notes as appropriate. Do not blindly use `AnnualSeries.breaks` if its implementation would prevent valid FX operations; the spec describes it as a barrier for incompatible index bases. This is FX, not a CPI join. Mark semantic discontinuity in source/notes and prevent any unsupported inference of a reset or depreciation across it. Do not create a redenomination link, interpolate across an incompatible basis, or amend CPI. If existing UI interprets a sustained rate reset as an official event, ensure it is not presented as one without evidence. Hard blocking may reduce legitimate coverage; exact effects on engine paths require repository tests and are not quantifiable here.

Proposed regression checks (derived baseline values, not independent historical validation): 100 CSK→USD same-year 1969 = 13.8888889, 1970 = 3.7037037; 100 KPW→USD 1969 = 83.25008325, 1970 = 38.91050584. Reciprocal checks; C tier visible and different provenance on both sides; no new lineage, no false market-devaluation label; existing unrelated years unchanged. Verify note visibility on cross-year methods and US-price fallback; those methods can legitimately use differing endpoint rates but should not disguise their noncomparability. Risk to current correct results: replacing one category with another would alter both direct FX and multi-step comparisons, including USD hub paths; sensitivity table quantifies direct effect only. Notes-only preserves existing arithmetic, but downstream display/fallback behavior needs testing.

Acceptance accounting: 4/4 observations and 2/2 joins have explicit dispositions; exact historical source rows for 1969 and AMA rows for 1970 not recovered. No country-specific actual AMA method established. No complete 1968–72 annual reconstruction. S1–S5 not fully met: evidence and handoff are portable but original image checks, original baseline rows, vintage, permission and repo validation remain. Recommend reviewer mark handed-off for review or blocked on source acquisition as appropriate; not done. This report includes handoff content inline; no repository files were written.

## 8. Gaps, leads and failed searches

| Outstanding item | What was searched / result | Lawful next step |
|---|---|---|
| Exact AMA rows and notes 1970–72 | UNSD AMA download endpoint failed; country profiles showed only headers; attempted UNdata filtered GDP views for national and USD values did not return usable paired rows. Container DNS failure on direct download. | **Download (manual step):** https://unstats.un.org/unsd/amaapi/api/file/30 via AMA site https://unstats.un.org/unsd/snaama/Index ; save under `.cache/sources/ama/ama-exchange-rates-population-2026-01.xlsx` (suggested local name; confirm actual release, file format and server filename). Also obtain app's cached original vintage. |
| AMA method by country | General methodology and CSK/DPRK GDP metadata read; no explicit country exchange-rate source flag recovered. | Ask UNSD National Accounts at `sna@un.org` for historical conversion flags, IMF/UNOP/PARE inputs and aggregation convention. Confirm contact on site when sending. |
| Original 1969 observations | Contemporary CIA/IMF and DDR sources support approximate category; original source provenance in app not accessible. | Review source registry, citations and cached upstream file; retrieve actual 1968–69 rows and table legend. Do not infer exact source from match. |
| DDR 1969/1971 and West German tables | Search located nearby editions, not fully read: https://www.gvoon.de/statistisches-jahrbuch-ddr-1969/seite-86-791905.html ; https://www.gvoon.de/statistisches-jahrbuch-ddr-1971/-2/seite-86-794485.html ; West German 1970 yearbook mirror lead https://sg.istmat.org/node/63304 . | Official Destatis archive https://www.destatis.de/DE/Themen/Querschnitt/Jahrbuch/_inhalt.html or national library; acquire 1968–72 volumes and inspect scan headers, note dates, row and footnotes. Mirror links are leads, not data records. |
| Original historical legal and bank sources | CNB historical narrative opened, no decree 189/1966 original or period State Bank exchange-rate circular recovered. DPRK central-bank original not found. | CNB archive/catalogue; search Czech “vnitřní reprodukční cenové vyrovnání”, “kurzové koeficienty”, and period bank bulletins; request decree and tariff schedules. Bank of Korea library and Korean statistical publications (e.g. 북한 환율, 북한 원 환율, 1969, 1970); Korean-language archive search remains outstanding. |
| Historical IMF records | Familton article read; archive catalogue lead for Exchange Rates, Oct 1969–Apr 1970, reference 16846: https://archivescatalog.imf.org/Details/archive/110009630 (unopened, relevance not established). | Request catalogue file through IMF Archives; consult 1969–72 IFS printed editions and original source availability for nonmembers. |
| CIA 1961 historical table | Title search and footnote retrieved; precise 2.57 row not confirmed in original page image. | CIA Reading Room https://www.cia.gov/readingroom/ ; locate title and June 1961 edition, PDF p.164, read header and row. |
| Other mirrors | FAO catalogue search lead https://data.fao.org/catalog/iso/d247b19f-e165-4f71-818a-45f4ca791b85 ; no matching raw rows read. | Verify dataset lineage and release; an AMA mirror is not an independent source. |
| Page-image verification | Original text opened for S5–S7, S9, S11–S12; screenshot attempts failed; S10 hosted transcription only. S13 screenshot succeeded. | Manually download cited PDFs to private source cache; inspect whole table pages and continuation/footnotes. Save page references, not copyrighted scans in repository. |
| Licence | UNdata terms read; AMA direct workbook permission and third-party rights not resolved. | Ask UNSD specifically about noncommercial public redistribution of selected AMA factors, with attribution and third-party flags; record answer. |

Suggested message to UNSD: Please identify the exact source and conversion method of the 1970 AMA exchange-rate observations for Czechoslovakia (M49 200; approximately 27 CSK/USD) and Democratic People's Republic of Korea (M49 408; approximately 2.57 KPW/USD), including release vintage, original unrounded figures, currency unit, note codes, underlying source, annual aggregation and PARE/UNOP parameters if applicable. A different UN Committee on Contributions series gives 16.20 CSK/USD in both 1969 and 1970 (A/CN.2/R.300 and R.373); please clarify whether this series is related to AMA. Can these selected numerical observations and source notes be redistributed with attribution in a noncommercial public historical converter, and are any third-party restrictions applicable?

## 9. Final limitations and research decisions

I selected a notes-first, no-numeric-change recommendation rather than replacing rates on the basis of exact numerical matches. This is a conservative research judgment, not an explicit integration instruction from the user. The historical categories are better established for CSK than KPW because the CSK 1970 independent source is an annual table; KPW is chiefly a contemporary snapshot corroborated by a retrospective interval. Neither actual AMA method is established. Original 1969 rows, 1970 AMA rows, complete adjacent-year values and several original page images remain missing. No full foreign-exchange or monetary-history audit is claimed. No repository access, live app tests or commit-specific checks were performed. The findings and draft notes should be independently verified before integration.
