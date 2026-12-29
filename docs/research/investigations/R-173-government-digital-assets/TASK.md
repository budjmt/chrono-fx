# R-173: Governments’ holdings of the eight digital assets, by date

| Field             | Value |
| ----------------- | ----- |
| ID                | [R-173](../../BACKLOG.md#r-173) |
| Priority          | P3 |
| Coordination      | See BACKLOG.md for status and owner. |
| Suited to         | Deep Research then Codex |
| Readiness         | Pilot ready |
| Dependencies      | None for the research. Showing the result needs the user's decision on scope (spec §2 and D8). |
| Baseline          | Local main `3f2177d7`. Recheck at claim. |
| Origin            | User request of 2026-12-28: could the concentration of bitcoin and the rest be shown by place over time? The user chose government holdings, for all eight assets. |
| Authorized writes | Own investigation and workflow fields under [protocol §4](../../PROTOCOL.md#4-who-may-write-what). No production edits. |

## Question

How much Bitcoin (BTC), ether (ETH), Dogecoin (DOGE), Litecoin (LTC), XRP, Solana (SOL), USD Coin (USDC) and Tether (USDT) has each government held, and on what dates, by official records? Is there enough to show on a map over time, and for which assets?

## What is known already

The app has daily prices for the eight ([R-148](../R-148-digital-assets/HANDOFF.md)) and nothing about who holds them.

These were looked at on 2026-12-28 for a map of holders in general, and set aside:

| Source | Why it doesn't answer the question |
| --- | --- |
| [Triple-A](https://www.triple-a.io/cryptocurrency-ownership-data) | Share of people owning crypto of any kind, 2023. No method stated on the page. All rights reserved. |
| [Statista](https://www.statista.com/statistics/1202468/global-cryptocurrency-user-base) | Survey of crypto owners, 56 countries, 2019–2025, by its title in a search result. The page refused an automated request and was not read. |
| [Chainalysis index, 2026](https://www.chainalysis.com/blog/2026-global-crypto-adoption-index/) | Value moved, not held. Exchange flows are divided among countries by web traffic. The method has changed between years. |
| [BIS Working Paper 1265](https://www.bis.org/publ/work1265.htm) | Quarterly flows, not holdings, of BTC, ETH, USDT and USDC, 2017 to mid-2024. Commercial suppliers prepared the data for the study; countries come from app use and web traffic. |
| [Cambridge mining map](https://ccaf.io/cbnsi/cbeci/mining_map) | Where bitcoin is mined, September 2019 – January 2022. CC BY-NC-SA 4.0. |
| Coin Metrics Community API | Addresses with a balance (`AdrBalCnt`) for all but SOL, with no country. The share held by the top addresses (`SplyAdrTop1Pct`) is refused without a paid key. |

## Scope

- **In:** national governments and their agencies, and a state or province where the record is its own (Saxony). Coins seized, forfeited, bought, mined, received or sold.
- **Out:** companies, funds and private holders; officials' own declared holdings; coins said to be stolen by a state, unless the user decides otherwise; other assets, and tokens standing for these on another network, such as wrapped bitcoin.
- **Keep apart in every row:** seized (held as evidence, owner undecided), forfeited (the state's own), bought, mined. A court's list of seized coins is a figure for its date, not proof that they are still held.
- **First part:** the PlusToken judgment and the United States. Stop there and report whether the records give an amount, an asset and a date.

## Leads

None of these figures is verified. All come from search results or secondary pages seen on 2026-12-28.

- **China, 2020:** the Yancheng Intermediate People's Court's judgment of 19 November 2020 (PlusToken). Reported as 194,775 BTC, 833,083 ETH, 1.4 million LTC, 487 million XRP, 6 billion DOGE and 213,724 USDT ([The Block](https://www.theblock.co/post/85873/china-seize-billion-cryptos-from-plustoken-crackdown)). Find the judgment. What became of the coins is not known.
- **United States:** the order of 6 March 2025 requires agencies to account for their holdings to the Treasury ([fact sheet](https://www.whitehouse.gov/fact-sheets/2025/03/fact-sheet-president-donald-j-trump-establishes-the-strategic-bitcoin-reserve-and-u-s-digital-asset-stockpil)). No published accounting was found. Trackers differ, from about 198,000 to 328,372 BTC. Try forfeiture notices, court filings and the Marshals Service's auctions.
- **Germany (Saxony), 2024:** almost 50,000 BTC sold from 19 June to 12 July 2024 for about €2.64 billion, held until the case ends ([heise](https://heise.de/en/news/The-last-German-government-bitcoin-is-gone-9800250.html)). Find the prosecutor's own statement.
- **United Kingdom, El Salvador, Bhutan, Kazakhstan, Finland, Bulgaria, Venezuela, Taiwan, United Arab Emirates:** listed by [BitcoinTreasuries](https://bitcointreasuries.net/governments), undated and all rights reserved. Use it to find cases, not as a source of figures.
- **IMF programme reports on El Salvador:** not looked at. They may test the government's own count.

## Points to settle

- **Reuse:** court records and official statements by country. Don't copy a tracker's table.
- **Balances read from a chain:** only for an address the government itself has published. An address a tracker attributes to a government is that tracker's estimate.
- **Between two dated figures:** say whether anything supports the figure in between. Don't draw a line across a gap.
- **Sensitive subjects:** list any for [sensitivities.md](../../../sensitivities.md), such as disputed forfeitures and pending cases. Name no private person.

## Deliverables

- `REPORT.md` and `HANDOFF.md`.
- `data/holdings.csv`: government, asset, date, amount, unit, event (seized, forfeited, bought, mined, sold, balance), source, page or locator, quotation, licence, tier, reason.
- `data/coverage.csv`: for each government and asset, dated figures found, no record found, or a stated zero.

## Acceptance criteria

- [S1, S2, S4 and S5](../../BACKLOG.md#standard-acceptance-criteria) apply, and S3 to every figure proposed.
- Each figure rests on an official record, or is marked as resting on a secondary report with a lower tier.
- Conflicting totals are set side by side with the reason they differ, where one can be found.
- “No record found” is never written as zero.
- The report recommends, for each of the eight assets, a map, a list or leaving it out, with the number of governments and dated figures behind it.
