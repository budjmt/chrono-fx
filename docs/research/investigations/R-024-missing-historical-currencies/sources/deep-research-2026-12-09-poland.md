---
task: R-024
source: ChatGPT Deep Research
received: 2026-12-09
prompt: investigations/R-024-missing-historical-currencies/DEEP-RESEARCH-PROMPT-POLAND.md
status: filed
original_sha256: fe9c62ab093b698a518e766f3cfe03d953dfb0c5c308bf8850f80d80217138e2
scope: Polish złoty of 1944–1950
---
# R-024 · Polish złoty of 1944–1950

**Date:** 2026-12-09 | **Baseline:** ChronoFX `844ba8c` | **Disposition:** accept identity and cash succession; conditionally accept dated FX evidence; no implementation changes.

## 1. Decision and baseline

At baseline, PLZ begins in 1950, ends in 1994, and its first FX cell is 4 zł/USD (1950). PLN begins in 1995. The Poland CPI starts in 1924; that is not evidence of any FX or currency identity. The 1944 issue is missing. Add a distinct vintage, provisionally `PLZ_1944` (internal label, not an ISO code). The cash lineage edge into PLZ is exactly 100 old per new. Do not use the non-cash conversion of 100:3 as a lineage ratio. Retain a separate dated FX evidence layer; do not manufacture annual averages or imply convertibility.

Evidence grades: A Official (including official contemporaneous reports of unofficial markets, not necessarily the original rate-setting law); B Secondary; C Uncertain; D Rough; E Order of magnitude. A rate's grade does not establish public access. No D/E estimates are proposed for import.

## 2. Candidate identity sheet

| Field | Candidate | Grade |
|---|---|---|
| Ordinary name | Polish złoty (1944–1950); native złoty polski; alias Lublin złoty / złoty lubelski | A/B |
| Denomination | złoty, 100 groszy; initial note denominations reported as 1, 2, 5, 10, 20, 100, 500 zł | A/B |
| First issuer | PKWN economic and finance department through Central Treasury Office; notes bore NBP name before bank existed | A |
| Later issuer | Narodowy Bank Polski | A |
| Authorisation | 1944-08-24 | A |
| Physical issue | August 1944; exact first circulation day not securely established | B |
| Legal start | 1944-08-31 (promulgation/effective date in ELI) | A |
| Geographic scope | Initially territory controlled by PKWN, centred on Lublin; expanded with liberation; ultimately postwar Poland | A/B |
| Original authority endpoint | 1945-01-15 repeal metadata; NBP decree effective 1945-02-02; Treasury issue formally incorporated 1945-10-08 | A |
| Last ordinary monetary day | 1950-10-29 | A |
| Limited spending ends | 1950-11-05 inclusive | A |
| Statutory cash exchange ends | 1950-11-08 inclusive | A |
| Successor | PLZ effective 1950-10-30 | A |
| Old units per new (cash) | 100 exactly | A |
| Predecessor | No unconditional edge; separate occupation-note, rouble and mark exchanges | A |
| Parallel instruments | Occupation Bank Emisyjny notes, Soviet roubles and German marks in different territories | A |

### 2.1 Initial legal authority and territorial limits

