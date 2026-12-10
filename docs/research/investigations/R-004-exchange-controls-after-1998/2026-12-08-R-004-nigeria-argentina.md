---
task: R-004
source: ChatGPT (GPT-6.2)
received: 2026-12-08
status: untriaged
scope: Nigeria 2016–2023; Argentina 2019–2021
---

# R-004 · Nigeria and Argentina exchange controls and premiums

Research report, 8 December 2026 | ChronoFX | Proposed handoff, not integrated

## 1. Headline findings

1. **Retain all eleven supplied official annual rates, but propose A → C for all eleven country-years.** The problem is economic representativeness, not necessarily an incorrect official quotation. Nigeria's multiple windows and Argentina's restricted access mean that the nominal official dollar value is not a generally available conversion. This follows ChronoFX specification §6.3; it does not imply that every day of a flagged year was controlled.
2. **Nigeria 2016–19:** CBN's 2019 annual report supplies annual and monthly interbank, bureau-de-change (BDC) and, from April 2017, investors' and exporters' (I&E) rates. Ratios of annual BDC/interbank rates are 47.1%, 29.3%, 18.1%, 17.1%, respectively. These are regulated BDC benchmarks, not a proved national informal cash series. The accessible PDF carries a draft watermark; obtain an authenticated version before using its figures in production. IMF reports independently substantiate segmentation, though some underlying rate data are shared with CBN.
3. **Nigeria 2020–23:** the 2020 CBN report gives a 20.9% annual BDC/interbank difference, but is marked for internal consumption. In 2021 the I&E reference became the official benchmark, without ending rationing; in 2022 the gap persisted. June 14, 2023 unified formal windows but did not eliminate the parallel premium. In May 2023 World Bank figures of 465 and 763 NGN/USD imply 64.1%; its stated 63% is not exactly reproduced by those rounded inputs.
4. **Argentina:** controls started September 2019 and tightened in October; a $200 monthly bank-purchase limit persisted in 2020–21, with additional restrictions and taxes. December averages in a retrospective local report show blue premiums of 17.2%, 85.4%, 96.8% in 2019–21. These are December, not annual, figures. Legal MEP and CCL have their own delivery and settlement constraints and must not be substituted for physical cash without qualification.
5. No general annual market replacement is proposed. Candidate annual BDC/I&E benchmarks exist, but access, methodology, publication status and reuse must be resolved before a separate market series is shipped. The regrade is supported even without that series.

**Scope and method.** All 11 requested years are accounted for below; the other economies in the original R-004 backlog remain outside this report. Baseline values and A grades are from the commission, not independently pinned to a repository commit. No production file, backlog status or repository branch has been changed. The requested single report incorporates handoff material. Sources were inspected through web views; no local PDF cache is delivered. PDF page numbers below are one-based physical pages, distinct from printed pagination. “Image-checked” indicates a rendered page was inspected; “text-checked” does not. A lead is not evidence for an integration assertion.

## 2. Conventions and definitions

All rate observations are native local currency units per USD (NGN/USD, ARS/USD). An increased rate means a weaker local currency. Derived premium = `100 × (market_rate / official_rate − 1)`; USD obtainable per 1,000 local units = `1000 / rate`, before fees, taxes or eligibility restrictions unless otherwise stated. A ratio of two annual averages is **not** the average of daily premiums; a ratio of December averages is not an annual premium. Neither is a bid–ask spread. Where only period averages are available, matching means common reported reference period, not guaranteed synchronized quote side. No annual premium is formed by comparing a spot quote to a shipped annual average.

Nigeria: official/interbank references, CBN allocation windows, I&E (market-based autonomous bank/interbank window from April 2017), NAFEX (fixing/reference associated with the I&E market), and NAFEM (post-reform formal market name) are related but not identical. Licensed BDC retail rates and unauthorized/informal street cash quotes are distinct. A BDC premium is evidence of segmentation, not automatically a black-market premium. Argentina: wholesale A3500/reference USD, bank retail cash/account USD, informal cash blue, MEP (local USD securities settlement), and CCL (external USD settlement) are distinct. A taxed savings-dollar purchase is not an independent FX market. Restrictions also affect who may access the securities routes, even where they are legal.

Tier C = uncertain as a general user-facing conversion. A remains appropriate for a source's authoritative nominal rate in an explicitly restricted-rate display, if such a display is separate. No evidence here warrants D or E for the annual official series itself. Do not lower CPI tiers based on FX evidence.

## 3. Source inventory — Nigeria and common benchmark

Rights are conservative operational recommendations, not legal determinations. Quotations are short evidence locators, not a licence to redistribute reports or data feeds. All accessed 2026-12-08.

