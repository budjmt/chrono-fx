# Historical use and dated valuations

[Additional dated evidence by type and region](DENSITY.md)
2026-12-23 · R-150, R-144 and R-146 · Research only

## Overall usage first

The first and last evidence here bound a search, not a continuous exchange
series. Approximate dates and open ends are intentional. The [machine-readable span register](data/usage.csv) keeps date precision explicit.
The four priorities
include two distinct metal currencies. Keep their histories separate.

| Currency | Region | Documented use and limits |
| --- | --- | --- |
| Copper mon | Japan | Imported copper cash from the mid-12th century. [One account](MON.md#medieval-gold-accounts) gives a disputed gold equivalent in 1232. The rice blocks start in 1240. The yen reform was in 1871. Some coins retained legal value under new units until 1953. |
| Made Beaver | Canadian fur trade | Standards reported from 1678. Named post evidence from 1706. Later token use at Bathurst Inlet after the post opened in 1936. Last trade unknown. |
| Amole | Ethiopia | Salt exchange reported around 525 CE. Cut bars documented by 1520–1527 and into the 20th century. No verified last year. |
| Manillas | South-eastern Nigeria | Regional evidence by 1505 at Calabar. Colonial withdrawal scheduled through 1949-03-31. Village payments reported until 1952. |
| Kissi iron rods | Sierra Leone, western Liberia and southern Guinea | Manufacture around 1880. [Guinea exchange](../R-146-metal-salt/LOCAL.md#forest-guinea) reported through 1946. No common withdrawal year identified. |
| Vaðmál | Iceland | An approximate ounce-unit reference around 1000 remains uncertain. Written law from 1117, valuation into the 17th century. The 1782 accounting reference is separate evidence for reckoning in ells. |
| Tribute cloth | Northern Ethiopia | Adowa and Antalow in 1805. Earlier and later limits remain unknown. |
| Regional cotton cloth | Tigre and Ethiopian highlands | 1770s accounts to 1905–1906 grey sheeting report. Several standards. |
| Regional iron money | Ethiopia | Sixth-century CE trade through separate reports including Sidamo in 1909–1911. |

## Evidence within the spans

* **Japan**. [Kyoto Table 2](data/kyoto.csv) has 18 consecutive twenty-year
  estimates covering 1240–1599. **Derived** 18 × 20 = 360 year labels.
  All are available for a local rice comparison. Keep the narrower [reference
  selection](GAPS.md#rice) unchanged. [Carpenter pay](data/mon-pay.csv)
  adds site-specific examples. [Edo schedules](data/edo.csv) support official
  comparisons. [Market midpoints](data/mon-selection.csv) cover 1733 and
  1736–1867 with three warnings. Leave 1600–1608 and the transition after the last full year
  before reform without a default. No medieval silver interpolation.
* **Made Beaver**. [Extra tariffs](../R-144-fur-textiles/data/extra-tariffs.csv)
  extend the [1733 and 1740 comparison](../R-144-fur-textiles/data/posts.csv).
  Keep the [1889 and 1893 dollar estimates](../R-144-fur-textiles/FOLLOWUP.md)
  separate from the goods and the later Arctic tokens.
* **Amole**. [Earlier regional ranges](../R-146-metal-salt/data/early-salt.csv)
  precede the [1805 cloth and salt quotations and 1842 route](../R-146-metal-salt/LOCAL.md#ethiopia-in-1805), the [1841–1842 route](../R-146-metal-salt/REPORT.md) and
  [1842 seasonal rates](../R-146-metal-salt/data/seasonal.csv).
  Retain [later reports](../R-139-missing-currencies/notes/africa.md#6-ethiopias-salt-bars-amole)
  as publication bounds. Before 1901 Adwa reports 48 bars per thaler,
  before 1925 Simien 8, before 1936 Lake Tana 3–5. The 1927 and 1928
  publications lack localities in the extract. No joins across markets.
* **Manillas**. [Market observations](../R-146-metal-salt/data/markets.csv)
  precede [typed withdrawal lots](../R-146-metal-salt/data/announcement.csv).
  A price in the market cannot validate a later redemption entitlement.
* **Kissi**. The two museum estimates below conflict. Show the reported bundle
  convention for cattle comparisons. [Separate cash evidence](../R-146-metal-salt/LOCAL.md)
  gives about 12 rods per shilling in Popalahun in 1891 and 10 per British
  shilling in north-western Liberia in 1923. Guinea has centime valuations.
* **Textile payments**. [Local evidence](../R-144-fur-textiles/LOCAL.md)
  adds Icelandic schedules and accounts from the 12th century, 1243, 1253,
  1399 and around 1400, plus two Ethiopian markets in 1805.
* **Vaðmál**. Keep the [Grágás payment standard](../R-144-fur-textiles/REPORT.md#iceland),
  the [1413–1426 foreign goods schedule and 1782 account](../R-144-fur-textiles/FOLLOWUP.md)
  in separate records. Only the first describes an accepted legal cloth piece.

## Japan

[Bank of Japan Currency Museum, Medieval Times and Modern Times](https://www.imes.boj.or.jp/cm/english/history/content/)
places the inflow of Chinese copper in the “middle of the 12th century” and
dates the “New Currency Act” to 1871. Earlier minting and the intervening
commodity phase are outside this series. Preserve the catalogue's [1336–1891
scope](../../../../scripts/data/sources/ancient.ts#L2387) for now. Its endpoints
do not establish the first recorded mon or last lawful coin.

[Bank of Japan, 三貨公定相場](https://www.imes.boj.or.jp/cm/history/edojidaino1ryowa/)
gives “1609年～”, “1700年～” and “1842年～” for the three official standards.
The caution “実際には毎日変動しました” says actual rates varied daily.
The museum’s English history also displays the first two ratios
within the same institution. Tier B for official conventions. **Derived**
upper labels use the next change year minus one, including the 1871 reform
as a conservative cut-off. Changes within a year are unresolved. One ryō is
4,000, 4,000 and 6,500 mon respectively. Silver monme per ryō are 50, 60
and 60. Do not convert to grams. The museum reports market rates above
8,000 mon late in the period. Never label the schedule a market average.

[History Q&A, answer on Kan'ei Tsūhō](https://www.hamajima.co.jp/rekishi/qa/a14.html)
gives the series span “1636年から1953年” and reports “1文銅銭が1厘” and “1文鉄銭は，16枚で1厘”. The iron issue ended in
1897 in that account. Copper one-mon and brass four-mon coins remained
legally usable to 1953 with little actual use. Tier C for the distinction.
No generic yen equivalence. Check the ordinances before assigning dates.

[Kyoto study, Table 3, p. 13](https://ahes.ier.hit-u.ac.jp/ahec_beijing/papers/may20_no19.pdf#page=13)
extends the [two worked examples](MON.md). Preserve both entries at the
same date and rice supplements such as “80 mon, 1.3 sho” in 1545. Omit
rice-only and silver rows. Tier C, no assumed hours or exchange into cash.

Table 3 checked against the image. 23 copper entries across 21 years,
including three mixed payments. Do not add the rice component twice.
The prose on pp. 13–14 and Figure 4 disagree on the wage periods. Figure 4
also uses “0.9405 kg per sho” where Table 2 uses 0.97375. Keep the earlier
examples on the Table 2 basis. Show shō first. Withhold a synthetic annual
wage sequence. The late silver wage cannot price copper by itself.

## Trading posts

* [Atlas of Money, Made Beaver, opening and York Fort account](https://atlasofmoney.org/entry/na-made-beaver)
  reports “official standards of trade from 1678”. Its reading of folio 29 and
  facing page covers 1714-09-08 through 1715-08-01, including “16 flints as 1”
  and “a striped blanket as 7”. Atlas29 is a lead only. The reduced reproduction
  has ambiguous figures. Verify the ledger before using either row.
* [New Zealand Numismatic Journal 94, printed p. 35](https://www.rnsnz.org.nz/media/1239/nznj_094-dec_2014-_lo-res.pdf#page=37)
  gives “Fort Albany 1706” and “1 beaver pelt = 20 fish hooks”. NZ35
  checked against the page image. The lower table, “North West Company around
  1809”, also gives twenty hooks per unit. The original journal remains
  unchecked. The 1733 agreement may reflect a common source.
* [Booth Museum, Pelts and Profits, PDF p. 27](https://boothmuseum.org/wp-content/uploads/2025/08/HW-TRG-2025-compressed.pdf#page=27)
  states “1 blanket was worth 1 made beaver” and dates the reproduced
  standard to 1795-05-30. Booth27 uses the museum's reading. The post
  and blanket grade remain unconfirmed. Do not compare it to the striped one.
* [Up Here, Bathurst Inlet section](https://uphere.ca/articles/far-flung-corners-empire)
  dates the arrival to “1936” and describes “metal tokens known as ‘made
  beavers’”. This is post history from later recollection, tier D. No exact
  token date or monetary value follows. Do not extend the earlier cash estimate.

## Ethiopian salt

[Journal des Africanistes 32, p. 214](https://www.persee.fr/doc/jafr_0037-9166_1962_num_32_2_1358?pageId=T1_214)
reports salt exchange “about 525” and later “120 or 130 pieces” per gold dram
at collection. The earlier mention does not establish the cut bar standard.
The later embassy's 1520–1527 dates come from note 2. Preserve the two
reported alternatives at collection, not intermediate quantities.
[Page 215](https://www.persee.fr/doc/jafr_0037-9166_1962_num_32_2_1358?pageId=T1_215)
reports a later account including “50 to 60 in Tigre” and “25 to 30 in Dambea”.
The previous page places the account in the 17th century. Tier D for both
secondary accounts. No assumed mass, fineness or thaler equivalent for a dram.
Later page requests 218–224 failed. [MoneyMuseum, object 409](https://www.moneymuseum.com/en/moneymuseum/archive/coin-catalogue?id=409)
says “traded until today” without a dated transaction. Trade in salt alone
does not establish current monetary use.

## West African metals

[Earlier source review, §4](../R-139-missing-currencies/notes/africa.md#4-the-west-african-manilla)
records “1505 at Calabar” in the context of the trade in enslaved people.
No equivalence with any particular 1948 type is established.
[War and Public, pp. 179–180, text below Figure 5.2](https://ora.ox.ac.uk/objects/uuid%3A40f3d06b-1626-4793-b1c4-62265f7c4611/files/m0cfd973d012521057c47ac06c7477e66#page=192)
reports “20 manillas in 1934”, “13 manillas to the shilling between 1938 and
1940” and “6 manillas to the shilling” in the Ikot Ekpene petition.
Tier C for the regional account, D for an individual comparison. The final
war reference lacks a settlement date. Do not use the failed Opobo fixing
of eight as a market price. The chart is an index. Do not digitise it as
pieces per shilling. **Derived** for the reported 1934 and 1936 rates,
the shilling value per manilla rises by (1/5) / (1/20) = 4 times.
No interpolation or assumption of identical composition.

[Whitworth, Kissi Iron Currency, Description](https://publicforms.whitworth.edu/art/collection/collection/artwork/1700)
says “first manufactured around 1880” and “a cow was 100 bundles”.
[Smithsonian, NMAH 1067027, Description](https://americanhistory.si.edu/collections/object/nmah_1067027)
places principal use in the “first half of the twentieth century” and gives
“30-40 bundles” for a cow. The latter was read in indexed text only, direct
access failed. Both describe bundles of twenty. **Derived** 100 × 20 = 2,000
rods versus 30–40 × 20 = 600–800. These are conflicting early twentieth-century
claims without matched localities. Tier C for typical bundle size. Withhold
both cattle rates. Ritual use supplies no monetary end date.

## Iceland

[Thorir’s bargain, introduction and Legal cloth, pp. 731–733](https://rafhladan.is/bitstream/handle/10802/12285/Thorirs%20bargain%20gender%2C%20va%C3%B0m%C3%A1l%20and%20the%20law.pdf?sequence=1#page=2)
places the institutional background after the assembly's foundation in 930 CE,
with written law from 1117 and cloth “as a unit of valuation into the seventeenth
century”. Grágás remained law until 1271. Búalög prescribes “three and one-half
ells in width”. The long ell was 56 cm around 1100, following a 46 cm measure
and preceding a 49.2 cm one. These are changes of convention. No precise
boundary dates justify splicing them. Tier C for period context. Use only
the source-specific legal piece and keep the later units independent.

## Integration and reuse

These are research extracts. Reuse terms for the new scholarly articles,
museum text, published transcriptions and government web pages remain
unverified. Link only pending review. No scans included. Where an earlier
report gives narrower conditions, retain those. [Offline checks](data/priority.py)
test the scopes and calculations. The new rows belong in local examples
pending source review, with no automatic addition to the exchange graph.

## Annual Japanese market evidence

[Kobe University, 銭相場の変動, 1736～88年, pp. 2–5, Table 1](https://da.lib.kobe-u.ac.jp/da/kernel/00172002/00172002.pdf#page=5)
extends beyond the title's period. The [transcription](data/cash-markets.csv)
covers 1733 and every year from 1736 to 1867. Checked the page images.
The method on p. 2 says “最高と最低の中心相場” and p. 3 distinguishes
“銭１貫文につき銀何匁” in Osaka from “金１両につき銭何貫文” in Edo.
Treat the figures as annual high–low midpoints. Retain the printed year
labels without assigning modern calendar start dates.

* B gives Osaka silver monme per kanmon, 118 entries. A gives Osaka silver
  monme per ryō. C converts to kanmon per ryō in the source. E is the
  direct Edo quotation in kanmon per ryō. **Derived** multiply C and E by
  1,000 to store mon per ryō, using the [Currency Museum's early modern
  units](https://www.imes.boj.or.jp/cm/english/history/content/).
  Example for 1867, E = 8.298 × 1,000 = 8,298 mon in Edo, while Osaka C
  gives 9,853. This difference survives rounding.
* The [proposed selection](data/mon-selection.csv) takes all 129 Edo rows
  including three cautions. Fill only 1851, 1856, 1865 and 1866 from the Osaka
  converted figure. Tier C for the direct series, D for those four switches.
  No smoothing or ratio adjustment. Preserve the city on each result.
  **Derived** 129 + 4 = 133 research examples, 130 excluding conflicts. Leave 1734–1735
  blank. A user selecting Edo alone must see all four city gaps.
* Of 112 printed E/C ratios, 1759 and 1805 differ from the recomputed
  value by more than 0.001. Enlarged image checks confirm the readings.
  Retain both at D with an explicit warning after the [index check](MON.md#edo-index-reconciliation). The 1798 Edo figure reads
  6.371 on enlargement. Use the printed figure even when another column
  is inconsistent.
* **Derived** Osaka C in mon should approximate 1,000 × A / B. Allow
  ±0.005 for both inputs and ±0.5 mon for C. Outside that range lie
  1781, 1824 and 1843–1849. Retain those Osaka values for audit only.
  The discrepancy recurs throughout the fixed 10.00 block. Check the
  quotation basis before inferring error. Direct Edo is present in all nine.
* [Reproduction script](data/mon-markets.py) writes the proposed selection
  to stdout. The offline suite compares it to the saved file. The table's
  reuse terms and earlier compilations require review. No automatic
  X-JPC to X-JPR route. Separate market evidence from the official option
  even in years where they agree.

## Additional Nigerian schedule and tax evidence

[Uniuyo Journal of Humanities 27(2), pp. 93–94, Tables 2–3](https://uujh.org/pdf/664d18c8590e1.pdf#page=5),
both page images checked. The 1920 Ikot Ekpene source CALPROF 4/9/63
distinguishes “One silver shilling” at 5 manillas from a brass shilling
or shilling note at 3.5. Keep these as distinct council valuations.
The year dates the cited file. Do not infer a uniform exchange rate.

[Ukana group, Ikot Ekpene Division](../R-146-metal-salt/data/ukana.csv),
Table 3, “Manilla per Shilling”, cites CSO 30/28/565, 1931, p. 10.
**Derived** tax in shillings × manillas per shilling equals the stated
49, 49, 56 and 48 pieces. Tier C for tax comparisons only. The underlying
archival files have not been checked. Page 93 describes village circulation
for “small scale purchase till 1952”. Tier D for residual use. This
changes the working usage span without extending government redemption.
No new cash values for 1950–1952. Reuse terms unverified.

## East African comparisons

[Cloth standards](../R-144-fur-textiles/LOCAL.md#ethiopian-cloth-and-lugh),
[iron lots](../R-146-metal-salt/LOCAL.md#ethiopian-iron) and
[regional amole tables](../R-146-metal-salt/LOCAL.md#ethiopian-regional-comparisons)
supply examples across different periods. None establishes continuous use
or common dimensions. Preserve locality, report period and exchange direction.
