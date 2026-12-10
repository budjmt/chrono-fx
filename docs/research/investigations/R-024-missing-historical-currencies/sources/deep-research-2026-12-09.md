---
task: R-024
source: ChatGPT (GPT-6.2)
received: 2026-12-09
prompt: investigations/R-024-missing-historical-currencies/DEEP-RESEARCH-PROMPT.md
status: filed
original_sha256: 052e84fb044e3caf6f6a02deee9e1aa47ffe5fd60a3b8c15c99a62673859cc89
scope: South Vietnamese piastre and royal Lao kip
---

# R-024 · South Vietnamese piastre and royal Lao kip

ChronoFX historical monetary research report — 2026-12-09

**Export note:** This is a standalone Markdown rendering of the preceding research report, retaining its substantive findings, evidence register, numerical tables and proposed handoff. Interactive graphics and chat-only citation markers are replaced by text and explicit source URLs. No new source verification was performed during export. The inspection statuses below are those reported in the research response; all evidence remains subject to independent verification under the project protocol. The original report's S21 missing URL and other limitations are retained.

| Field | Status |
|---|---|
| Task | R-024 — Currencies not in the catalog |
| Scope | South Vietnam and Laos, principally 1955–1975 |
| Researcher | ChatGPT, GPT-6.2 |
| Disposition | Partial findings ready for independent verification |
| Catalog recommendation | Add both currencies, subject to boundary verification |
| Exchange-rate recommendation | Controlled-rate annual series, generally tier C |
| Production changes | None |
| Repository access | None |
| Excluded investigations | Early Polish złoty and North Korean won |

Conventions: A = Official, B = Secondary, C = Uncertain, D = Rough, E = Order of magnitude. Exchange rates are native currency units per US dollar unless otherwise stated. Lineage ratios are old currency units per one new currency unit. **Derived** identifies calculations. Image-checked means the original PDF page image was inspected rather than relying exclusively on extracted text. The report follows the supplied ChronoFX specification §4.2 and §6.3, research protocol and report template. Annual averages must not be silently substituted with year-end quotations; legal currency succession is distinct from market exchange.

## 1. Headline findings and recommendation

Both currencies merit separate historical catalog identities. The existing French Indochinese piastre validity endpoint of 1953 is probably too early if intended to represent the end of actual circulation.

- South Vietnamese piastre: national currency issued in 1955 at parity with the French Indochinese piastre; replaced by the southern liberation dong in September 1975 at 500 old piastres per new dong.
- Royal Lao kip: issued in 1955 at parity with the Indochinese piastre; continued beyond establishment of the Lao PDR in December 1975 and was replaced in June 1976 at 20 royal kip per liberation kip.
- South Vietnam's 35 and 118 rates are independently corroborated; both belong to controlled exchange systems. The 118 rate is an effective official transaction rate, not an unrestricted market rate.
- Laos's 80 rate is corroborated, with contemporary evidence identifying October 10, 1958, as the changeover date.
- Laos's 503 remains unresolved. Contemporary documents establish a sanctioned market rate around 500–507, not the exact German quotation.
- Some retrospective Lao exchange-rate datasets use a different scale. Importing without checking denomination can introduce a factor-of-100 error.
- 34 candidate annual currency-years (15 Vietnamese and 19 Lao) are identified, plus one conditional Vietnamese year. None has unconditional production approval.

Proceed with independent verification of catalog entries and prioritize better-supported fixed-rate periods. Preserve separate official, effective official, authorized free-market and illicit market observations. Do not construct a continuous series by combining them indiscriminately.

## 2. Proposed currency records

### 2.1 South Vietnamese piastre

| Catalog field | Proposed value |
|---|---|
| Internal identifier | `X-SVP` (provisional, not ISO) |
| English name | South Vietnamese piastre |
| Alternative names | South Vietnamese dong, Vietnamese piastre, Republic of Vietnam dong |
| Native name | Đồng |
| Kind | National |
| Region | Southeast Asia |
| Issuer | National Bank of Vietnam (Banque Nationale du Viet-Nam) |
| Territory | Southern Vietnam under the relevant southern government |
| validFrom | 1955 |
| validTo | 1975 |
| Predecessor | French Indochinese piastre |
| Predecessor ratio | 1:1 |
| Successor | Southern liberation dong |
| Successor ratio | 500:1, subject to conversion restrictions |
| Economy | Separate historical South Vietnam economy |
| FX hub | USD |
| Price index | Not commissioned; no automatic linkage to unified Vietnam CPI |
| Metadata tier | B, pending primary monetary instruments |

**Identity and beginning of circulation.** Bundesbank's Vietnam country sheet (S01, PDF page 264, image-checked) distinguishes termination of the Indochinese currency union on 1954-12-31 from national note issue on 1955-09-30. The change is recorded at 1:1, a succession at parity rather than a large-factor redenomination.

Liganda (S03, web text read; underlying instruments not obtained) reports:

| Event | Reported date | Evidence status |
|---|---|---|
| Franco-Vietnamese monetary agreement | 1954-12-30 | Secondary chronology read |
| National bank establishment, Ordinance No. 8 | 1954-12-31 | Original ordinance not obtained |
| National note issue | 1955-09-30 | Bundesbank corroboration |
| Indochinese note withdrawal | 1955-11-07 | Original withdrawal notice not obtained |

The 1953 date should not be assumed to mark introduction of a separate South Vietnamese unit. Distinguish the Indochinese piastre's exchange-rate devaluation from institutional and monetary separation.

**End of circulation.** The World Bank's 1977 introductory economic report (S05, printed p. 45, paras. 4.19–4.20, image-checked) records 500 old piastres per new southern dong and separate northern/southern currencies after political reunification. Bundesbank dates the reform 1975-09-22. Use 1975 rather than truncating validity at the political fall of the Republic of Vietnam on 1975-04-30.

Distinct identities: northern Democratic Republic of Vietnam dong; southern liberation dong from September 1975; unified dong from 1978; post-1985 dong; French Indochinese piastre during its earlier multinational circulation. Shared name *đồng* does not establish numerical or legal identity.

### 2.2 Royal Lao kip

| Catalog field | Proposed value |
|---|---|
| Internal identifier | `X-LRK` (provisional, not ISO) |
| English name | Royal Lao kip |
| Alternative names | Royal Laotian kip, Vientiane kip, old Lao kip |
| Native name | ກີບ |
| Kind | National |
| Region | Southeast Asia |
| Issuer | National Bank of Laos (Banque Nationale du Laos) |
| Territory | Royal Lao Government monetary area |
| validFrom | 1955 |
| validTo | 1976 |
| Predecessor | French Indochinese piastre |
| Predecessor ratio | 1:1 |
| Successor | Liberation kip |
| Successor ratio | 20:1, subject to conversion restrictions |
| Economy | Historical royal Laos with territorial qualifications |
| FX hub | USD |
| Price index | Not commissioned; continuity needs separate verification |
| Metadata tier | B, pending primary monetary instruments |