| Key | Bibliographic reference and locator | Access, provenance, rights | URL |
|---|---|---|---|
| WDI | World Bank. World Development Indicators, `PA.NUS.FCRF`, Official exchange rate (LCU per US$, period average), metadata. | HTML opened. IMF International Financial Statistics upstream. Annual simple average of daily rates. World Bank CC BY 4.0 data terms subject to exceptions/third-party rights; existing ChronoFX source. | https://databank.worldbank.org/metadataglossary/world-development-indicators/series/PA.NUS.FCRF ; https://datacatalog.worldbank.org/public-licenses#cc-by |
| NG-W | DataNigeria. Exchange rate indicator, WDI v3 (displayed update 2 Nov 2026). | HTML opened; rounded values, shared WDI inputs, check only. | https://datanigeria.ng/indicator/exchange-rate |
| PWT-N | Feenstra et al., Penn World Table, exchange rates (national currency/USD), distributed by FRED, `XRNCUSNGA618NRUG`. | Data page opened; shared official inputs likely, not independent; check only, exact vintage/rights to confirm before reuse. | https://fred.stlouisfed.org/data/XRNCUSNGA618NRUG |
| N19-C | Central Bank of Nigeria (CBN). (2019 reporting year, PDF hosted 2020). *2019 Annual Report*, table 63, printed p.334, PDF p.390. | Image-checked. Filename says FINAL but page bears draft watermark. Rights not verified; check only pending authentication. | https://www.cbn.gov.ng/Out/2020/RSD/CBN%202019%20ANNUAL%20REPORT-FINAL.pdf#page=390 |
| N20-C | CBN. (2020 reporting year, PDF hosted 2023). *2020 Annual Report*, printed pp.174–175, PDF pp.182–183. | p.174 image-checked, p.175 text only (render failed). Marked internal consumption on cover; check only, do not redistribute. | https://www.cbn.gov.ng/Out/2023/RSD/2020%20CBN%20ANNUAL%20REPORT....pdf#page=182 |
| N17-I | IMF. (2017, March). *Nigeria: 2017 Article IV Consultation*, Country Report 17/80, printed pp.6–7 / PDF pp.11–12; associated press release 17/105, March 30. | Report text-checked, render unsuccessful; release opened. IMF noncommercial data use with attribution, third-party exceptions. | https://www.imf.org/-/media/files/publications/cr/2017/cr1780.pdf#page=12 ; https://www.imf.org/en/news/articles/2017/03/30/pr17105-nigeria-imf-executive-board-concludes-2017-article-iv-consultation |
| N18-I | IMF. (2018). *Nigeria: 2018 Article IV Consultation*, CR18/63, PDF p.11 (printed p.6 inferred, verify). | Text-checked, image unavailable. IMF terms. | https://www.imf.org/-/media/files/publications/cr/2018/cr1863.pdf#page=11 |
| N19-I | IMF. (2019). *Nigeria: 2019 Article IV Consultation*, CR19/92, printed p.7 / PDF p.12, exchange-rate discussion and chart. | Image-checked. IMF terms. | https://www.imf.org/-/media/files/publications/cr/2019/1ngaea2019001.pdf#page=12 |
| N21-I | IMF. (2021, February). *Nigeria: 2020 Article IV Consultation*, CR21/33, printed p.8 / PDF p.12. | Image-checked; CBN, Haver, IMF chart inputs. IMF terms. | https://www.imf.org/-/media/files/publications/cr/2021/english/1ngaea2021001.pdf#page=12 |
| N22-I | IMF. (2022, February). *Nigeria: 2021 Article IV Consultation*, CR22/33, PDF p.11 (text viewer P10; printed pagination not verified); further exchange-rate discussion. | Text-checked; chart render unavailable. IMF terms. | https://www.imf.org/-/media/files/publications/cr/2022/english/1ngaea2022001.pdf#page=10 |
| N23-I | IMF. (2023). *Nigeria: 2022 Article IV Consultation*, CR23/93, printed p.50 / PDF p.54, multiple rates table as at Oct. 22, 2022. | Image-checked. IMF terms. | https://www.imf.org/-/media/files/publications/cr/2023/english/1ngaea2023001.pdf#page=54 |
| N23-W | World Bank. (2023, June). *Nigeria Development Update: Seizing the Opportunity*, printed p.xii / PDF p.13 and fig.1.20 printed p.14 / PDF p.31. | Image-checked; CBN and Nairametrics inputs in chart. Report permits noncommercial reproduction with full attribution; upstream market-data rights not automatically included. | https://documents1.worldbank.org/curated/en/099062623065078024/pdf/P17990608d087c05f0868f041fca331108b.pdf#page=13 ; same PDF #page=31 |
| N23-C | CBN, Financial Markets Department. (2023 reporting year, PDF hosted 2024). *2023 Annual Activity Report*, printed pp.14,25 / PDF pp.24,35. | Image-checked; rights not verified, check only. | https://www.cbn.gov.ng/out/2024/fmd/2023%20fmd%20annual%20activity%20report%20.pdf#page=35 ; same PDF #page=24 |
| N-CBN | CBN. Foreign exchange management, historical overview. | HTML opened; official institutional history, rights not verified. | https://www.cbn.gov.ng/intops/FXManagement.html |
| N-FMDQ | FMDQ. FAQ, tracking activity in I&E window; market benchmarks. | FAQ opened; benchmark/data subscriptions require terms check, no historical file acquired. | https://fmdqgroup.com/faqs/how-can-i-track-the-activity-in-this-window/ ; https://fmdqgroup.com/exchange/market-data/benchmarks/ |
| N23-P | Nairametrics. (2023, December 29). *NAFEM exchange rate ends 2023 at N907.11…*. | HTML opened; reports FMDQ close and parallel cash quotation. Copyrighted journalism, check only. | https://nairametrics.com/2023/12/29/nafem-exchange-rate-ends-2023-at-n907-11-26-8-depreciation-since-unification/ |

IMF rights: https://www.imf.org/en/About/copyright-and-terms (opened). Noncommercial use of IMF data with attribution is compatible in principle with spec D11; identify transformations and do not assume IMF owns external inputs. CBN publicly accessible PDF ≠ open licence. Use IMF and World Bank narrative citations as the primary basis for grade changes, rather than republishing draft/internal CBN tables. Confirm exact licence conditions at integration.

## 4. Nigeria — native-unit evidence

### 4.1 Official and alternative annual benchmarks

All observations NGN/USD; exact table cells from N19-C unless indicated. Table heading locator: “Exchange Rate Movements (Naira per US Dollar)” (table 63, p.334 / PDF390). Annual values as printed, not newly calculated means. Quote-side, venue sample, holidays and intra-month weights not specified by the table. Proposed tier for retained official rate C throughout; candidate alternative rates check-only, not production tiers. Bands below describe the **ratio of annual BDC and interbank averages**, not a national informal cash annual premium. Full-year monthly BDC observations are present for 2016–19; 2020 report states annual averages, but the publication status is unresolved.

| Year | CBN interbank annual avg | CBN BDC annual avg | CBN I&E avg | Derived BDC premium | Band for BDC proxy only | Source/locator |
|---|---:|---:|---:|---:|---|---|
| 2016 | 253.49 | 372.86 | — | 47.09% | 25–50% | N19-C, 2016 annual average row |
| 2017 | 305.79 | 395.42 | 366.59 (Apr–Dec) | 29.31% | 25–50% | N19-C, 2017 annual average row; do not compare partial I&E with full-year official |
| 2018 | 306.08 | 361.52 | 362.06 | 18.11% | 10–25% | N19-C, 2018 annual average row |
| 2019 | 306.92 | 359.53 | 361.92 | 17.14% | 10–25% | N19-C, 2019 annual average row |
| 2020 | 358.81 | 433.70 | 382.18 | 20.87% | 10–25% (provisional) | N20-C, p.174/175; I&E text only |

