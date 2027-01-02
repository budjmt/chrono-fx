# R-191: Company scrip, camp money and prison money that have an exchange rate

2027-01-01, Claude Code. The vape capsule (`X-GBV`), mackerel pouches (`X-USR`), US prison stamps (`X-USP`), US coal scrip (`X-UST`), the Łódź ghetto mark (`X-PLE`) and, on 2027-01-02, packs of cigarettes in US prisons (`X-USG`) have been added to the app, as the user asked. Three more followed (below).

**Closed 2027-01-02, by the user's decision.** The Łódź mark after May 1942 goes on as [R-201](../../BACKLOG.md#r-201), and US prison cigarettes after 1977 as [R-202](../../BACKLOG.md#r-202). The monies marked "Left out" below are not to be added.

**Looked at again 2027-01-02, as the user asked.** Three monies left out that day do have rates: cigarettes at Carandiru, tobacco in Portugal, and British truck tickets. The user asked for all three, and they were added that day: `X-BRC`, `X-PTT` and `X-GBT`.

**Question.** Which of these monies have a dated rate against a national currency, or failing that against a commodity? The user's rule (2027-01-01): none is added without one.

## Findings

| Money                                                     | Dated rates                                                                        | Recommendation                                              |
| --------------------------------------------------------- | ---------------------------------------------------------------------------------- | ----------------------------------------------------------- |
| Łódź ghetto mark, 1940–44                                 | Yes, against the Reichsmark: 1942 read in two books; 1940 and 1944 at second hand  | Added for 1940 and 1942, D, with March to May 1942 by month |
| US coal scrip                                             | Yes, in dollars: 1890, about 1908, 1922, 1934                                      | Added, D: a typical price for many companies' scrip         |
| Cigarettes, two US state prisons                          | Yes, in cash: 1966–68 and 1976–77                                                  | Added, D, at what a pack passed for                         |
| Mackerel and stamps, US federal prisons                   | Yes, 2010–2026; trades below it                                                    | Added, D, at what each passed for                           |
| Vape capsules, English and Welsh prisons                  | Shop price, 2017–2026, in pounds                                                   | Added, D: the same price in every public prison             |
| Tobacco, prisons in Portugal                              | €7.00–8.50 an ounce between prisoners, 2023                                        | Added, D                                                    |
| Tobacco, prisons in Western Australia                     | Shop price only: 2015 and 2021                                                     | Left out: no rate between prisoners                         |
| Lagermark, German camps for prisoners of war, 1939–44     | 1 Reichsmark, printed on the voucher                                               | Left out: a conversion equals the Reichsmark's              |
| Culion leper colony’s coins, Philippines                  | At par with the peso, 1925                                                         | Left out: a conversion equals the peso's                    |
| Cigarettes and the Bully Mark, in Radford’s camp, 1944–45 | Against bread: a loaf of 1,500 g, 45 pfennigs at the official price (derived)      | Left out: prisoners couldn't buy at that price              |
| British truck tickets                                     | Sold below face: 15–20% off in 1829, about 25% in Scotland in 1869, at second hand | Added, D                                                    |
| Cigarettes, Carandiru prison, São Paulo                   | 50 centavos a pack inside, 1994–99, read in the book                               | Added, D                                                    |
| Cigarettes, prisons in the Urals                          | 100 roubles a pack, 2020: one article                                              | Hold: one figure                                            |
| Tobacco, a German prison; nicotine lozenges, New Zealand  | €22 a tin, 2017; $10–20 a box, 2021: one prisoner each                             | Hold                                                        |

## Łódź ghetto mark

Ghetto marks for one Reichsmark. The pages of Dobroszycki's _Chronicle_ and Trunk's _Łódź Ghetto_ were read on 2027-01-01, on their page images, in copies the user borrowed from archive.org. The rest is as two articles quote it.