**Beginning of circulation.** Bundesbank Laos sheet (S02, PDF p. 140, image-checked) records 1955-05-05; 1 Indochinese piastre per 1 Lao kip. Liganda (S04) identifies royal decrees 415 and 416, 1954-12-25, with arrangements effective 1955-01-01.

| Event | Date | Evidence status |
|---|---|---|
| Monetary legislation | 1954-12-25 | Original decrees needed |
| Effective institutional change | 1955-01-01 | Secondary source |
| National note issue | 1955-05-05 | Bundesbank corroboration |
| Indochinese note withdrawal | 1955-10-25 | Original notice needed |

These dates support 1955 for year-based catalog metadata. Precise fixed-lineage date depends on which event legally established exchange.

**End of circulation.** World Bank (S06, Annex I, para. 5) describes June 1976 demonetization of former Vientiane kip, replaced by liberation kip previously circulating in the NLHS-controlled zone, at 20:1. Significant monetary losses through nondeclaration, withholding and related restrictions are also reported; the nominal ratio does not guarantee unrestricted cash exchange.

**Competing circulation.** The 1972 US Army *Area Handbook for Laos* (S19) describes a separate kip introduced in NLHS-controlled territory in 1962, not accepted in Royal Lao Government territory. Distinguish royal kip; revolutionary/NLHS kip; liberation kip nationally adopted in June 1976; and the December 1979 redenominated kip. The continuity of all earlier NLHS issues remains unresolved. Lao Issara 1945–46 issues should not extend the royal kip series without separate evidence.

## 3. Currency transitions and lineage register

| Date | Predecessor | Successor | Old per new | Tier proposed | Evidence |
|---|---|---|---:|---|---|
| 1955-09-30 | Indochinese piastre | South Vietnamese piastre | 1 | B | S01 issue date and ratio |
| 1975-09-22 | South Vietnamese piastre | Southern liberation dong | 500 | B/C | S01, S05; restricted conversion |
| 1978-05-03 | Southern liberation dong | Unified Vietnamese dong | 0.8 | B | S01 |
| 1978-05-03 | Northern dong | Unified Vietnamese dong | 1 | B | S01; alternative predecessor |
| 1985-09-14 | Unified Vietnamese dong | New Vietnamese dong | 10 | B | S01 |
| 1955-05-05 | Indochinese piastre | Royal Lao kip | 1 | B | S02 issue date and ratio |
| 1976-06-15 | Royal Lao kip | Liberation kip | 20 | B/C | S02, S06; restricted conversion |
| 1979-12-10 | Liberation kip | New Lao kip | 100 | B | S02, S20 |

Governing instruments not obtained. Tier B is defensible for documented nominal ratios, C for restricted actual cash conversion. Do not give unconditional A. Dates are issue/changeover dates as documented; confirm legal effect before use.

The Bundesbank records a distinct northern transition at 30 Indochinese piastres per northern dong in 1954, and a northern redenomination at 1,000 old dong per new dong on 1959-03-01. These are not proposed additions to the southern series.

**Derived cumulative nominal lineage ratios:** 500 × 0.8 = 400 South Vietnamese piastres per unified 1978 dong; 400 × 10 = 4,000 per post-1985 dong. For Laos, 20 × 100 = 2,000 royal kip per post-1979 kip. These are not purchasing-power factors, USD exchange rates or evidence of present redemption rights.

## 4. Disposition of the four German archival leads

| Lead | Disposition | Interpretation |
|---|---|---|
| South Vietnam 35 through 1961 | Corroborated independently | Basic official rate, not representative of all transactions |
| South Vietnam 118 at end-1966 | Corroborated independently | Effective official rate after June 1966 reform |
| Laos 80 from October 1958 | Corroborated independently | Official from October 10, 1958 |
| Laos 503 at end-1966 | Unresolved | Plausible sanctioned market quotation; exact figure and definition not verified |

### 4.1 South Vietnam 35

IMF 1957 annual report (S07, printed p. 137): “official exchange rate is 35 piastres per U.S. dollar”. It also documents selling rates of 71.01–75.75 for separately eligible transactions during part of 1956. GAO (S08) on the January 1962 changes: “The basic rate of 35 to 1 was left unchanged”. A 25-piastre tax on specified imports produced an effective 60, with other levies giving higher rates. 1961 was a practical-regime boundary, not necessarily the end of the basic rate. Tier C for general-purpose conversion.

### 4.2 South Vietnam 118

US congressional investigation (S09, printed p. 3) documents the 1966-06-18 reform establishing effective 118 for relevant official US and aid-financed import transactions. S11 independently records basic 80 + surtax 38 = 118 (derived), persistence until October 1970, and much higher black-market rates. Supports year-end 1966, not a whole-year average or unrestricted market rate. Tier C.

### 4.3 Laos 80

GAO report (S10, printed p. 8, 1958-10-30): earlier official 35; new official 80 from 1958-10-10; external market level about 90, including Thailand and Hong Kong. The German date and figure are corroborated, but 80 is not a full-year 1958 average. Tier C.

### 4.4 Laos 503

S16 and S19 document basic official 240, sanctioned FEOF free-market rate around 500, and rates around 507 for certain subsequently reported free-market transactions. This makes 503 plausible, not established.

| Comparison | Absolute difference | Relative difference (derived) |
|---|---:|---:|
| 503 vs 240 | +263 | +109.58% |
| 503 vs 500 | +3 | +0.60% |
| 503 vs 507 | −4 | −0.79% |

Formula: (503 / comparator − 1) × 100. Retain 503 as unresolved; do not adopt as annual or basic official observation.

**German original limitation:** the 1967 *Statistisches Jahrbuch für die Bundesrepublik Deutschland* was located in the University of Mannheim collection, but the full volume could not be opened. Catalog: https://digi.bib.uni-mannheim.de/urn/urn:nbn:de:bsz:180-digsj-786 ; PDF: https://digi.bib.uni-mannheim.de/fileadmin/statjahrb/514402342_1967/514402342_1967.pdf . Inspect the international monetary-statistics section and footnotes manually. None of the four figures is a verified transcription of that specific table.

## 5. South Vietnamese FX register

### 5.1 Definitions