Same-period I&E/interbank ratios: 2018 +18.29%, 2019 +17.92%, 2020 +6.51% (derived; last provisional). I&E is an eligible formal market alternative, not universal access. In 2017 April–December I&E average has only nine months of operation. An annual I&E replacement for 2017 would silently ignore January–March. Even in 2018–19, a transaction-share figure does not establish daily weightings or permission for every payer. No 2021–23 BDC annual series acquired, and 2021 regulatory change interrupts interpretation of BDC quotes.

### 4.2 Dated controls, market scope and premium evidence

| Period supported | Official / comparator, NGN per USD unless percentage only | Market basis and eligibility | Source / exact locator or brief excerpt |
|---|---|---|---|
| Jan–May 2016; June transition; Jul–Dec 2016 | Interbank Jan–May 197.00; June avg 231.76; Jul avg 294.57; Dec avg 305.22. | Official peg then managed interbank; restrictions on access, backlog, import eligibility persisted after June liberalization. BDC retail operated at a materially different rate. | N19-C table 63 monthly cells; N17-I p.6–7 reports post-liberalization premium: “the parallel-interbank exchange rate premium has averaged about 50 percent”. Not a calendar-year average. |
| Feb 2017 | Interbank 305.31; BDC 494.70; +62.03% derived. | Same CBN month, licensed BDC vs interbank; quote sides not given. | N19-C table 63, February 2017 row. IMF N18-I independently describes an approximately 60% peak in Feb. |
| Apr–Dec 2017 | Official around 305; late-year market premium about 20%. | I&E introduced April 2017 to facilitate autonomous inflows and eligible investor/exporter transactions; separate official allocations persist. | N18-I PDF11: market premium around 20% vs official, down from 60% Feb; CBN N-CBN chronology. |
| 2018; early 2019 | Official 305; I&E 360–365; +18.0–19.7% indicative against 305. | I&E dominant transaction window; official petroleum imports and limited bank quantities; BDC/invisibles and retail SMIS separately priced, not universally eligible. | N19-I p.7/PDF12: “This window represents 70-80 percent of the transactions and stayed relatively stable at around N/$360-365.” |
| Calendar 2019 | Official ~306; I&E and Lagos parallel around 360, qualitative graph; annual CBN table above. | Official, I&E and cash still distinct. | N21-I p.8/PDF12 graph covering 2019–20 (CBN/Haver/IMF); N19-C annual cells. |
| 2020 Jan–Mar; Apr–Dec | Official interbank Jan/Feb 306.96, March 326.63, April 361, Aug–Dec 381 monthly avg; parallel premiums 13–31% from April through report's late-2020 observation period. | FX shortages; low I&E turnover, official reference adjustments March/August, import access restrictions. | N20-C p.174 monthly cells; N21-I p.8/PDF12: “premiums relative to the official exchange rate have ranged between 13-31 percent since April.” |
| 2021, especially July onward | IMF describes roughly 30% divergence later in year (not annual average; exact point values not transcribed). | NAFEX/I&E became official reference in 2021; BDC supply discontinued July, no proof universal access before or after. | N22-I PDF11: “have stayed elevated and widened further following the authorities’ decision to discontinue FX supply to the BDCs in July 2021.” N23-W footnote 5 confirms benchmark adoption in 2021; N23-I p.50 specifies July 30 for suspension. |
| Jan–Dec 2022; October 22 snapshot | Jan parallel premium 37% reported; October 22 I&E sale 440, retail SMIS 440–555, SMEs 442, invisibles 442. | Wholesale SMIS suspended; retail SMIS for specified production/supply, SME equipment, and invisibles for school/medical/travel. October table is formal windows, **not** a matched blue/street quote. | N23-I p.50/PDF54 exact table cells; N23-W fig.1.20 (monthly chart) and summary. Monthly chart shows sustained gap, no precise annual band transcribed. |
| Jan–June 13, 2023 | May NAFEX 465; parallel 763; stated premium 63%, derived 64.09%. | Pre-unification reference vs informal market; published same-month figures, daily date/side uncertain. | N23-W p.xii/PDF13: “the parallel market–NAFEX premium was 63 percent”; underlying quoted values above. |
| June 14, 2023 onward | Formal windows unified; December 29 FMDQ close 907.11, parallel quote 1,215; +33.94% indicative. | Reform allowed willing-buyer/willing-seller pricing in I&E, not proof that all demand could clear. Parallel cash remained distinct. December close vs parallel quote is same date, but time and side unconfirmed. | N23-C p.25/PDF35; N-CBN; N23-P Dec29 article, exact reported numbers. |

**Control dates:** treat 2016 as full-year affected, with regime change in June (not a new currency); 2017–22 as full-year affected; 2023 as definitely segmented through June 13 and post-reform non-universal representativeness evidenced by the year-end gap. Do not label the entire latter half of 2023 as unchanged legal controls. Exact date of the 2021 adoption of the reference and the later lifting of individual 2023 import restrictions still need original circulars; no unsupported exact day supplied for these. No annual numerical informal cash premium band is established for 2016–23; annual BDC proxy bands above are a different category. For 2020 IMF 13–31% is the stated April-onward range only; for 2022 the monthly chart supports persistence but not a precise digitized average; for 2023 the large structural break makes a single band especially misleading.

### 4.3 Matched quantitative examples

**February 2017 (same month, official interbank and regulated BDC):** 305.31 vs 494.70. Derived premium = `100*(494.70/305.31-1)` = 62.03%. NGN 1,000 at interbank reference = USD 3.275; at BDC = USD 2.021; change −USD 1.254 (−38.28%). CBN table 63; rounded, quote-side/fees unknown. IMF's reported ~60% parallel peak is a corroboration of divergence, not proof BDC and street rates were identical.

