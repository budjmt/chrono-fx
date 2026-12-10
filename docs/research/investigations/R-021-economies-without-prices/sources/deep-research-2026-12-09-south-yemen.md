---
task: R-021
source: ChatGPT Deep Research
received: 2026-12-09
prompt: investigations/R-021-economies-without-prices/DEEP-RESEARCH-PROMPT-SOUTH-YEMEN.md
status: filed
original_sha256: cb54ba31476436955e7738e5943ad42ac15fbc64dbfeb3390b7f50e1882a4504
scope: South Yemen and Aden prices
---
# R-021 · South Yemen prices and Aden series breaks

ChronoFX research report | 2026-12-09 | Baseline `844ba8c` | YDD / YD | No repository access. All recommendations pending local verification.

## 1. Decision

Partial resolution. Preserve Aden as a named city price geography, not a national YD CPI. There are 20 distinct annual years 1970–1989 (five new years 1970–1974) plus a 1969 reference-year normalization; 1965–67 are unverified leads, 1968 remains absent. The 1992 World Bank publication provides a previously missing 1990 city observation, but not a bridge to the nationwide YE index. Preserve vintages separately; no interpolation or automatic cross-vintage joins. The 1985–86 seam is resolved within the late panels, not across early and late panels.

## 2. Evidence register

All links accessed/attempted 2026-12-09. PDF page numbers are one-based. B = official-source data reprinted by a secondary publisher; A = official primary method; C = uncertain transcription, scope or comparability; D = rough estimate; E = order of magnitude. No D/E estimates proposed. Rights codes defined in section 7. The three supplied rows are retained as user-verified printed transcriptions, not claimed as independently image-verified here.