Basic official = before taxes; effective official = basic plus relevant tax/surtax/mandatory charges; preferential = specific imports, aid, government transfers or other eligible uses; authorized parallel = separate permitted rate; black market = unofficial exchange outside authorized channels. Proposed main series: controlled effective official, not unrestricted market exchange.

### 5.2 Observations

Native South Vietnamese piastres per USD, in the southern exchange regime unless otherwise specified.

| Period/date | Rate | Category / eligible use | Frequency | Evidence / tier |
|---|---:|---|---|---|
| 1955–1961 | 35 | Basic official | Fixed period | S07–S09; C |
| 1956-07-02 onward, rest of year | 71.01–75.75 | Separately eligible selling rates | Daily quotation range | S07 p.137; C |
| 1958–1961 | 52 | Effective US aid-financed import cost | Period average | S08 pp.9–10; C |
| 1958–1961 | 85–90 | Certain government-financed imports | Reported range | S08; C |
| January 1962 | 35 | Basic official retained | Fixed | S08; C |
| January 1962 onward | 60 | 35 basic + 25 tax, relevant imports | Effective fixed | S08; C |
| Post-1962 regime | 74 | Aid-financed imports with other charges | Reported effective average | S08; C |
| Post-1962 regime | 99 | Government-financed imports with other charges | Reported effective average | S08; C |
| Before June 1966 reform | 73.5 | Certain government imports / special official transactions | Administrative | S09; C |
| Before June 1966 reform | 118 | US personnel accommodation | Special rate | S09; C |
| 1966-06-18 onward | 118 | Effective official, specified US and aid transactions | Fixed | S09, S11; C |
| October 1966 | 171 | Black market | Dated/monthly observation | S11 p.5; check-only |
| 1966 reported range | 160–200 | Black market | Range | S09; C |
| 1967–1969 | 118 | Effective official | Fixed full years | S11, S12; C |
| October 1970 | 275 | Authorized parallel, most imports, exports, invisibles, US personnel | New administrative | S11 pp.7–8; C |
| October 1970 | 118 | Retained for selected imports/government transfers | Preferential | S11; C |
| October 1970 | 435 | Black market | Dated | S11; check-only |
| March 1971 | 275 | Extended to certain freight payments | Administrative | S11; C |
| 1971 | 286 | Authorized parallel, monthly-average basis | Annual average | S13 Annex I; C |
| 1975-05-01 | 755 | Official | Dated | S15 p.4; C |

### 5.3 Annual composite series, 1960–1969

S12, Table 11, PDF p.47: extracted original table read, image unavailable. Effective legal conversion rates including relevant taxes; not a verified transaction-weighted market series.

| Year | Composite official piastres/USD |
|---|---:|
| 1960 | 35 |
| 1961 | 35 |
| 1962 | 60 |
| 1963 | 60 |
| 1964 | 60 |
| 1965 | 60 |
| 1966 | 89 |
| 1967 | 118 |
| 1968 | 118 |
| 1969 | 118 |

Candidate tier C after page-image and rights verification. Derived half-year mean (60 + 118)/2 = 89. Calendar-day weighted using June 18 transition: (168 × 60 + 197 × 118)/365 = 91.3041. Difference 2.3041, +2.59% relative to 89. Different conventions may explain discrepancy; consult original notes, do not assume error.

### 5.4 Later official and special import rates

S14, Table 25a, PDF p.159, image-checked; sourced to Vietnamese authorities. All are dated administrative changes, not annual averages. Native piastres/USD, candidate tier C.

| Effective date | Official | Special import |
|---|---:|---:|
| 1972-07-10 | 425 | 290 |
| 1972-07-28 | 430 | 295 |
| 1972-08-22 | 435 | 300 |
| 1972-10-29 | 445 | 300 |
| 1972-12-09 | 455 | 310 |
| 1972-12-30 | 465 | 320 |
| 1973-01-26 | 475 | 330 |
| 1973-03-07 | 475 | 360 |
| 1973-04-27 | 485 | 380 |
| 1973-05-19 | 500 | 400 |
| 1973-09-06 | 510 | 410 |
| 1973-10-02 | 520 | 420 |
| 1973-10-16 | 525 | 425 |
| 1973-11-15 | 535 | 440 |

January 1974 report also gives contemporary equivalents 550 and 450 respectively, effective date unestablished. 1972 lacks first-half coverage; 1973 year-end schedule incomplete; 1974 lacks complete schedule; 1975 has a dated quotation and currency replacement. Leave annual gaps.

### 5.5 Market-rate alternative

S22 Reedy reproduction at https://art-hanoi.com/library/rates/ includes complete monthly rows 1955–1974 and incomplete, currency-changing 1975 sequence. Original journal, upstream data and reuse rights unverified. October 1966: Reedy 170 vs S11 171, derived difference −1 or −0.58%. December 1966 Reedy 168 vs effective official 118. Seek original IBNS article and underlying source; if verified and reusable, build separate annual market series, not an unmarked splice.

## 6. Royal Lao FX register

### 6.1 Regimes and observation register

The royal-era regime evolved from official 35 to 80, then basic official 240 and authorized free rate around 500. Sanctioned free rates are not necessarily illicit black-market rates. All values below are native royal kip per USD, including explicitly transformed later equivalents.

| Period/date | Rate | Category/eligible use | Frequency | Evidence/tier |
|---|---:|---|---|---|
| Before 1958-10-10 | 35 | Basic official, including aid | Fixed period | S10; C |
| Around October 1958 | ~90 | External free market Thailand/Hong Kong | Reported level | S10; C |
| From 1958-10-10 | 80 | Official | Fixed | S10; C |
| 1959–1963 | 80 | Basic official | Annual/fixed | S17, S18; C |
| From 1964 | 240 | Basic official, designated essential imports and US aid | Administrative | S16, S19; C |
| From 1964 | 500 | Sanctioned free market, FEOF | Administrative/market arrangement | S16, S19; C |
| End-1966 | 503 | German lead, definition unknown | Year-end lead | Unresolved; exclude |
| From 1967, retrospective | 507 | Certain authorized free-market transactions | Reported rate | S19; C |
| Before 1971-11-08 | 500 | Authorized free | Administrative/market arrangement | S19; C |
| From 1971-11-08 | 600 | Revised free rate | Administrative | S19; C |
| 1973–July 1974 | 600 | Official category A | Fixed-period equivalent, derived | S20; C |
| 1973–July 1974 | 840 | Tax-inclusive category B | Fixed-period equivalent, derived | S20; C |
| March 1975–June 1976 | 750 | Official category A | Fixed-period equivalent, derived | S20, S21; C |
| March 1975–June 1976 | 1,200 | Category B, specified trade | Fixed-period equivalent, derived | S20; C |