**May 2023 (same reported month, NAFEX and informal cash):** 465 vs 763. Derived premium = 64.09%; 1,000 NGN = USD 2.151 vs USD 1.311, change −USD 0.840 (−39.06%). World Bank's stated 63% differs by 1.09 percentage points; preserve both the reported and recomputed value, do not silently fix the source. The timing/rounding basis may differ; request original observations. This is a matched-period indicative illustration, not a two-way executable quote.

**December 29, 2023 (post-unification):** 907.11 vs 1,215 implies 33.94%; NGN 1,000 = USD 1.102 vs 0.823, change −0.279. N23-P supplies both on the same date; official close vs cash quote, exact side and time not stated. Use for persistence check, not annual estimate.

## 5. Source inventory — Argentina

| Key | Bibliographic reference and locator | Access and rights | URL |
|---|---|---|---|
| A19-B1 | Banco Central de la República Argentina (BCRA). (2019, September 1). *Medidas para proteger la estabilidad cambiaria y al ahorrista*, Communication A 6770. | Official notice opened; legal instrument and site rights to confirm separately; use short citations, not bulk republication. | https://www.bcra.gob.ar/noticias/medidas-para-proteger-la-estabilidad-cambiaria-y-al-ahorrista/ |
| A19-B2 | BCRA. (2019, October 27). *Adecuaciones para proteger la estabilidad cambiaria*, Communication A 6815. | Official notice opened, same rights caveat. | https://www.bcra.gob.ar/noticias/adecuaciones-para-proteger-la-estabilidad-cambiaria/ |
| A20-B | BCRA. (2020, September 15). *Medidas que garantizan divisas para la recuperación económica*. | Official notice opened, same rights caveat. | https://www.bcra.gob.ar/noticias/medidas-que-garantizan-divisas-para-la-recuperacion-economica/ |
| A22-I | IMF. (2022, March). *Argentina: Staff Report for the 2022 Article IV Consultation and Request for an Extended Arrangement under the Extended Fund Facility*, CR22/92, printed p.10 / PDF p.15. | Image-checked. IMF terms as above. | https://www.imf.org/-/media/files/publications/cr/2022/english/1argea2022001.pdf#page=15 |
| A24-E | Fundación ECOSUR / Bolsa de Comercio de Córdoba. (2025). *Balance de la Economía Argentina 2024–2025*, Cuadro IV.2, printed A.33 / PDF160. | Image-checked; table cites BCRA and ámbito.com, not independent underlying inputs. Rights not verified; check only. | https://www.bolsacba.com.ar/asset/img/uploads/1751381031379_Balance%20de%20la%20Econom%C3%ADa%20Argentina%202024%20-%202025.pdf#page=160 |
| A19-T | TN. (2019, December 30, 09:43). *Dólar hoy: cuánto cotizan el blue y el oficial el lunes 30 de diciembre*. | HTML opened; contemporaneous retail market reporting, copyright, check only. | https://tn.com.ar/economia/dolar-hoy-cuanto-cotizan-el-blue-y-el-oficial-el-lunes-30-de-diciembre_1022120/ |
| A19-A | Ámbito. (2019, December 30). *Ahora, el billete trepó casi 94% a $78,50 en el año*. | HTML opened, market report, copyright, check only. Underlying dealers may overlap with TN. | https://www.ambito.com/finanzas/dolar-blue/ahora-el-billete-trepo-casi-94-7850-el-ano-n5073879/amp |
| A-BCRA | BCRA. *Tipo de cambio de referencia – Comunicación A 3500 (TCNPM)*; *Cierre de cotizaciones*. | A3500 landing opened, underlying XLS not acquired; retail page is acquisition path. Open data availability does not by itself confer redistribution rights. | https://www.bcra.gob.ar/tipo-cambio-referencia-comunicacion-a-3500-tcnpm/ ; https://www.bcra.gob.ar/cierre-de-cotizaciones/ |
| A-OPEN | BCRA. (2016). *Datos abiertos en el sitio web del BCRA*. | HTML opened; open-format initiative, not a verified blanket licence. | https://www.bcra.gob.ar/noticias/datos-abiertos-en-el-sitio-web-del-bcra/ |
| PWT-A | Penn World Table / FRED, `XRNCUSARA618NRUG`, exchange rate, national currency/USD. | Series opened; check only; official inputs likely shared with WDI. | https://fred.stlouisfed.org/series/XRNCUSARA618NRUG |
| A-DC | Dólar Claro. Sources and historical chart. | Sources page opened; cites ArgentinaDatos archive; chart advertises CC BY 4.0, upstream rights and exact file not checked. Candidate only. | https://dolarclaro.com/en/fuentes/ ; https://dolarclaro.com/historico/ |
| A-AL | Almanac. `ambito.cambiario.dolar-paralelo`. | Dataset description opened; historical coverage includes Ámbito and ArgentinaDatos, carry-forwards on nonbusiness days and reported side anomalies. Upstream rights not established; candidate only. | https://almanac.ar/datasets/ambito.cambiario.dolar-paralelo |

## 6. Argentina — native-unit evidence

### 6.1 Controlled intervals and eligibility

