# R-020 · Verification of missing price and exchange series

2026-12-08 · Local review of the [incoming research](2026-12-08-R-020-research.md) against revision `844ba8c` and shipped `history-eadc6b0213b9`. The [evidence register](data/missing-series-leads.csv) records six dispositions.

## Italy · Six missing annual CPI observations

The shipped `cpi.IT` has Clio Infra at 1895 (100) and 1902 (0.0126083), both tier C, with six nulls and a break at 1902. Istat's 1861–2020 and 1861–2025 editions agree on all eight target years in the visually inspected *Prospetto 1*, printed/PDF p. 2. The heading identifies the worker and employee household index (*famiglie di operai e impiegati*), base 1913 = 1. The editions are releases of the same series. Istat's general terms grant CC BY 4.0 with attribution. The proposed source record should also preserve the historical input credits in *Basi statistiche utilizzate*. [2020 edition](https://www.istat.it/it/files/2021/06/Nota_informativa_valore_moneta_2020.pdf#page=2), [2025 edition](https://www.istat.it/wp-content/uploads/2026/07/Nota-informativa30luglio2026.pdf#page=2), [Istat reuse terms](https://www.istat.it/dati/open-data/).

| Year | Istat FOI | Shipped | Derived trial on shipped late scale |
| --- | ---: | ---: | ---: |
| 1895 | 0.892 | 100 | 0.01282394937 |
| 1896 | 0.888 | | 0.01276644287 |
| 1897 | 0.886 | | 0.01273768962 |
| 1898 | 0.892 | | 0.01282394937 |
| 1899 | 0.878 | | 0.01262267662 |
| 1900 | 0.882 | | 0.01268018312 |
| 1901 | 0.883 | | 0.01269455975 |
| 1902 | 0.877 | 0.0126083 | 0.0126083 |

The Istat and Clio annual changes differ slightly either side. In the two early and four late comparable changes over 1893–1906, the largest absolute difference was 0.692 percentage points in 1903 (Clio +2.273%, Istat +2.965%). The sources can support a bridge with an explicit method note at tier C. A wholesale source replacement would change valid conversions. Preserve both sets of within-segment ratios pending a separate review of the underlying reconstructions.

Derived trial. Let `k = 0.0126083 / 0.877`. Insert `k × FOI[y]` for 1896–1901 with a new source segment and multiply all 1861–95 levels by `k × 0.892 / 100 = 0.0001282394937286203`. Leave the late levels in their current scale. The in-memory replay used the current engine and a placeholder source index, and removed the 1902 break in the trial. The statutory purchasing-power adjustment facility has its own scope. This proposal is for historical comparison.

| Request, 100 ITL at the initial date | Shipped | Trial |
| --- | ---: | ---: |
| 1893 → 1895 | 98.8885 ITL (C) | 98.8885 ITL (C) |
| 1895 → 1902 | No price index | 98.3184 ITL (C) |
| 1896 → 1901 | No price index | 99.4369 ITL (C) |
| 1902 → 1904 | 103.4089 ITL (C) | 103.4089 ITL (C) |

The new results cover six annual observations. Difference from a missing app result is undefined. Within the new route from 1895 to 1902, 100 initial lire become 98.3184, a decline of 1.6816 lire or 1.6816%, derived as `100 × 0.877 / 0.892`. Adding levels alone is insufficient: the replay required a covering source segment to make new endpoints available. Adding levels without aligning the scales would also compare 100 with 0.0126083 across the seam.

## Czechoslovakia · Official and parallel FX

The shipped `X-CSR` starts in 1945 in the catalog and 1947 in annual FX, with 50 korunas/USD at tier C. The June 1946 Federal Reserve table, image-checked on printed/PDF p. 6, reports 50 official from November 1945 and 125 on the parallel market in April 1946. The US Treasury records the effective date of its purchase arrangement as 1945-11-01. A contemporary Czech parliamentary statement on 1946-11-22 gives “1 americký dolar = 50 Kčs”. The official middle rate appears again in the 1946-12-05 payments agreement, §1. The IMF's annual report dates the agreed par value of 50 to 1946-12-18. Together these support 50 in 1946 as a fixed official regime; the annual result would represent that regime rather than a mean of unrestricted transactions. [Federal Reserve](https://www.federalreserve.gov/pubs/rfd/1946/37/rfd37.pdf#page=6), [US Treasury](https://fraser.stlouisfed.org/title/annual-report-secretary-treasury-state-finances-194/annual-report-secretary-treasury-state-finances-fiscal-year-ended-june-30-1945-5591/fulltext), [Czech parliamentary record](https://www.psp.cz/eknih/1946uns/stenprot/023schuz/s023004.htm), [Payments agreement](https://www.epi.sk/zz/1947-54), [IMF annual report](https://www.elibrary.imf.org/display/book/9781616351663/ch005.xml).

The test for 1,000 `X-CSR` → USD in 1946 went from no historical rate to $20 (tier C) after inserting 50 in memory. The shipped and trial 1947 values both return $20 (C). 1945 remains unavailable because the unified-rate observation begins in November. At 125 per USD, the April parallel benchmark is $8, $12 or 60% below the official conversion. This adds one annual FX year if approved and does not establish parallel-market annual coverage. The same Fed page gives Yugoslavia 50 official, established April 1945, and 150 parallel in April 1946. That dated lead is also recorded in the [R-015 brief](../R-015-yugoslavia-long-series/DEEP-RESEARCH-PROMPT.md).

## Four remaining price gaps

- **Hungary, 1914–23 (ten annual years).** Shipped CPI starts in 1924, tier B. A downloaded KSH scan, printed p. 172 (PDF p. 64), confirms the 15 dates in “Infláció, 1920–1924” and the 1914 = 1 index basis. December 1923 is 6,814 and June 1924 is 21,817. Derived example `1,000 × 21,817 / 6,814 = 3,201.79` crowns on this basket between those dates. Annualising the extreme increase or equating the later KSH basket would overstate the evidence. The Lund workbook and its underlying NICB table remain acquisition items. Apply KSH's terms only after checking the retrospective inputs. [KSH table](https://www.ksh.hu/evkonyvek/2009/magyar-statisztikai-evkonyv-2009/pdf/szazadok/3_fejezet.pdf#page=64), [KSH reuse terms](https://www.ksh.hu/copyright_hungarian_central_statistical_office?lang=hu), [Lund reconstruction](https://doi.org/10.1007/s11698-024-00283-6).
- **Romania, 1942–69 (28).** Shipped endpoints are 1941 at tier B and 1970 at tier C, with a break at 1970. Snapshot of the downloaded Stănescu table, printed p. 118 (PDF p. 12), verifies `143, 211, 285, 429, 2537, 15561, 362543*` for 1941–47, base 1940 = 100, Bucharest. The asterisk specifies December 1947. The earlier annual labels and the basket still need checking against *Statistical Communications* nos. 2 (1945b), p. 15, and 19 (1948), p. 17. The published 1941 level of 143 is on a different basis from the shipped 154.545, so the level difference has no economic interpretation. The incoming report's later selected retail-price proxy has different definitions and restricted republication. [Bucharest table](https://revistacalitateavietii.ro/journal/en/article/download/129/110/209#page=12), [retail proxy, Table 4.16](https://ince.ro/Publicatii/Tezaur/IEN%20-%20CERES%20-%20Inflatia%202004.pdf#page=85).
- **Bulgaria, 1942–79 (38).** Shipped 1941 is 2458.33 (tier B) from the SEEMHN urban cost-of-living series. The 1980 IMF WEO endpoint is tier B, with a break at 1980. The incoming report identifies a different wholesale index through 1945, and the NSI state-retail tables are an acquisition lead. Bulgarian chapter PDF download returned HTTP 403. Earlier SEEMHN locators and figures remain attributed to the incoming report. Confirm NSI terms before distributing a transformed dataset. [SEEMHN data volume](https://www.bankofgreece.gr/en/publications-and-research/research/research-networks/seemhn/the-seemhn-data-volume), [1962 yearbook contents](https://www.nsi.bg/file/17477/God1962.pdf#page=11), [NSI reuse terms](https://www.nsi.bg/en/pages/license-to-use-statistical-information-produced-and-disseminated-by-the-national-statistical-institute-485).
- **Poland, 1939–44 (six).** Shipped 1938 and 1945 are tier C and B with a break at 1945. Visually checked GUS's Polish edition, printed p. 108 (PDF p. 122), Table 5, Warsaw all-items 100, 269, 463, 546 and 433 for August/December 1939 and March/May/July 1940. On that local basket 100 nominal units in August correspond to 433 in July 1940, a 333% change. The August basis and series geography prevent a direct join. The 1947 yearbook's p. 126 and further original publications are acquisition leads. The 1990 translation's reuse terms remain unconfirmed. [Warsaw table](https://statlibr.stat.gov.pl/exlibris/aleph/a22_1/apache_media/BI4547MRYP2TCKV2BF8E9T1VVP9RCQ.pdf#page=122), [1947 yearbook lead](https://statlibr.stat.gov.pl/exlibris/aleph/a22_1/apache_media/RLQCA9IHFIC64GPP6IQIMDSSPGMDGG.pdf#page=143).

## Verification and limits

Live search returned original and contemporary official records. Direct downloads yielded valid PDFs and an Istat ZIP with nine coefficient workbooks. Local rendering and image inspection recovered the four tables that supplied the Italy, Hungary, Romania and Poland checks, as well as the Fed page. The 2025 ZIP also published direct historical coefficients. `Coeff_1902-1921_25.xlsx`, sheet `1902`, B41:C41, gives 0.9832 for 1895 → 1902, within 0.0017 lire per 100 of the replay. This is a same-source check. [Istat coefficient ZIP](https://www.istat.it/wp-content/uploads/2026/07/Tavole30luglio2026.zip). Source scans and workbooks stay in the ignored cache. The unacquired workbooks, annual definitions and rights marked in the register still limit the possible coverage. No percentage change is defined where the app currently returns no result.