| ID / grade | Source, exact locator, named row and scope |
|---|---|
| DE70 / C | Statistisches Bundesamt, *Jemen Südjemen 1970*, March 1970, [p27/PDF27](https://www.statistischebibliothek.de/mir/servlets/MCRFileNodeServlet/DEHeft_derivate_00036035/LB-JemenNS-1970.pdf#page=27), “Preisindex für die Lebenshaltung in Aden,” 1963=100; candidate 1965–67 values 104,106,109. Text column alignment uncertain; screenshot unavailable. Not eligible. |
| WB73 / B | World Bank report 189a-YDR, *Current Economic Position and Prospects of the People's Democratic Republic of Yemen*, 7 Nov 1973, [table 9.1, PDF83](https://documents1.worldbank.org/curated/en/785111468170366522/pdf/multi0page.pdf#page=83), general index 1970 105.0, 1971 110.6; CSO Aden. Image checked. |
| WB76 / B | World Bank report 1231a-YDR, *Memorandum on the Economic Position and Prospects of the People's Democratic Republic of Yemen*, 11 Oct 1976, [table 9.1, PDF110](https://documents1.worldbank.org/curated/en/450691468170663472/pdf/multi0page.pdf#page=110), annual averages, 1969=100; general index 1970–75 105.0,110.6,116.4,134.6,167.3,187.1. CSO. Image checked. 1969 is reference not separate printed annual cell. |
| WB83 / B | World Bank memorandum, [annex 1 table 13, p47/PDF57](https://documents1.worldbank.org/curated/en/689531468340266401/pdf/multi-page.pdf#page=57), general cost-of-living index 1975–81; IMF and CSO. Image checked; supplied values confirmed. |
| EC81 / A method, C cells | ECWA/LAS, *Studies on Prices and Index Numbers in the Arab World 1970–1979*, E/ECWA/LAS/STAT/Ser.G/Suppl/1, Dec 1981, [table 7 p21/PDF30](https://digitallibrary.un.org/nanna/record/84573/files/E_ECWA_LAS_STAT_Ser.G_Suppl_1-EN.pdf?registerDownload=1&version=1&withMetadata=0&withWatermark=0#page=30), Aden, footnote “October 1978”; weights 63.0 food/beverages/tobacco, 7.2 clothing, 8.9 housing/fuel, 7.1 furniture, 13.8 other. [Table 2 p4/PDF13](https://digitallibrary.un.org/nanna/record/84573/files/E_ECWA_LAS_STAT_Ser.G_Suppl_1-EN.pdf?registerDownload=1&version=1&withMetadata=0&withWatermark=0#page=13), general index 1975=100; text-only numbers, alternate extraction differs. |
| EC84 / C | ECWA, *Statistical Abstract of the Region of the Economic Commission for Western Asia 1973–1982*, seventh issue (1984), [p74/PDF108](https://archive.unescwa.org/sites/www.unescwa.org/files/uploads/statistical_abstract_of_escwa_7.pdf#page=108), general index; footnotes “In Aden only” and “6 months only” (1981); 1975=100 inferred from row, screenshot unavailable. 1981 not annual. |
| ES87 / B | ESCWA E/ESCWA/STAT/87/27, [VIII-5 p68/PDF100](https://digitallibrary.un.org/nanna/record/196973/files/E_ESCWA_STAT_87_27-AR.pdf?registerDownload=1&version=1&withMetadata=0&withWatermark=0#page=100), consumer prices Aden, general index 1976–85; p69/PDF101 lists CSO *Prices and Price Index Bulletin for the year 1973–1978*, IMF IFS Aug 1986 and official statistical data. User image transcription; independent screenshot unavailable. |
| ES99 / B | ESCWA E/ESCWA/ED/1999/3, [annex t21 p134/PDF140](https://digitallibrary.un.org/record/407749/files/E_ESCWA_ED_1999_3-EN.pdf#page=140), Aden general index 1985–89, 1992=100 by heading; 1990 omitted, no Aden 1992 observation inferred. Source 1995 and 1997 abstracts. User image transcription; independent screenshot unavailable. |
| WB92a/b / B | World Bank *A Medium-Term Economic Framework*, report 9172-YEM, 21 Jan 1992, [t5.3 p49/PDF56](https://documents1.worldbank.org/curated/en/676171468170362942/pdf/multi0page.pdf#page=56), annual Aden CPI 1985–90, 1969 and 1985 bases, Ministry of Planning and Development. Image checked. |
| WB92c / B | Same report [t5.2 p48/PDF58](https://documents1.worldbank.org/curated/en/676171468170362942/pdf/multi0page.pdf#page=58), Aden overall 1988/89 366/366, Ministry and CSO. [t5.4 and 5.6 p50/PDF55](https://documents1.worldbank.org/curated/en/676171468170362942/pdf/multi0page.pdf#page=55), annual change 1990 34.2%; South (Aden) 32.2% weight in six-city aggregate; not nationwide Southern sample. |
| ILO / A | [ILO Retail Price Index methods record, Yemen](https://webapps.ilo.org/ilostat-files/SSM/SSM1/E/YE.html), scope, weights and computation: Aden households, government-employee household expenditure survey, revised weights undated, 123 items, fixed-base Laspeyres, 1969=100; publication CSO Statistical Yearbook (Aden). Not proof of each vintage's sampling universe. |

## 3. Vintage decisions and basket

WB76 has 50.8% food weight; WB83 50.9%, other minor differences. The 1975 values 187.1 and 187 agree at WB83 precision. Conditional early link only after metadata confirmation; both panels separately eligible. EC81's October 1978 expenditure weights differ from the earlier classifications; ILO lists 508 per thousand food, 39 fuel etc., 60 rent, 90 clothing, 40 household supplies, 100 qat/drinks, 163 other. Survey reference date is not the date of index implementation. No source proves why a particular 1978 cell differs.

Rebase to 1980=100 by 100*I(t)/I(1980):

| Year | WB83 | ES87 | EC84 (candidate) |
|---|---:|---:|---:|
| 1976 | 73.4848 | 73.8 | 73.7553 |
| 1977 | 77.2727 | 77.6 | 77.5960 |
| 1978 | 82.1970 | 79.8 | 79.8720 |
| 1979 | 90.1515 | 90.9 | 90.8962 |
| 1980 | 100 | 100 | 100 |
| 1981 | 103.7879 | 103.8 | not annual |

1978 gap 2.397 points cannot be simple rounding of integer WB83 cells. EC84 supports ES87's lower 1978 value and candidate extension 1973–80, but requires image and metadata checks. EC84 1974=87.5 versus WB76 167.3/187.1*100=89.42. EC81 table 2 text also differs. Keep all vintages. No wholesale splice.

1985 overlap ES87=134.2, ES99=40.4. A one-point factor 134.2/40.4=3.321782 would mechanically produce 135.5287 for 1986, not independently validate comparability. WB92a has 1985=353; on WB83's 1980 denominator 264 this hypothetically gives 133.7121, not 134.2. Common base labels do not prove identical baskets. Late panel WB92a 1985–89 ratio 366/353=1.03683, ES99 41.9/40.4=1.03713, but 1987 change WB92a 365/356−1=2.53% vs ES99 zero; 1988 WB92a 366/365−1=0.27% vs ES99 41.9/40.8−1=2.70%. Prefer WB92a as separately documented late panel; ES99 alternative, no mixing.

1990: WB92a 491.2/366−1=34.21%, WB92b 139.2 (1985=100), t5.4 34.2%. This is a documented same-city annual bridge within the publication, not a national or unchanged-basket link. Unification 22 May 1990; [p17/PDF25 para 2.25](https://documents1.worldbank.org/curated/en/676171468170362942/pdf/multi0page.pdf#page=25) discusses controls, shortages and understatement of inflation before liberalization. ES99 omission reason not explicit; discontinuation disproved as a general claim about Aden. Preserve 1990 bridge-only, never use to replace YE or as default YD.

## 4. Coverage and app behavior

| Period / scope | Disposition |
|---|---|
| 1965–68 | 1965–67 DE70 C leads only, 1968 absent. |
| 1969–74 | Reference 1969, five new annual observations 1970–74 (WB76). |
| 1975–81 | WB76/WB83 candidate seam 1975; WB83 and ES87 overlaps incompatible, no automatic join. |
| 1973–80 | EC84 conditional multi-year bridge to ES87 after verification; no production join yet. |
| 1976–85 | ES87 separate annual panel. |
| 1985–89 | WB92a preferred late panel, ES99 alternative; no automatic connection to ES87. |
| 1989–90 | Documented WB92a city bridge only, flagged regime change. |
| Nationwide South | No verified national CPI, zero eligible years. |

Baseline checked 1975–90 requests all no index (100% of checked requests, exact count unknown; 16 year labels, 15 pre-1990). 20/25 target annual years in B panels, 21/25 if including reference normalization; three C candidates not counted. Conditionally eligible for named-city within-vintage requests 1970–89, not every cross-year pair. No increase percentage can be computed relative to null. Same-vintage 100 YDD in 1976 -> 1985 =100*134.2/73.8=181.84 YDD using ES87; no exchange rate. 1978 ->1980 WB83 100*264/217=121.66, ES87 100*100/79.8=125.31; difference 3.65 YDD (~3.0% relative to WB83). These are official recorded basket purchasing power, not a guarantee of actual household availability. Preserve source geography, vintage, frequency, base, segment and regime flags; test missing 1968, nonannual 1981 EC84, 1978 conflict, 1985 seam, 1990 territorial transition, and unchanged YE results. Do not silently select city series for national request. Wholesale, producer, deflator and North Yemen series are excluded; six-city index is unified urban composite, not South-wide coverage.

## 5. Unresolved sources and lawful next steps

- Aden CSO *Prices and Price Index Bulletin for the year 1973–1978* (ES87 sources) and *Prices and Price Index Bulletin* 1970–1974: [CiNii IDE-JETRO holding](https://ci.nii.ac.jp/ncid/BA71711760), call SYEMN||6I1, accession 70538855. Catalog only; request permitted scans via IDE Library/ILL. Request CSO *Statistical Yearbook (Aden)* 1969–75, 1978–82, 1985–90, index chapter, revision circular, basket and weights. [UN series catalog](https://digitallibrary.un.org/record/9?ln=en); no original cells obtained. Ask CSO/UN library for exact edition; bibliographies ambiguously transcribe “Statistical Yearbook, 1980, Aden, 1990.”
- ESCWA 15th issue (1984–1993), E/ESCWA/STAT/1995/25 [PDF](https://www.unescwa.org/sites/default/files/inline-files/statistical_abstract_of_escwa_15.pdf), printed p449 VIII-7, p448 VIII-6, p454 source notes. 17th issue (1986–1996) E/ESCWA/STAT/1997/8 [PDF](https://digitallibrary.un.org/record/246921/files/E_ESCWA_STAT_1997_8-EN.pdf), printed p483 VIII-7, p477 VIII-6, p489 source notes. Identified contents; target pages not successfully imaged/read. Request from UN library or ESCWA statistics division; ask whether 1999 values were retrospectively rebased or territory relabeled.
- ILO *Year Book of Labour Statistics*, consumer prices general index tables, editions 1966, 1968, 1970, 1975, 1979, 1982, 1986, 1990, 1991: [ILO legacy documentation](https://libguides.ilo.org/documentation/legacy), [Princeton ILO serials](https://libguides.princeton.edu/industrel/iloserials). No usable comparative rows recovered; request library scans of Aden/PDR Yemen lines and table notes. Also inspect DE70 page 27 image locally to resolve 1965–67 columns and observation period.

## 6. Rights and access

WB: public PDF access, [permissions](https://www.worldbank.org/en/about/legal/permissions), [dataset terms](https://www.worldbank.org/ext/en/legal/terms-conditions/datasets). Not proof that historic reports or credited CSO/IMF data are under a modern open data license. Ask pubrights@worldbank.org and underlying rights holders. UN: public scans, [UN copyright](https://www.un.org/en/about-us/copyright), [digital library terms](https://digitallibrary.un.org/pages/?page=tos); no series-specific commercial redistribution permission verified. DE: DE70 p2 explicitly allows reproduction with attribution (“Nachdruck - auch auszugsweise - nur mit Quellenangabe gestattet”); underlying third-party rights not resolved. ILO: [copyright](https://www.ilo.org/global/copyright/lang--en/index.htm); no retrospective license established. IMF: [copyright and terms](https://www.imf.org/en/about/copyright-and-terms), credited data terms separately check. Original CSO and library scans: access/rights unknown, use lawful library route. All checked 2026-12-09. Factual cell extraction for research is not production redistribution clearance.

## 7. Inline CSV

Source/vintage IDs resolve to exact URLs in section 2. Population U = unspecified in the numeric table; ILO documents Aden household scope for its method, not every edition. COL = general cost of living; CPI = general consumer price index. Rights WB/UN/DE as above. `-D` means calculated, not a published observation. Blank value is missing, never zero. Annual? is unconfirmed observation convention; reference is base normalization not an independently observed annual cell.

```csv
vintage,date,geography,population,measure,value,base,frequency,locator,rights,grade,status
DE70,1965,Aden,U,COL,104,1963,annual?,p27/PDF27,DE,C,candidate-unverified
DE70,1966,Aden,U,COL,106,1963,annual?,p27/PDF27,DE,C,candidate-unverified
DE70,1967,Aden,U,COL,109,1963,annual?,p27/PDF27,DE,C,candidate-unverified
WB76,1969,Aden,U,COL,100,1969,reference,t9.1/PDF110,WB,B,base-normalization
WB73,1970,Aden,U,COL,105.0,1969,annual,t9.1/PDF83,WB,B,corroboration
WB73,1971,Aden,U,COL,110.6,1969,annual,t9.1/PDF83,WB,B,corroboration
WB76,1970,Aden,U,COL,105.0,1969,annual,t9.1/PDF110,WB,B,panel
WB76,1971,Aden,U,COL,110.6,1969,annual,t9.1/PDF110,WB,B,panel
WB76,1972,Aden,U,COL,116.4,1969,annual,t9.1/PDF110,WB,B,panel
WB76,1973,Aden,U,COL,134.6,1969,annual,t9.1/PDF110,WB,B,panel
WB76,1974,Aden,U,COL,167.3,1969,annual,t9.1/PDF110,WB,B,panel
WB76,1975,Aden,U,COL,187.1,1969,annual,t9.1/PDF110,WB,B,panel
WB83,1975,Aden,U,COL,187,1969,annual,t13/p47/PDF57,WB,B,panel
WB83,1976,Aden,U,COL,194,1969,annual,t13/p47/PDF57,WB,B,panel
WB83,1977,Aden,U,COL,204,1969,annual,t13/p47/PDF57,WB,B,panel
WB83,1978,Aden,U,COL,217,1969,annual,t13/p47/PDF57,WB,B,panel
WB83,1979,Aden,U,COL,238,1969,annual,t13/p47/PDF57,WB,B,panel
WB83,1980,Aden,U,COL,264,1969,annual,t13/p47/PDF57,WB,B,panel
WB83,1981,Aden,U,COL,274,1969,annual,t13/p47/PDF57,WB,B,panel
EC81,1970,Aden,U,CPI,56.1,1975,annual,t2/p4/PDF13,UN,C,text-only-review
EC81,1971,Aden,U,CPI,59.1,1975,annual,t2/p4/PDF13,UN,C,text-only-review
EC81,1972,Aden,U,CPI,62.2,1975,annual,t2/p4/PDF13,UN,C,text-only-review
EC81,1973,Aden,U,CPI,71.2,1975,annual,t2/p4/PDF13,UN,C,text-only-review
EC81,1974,Aden,U,CPI,87.5,1975,annual,t2/p4/PDF13,UN,C,text-only-review
EC81,1975,Aden,U,CPI,100,1975,annual,t2/p4/PDF13,UN,C,text-only-review
EC81,1976,Aden,U,CPI,103.3,1975,annual,t2/p4/PDF13,UN,C,text-only-review
EC81,1977,Aden,U,CPI,109.0,1975,annual,t2/p4/PDF13,UN,C,text-only-review
EC81,1978,Aden,U,CPI,115.5,1975,annual,t2/p4/PDF13,UN,C,text-only-review
EC81,1979,Aden,U,CPI,123.5,1975,annual,t2/p4/PDF13,UN,C,text-only-review
EC84,1973,Aden,U,CPI,71.9,1975,annual,p74/PDF108,UN,C,candidate-panel
EC84,1974,Aden,U,CPI,87.5,1975,annual,p74/PDF108,UN,C,candidate-panel
EC84,1975,Aden,U,CPI,100,1975,annual,p74/PDF108,UN,C,candidate-panel
EC84,1976,Aden,U,CPI,103.7,1975,annual,p74/PDF108,UN,C,candidate-panel
EC84,1977,Aden,U,CPI,109.1,1975,annual,p74/PDF108,UN,C,candidate-panel
EC84,1978,Aden,U,CPI,112.3,1975,annual,p74/PDF108,UN,C,candidate-panel
EC84,1979,Aden,U,CPI,127.8,1975,annual,p74/PDF108,UN,C,candidate-panel
EC84,1980,Aden,U,CPI,140.6,1975,annual,p74/PDF108,UN,C,candidate-panel
EC84,1981,Aden,U,CPI,145.0,1975,6-month,p74/PDF108,UN,C,exclude-annual
ES87,1976,Aden,U,CPI,73.8,1980,annual,VIII-5/p68/PDF100,UN,B,panel-user-scan
ES87,1977,Aden,U,CPI,77.6,1980,annual,VIII-5/p68/PDF100,UN,B,panel-user-scan
ES87,1978,Aden,U,CPI,79.8,1980,annual,VIII-5/p68/PDF100,UN,B,panel-user-scan
ES87,1979,Aden,U,CPI,90.9,1980,annual,VIII-5/p68/PDF100,UN,B,panel-user-scan
ES87,1980,Aden,U,CPI,100.0,1980,annual,VIII-5/p68/PDF100,UN,B,panel-user-scan
ES87,1981,Aden,U,CPI,103.8,1980,annual,VIII-5/p68/PDF100,UN,B,panel-user-scan
ES87,1982,Aden,U,CPI,113.7,1980,annual,VIII-5/p68/PDF100,UN,B,panel-user-scan
ES87,1983,Aden,U,CPI,125.9,1980,annual,VIII-5/p68/PDF100,UN,B,panel-user-scan
ES87,1984,Aden,U,CPI,127.8,1980,annual,VIII-5/p68/PDF100,UN,B,panel-user-scan
ES87,1985,Aden,U,CPI,134.2,1980,annual,VIII-5/p68/PDF100,UN,B,panel-user-scan
ES99,1985,Aden,U,CPI,40.4,1992,annual,t21/p134/PDF140,UN,B,panel-user-scan
ES99,1986,Aden,U,CPI,40.8,1992,annual,t21/p134/PDF140,UN,B,panel-user-scan
ES99,1987,Aden,U,CPI,40.8,1992,annual,t21/p134/PDF140,UN,B,panel-user-scan
ES99,1988,Aden,U,CPI,41.9,1992,annual,t21/p134/PDF140,UN,B,panel-user-scan
ES99,1989,Aden,U,CPI,41.9,1992,annual,t21/p134/PDF140,UN,B,panel-user-scan
ES99,1990,Aden,U,CPI,,1992,annual,t21/p134/PDF140,UN,C,omitted-not-zero
WB92a,1985,Aden,U,CPI,353.0,1969,annual,t5.3/p49/PDF56,WB,B,panel
WB92a,1986,Aden,U,CPI,356.0,1969,annual,t5.3/p49/PDF56,WB,B,panel
WB92a,1987,Aden,U,CPI,365.0,1969,annual,t5.3/p49/PDF56,WB,B,panel
WB92a,1988,Aden,U,CPI,366.0,1969,annual,t5.3/p49/PDF56,WB,B,panel
WB92a,1989,Aden,U,CPI,366.0,1969,annual,t5.3/p49/PDF56,WB,B,panel
WB92a,1990,Aden,U,CPI,491.2,1969,annual,t5.3/p49/PDF56,WB,B,bridge-only
WB92b,1985,Aden,U,CPI,100.0,1985,annual,t5.3/p49/PDF56,WB,B,published-rebase
WB92b,1986,Aden,U,CPI,100.9,1985,annual,t5.3/p49/PDF56,WB,B,published-rebase
WB92b,1987,Aden,U,CPI,103.4,1985,annual,t5.3/p49/PDF56,WB,B,published-rebase
WB92b,1988,Aden,U,CPI,103.7,1985,annual,t5.3/p49/PDF56,WB,B,published-rebase
WB92b,1989,Aden,U,CPI,103.7,1985,annual,t5.3/p49/PDF56,WB,B,published-rebase
WB92b,1990,Aden,U,CPI,139.2,1985,annual,t5.3/p49/PDF56,WB,B,bridge-only
WB92c,1988,Aden,U,CPI,366,1969,annual,t5.2/p48/PDF58,WB,B,corroboration
WB92c,1989,Aden,U,CPI,366,1969,annual,t5.2/p48/PDF58,WB,B,corroboration
WB83-D,1976,Aden,U,COL,73.4848,1980,annual,WB83:t13/p47/PDF57,WB,B,derived-comparison
WB83-D,1977,Aden,U,COL,77.2727,1980,annual,WB83:t13/p47/PDF57,WB,B,derived-comparison
WB83-D,1978,Aden,U,COL,82.1970,1980,annual,WB83:t13/p47/PDF57,WB,B,derived-comparison
WB83-D,1979,Aden,U,COL,90.1515,1980,annual,WB83:t13/p47/PDF57,WB,B,derived-comparison
WB83-D,1980,Aden,U,COL,100.0000,1980,annual,WB83:t13/p47/PDF57,WB,B,derived-comparison
WB83-D,1981,Aden,U,COL,103.7879,1980,annual,WB83:t13/p47/PDF57,WB,B,derived-comparison
EC84-D,1976,Aden,U,CPI,73.7553,1980,annual,EC84:p74/PDF108,UN,C,derived-comparison
EC84-D,1977,Aden,U,CPI,77.5960,1980,annual,EC84:p74/PDF108,UN,C,derived-comparison
EC84-D,1978,Aden,U,CPI,79.8720,1980,annual,EC84:p74/PDF108,UN,C,derived-comparison
EC84-D,1979,Aden,U,CPI,90.8962,1980,annual,EC84:p74/PDF108,UN,C,derived-comparison
EC84-D,1980,Aden,U,CPI,100.0000,1980,annual,EC84:p74/PDF108,UN,C,derived-comparison
WB92-D,1985,Aden,U,CPI,133.7121,1980,annual,WB92a:PDF56+WB83:PDF57,WB,C,hypothetical-cross-vintage
```
