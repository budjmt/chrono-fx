# R-173: Governments’ holdings of the eight digital assets, by date (research report, first part, 2026-12-28)

For ChronoFX, task R-173 from [BACKLOG.md](../../BACKLOG.md#r-173). First part only: the PlusToken judgment (China) and
the United States. Researched by: Claude Code (Claude Opus 5.6).

Conventions: tiers as the app's. **Derived** marks arithmetic of mine, with the formula. PDFs were read from their
text layer, not from page images. Downloads are kept outside the repository.

## Headline findings

1. **Official records give exact seizures, not balances.** Court filings state the asset, the amount and the date, often to
   eight decimal places. No official record found gives what either government held, asset by asset, on a series of dates.
2. **China's PlusToken judgment is found, with amounts for six of the eight assets:** 194,775.05 BTC, 833,082.87 ETH,
   1,420,833.49 LTC, 487,875,661.2 XRP, 6,062,690,617.5 DOGE and 213,724.13 USDT.
3. **Those coins should not be shown as China's holding today.** The judgment records an application to have them sold
   through a company, and an appellant said most had already been sold. BitcoinTreasuries still lists 190,000 BTC for China.
4. **The United States has dated seizures for seven of the eight:** all but DOGE. In the filings read, the amounts outside BTC and ETH are small.
5. **One official US balance was found, at second hand:** 28,988.35643016 BTC in July 2025. It covers forfeited coins held by the
   Marshals Service, and so is far below the trackers' totals of 198,000 to 328,372.
6. **The Justice Department's audited accounts can't fill the gap.** They count records and dollars at the day of seizure, not
   coins, and the auditors found the seizure dates and values unreliable.
7. **Recommendation:** don't draw a map of holdings over time from these records. A dated list of seizures and sales would be sound.

## Sources found

All were read on 2026-12-28. The amounts are in [holdings.csv](data/holdings.csv), each with its address, locator and quotation.

| Key | Source | Licence or terms | Use |
| --- | --- | --- | --- |
| CN | Yancheng Intermediate People's Court, (2020)苏09刑终488号, 19 November 2020, [law firm's copy](https://www.elawcn.com/news/2020/1212/724.html) | Reuse terms of the judgment not checked; the site reserves all rights | Figures |
| US-C | US court filings, 2023–2026, on justice.gov, CourtListener and (one) a journalist's site | Public domain (US government work) | Figures |
| US-A | Justice Department Inspector General, audits of the Assets Forfeiture Fund, [FY2023](https://oig.justice.gov/sites/default/files/reports/24-018_0.pdf), [FY2024](https://oig.justice.gov/sites/default/files/reports/25-044.pdf), [FY2025](https://oig.justice.gov/sites/default/files/reports/26-013.pdf) | Public domain; the FY2025 audit was read for its notes | Dollar totals |
| US-M | [Inspector General's audit of the Marshals Service, 2022](https://oig.justice.gov/sites/default/files/reports/22-082.pdf) | Public domain | Context |
| US-O | [Order of 6 March 2025](https://www.whitehouse.gov/presidential-actions/2025/03/establishment-of-the-strategic-bitcoin-reserve-and-united-states-digital-asset-stockpile/) | Public domain | Context |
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

## Comparison with the app

The app holds no such data, so there is no value to compare and no impact on any conversion. Nothing in the app was changed.

## What this supports, for each asset

After two governments. The other governments may change it.

| Asset | Governments with a figure | Recommendation |
| --- | --- | --- |
| BTC | 2 | A dated list of seizures and sales. No map of holdings. |
| ETH | 2 | A dated list, with few entries |
| LTC, XRP | 2 | List only if the list covers all assets; the US amounts found are tiny beside China's |
| USDT | 2 | Read the larger US cases first (see the leads) |
| DOGE | 1 | One entry (PlusToken) |
| SOL, USDC | 1 | Leave out unless other governments add figures |

## Problems found in sources

- BitcoinTreasuries shows China's 190,000 BTC as held, with no date and no mention of a sale.
- The Texas affidavit itemises 1,617.12379328 SOL but says 1,617.692 in its text. The items are used here.
- The Prince Group table gives the coins as stored in December 2020. The complaint says all of them were later moved, then taken into US custody.

## Unverified leads

- **Silk Road, first recovery (2020):** 69,370 BTC in press reports. The press release read says only "several thousand".
- **Marshals Service auctions, 2014–15:** about 29,656, 50,000, 50,000 and 44,341 BTC, in press reports. These would be the first sales in a list.
- **USDT, United States:** a complaint of June 2025 over about $225.3 million in cryptocurrency, on [justice.gov](https://www.justice.gov/opa/pr/united-states-files-civil-forfeiture-complaint-against-225m-funds-involved-cryptocurrency). Not read; the assets and amounts would come from the complaint.
- **DOGE, United States:** a law firm quotes an FBI notice of 727.26 DOGE seized on 31 March 2026. The notice was not read.
- **The Marshals Service's own spreadsheet** behind the 28,988 BTC, said to list coins case by case.

## Gaps

- What China did with the PlusToken coins, and when. The Yancheng city or police accounts might show the proceeds.
- Any US balance by asset. The Treasury's accounting under the 2025 order would settle it if published.
- Treasury's own forfeiture fund: its FY2025 report mentions digital assets among seized property and gives no amount in the passages read.
- Other governments are not started: the United Kingdom, Germany (Saxony), El Salvador, Bhutan, Finland and the rest of the brief's list.

## Searched without result

- China Judgments Online was not tried; the case number above is what to look for there.
- usmarshals.gov refused automated requests, and CoinDesk limited them. Neither was tried again.
- Three justice.gov press releases sit behind a bot check. They were read in the user's own browser, where the check cleared by itself.
- Searches for an official US count of ETH, XRP or SOL, and for an official DOGE filing, found none.