| Date                        | Rate    | Source                                                                                                                                              | Read    |
| --------------------------- | ------- | --------------------------------------------------------------------------------------------------------------------------------------------------- | ------- |
| about May 1940              | 1       | 1,000 German marks credited as 1,000: _Preserved Evidence_, p. 127, in Gracia-Zhang                                                                 | article |
| at first, undated           | 1.5     | [Dobroszycki](https://archive.org/details/chronicleofdghet0000unse), p. 140: "Initially, the exchange rate was 1.50 ghetto marks for 1 German mark" | book    |
| later, undated              | 2–3     | the same sentence                                                                                                                                   | book    |
| March 1942                  | 3       | Baranowski, _Kronika_, p. 65, in Hanke: "increased to 3"                                                                                            | article |
| 1942-04-01                  | 4       | Dobroszycki, p. 140, an essay of that date: the rate "now"                                                                                          | book    |
| before the rise of May 1942 | 1.6     | [Trunk](https://archive.org/details/odzghettohistory00trun), p. 123 (note 60)                                                                       | book    |
| 1942-05-05                  | 8       | Dobroszycki, p. 161: "figured at a rate of 1 RM [Reichsmark] to 8 [ghetto] marks"                                                                   | book    |
| 1942-05-09/11               | 10      | Trunk, p. 143, Doc. 81, a notice of the Chronicle; also p. 123                                                                                      | book    |
| 1942-05-15                  | below 7 | Dobroszycki, p. 173; the entry says there were no buyers                                                                                            | book    |
| end of May 1942             | 3       | Trunk, p. 123 (note 61)                                                                                                                             | book    |
| January 1944                | up to 5 | Poznański, _Pamiętnik_, p. 135, in Hanke                                                                                                            | article |
| February 1944               | 20      | Poznański, p. 145, in Hanke: "They pay 20 rumki for it"                                                                                             | article |

- **Quotations:** the passages were read again on 2027-01-01, and each rate now has its own short quotation in `ghetto-money.ts`.
- **Corrected:** the rate of 8 is in the entry of 5 May 1942, not 1 May. The rate of 4 is what the book prints as reached by then, as we had inferred from the article's misprint.
- **A conflict:** Trunk has the rate rise from 1.6 to 10, and gives no date for 1.6. The Chronicle has 4 on 1 April. Trunk's 1.6 is taken for an earlier rate (inference), and is left out of 1942.
- **Small notes** had their own rate, two points away from that of hundred-mark notes. The printed text says higher, and its footnote 45 says that another copy of the Chronicle corrects this to lower (p. 161).
- **What the rate was.** People had to hand over German money for ghetto marks. The ghetto's treasury at first changed any amount back; then only 10 marks' worth; and by April 1942 nothing (Dobroszycki, p. 140). This report had said that the exchange was always one way: that was wrong. Possession of German money was forbidden ([US Holocaust Memorial Museum](https://collections.ushmm.org/search/catalog/irn521407)), so the rates of 1942 are an illegal market's. On 5 May those being deported accepted only food, soup tickets or German marks (p. 161).
- **The gap:** searches inside both books found no rate for June 1942 to December 1943, nor for 1944.
- **Bread.** A loaf was 3 marks in September 1941, 19–21 in January 1942, 180 in April and 600 in May (Gracia-Zhang, from Dobroszycki, pp. 78, 119 and 173), and 800 on 1944-02-09 (Rosenfeld, in Hanke). Trunk (p. 123) has a kilogram at 360 in April and 600 in the first half of May. At 10 to the Reichsmark, 600 is about 60 Reichsmarks (derived), when German shops charged about 30 pfennigs (May 1944). So a value through the Reichsmark overstates what a ghetto mark bought.
- **As added:** 1940 at 1 (1 to 1.5) and 1942 at 4 (3 to 10), both D; 1941 is blank, as a forced rate and a secret market's aren't joined. By month: March 3, April 4, May 7, the mean of 8, 10, 7 and 3 (derived), all D. 1944 is left out until Poznański's diary is read, as the rate went from 5 to 20 within two months.
- **Another rate for May, found 2027-01-02.** Rosenfeld's notebook has "Chaimki: 1 mark = 4:1" on 15 May 1942 ([_In the Beginning Was the Ghetto_](https://archive.org/details/inbeginningwasgh00rose), p. 56, by the site's search inside the book, and on its page image). The Chronicle has below 7 that day. With it, May's mean is 6.4, not 7 (derived from 8, 10, 7, 4 and 3). In the app since 2027-01-02, after the page was seen.
- **Money sent from Prague** was still paid out at the official rate: "500 crowns — a small fortune, and for 50 chaimki two loaves of bread", at "Chaimki 10:1, very crude" (Rosenfeld, p. 169, undated). Ten crowns to the Reichsmark was the official rate, so that is one for one (derived).
- **1943 and 1944, searched 2027-01-02.** Search inside Rosenfeld, Sierakowiak's [_Diary_](https://archive.org/details/diaryofdawidsier00sier) and Adelson and Lapides, [_Lodz Ghetto_](https://archive.org/details/lodzghettoinside0000adel) (which prints parts of Poznański's diary), found no further rate. Poznański, pp. 135 and 145, is still needed: _Dziennik z łódzkiego getta_ (Warsaw, 2002) or _Tagebuch aus dem Ghetto Litzmannstadt_ (Berlin, 2011). Blustein's paper gives "404" at its new address too.
- **Who proposed the money.** The Germans, by Kotecki, [Pieniądz getta łódzkiego](https://bazhum.muzhp.pl/media/texts/niepodlegosc-i-pamiec/2022-tom-29-numer-3-79/niepodleglosc-i-pamiec-2022-t29-n3-kotecki-pieniadz.pdf) (_Niepodległość i Pamięć_ 2022, no. 3, p. 150): the city's mayor put it to Rumkowski, after agreeing it with the Reichsbank, as an offer that couldn't be refused. It quotes an account by which Rumkowski "otrzymał od władz propozycję" (received a proposal from the authorities). This supports "ordered by the German authorities". That the idea was German is the author's inference (it "had to" be), and the sources cited are websites, so it is a secondary account, not a document.
- **Rights in the design.** The US Holocaust Memorial Museum, by its record at EHRI, puts "No restrictions on use" on its [5-mark note](https://portal.ehri-project.eu/units/us-005578-irn521553-irn524859), by the same designer, Ignacy Gutman (1900–1972). That is the museum's view, not a ruling: whether Polish law protects the design was not settled.
- **Articles:** Gracia-Zhang, [Money in the Łódź Ghetto, 1940–1944](https://history.princeton.edu/undergraduate/princeton-historical-review/issue-22-23/money-%C5%82o%CC%81dz%CC%81-ghetto) (_Princeton Historical Review_, a student paper); Hanke, [A Note on the Łódź Ghetto Hyperinflation](https://www.independent.org/article/2025/03/01/lodz-ghetto-hyperinflation/) (2025; its Table 1 is missing from the page).
- **Not read:** Baranowski, p. 65; Poznański, pp. 135 and 145; _Preserved Evidence_, p. 127; and Blustein et al. (2022), _Studies in Applied Economics_ 222, which has the full data. Its address refused a script and gave "404" in a browser.

## US coal scrip

What a dollar of scrip sold for in cash. At the company's own store it was "always worth its face value" (Immigration Commission, p. 202).

| Date                            | Cents                                          | Source                                                                                                                                                                                                                                                                                                                     |
| ------------------------------- | ---------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 1890-11-06, West Virginia       | 75                                             | [Letter to the Labor Commissioner](https://energyhistory.yale.edu/files/2023/06/Letter-on-Company-Stores-from-M.-F.-Moran-to-Edward-Robertson.pdf): miners "exchange the scrip for a discount of twenty-five cents on the dollar"                                                                                          |
| about 1908, West Virginia       | 65–85                                          | US Immigration Commission, [_Immigrants in Industries_, part 1, vol. 2](https://archive.org/details/reportsofimmigra07unit) (Reports, vol. 7, 1911), p. 202: "individuals, saloons, and independent storekeepers buy the scrip at from 65 to 85 per cent of its face value". Small storekeepers paid 65 to 75              |
| 1934, several industries        | 75–85; range 70–90                             | "Company Stores and the Scrip System", [_Monthly Labor Review_ 41(1)](https://archive.org/details/sim_monthly-labor-review_1935-07_41_1), July 1935, pp. 52–53: employees "customarily discount scrip for cash at a loss of from 15 to 25 percent and sometimes more"; "The rate of discount varies from 10 to 30 percent" |
| undated, West Virginia          | 75 or less; 70–90 at independent stores        | [West Virginia Encyclopedia](https://wvencyclopedia.org/entries/190)                                                                                                                                                                                                                                                       |
| undated, Kentucky and Tennessee | "about seventy-five"; 50–75 in Fentress County | [National Park Service](https://nps.gov/biso/learn/historyculture/scrip.htm). It also says "only twenty-five cents to the dollar", which may mean the discount                                                                                                                                                             |

- **The three dated sources were read in the source** (the two reports in archive.org's machine-read text). The year 1908 for the Commission's survey is Fishback's (1986, note 32, on the [publisher's page](https://www.cambridge.org/core/journals/journal-of-economic-history/article/abs/did-coal-miners-owe-their-souls-to-the-company-store-theory-and-evidence-from-the-early-1900s/F576B08F8DB66BDFBBA7D4E346B97873)); the volume's page doesn't give it.
- **The 1934 study was the National Recovery Administration's.** It covered coal, lumber, iron and steel and southern textiles, so its range isn't coal's alone. The issue of December 1934 gives the same 10 to 30 percent.
- **Values used (derived, the middle of each range):** $0.75 in 1890, $0.75 in 1908 (0.65–0.85), $0.80 in 1934 (0.75–0.85 as the usual range). D: each company's scrip was its own, and one entry stands for a typical price. The years between are joined, E.
- **Selling was often forbidden:** "In a majority of communities the selling of scrip is not allowed" (Immigration Commission, p. 202).
- **The discount isn't the company store's mark-up.** Fishback: miners sold scrip for cash to buy services the company didn't offer. Food cost 2.1 to 10.4 percent more at company stores in 1934 (_Monthly Labor Review_, p. 53).
- **A rate for 1922, found 2027-01-02: 80 to 90 cents.** The US Coal Commission's investigator in Alabama: "The discount rate between pay days was said to be 10 per cent", and at one company the storekeeper made a "practice of discounting at 20 per cent". Read on the page image of the National Recovery Administration's [_Work Materials_ no. 4](https://archive.org/details/workmaterials04unit) (1936), pp. 32–33, which quotes the Commission's report, Part III, pp. 1319–1320. The scan's text has 30 for 20. The field work was done "in the latter part of 1922" (p. 31). The Commission's own report was not found. In the app since 2027-01-02, at 85 cents.
- **Steel, not coal, before 1913:** in the South, store orders were "bought and sold by outside parties at discounts ranging from 10 to 25 per cent" (the same, p. 28, quoting the Commissioner of Labor's report of 1913, vol. III, pp. 392–394). It agrees with coal's 15 to 35 per cent of about 1908, but isn't evidence for coal.
- **The earlier search of the 1910s and 1920s.** The Colorado hearings of 1914 have scrip cashed "at saloons at a discount" by hearsay, with no figure (p. 1799). Two accounts of West Virginia describe scrip with no resale price: Lane, [_Civil War in West Virginia_](https://archive.org/details/civilwarinwestv00lane) (1921), pp. 26–28, and the Children's Bureau's [report of 1923](https://archive.org/details/welfareofchildre00unit), p. 72, where about four fifths of the families asked used scrip and some were "constantly 'scrip bound'". The Coal Commission's report (1925) was not found on archive.org.

## US federal prisons

**Mackerel, a pouch, at the prison shop.** The Bureau of Prisons' own lists, the older ones from the Wayback Machine. The date is the list's own where it prints one, otherwise the capture's ("by").

| Date       | Price           | Source                                                                                                                                            |
| ---------- | --------------- | ------------------------------------------------------------------------------------------------------------------------------------------------- |
| 2010-11    | $1.20           | [Florence](https://web.archive.org/web/20111005035200/http://www.bop.gov:80/locations/institutions/flm/FLX_CommList.pdf)                          |
| 2011-03    | $1.05           | [Butner](https://web.archive.org/web/20111119173317/http://www.bop.gov:80/locations/institutions/btf/BUX_CommList.pdf)                            |
| 2011-03    | $1.25           | [Morgantown](https://web.archive.org/web/20120203140502/http://www.bop.gov/locations/institutions/mrg/MRG_CommList.pdf)                           |
| 2011-04    | $1.05           | [Englewood](https://web.archive.org/web/20111214034850/http://www.bop.gov/locations/institutions/eng/ENG_CommList.pdf)                            |
| 2012-10    | $1.30           | [Oxford](https://web.archive.org/web/20130220184836/http://www.bop.gov/locations/institutions/oxf/OXF_CommList.pdf)                               |
| by 2014-04 | $1.40           | [Mendota](https://web.archive.org/web/20140427174608/http://www.bop.gov/locations/institutions/men/MEN_CommList.pdf)                              |
| 2014-06    | $1.25           | [Dublin](https://web.archive.org/web/20141031153334/http://www.bop.gov:80/locations/institutions/dub/DUB_CommList.pdf)                            |
| 2015-11    | $1.25           | [Loretto](https://web.archive.org/web/20161212020644/https://www.bop.gov/locations/institutions/lor/LOR_CommList.pdf)                             |
| 2016-06    | $1.30           | [Houston](https://web.archive.org/web/20161212000535/https://www.bop.gov/locations/institutions/hou/HOU_CommList.pdf)                             |
| 2016-08    | $1.05           | [Lee](https://web.archive.org/web/20170206000737/https://www.bop.gov/locations/institutions/lee/LEE_CommList.pdf)                                 |
| 2017-09    | $1.00           | [Fort Dix](https://web.archive.org/web/20190106234251/https://www.bop.gov/locations/institutions/ftd/ftd_commlist090617.pdf)                      |
| 2017-11    | $1.10           | [Marianna](https://web.archive.org/web/20240610172930/https://www.bop.gov/locations/institutions/mna/mna_commlist.pdf)                            |
| 2018-01    | $1.10           | [Pensacola](https://web.archive.org/web/20190919212003/https://www.bop.gov/locations/institutions/pen/pen_commlist013118.pdf)                     |
| 2019-11    | $1.00           | [Englewood](https://web.archive.org/web/20230806001751/https://www.bop.gov/locations/institutions/eng/eng_commlist.pdf)                           |
| 2020-01    | $1.00           | [Allenwood Low](https://web.archive.org/web/20201030042255/https://www.bop.gov/locations/institutions/alf/alx_commlist022420.pdf)                 |
| 2020-01    | $1.00           | [El Reno, camp list](https://www.bop.gov/locations/institutions/ere/ere_commlist.pdf)                                                             |
| 2020-08    | $1.00           | [New York (Manhattan)](https://web.archive.org/web/20201019234047/https://www.bop.gov/locations/institutions/nym/nym_commlist080520.pdf)          |
| 2020-09    | $1.25           | [Aliceville](https://web.archive.org/web/20220121224807/https://www.bop.gov/locations/institutions/ali/ali_commlist091521.pdf)                    |
| 2021-05    | $1.05           | [Big Spring](https://web.archive.org/web/20220124200508/https://www.bop.gov/locations/institutions/big/big_commlist051021.pdf)                    |
| 2021-11    | $1.25           | [Coleman](https://web.archive.org/web/20220628215349/https://www.bop.gov/locations/institutions/col/col_commlist120621.pdf)                       |
| 2023-08    | $1.10           | [Allenwood Low](https://web.archive.org/web/20230930024048/https://www.bop.gov/locations/institutions/alf/alf_commlist.pdf)                       |
| 2023-11    | $1.30           | [Cointelegraph](https://cointelegraph.com/news/sam-bankman-fried-mackerel-fish-trading), on the Brooklyn jail                                     |
| 2024-12    | $1.15           | [Milan](https://www.bop.gov/locations/institutions/mil/mil_commlist2025.pdf)                                                                      |
| 2025-02    | $1.10           | [Allenwood Low](https://web.archive.org/web/20250220144521/https://www.bop.gov/locations/institutions/alf/alf_commlist_021025.pdf?v=1.0.3)        |
| 2025-02    | $1.30 and $1.15 | [Memphis](https://www.bop.gov/locations/institutions/mem/mem_commlist.pdf), two lists, from the scan's text                                       |
| 2025-03    | $1.15           | [Pekin](https://web.archive.org/web/20250708182559/https://www.bop.gov/locations/institutions/pek/pek_commlist.pdf?v=1.0.1)                       |
| 2025-10    | $1.20           | [Hazelton](https://web.archive.org/web/20260417220603/https://www.bop.gov/locations/institutions/haz/haz_commlist.pdf)                            |
| 2025-12    | $1.40           | [Letter from Morgantown](https://bitcoinmagazine.com/culture/samourai-letter-2-notes-from-the-inside), which says pouches pass at "roughly $1.00" |
| by 2026-02 | $0.95           | [Beckley](https://web.archive.org/web/20260214083258/https://www.bop.gov/locations/institutions/bec/bec_commlist.pdf?v=1.0.2)                     |
| 2026-06-12 | $1.30           | [Philadelphia](https://www.bop.gov/locations/institutions/phl/phl_commlist.pdf)                                                                   |

- **Flat for about fifteen years.** The plain pouch ran from $0.95 to $1.40, with a mean of $1.14 over the 24 archived lists (derived), and the prison makes more difference than the year. Allenwood Low went from $1.00 in 2020 to $1.10 in 2025. A yearly series would mostly show which prisons were sampled, so one value, D, for 2010–2026 says as much.
- **Checked:** each archived price was read from the page image, since a scan's text can put it beside the wrong item.
- **What the table leaves out:** lists that couldn't be matched to an item without doubt, and the dearer kinds (jack mackerel, flavoured fillets). About five lists a year were sampled, not all.
- **2004–08:** mackerel replaced cigarettes "since about 2004", when federal prisons banned smoking, and "each can (or pouch) costs about $1" (_Wall Street Journal_, 2 October 2008, read in a [reprint](http://pzacad.pitzer.edu/~lyamane/mackereleconomics.pdf)).

**Stamps, what one passed for:** 30 cents, against 45 at the shop, at Duluth ([2013 account](https://fpcduluth.blogspot.com/2013/08/federal-prison-economics-101-currency.html) of an earlier stay; 45 cents was the postage of 2012); 35 cents, against 55, in [January 2022](https://prisonjournalismproject.org/2022/01/21/prison-currency/), when a mackerel was three to four stamps.

- **Two prices, not one.** The shop's price is what a unit cost to get. The lower one is what it paid for. The second is the money's value.

**What they passed for between prisoners** (searched again 2027-01-01). Shares are derived.

| Money    | Date             | Shop's price      | Passed for                                                       | Share of the shop's price | Source                                                                                                       |
| -------- | ---------------- | ----------------- | ---------------------------------------------------------------- | ------------------------- | ------------------------------------------------------------------------------------------------------------ |
| Mackerel | about 2003–05    | $1.05             | $0.70, a prisoners' "bank" paying dollars                        | 67%                       | Memoir of Fort Dix, [part 1](https://wanderingsteps.substack.com/p/mackerel-economics)                       |
| Mackerel | about 2003–05    | $1.05             | $0.57 (35 for $20), a seasonal low; $0.50 (200 for $100) in bulk | 48–54%                    | the same, [part 2](https://wanderingsteps.substack.com/p/mackerel-economics-part-two)                        |
| Mackerel | undated, by 2026 | $1.00             | $1.00 in trade; $0.60 when sold for money on an account          | 60–100%                   | [Former prisoner](https://brand316.org/prison-currency-101)                                                  |
| Mackerel | 2025-12          | $1.40             | "roughly $1.00"                                                  | 71%                       | [Morgantown](https://bitcoinmagazine.com/culture/samourai-letter-2-notes-from-the-inside)                    |
| Stamps   | before 2023      | not given         | "about 30¢", a worn stamp; a haircut is ten                      |                           | [Ashland](https://www.wealthsimple.com/en-ca/magazine/nico-walker-money-diaries)                             |
| Stamps   | 2020-08          | $0.55             | $0.30 in trade; $0.25 when bought for cash ($5 a book of 20)     | 45–55%                    | [Prisoner's account](https://prisondaddy.home.blog/2020/08/12/prison-economics/)                             |
| Stamps   | 2022-01          | $0.55             | $0.35, a worn stamp; $8.75 a new book sold at $11                | 64%; 80%                  | [Prison Journalism Project](https://prisonjournalismproject.org/2022/01/21/prison-currency/)                 |
| Mackerel | 2022-01          | $1.05–1.25 (2021) | three to four worn stamps, so $1.05–1.40                         | about 100%                | [Prison Journalism Project](https://prisonjournalismproject.org/2022/01/21/prison-currency/)                 |
| Stamps   | 2024-12          | $0.73             | $0.20: 25 stamps for $5                                          | 27%                       | [More Than Our Crimes](https://morethanourcrimes.org/?p=2328); the shop's price is the postage of that month |
| Stamps   | 2027-01          | $0.82             | $0.41, from a dealer outside                                     | 50%                       | [Dealer's page](https://prisonstampexchange.com/)                                                            |

- **Stamps pass well below the shop's price**, for about a quarter to four fifths of it. **Mackerel varies:** half to seven tenths in 2003–05 and 2025, but about the shop's price in 2022. The app uses these values, not the shop's.
- **Why:** cash can come from outside, but the shop limits what each prisoner may buy, and gamblers and sellers pile up more than they can use (the memoir's explanation).
- **In services:** a haircut was two mackerel in about 2008 (_Wall Street Journal_), laundry one a garment in December 2025 (Morgantown).
- **The memoir's date is inferred** from its 37-cent stamp (2002 to January 2006) and the new smoking ban. Its book of stamps, 20 at 37 cents, is given as $6.40, which should be $7.40: take its figures as recollection.
- **Ohio, Arizona and other states:** ramen is well described, but no source gave what a packet passed for in money. Not resolved.
- **Other states' lists:** The Appeal's database has lists from 46 states, for prices rather than money. Not used.

**Cigarettes as money, with rates in cash** (found 2027-01-02, by the site's search inside the books; the pages with the rates were seen as images, except p. 48 of Kalinich). In the app since 2027-01-02 as `X-USG`, a pack, without the value of 2001.

| Date    | Prison                            | A carton in cash           | A pack (derived) | Source                                                                                                                                                                                                                                     |
| ------- | --------------------------------- | -------------------------- | ---------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| 1966–68 | San Quentin, California           | $3.50, the canteen's price | $0.35            | Davidson, [_Chicano Prisoners_](https://archive.org/details/chicanoprisoners0000davi) (1974), p. 119: "there is a definite exchange rate between cash and cigarette money"; field work from June 1966                                      |
| 1976–77 | State Prison of Southern Michigan | $2, half the shop's $4     | $0.20            | Kalinich, [_The Inmate Economy_](https://archive.org/details/inmateeconomy0000kali) (1980), p. 36: "Typically $5 green will buy 2½ cartons of cigarettes, a $10 value when bought with scrip"; interviews March 1976 to August 1977 (p. 7) |
| by 2001 | several prisons and jails         | not given                  | $2               | Lankenau, below: a pack "valued at $2" in trade                                                                                                                                                                                            |

- **Range at San Quentin:** $1.75 to $7 a carton, when a gang that held most of the money refused one kind or the other (pp. 119–120).
- **These are rates between prisoners** (checked 2027-01-02). At San Quentin goods had one price in either money, $35 or ten cartons (p. 119), and money changers took 5 packs for every $10 or $15 (p. 120). In Michigan a contraband good sold for "$5 green or two cartons of cigarettes" (p. 48; liquor distilled in the prison, by Kalinich's [dissertation of 1978](https://www.ojp.gov/pdffiles1/Digitization/49265NCJRS.pdf), p. 83), so $2.50 a carton (derived), beside the $2 of p. 36.
- **What a pack bought at San Quentin:** a shirt or a pair of trousers, or 4 or 5 bars of stolen soap; five packs, a one-day shoe repair (pp. 140, 144). Small goods were priced in packs; above about $100, cash was usual (p. 114).
- **Not between prisons:** neither book gives a rate from one prison to another, and the two prisons' rates differ.
- **Prison scrip** has a rate here too: in Michigan, a dollar of it was worth about 50 cents in cash through cigarettes (derived from the same sentence).
- **Added** at D: 35 cents a pack in 1966–68 (17.5 to 70) and 22.5 cents in 1976–77 (20 to 25, the middle). The rates are one prison each, so the years between are blank.

**Cigarettes before the bans:** $1.25 to $2.25 a pack at the shops of six prisons and jails that sold them, and a pack "valued at $2" in trade ([Lankenau 2001](https://pmc.ncbi.nlm.nih.gov/articles/PMC2117377/), read in part). Where they were banned, a carton fetched $200 to $500. That is the price of contraband, not of a currency.

## Prisons in other countries

**England and Wales: vape capsules.** They "have replaced tobacco as a form of currency in English prisons" ([2023 study](https://pmc.ncbi.nlm.nih.gov/articles/PMC10202636/)). A prisoner writes that they are "the basic unit of currency for almost all transactions" ([23 September 2024](https://www.yahoo.com/news/diary-secret-prisoner-falling-debt-091500503.html)): a haircut is a box of three, a week's milk one capsule. One box of three, at the prison shop:

| Date    | Box of 3 | One capsule (derived) | Source                                                                                                                                                          |
| ------- | -------- | --------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 2017-11 | £3.99    | £1.33                 | [Prison service factsheet](https://assets.publishing.service.gov.uk/media/60a3868fe90e0735727c81d5/Factsheet.pdf), p. 2                                         |
| 2018-04 | £3.99    | £1.33                 | [Letter from Lewes](https://insidetime.org/mailbag/rip-off-vape-capsules/); £1.99 outside                                                                       |
| 2024-04 | £2.89    | £0.96                 | [Letter from Stafford](https://insidetime.org/mailbag/why-the-difference/), confirmed in the editor's note; £2.20 at Barlinnie, Scotland                        |
| 2026-12 | £2.89    | £0.96                 | [National product list, winter 2026](https://www.gov.uk/government/publications/items-prisoners-can-buy-in-prison-national-product-list); two flavours at £2.00 |

- The national list fixes one price for all public prisons, and has been published since December 2025: the lists of winter 2025 and spring 2026 have the same £2.89. That makes this the best-documented modern case.

**What capsules pass for between prisoners** (searched 2027-01-01). No cash rate was found. The trades below are from one anonymous prisoner's columns in _The Telegraph_, as carried by Yahoo News, unless another source is given. The value is derived from the shop's prices of winter 2025, the earliest national list: 1 litre of UHT milk £1.19, 1 kg of sugar £1.35.

| Date    | Trade                                                        | One capsule (derived) | Source                                                                                            |
| ------- | ------------------------------------------------------------ | --------------------- | ------------------------------------------------------------------------------------------------- |
| 2024-09 | a week's milk ration (1.75 litres), one capsule, "a bargain" | £2.08                 | [23 September 2024](https://www.yahoo.com/news/diary-secret-prisoner-falling-debt-091500503.html) |
| 2024-09 | a kilo of sugar, "a vape or two"                             | £0.68–1.35            | the same                                                                                          |
| 2024-09 | a leg of chicken from the servery, "a cap or two"            | no shop price         | the same                                                                                          |
| 2024-09 | a haircut, a box of three; two boxes for a better one        | no shop price         | the same                                                                                          |
| 2024-09 | a quarter pint of hooch, 15–20 boxes                         | no shop price         | the same                                                                                          |
| 2024-09 | one or two small tabs of spice, a box                        | no shop price         | [30 September 2024](https://www.yahoo.com/news/diary-secret-prisoner-rat-bait-123000124.html)     |
| 2025-07 | a box resold at up to "five times the original price"        | up to £4.82           | [Letter from Wandsworth](https://insidetime.org/mailbag/refillable-vapes/)                        |

- **Loans are paid back double.** A box owed this week is two the next ([2024](https://www.yahoo.com/news/diary-secret-prisoner-falling-debt-091500503.html)); "you have to pay two vapes back" ([Whatton, May 2025](https://insidetime.org/mailbag/a-nightmare-prison/)); "to borrow one, pay back two", a Scottish officer in 2019 ([study of prison staff](https://doi.org/10.1136/bmjopen-2021-051009), _BMJ Open_ 2022, box 3, read through PubMed Central).
- **So the shop's price stands as the value**, inside a range of 68p to £2.08. Ordinary goods don't show the discount that American prison money has. This rests on one prisoner and one prison. The five-fold price is what a man without a capsule pays, not the capsule's usual worth.
- **Assumed:** that "a vape" is one capsule, not a box, and that prices of winter 2025 were near those of September 2024.
- **Not read:** the Manchester shop's sheet of 30 August 2024, released under Freedom of Information and linked from [Mancunian Matters](https://www.mancunianmatters.co.uk/news/25092024-strangeways-what-prisoners-are-buying-on-a-daily-basis/). It would give milk and sugar at the right date. The site refused the download.
- **Tobacco after the ban** was contraband: £250 for a 30 g pack "on the landings" at Gartree in [August 2018](https://insidetime.org/mailbag/mailbites-august-2018/), and about £500 for a 30 g pouch, "which costs a tenner out there" ([_Prison Service Journal_ 254](https://www.crimeandjustice.org.uk//sites/default/files/PSJ%20254%2C%20Harm%20reduction.pdf), May 2021, PDF p. 4).

**Portugal: tobacco by the ounce.** "What counts as exchange value is the price of an ounce in euros (roughly €7.00–€8.50)"; a pack is about €5, from a carton at €50 (Lopes, ["Behind bars"](https://doi.org/10.3989/arbor.2025.813.2893), _Arbor_ 201(813), 2025, pp. 8–9, CC BY 4.0; 73 interviews in five prisons, June–November 2023). He also finds "no stabilised pricing systems" (p. 11). This is the one study that says the shop's price is the value in exchange.

- **Read again 2027-01-02: this is a rate between prisoners.** One bought a jacket for two ounces and put them at €14 (p. 7). A month's laundry for one person was an ounce (p. 8). Lent tobacco came back double. The finding of 2027-01-02 that Portugal had only a shop's price was wrong.
- **Limits:** the author says that equivalences were set case by case, and that forbidden goods were sold only for euros. For these reasons he says that his data don't allow him to call tobacco "de facto informal prison money" (p. 9). The currency's page says so.

**Western Australia: tobacco.** A "de facto currency". A 25 g pouch of the most popular brand averaged $27.44 in 2015 and $57.60 in 2021 at the prisons' shops ([Inspector of Custodial Services](https://www.oics.wa.gov.au/wp-content/uploads/2021/09/2021_09_01-Smoking-review-FOR-WEBSITE.pdf), September 2021, PDF p. 8). Tobacco tax caused the rise. The inspector's infographic has $56.77.

**New Zealand: contraband only.** Smoking was banned on 1 July 2011. A 30 g pouch was [$250](https://nzherald.co.nz/nz/cost-of-fags-soars-as-jail-ban-nears/DCKEWSQU4IVT2G7QN7OWGLCL5U) days before, over nine times the shop price, and [$500](https://nzherald.co.nz/nz/500-for-tobacco-in-prison/L54JTQ64EQ7L63J4X54I7FLAZE) in September 2011. A 50 g pouch was up to [$300](https://www.odt.co.nz/news/national/pouch-tobacco-300-prison) in September 2012, against $50 outside. None of the three calls it money.

**Brazil: cigarettes** (read 2027-01-02). Varella, [_Estação Carandiru_](https://archive.org/details/estacaocarandiru00vare) (1999), p. 53, on the page image: of the cheapest brand, sold outside the gates at 7 reais for ten packs, "Lá dentro, cada maço vale 50 centavos" (inside, each pack is worth 50 centavos). Hollywood and Marlboro cost double, and the value rose and fell with supply.

- **So a pack was worth less inside than out:** 50 centavos against 70 (derived).
- **Used between prisoners:** purchases were paid in packs or, disguisedly, in cash (p. 143); a fellow prisoner charged two packs for a place at the doctor's (p. 141).
- **Date:** the passage has none. Prices in reais put it between July 1994 and the book's publication in 1999 (inference).
- **Agrees with** the figures of 2001 given before: R$0.50 for a cheap pack, and R$1 for Hollywood or Marlboro ([UFPR student paper](https://humanas.ufpr.br/historia/files/2026/08/O-Prisioneiro-da-Grade-de-Ferro_-3a-rodada-1.pdf), PDF p. 18). They may come from the book, so they aren't counted as a second source.
- **Not read:** Targino's dissertation (UFCG, 2024) on trade in the Serrotão prison, and a paper on Pernambuco's prisons (UFRPE, 2024): both sites timed out. Urrutia's thesis (UFPel, 2024) has a canteen's prices of 2021, set by the gang that ran it, but no rate for a pack as money.

**Russia: cigarettes.** "The rate of one pack is 100 roubles", for very cheap cigarettes ([E1](https://www.e1.ru/text/criminal/2020/08/11/69413047/), 11 August 2020, Yekaterinburg). Read again on 2027-01-02: it is a rate between prisoners. Many pay each other in packs, and the right to another man's parcel, 500 roubles, costs five. It is one journalist's figure, and no second was found.

**Germany: tins of tobacco,** "die Standardwährung" (the standard currency), worth 22 euros each, in a prisoner's account of [August 2017](https://correctiv.org/aktuelles/justiz-polizei/leben-im-gefaengnis/2017/08/20/folge-5-schwarzer-markt/). It doesn't say whether that is the shop's price. Loans are paid back double there too.

**New Zealand: nicotine lozenges,** called "Corrections-made currency". Gangs sold them at $10 to $20 a box, of 18 trays of 12 ([NZ Herald](https://nzherald.co.nz/nz/serving-time-the-new-corrections-made-currency-causing-chaos-in-nzs-prisons/SBCKZLMPNCTBRMZBLXVQMQ2M4M), 9 August 2021, one former prisoner). They were largely taken by force, so the price is a poor guide to their worth.

**Argentina:** in a prison near Buenos Aires in 2012, phone cards passed at their face value or balance in pesos, so they are pesos. The other unit was a drug ([Roig](https://laviedesidees.fr/La-monnaie-des-prisons.html)). Not for the app.

**New Zealand, 2012:** a 50-gram pouch fetched up to $300 inside, against about $50 in shops, a year after the ban ([Otago Daily Times](https://www.odt.co.nz/news/national/pouch-of-tobacco-300-in-prison-rgcf7r43), from a charity's information). That is contraband's price, not a currency's. For Portugal and Western Australia nothing more was found.

**No rate found:** Argentina (phone cards serve as means of payment and unit of account, by a search summary of a UNSAM paper that could not be opened), Germany (tobacco and coffee), South Africa, Canada, Bolivia, the Philippines' prisons, the Gulag. Louisiana's "dots" are numbers of prepaid cards, so they are dollars.

## Official camp and colony money

**Lagermark (Kriegsgefangenen-Lagergeld), 1939–44.** When a prisoner sent money out of the camp, "the purchase value of one Lagermark was one Reichsmark", and in the General Government two złoty; it was withdrawn from 1 October 1944 ([Central Museum of Prisoners of War, Opole](https://www.cmjw.pl/en/temporary-exhibitions/wystawa50/lagermarks--the-camp-currency17/)).

- **The voucher says so itself.** It reads "Gutschein über 1 Reichsmark", and could be exchanged for legal tender only at the camp administration's pay office: "Der Umtausch dieses Gutscheines in gesetzliche Zahlungsmittel darf nur bei der zuständigen Kasse der Lagerverwaltung erfolgen" (the United States Holocaust Memorial Museum's transcriptions of the [1 Reichsmark](https://collections.ushmm.org/search/catalog/irn524871) and another [voucher of the series](https://collections.ushmm.org/search/catalog/irn524874)).
- Wages were reckoned in Reichsmarks and paid out in Lagergeld: "Zwar wurde in Reichsmark verrechnet, ausgegeben wurde aber nur das sogenannte Lagergeld" ([AKuBiZ, Pirna](https://gedenkplaetze.info/akteur/akubiz-e-v-pirna/das-kriegsgefangenenwesen-der-deutschen-wehrmacht-und-der-wehrkreis-iv-dresden)).
- The German order that set the rate was not found, nor what a Lagermark passed for between prisoners in money.
- The same page says one Lagermark was worth one pound abroad. That can't be right beside one Reichsmark, and is rejected.
- Par was for sending money out. In Radford's camp the marks "had no circulation save for gambling debts", since the canteen had little to sell.

**Culion leper colony, Philippines.** The colony's coins were its only legal currency, and the rules in force from 1 July 1925 say "All exchanges shall be made at par value" (Perez, [_The Leper Colony Currency of Culion_](https://numismatics.org/digitallibrary/ark:/53695/nnan107534), ANS, 1929, rule 5; the web edition has no page numbers). A conversion would equal the peso's. The subject needs a sensitivity review.

**Theresienstadt's crowns:** no rate found in a source that could be read. Museum records say there was little to buy.

## Radford's camp: cigarettes and the Bully Mark

Radford (1945), _Economica_ 12(48), pp. 189–201, [read in full](https://gwern.net/doc/economics/1945-radford.pdf), and the [diary of Captain E. B. Horton](https://www.bcfyp.co.uk/content/Club-History/Captain-Eric-Horton/PRINTED-%20POW%20Diary%201945.pdf), Oflag 79, 1945 (a typed copy, searched, not read in full; pages are the PDF's).

- **The camp is probably Oflag 79 at Brunswick, not Stalag VII-A (inference).** Radford names Stalag VII-A only as the first transit camp in Germany (p. 192). His paper money, restaurant and later prices are of a permanent camp he doesn't name, freed on 12 April 1945. Oflag 79 was freed that day ([Wikipedia](https://en.wikipedia.org/wiki/Oflag_79)), and the diary has "BM's" spent at a camp show with food (p. 10).
- **Searched again 2027-01-02:** no camp's cigarette price in Reichsmarks or pounds was found.
- **No rate in money.** Radford: at the end "food and cigarettes sold for fancy prices in £s, hitherto unheard of" (p. 201), with no figure. The diary's "1pd (15 RM, 28/3/45)" (p. 75) is pounds against Reichsmarks.

| Date              | Price                                                        | Source            |
| ----------------- | ------------------------------------------------------------ | ----------------- |
| no date           | pipe tobacco, an ounce: 25 cigarettes, the "standard" rate   | Radford, p. 194   |
| no date           | a bread ration: 7–8 cigarettes; a shirt: about 80            | pp. 194, 192      |
| summer 1944       | a Bully Mark: 1 cigarette                                    | p. 197            |
| after August 1944 | a Bully Mark: four-fifths of a cigarette, then less          | p. 197            |
| February 1945     | a loaf: "about 40" cigarettes                                | p. 196            |
| March 1945        | a loaf: 45 Bully Marks                                       | diary, pp. 71, 73 |
| March 1945        | a third of a loaf: 11 cigarettes, so a loaf is 33 (derived)  | diary, p. 71      |
| March 1945        | an eighth of a tin of Klim: 5 cigarettes, or 6.2 Bully Marks | diary, pp. 55, 71 |

- **The two agree.** From the diary a Bully Mark was 0.8 of a cigarette by the Klim and 0.73 by the loaf (derived). Radford says four-fifths and falling.
- **The loaf weighed 1,500 grams (derived).** From 19 February 1945 the bread ration was 250 grams a day, given out as "2/3 loaf on Monday and ½ Thursday" (diary, p. 36), and in March the weekly issue was "the loaf and 1/6" (p. 48). So 1,750 grams is seven sixths of a loaf. One entry calls two thirds of a loaf a "lb" (p. 15), which would make it about 680 grams; that doesn't fit the ration, and is set aside.
- **So in bread,** a cigarette was about 38 to 45 grams, and a Bully Mark 33 grams, in February and March 1945 (derived).
- **In money, at the official price:** bread cost 30 pfennigs a kilogram in Brunswick on 15 May 1944 ([_Wirtschaft und Statistik_ 1944, no. 6](https://www.statistischebibliothek.de/mir/servlets/MCRFileNodeServlet/DEAusgabe_derivate_00001106/Wirtschaft_und_Statistik-1944-06.pdf), p. 95, read from the page image), so a loaf was 45 pfennigs. That makes a Bully Mark 1.0 pfennig, and a cigarette 1.1 to 1.4 (derived).
- **Recommendation: hold.** The price was a rationed one, at which prisoners couldn't buy. The camp was starving, so bread was dear there against everything else. A value in pfennigs would look exact and mean little. It says nothing of 1944.

## British truck

- **Shetland, 1872** ([Second Report](https://www.gutenberg.org/ebooks/3611), evidence by question). A shawl at 20s in goods was 16s or 17s in cash (Q. 2173); "20 or 25 per cent. less in money" (Q. 2800); kelp 4s in cash, 4s 6d in goods (Q. 6630). All three are merchants' evidence. The merchants' "lines" passed for fish and bread, but a knitter didn't "know of selling the lines for money" (Q. 294).
- **Navvies' tickets:** cashed at a penny in the shilling off, 11d for 1s (Sullivan, [_Navvyman_](https://victorianweb.org/history/work/sullivan/17.html), ch. 17; no date or source given there).
- **Goods forced on workers and sold again, 1830:** beef charged at 5s 10½d sold for 2s; cheese at 7d a pound sold at 4¼d ([Commons, 17 March 1830](https://api.parliament.uk/historic-hansard/commons/1830/mar/17/truck-system)). These are losses on goods, not rates of a token.
- **Tickets sold for cash** (found 2027-01-02). Hilton, [_The Truck System_](https://archive.org/details/trucksysteminclu0000geor) (1960), p. 26, on the page image: in 1829 tickets on truck shops "were said to circulate at discounts of 15 to 20 per cent", and in 1869 "back lines" on the Scottish shops sold at about 25 per cent off. So a pound of tickets was worth 16s to 17s, then about 15s (derived). He cites the _Weekly Free Press_ of 24 October 1829, the _Birmingham Journal_ of 31 October 1829 and the _North British Daily Mail_ of 12 June 1869.
- **This corrects the report,** which said that truck had no common unit. Goods have none, but tickets were written in shillings and pence, as US scrip was in dollars.
- **Limits:** the newspapers weren't read, "were said to" is hearsay, and the Home Secretary wouldn't vouch for each case in the _Mail_'s reports ([Commons, 15 July 1869](https://api.parliament.uk/historic-hansard/commons/1869/jul/15/scotland-truck-act-question)).
- **How common:** scrip of coal firms was at least 9 to 24 per cent of the value of English country or Scottish banknotes in the third quarter of the 19th century (Tan, _Economic History Review_ 64(1), 2011, [abstract](https://doi.org/10.1111/j.1468-0289.2010.00549.x)). The article wasn't read.
- **Next:** the three newspapers; the reports of 1842–43 and 1871.

## How the Made Beaver is tagged

It was neither scrip nor a national currency. It was a trading company's unit of account, for most of its life with no coin or note; the brass tokens came about 1854. The app has it as `account`, in Canada and the United States, and shows it on the map because people were paid in it (`ALSO_PAID_IN` in `src/lib/domain/map.ts`). That is right, but the entry doesn't say who issued it. The labour note (`X-LBN`), a private issue too, was tagged `national`.

**Decided by the user, 2027-01-01:** a new kind, `private` ("Company or private money"), for the Made Beaver, the labour note and any scrip added later, with `issuedBy` naming the issuer.
