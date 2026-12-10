# R-021 · South Yemen prices and Aden series breaks

You are preparing a source report for ChronoFX, a historical currency and purchasing-power converter. You have no repository access. Use the baseline and evidence supplied here. Return a standalone Markdown report headed `R-021 · South Yemen prices and Aden series breaks` and an inline CSV. Suggested return filename is `2026-12-09-R-021-south-yemen.md`.

## Decision and baseline

The model has a Yemeni dinar (YDD) with annual currency rates from 1965 through 1996. It assigns the old South Yemen economy code YD, which has no price index. The separate unified Yemen series (YE) starts in 1990. At baseline revision 844ba8c, all checked 1975–1990 within-YDD purchasing-power requests return no price index. The task is to identify the geography and comparable segments of actual consumer prices for South Yemen, focusing on 1965–1989. Use material from 1990 only if it clarifies the statistical break. No FX, North Yemen or currency succession investigation is requested.

Local verification has already read these three general-index rows from printed images.

1. [World Bank memorandum](https://documents1.worldbank.org/curated/en/689531468340266401/pdf/multi-page.pdf#page=57), annex 1 table 13, printed p. 47, PDF p. 57. Aden general cost-of-living index for 1975–1981, 1969 = 100. Values 187, 194, 204, 217, 238, 264, 274. Source line credits IMF and Central Statistical Organization.
2. [ESCWA statistical abstract](https://digitallibrary.un.org/nanna/record/196973/files/E_ESCWA_STAT_87_27-AR.pdf?registerDownload=1&version=1&withMetadata=0&withWatermark=0#page=100), E/ESCWA/STAT/87/27, table VIII-5, printed p. 68, PDF p. 100. Consumer prices in Aden, 1976–1985, 1980 = 100. Values 73.8, 77.6, 79.8, 90.9, 100.0, 103.8, 113.7, 125.9, 127.8, 134.2.
3. [ESCWA 1999 review](https://digitallibrary.un.org/record/407749/files/E_ESCWA_ED_1999_3-EN.pdf#page=140), E/ESCWA/ED/1999/3, annex table 21, printed p. 134, PDF p. 140. Aden 1985–1989, 1992 = 100 by the table heading. Values 40.4, 40.8, 40.8, 41.9, 41.9. The source credits E/ESCWA/STAT/1995/25 and E/ESCWA/STAT/1997/8.
4. [ILO methods record](https://webapps.ilo.org/ilostat-files/SSM/SSM1/E/YE.html). The official Retail Price Index covers households in Aden. The sample drew on a survey of government-employee households. It records revised basket weights but gives no change date. It identifies the CSO Statistical Yearbook (Aden) as the publication.

## Research priorities

- Seek original Aden CSO yearbooks, comparative ILO *Year Book of Labour Statistics* tables, and the cited 1995 and 1997 ESCWA abstracts. Report evidence for the basket and date of revision. Identify the reason for the 1978 cross-vintage discrepancy if the publications support a reason. On the 1980 base the World Bank figure is 82.20 versus 79.8 in ESCWA. The two ESCWA series overlap only in 1985. Locate an independently documented overlap or bridge, or recommend a break.
- Seek all-items observations for 1965–1974. Separately establish whether any broader Southern series exists and which populations or urban areas it represents. [This World Bank source](https://documents1.worldbank.org/curated/en/676171468170362942/pdf/multi0page.pdf#page=58) has separate 1988–1989 major-city tables. Verify whether it provides an independent Aden check before using it. Separate CPI, retail, wholesale, producer and national accounts deflators.
- Document whether the missing 1990 figure represents a discontinuation, territorial change, move to a unified regime or simply an omission. Record any 1990 bridge evidence with exact location and scope. Do not extend the local index based on a shared city name or substitute Sana'a, North Yemen or modern Yemen.
- Find publisher or series-specific reuse terms. Report copyright or access restrictions and unknown terms separately. Use public access or lawful library routes. Include a short quotation from the method or a named row and cell for each material claim, precise page and URL, access date and calculation for any derived figures.

## Acceptance

1. Give an explicit disposition for 1965–1974, the 1976–1981 vintage overlap, the 1985–1986 seam, 1989–1990 and nationwide versus Aden cover. If evidence is unavailable, name the exact titles or issues sought, search route, result and next lawful way to retrieve it.
2. Return an evidence register and CSV for incremental observations or essential comparison cells, with vintage, date, geography, population, source measure, index value, base, frequency, exact locator, rights and status. Use separate rows for incompatible editions and mark derived values. Do not interpolate.
3. Give a geographic recommendation and cite the basis for each permitted join, or present the panels separately. Report newly evidenced and conditionally eligible years by geography. Quantify the existing absence and give at least one within-vintage YDD purchasing-power example and one overlap sensitivity. Explain why percentage change from no app result is undefined, and identify the risk to correct existing Yemen results.
4. Use grades A Official, B Secondary, C Uncertain, D Rough and E Order of magnitude. Grade by provenance, scope and method. All decisions are recommendations for local verification. Include the full Markdown and CSV in your answer.