### 6.2 Retrospective liberation-kip equivalents

S20 gives rates in liberation-kip equivalents. Use 1 liberation kip = 20 royal kip (S02/S06).

| Retrospective KL/USD | Multiplier | Derived royal kip/USD |
|---:|---:|---:|
| 30 | 20 | 600 |
| 42 | 20 | 840 |
| 37.5 | 20 | 750 |
| 60 | 20 | 1,200 |

S21 corroborates 37.5, but its exact URL was not retained. A further quotation around 1,400 for July 1974–March 1975 has unclear denomination convention and is excluded. Preserve the transformation explicitly.

### 6.3 Annual official candidates and scale check

WDI indicator `PA.NUS.FCRF`, economy `LAO`, official exchange rate LCU/USD period average, source IMF IFS. Direct API unavailable during research. S17 older mirror dated 2019-12-28 read; S18 PWT 7.1 data rows read via FRED.

| Year | WDI mirror LCU/USD | PWT 7.1 | PWT × 100 (derived) |
|---|---:|---:|---:|
| 1957 | — | 0.35 | 35 |
| 1958 | — | 0.4625 | 46.25 |
| 1959 | — | 0.8 | 80 |
| 1960 | 80 | 0.8 | 80 |
| 1961 | 80 | 0.8 | 80 |
| 1962 | 80 | 0.8 | 80 |
| 1963 | 80 | 0.8 | 80 |
| 1964 | 240 | 2.4 | 240 |
| 1965 | 240 | 2.4 | 240 |
| 1966 | 240 | 2.4 | 240 |
| 1967 | 240 | 2.4 | 240 |
| 1968 | 240 | 2.4 | 240 |
| 1969 | 240 | 2.4 | 240 |
| 1970 | 240 | 2.400004642 | 240.0004642 |
| 1971 | 240 | 2.400004642 | 240.0004642 |
| 1972 | 510 | 5.100009864 | 510.0009864 |
| 1973 | 600 | 6.000011604 | 600.0011604 |
| 1974 | 600 | 6.000011604 | 600.0011604 |
| 1975 | 725 | 7.249999806 | 724.9999806 |

PWT × 100 reproduces the older WDI observations within about 0.0002% for 1960–1975. The scale difference does not establish its cause or validity outside the overlap. The cumulative legal redenomination is 2,000:1, not 100:1. Never apply the PWT multiplier as a legal lineage ratio or to already native-unit WDI observations. PWT is check-only until its denomination methodology is established. Common IMF ancestry may mean these sources are not independent.

**1958 cross-check (derived):** (9 × 35 + 3 × 80)/12 = 46.25. Exact day weighting from Oct. 10: (282 × 35 + 83 × 80)/365 = 45.2329. Difference 1.0171, about 2.25% of day-weighted rate. Suggests monthly convention; original IFS required.

**1972 cross-check (derived):** (3 × 240 + 9 × 600)/12 = 510. This does not prove April 1 was official changeover; the separate free rate changed to 600 in November 1971. Original official schedule needed.

## 7. Annual coverage and integration status

| Year | South Vietnamese piastres/USD | Basis / disposition | Royal Lao kip/USD | Basis / disposition |
|---|---:|---|---:|---|
| 1955 | 35 conditional | Fixed official; hold pending identity boundary | — | Transition, insufficient evidence |
| 1956 | 35 | Fixed basic, C | — | Insufficient full-year evidence |
| 1957 | 35 | Fixed basic, C | 35 | Contemporary rate plus PWT check, C |
| 1958 | 35 | Fixed basic, C | 46.25 | Monthly-convention candidate, C |
| 1959 | 35 | Fixed basic, C | 80 | Fixed plus PWT check, C |
| 1960 | 35 | Fixed and annual compilation, C | 80 | WDI mirror, C |
| 1961 | 35 | Fixed and annual compilation, C | 80 | WDI mirror, C |
| 1962 | 60 | Annual composite, C | 80 | WDI mirror, C |
| 1963 | 60 | Annual composite, C | 80 | WDI mirror, C |
| 1964 | 60 | Annual composite, C | 240 | WDI mirror + regime corroboration, C |
| 1965 | 60 | Annual composite, C | 240 | WDI mirror, C |
| 1966 | 89 | Annual composite; averaging check, C | 240 | WDI mirror, C |
| 1967 | 118 | Fixed effective official, C | 240 | WDI mirror, C |
| 1968 | 118 | Fixed effective official, C | 240 | WDI mirror, C |
| 1969 | 118 | Fixed effective official, C | 240 | WDI mirror, C |
| 1970 | — | Incomplete transition | 240 | WDI mirror, C |
| 1971 | 286 | Authorized parallel annual; separate definition, C | 240 | WDI mirror, C |
| 1972 | — | Partial schedule | 510 | WDI mirror; transition unresolved, C |
| 1973 | — | End-year schedule incomplete | 600 | WDI mirror + retrospective corroboration, C |
| 1974 | — | Partial observations | 600 | WDI mirror, C |
| 1975 | — | Currency-changing year, incomplete | 725 | WDI mirror + retrospective check, C |

South Vietnam: 15 candidates + 1 conditional + 5 gaps = 21 years. The 1971 authorized parallel definition requires separate source segment and note. UN Committee on Contributions purchasing-power-derived adjustments for 1969 and 1970, including 181 for 1970, are not directly observed exchange rates and are excluded.

Laos: 19 candidates + 2 gaps = 21 years. Royal kip continued in 1976, outside principal FX scope; leave 1976 unset pending partial-year methodology.

Combined: 34/42 = 80.95% candidate coverage (derived), or 35/42 = 83.33% including conditional 1955 Vietnam. Seven gaps excluding the conditional year. No unconditional production approval.

## 8. Quantitative impact

| Component | Supplied baseline | Proposed change | Impact |
|---|---|---|---|
| South Vietnamese piastre | Absent | Separate identity | +1 currency |
| Royal Lao kip | Absent | Separate identity | +1 currency |
| Indochinese piastre validity | 1885–1953 | Investigate circulation through 1955 | Potential +2 terminal years |
| Vietnamese FX | No catalog series | 15 candidates | +15 currency-years potentially |
| Royal Lao FX | No separate series | 19 candidates | +19 currency-years potentially |
| Southern liberation dong | Catalog status unknown | Verify or add | Not quantifiable |
| Liberation kip | Catalog status unknown | Verify or add | Not quantifiable |
| Purchasing power | Not established | No CPI change | Not quantifiable |

Missing baseline values prevent numerical percentage comparisons against app FX. Existing successor identifiers, values and tiers and named commit unavailable; no repository access.