| Date / period | Rule, quote or observation | Market interpretation | Evidence |
|---|---|---|---|
| Jan–Aug 2019 | Not classified as controlled by this commission; September rule not retroactive. | Market fluctuations alone do not demonstrate restricted convertibility. | A19-B1 starting date; no claim that every pre-September transaction was unrestricted. |
| September 1, 2019 announcement; September–October 27 | A6770 set resident individual FX purchases for asset formation at USD 10,000/month; purchases above USD 1,000 via account debit; nonresident limit USD 1,000. Export surrender obligations and corporate approval requirements introduced. | Imports and maturing debts initially treated differently from corporate external asset purchases, prepayments and dividends. Wholesale official and retail official are not the same rate. | A19-B1, official notice, no pages. Original regulation/gazette to archive. |
| October 28–December 2019 | A6815 reduced individual monthly limit to USD 200 account debit and USD 100 cash, noncumulative. | Regulated savings access sharply reduced; blue outside formal market. | A19-B2: “Para las compras en efectivo, el monto será de 100 USD.” |
| Late December 2019 | 30% tax on relevant official dollar purchases; December 30 retail reference 63, taxed savings 81.90. | Tax-inclusive retail purchase cost differs from wholesale and informal market rates; not all transactions taxed equally. | A19-T date-specific reporting; tax statute acquisition below. |
| Jan–Dec 2020 | $200 monthly limit continued. September 15 measures included 35% tax prepayment, card FX spending from Sept.1 counting against quota, additional restrictions on nonresident securities transactions and large corporate FX debt payments. | Recoverable tax prepayment differs from permanent tax; debt refinancing measures apply to specified obligations, not all importers. MEP/CCL are legal securities routes, with eligibility/holding and settlement restrictions, not unrestricted USD banknote purchase. | A20-B: “mantener el cupo de 200 dólares mensuales vigente”. IMF A22-I discusses 2020–21 gaps. |
| Jan–Dec 2021 | Restrictions persisted; market gaps varied significantly. Various gaps reached 100–110% before November 2021 elections; later fell, approximately 85% by early 2022 (outside 2021). | IMF discusses official vs parallel/financial rates; different measures must remain separate. | A22-I p.10/PDF15: “The various exchange rate gaps have fluctuated significantly over the course of 2020-21”. December market levels corroborate persistence (A24-E). |

Exact commencement convention: mark 2019 from September 1 announcement (September 2 is first subsequent business day), with October 28 tightening; preserve the pre-control months as distinct. The app only has annual grades, so partial-year exposure warrants C for 2019 with explicit note, not a retroactive characterization of the entire year. For 2020–21 grade C full-year. The exact day-by-day amendments to securities holding periods and eligibility have not been reconstructed; do not present MEP or CCL as freely accessible to everyone. Obtain CNV and BCRA notices before any detailed legal timeline is shipped.

### 6.2 Market-rate evidence, common reported period

A24-E, Cuadro IV.2 (printed A.33, PDF160), heading “Tipos de cambio. Promedio diciembre de cada año”. Unit ARS/USD, December average **as described by publisher**. Quote sides, averaging weights, exact daily dates and official wholesale/retail distinction not specified in table. The official figures look wholesale-like but that classification remains to confirm with underlying BCRA series. December 2019 official 59.9 is also close to the year-end A3500 fixing; do not assume a fully reconciled December averaging convention. The comparisons below are period-matched as published, indicative only. They are not annual rates or assured executable cash conversions. Premiums derived from displayed rounded cells; report's whole-percent premiums correspond to these rounded results.

| Period | Official | Blue | MEP | CCL | Blue premium | MEP premium | CCL premium | Source |
|---|---:|---:|---:|---:|---:|---:|---:|---|
| Dec 2019 | 59.9 | 70.2 | 73.4 | 73.4 | 17.20% | 22.54% | 22.54% | A24-E, 2019 column |
| Dec 2020 | 82.6 | 153.1 | 142.7 | 142.7 | 85.35% | 72.76% | 72.76% | A24-E, 2020 column |
| Dec 2021 | 101.9 | 200.5 | 197.9 | 208.1 | 96.76% | 94.21% | 104.22% | A24-E, 2021 column |

MEP/CCL equality in 2019 and 2020 may reflect shared inputs or rounding; no independent verification of either series. Do not derive an annual band from these December values. IMF's 100–110% observation is a particular pre-election period and is not an annual range. The absence of an annual representative series is an explicit unresolved requirement for all three Argentine years, not evidence of zero premium in the remaining months.

### 6.3 Matched quantitative example — retail, December 30, 2019

A19-T reports blue purchase 73.50, sale 78.50 (“78,50 pesos para la venta”), retail official 63 (sale basis inferred from savings-dollar calculation), MEP 72.32 and CCL about 74. Use the blue **sale** side for comparison to a customer buying dollars; the 73.50 dealer purchase side is not comparable. The dated source reports the two retail quotes together; exact underlying dealer time and bank composition are unspecified.

| Measure | ARS per USD | USD per ARS 1,000 | Difference vs untaxed official |
|---|---:|---:|---:|
| Retail official, before tax | 63.00 | 15.873 | — |
| Blue cash, dealer sale | 78.50 | 12.739 | −3.134 USD (−19.75%) |
| Taxed official savings, eligible customer | 81.90 | 12.210 | −3.663 USD |

Derived blue premium = `100*(78.50/63−1)` = **24.60%**. Compared with the taxed savings cost, the same blue quote is 4.15% lower, illustrating why the tax and quote basis must be disclosed. Not a recommendation to use informal markets; these are historical indicative comparisons. No fees included. A19-A independently reports the same blue sale quote and 24.6% premium that day, although dealer inputs may overlap. Its CCL quote differs from TN's approximate quote, which is consistent with timing or instrument choice; do not average the sources together. The December 2019 average 70.2 in A24-E is not the December 30 closing quote.

## 7. Comparison with ChronoFX — all 11 country-year dispositions

All values in local units per USD; **proposed numeric change = 0%** in each row, deliberately preserving supplied official annual benchmark. This is a proposal, not a validation of every decimal of the underlying dataset. Proposed notes are ready for review; source keys refer to exact locators above. “Affected interval” distinguishes statutory changes from demonstrated persistent market divergence. No premium band in the notes is an annual informal market band. Where a representative BDC annual proxy exists it is recorded in §4.1 but not treated as the informal premium in app metadata.

