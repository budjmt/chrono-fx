# R-034: English day wages 1351–1914 under an open licence

Research report, 2026-12-08 | ChronoFX | Researcher: ChatGPT (GPT-6.2)

Suggested repository location: `docs/research/investigations/R-034-english-day-wages/REPORT.md`. This is a research handoff, not a change to production data. Status recommendation: **open — useful partial results; acceptance criteria not yet met**. All URLs below are portable references; consulted 2026-12-08 unless described as an unverified lead. No raw research downloads retained. The supplied CONTEXT, BACKLOG (R-034), PROTOCOL §§5–7, REPORT-TEMPLATE, and spec §§4.1, 6.3 and D11 govern this report. No repository commit or live conversion was verified.

## 1. Headline findings

1. **Do not splice the existing 1342–50 summer statutory ceiling (1½d/day for a mason's servant, tier D) to an observed national wage series.** No comparable actual payment on both sides of that boundary was verified. The legal maximum measures something different from a market wage. Neither an apparent numerical match nor a later legal assessment establishes a join.
2. **Pilot, 1351–1500:** a public-domain-era printed compilation gives 3d/day without food for 1351–1400 and 4d/day for 1401–1540. These are broad agricultural estimates, not annual observations or direct mason's-servant rates. An especially promising independent actual-pay lead is the 1482 Stebbing estate account, BL Add Roll 66051; the modern published table's text layer gives a male modal 4d, but reuse and page-image verification are unresolved. Westminster chapel accounts straddle 1350/51 and are the priority for a true join investigation.
3. **1501–1750:** the strongest immediately reusable evidence is Paker, Stephenson & Wallis (2023), CC BY 4.0: directly employed general construction labourers at St Paul's, London, usually 16d winter and 18d warmer season, in surviving accounts spanning 1672–1748. A subsequent study identifies a 14d winter exception in 1676/7 and the first study specifies archival gaps. Do not publish an unbroken annual sequence from the summary. An independent Kent household-account transcription reports 12d commonly and 9d less often in 1659–70.
4. **1751–1914:** local printed wage evidence includes Surrey 1780 (16d winter, 18d summer), Eden's 1796 enquiries as reproduced by Curtler, Kent 1849 (24d), and Isle of Axholme 1901/1903 (33d/36d). These are candidate local anchors, not a continuous national series. A CC BY-SA dataset contains nineteenth-century masons' and other building labourers' hourly/weekly rates, with a companion hours dataset; no defensible daily values were extracted. The 1914 parliamentary estimate is weekly, England **and Wales**, not a daily observation.
5. **Decision:** preserve the baseline with its statutory/seasonal qualification; retain the source-specific evidence below; propose CC BY seasonal St Paul's records and public-domain dated local observations for review as separate proxy measures. No default national `X-XWG` annual series, no automatic interpolation across the medieval join, no production-ready annual observations in this report. The 564-year scope remains unfilled as a comparable continuous series.

## 2. Method and conventions

- Scope packets are independent evaluations of evidence, not sequential extrapolations. The same printed table is not a second independent source simply because it straddles 1500. Independent here means different underlying employer/household records or survey, not a different edition or reconstruction of the same records. England-only observations are distinguished from England-and-Wales or British compilations.
- Original denominations retained. `d` means old sterling penny, `s` shilling; 12d = 1s, 240d = £1 (spec glossary). Normalization `d/day = 12*s + d`; `GBP/day = d/day / 240`. No new pence, silver-weight adjustment, inflation index, annual income, or modern standard workday is substituted. Dates are source date labels, not publication dates, except where explicitly stated.
- An observation may be a quoted actual day rate, a reported customary rate, an estimate spanning many years, a legal wage, or a derived rate. These are separate types. Unknown day length, diet, or season remains unknown. A daily wage is not a daily income on every day of the year. Exclude piecework, night shifts, tides, annual service, weekly wages and statutory rates from actual day-rate records unless a justified transformation is recorded.
- Verification labels: **HTML-read** means the source text or born-digital publisher article was opened; old-book HTML is a transcription, not an image check of the print edition. **Image-checked** means visually inspected PDF page. **Text-layer lead** means accessible PDF text but page image unavailable: not a verified transcription under PROTOCOL §5. **Catalogue lead** means no underlying data inspected. A licence finding is separate from a historical quality finding. Source-level open access alone is not a redistribution licence.
- Proposed tier applies to the *measure as described*, not automatically to a generalized England conversion: B = reliable secondary local actual-pay summary, C = geographically/occupationally limited proxy or incomplete remuneration, D = coarse/reconstructed broad benchmark or doubtful comparability. E is reserved for order-of-magnitude uses or permissible sparse interpolation, not a device for silently joining different populations. No new observation is tier A simply because an archive or Parliament publishes it.
- Historic published texts are evaluated for reuse of factual observations, not for rehosting modern scans, electronic editions or trademarks. Public-domain status of old works is assessed separately from host terms and modern edition rights; verify jurisdictional/third-party restrictions before distribution. Licence quotation unavailable means **unknown**, not permission.

## 3. Source and licence register

### 3.1 Sources read and used as evidence or benchmark

| Key | Bibliographic reference and locator | Licence evidence (short quotation; URL) | Reuse decision / access |
|---|---|---|---|
| C | Curtler, W. H. R. (1909). *A short history of English agriculture*. Clarendon Press. Appendix I, LABOUR table (footnote 754); Surrey labour table (fn 766); narrative on Eden's 1796 enquiries (fn 522). [HTML, PG 16594](https://www.gutenberg.org/files/16594/16594-h/16594-h.htm). | PG [permission policy](https://www.gutenberg.org/policy/permission.html): “public domain in the US”; 1909 original is a public-domain-era publication. Individual catalogue URL `/ebooks/16594` failed on this pass. | Old factual tables/short quotations are candidates for public distribution after checking print original and jurisdiction; not a CC-licensed dataset. HTML-read, no printed-page image. Do not copy ebook branding or assume rights for all PG materials. |
| R | Rogers, J. E. Thorold (1884). *Six centuries of work and wages: The history of English labour*. Chapter XII, Labour and Wages. [Historical text transcription](https://medieval.pubpub.org/pub/6cent-chap12/release/1). | Original 1884 publication is public-domain-era; no specific licence for this modern web transcription verified. | Use original old edition for factual extraction; benchmark here. Curtler's compilation depends on Rogers; not an independent corroboration. |
| L | Larking, L. B. (1850, February 9). Note on wages, *Notes and Queries*, no. 15, pp. 225–226. [Issue transcription, PG 11929](https://www.gutenberg.org/cache/epub/11929/pg11929-images.html). | [Item catalogue](https://www.gutenberg.org/ebooks/11929), “Public domain in the USA.” [PG policy](https://www.gutenberg.org/policy/permission.html). | Eligible factual extract, subject to original image/edition check. Original issue read as HTML; household manuscript not seen. |
| P | Paker, M. M., Stephenson, J. Z., & Wallis, P. (2023). Job tenure and unskilled workers before the Industrial Revolution: St Paul's Cathedral 1672–1748. *Journal of Economic History, 83*(4), 1101–1137. [DOI](https://doi.org/10.1017/S0022050723000347); [publisher full text](https://www.cambridge.org/core/journals/journal-of-economic-history/article/job-tenure-and-unskilled-workers-before-the-industrial-revolution-st-pauls-cathedral-16721748/E7593739FE3F57B9900E813D7D160175), Historical Context and Data, fn 9. | Publisher: “Creative Commons Attribution licence”; [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). | **Yes for published summary data**, with author/title/DOI, licence and changes attributed. Article HTML-read. Replication files have their own terms, see P-data below. |
| P2 | Paker, M. M., Stephenson, J. Z., & Wallis, P. (2025; online 2024). Nominal wage patterns, monopsony, and labour market power in early modern England. *Economic History Review, 78*(1), 179–206. [DOI/full text](https://onlinelibrary.wiley.com/doi/10.1111/ehr.13346), §II and fig. 1, fn 28. | Wiley page labels article “Open Access”; exact CC licence not verified on the accessible page. | Benchmark and exception check; no bulk republication cleared here. Same St Paul's archive as P, not independent. Other sites in fig. 1 are independent employers but values not extracted. |
| S | Slater, G. (1907). *The English peasantry and the enclosure of common fields*. Archibald Constable & Co., p. 58, Isle of Axholme discussion. [PG 55643](https://www.gutenberg.org/files/55643/55643-h/55643-h.htm); [scan route](https://archive.org/details/englishpeasantry00slatuoft). | PG general policy above; 1907 original is public-domain-era; individual catalogue failed, exact electronic-edition licence not independently retrieved. | Eligible old factual observations subject to original image and jurisdiction checks; HTML-read. 1901 value quoted from Haggard, not independently read; 1903 direct enquiry. |
| H | UK Parliament. (1936, July 24). *Written answers*, Employment and Wages, Agriculture, §2 Agricultural Wages. [Hansard](https://hansard.parliament.uk/Commons/1936-07-24/debates/d6f53cf1-d085-4c3c-85f1-4106edbd5bae/WrittenAnswers). | [Open Parliament Licence](https://www.parliament.uk/site-information/copyright/open-parliament-licence/), v3.0; attribution “Contains Parliamentary information licensed under the Open Parliament Licence v3.0.” | Reusable parliamentary estimate with attribution, subject to licence exclusions; not a day wage. HTML-read. |
| G | Gilbert, D. R., & Southall, H. R. (2022 release). *Great Britain Historical Database: Economic Distress and Labour Markets Data: Wage Statistics, 1845–1906* [SN 4564, edition 1]. UK Data Service. [DOI](https://doi.org/10.5255/UKDA-SN-4564-1); [catalogue](https://datacatalogue.ukdataservice.ac.uk/studies/study/4564?id=4564); [documentation index](https://doc.ukdataservice.ac.uk/doc/4564/mrdoc/UKDA/UKDA_Study_4564_Information.htm); [wages codebook](https://doc.ukdataservice.ac.uk/doc/4564/mrdoc/pdf/wages.pdf). | Catalogue search result: “Creative Commons Attribution-ShareAlike 4.0 International Licence.” Full catalogue page did not render; corroborated by creators' [2022 release announcement](https://visionofbritainblog.wordpress.com/2022/10/20/new-releases-of-our-data-at-the-uk-data-service/). [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/). | Strong open-data candidate; confirm actual downloaded file licence before shipping, attribute and license adapted data compatibly (separate data pack if appropriate). Codebook PDF page 2 visually checked; rows not accessed; no daily data certified. |
| GH | Gilbert, D., & Southall, H. R. (2022 release). *Great Britain Historical Database: Economic Distress and Labour Markets Data: Hours of Work Statistics, 1900–1913* [SN 4565, edition 1]. UK Data Service. [DOI](https://doi.org/10.5255/UKDA-SN-4565-1); [B2FIND metadata](https://b2find.eudat.eu/dataset/32a8d058-ee4d-55b7-b59f-3c1b7baebc27); [original series notice](https://doc.ukdataservice.ac.uk/doc/3710/read3710.htm). | Metadata rights field: “Creative Commons Attribution-ShareAlike 4.0 International”; no registration needed. | Candidate companion; confirm native metadata and file. Not evidence of daily hours until inspected; dates and occupations may fail to overlap. |
| CL | Clark, G. (2010). *The macroeconomic aggregates for England, 1209–1869*. Research in Economic History. [Author's data page](https://faculty.econ.ucdavis.edu/faculty/gclark/data.html), rows Nominal and Real Wages; Farm Day Wages; related papers. | No redistribution licence found on opened data page; supplied baseline also says no open licence. | Benchmark only, no copying full series. Author lists farm annual 1670–1869 and earlier quinquennial data; different from year-by-year claims. Raw workbook not checked. |
| WJ | Whittle, J., & Jiang, L. (2024). Gender, wages and agricultural day labour in England, c.1480–1680. *Agricultural History Review, 72*(2), starting p.169; tables 1, 2, 8, 9 (p.185). [Publisher PDF](https://www.bahs.org.uk/AGHR/ARTICLES/72_2_Whittle%26Jiang.pdf). | No CC or other redistribution terms verified; free access does not suffice. | **Text-layer lead / benchmark only.** Publisher PDF opened but screenshots for PDF pages 6 and 17 (zero-based 5 and 16) returned access errors. No extracted series approved. |
| CDG | Claridge, J., Delabastita, V., & Gibbs, S. (2024). (In-kind) wages and labour relations in the Middle Ages: It's not (all) about the money. *Explorations in Economic History, 94*, 101626. [DOI](https://doi.org/10.1016/j.eeh.2024.101626); [KCL repository](https://kclpure.kcl.ac.uk/portal/en/publications/in-kind-wages-and-labour-relations-in-the-middle-ages-its-not-all-2/); [Mannheim repository](https://madoc.bib.uni-mannheim.de/67980/). | KCL metadata: “Licence: CC BY”; Mannheim metadata specifies CC BY 4.0. | Reusable paper subject to attribution; raw dataset licence unknown. Abstract read, publisher full text failed. Evidence for remuneration caveat, not eligible day-rate data. |

### 3.2 Further candidates — not cleared for inclusion

| Key | Source / route and scope | Licence finding and ruling | What was attempted / what would settle it |
|---|---|---|---|
| PBH | Phelps Brown, E. H., & Hopkins, S. V. (1955). Seven centuries of building wages. *Economica, 22*(87), 195–206. [JSTOR title search](https://www.jstor.org/action/doBasicSearch?Query=Seven+Centuries+of+Building+Wages). John Munro, [research data](https://www.economics.utoronto.ca/munro5/ResearchData.html), revised PBH series. | No open redistribution licence established; same project ruling as baseline. **Check only** if lawfully accessed. | Searched title and author's data site; no original tables or workbook reviewed in this pass. Obtain paper, definitions and rights statement from rights holder; Munro's source LSE PBH working papers, box Ia 324, is not independent evidence if derived from same accounts. |
| RA | Rogers, J. E. Thorold (1866–1902). *A history of agriculture and prices in England*, vols. I–VII. Oxford, Clarendon Press. Vols I/II 1259–1400; III/IV 1401–1582; V/VI 1583–1702; VII 1703–1793. [Vol II catalogue](https://books.google.com/books?id=dfmVsQj5I2AC); [BHL bibliography](https://www.biodiversitylibrary.org/bibliography/18868); [Commons scan record](https://commons.wikimedia.org/wiki/File:A_history_of_agriculture_and_prices_in_England_-_from_the_year_after_the_Oxford_parliament_(1259)_to_the_commencement_of_the_continental_war_(1793)_(IA_ahistoryagricul08rogegoog).pdf). | Commons scan record rights: “free of known restrictions under copyright law”; old printed originals likely PD. Verify volume-specific record. | BHL inaccessible; Cornell vol. I scan text opened only partly and screenshot failed. No original wage cells certified. Obtain vol II wage tables for 1342–1400 and vol IV for 1401–1500 first, then vols VI/VII. Do not treat scan title alone as proof of volume identity. |
| WEST | Ayers, T. (ed.), & Jurkowski, M. (trans.) (2020). *The fabric accounts of St Stephen's Chapel, Westminster, 1292–1396*. Boydell Press. [Publisher preview](https://api.pageplace.de/preview/DT0400.9781787446151_A43370289/preview-9781787446151_A43370289.pdf); [TNA E 372/197 rot.47–47d (1346–1351) edition entry](https://www.cambridge.org/core/books/abs/fabric-accounts-of-st-stephens-chapel-westminster-12921396/e-372197-rot-4747d-30-sept-1346-to-20-june-1351/37B02769CD81E2B53C4EEFC2749147FB). | Modern edition licence unknown; original medieval record separate from modern translation/editorial rights. | Search index indicates seasonal schedules and tables 5a–c, but PDF preview open failed; no page image or rates certified. Request original records (see §4), archival access/rights, or licensed transcription; do not ship modern tables as found. |
| STEB | British Library, Add Roll 66051 (1482), Porter's Hall manor, Stebbing, Essex. [Archive catalogue](https://searcharchives.bl.uk/catalog/040-002202799). | Record-specific image/use terms not verified. Original medieval account factual contents potentially reusable; modern transcription rights separate. | Catalogue identifies harvest-week payments. Need manuscript images, dates and all entries underlying WJ's annual sample; confirm whether additional folios/records are needed. No manuscript inspected. |
| P-data | Paker, Stephenson & Wallis (2022), replication for P. [openICPSR DOI](https://doi.org/10.3886/E182784V1). | Unknown, not inferred from CC BY article. | DOI route attempted; no accessible data file obtained. Download data, codebook, period identifiers, terms and exclusions; record checksum. |
| P2-data | Paker, Stephenson & Wallis, replication for P2, [openICPSR v1 DOI](https://doi.org/10.3886/E198145V1), [deposit page](https://www.icpsr.umich.edu/sites/icpsr/view/studies/198145/versions/V1). | Search-index metadata says “Creative Commons Attribution 4.0 International”; native page did not expose full metadata/files. Provisional, not approved yet. | Article explicitly links deposit; acquire file-level rights, wage series and underlying citations. Best route for independent London employer observations and St Paul's exception. |
| ED | Eden, F. M. (1797). *The state of the poor*, 3 vols. [Internet Archive catalogue search](https://archive.org/search?query=title%3A%22The%20state%20of%20the%20poor%22%20AND%20creator%3AEden). | Original 1797 work PD-era; specific scan rights not examined. | Located through C's fn 522; original county survey page cells not verified. Retrieve actual parish/county pages and distinguish survey date, annual/weekly/day rate, food. |
| HH | Haggard, H. R. (1902 publication-era). *Rural England: Being an account of agricultural and social researches carried out in the years 1901 and 1902*, vol. II. [Google Books catalogue](https://books.google.com/books/about/Rural_England.html?id=ozIPAAAAYAAJ); [Internet Archive search](https://archive.org/search?query=title%3A%22Rural%20England%22%20AND%20creator%3AHaggard). | Original old edition PD-era; edition-specific rights not verified. | Search surfaced catalogue but wage passage not independently opened. Check Isle of Axholme chapter (Slater cites vol II pp.186 and 194 for nearby passages; exact wage page unknown). |
| AH | Allen, R. C. (2001). The great divergence in European wages and prices from the Middle Ages to the First World War. [Publisher article](https://www.sciencedirect.com/science/article/pii/S0014498301907752); van den Hout, B. (2023), *Historical Prices and Wages Dataset*, v2, [IISH handle](https://hdl.handle.net/10622/VY7UY3). | No applicable raw-data redistribution licence verified. | IISH file endpoint `https://datasets.iisg.amsterdam/file.xhtml?fileId=13680&version=2.0` challenged access; no rows verified. Confirm file, upstream sources and terms; do not confuse nominal wages with welfare ratios. |
| CLIO | Clio Infra, [Labourers' Real Wage](https://clio-infra.eu/Indicators/LabourersRealWage.html). | Project context describes Clio Infra as CC0; specific series licence not independently confirmed here. | Indicator is a real-wage/subsistence ratio, not native old pence/day; unsuitable unless separately sourced nominal inputs exist. No numerical data taken. |

The source register intentionally distinguishes a rights quotation from a rights conclusion. Unknown entries cannot supply the requested licence quotation; those are unresolved rather than invented. No claim that all potentially relevant English archives were searched.

## 4. Packet A — pilot 1351–1500

### 4.1 Public-domain-era broad evidence (not annual observations)

C, Appendix I, LABOUR, column **“Labourer per day without food.”** The original table has no county or sample count per cell. In prose Curtler also cautions that few labourers were paid in that way; annual service and piecework were common. The table is a summary derived from Rogers, with alterations (fn 754). The narrative date bins differ slightly from the appendix; use the table bins, not silently reconciled dates.

| Record ID | Original date label | Original cell | d/day | Locality/occupation/day | Remuneration and season | Proposed tier / disposition |
|---|---|---:|---:|---|---|---|
| C-0 | 1261–1350 | 2d. | 2 | England, ordinary agricultural labourer, paid day; hours unknown | Without food; broad period, prose all-year estimate | D, benchmark covering baseline period only |
| C-1 | 1351–1400 | 3d. | 3 | Same | Same | D, broad period estimate only |
| C-2 | 1401–1540 | 4d. | 4 | Same | Without food; season not tabulated | D, broad period estimate, straddles next packet; do not truncate and pretend new observation |

These three are three published summary cells, not 280 separate yearly records. C-1 and C-2 cover the entire pilot in the *weak sense* of period estimates. They supply no specific dated male day payment in a named locality. A duration midpoint would be researcher-invented, not an observation. Do not silently create `AnnualSeries.anchors` at 1375 and 1470 or fill every year with the summary.

R, ch XII, describes roughly 4d agricultural daily pay and 6d in harvest and discusses the worker assisting a thatcher/tiler/mason as earning near agricultural ordinary rates. The same Rogers source family underlies C. This makes C's proxy plausible, not independent proof of a mason's servant's 1351 wage. R's old edition and the underlying account should be checked before using any additional numerical points.

### 4.2 Independent dated record lead: Stebbing, 1482

WJ, table 9, p.185, male wage modal row, PDF text layer: Stebbing, 1482, 4d over 150.5 days (56.4%); second mode 1.5d over 39 days (14.6%). This is a specific extract to verify, **not an image-checked or licence-cleared observation**. The same table has a female mode of 3d. Table 9 uses shading for food/drink and some weekly pay is converted using 5.5 days; the available text layer cannot recover shading or identify whether these particular cells are direct rates. Table 2 explicitly says only day-paid work included, but table 9 needs its own definition checked. Table 2 includes 410.5 person-days for Stebbing; the actual distribution is not an annual wage. The BL catalogue independently identifies the original record as an account of harvest-week payments, not a confirmation of these rates. The article states that the Stebbing account does not record the month of work. Reconcile the catalogue's harvest wording with WJ's sampling frame before interpreting season.

- Comparison only: modal 4d is numerically equal to C-2 and 166.7% higher than baseline; second mode 1.5d equals baseline numerically. Neither constitutes a join: dates 132+ years apart, occupation/season/pay definition differ, and the source is not yet cleared.
- Highest priority: inspect BL Add Roll 66051 with associated folios and the publisher's p.185 image; determine which payments are day wages, their actual tasks, food, date and coverage, and whether WJ's data deposit has explicit redistribution permission.

### 4.3 Westminster: closest prospective overlap

WEST is the better route for a contemporary building-labour comparison. Request the following original accounts, not only the modern edition's summary:

| Archive key | Date of edition entry | Route / required inspection |
|---|---|---|
| TNA E 372/197 rot.47–47d | 30 Sep 1346–20 Jun 1351 | Publisher entry in WEST register; locate actual payment records on both sides of the legal boundary |
| TNA E 101/471/6 | 21 Jun 1351–25 Aug 1354 | [Edition entry](https://www.cambridge.org/core/books/abs/fabric-accounts-of-st-stephens-chapel-westminster-12921396/e-1014716-21-june-1351-to-25-aug-1354/2243781B54ECF2122955FCF33F92328C); verify gaps in surviving entries |
| TNA E 101/471/11 | 30 Sep 1353–20 Sep 1354 | [Edition entry](https://www.cambridge.org/core/books/abs/fabric-accounts-of-st-stephens-chapel-westminster-12921396/e-10147111-30-sept-1353-to-20-sept-1354/9817E7DC528BC9763D917DDAFB1E5DC2); verify actual daily wage and season |

Search-index extracts from WEST point to differences in seasonal treatment around 1351–54 and comparison with statute. PDF access failed; do not treat snippets as transcribed amounts. A valid bridge requires the same kind of worker (assistant/general labourer, not master mason), cash/in-kind and working unit, ideally summer before and after the boundary. Even a perfect match of two actual rates does not convert the supplied ceiling into an actual observation. An actual pre-1351 anchor would be a distinct measurement and a possible later replacement, not an unlabelled correction.

CDG's repository abstract reports the transition from in-kind remuneration toward cash in the 1370s. That independent research reinforces the risk of comparing cash-only medieval figures with total remuneration. It does not supply an eligible day-rate series in this pass. Long-term *famuli* cannot be converted by dividing annual remuneration by an assumed number of working days.

**Pilot disposition:** partial; broad public-domain-period benchmarks located, dated actual-payment leads identified, no production-ready dated observation or compatible 1342–50 join verified. Do not close R-034 on this basis.

## 5. Packet B — 1501–1750 (independent evidence assessment)

### 5.1 Broad estimates from the Rogers/Curtler family

Same column and table as §4.1; not independent observations. Hours and locality not specified; without food, nominal day rate; season unspecified.

| Record | Original period | Original amount | d/day | Tier and decision |
|---|---|---:|---:|---|
| C-2 | 1401–1540 | 4d. | 4 | D, same single cell as pilot |
| C-3 | 1541–82 | 6½d. | 6.5 | D, period proxy only |
| C-4 | 1583–1640 | 8½d. | 8.5 | D, period proxy only |
| C-5 | 1640–1700 | 10d. | 10 | D, period proxy only |

1640 occurs in both printed bins, a real ambiguity; do not choose one arbitrarily. None of these intervals is a certified daily-pay series. Curtler's statutory assessments narrative also cites Rutland 1564 and 1610 (6d winter / 7d summer; 1564 harvest higher), and Bury St Edmunds 1682 (10d winter / 12d summer). These are **legal assessments** (C chapter dealing with 1540–1600, fn 247, 249, 251), not independent observed wages. Exclude from actual-pay data. These details are context, not proposed observations.

WJ has thirteen further dated account samples in this packet: Wollaton 1523/4, Middleton 1524, Wollaton 1541 and 1565/6, Smithills 1583, Althorp 1599/1600, Gawthorpe 1605, Hunstanton 1613/14, Ashton 1632, Payhembury 1644/5, South Ormsby 1653/4, Eaton 1665/6, Swarthmoor 1674 (tables 1–2, pp.175–176). Independent gentry records rather than extrapolation from pilot. No values transcribed here because table image/rights unresolved; obtain table 9 and original account references. Note that the authors exclude skilled craftsmen and their servants/apprentices, but include unspecified unskilled helping work. Thus this is not a direct series of masons' servants.

### 5.2 Kent: independent rural evidence (L)

Larking, *Notes and Queries* no.15, p.225 (p.226 states that the modern rates came from local farmers). He transcribes Sir Roger Twysden's household book, compares with Dering household books, and discusses Kent. Original excerpt: “common labourers, generally 1s. per day; sometimes, but less frequently, 9d. per day”.

| ID | Date precision | Locality / occupation | Native rate | d/day | Season/day and remuneration | Tier and decision |
|---|---|---|---:|---:|---|---|
| L-1 | 1659–1670, reported across same period | Kent; common labourers | 1s/day | 12 | Season, hours and food unknown; cash rate, possible additional provisions | C local customary/modal benchmark; no exact-year anchor |
| L-2 | Same | Same | 9d/day | 9 | Same; less frequent | C alternative, not independent observation or annual minimum |

The source itself speculates about extra food especially in harvest, and cannot settle it. Keep `in_kind=unknown`; do not mark as no food. The exact household locality and original entries should be verified. The 12d is 20% above C-5 (10d) and 9d is 10% below, but underlying dates/food/aggregation differ. These are an independent household-account check on the broad level, not precise validation of every year.

### 5.3 London St Paul's actual day rates — best open evidence

P, Historical Context and Data (publisher HTML), explicitly general male labourers hired by the cathedral clerk, moving materials, rubbish, mixing mortar, assisting contractors. Specialist masonry workers hired by subcontractors are not included. Source excerpt: “16d. per day” and “18d. per day”; the cathedral did not supply food or beer. The article reports 402 accounting periods, 1,033 identified labourers and 21,793 entries; 14% of entries night-watch shifts, to exclude. Accounting periods are not necessarily calendar years (many monthly, some quarterly or annual). P2 §II identifies a short lower-rate exception.

| ID | Date scope | Locality / occupation | Original rate | d/day | Working day / remuneration / season | Tier and proposed disposition |
|---|---|---|---:|---:|---|---|
| P-W | P accounts 1 Oct 1672–24 Jun 1748; P2 explicitly confirms usual schedule 1676–1748 | London, St Paul's, directly employed general building labourer | 16d/day | 16 | Actual daytime work; hours not stated, cash only, late Oct–early March normally | B local schedule; C as England proxy; **eligible CC BY summary, not an annual mean** |
| P-S | Same | Same | 18d/day | 18 | Daytime, hours not stated; cash only, March–early Sep and warmer season as described | B local schedule; C as national proxy; eligible CC BY summary |
| P-X | Dec 1676–Mar 1677 (P2 §II, fn 28) | Same | 14d/day | 14 | Winter exception; cash, hours unknown | B local published finding but P2 rights not cleared; verify from P/P2 raw records before inclusion |

**Critical temporal limitations:** P fn 9 gives missing-account periods October 1674–October 1675 and June 1710–June 1714. The body describes these as two- and three-year breaks, which does not literally match the endpoint differences; preserve exact stated dates and verify actual accounting intervals. Calendar years 1674, 1675, 1710 and 1714 may be partial; 1711–1713 lack intervening accounts on these dates. 1672 and 1748 are partial endpoint years. The spring/winter wording is not exact month-boundary evidence, and September–October cannot be assigned a rate based on an invented boundary. P2's 1676/7 exception means P's almost-uniform description is not a licence to use 16d for every winter. Source summaries cannot establish complete per-year coverage or actual days-worked weights.

**Potential conversion approach:** retain two named seasonal benchmarks plus exceptions and provenance. If an explicitly annual day-weighted average is requested, derive from verified actual day entries: `sum(cash_pay_d_for_eligible_day_work) / sum(eligible_paid_days)`, group by calendar year only if dates permit. Split accounting periods crossing years only where actual day distribution known; otherwise preserve period or exclude from annual output. Remove night watch, foreman pay, subcontract payments and piecework, distinguish rates from actual paid-days averages. Count rows, days, unique workers and missing periods; preserve duplicate handling. A midpoint of 17d is merely equal-weight seasonal scenario, not an observed average. No such midpoint recommended for shipment here.

P2 fig.1 provides archive keys for independent checks: London Metropolitan Archives (LMA) CLC/313/I/B/003/25473, 10–43 for St Paul's (same source as P); Westminster Abbey Muniments 34513; Westminster wages via Gilboy pp.254,258; Greenwich TNA ADM 68/4; Tower TNA WORK 5; Royal Dockyards TNA ADM 102. London Bridge LMA CLA/007/FN/04/001-7 is per *tide*, not per day. Do not combine without matched work unit. The paper documents dispersion even among close London employers, undermining a single city rate. Data deposit P2-data may provide the original numeric records with an explicit CC BY licence once retrieved. No independent simultaneous numerical London check completed here.

**Packet B disposition:** strong open summary for a specified site; independent rural period benchmark; no verified nationwide annual series or early-modern bridge from medieval estimates. Preserve both measures separately.

## 6. Packet C — 1751–1914 (independent evidence assessment)

### 6.1 Dated local anchors

The following are eligible *candidate facts* from old printed works. None is a certified England-wide actual day-wage series; some are contemporary reported customary rates rather than individual payroll entries. All are cash amounts quoted in money; unreported perquisites must not be assumed zero. HTML transcriptions were read; for integration, check the old edition images and the original reports where applicable. Quoted amounts are native table cells or short source excerpts. Source C's Surrey table and Eden narrative are distinct underlying evidence from its Rogers-based medieval table.

| ID | Date | Locality; occupation | Native amount / quotation | d/day | Day, season, in-kind | Tier / decision |
|---|---|---|---|---:|---|---|
| C-SW | 1780 | Surrey, agricultural day labourer | 1s 4d (winter) | 16 | Day, hours unknown; winter; food unspecified | C local seasonal reported rate; C, Appendix I, Surrey labour table, fn 766 |
| C-SS | 1780 | Surrey, same | 1s 6d (summer) | 18 | Day, hours unknown; summer; food unspecified | C local seasonal rate; same table |
| C-EB | 1796 | Bedford, agricultural labourer | 1s 2d + beer | 14 cash | Day, hours unknown, harvest extras; beer unvalued | C cash-only local proxy; C, Eden enquiry narrative, fn 522 |
| C-ECF | 1796 | Cumberland, agricultural labourer | 10d–1s with food | 10–12 cash | Day, hours/season unknown, food included unvalued | C range, not total wage; same paragraph |
| C-ECN | 1796 | Cumberland, same | 1s 6d–1s 8d without food | 18–20 | Day, hours/season unknown; without food | C range; same paragraph |
| C-EH | 1796 | Hertfordshire, agricultural labourer | 1s 6d | 18 | Day, hours/season/food unknown | C local reported rate; same paragraph |
| C-ES | 1796 | Suffolk, agricultural labourer | 1s 4d + beer | 16 cash | Day, hours/season unknown; beer unvalued | C cash component; same paragraph |
| L-3 | 1849 | Kent, common labourer | “in 1849, 2s.” | 24 | Day as in comparison column; hours/season/food unknown | C contemporary local enquiry; L p.225 and p.226 farmer-information note |
| S-1 | 1901 | Isle of Axholme, historic Lincolnshire; agricultural day men | 2s. 9d. | 33 | Day, hours/season/food unknown | C local, Haggard quoted by S p.58; original Haggard passage unverified |
| S-2 | 1903 | Isle of Axholme; agricultural day labourer | “3s.” per day | 36 | Day, hours/season/food unknown | C local customary rate, S p.58 direct enquiry; expressly unusually high for rural district |

The 1796 Cumberland alternatives are especially valuable for methodological checking: matching low endpoints gives 18−10 = 8d, matching high endpoints 20−12 = 8d; that is an illustrative difference between two rate bands, not a verified value of each worker's food. The money-only rate without food is 50%–100% higher depending on endpoints compared (18/12−1 to 20/10−1). Do not add 8d to other locations' cash wages. No annual midpoint is recommended for either band.

Two data families independently report 16d winter and 18d summer (St Paul's 1672–1748 and Surrey 1780); this is exact nominal equality, but not a simultaneous or occupation-matched overlap. It cannot establish 1749–1779 pay or prove unchanged wages nationally. L-3 and L-1 originate from different evidence in the same article: farmer enquiry vs seventeenth-century household book. Their 2:1 ratio is a local nominal comparison, not a national trend. S-1 and S-2 are two separate enquiries cited by one author and are geographically comparable, but not controlled for season or food; 36/33−1 = +9.09%, not a national inflation rate. Preserve separate dates and uncertainty.

### 6.2 Open late-period dataset: wage and hours records

G's wages codebook, PDF page 2 (zero-based screenshot 1; page unnumbered in visible image), table `wages` and Occupations in the Table: **image-checked**. The field definitions explicitly say `WEEKLY_W` is weekly in pence and null for hourly, with `HOURLY_W` hourly in pence and null for weekly. `TEXT_W` is original text and may contain multiple rates. The occupational labels include `malab` (masons' labourers), `brlab` (bricklayers' labourers) and `pllab` (plasterers' labourers). `YEAR`, `TOWN`, `OCCUP` identify the series; no unique row key established. The documentation describes 26,953 records, 24 occupations and 87 towns across the 1845–1906 collection; the codebook's first-page metadata was read as text, not image-verified. The underlying source is Board of Trade Labour Department material on wages and hours plus other sources for selected occupations. Not all towns, years or occupations are populated; collection counts are not target-record counts.

This is an unusually good **licence-compatible source family**, subject to final native file terms and share-alike compliance. It does not supply native daily rates. GH covers 1900–1913 at collection level only, so the maximum nominal overlap is 1900–1906 (7 years); actual town/occupation/year overlap is unknown. Raw files were not downloaded and no sheet/cell keys or target row counts are claimed. Recommended procedure:

1. Acquire SN4564 and SN4565 release 1, save licence and version, compute file hashes. Read both codebooks and original source definitions. Restrict geography to towns in historical England, exclude Scottish, Welsh and Irish observations; filter target occupations separately rather than pooling all trades.
2. Retain `TEXT_W`, `WEEKLY_W`, `HOURLY_W`, `YEAR`, `TOWN`, `OCCUP`, source and original record identifier. Reconcile multiple rates, ranges, numeric parsing and any default selection (documentation indicates the first of multiple rates is often used). Audit duplicates, nulls and units; do not choose lowest/highest silently. Determine whether rate is standard time rate, actual earnings, negotiated rate or official assessment; whether it includes allowances; whether hours are normal or actual.
3. Only match hours for the same year, occupation, location and pay basis. For a verified working-day length `h`, derive `w_d = hourly_w_d * h`. For a verified number of working days `n` corresponding to a weekly wage, derive `w_d = weekly_w_d / n`. If half-days exist, specify whether denominator is full-day equivalents or days attended. A weekly hours total alone does not establish days/week. Do not use 8 hours/day or 6 days/week automatically. No join across nonoverlapping years or unmatched occupational series.
4. For each candidate observation publish original inputs, derived result, record key, original unit, day definition and uncertainty. For verified normal-hour conversions propose C; if assumptions rather than actual hours are needed, keep as D scenario or exclude. Do not call a standard rate realized earnings. Preserve CC BY-SA attribution and redistribution licence on adapted data; do not automatically relicense the entire app.
5. Count coverage per England town/occupation/year; compare with independently sourced local rates at matching dates and with the 1914 benchmark only on comparable remuneration and working-week terms. Do not claim dataset extends to 1914 simply because the companion hours dataset ends in 1913.

**Download (manual step):** https://doi.org/10.5255/UKDA-SN-4564-1 and https://doi.org/10.5255/UKDA-SN-4565-1 — obtain tabular files and documentation, record original filenames in `.cache/sources/ukds-4564/` and `.cache/sources/ukds-4565/`. The exact download filename was not exposed and is intentionally not fabricated.

### 6.3 Endpoint 1914: official estimate, not a day wage

H, written answer 24 July 1936, agricultural wages, states that there are no precise actual-wage statistics and gives the following retrospective estimates for ordinary adult male agricultural workers immediately before the war. Reuse permitted under OPL; England and Wales combined, not England alone. Source quotation cells: “16s. 9d.” cash, “1s. 3d.” allowances in kind, “18s.” total average wage. Frequency weekly.

| Date | Measure | Native rate | Derived d/week | Disposition |
|---|---|---:|---:|---|
| 1914 prewar | Average weekly cash wage | 16s 9d | 201 | C estimate, benchmark only for day-wage task |
| Same | Value of in-kind allowances | 1s 3d | 15 | C imputed component |
| Same | Total | 18s | 216 | C estimated composite |

Derived illustration **if**, and only if, six equal full-day equivalents are assumed: 201/6 = 33.5d cash/day; 15/6 = 2.5d in-kind/day; total 36d/day. In-kind is 15/216 = 6.94% of total. Using five equivalents instead produces 43.2d/day total, 20% higher. These are scenarios, not observations: the source provides no matching workday denominator or England-only disaggregation. Reject as a published daily anchor. A same numerical value as S-2 (36d) does not validate either source against the other.

**Packet C disposition:** five distinct dated local observation labels (1780, 1796, 1849, 1901, 1903) with ten rate rows (including seasons and ranges), of varying completeness and independent underlying reports. Open hourly/weekly dataset located; 1914 benchmark found, but no verified daily denominator. No national annual sequence or complete 1914 endpoint.

## 7. Coverage map and disposition by target

Counts refer to inclusive calendar years in the requested scope, not observations. Broad intervals and source collection extents are not counted as verified annual coverage.

| Target | Calendar years | Evidence | Remaining gaps / disposition |
|---|---:|---|---|
| Baseline overlap 1342–50 (outside main scope) | 9 | Supplied statutory 1.5d; C-0 overlaps as broad 2d agricultural estimate; WEST archive spans boundary | No comparable actual-pay overlap certified. Keep existing D ceiling; no join. |
| 1351–1500 pilot | 150 | C-1/C-2 broad summaries, WEST 1351–54 lead, STEB 1482 lead | All 150 years lack certified local dated pay eligible for the proposed comparable series; period estimates available across entire pilot. |
| 1501–1750 | 250 | C-2 through C-5 broad to 1700, L-1/L-2 1659–70, P seasonal schedule across surviving accounts 1672–1748, WJ dated leads | 1501–1658: broad summaries/uncleared leads only; 1659–70 period not annual; 1671 no actual-pay evidence; 1672–1748 local schedule but no complete annual records, explicit archival breaks; 1749–50 no direct evidence. |
| 1751–1914 | 164 | Dated local candidates in 5 years; G 1845–1906 hourly/weekly collection, GH 1900–1913 hours; H weekly 1914 | No direct local dated anchors found in 1751–79, 1781–95, 1797–1848, 1850–1900, 1902, 1904–14 (159 years). These are gaps in this report, not proven absence of historical records. Even the 5 dated years lack a comparable national measure. |
| Clark | — | Author site confirms nominal/real and farm wage series | Check only, no open redistribution verified. |
| Phelps Brown–Hopkins | — | Identified classic series and Munro working-paper route | Check only, no open redistribution verified. |
| Older printed and primary accounts | — | C/L/S plus WEST, STEB, RA, ED, HH routes | Old factual rates potentially eligible; original source checks incomplete. |
| Open historical datasets | — | P article licensed, P/P2 replication leads, G/GH CC BY-SA metadata, CDG article CC BY | P summary shippable as specified; raw datasets not extracted/cleared; G/GH cannot yield native days. |
| Overall continuous comparable annual series | 564 | None verified | **0/564 certified national annual values; all 564 remain uncovered by that standard.** This does not negate the local and interval evidence. |

The strict count uses the proposed national, comparable, year-specific criterion; the looser local-date criterion counts the five late dates only, plus site-specific summary periods rather than individual annual observations. The full scope is 150+250+164 = 564. No synthetic filling was performed.

## 8. Comparison with existing app and numerical implications

### 8.1 Baseline and differences

The supplied baseline is the only current app wage value known in this investigation; `history.json`, source keys, commit hash and actual app results were not inspected. No other current observations are asserted missing from a live build. Compare C-0 with the baseline only as a **nominal, non-like-for-like** difference.

Derived formula: `percent_wage_difference = 100*(candidate_d_per_day / 1.5 - 1)`; `days_for_£1 = 240 / wage_d_per_day`. A negative change in days can occur with a positive change in wage because the denominator increases. Arithmetic is exact where displayed as a fraction; otherwise rounded.

| Observation / candidate | d/day | Difference vs 1.5d baseline | Days purchasable by £1 | Interpretation |
|---|---:|---:|---:|---|
| Existing 1342–50 (D) | 1.5 | — | 160 | At statutory maximum, not actual wage |
| C-0, broad 1261–1350 | 2 | +33.3% | 120 | Not valid replacement; overlaps baseline as broad estimate |
| C-1 1351–1400 | 3 | +100% | 80 | Broad agricultural proxy |
| C-2 1401–1540 | 4 | +166.7% | 60 | Broad agricultural proxy |
| L-1 1659–70 | 12 | +700% | 20 | Local common labourer, food unknown |
| P-X winter 1676/7 | 14 | +833.3% | 17.14 | Local exception, rights/record verification pending |
| P-W ordinary winter / C-SW | 16 | +966.7% | 15 | Different dated local rates, not national |
| P-S ordinary warmer / C-SS | 18 | +1100% | 13.33 | Same warning |
| L-3 1849 | 24 | +1500% | 10 | Kent local enquiry |
| S-1 1901 | 33 | +2100% | 7.27 | Axholme local |
| S-2 1903 | 36 | +2300% | 6.67 | Axholme local, high wage area |

If C-0 replaced the baseline mechanically, the nine baseline years could be affected (if all nine currently use the anchor): £1 would yield 120 rather than 160 days, −25%; in the opposite direction 160 days would cost 320d instead of 240d, +33.3%. No evidence supports that replacement. Existing correct statutory calculations must be preserved unless the measurement is explicitly changed. C-1/C-2 are not observations in 1351/1401 and may not be used to infer exact jumps at those boundaries.

### 8.2 Season and conversion sensitivity

For a money amount `A` in old pence, labour-day equivalent `D=A/w_source`; equivalent target amount `A_target = D*w_target`. This is a wage purchasing-power comparison, not market FX or CPI. Cross-place and across-century comparisons are explicitly proxy comparisons.

- For P's 16d winter and 18d warmer rate, wage difference +12.5%; a £1 amount buys 15 vs 13⅓ days (−11.11%). At 14d exception, £1 buys 17.14 days; incorrectly using 16d understates days by 12.5%. Exact affected payroll entries require the replication data.
- A 1342–50 £1 baseline gives 160 statutory-ceiling days. At P's winter 16d, arithmetic yields 2,560d = £10 13s 4d; warmer rate 18d yields 2,880d = £12. These are **illustrative conditional comparisons**, not verified conversions or a historically justified splice. A food/occupation/place mismatch and statutory source limit remain.
- At Surrey 1780, £1 represents 15 winter or 13⅓ summer day rates. At S-2's 1903 Axholme 36d/day these respectively give 540d = £2 5s and 480d = £2. This is cross-locality and season sensitivity, not English purchasing-power inflation.
- If the app expresses a day in today's US minimum-wage benchmark (R-035 baseline, eight hours at federal minimum), the labour-days multiplier changes in exactly the same proportion as above; no contemporary wage value or live app result is needed to establish the ratio. R-035 is a separate task.

### 8.3 Independent checks and limitations

| Pair | Numerical relationship | Independence and comparability |
|---|---|---|
| C-2 vs R broad 4d | Equal | Same Rogers source family, not independent |
| C-2 vs WJ 1482 male mode 4d | Equal (provisional) | Separate estate evidence; WJ image and rights not cleared, mode vs period estimate |
| C-5 10d vs L-1/2 12/9d | +20% / −10% | Independent household records; broad dates, food unresolved |
| P vs P2 | Usual 16/18 equal; exception 14d | Same accounts, correction/consistency check, not independent corroboration |
| P vs C-SW/SS | 16/18 equal | Independent underlying sites/dates, not simultaneous; no true join |
| S-1 vs S-2 | +9.09% | Separate enquiries in same locality; not controlled for day and season; Haggard original not checked |
| H weekly vs S-2 | Equal only under six-day assumption | Not comparable: England and Wales vs high-wage district, weekly vs daily, total vs uncertain cash |

No independent simultaneous, same-occupation, same-remuneration overlap with the 1342–50 baseline was established. This is a material acceptance shortfall, not a rounding issue.

## 9. Integration recommendation and verification handoff

No production changes authorized or made. The following is a proposal for the app team, not an executable patch. Suggested evidence records (not values to insert blindly in `AnnualSeries`):

```yaml
# CC BY published summary, proposed staging record; retain actual date limits and gaps.
source_id: PakerStephensonWallis2023
measure: unskilled_building_labour_day_cash
locality: London, St Paul's Cathedral
occupation: directly employed general labourer
coverage_start: '1672-10-01'
coverage_end: '1748-06-24'
frequency: seasonal schedule in surviving accounts
wage_winter_d_per_day: 16
wage_warmer_d_per_day: 18
hours_per_day: null
in_kind: none supplied by employer
missing_account_intervals:
  - '1674-10 to 1675-10'
  - '1710-06 to 1714-06'
exception_pending_verification: '1676-12 to 1677-03: 14d/day (P2)'
annual_values: null
licence: CC BY 4.0
url: https://doi.org/10.1017/S0022050723000347
locator: Historical Context and Data; footnote 9
cite: '16d. per day'
tier_local: B
tier_as_national_proxy: C
```

Staging representation is intentionally not an assumed repository schema. Keep source-native denomination and `GBP/day` normalization separate: 16/240 = 0.0666667 and 18/240 = 0.075 GBP/day. Verify whether the real `X-XWG` hub expects currency per day or days per currency; invert only if the schema requires, record units explicitly. Candidate staging location under the investigation folder, not production `scripts/data/sources/ancient.ts` until reviewed.

Suggested sequence of decisions:

1. **Baseline:** preserve 1.5d and D; ensure description says summer legal ceiling for mason's servant, not actual average wage. Recover the exact existing source quotation, locality and legal instrument from the repo, and check the original. Do not silently extend its validity.
2. **Pilot:** obtain WEST/RA/STEB records; verify page images and original wording; determine exact day and diet definitions. Add independently supported actual-pay anchor(s) only after the original and licence checked. A ceiling-to-actual comparison must be explicitly described; do not autojoin. If app supports only a national scalar and no occupation/season dimension, prefer withholding rather than flattening distinct rates. For C estimates, decide explicitly whether broad dated intervals are permitted as D proxies; not as 150 annual observations.
3. **Early modern:** verify P-data/P2-data, especially actual exception and account gaps. If usable, build exact site-specific annual aggregates with declared weights or present separate seasonal anchors. Find a second London institutional series with compatible dates and work unit. Rural L period is a separate proxy. Include author, publication, DOI, licence link and transformations.
4. **Late:** image-check old printed observations, recover original Surrey source fn 766 and Eden fn 522; compare geographically matched G records once their release/terms and working-day definitions are verified. Use only specifically approved facts. Keep 1914 weekly estimate in a benchmark register, not `X-XWG` daily values.
5. **Engineering review, separate from this research:** consult spec F9 (labour method shown when a side is pinned before 1500, only chosen explicitly), actual anchor/interpolation logic, `scripts/data/sources/ancient.ts`, `scripts/data/cite.ts`, `static/data/core/history.json`, `src/lib/domain/golden.test.ts` and `src/lib/data/source-context.ts`. Determine whether later wage coverage can be shown for two post-1500 pins; changing F9 is a product decision not requested here. Ensure sparse interpolation (tier E) does not bridge unrelated occupation, locality, legal/actual, or diet regimes by default. If no match, show unavailable rather than misleadingly interpolate.

### App-side tests and measurements required (not run)

| Check | Expected or measurement |
|---|---|
| Existing baseline regression | £1 at any of the existing covered years, if method available, 160 days at statutory ceiling; note/tier D retained; compare actual prior commit snapshots. |
| Candidate seasonal arithmetic | P-W 16d → 15 days/£1; P-S 18d → 13⅓; 14d exception → 17.142857, only if supported by selected record/date. Test inverse symmetry and units. |
| Gap and edge behavior | 1350/51, 1400/01, 1500/01, 1640 overlap, 1672 start, 1674–75 gap, 1676/77 exception, 1710–14 gap, 1748 endpoint, 1750/51, 1906/07, 1913/14. Confirm no invented annual values or fallback mislabelling. |
| Affected observations | Count changed existing `X-XWG` points, newly enabled labour conversions, newly interpolated years, per-tier changes and differences on all prior labour golden tests. Baseline nine-year maximum count conditional on actual data. Exact conversion-pair count unknown. |
| Method isolation | Verify CPI, wheat, barley, metal and historical FX outputs unchanged; labour must not silently become default. Existing modern and deep-history golden references should not change. |
| Licence/provenance | Source registration, quote match, source display, local/season/cash qualifications, attribution and share-alike as needed. Run `pnpm data:citations`, `pnpm data:validate`, applicable unit/golden tests; actual command availability verify in repo. |

## 10. Unresolved items and searches without usable result

The register in §3 records actual access routes and attempted retrieval. Additional priorities and negative findings:

- **Primary medieval records:** WEST preview inaccessible; modern edition rights unknown. The archive keys in §4 are concrete next requests. RA Cornell scan text was only partially accessible and page screenshot failed; BHL access failed. No original page numbers for uninspected wage tables fabricated. Download individual vols II/IV through a library or Commons item-specific scan, inspect the correct printed pages and record PDF page numbers. Historical account years may be Michaelmas-to-Michaelmas rather than calendar years; inspect printed prefaces and each account before assigning year.
- **WJ:** search of journal, project site and repositories located the 2024 article and project outputs but not a separately licensed dataset. Screenshot attempts failed at PDF page 6 and 17. Table 9 text-layer numbers in §4 are verification leads only; check printed page 185, including shaded food cells, and table 1 original sources. BL Add Roll 66051 archive route located. Ask University of Exeter Forms of Labour project (https://formsoflabour.exeter.ac.uk/outputs/) for the day-paid data and explicit redistribution terms.
- **CDG:** KCL/Mannheim repository metadata verified article licence. ScienceDirect full text inaccessible on this pass; obtain version of record and linked replication files to establish day-paid subset, if any, and its data licence. Do not annualize permanent farm service.
- **Statutory versus actual:** do not interpret wage-assessment schedules, including Tudor/Stuart county assessments, as actual remuneration. The legal document underlying the supplied 1342–50 anchor has not been independently reopened here; retrieve its exact repo citation before checking. The frequently indexed 1351 Statute of Labourers and the earlier ordinance are not interchangeable by title alone.
- **St Paul's:** publisher article and follow-up read, raw replication not obtained. **Download (manual step):** https://doi.org/10.3886/E182784V1 and https://doi.org/10.3886/E198145V1 — download replication packages, README, licence and data dictionaries into separate `.cache/sources/` directories with original filenames. Reconcile summary narrative and footnote gaps. No archival account images inspected.
- **Later evidence:** Haggard and Eden original scans not verified; their exact original page/record locators are unresolved. The source C table footnote 766 requires checking original Surrey source before integration. G/GH file extraction remains blocked by access; manual download in §6.2. Search for direct nineteenth-century official wage reports rather than assuming standard days (Board of Trade Labour Department source cited by G). No exact 1914 England-only daily wage found. A reported 1914 weekly figure remains benchmark only.
- **Known benchmarks:** Clark's site opened and coverage description read; no licence found. PBH and Munro routes identified, no permission obtained. Allen/IISH raw file challenged; no licence established. Clio labourers' real wage is not nominal currency/day. No bulk numerical observations from these restricted/uncleared sources are proposed.
- **Search scope:** targeted queries for Rogers volumes/printed wages, medieval building accounts, public-domain English agriculture texts, open-access wage research, rural wage records, St Paul's replication and UK Data Service wage and hours datasets. This was not an exhaustive catalogue-by-catalogue audit; for example no full county-by-county archive survey, Burnette raw-data audit or comprehensive nineteenth-century Blue Books extraction was completed.

## 11. Acceptance and final recommendation

| Requirement | Result |
|---|---|
| Pilot and two independent packets | Completed as separate evidence assessments; not completed as fully verified data packets. |
| Native rate, dates, locality, occupation, day, season, remuneration | Recorded where known; unknowns explicit. |
| Open licence / public-domain route for all candidates | Explicit CC BY for P, CC BY-SA metadata for G/GH, OPL for H, old publication routes for C/L/S. Other rights unknown and excluded from redistribution. Several exact file licences still require verification. |
| Original images and locators | G codebook p.2 image-checked; HTML text sources opened; printed book page images, WJ and WEST images not verified. No claim of complete primary verification. |
| Annual values or dated anchors | Seasonal actual-pay summary, broad period proxies and ten candidate local rate rows at five later dates; no certified comparable national annual data. |
| Independent overlap and join | Not established; precise reasons and archive routes provided. |
| App comparison and risk | Baseline arithmetic quantified; live repository/commit and actual affected counts not verified, app-side checks proposed. |
| Status | **Keep open.** Review P seasonal facts as best near-term addition; do not merge as a continuous England-wide series. |

The evidence supports a stronger local wage-measure research foundation, not a finished English labour purchasing-power chain. The central methodological decision taken in this report is to prioritize like-for-like observed cash day wages over apparent continuity, and to leave incomplete sources as benchmarks or leads rather than manufacture annual precision. That decision, the proposed tier choices, the absence of original image checks for old books, the missing raw datasets, and the lack of an app-side verification are explicitly disclosed for the user and integration agent to review.