**1966 South Vietnam frequency effect (derived):** annual 89 vs year-end 118, difference 29, +32.58% in units/USD. 1,000/89 = $11.24 versus 1,000/118 = $8.47; using year-end reduces converted dollar value by 24.58% (89/118 − 1).

**1966 Laos regime effect (derived):** 2,400/240 = $10.00 basic official; 2,400/500 = $4.80 sanctioned free; 2,400/503 = $4.77 unresolved lead, illustrative only. 500 is 108.33% above 240, giving 52% less USD. A tier-A official conversion would mislead regarding realizable exchange.

**Representative same-year nominal conversions (derived):** 1,180 South Vietnamese piastres in 1967 / 118 = 10 USD, controlled effective official, candidate C. 2,400 royal kip in 1966 / 240 = 10 USD, basic official, candidate C; sanctioned rate ~500 gives $4.80. No purchasing-power claim.

**Sensitivity illustration:** for October 1966 South Vietnam, effective official 118 versus black market 171; amount A / rate, relative change (118/171 − 1) × 100 ≈ −31.0%. For 1966 Laos, 240 versus 500 gives −52%. These are dated or regime-specific comparisons, not validated pairs of annual official and market averages.

## 9. Source register

Source IDs are retained from the research response. “Read” refers to inspection reported there; no new verification was performed during export. Where exact release, page or reuse rights are missing, the row is a verification target, not an integration approval. Short extracts and data records above refer to these locators.

### 9.1 Monetary identity and succession

**S01 — Deutsche Bundesbank.** *Metadata on the Exchange Rate Statistics*, Vietnam country sheet, PDF p.264. Online version retrieved 2026-12-09; exact cover-edition date not established. Evidence: 1954 union termination; 1955 issue at parity; 1975 500:1; 1978 unification; 1985 redenomination. Original page image read. Reuse conditional on attribution and third-party restrictions.

URL: https://www.bundesbank.de/resource/blob/710190/bdb65d76a0d2f93425fdb54224dc87ef/472B63F073F071307366337C94F8C870/metadaten-en-data.pdf#page=264

**S02 — Deutsche Bundesbank.** *Metadata on the Exchange Rate Statistics*, Laos country sheet, status April 2023, PDF p.140. Data records: 1955-05-05 1:1; 1976-06-15 20:1; 1979-12-10 100:1. Original page image read. Reuse conditional on terms and third-party provenance.

URL: https://www.bundesbank.de/resource/blob/710190/2df8b7d11fede7eb7ec63b1fd9ee86ec/472B63F073F071307366337C94F8C870/metadaten-en-data.pdf#page=140

**S03 — Liganda.** *Monetary History: South Vietnam*. Undated chronology, retrieved 2026-12-09. National bank, note issuance, withdrawal and southern reform. Web text read; laws not read; reuse not established. Secondary check.

URL: https://liganda.ch/ligmohi/VNVS_ccyunit.html

**S04 — Liganda.** *Monetary History: Laos*. Undated chronology, retrieved 2026-12-09. Decrees 415/416, issue and withdrawal chronology. Web text read; laws not read; revolutionary chronology needs reconciliation; reuse not established.

URL: https://liganda.ch/ligmohi/LA_ccyunit.html

**S05 — World Bank. (1977, August 12).** *The Socialist Republic of Viet Nam: An Introductory Economic Report*. Report 1718-VN. Printed p.45, paras.4.19–4.20, PDF p.65. Data record 500 southern piastres per southern dong; separate northern/southern monetary units during transition. Original image read. Public archival disclosure, rights review necessary.

URL: https://documents1.worldbank.org/curated/en/437531468132897917/pdf/multi-page.pdf#page=65

**S06 — World Bank. (1979, February 26).** *Socialist Transformation in the Lao People's Democratic Republic: An Economic Report*. Report 2282-LA, Vol. II, Annexes, Annex I para.5. Data record June 1976, 20:1 Vientiane to liberation kip; restrictions. Original extracted text read, image unavailable. Rights review required.

URL: https://documents1.worldbank.org/curated/en/847871468276564646/pdf/multi-page.pdf#page=6

### 9.2 South Vietnamese rates

**S07 — IMF. (1957).** *Annual Report of the Executive Directors for the Fiscal Year Ended April 30, 1957*. Ch. VII, printed p.137, PDF p.150. Data: official 35; alternative daily selling 71.01–75.75. Original PDF extracted text read, image unavailable. IMF data/publication terms apply.

URL: https://www.imf.org/external/pubs/ft/ar/archive/pdf/ar1957.pdf#page=150

**S08 — US General Accounting Office.** *Review of Certain Problems Relating to Administration of the Economic and Technical Assistance Program for Viet Nam, 1958–1962*. B-133001, printed pp.9–10. Exact issue date not established. Retained 35; tax 25; effective import rates. Original text read, image unavailable. Government-authored facts generally reusable, subject to third-party exceptions.

URL: https://www.gao.gov/assets/b-133001-a94708.pdf#page=18

**S09 — US House Committee on Government Operations. (1970, June 25).** *A Review of the Inequitable Monetary Rate of Exchange in Vietnam*. 26th Report, H. Rept. 91-1228, printed p.3. June 18, 1966 reform, effective 118, earlier aid/personnel rates, black-market range. Original extracted text read, image unavailable. US government publication, subject to third-party material.

URL: https://www.govinfo.gov/content/pkg/SERIALSET-12886_03_00-008-1228-0000/pdf/SERIALSET-12886_03_00-008-1228-0000.pdf#page=9

**S11 — Lang, A. S. (1972, February 23).** *Economic Reforms in South Vietnam*. International Finance Discussion Papers 9. Board of Governors of the Federal Reserve System, printed pp.5, 7–8. 118, black-market 171/435, October 1970 introduction of 275. Page 5 image-checked; later passages extracted text. Paper has citation/quotation permission notice; check-only, seek permission or independent source.

URL: https://www.federalreserve.gov/pubs/ifdp/1972/9/ifdp9.pdf#page=6

**S12 — Pearsall, E. S., & Petersen, D.** *Estimates of the National Income and Product of South Vietnam, 1967–1969*. Institute for Defense Analyses, P-749, circa 1971. Table 11, PDF p.47. Annual composite rates 1960–1969. Extracted original table read, image unavailable. Contractor research not automatically government public domain; check-only pending rights and image.

URL: https://seadelt.net/Asset/Source/Document_ID-560_No-01.pdf#page=47

**S13 — United Nations, Committee on Contributions.** A/CN.2/R.403, Annex I p.1. Historical assessment-rate and exchange-rate calculations; exact cover date not verified. Data record 1971 authorized parallel annual 286 calculated from monthly IFS July 1976 edition. Original extracted text read, image unavailable. Reuse unknown; retrieve original IFS. Other parity adjustments are not observed rates.