| Currency/year | Shipped value / tier | Proposed value / tier | Affected interval | Proposed user-facing note | Evidence |
|---|---:|---:|---|---|---|
| NGN 2016 | 253.492 / A | 253.492 / C | Jan–Dec; June regime change | Official annual rate; FX rationing and parallel-market premium, including after June liberalization. | N17-I, N19-C |
| NGN 2017 | 305.79 / A | 305.79 / C | Jan–Dec; I&E from April | Official interbank rate; separate I&E window and materially dearer parallel/BDC dollars. | N18-I, N19-C |
| NGN 2018 | 306.084 / A | 306.084 / C | Jan–Dec | Official rate differed from I&E and cash market; dominant I&E window around 360–365 NGN/USD. | N19-I, N19-C |
| NGN 2019 | 306.921 / A | 306.921 / C | Jan–Dec | Official benchmark below I&E and parallel rates; restricted access. | N19-C, N21-I |
| NGN 2020 | 358.811 / A | 358.811 / C | Jan–Dec; adjustments March/August | Official rate under FX shortages; IMF reports 13–31% parallel premiums from April in its observation period. | N21-I, N20-C |
| NGN 2021 | 401.152 / A | 401.152 / C | Jan–Dec; BDC supply ended July | Official benchmark changed to I&E/NAFEX reference; rationing and parallel divergence continued. | N22-I, N23-I, N23-W |
| NGN 2022 | 425.979 / A | 425.979 / C | Jan–Dec | Official/I&E reference amid multiple allocation windows and a sustained parallel-market premium. | N23-I, N23-W |
| NGN 2023 | 645.194 / A | 645.194 / C | Jan–June 13 multiple windows; June 14 reform, renewed/persistent gap evidenced later | Annual official benchmark spans June FX-market unification; parallel dollars still traded at different rates after reform. | N23-W, N23-C, N23-P |
| ARS 2019 | 48.1479 / A | 48.1479 / C | September–December only | Annual official rate includes months after September FX controls and October purchase-limit tightening; blue/financial rates differed. | A19-B1, A19-B2, A19-T |
| ARS 2020 | 70.5392 / A | 70.5392 / C | Jan–Dec | Official rate with FX purchase quotas and other restrictions; blue, MEP and CCL differed materially. | A20-B, A22-I, A24-E |
| ARS 2021 | 94.9907 / A | 94.9907 / C | Jan–Dec | Official rate under ongoing FX restrictions; informal and securities-based rates substantially higher. | A22-I, A24-E |

## 8. Cross-checks and discrepancies

### 8.1 Official benchmark identity

WDI metadata for `PA.NUS.FCRF`: annual simple average of daily official or legally sanctioned exchange rates. Source IMF IFS. A legally sanctioned reference need not be a transaction-weighted market-clearing rate. Do not relabel these annual data as retail cash. The baseline is consistent with WDI on the evidence below, but direct API retrieval was unsuccessful; exact source vintage and current app segments are not independently pinned.

| Year | NGN shipped | DataNigeria WDI display (2 dp) | PWT/FRED (rounded to 6 dp) | CBN interbank annual (where acquired) |
|---|---:|---:|---:|---:|
| 2016 | 253.492 | 253.49 | 253.492000 | 253.49 |
| 2017 | 305.79 | 305.79 | 305.790109 | 305.79 |
| 2018 | 306.084 | 306.08 | 306.083688 | 306.08 |
| 2019 | 306.921 | 306.92 | 306.920951 | 306.92 |
| 2020 | 358.811 | 358.81 | 358.810797 | 358.81 |
| 2021 | 401.152 | 401.15 | 401.152029 | — |
| 2022 | 425.979 | 425.98 | 425.979158 | — |
| 2023 | 645.194 | 645.19 | 625.162676 | — |

CBN interbank values through 2020 differ by at most about 0.002% from supplied values (rounding). PWT/FRED agrees within displayed precision through 2022 but 2023 is **3.10% lower** than shipped. CBN FMD's 2023 report p.14 / PDF24 supplies 646.37 for 2023 (0.18% higher than shipped) and 418.79 for 2022 (1.69% lower). These are a different report/benchmark and cannot establish that WDI is wrong. Verify day coverage, quote definition, weight and vintage. In that report December 2023 narrative 892.37 vs chart 890.81 also needs reconciliation. Do not replace 645.194 on this evidence.

| Year | ARS shipped | PWT/FRED value (5 dp) | Difference (approx.) |
|---|---:|---:|---:|
| 2019 | 48.1479 | 48.14789 | −0.000021% |
| 2020 | 70.5392 | 70.53917 | −0.000043% |
| 2021 | 94.9907 | 94.99074 | +0.000042% |

PWT/FRED `XRNCUSARA618NRUG` and WDI likely share official inputs; agreement is a numeric consistency check, not an independent survey of markets. World Bank DataBank Latin America table search also returned matching rounded values, but the row was not visible in the opened long page: https://databank.worldbank.org/Latam-Macroeconomics/id/a41a9271 (lead, not exact API verification).

### 8.2 Independent checks and shared inputs

- Nigeria: CBN official vs IMF independently authored assessment of restricted access; IMF charts may use CBN/Haver underlying quotes. February 2017 CBN 62.03% BDC premium vs IMF ~60% parallel peak: good order-of-magnitude corroboration, not identical market or quote side. World Bank's N23-W figures partly sourced from Nairametrics; its agreement with that publisher is not independent. N20-C reports 20.9% annual BDC/interbank premium, matching recomputation (20.87%); its discussion of BDC/I&E gives about 13%, whereas displayed numbers give 13.48%; 2019 BDC/I&E ratio is −0.66%, not positive. Check authentic final report and denominator convention. Its 2020 I&E figure is text-only, not independently image-verified.
- Argentina: BCRA restrictions are primary legal evidence independent of informal quote collection. IMF narrative is independent interpretation but may use the same financial-market feeds. A24-E underlying BCRA/Ámbito and contemporaneous Ámbito must not count as independent quote surveys. TN and Ámbito coincide on December 30 blue sale and premium; collection independence is unknown. The December 2021 CCL premium of 104.22% is compatible with IMF's roughly 100–110% pre-election gaps, but dates and market mix differ, so this is a plausibility check only.
- **No independent transaction-level annual parallel-rate verification** is claimed for either economy. The control/regrade conclusion is stronger than the numerical annual-market-series conclusion.

## 9. Integration recommendation / proposed handoff

Use `scripts/data/curation.ts` → `EXCHANGE_CONTROLS` (actual helper signature and existing overlaps to be checked against current `main`). Preserve source IDs and values in the annual FX pipeline. The following is a review-ready logical entry list, not TypeScript asserted to match the repository schema. Split ranges where the evidence or note changes; retain year-level flags for partial years and explicit dates in note. Each cited locator above includes a source URL; use separate exact source citations where the helper supports only one quotation per entry. Do not insert paraphrases into the `cite.quote` field. Quotes below are locators already given, not new observations.

