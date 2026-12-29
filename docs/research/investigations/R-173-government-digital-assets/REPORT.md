# R-173: Governments’ holdings of the eight digital assets, by date (research report, first and second parts, 2026-12-28)

For ChronoFX, task R-173 from [BACKLOG.md](../../BACKLOG.md#r-173). First part: the PlusToken judgment (China) and the
United States. Second part: the United Kingdom, Germany (Saxony) and El Salvador. Researched by: Claude Code (Claude Opus 5.6).

Conventions: tiers as the app's. **Derived** marks arithmetic of mine, with the formula. PDFs were read from their
text layer, not from page images. Downloads are kept outside the repository.

## Headline findings

1. **Only El Salvador, of the five governments, has a balance over time.** Its Bitcoin Office publishes its wallets. They held 5,689.69 BTC on
   14 March 2024 and 7,878.37 on 29 December 2026.
2. **Who paid for El Salvador's growth is disputed.** The IMF says the bitcoin added since June 2025 came from private donations.
3. **Saxony has a complete record:** about 49,858 BTC received on 16 January 2024 and sold between 19 June and 12 July 2024 for
   €2,639,683,413.92. The money was still awaiting a judgment in November 2026.
4. **The United Kingdom has a minimum, not an amount.** The High Court says "more than 61,000 Bitcoin". Who owns them is undecided.
5. **China's PlusToken judgment gives amounts for six of the eight assets:** 194,775.05 BTC, 833,082.87 ETH, 1,420,833.49 LTC,
   487,875,661.2 XRP, 6,062,690,617.5 DOGE and 213,724.13 USDT. They should not be shown as China's holding today: many may have been sold.
6. **The United States has dated seizures for seven of the eight,** all but DOGE. Its one official balance, 28,988.36 BTC in July 2025, was read at
   second hand and covers only the Marshals Service's forfeited coins. The Justice Department's audited accounts count records and dollars, not coins.
7. **The second part adds amounts for Bitcoin only.** German and British police name ETH, LTC and XRP, but not how much.
8. **Recommendation:** no map of holdings over time. A dated list of seizures, sales and purchases is sound, and El Salvador's balance could be a line of its own.

## Sources found

All were read on 2026-12-28. The amounts are in [holdings.csv](data/holdings.csv), each with its address, locator and quotation.

| Key | Source | Licence or terms | Use |
| --- | --- | --- | --- |
| CN | Yancheng Intermediate People's Court, (2020)苏09刑终488号, 19 November 2020, [law firm's copy](https://www.elawcn.com/news/2020/1212/724.html) | Reuse terms of the judgment not checked; the site reserves all rights | Figures |
| US-C | US court filings, 2023–2026, on justice.gov, CourtListener and (one) a journalist's site | Public domain (US government work) | Figures |
| US-A | Justice Department Inspector General, audits of the Assets Forfeiture Fund, [FY2023](https://oig.justice.gov/sites/default/files/reports/24-018_0.pdf), [FY2024](https://oig.justice.gov/sites/default/files/reports/25-044.pdf), [FY2025](https://oig.justice.gov/sites/default/files/reports/26-013.pdf) | Public domain; the FY2025 audit was read for its notes | Dollar totals |
| US-M | [Inspector General's audit of the Marshals Service, 2022](https://oig.justice.gov/sites/default/files/reports/22-082.pdf) | Public domain | Context |
| US-O | [Order of 6 March 2025](https://www.whitehouse.gov/presidential-actions/2025/03/establishment-of-the-strategic-bitcoin-reserve-and-united-states-digital-asset-stockpile/) | Public domain | Context |
| UK-H | High Court, [[2026] EWHC 2509 (KB)](https://caselaw.nationalarchives.gov.uk/ewhc/kb/2026/2509), 12 October 2026 | Open Justice Licence | Minimum held |
| UK-S | Southwark Crown Court, [sentencing remarks](https://www.judiciary.uk/wp-content/uploads/2025/11/Rex-v-Zhimin-Qian-and-Seng-Ling.pdf), 11 November 2025 | Crown copyright; terms not checked | Dates, one amount |
| UK-P | [Avon and Somerset Police](https://www.avonandsomerset.police.uk/news/2026/08/more-than-1-million-in-criminal-assets-seized-in-cryptocurrency-crackdown/), 27 August 2026 | Terms not checked | One amount |
| DE | Prosecutor General's Office Dresden, [16 July 2024](https://www.medienservice.sachsen.de/medien/news/1077662/download_pdf) and [30 January 2024](https://medienservice.sachsen.de/medien/news/1072857/download_pdf) | Terms not checked | Figures |
| SV | National Bitcoin Office, [public page](https://bitcoin.gob.sv/) and [the wallet data behind it](https://bitcoin.gob.sv/api/v1/wallet/ONBTC) | Terms not checked | Balance |
| IMF | Press releases of [27 June 2025](https://www.imf.org/en/news/articles/2025/06/27/imf-concludes-2025-article-iv-consultation-and-first-review-under-the-eff-for-el-salvador), [3 September 2026](https://www.imf.org/en/news/articles/2026/09/03/pr26285-el-salvador-imf-reaches-sla-on-combined-2nd-and-3rd-rev-under-eff-arrangement) and [1 October 2026](https://www.imf.org/en/news/articles/2026/10/01/pr26316-el-salvador-imf-concludes-2nd-and-3rd-reviews-under-the-eff) | Terms not checked | Context |
| TB | [The Block, 7 September 2022](https://www.theblock.co/post/168446/el-salvador-faces-significant-paper-losses-after-a-year-of-buying-bitcoin) | All rights reserved | One figure |
| BM | [Bitcoin Magazine, 16 July 2025](https://bitcoinmagazine.com/news/foia-request-reveals-us-marshal-service-holds-nearly-29000-btc-worth-3-44-billion) | All rights reserved | One figure |

## China: the PlusToken judgment

The court lists the coins seized from seven defendants. The totals are derived: the sums of the entries in
[plustoken.csv](data/plustoken.csv).

| Asset | From the three organisers | From all seven (derived) |
| --- | --- | --- |
| BTC | 194,102.2809 | 194,775.04586995 |
| ETH | 831,216.8853 | 833,082.87109 |
| LTC | 1,420,499.924 | 1,420,833.48688 |
| XRP | 487,875,661.2 | 487,875,661.2 |
| DOGE | 6,050,447,261 | 6,062,690,617.5 |
| USDT | 213,724.1288 | 213,724.1288 |

- **Why reports differ:** one Chinese report gives 194,102 BTC (the three organisers) and The Block 194,775 (all seven). Others give
  about 314,000 or 320,000, which is what the scheme took in from members, not what was seized.
- **When:** "after the case broke" (案发后). The judgment gives no day. The first arrests it records were on 28 June 2019, and the
  first-instance judgment was on 22 September 2020. The range in the table is mine, from those two dates.
- **What became of them:** the seized coins are to be "dealt with according to law", and the proceeds paid to the treasury
  (扣押的数字货币依法处理，所得资金及收益依法予以没收，上缴国库). The first defendant had applied to the police for a Beijing company
  to sell them. That defendant's appeal says most had been sold (大多数是数字货币都已经变现). No record of the sales, their dates or amounts was found.
- **Tier B:** an official finding, read from a law firm's copy. The Block's totals, reported from the judgment, agree.

## United States: seizures by asset

| Asset | Date seized | Amount | Case | Tier |
| --- | --- | --- | --- | --- |
| BTC | 2–17 Aug 2017 | 925.93922019 | BTC-e | A |
| BTC | 9 Nov 2021 | 50,676.17851897 | Silk Road, second recovery | A |
| BTC | 31 Jan 2022 | 94,643.29837084 | Bitfinex | A |
| BTC | by 14 Oct 2025 | 127,271.14901264 (derived) | Prince Group | A |
| ETH | 5 Aug 2017 | 4,036.91817168 | BTC-e | A |
| ETH | July 2022 | 30,006 | D.N.J. 2:23-cv-21819 | A |
| LTC | 7–11 Aug 2017 | 2,249.25 | BTC-e | A |
| XRP | 13 June 2024 – 31 Jan 2025 | 6,846,201.645947 (derived) | N.D. Cal. 4:25-cv-02324 | A |
| SOL | July 2022 | 764.19 | D.N.J. 2:23-cv-21819 | A |
| SOL | 18 Dec 2025 | 1,617.12379328 (derived) | E.D. Tex. 9:26-cv-00773 | A |
| USDC | by 22 May 2025 | 2,061,517.68 (derived) | C.D. Cal. 2:25-cv-04631 | A |
| USDT | 7 June 2024 – 14 Jan 2025 | 376,461.46 (derived) | N.D. Cal. 4:25-cv-02324 | A |

These are examples, not a full list. **They can't be added up to a holding:** some coins were returned or sold, some cases are
undecided, and many smaller cases are missing. Smaller BTC entries are in the table of data.

- **Bitfinex:** the government asked the court to order the coins' return. Reports of the order and the transfers disagree on dates.
- **Prince Group:** in US custody when the complaint was filed, with the claim to them undecided.

## United States: the official totals

From Note 7 of the Justice Department's accounts ([us-justice-accounts.csv](data/us-justice-accounts.csv)), at 30 September, before liens:

| Year | Seized: records | Seized: $ million | Forfeited: records | Forfeited: $ million |
| --- | --- | --- | --- | --- |
| 2022 | 753 | 287.9 | 58 | 8.1 |
| 2023 | 1,220 | 1,185.5 | 136 | 6.7 |
| 2024 | 1,347 | 1,170.6 | 225 | 184.7 |
| 2025 | 1,661 | 1,872.2 | 365 | 217.4 |

- The dollars are "market value at the point of seizure", so they can't be turned into coins or into a later value.
- **They don't cover everything (my inference):** the whole year to September 2022 shows $68.2 million seized, but the Bitfinex coins
  alone were put at over $3.6 billion when seized that January.
- The accounts name the leading assets only for 2023: seized, "Bitcoin, Tether, and Ethereum"; forfeited, "Waves, Bitcoin, and Monero".
- The FY2025 auditors report that agencies "inconsistently interpreted the activity that constituted the date of seizure".
- The order of March 2025 required every agency to give the Treasury "a full accounting". No published result was found.

## United Kingdom: the 61,000 bitcoin

- **What is held:** "The Property includes more than 61,000 Bitcoin" (UK-H, para. 24). It is under a freezing order of 21 December 2023 and a
  management receivership order of 4 June 2025 (para. 25). No official exact amount was found.
- **When it was taken:** wallets were seized on 31 October and 1 November 2018 and on 22 April 2024, but police recovered the coins only "between
  June 2021 and September 2025" (UK-S, para. 34). A single date of 2018 would be wrong.
- **The one exact figure:** 4,741.36 BTC on a laptop seized on 1 November 2018 (UK-S, para. 11). It appears to be part of the 61,000.
- **Whose it is:** undecided. The court ruled in October 2026 only that Chinese law governs the victims' claims.
- **Another force:** Avon and Somerset Police reported 20.21 BTC forfeited in 2026, with "other crypto assets" it does not name.

## Germany: Saxony's sale

- **Received:** "ca. 49.858 Bitcoins", transferred by the accused on 16 January 2024. The transfer was voluntary (freiwillige Übertragung).
- **Sold:** between 19 June and 12 July 2024, before any judgment, because the price could fall. The proceeds were €2,639,683,413.92,
  which is about €52,944 a coin (derived: proceeds ÷ 49,858).
- **Not Saxony's money yet:** the release says the proceeds are held until the case ends. The trial in Leipzig was still running in November 2026.
- **The federal police** secured BTC, ETH, LTC and DASH worth about €34 million from the exchange service eXch on 30 April 2025
  ([release](https://www.presseportal.de/blaulicht/pm/7/6029813)). It gives no amount for each.

## El Salvador: a balance over time

The Bitcoin Office's page draws its balance from 20 published addresses. Adding up every transaction gives the balance on any day (derived).
[el-salvador-balance.csv](data/el-salvador-balance.csv) has each month.

| Date | Balance, BTC | What happened |
| --- | --- | --- |
| 14 March 2024 | 5,689.69 | The wallets are filled over two days |
| 26 February 2025 | 6,090.18 | The IMF approves its loan |
| 27 June 2025 | 6,221.18 | The IMF's first review |
| 17 November 2025 | 6,384.18 | |
| 18 November 2025 | 7,475.37 | 1,090.19 arrives in one payment |
| 1 October 2026 | 7,792.37 | The IMF's second and third reviews |
| 29 December 2026 | 7,878.37 | The day of reading (UTC) |

- **The pattern:** 1,004 movements are of exactly 1 BTC, about one a day. No coins have left, apart from fees of about 0.006 BTC in all.
- **What the wallets don't show:** who sent the coins, or whether they were bought or given.
- **The dispute:** in June 2025 the IMF urged keeping public holdings unchanged. By then the wallets had grown by 131.00 BTC since the loan (derived).
  In October 2026 it recorded that the condition on "Bitcoin accumulation" was not met, granted a waiver, and expected nothing "beyond documented
  donations". The wallets have grown by 1,657.19 BTC since the first review (derived).
- **Before March 2024:** The Block counted 2,381 BTC in the president's announcements up to 30 June 2022, and noted that no official data was public. That is tier C.
  The records read don't explain how 2,381 became 5,689.69, so no line should be drawn between them.
- **Not the whole public sector:** the IMF speaks of "Bitcoin holdings across the various wallets", and says the state still has custody of e-wallet customers' assets.
  Only the 20 addresses are counted here.

## Comparison with the app

The app holds no such data, so there is no value to compare and no impact on any conversion. Nothing in the app was changed.

## What this supports, for each asset

After five governments ([coverage.csv](data/coverage.csv)). The others may change it.

| Asset | Governments with a figure | Dated figures | Recommendation |
| --- | --- | --- | --- |
| BTC | 5 | 18 | A dated list of seizures, sales and purchases. No map of holdings. El Salvador's balance could be a line. |
| ETH | 2 | 3 | A dated list, with few entries |
| LTC, XRP | 2 | 2 each | List only if the list covers all assets; the US amounts found are tiny beside China's |
| USDT | 2 | 2 | Read the larger US cases first (see the leads) |
| DOGE | 1 | 1 | One entry (PlusToken) |
| SOL | 1 | 2 | Leave out unless other governments add figures |
| USDC | 1 | 1 | Leave out unless other governments add figures |

## Problems found in sources

- The sentencing remarks say wallets were seized in 2018 and 2024 and coins recovered from 2021 to 2025. Press reports often give 2018 alone.
- BitcoinTreasuries shows China's 190,000 BTC as held, with no date and no mention of a sale.
- The Texas affidavit itemises 1,617.12379328 SOL but says 1,617.692 in its text. The items are used here.
- The Prince Group table gives the coins as stored in December 2020. The complaint says all of them were later moved, then taken into US custody.

## Unverified leads

- **United Kingdom, exact amount:** one search summary gave 61,896.41552945 BTC, from a Chinese prosecutors' application to a Tianjin court in September 2026. No page read confirms it.
- **Saxony, a further 40,000 BTC:** the presiding judge proposed ending the trial if the accused hands these over ([dpa, 13 November 2026](https://www.volksstimme.de/panorama/movie2k-prozess-angeklagter-konnte-milliardar-bleiben-4355728)). A proposal, not a holding.
- **British police auction, September 2019:** Bitcoin, Ripple and Ether were sold ([The Register](https://www.theregister.com/2019/09/30/blightys_first_bitcoin_auction_on_behalf_of_the_cops_nets_240k/)). The report gives no number of coins.
- **Silk Road, first recovery (2020):** 69,370 BTC in press reports. The press release read says only "several thousand".
- **Marshals Service auctions, 2014–15:** about 29,656, 50,000, 50,000 and 44,341 BTC, in press reports. These would be the first sales in a list.
- **USDT, United States:** a complaint of June 2025 over about $225.3 million in cryptocurrency, on [justice.gov](https://www.justice.gov/opa/pr/united-states-files-civil-forfeiture-complaint-against-225m-funds-involved-cryptocurrency). Not read; the assets and amounts would come from the complaint.
- **DOGE, United States:** a law firm quotes an FBI notice of 727.26 DOGE seized on 31 March 2026. The notice was not read.
- **The Marshals Service's own spreadsheet** behind the 28,988 BTC, said to list coins case by case.

## Gaps

- What China did with the PlusToken coins, and when. The Yancheng city or police accounts might show the proceeds.
- Any US balance by asset. The Treasury's accounting under the 2025 order would settle it if published.
- Treasury's own forfeiture fund: its FY2025 report mentions digital assets among seized property and gives no amount in the passages read.
- What the IMF's staff report of October 2026 (Country Report No. 2026/258) says about the donors and the amounts. It wasn't read (see below).
- The end of the Leipzig trial, and who owns the British coins.
- Other governments are not started: Bhutan, Kazakhstan, Finland, Bulgaria, Venezuela, Taiwan and the United Arab Emirates.

## Searched without result

- China Judgments Online was not tried; the case number above is what to look for there.
- usmarshals.gov refused automated requests, and CoinDesk limited them. Neither was tried again.
- Three justice.gov press releases sit behind a bot check. They were read in the user's own browser, where the check cleared by itself.
- imf.org refuses automated requests, so its press releases were read in the user's browser. The IMF's eLibrary asked for proof of being human. That was not attempted, and the staff report was left unread.
- Investing.com and CoinDesk refused requests, and the federal police's own site did not answer. Its release was read on presseportal.de instead.
- One search for El Salvador holding any of the other seven assets, and one for British police amounts by asset, found none.
- Searches for an official US count of ETH, XRP or SOL, and for an official DOGE filing, found none.