URL: https://digitallibrary.un.org/record/1476780/files/A_CN-2_R-403-EN.pdf#page=4

**S14 — World Bank. (1974, January 18).** *Current Economic Position and Prospects of the Republic of Viet Nam*. Report 315-VN, Table 25a, PDF p.159. 1972–1973 dated official/special import rates. Original table image read. Vietnamese authorities credited; original data rights and archival publication review required.

URL: https://documents1.worldbank.org/curated/en/867441468329693048/pdf/multi0page.pdf#page=159

**S15 — Foreign Claims Settlement Commission of the United States.** Decision V-0481, Claim V-0340, p.4. Exact final decision date unconfirmed. Data record 755 piastres/USD as of May 1, 1975; later reform and restrictions. Original extracted text read, image unavailable. US government decision; third-party material caveat. Claims valuation date not annual average.

URL: https://www.justice.gov/sites/default/files/pages/attachments/2014/09/26/v-0340.pdf#page=4

**S22 — Reedy, C. M.** *Banknotes of South Vietnam*. International Bank Note Society Journal, 22(2), online reproduction Art-Hanoi. Monthly table 1955–1974 and partial 1975. Online reproduction read; original journal unavailable, upstream data unknown. Check-only, permission or independently reusable original needed.

URL: https://art-hanoi.com/library/rates/

### 9.3 Lao rates

**S10 — US General Accounting Office. (1958, October 30).** *Report on Review of Military Assistance Program for Laos*. B-133080, printed p.8. Data: 35 earlier official; 80 from October 10, 1958; external market ~90. Extracted original text read, image unavailable. Government-authored facts generally reusable, third-party caveat.

URL: https://www.gao.gov/assets/b-133080.pdf#page=13

**S16 — World Bank Group Archives. (1967).** *Annual Meeting Briefing Papers, 1967 — Asia*. Laos briefing, folder 1076813, PDF p.98. Sanctioned free rate ~500 associated with FEOF from 1964. Extracted original text read, image unavailable. Archival rights review needed.

URL: https://thedocs.worldbank.org/en/doc/809961559061628386-0240021985/original/WorldBankGroupArchivesFolder1076813.pdf#page=98

**S17 — World Bank.** *World Development Indicators*, `PA.NUS.FCRF`, LAO, annual official rate; older reproduction dated 2019-12-28. Data rows 1960–1975. World Bank landing page and IndexMundi reproduction read; current primary API payload not retrieved. Generally CC BY 4.0 with third-party exceptions; confirm IMF-origin terms.

- Original: https://data.worldbank.org/indicator/PA.NUS.FCRF?locations=LA
- Mirror: https://www.indexmundi.com/facts/lao-pdr/indicator/PA.NUS.FCRF
- API: https://api.worldbank.org/v2/country/LAO/indicator/PA.NUS.FCRF?date=1960:1975&format=json&per_page=100

**S18 — Penn World Table 7.1.** Annual Laos FX via FRED, Federal Reserve Bank of St. Louis, `FXRATELAA618NUPN`, rows 1957–1975. Numerical records read. Original PWT terms unverified; check-only; inferred ×100 scale discrepancy.

URL: https://fred.stlouisfed.org/data/FXRATELAA618NUPN

**S19 — Whitaker, D. P., et al. (1972).** *Area Handbook for Laos*. DA Pamphlet 550-58, US Government Printing Office, printed pp.219–220 and glossary. Basic/free 240, 500, 507, 600; revolutionary kip. Original extracted text read, image unavailable. Government publication; contractor/third-party rights check required.

URL: https://files.eric.ed.gov/fulltext/ED086636.pdf#page=231

**S20 — World Bank.** Lao agricultural rehabilitation and development project documentation, Annex I country data table, PDF p.29. Formal report title and publication date not established. Data: retrospective equivalents 30, 42, 37.5, 60 and eligible transaction categories. Extracted original PDF text read, image unavailable. Archival rights review; currency-equivalent scaling essential.

URL: https://documents1.worldbank.org/curated/en/208901468276540562/pdf/multi0page.pdf#page=29

**S21 — World Bank. (1983, September 2).** *Lao PDR: A Country Economic Memorandum*. Report 4125-LA, currency equivalents PDF p.2. Data record liberation-kip equivalent 37.5/USD March 1975–June 1976; subsequent rates and 1979 transition. Original extracted text read, image unavailable. Archival rights review. **Exact URL was not retained.** Search World Bank Documents & Reports by report number and date. S20 URL is not S21; do not substitute it. This is a reproducibility defect; S20 and S02 provide separately identifiable evidence for corresponding transformations.

## 10. Licensing and redistribution

Non-commercial status does not automatically authorize redistribution. Proposed treatment:

| Source family | Assessment | Use |
|---|---|---|
| Bundesbank | Generally reuse with attribution, conditions and third-party exceptions | Candidate for verified facts |
| IMF statistical data | Non-commercial use subject to attribution, terms and third-party conditions | Candidate |
| WDI | Generally CC BY 4.0 with third-party exceptions | Candidate after direct retrieval |
| GAO / congressional publications | Government-authored material generally US public domain | Preferred factual evidence |
| WB historical reports | Public access not automatically modern open-data licence | Verification, rights review |
| Fed discussion paper | Citation/quotation permission notice | Check-only |
| IDA | No verified redistribution licence | Check-only |
| PWT 7.1 | Original terms unverified | Check-only |
| UN historical report | Rights not checked | Check-only |
| Reedy/IBNS | Rights not established | Check-only |
| Liganda | Rights not established | Secondary check |
| German historical yearbooks | Edition/digitization terms unverified | Pending |

Terms consulted in the research response:

- Deutsche Bundesbank, *Terms of Use*: https://www.bundesbank.de/en/homepage/user-information/terms-of-use-642972?index=6 — statistical data and third-party exceptions; attribution and metadata preservation.
- IMF, *Copyright and Terms of Use*: https://www.imf.org/en/about/copyright-and-terms — non-commercial statistical use, acknowledgment, modifications and third-party conditions.
- World Bank, *Summary Terms of Use*: https://data.worldbank.org/summary-terms-of-use — general CC BY 4.0 data licence, exceptions and conditions.

Record original publisher/date, release/edition, country/series, page/table, URL, native denomination, averaging method, rate type, retrieval date, transformations and attribution. Example provisional note: World Bank WDI PA.NUS.FCRF, Lao PDR; IMF IFS; native royal kip/USD, controlled official period average. Requires primary units check. Do not reproduce complete copyrighted source tables from S11, S12, S19 or S22 merely on the basis of this report.