| Proposed entry (inclusive years) | Tier | Primary evidence for citation checker | Integration instruction |
|---|---|---|---|
| NGN 2016 | C | N17-I, parallel-interbank premium excerpt §4.2; verify printed PDF page and beginning-of-year coverage against CBN table | Full year grade; note June change. |
| NGN 2017 | C | N18-I, market-premium discussion PDF11; acquire exact quote from image before commit | Grade full year; note April I&E. |
| NGN 2018 | C | N19-I p.7 excerpt §4.2 | Directly supports multiwindow comparison. |
| NGN 2019 | C | N21-I chart plus N19-C table; exact narrative quote spanning 2019 needed if checker rejects chart heading | Grade supported; authenticate CBN PDF. |
| NGN 2020 | C | N21-I p.8 premium excerpt §4.2 | Include April-onward qualification. |
| NGN 2021 | C | N22-I July BDC excerpt §4.2; N23-I p.50 for suspension date | Note changed reference. |
| NGN 2022 | C | N23-I p.50 table; N23-W fig.1.20, exact chart label/narrative quote to extract for checker | Do not treat retail SMIS maximum as informal market quote. |
| NGN 2023 | C | N23-W p.xii excerpt §4.2 and N23-C reform date, N23-P post-reform comparison | Do not imply unchanged controls after June. |
| ARS 2019 | C | A19-B2 cash cap excerpt §6.1 plus A19-T dated quote §6.3; A19-B1 for September | Partial year note. |
| ARS 2020–2021 | C | A22-I p.10 excerpt §6.1 covering both years; A20-B cap excerpt | Separate notes by year if required. |

For entries without an exact machine-checkable sentence spanning the full interval, the cited numerical chart/table and the explicit notes are research support, not a claim that `pnpm data:citations` already passes. Claude Code should obtain the specific missing quotes and validate actual ranges before integration. Do not mark task done based solely on this report. No blanket global rule or extension to other R-004 economies proposed.

Suggested tests (same-year USD conversions, no CPI): for each of the eleven years, `amount=1000`, `from=NGN/ARS`, `to=USD`, both periods equal to the row year; expected `1000 / shipped_rate`, tier C, and the relevant note. Test 2015/2024 Nigeria and 2018/2022 Argentina unchanged relative to pre-integration snapshot (not necessarily A; other commissions may affect them). Verify reverse conversion is reciprocal under the same official annual benchmark. Run `pnpm data:citations` and `pnpm data:validate`, plus applicable golden tests and regenerate derived coverage/summary. Check no existing lower tier is accidentally raised to C. Numeric output should be identical for fixed method; an automatic method that selects based on grade may change its path, so test it separately. Record a dated M0 data-source pass and link the investigation; no code edits made here.

### Alternative annual series: acquisition and calculation design, not a replacement

A replacement would need to specify whose transaction it represents. For Nigeria a candidate series is I&E/NAFEX formal market from April 2017 and its documented successor, with a separate BDC or informal cash series. For Argentina collect wholesale A3500 and retail bank **sell**, separate blue **sell**, MEP local USD, CCL external USD, not blended. Preserve original precision, local time/date, quote side, source and market, eligible transactions, delivery method, turnover, quote status, holidays and regime tags. Do not impute missing days or treat a weekend carry-forward as an independent observation. For each annual series use the provider's documented daily frequency and official averaging convention, report expected trading dates, observed/missing count, maximum consecutive gaps, and the exact weights. Proposed default for a fully covered daily benchmark: arithmetic `sum(r_d)/n` over all expected business-day observations (equal weights), with comparability to WDI daily calendar convention separately checked. A turnover-weighted alternative `sum(r_d*v_d)/sum(v_d)` requires eligible actual traded dollar volumes and must be labelled differently. Report matched-date premium `100*(m_d/o_d−1)` on the intersection of the two calendars, monthly coverage and quantiles/range of monthly premiums; separately label `100*(mean(m)/mean(o)−1)` for common full-year observations. If coverage is materially incomplete or regime/settlement not compatible, leave annual rate missing rather than extrapolate. A complete calendar alone does not establish representative accessibility.

For securities-based Argentine quotes, use the same bond at the same time and same settlement term, matching nominal face amounts and local/foreign delivery leg: `ARS price per face unit / USD price per same face unit`; MEP local USD instrument variant vs CCL offshore USD instrument variant. Document commissions, settlement delay/parking and investor eligibility. AL30/GD30 variants are potential later instruments, not valid before issuance; identify actual pre-2020 instruments. Do not use exchange-rate estimates assembled from different bonds or times without explicitly grading the resulting basis risk. No proposed annual substitute has verified observation-level coverage, weights, or shipping permission at present.

## 10. Gaps, unverified leads and precise acquisition requests