**L1.** [PKWN decree of 24 August 1944 on Treasury notes, Dz.U. 1944 nr 3 poz. 11](https://eli.gov.pl/eli/DU/1944/11/ogl), [original scan](https://eli.gov.pl/api/acts/DU/1944/11/text/O/D19440011.pdf), arts. 1–7. Authorised an initial billion złoty of Treasury notes through the central treasury; prescribed domestic payment validity; temporarily admitted Soviet currency at 1 rouble = 1 zł and 1 chervonets = 10 zł; admitted occupation złoty at nominal parity where already circulating. Retained grosz coins and temporarily kopecks. Art. 7 commences upon promulgation. Actual circulation followed the wartime administration, not all prewar Polish territory. The [Polish Numismatic Encyclopedia](https://encyklopedianumizmatyczna.pl/Banknoty_Narodowego_Banku_Polskiego_%281944%E2%80%931947%29) reports an announcement printed 27 August specifying denominations; first actual Treasury disbursement remains unverified. A reported 26 August first issue date is not sufficiently independently sourced here. Do not equate authorisation, announcement and first circulation.

**L2.** [Decree of 6 January 1945 on deposit and exchange of Bank Emisyjny notes, Dz.U. 1945 nr 1 poz. 2](https://eli.gov.pl/eli/DU/1945/2/ogl), [scan](https://dziennikustaw.gov.pl/D1945001000201.pdf), arts. 1–3, 5–6, 8. Occupation notes (*banknoty krakowskie*) withdrawn 10 January; deposit window 10 January–28 February. Entire holding deposited at once, exchange nominally 1:1 but ordinary eligible adults (18+) limited to 500 zł; specified small enterprises 2,000 zł, other entities according to authorised allocations; military personnel one month's pay. Eligibility depended on residence or registered office in territories already liberated at promulgation where those notes circulated. Art. 5 permits exceptional full exchange. Art. 3(4): “Część kwoty złożonej, która nie uległa wymianie, pozostaje w depozycie.” (Own translation: The deposited amount not exchanged remains on deposit.) The deposit was not equivalent to freely usable cash. Ultimate disposition of residual deposits not established; do not assume full redemption or confiscation.

**L3.** [Decree of 5 February 1945 extending selected January provisions, Dz.U. 1945 nr 5 poz. 18](https://eli.gov.pl/eli/DU/1945/18/ogl), [scan](https://eli.gov.pl/api/acts/DU/1945/18/text/O/D19450018.pdf), arts. 1–4. Territories liberated after 6 January; effective 6 February with retroactive force from 16 January; expiry 28 February. Eligible individuals including individual business proprietors limited to 500 zł. Legal persons generally excluded, with exceptional permissions for certain public/social institutions. Do not conflate January 10 withdrawal, January 16 retrospective applicability, February 6 promulgation and February 28 expiry.

**L4.** [Decree of 13 January 1945 withdrawing Soviet currency, Dz.U. 1945 nr 2 poz. 5](https://eli.gov.pl/api/acts/DU/1945/5/text/O/D19450005.pdf), arts. 1–4, 6. Exchange 15 January–14 February at 1 rouble = 1 zł; Soviet currency ceased legal tender 15 February; eligibility tied to Polish domicile; no equivalent 500 zł cap specified in this decree. No USD cross-rate follows from this local equivalence.

**L5.** [Decree of 5 February 1945 on German marks, Dz.U. 1945 nr 5 poz. 17](https://eli.gov.pl/eli/DU/1945/17/ogl), [text reproduction](https://sip.lex.pl/akty-prawne/dzu-dziennik-ustaw/deponowanie-i-wymiana-marek-niemieckich-na-terenach-rzeczypospolitej-16778574). Separate geographical withdrawal and exchange arrangement: 2 marks per zł; eligible individual ceiling 500 marks. Not universal succession from either the mark or rouble, which persisted elsewhere.

### 2.2 Institutional continuity in 1945

**L6.** [Decree of 15 January 1945 on NBP, Dz.U. 1945 nr 4 poz. 14](https://eli.gov.pl/eli/DU/1945/14/ogl), effective 2 February. The ELI repeal date for L1 is 15 January; that is not a banknote invalidation date.

**L7.** [Decree of 18 September 1945 incorporating Treasury notes into NBP issue, Dz.U. 1945 nr 42 poz. 232](https://eli.gov.pl/eli/DU/1945/232/ogl), [scan](https://eli.gov.pl/api/acts/DU/1945/232/text/O/D19450232.pdf), art. 1, effective 8 October. “włącza się do emisji biletów bankowych Narodowego Banku Polskiego” (own translation: is incorporated into the banknote issue of the National Bank of Poland). No redenomination. One vintage, two institutional stages. IBRD's April 1947 paper (F2 below), p. 28, footnote 2, also records outstanding Treasury notes as part of December 1945 circulation.

## 3. The 1950 reform and successor path

**L8.** [Act of 28 October 1950 changing monetary system, Dz.U. 1950 nr 50 poz. 459](https://eli.gov.pl/api/acts/DU/1950/459/text.html), arts. 1, 5–9, 12. Art. 1: new złoty equals 0.222168 g fine gold, 100 groszy. Old unit explicitly distinguished by its existence on 29 October. Effective 30 October. Art. 5(3): “100 złotych dotychczasowych równe 1 złotemu.” (Own translation: 100 previous złoty equal one new złoty.)

| Rule | Date/purpose |
|---|---|
| Art. 5(1) | Ordinary old-note status ends 29 October |
| Art. 5(2–3) | NBP cash exchange without quantity cap, 30 October–8 November inclusive, 100:1 |
| Art. 6 | Restricted continued payments, 30 October–5 November inclusive, at cash rate |
| Art. 7 | Notes not exchanged within window invalidated |
| Art. 8 | Default obligations 100:1, fractions of grosz discarded; government may prescribe ratios up to 100:3 |
| Art. 9 | Monetary sums in existing legal provisions 100:3 |
| Art. 12 | Effective 30 October |

**L9.** [Council of Ministers regulation of 28 October 1950 on conversion of certain obligations, Dz.U. 1950 nr 50 poz. 461](https://eli.gov.pl/eli/DU/1950/461/ogl), [scan](https://api.sejm.gov.pl/eli/acts/DU/1950/461/text.pdf), §§2–5, 7. Implements 100:3 for specified wages and related remuneration, bank savings deposits (§2(4)), specified social savings, cooperative shares, procurement and covered socialised-economy services/supplies and private-law claims (§2(9), subject to §3 exceptions). Certain agricultural obligations instead 100:1. The default statute rule does not govern all private obligations. For qualifying ordinary current/cheque/other bank accounts of non-socialised entities, §4 uses marginal balance tiers at close of 29 October including accrued interest:

| Portion of old balance | New zł per 100 old |
|---|---:|
| First 100,000 | 3.00 |
| Next 400,000 | 2.00 |
| Next 500,000 | 1.33 |
| Above 1,000,000 | 1.00 |

The 1.33 tier is exact as expressed in groszy, not 4/3. Do not implement tiers as whole-balance rates. See original instrument for category exclusions and rounding. Non-cash 100:3 corresponds to old-per-new 100/3, not 3 or 33 exactly.

**L10.** [Council of Ministers instruction of 28 October 1950 on prices, tariffs and fees, M.P. nr 117 poz. 1452](https://eli.gov.pl/eli/MP/1950/1452/ogl), [scan](https://eli.gov.pl/api/acts/MP/1950/1452/text/O/M19501452.pdf), §§1, 3–7, 10. New prices/tariffs operational from midnight beginning 30 October, based on 3% of previous nominal amounts subject to prescribed rounding; specific retail instructions also applied. Old notes used for payment at 1%, not 3%.

**L11.** [Remuneration instruction, M.P. 1950 nr 117 poz. 1451](https://eli.gov.pl/api/acts/MP/1950/1451/text/O/M19501451.pdf), points 8–9: wages converted at 100:3; specific compensatory arrangements around transition. Not a general cash exchange rule.

**L12.** [Sales/services instruction, M.P. 1950 nr 117 poz. 1453](https://dziennikustaw.gov.pl/MP/1950/s/117/1453), §§9–13; [continuation p. 926](https://eli.gov.pl/api/acts/MP/1950/1454/text.pdf) is scanned under the following item. Limited essential goods/services: food, medicines, newspapers, transport, utilities, medical and certain postal payments through 5 November, old notes accepted at 100:1.

**L13.** [Statistics Poland, *100 lat Polski w liczbach 1918–2018*, PDF p. 67](https://stat.gov.pl/files/gfx/portalinformacyjny/pl/defaultaktualnosci/5501/30/1/1/100_lat_polski_w_liczbach_1918-2018.pdf#page=67). Official retrospective confirmation of 100:1 unrestricted-quantity cash and 100:3 wages, prices, pensions and public obligations. Its broader 1945–1950 dating reflects national consolidation; L1 determines earlier regional legal beginning.

**Decision:** cash edge `PLZ_1944 → PLZ` ratio 100, effective 1950-10-30. Restricted wartime/postwar exchanges belong in historical notes or separately typed events, not ordinary predecessor edges. An invalidated note is not a current redemption entitlement.

## 4. FX evidence and source audit

### F1 — Federal Reserve, 3 June 1946 (A, contemporaneous institutional reporting)

Hans J. Dernburg, “Poland Establishes Official Exchange Rate,” *Review of Foreign Developments*, no. 37, pp. 15–16. [Original PDF](https://www.federalreserve.gov/pubs/rfd/1946/37/rfd37.pdf#page=15). Both pages inspected as images; cover identifies date and public release as of 1 January 2009. The original Polish commission decision and ministry circular are not attached, so the source establishes contemporary reporting rather than the underlying legal instruments.

The old 5.30 zł/USD figure remained a basis for calculations but was not a generally established post-liberation rate. A 10 October 1945 press report mentioned a special 100 rate; early December reports specify 100 for individual incoming remittances and 110 for charitable institutions. On 28 December the commission set diplomatic USD rate: base 5.30, premium 94.70, total 100 (p. 16, USD row). On 20 April 1946 the ministry notified diplomatic missions of a general official rate of 100, incorporating the premium. The report explicitly distinguishes restricted practical applications, state trade monopoly and barter trade. No evidence of ordinary residents' right to buy US dollars at 100. Nor does this prove an IMF-agreed parity. Contemporary Warsaw banknote quotes: 270 on 5 October 1945; 600 on 10 January 1946; 420–470 during March 1946. These do not contradict the controlled rate; they describe a different channel.

### F2 — IBRD / NBP, 7 April 1947 (A, officially documented unofficial market)

IBRD Polish Loan Team, Research Department, *Poland Today: The Effects of the War; Population; Banking, Currency and Prices*, Preliminary Paper No. 2, L-1 vol. 2, 7 April 1947. [Public archive PDF](https://documents1.worldbank.org/curated/en/160981468092378736/pdf/multi-page.pdf#page=31), printed pp. 27–30, table p. 28 (PDF page 31), “Note Circulation, Cost of Living and Dollar Rate, 1945–46,” last column. Table image checked. Source explicitly credited to Research Department of NBP. Quotes refer to Warsaw market for US $50/$100 banknotes; month-labelled but mean vs endpoint not specified. The values are in the CSV; the incomplete 1945 monthly set cannot be annualised and even the complete 1946 set cannot be assumed to be a set of monthly means. Regional variation, note denominations, legality and capital flight matter. November 1945's market 400 is not the September 1947 trade rate. No general market series join.

### F3 — NBP historical account (B)

Cecylia Leszczyńska, *Zarys historii polskiej bankowości centralnej* (NBP, 2010), [publisher PDF, p. 48](https://nbp.pl/wp-content/uploads/2022/05/zarys-historii-polskiej-bankowosci-centralnej.pdf#page=48), footnote 117. The publisher PDF failed direct retrieval during the packaging turn; search-indexed and [publicly indexed text reproduction](https://www.scribd.com/document/577696175/Zarys-Historii-Polskiej-Bankowosci-Centralnej) corroborate prewar-base-plus-premium and differentiated transaction classes in 1945–46, then 400 in 1947. No original 1947 decision verified from this footnote. No paywall bypass used.

### F4 — Klusek (B, with C for disputed early date)

Mirosław Klusek, “Zasady przeliczania nakładów finansowych poniesionych w latach 1945–2010 przez Muzeum Pałacu w Wilanowie i jego poprzednika prawnego,” 2014, p. 99, §2. [Public author-text/indexed copy](https://www.researchgate.net/publication/369223821_Zasady_przeliczania_nakladow_finansowych_poniesionych_w_latach_1945-2010_przez_Muzeum_Palacu_w_Wilanowie_i_jego_poprzednika_prawnego). Reports 100 on 23 August 1945, 250 on 27 May 1947, 400 on 1 September 1947 persisting until reform. Footnote 5 cites G. Wójtowicz, “Kurs walutowy: stabilny czy zmienny?”, *Bank i Kredyt* 1984 no. 1, p. 21; footnote 6 cites A. Jezierski, “Reformy pieniężne w Polsce w perspektywie historycznej,” *Bank i Kredyt* 1994 no. 10, p. 13. Original cited articles/rate orders not verified here. August 1945 date conflicts with contemporary F1's account of gradual special-rate introduction and no general official rate until April 1946. Retain as C, not a validated general rate. The 250 rate has unclear transaction scope. The 1948–49 regime entries in the CSV are explicit interval claims based on F4, not observed annual cells.

### F5 — NBP trade settlement multiplier (B)

*Wiadomości Narodowego Banku Polskiego*, 1965 no. 12, p. 417, [scan/indexed PDF](https://bankikredyt.nbp.pl/historia/WBP-65/12-65.pdf#page=27). Search text and extracted passage give introduction on 1 September 1947 of a foreign trade settlement multiplier between bank and importer/exporter, based on “1 dolar = 400 złotych” (own translation: 1 dollar = 400 złoty). Additional schedules of levies/subsidies made effective transaction outcomes heterogeneous. Page image retrieval failed in packaging turn; verify p. 417 locally. This establishes the date and one concrete transaction class, not the original 1947 promulgation or access to FX by households.

### F6 — IMF and BIS contemporary reform corroboration (A)

IMF, *Annual Report 1951*, [II. Par Values and Exchange Rates](https://www.elibrary.imf.org/display/book/9781616351632/ch002.xml), Poland paragraph: reform announced 28 October, replacement of previous effective 400 by new 4. Search-indexed paragraph obtained; direct page retrieval failed in packaging turn. BIS, [21st Annual Report, 1951, German edition, PDF p. 132](https://www.bis.org/publ/arpdf/archive/ar1951_de.pdf#page=132), independently reports 400→4 and price/wage 100:3; [exchange-rate table PDF p. 145](https://www.bis.org/publ/arpdf/archive/ar1951_de.pdf#page=145) gives gold content and 4. These BIS findings were retrieved as indexed text, not verified page images in this turn. The [IMF Annual Report 1948, par value table PDF p. 126](https://www.imf.org/external/pubs/ft/ar/archive/pdf/ar1948.pdf#page=126) records no agreed Polish par value; do not label the 400 rate as IMF parity. The new unit's gold content in L8 independently corroborates 4 new zł/USD using the then US gold parity (31.1034768 g / 35 / 0.222168 ≈ 4). The IMF description is consistent with 400/100=4 but does not establish equivalent access. The 1950 seam is a dated regime replacement, not an annual average.

### F7 — West German yearbook lead and further archival work

Targeted searches for 1948–1952 West German statistical yearbook exchange-rate tables did not produce a verifiable exact 400 cell with year and heading. A German-language BIS report is not a West German statistical yearbook. Reject attribution to the latter until original volume, page, row and column (including average vs endpoint and currency units) are available. [Polish archive catalogue](https://www.szukajwarchiwach.gov.pl/seria?_Seria_id_serii=284968&_Seria_nameofjsp=jednostki&p_p_id=Seria&p_p_lifecycle=0&p_p_mode=view&p_p_state=normal) includes file 2/395/0/16/129 covering prices, FX and gold from 2 January to 31 March 1948; contents not inspected. [GUS 1949 yearbook catalogue](https://mbc.cyfrowemazowsze.pl/dlibra/publication/17123?language=en) is another lead, not a validated FX cell. Seek 1945 Foreign Exchange Commission circulars, 20 April 1946 notification, 27 May and 1 September 1947 NBP/Ministry notices, and original NBP historical journal articles. No repository access or private library credentials were used.

## 5. CSV and coverage

CSV below is an evidence inventory, not an import-ready annual dataset. Blank rates mean no usable scalar observation; the range is preserved in original quote. Year duplicates are intentional. The year 1944 has an explicit no-evidence row. No 1948 or 1949 annual-average/end-point observation is established; their 400 regime rows explicitly identify retrospective interval evidence. No rates inferred from CPI, occupation notes or rouble parity. A means documentary authority, not exchange access.

```csv
year,date_or_period,unit_vintage,rate_category,original_quote_direction,units_per_usd,derivation,source_url,source_cell,grade,rights,caveats
1944,1944-08/1944-12,PLZ_1944,no_evidence,,,,,,C,not applicable,No verified USD rate for this vintage; occupation and rouble rates rejected
1945,1945-08-23,PLZ_1944,controlled_date_disputed,100 old zł/USD,100,direct,https://www.researchgate.net/publication/369223821_Zasady_przeliczania_nakladow_finansowych_poniesionych_w_latach_1945-2010_przez_Muzeum_Palacu_w_Wilanowie_i_jego_poprzednika_prawnego,p. 99; §2,C,Factual value only; attribute; no reproduction licence verified,Retrospective date conflicts with Fed account; class unclear; do not import
1945,1945-10-10,PLZ_1944,controlled_special,100 old zł/USD,100,direct,https://www.federalreserve.gov/pubs/rfd/1946/37/rfd37.pdf,p. 15; October 10 press report,A,US federal government report; factual value; attribute,Report date not proven effective date; foreign transactions unspecified
1945,1945-12 (early),PLZ_1944,controlled_remittance,100 old zł/USD,100,direct,https://www.federalreserve.gov/pubs/rfd/1946/37/rfd37.pdf,p. 15; individual remittances,A,US federal government report; factual value; attribute,Incoming personal remittances; not cash purchase
1945,1945-12 (early),PLZ_1944,controlled_remittance,110 old zł/USD,110,direct,https://www.federalreserve.gov/pubs/rfd/1946/37/rfd37.pdf,p. 15; charitable remittances,A,US federal government report; factual value; attribute,Incoming charitable remittances only
1945,1945-12-28,PLZ_1944,controlled_diplomatic,5.30 + 94.70 old zł/USD,100,5.30+94.70,https://www.federalreserve.gov/pubs/rfd/1946/37/rfd37.pdf,p. 16; United States dollar row,A,US federal government report; factual value; attribute,Base plus equalization premium; do not treat 5.30 alone as effective FX
1945,1945-10-05,PLZ_1944,unofficial_banknote,270 old zł/USD,270,direct,https://www.federalreserve.gov/pubs/rfd/1946/37/rfd37.pdf,p. 16; Warsaw open market,A,US federal government report; factual value; attribute,Exact dated observation; not annual
1945,1945-05,PLZ_1944,unofficial_banknote,217 old zł/USD,217,direct,https://documents1.worldbank.org/curated/en/160981468092378736/pdf/multi-page.pdf,p. 28 (PDF p. 31); 1945-05; Black Market Dollar Rate column,A,Factual extract; IBRD/NBP attribution; bulk reuse terms not cleared,Warsaw USD 50/100 notes; monthly statistic definition unspecified; not annual
1945,1945-06,PLZ_1944,unofficial_banknote,163 old zł/USD,163,direct,https://documents1.worldbank.org/curated/en/160981468092378736/pdf/multi-page.pdf,p. 28 (PDF p. 31); 1945-06; Black Market Dollar Rate column,A,Factual extract; IBRD/NBP attribution; bulk reuse terms not cleared,Warsaw USD 50/100 notes; monthly statistic definition unspecified; not annual
1945,1945-07,PLZ_1944,unofficial_banknote,143 old zł/USD,143,direct,https://documents1.worldbank.org/curated/en/160981468092378736/pdf/multi-page.pdf,p. 28 (PDF p. 31); 1945-07; Black Market Dollar Rate column,A,Factual extract; IBRD/NBP attribution; bulk reuse terms not cleared,Warsaw USD 50/100 notes; monthly statistic definition unspecified; not annual
1945,1945-08,PLZ_1944,unofficial_banknote,212 old zł/USD,212,direct,https://documents1.worldbank.org/curated/en/160981468092378736/pdf/multi-page.pdf,p. 28 (PDF p. 31); 1945-08; Black Market Dollar Rate column,A,Factual extract; IBRD/NBP attribution; bulk reuse terms not cleared,Warsaw USD 50/100 notes; monthly statistic definition unspecified; not annual
1945,1945-09,PLZ_1944,unofficial_banknote,279 old zł/USD,279,direct,https://documents1.worldbank.org/curated/en/160981468092378736/pdf/multi-page.pdf,p. 28 (PDF p. 31); 1945-09; Black Market Dollar Rate column,A,Factual extract; IBRD/NBP attribution; bulk reuse terms not cleared,Warsaw USD 50/100 notes; monthly statistic definition unspecified; not annual
1945,1945-10,PLZ_1944,unofficial_banknote,292 old zł/USD,292,direct,https://documents1.worldbank.org/curated/en/160981468092378736/pdf/multi-page.pdf,p. 28 (PDF p. 31); 1945-10; Black Market Dollar Rate column,A,Factual extract; IBRD/NBP attribution; bulk reuse terms not cleared,Warsaw USD 50/100 notes; monthly statistic definition unspecified; not annual
1945,1945-11,PLZ_1944,unofficial_banknote,400 old zł/USD,400,direct,https://documents1.worldbank.org/curated/en/160981468092378736/pdf/multi-page.pdf,p. 28 (PDF p. 31); 1945-11; Black Market Dollar Rate column,A,Factual extract; IBRD/NBP attribution; bulk reuse terms not cleared,Warsaw USD 50/100 notes; monthly statistic definition unspecified; not annual
1945,1945-12,PLZ_1944,unofficial_banknote,460 old zł/USD,460,direct,https://documents1.worldbank.org/curated/en/160981468092378736/pdf/multi-page.pdf,p. 28 (PDF p. 31); 1945-12; Black Market Dollar Rate column,A,Factual extract; IBRD/NBP attribution; bulk reuse terms not cleared,Warsaw USD 50/100 notes; monthly statistic definition unspecified; not annual
1946,1946-01,PLZ_1944,unofficial_banknote,457 old zł/USD,457,direct,https://documents1.worldbank.org/curated/en/160981468092378736/pdf/multi-page.pdf,p. 28 (PDF p. 31); 1946-01; Black Market Dollar Rate column,A,Factual extract; IBRD/NBP attribution; bulk reuse terms not cleared,Warsaw USD 50/100 notes; monthly statistic definition unspecified; not annual
1946,1946-02,PLZ_1944,unofficial_banknote,477 old zł/USD,477,direct,https://documents1.worldbank.org/curated/en/160981468092378736/pdf/multi-page.pdf,p. 28 (PDF p. 31); 1946-02; Black Market Dollar Rate column,A,Factual extract; IBRD/NBP attribution; bulk reuse terms not cleared,Warsaw USD 50/100 notes; monthly statistic definition unspecified; not annual
1946,1946-03,PLZ_1944,unofficial_banknote,457 old zł/USD,457,direct,https://documents1.worldbank.org/curated/en/160981468092378736/pdf/multi-page.pdf,p. 28 (PDF p. 31); 1946-03; Black Market Dollar Rate column,A,Factual extract; IBRD/NBP attribution; bulk reuse terms not cleared,Warsaw USD 50/100 notes; monthly statistic definition unspecified; not annual
1946,1946-04,PLZ_1944,unofficial_banknote,405 old zł/USD,405,direct,https://documents1.worldbank.org/curated/en/160981468092378736/pdf/multi-page.pdf,p. 28 (PDF p. 31); 1946-04; Black Market Dollar Rate column,A,Factual extract; IBRD/NBP attribution; bulk reuse terms not cleared,Warsaw USD 50/100 notes; monthly statistic definition unspecified; not annual
1946,1946-05,PLZ_1944,unofficial_banknote,430 old zł/USD,430,direct,https://documents1.worldbank.org/curated/en/160981468092378736/pdf/multi-page.pdf,p. 28 (PDF p. 31); 1946-05; Black Market Dollar Rate column,A,Factual extract; IBRD/NBP attribution; bulk reuse terms not cleared,Warsaw USD 50/100 notes; monthly statistic definition unspecified; not annual
1946,1946-06,PLZ_1944,unofficial_banknote,470 old zł/USD,470,direct,https://documents1.worldbank.org/curated/en/160981468092378736/pdf/multi-page.pdf,p. 28 (PDF p. 31); 1946-06; Black Market Dollar Rate column,A,Factual extract; IBRD/NBP attribution; bulk reuse terms not cleared,Warsaw USD 50/100 notes; monthly statistic definition unspecified; not annual
1946,1946-07,PLZ_1944,unofficial_banknote,475 old zł/USD,475,direct,https://documents1.worldbank.org/curated/en/160981468092378736/pdf/multi-page.pdf,p. 28 (PDF p. 31); 1946-07; Black Market Dollar Rate column,A,Factual extract; IBRD/NBP attribution; bulk reuse terms not cleared,Warsaw USD 50/100 notes; monthly statistic definition unspecified; not annual
1946,1946-08,PLZ_1944,unofficial_banknote,575 old zł/USD,575,direct,https://documents1.worldbank.org/curated/en/160981468092378736/pdf/multi-page.pdf,p. 28 (PDF p. 31); 1946-08; Black Market Dollar Rate column,A,Factual extract; IBRD/NBP attribution; bulk reuse terms not cleared,Warsaw USD 50/100 notes; monthly statistic definition unspecified; not annual
1946,1946-09,PLZ_1944,unofficial_banknote,800 old zł/USD,800,direct,https://documents1.worldbank.org/curated/en/160981468092378736/pdf/multi-page.pdf,p. 28 (PDF p. 31); 1946-09; Black Market Dollar Rate column,A,Factual extract; IBRD/NBP attribution; bulk reuse terms not cleared,Warsaw USD 50/100 notes; monthly statistic definition unspecified; not annual
1946,1946-10,PLZ_1944,unofficial_banknote,920 old zł/USD,920,direct,https://documents1.worldbank.org/curated/en/160981468092378736/pdf/multi-page.pdf,p. 28 (PDF p. 31); 1946-10; Black Market Dollar Rate column,A,Factual extract; IBRD/NBP attribution; bulk reuse terms not cleared,Warsaw USD 50/100 notes; monthly statistic definition unspecified; not annual
1946,1946-11,PLZ_1944,unofficial_banknote,1050 old zł/USD,1050,direct,https://documents1.worldbank.org/curated/en/160981468092378736/pdf/multi-page.pdf,p. 28 (PDF p. 31); 1946-11; Black Market Dollar Rate column,A,Factual extract; IBRD/NBP attribution; bulk reuse terms not cleared,Warsaw USD 50/100 notes; monthly statistic definition unspecified; not annual
1946,1946-12,PLZ_1944,unofficial_banknote,950 old zł/USD,950,direct,https://documents1.worldbank.org/curated/en/160981468092378736/pdf/multi-page.pdf,p. 28 (PDF p. 31); 1946-12; Black Market Dollar Rate column,A,Factual extract; IBRD/NBP attribution; bulk reuse terms not cleared,Warsaw USD 50/100 notes; monthly statistic definition unspecified; not annual
1946,1946-01-10,PLZ_1944,unofficial_banknote,600 old zł/USD,600,direct,https://www.federalreserve.gov/pubs/rfd/1946/37/rfd37.pdf,p. 16; Warsaw open market,A,US federal government report; factual value; attribute,Exact dated observation
1946,1946-03,PLZ_1944,unofficial_banknote_range,420–470 old zł/USD,,range only,https://www.federalreserve.gov/pubs/rfd/1946/37/rfd37.pdf,p. 16; March range,A,US federal government report; factual value; attribute,Do not use midpoint as average
1946,1946-04-20,PLZ_1944,official_controlled,100 old zł/USD,100,direct,https://www.federalreserve.gov/pubs/rfd/1946/37/rfd37.pdf,p. 16; Foreign Ministry notification,A,US federal government report; factual value; attribute,General official rate; not open convertibility; date of reported establishment
1947,1947-05-27,PLZ_1944,controlled_class_unresolved,250 old zł/USD,250,direct,https://www.researchgate.net/publication/369223821_Zasady_przeliczania_nakladow_finansowych_poniesionych_w_latach_1945-2010_przez_Muzeum_Palacu_w_Wilanowie_i_jego_poprzednika_prawnego,p. 99; §2,B,Factual value only; attribute; no reproduction licence verified,Original regulation not verified; precise class and access unresolved
1947,1947-09-01,PLZ_1944,trade_accounting,400 old zł/USD,400,direct,https://bankikredyt.nbp.pl/historia/WBP-65/12-65.pdf,1965 no. 12 p. 417; system introduced 1 September 1947,B,Factual value only; attribute; no reproduction licence verified,Bank/importer/exporter settlement multiplier; subsidies and levies alter effective outcomes
1947,1947-09-01,PLZ_1944,effective_controlled_regime,400 old zł/USD,400,direct; interval supported retrospectively,https://www.researchgate.net/publication/369223821_Zasady_przeliczania_nakladow_finansowych_poniesionych_w_latach_1945-2010_przez_Muzeum_Palacu_w_Wilanowie_i_jego_poprzednika_prawnego,p. 99; September 1947 rate persisted until 1950,B,Factual value only; attribute; no reproduction licence verified,"Regime evidence, not independent annual cell; no retail access established"
1948,1948 (regime),PLZ_1944,effective_controlled_regime,400 old zł/USD,400,direct; interval supported retrospectively,https://www.researchgate.net/publication/369223821_Zasady_przeliczania_nakladow_finansowych_poniesionych_w_latach_1945-2010_przez_Muzeum_Palacu_w_Wilanowie_i_jego_poprzednika_prawnego,p. 99; September 1947 rate persisted until 1950,B,Factual value only; attribute; no reproduction licence verified,"Regime evidence, not independent annual cell; no retail access established"
1949,1949 (regime),PLZ_1944,effective_controlled_regime,400 old zł/USD,400,direct; interval supported retrospectively,https://www.researchgate.net/publication/369223821_Zasady_przeliczania_nakladow_finansowych_poniesionych_w_latach_1945-2010_przez_Muzeum_Palacu_w_Wilanowie_i_jego_poprzednika_prawnego,p. 99; September 1947 rate persisted until 1950,B,Factual value only; attribute; no reproduction licence verified,"Regime evidence, not independent annual cell; no retail access established"
1950,1950-10-28 (announcement of replacement),PLZ_1944,effective_controlled_regime,400 old zł/USD,400,direct,https://www.elibrary.imf.org/display/book/9781616351632/ch002.xml,"Annual Report 1951, II; Poland paragraph",A,Factual value only; attribute; bulk reuse terms not cleared,Pre-reform effective rate reported; not annual average
1950,1950-10-30,PLZ,official_parity,4 new zł/USD,4,direct; gold content corroboration,https://www.elibrary.imf.org/display/book/9781616351632/ch002.xml,"Annual Report 1951, II; Poland paragraph",A,Factual value only; attribute; bulk reuse terms not cleared,Announced Oct 28; new vintage effective Oct 30; not IMF-agreed par value or retail rate
```

## 6. Expected outcomes and seam policy

| Case | Correct proposed outcome | Current baseline |
|---|---|---|
| 100 old cash zł, presented within reform window | 1 new PLZ | No old vintage or legal edge |
| 100 old zł eligible bank savings deposit, L9 §2(4) | 3 new PLZ | No purpose-specific reform representation |
| 400 old zł, 1 September 1947 trade settlement multiplier F5 | US$1 accounting equivalent before applicable levies/subsidies; not a guaranteed retail exchange | No 1947 FX |
| 400 old zł, immediately before October 1950 reform, F6 effective rate | US$1 at documented controlled effective rate; 4 PLZ if cash exchanged within window | No separate old unit |
| 100 old cash zł not presented by 8 November | Notes invalidated under art. 7; no historical redemption entitlement thereafter | No such distinction |

Keep PLZ 1950 = 4 as post-reform official parity, explicitly labelled as a regime/endpoint-style value, not a full-year average. For dated input up to 29 October choose old vintage; on/after 30 October use new vintage for ordinary amounts; old notes during transition require explicit old-vintage selection and payment/exchange context. For year-only 1950 input ask whether old or new złoty; do not silently convert using 4 or combine 400 and 4. If year-only UI cannot disambiguate, suppress default conversion for the ambiguous old/new case while keeping explicit PLZ queries supported. No change to later PLZ cells or PLN succession recommended.

**Coverage accounting:** six previously missing calendar years (1944–49); one additional partial-year vintage in 1950. Five of six missing years (1945–49) have at least some candidate rate evidence, three years (1947–49) with a retrospective 400 regime claim, and 1950 has a separately documented pre-reform rate. The source includes 20 monthly banknote observations (8 in 1945 and 12 in 1946) plus distinct dated observations. Zero verified full-year average cells for the old vintage; zero verified freely transferable annual market cells. Thus 0 unconditional new annual import cells; potentially 5 pre-1950 annual regime labels if the product explicitly supports such labels and further confirms the dated intervals, plus a distinct pre-reform 1950 regime. This count is not a claim that 1945 or 1947 has a single full-year rate. Do not count an evidence row as a new annual FX cell. Identity and legal succession improve coverage and documentation now; rate-category distinctions improve reliability and accuracy; actual numerical FX coverage depends on product semantics and verification. User-query impact and CPI output cannot be quantified without repository tests and CPI methodology.

**CPI caution:** economy-level history may support within-vintage purchasing power if its definitions are appropriate. The price conversion basis 100:3 differs from cash succession 100:1, causing a threefold difference in nominal comparison across the seam. Do not automatically normalise the CPI twice or assume that a continuous economy index correctly treats this reform. Audit base units, 1950 observation date/annual method and whether the CPI source handles redenomination. A nominal cash successor result is not a purchasing-power preservation claim.

## 7. Rights and acceptance checklist

Polish normative acts/official documents are excluded from copyright protection under Polish Copyright Act art. 4(1)–(2) ([official statute](https://eli.gov.pl/eli/DU/1994/83/ogl)); use official citations and own translations, not proprietary annotated legal compilations. The Federal Reserve federal-government report is publicly released (cover); factual extracts attributed. Individual historical numerical facts generally are not copyrightable, but publication access is not a blanket licence to reproduce copyrighted text or databases. IBRD/NBP, IMF, BIS, Statistics Poland and secondary publications: cite individual values and source locators, avoid reproducing whole source tables or prose in the app; institutional terms and any database rights need review before systematic republication, particularly the 20-value NBP series. No explicit redistribution licence for that historical series has been established. No assurance of worldwide legal clearance is made. This research inventory is for local checking; rights fields identify remaining release gates.

Accept identity and statutory cash lineage now, subject to ordinary local primary-law checking. Accept F1 dated controlled observations as evidence and F2 as a separate unofficial evidence series, with rights review. Accept 400 trade multiplier as B, pre-reform effective rate as A contemporary reporting, not generally accessible market rates. Hold disputed August 1945 date, 250 class, yearbook attribution, any full annual averages, and nationwide unofficial rate construction. Record original-source failures above; obtain original Polish circulars and check all primary law scans and tier boundaries locally before release. No changes have been made to the repository or app. The proposed identifier and year-only ambiguity handling are design recommendations, not existing application behavior.