## 11. Original inspection status

| Image inspected | Verified visually in research response |
|---|---|
| S01 PDF p.264 | Vietnam history and ratios |
| S02 PDF p.140 | Laos history and ratios |
| S05 PDF p.65 | Southern replacement / subsequent monetary arrangements |
| S11 PDF p.6 | Reform and market rate evidence |
| S14 PDF p.159 | Dated official/special import table |

Original extracted text only: S06–S10, S12, S13, S15, S16, S19–S21 and later S11 passages; page-image attempts unsuccessful. S03/S04/S22 online secondary materials. S17/S18 electronic data or reproductions. S12 has not met protocol's original printed-table image check. Original monetary laws, original IBNS article, IFS country tables and exact German table not obtained. No complete primary-law or archival-table verification claimed.

## 12. Problems and competing interpretations

| Problem | Consequence | Resolution |
|---|---|---|
| Indochinese validity ends 1953 | Possible genuine 1954–55 circulation excluded | Country-specific withdrawal notices |
| Bank formation and note issue differ | Several defensible start dates | 1955 year; verify legal date |
| Simultaneous South Vietnam rates | Official overstates attainable USD | Separate definitions; C |
| 1966 average vs year-end | ~25% USD impact | Preserve averaging convention |
| Lao 503 vs 240 | More than twofold rate difference | Exact German table and footnotes |
| PWT vs WDI scale | Factor-of-100 integration error | Verify source denomination |
| Legal Lao cumulative ratio 2,000 | May confuse with PWT ×100 | Separate data scaling from lineage |
| Revolutionary kip circulation | Overlapping monetary territories | Avoid one undifferentiated timeline |
| Political vs monetary transition | Premature endpoints | Actual circulation dates |
| Cash restrictions | Ratio not realizable wealth | Eligibility caveats |
| UN calculated parity adjustments | Artificial annual observations | Exclude non-observed parity |

Revolutionary Lao note chronology remains disputed between secondary chronology and contemporary account. Separate zones are supported, exact continuity not established.

## 13. Unresolved items and lawful acquisition

### South Vietnam

| Problem | Required source / purpose |
|---|---|
| December 1954 separation | Franco-Vietnamese agreement 1954-12-30; formal union exit |
| Bank establishment | Ordinance 8, 1954-12-31; authority and legal unit |
| September 1955 conversion | National Bank issue notice; legal parity and date |
| November 1955 withdrawal | Original demonetization notice; note validity |
| September 1975 reform | Revolutionary monetary proclamation; 500:1, exceptions, limits |
| May 1978 unification | Governing instrument; both northern and southern ratios |
| 1966 annual | S12 Table 11 image/method; 89 averaging convention |
| 1970 annual | IFS monthly table; 118/275 regimes |
| 1971 annual | IFS July 1976; reproduce 286 |
| 1972–74 | Complete schedules; comparable annual averages |
| 1975 | Pre-reform monthly observations and partial-year policy |
| Market series | Original Reedy and upstream records |

Suggested repositories: State Bank of Vietnam, Vietnamese national archives, Archives nationales d'outre-mer, Bibliothèque nationale de France, IMF historical library. Exact archival signatures not established.

### Laos

| Problem | Required source / purpose |
|---|---|
| December 1954 | Royal decrees 415/416; legal currency |
| October 1955 | Original royal withdrawal notice |
| Revolutionary kip | NLHS instruments and dated note issues; parallel identity |
| End-1966 503 | German table/footnotes; definition |
| 1955–56 | IFS or National Bank of Laos records; gaps |
| 1958 | Monthly IFS; verify 46.25 |
| 1964 | Official and FEOF schedules; 240 vs 500 |
| 1971–72 | IMF exchange-arrangements reports; official/free timing |
| 1974–75 | Complete schedules; verify 600/725 |
| June 1976 | Government resolution and rules; 20:1 and restrictions |
| December 1979 | Original decree; 100:1 |
| PWT ×100 | PWT 7.1 historical FX methodology |

### Manual acquisition steps

**Download (manual step):** Mannheim 1967 German statistical yearbook from https://digi.bib.uni-mannheim.de/urn/urn:nbn:de:bsz:180-digsj-786 ; save as `.cache/sources/r024-germany/statistisches-jahrbuch-1967.pdf`. Inspect international monetary/credit section, table heading, date, row, footnotes, provider. Earlier volumes in https://digi.bib.uni-mannheim.de/sammlungen/statistische-jahrbuecher ; precise earlier references still needed.

**IMF historical exchange-arrangements reports (unopened full chapters, edition dates unconfirmed):**

- https://www.elibrary.imf.org/display/book/9781475549973/9781475549973.xml
- https://www.elibrary.imf.org/display/book/9781475546989/9781475546989.xml
- https://www.elibrary.imf.org/display/book/9781475547641/9781475547641.xml

Confirm editions on landing pages; use library/institutional access if needed.

**Download (manual step):** direct WDI Laos annual response https://api.worldbank.org/v2/country/LAO/indicator/PA.NUS.FCRF?date=1960:1975&format=json&per_page=100 ; save as `.cache/sources/r024-laos/wdi-lao-fx-1960-1975.json`. Compare each year with mirror and PWT; preserve release/retrieval metadata.

**IBNS:** request original Reedy, *Banknotes of South Vietnam*, 22(2), via IBNS or numismatic library. Reproduction https://art-hanoi.com/library/rates/ ; obtain original notes and identify upstream reusable publication.

**Additional unread academic lead:** Douglas C. Dacy (1986), *Foreign Aid, War, and Economic Development: South Vietnam, 1955–1975*, Cambridge University Press, chapter on import exchange-rate advantages: https://www.cambridge.org/core/books/abs/foreign-aid-war-and-economic-development/windfall-gains-from-importing/770707BA4045F8E29C3000F3EE0CB383 . Not evidence used for numerical candidates.

## 14. Failed or incomplete searches

Exact German 503 quotation and original West German table not obtained; Mannheim 1967 catalog found but PDF retrieval failed; earlier editions identified only at collection level; Bundesbank retrospective currency histories obtained but original FX tables not obtained; Vietnamese ordinances and Lao decrees located only in secondary references; historical IMF country chapters inaccessible; direct WDI numerical payload unavailable; original Reedy journal and IFS July 1976 monthly observations unavailable; several PDF image requests failed. Negative findings are acquisition blockers, not evidence of nonexistence.

## 15. Proposed handoff

No production edits. Provisional IDs and economy keys must be checked against repository conventions. Integration gates: check current IDs and data; verify legal/circulation boundaries and native units; verify annual observations from original sources/images; confirm redistribution; preserve rate definitions; run lineage/conversion regression tests.