| Scope / blocker | Action and acquisition location | Intended result |
|---|---|---|
| All 11 official WDI observations; direct API failed | **Download (manual step):** https://api.worldbank.org/v2/country/NGA/indicator/PA.NUS.FCRF?date=2016:2023&format=json → `.cache/sources/r004-wdi-nga.json`; https://api.worldbank.org/v2/country/ARG/indicator/PA.NUS.FCRF?date=2019:2021&format=json → `r004-wdi-arg.json`. Capture retrieval date, revision vintage and exact decimals; inspect `static/data/core/history.json` at named commit. | Resolve source and exact decimal identity, NGN2023 PWT discrepancy. |
| NGN 2016–19, CBN draft watermark | **Download (manual step):** obtain authenticated final CBN 2019 report/table 63 from CBN Research Department, URL N19-C, save `.cache/sources/r004-cbn-2019-final.pdf`. Request daily interbank and BDC series, rate side, branch/geography, trading-day counts, annual mean convention and permission for public noncommercial redistribution. 2016 annual report search returned matching pair but original not opened; not counted as evidence. | Validate candidate annual BDC and I&E means. |
| NGN 2020 internal-consumption label | Obtain public final report/table and 2020 I&E daily observations via CBN (N20-C), not the internal-marked file for public redistribution. Request explanation of premium differences in discussion. | Confirm 358.81/433.70/382.18 and source rights. |
| NGN 2016–23 informal cash | Request daily Lagos (and any other documented geography) cash buy/sell archive from CBN, Haver or provider named in IMF/WB charts; ask Nairametrics for underlying monthly observations of N23-W fig.1.20, date/time/side, quote collection and republication rights. | Full-year parallel market bands, reconcile 63 vs 64.09%; no nationwide assumption. |
| NGN April 2017 original I&E notice | CBN circular FMD/DIR/CIR/GEN/08/007, April 21, 2017; unverified original compilation lead https://www.cbn.gov.ng/out/2020/fmd/cbn%20rule%20book%20volume%202.pdf#page=283 . Obtain signed instrument, effective trading date, eligible parties. | Exact operational start and terms. |
| NGN 2017–23 formal market | FMDQ data desk, N-FMDQ FAQ/benchmark page: request daily I&E opening/closing, NAFEX fixings, daily USD turnover and historical methodology versions, with breaks in 2021 and June 2023; ask for archival redistribution licence. FMDQ FAQ describes distinct opening/closing/fixing publication times; do not conflate them. | Full annual benchmark where complete; explain official reference adoption and weighting. |
| NGN 2021–23 legal reforms | Request CBN original 2021 NAFEX reference adoption circular (May reported in secondary leads, exact date unverified), July 2021 BDC supply notice, June 14 2023 operational circular, 2023 lifting of restrictions on 43 import items. IMF CR24/49 retrospective lead https://www.elibrary.imf.org/view/journals/002/2024/049/article-A001-en.xml not relied on here. | Exact scope and dates, especially post-June residual controls. |
| ARS 2019 start, October tightening and taxes | Original A6770 gazette lead https://www.boletinoficial.gob.ar/detalleAviso/primera/5217924/20190901?suplemento=1 ; A6815 gazette lead https://www.boletinoficial.gob.ar/detalleAviso/primera/219919/20191028 ; obtain Law 27.541 (PAIS) and AFIP General Resolution 4815 (35% prepayment), effective dates and scope. These instruments not independently opened here; BCRA notices and dated price reporting used. | Full legal evidence and exact eligibility, tax recoverability. |
| ARS 2020–21 legal detail | Obtain BCRA November 2021 exchange-market report, lead https://www.bcra.gob.ar/archivos/Pdfs/PublicacionesEstadisticas/Informe_Noviembre_2021.pdf#page=15 ; archive all relevant BCRA and CNV resolutions, including securities holding periods and restrictions on simultaneous access to official market. | Precisely date legal MEP/CCL eligibility changes. |
| ARS 2019–21 official daily observations | **Download (manual step):** via A-BCRA A3500 landing, export original XLS as `.cache/sources/r004-bcra-a3500.xls` (retain actual extension if different), plus retail historical bank buy/sell series. Request formula, timestamps, series identifiers, missing day policy and explicit data licence. | Check December means, actual wholesale vs retail, yearly WDI identity. |
| ARS 2019–21 blue/MEP/CCL data | Obtain daily historic source from Ámbito and/or direct BYMA instrument transaction data with delivery variants; use A-DC/A-AL for discovery only; request raw ArgentinaDatos upstream mapping, quote side, market geography, and rights from source owner. | Representative annual premium bands and distinct financial markets. |
| ARS IMF corroboration | Retrospective CR25/003 lead https://www.elibrary.imf.org/view/journals/002/2025/003/article-A001-en.xml ; 2020 External Sector Report chapter lead https://www.elibrary.imf.org/display/book/9781513549019/ch03.xml . Not verified in full here. | Additional dates and period representative evidence; avoid citing search snippets in production. |
| Rights | IMF and WB terms opened, but specific third-party raw quotes not cleared. Obtain written CBN/BCRA/FMDQ/BYMA/Ámbito rights for public static bundling, including derived rates if licence requires. | No redistribution of unlicensed raw datasets. |

### Searches / negative results

Searches covered IMF Article IV reports by economy/year and exchange-rate premium; CBN annual reports, table 63, I&E window circular, FMDQ benchmark history, World Bank Nigeria Development Update, WDI data and metadata, FRED PWT; BCRA A3500 and communications A6770/A6815, September 2020 measures; Argentina blue, MEP, CCL historical data, December averages and contemporaneous December 30 press. Direct WDI API requests failed; authentic unwatermarked CBN 2019 table and public final 2020 report not obtained; some IMF and CBN PDF pages could not render (not falsely called image-checked). No licensed complete daily informal-market data file acquired. The searches do not exhaust all national archives or commercial data vendors.

## 11. Acceptance and review status

| Criterion | Status |
|---|---|
| Separate native-unit evidence tables | Delivered, with sources and market definitions. |
| Eleven dispositions, supported intervals, tier and notes | Delivered as conservative proposals; partial-year dates explicit. |
| Matched examples and premium arithmetic | Delivered for both; quote-side and period limitations explicit. |
| Representative annual bands | BDC proxy bands available for NGN 2016–20, pending authentication/rights; no complete annual informal bands proven for either country. ARS December comparisons only. |
| Annual replacement methodology | No replacement recommended; acquisition and calculation design provided. |
| Original excerpts, locators, rights | Substantial evidence supplied; exact citation-checker quotes and some printed pages remain to acquire; rights for CBN/market feeds unverified. |
| Independent checking | Legal and analytical corroboration obtained, shared numerical inputs disclosed; direct WDI API and live repository commit not verified. |
| Integration | Not performed. Proposed handoff in §9. Research remains untriaged until repository reviewer verifies citations, resolves rights and approves regrade; do not close the broader R-004 task. |

**Final decision:** prioritize the evidence-supported C regrade rather than introduce a spurious annual market rate. In app-facing notes say official benchmark and constrained access, distinguish formal and informal alternatives, and specify the affected fraction of a transition year. The existing official rate is not a claim that local holders could buy dollars at that rate.