### Candidate series (not production-ready AnnualSeries)

```json
{
  "currency": "X-SVP",
  "hub": "USD",
  "unit": "native South Vietnamese piastres per USD",
  "start": 1955,
  "values": [null,35,35,35,35,35,35,60,60,60,60,89,118,118,118,null,286,null,null,null,null],
  "proposedTier": "C",
  "status": "research-candidate",
  "segmentsForReview": [
    {"from":1956,"to":1961,"definition":"basic controlled official","sources":["S07","S08","S09"]},
    {"from":1962,"to":1966,"definition":"effective annual official composite","sources":["S08","S12"]},
    {"from":1967,"to":1969,"definition":"effective controlled official","sources":["S09","S11","S12"]},
    {"from":1971,"to":1971,"definition":"authorized parallel annual average","sources":["S13"]}
  ]
}
```

```json
{
  "currency": "X-LRK",
  "hub": "USD",
  "unit": "native royal Lao kip per USD",
  "start": 1955,
  "values": [null,null,35,46.25,80,80,80,80,80,240,240,240,240,240,240,240,240,510,600,600,725],
  "proposedTier": "C",
  "status": "research-candidate",
  "segmentsForReview": [
    {"from":1957,"to":1959,"definition":"fixed or reconstructed official","sources":["S10","S18"],"note":"PWT scale requires verification"},
    {"from":1960,"to":1975,"definition":"official period-average candidate","sources":["S17"],"note":"Verify direct WDI or IFS extraction"}
  ]
}
```

### Proposed explanatory notes

- Vietnam 1956–61: Basic controlled official exchange rate. Other rates applied to specific imports, transfers and market transactions; official conversion may overstate obtainable foreign currency.
- Vietnam 1962–69: Effective official rate including applicable exchange taxes/surtaxes. Multiple rates existed. 1966 is annual composite, not year-end.
- Vietnam 1971: Authorized parallel annual rate; differs from earlier controlled official definition, not unrestricted market exchange.
- Royal Laos: Controlled official rate in native royal kip; authorized free rates differed substantially; retrospective scales checked separately from legal redenomination ratios. Use this note only after scale verification.
- 1975–76 reforms: Nominal monetary succession subject to exchange restrictions, not unrestricted private redemption or purchasing power.

### Files for integrator review

| Area | Proposed review |
|---|---|
| `scripts/data/older-currencies.ts` | Catalog identities |
| `scripts/data/lineage.ts` | Predecessor/successor ratios |
| `scripts/data/sources/` | Verified FX tables |
| `scripts/data/curation.ts` | Controlled/multiple-rate periods |
| `scripts/data/overrides.ts` | Names, symbols, distinctions |
| `src/lib/data/source-context.ts` | Source/denomination notes |
| `src/lib/domain/golden.test.ts` | Regression tests |
| `docs/research/m0-data-sources.md` | Provenance/licensing decisions |
| `docs/research/BACKLOG.md` | Partial R-024 disposition |
| `docs/research/INDEX.md` | Investigation reference |

Locations are proposals based on supplied project orientation, not current repository inspection.

### Proposed regression tests

| Test | Expected | Gate |
|---|---|---|
| 1,180 SVP 1967 to USD 1967 | $10 nominal | Verify 118 |
| 2,400 royal kip 1966 to USD 1966 | $10 official | Verify 240 |
| 1,000 SVP 1966 to USD 1966 | ~$11.24 | Verify annual 89 |
| 500 old piastres to liberation dong at reform | 1 nominal | Verify ratio and restrictions |
| 20 royal kip to liberation kip | 1 nominal | Verify ratio |
| 100 liberation kip to post-1979 kip | 1 nominal | Verify ratio |
| Vietnam 1970 FX lookup | No annual observation | Do not interpolate |
| Vietnam 1975 FX lookup | No mixed-currency annual observation | Preserve identities |
| Laos 1955 FX lookup | No annual observation | No predecessor inference without policy |
| Royal kip vs modern LAK lookup | Correct native units per era | Prevent double rescaling |
| North vs South Vietnam lookup | Distinct FX series | Prevent conflation |

Use project dated lineage semantics; no assumption of present redemption.

### Risk to currently correct results

Isolated catalog additions relatively low risk. Shared lineage/economy changes higher risk: common Indochinese predecessor must not enable inappropriate automatic conversion between later southern Vietnamese and Lao units; pre-rescaled LAK/VND history must not be rescaled twice; modern CPI must not be inherited automatically by historical territories; unmarked rate-definition splice can produce artificial depreciation; year-boundary routing must respect 1975/1976 reforms. Compare pre/post `history.json`, `catalog.json`, lineage and conversion outputs. Number of existing correct results affected unknown without repository access.

## 16. Acceptance and status

| Criterion | Status |
|---|---|
| Two currency records | Substantially met; boundary verification remains |
| Ratios | Substantially met; original laws missing |
| Four German leads | All accounted for, 3 corroborated independently, 1 unresolved |
| Annual observations | Partial; 34 candidates, original source/image checks incomplete |
| 1955–1975 scope | Every year classified |
| USD examples | Met, derived |
| Baseline comparison | Partial; repository unavailable |
| Printed table image checks | Partial; five pages reported inspected |
| Licensing | Partial; terms checked, source-specific questions remain |
| Portable source register | Partial; S21 URL missing, some edition details unresolved |
| Research-only handoff | Met; no production changes |
| Whole R-024 backlog | Not met; Poland and North Korea excluded intentionally |

## 17. Final recommendation

Add distinct historical catalog identities after independent boundary verification. Prioritize: (1) catalog identities and 1:1 predecessor ratios; (2) original Lao WDI/IFS annual data, potentially 16 years; (3) Vietnamese fixed periods; (4) S12 annual composite image and notes, especially 1966; (5) German 503 and footnotes; (6) missing later Vietnamese annual observations; (7) separate market series; (8) restricted redemption and successor boundaries. Official publication alone does not justify tier A given documented controls.

**Limitations and decisions:** controlled effective official chosen as provisional primary FX method rather than incomplete market observations; 1955 treated as potentially mixed-identity; unsupported/incomplete annual values withheld. German originals, governing monetary laws, direct WDI payload, several page images and source-specific reuse rights remain blockers. S21 exact URL missing. This is a partial research handoff, not unconditional ingestion or closure of R-024. The supplied baseline was used; no repository inspected, no files or status changed in the repository. No source was newly verified during Markdown export.

Suggested archival destination: `docs/research/incoming/2026-12-09-R-024-deep-research.md`.
