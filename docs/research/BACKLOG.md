# Research backlog

Research tasks with stable IDs, for any agent to pick up ([PROTOCOL.md](PROTOCOL.md)). Drawn on 2026-12-07 from
[TODO.md](../../TODO.md), [data-backlog.md](data-backlog.md), [deep-history-backlog.md](deep-history-backlog.md),
the M5 reports in [m5/](m5/), the spec's open questions ([spec §10](../spec.md#10-open-questions)) and the
picture and value audit ([currency-audit-report.md](../currency-audit-report.md)).

**This file tracks research tasks; it doesn't replace those documents.** They remain the record of what the data
does and why. Each task names its origin; read it before starting. When a task is integrated, Claude Code closes
it here and updates the origin too (PROTOCOL.md §7). Engineering work (offline use, packs, the Attributions page)
is in TODO.md, not here.

**Priorities.** P1: the app may now show a wrong figure or an over-generous tier, or the task blocks a milestone's
exit. P2: fills a gap people will meet, or unblocks other tasks. P3: worthwhile, but nothing waits on it.

**Statuses** are defined in [PROTOCOL.md §2](PROTOCOL.md#2-task-lifecycle). All tasks below are `open` unless the
table says otherwise. Only Claude Code or the user sets `done` or `dropped`. The
[execution plan](EXECUTION-PLAN.md) gives commissioning order and readiness, and the
[investigation index](INDEX.md#investigations) links every brief and Deep Research prompt. In "Suited to", "Deep Research" means ChatGPT
Deep Research or Claude Cowork.

## Standard acceptance criteria

Each brief states task-specific acceptance criteria. Apply S1–S5 to the work they cover. A task asking only
for access or a decision documents the checks that apply to those outcomes.

- **S1** Each material factual claim has a short verbatim excerpt or exact record, a printed page/table or
  equivalent dataset locator, the full reference and licence or explicit unknown. State units, coverage and
  direction for observations.
- **S2** Compare proposed app values and tiers with the current revision and dataset version, or record that
  the value is unavailable. Use an independent source or explicit consistency check. Record the
  quantitative impact where measurable in the [report template](REPORT-TEMPLATE.md).
- **S3** Propose a tier and reason in the terms of spec §6.3 where the task proposes historical values or
  ratings.
- **S4** Log what could not be found or checked, the attempts, and what would settle it.
- **S5** Deliver the brief's named evidence artefact, `REPORT.md` and `HANDOFF.md` in the investigation folder.

## Summary

| ID              | Title                                                                            | P   | Status     | Owner       | Depends on                                   |
| --------------- | -------------------------------------------------------------------------------- | --- | ---------- | ----------- | -------------------------------------------- |
| [R-001](#r-001) | World Bank CPI against national statistics offices                               | P1  | done       | Claude Code |                                              |
| [R-002](#r-002) | Spain 1946–48: which rate trade paid                                             | P1  | done       | Claude Code |                                              |
| [R-003](#r-003) | Eastern-bloc and controlled official rates still rated A                         | P1  | done       | Claude Code |                                              |
| [R-004](#r-004) | Exchange-control periods after 1998 without a quote                              | P1  | done       | Claude Code |                                              |
| [R-005](#r-005) | Lineage dates more precise than their sources                                    | P1  | done       | Claude Code |                                              |
| [R-006](#r-006) | Lineage citations to strengthen                                                  | P2  | done       | Claude Code |                                              |
| [R-007](#r-007) | Unexplained extreme moves rated D                                                | P2  | done       | Claude Code |                                              |
| [R-008](#r-008) | Market rates for currencies quoted only officially today                         | P2  | blocked    | Claude Code |                                              |
| [R-009](#r-009) | Price indices that stopped                                                       | P2  | done       | Claude Code |                                              |
| [R-010](#r-010) | Czechoslovakia and North Korea at 1970                                           | P2  | done       | Claude Code |                                              |
| [R-011](#r-011) | Doubtful single rates: Austria 1950, Israel 1953–55, France 1949, Taiwan 1950–56 | P2  | done       | Claude Code |                                              |
| [R-012](#r-012) | The cause of Brazil's 1.19                                                       | P3  | done       | Claude Code |                                              |
| [R-013](#r-013) | Exchange-rate gaps before 1960: Asia                                             | P2  | done       | Claude Code |                                              |
| [R-014](#r-014) | Exchange-rate gaps before 1960: Europe, Africa, the Americas                     | P2  | done       | Claude Code |                                              |
| [R-015](#r-015) | Yugoslavia: 1945–54 rates, prices before 1956, black market 1994–2000            | P2  | done       | Claude Code |                                              |
| [R-016](#r-016) | Liberia 1992–94 market rate                                                      | P2  | done       | Claude Code |                                              |
| [R-017](#r-017) | Prices: Thailand before 1943, Colombia 1931–37                                   | P2  | done       | Claude Code |                                              |
| [R-018](#r-018) | Pre-1945 price indices that don't join                                           | P2  | done       | Claude Code |                                              |
| [R-019](#r-019) | Files that couldn't be fetched: access paths                                     | P2  | done       | Claude Code |                                              |
| [R-020](#r-020) | Series with no file found                                                        | P3  | blocked    | Claude Code |                                              |
| [R-021](#r-021) | Economies with no price index                                                    | P3  | blocked    | Claude Code |                                              |
| [R-022](#r-022) | IMF WEO prices left out for disagreement                                         | P3  | done       | Claude Code |                                              |
| [R-023](#r-023) | Taiwan's consumer price index from 1959                                          | P3  | done       | Claude Code |                                              |
| [R-024](#r-024) | Currencies not in the catalog                                                    | P3  | done       | Claude Code |                                              |
| [R-025](#r-025) | Venezuela and Zimbabwe: parallel rates and a second price source                 | P2  | done       | Claude Code |                                              |
| [R-026](#r-026) | Zimbabwe, November 2008 – early 2009                                             | P2  | done       | Claude Code |                                              |
| [R-027](#r-027) | Months without prices, and Yugoslavia's days                                     | P3  | done       | Claude Code |                                              |
| [R-028](#r-028) | Bosnia 1992–93, Guinea-Bissau, Hungary 1945–52                                   | P3  | done       | Claude Code |                                              |
| [R-029](#r-029) | High-inflation episodes of older currencies                                      | P3  | done       | Claude Code | R-019 files available for Austria and Greece |
| [R-030](#r-030) | Metal parities: the yen before 1897, Argentina's paper peso, Cuba 1859–83        | P3  | done       |             |                                              |
| [R-031](#r-031) | M5 exit: published reference conversions and tolerances                          | P1  | done       | Claude Code |                                              |
| [R-032](#r-032) | Gold:silver ratio 651–1146, shippable                                            | P2  | done       | Claude Code |                                              |
| [R-033](#r-033) | Gold:silver ratio 200–47 BCE and 100–300 CE                                      | P3  | done       | Claude Code |                                              |
| [R-034](#r-034) | English day wages 1351–1914 under an open licence                                | P2  | done       | Claude Code |                                              |
| [R-035](#r-035) | A day of work today, beyond the US minimum wage                                  | P3  | done       | Claude Code |                                              |
| [R-036](#r-036) | English prices 1209–1498: cross-check                                            | P2  | done       | Claude Code |                                              |
| [R-037](#r-037) | Exchange rates before 1790: Spufford, Denzel, Clio silver contents               | P2  | done       | Claude Code |                                              |
| [R-038](#r-038) | The Japanese ryō                                                                 | P2  | done       |             |                                              |
| [R-039](#r-039) | The Shanghai tael before 1857                                                    | P3  | done       | Claude Code |                                              |
| [R-040](#r-040) | The pound Scots                                                                  | P2  | done       | Claude Code |                                              |
| [R-041](#r-041) | The Ottoman akçe                                                                 | P3  | done       | Claude Code |                                              |
| [R-042](#r-042) | The Mughal rupee                                                                 | P3  | done       | Claude Code |                                              |
| [R-043](#r-043) | Other parallel chains: feasibility                                               | P3  | done       | Claude Code |                                              |
| [R-044](#r-044) | The English penny: estimated stretches and prices                                | P3  | done       | Claude Code |                                              |
| [R-045](#r-045) | Frankish deniers: what is left                                                   | P3  | done       | Claude Code | R-032 (cross-metal price calculation only)   |
| [R-046](#r-046) | Prices for the livre tournois                                                    | P2  | done       | Claude Code |                                              |
| [R-047](#r-047) | The denarius's silver reign by reign                                             | P2  | done       | Claude Code |                                              |
| [R-048](#r-048) | Roman prices and wages as points                                                 | P2  | done       | Claude Code |                                              |
| [R-049](#r-049) | The third century: antoninianus and Egypt's inflation                            | P3  | done       | Claude Code |                                              |
| [R-050](#r-050) | Byzantine and Merovingian gold: what is left                                     | P3  | done       | Claude Code |                                              |
| [R-051](#r-051) | Rice for East Asia; barley norms for Mesopotamia                                 | P3  | done       | Claude Code |                                              |
| [R-052](#r-052) | Athenian prices and wages                                                        | P3  | done       | Claude Code |                                              |
| [R-053](#r-053) | The florin in sterling, c. 1300                                                  | P3  | done       | Codex       |                                              |
| [R-054](#r-054) | Decision brief: bullion or market rate before 1800                               | P2  | done       |             |                                              |
| [R-055](#r-055) | Decision brief: cities and regions as economies                                  | P3  | done       |             |                                              |
| [R-056](#r-056) | Symbols in real use: unchecked and uncertain pairs                               | P2  | open       |             |                                              |
| [R-057](#r-057) | Symbols for codes that have none                                                 | P3  | open       |             |                                              |
| [R-058](#r-058) | Pre-decimal subdivisions and former country names                                | P3  | done       | Claude Code |                                              |
| [R-059](#r-059) | How older money was written in accounts                                          | P3  | done       | Claude Code |                                              |
| [R-060](#r-060) | Pictures: the drachma of 1944–53, union currencies                               | P3  | done       | Claude Code |                                              |
| [R-061](#r-061) | Dates for era flags                                                              | P3  | done       | Claude Code |                                              |
| [R-062](#r-062) | The audit's uncertain sample values                                              | P2  | done       | Claude Code |                                              |
| [R-063](#r-063) | Second measures: purchasing power parity, share of income                        | P3  | done       | Claude Code |                                              |
| [R-064](#r-064) | Ancient anchors reach a year before their range                                  | P1  | done       | Claude Code |                                              |
| [R-065](#r-065) | Price breaks at an annual conversion's endpoint                                  | P1  | done       | Claude Code |                                              |
| [R-066](#r-066) | Gold and silver in 1797–1820                                                     | P2  | done       |             |                                              |
| [R-067](#r-067) | A price index for the silver monme, 1741–1871                                    | P2  | done       | Claude Code |                                              |
| [R-068](#r-068) | Japan's prices 1818–1870: rice alone, or a basket                                | P2  | done       | Claude Code |                                              |
| [R-069](#r-069) | Malta's pound and lira: catalog years against the 1972 changeover                | P3  | done       | Claude Code |                                              |
| [R-070](#r-070) | Spain 1949–58: what the IMF's figures measure; the Bank of Spain workbook        | P2  | done       | Claude Code |                                              |
| [R-071](#r-071) | Named multiples: guineas, louis d'or, minae                                      | P2  | done       | Claude Code |                                              |
| [R-072](#r-072) | The guinea's missing years, and the Irish guinea                                 | P3  | done       |             |                                              |
| [R-073](#r-073) | The louis d'or and écu: 1703–1725, and 1726                                      | P2  | done       |             |                                              |
| [R-074](#r-074) | Older sub-unit systems                                                           | P2  | done       |             |                                              |
| [R-075](#r-075) | Other named multiples, and the réis written `1$000`                              | P3  | done       | Claude Code |                                              |
| [R-076](#r-076) | West Indies currencies before 1840: McCusker's tables                            | P2  | done       | Claude Code |                                              |
| [R-077](#r-077) | Medieval rates against Spufford's quotations: florin, ducat and lira gaps        | P2  | done       | Claude Code |                                              |
| [R-078](#r-078) | China's prices 1942–49: joining 1941 to 1950                                     | P2  | done       | Claude Code |                                              |
| [R-079](#r-079) | Articles for four currencies without one                                         | P3  | done       |             |                                              |
| [R-080](#r-080) | When the royal kip and the South Vietnamese piastre began: 1953 or 1955          | P3  | done       |             |                                              |
| [R-081](#r-081) | The escudos' $: cifrão or one stroke, by currency and era                        | P3  | done       | Claude Code |                                              |
| [R-082](#r-082) | Missing escudos: Angola 1914–28, São Tomé, Portuguese India                      | P3  | done       |             |                                              |
| [R-083](#r-083) | Labourers' day wages 1703–1793 from Rogers vol. VII's entries                    | P2  | done       | Claude Code |                                              |
| [R-084](#r-084) | England's farm minimum wage, 1962–68 and 1985–97                                 | P3  | done       | Claude Code |                                              |
| [R-085](#r-085) | English labourers' own day wages, 1351–1400                                      | P3  | done       | Claude Code |                                              |
| [R-086](#r-086) | Pictures not found: a Gambian pound, and missing centuries                       | P3  | blocked    |             |                                              |
| [R-087](#r-087) | Egyptian wages in deben, New Kingdom, from an open scholarly source              | P3  | done       | Claude Code |                                              |
| [R-088](#r-088) | Wheat's remaining gaps: 675–793, 1071–1160, 1209–1235, 394 BCE – 1 CE            | P3  | done       | Claude Code |                                              |
| [R-089](#r-089) | Bengal's cowries (kauri) per rupee, and cattle as a unit of account              | P3  | done       | Claude Code |                                              |
| [R-090](#r-090) | Wheat's weak stretches: years filled from barley, by joins, or by one value      | P2  | done       | Claude Code | R-088                                        |
| [R-091](#r-091) | Years older currencies came into use, not their data's first year                | P2  | done       | Claude Code |                                              |
| [R-092](#r-092) | The Confederate dollar, 1861–1865                                                | P2  | done       | Claude Code |                                              |
| [R-093](#r-093) | Continental currency, 1775–1790                                                  | P2  | done       | Claude Code |                                              |
| [R-094](#r-094) | The assignat and the mandat territorial, 1790–1797                               | P3  | done       | Claude Code |                                              |
| [R-095](#r-095) | Occupation and puppet currencies of the Second World War                         | P3  | done       | Claude Code |                                              |
| [R-096](#r-096) | Russia and Ukraine, 1917–1924                                                    | P3  | done       | Claude Code |                                              |
| [R-097](#r-097) | Colonial currencies and predecessors still missing                               | P3  | done       | Claude Code |                                              |
| [R-098](#r-098) | Soviet Russia, 1922–1924: months for the short-lived roubles                     | P3  | done       | Claude Code |                                              |
| [R-099](#r-099) | Russia's prices, 1910–1913: joining the imperial index to the Soviet one         | P3  | done       | Claude Code |                                              |
| [R-100](#r-100) | Currency events: pegs, devaluations, revaluations and floats                     | P3  | done       | Claude Code |                                              |
| [R-101](#r-101) | The Philippines' prices in 1944: Clio Infra against Manila's index               | P3  | done       | Claude Code | R-095                                        |
| [R-102](#r-102) | Clio Infra's prices against independent series                                   | P2  | done       | Claude Code |                                              |
| [R-103](#r-103) | Spain's prices, 1870–1950: Clio Infra against Macrohistory                       | P3  | done       | Claude Code | R-102                                        |
| [R-104](#r-104) | Colonial gaps left by R-097: start dates, changeover rates, early values         | P3  | done       | Claude Code | R-097                                        |
| [R-105](#r-105) | Gold against silver 1324–1374, and the Florentine lira c. 1320                   | P2  | done       | Claude Code | R-077                                        |
| [R-110](#r-110) | The livre tournois 1350–1374 against dated florin prices in France               | P3  | done       | Claude Code | R-105                                        |
| [R-106](#r-106) | The afghani, 1955–1994: the app against the official rate                        | P1  | done       | Claude Code |                                              |
| [R-107](#r-107) | Asian rates R-013 left: Macau 1936–49, Nepal before 1932, Cambodia 1974          | P3  | done       | Claude Code |                                              |
| [R-108](#r-108) | Syria's prices in 2013 and 2014                                                  | P2  | done       | Claude Code |                                              |
| [R-109](#r-109) | Annual prices averaged from part of a year, and breaks of base in IMF months     | P1  | done       | Claude Code | R-022                                        |
| [R-111](#r-111) | Part-year averages in the BIS and IMF exchange rates                             | P2  | done       | Claude Code | R-109                                        |
| [R-112](#r-112) | Macau's retail prices, 1940–49                                                   | P3  | done       | Claude Code |                                              |
| [R-113](#r-113) | Lineage citations: the 218 links R-006 didn't reach                              | P3  | done       | Claude Code | R-006                                        |
| [R-114](#r-114) | Retail prices in Portugal's African colonies, 1939–53                            | P2  | done       | Claude Code | R-112                                        |
| [R-115](#r-115) | Yearly prices R-109 left: unsettled cases, the WEO loader and a build check      | P2  | done       | Claude Code | R-109                                        |
| [R-116](#r-116) | Currency events before 1914                                                      | P2  | done       | Claude Code | R-100                                        |
| [R-117](#r-117) | Events for currencies in use that have none, and events since 2000               | P2  | done       | Claude Code | R-100                                        |
| [R-118](#r-118) | Fuller histories for the 52 currencies with the shortest                         | P2  | done       | Claude Code |                                              |
| [R-119](#r-119) | Currencies still missing: Asia and Africa                                        | P3  | done       | Claude Code | R-024                                        |
| [R-120](#r-120) | Currencies still missing: Europe                                                 | P3  | done       | Claude Code | R-024                                        |
| [R-121](#r-121) | A second picture for currencies that have only one                               | P3  | done       | Claude Code | R-086                                        |
| [R-122](#r-122) | The Montenegrin perper and the Sicilian onza                                     | P3  | done       | Claude Code | R-120                                        |
| [R-123](#r-123) | Three sources for each older currency's sign                                     | P3  | claimed    | Claude Code | R-056, R-057                                 |
| [R-124](#r-124) | Vietnam's cash and the Central Asian tenga                                       | P3  | done       | Claude Code | R-119                                        |
| [R-125](#r-125) | Events for European currencies that have ended                                   | P2  | done       | Claude Code | R-100, R-116                                 |
| [R-126](#r-126) | Events for Asian and African currencies that have ended                          | P2  | done       | Claude Code | R-100, R-116                                 |
| [R-127](#r-127) | Coins and banknotes of the currencies in use                                     | P2  | done       | Claude Code |                                              |
| [R-128](#r-128) | Fuller histories for the next 57 shortest                                        | P2  | done       | Claude Code | R-118                                        |
| [R-129](#r-129) | Currencies still missing: the Americas and Oceania                               | P3  | done       | Claude Code | R-024                                        |
| [R-130](#r-130) | Currencies still missing: before 1800                                            | P3  | done       | Claude Code | R-043                                        |
| [R-131](#r-131) | The Neapolitan ducat's silver, 1784–1817                                         | P3  | done       | Claude Code | R-122                                        |
| [R-132](#r-132) | The Neapolitan ducat's silver, 1734–1783                                         | P3  | done       | Claude Code | R-131                                        |
| [R-133](#r-133) | Coins and banknotes of currencies that have ended                                | P3  | done       | Claude Code | R-127                                        |
| [R-134](#r-134) | Sub-units of currencies whose article is shared                                  | P3  | done       | Claude Code | R-127                                        |
| [R-135](#r-135) | Clio Infra's prices from 1948 against the UN's yearbooks                         | P1  | done       | Claude Code | R-102, R-115                                 |
| [R-136](#r-136) | The silver pesos of Peru, Central America and Colombia                           | P3  | done       | Claude Code | R-129                                        |
| [R-137](#r-137) | Older currencies that lack a published fineness                                  | P3  | done       | Claude Code | R-130                                        |
| [R-138](#r-138) | Four more currencies from before 1800                                            | P3  | done       | Claude Code | R-130                                        |
| [R-139](#r-139) | More currencies the catalogue lacks                                              | P3  | done       | Claude Code | R-130, R-138                                 |
| [R-140](#r-140) | R-139's currencies that need another source                                      | P3  | done       | Claude Code | R-139                                        |
| [R-141](#r-141) | Hungary’s tax pengő alongside the ordinary pengő                                 | P3  | done       | Claude Code |                                              |
| [R-142](#r-142) | Virginia and Maryland tobacco money and warehouse notes                          | P3  | done       | Codex       |                                              |
| [R-143](#r-143) | Agricultural accounting units, starting with Japan’s koku                        | P3  | done       | Codex       |                                              |
| [R-144](#r-144) | Fur-trade accounts and cloth money                                               | P3  | handed-off | Codex       |                                              |
| [R-145](#r-145) | International clearing currencies and trade accounts                             | P3  | handed-off | Codex       |                                              |
| [R-146](#r-146) | Specialised metal money and Ethiopian salt bars                                  | P3  | handed-off | Codex       |                                              |
| [R-147](#r-147) | Emergency currencies and labour-backed money                                     | P3  | handed-off | Codex       |                                              |
| [R-148](#r-148) | Daily market prices for BTC, ETH, DOGE, LTC, XRP, SOL, USDC and USDT             | P3  | done       | Claude Code |                                              |
| [R-149](#r-149) | Rice and bread as purchasing-power measures                                      | P3  | done       | Claude Code |                                              |
| [R-150](#r-150) | Comparing land, rent, energy and skilled labour across time                      | P3  | handed-off | Codex       |                                              |
| [R-151](#r-151) | Turkey’s prices, 1915–1923                                                       | P1  | done       | Claude Code | R-041                                        |
| [R-152](#r-152) | A Spanish price index from Hamilton’s nominal prices                             | P3  | done       | Claude Code | R-043                                        |
| [R-153](#r-153) | Venice’s prices, 1390–1790                                                       | P3  | done       | Claude Code | R-043                                        |
| [R-154](#r-154) | Czechoslovak prices, 1929–48 and 1953–90                                         | P3  | done       | Claude Code |                                              |
| [R-155](#r-155) | The British Military Authority’s lira in Tripolitania, 1943–1952                 | P3  | done       |             | R-113                                        |
| [R-156](#r-156) | Clio Infra’s rates in the wrong year                                             | P2  | done       | Claude Code |                                              |
| [R-157](#r-157) | Valencia’s prices, 1413–1785                                                     | P3  | done       | Claude Code | R-152                                        |
| [R-158](#r-158) | England’s harvest-year and calendar-year prices, 1499–1769                       | P3  | done       | Claude Code |                                              |
| [R-159](#r-159) | Australia’s prices, 1850–1900                                                    | P3  | done       |             |                                              |
| [R-160](#r-160) | Cuba’s prices in banknote pesos, 1872–97                                         | P3  | done       |             |                                              |
| [R-161](#r-161) | Australia’s prices, 1818–50                                                      | P3  | done       | Claude Code |                                              |
| [R-162](#r-162) | Transnistria’s rouble, from 1994                                                 | P3  | done       | Claude Code |                                              |
| [R-163](#r-163) | First review of the register of sensitive subjects                               | P3  | done       | Claude Code |                                              |
| [R-164](#r-164) | England’s prices, 1661–1750: which index                                         | P3  | done       | Claude Code |                                              |
| [R-165](#r-165) | Somaliland’s shilling, from 1994                                                 | P3  | done       |             |                                              |
| [R-166](#r-166) | A map of where and when each currency was used                                   | P3  | open       | Claude Code |                                              |
| [R-168](#r-168) | Belgrade's street rates in _Borba_, July–November 1993 and February 1994         | P3  | done       | Claude Code |                                              |
| [R-169](#r-169) | Iceland's free rate for the króna in 1921                                        | P3  | dropped    |             |                                              |
| [R-170](#r-170) | Pennsylvania’s paper money below coin, 1781–89                                   | P3  | done       |             |                                              |
| [R-167](#r-167) | Did Italian Somaliland's 5 and 10 lire of 1925 circulate?                        | P3  | done       | Claude Code |                                              |
| [R-171](#r-171) | Currencies on collectors' sites that the catalogue lacks                         | P3  | done       | Claude Code |                                              |
| [R-172](#r-172) | Indonesia's rupiah in 1963–64: the rate that applied                             | P3  | done       | Claude Code |                                              |
| [R-173](#r-173) | Governments’ holdings of the eight digital assets, by date                       | P3  | done       | Claude Code |                                              |
| [R-174](#r-174) | Exchange rates for the years that lack one                                       | P2  | done       | Claude Code |                                              |
| [R-175](#r-175) | Blank places on the map, also those a note explains                              | P3  | open       | Claude Code |                                              |
| [R-176](#r-176) | Where digital assets were legal, restricted or banned, by year                   | P3  | done       | Claude Code |                                              |
| [R-177](#r-177) | Morocco's copper falus as a currency of its own                                  | P3  | done       | Claude Code |                                              |
| [R-178](#r-178) | What a string of Zhou cowries was worth in metal                                 | P3  | blocked    | Claude Code |                                              |
| [R-179](#r-179) | Wheat, gold and silver to today: hand over to a price index                      | P2  | done       | Claude Code |                                              |
| [R-180](#r-180) | Kyrgyz sheep, horses and lambskins as money                                      | P3  | done       | Claude Code |                                              |
| [R-181](#r-181) | Cattle as money: what is left to check                                           | P3  | done       | Claude Code |                                              |
| [R-182](#r-182) | Coins of the Persian governors, and Croesus's silver                             | P3  | done       | Claude Code |                                              |
| [R-183](#r-183) | Rates and prices for 2026, now that it has ended                                 | P1  | claimed    | Claude Code |                                              |
| [R-184](#r-184) | Phoenician shekels of Tyre and Sidon, and links from coin standards              | P3  | done       | Claude Code |                                              |
| [R-185](#r-185) | Dutch prices, 1800–1899: the guilder against British prices                      | P2  | done       | Claude Code | R-179                                        |
| [R-186](#r-186) | Late antique wheat, 300–700: thin years, and prices outside Egypt                | P2  | done       | Claude Code |                                              |
| [R-187](#r-187) | How a cow's worth changed within each society                                    | P2  | done       | Claude Code | R-181, R-186                                 |
| [R-188](#r-188) | Context lines for three quotations: Sibir, Luxembourg, the Dzungars              | P3  | done       | Claude Code | R-180                                        |
| [R-189](#r-189) | Cotton cloth as small change in the Dzungar Khanate                              | P3  | done       | Claude Code | R-175, R-180                                 |
| [R-190](#r-190) | Wheat in Persia and Syria in their own coin, 300–700                             | P3  | open       |             | R-186                                        |
| [R-191](#r-191) | Company scrip, camp money and prison money that have an exchange rate            | P3  | done       | Claude Code |                                              |
| [R-192](#r-192) | National price indices that disagree with British prices, 1500–1914              | P2  | done       | Claude Code | R-179, R-185                                 |
| [R-193](#r-193) | Months for the high-inflation periods that have only years                       | P2  | done       | Claude Code |                                              |
| [R-194](#r-194) | Wheat at Kanesh about 1900 BCE, and in Iraq from the 9th century                 | P3  | done       | Claude Code | R-090                                        |
| [R-195](#r-195) | The Portuguese real's gold in 1511–1515, for Malacca's and Pasai's coins         | P3  | done       | Claude Code | R-175                                        |
| [R-196](#r-196) | The silver of Siam's tical about 1690, for the cowrie                            | P3  | done       | Claude Code | R-024, R-178                                 |
| [R-197](#r-197) | The Portuguese real's gold in 1457–1688, for the Kongo's nzimbu                  | P3  | done       | Claude Code | R-195                                        |
| [R-198](#r-198) | English wheat from 1157, and the step in wheat at 1177                           | P2  | done       | Claude Code | R-088, R-194                                 |
| [R-199](#r-199) | Lineage gaps, and why a currency has no predecessor                              | P2  | done       | Claude Code |                                              |
| [R-200](#r-200) | Values for years before 1800 that have none                                      | P2  | done       | Claude Code | R-174                                        |
| [R-201](#r-201) | The Łódź ghetto mark after May 1942                                              | P3  | open       |             |                                              |
| [R-202](#r-202) | Cigarettes as money in US prisons after 1977                                     | P3  | open       |             |                                              |
| [R-211](#r-211) | Follow Clio Infra's updates while keeping the CC0 copies                         | P2  | open       |             | R-205                                        |
| [R-210](#r-210) | Prices of the Makassar mas, and money at Sulu in 1814                            | P3  | open       |             | R-208                                        |
| [R-209](#r-209) | The dirhams of the taifas of al-Andalus, 1031 to the 1090s                       | P3  | open       |             | R-207                                        |
| [R-208](#r-208) | Better evidence for eight weak reasons for a beginning                           | P3  | done       | Claude Code | R-203                                        |
| [R-207](#r-207) | First and last years that R-203's reading contradicts                            | P3  | done       | Claude Code | R-203                                        |
| [R-206](#r-206) | Wrong Wikipedia sentences that the app still quotes                              | P2  | done       | Claude Code | R-205                                        |
| [R-205](#r-205) | Log of errors found in outside sources                                           | P3  | done       | Claude Code |                                              |
| [R-204](#r-204) | Venezuela's prices in December 2017, and Scotland's rent and cloth, 1547–1707    | P3  | open       |             | R-192                                        |
| [R-203](#r-203) | Lineage reasons from history, not from what the catalogue holds                  | P2  | done       | Claude Code | R-199                                        |

Next free ID: **R-212**.

---

## Modern era: honest figures and tiers

<a id="r-001"></a>

### R-001 · World Bank CPI against national statistics offices

P1 · Suited to: Codex · Origin: [data-backlog, "UK prices"](data-backlog.md#uk-prices-ons-from-1950-clio-infra-for-17711870-2026-12-07)

Codex filed the [review handoff for the US and Canada CPI comparison](investigations/R-001-national-cpi/HANDOFF.md) on 2026-12-09.

**Screened 2026-12-11 by Claude Code** ([note](investigations/R-001-national-cpi/2026-12-11-oecd-screen.md)): the
World Bank's CPI against the OECD's national all-items CPI for the other 13 economies. Twelve agree to 0.16 points
a year or less. India departs (a run over 0.5 points in 2017–2020; 3.9 points in 2019, the World Bank lower). Still
open: India's index definitions (which series each source carries) and, for S1, the national offices' own series.
No data changed.

**Compared with twelve national offices 2026-12-18 by Claude Code** ([note](investigations/R-001-national-cpi/2026-12-18-national-offices.md)):
South Africa departs, 2004–2008, where the app's prices rise 6.8% less than Stats SA's official rates; the World Bank and
OECD share the error. Corrected the same day, by the user's decision (A). India is explained: the OECD has the industrial workers'
index, the World Bank the all-India one.

**Done 2026-12-18 by Claude Code.** Every economy in scope is covered. South Africa was the only one with a run of years over
0.5 points. Italy, Switzerland, Mexico, West Germany, Sweden and Spain follow their offices; France departs only in 1961–1962, where
Insee's own rates are for Paris. Left unexplained: single years in the Netherlands. Not checked: Japan 1961–1970 (no national
table found online).

- **Question:** The UK's World Bank CPI ran 0.5–2.5 points a year above the ONS's over 1974–2001, and the app
  now uses the ONS. Do other major economies' World Bank series depart from their national offices' CPI the same
  way?
- **Scope:** In: the United States, Canada, France, Germany, Italy, Spain, the Netherlands, Sweden, Switzerland,
  Japan, Australia, India, Brazil, Mexico, South Africa; 1960 to today. Out: changing the data; economies already
  on a national series.
- **Deliverables:** per economy, a table of year-on-year inflation (World Bank and national), the difference in
  points, runs over 0.5 points for three years or more, and the national series' code, licence and coverage.
- **Acceptance:** S1–S5; every economy in scope covered or listed under S4; each departure explained if the
  national office's documentation explains it (rebasing, a different index such as RPI).

<a id="r-002"></a>

### R-002 · Spain 1946–48: which rate trade paid

P1 · Suited to: Deep Research, then Codex · Origin: [data-backlog §5, "Disagreements found on the way"](data-backlog.md#5-coverage-gaps)

Deep Research received 2026-12-07. Codex verified the targeted findings in the current checkout (main, baseline `844ba8c`) and filed a [partial handoff](investigations/R-002-spain-1946-48/HANDOFF.md) for review. The Bank of Spain workbook and the 1949 rate definition remain open.

**Integrated in part 2026-12-09 by Claude Code** (commit `R-002: …`): ESP 1946–48 (10.95, the Fed's figure) rated C
through `EXCHANGE_CONTROLS`, quoting Banco de España, _Estudios de Historia Económica_ 66, p. 66; Andorra's peseta
follows. ESP 1949 (30.385, C) now says it isn't the official rate: the same study's appendix A.4 (p. 115) has the
official rate (series 26a) at 10.95 and the weighted official rate (26b) at 14.89. The Fed-note additions and IEME
wording were not taken (they would need the BOE notices cited). Found in review, open: the IMF's 1950–58 figures
(39.65–39.80, C) aren't series 26a either; what they measure needs settling with 1949's. The 1949 trade-rate method
and the Bank of Spain workbook remain open.

**Done 2026-12-11 by Claude Code.** The question for 1946–48 was settled on 2026-12-09 (10.95, rated C). The Bank of
Spain series is located: "Tipos de cambio de la peseta frente al franco francés, la libra esterlina y el dólar
estadounidense (1880-1998)", linked from the Bank's historical-statistics page
(`https://www.bde.es/webbe/en/estadisticas/otras-estadisticas/historicas/bloques/tipos-cambio-peseta.html`) to its
repository (`https://repositorio.bde.es/handle/123456789/15657?locale=en`). The repository rejects scripted requests
("Request Rejected"), so it is a manual download; its licence is unread. What is left, 1949–58 and the workbook,
is [R-070](#r-070).

- **Question:** The app shows the Federal Reserve's 10.95 pesetas a dollar for 1946–48, rated A; Reinhart and
  Rogoff give official rates of 13.47, 16.81 and 17.69 and a parallel market of 22–36, and the series jumps to 30.4
  in 1949. Which rate (or rates) did trade actually pay, and what tier does 10.95 deserve?
- **Scope:** In: Spain 1939–1950, the multiple-rate system, the Bank of Spain's historical series (1880–1998). Out:
  other years of Spain's series, except to check the join at 1949.
- **Deliverables:** the rates in force with their dates and coverage; an annual average if one can be made;
  a proposed value and tier for 1946–48.
- **Acceptance:** S1–S5; the Bank of Spain series located (or its absence documented, with a manual-download line).

<a id="r-003"></a>

### R-003 · Eastern-bloc and controlled official rates still rated A

P1 · Suited to: Codex · Origin: [data-backlog §3 and §5](data-backlog.md#3-curated-lists-needing-a-systematic-source)

Codex filed the [Poland and Hungary pilot handoff](investigations/R-003-controlled-official-rates/HANDOFF.md) on 2026-12-07 (current checkout, main, baseline `844ba8c`). The broader scope is inventoried and awaits follow-up assignments.

**Done 2026-12-10 by Claude Code** (commit `R-003: …`): PLZ 1979–81 and 1982–84 rated C through `EXCHANGE_CONTROLS`,
quoting World Bank, _Poland: Reform, Adjustment, and Growth_ (1987), vol. I p. 143 ¶91 ("about three times", "about
four times the official rate"; 1982 stays D, a hyperinflation year). HUF 1968–81 quotes Marer (1985) p. 55 on the
commercial and tourist rates, unified in October 1981; HUF 1982–84 and 1990 quote Asea and Dueker (1995) p. 3, whose
black-market series runs to 1990. 23 years A → C, values unchanged. The broader inventory
(`data/follow-up-inventory.csv`) is for separate tasks.

- **Question:** These official rates are rated A for want of a quote saying the market rate differed: Poland
  1979–84 (`PLZ`, World Bank) and Hungary 1968–84 (`HUF`). Also not covered by the premium data: the Soviet bloc
  beyond the entries already quoted, Iran before 1999, the Reichsmark 1934–48. Find quotable evidence of exchange
  controls or parallel premia for each, year by year.
- **Scope:** In: those currencies and years. Out: years already rated C (see `EXCHANGE_CONTROLS` in
  `scripts/data/curation.ts`).
- **Deliverables:** per currency, the quoted periods, each as a proposed `EXCHANGE_CONTROLS` entry with its
  `cite` quote.
- **Acceptance:** S1–S5; each quote supports exactly the years proposed (sourcing-guide: "Each covers only the
  years its quote supports").

<a id="r-004"></a>

### R-004 · Exchange-control periods after 1998 without a quote

P1 · Suited to: Codex · Origin: [data-backlog §3, "After 1998"](data-backlog.md#3-curated-lists-needing-a-systematic-source)

Codex filed the [partial Nigeria and Argentina handoff](investigations/R-004-exchange-controls-after-1998/HANDOFF.md) on 2026-12-08. Codex filed the [South Sudan and Ethiopia handoff](investigations/R-004-exchange-controls-after-1998/SSP-ETB-HANDOFF.md) on 2026-12-09. The remaining country packets stay open.

**Integrated 2026-12-09 by Claude Code:** Nigeria 2016–23,
Argentina 2020–21, South Sudan 2018–21 and Ethiopia 2016–23 rated C from IMF and World Bank reports, values
unchanged (m0-data-sources.md, "Exchange controls after 1998"). Not taken: Argentina 2019 (controls from September
only; stays A). Still open: Ethiopia 2008–10, and Libya, Uzbekistan, Turkmenistan and Eritrea.

**Uzbekistan, searched 2026-12-10 by Claude Code** (commit `R-004: …`): the app rates the official rate A for 1996–2016.
The World Bank's _Assessing Uzbekistan's Transition_ (Country Economic Memorandum, 2021;
[openknowledge download](https://openknowledge.worldbank.org/bitstreams/fcd09997-4603-535f-acc6-36cbb16c19da/download),
text page 32) says "Prior to September 2017, the Central Bank of Uzbekistan (CBU) administratively set the official
exchange rate … The system resulted in a dual exchange rate regime where the official rate coexisted with the widely used
unofficial black-market rate. Differences between the official and unofficial rates were high". It gives no start
date, so no years were changed. imf.org refused both the 2018 Article IV report (CR 18/117) and its mission
concluding statement (HTTP 403, not retried); a search summary attributes to that statement a black-market premium
of more than 100% from 2014 (unverified). Libya, Turkmenistan and Eritrea (A for 1999–2019, 2009–20 and 1997–2024)
not yet searched.

**Uzbekistan, integrated 2026-12-10 by Claude Code** (commit `R-004: …`), from CR 18/117, which the user downloaded
(text page 5, ¶3): "FX at the official exchange rate was allocated to preferred customers and activities, while the
remainder of FX demand had to be covered in the black market, where the spread sometimes rose to over 100 percent".
Its Figure 2, panel B charts both rates for 1998–2017: the black market's is well above the official in 1998–2002
and from 2009, and the two nearly meet in 2003–08 (read from the chart; no figures printed). The official rate is
now C for 1998–2002 and 2009–2016 (2017 was already C); 1996–97 (before the chart) and 2003–08 stay A. The report
is cited from `.cache/books/imf-cr-18-117.pdf` (imf.org refuses scripted downloads).

**Libya, Turkmenistan and Eritrea, integrated 2026-12-10 by Claude Code** (commit `R-004: …`):

- **Libya:** C for 2015–2019 (2020 was already C).
  - 2015: World Bank, "Libya's Economic Outlook – Spring 2016": "In the parallel market, the LYD depreciated by
    around 160 %".
  - 2016: the World Bank's Fall 2016 outlook, as the Libya Herald quoted it on 11 October 2016: "the LYD in the
    parallel market lost 73 percent of its value". The World Bank page's own text isn't in its HTML.
  - 2017–2019: World Bank Macro Poverty Outlook, October 2020, p. 164: "parallel market rates from LD/US$9.2 in
    2017 to LD/US$4.0 in 2019", against an official rate near 1.4.
  - 1999–2001 stay A: the 2002 devaluation and unification is described on Wikipedia without a dual rate, and no
    quoted source was found for those years. 2014 stays A.
- **Turkmenistan:** C for 2017–2019 (2021 on was already C), from the EBRD's Transition Report country assessments.
  - 2018–19, p. 2: the parallel rate "reached 16 to 17 manats per dollar in September 2018, significantly up from
    6.6 manats in September 2017", against the official 3.5.
  - 2019–20, p. 2: "around 17 to 19 manats per US dollar in the first three quarters of 2019".
  - 2020 stays A: the 2020–21 assessment's page is rendered by script and its text couldn't be read. 2016 stays A:
    a January 2016 report of 4.20 in some cities (EurasiaNet, through a search summary, unread) suggests a gap of
    about 20%.
  - The US Commerce Department's 2026 country guide confirms the official 3.5 "since 2015" and an unofficial
    19–19.6 "over the last few years", without dates.
- **Eritrea:** nothing quotable. No IMF, World Bank or AfDB source with a parallel rate was found. The existing 2025
  entry cited Wikipedia's "around 100 ERN for US$1", which Wikipedia tags as needing a citation; dropped
  2026-12-11 as the user decided, so 2025 is A again until a source is found.

**Done 2026-12-11 by Claude Code.** The user downloaded the two IMF reports to `.cache/sources/`.

- **South Sudan 2022–23 stay A.** IMF Country Report No. 24/2 (2024) covers 2024: the premium "peaked at 179 percent
  in July 2024 (from 15 percent at end-January, before the shock)" (p. 11). That agrees with CR 24/160's premium
  below 5% on average in 2022–23, already in the curation note.
- **Ethiopia before 2016 stays A.** The 2025 Selected Issues paper (SIPEA2025105) has the same text and Figure 1 as
  CR 25/189, already cited for 2016–20. Read from the figure (approximate, not quotable): the monthly premium is
  under about 10% in 2010–14 and about 10–15% in 2015, at the 10% threshold. The figure starts in January 2010, so
  2008–09 have no source.

- **Question:** After 1998 the premium data ends, and only quoted entries rate an official rate C. Not covered
  for lack of a quote: Argentina 2019–21, Nigeria 2016–23, South Sudan 2018–23, Ethiopia before 2024, and the
  earlier years of Libya, Uzbekistan, Turkmenistan and Eritrea.
- **Scope:** In: those. Out: Iran, Lebanon, Syria, Sudan and Yemen (they use the World Bank's alternative factor).
- **Deliverables:** proposed `EXCHANGE_CONTROLS` entries; where a quoted source gives the parallel rate's size,
  the band (10–25%, 25–50%, …).
- **Acceptance:** S1–S5; sources preferred in the sourcing guide's order (IMF Article IV reports and central banks
  before news).

<a id="r-005"></a>

### R-005 · Lineage dates more precise than their sources

P1 · Suited to: Codex · Origin: [data-backlog §4](data-backlog.md#4-citations-to-strengthen)

Claimed and handed off locally by Codex on 2026-12-07 in the current checkout (main, baseline `844ba8c`). [Handoff](investigations/R-005-lineage-date-precision/HANDOFF.md).

**Integrated in part 2026-12-10 by Claude Code** (commit `R-005: …`). Seven links now cite the document that dates
them, each quote checked by `pnpm data:citations` (`LINEAGE_CITES`), and each document is its own lineage source:

- AON→AOR 1995-07-01, now A (Lei 4/95, arts. 1 and 10, read by OCR).
- ALK→ALL 1965-08-16 (was 08-01), B (Bank of Albania history p. 115).
- X-DZF→DZD 1964-04-10 (was 04-01), now A (Loi 64-111, JORA of 10 April 1964, p. 443, read by OCR).
- MLF→XOF 1984-06-01, now A (BCEAO, WAMU history vol. II, p. 549).
- X-BSP→BSD 1966-05-25, B (Bundesbank metadata p. 20).
- GHC→GHS kept at 2007-07-01, B (Bank of Ghana Annual Report 2007 p. 7); the 3 July cash issue (p. 33) is in the note.
- X-GHD→GHC kept at 1967-02-23 (Wikipedia), with the Bank of Ghana's 17 February quoted in the note.

**Done 2026-12-11 by Claude Code** (commit `R-005: …`). The five remaining links:

- BRB→BRC 1986-02-28, now A: Decree-Law 2,283, art. 1 § 1 ("O cruzeiro corresponde a um milésimo do cruzado") and
  art. 44 (in force "na data de sua publicação"), from the Senate's text of the original publication; the Senate's
  record of the act gives the Diário Oficial of 28/02/1986, p. 3085.
- ZRZ→ZRN kept at 1993-10-22, B: ISO 4217 Amendment 67, "The New Zaire is effective from October 22, 1993", is
  checked and quoted in the note; the ratio stays on Wikipedia.
- GQE→XAF kept at 1985-01-02, B: now cites Wikipedia's "Equatorial Guinean peseta", which gives the day and the 4:1
  ratio ("Equatorial Guinea entered the Franc Zone on 2 January 1985").
- X-SRP→X-RNP reduced from 1956-04-03 to 1956: the article's text gives only the year. The 3 April 1956 is the date
  printed on the first notes (its banknote table and catalogues), not a sourced changeover day.
- MTP→MTL kept at 1972, as its source gives it ("the currency of Malta from 1972"; decimalised in May 1972). The
  catalog's 1968 boundary is moved to [R-069](#r-069). Albania's catalog start was settled on 2026-12-10 (1947).
- Ghana's 1967 gazettes are not needed: the link cites Wikipedia's 23 February and quotes the Bank of Ghana's 17
  February in the note.

**Earlier notes:** BRB→BRC (planalto.gov.br reset the connection), X-SRP→X-RNP (IMF 20/82: HTTP 403), ZRZ→ZRN (the
Banque du Zaïre report's URL now returns 404), MTP→MTL (Central Bank of Malta: HTTP 403) and GQE→XAF (the Le Monde
reproduction wasn't read) are unchanged until their sources are read. The catalog starts MTL in 1968 and the
lineage in 1972. Ghana's 1967 gazettes are still a manual download.

- **Question:** About twelve lineage links give an exact day where the cited source gives only a year or month:
  AON→AOR, ALK→ALL, GQE→XAF, BRB→BRC, X-SRP→X-RNP, both cedi links, X-DZF→DZD, MLF→XOF, X-BSP→BSD, ZRZ→ZRN,
  MTP→MTL. For each, find a source for the day or propose reducing the date to what the source gives. Check the
  codes against `scripts/data/lineage.ts` first: some were renamed on 2026-12-07.
- **Scope:** In: those links; any other link found with the same problem. Out: ratios (R-006).
- **Deliverables:** per link, the current date and citation, the proposed date and citation with quote.
- **Acceptance:** S1, S4, S5; every listed link resolved one way or the other.

<a id="r-006"></a>

### R-006 · Lineage citations to strengthen

P2 · Suited to: Codex · Origin: [data-backlog §4, §5](data-backlog.md#4-citations-to-strengthen)

**Done 2026-12-18 by Claude Code** (commit `R-006: …`): [handoff](investigations/R-006-primary-lineage-citations/HANDOFF.md) integrated, with
its departures noted there. Better sources for 65 links, 50 of which rose to A; six dates changed, no ratio. Every quote was checked again
by `pnpm data:citations`. The 218 links not looked at are [R-113](#r-113).

- **Question:** Find primary sources for: `CSK→CZK` and `CSK→SKK` (1993; par only implied by overstamped notes:
  Czech National Bank, Slovak currency act); `MGF→MGA` (2005; 5:1 only implied; Banque Centrale de Madagascar);
  the years of ISO 4217 amendments 106 and 107 (inferred from sequence); and central-bank sources that would lift
  pre-ISO changeover dates from B to A.
- **Deliverables:** per link, the primary citation with quote and the tier it would earn.
- **Acceptance:** S1, S4, S5.

<a id="r-007"></a>

### R-007 · Unexplained extreme moves rated D

P2 · Suited to: Codex · Origin: [data-backlog §3, "Extreme moves"](data-backlog.md#3-curated-lists-needing-a-systematic-source)

Codex filed the [partial extreme-price handoff](investigations/R-007-extreme-price-moves/HANDOFF.md) on 2026-12-09.

- **Question:** These moves are rated D because no cited event explains them. Likely errors in Clio Infra: CPI
  China 1912, Thailand 1913 and 1920, Colombia 1902. Plausibly real: Cuba 1932, Thailand 1931, Colombia 1921 and
  1930, Venezuela 1921, the Philippines 1946–47, Greece and South Africa 1902. For each, find a second price series
  or a quote stating the move.
- **Deliverables:** per item, the verdict (error or real), the evidence, and a proposed `EXPLAINED_MOVES` entry
  or replacement values.
- **Acceptance:** S1–S5.

**Integrated in part 2026-12-24 by Claude Code** (commit `R-007, R-018, R-020, R-021: …`), one verdict per move:

- **Philippines 1946 and 1947: real.** Manila's official index falls from 691.5 to 521.7 and 387.2 (`EXPLAINED_MOVES`, now B). The same table gives 1935–37.
- **China 1912: an error in Clio Infra.** It halves prices in 1912 and doubles them in 1913. Allen et al.'s basket for Beijing rises 5%, and Suzhou's falls 24%.
  1912 now follows Beijing's, at D.
- **Colombia 1902: in doubt.** Pardo's index for Bogotá, in paper pesos, rises 318% (Meisel 1994, p. 167). Ours falls 29%, and is probably in coin (inference).
  It stays at D, with the doubt in its note.
- **South Africa 1902: a year early in Clio Infra.** Clio credits 1653–1912 to De Zwart. Its changes match his Cape basket (GPIH, 1837–1913) one year later:
  the correlation over 1840–1908 is 0.97, against 0.14 unmoved. 1653–1911 now stand a year later, and 1652 is dropped. 1903, the year of the large
  move, is D. Before 1837 the move is inferred. **Replaced 2027-01-01 (R-192)** by his basket itself.
- **Still open:** a second series for Thailand 1913, 1920 and 1931, Cuba 1932, Venezuela 1921, Colombia 1902, 1921 and 1930, and Greece 1902. They stay at D.

**Second search, 2026-12-24, Claude Code** (commit `R-007, R-020: a second series …`):

- **Thailand 1913: real.** Siam's yearbook has export rice down 21% (8.21 to 6.50 ticals a picul, 1912–13 to 1913–14). C again.
- **Thailand 1920: real, but 1919's level looks too high.** The official index of foods bought in Bangkok goes 235 to 128 (1915–16 = 100). Clio Infra has 355 to 133. 1920 is C again, and 1919 is D.
- **Colombia 1921 and 1930: real.** Food fell 19% in Bogotá and 26% in Medellín in 1921. Building materials fell 21.7% in 1930 (_Borradores de Economía_ 121, pp. 60 and 48).
- **Colombia 1902:** stays at D. No series in coin was found to replace it. The same paper's city series start in 1902 or are in paper pesos.
- **Greece 1902:** a separate commit proposes another index for 1833–1913 (Mitrofanis, in Dertilis's _History of the Greek State_). The fall comes from a spike in 1901 in Clio Infra, whose figures are a GDP deflator; the other index has neither.
- **Still open, at D:** Thailand 1931 (Siam's yearbooks after 1922–23 have no download link on the site that has the earlier ones), Cuba 1932 and Venezuela 1921 (no second series found, in Spanish or in the League's yearbooks; De Corso's 2013 article on Venezuela is said to have one, but no copy could be opened).

**Third search, 2026-12-24, Claude Code** (commits `R-007: …`). The list was worked out again from `history.json`: ten moves had no cited event, or were in doubt.

| Move                                                             | App          | Verdict             | Evidence                                                                                                                                                                                                                                                                   |
| ---------------------------------------------------------------- | ------------ | ------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Thailand 1931                                                    | −42%         | real, now C         | Garden, Siam No. 1 rice in London: 34.75 to 21.94 gold francs a quintal, −37% (League, _Statistical Year-Book 1932/33_, p. 71); the baht was on gold until May 1932                                                                                                        |
| Venezuela 1921                                                   | −25%         | real, now C         | De Corso (2018), p. 37: GDP of 1,532 and 1,179 million bolívares, and 9,475 and 9,222 at the prices of 1984, so −20.9% (**derived**). To 1949 his deflator is a price index of his own                                                                                     |
| East Germany 1951                                                | −21.2%       | real, now C         | the state cut the free shops' prices: 1,214.5 in January 1950, 665.4 in January 1951 (_Statistisches Jahrbuch 1953_, p. 579). A worker's household of four paid 632.54 marks a month in 1950 and 499.17 in 1951, −21.1% (**derived**; the GDR's yearbook for 1957, p. 216) |
| Dominican paper 1868                                             | ×55          | real, now C         | García (1906), p. 169: the paper "había desaparecido de la circulación" by its holders' will                                                                                                                                                                               |
| Danzig 1922–23, Lithuania's auksinas 1922, Khiva's tenga 1918–19 | ×18 and more | real, stay at D     | the German mark's and the ruble's collapse, under a fixed rate. The note now says so in place of "no cited event"                                                                                                                                                          |
| Cuba 1932                                                        | −22.5%       | unconfirmed, D      | see below                                                                                                                                                                                                                                                                  |
| Greece 1902                                                      | −25.5%       | open, D             | waits on the user: the other index (Mitrofanis) above                                                                                                                                                                                                                      |
| Colombia 1902, in coin                                           | −29%         | in doubt, D         | no series in coin found                                                                                                                                                                                                                                                    |
| South Africa 1903                                                | −22%         | as settled above, D |                                                                                                                                                                                                                                                                            |

- **Cuba, 1903–57:** Clio Infra's two runs are one printed index, of food: Zanetti and García Álvarez (1976, p. 433), in Santamaría (2000), appendix 2. The table also has 1903, 1935 and 1936, so the two runs are now one.
  1932 has no second series.
- **Colombia's paper peso, 1886–1905:** it used the coin's prices, which fell in 1902 while paper prices quadrupled. It now has its own (`CO-PAP`), Pardo's index in Meisel (1994), p. 185: C, and D from 1900. The coin keeps Clio Infra's.
- **Santamaría's own index for 1872–97** is in gold pesos, while the app's Cuban money of 1872–92 is the bank's notes: done in [R-160](#r-160).
- **Dead ends.** Thailand: Ingram's book is lending only, Owen stops in 1914, and theses at Boston and Thammasat have no price for 1930–31. Cuba: _Problems of the New Cuba_ (1935) has no index, the USDA's Cuban figures are
  quantities, and the League's yearbooks have no prices for Havana. Venezuela: the League, Astorga (2007) and Baptista have none. Colombia: none in coin.
- **What is left:** Cuba 1932, Greece 1902 and Colombia 1902.

**Checked again 2026-12-25, Claude Code:** Greece 1902 is settled (Mitrofanis's index is in). Two moves stay at D, and no new search was made, as every lead that is online is recorded above.

- **Cuba 1932:** needs a second price series for Havana, from a library.
- **Colombia 1902, in coin:** needs prices in silver or gold for 1901–03, from newspapers or archives.
- **Proposed status:** `blocked`, on those two.

**Fourth search, 2026-12-25, Claude Code** (commits `R-007: …`). Both moves now have an answer.

- **Cuba 1932: real, now C.** Cuba's own customs figures, given by the Canadian Trade Commissioner in Havana (_Commercial Intelligence Journal_), have dried cod at 13.76 cents a kilo in 1931 and 9.44 in 1932, −31%, and onions
  at $33.84 a tonne and $25.97, −23% (**derived**, before duty). The index falls 22.5%. The figures, pages and other prices are in [m0-data-sources.md](m0-data-sources.md#cubas-food-in-1932-and-colombias-prices-in-coin-2026-12-25-r-007).
  This is a check on two foods, not a second index.
- **Colombia 1902, in coin: Clio Infra's fall is replaced.** To 1899 its “coin” prices are Pardo's paper index, a year early. For 1901–04 it follows a database whose own source is not stated, and nothing found agrees with it. The coin's prices for 1886–1904 are now Pardo's
  index divided by the paper pesos to a silver peso (**derived**): C, and D from 1899. They rise 77% in 1902. The one other series, a farm's food ration in Antioquia, falls 3% in coin that year, so 1902 stays at D.
- **Searched for Cuba, with no price series:** _Problems of the New Cuba_ (1935; prices for 1933–34 only, pp. 78 and 80), _The Agriculture of Cuba_ (1942), the _Commerce Yearbook_ 1930, _The Foreign Trade of Latin America_, part II, section 18 (1940; “Price and quantum indexes of Cuban
  imports are not available”, p. 35), _Estadística_ 1943, vol. IX of the _Historia de la Nación Cubana_, Le Riverend, Devereux and Ward's appendix, and Dye. The _Diario de la Marina_ at the Digital Library of the Caribbean has April 1930 and then nothing until 1947.
- **Would settle more, for the user to fetch.** All are for loan only or behind a bot check:
  - Cuba, a second index: [Wallich, _Monetary Problems of an Export Economy_](https://archive.org/details/monetaryproblems0000unse_q1d9) (1950), [_Un estudio sobre Cuba_](https://archive.org/details/unestudiosobrecu0000grup) (1963) and [Schroeder, _Cuba: A Handbook of Historical
    Statistics_](https://archive.org/details/cubahandbookofhi0000schr) (1982), their tables of prices, 1929–35; Alienes Urosa, _Características fundamentales de la economía cubana_ (1950, no copy online found), its price index for real income; and Zanetti and García Álvarez (1976), p. 433, for how the index was made.
  - Colombia, 1900–04: the “country notes” of the Oxford Latin American Economic History Database, for its price index before 1923; and Bogotá's newspapers of 1901–03, which the Banco de la República's digital library closes to automated reading.
- **Closed 2026-12-25 by Claude Code:** the shift by a year was checked against Clio Infra's own file and Meisel's table 3.2 (p. 164): the rates for 1886–99 are his for 1887–1900.

<a id="r-008"></a>

### R-008 · Market rates for currencies quoted only officially today

P2 · Suited to: Deep Research · Origin: [data-backlog §5, "Today's rates that are only official"](data-backlog.md#5-coverage-gaps)

Codex verified live endpoints from the published app's browser origin and filed a [partial handoff](investigations/R-008-current-market-rate-sources/HANDOFF.md) on 2026-12-08. The [Deep Research report](investigations/R-008-current-market-rate-sources/2026-12-07-R-008-market-rates.md) led to one SDG integration candidate. Other markets remain open for the access, scope and reuse checks in the handoff.

**Integrated in part 2026-12-10 by Claude Code** (commit `R-008: …`), as the user decided: SDG's current rate is Rate
Sudan's parallel-market midpoint at C (`fromRateSudan` in `rates/providers.ts`; spec §6.5), live or bundled if no
more than three days old, then the official rate at D. The feed's field is `buy`/`sell`, not bid/ask. Open: Yemen's
two note markets, Ethiopia and Libya, and the other currencies in the question.

- **Question:** Cuba, North Korea, Sudan, Somalia, Yemen, Eritrea and Turkmenistan (D) and Burma, Burundi and
  Malawi (C) have only official current rates, so conversions through prices to today can be several times too
  high (Sudan: 599 a dollar against a 2025 average of 2,213). Is there a free, openly licensed, regularly updated
  source of market rates for them that a static site may fetch or bundle? Also: a quotable source of a wide gap
  for Ethiopia and Libya.
- **Scope:** Out: keyed or paid providers (spec D6).
- **Deliverables:** candidate sources with licence, update frequency, method, coverage and an API or file URL.
- **Acceptance:** S1, S4, S5; each candidate's terms quoted.

**Integrated in part 2026-12-24 by Claude Code** (commit `R-008: …`): Malawi, Yemen (Aden) and South Sudan take the World Food Programme's monthly market rate at C (CC BY 3.0 IGO), bundled at build
time and used for 100 days from the figure's own date, then the official rate; Sudan's stands behind Rate Sudan (spec §6.5). South Sudan's official rate is D, Libya's B with a note.
[Candidates](investigations/R-008-current-market-rate-sources/2026-12-24-candidates.csv).

**The years before, put on the same basis 2026-12-24 by Claude Code** (commit `R-008: …`): yearly rates for 2023–25 stood at the official level while today's were the market's, so
100,000 kwacha was $57.12 for 2025 and $23.30 now. Malawi 2020–25, South Sudan 2024–25, Libya 2023–25 and Sudan 2023–25 now take the market's averages at C, and Libya's current rate is the
market's too (9.89, October 2026). The World Bank's factor no longer counts as a market rate where it is close to the official one, so Burma's 2024–25 say they are official. A test guards
the join ([m0-data-sources](m0-data-sources.md), "The market's yearly averages").

**Cuba, 2026-12-24** (commit `R-008: Cuba…`): the central bank's floating rate, 911 pesos on 10 December, C, for 30 days from its own date. The rates page offers it for use on other sites
("Integración para terceros. Publica las tasas en tu sitio"), though the site's general terms ask for permission to copy.

**The years left at the official rate, 2026-12-24** (commit `R-008: Libya, South Sudan…`): Libya 2014–21, South Sudan 2013–21, Ethiopia 2017–25 and Burundi 2015–25 take the market's yearly averages at C, each from the year after market and official
rates were last close ([m0-data-sources](m0-data-sources.md), "Earlier years at the market's rate"). South Sudan 2012 has no market figure; Ethiopia 2025 has only January to June. FEWS NET's data warehouse refused requests
(403) on the evening of 24 December, so its series weren't compared, and Somalia's bundled rate may not refresh until it answers.
Libya 2017 loses its household factor, as its price level comes out at a tenth of the United States'.

**Cuba 2021–25, 2026-12-24** (commit `R-008: Cuba's informal rate…`): 56, 121, 212, 325 and 375 pesos to the dollar in place of the fixed 24, which had made 1,000 pesos $41.67 in 2025 and $1.10 now.
ECLAC gives the averages for 2023 (January to November), 2024 and 2025 (January to November), C. None was found for 2021 and 2022, so those are halfway between the rates at the start and the end of the
year, D. The second official rate, 120 for the public, is from August 2022 (ECLAC 2024 and 2025; its 2023 edition says July). elTOQUE's own daily series needs a key and has no open licence.

- **Remains:** Somalia is in, from FEWS NET, with the World Bank's estimate as backup (commit `R-008: Somalia…`); its yearly rates for 1995–2025 are the same survey's (2026-12-25). The bundled figures need `pnpm data:rates` run every two months or so for the monthly ones,
  and every month for Venezuela and Cuba. The last six currencies are below.

**The last six, searched again 2026-12-25 by Claude Code.** A usable rate has a named source, a date within about 100 days, terms that allow showing it with credit, and a second source to check it. Where a rate appears only in reports or the press, one figure is held by hand
(`rates/held-market.ts`), bundled, and counts for 100 days; then the official rate is used and the build says so. Quotations and checks: [m0-data-sources](m0-data-sources.md), "Market rates held by hand".

| Currency           | Shown before | Now                                                                                        | Official rate against the market's                                                     | State                                                                                            |
| ------------------ | ------------ | ------------------------------------------------------------------------------------------ | -------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------ |
| Ethiopia (ETB)     | 161.86, B    | **194**, end of November 2026, C (UNDP, in Capital)                                        | The market is about 20% dearer, so floating the birr in July 2024 didn't close the gap | Settled; renew each quarter, by 10 March 2027                                                    |
| Burma (MMK)        | 2,100, C     | **5,100**, November 2026, C (World Bank); 2022–25 at 2,448, 3,130, 4,351 and 4,302, C      | The market is 2.4 times as dear                                                        | Settled; renew by 3 March 2027. DVB had about 5,400 to 5,500 in late December                    |
| Turkmenistan (TMT) | 3.5, D       | **18**, 26 November 2026, C (Chronicles of Turkmenistan); 2017–25 at 6.6 to 31.25, C and D | The market is 5 times as dear                                                          | Settled; renew by 6 March 2027                                                                   |
| Cuba (CUP) by day  | 911, C       | No change: the central bank's floating rate is already a daily figure                      | The informal market was about 4% dearer in December 2026 (about 970 against 934)       | Adequate. The informal rate by day needs a key and leave from elTOQUE ([letter 24](OUTREACH.md)) |
| Burundi (BIF)      | 3,015, C     | No change, but the note now has the gap: about twice as much in July 2026                  | The market is about twice as dear                                                      | Blocked, see below                                                                               |
| Eritrea (ERN)      | 15.18, D     | No change                                                                                  | Not known: claims run from 40% dearer to 7 times                                       | Blocked, see below                                                                               |

- **Burundi:** the last clean figure is a premium, "raising the premium from 94.2 percent in April to 98.5 percent in July" (World Bank, [Macro Poverty Outlook, October 2026](https://thedocs.worldbank.org/en/doc/bae48ff2fefc5a869546775b3f010735-0500062021/related/mpo-bdi.pdf), p. 2).
  With July's official average of 2,988 (Frankfurter) that is about 5,930 francs (derived), but it is five months old. Newer figures, 6,200 to 6,300 in November and December 2026, are from traders of dollar tokens online:
  [African Exponent](https://www.africanexponent.com/top-10-african-countries-where-the-dollar-costs-most-on-the-street-in-2026/) (6,227 on 14 November), which has since suspended its figures "while we review the terms of our market sources", and ETCurrency, all rights reserved.
  Not used without the user's decision. The French Treasury has about 6,300 in a brief behind a bot check. The Burundian press (Iwacu, Yaga, Burundi Eco, SOS Médias, Jimbere) gave no dated rate for 2026.
- **Eritrea:** no dated rate. [Afrique Finance](https://www.afriquefinance.com/en/eritrea-finance-overview.html) credits the African Development Bank with "an average premium of about 40%" (its interim strategy for 2025–2027, closed to programs, not read);
  an [opposition paper of July 2026](https://eritreahagerey.com/wp-content/uploads/2026/07/The-Weaponization-of-Currency_An-Analysis-of-Monetary-Repression-in-Eritrea_Revised.pdf) reckons with 80 to 100 nakfa and names no source. BTI 2026 says only that there is a black market.
  Searches in English, Tigrinya and Arabic found nothing else. The World Bank's outlook of October 2026 has no figure.
- **Tried for all six and no use:** the World Bank's _Real Time Prices_ covers Ethiopia, Burundi and Burma, but its `exchange_rate_unofficial` is the official rate; it has nothing on the other three. The World Food Programme's files have no exchange rate for Burma, stop in April 2024 for Burundi, June 2025 for Ethiopia
  and 2009 for Eritrea, and don't exist for Turkmenistan and Cuba. FEWS NET, Rate Sudan and elTOQUE's interface were not asked.
- **Couldn't be read by a program:** the UNDP's profile for Ethiopia (403), The Irrawaddy and Mizzima (403), Burma's central bank (503), the French Treasury (bot check) and the African Development Bank (bot check).
- **Letters drafted:** [OUTREACH](OUTREACH.md) rows 22 to 25.

**Status:** still `blocked`, for Burundi and Eritrea only. Either would be unblocked by a dated rate from a named source; Burundi also by the user accepting the online traders' rate or the derived one at D.

**North Korea, 2003–25, 2026-12-25 by Claude Code** (commit `R-008, R-021: …`): the won takes the market's rate in place of the official one: single reports for 2003–09 (D), averages read off charts for 2010 (D)
and 2011–22 (C), and printed averages for 2023–25 (C). Sources: two publications of the Korea Development Institute ([m0-data-sources](m0-data-sources.md), "North Korea's markets"). The official figure is in each note.
A current rate exists: [AsiaPress](https://www.asiapress.org/korean/nk-korea-prices/) publishes one each week (65,000 won on 18 December 2026; the official rate is 130). Its site says "All Rights Reserved"; no terms of reuse were found on it.
It is built in a commit of its own (`R-008: North Korea's current rate…`), accepted by the user on 2026-12-25, with credit: one figure, bundled, C, for 30 days from its own date. Run `pnpm data:rates` every month.
Daily NK's terms forbid use in databases, so its own page isn't used.

**Eritrea, integrated 2026-12-25 by Claude Code** (commit `R-008, R-021: Eritrea's nakfa…`), as the user decided: about 21.1 nakfa per dollar, D, for 2025 and today. The user downloaded the African Development Bank's
_Interim Country Strategy Paper 2025–2027_; p. 5 says "a parallel market exists, which offers higher premiums averaging around 40% above the official rate", which is 15.075 (**derived**: 15.075 × 1.4). The bank gives no date. Against it: the opposition
paper's 80 to 100 nakfa, which names no source. Years before 2025 stay official. The estimate counts until September 2027 (`maxAgeDays`). **Status:** `blocked`, for Burundi only: a dated market rate since July 2026.

<a id="r-009"></a>

### R-009 · Price indices that stopped

P2 · Suited to: Codex · Origin: [data-backlog §5, "Indexes that stopped"](data-backlog.md#5-coverage-gaps)

**Handed off 2026-12-17 by Claude Code:** [handoff](investigations/R-009-stale-price-indices/HANDOFF.md). 42 new values: Curaçao, the Cayman
Islands, New Caledonia and Burma (FAOSTAT, CC BY 4.0), Eritrea (World Bank staff rates) and Syria (its statistics commission) to 2025.
Yemen still ends at 2014. The user decided to ship Syria with attribution and to add Eritrea.

**Integrated 2026-12-17 by Claude Code** (commit `R-009, R-020, R-022, R-078: …`), as handed off: `sources/stale-cpi.ts`. Syria 2013–14 is R-108, the WEO loader R-109.

- **Question:** Syria, Curaçao, Burma and Eritrea end in 2019, the Cayman Islands and New Caledonia in 2016, Yemen in
  2014; they are rated D after that (`STALE_AFTER`). Find newer figures from each statistics office or another
  open source.
- **Deliverables:** per economy, the series, its base, licence and the years it adds, with the join to the
  existing series.
- **Acceptance:** S1–S5.

<a id="r-010"></a>

### R-010 · Czechoslovakia and North Korea at 1970

Codex filed the [1970 join handoff](investigations/R-010-un-rates-at-1970/HANDOFF.md) on 2026-12-09.

P2 · Suited to: Codex · Origin: [data-backlog §5, "Disagreements"](data-backlog.md#5-coverage-gaps)

**Done 2026-12-09 by Claude Code** (commit `R-010: …`): the UN's CSK figures match the World Bank's commercial rate
(Czechoslovakia: Transition to a Market Economy, 1991, table 3.5, p. 151) in every year 1970–89, not just 1970, so
the whole run now has its own note: the commercial rate, used for trade, against an official rate for statistics of
about 5 to 7 koruny (p. 54). 1990 has the unified rate's note. KPW 1970 says the UN's 2.57 is the noncommercial rate
for dealings with capitalist countries, against the nominal 1.20 before, citing Nautilus (the CIA table wasn't read
from an image). Values and tiers unchanged. `UN_FILLS` entries can now carry checked citations. Left as they were:
the UN's country-level conversion inputs, which would settle which basis it chose.

- **Question:** The official rates to 1969 (7.20 and 1.20) meet the UN's series from 1970 (27 and 2.57), though the
  official ones hadn't changed by January 1970. Which rate did the UN's national accounts file use, and how should
  the two runs join?
- **Deliverables:** the UN's documented conversion method for these countries; a proposed handling (break, note,
  tier).
- **Acceptance:** S1–S5.

<a id="r-011"></a>

### R-011 · Doubtful single rates: Austria 1950, Israel 1953–55, France 1949, Taiwan 1950–56

P2 · Suited to: Codex · Origin: [data-backlog §5, "Rates checked against West Germany's tables"](data-backlog.md#5-coverage-gaps)

**Integrated in part 2026-12-09 by Claude Code** (commit `R-011: …`): TWD 1950–56 (IMF) rated C through
`EXCHANGE_CONTROLS`, and 1957 (Penn World Table, a market source the rule skips) C with its own note, both quoting the
World Bank's FE-11 (1959) p. 16 on the multiple-rate system of 1951–58. Values unchanged: NT$1,000 is $53.2481 in 1953
and $40.3551 in 1957. Open: 1958 (still B), the underlying Taiwanese rate schedules, and the Austria, France and
Israel packets.

**France and Israel integrated 2026-12-11 by Claude Code** (commit `R-011: …`), as the user chose:

- **France 1946–49** from the Fed's table, 1948–49 at the free rate (308.6 and 331.5 francs to the dollar), rated
  B, with the official rate in the note; 1946–47 at A (118.9, as before).
- **Israel 1952–55** at Michaely's exporter's and importer's rates combined by the year's exports and imports in
  dollars (UN Statistical Yearbook 1955, table 146, pp. 392–393; 1954 provisional), rated B. **Derived:**
  (importer's × imports + exporter's × exports) ÷ (imports + exports) = 0.6950 (1952), 0.8883 (1953), 1.5426
  (1954); 1955 is 1.800 for both. In `sources/israel.ts`.
- **Austria 1950 and Taiwan 1958 checked 2026-12-18 by Claude Code** ([note](investigations/R-011-doubtful-midcentury-rates/2026-12-18-austria-1950-taiwan-1958.md)): 21.36 schillings (C) for 1950, and C for Austria 1949 and
  Taiwan 1958, are in, by the user's decision.
- **Still open:** Taiwan's rate schedules.

The research behind them:

- **France 1946–49:** the Federal Reserve's _Banking and Monetary Statistics 1941–1970_, table 15.24, p. 1038
  (`.cache/sources/BMS41-70_complete.pdf`, PDF p. 1033), in US cents per franc, annual averages. 1946 0.8409, 1947
  0.8407 (118.9 francs, as Clio Infra). 1948: official 0.4929 ("Based on quotations through Oct. 15"), free 0.3240.
  1949: official 0.4671 ("Based on quotations through Sept. 16; rate abolished thereafter"), free 0.3017. **Derived:**
  100 ÷ cents: 1948 official 202.9, free 308.6; 1949 official 214.1, free 331.5. Clio Infra's 199.6 (1948) and 237.0
  (1949) match neither; the 289 in the question has no recorded source.
- **Israel 1952–55:** Michaely, _Israel's Foreign Exchange Rate System_ (Falk Institute; `.cache/research/R-011/il/`),
  table 4-3, p. 90: the formal rate, "Averages of the several formal rates in force in 1952, 1953, and 1954, weighted
  by the value of transactions carried out at each rate". Exporter's and importer's: 1952 0.702 and 0.694; 1953 1.163
  and 0.830; 1954 1.663 and 1.506; 1955 1.800 both (0.357 in 1950–51). Table 2-1, p. 12, gives the rates in force
  and their dates. The app has the IMF's 0.3596, 0.9989 and 1.80 for 1952–54.
- **Austria 1950:** not in the Fed table (it starts in November 1953). Leads, unread: BIS Annual Report 1951; the
  OeNB's history page ("special rates for certain goods beside official"); WIFO's monthly reports of 1949–53.
- NBER's site was down on 2026-12-11, so Michaely's NBER volume wasn't read; the Falk edition was.

- **Question:** Settle each: Austria 1950 (the IMF's 20.00 against 16.3 by the dates of change); Israel 1953–55
  (one of several rates); the French franc 1949 (Clio Infra's 237 against 289); Taiwan 1950–56 (the IMF's 15.65,
  18.78 and 32.28, each for two years: year-end or one of several?).
- **Acceptance:** S1–S5; a proposed value or tier for each, or a stated reason to leave it.
- **Handoff:** [Verification and next steps](investigations/R-011-doubtful-midcentury-rates/HANDOFF.md). Partial findings, 2026-12-08. Other currency packets remain open.

**Taiwan integrated 2026-12-24 by Claude Code** (commit `R-011, R-014, R-015: …`): 1949, 1950 and 1953 from the Bank of Taiwan's monthly
selling rates (Lin 2013), and 1957–60 from the IMF's yearly averages, the rate trade paid, in place of the Penn World Table's government rates.
The table's shaded and underlined months of 1950 are certificate prices, a different kind of rate from January's 5.00, and are averaged with it as what a buyer paid. `X-TWL` 1946–49 has the Taipei
market's rate at D. 1951, 1952 and 1954–56 are unchanged. Evidence: m0-data-sources.md, 2026-12-24. Nothing remains open.

<a id="r-012"></a>

### R-012 · The cause of Brazil's 1.19

P3 · Suited to: Codex · Origin: [data-backlog §5](data-backlog.md#5-coverage-gaps)

Codex filed the [review handoff for the Brazil restatement verification and draft query](investigations/R-012-brazil-imf-factor/HANDOFF.md) on 2026-12-09.

- **Question:** The IMF's (and World Bank's) Brazil rates for 1960–93 were 19% too high; the IMF converted at
  about 2,311 cruzeiros reais to the real, not 2,750. Establish the cause from the IMF's documentation, so it can
  be reported to the IMF and the World Bank. (Brazil's central bank is already the app's source for 1960–94.)
- **Deliverables:** the explanation with evidence, and a draft note the user could send.
- **Acceptance:** S1, S4, S5.

- **Blocked 2026-12-24 on a reply from the IMF or the World Bank** (Claude Code): no document explains the factor. The
  fault is in the IMF's period averages alone: `BRA.XDC_USD.PA_RT.M` is the BCB's average selling rate (SGS 3698) over 2,310.7785 in every month from
  January 1993 to May 1994, while the end-of-period series, `EOP_RT`, is over 2,750, as the law has it. So December 1993's average (0.120905) is above
  its close (0.118584), though the currency fell all month. The World Bank's `PA.NUS.FCRF` and `PA.NUS.ATLS` carry it, its
  `DPANUSSPB` doesn't. Searched: WDI's metadata, the IMF dataset's methodology fields (blank) and the web. The figure could not be made from June 1994's
  daily rates. The query is ready for the user to send ([OUTREACH.md, no. 20](OUTREACH.md)); the monthly comparison is in
  [imf-factor.csv](investigations/R-012-brazil-imf-factor/data/imf-factor.csv). The app takes the BCB's rates and needs no change.

**Found 2026-12-25 by Claude Code** (commit `R-012: …`): the IMF's own printed yearbooks have the right averages, so the error came later, in the electronic series.

- **Evidence:** _International Financial Statistics Yearbook_, Brazil, line rf (period average), read on the page images: [1995](https://archive.org/details/micro_IA41948435_0019), pp. 252–253;
  [1996](https://archive.org/details/micro_IA41948438_0078), pp. 236–237; [1998](https://archive.org/details/micro_IA41948444_0182), pp. 264–265; and [2002](https://archive.org/details/micro_IA40706407_0060), pp. 300–301.
  All four divide by 2,750. For 1993 the 2002 edition prints 32.163 reais per thousand dollars; the central bank's months give 32.163 (**derived**: 88.4488 / 2,750 × 1,000); the World Bank has 38.277 today.
  [Year by year, 1972–96](investigations/R-012-brazil-imf-factor/data/ifs-yearbooks.csv).
- **When:** after the 2002 yearbook. The next edition found open, 2008, starts at 1996, so the year isn't known.
- **1994 has it too:** the yearbooks print 0.6393, the World Bank 0.6647. Dividing only January to May by 2,310.7785 gives 0.6647 exactly (**derived**).
- **A clue to how, not proof:** 2,310.7785 × 0.835 = 1,929.5000, and 0.835 is the IMF's own average for June 1994 in reais. So the old series may have been joined to the new one at June 1994, with 1,929.5
  as June's average in cruzeiros reais, where the central bank's is 2,296.26. This is an inference: about 15 divisors were tried, and no source for 1,929.5 was found.
- **No note explains it:** the IMF's _Country Notes_ of [September 2007](https://unstats.un.org/unsd/servicetradekb/attachments/IFS%20Book-GUID71219cc7a111490eafa8a9e31c25e5f5.pdf) (Brazil) give 2,750 and no exception. The IMF's sites answer scripts with 403.
- **Closed 2026-12-25 by Claude Code**, who read the 2002 edition's page again. The rates used are confirmed by the IMF's own books. Why the electronic series went wrong stays unknown. [OUTREACH](OUTREACH.md) 20 is needed only if the user wants the IMF and the World Bank to correct their series.

<a id="r-102"></a>

### R-102 · Clio Infra's prices against independent series

P2 · Suited to: Claude Code, then Codex · Origin: the user's question of 2026-12-17 ("Is the clio series overall
more trouble than it's worth? It feels like you've found a lot of mistakes in it")

Clio Infra gives most of the app's prices for 1800–1949 (about 70% of the yearly figures before 1914). Problems
found so far were found one at a time (Poland 1927, Russia 1910, the Philippines 1943–44). This checks it
systematically.

- **Question:** where do the app's prices disagree with an independent series, and which is right?
- **Acceptance:** S1–S5; the economies compared, the disagreements, and a proposal for each one settled.
- **Researched 2026-12-17 by Claude Code; blocked on the user's decision.** Compared with the Macrohistory
  database (checking only, not shipped), 18 economies, 1871–1949: most agree. Switzerland is wrong in Clio before
  1914 (prices up 78% over 1870–1913 where the Federal Statistical Office's index is flat; a franc of 1870 comes out
  79% too valuable). Proposed: the office's index (OPEN-BY), 1804–1913, B. Spain differs by 34% over 1870–1950 and
  is not settled; Japan, Australia, Germany and the Netherlands differ in single years.
  [Report](investigations/R-102-clio-prices-audit/REPORT.md).
- **Done 2026-12-17, Claude Code** (commit `R-102: …`), as the user decided: Switzerland's prices before 1914 from
  the Federal Statistical Office (1804–1913, B), and `pnpm data:macrohistory`, which fails on a drift over 25%
  against the Macrohistory database. Spain is [R-103](#r-103). See m0-data-sources.md.
- **2026-12-17, Claude Code** (commit `R-102: …`): the League of Nations' cost-of-living tables (1929, 1938/39)
  for countries outside Macrohistory. Clio follows them for Peru, Colombia, Argentina and Brazil. Open, recorded in
  the report: Egypt 1915–19, India (not Bombay's index), China 1934–37, Turkey 1930–38. Found and fixed: the app read
  BIS's rounded index levels (Chile's moved in steps of up to 20%); levels with fewer than four printed digits are
  now rebuilt from BIS's yearly rates.
  The 1942/44 yearbook (1929–44) adds: South Africa, Uruguay, Peru and Brazil agree; Venezuela (up to 21% apart by
  1944), Mexico (8–12% from 1937), India (1943–44) and Cuba (1939–41) do not, against one city's index each. Open;
  each needs a national series.

<a id="r-103"></a>

### R-103 · Spain's prices, 1870–1950: Clio Infra against Macrohistory

P3 · Suited to: Deep Research, then Codex · Origin: R-102 (2026-12-17)

The app's Spanish prices (`cpi.ES`, Clio Infra's rates to 1949) rise 34% less over 1870–1950 than the Macrohistory
database's. Years more than 10 points apart: 1896–98, 1915, 1918 (Clio +12%, Macrohistory +45%), 1921–22 and 1943.
Neither file says which Spanish series it follows. `pnpm data:macrohistory` accepts this drift until this task
settles it (`ACCEPTED` in `scripts/data/check-macrohistory.ts`).

- **Question:** which series each follows (leads, unverified: Maluquer de Motes's consumer price index; Reher and
  Ballesteros; the _Estadísticas históricas de España_, 2005), and a third series for the years apart.
- **Acceptance:** S1–S5; a proposal for `cpi.ES` in 1870–1950, with its licence and the conversions it changes.
  [Comparison](investigations/R-102-clio-prices-audit/REPORT.md).
- **Researched 2026-12-17 by Claude Code; blocked on the user's decision** (the licence). Maluquer de Motes's
  consumer price index (Banco de España, 2013, appendix A1, 1830–2012) agrees with Macrohistory over 1870–1913 and
  1913–1950, and both are against Clio, which is nearly flat before 1913 and rises less after. Proposed: 1830–1953
  from Maluquer, B, joined at 1954 (where the two agree); a peseta of 1870 worth 38% more today. Its terms allow
  reproduction "para fines docentes o sin ánimo de lucro, siempre que se cite la fuente".
  [Report](investigations/R-103-spain-prices/REPORT.md).
- **Done 2026-12-17, Claude Code** (commit `R-103: …`), as the user decided (the Bank's terms accepted): 1830–1953
  from Maluquer, B, joined at 1954; Spain's exception removed from `pnpm data:macrohistory`. See
  m0-data-sources.md.

## Modern era: gaps

<a id="r-013"></a>

### R-013 · Exchange-rate gaps before 1960: Asia

P2 · Suited to: Codex · Origin: [data-backlog §5, "Still missing"](data-backlog.md#5-coverage-gaps); [TODO, "Data gaps"](../../TODO.md#data-gaps)

**Integrated 2026-12-17 by Claude Code** (commit `R-013, R-106: …`): the 99 currency-years of the
[handoff for the other economies](investigations/R-013-asian-fx-gaps/OTHER-ASIA-HANDOFF.md), and Nepal 1939 replaced, as
the user decided. The piastre's yearbooks, the Nepalese table and the IMF's, Federal Reserve's and CIA's pages were read
again. Left out, as decided: AFA 1930 and 1932, MNT 1926–29, X-ICP 1941–45, X-VNL 1975 and 1977. Gaps that remain are in
the report; China before 1950 is left to a later task. Follow-ups: [R-106](#r-106) (done with it) and R-107.

**Decided 2026-12-10 by the user** (commit `R-013, …: …`): Thailand 1946–47 stays a gap. The official 9.925 covered priority transactions only, and next to 1948's free-market 19.975 it would show a false doubling. **Filled 2026-12-28** at the open market's rate (R-174), as were MNT 1929, X-ICP 1941 and 1945 and X-VNL 1975 and 1977: the user meant them to wait for better data.

- **Question:** Annual rates are missing for Mongolia before 1955, China before 1950, Indonesia 1946–49, Cambodia
  before 1954 and 1975–79, Vietnam before 1983, Thailand 1942–47, Japan 1942–45, Afghanistan 1927–54, Nepal
  1933–51 and the pataca 1950–66. Check each against `history.json` first: some may have been filled since.
- **Scope:** Out: currencies not in the catalog (R-024).
- **Deliverables:** per currency-year, a proposed rate with its nature (official, market, occupation) and tier.
- **Acceptance:** S1–S5.
- **Handoff:** [Verification and next steps](investigations/R-013-asian-fx-gaps/HANDOFF.md). Partial findings, 2026-12-08. Other Asian economies remain open.

<a id="r-014"></a>

### R-014 · Exchange-rate gaps before 1960: Europe, Africa, the Americas

P2 · Suited to: Codex · Origin: as R-013

**Integrated in part 2026-12-09 by Claude Code** (commit `R-014: …`): ALK 1947–48 = 50 at C (Bank of Albania p. 88);
BGO 1946–47 cite the BIS table in the October 1947 _Federal Reserve Bulletin_ (p. 1238) instead of Wikipedia; the ALK
and BGO notes from 1949 now say their dollar rates are derived from the East German yearbook's mark parities (pp.
531–532), which print no dollar rate for either. ALK 1946 stays empty. **2026-12-10:** the user chose 1947 for the
catalog's ALK start (`VALIDITY_FIXES`, lineage.ts). Open: the 1945 SEEMHN label, the 1948 clearing footnote, and dated Bulgarian
schedules.

- **Question:** Annual rates are missing for Albania 1946–48, Germany 1945–48, Bulgaria 1945, Hungary 1942–46 (the
  pengő), Paraguay 1943–45 and Mauritius 1934–47; and 1946–49 overall covers only 26–62 currencies. Fill these, and
  list the other currencies still without a rate in 1946–49 with the most promising source for each.
- **Deliverables:** as R-013, plus the list of remaining 1946–49 gaps.
- **Acceptance:** S1–S5.
- **Handoff:** [Verification and next steps](investigations/R-014-wartime-regional-fx-gaps/HANDOFF.md). Partial findings, 2026-12-08. The regional inventory and other country packets remain open.

**Integrated in part 2026-12-24 by Claude Code** (commit `R-011, R-014, R-015: …`): Mauritius 1916–47, Hungary 1942–44, Ceylon 1948, Uruguay 1949, British Honduras and the British West Indies
1949, and Bulgaria's 1945 note and event. Germany 1945–48, the Soviet rouble 1938–49 and Palestine 1948–49 stay empty; the reasons are in m0-data-sources.md, 2026-12-24.

- **Remains:** the gaps marked open in [the list for 1945–49](investigations/R-014-wartime-regional-fx-gaps/2026-12-24-remaining-gaps-1945-49.csv), each with its best source. Chile, Croatia,
  Madagascar and occupied Burma in 1945 had one search each on 2026-12-24, without a year's rate. The 1948 footnote on Bulgaria's clearing rates (West German yearbook 1955, p. 369, note 9) isn't in a note.

**More of it 2026-12-24 by Claude Code** (commit `R-014: …`): 72 years of rates in 48 currencies between 1900 and 1951, and Austria's 1920 corrected from 516 to 227 kronen. Evidence: m0-data-sources.md, 2026-12-24,
"Exchange rates of 1900–51 that no database has".

- **Still open:** [the list for 1900–59](investigations/R-014-wartime-regional-fx-gaps/2026-12-24-remaining-gaps-1900-59.csv), with what was found for each. Chile, Madagascar, Norway, Greece, Romania's leu of 1947 and the CFA and CFP francs are now filled.
- **Peru 1915–18, Ecuador 1914–20 and Venezuela 1918–19** came in with R-136.
- **Dead end:** Iceland 1922–25 in [Economic Statistics, October 1979](https://timarit.is/page/8042231). Read in a browser on 2026-12-24: its table of exchange rates (p. 17) starts in 1972. The issue of November 1993 (p. 20) wasn’t opened.

**A second pass over that list, 2026-12-24, Claude Code** (commit `R-014: 21 more years …`): 21 more years in 11 currencies, and Romania's 1941 moved from 103 to 201 lei. Evidence: m0-data-sources.md, 2026-12-24, "More years of 1918–44". Every row of the list now says how it was filled or
what was tried.

- **Still open:** Venezuela 1915–17, Iceland 1922, Serbia 1914–18, Romania 1915–16, Estonia 1919, Morocco 1914–17 and 1920, Colombia's coin peso 1900–04 and Liberia's paper dollar 1900–07.
- **Best leads, whose servers didn't answer:** the Reval stock exchange committee's report for 1919/20, pp. 85–87 (dspace.ut.ee), for Estonia; Denmark's _Statistisk Aarbog_ 1924–26 (dst.dk) for Iceland. Băicoianu's _Banca Națională în timpul ocupațiunii_ (1919) would date Romania's forced rates.
- **Austria's 1919, settled 2026-12-24:** 57.2 kronen to the dollar, from Zurich's twelve months (Swiss yearbook 1919, p. 146; derived), not New York's 80.6 for July to December. No average suits a year that went from 16 to 174, so the months of 1919–20 are in
  `monthly.json` for Austria and Hungary.
- **To check:** SEEMHN has 33.69 dinars to the dollar in Belgrade for 1920, and Norway's yearbook 26 (19.8% of par), perhaps for part of the year. Both have about 42 in 1921.

**Second search, 2026-12-24, Claude Code:** Czechoslovakia's koruna in 1945 is filled (R-020). Austria's 10 schillings of 1945 should stay out: the BIS calls it "an arithmetical basis for
the calculation of troops' pay" and says "no real rate of exchange yet exists" (16th report, printed p. 36). The other open rows of the list weren't searched again; most have only one day's or a nominal rate.

**Uruguay 1945–59 on one basis, 2026-12-24, Claude Code** (commit `R-014: Uruguay …`): the average rate exporters were paid, C, in place of the basic buying rate to 1951 (1.52) and the free market's from 1952. It's a series of
García Repetto (2004), read off Zunino's chart (2009, p. 28). Evidence and checks: m0-data-sources.md, 2026-12-24, "Uruguay's peso".

- **Left:** the figures behind the chart. García Repetto's paper of 2004 isn't online. His working papers of 2006 (DT 06/06) and 2014 (DT 18/14) are in Udelar's repository, Colibrí, which tests for bots; they were left alone. A person can open
  them (<https://hdl.handle.net/20.500.12008/4254>). Maubrigades, _Mercado de Cambios: 1929–1975_ (2003), wasn't found online.
- **Earlier years:** the chart starts in 1936. 1936–44 keep the League's official rate, 2–8% below the chart in 1941–44 and 11% in 1940.

**Third search, 2026-12-25, Claude Code** (commit `R-014: Iceland …`). Evidence: m0-data-sources.md, 2026-12-25.

- **Closed:** Iceland 1922 (5.77, D), with 1923–25 now from Statistics Iceland (C); and Colombia's coin peso 1900–04, by its silver (D).
- **Iceland 1920–21** stay at par with Denmark but fall to D: the króna was quoted lower from the second half of 1920. No yearly rate was found.
- **Still open, with nothing left to open online:**
  - Venezuela 1915–17: found on 2026-12-25 in the US consular supplements (R-136, §21).
  - Serbia 1914–18 and Romania 1915–16: Bucharest's exchange was closed from July 1914 to October 1919 (SEEMHN). Băicoianu's _Banca Națională în timpul ocupațiunii_ (1919) would need a library. Serbia wasn't searched again.
  - Morocco 1914–17 and 1920: accounts only, no figures, in French. The central bank's histories say parity was kept through an operations account until 1919.
  - Liberia 1900–07: Gardner, already used, has only the low of 1893.
- **Proposed status:** `blocked`, until someone reads these in a library.

**Estonia by month, 2026-12-25, Claude Code** (commits `R-014: …`). Evidence: m0-data-sources.md, 2026-12-25, "The Estonian mark, by month".

- **Closed:** Estonia 1919 (43.3, D), with the months of 1919–24; 1920–27 now from Tallinn. The three Baltic currencies' 1940 is New York's average. Their 1941 is official and nominal (D); the user decided on 2026-12-25 to keep it.
- **Could follow:** _Eesti Statistika_ has Tallinn's retail prices by month for 1921–22, a cost-of-living index from 1922, and exchange rates by the day from 1922. The app has no Estonian prices of those years.
- **Dead ends:** dspace.ut.ee didn't answer on 25 December either; the exchange committee's report would now only be a check. dea.digar.ee and pinigumuziejus.lt test for bots and were left alone; www.digar.ee answers.

**Serbia, Romania, Morocco and Liberia, 2026-12-25, Claude Code** (commits `R-014: …`). Evidence: m0-data-sources.md, 2026-12-25, "Serbia, Romania and Morocco, 1914–20". Most of it comes from Paris theses of the 1920s on
archive.org (Leiden's collection), found by searching the full text in French.

- **Closed:** Serbia 1914–18, Romania 1915–16, Morocco 1914–17 and 1920, Liberia's paper in 1903 and 1905–06. Romania's 1917 and Morocco's 1892–1913 are corrected in a commit of their own.
- **Iceland 1920–21:** the banks kept it at par with Denmark all through both years (Thorsteinsson 1928), so 1920 goes back to C. 1921 stays at D, as much trade went at higher prices; no average of those was found.
- **Checked:** Belgrade's 33.69 of 1920 stays. Its own quotations in 1920, joined up, come to about 31 (derived), nearer it than Norway's 26. Averaging the dinar's value and not its price would lower the figure to about 29, so that explains only part of Norway's.
- **Still open:** Liberia 1900–02, 1904 and 1907. Brown's _Economic History of Liberia_ (1941) [can be borrowed](https://archive.org/details/economichistoryo0000unse_n9m8).
- **Would improve what was filled:** the National Bank of Serbia's reports for 1914–20, the _Annuaire économique et financier du Maroc_ (1917; 1920–21, pp. 284–295), and Băicoianu (1919). All need a library.
- **Dead ends:** gallica.bnf.fr tests for bots and was left alone. digi.econbiz.de's robots.txt bars its texts. The National Bank of Serbia's brochures give no rates for the war.
- **Reviewed 2026-12-25 by Claude Code:** the figures of Serbia 1915–18, Romania 1915–17 and Morocco 1904–09 were read again in the theses. **Status:** `blocked`, for Liberia only. Iceland is [R-169](#r-169).

**Closed 2026-12-25 by Claude Code** (commit `R-014: Brown's history of Liberia…`). Brown's _Economic History of Liberia_ (1941) was read on loan, in the chapter that covers these years (pp. 142–147, 152–157 and 162–169). It gives no rate for
1900–07: only that after the Grebo war "paper currency fell seventy-five per cent below par value" (p. 144; the low of 1893, already used), that "paper money was not of sound value" (p. 145), and that traders held government paper bought
"considerably below par" (pp. 168–169). So **Liberia's paper dollar stays blank for 1900–02, 1904 and 1907**: no figure found, and no lead left. Reopen it if one turns up.

<a id="r-015"></a>

### R-015 · Yugoslavia: 1945–54 rates, prices before 1956, black market 1994–2000

P2 · Suited to: Codex · Origin: [data-backlog §5, "Yugoslavia"](data-backlog.md#5-coverage-gaps)

**Decided 2026-12-10 by the user** (commit `R-013, …: …`): 1946–54 stays without rates (`FX_EXCLUDE` already removes X-YUF 1950–60); the registered 50 and 300 aren't added. The 2000 note already says "devaluation". The NBS market grids aren't shipped (rights unclear).

- **Question:** Still open: exchange rates 1945–54 (par 50, then 300 from 1952; free rates of 600 to over 2,000 in
  1952–54); prices before 1956; black-market rates 1994–2000; an official 1990 average to replace the app's estimated
  1989–90 join; a table from Petrović and Mladenović to replace the black-market mark read from Nielsen's graph.
- **Acceptance:** S1–S5; transcriptions from page images.
- **Handoff:** [Verification and next steps](investigations/R-015-yugoslavia-long-series/HANDOFF.md). Partial findings, 2026-12-08. The 1994–2000 market packet remains open.

**Integrated 2026-12-24 by Claude Code** (commit `R-011, R-014, R-015: …`): prices for 1952–55 at C, from the UN's yearbooks, and the black market's premium of 20–30% in the note for 1994. 1946–54 stays without
rates and the NBS grids aren't shipped, as decided. The official 1990 average (11.3203) agrees with the app's 11.3176. Petrović and Mladenović's table wasn't found; Nielsen's figures stay.
Evidence: m0-data-sources.md, 2026-12-24.

**Replaced in part 2026-12-31 by Claude Code** (R-174, commit `R-174: Market and trading rates for the franc, lira, rupiah and dinar, 1945–54`): `X-YUF` now has 1947 (250, D), 1952 (600, D), 1953 (1,266, E) and 1954 (667.7, C). The user's rule of 2026-12-28 is that a year stays empty only until there is better data, or where practically nobody could convert at the rate; on 2026-12-31, shown that these years were empty by the decision above, the user asked for work on them to go on. The new figures are market and settlement rates. The registered 50 and 300 still aren't added, and 1946 and 1948–51 stay without rates. Evidence: m0-data-sources.md, "A sixth pass". **2027-01-01 (R-174):** 1946–51 now have the effective trade rates, 300.5 to 341.5 (D), and 1947's 250 moved to its note. Later that day 1952–53 took the same kind of rate, 512.5 and 575.5 (D), and the firms' market moved to their notes.

<a id="r-016"></a>

### R-016 · Liberia 1992–94 market rate

P2 · Suited to: Codex · Origin: [data-backlog §1](data-backlog.md#1-values-removed-for-lack-of-a-sourced-replacement)

**Done 2026-12-24 by Claude Code** (commit `R-016: …`): [third pass](investigations/R-016-liberia-market-rates/THIRD-PASS-PROPOSAL.md). The user chose market rates for 1986–94
in place of the nominal 1.00 and the gaps: 1.4 in 1986 to 8 in 1991, 6.5 in 1992, 36 in 1993 and 47 in 1994 (C; 1990, 1993 and
1994 D). The _Minerals Yearbook 1990_ (p. 117), read since, prints "well in excess of L$1,000.00" toward the end of 1990:
left out as a likely misprint, 1990 unchanged. The _World Currency Yearbook_ has 3.25 for the
end of 1990 and is not used. The Refworld lead was read on 2026-12-25:
45 at the end of 1993, so 1993 is 36 (D); it was 33 until then.

**Second pass 2026-12-17 by Claude Code:** [handoff](investigations/R-016-liberia-market-rates/SECOND-PASS-HANDOFF.md). The user decided to keep the gaps. Blocked on two
IMF papers of 1994–95 that a person must download. The handoff's corrections to the notes on Reinhart and Rogoff aren't made yet.

**Integrated in part 2026-12-10 by Claude Code** (commit `R-016: …`): the parity years are C from 1985, not 1989, quoting
IMF 00/52 Box 7 (p. 20, "Beginning in 1985, a parallel market thrived"). 1995–96 (WDI, a market rate) C with their own
note through the new `FX_BASIS` list, since `EXCHANGE_CONTROLS` describes official rates; 1997 B as the Liberty
dollar's market rate, averaging L$51 (IMF 00/50 p. 18). The unit-restatement note no longer says why 46.44 appears,
which no source explains. Values unchanged. Open: 1998's Reinhart band against a market rate, and the 1995 MAE report,
IFS 668 and National Bank of Liberia records.

- **Question:** The app shows no rate for 1992–94: the 1.00 parity was nominal (market 7 → 50 a dollar), and
  Reinhart and Rogoff's parallel rate (4.95, 4.50) doesn't fit 42 in 1995. Find an annual market-rate series
  (IMF staff reports on Liberia).
- **Acceptance:** S1–S5; consistency with 1991 and 1995 shown.
- **Handoff:** [Verification and next steps](investigations/R-016-liberia-market-rates/HANDOFF.md). Partial findings, 2026-12-08. The target annual gaps remain open.

<a id="r-017"></a>

### R-017 · Prices: Thailand before 1943, Colombia 1931–37

P2 · Suited to: Deep Research · Origin: [data-backlog §2](data-backlog.md#2-price-index-problems-handled-conservatively)

**Second pass handed off 2026-12-17 by Claude Code:** [handoff](investigations/R-017-thailand-colombia-prices/SECOND-PASS-HANDOFF.md). A food index for Colombia
1932–36, and one Bangkok index for 1938–60.

**Done 2026-12-18 by Claude Code** (commit `R-017: …`): both are in the app, with Thailand's 1943 at 225 (D) and 1902–37 joined at 1938, as the
user decided. The join of 2026-12-10 is gone. See [m0-data-sources.md](m0-data-sources.md).

Codex checked original pages, the Clio workbook and the shipped series on 2026-12-08. The [Deep Research report](investigations/R-017-thailand-colombia-prices/R-017-prices-thailand-colombia.md) and [partial handoff](investigations/R-017-thailand-colombia-prices/HANDOFF.md) document the Thailand 1942 gap and Colombia's 1931–32 splice. Integration decisions and further source checks are pending.

**Integrated in part 2026-12-10 by Claude Code** (commit `R-017: …`), as the user decided: Colombia's two runs are
joined at 1932 with Clio Infra's own change for that year, −18.5841% (file 575954, re-read), rated D
(`CPI_JOINS.CO`). 100 pesos of 1931 are now 81.42 in 1932, not 110.38. The note doesn't claim Clio tracks the food
series (1933: +38% against +1.8%). Thailand: documentation only; 1942 stays blank. Open: a Colombian
cost-of-living series for 1931–37 and the Bank of Thailand's tables.

- **Question:** Thailand has no index before 1943 (the UN yearbook's Bangkok series is too coarse; the League's
  has none). Colombia 1932–37 is Clio Infra (C), between the League's 16-town index (to 1931) and Bogotá's (from
  1937), implying a doubtful 10% rise in 1932. Find a Bank of Thailand or Thai statistics office series, and a
  Colombian cost-of-living series for 1931–37 (DANE, Contraloría General, the League's _Monthly Bulletin_).
- **Acceptance:** S1–S5.

<a id="r-018"></a>

### R-018 · Pre-1945 price indices that don't join

P2 · Suited to: Codex · Origin: [data-backlog §5, "Prices before 1945"](data-backlog.md#5-coverage-gaps)

- **Question:** The League's 1942/44 yearbook (table 95) has cost-of-living indexes for Iran 1936–43, Greece
  1931–40, Belgium 1929–39, Bulgaria 1929–43, Burma 1931–41, Saigon 1929–43 and Batavia 1929–41, but the app's
  series start later. Find sources across each gap (the first UN yearbooks, 1948–50) so the runs can be joined.
- **Acceptance:** S1–S5; the join year and method proposed per the sourcing guide ("Choose how the run joins").
- **Handoff:** [Verification and next steps](investigations/R-018-pre-1945-price-joins/HANDOFF.md). Partial findings, 2026-12-08. Other economies and integration review remain open.

**Integrated 2026-12-24 by Claude Code** (commit `R-007, R-018, R-020, R-021: …`), in `sources/city-prices.ts`:

| Run             | Years added                       | Joined at | Source                                                            | Tier                |
| --------------- | --------------------------------- | --------- | ----------------------------------------------------------------- | ------------------- |
| Iran            | 1936–47                           | 1948      | UN yearbook 1948, p. 367                                          | B (1936 C, 1943 D)  |
| Burma (Rangoon) | 1931–41                           | 1948      | the same, p. 366                                                  | C                   |
| Belgium         | 1914, 1920–39, 1945               | 1947      | the national statistics office, 1980; Leuven’s institute for 1945 | B (1914, 1945 C)    |
| Saigon          | 1943–73                           | 1942      | UN yearbooks 1948, 1951, 1957, 14th, 20th, 23rd, 26th             | C (1945 and 1946 D) |
| Jakarta         | 1948, 1950–59 (food only to 1957) | 1960      | UN yearbooks 1959 and 14th                                        | D                   |

- **Saigon in 1949:** the 14th issue prints 35 for 1949 against 77 for 1953. The issues of 1955, 1957, 1959 and 1961 give 45 for 1948 and 55 or 56 for
  1949 (1953 = 100), so 35 is 1948's figure (45 × 0.77 = 34.7). The dashes at 1959, 1965 and 1972 mark links, which the UN calls "equally comparable".
  From 1955 these are South Vietnam's prices only. The break at 1980 keeps them from the North's đồng.
- **Greece** was joined under [R-029](#r-029), at 1945. The UN's figures (1938 101, 1947 17,586; 1937 = 100, 1948 yearbook) are the check on it.
- **Bulgaria** was joined at 1941 on 2026-12-17 (R-020).
- **Not joined:** Batavia 1929–41, which no source links to 1948. It is one city's run and stays out of the app.

<a id="r-019"></a>

### R-019 · Files that couldn't be fetched: access paths

P2 · Suited to: Deep Research · Origin: [data-backlog §5, "Next steps", item 2](data-backlog.md#5-coverage-gaps)

Codex checked the [Deep Research report](investigations/R-019-hard-to-fetch-files/R-019-access-paths.md) on 2026-12-08. Checked and retrieved the Greek scan, Austrian workbook and Soviet article. Two Chinese tables remain on manual routes. See the [partial handoff](investigations/R-019-hard-to-fetch-files/HANDOFF.md).

- **Question:** For each, find a lawful way to get the file, its licence, and what it contains: Soviet consumer
  prices 1913–90 (_Modern History of Russia_, St Petersburg University, 2025); _China Compendium of Statistics
  1949–2008_ (consumer prices 1950–62) and "Prices in Communist China" (_Journal of Asian Studies_, Shanghai
  1937–57); Agapitidis, "The inflation of the cost of living and wages in Greece during the German occupation"
  (_International Labour Review_, 1945); Austria by month 1914–25 (doi:10.15456/vswg.2020009.155049).
- **Deliverables:** per item, the access path (URL, library, purchase), licence, and a
  `**Download (manual step):**` line where a person must fetch it.
- **Acceptance:** S1 (for the licence), S4, S5. This task delivers access, not data; the data are follow-up tasks.
- **Another source, 2026-12-12 (Claude Code):** the State Statistical Bureau's _Ten Great Years_ (1960; the 1974
  reprint is a free PDF on Western Washington University's repository) gives China's nation-wide retail prices for
  1951–58, p. 122. They are in the index now as a run of their own (commit `R-019: China's retail prices …`), so the
  _Compendium_ is still wanted for 1950 and 1959–61, which would join the run to 1962 on, and "Prices in Communist
  China" for 1942–50.
- **Done (2026-12-13, Claude Code):** the user supplied both Chinese files. The _Compendium_'s consumer price index,
  table 1-22, p. 24, now gives China's prices for 1950–77, joined to BIS at 1978, rated A; it replaces _Ten Great
  Years_ and Clio Infra's 1962–77 (see m0-data-sources, "China's consumer prices, 1950–77"). "Prices in Communist
  China" (Chou 1966) has only Shanghai wholesale prices for 1949–57, so 1942–49 moves to [R-078](#r-078). Every file
  this task asked for has now been found.

<a id="r-020"></a>

### R-020 · Series with no file found

P3 · Suited to: Deep Research · Origin: as R-019

**Handed off 2026-12-17 by Claude Code:** [handoff for the four series](investigations/R-020-missing-source-discovery/EAST-EUROPE-HANDOFF.md).
Bulgaria 1942–47, Romania 1941–47 and Poland 1939 are ready. The user chose 25 to 1 for Bulgaria's 1952 link.
**Official price indices found 2026-12-18 by Claude Code** ([note](investigations/R-020-missing-source-discovery/2026-12-18-un-state-prices.md)): the UN yearbooks print the USSR 1953–89, Bulgaria 1953–82, Romania 1961–81 and East Germany 1955–86 (R-021). All four are added at C, by the user's decision; East Germany's to 1980 only (R-021).
Still without a source: Romania 1948–60, Poland 1940–44, Bulgaria 1948–52.

**Integrated in part 2026-12-19 by Claude Code** (commit `R-020: …`), the user's decisions on the three open questions:

- **Hungary 1914–24:** yearly averages of Gál's index for Budapest, from Botos's monthly changes (`botos-2015`) and the year-end levels (`nicb-1927`). Rated D:
  1914–21 as estimates, 1922–24 because prices more than doubled each year. 1924 replaces Clio Infra's December level and is 23% lower.
- **Poland:** joined at 1945, 77.5 times 1938 (`CPI_JOINS`), at D. The złoty's exchanges of 1940 and 1945 stay informational.
- **Bulgaria 1948–52:** blank until the chart's authors give the numbers. The request is [OUTREACH](OUTREACH.md) 14; the user sends it.

The task stays open for the years without a source.

**Integrated in part 2026-12-17 by Claude Code** (commit `R-009, R-020, R-022, R-078: …`): Bulgaria 1942–47, Romania 1941–47, Poland 1939 and
Bulgaria’s 1952 link at 25 to 1. The rest followed on 2026-12-19 (above).

**Integrated in part 2026-12-10 by Claude Code** (commit `R-020: …`):

- **Italy 1895–1901:** Istat's FOI index (Prospetto 1, p. 2; both editions checked, same figures), registered as
  `istat-foi` (CC BY 4.0) in `sources/istat.ts`, tier C, scaled to Clio Infra's 1902. The 1861–94 Clio run is now
  joined to it, so the 1902 break is gone; 1893→1895 (98.8885) and 1902→1904 (103.4089) are unchanged.
- **Czechoslovakia 1946:** `X-CSR` 50 to the dollar at C, through `FX_PEGS`, citing the assembly's record of
  1946-11-22 (`psp-1946-11-22`); the note gives the Fed's April black-market 125. 1945 left out. `cite.ts` now
  decodes fetched pages in the charset the server gives (this one is windows-1250).
- **Still open:** Hungary 1914–24, Romania 1941–70, Bulgaria 1941–80 and Poland 1938–45 have leads in the register
  but no annual rows yet (see R-029 and R-018 for Hungary and Bulgaria).

- **Question:** Find any source for: Hungary prices 1914–24, Romania 1941–70, Bulgaria 1941–80, Poland 1938–45,
  Italy 1895–1902, and Czechoslovakia's exchange rate 1945–46.
- **Acceptance:** S1, S4, S5.
- **Handoff:** [Verification and next steps](investigations/R-020-missing-source-discovery/HANDOFF.md). Partial findings, 2026-12-08.

**Integrated in part 2026-12-24 by Claude Code** (commit `R-007, R-018, R-020, R-021: …`): Poland 1940–44, at E: Warsaw's cost of living each spring as a
multiple of 1939 (4, 5, 7, 30 and 40 times; Łazowska, p. 119).

**Still open:** Romania 1948–60; Bulgaria 1948–52 (waiting on [OUTREACH](OUTREACH.md) 14); and Czechoslovakia's exchange rate in 1945. A search result says the
British treaty of 1945 gives 201.50 korunas to the pound, but the file failed to load five times (HTTP 504, then an error page), so nothing is entered.

**Download (manual step):** <https://treaties.fcdo.gov.uk/data/Library2/pdf/1945-TS0008.pdf> (Treaty Series no. 8 of 1945).

**Second search, 2026-12-24, Claude Code** (commit `R-007, R-020: a second series …`):

- **Bulgaria 1952:** the statistical yearbook of 1956, table 15, p. 77, has state retail prices on 1952 = 100 (1953: 93.2), the index the UN prints from 1953. Added at C; the break moves from 1953 to 1952.
  A separate commit proposes a join from 1939 to 1952, at D, from the prices of 80 goods in the same yearbook (pp. 78–79).
- **Czechoslovakia 1945:** 50 to the dollar at C, for November and December, from the BIS's 16th report (printed p. 38). The British treaty's file still gives HTTP 504, and is no longer needed.
- **Bulgaria 1948–51, filled (the user’s decision, 2026-12-24):** the join from 1939 to 1952 is in, at D. The four years between are measured on the chart of Simeonova-Ganeva and others (p. 248: 465, 484, 592 and 720, with 424 in 1947 and 740 in 1952), stretched
  to the join’s rise from 1947 to 1952 (2.0 times; the chart’s is 1.75). [OUTREACH](OUTREACH.md) 14 would give the printed figures.
- **Still open:** Romania 1948–60 (no index found; Romania's yearbooks of the 1960s are in library catalogues, but no copy to download turned up).

**Romania 1954–60, 2026-12-25, Claude Code** (commit `R-020: Romania …`): worked out at D from pay, real wages and the UN's remarks on retail prices. The break moves from 1961 to 1954. Evidence: m0-data-sources.md, 2026-12-25.

- **Still open:** Romania 1948–53. The UN says prices in September 1953 were "considerably above" June 1950, with no figure (_World Economic Survey 1957_, p. 119). Two measures disagree on 1950, so neither is used: a real pay index
  (1950 = 100, 1960 = 175.9; seen only in a search summary) and one from trade (1960 = 116.3; Ciumara and Ciutacu 2004).
- **Dead ends:** the _World Economic Surveys_ of 1958, 1962 and 1963, World Bank reports 492a and 1601, wiiw working paper 255 (from 1960), the BIS (from 1990), East Germany's yearbooks and West Germany's _Rumänien_ of 1974 (from 1964).
- **Unblocked by:** _Anuarul statistic al R.P.R._ 1957 or later, in a library, or the _Romanian Statistical Review_ supplement 3/2018, whose server refuses scripts (403).
- **Proposed status:** `blocked` for Romania 1948–53. The rest of the question is answered.

**Romania 1950–53, 2026-12-25, Claude Code** (commit `R-020: Romania's prices in 1950–53`): worked out at D from real wages and from retail trade by value and volume, in UN surveys and yearbooks. The break moves from 1954 to 1950.
The reform of January 1952 is crossed at 20 to 1, which its article 15 sets for pay and prices. Evidence: m0-data-sources.md, "Romania's prices, 1950–53". This replaces the entry above.

- **Still open:** 1948–49 and 1952. For 1952 two UN yearbooks differ by a quarter on the value of trade, and their middle contradicts the UN's own account of that year, so it is left empty (review, 2026-12-25). No price index, real wage index or volume of trade was found for 1948–49.
- **Would settle it (for the user to fetch; none of these has been read):**
  - _Anuarul statistic al R.P.R._ 1957 or later, in a library: retail trade in current and constant prices, 1948–56. It would settle 1951–53, and perhaps 1948–49.
  - [_Studii_ VII, no. 3, 1954](https://biblioteca-digitala.ro/reviste/iini-Revista-Studii/27-Studii-istorie-filosofie-an-VII-nr-3-1954.pdf) (the site checks for bots): a search extract gives socialist trade as over 15 billion lei in 1951 and over 19 billion in 1953. That ratio, 79%, is near the 82 used.
  - _Romanian Statistical Review_, supplement 3/2018, on revistadestatistica.ro (403 to scripts; no exact link recorded), and ["Comerțul interior"](https://www.researchgate.net/publication/335858216_Comertul_interior): an extract gives 12,050 million lei of retail trade in 1950.
  - Montias, _Economic Development in Communist Rumania_ (1967), [HathiTrust](https://catalog.hathitrust.org/Record/001318093), and Spulber, _The Economics of Communist Eastern Europe_ (1957), [loan only](https://archive.org/details/economicsofcommu0000spul).
  - UN _World Economic Report_ 1951–52 and 1952–53: the UN's own links give 404.
  - [Decision 147/1952](https://legislatie.just.ro/Public/DetaliiDocument/18530), the official text (robots.txt bars scripts): to check the transcription cited.
- **Searched, with nothing for 1948–49:** text searches of the UN's _Economic Surveys of Europe_ for 1948–59 (not 1952), _World Economic Reports and Surveys_ 1948–57 (not the two above), _Statistical Yearbooks_ 1948–61 (not 1954) and seven _Monthly Bulletins_ of 1948–59; 51 issues of _News from Behind the Iron Curtain_, 1952–56;
  CIA reading-room reports of 1950–55 (goods prices and ration sizes, but no shares of spending); Ames, _American Economic Review_, June 1954.
- **Status:** `blocked`.

**Searched online again, 2026-12-25, Claude Code** (commit `R-020: …`): no data changed. No figure was found for 1952, 1948 or 1949 that can be used. Evidence: m0-data-sources.md, "Romania's prices, 1950–53".

- **Found: Romania's official price index for state shops**, for some years: 1950 = 100, 1953 97.3, 1956 98.4, 1959 98.3, 1963 95.2 and 1965 96.8. Axenciuc, _Produsul intern brut al României 1862–2000_, vol. 1 (2012), [p. 163, note 9](https://www.cide.ro/Produsul%20intern%20al%20Romaniei%20-1.pdf).
- **It disagrees with the app:** it has 1959 2% below 1950, where the app has 26% above (**derived**: 0.01829 / 0.0145218). The app's series counts what people paid, so it includes the move from ration to free prices; the official index
  probably leaves that out (an inference). **Settled by Claude Code, no change:** the same page's note 10 cites a study by the statistics office itself (1960), which showed "că preţurile anului 1950 erau mult mai reduse decât preţurile anilor 1955 şi 1959" (that 1950's prices
  were much lower than those of 1955 and 1959). That fits the app's series and not the official index, so the app's stays, at D.
- **The exact pages to fetch:** _Dezvoltarea comerțului interior în R.S.R._ (Direcția Centrală de Statistică, 1966), pp. 284–285, the index's source. It may print every year from 1950, so 1952. No scan was found.
- **A weak option for 1948–49, not used:** Ciumara and Ciutacu ([_Inflația în România_](https://www.cide.ro/IEN%20-%20CERES%20-%20Inflatia%202004.pdf), 2004, table 4.24, p. 95) print November 1947 as 1,700 on 1950 = 100. At 20 to 1 that is 85, so a straight line
  gives about 88 and 94 (**derived**). The method isn't stated, and the same table's July 1947 conflicts with p. 74.
- **Rejected:** Săvoiu's 70-year index, seen in a search extract: 1952–54 rise by the same 5.3% a year, so they look interpolated, and 1948–49 are blank.
- **Dead ends closed:** _Romanian Statistical Review_, supplement 3/2018 ([exact link](https://www.revistadestatistica.ro/supliment/wp-content/uploads/2018/03/RRS_03_2018_08ro.pdf)): search extracts show it repeats Axenciuc's tables, so it needn't be fetched. "Comerțul interior" (403): its extracts have trade by value only.
  Nothing for these years in searches for Soviet handbooks, Alton's project (from 1960), Jackson's papers or the Munich archive's papers on Romania's economy.
- **Unread lead:** "Poverty in Romania 1945–1989" ([jppc.ro](http://jppc.ro/index.php/jppc/article/download/153/134)): a search extract gives a working family's cost of living, October 1948 to October 1949, as 12,480 lei. One level is no index.
- **Status:** `blocked` on the 1966 book.

**1952 filled, 2026-12-28, Claude Code** (commit `R-020: Romania's prices in 1952`): at D, from pay over real wages, 1.1% above 1951. Evidence: m0-data-sources.md, "Romania's prices, 1950–53". This replaces the empty 1952 above.

- **New source, open to read:** [_Revista de Statistică_](https://archive.org/details/revista-de-statistica-iulie-decembrie-1963-xii-7-12), the statistics office's journal, 1961–85 with a few gaps, put on the Internet Archive in September 2026. February 1961, p. 52, has real wages for 1951–58. The text of every volume there was searched for prices and real wages in 1948, 1949 and 1952.
- **1953 and 1954 kept for now** (the user, 2026-12-28): pay over real wages would put them 11% and 13% higher, but the UN's 15% rise in 1955 is about retail prices. Reopen if a retail price index turns up.
- **Still open:** 1948–49. Gross pay is known (293 and 335 lei, against 366 in 1950); a real wage index or a price index is missing.
- **Would settle it (for a person to fetch):**
  - the 1966 book, pp. 284–285 (no scan found);
  - _Anuarul statistic al R.S.R. 1965_, whose table of retail sales covers "anii 1948–1964" (_Revista de Statistică_, 1966, second half), with a note on p. 402;
  - Karra, _Stroitel'stvo sotsialisticheskoi ekonomiki v Rumynskoi Narodnoi Respublike_ (Moscow, 1953), p. 208: the source of Montias's 59% (below);
  - Grama's thesis _Labouring Along_ (Central European University, 2017), on wages in 1944–58: its old address leads only to the [repository's front page](https://openresearch.ceu.edu/), whose search is closed to programs.
- **Dead ends:** Axenciuc's volumes 1 and 2 (national income by year from 1950, in constant prices; current prices for some years, not 1952); the regional yearbook of [Pitești, 1960](https://archive.org/details/anuar-regiunea-arges-1960), p. 124 (sales by value for 1950–59, by volume only from 1955);
  "Poverty in Romania" (jppc.ro: no such index in its text); Ilie on household incomes (_Calitatea vieții_, 2017: ratios of incomes only).
- **Not opened, by their own rules or a bot check:** HathiTrust, biblioteca-digitala.ro, Europeana, acad.ro, digitool.bibnat.ro, MPRA, the Open Society Archives and _Studia UBB Historia_.
- **Montias 1967 read, 2026-12-28** (from a copy in the user's cache; pages checked on the image). No price index for 1948–49.
  - P. 28, note 81: real wages "were stated to have risen by 59 percent from 1948 to 1951". With gross pay (293 and 397 lei) that would put 1948 prices 17% above 1951's (**derived**, 293 / 397 × 1.59). But p. 32 has free-market food prices rising "over threefold" from 1947 to 1951.
    The two point opposite ways, so 1948 is left empty rather than given a figure that may mislead. 1949 has no figure at all.
  - P. 40, note 108: real wages at 106.3 in 1951 and 103.1 in 1952 (1950 = 100). See m0-data-sources.md for what that means for 1952.
- **The 1966 book is a weak lead for 1948–49** (2026-12-28): it is known only from Axenciuc's two citations (2012, p. 163; volume 2, the retail sales table), whose index starts in 1950. No catalogue record was found, and it is older than ISBNs.
- **A better lead, not seen:** Sobaru and D. Ionescu, "Dezvoltarea comerţului interior", in the Romanian Academy's _Economia Romîniei între anii 1944–1959_ (Bucharest, 1959). It covers 1948–49. The chapter is cited in a [Bucharest museum article](https://bmim.muzeulbucurestiului.ro/fisiere//06-Bucuresti-Materiale-de-Istorie-si-Muzeografie-VI-1968_214.pdf) of 1968 (seen in a search extract), and Montias uses the volume. No scan was found.
- **Status:** `blocked`, for 1948–49 only.

<a id="r-021"></a>

### R-021 · Economies with no price index

P3 · Suited to: Codex · Origin: [data-backlog §5, "More prices from the IMF WEO"](data-backlog.md#5-coverage-gaps)

Codex filed the [Gibraltar and East Germany handoff](investigations/R-021-economies-without-prices/HANDOFF.md) on 2026-12-08 and the [Falklands and Saint Helena handoff](investigations/R-021-economies-without-prices/ISLANDS-HANDOFF.md) on 2026-12-09. The [South Yemen handoff](investigations/R-021-economies-without-prices/SOUTH-YEMEN-HANDOFF.md) records 23 pre-unification Aden years and the transition observation. The nationwide South Yemen result and North Korea remain open.

**Integrated in part 2026-12-10 by Claude Code** (commit `R-021: …`): Gibraltar's Index of Retail Prices, 1974–2025,
is `cpi.GI` at B, seeded through `YEARBOOK_CPI` from `sources/gibraltar.ts` and registered as `gi-irp` (Crown
Copyright, reuse with acknowledgement). I re-read the whole quarterly schedule (`IRP Calculator!W7:X220`, including
the 1974–91 and 2014–26 cells the review couldn't read) with a standard-library `.xls` reader: all 52 annual means
match the handoff's CSV. 1973 (two quarters) and 2026 are left out. 100 GIP of 2024 is 102.82 in 2025; of 1974,
1,013.30.

**East Germany integrated 2026-12-18 by Claude Code** ([note](investigations/R-021-economies-without-prices/2026-12-18-east-germany-1985-90.md)): 1955–80 and 1985–90 at C, joined at 1980 by the user's decision.

**Still open:** East Germany before 1955, 1981–84 on the household index, and January to April 1990, the Falklands and Saint Helena after the printed
yearbooks, from 2004 and 2012 (check-only until each government gives permission: a decision for the user), and South Yemen (R-055; re-read WB 9172 p. 49).

**Other sources searched 2026-12-10 by Claude Code, as the user asked** (commit `R-021: …`), for openly licensed copies
of the Falklands' and Saint Helena's price indices: none found. ILOSTAT's CPI indicators (`CPI_XCPI_COI_RT`,
`CPI_NCYR_COI_RT`; CC BY 4.0) have no rows for FLK or SHN, though its old metadata describes both (Stanley RPI,
1 January 1971 = 100; Saint Helena RPI, November 1987 = 100, later Q2 2010 = 100). The UN Statistical Yearbook's CPI
table (SYB67, SYB68 CSV), the Monthly Bulletin of Statistics' CPI table and FAOSTAT's consumer price indices (CC BY
4.0) don't list either. The CIA Factbook (1990, 1995, 1999) gives isolated years only. The UN Digital Library's older
printed yearbooks returned an empty bot-check response and weren't retried. Leads: the ILO _Yearbook of Labour
Statistics_ and the UN _Statistical Yearbook_ of the 1970s–1990s in print, which may carry both series; otherwise the
two governments' permission.

**Printed yearbooks tried 2026-12-10 by Claude Code, as the user asked** (commit `R-021: …`): the ILO _Year Book of
Labour Statistics_ carries both islands. Integrated from seven editions (Internet Archive scans, read from the page
images): the Falklands 1973–88 (without rent) and 1990–2002 (with rent), with a break at 1990, since no edition
prints 1989; Saint Helena 1981–2008. Tier B. From 1990 both match the governments' own annual means within 0.1
points a year, except the Falklands' 1999 rebase (1998–2000 together agree). The 1999 edition labels both islands'
figures a year early and isn't used. [Transcription and checks](investigations/R-021-economies-without-prices/ILO-YEARBOOKS.md).

**The years after, 2026-12-10 by Claude Code, as the user asked** (commit `R-021: …`): the UN _Statistical Yearbook_
adds the Falklands' 2003 (52nd issue, table 33, p. 389) and Saint Helena's 2009–11 (56th issue, table 28, p. 283),
chained at 2002 and 2008, tier B; Saint Helena's match the government's annual means within 0.1 points. Later
yearbooks and the _Monthly Bulletin_ (to 2017) carry neither island, and the ILO 1992 edition prints the Falklands'
1989 as not available. A further search for the Falklands (2026-12-10, a Claude Code subagent;
[report](investigations/R-021-economies-without-prices/FALKLANDS-AFTER-2003.md), checked by Claude Code against the
2007 edition's page image) found nothing open after 2003: the ILO 2004, 2005 and 2007 editions end at 2003 = 103.2,
as the UN yearbook does, and print 2004–06 as not available. **Still open for the islands:** the Falklands' 1989, and the years from 2004 (Falklands) and
2012 (Saint Helena), which need the governments' permission.

- **Question:** North Korea, East Germany, South Yemen, the Falklands, Gibraltar and Saint Helena have no price
  series. Find one (official, a reconstruction, or a GDP deflator as used for Bermuda, Cuba and Monaco).
- **Acceptance:** S1–S5.

**South Yemen and East Germany before 1955 integrated 2026-12-24 by Claude Code** (commit `R-007, R-018, R-020, R-021: …`):

- **South Yemen:** 23 years of Aden's prices at C, with Aden named as the place (R-055, decided 2026-12-13): 1965–67 and 1970–89, with a break at 1970, since nothing
  joins the two bases. World Bank 9172-YEM, table 5.3, p. 49, was read again on the image: 353, 356, 365, 366 and 366 for 1985–89. 1990 (491.2) is left out, as the
  countries united that year. The economy is `YD`; Yemen's own series is unchanged.
- **East Germany 1950–54:** the UN yearbook of 1957, p. 479, joined at 1955, at C.

**Still open:** North Korea (no source found); East Germany 1981–84 on the household index, and January to April 1990; and the Falklands from 2004 and Saint Helena from
2012, which wait for the governments' permission ([OUTREACH](OUTREACH.md) 1 and 2, drafted; the user sends them).

**Searched again 2026-12-24 by Claude Code**, nothing added:

- **North Korea:** Kim Cheon-koo (2017), _International Area Studies Review_ 21(4), pp. 141–158, prints inflation of 3,010%, 195%, 68% and 48.3% for 2010–13 ([abstract](https://koreascience.kr/article/JAKO201735154450436.page?lang=ko)).
  They are worked out from the exchange rate by purchasing power parity, so they aren’t prices. **Unread lead:** Lim and Moon (2024), “Market Prices in North Korea: 2006~2022”, _Korean Journal of Economic Studies_ 72(1), which has a
  price index. Its full text wasn’t found, and the journal’s English site has a faulty certificate. Noland (PIIE working paper 22-16) has food prices only.
- **East Germany 1981–84:** a search found only the retail index in the West German yearbooks, not the household index.

**Second search, 2026-12-24, Claude Code:** nothing to add. North Korea's own _Statistical Returns_ for 1946–60 are said to print a retail price index, but no copy was found; the CIA's studies, South Korea's
statistics office and the West German country report of 1982 have none (the last has single prices for 1965 and 1971). No source has East Germany's household index for 1981–84 or its months from January to April 1990.
The Falklands and Saint Helena wait for the letters.

**Third search, 2026-12-25, Claude Code:** nothing added.

- **North Korea, a new unread lead:** the Korea Development Institute's report on market prices, [북한의 시장가격체계 분석과 정책적 시사점](https://www.kdi.re.kr/research/reportView?pub_no=18854) (31 December 2024; attribution, no changes allowed). Its summary covers
  prices of goods, services and labour, and it analyses their trend. Whether it prints a yearly index isn't known: the file is 26.6 MB and came at a few kilobytes a second, so it wasn't read.
- **Lim and Moon (2024):** the journal's site still has a faulty certificate, and its other address gives 404.
- **Status:** `blocked`. It would be unblocked by a person downloading the institute's report or Lim and Moon's article (North Korea), the two governments' permission ([OUTREACH](OUTREACH.md) 1 and 2; the islands), or
  a statistics office's household index for 1981–84 and early 1990 from a library (East Germany).

**North Korea, 2026-12-25 by Claude Code** (commit `R-008, R-021: …`): the user downloaded the institute's report. It prints no price index, and its author writes that "data limitations make it difficult to construct a
comprehensive measure such as the consumer price index" ([Nam 2026](https://www.kdi.re.kr/eng/research/dprkView?art_no=3796), p. 59). So North Korea still has no general price index, and a rice price isn't shown as one.
Rice in three cities, 2010–25, is added for "In rice" with the won (C; 2010 D). [Monthly prices of six goods and currencies, 2023–25](investigations/R-021-economies-without-prices/2026-12-25-north-korea-markets.csv).

- **What would give an index:** the Bank of Korea's [Issue Note 2026-32](https://www.bok.or.kr/portal/bbs/P0002353/view.do?nttId=11067249&menuNo=200433) (Lim Song, 1 December 2026). It gives a rise in market prices of 63.1% in 2025, so it has
  an index, probably Lim and Moon's (inferred). The page is open, but the site's robots.txt keeps programs out of `/fileSrc/`, where the PDF is: a person has to download it.
- **Dead ends:** Lim and Moon's article (the journal's address gives 404); East Asia Forum (403).
- **State prices** are a separate matter: table 2-5 of the report compares official and black-market prices in 1991 only.

**North Korea, closed 2026-12-25 by Claude Code** (commit `R-093, R-021: …`): the user downloaded the Bank of Korea's Issue Note 2026-32. The bank publishes an index of market prices from 2006 in its statistics system (ECOS); the
note prints its yearly changes (figure 1, p. 3), chained here for 2006–09 and 2010–25, C (2011 D, as prices tripled). The change for 2010 isn't printed, so the runs aren't joined.

- **Could follow:** ECOS has the index itself, with 2010, quarters and groups of goods. Its interface needs a key, which the user would have to ask for.
- **Status:** still `blocked`, for the Falklands and Saint Helena ([OUTREACH](OUTREACH.md) 1 and 2) and East Germany 1981–84 and early 1990.

**Searched online again, 2026-12-25, Claude Code** (commit `R-021: …`): no data changed.

- **Saint Helena from 2012, a decision for the user:** letter 2 may not be needed. No terms of use were found that forbid reuse, and none that allow it. Read: the government's home, contact and privacy pages, the statistics pages, the workbook
  ([Inflation-12.xlsx](https://www.sainthelena.gov.sh/documents/Inflation-12.xlsx)), three bulletins and the statistics strategy. The only notice is the footer "© St Helena Government 2025". The Statistics Ordinance, s. 7(1), says statistics
  "may be published by the Commissioner … in such manner as he may determine".
  - The project cites other such sources as "No terms found; facts cited, with short quotes". On that basis 2012–23 could go in at B, as yearly means of the government's quarters, joined to the UN run at 2011 ([ISLANDS-HANDOFF](investigations/R-021-economies-without-prices/ISLANDS-HANDOFF.md)); 2024 is left out, as its basket changed.
  - It is a whole series rather than single figures, so it wasn't added. Recommended: add it, and send the letter as a courtesy.
- **The Falklands from 2004:** letter 1 is still needed. The [terms](https://www.gov.fk/terms-and-conditions/), read again, haven't changed: "You may view, download, and print content for personal, non-commercial use only. Any other use requires written permission."
  Also searched: the _Monthly Bulletin of Statistics_ for 1989–91 and 2003–08 (scan text only). It prints Stanley's yearly index to 2002, and drops the place by October 2005. The UN yearbooks of 2012 and 2013 have no consumer price table in their text.
  - **Unread lead:** a study of small islands' price indices for the Norfolk Island council ([February 2022](https://www.nirc.gov.au/files/assets/public/v/1/economic-development/documents/dpp___nirc___retail_price_monitoring___preliminary_learnings_from_case_studies___february_2022.pdf); 403 to scripts). It may print a few yearly rates.
- **East Germany 1981–84:** still no yearly household index. Heske, _Volkswirtschaftliche Gesamtrechnung DDR 1950–1989_ ([2009](https://d-nb.info/1186850698/34), CC BY 4.0), has consumer prices by groups of goods for 1970, 1975, 1980, 1985 and 1989 only (table 67, p. 157). It says the old index was replaced
  as "offensichtlich unreal" (p. 156), which supports the index used.
  - **For early 1990, the exact item:** Statistisches Amt der DDR, series "Reihe Preise", _Preisindex für die Lebenshaltung_, nos. 1–17, May 1990 to March 1991 (cited by Heske), in a library.
  - **Unread lead for 1981–84:** Heske, _Historical Social Research_, supplement 17 (2005): private consumption 1970–2000, perhaps in current and constant prices. Its old address no longer answers, and no copy was found.
- **Status:** `blocked` for the Falklands and East Germany; Saint Helena waits for the user's decision.

**Saint Helena 2012–23, integrated 2026-12-25 by Claude Code** (commit `R-008, R-021: Eritrea's nakfa…`), as the user decided, though the government's site has no terms for or against reuse: yearly means of its four quarters, B, joined to the UN's run at 2011
(1996–2023's changes match the workbook's own yearly rates within 0.05 points). 2024 and 2025 are left out: the index changed from retail to consumer prices in Q3 2024. Letter 2 ([OUTREACH](OUTREACH.md)) is now a courtesy. **Status:** `blocked`, for the Falklands and East Germany.

**East Germany searched again, 2026-12-28, Claude Code** (commit `R-021: …`): no figure changed. No yearly household index for 1981–84 was found, and none for January to April 1990.

- **Heske 2005 found and read** (the unread lead above): [_Historical Social Research_, supplement 17](https://www.ssoar.info/ssoar/bitstream/document/28588/1/ssoar-hsrsupp-2005-no_17-heske-bruttoinlandsprodukt.pdf). Its price index of private households' consumption (p. 185, read on the page image) has five years only:

| 1980 = 100, **derived** from Heske's 1970 = 100 | 1970 | 1975 | 1980 | 1985  | 1989  |
| ----------------------------------------------- | ---- | ---- | ---- | ----- | ----- |
| Heske (100, 105.6, 107.0, 114.7, 125.4)         | 93.5 | 98.7 | 100  | 107.2 | 117.2 |
| The app                                         | 101  | 99   | 100  | 107.1 | 112.3 |

- **1980–85 agrees** (7.2% and 7.1%), so the level on both sides of the gap is sound, and the app's straight line between them (D) stays the best estimate.
- **1970–80 doesn't:** the app uses official list prices, down 1%, where Heske has a rise of 7%. He says the published indices stayed "nahezu konstant" (almost constant) while real prices rose, in part considerably (p. 180). The official series is kept and Heske's 7% is in its note, as the user settled such cases before (Claude Code, 2026-12-28).
- **1981–84 can't be worked out:** Heske's real consumption by year (p. 230) is in euros of 1995. Retail sales in marks (_Statistisches Jahrbuch der DDR 1990_, [p. 269](https://digi.bib.uni-mannheim.de/fileadmin/statjahrb/514402644_1990/pdf/514402644_0292.pdf)) divided by it fall 0.6% from 1980 to 1985, where prices rose 7%. So the two don't fit together.
- **The best lead for 1981–84:** Statistisches Bundesamt, Sonderreihe, Heft 33, _Entstehung und Verwendung des Bruttoinlandsprodukts 1970 bis 1989_, private consumption at current prices, table on p. 138: [PDF](https://www.statistischebibliothek.de/mir/servlets/MCRFileNodeServlet/DEMonografie_derivate_00001008/Heft_33.pdf)
  (address from a search result; the site answered 403 to its robots.txt, so it wasn't opened). It would need a volume in marks of a fixed year to give prices, so it may not be enough alone.
- **Keren 1987 read, 2026-12-28** (from a copy in the user's cache; [record](https://www.econbiz.de/Record/consumer-prices-in-the-gdr-since-1950-the-construction-of-price-indices-from-purchasing-power-parities-qeren-m%C3%AE%E1%B8%B5%C4%81/10001070582)): it doesn't fill 1981–84. It has averages over several years, not yearly figures.
  - His best estimate is 2.7% a year for 1977–83 (p. 263, table 6), 8.3% over 1980–83 (**derived**). The app's line has about half that, and Heske 7.2% for all of 1980–85. No change made: the range is noted, and the official series kept.
  - His data for June 1981 and June 1983 come from DIW's comparisons of the two German states, and show prices falling 3% a year between them. He rejects this himself: it "is not supported by any other evidence" (p. 261).
  - So DIW's reports for mid-1981 (_Wochenbericht_ 3/1982) and 1983 (17/1984) are no longer worth fetching for this.
  - For the 1970s he has 21% (**derived**, 1.028⁴ × 1.027³), against Heske's 7%. Both are in the app's note.
- **Early 1990 may not exist as an index:** a search extract of Brandenburg's price report says the monthly index has been calculated "Seit Mai 1990" (since May 1990). That fits the dashes for March and April in the April 1991 issue. The series nos. 1–17 also begin in May.
- **Not reached:** DIW's site (no answer), GESIS's main site (blocked).
- **Status:** `blocked`, unchanged.

<a id="r-022"></a>

### R-022 · IMF WEO prices left out for disagreement

P3 · Suited to: Codex · Origin: as R-021

**Handed off 2026-12-17 by Claude Code:** [handoff](investigations/R-022-weo-cpi-joins/HANDOFF.md), with a patch. The app's own index has a
wrong year in Armenia, Cambodia, Mongolia, Mozambique and São Tomé; amounts of 1992–94 in Mongolia come out 36% too low today. Laos and
Kazakhstan gain early years. South Sudan and Yemen don't change. The user's decisions are recorded.

**Integrated 2026-12-17 by Claude Code** (commit `R-009, R-020, R-022, R-078: …`), as handed off. Part-year averages elsewhere are R-109.

- **Question:** The WEO's index was left out for Armenia, Kazakhstan, Laos, Mongolia, Mozambique, Cambodia,
  São Tomé, South Sudan and Yemen because it disagrees with the other index near the join. Which is right in each case?
- **Acceptance:** S1–S5, using the sourcing guide's year-on-year and neighbour checks.

<a id="r-023"></a>

### R-023 · Taiwan's consumer price index from 1959

P3 · Suited to: Codex · Origin: [data-backlog §5, "Taiwan"](data-backlog.md#5-coverage-gaps)

Codex filed the [review handoff for the Taiwan national CPI verification](investigations/R-023-taiwan-dgbas-cpi/HANDOFF.md) on 2026-12-09.

**Done 2026-12-10 by Claude Code** (commit `R-023: …`): `cpi.TW` now takes DGBAS's linked index for 1959–2025
(`sources/dgbas.ts`, values read from `cpiidx.ods`, identical to the handoff's table), registered as `dgbas-cpi` under
OGDL-Taiwan-1.0 with attribution: 1959–80 B (urban, linked; Taiwan Province to 1970), 1981–2025 A. 2026 left out. The
PWT household deflator now chains at 1959 for 1951–58 (C, ratios unchanged). 100 TWD of 1959 is 1,036.90 in 2025
(was 730.59); 1980→1981 is 116.33. No exchange-rate change.

- **Question:** Taiwan's prices 1951–79 are Penn World Table's consumption deflator. Find the statistics office's
  (DGBAS) CPI, kept since 1959, as a file with its licence.
- **Acceptance:** S1–S5.

<a id="r-024"></a>

### R-024 · Currencies not in the catalog

Codex filed the [South Vietnam and royal Laos handoff](investigations/R-024-missing-historical-currencies/HANDOFF.md) on 2026-12-09. The [Polish złoty handoff](investigations/R-024-missing-historical-currencies/POLAND-HANDOFF.md) records the verified cash reform and the 1950 boundary tests. The pre-1959 North Korean won packet remains open.

P3 · Suited to: Codex · Origin: [data-backlog §5](data-backlog.md#5-coverage-gaps)

**Integrated in part 2026-12-10 by Claude Code** (commit `R-024: …`): `X-SVP` (South Vietnamese piastre, 1955–75)
and `X-LRK` (royal Lao kip, 1955–76) are in `older-currencies.ts`, dated by the Bundesbank's metadata (pp. 264,
140). Their dollar rates are the official ones, at C, through `FX_PEGS`, each quote checked:

- X-SVP 35 in 1956–61 (IMF Annual Report 1957 p. 137).
- X-SVP 118 in 1967–69 (Federal Reserve IFDP 9 p. 5, read by OCR: 80 plus a 38 surtax, unchanged to October 1970).
- X-LRK 35 in 1957 and 80 in 1959–63 (ECAFE Economic Bulletin vol. 10 no. 2, p. 15: "changed from 35 to 80" in
  October 1958).
- X-LRK 240 in 1964–71 (Area Handbook for Laos, 1972, p. 220, which also gives the free market's K507 since 1967).

`FX_EXCLUDE` drops the databases' kip rows for 1955–76: they would otherwise attach through the new currency (BIS
1957–59 and WDI 1960–76 at A or B), and their 1958 and 1972–76 figures mix rates or currencies. I used round legal
rates instead of WDI's 80.0002 and 240.0005. No lineage links yet (`X-ICP` → `X-KHL` unchanged), and no prices (VN
and LA indices start in 1980 and 1988).

**Still open:** South Vietnam 1962–66 (IDA composite) and 1970–75; Laos 1958 and 1972–76; the lineage links to and
from both; the Polish złoty of 1944–50 (a decision for the user: 100:3 or 100:1); North Korea before 1959.

**Polish złoty integrated 2026-12-10 by Claude Code** (commit `R-024: …`), as the user decided: `X-PLB`, "Polish
złoty (1944–1950)", linked to PLZ on 1950-10-30 at 100:3, C, like X-DER → DEM. The act (Dz.U. 1950 nr 50 poz. 459,
re-read) exchanged notes at 100:1 (art. 5) and converted sums in laws at 100:3 (art. 9); the Council of Ministers'
instructions (Monitor Polski A-117, items 1451–1452) did the same for wages and prices (33 old złoty to 99 groszy).
The new złoty's rate isn't carried back (it would give 133 to the dollar at the prices' ratio). Open: the old
złoty's own rates (400 to the dollar from 1947, unverified), the exact day windows, and North Korea.

**Egyptian piastre added 2026-12-11 by Claude Code** (commit `R-024: …`): `X-EGQ`, "Egyptian piastre (1834–1885)",
1834–1884, from Wikipedia's "Egyptian pound" (the decree of 1834; the pound of 100 piastres "wasn't the principal
unit" until it became the official one in 1885). Joined to EGP in 1885 at 100, B. Rates 1869–84 from Clio Infra's
rates to the pound (pounds of 100 piastres, ×100), C. (1834–68 and 1882–83 filled later, at the tariff.)

**Canadian pound added 2026-12-11 by Claude Code** (commit `R-024: …`): `X-CAP`, Halifax currency, 1760–1857, from
Wikipedia's "Canadian pound" (from the conquest of New France "until its replacement by the Canadian dollar in
1858"; 20 shillings of 12 pence). Rates 1762–1857 from Clio Infra's rates to the pound, as anchors against sterling,
C (1.111 at the Halifax rating; 1.217 from the sovereign's rating of 1842). Joined to CAD in 1858 at $4, B. Open:
1760–61 (settled 2026-12-25, below); the York and Quebec ratings used alongside the Halifax one until 1777; Jamaica's currency pound before
1840, which Clio also has (1675–1840) but which needs a source for its dates.

**Danish rigsdaler courant added 2026-12-11 by Claude Code** (commit `R-024: …`): `X-DKC`, 1713–1812, from Wikipedia's
"Danish rigsdaler" (the system "until 1813", 96 skilling; the catalog starts with the first notes in rigsdaler, 1713,
though the unit is older). Rates 1714–1807 from Clio Infra's rates to the pound, C, near the courant's silver par.
Joined to the rigsbankdaler in 1813 at 6, B ("exchanged for 6 rigsdaler courant in banknotes"). The Swedish riksdaler
also has Clio's 1777–88 now. Open: Denmark 1808–18 (Clio's 1814–17 are 20–31 rigsbankdaler a pound, unexplained) and
Sweden 1789–1802 (banco or riksgälds?), both answered on 2026-12-24 below; the old Polish złoty, whose silver Wikipedia gives (2.9232 g after Stanisław
August's reform, 2.784 g in the Duchy of Warsaw, about 2.7 g in Congress Poland from 1815) without the reform's year.

**Poland's chain filled 2026-12-11 by Claude Code** (commit `R-024: …`), at the user's request: the occupation złoty
`X-PLG` (1940–1945, the Emissary Bank's "złoty krakowski") at its fixed 2 to the Reichsmark, C (Wikipedia, "Polish
złoty"). Three informational links: X-DEP → X-PLM in 1917 at par (the marka was "equivalent to the German mark");
X-PLL → X-PLG on 1940-04-08 at par (the 1924–39 notes overstamped, exchange limited per person); X-PLG → X-PLB on
1945-01-10 at one to one, A (decree of 6 January 1945, Dz.U. 1945 nr 1 poz. 2, art. 3: "po kursie jeden do
jednego", read from the page image and by OCR; at most 500 zł for most people). Shown, not used to convert, as the
Deep Research report advised for restricted exchanges.

**Rouble lineage and Poland's official rates, 2026-12-11, Claude Code**, at the user's request:

- The old złoty (X-PLB) has the official rate, C: 100 to the dollar in 1946 (set 20 April; Federal Reserve, _Review of
  Foreign Developments_ no. 37, pp. 15–16), 400 from 1 September 1947 to the 1950 reform (NBP, _Obserwator
  Finansowy_, March 2022, p. 22), 1947 the year's mean, 200 (derived). Warsaw's open market paid 270–600 in
  1945–46, hence C. 1944–45 stay empty: no official rate (Fed). Module `scripts/data/sources/poland.ts`.
- Links: X-SUB → X-PLB 1945 at par, informational (Fed: roubles "introduced at par with the zloty" and withdrawn at
  that rate); the ostrubel's 2 marks and its replacement on 14 April 1917 noted on X-DEP → X-PLM (archived
  Wikipedia "German ostruble", 2022).
- Rouble successors (Wikipedia, each article): RUR → UAK, LVR, LTT, MDC, GEK at par; EEK, AZM, BYB at 10; TMM at
  500; TJR at 100; UZS at 1,000 by way of the first sum. X-RUE → X-FIR 1860 at 4 markkaa to the rouble; X-RUE →
  X-SUB 1924 at 50 billion paper roubles, informational, because the imperial series' Clio Infra rates after
  1917 are not the paper rouble's. The Baltic currencies' 1940–41 legal rates to the Soviet rouble (lats at par,
  litas 0.9, kroon 1.25), informational: each article says they were far from value.
- Issuers: the imperial rouble adds FI and PL; the Soviet roubles of 1924–61 add EE, LV, LT.
- Still open: the rouble's and krone's rates into the marka in 1917 (neither Wikipedia nor the Polish article has
  them); the IBRD/NBP Warsaw banknote series for 1945–46 (rights unsettled, see the Poland report).

**Lineage from the Bundesbank's metadata, 2026-12-12, Claude Code** (Deutsche Bundesbank, _Metadata on the Exchange
rate statistics_, 2025, each country's "Currency history"):

- Three short-lived currencies, without rates of their own, join older ones to today's: the liberation đồng
  `X-VNL` (1975–1978; X-SVP → at 500, → VNN at 0.8), the liberation kip `X-LAL` (1976–1979; X-LRK → at 20,
  informational because each person's exchange was capped, → LAK at 100) and the gold yuan `X-CNG` (1948–1949;
  X-CNU → at 3 million, → X-CNR at 100,000). The World Bank's Lao rates for 1976–1979 now fall to X-LAL (C).
- X-ROU → ROL 1952 at 20, the rate for debts, C (cash was converted at 20 to 400). X-NIG → X-IDP 1951 at par, by
  way of the Indonesian guilder. X-ICP → X-SVP (primary) and X-LRK at par, 1955. X-BCF → RWF and BIF at par in
  1964, by way of the Rwanda and Burundi franc (X-BCF → ZRZ made primary). X-EAS → SOS 1961 at par.
- New currencies taken from one still in use, which mark the changeover only: EGP → SDP, ESP → GQE, ANG → AWG,
  AUD → PGK and SBD, INR → BTN, JMD → KYD, XOF → MRO (5 CFA francs to the ouguiya), XOF → MLF. Mali returned to the
  CFA franc in 1984, so XOF → MLF → XOF is a loop: the history build's chains now stop at a currency still in use
  and at one already passed (`chainFactors`), which changed no series.
- X-LUR → X-DER, 20 January 1941 (29 January since R-188), at 10 francs to the Reichsmark, informational (Wikipedia, "Luxembourg franc").
- From Wikipedia (each currency's article), 2026-12-12: X-CNT → X-CNU 1933 at 0.715 Shanghai taels to the yuan
  (Chinese Wikipedia, "废两改元"; the tael gains 1933, derived); X-DER → DDM 1948 at 1:1 for prices and wages (X-DER
  → DEM made primary); X-AHK → X-CSO 1919 at par; X-GUR → KWD 1961 at 13⅓ (the Gulf rupee's 1959–1960 now come
  from Kuwait's data, 4.762 a dollar); X-EAS → YDD 1965 at 20; and, from currencies still in use, GBP → LKR 1872
  (2s 3d), ITL → X-LYP 1951 (480 lire), MOP → TPE 1959 (5.6 escudos to the pataca), USD → LRD 1943 at par.
- Lineage links now carry two flags (spec §4.2): `primary`, the main predecessor of `to`, and `primarySuccessor`,
  the main successor of `from`, so the peseta's euro link can be its main line while the euro's own is the ECU. The
  data check fails for an ended currency with several successors and none marked; cards no longer list splits
  from a currency still in use (sterling's Ceylon rupee) as its successors.
- Still without a successor: the Cambodian riel of 1953–1975 (money was abolished in 1975; the riel of 1980 had
  no exchange), the Shanghai tael (abolished in 1933 for the yuan: a source with the rate is needed), the Albanian
  gold franc, the Timorese escudo and the pre-modern units.
- 2026-12-12: the Qing silver tael (`X-CNL`, 1644–1856), valued by the treasury tael's 37.301 g (`Tael`), C, with
  mace, candareen and li as sub-units; economy `CN`, whose prices now start in 1739 with first-grade rice in Hanyang,
  1739–1798 (Cheung, _The Price of Rice_, 2008, table 4.1, p. 156; WWU's free PDF), D, 1789–91 filled between their
  neighbours (D, noted); a run of its own, broken at 1857 (commit `R-024: the Qing silver tael …`). Not linked to the
  Shanghai tael, a different unit of account; both convert through silver.
- 2026-12-13: the Hamburg mark banco (`X-DEH`, 1619–1875), the Hamburger Bank's money of account, by its silver
  (Wikipedia, "Hamburg mark"): from 1770 the bank's buying and selling prices for the Cologne mark of fine silver,
  27⅝ and 27¾ marks banco, 8.43–8.47 g (B); before, a third of the 25.4 g rijksdaalder (C). 16 schilling of 12
  pfennig; linked to the gold mark in 1875 at 1½ gold marks to the mark banco, with the Prussian thaler marked as
  the gold mark's main predecessor (commit `R-024: the Hamburg mark banco …`). The mark courant (6.88 g from 1690)
  isn't added.
- 2026-12-13: the Siamese tical, the silver Thai baht (`X-THS`, 1238–1902; values from 1856), by its silver (Wikipedia, "Thai baht"):
  15.16 g, or gold at 16:1, to 1873; 15 g on silver alone from 1874 to 27 November 1902 (C). 8 fueang of 8 at to 1896. Linked to `THB` at par on 27 November 1902 (commit `R-024: the silver Thai baht …`). Nothing before 1856.

- 2026-12-14: the Umayyad dinar (`X-XUD`, 697–750), Abd al-Malik's reformed gold coin, by its gold: 4.25 g ("without
  appreciable change for the whole of the Umayyad period", Wikipedia, "Gold dinar") at 98% (Jonson, _A Numismatic
  History of the Early Islamic Precious Metal Coinage of North Africa and the Iberian Peninsula_, Oxford DPhil, 2014,
  vol. 2, p. 440), C; filed under the caliphate's lands. And the Umayyad dirham (`X-XDH`, 698–750): 2.97 g nominal
  (2.71 g on average in 698–704, Wikipedia) with about 6% copper at Wasit until 717–721, then "fine, unalloyed
  silver" (Merkel, Oravisjärvi and Kershaw, _Antiquity_ 97, 2023, p. 1570), D. Not added: the Abbasid coins after 750.
- 2026-12-14: the Persian daric (`X-XPD`, 500–330 BCE), 8.4 g (8.10–8.50 g) at 95.83% gold (Wikipedia, "Daric"), C; and
  the Sasanian drachm (`X-XSN`, 224–651), "about 4 grams" of "rather pure silver" (Wikipedia, "Sasanian coinage"), taken as fine, D. Not linked to each other or to the dirham. Not added: the siglos (as a
  twentieth of the daric it is a tariff, not a coin of its own here) and the Fatimid dinar (Wikipedia gives its
  fineness only in words, and no weight). No link to anything: R-043 found the dinar–dirham
  relation a market one, not the 7:10 of weight. The details text waits on a rebuild (Wikipedia returned 429).
- **Question:** West Germany's tables cover currencies the catalog lacks: South Vietnam's piastre (35 to 1961, 118
  at the end of 1966), Laos's royal kip (80 from October 1958, 503 at the end of 1966), Poland's złoty of 1944–50
  (400) and North Korea's won before 1959 (120). For each: years of use, lineage links with ratios, and annual rates.
- **Deliverables:** proposed catalog entries (name, years, issuer), lineage links, rates.
- **Acceptance:** S1–S5.

**Rates and North Vietnam's đồng, 2026-12-24, Claude Code** (commit `R-140, R-024: …`;
[report](investigations/R-140-missing-currencies/REPORT.md#r-024)): the first won has 1958, 120 to the dollar (DDR yearbook 1957, p. 531). The
royal kip has 1958 (45.2, by days), 1972 (505.3, by days), 1973–74 (605) and 1976 (1,200, first half only), from the US Treasury's reporting
rates. All C. North Vietnam's two đồng are added, `X-VNO` (1951–59) and `X-VNH` (1959–78), at 1,000 to one in 1959 and par into `VNN` in 1978,
apart from the South's money and prices. **Still open:** the won before 1958 and the kip of 1975.

**Second search, 2026-12-24, Claude Code:** nothing to add. The US Treasury's 1975 volume didn't turn up among its reports on govinfo.gov, and for 1975 only second-hand kip rates
were found, which disagree (725 and 452.5). No rate was found for the won before 1958, in Korean or English.

**Seven more, 2026-12-24, Claude Code** (commit `R-155, R-024: …`), in `sources/missing-currencies.ts`. Page images were read, but for those marked †,
read in the text layer.

| Currency         | Code    | Years     | Value                                                               | Tier | Source                                                                      |
| ---------------- | ------- | --------- | ------------------------------------------------------------------- | ---- | --------------------------------------------------------------------------- |
| Katangese franc  | `X-CDK` | 1960–1963 | 50 to the US dollar, 1960–62 (official)                             | C    | World Bank AF-23a (1964), vol. 2; Liganda                                   |
| Kutch kori       | `X-INB` | 1879–1948 | 3.79 to the rupee in 1879–80; 4.35 to 5.51 in 1902–07 (mid-range)   | C, D | Bombay Gazetteer V, p. 111; the state's yearly reports                      |
| Travancore rupee | `X-INL` | 1906–1949 | 1.018 to the rupee, 1906–44 (28½ chuckrams against 28)              | B    | Travancore State Manual III, p. 540; reports of 1928–29 and 1943–44 †       |
| Parman lira      | `X-ITA` | 1815–1859 | a French franc                                                      | B    | Noback 1858, p. 573                                                         |
| Modenese lira    | `X-ITC` | 1814–1859 | a French franc                                                      | B    | Noback 1858, p. 489                                                         |
| Yugoslav krone   | `X-YUK` | 1919–1922 | 4 to the dinar, 1920–22                                             | B    | Kolar-Dimitrijević 2018, p. 155                                             |
| Fiume krone      | `X-ITJ` | 1919–1924 | 4.76 to the lira in November 1919 (black market); 2.5 in March 1924 | D, B | Wikipedia, after Matejčić 1963; Regio decreto-legge no. 235 of 1924, art. 2 |

Left out, with the reason:

- **Biafra's pound (1968–70):** added 2026-12-25 as `X-NGB` (commit `R-097: …`). Symes (1997), whom the blog copied, dates the fifty to one: dealers' price just after the war ended in January 1970; 17.86 to the dollar, E, 1970 only.
  1968–69 have no rate: the par with Nigeria's pound was nominal. Best evidence on prices: a cup of garri at £1 against ten to the shilling before the war (Omaka 2014, p. 146, after _The New Yorker_, 4 October 1969);
  "Prices in Biafra Soar 400% in Two Years of War" (_New York Times_, 25 September 1969, p. 8, headline only; the archive refused a scripted request). No price series by month found. Not a rate for Biafra's money: Stremlau's "one-half and
  one-third" of the official rate is for _Nigerian_ notes sold abroad in January 1968. Dead ends: CIA's memorandum on the economy (1968) and FRUS 1969–76, vol. E-5, document 27, give no rate. Unread: Uche (2002), Stremlau (1977), Kirshner (1995), pp. 105 ff.
- **Transnistria's rouble (from 1994):** in use today, so it needs live rates, and its state is unrecognised. A decision for the user.
- **North Vietnam's đồng of 1946–51:** only its exchange, 100 to the new đồng of 1951; no rate in its own years.
- **The koris of Junagadh, Navanagar and Porbandar:** three coinages apart from Kutch's, with one assay each in the Bombay Gazetteer, vol. VIII.
- **The same money as an entry the app has:** Hamburg's mark courant (`X-DEL`), Crete's drachma, the Saar's franc, the gold pounds of the Transvaal
  and the Orange Free State, and the Fezzan's francs.

Kutch and Travancore take India's prices, as Hyderabad does. No existing rate, price or amount changed, but the Libyan pound's line now reaches back to 1943.

**The rest, 2026-12-24, Claude Code** (commit `R-024: …`). Four currencies in `sources/missing-currencies.ts`, and missing years in `sources/gap-years-r024.ts`
and `curation.ts`. † read in the text layer only.

| Currency             | Code    | Years     | Value                                                            | Tier    | Source                                                           |
| -------------------- | ------- | --------- | ---------------------------------------------------------------- | ------- | ---------------------------------------------------------------- |
| Ragusan perpera      | `X-XRP` | 1331–1808 | 2 to the Venetian ducat in 1331, 30 in 1808 (12 dinars each)     | C       | Živković 1985, pp. 33–34; Vinaver 1959 and 1962                  |
| Lira B, "yugolira"   | `X-YUL` | 1945–1949 | par with the Italian lira in 1945; worth two from October 1946   | C, B    | _The World Today_, October 1952, p. 432 †; Bolzon 2014, p. 119 † |
| Baroda rupee         | `X-INS` | 1883–1901 | 1.16 to the British rupee in 1883, 1.165 to 1895, 1.3 in 1900–01 | C, D, B | Bombay Gazetteer VII, p. 135 †; Baroda Gazetteer 1923, p. 360 †  |
| Kashmir chilki rupee | `X-INJ` | 1897–1898 | 1.69 to the British rupee (called in at 59 for 100)              | C       | Daily Excelsior, 2024 †; Imperial Gazetteer 1909, p. 75 †        |

| Years filled                            | Value                                                                                                    | Tier       | Source                                               |
| --------------------------------------- | -------------------------------------------------------------------------------------------------------- | ---------- | ---------------------------------------------------- |
| Won 1947–49 and 1954–57                 | 82, 140 and 100 to the dollar; then 120                                                                  | D          | CIA/RR 108 (1957), pp. 32–33 †; CIA/RR 59-3 (1959) † |
| Royal kip 1975                          | 713.4 to the dollar (600, and 750 from 31 March, by days)                                                | C          | IMF, _Annual Report_ 1975, p. 69                     |
| Egypt 1882–83                           | 97.5 piastres to the pound, as before 1869                                                               | C          | Wikipedia; Clio's years either side are within 1%    |
| Denmark 1808–18, 1821, 1824–35, 1837–47 | 6.6 to 37.5 courant to the pound in 1808–12; 26.6, 20.1, 24.5, 30.1, 21.7, 12.2 rigsbankdaler in 1813–18 | C (1813 D) | Abildgren 2017, series S033A                         |
| Sweden 1789–1802, 1811, 1825            | 4.49 to 6.64 riksdaler riksgälds to the pound; 9.65; 17.54                                               | B, C       | Edvinsson 2010, pp. 287–288; Lobell 2010, p. 322     |
| Yugoslav krone and Serbian dinar, 1919  | 59.2 krone and 14.7 dinars to the dollar, July to December                                               | D          | Federal Reserve Bulletin, 1919–20                    |
| Fiume krone 1921 and 1922               | 8.33 and 3.85 to the lira, on one day each                                                               | D          | Klinger 2011, pp. 140 and 164 †                      |

- **One existing value changed:** Sweden's 1803, from 1.877 to 1.492 riksdaler to the dollar. Clio Infra's 5.68 banco to the pound stands alone; Edvinsson has 4.27 (6.77 riksgälds), in line with the years around it.
- **Denmark explained:** Clio's 20–31 rigsbankdaler of 1814–17 were the price of depreciated notes. Abildgren and Lobell (tables A6.2 and A6.7) agree with each other. The Norwegian daler, which
  the app takes from Denmark's, gains 1821, 1824–35 and 1837–47. The West Indian one has had its own rate, from its silver, since [R-136](#r-136), and doesn't follow the falling notes of 1808–18.
- **Sweden's unit:** the quotations of 1789–96 were most likely in banco (Edvinsson, p. 245), so they are turned into riksgälds by his two rates on Hamburg (derived, C).
- **Yugoslavia 1920:** New York's months average about 116 krone to the dollar; the app keeps the official four to the dinar, some 135. The Bulletin's figure is a mean of highs and lows, so there is no reason to prefer it.
- **Ragusa's ducat** was 40 dinars, a money of account: 2,000 sequins at 361½ dinars made 18,079 ducats in 1806 (Vinaver 1962, p. 485, note 76; derived). The entry is the perpera of 12 dinars, in use from the statute of 1272 to the end.

**Dead ends and not worth an entry:**

- **Won 1950–53:** no figure was found; the CIA's reports give none for those years.
- **Kori 1881–1901 and after 1908:** no rate of those years. A coin catalogue of 1928 says about 2½ to the rupee, which is the silver in them (derived), not an exchange. A paper of 1887 has “about 3¾” for an older time.
- **Fiume krone 1920 and 1923:** no dated price in Ledeen (1975), Klinger (2011) or the Gazzetta Ufficiale of 13 February 1922.
- **Katanga's market rate:** only Wikipedia's 195 to the dollar, for January 1963, without a source.
- **Trieste's Zone A:** its Allied military lire were Italy's lira.
- **The yugolira's end:** exchanged for dinars in July 1949, at 30 for 100 by a search result from Slovene newspapers on dLib.si. The site didn't answer, so there is no link to the dinar. Britannica's yearbook for 1950 makes it 4½ yugolire to the dinar.
- **Other Indian states' rupees:** Jaipur, Alwar, Bikaner and Karauli stood near par with the British rupee (Webb 1893). Mewar's five rupees “fluctuate almost daily”, without figures. Kashmir's kham rupee has one
  price, 48 for 100. Central India's were not searched one by one.

**Canada 1760–61, settled 2026-12-25, Claude Code:** the Canadian pound (`X-CAP`) starts in 1760, but Clio Infra's rates start in 1762, so
those two years gave no value. They now have the Halifax par, 1.111 to the pound sterling, C. McCullough (1983), read in the user's library copy: "From
1760 until 1809 there was little difference between the nominal par and the commercial rate" (p. 83), and Murray "introduced the
Halifax currency system in Quebec City and the surrounding area" after its capture in 1759 (p. 85). It is a par, not a quotation of the
year. Montreal and Trois-Rivières counted in York currency, 8 shillings to the dollar, from 1760 (p. 86), so the pound there was worth less (1.778 to
the pound sterling); that needs no entry of its own, as the note says it.

**Still open:** Transnistria's rouble ([R-162](#r-162)).

<a id="r-025"></a>

### R-025 · Venezuela and Zimbabwe: parallel rates and a second price source

P2 · Suited to: Codex · Origin: [data-backlog §5](data-backlog.md#5-coverage-gaps); [m6-spec §3.2, §11](../m6-spec.md#11-what-changed-while-building)

Codex checked the [Deep Research report](investigations/R-025-venezuela-zimbabwe-parallel-rates/2026-12-08-R-025-research.md) on 2026-12-08. Verified Venezuela 2012–15 market benchmarks, all seven app baselines and the Zimbabwe 2007 Clio diagnostic. See the [partial handoff](investigations/R-025-venezuela-zimbabwe-parallel-rates/HANDOFF.md).

- **Question:** Venezuela's parallel rate for 2012–18; a second source for Zimbabwe's prices 1980–2007 (IMF country
  reports, which need a manual download); a better source than Wikipedia's press list for Zimbabwe's parallel
  rates 2001–08.
- **Acceptance:** S1–S5.

**Integrated in part 2026-12-24 by Claude Code** (commit `R-029, R-025–R-028: …`):

- **Venezuela 2012–15:** the black market's yearly averages from Harvard Growth Lab (2016), table B5.1, p. 30, re-read on the
  page image: 10.82, 35.17, 90.55 and 517.85 (C), in place of the World Bank's factor.
- **Zimbabwe's prices:** second sources found, no value changed. The UN's yearbooks (37th, p. 343; 44th, p. 334) agree within
  1% for 1981–97, and the national office's months (IMF 04/296, p. 16; 05/359, pp. 83–84) give the app's 2003 and 2004.
- **Zimbabwe's parallel rate:** 2001–04 read off a chart in IMF Country Report 05/359, p. 25 (D). Wikipedia's press list
  stays for 2005–08; a Reserve Bank chart in Country Report 09/139, p. 8, supports its size.
- **Venezuela by month, and in 2011 and 2016–25:** xjp.cl's daily archive of the parallel rate (CC BY 4.0, compiled from DolarToday
  and EnParaleloVzla, whose own terms are unknown).

<a id="r-026"></a>

### R-026 · Zimbabwe, November 2008 – early 2009

P2 · Suited to: Deep Research · Origin: [m6-spec §10](../m6-spec.md#10-left-to-do); [TODO, "M6 follow-ups"](../../TODO.md#m6-follow-ups)

Codex verified the [Deep Research report](investigations/R-026-zimbabwe-2008-09-join/R-026-zimbabwe-2008-2009-report.md) and filed a [partial handoff](investigations/R-026-zimbabwe-2008-09-join/HANDOFF.md) on 2026-12-07 (main, baseline `844ba8c`). Early USD CPI verified. The old-dollar CPI gap and the estimated join remain open.

**Integrated in part 2026-12-09 by Claude Code** (commit `R-026: …`): m6-spec.md §11 now names the price-level
estimate (1.39, the median of the three) as the one used. The old-dollar gap and the estimated join stay open.

- **Question:** There is no price index from mid-November 2008 to January 2009, and cash and bank rates differ a
  thousandfold. Find any price evidence for those months, and a price survey in both currencies around early 2009
  that would join the old dollar to the US-dollar years better than the current estimate (`CPI_JOINS`, rated D).
- **Acceptance:** S1–S5.

**Closed 2026-12-24 by Claude Code** (commit `R-029, R-025–R-028: …`). October and November 2008's prices now say that they
follow the rate for bank transfers, and that cash prices rose far less (McIndoe-Calder, IIIS Discussion Paper 293, 2009,
table 2, p. 19: an egg from 35 to 70,000 dollars between 1 August and 21 October, the parallel rate from 90 to 300 million).
**Dropped:** an index for mid-November 2008 to January 2009, and a better join. Money had two values by then, so one rate
can't bridge those months. Searched: IMF Country Report 09/139 (its chart on p. 8 has the transfer and cash rates millions
of times apart), McIndoe-Calder, Makochekanwa (Pretoria), the Mercatus paper on Old Mutual shares, the Consumer Council's
baskets (converted from dollars at an assumed rate) and the press of December 2008 (single prices, none in both monies). The join
of 1.39 stays, at D. Reopen if a price sheet of the Central Statistical Office for those months turns up.

<a id="r-027"></a>

### R-027 · Months without prices, and Yugoslavia's days

P3 · Suited to: Codex · Origin: [m6-spec §10](../m6-spec.md#10-left-to-do)

Codex filed the [review handoff for the Yugoslav daily-rate partial handoff](investigations/R-027-episode-months-and-yugoslav-days/HANDOFF.md) on 2026-12-09.

**Decided 2026-12-10 by the user** (commit `R-013, …: …`): Yugoslavia's daily rates wait for the National Bank of Serbia's written consent and a settled market basis (Lyon 30 million against NBS 5 million).

**Other sources for the daily rates, searched 2026-12-10 by Claude Code, as the user asked** (commit `R-027: …`):
[kursna-lista.com](https://www.kursna-lista.com/en/historical-serbian-dinar-rates) republishes the National Bank of
Yugoslavia's official middle rates, 5,636 lists from 1967-02-23 to 1999-12-31, and states "You may use the data freely
with attribution (Kursna Lista, kursna-lista.com), under the CC BY 4.0 license". The base page embeds the Deutsche mark
series; other currencies sit behind query-string views that its robots.txt disallows, so only the base page was read.
These are **official** rates, not the market rates the app shows: on 31 December 1993 the mark is 1,028,727,207,263
dinars officially against 5,000,000,000,000 in the NBS market grid, and on 21 January 1994 10,287,272 against 20
million. Their month means agree with the official rate the app's notes compare against (October 1993: the black
market's mark cost 24 times the official one, in both). December 1993 has 30 daily lists, January 1994 15 before the
new dinar (1, 5–8, 11–15 and 18–22 January). Using them would mean showing a different rate from the monthly
black-market figures: **a decision for the user.** Other leads, unchanged: Schrotenboer's Table 6.3 (Belgrade black
market, after Dušanić; repository copy unavailable) and Lyon (1996), scattered quotes only. No market-rate daily series
with open terms was found.

**Decided 2026-12-10 by the user, integrated by Claude Code** (commit `R-027: …`): the official days are kept out of
conversions but shown, cited, in the 1993 and 1994 dinars' details with the reason (`Details.unused`,
`scripts/data/sources/unused.ts`): 30 days of December 1993 (X-YUO) and 15 of 1–22 January 1994 (X-YUG), dinars per
Deutsche Mark as published. Daily black-market rates remain open.

- **Question:** Monthly prices for Hungary January–June 1945, Yugoslavia 1987–89, Romania before October 1990 and
  Japan before August 1946; and a daily black-market rate for Yugoslavia, December 1993 – January 1994.
- **Acceptance:** S1–S5, with the rules for monthly data in m6-spec §3.3.

**Integrated in part 2026-12-24 by Claude Code** (commit `R-029, R-025–R-028: …`): Yugoslavia 1987–89 by month, read off a chart
(Rocha 1991, World Bank WPS 752, figure 8, p. 24; C), and Hungary April–June 1945 from Danyi's cost of living, put on Varga's
scale (D).

- **Dropped:** Japan before August 1946: the official index starts then, and the one series before it, of black-market
  prices, rises 48% from August to December 1946 where the official one falls 4% (Policy Research Institute, staff
  report 23-SR-01, chart 1, p. 2). Hungary January–March 1945: no index was found.
- **Dropped: Romania before October 1990.** One search on 2026-12-24 (monthly consumer prices, January–October 1990): the
  series found start in October 1990 (OECD, by way of FRED) or November 1990 (CEIC). One lead is unread: the statistics
  office's _Buletin statistic de prețuri_ is said to have a table of monthly changes "1990–2020"; its server's certificate
  fails and no archived copy was found. Reopen if someone sees months before October there.
  Tried again 2026-12-25: insse.ro's certificate still fails, and its plain address answers "WAF Forbidden", so it was left. One more
  web search gave only the same series from October and November 1990.

**Found 2026-12-25 by Claude Code** (commit `R-027: …`): the Belgrade daily _Borba_ printed the street price of the dollar and the mark in
nearly every issue. 40 days are in the app: 25 from 1 to 30 December 1993 and 15 from 3 to 21 January 1994. C, and D for 10 December, 17 and 18 January.
The [research notes](m0-data-sources.md#belgrades-street-dollar-by-the-day-2026-12-25-r-027) have the archive, its terms, the units, the
gaps and the comparisons. No table of the National Bank of Serbia is used, so its consent isn't needed for these days.

- **The market basis:** cash in Belgrade, the middle of buying and selling. The mark at 5 million on 17 January is _Borba_'s cash selling
  price, not an error of unit. Its price without cash was 10 million in the issue of 18 January and 30 million in those of 20 to 22 January, so Lyon's
  30 million is probably that other rate (an inference: only the abstract was read).
- **Searched without a usable daily rate:** M. Torkildsen's report for the Hague tribunal, appendix A: its black-market column (_Politika_, now shown beside
  the graph's months) ends on 1 June 1993, and its few rates for these two months are official. Mladenović and Petrović (2010), who used daily data to December 1993: closed, and no
  open copy found. Nielsen (2004) and Mladenović and Nielsen (2009): monthly. The magazine _Vreme_'s English digest: scattered figures.
- **January 1994's month** stays as read off Nielsen's graph (3.50 million dinars to the dollar, D). The mean of _Borba_'s 15
  days is 5.71 million (derived), but the days without a table are mostly early ones, when the dollar was cheap, so it is too high to use.
- **Closed 2026-12-25 by Claude Code:** the figures were checked on a sample of the page images. _Borba_'s earlier and later tables are [R-168](#r-168).

<a id="r-028"></a>

### R-028 · Bosnia 1992–93, Guinea-Bissau, Hungary 1945–52

P3 · Suited to: Codex · Origin: [data-backlog §5, "Bosnia and Guinea-Bissau", "Hungary across 1946"](data-backlog.md#5-coverage-gaps)

- **Question:** Bosnia's exchange rates 1992–93; Guinea-Bissau's prices before 1980 and the peso's market rate in
  the 1980s; Hungary's 1945 yearly figure, and why Clio Infra's 1946–52 run rises 2.71-fold where the official
  index has 2.62.
- **Acceptance:** S1–S5.

**Integrated in part 2026-12-24 by Claude Code** (commit `R-029, R-025–R-028: …`):

- **Guinea-Bissau's prices 1975–79** from the World Bank's report of 1982 (3529-GUB), vol. 1, p. iv, chained at 1980 (D: "a
  rough (and probably low) approximation", p. 38). 1953–74 stay blank.
- **The peso's market rate 1987–90:** the official average plus the parallel market's premium (41.1, 21.8, 33.8 and 23.1%:
  World Bank 1992, report 10824, table 1, p. 21); C, 1987 D.
- **The rate of 1975** was already there: until February 1976 the money was the escudo (`GWE`, 25.54), not the peso.
- **Hungary 1946–52** fitted to Marton (2012), table 3, p. 381 (100, 151 and 262). Clio Infra's 271 parts from it after 1949.
  1946 is still 3.7 times 1938.
- **Found later (R-125, 2026-12-25):** Bosnia's official rates from August 1992 to June 1994 ([table](investigations/R-125-ended-europe-events/data/bosnia-official-rates.csv)). The dinar was not at par with
  Yugoslavia's, as the next point has it. The user then decided to add yearly estimates of the market's rate at D: 2,400 to the mark for August to December 1992 and 80,000 for 1993 ([how](investigations/R-125-ended-europe-events/REPORT.md#yearly-rates-for-1992-and-1993-2026-12-25)).
- **Dropped (Bosnia since added, above):** Bosnia in 1992: no rate found beyond Liganda's "variable"; from July the dinar was the Yugoslav one, 10 to 1. A
  yearly 1945 for Hungary: estimates run from 2,609 to 3,780 times August 1939, and an average would mostly show December.
- **The peso's market rate 1984–86 and 1991–92** (commit `R-028: …`): three times the official rate in 1984 and 1985 (World Bank 1987, D); 170.0, 22.0 and 8.1% over it in 1986,
  1991 and 1992 (CEsA working paper 64, table IV, C). By 1993 the gap was 5.1%, so the official rate is used again.
- **The peso's market rate for 1977–83, and better figures for 1984–87** (2026-12-25, commit `R-028: …`): Guimarães's thesis (ISEG, 1992) was read from the
  [Internet Archive's copy of 2019](https://web.archive.org/web/20190412173713/https://core.ac.uk/download/pdf/80549261.pdf); the core.ac.uk link recorded here before doesn't work. Its tables 17 to 23 (pp. 134–140) have
  the Ministry of Economy's official and parallel rates, by year for 1977–86 and by month from 1987 to August 1991.
  - 1977–83: 73.6, 77.1, 74.4, 73.9, 82.3, 90.6 and 120 pesos to the dollar. D to 1982, as the World Bank has "1 to 5 in 1980" where the thesis has 2.2; 1983 C, as both have about three times.
  - 1984 and 1985: 250 and 400 replace 314 and 478, which were three times the official rate by the World Bank's round figure. Still D.
  - 1986: 550 (was 549.8), C. 1987: 944, the mean of the twelve months, replaces 789; D, as prices more than doubled. The World Bank's table had a gap of 41.1%, but its own text had 68%, and the months give 69%.
  - 1988–91 are unchanged: the thesis's months average within 0.5% of 1988–90. Its 1991 stops in August, which the 22% used for that year should too (inferred).
- **The peso in 1976** (2026-12-25): an estimate, 66 to the dollar, D: the official 30.2 with 1977's gap of 118%, which stayed between 114 and 120% to 1981. It replaces the official rate, which made most of the rise into 1977 a change of basis.
  - Support: the peso was tied to the escudo in both years, and [Symes](https://web.archive.org/web/2024/http://www.pjsymes.com.au/articles/guinea-bissau.htm) says it "was overvalued" when it replaced the escudo at par in 1976.
  - No market rate for 1976 was found in: Guimarães (starts in 1977); the World Bank's 3529-GUB (official 30.2; its "1 to 5" for 1980 is against the CFA franc, in trade with Senegal, p. 26); Barro and Lee's black market premiums (blank for Guinea-Bissau, 1960–84);
    Wood's World Bank paper of 1988 (not listed); Reinhart (parallel rate "n.a."); the US embassy's oral history of 1976–77 (smuggling for CFA francs, no rate); the Internet Archive's public full-text search.
  - Not read: Pick's Currency Yearbook for 1976–77, and the World Currency Yearbook on the Internet Archive (`worldcurrencyyea00phil`, 27th edition), which is for lending only.
- **Nothing else is left open.** All three questions are answered or dropped with a reason.

<a id="r-029"></a>

### R-029 · High-inflation episodes of older currencies

P3 · Suited to: Codex · Acquisition: R-019 (Austria and Greece originals received) · Origin: [data-backlog §3, "High-inflation episodes"](data-backlog.md#3-curated-lists-needing-a-systematic-source)

Codex filed the [Austria tranche](investigations/R-029-earlier-hyperinflations/HANDOFF.md) on 2026-12-08 with 48 monthly prices and 42 Federal Reserve monthly FX observations. The [Greece tranche](investigations/R-029-earlier-hyperinflations/GREECE-HANDOFF.md) verifies 48 ILO price months and supplies a reusable parallel SEEMHN series with 47 price months and nine 1941 USD quotes. The Greek price join and the Hungary, Poland and China tranches remain open.

**Austria integrated 2026-12-10 by Claude Code** (commit `R-029: …`), as the user decided: 48 monthly prices
(re-read from the workbook) and 42 monthly New York rates (re-read from the Fed page image), episode curated through 1924. Rates B, the rounded 0.0014 months with a note; October 1921 – February 1922 D until Sargent's twice-higher
December 1921 is checked against Young (1925). Greece sent back (no join between the two Athens bases). Open:
Young's table, the six first-half-1921 rates, Greece, Hungary, Poland, China.

- **Question:** Monthly prices and rates for Austria, Hungary and Poland 1921–24, Greece 1941–44 and China 1947–49,
  so they can be opened as episodes like Germany 1923 (spec §6.4).
- **Acceptance:** S1–S5; each series' base, coverage and the official comparison used to join across the episode.

**Integrated 2026-12-24 by Claude Code** (commit `R-029, R-025–R-028: …`; figures and pages in
[m0-data-sources](m0-data-sources.md), "Older hyperinflations", and `scripts/data/sources/older-inflations.ts`; tables in
[data](investigations/R-029-earlier-hyperinflations/data/)):

- **Austria:** the Federal Reserve Bulletins of the time print the same averages for October 1921 – February 1922, and
  December 1921 never passed 3,077 crowns to the dollar, so the reported 5,275 isn't a New York rate of that month. The
  rates are B. January–June 1921 are midpoints of the month's low and high (C). The year 1921 is the mean of the twelve, 1,010.
- **Hungary and Poland 1921–24:** New York rates, and prices by month from 1922: Budapest's consumer prices, Poland's
  wholesale ones, which also give Poland's 1922 and 1923 (D).
- **Greece 1941–46:** months from the Bank of Greece's index, which has a pre-war base on both sides of the reform, so 1945
  is joined to 1938 (C). 1944 has months only.
- **China 1947–49:** Shanghai's market dollar by month, and the year 1947.
- **Not found:** Young (1925) and Sargent (1982) refuse scripts; a market dollar for Greece 1942–44.

<a id="r-030"></a>

### R-030 · Metal parities: the yen before 1897, Argentina's paper peso, Cuba 1859–83

P3 · Suited to: Codex · Origin: [data-backlog §5, "Next steps", items 1 and 3](data-backlog.md#5-coverage-gaps)

- **Question:** Gold and silver parities match the app's 1880–1913 rates within 2% for the pound, mark, franc and
  guilder, but not the yen before 1897 or Argentina's paper peso. Explain each mismatch and find market rates. Also:
  which peso is Clio Infra's Cuba 1859–83?
- **Acceptance:** S1–S5.
- **The yen, answered 2026-12-11 by Claude Code** (commit `R-030: …`): the yen was a silver currency until
  1897, so it isn't expected to match its gold parity. The 1871 Act defined it as "1.5 g (0.048 troy ounces) of
  gold, or 24.26 g (0.780 troy ounces) of silver" (Wikipedia, "Japanese yen"). Against the pound (the app's
  dollar is paper in 1862–78), Clio Infra's yen is 2–6% stronger than that silver at the US Mint's yearly price in
  1871–1880 and within about 3% in 1881–1896 (**derived**: yen per pound = 4.8665 ÷ (silver dollar's value ×
  24.26 ÷ 24.0566)). From 1897 it matches the gold yen of 0.75 g (2.006 per gold dollar) within 1.5%. Clio's
  figures are kept. Its missing 1872 is filled from the silver parity (0.869 yen per paper dollar, C; `us-mint.ts`).
  Not settled: why Clio's yen is a few per cent stronger than silver (a premium on the Japanese coin, or quotes in
  Mexican dollars). Still open: Argentina's paper peso and Cuba 1859–83.
- **Second pass 2026-12-13** ([REPORT.md](investigations/R-030-metal-parity-exceptions/REPORT.md),
  [HANDOFF.md](investigations/R-030-metal-parity-exceptions/HANDOFF.md)): Argentina from 1885 needs no change (the
  premium is Williams's; 1899–1913 is within 1.3% of the 0.44 parity). Clio's Argentina is in three units and its
  Cuba mixes units. Cuba's peso was 1.369 g of gold (Roldán de Montaud 2004, p. 24 n. 32; the centén of n. 31, 25
  pesetas for 5.30 pesos, gives the same), its notes holding their value until 1872. Claude Code read n. 31–32 on
  the page image.
- **Decided by the user 2026-12-13 and integrated** (commit `R-030: …`): the paper peso (`ARM`) at the gold peso's
  mint parity, 1.0365 to the dollar, for 1883–84 (B: convertible at par, Williams pp. 35, 49) and 1881–82 (C: the old
  notes, 25 to a gold peso, still in use); `CUP` 1859–71 by its gold against the pound's, about 5.35 to the pound,
  C (`FX_PEGS`, `roldan-2004` registered). Golden test added.
- **Decided by the user 2026-12-14 and integrated** (commit `R-030: …`): Cuba 1872–81 is the Banco Español's notes,
  legal tender from 1872: the gold parity times (1 + the premium of gold), the mean of Roldán's June and December
  figures (Cuadro IV.2, p. 74; **derived**), C: 6.1 pesos to the pound in 1872, 12.6 in 1874, 9.8 in 1881. The
  same for 1882 and 1884–92 from Cuadro VI.1 (p. 118): 18.3 to the pound in 1890 (13.0 since the correction of 2026-12-24 below); 1883 has no figure ("s.d."), and
  the war notes were all withdrawn at the end of 1892. 1893–95 by the peso's gold again (5.35 to the pound, C), 2026-12-14:
  the war notes were withdrawn at the end of 1892 and the island used coin; silver passed at 95% of gold in 1894
  (Roldán p. 182). Still open: Cuba 1883 and 1896–1914 (the war's gold and silver notes of 1896–98, quoted only at
  scattered dates, 20–50% below silver, pp. 173–177; then US money, and no Cuban currency until 1915); why Agote's 1883 London quotes sit
  3.8% above parity; the peso moneda corriente and peso fuerte as currencies (1826–81).

- **Cuba and Argentina finished 2026-12-24 (Claude Code):**
  - **Cuba 1883:** 11.10 pesos to the pound, C, from Havana's quotations of "Spanish gold" as telegraphed to US newspapers (Library of Congress, Chronicling America;
    18 of them, February to December, all but April's read on the page image: [cuba-1883.csv](investigations/R-030-metal-parity-exceptions/data/cuba-1883.csv)).
    The mean of eleven monthly means is 207.5 in notes for 100 in gold (derived). Roldán has 214 for November (p. 123); the telegrams 214 on 27 October and 225 on
    24 November. June and December alone, the other years' method, would give 213.5.
  - **Cuba 1885–92, corrected 2026-12-24** (commit `R-030: Cuba's notes, 1885–92 …`): the app had the notes worth about 30% too little. Roldán's Cuadro VI.1 (p. 118) heads the column "Premio oro", and
    it is a premium to December 1884 (137). From June 1885 (233) it is the price of 100 gold pesos in notes. The decree of 30 July 1892 took the notes in "al tipo de 149%, es decir, 100 pesos oro por cada
    249 pesos en billetes" (p. 146), when the column has 247 and 255, and 29,631,165 pesos in notes were paid with 12.1 million (p. 147), 245 for 100 (derived). Roldán plots the column as a premium throughout
    (p. 139), so this departs from the author. The gold peso cost 2.36 in notes in 1885 (was 3.36), 2.43 in 1890 (was 3.43) and 2.51 in 1892 (was 3.51).
  - **Cuba 1896–98:** the gold peso, 5.35 to the pound, D. Porter (_Industrial Cuba_, 1899, ch. II): "the established basis is strictly gold"; Clark
    (_Commercial Cuba_, 1898, pp. 139–140): wholesale trade in Spanish gold, retail in silver. Silver was at about 80% of gold in late 1898 (Roldán p. 182) and
    the war notes at 44.37% in December 1897 (p. 177).
  - **Cuba 1899–1914:** left empty at first. "Cuba has no national currency, United States currency being the official money" (US Mint, 1912, p. 130). Filled 2026-12-25, about 1.10 to the US dollar, C: Havana and the west went on
    reckoning in the Spanish gold peso until the law of 29 October 1914 ([R-136's report, §23](investigations/R-136-silver-pesos/REPORT.md#23-haitis-civil-war-cuba-18991914-and-the-american-states-2026-12-25)).
  - **Agote's 1883 quotations** fit the peso fuerte of Law 733 of 29 September 1875, "un gramo y dos tercios" of gold at 900 thousandths (_Bancos y
    moneda. Recopilación de leyes y decretos_, 1890, p. 34): 49.16 pence (derived), against his mean of 49.458. That they were in that peso is an inference. `ARM`'s
    note for 1883 says so; its value is unchanged.
- **The yen against the pound, settled 2026-12-24 by Claude Code** (no data change): the _Long-Term Economic Statistics of Japan_, vol. 14, table 26 (Hitotsubashi University,
  <https://d-repo.ier.hit-u.ac.jp/records/2026674>), has yearly averages in London of 4.167, 4.067, 3.933, 3.975, 3.783 and 3.667 shillings to the yen for 1874–79; Clio Infra is within 0.9% of
  each. Its note says that quotations to September 1897 were for the silver trade yen, which held 1% more silver than the 416-grain coin. The rest of the gap to
  silver is the market's price of bills.
- **The paper yen, 1877–85** (commit `R-030: Japan's paper yen…`): the app's yen was silver, but Japan's prices of those years are in paper money. The silver yen's rate is now multiplied by the average price
  of a silver yen in paper: 1.033, 1.099, 1.212, 1.477 and 1.696 for 1877–81 (Shindo 1954, table II, p. 46) and 1.570, 1.265, 1.088 and 1.058 for 1882–85 (Droppers 1898, p. 162), both read on the page images; C. Notes were exchanged at par from
  January 1886. A purchase of 1881 had been shown 70% too dear in dollars.
  - **The peso moneda corriente** is `X-ARC` (R-129). **The peso fuerte** was a multiple of it, 25 for 1867–75, B (Mulhall 1869, p. 156), as no coin
    was struck under Law 733. It has an entry of its own since 2026-12-25, `X-ARF`, by the user's decision (m0-data-sources).
- **The yen, too, is explained now** (see above): Clio's rates are London's yearly averages, and those quotations were for the heavier trade yen.

<a id="r-092"></a>

### R-092 · The Confederate dollar, 1861–1865

P2 · Suited to: Deep Research, then Codex · Origin: the user's question of 2026-12-15 ("do we support confederate
state dollars? Are there any other wartime currencies like that we could add?")

The catalog has no currency for the Confederate States. The US dollar's 1862–78 rates are already the paper
greenback's (m0-data-sources.md, the Clio Infra rates to the pound), so a Confederate dollar can be valued against
the greenback or against gold. Prices rose about ninetyfold in four years (unverified), so yearly
averages hide most of the movement: this may be an episode for monthly data ([m6-spec.md](../m6-spec.md)), like
the Papiermark.

- **Question:** for a new catalog entry (Claude Code chooses the code; `X-CS…` codes are Czechoslovakia's):
  1. Its dates: the first Treasury notes (the act of March 1861?) and the end (Appomattox, April 1865, or the
     notes' last use), and whether the February 1864 currency reform (old notes exchanged 3 for 2) should be a
     second currency or a lineage link.
  2. Its value in gold, or in greenbacks, by year and if possible by month: the premium on gold in Richmond
     (leads: Schwab, _The Confederate States of America, 1861–1865: A Financial and Industrial History_, 1901;
     Burdekin and Weidenmier on the Richmond and Houston markets), and how the series was quoted.
  3. A price index: Lerner's commodity price index for the eastern Confederacy ("Money, Prices, and Wages in
     the Confederacy, 1861–65", _Journal of Political Economy_ 63, 1955) and any other (Houston, the Trans-
     Mississippi). Base, coverage, monthly or yearly.
  4. Its symbols and units (dollars of 100 cents), and freely licensed pictures of a note.
     All the leads above are unverified.
- **Acceptance:** S1–S5; a proposed catalog entry, rates (yearly and, if found, monthly) and price points, each
  with its tier, and a proposed answer on the 1864 reform.
- **Integrated in part 2026-12-15 by Claude Code** (commit `R-092: …`), as the user decided: `X-XCD`, "Confederate
  States dollar", 1861–1865, one currency through the 1864 reform. Yearly rates from Schwab (1901, public domain),
  p. 167, the monthly price of gold in Confederate notes, averaged and crossed into greenbacks through gold: 1.10,
  1.54, 6.12, 11.93 and 37.25 to the dollar, C, B, B, B, D. No price index, so only "convert then inflate".
  **Still open:** monthly rates (with Mitchell's 1908 greenback gold prices), a price index (Lerner 1955 or
  Schwab's Appendix I), April 1865, pictures. [Handoff](investigations/R-092-confederate-dollar/HANDOFF.md).
- **2026-12-16, Claude Code** (commits `R-092: …`, `R-092, R-093: pictures …`): 1865 month by month to the
  greenback through Mitchell (1908, p. 6), 29.28, C (was 37.25, D); pictures from the National Numismatic
  Collection. Dead ends: Lerner's index (JSTOR, and the Millennial Edition's login); Schwab's Appendix I has no
  general index; nothing for April 1865 beyond "1000 : 1". Monthly rates wait for a price index, since the app
  makes them only within an economy's episode. Tried again 2026-12-16 (Claude Code): Wikipedia ("Confederate war
  finance") gives only two of Lerner's figures (2,800 in October 1864, over 9,200 in April 1865); EH.net and NBER
  working paper w9230 (Burdekin and Weidenmier, which uses Lerner's monthly index) refused a scripted request
  (403) and were left.
- **Done 2026-12-16, Claude Code**, from copies the user supplied: Burdekin and Weidenmier (2002, NBER w9230)
  print Lerner's index month by month in their data appendix (January 1861 – January 1865, January–March 1861 =
  100), with Berry's Richmond index and their own price of gold. Integrated as prices for a new economy,
  `US-CSA` ("Confederate States"), yearly 1861–1864 (means of the months, B), and an episode of high inflation,
  1861–1865, with Lerner's months and monthly rates for `X-XCD` (Schwab's price of gold over Mitchell's price of
  gold in greenbacks, now read for every month from January 1862, p. 5 from a second scan, archive.org
  `goldpriceswages0000unse`). Not found: April 1865's rate. [Data](investigations/R-092-confederate-dollar/data/lerner-berry.csv).
- **2026-12-16, Claude Code:** Lerner's February–April 1865 from Historical Statistics of the United States, Table
  Eh128–130 (Ransom, "Prices and wage indexes for the eastern Confederacy: 1861–1865"), series Eh128, "General
  index of prices", "Jan-Apr 1861 = 100", read in the user's signed-in browser: 6,427, 8,336 and 9,211. Its 49
  months to January 1865 are the same as Burdekin and Weidenmier's (Jan–Mar 1861 = 100 there, the same figures).
  Integrated as the episode's last three months and a yearly price for 1865 (the mean of January to April,
  7,449.5, C; source `hsus-2006`). HSUS's source note gives the _Journal of Political Economy_'s volume as 43; it
  is 63.

<a id="r-093"></a>

### R-093 · Continental currency, 1775–1790

P2 · Suited to: Deep Research, then Codex · Origin: as R-092

The thirteen colonies' pounds are in the catalog (`X-NYC`, `X-PAC` and the others), but Congress's own paper,
the Continental dollar ("not worth a Continental"), is not.

- **Question:**
  1. Its dates: the first emission (June 1775?), the 40-to-1 revaluation of March 1780, and the end (redemption
     at 100 to 1 under the Funding Act of 1790?). Whether the "new emission" notes of 1780 are a second currency.
  2. Its value in specie by month or year: Congress's scale of depreciation of 1780, the state tables
     (Pennsylvania's, Massachusetts's), and modern series (leads: Bullock, _Essays on the Monetary History of
     the United States_, 1900; Webster's tables; Calomiris, "Institutional Failure, Monetary Scarcity, and the
     Depreciation of the Continental", _Journal of Economic History_ 48, 1988; Grubb's work on the
     Continental). All unverified.
  3. Its relation to the state pounds already in the catalog (the dollar was rated at 7s 6d in Pennsylvania, 6s
     in New England…), so it can join their lineage or be converted through them.
  4. Pictures: freely licensed photographs of the notes.
- **Acceptance:** S1–S5; a proposed catalog entry with its specie values and tiers, and proposed lineage links.
- **Integrated in part 2026-12-15 by Claude Code** (commit `R-093: …`), as the user decided: `X-USC`, "Continental
  currency", 1775–1781, valued in silver through the Spanish dollar by Pennsylvania's scale of depreciation
  (Phillips 1866, p. 207): 2.625 to the Spanish dollar in 1777, 5.0, 21.875, 63.25, and 132 in January–May 1781, C
  (1781 D); 1775–76 at par, D. The 1790 funding at one cent on the dollar is in a note; no lineage links (the state
  pounds convert through the same silver). **Still open:** the new-tenor notes of 1780, monthly values, pictures.
  [Handoff](investigations/R-093-continental-currency/HANDOFF.md).
- **2026-12-16, Claude Code** (commit `R-093: …`), at the user's request for a link to the US dollar: `X-USC` →
  `USD`, 4 August 1790, 100, B, shown but not converted through (Bullock, p. 138). Making `X-XSD` → `USD` convert,
  so that the Continental reaches dollars and US prices before 1792, was tried and backed out: the build then gives
  the Spanish dollar a yearly rate of 1 for 1792–1821 in place of its silver (its weight moving by up to 22%, in
  the year 1815) and changes the summaries of 221 currencies.
- **2026-12-16, Claude Code** (commit `R-093: …`), the user's option C: `X-XSD` → `USD` converts with a new flag,
  `pricesForward`. A US dollar before 1792 is the Spanish dollar, and a currency with no price index of its own
  (the Spanish dollar) takes the US dollar's prices on a walk into it (convert.ts `travel`, step `standIn`, at
  least C). The link makes no yearly rates (build-history.ts), joins no families and is no successor in a fixed
  year (lineage.ts), so the Spanish dollar keeps its silver after 1792 and the Mexican peso stays its heir. The
  cards' rate line keeps to the US dollar's own years (coverage-series.ts); US, Dominican and Liberian prices now
  reach back to 1720. 100 Continental dollars of 1779 are \$96.90 of 2020 (C).
- **2026-12-16, Claude Code:** the US prices before 1792, traced. Clio Infra gives its US series as "1721-2010
  (Reinhart)" (de Zwart's working paper, line 116). Its yearly changes are, to the decimal, those of _Historical
  Statistics of the United States, Colonial Times to 1970_ (1975), series Z 557, for 1721–1774: a wholesale index
  of Philadelphia, New York and Charleston (Philadelphia alone before 1732), from Ethel Hoover's statement for the
  BLS of 1959. From 1775 they are MeasuringWorth's consumer price index to within 0.1 a year, which is David and Solar's
  (1977): "For years before 1800, the series is a transformation of the Philadelphia wholesale price series"
  (HSUS Millennial Edition, chapter Cc essay). Z 557 itself is in paper in the war (1780: 10,544, 1850–59 = 100),
  but the series used rises only 1.8 times to 1778, when the Continental fell to a fifth, so it is in coin
  (inferred; the table notes that would say so are behind the Millennial Edition's login, and Bezanson 1951 is
  not on archive.org). Before 1775 the prices are in Pennsylvania (and other colonial) currency, not Spanish
  dollars: the dollar went from 6s 4d to about 7s 6d Pennsylvania between 1720 and 1745, then held, so an amount
  of the 1720s is inflated up to 15–20% too much, one from after 1735 by less than 10% (derived, from the app's
  own rates). Within tier C; no change made. Copies in the user's cache (`.cache/R-093/`).
- **2026-12-16, Claude Code:** pictures added (Notre Dame's 20 dollars of 1775, Baker Library's 1 dollar of 1776).
  The new-tenor notes: no series in Phillips or Bullock, only Quincy's "two dollars of it were given for one hard
  one" (November 1780). Monthly values wait for a price index of the Continental's own, as for R-092. **Still
  open:** the new emission's rates, for Deep Research.
- **Done 2026-12-16 (Claude Code, the user's choice):** US prices for 1700–1773 from McCusker (1992), Table A-2, which
  Clio Infra follows from 1774; see m0-data-sources.md.
- **2026-12-17, Claude Code** (commit `R-093: …`), the new emission, as the user decided: Bezanson (1951) couldn't be
  had, so the works around it were searched. Felt, _An Historical Account of Massachusetts Currency_ (1839), p. 196,
  has Massachusetts's scale for the new emission (1⅞ to one in specie from 27 February 1781, rising to 4 from 15
  June to 1 October). Added as `X-USN`, "New emission dollar", 1780–1781: at par in 1780 (D, Quincy's two for one
  in November in the note), 3.09 in 1781 (the scale's mean over its days, D: Felt calls it kinder than the
  market); a display-only link from `X-USC` at 40. See m0-data-sources.md. **Still open:** the new emission's market
  rates in Philadelphia (Bezanson; Founders Online's letters have scattered quotations), and monthly values.

- **2026-12-24, Claude Code** (commit `R-076, R-093, R-095, R-096, R-104: …`): the Continental has its own prices for 1775–1780, C: series Z 557 of _Historical
  Statistics of the United States_ (1975), p. 1196, an index of **wholesale** prices whose war years rest on Philadelphia alone (p. 1166). 78.0, 108.0, 329.6, 598.1, 2,969.1, 10,544.1
  (1850–59 = 100). 1781 (5,085.8) mixes two moneys and is left out. 1777, 1779 and 1780 show at D, as high-inflation years do (spec §6.4). Economy `US-CON`, not joined to later prices.
  The new emission of 1780: no Philadelphia quotation of the bills was found; Webster (1791, pp. 174, 179 and 183) gives a near check, Pennsylvania's own bills at 3 to one in coin on 2 May 1781 and 4 a week
  later, now in the note; the value for 1781 stays 3.09, D.
  **Blocked:** monthly values need a monthly price index, and the only one known is Bezanson, _Prices and Inflation during the American Revolution_ (1951). It is on archive.org on loan only
  (`pricesinflationd0000anne`, `pricesinflationd0000unse`), which the user would have to borrow. A search extract puts the index at pp. 332–44 and the exchange at pp. 60–67 (unverified).

**Closed 2026-12-25 by Claude Code** (commit `R-093, R-021: …`): the user supplied a copy of Bezanson (1951).

- **Monthly prices**, January 1775 to April 1781, C: the weighted average of fifteen commodities (Appendix Table 3, p. 344). Its yearly means are 1.131 to 1.133 times Z 557 in every year (derived), so the two are one index
  on different bases. Bezanson says it is in the paper money in use (p. 10), which had only been inferred.
- **Monthly rates**, January 1777 to May 1781, C: Pennsylvania's scale, which already gave the yearly points, per Spanish dollar (`MonthlySeries.hub`). The scale is the user's choice of 2026-12-15 and stays.
- **A check on the scale:** Bezanson's own market ratios (p. 65, from merchants' accounts) average 20.5 for 1779 and 65.3 for 1780, against 21.9 and 63.25. They also show a fall in 1776 (1.04 in December 1775, 1.50 in
  December 1776), where the app has par at D.
- **The new emission:** 4 to one "downwards" in Philadelphia on 5 May 1781 (Madison, p. 56) and 2.5 in August (p. 326). The table for Pennsylvania's paper (p. 345) averages 2.91 over eight months of 1781 (derived). The app's 3.09, D, stays.
- **Status:** `done`.

<a id="r-094"></a>

### R-094 · The assignat and the mandat territorial, 1790–1797

P3 · Suited to: Deep Research, then Codex · Origin: as R-092

The French franc (`X-FRR`) starts in 1795 and the livre tournois has no paper of the Revolution. The assignat
(in livres, then in francs) and the mandat territorial (1796–97) are missing.

- **Question:**
  1. Dates and units of each, and how they join the livre tournois and the franc (the law of 1795 making the
     franc worth 1 livre 3 deniers; the mandats exchanged for assignats at 30 to 1; the demonetization of 1797).
  2. Their value in specie by month: the official _tableaux de dépréciation_ (the law of 5 messidor an V and the
     departmental tables), and the Paris quotations of the louis d'or. Leads, all unverified: Harris, _The
     Assignats_ (1930); Sargent and Velde, "Macroeconomic Features of the French Revolution", _Journal of
     Political Economy_ 103 (1995), whose data may be public; White, "The French Revolution and the Politics of
     Government Finance" (1995).
  3. Prices in Paris over the same years, if any series exists beyond the depreciation tables.
- **Acceptance:** S1–S5; proposed catalog entries, lineage links and monthly or yearly values with tiers.
- **Researched 2026-12-16 by Claude Code; blocked on the user's decisions** (codes, 1790, whether the mandat is
  a currency). The Seine's official table under the law of 5 messidor an V, two public-domain printings read
  from the page images: 100 livres in assignats in coin by décade, January 1791 – June 1796, and in mandats by
  five days, March–July 1796 (248 rows). Yearly means, paper livres per livre of coin: 1.194, 1.651, 2.471,
  3.021, 46.09 and 290.2 (1796, to 8 June); mandats 10.02 (1796). Proposed C (D for 1796), valued in silver
  through the livre tournois's coin. [Report](investigations/R-094-assignats/REPORT.md) ·
  [Handoff](investigations/R-094-assignats/HANDOFF.md).
- **Done 2026-12-16 by Claude Code** (commit `R-094: …`), as the user decided: `X-FRA` (the assignat, 1790–1796) and
  `X-FRM` (the mandat territorial, 1796–1797) in `sources/seine.ts`, valued in silver through the coin livre's
  standard (wailly.ts): C for 1791–1795, D for 1790 (at par), 1796 and the mandat. The law's 30 to 1 (Harris, p. 227)
  is a display-only link: the table's own ratio in early Germinal an IV is about 89. No price index of their own:
  they convert through the livre in their year and on with French prices (`cti`), so `itc` and a route to the euro
  are not offered. Monthly values would need a French episode; not proposed.

<a id="r-095"></a>

### R-095 · Occupation and puppet currencies of the Second World War

P3 · Suited to: Deep Research, then Codex · Origin: as R-092

The catalog has the occupation złoty (`X-PLG`) and nothing like it elsewhere. Candidates, none in the catalog:

- **Asia:** the Japanese government-issued money of the Philippines, Malaya, Burma, the Netherlands Indies and
  Oceania (1942–45); the Manchukuo yuan (1932–45); the Federal Reserve Bank of China (north China, 1938–45) and
  the Central Reserve Bank of China (Nanjing, 1941–45); the Japanese military yen in China.
- **Europe:** the Slovak koruna (1939–45), the koruna of Bohemia and Moravia (1939–45), the Croatian kuna
  (1941–45), the Serbian dinar under occupation (1941–44), and any others found.
- **Question:** for each, its dates, its fixed rate (to the yen, the Reichsmark or the local money it replaced)
  and how it was exchanged at the end, and any price or black-market series that shows what it was worth. Leads,
  all unverified: Kratoska on Malaya under the Japanese; Hartendorp on the Philippines; Young, _China's Wartime
  Finance and Inflation_ (1965); the League of Nations' yearbooks for 1941–44; the Bundesbank's metadata for the
  European ones. Say for each whether it should be a currency or only a note on an existing one: Allied Military
  Currency and the Reichskreditkassen notes, issued at par with existing money, are probably notes.
- **Check first:** whether `X-MYD` (1939–52), `PHP`, `X-MMR`, `X-IDP` and the Chinese yuan already carry the
  occupation years, and what their rates show for 1942–45 (R-013 covers those gaps).
- **Acceptance:** S1–S5; a list ranked by the evidence available, and proposed entries for the best supported.

- **First pass 2026-12-16 by Claude Code; blocked on the user's decisions** (codes; whether to show official pegs;
  `X-MMR`'s wartime rate). Best supported: the koruna of Bohemia and Moravia (10 to the Reichsmark; the League of
  Nations, 1945) and the Slovak koruna (10, then 11.62 from 1 October 1940; Wikipedia), both at par with the
  Czechoslovak koruna at either end, proposed as pegs like the occupation złoty. The Japanese issues need price
  series not found online. [Report](investigations/R-095-occupation-currencies/REPORT.md) ·
  [Handoff](investigations/R-095-occupation-currencies/HANDOFF.md).
- **Integrated in part 2026-12-16 by Claude Code** (commit `R-095: …`), as the user decided: `X-CZB` (the
  Bohemian and Moravian koruna) and `X-SKS` (the Slovak koruna, 1939–1945), pegged to the Reichsmark in `FX_PEGS`
  at C (10; Slovakia 10, 10.407 for 1940, then 11.62, corrected to 11.62 throughout by R-125), with display-only links at par from `X-CSO` and to `X-CSR`.
  Their 1942–1944 rates are D, the Reichsmark's own. `X-MMR` has no rate for 1942–1944 (its peg to the rupee is
  split, and the gap is not filled as steady). Still open: the Japanese issues, the Croatian kuna and the Serbian
  dinar, which need price or market series.
- **2026-12-16, Claude Code:** the kuna has a source: Wikipedia ("Independent State of Croatia kuna") gives it
  from 26 July 1941, "the kuna replaced the Yugoslav dinar at par and was fixed to the Reichsmark with dual exchange
  rates, one fixed at 20 kuna = 1 RM", the other at year ends 25, 37.50, 40 and 80 (1941–1944) and 120 on 6 May
  1945; withdrawn June–July 1945 at 40 kuna to the new Yugoslav dinar. The League's _Money and Banking 1942/44_,
  p. 220: "The new unit, called kuna, is equivalent to the Yugoslav dinar." Integrated the same day, as the user
  decided: `X-HRN`, "Croatian kuna (1941–1945)", pegged at the official 20 to the Reichsmark in `FX_PEGS`, C, the
  other rate in the note; display-only links from `X-YUA` at par and to `X-YUF` at 40. The Serbian dinar of 1941–1944: Wikipedia ("Serbian dinar") says "pegged to the German
  reichsmark at a rate of 250 dinars = 1 reichsmark", which is doubtful (the same figure is the Yugoslav dinar's
  1937 tourist rate to the pound, and the kuna, also at par with the dinar, was 20); no other source found.
  Lemkin, _Axis Rule in Occupied Europe_ (1944), which reprints the occupation decrees, is lending-only on
  archive.org (401), so it was left. The Japanese issues: Wikipedia's articles give no rates. The League's _Money and
  Banking 1942/44_ (pp. 33, 223) has the Serbian National Bank (founded by the German Military Commander on 29 May
  1941; no balance sheet published) and its note circulation (an estimated 10,000 million dinars in June 1942,
  against some 6,300 million in April 1941), but no rate to the Reichsmark.
- **2026-12-16, Claude Code:** Lemkin, read in a copy the user borrowed on archive.org, settles the Serbian dinar.
  The German army's proclamation to occupied Yugoslavia, April 1941, section IX (p. 592): "The rate of exchange is
  100 dinars to 5 Reichsmarks"; his table of occupation rates (p. 52): "1 Reichsmark = 20.0 Yugoslav dinars" and
  "1 Reichsmark = 20.0 Croatian kuna". The Serbian National Bank: decree of 29 May 1941 (p. 600); "The new
  currency, called the Serbian dinar, was divided into 100 para" (p. 250). Wikipedia's 250 has no support.
  Integrated the same day, as the user decided: `X-RSO`, "Serbian dinar (1941–1944)", pegged at 20 to the
  Reichsmark in `FX_PEGS`, C; display-only links from `X-YUA` at par and to `X-YUF` at 20; Lemkin added to the
  kuna's note (still C); and display-only links for the dinar's other successors in 1941 (the lira at 30 to 100
  dinars, the pengő at 10 dinars, the Reichsmark at 0.05 in annexed Slovenia). Still open: the Japanese issues.
- **2026-12-16, Claude Code:** the League of Nations' _Statistical Year-Book 1941/42_, p. 186 (Table 93's "currency
  equivalents fixed", read from the page image) gives the occupation rates too: the Yugoslav dinar at RM 0.05 ("in
  Serbia, the old parity remains in force"), 1.60 leva in the Bulgarian part (Lemkin's unknown), and for China
  "Manchuria yuan = Yen 1" (IX.35), "Tientsin yuan = Yen 1" (III.38), "Nanking yuan = Yen 0.25 = Chungking yuan
  1" (XII.41). Integrated as the user decided: `X-RSO`'s peg cited to it and raised to B; a display-only link
  `X-YUA` → `BGO` at 1.60 leva; `X-CNM` (Manchukuo yuan), `X-CNF` (Federal Reserve Bank of China) and `X-CNN`
  (Central Reserve Bank) pegged to the yen (B, B, C), with values to 1941 (the yen has none for 1942–1945), and
  `X-CNU` → `X-CNN` at par, display-only. Still open: the Japanese issues of South-East Asia and Oceania, the
  Mengjiang Bank, and the yuans after 1941.
- **2026-12-16, Claude Code:** the League's _Statistical Year-Book 1942/44_, p. 202, extends that table: "Meng
  Chiang Yuan = Yen 1" (X.38), added as `X-CNJ` (B), as the user decided; the Nanking yuan's later rates (0.20 and
  0.18 military yen, 1942) in `X-CNN`'s note; and the new Yugoslav dinar of April 1945 at 20 "Neditch" dinars and
  40 kunas, now the cite for those two links (the user's choice). It also gives South-East Asia's money against
  the military yen (Hong Kong dollar 0.50 then 0.25; Netherlands Indies gulden and Straits dollar 1; piastre
  0.976; baht 1.2525, 1.557, 1), but the yen has no value from July 1941 (p. 209), so none of it can be shown in
  dollars. Still open: a value for the yen in 1942–1945 (the key to every Japanese issue), and price series for
  the occupied territories. The League's _Money and Banking 1942/44_, Table I (p. 21), has the yen at 27.8% of its
  1929 gold parity to December 1940 and nothing after. Wikipedia ("Japanese yen") says why: "No true exchange
  rate existed for the yen between 7 December 1941 and 25 April 1949"; after the surrender the occupation set "an
  official conversion rate of ¥15/US$". So the gap is real, not missing data: the Japanese issues of 1942–1945 can
  be valued only through prices (Japan's, or the occupied territories' own), which is a question for Deep
  Research.
- **2026-12-16, Claude Code (research subagent, then integration):** prices for the occupied territories. Notes and
  transcriptions in `.cache/R-095/agent/NOTES.txt` (gitignored). Japan and the Philippines already have wartime
  prices from Clio Infra; Manchukuo has the League's cost of living for Hsinking (1942/44, Table 95, p. 197) to
  July 1944, and Saigon's runs through the war (same table); Malaya, Burma, the Netherlands Indies and occupied
  China have leads only (Bank of Japan, _Nihon Kin'yūshi Shiryō, Shōwa-hen_ vol. 30, pp. 384–385, restricted to
  users in Japan; Huff and Majima, Oxford discussion paper 109, give only each territory's total rise).
  Integrated, as the user decided: the Japanese military peso of the Philippines (`X-PHJ`, 1942–1945), an economy
  of its own (`PH-OCC`) like the Confederacy's, with the _Bulletin of Philippine Statistics_ (September 1945),
  Table A, p. 9, Manila's cost of living by month in the notes (B; read from the page image and checked against
  its purchasing-power column), and the Ballantyne scale of the notes' value in pesos by month (Gibbs, _American
  Chamber of Commerce Journal_, October 1949, p. 431; C), times the peso's par of two to the dollar; an episode
  from 1942 to 1945. Dead end: Hong Kong's Debtor and Creditor (Occupation Period) Ordinance (No. 24 of 1948),
  whose schedule values the military yen, isn't at HKU's Historical Laws of Hong Kong (404). Still open: the
  Japanese issues of Malaya, Burma, the Netherlands Indies and Oceania, and the yuans after 1941; Kratoska, _The
  Japanese Occupation of Malaya_ (archive.org loan, read for the user): Table 6.5, pp. 202–203, Singapore's cost of
  living by month, December 1941 = 100, from July 1942 to May 1945 ("Sliding Scale of Values of the Japanese Dollar
  Throughout the Period of Occupation", CO852/726/3), and Table 11.8, p. 332, the legal sliding scales valuing
  Malayan $100 in occupation currency (draft, first and second revised: 100 to 2,000 by January 1945 in the
  second); integrated as `X-MYJ` (below). Hartendorp, _The Japanese Occupation of the Philippines_ (loan): the volume ends in
  mid-1943, no price index; p. 205 uses the Ballantyne scale (120 to 1 in January 1945). A question it raised is
  R-101.
- **2026-12-16, Claude Code (the user's decision):** the occupation dollar of Malaya, Singapore and British Borneo
  (`X-MYJ`, 1942–1945), an economy of its own (`MY-OCC`), from Kratoska (1997), both tables read again from the
  page images for the user: Singapore's weighted cost of living by month (Table 6.5; B for 1943–1944, C for January
  to May 1945, D for 1942's two months) and the second revised sliding scale of Table 11.8 (C where printed; the
  months between filled log-linearly, D), through the Malayan dollar's 60 to 7 pounds and sterling's $4.03. The
  book doesn't say outright which scale was enacted: the second is "the result" of the committees' reconsideration
  (p. 331), and the bill was approved at the end of 1948 (Federation) and early in 1949 (Singapore). The full
  monthly scale is in the bill as passed (Federation of Malaya no. 42 of 1948; Singapore no. 5 of 1949): a lead.
- **2026-12-17, Claude Code** (commit `R-095: …`), as the user decided, from works that cite the sources that
  couldn't be had:
  - Hong Kong's Debtor and Creditor (Occupation Period) Ordinance is in the 1950 revised edition, Cap. 250, at HKU's
    Historical Laws of Hong Kong Online (read for the user through their browser; the site doesn't answer
    scripts). Its schedule values 1,000 military yen month by month, HK$800 in 1942 to 4 in August 1945. Added as
    `X-HKJ`, "Japanese military yen", in Hong Kong's economy, with yearly rates through the Hong Kong dollar's 16
    to the pound (C for 1942–1943, D after); no prices, so it converts in its own years only. A display-only link
    from `HKD` at the official 2 to the yen.
  - Wong, _Financial History Review_ 32 (1) (2025), Table 6 (open access, CC BY 4.0): Beijing's and Shanghai's
    wholesale prices by month, August 1941 – August 1945. `X-CNF` and `X-CNN` now have economies of their own
    (`CN-NC`, `CN-CC`) with these prices (C; D for 1941 and 1945), so a yuan of 1944 converts back to 1941's rate.
    Shanghai's 1945 is on an unstated base and left out.
  - Takagi (AGI working paper 2025-10), Table 1: Tianjin's and Shanghai's yearly inflation, 1938–1943, not used (see
    m0-data-sources.md).
  - Still open: Burma, the Netherlands Indies and Oceania; `X-CNF`'s prices for 1938–1940; the yuans' rates after
    1941 (the yen has none).
  - Later the same day: Hong Kong's schedule checked by Claude Code against the page image (a copy the user saved).
    Huff, _World War II and Southeast Asia_ (Cambridge, 2020; the user's copy): Burma's real value of currency
    (Figure 3.3, p. 102) is a chart only, from Rangoon's prices in the Bank of Japan's _Nihon kin'yū-shi shiryō_,
    p. 385 (appendix to chapter 3, p. 423), the volume restricted to users in Japan. Malaya's line uses the same
    volume's Singapore wholesale prices to December 1944, which Huff says rose "substantially" faster than the
    British cost of living the app uses. Burma stays open on that volume.
  - Later still: the Bank of Japan's _Senjichū kin'yū tōkei yōran_ (1947), public domain at the National Diet
    Library, Table 57, p. 161: price indices, December 1941 = 100, quarterly to August 1945, for six South-East
    Asian cities. Rangoon's (March 1943 – August 1945) is clear and agrees with Huff's chart; Batavia's and Medan's
    have digits that can't be read for sure. See the
    [report](investigations/R-095-occupation-currencies/REPORT.md). Burma's occupation rupee added on the user's
    decision: `X-MMJ`, below. The Netherlands Indies stay open on the doubtful digits.
  - **Also integrated (2026-12-17, Claude Code):** the same volume's Table 56 gives Beijing's prices from August
    1939, so `CN-NC` now runs 1939–1944. Its notes say the Chinese figures for 1945 are gold prices (Tianjin's gold
    quotations for Beijing from February, gold bullion for Shanghai), so North China's 1945, taken from Wong earlier
    the same day, was removed. The table also has Hsinking (Manchukuo), July 1937 – November 1944, June 1937 =
    100: integrated on the user's decision as `X-CNM`'s own economy, `CN-MC`, 1937–1944.
  - **Integrated (2026-12-17, Claude Code):** `X-MMJ`, the Japanese occupation rupee of Burma, 1942–1945, an economy
    of its own (`MM-OCC`): Rangoon's prices from Table 57, months between filled log-linearly (C for 1943–1944, D
    for 1942, filled from December 1941, and 1945); 1942 at par with the Burmese rupee at 1s 6d (C), from Huff
    (2020, p. 88) and Wikipedia. Golden test pins the par and 1943's mean.
- **2026-12-17, Claude Code (R-079):** what the yuans became, found while writing their histories. Wikipedia
  ("History of Chinese currency") says the Manchukuo yuan "was replaced by the Northeastern Provinces Yuan issued by
  the Central Bank of China", which the catalog doesn't have, and ("Manchukuo yuan") that "approximately 12 billion
  yuan of Central Bank of Manchukou notes were redeemed by the Tung Pei Bank" in 1948; no rate for either. The
  Mengjiang yuan's successor is not found. Both pages leave "what it became" empty until a currency and a rate are
  found (the user's decision: an ending is only for a currency nothing replaced).
- **2026-12-17, Claude Code:** `X-UAO`, the karbovanets of the Reichskommissariat Ukraine (July 1942 – 1944), at 10
  to the Reichsmark: the League's 1941/42 yearbook gives the occupied Soviet Union's rouble at 0.10 Reichsmark and
  the karbovanets at par with it (pp. 186–187). See m0-data-sources.md. The Netherlands Indies stay open: Huff's
  Table 3.5 (seigniorage in real terms) implies yearly deflators (7.0, 15.6, 32.0 for 1943–1945) that fit no
  reading of Batavia's quarterly figures, so it doesn't settle the doubtful digits.

- **2026-12-24, Claude Code** (commit `R-076, R-093, R-095, R-096, R-104: …`): the Netherlands Indies. Economy `ID-OCC`, Batavia's prices from the Bank of Japan's Table 57, December
  1941 = 100: 123.4, 179.1, 768.9 and 2,189.6 for 1942–45, all D. Doubtful digits move a year by 1 to 14%. `X-IDJ` 1942 at 1.87042 to the dollar, the guilder's rate of 1940 at par (Huff, p. 88), D. Huff's
  deflators (Table 3.5: 7.0, 15.6, 32.0 for 1943–45) don't match the yearly means of 1.8, 7.7 and 21.9; the last two fit December 1944 and August 1945; 7.0 is unexplained.
  Searched without result: a rate or price for Oceania's occupation pound (`X-XOP`; the Australian archives' war-claims files are unread); the Mengjiang yuan's successor and the
  Manchukuo yuan's redemption; North China's prices from January 1938 to July 1939 (Takagi's are Tianjin's, not joined); the yuans' rates after 1941, when the yen had none. Closed on that record.

- **2026-12-25, Claude Code:** `X-XOP` now has a rate for 1942, par with the Australian pound (C), from Schuler's Australian tables; see m0-data-sources.md. Still without a source: what the notes bought, their value after 1942, and any redemption.
  Guam, Palau, Micronesia and the Northern Marianas are off its list, as they used the yen (the user's decision).

<a id="r-096"></a>

### R-096 · Russia and Ukraine, 1917–1924: the money between the empire and the chervonets

P3 · Suited to: Deep Research, then Codex · Origin: as R-092

The imperial ruble (`X-RUE`) ends in 1922 and the Soviet rouble (`X-SUB`) starts in 1924. Missing between and
around them: the Provisional Government's "kerenki", the Soviet _sovznaki_ of 1919–24 and their redenominations
(1922: 10,000 to 1; 1923: 100 to 1), the chervonets (1922–), the Ukrainian karbovanets and hryvnia of 1917–20, and
the White governments' notes.

- **Question:** dates, units and conversion ratios for each, which ones need a catalog entry and which a
  lineage link, and price and exchange-rate series (leads, unverified: Katzenellenbaum, _Russian Currency and
  Banking 1914–1924_, 1925; Sargent's 1982 tables may cover Russia; Gosplan's indices).
- **Acceptance:** S1–S5; proposed entries and lineage links, with values and tiers.

- **Researched 2026-12-16 by Claude Code (Russia only); blocked on the user's decisions** (market or
  purchasing-power rates for 1918–21, the redenominations, the chervonets). Three sources read from the page
  images: Yurovsky (1925), Arnold (1937) and the League of Nations' memorandum (1926). Proposed yearly rates for the
  paper rouble, old roubles per dollar: 27.2, 610, 5,554 (1918–20, C), 71,800 and 6.71 million (1921–22, D), 794
  million (1923, C); they agree with the 1924 reform's 5 × 10¹⁰. Ukraine and the White governments not started.
  [Report](investigations/R-096-russia-1917-1924/REPORT.md) ·
  [Handoff](investigations/R-096-russia-1917-1924/HANDOFF.md).
- **Integrated for Russia 2026-12-16 by Claude Code** (commit `R-096: …`), as the user decided: the gold black-market
  rate for 1918–1921 (`sources/soviet.ts`); `X-RUE` carried to 1924 with the yearly rates above (Clio Infra
  excluded to 1924); the roubles of 1922 (`X-SUA`, 10,000 old) and 1923 (`X-SUC`, 100 of 1922) and the chervonets
  (`X-SUD`, 1922–1924: $4.76 in 1923, B) as currencies, with converting links to the Soviet rouble of 1924 (50,000
  and 0.1). The old one-step link (5 × 10¹⁰) stays display-only. The user made the short roubles conditional on
  monthly data; the sources have it for most of their span, and showing it is [R-098](#r-098) (done). Still open here:
  Ukraine and the White governments. Arnold (1937) names their issuers (p. 75: "Denikin, Wrangel, Kolchak, and
  others"; p. 76: "Northern Russia, Siberia, the Far East, the Ukraine, the Caucasian Republics") but gives no rates,
  nor does Yurovsky (1925). Lead (unverified): Pogrebetsky, _Denezhnoe Obraschenie i Denezhnye Znaki Dalnego
  Vostoka za 1914–1924 gg._ (Harbin, 1924), in Arnold's bibliography; Russian-language, for Deep Research.
- **2026-12-17, Claude Code:** Pogrebetsky is free on archive.org and was read from the page images: monthly rates
  of the yen in Kolchak's Siberian notes, April 1919 – June 1920 (Harbin and Vladivostok, pp. 30 and 124), and in
  the credit rouble at Vladivostok, 1916–1918 (p. 22). Enough to value a Siberian rouble through the yen; not
  integrated, waiting on the user's decision. [Report](investigations/R-096-russia-1917-1924/REPORT.md).
- **2026-12-17, Claude Code** (commit `R-096: …`), as the user decided: `X-RUS`, "Siberian rouble", 1919–1920, valued
  through the yen by Vladivostok's monthly means (D), an economy of its own with no prices. See
  m0-data-sources.md. Still open here: Ukraine, the other White governments, and the Primorye notes of 1920–1922.

- **2026-12-24, Claude Code** (commit `R-076, R-093, R-095, R-096, R-104: …`): the other moneys of 1918–1923 (`sources/civil-war-roubles.ts`), each in its own years only, without prices.
  Ukraine's karbovanets (`X-UAN`): 1918 at 1⅓ marks, C; 1919 at 65 to the gold rouble, E, though Vienna (about 68 to the pound, March) and Odesa (10–12 to the dollar, autumn) put it higher; 1920 empty,
  the one figure, 5 to the Polish mark, being official. North Russia (`X-RUN`): 40 to the pound, 1918–19, B. South Russia (`X-RUV`): about 700 to the pound in 1919 and 26,400 in 1920 (5,000–100,000), E.
  Primorye (`X-RUP`): 78.26 to the yen, June to September 1920, D (2026-12-28: 430 to the gold rouble, June to October, and by month). The Caucasus (`X-XTR`) 1919: 400 to the pound, D. Georgia (`X-GEA`, 1919–1923): 1,150 to the pound in 1920, D; its end is from Wikipedia, "Georgian maneti".
- **2026-12-25, Claude Code** (commit `R-096: …`): Chita's rouble (`X-RUC`, 1920) and the Far Eastern Republic's (`X-RUF`, 1920–21), by month, from Pogrebetsky's page images
  ([every quotation](investigations/R-096-russia-1917-1924/data/far-east-roubles-1920-1921.csv); `sources/far-east-roubles.ts`). To the gold rouble: Chita 375 in April 1920 to 39,444 in August (13,951 for the year);
  the republic 1,409 in October 1920 (Blagoveshchensk, through the Chinese silver dollar), then 16,442 in January 1921 to 116,667 in June and 100,000 in August (59,925 for the year). Years E, months D (October 1920
  and August 1921 E). The months show without a price index ([m0](m0-data-sources.md#chita-the-far-eastern-republic-and-biafra-2026-12-25-r-096-r-097)). Dates: the republic's notes from the exchange of 1 July 1920 (100 Siberian to 1),
  equal to Soviet notes from 4 September; coin lawful again on 16 May 1921; the notes worthless by the start of 1922. Remains: no quotation found for July–September or November–December 1920, nor for Chita in February–March. Unread leads: Petin on the republic's issues of 1920 (Новейшая история России, 2012, at CEEOL); Harbin's exchange bulletins; _Commerce Reports_. Web searches of 2026-12-25 found no other rate.
- **Still left out:** No rate found for Armenia's or Azerbaijan's. Unread: Martos (1972), Hnatyshak (1973), FRUS 1919 Russia on the south. Lead: Tiflis, 1923, the dollar at 820,000
  Transcaucasian roubles on 31 March and 1,350,000 on 17 April.

<a id="r-097"></a>

### R-097 · Colonial currencies and predecessors still missing

P3 · Suited to: Codex, then Claude Code · Origin: R-024's sweep of currencies with no predecessor (2026-12-16)

Colonial currencies the catalogue lacks, most of which would also give an existing currency its predecessor (leads,
unverified, mostly English Wikipedia): the Curaçao guilder (before the Netherlands Antillean guilder); the Danish
West Indian daler and franc; the Ceylon and Cape rixdollars (with silver weights); the Puerto Rican peso (into the US
dollar, 1900) and the Philippine peso fuerte (before the peso of 1903); the Madras pagoda and fanam; French India's
rupee; the French Antilles' and Guiana's colonial livres and francs; British Guiana's guilder and dollar; the
Trinidad dollar before 1964; the Seychellois rupee before 1914; the Sarawak and Hawaiian dollars; the German East
African rupie and German New Guinea mark; the Italian Somaliland rupia and somalo; the Eritrean tallero; the Gold
Coast's money before 1912; the Azorean real.

Predecessors still missing in the catalogue: the Swiss franc (1799; the Helvetic franc from the Bernese livre), the
Neapolitan ducat, the Prussian thaler, the Norwegian speciedaler (from the Danish–Norwegian rigsdaler), the Irish
pound of 1701, the Serbian dinar, the Bulgarian lev, the Brazilian real (1747), the Canadian pound, the Costa Rican and
Uruguayan pesos, the Venezuelan bolívar (from the venezolano, 5 to 1), the Netherlands Indies guilder, the Saudi
riyal, the Albanian gold franc, the New Hebrides franc, the Netherlands Antillean guilder, the Hong Kong dollar, the
Philippine peso of 1903; and, waiting on a rate, the Romanian leu of 1867, the Estonian mark, the Lebanese–Syrian
pound (from the Egyptian pound), the Mozambican real (English Wikipedia no longer has its article) and the
Mongolian dollar (1921–1925, not in the catalogue).

Integrated 2026-12-16 (Claude Code), from English Wikipedia, each with its stated peg: the Danish West Indian daler
(1849–1934; 1.0363 to the US dollar from 1904), the Hawaiian dollar (1847–98, at par with the US dollar), the German
East African rupie (1890–1920; the Indian rupee to 1903, then 15 to 20 marks), the Sarawak dollar (1858–1953, at par
with the Straits and Malayan dollars from 1898), the Eritrean tallero (1890–1921, 5 lire), the Italian Somaliland rupia
(1909–25, the Indian rupee), the somalo (1950–62, the East African shilling) and the venezolano (1872–79, 5 bolívares;
valued through the franc, C). Years before a stated peg have no value. Still open: the Curaçao guilder, the Danish
West Indies before 1849, Puerto Rico's pesos (the rate into the dollar in 1900), the Philippine peso fuerte, the
rixdollars, pagodas and fanams, French India, the French Antilles, British Guiana, the Seychelles before 1914,
German New Guinea, the Gold Coast and the Azores.

Also 2026-12-16: the British Guiana dollar (1839–1948, 4s 2d), the rupia's link to the Italian lira (8 to 1, 1925) and
the Dutch guilder's to the Antillean guilder (1940, display only). Leads read and left: the Danish West Indian
rigsdaler (to 1849) was "equal to 4/5 Danish rigsdaler", without saying which; the Martinique and Guadeloupe francs
circulated beside the French franc, with no rate stated; the French Indian rupee was equal to the Indian rupee, with
no dates; the Madras pagoda (42 fanams, 3½ rupees for the star pagoda) has no dates; the Ceylon rixdollar has only
its 1825 rate (1s 6d). English Wikipedia has no article on the French Guiana franc or German New Guinea's mark.
2026-12-17: the Danish West Indian rigsdaler (`X-VIR`, 1766–1849, 96 skilling) added, from Danish Wikipedia's "4⁄5 af
dansk rigsdaler brugt i kongeriget Danmark på samme tidspunkt": the courant's rates ×1.25 for 1766–1807 and the
rigsbankdaler's for 1819–1848, D (which rigsdaler is meant is not certain: the courant was itself 4/5 of the specie).
Its link to the daler in 1849 is display only, at the app's 2.3 (D). The German New Guinean mark (`X-PGM`, 1884–1915)
added at par with the German mark (B, English Wikipedia, "New Guinean mark"), linked display only from the German
mark and to the Australian pound (1915, the gold par of 20.43, D). The Azorean real stays out: its article gives its end
(1931, at 25% below the escudo) but no start. English Wikipedia has no Curaçao guilder, Cape rixdollar, Madras pagoda or
Gold Coast pound article (checked 2026-12-17). The Cape rix-dollar (`X-ZAR`, 1782–1841) and the Ceylon rix-dollar
(`X-LKR`, 1785–1828) added from Chalmers (1893), chs. XXII and XXXV: the Cape's paper at its 4s par to 1796, 20–30% below
it to 1805, then Chalmers's five-year sterling values (3s 6d, 2s 6d, 1s 10d, 1s 6d), fixed at 1s 6d from 1825; Ceylon at the
fixed exchange of 9⅜ to the pound (1801–1805), 1s 9d (1812), 1s 1⅓d (end of 1813, read from the page image), about 15 to
the pound in 1825, then 1s 6d. Both linked to sterling in 1825 at 13⅓; Ceylon's to the Company's rupee in 1836 is display
only (1⅓, derived). The Cape's sub-units (8 skillings, 48 stivers) are checked against Chalmers p. 230: since
2026-12-17 an older currency's sub-units are checked against its own source where it has no article. Ceylon before 1801 (the Dutch rix-dollar of account, 60 then 48 stuivers) has no sterling rate.
The Madras pagoda (`X-INH`, 42 fanams) from 1661, when, by the Madras Public Records, bullion "were coined into pagodas in
the Fort mint" (Thurston 1890, p. 14; Thurston could find no date for the star type itself), to 7 January 1818, when the
rupee replaced it at 350 to 100 pagodas (Chalmers p. 338; linked to the Mughal rupee, the catalogue's rupee then). Valued
1806–1817 by its legal 42.048 grains of fine gold (Chalmers pp. 342–343), B; earlier years have no stated content.
British Guiana's guilder (`X-GYG`, "Demerara and Berbice guilder", 1796–1839; 4 bits, 20 stivers), from Chalmers ch. IX
(pp. 126–135): guilders to the pound at the 18th-century par of 12 (D, to 1807), 15 (1808, D), 12 (Berbice, 1816),
14 (1825), 14¼ (1826–27, D), 14⅓–14¾ (1829), 15 (1831), 18 (1833), 13 (1834, D), 14½ (1838–39), C unless marked;
fractions read from the page images. Linked to the British Guiana dollar in 1839 at 3 guilders (B).
The Trinidad and Tobago dollar of 1935–1949 (`X-TTD`), the government's money of account from 1935 at 4s 2d (English
Wikipedia), pegged to sterling at 4.80 (B) and linked to the British West Indies dollar in 1949 at par (derived). Before
1935 Trinidad's accounts were in sterling; Chalmers ch. VIII (its currency pound, the dollar at 9s) is not yet used.
The French Indian rupee (`X-INF`, 1815–1954; 8 fanons, 24 doudous, 160 cash): equal to the Indian rupee (English
Wikipedia), pegged at par from 1835 (B); its reform of 1815 and end in November 1954 from French Wikipedia. The Company's
earlier rupee and fanon (from 1736) have no stated value. The Curaçao guilder needs no entry: Dutch Wikipedia ("De
Nederlandse gulden werd ingevoerd op de Nederlandse Antillen in 1828") makes the Antilles' money the Dutch guilder from
1828, already linked to the Antillean guilder. Martinique's and Guadeloupe's francs (1816–1975, French Wikipedia) were
of the French franc's weight, with a separate exchange: Guadeloupe's livre traded "autour de 1,85 franc" after 1816 and
the cut dollar's last rate in 1858 was 4.85 francs; no series, so not added.
The Spanish-Filipino peso (`X-PHF`, 1857–1903; 100 céntimos, 160 cuartos), from English Wikipedia: the Mexican peso's
24.44 g of silver (derived) for 1857–1876, under the bimetallic standard (or 1/16 of the gold onza), and 1898–1903, C; the "fictitious gold
standard" of 1877–1897 has no stated value. Its display link to the Philippine peso of 1903 replaces the Mexican peso's.
The Gold Coast ackie of gold dust (`X-GHA`, 1817–1889; 6 takus; the ounce of 16 ackies, benda of 2 ounces and periquin
of 2½ as multiples), added at the user's request (2026-12-17) from Chalmers ch. XVII: 1/16 of an ounce of gold dust,
which "passed current" at £3 12s (4s 6d the ackie), C, 1821–1879; legal tender at that rate under the Ordinance No. 2 of
1880 (read from the page image), B, to its demonetisation on 12 April 1889 (display link to sterling). Before 1821, when
Chalmers says the coast's currency cannot be traced, Bowditch's £4 the ounce (Mission to Ashanti, 1819, as Chalmers
quotes it), D.
Predecessors still missing after the 2026-12-17 check, each with what its cached English article gives: the Netherlands
Indies guilder (1817; the British Java rupee was worth 30 stuivers, and the Indies government issued credit paper in
guilders from 1815, but no rate between them is stated); the New Hebrides franc (1941; "Until World War II, the New
Hebrides used the French franc and the British and Australian pounds", no rate for the Free French notes); the
Uruguayan peso of 1862, the Albanian gold franc (1926) and the Mozambican real (1801), whose articles say nothing of what
came before; and the Neapolitan ducat, whose start (1734) is a change of dynasty, not of money.
Predecessors, display only: sterling to the Irish pound (12/13, 1701, B), the Spanish dollar to the Canadian pound (4,
the Halifax rating, C), the Egyptian pound to the Lebanese–Syrian (the app's 1920 rate, D), and the papiermark (2) and
imperial ruble (1.5) to the Latvian ruble (1919, B). Not linked: the Estonian mark, "initially equivalent to the German
ostmark", since the ostmark is not in the catalogue and Latvia rated it at two papiermarks; the Netherlands Indies
guilder, the Prussian thaler, the Neapolitan ducat, the Bulgarian lev, the Serbian dinar, the Uruguayan peso, the
Swiss franc and the Hong Kong dollar, whose articles state no rate from what they replaced.

Puerto Rico and the Philippines (2026-12-16): the Puerto Rican peso (1812–1900; Spanish Wikipedia), valued at five
pesetas from 1884 (C) and at 60 US cents in 1900, the rate of the Act of 12 April 1900, § 11 (31 Stat. 80), as the US
Code's note gives it (A; a collectors' forum says 63 cents, not used). Nothing before 1884. The Mexican peso links to the
Philippine peso of 1903 (display only, the app's rates, D), the Spanish-Filipino peso having been on its standard.

- **Question:** for each, its dates, units, the rate at the changeover, and a source that gives them.
- **Acceptance:** S1–S5; proposed entries and lineage links, with values and tiers.
- **Done 2026-12-17, Claude Code**, as the user decided: the currencies and links above (commits `R-097: …`, the last
  8773592). What needs a source not yet found moved to [R-104](#r-104).

<a id="r-104"></a>

### R-104 · Colonial gaps left by R-097: start dates, changeover rates, early values

P3 · Suited to: Codex, Deep Research · Origin: [R-097](#r-097) (2026-12-17)

What R-097 could not settle from English, Dutch, French, Spanish or Danish Wikipedia, Chalmers (1893), Thurston (1890)
or McCusker (1978). Each item says what is known; see R-097 for the sources read.

1. **Azorean real (`X-PTI`):** done 2026-12-18, 1750–1931. Açoriano Oriental's interview (6 May 2023) with the author of
   _Nova História da Moeda Insulana 1750–1932_ (2023) gives the first coins, 1750, the weaker coins "com mais vigor a
   partir 1794", and 240 réis of the mainland as 300 in the islands: 1.25 to the Portuguese real from 1794 (C), 1,250 to
   the escudo to the decree of 2 June 1931 (archived Portuguese Wikipedia). 1750–1793 has no value. The book itself, and
   the premium by year, are unread.
2. **Puerto Rican peso (`X-PRP`):** done 2026-12-18 for 1821–1857, the cut coin (macuquina), from Navarro Zayas (2013,
   open PDF; pages read as images): 12½% lost on the exchange in 1821, the premium at 25% in April 1823, 6½% in about
   1828, 12½% in 1831, and the decree of 5 May 1857's 12½%. Eight ninths of the Spanish dollar's silver, C (the decree's
   discount, if off the face, is 7⁄8: the low figure). 1812–1820 and 1858–1883 stay at the dollar's silver, D.
   Since 2026-12-17, 1890–1895 at Kemmerer's yearly averages of the
   exchange on New York (Modern Currency Reforms, 1916, Appendix A, pp. 235–236, read from the page images: 82.3, 82.5,
   78.8, 73.1, 65.8 and 61.1 US cents), B, replacing the five-peseta par for those years; his source for 1878 (Úbeda y
   Delgado, Isla de Puerto Rico, pp. 90–91) is a lead for the earlier years.
3. **Martinique's and Guadeloupe's francs (`X-MQF`, `X-GPF`):** added 2026-12-18, 1826–1944, from papers the user
   downloaded (Érudit refuses automated readers). Guadeloupe: the bank's premium on 90-day bills on Paris, from its
   council's minutes (Schnakenbourg 1991 and 1995), averaged by days: 1884–86, 1889 and 1891–1904, B (C for 1886, 1893,
   1896 and 1897, when bills outside the bank cost more: 17–18% from September 1896, up to 35% late in 1897); 3% for
   1905–09 and 2% for 1910, C (1908–10 corrected below). It peaked at 30% from 30 March 1897. Martinique: single dates, C: 2% in 1853, 7% in
   April 1855, 15% in 1859 (Basiège 1860; an earlier note here wrongly put the 15% in 1853–1856) and 8–10% early in 1897
   (Schnakenbourg 1995, p. 22). Both are taken at par for 1826–52, C. They end on 1 July 1944, when the Caisse centrale
   took over the notes and moved money to France free of charge (Buffon 2002, pp. 59 and 62). Extended later on
   2026-12-18 from Buffon's book (1979, the user's copy, pp. 170–171, 284, 290), Ceccaldi's official table of 1911 for
   1894/95–1909/10 in Mingot (1912, p. 171; it gives Réunion too) and Vally (1924, pp. 56 and 63: at or near par in the war,
   never above 3% after it). Guadeloupe's 2% for 1910 was wrong: the bank dropped its premium on 20 January 1910 (Mingot
   p. 113). Légier (1905, p. 32) also says that only Guadeloupe then had an exchange to speak of. Still without a value:
   Guadeloupe 1855–57, 1861–82 and 1938–43; Martinique 1854, 1856–57 and 1861–81. Of the
   surveillance commission's yearly reports, the user downloaded 1893–94 and 1904–05 (the rest are below): Martinique 3% in 1893–94 and 1.5% cut to 0.25% on 22 March 1905. The convention of 12 November
   1926 was meant to end the exchange risk; no rate set by it was found. Réunion's franc
   (`X-REF`, 1839–1974) added 2026-12-18: the premium from Ceccaldi's table and the 1893–94 report, single dates from Renaud
   (1899, pp. 118 and 206), the CFA franc's rates from 1946 (Liganda). Without a value: 1853, 1856–77, 1879 and 1938–43.
   Added later on 2026-12-18 for all three: Denizet (1899, pp. 169–181), the Notices coloniales of 1885 and Fuma (1998).
   **The commission's reports read 2026-12-18** for 1883–1937, in the user's browser, in Gallica's text of the scans
   (`scripts/data/island-premiums.ts`, with each volume's ark). They replace the estimates for 1883–1924 and give 1925–37: the
   premium stayed within about 2% of par from 1910. "1908" (bpt6k1424695g) holds 1908–09 to 1920–21 without 1911–12 and 1913–14,
   "1921" (bpt6k1424696w) 1921–22 to 1936–37 without 1930–31. The volumes for 1873–74, 1875–76, 1876–79, 1880–81 and 1882–83 state no rate.
   The figures the text garbles were read on the page images on 2026-12-19: Martinique's for 1890–93, 1901–02 (2½ then 1½%, where
   Ceccaldi has 2 and 1½) and 1914–15, Réunion's for 1885–86 and 1892–93, which are printed without dates. The other figures after 1910 rest on the text alone, and no other
   source read repeats them. For Réunion the reports give 7¼–10¼% in 1903–04 and 13–17¾% in 1905–06, Ceccaldi's table 7¼–18 and 15–20¾%: the
   reports are used. **1938–43, searched 2026-12-19** on Gallica in the user's browser: the last report found is 1936–37's (Journal officiel,
   13 August 1939, annexes pp. 1053–1060); none for 1937–38 or later, nor any rate in Le Pour et le Contre (27 November 1938 opened; others by extract only).
   Martinique now has the governor's charge on money orders to France (Journal officiel de la Martinique, read 2026-12-19 and -20):
   2% from 28 February 1936 and 1% from 12 May 1937 (15 May 1937, p. 336), the bank's own changes within a day; 0.75% from 30 June 1938
   and 0.5% from 1 April 1941 (29 March 1941, p. 372), still the last order when the charge was ended from 10 November 1945
   (8 November 1945, p. 885), all C. The two issues of 1942 naming money orders set postal fees only. Gallica holds no gazette of
   Guadeloupe (its Journal officiel only for 1882, 1896, 1902–05 and 1936) or of Réunion (to 1909) for 1937–44. Le Pour et le Contre
   (27 November 1938) gives the banks' dividends, no rate. The chapter on the Banque de la Guadeloupe, 1900–1945 (Presses du
   Septentrion, open) gives none either. Leads for Guadeloupe and Réunion 1938–43: their archives (AD 971, Archives de La Réunion), the
   Banque de France's historical archives. Read without result: Laporte (1908), Zay (1892), the Comité de
   l'Amérique française's paper on the banks, the Banque de la Guadeloupe's report on its privilege. It has no symbol or picture yet.
4. **Changeover rates, from what came before:** the Netherlands Indies guilder done 2026-12-18 (display only, B): the
   publication of 14 January 1817 (Indisch Staatsblad no. 4) rated the guilder and the Java, Surat and Arcot rupees at 120
   duits each (Wiki Munten en papiergeld).
   Done 2026-12-18, display only: the Uruguayan peso (1862), one Spanish dollar, from article 8 of law no. 723 (El Sitio
   54, 2025, pp. 4–6; the old peso of account of 800 centésimos was 0.8 of it); the Albanian gold franc (1926), 22 to the
   Turkish lira, the state's reckoning from 25 June 1921 (Bank of Albania, p. 15), there being no Albanian money before
   it; the New Hebrides franc (1941), one French franc, inferred, D: no source read states it. The Mozambican real is linked
   from the Portuguese real at par since 2026-12-17 (the archived English article: "equivalent to and circulated
   alongside the Portuguese real").
5. **Early values inside currencies already added:** the Madras pagoda's gold before 1800 (`X-INH`; Thurston could
   find no date for the star type; since 2026-12-18 carried back at D to 9 April 1741, when it was declared the standard
   pagoda (Noble Numismatics, sale 63, lot 6790), at its later legal gold, no assay being found; before that, done 2026-12-18 from the
   Company's records in Love, Vestiges of Old Madras I (1913): 46 grains fine in 1673 (Fryer, p. 504, C), 45.6 by the
   mint's table of 15 September 1692 (p. 509, B; C to 1701), carried back to 1643 and on to 1740 at D; the pagoda now starts
   in 1643, the "new" pagoda being in the accounts for 1640–1643 (p. 193); 1800–1805 now at C from Chalmers p. 342, and the Madras Mint Regulation of 31 March
   1815 in Thurston p. 48, single pagodas of 1 dwt 21 9⁄11 grains of 22-carat gold, 42.0 grains fine, derived, agrees); the Ceylon rix-dollar before 1801 (`X-LKR`): done 2026-12-17 from Codrington,
   Ceylon Coins and Currency (1924), p. 145's table of the rix-dollar in pence by the coins it was reckoned against
   (42.2d in 1784, 31.0 in 1787, 31.3–31.7 in 1788, 26.8–27.7 in 1791, 27.4 in 1792, 28.1–28.9 in 1793, 27.4 in 1795,
   about 22 in 1795/6, read from the page image), and p. 147's 9⅜ to the pound for the notes of 1800, all C; the Spanish-Filipino peso in 1877–1897 (`X-PHF`, the "fictitious gold
   standard"): 1890–1903 done 2026-12-18 from Manila's yearly averages on
   London in Kemmerer's Second Annual Report as Chief of the Division of the Currency (1905), pp. 23–27 (National
   Library of the Philippines, page images), each checked against its months, B; 1879–1889 done 2026-12-18
   from the highest and lowest sight rates in Foreman, The Philippine Islands (1906), p. 647, C; 1877–1878 by the peso's
   gold, D. Wolters (Philippine Studies 51, 2003, fig. 3) charts Kemmerer's table and starts in 1890.

- **Left:** the years without a value in item 3. The University of the Azores' repository and Murcia's (the file on the exchange of 1857) refuse
  automated readers.
- **Question:** for each, a dated figure and a source that gives it.
- **Acceptance:** S1–S5; proposed entries, values and tiers, or a record of the sources searched.

- **2026-12-24, Claude Code** (commit `R-076, R-093, R-095, R-096, R-104: …`): most of item 3. Martinique 1856 7% (Basiège, p. 5) and 1861 1% (Denizet, p. 170), C; 1862–81 1%, a ceiling, D (p. 173).
  Guadeloupe 1861 1%, C; 1862–82 1%, E, as no quotation falls inside those years. Réunion 1874 7½% and 1875 8½%, C (_Revue maritime et coloniale_ 50, 1876, p. 480); 1879 10%, D (Denizet, p. 176: four months at 25, eight at 2½, derived).
  Item 2: Puerto Rico 1878, 1.05 pesos to the US gold dollar, C (Úbeda y Delgado, pp. 90–91).
  **Still without a value**, after a search of about 30 volumes of the _Revue maritime et coloniale_ (by keyword) and the theses of 1899–1924: Guadeloupe 1855–57 and 1938–43; Martinique 1854 and 1857 (only midpoints of our own). All of these were filled later by R-136;
  Réunion 1853, 1856–73, 1876–77 and 1938–43. They need the Archives de La Réunion, AD 971 or the Banque de France's archives. Closed on that record.

<a id="r-106"></a>

### R-106 · The afghani, 1955–1994: the app against the official rate

P1 · Suited to: Codex or Claude Code · Origin: [R-013](#r-013) (2026-12-17); see its handoff

- **Question:** The app's afghani is 0.8598 of the IMF's official rate in these years (14.45 to the dollar in 1955, not 16.80). Find
  where the factor comes from, and correct it. Integrate with R-013's rates for 1935–54.
- **Answered 2026-12-17 by Claude Code** (commit `R-013, R-106: …`): the factor is in the IMF's own exchange-rate dataset, which
  the World Bank and BIS copy. It is 0.859828 to November 1974 and 0.776214 from December 1974, so the error ran on past 1979.
  Divided by it, every step from 1955 to March 1994 comes to two decimals, and the fixed rates are round: 16.80, 20, 45, 50.60, 50.00. The IMF's
  reports of the time print 20 (1961, p. 162), 45 (1972, p. 61) and 50.00 and 51.20 (1982–93). Corrected through `UNIT_RESTATEMENTS`.
- **Cause, found 2026-12-17** (an inference from the arithmetic): a splice. 0.859828 is 43 ÷ 50.01, and 0.776214 the mean of that and
  34.63 ÷ 50; the end-of-period series uses 0.8463, the mean of 34.63 ÷ 50 and 1. 50 and 50.01 are the old rate's end and average in
  1994, 34.63 the dataset's January 1995, and 43 the new afghani's rate in 2002 by the IMF's country notes (read only in a search
  summary: the file refuses scripts).
- **1994–2001 corrected 2026-12-17, as the user decided:** the dataset's 36.57 and 47.5 aren't the old afghani's rate. Official: 1,000
  buying and 1,025 selling at the end of 1994 (AREAER 1995, p. 3), 3,000 from April 1996 (CIA Factbook 1999). 1995 1,000, 1996 2,500,
  1997–2001 3,000, all C; 1994 has none. The Factbook's 1996 average, 2,262.65, assumes 50.60 to March, against the AREAER. **Replaced 2027-01-01 (R-174):** 1985–2001 now use
  Kabul's free market, so the yearly free-market series is found. **Open:** the
  day of the change in 1994; whether the fixed rate was 2,000, as the country notes reportedly say; a yearly free-market series
  (Factbook: 1,900 in January 1994, 7,000 in January 1995, 17,000 in December 1996).
- **1953–76 moved to the legal free market, 2027-01-01** ([R-174](#r-174)): D to 1958, C after. The official rates above hold for 1950–52 and 1977–84.
- **Acceptance:** S1–S5.

<a id="r-098"></a>

### R-098 · Soviet Russia, 1922–1924: months for the short-lived roubles

P3 · Suited to: Codex · Origin: R-096's integration (2026-12-16)

The roubles of 1922 (`X-SUA`) and 1923 (`X-SUC`) and the chervonets (`X-SUD`) lived for two years or less, so a
yearly mean hides most of what happened to them: the 1923 rouble fell from about 32 to the dollar in January 1923
to 6,600 in January 1924. The app makes monthly rates only inside an economy's high-inflation episode
(docs/m6-spec.md), which needs a monthly price index as well, and Russia (`RU`) has no prices between 1911 and 1988.

- **Question:**
  1. A monthly price index for 1922–1924 in paper roubles: Gosplan's wholesale index (League of Nations 1926,
     Table VIII, July 1922 – December 1923, in R-096's `data/sources.csv`), the Labour index (Arnold, Table 15, to
     January 1922), and anything for February–June 1922, where neither has a figure (leads, unverified:
     Katzenellenbaum 1925; _Our Monetary Circulation_, 1926; the Conjuncture Institute's bulletins).
  2. Monthly dollar rates for January–November 1922 (Table 26 starts in December 1922).
  3. Whether the yearly index can then fill `cpi.RU` for 1918–1924, and how it joins the Soviet index from 1924.
- **Acceptance:** S1–S5; a proposed `HYPERINFLATIONS` entry for `RU` (prices and rates by month, with tiers),
  checked against R-096's yearly rates.
- **Done 2026-12-16** (Claude Code; the user accepted the three recommendations): a yearly Russian price
  index for 1913–1923, a run of its own; an episode for `RU` from 1918 with monthly prices and, from 1922,
  monthly rates for `X-RUE`, `X-SUA` (1922 only), `X-SUC` and `X-SUD`; 1922's rate revised to 7.50 million
  paper roubles to the dollar. Still open, as new questions: an index for 1911–12 to join 1910, and monthly
  rates for 1918–21.
- **Researched 2026-12-16 by Claude Code** (decisions put to the user: a yearly Russian index for
  1913–1924 unjoined to 1910; the episode's span; Yurovsky's coin for April and July 1922). Arnold's Tables 19 and
  27 give the Labour Statistics index on the first of every month from 1921 to March 1924, so with Table 15 one
  index (1913 = 1) runs month by month from January 1918. Rates by month only from December 1922.
  [Report](investigations/R-098-russia-months/REPORT.md) · [Handoff](investigations/R-098-russia-months/HANDOFF.md).

<a id="r-099"></a>

### R-099 · Russia's prices, 1910–1913: joining the imperial index to the Soviet one

P3 · Suited to: Deep Research · Origin: R-098's integration (2026-12-16)

Russia's prices (`cpi.RU`) run 1853–1910 (Clio Infra's inflation rates) and, since R-098, 1913–1923 (Arnold's
retail and Labour Statistics indices, 1913 = 1), with a break between them: no index has been found that covers
both 1910 and 1913. Until one is, imperial roubles of before 1911 can't be carried by prices into the Soviet years.

- **Question:** a yearly price index for Russia that covers 1910 and 1913 (or 1910–1912 and 1912–1913, joinable),
  with its source, base and coverage; and which index Clio Infra's Russian rates for 1853–1910 come from, so the
  join is like for like.
- **Tried (2026-12-16, Claude Code):** US Bureau of Labor Statistics Bulletins 173 (1915) and 284 (1921), Mitchell,
  _Index Numbers of Wholesale Prices in the United States and Foreign Countries_ (public domain, FRASER), Table 88
  (Bulletin 284, p. 328): the Ministry of Commerce and Industry's wholesale index, 66 commodities, 1890–1899 = 100:
  1909 127.8, 1910 128.9, 1911 130.9, 1912 139.1, read from the page image. It ends with 1912 ("compiled from the
  1912 report"), and it moves unlike Clio Infra's (1909 to 1910: +0.9% against −11.7%), so it joins neither end.
  The League of Nations' _Memorandum on Currency and Central Banks, 1913–1924_ (1925), Table VIII, and its _Statistical
  Year-Books_ (1929, 1931/32: Gosplan's index to 1926, then the Central Statistical Office's) start Russia's
  index at 1913. Archive.org (searched in English and Russian)
  has the Ministry's _Svod tovarnykh tsen_ only for 1890–1895 (1896), and nothing by Strumilin or the Conjuncture
  Institute.
- **Leads (unverified):** the Ministry's _Summary of Prices_ for 1913 and 1914; the League of Nations'
  _Memorandum on Prices_ or _Statistical Year-Book_ (1913 = 100, with 1912?); Kondratiev's Conjuncture Institute
  wholesale index; Strumilin; Gregory, _Russian National Income, 1885–1913_ (1982), whose deflators cover 1913.
- **Acceptance:** S1–S5; the join proposed with its arithmetic, and the series it would change.
- **Done 2026-12-16 (Claude Code, the user's decisions):** Gregory (1982), Table A.1, p. 205, read from a copy in
  the user's cache: Strumilin's retail indices for 1885–1913, 1913 = 100, the same base as Arnold's. Podtiagin's
  (66 goods in regional markets) replaces Clio Infra from 1885 (B); Clio's rates are joined to it at 1885. Russia's
  prices now run 1853–1923 unbroken. Clio's Russian rates swing far more than any of Gregory's three indices, and
  their source is still unknown. Markevich and Harrison (2011) has no price index. See m0-data-sources.md.

<a id="r-100"></a>

### R-100 · Currency events: pegs, devaluations, revaluations and floats

P3 · Suited to: Codex, then Deep Research for disputed dates · Origin: the lineage timeline (2026-12-16)

The lineage timeline marks changes in a currency's value that made no new currency on its line
(`scripts/data/currency-events.ts`, `History.events`). It holds 147 well-known events in 77 currencies, each
quoted from its Wikipedia article or, for the Deutsche Mark's revaluations, the bpb's chronicle (tier B): sterling's from leaving gold in 1931 to Black Wednesday in 1992, the
Bretton Woods devaluations of 1949 and 1967 and their followers, the end of the dollar's convertibility into gold
(1971), the gold standard's end in the 1930s, the pegs to sterling, the dollar and the IMF's special drawing
rights after it, the floats of the 1970s and 1980s, and the crises from 1997 on. The exchange-rate series can't supply these:
they are yearly averages, so a devaluation shows as an in-between year, and detecting steps in them missed
sterling's, the franc's and the Deutsche Mark's.

- **Question:** for each currency in the catalogue with a peg or a fixed parity, the dates it was set, changed or
  given up: the rate (units per US dollar, pound sterling, French franc or gold, as set) and its kind (peg,
  devaluation, revaluation, float, floor, convertibility ended). Bretton Woods parities first (the IMF's par values,
  1946–1971), then the gold standard's entries and exits, then the interwar years.
- **Leads (unverified):** the IMF's _Annual Report on Exchange Arrangements and Exchange Restrictions_ and its
  _International Financial Statistics_ par-value tables; Reinhart and Rogoff's chronologies of exchange-rate
  arrangements (already a source here, for the parallel markets); central banks' own histories.
- **Acceptance:** S1–S5; each event with its date to the day where a source gives it, the rate as the instrument
  states it, and a quote; the events already here that it would change.
- **Handed off 2026-12-16** (Claude Code research subagent): 266 events with quotes, 221 at tier A, from the IMF's
  annual reports 1947–1969 and 1972, its September 1949 press releases, the Fed's _Banking and Monetary Statistics
  1941–1970_ and the League's 1934/35 year-book. Partial: the IMF's 1970 and 1971 reports, the interwar returns to
  gold and the post-1972 events remain.
  [Report](investigations/R-100-currency-events/REPORT.md) · [Handoff](investigations/R-100-currency-events/HANDOFF.md).
- **Integrated 2026-12-16** (Claude Code): 249 of the 266 findings, as 254 events in
  `scripts/data/currency-events-official.ts` (five more re-cite existing events to the IMF), 372 events in 156
  currencies in all; 17 left out as the handoff advised. Counted from findings.json, the tiers are 206 A, 58 B and
  2 C, not the 221 A and 43 B the handoff's summary gives. Dates are when a change took effect, where the source
  says (the user's decision, 2026-12-16), so the Deutsche Mark's 1969 revaluation is 26 October. Status back to
  `open` for what remains:
  - The IMF's annual reports for 1970 and 1971, downloaded by the user (2026-12-16), added 20 events: the CFA,
    Malagasy, Malian and CFP francs with the franc in August 1969, the mark's float of 30 September 1969 and those
    of the mark and the guilder from 10 May 1971, the Swiss franc's revaluation of that day, Turkey 1970, Ecuador
    1970, Yugoslavia 1971, and new par values for Malta, Jamaica, Fiji, Bermuda, the Bahamas, Zaire, Taiwan and
    Malawi. The franc's and the mark's 1969 changes and Canada's 1970 float now cite the IMF (A). Austria's
    revaluation of May 1971 is mentioned there without its date or rate. Its tie to the Deutsche Mark from July
    1976 is marked, from Wikipedia ("Austrian schilling"), by year.
  - The returns to gold between the wars: fourteen of 1925–1929 are dated from the League's 1929 year-book
    (p. 236), without most of their rates, whose cells the scan garbles; sterling's, the Australian pound's and
    the South African pound's of 1925 from Wikipedia, by year. The Reichsmark's of 30 August 1924 is dated from
    Wikipedia ("Rentenmark") and rated from the Fed's _Banking and Monetary Statistics, 1914–1941_ (p. 531:
    "1924-Jan. 1934, 1 Reichsmark = $0.2382", the rate the Fed converts the Reichsbank's gold at; 4.198 to the
    dollar, derived), tier B. That volume's other conversion rates (pp. 528–535) give months only and four
    places, too coarse for event rates. The rates, and official sources for 1925, remain.
  - After 1972: the IMF's annual reports for 1973–1980 (downloaded by the user) added 16 events, from the
    revaluations of the mark, guilder and krone in 1973 and the dollar's devaluation of 18 October 1973 to the EMS
    realignments of 1979; some only by year (the rand's and the Australian dollar's in 1974, the Scandinavian
    devaluations of 1977). The 1973 report's par-value table, mostly currencies following the dollar against
    the SDR, is not used. Still open: exact days for those (the IMF's 1977 and 1978 reports give the Nordic
    devaluations' months, April and August 1977, not their days), and events after 1980 from official sources
    (the IMF's _Annual Report on Exchange Arrangements and Exchange Restrictions_). Meanwhile 16 later events come
    from Wikipedia, tier B, and 18 more after them (2026-12-17; m0-data-sources.md lists them).
  - 1980–1999: the IMF's _Annual Report on Exchange Arrangements and Exchange Restrictions_, 1981–1999
    (downloaded by the user, 2026-12-17; `imf-areaer-1981` … `imf-areaer-1999` in cite.ts), added 128 events at
    tier A from the dated "Changes during" entries of each country's chapter. Six re-date Wikipedia events to the
    day: the Australian dollar's float (12 December 1983, not the announcement of the 9th), the pula's basket peg
    (3 June 1980), the lev's currency board (1 July 1997), the markka's ECU peg and devaluation (7 June and
    15 November 1991) and the Omani rial's devaluation (25 January 1986). Left out: the many small moves of
    basket pegs and crawls (Hungary, Madagascar, Ecuador, Yemen and others devalued by 1–5% several times a
    year), changes of a basket's weights, unifications of multiple rates with no peg or float, and new currencies
    (the lineage's). The real's float is dated 18 January 1999 there, against the usual 15 January, so it is not
    used. The 1992–93 ERM crisis is now dated for the lira, peseta and escudo. The ERM's wider bands of 2 August 1993 are
    not a kind of event here. Still open: the Irish pound's devaluation of 30 January 1993, which the 1994 report
    leaves out (Ireland's chapter, p. 248, lists only the wider band).
  - The same volumes then dated 17 Wikipedia events that had only a year (PKR and BEF 1982, ECS 1983, THB 1984,
    MXP 1988, HNL 1990, INR 1991, FIM and NOK 1992, NPR, NGN and TTD 1993, FIM 1996, MYR 1998, and CLP 1982,
    which was a second entry for the peg of 15 June 1982) or corrected them: the dirham has held to the US dollar
    since November 1980, not 1997; the gourde's rates were unified and freed on 16 September 1991, not 1989. Also
    corrected: the Pakistani rupee left a peg to the US dollar, not sterling; the baht was pegged to a basket
    from 5 November 1984, not to the dollar at 25. Added: the austral's peg of 19 March 1991. Still dated by year,
    with no day found there: BHD 1980, SAR 1986, GHC 1990, LBP 1997, CNY 1997, CLP 1999.
  - A search of the IMF's annual reports for the year-only events before 1980 added the rand's return to a dollar
    peg (27 June 1975) and the drachma's devaluation of 9 April 1953; dated the drachma's rate of 30 to 1 May 1954;
    and corrected the rial's event of 1975, a move from the dollar to the SDR, not a float. The reports give no day
    for the rest (JPY 1973, ZMK 1971, HKD 1972, LYD and BSD 1973, ATS 1976, BZD and GHC 1978, CLP and BWP 1979).
  - Official histories on the web (read 2026-12-17) then settled five: the yen floated on 14 February 1973 (Japan's
    Ministry of Finance); the Hong Kong dollar was pegged to the US dollar in July 1972 and floated only in November
    1974 (HKMA); Belize pegged to the US dollar on 11 May 1976, not in 1978 (its central bank); the pula stayed
    pegged to the US dollar from 1976 to June 1980, so Wikipedia's float of 1979 is dropped (Bank of Botswana); and
    the Irish pound was devalued by 10% on 1 February 1993 (the Treasury's answer in Hansard, 6 May 1993; agreed the
    weekend before). The IMF's 1983 report gave the pula's devaluation of 7 May 1982. Chile's central bank, the BIS
    and SAMA did not serve their papers to a script: CLP 1999 (a communiqué of 2 September) and SAR 1986 stay by year.
  - The September 1949 devaluations announced on the 18th are dated then; most took effect on the 19th, which no
    source read here says currency by currency. The IMF's report for 1950 (Appendix I, pp. 88–89) gives only the
    date each was announced, the same days as now.
  - **Settled 2026-12-16:** the Moroccan dirham. The IMF's report for 1960 (p. 124) says its par value was agreed
    on 16 October 1959 and calls it "a new currency unit, equal to 100 Moroccan francs"; Wikipedia dates its
    introduction 16 October 1960, the same day a year later. The user chose the IMF's year: the MAF → MAD link is
    now 1959-10-16, tier A.

- **Days from central banks and laws (Claude Code, 2026-12-24):** 27 events added, dated or re-cited, mostly from Danmarks Nationalbank's chronology (Working Paper 12), with
  Australia 1974, Hong Kong 1972–74, Japan 1949, the United States 1934, Britain 1925, Nicaragua 2024, Nigeria 2015, Viet Nam 2009 and Costa Rica 2006. Hong Kong's
  float is 25 November 1974 by the Monetary Authority; the _Hong Kong Yearbook 2000_ has the 26th. Nigeria's day is that of the release's file name.
- **More days (Claude Code, 2026-12-24):** the rand's float, 24 June 1974 (the Finance Minister's statement); Norway off gold on 27 September 1931 (Norges Bank) and
  Sweden the same day (the Riksdag's banking committee; Danmarks Nationalbank's paper has the 28th for Sweden, and the League had the 29th for both); South Africa back on
  gold on 1 July 1925 (Reserve Bank) and Australia on 28 April (Churchill's speech, B); the pula on 5 February 2004 and 29 May 2005 (days from a newspaper, so B). The
  Libyan dinar's peg of February 1973 now cites its central bank. Added: Turkey's 9 lira of August 1958, by year (Krueger has the 1st, a chronicle the 4th).
- **Third search (Claude Code, 2026-12-24):** seven more events have their day and Ghana's of 1978 is now two. The schilling on 13 July 1976 (Austria's central bank, A); at B, the
  Saudi riyal on 1 June 1986 (a devaluation from 3.65 to 3.75, _Middle East Economic Survey_), and from Reinhart's _Country Histories, 1946–2001_ (MPRA 13191, the unread lead
  above) the kwacha on 6 December 1971, the rial on 12 February 1975, the Chilean peso on 30 June 1979, the cedi's float on 19 June 1978 and its unified market on
  27 April 1990. The cedi's devaluation to 2.75 on 25 August 1978 is new (a field report of that year; the rate from a Bank of Ghana paper). The rial's event falls from A to B: the
  Fund gives only the quarter.
  - **Sources that disagree:** the Bank of Ghana paper has the wholesale auction working from 23 March 1990, and the markets unified in April. Reinhart puts Libya's peg to the
    dollar at 15 December 1971; its central bank says February 1973, and is kept. A sketch on liganda.ch has Fiji leaving the US dollar in February 1974, not April 1975.
- **Days still open, six:** `LYD` and `BSD` in February 1973, `FJD` in April 1975, `BHD` in December 1980 and `LBP` in December 1997, each known to the month; and `CNY` 1997.
  Three searches found no day online. What could give the first three is the IMF's _Annual Report on Exchange Restrictions_ for 1974 and 1976, which only the user can get: imf.org and its
  eLibrary refuse scripts. The volumes for 1981 and 1998, already here, give no day for the last three. The Lebanese and Chinese rates settled in the market, so there may be none (inferred).
  Chile's day could be checked in the central bank's institutional history (repositoriodigital.bcentral.cl, 20.500.12580/4084), behind a bot check. South Africa may have paid in gold from 18 May 1925
  (unverified: a newspaper on Papers Past, which refuses scripts).

## Deep history (M5)

<a id="r-101"></a>

### R-101 · The Philippines' prices in 1944: Clio Infra against Manila's index

P3 · Suited to: Deep Research · Origin: R-095's integration (2026-12-16)

The Philippines' prices (`cpi.PH`, Clio Infra) rise 61% in 1942 and 142% in 1943, as the _Bulletin of Philippine
Statistics_ (September 1945), Table A, has Manila's cost of living in military notes; but only 34% in 1944, when
the Bulletin's months average about 36 times 1943's, and 34% again in 1945. The UN's _Statistical Yearbook 1948_
(Table 138, p. 367; Manila, 1937 = 100) gives 1944 as 150,751, about nine times the Bulletin's mean on that base.
The peso's own prices (in good pesos) and the notes' are mixed in the one series.

- **Question:** what Clio Infra's Philippine figures for 1942–1946 measure and come from; and whether the peso
  (`PHP`) should carry prices in military notes for 1942–1944 at all, now that the notes are a currency of their
  own (`X-PHJ`, economy `PH-OCC`, R-095).
- **Leads (unverified):** Hartendorp, _History of Industry and Trade of the Philippines_ (1958), archive.org loan
  `historyofindustr0000avhh`; the Central Bank of the Philippines' later price series.
- **Acceptance:** S1–S5; a proposal for `cpi.PH` in 1942–1946 with its sources and the conversions it changes.
- **Researched 2026-12-17 by Claude Code; blocked on the user's decision.** Clio's file names no source. Its figures
  are Manila's cost of living in military notes in 1942 (160.8 against 161.1, 1941 = 100) and near it in 1943
  (389 against 414), but near the same index in genuine pesos (derived through the Ballantyne scale) in 1944 (520
  against 433) and January 1945 (696 against 728): a mixture. Proposed: 1943 and 1944 from the index in genuine
  pesos, D; a peso of 1943 would be worth 49% more today, one of 1944 20% more.
  [Report](investigations/R-101-philippines-1944/REPORT.md).
- **Done 2026-12-17, Claude Code** (commit `R-101: …`), as the user decided: 1943 and 1944 from Manila's index in
  pesos (D), 1942 and 1945 left to Clio. See m0-data-sources.md.

<a id="r-031"></a>

### R-031 · M5 exit: published reference conversions and tolerances

P1 · Suited to: Deep Research, then Codex · Origin: [TODO, "M5"](../../TODO.md#m5-deep-history); [spec, M5](../spec.md#m5-deep-history-deferred); [m5/golden-refs.md](m5/golden-refs.md)

Codex verified the [Deep Research report](investigations/R-031-m5-exit-reference-conversions/2026-12-07-R-031-research.md) and filed a [partial handoff](investigations/R-031-m5-exit-reference-conversions/HANDOFF.md). Proposed test revisions await review.

**Integrated 2026-12-10 by Claude Code** (commit `R-031, R-054: …`). The M5 exit test now checks NLG→GBP 1600
within 3% of 11.17/115.08 and the reverse as its exact reciprocal; the spec's 1700 example reads £119.33 in 2016
pounds. As the user decided, a rate through metal is C in the exchange methods (with a note) and keeps B under "by
weight of metal" (spec §4.2, `BULLION_NOTE` in convert.ts). The Amsterdam 11.42 against 11.17 is left to R-054's
market series.

- **Question:** M5's exit test requires reference conversions, "1700 GBP → today, 1600 Dutch guilder → GBP",
  to match published estimates "within documented tolerances". Which published estimates exist for these and a
  handful more (a florin of 1300, £1 of 1300, a livre tournois of 1700), by which method (prices, wages, silver),
  and what spread between them justifies a tolerance? golden-refs.md covers antiquity; this covers 1300–1800.
- **Scope:** Validation-only sources (the Bank of England's _Millennium_ dataset, MeasuringWorth) may be used as
  references in tests, not shipped.
- **Deliverables:** a table of candidate golden tests in golden-refs.md's notation (`run(...)`, expected value,
  range, method, tier expected), each with its published source and quote; a proposed tolerance rule.
- **Acceptance:** S1, S4, S5; at least two independent estimates for each exit conversion, or the reason there
  aren't.

<a id="r-032"></a>

### R-032 · Gold:silver ratio 651–1146, shippable

P2 · Suited to: Deep Research · Origin: [deep-history-backlog §6, item 4](deep-history-backlog.md#6-order-of-work); [m5/gold-silver.md §6](m5/gold-silver.md); [m5/byzantine-gold.md §D](m5/byzantine-gold.md)

Codex verified the [Deep Research report](investigations/R-032-medieval-gold-silver/R-032-gold-silver-651-1146.md) and filed a [partial handoff](investigations/R-032-medieval-gold-silver/HANDOFF.md) on 2026-12-07 (main, baseline `844ba8c`). The West Francia cap and Bukhara valuation are documented. A scoped model or other evidence is needed for app coverage.

- **Question:** No ratio is shipped for 651–1146, so gold money (the solidus) can't meet silver money or wheat
  then. Measuring the Medieval Islamic Economy gives 10.5–13.0 for 698–1065 but its terms forbid re-use (check
  only). Find a ratio for any part of that span from a source whose terms allow shipping: a quotable legal or market
  ratio (Carolingian, Byzantine, Islamic), or a primary text in the public domain.
- **Scope:** Out: the miliaresion's tariff and the mancus (shown not to be metal ratios).
- **Done 2026-12-15 (Claude Code, the user's decision):** 698–983 from Ashtor (1976), D: his stated 1:8.5 and 1:8.4
  (p. 84) and the dinar's rate in dirhams implied by his revenue tables (pp. 172–174), at the app's dinar and dirham
  ([m0-data-sources](m0-data-sources.md), "Gold against silver in the caliphate"). 651–697 joins 650 (E). **Done
  2026-12-15:** 1005–1145 from the Cairo Geniza (Goitein 1967, App. D, four prices of full silver, E), joined to
  983 and 1147, so 651–1146 has a ratio throughout. Still open: a ratio from a western or Byzantine source to check
  the Near Eastern one, and the fineness of the Geniza's full silver.
- **Acceptance:** S1–S5; licence of each source quoted; agreement with MMIE's figures stated (as a check).

- **2026-12-24 (Claude Code), still open for one decision:** a western check is recorded. The Pipe Roll of 1130 took £6 for a
  mark of gold (Hunter 1833, p. 109), 9 to 1 by tale and about 7.9 in fine silver (derived), beside the app's 8.8 (E). Goitein calls
  the full coin "nuqra, pure silver" (p. 360) without an assay. MMIE's 10.5–13.0 holds 1005–1035 (11.8) but not 1040–1070
  (8.0). For the user: whether 1040–1070 should take sec. 89's Fustat account of about 1053 ("Nuqra 1:17-17½", p. 387; 12.1,
  derived) in place of sec. 30's 8.0, perhaps Byzantine coin. No Byzantine market ratio was found. See m0-data-sources.

**Done 2026-12-24 by Claude Code** (commit `R-032: …`), the user's decision: 1040–1070 takes sec. 89's Fustat account (12.1, E,
low end 8.0) in place of sec. 30's 8.0.

<a id="r-033"></a>

### R-033 · Gold:silver ratio 200–47 BCE and 100–300 CE

P3 · Suited to: Deep Research · Origin: [deep-history-backlog §6, "And Rome"](deep-history-backlog.md#6-order-of-work)

Codex checked the [Deep Research return](investigations/R-033-ancient-gold-silver/R-033-gold-silver.md), retrieved the Ross and Bettenay workbook and filed a [partial handoff](investigations/R-033-ancient-gold-silver/HANDOFF.md) on 2026-12-08. Market comparability and local scope remain unresolved.

- **Question:** No ratio for 200–47 BCE or 100–300 CE (the aureus's tariff of 25 denarii held while the denarius
  lost its silver, so it is no metal ratio after about 100). Find a market ratio or a well-argued scholarly
  estimate for each span, and for the drachma after 200 BCE.
- **Acceptance:** S1–S5.
- **Done 2026-12-15 (Claude Code, the user's decisions):** no market ratio was found for either span, so both are
  filled with what the sources give, E, each labelled. 200–47 BCE: the Aetolian treaty's payment term, 189–183 BCE
  (Polybius 21.32, a mina of gold for ten of silver), against the handoff's advice to keep it out, by the user's
  choice; Sulla's aureus, 84–81 BCE, 11.06 (Ross and Bettenay's workbook, row 108, from Harl and Woytek; Harl's
  pages not read); Caesar's Gallic gold at 3,000 sesterces a pound, 58–50 BCE (Suetonius, _Julius_ 54), 8.44 at the
  denarius's 3.7 g (derived, a glut price). 100–295 CE: the workbook's Roman "tariff rate" (25 denarii an aureus at
  the denarius's full silver weight, after Walker 1976 and Harl 1996), 10.2–14.4, not a market price. Also 680–500
  BCE, before the daric, for the Lydian stater: Babylonia's naltar gold (15, 15, 15, 12, E) and Anatolia (Ephesus
  11.7, Croesus 12, darics and sigloi 13, D), from the article (pp. 413, 416). Not used: the workbook's "coinage
  rate" (the denarius's real silver, falling to 5), Jursa's purchase under Nabonidus at 8.0 (in the notes), Harl's
  300 CE 12.8. The drachma after 200 BCE needs no gold ratio: it converts through silver. Still open, as a check: a
  market ratio for the 2nd and 3rd centuries CE. Also, 2026-12-16, gold before 680 BCE in Mesopotamia: each
  period's best gold with its whole range (E), Ur III at 10 from NBC 6641 (D); the user chose this over the middle of
  each range after a comparison chart. Gelb 1991 and Kleber 2016 then closed 2298–2112 and 1224–1035 BCE. Still
  without a ratio: 1756–1451 and 942–681 BCE, then bridged at E (9 and 12) by the user's choice after Monaco and
  Pomponio 2009, Eshel 2025, Cole 1996, Fales 1996 and Radner 1999 gave no price. Silver has no barley price before
  2600 BCE: the earliest kudurrus record no price (Gelb, p. 31) and Monaco and Pomponio find "no sound evidence" of
  silver as payment before the Fara sales.

<a id="r-034"></a>

### R-034 · English day wages 1351–1914 under an open licence

P2 · Suited to: Deep Research · Origin: [deep-history-backlog §6, last paragraph](deep-history-backlog.md#6-order-of-work); [m5/grain-wages.md §4](m5/grain-wages.md)

Codex checked the [Deep Research report](investigations/R-034-english-day-wages/R-034-english-day-wages-REPORT.md) on 2026-12-08. The [partial handoff](investigations/R-034-english-day-wages/HANDOFF.md) records local Westminster, St Paul's and Surrey comparisons. A reusable annual series and place-specific application handling remain open.

**Integrated in part 2026-12-10 by Claude Code** (commit `R-034: …`), as the user decided: the statute point (1½d,
160 days for a pound, D) stays, and its note now gives Westminster's labourers at 3d or 2½d by season in 1342–43
and 1347–48 (Ayers 2020, Table 5b p. 78, re-read from the page image). No 1351–52 point was added: it is one site
and one account, and the handoff keeps place-specific wages apart from `X-XWG`. The report misquotes Paker et al.
("paid" for "earned"). Open: the St Paul's schedule, Surrey 1780 (Trusler p. 153), and later wages.

**Integrated in part 2026-12-14 by Claude Code** (commit `R-034: …`): Rogers' ten-year averages (public domain,
vols. IV–V) give `X-XWG` for 1401–1702, C (1693–1702 D, London-weighted), and the user decided to offer "in days
of work" before 1703 (spec D14). See the [verification, 2026-12-14](investigations/R-034-english-day-wages/REPORT.md).
**1351–1400** from Rogers vol. I's thatcher, standing in for a labourer (D, integrated 2026-12-14; replaced by Curtler's labourer, 3d, R-085; a labourer's own
series, e.g. Westminster's accounts 40–46, would replace it: Rogers vols. I–II price no unskilled man by the day). Then **1703–1914** (Rogers vol. VII's entries give decade medians to 1793, D: R-083, done;
Bowley's 1900 farm-wage averages give 1795–1893, C, a sixth of a week, the Board of Trade's index (17th Abstract, 1916) 1894–1913, Bowley's wartime estimates (1921) 1915–1920, statements in Hansard of farm workers' minimum wages 1921–2007 and the Wages Board's reports for 1953–61 and 2009, integrated 2026-12-14; England is covered to 2010. Open: 1985–1997 has no point (interpolated, E; R-084) and 1998–2000 rests on members' speeches; the Board's yearly reports of the 1980s–90s would fill it (the 1999 one is a lending copy), and a scan of ministers' written answers 1982–99 on api.parliament.uk found the rate only for 1982–84).

- **Question:** "In days of work" has English wages only for 1342–50; Clark's and Phelps Brown–Hopkins's series have
  no open licence. Find an openly licensed (or public-domain primary) series of unskilled or building labourers'
  day wages in England for 1351–1914, or enough quotable points.
- **Acceptance:** S1–S5; the licence of each dataset quoted.
- **Done 2026-12-14 by Claude Code** (commits `R-034: …` and `R-083: …` of 2026-12-10 to 2026-12-14): every year
  1351–1914 has a sourced point or lies between two, from public-domain or openly licensed sources with their
  licences recorded in `scripts/data/sources/index.ts`: Rogers vols. I, IV–V and VII (1351–1793), Bowley 1900
  (1795–1893), the Board of Trade's 17th Abstract (1894–1913), and beyond the task, Bowley 1921 (1915–20), Hansard
  and the Wages Board's reports (1921–2009). "In days of work" is offered before 1915 (spec D14). Carried on in
  [R-084](#r-084) (1962–68 and 1985–97, no rate found in open sources) and [R-085](#r-085) (a labourer's own
  series for 1351–1400 in place of the thatcher). Not taken up: the St Paul's schedule and Surrey 1780 (Trusler),
  place-specific wages the handoff keeps apart from `X-XWG`.

<a id="r-035"></a>

### R-035 · A day of work today, beyond the US minimum wage

P3 · Suited to: Codex · Origin: [m5/grain-wages.md §5, §7 item 5](m5/grain-wages.md)

- **Question:** "Today" for a day of work is eight hours at the US federal minimum wage. Evaluate ILOSTAT's
  elementary-occupation earnings (CC BY 4.0) as a country-chosen or cross-country alternative: coverage, base year,
  PPP handling, update frequency, and how the median would be computed and explained.
- **Acceptance:** S1, S4, S5; a worked figure for three countries.
- **Evaluated 2026-12-14 by Claude Code** ([report](investigations/R-035-modern-day-wage/REPORT.md)): 125 countries
  in PPP (no China or Japan), each year at its own PPP rate; worked figures for the UK, India, Nigeria and the US; a
  median of 4.746 PPP $ an hour (111 countries). The US figure is 3.4 times the federal minimum the app uses. Open:
  the PPP benchmark (World Bank API down).
- **Done 2026-12-14:** the user decided to keep eight hours at the US federal minimum as "today". ILOSTAT
  stays a recorded alternative; the PPP benchmark check was not needed for that decision.
- **Changed 2026-12-14 by the user:** the US minimum is low against the UK's, so "today" is now eight hours at the
  UK's national minimum wage for adults (its top age band), the rate in force on 1 July of each year, 2010–2026, from
  GOV.UK (OGL v3.0; the 2005–2018 rates from the Internet Archive's copies of the page). England's series now runs
  unbroken from the farm minimum (to 2009) to the national minimum.

<a id="r-036"></a>

### R-036 · English prices 1209–1498: cross-check

P2 · Suited to: Codex · Origin: [deep-history-backlog §2.1](deep-history-backlog.md#21-pound-sterling-12091499-prices)

**Integrated in part 2026-12-09 by Claude Code** (commit `R-036: …`): no data change. The report's Clark test
re-based both series to 1320–29 and so removed the gap it set out to measure. Re-run against Bank of England v3.1 A47
column D, with the ratio set to 1 over 1330–1499 (**derived**: geometric mean of app/Clark by decade): within 8% from
1330; 11–17% below in 1250–1329; 2–9% below in 1220–49; about 25% below in 1209–19. The shipped "11–20% below
before 1330" is corrected in the note, the source context and the code comments. Rogers's wheat matches the shipped
Allen–Unger values in all 70 years checked. Open: whether meat, ale and rent explain the gap, and Farmer's and
Rogers's non-grain tables.

- **Question:** The app's English index for 1209–1498 is fitted to 22 of Clark's series and runs 11–20% below
  Clark's own index before 1330 (no meat, ale or rent). Cross-check it against Thorold Rogers, _A History of
  Agriculture and Prices in England_ (public domain) and Farmer's chapters in _The Agrarian History of England
  and Wales_ II–III, by decade.
- **Acceptance:** S1–S5; differences by decade with the items behind them.
- **Handoff:** [Verification and next steps](investigations/R-036-medieval-english-cpi/HANDOFF.md). Partial findings, 2026-12-08. Remaining decades and non-grain evidence remain open.

**Done 2026-12-24 by Claude Code** (commit `R-032, R-036, R-040, R-044, R-045, R-046: …`): no data change. Taking meat, ale or rent out of Clark's index doesn't
close the gap; taking herring and wine out of ours does (−11.2% to +0.2% over 1250–1329). Leaving out the two cheapest goods is
bound to raise the index, so this names the goods, and doesn't show them wrong. Rogers's decennial tables of ten non-grain goods (vol. I,
pp. 361, 362, 452, 454, 484) are compared in [data/](investigations/R-036-medieval-english-cpi/data/r036-rogers-decennial.csv). Farmer's
chapters have no open copy and weren't read; Clark's series draw on them. Rogers's herring, wine and cloth weren't read either.

<a id="r-037"></a>

### R-037 · Exchange rates before 1790: Spufford, Denzel, Clio silver contents

P2 · Suited to: Deep Research · Origin: [deep-history-backlog §2.2](deep-history-backlog.md#22-exchange-rates-before-1790-so-other-countries-join-the-spine)

Codex checked the [Deep Research report](investigations/R-037-early-exchange-and-silver-sources/2026-12-08-R-037-research.md) on 2026-12-08. Image-checked both 1600 market directions and matched one Clio GBP record to the comparison. See the [partial handoff](investigations/R-037-early-exchange-and-silver-sources/HANDOFF.md).

- **Question:** Assess the sources that would join other currencies to the spine before 1790: Spufford's
  _Handbook of Medieval Exchange_ (1986) and Denzel's _Handbook of World Exchange Rates, 1590–1914_ (2010): reuse
  terms, digital availability, coverage; and Clio Infra's "Silver content of currencies" (licence, coverage,
  agreement with Allen–Unger where both exist).
- **Acceptance:** S1, S4, S5; each source's terms quoted; a recommendation on which may be shipped and which used
  only to check.

**Closed 2026-12-24 by Claude Code** (commit `R-037, …: …`). The terms and a recommendation were all that was missing.

- **Spufford (1986) and its MEMDB copy: check only**, as the user decided on 2026-12-13 ([R-077](#r-077)). MEMDB's terms forbid
  use "as part of any other website, online database".
- **Denzel (2010): check only, no transcription.** No open copy was found, and its copyright page was not seen. Its publisher,
  now Routledge, sends anyone wishing "to use or republish a small selection of text, chapters, figures, tables" to the
  Copyright Clearance Center. The app already has rates that Clio Infra took partly from Denzel, under CC0 (version 3.1):
  the guilder for 1638–1775, the livre tournois for 1663–1788 and others, in `History.market`.
- **Clio Infra has no "Silver content of currencies" dataset.** Its index of datasets (doi:10.34894/G7NZ87, `topics.xlsx`) lists
  under Finance only the two exchange-rate files and "Gold Standard", a yes-or-no variable. So there is nothing to
  compare with Allen–Unger.
- **Recommendation:** ship Allen–Unger for silver and Clio's CC0 version for market rates; use Spufford and Denzel only to check.

<a id="r-038"></a>

### R-038 · The Japanese ryō

P2 · Suited to: Deep Research, then Codex · Origin: [deep-history-backlog §6, item 4](deep-history-backlog.md#6-order-of-work); §3 table

**Reviewed 2026-12-09 by Claude Code** ([review](REVIEW-2026-12-09.md#early-modern-currencies)): deep-history-backlog
§3 now calls 1 yen = 1 ryō a legal ratio for accounts, since old coins were redeemed at their own prices (commit
`R-040: …`). Whether to add a ryō link waits on the user (recommended: not yet).

**Closed 2026-12-10 by Claude Code, as the user decided** (commit `R-013, …: …`): no ryō link. The 1871 law, Ueda's tables and the Bank of Japan's redemption prices were verified, but 1:1 holds only for accounts (a Keichō koban redeemed at 10.06 yen), and Ueda's standards are documented, not reconstructed. No production change.

**Reopened and integrated 2026-12-10 by Claude Code, as the user asked** (commit `R-038: …`): the ryō is in the
catalog (`X-JPR`, 1601–1871), converted by the gold in its koban, recoinage by recoinage: Keichō 1601 (4.76 monme at
84.3–86.8%), Genroku 1695 (57.4%), Hōei 1710 (2.5 monme, 84.3%), Kyōhō 1714 (86.8%), Genbun 1736 (3.5 monme,
65.7%), Bunsei 1819 (56.4%), Tenpō 1837 (3 monme, 56.8%), Ansei 1859 (2.4 monme) and Man'en 1860 (0.88 monme), from
Japanese Wikipedia's list of issues (CC BY-SA), which agrees with Ueda's Table A-1 issue by issue; Ueda stays
check-only. A monme is 3.75 g (its Meiji value). Tier C: older koban circulated beside newer ones at their own
prices, and the silver in the alloy is left out. The 1871 one-for-one link to the yen is shown but not converted
through (`informational`), citing the old coins' exchange by metal content. Amounts can be entered in bu and shu
(1 ryō = 4 bu = 16 shu, Wikipedia "Tokugawa coinage").

**The monme and the mon, 2026-12-10 by Claude Code, as the user asked** (commit `R-038: …`): the silver monme
(`X-JPM`, 1601–1868) is converted by the silver in its chōgin, from Japanese Wikipedia's list of issues: 80% from
1601, 64% from 1695, 50% from 1706, 32% in 1710, 20% from 1711, 80% from 1714, 46% from 1736, 36% from 1820, 26% from
1837 and 13–14% from 1859, times 3.75 g, tier C. It ends with the government's stop on silver money in May 1868. Check:
through gold and silver the ryō comes to 63 monme in 1700, against the official 60. The copper mon (`X-JPC`,
1336–1891) is in the catalog without a conversion, since its rate floated; its 1871 rate to the yen (1 bronze mon = 1
rin) is shown only. Since R-066 both units also convert in 1797–1820. Since
2026-12-25 the mon converts at Edo's market rate, 1733 and 1736–1867 (Shimbo 1976; see m0-data-sources.md), in most years of 1605–1735, and by the price of gold in 1336–1590 (D and E). From
1871 it is 10,000 to the yen as a unit of account, and the old coins are its units. Still open: the
mon's empty years, and how fine its gold was in 1588–98 ([what was found, and what is assumed](investigations/R-038-japanese-ryo/2026-12-25-mon-before-1733.md)), and the text of Dajōkan proclamation 658 of 1871; the Osaka rice prices and the Kobe silver–gold and silver–copper rates (Kimura's source;
Kobe's permission, drafted in [OUTREACH.md](OUTREACH.md) item 5). Alternatives searched 2026-12-10
([note](investigations/R-038-japanese-ryo/2026-12-10-alternatives-to-kobe.md)): prices are open through Allen–Unger
(R-067); no open source of either rate was found.

- **Question:** The ryō links to the yen at 1:1 (New Currency Act, 1871), a legal link worth having. But
  Allen–Unger's "Osaka Ryo" of 12.9 g in 1600 can't be grams of silver a ryō, against Wikipedia's official 50 monme
  (about 187 g). What is Allen–Unger's unit, and what is the ryō's silver (or gold) content by period, 1601–1871?
- **Acceptance:** S1–S5; Osaka rice prices located for a later price series.
- **Partial handoff:** [Verification and decisions](investigations/R-038-japanese-ryo/HANDOFF.md).

<a id="r-039"></a>

### R-039 · The Shanghai tael before 1857

Codex filed the [Shanghai tael handoff](investigations/R-039-shanghai-tael/HANDOFF.md) on 2026-12-09.

P3 · Suited to: Codex · Origin: [deep-history-backlog §6, item 4](deep-history-backlog.md#6-order-of-work)

**Integrated in part 2026-12-09 by Claude Code** (commit `R-039: …`): the `X-CNT` 1857–97 rates from the pound now
say they are Shanghai taels of account, used in foreign trade from 1857, citing the Shanghai gazetteer (ch. 16, PDF
p. 127; "咸丰七年", so 1857, not "1856–57" as the handoff proposed). `CLIO_POUND` entries can now carry a checked
`cite`. Values and tiers unchanged; golden test pins 1857 (0.605155, C), 1858 and the gap before. Open: paper 287
p. 79, the bills behind Clio's series, and why the Figshare replication switches units in May 1853.

- **Question:** Allen–Unger's tael is a general one of 37.3 g, 6% off the 1857 dollar rate. What was the Shanghai
  tael's silver before 1857, from a quotable source?
- **Acceptance:** S1–S5.
- **Second pass 2026-12-13** ([HANDOFF-2026-12-13.md](investigations/R-039-shanghai-tael/HANDOFF-2026-12-13.md)):
  there was no Shanghai tael of foreign trade before 1857. The banks and merchants kept accounts and quoted exchange
  in Carolus dollars until February 1857, and moved the accounts to taels, unit for unit, in March (Morse 1910,
  chart facing p. 470 and p. 471; Kann 1927, p. 81). The Figshare series' "tael" of June 1853 – February 1857 is the
  Carolus dollar at a premium. The tael of 1857 held 518½ grains, 33.60 g, of fine silver (**derived** from Kann
  p. 75, 565.65 grains at 11/12 fine; Morse 1908 p. 149 gives "about 518¼"), not the 37.3 g of the treasury tael.
  Claude Code checked the Kann and Morse quotes in the PDFs.
- **Decided by the user 2026-12-13 and integrated** (commit `R-039: …`): `X-CNT` keeps its start in 1843 with no
  rate before 1857, and its details now carry a cited note saying why (a new `Details.notes`, from
  `scripts/data/sources/notes.ts`; Morse 1910 registered as `morse-1910-1`). "Shanghai tael" added as an alias. No
  silver anchor: the 33.60 g stays in the research notes. Still open: paper 287 p. 79 (needs a Parliamentary
  Papers copy).

**Closed 2026-12-24 by Claude Code** (commit `R-037, …: …`). Before 1857 Shanghai's foreign trade was reckoned in Carolus dollars,
so there was no Shanghai tael of foreign trade to measure. The sources, the note and the start in 1856 are in. The one page not
read, p. 79 of paper 287, is already quoted in LSE Working Paper 357 (pp. 15–16, n. 24) and would only confirm this, so it is no
longer sought.

<a id="r-040"></a>

### R-040 · The pound Scots

P2 · Suited to: Deep Research, then Codex · Origin: [deep-history-backlog §3](deep-history-backlog.md#3-parallel-chains-after-the-spine)

**Integrated in part 2026-12-09 by Claude Code** (commit `R-040: …`): deep-history-backlog §3 no longer calls 12:1
an exact legal ratio from the Act of Union; it is the convention of 1603 carried on (Murray 2002, BNJ 72 p. 116), tier
B. Gibson and Smout's fiars are already in sterling, so they are no independent check. The 1706–08 Scottish prices,
reuse terms and a catalog start date stay open.

- **Question:** The pound Scots joins sterling at 12:1 at the Act of Union (1707), an exact legal ratio. Gather what
  a catalog entry needs: the quoted ratio, its silver by period, the years of use, and prices (Gibson and Smout,
  _Prices, Food and Wages in Scotland 1550–1780_: licence and access).
- 2026-12-15: before 1357, at par with sterling from 1136 to 1354 (C): Cochran-Patrick's introduction (vol. 1,
  pp. lv, xc) says the early Scottish sterlings were equal in weight and fineness to England's, and that money
  baser than the old sterlings was first recorded in 1355.
- **Acceptance:** S1–S5.
- **Partial handoff:** [Verification and decisions](investigations/R-040-pound-scots/HANDOFF.md).
- **Integrated in part 2026-12-11 by Claude Code** (commit `R-040: …`): the pound Scots (`X-GBS`, 1124–1707), from
  Wikipedia's "Pound Scots" (CC BY-SA): 4 pounds Scots to sterling under James III (1460–88, D), 5 in 1560 and 12
  from 1603 (B), interpolated between (E), and a link to sterling at 12:1 in 1707; pounds, shillings and pence; the
  merk and the bawbee as multiples; Scotland's saltire as its flag. National Records of Scotland's guide gives the
  same ratios but allows private study only, so it is a check. The 12 is applied as a reckoning for accounts, as the
  handoff advises; the 1697 crown comparisons (£9.23 and £9.09 per 120 pounds Scots) aren't used. Still open:
  - the steps between 1560 and 1603: **done 2026-12-14** (commit `R-040: …`), by the user's decision, from
    Cochran-Patrick, _Records of the Coinage of Scotland_ (1876, vol. 1, public domain), read from the page images:
    the English angel, 10s sterling from 1550 to 1612 (Wikipedia, "Angel (coin)"), at 40s Scots after June 1561
    (p. 101; 4 to 1, which replaces Wikipedia's 5 for 1560–61), £4 8s by the Act of 6 August 1591 (p. 119; 8.8),
    £5 3s 4d on 30 October 1598 (p. 134) and £5 5s on 18 December 1598 (p. 194; 10.42 on average), all
    **derived**; and a mint chronicle's "punde sterling gaif bot of auld iiij li giffis now vij li vj s viij d"
    of about 1582 (p. 105; 7.33), C. Years between are interpolated (E). Before 1460, 2026-12-14, from the acts and English
    proclamations in Cochran-Patrick vol. 1 (pp. 1–21): par in 1357–66 (English money "ad verum valorem"; the 1366
    coin to equal England's), C; 4/3 in 1373–92 (England took the Scots groat of 4d at 3d, the penny at three
    farthings), C; 2 in 1398–1423 (at half its face) and 1451 (the English groat at 8d), C; about 3.3 in 1456 (the
    English noble cried at 22s), D. Edward IV's new penny at 3d in 1467 (p. 34) isn't used, as it falls inside the
    James III anchor. Still open: anything before 1357;
  - Scottish prices (Gibson and Smout: licence and access), so that Britain's needn't stand in. **Done
    2026-12-13** (commit `R-040: …`), by the user's decision: Fife's bear fiars, 1556–86 and 1619–1707, from
    Gibson and Smout's database (archived 1997; free with a reference to its URL), as economy `GB-SCT`, with
    Britain's index in Scots money fitted between; see m0-data-sources. Replaced on 2027-01-02 by a
    basket from their book ([R-192](#r-192)). Gibson and Smout's book gives no steps for
    the pound Scots between 1560 and 1603 ("The exchange rate … fluctuated before the Union of Crowns"), so that
    item stays open.

**Done 2026-12-24 by Claude Code** (commit `R-032, R-036, R-040, R-044, R-045, R-046: …`): 1475–1555, the last stretch without evidence, from the English angel in
Scots money (Cochran-Patrick vol. 1): 3.45 in 1475 (D), 4.2 in 1521, 4.5 in 1524 (C), 3.73 about 1539 (D), 3.6 in 1555 (C). The 1555
page's price of silver implies a rate nearer 6; it is noted, not used. Silver by period follows from sterling; the start, 1124, is
David I's accession.

<a id="r-041"></a>

### R-041 · The Ottoman akçe

P3 · Suited to: Deep Research · Origin: [deep-history-backlog §3](deep-history-backlog.md#3-parallel-chains-after-the-spine)

- **Question:** The akçe (c. 1326–1688) leads to the kuruş (`X-OTK`), at 120 akçe at first (to be checked). Its
  silver by period and Istanbul prices from 1469 (Pamuk): sources, licences, quotes.
- **Acceptance:** S1–S5.
- **Partial handoff:** [Verification and decisions](investigations/R-041-ottoman-akce/HANDOFF.md).
- **Integrated in part 2026-12-11 by Claude Code** (commit `R-041: …`), from open sources in place of the
  check-only ones:
  - The akçe (`X-OTA`, 1327–1687): Turkish Wikipedia gives Orhan's akçe struck at Bursa in 1327 and the end of
    the akçe as a coin in 1687, when it became a unit of account only.
  - Its silver to 1480 by weight, from Turkish Wikipedia: 6 kırat (1.154 g) of 90% silver from the first akçe
    (**derived** 1.039 g of silver; Karaman–Pamuk's check figure for 1326 is 1.035 g), cut by Mehmed II to 5.25
    kırat in 1444–45 and from 1451, to 4.75 in 1460 and 4.25 in 1470, all at 90%; a kırat taken as 1.154 ÷ 6 g
    (derived). Murad II's akçe of 1446–50 (375.5 to 100 dirhem) is bridged at E. The article's 3.25 kırat for 1481
    is left out: it calls Bayezid II's 4 or 3.5 kırat lighter than his father's, which 3.25 contradicts.
  - From 1490 English Wikipedia's table after Malanima (2009, p. 198): 0.68 g in 1490–1500, 0.29 g in 1600, 0.13 g
    in 1700, tier C, interpolated between (E). Karaman–Pamuk (check only) agrees at the points but swings between
    them (0.117 g in 1624, 0.279 g in 1625).
  - The kuruş (`X-OTK`) before its rates from 1794: **derived** 120 × the akçe's silver in 1700 (15.6 g) and 1800
    (5.76 g), tier D, interpolated between (E). 1688–1699 stay without a value.
  - A link from the akçe to the kuruş at 120, for reading only, as the handoff advised: the 120 was fixed by Kara
    Mustafa Pasha after the kuruş had passed at 80 akçe (Turkish Wikipedia), so the two convert by silver.
  - **Still open:** Istanbul prices for the akçe (GPIH's workbook, rights unverified; Pamuk 2004 check only), and
    an open yearly silver series to replace the interpolation.
- **Silver replaced 2026-12-13 by Claude Code** (commit `R-041: …`), by the user's decision, from Pamuk, _A
  Monetary History of the Ottoman Empire_ (2000), tables 3.1, 4.1, 8.2, 10.1 and 12.1, figures cited as facts:
  - The akçe, 1327–1687: Pamuk's grams of pure silver at each date, held until the next (1.15 g in 1326, 1.18–1.20
    to 1443, 0.73 from 1491, 0.68 from 1566, 0.38 after 1586, 0.31 in 1618–58, 0.23 from 1669). C, with B for the
    mint-record standards (1600, 1618, 1640) and D for 1624 (about 0.13 g). The Wikipedia figures are retired.
  - The kuruş, 1690–1843: Pamuk's silver at each date, B, filling 1690–1793 and Clio's gaps.
  - Found: 120 akçe of 1687 held 27.6 g of silver, the kuruş of 1690 15.6 g. The link stays for reading only.
  - **Still open:** Istanbul prices (Pamuk 2000 gives them only as graphs, A-1 and A-3).

**Istanbul's prices added 2026-12-24 by Claude Code** (commit `R-041: …`). Pamuk's tables state no licence; the user agreed on
2026-12-24 to cite the figures as facts.

- **Source:** Pamuk's index of what Istanbul's pious foundations and their kitchens paid, 1469 = 1, in akçe, from an archived copy of
  his university page: [table 1.1](https://web.archive.org/web/20261003210758/https://ata.bogazici.edu.tr/sites/ata.boun.edu.tr/files/faculty/sevket.pamuk/database/1.1._tablo_istanbulda_tuketici_fiyatlari.pdf),
  and table 1.3 for seven years (1543, 1558, 1563, 1565, 1579, 1581, 1607) that 1.1 leaves out. That they are the tables of his
  book of 2000 for the State Institute of Statistics is an inference.
- **In the app:** Turkey's prices for 1469–1800, joined to Clio Infra's in 1801, whose values stay. 224 years are printed (C; Pamuk
  2004, p. 454, trusts the long run more than single years) and 33 filled between neighbours (D, **derived**). 1475–88, 1491–1526,
  1529–42 and 1544–54 have none. Clio's 1778–1800, which follow the same index with blanks taken as 0%, are replaced: 1778–93
  rise by 0.9% and 1795–99 fall by 4.1%.
- **Checks:** the pages for 1469–1801 were read as images. The index times the akçe's silver agrees with the printed index in silver
  within 5% in all 323 rows that have both.
- **The akçe (`X-OTA`) now has prices:** 100 akçe of 1585 are 203 of 1600. Its results by metal, and through US prices, are
  unchanged (golden test). The link to the kuruş stays for reading only.

<a id="r-042"></a>

### R-042 · The Mughal rupee

P3 · Suited to: Deep Research · Origin: [deep-history-backlog §3](deep-history-backlog.md#3-parallel-chains-after-the-spine)

**Decided 2026-12-10 by the user** (commit `R-013, …: …`): document only until Act XVII of 1835 is read from an image (bot checks; the cached `coinage-return.pdf` is HTML). Haider p. 56's 178 grains is citable; Habib's 0.40 and Haider's 0.30 are one price in two units.

- **Question:** Sher Shah's rupee (1540s) is about the same weight of silver as the rupee of 1835, so it could carry
  INR back three centuries by silver. Its weight and fineness by period, and prices (the _Ain-i-Akbari_ of 1595;
  Habib): sources and licences.
- **Acceptance:** S1–S5.
- **Partial handoff:** [Verification and decisions](investigations/R-042-mughal-rupee/HANDOFF.md).
- **Integrated in part 2026-12-11 by Claude Code** (commit `R-042: …`). The user's condition, Act XVII of 1835 read
  from an image, is met through Thurston (1890), p. 66, which quotes the Act; the page image was read (180 grains
  troy, 165 pure silver, from 1 September 1835). The Mughal rupee (`X-INM`, 1540–1835) converts by its silver
  from Haider (2024, CC BY 4.0): 178 grains at 98.8%, 11.40 g (derived), C for 1569–1661 and D for Sher Shah's
  1540–68; nothing after 1661. Its link to `INR` in 1835 is for reading only. Still open:
  - the eighteenth-century rupee's fineness, and Bengal's sicca rupee (1800–1835 are now Bombay's and Madras's
    rupees, from Thurston pp. 43 and 45, tier C; commit `R-042: the Company's rupees …`, 2026-12-13);
  - **Done 2026-12-14 (Claude Code):** Bengal's sicca rupee, as a named coin of the Mughal rupee for 1800–1835,
    C: Prinsep's _Useful Tables_ (1834, Table IX p. 42, OCR of the Google scan, out of copyright) gives the old
    Murshidabad 19th-sun sicca at 179.666 grains, 98.0%, 175.923 pure; Regulation XIV of 1818's at 191.916 grains,
    the same silver; Regulation VII of 1833's at 192, 176 pure. Its value is that silver over the Bombay (164.74)
    or Bombay and Madras (165.62) rupee's (**derived**): about 1.06. Prinsep p. 1 also gives the legal relation of
    1833, a Farrukhabad, Madras or Bombay rupee "equal to 15 annas sicca".
  - **The eighteenth century, 2026-12-14 (Claude Code; the user's choice):** Prinsep's _Useful Tables_ pp. 17–18
    (OCR'd; `prinsep-1834-mughal` in cite.ts) lists the Calcutta mint's assays of pure silver: Aurangzeb's
    ("Aulumgeer") rupee 175.5 grains, Muhammad Shah's 170.0, Ahmad Shah's 172.8, Shah Alam's of 1772 175.8, and
    says the standard held "with little variation up to the time of" Muhammad Shah, after which the coin "was
    gradually debased". Now 175.5 for 1662–1718 (C), 170.0 for 1719–48 (C), 172.8 for 1749–54 (D, one coin), and
    1755–99 interpolated to Bombay's 164.74 of 1800 (E). Shah Alam's 1772 point is in the note only: it is a Bengal
    coin, and joining it to Bombay's would show a fall that is a change of mint. Still open: the rupees of the
    separate mints after 1754, and Bengal's sicca.
  - prices: the Ā'īn's and Habib's are single benchmarks, not a series.

**Closed 2026-12-24 by Claude Code** (commit `R-037, …: …`). Weight and fineness are in for 1540–1835, each with its source and tier.

- **Prices: none to add.** The Ā'īn's and Habib's are single benchmarks, the app's Indian index starts in 1800, and the
  earliest Indian prices in the Allen–Unger file are of 1861.
- **The separate mints after 1754: left out.** Their coins differ, so they can't make one series. 1755–99 stays
  interpolated (E); a new assay would refine it but isn't needed here.

<a id="r-043"></a>

### R-043 · Other parallel chains: feasibility

P3 · Suited to: Deep Research · Origin: [deep-history-backlog §3](deep-history-backlog.md#3-parallel-chains-after-the-spine)

- **Question:** For the Muscovite denga and kopek, Chinese cash and tael (to `X-CNT`), the Maria Theresa thaler, the
  Islamic dinar and dirham, the Rhenish gulden's successors (Reichstaler), Spanish prices (Hamilton) and the
  Venetian ducat's prices (Lane and Mueller; Malanima): for each, the best open source for metal content, prices
  and the link to a catalog currency, and a verdict (add now, later, or not).
- **Acceptance:** S1, S4, S5; a one-paragraph verdict per chain.
- **Handoff:** [Verification and next steps](investigations/R-043-parallel-chain-feasibility/HANDOFF.md). Partial findings, 2026-12-08.
- **Integrated in part 2026-12-11 by Claude Code** (commit `R-043: …`): the Maria Theresa thaler (`X-ATT`,
  1741–1945) by its silver, from Wikipedia, which gives the dated standards the handoff lacked (25.98 g in 1741,
  23.39 g from 1750). Without a link to the birr, as the handoff advised. Still open: the State Bank of Ethiopia's
  bullion price for thalers in 1945, and the other chains.
- **Integrated in part 2026-12-12 by Claude Code** (commits `R-043: Qing cash …` and `R-043: Chinese cash …`):
  Chinese cash (`X-CNW`, 960–1912) by the silver it fetched, from Peng Xinwei, _A Monetary History of China_
  (Kaplan's translation, 1994; the publisher's scan on Western Washington University's repository). Song: Peng's
  summary of silver prices by half-century (pp. 427–428), in cash as written ("reduced hundreds", probably 77 coins
  to the 100), D. Ming: his table of the silver a string of standard coins fetched, 1368–1611 (p. 581), and 1638 in
  Beijing (p. 594), D. Qing: his three tables of standard coins' market prices, by year and place 1644–1867 (pp. 736,
  740; each year the middle of its places, capital coins at two to one, Yunnan's left out of the middle), D, and a
  figure a year 1870–1907 (p. 748), C. The tael at 37.301 g (`Tael`), taken as pure. The Yuan, which used paper,
  has none. A string of 1,000 cash is a multiple (C). These replaced the first pass's four points from Wikipedia.
- **Han and Tang, 2026-12-13 (Claude Code):** cash now starts with the wu zhu (118 BCE), valued by the gold a catty
  fetched, from Peng: 10,000 to the Western Han catty of 245 g, 80 BCE–8 CE (p. 143; Peng doubts that it held for
  the whole Han), and 100,000 to the Tang catty of 16 ounces of 37.3 g in kaiyuan and tianbao, 713–755 (p. 285), D,
  both points in gold, so never joined to the Song's silver. Nothing for 9–712 or 756–959: Peng's prices for those
  years are of rice, in cash, and the app has no rice index in cash to carry them.
  Still open for China: cash before the Song (Tang, Han: Peng gives rice prices in cash, not silver prices, so they
  would join by prices), the Yuan's paper money, and Peng's other tables (rice prices by dynasty, gold–silver
  ratios) as checks.

- **The Muscovite denga and kopek, 2026-12-14 (Claude Code):** Wikipedia ("Russian ruble", "Denga", "Kopek") gives
  the 1534 structure (the accounting ruble of 100 Novgorod dengas, the kopeks, or 200 Moscow dengas) and dengas of about
  0.14 g by the end, but no kopek weights for 1534–1704. Needs a numismatic source (Spasski, or Mel'nikova) before the
  ruble can be carried back from 1704. Lead, unread: the Moscow Kremlin Museums' "Russian coins from the 16th–17th
  centuries" (treasures.kreml.ru, showcase 4), which a search summary says gives the kopek's weight standards from
  1535–38 (0.64 g in 1606–10, 0.60, 0.51 in 1611, down to 0.28 g by 1698–1704); the site returned 504 on
  2026-12-14.
- 2026-12-14: the Muscovite ruble (`X-RUM`, 1535–1703) added as 100 kopeks by the kopek's weight in Russian Wikipedia
  ("Проволочные монеты", "Копейка", "Денежная реформа Елены Глинской"): 0.68 g from 1535 and 0.47 g from 1613, at 960
  fine (C); then the same weight unrefined from 1626, 0.42 g from 1681 and 0.28 g from 1696, with fineness unstated
  (D, upper bounds). "Копейка" gives 0.48 g until 1696, kept as the top of 1681–95's range. 1606–12 interpolated (E).
  Linked to the Imperial ruble in 1704, shown only. Still open: a numismatic check (Mel'nikova 1989, or the Kremlin
  Museums page) and the fineness after 1626.
- 2026-12-14: the Castilian maravedí (`X-ESM`, 1312–1496) added from Shaw (1895, p. 321): grains of fine silver at
  1312, 1324, 1368, 1379, 1390 and 1406 (C, interpolated between), and 1454's 1.49 grains held to 1496 (C). Shaw's two
  columns imply a mark of 217.7 g, not the Cologne mark's 233.856 g; each range runs to the mark divided by the count.
  Linked to the Spanish dollar in 1497 at 272 (34 maravedís to the real), shown only. Not added: the maravedí after
  1497 (Shaw's 1808 figure of 0.62 grains is the billon maravedí, a different unit from the silver real's 34th).
- 2026-12-14: the Prague groschen (1300–1547) not added. Wikipedia ("Prague groschen", Internet Archive copy of
  2025-12-20) gives only the first standard, "between 3.5 and 3.7 g with a fineness of 933/1000", and shows the
  later debasement in a chart without figures. Shaw's table "Movements of silver in Germany, 1300–1500, as illustrated
  by the groschen" (1895, p. 30) mixes Bohemian (1296, 1309), Meissen and unnamed mints, so it can't stand for Prague's
  coin alone. Needs a Czech numismatic source. Czech Wikipedia gives only the two ends (3.5–3.7 g at 933, falling to
  2.4 g at 562), undated; German Wikipedia gives no weights.
- 2026-12-14: the Delhi Sultanate tanka (`X-INT`, 1210–1539) added: one tola of 96 rattis (11.2 g) of silver, from
  Iltutmish (Wikipedia, "History of the taka"), C to 1329; Muhammad bin Tughluq's copper token tankas (about 1330–32)
  left out; the same weight assumed after, D. Still open: later sultans' weights and fineness, and a link to Sher
  Shah's rupee of 1540.
- 2026-12-14: the Gupta dinar (`X-ING`, 320–550) added from Wikipedia ("Coinage of India"): the 8 g dīnāra at 90% gold
  under Chandragupta I (319–335), C, and Skandagupta's 9.2 g suvarṇa at 75–80% (455–467), C, interpolated between (E,
  reach 150 years). No value after 467. Still open: the later Guptas, and Indian money between 550 and 1210.
- 2026-12-14: the Ptolemaic drachm (`X-EGD`, 323–30 BCE) added from Wikipedia ("Ptolemaic coinage", Internet Archive copy
  of 2025-12-25): a quarter of the 14.2 g tetradrachm, pure silver until debasement began in 136 BCE (C); a third
  silver after Cleopatra VII's reform of 51 BCE, its weight assumed (D); interpolated between. The start date rests
  only on the article's link "Ptolemaic Dynasty: 323 to 30 BC". Still open: assays of the debasement (136–51 BCE).
- 2026-12-14: the Kushan dinara (`X-INK`, c. 95–375) added from Wikipedia ("Kushan Empire", Internet Archive copy of
  2025-12-28): first gold under Vima Kadphises (c. 95 – c. 127), on the Kushan standard of "8 gms/120 grains" (a note
  quoting Vanaja, _Indian Coinage_, 1983), fineness not given, taken as fine: D, 95–269. The Little Kushans' debased
  gold (270–350) has no figure, so no value then. Still open: an assay of Kushan gold. 2026-12-20
  (R-128): the gold is now measured, reign by reign to 375, from Tandon (2023) and Bracey's densities, so the assay is found.
- 2026-12-14: the Aksumite gold coin (`X-ETA`, 270–600) added from Wikipedia ("Aksumite currency", Internet Archive
  copy of 2025-12-19): half an aureus of 2.725 g (Endybis, 270–329), 1.70 g after Constantine's reform of 324 (from 330),
  1.5 g under Israel (570–600), each at 90% gold, the lowest purity recorded, pure the high end: D. Still open: assays
  by reign (Munro-Hay's catalogue).
- 2026-12-14: the Carthaginian shekel (`X-TNC`, 410–146 BCE) added by the gold in its electrum, from Wikipedia
  ("Carthaginian currency", Internet Archive copy of 2025-12-27), Jenkins and Lewis's groups: III (c. 350–320 BCE) 9.4 g
  at 95%, C; IV (310s) 7.2 g at 72%, D; VII (c. 270) 7.2 g at 45%, D. Not used: Groups V–VI (55–60%, 43–47%, dated
  only "throughout this period") and the Punic War issues of uncertain date and content. Still open: the silver
  shekel's standard (7.2 g, Phoenician) and fineness, for the years outside 350–270 BCE.
- 2026-12-14: Rus' before the kopek, from Wikipedia ("Grivna", Internet Archive copy of 2025-12-22): the grivna of silver
  (`X-RUG`, 1001–1399), a Novgorod ingot of 204 g (Kievan 140–165 g, the low end), D; and the Muscovite ruble
  (`X-RUM`) extended back to 1400: 216 dengas of 0.8 g (172.8 g, taken as 1400) and 200 Moscow dengas of 0.4 g (80 g,
  1490–1534), D, estimated between. No fineness is given for the ingots or the dengas. Still open: assays, and the
  dates of the denga's fall (Mel'nikova, or Spasskii's _The Russian Monetary System_).
- 2026-12-14: wampum (`X-USW`, the white bead, 1637–1710) added from Wikipedia ("Wampum", Internet Archive copy of
  2026-01-06): legal tender in New England 1637–1661, and "in New York until 1673 at the rate of eight white or four black
  wampum equalling one stuiver"; 160 white beads to the guilder (20 stuivers, Wikipedia "Dutch guilder"), valued by
  the guilder's 9.8 g of silver in 1637–1673 (Allen–Unger), 0.0613 g a bead, C; the black bead as two white. New England's own legal rates (beads to the penny), and New Jersey's six
  white to the penny (undated), are not used. Still open: the Massachusetts General Court's rates of 1637–1661.
- 2026-12-14: the Fatimid dinar (`X-EGF`, 910–1171) added from Wikipedia ("Fatimid coinage", Internet Archive copy of
  2025-10-01, and "Gold dinar"): a mithqal of 4.25 g taken as fine gold, D. Still open: assays by period (Oddy's and
  Ehrenkreutz's), and the dinar's weight in Egypt and the Levant; the dirham's falling silver (50% under al-Zahir,
  25–30% under al-Adid) is not used.
- 2026-12-14: cowries in Mali and Songhay (`X-MLC`, 1352–1591) added from Ibn Battuta (Gibb's translation, 1929, p.
  243): sold "at Mālī and Gawgaw at the rate of 1,150 for a gold dinar", 1352–1353, the dinar taken as a mithqal of
  4.25 g of gold, D. The end is the fall of Songhay (Gibb's note); cowries stayed in use long after. His Maldives rate
  (400,000 to 1,200,000 to the dinar) is not used. Still open: later West African rates and the currency's span
  (Hogendorn and Johnson, _The Shell Money of the Slave Trade_, 1986). The Abbasid dinar and dirham (750–1258) wait on
  Ehrenkreutz's fineness studies (JESHO 2, 1959, and 6, 1963, on JSTOR).
- 2026-12-14: the Hungarian gold florin and ducat (`X-HUD`, 1325–1753) added from Wikipedia ("Ducat" and "Hungarian
  forint", Internet Archive copies): Florence's standard of 3.5 g at 98.6% for 1325–1525 (the weight assumed, D), the
  ducat of 3.53133 g at 98.6% from 1526 (C). Not linked to the Austrian gulden of 1754, which was silver. Still open: the
  florin's own weight under Charles Robert and Louis I (Pohl's or Huszár's tables).
- 2026-12-14: the Iranian tūmān of 10,000 dinars (`X-IRT`, 1501–1824) added from Fragner, "Ašrafī" (Encyclopædia
  Iranica, 1987): 176 g of gold in 1552 (an ašrafī of 3.52 g at about 200 dinars, D), 19.43 g in 1718 (3.498 g at 1,800
  dinars), 11.016 g from 1768 (the mohr, "equivalent to a tūmān") and 9.72 g from 1786, C, the gold taken as fine; linked
  to the qiran in 1825 at 10 to the tūmān (Wikipedia, "Iranian toman"). Gaps: 1501–1551, 1553–1617 and 1787–1824. The
  Mamluk ašrafī was added the same day (below).
- 2026-12-14: the Mamluk ashrafi (`X-EGA`, 1407–1517) added from Fragner ("Ašrafī": first minted in 810/1407–08, about
  3.45 g, the ducat's or the florin's "standard and fineness") and Wikipedia ("Mamluk Sultanate", Internet Archive copy:
  conquered by the Ottomans in 1517): 3.43 g of gold at the ducat's 99.47% (3.40 g at the florin's 98.6%), C from 1425;
  D for 1407–1424, as Wikipedia has the Mamluks minting gold again only in 1425–26. Bacharach followed up
  on 2026-12-15 (below).
- 2026-12-14: three colonial pounds of account added from Allen–Unger's Currencies table (McCusker's rates on London,
  at sterling's silver; Virginia after 1775 from Carr and Walsh), C: New York (`X-NYC`, 1683–1783), Pennsylvania
  (`X-PAC`, 1683–1790) and Virginia (`X-VAC`, 1691–1790). Massachusetts's series is not used (29.8 g of silver in 1649
  would put its pound at nearly four to sterling).
- 2026-12-14: all thirteen colonies' pounds now in. From Allen–Unger (McCusker), C: New Jersey (`X-NJC`), Maryland's hard
  pound (`X-MDC`), North Carolina (`X-NCC`), South Carolina (`X-SCC`) and Georgia (`X-GAC`, four years only), with gaps
  where the table has none. Delaware (`X-DEC`) at Pennsylvania's rate, D (both rated the dollar at 7s 6d). New England
  from Bullock (1900, pp. 39, 41, 254): 133 to £100 sterling in 1702, 150 in 1713, 550 in 1740, 1100 in 1749–50; lawful
  money at 6s to the dollar (133⅓) from 1750 in Massachusetts (`X-MAC`; pine-tree shillings 22.5% under sterling from
  1652), 1755 in Connecticut (`X-CTC`) and 1763 in Rhode Island (`X-RIC`) (Wikipedia); Connecticut and Rhode Island
  follow the New England rates to 1740, D. New Hampshire (`X-NHC`) has only 1760, 1763 (Bullock) and 1775 on (Morris).
  Each pound has a display-only link to the US dollar at Robert Morris's 1782 rating (Chalmers 1893, p. 18). Still
  open: McCusker's own tables for Delaware and Georgia (the loan of his Handbook had lapsed); South Carolina's 4s 8d
  rating after the war. New England's 1703–1764 were filled on 2026-12-28 from the price of silver (R-136, §30).
- 2026-12-14: the Swedish daler of account (`X-SED`, 1534–1776), from Edvinsson, "The multiple currencies of
  Sweden–Finland 1534–1803" (Riksbank, 2010), Table A4.7: the riksdaler in marks every year (market rate; official
  where none), and his riksdaler silver (28.06 g to 1539, 25.6 g, 25.2739 g for 1639–1718, 25.6973 g from 1719). A
  daler of 4 marks is the riksdaler's silver × 4 ÷ the rate (derived). B where he cites a record, C where he
  interpolated (35 years). Linked for reading only to the riksdaler of 1777 at 18 daler (72 marks). This closes
  "Sweden before 1777".
- 2026-12-14: the Neapolitan ducat back to 1734 (`X-ITN`), from Italian Wikipedia ("Grano (moneta)"): the carlino of
  10 grana 1.8 g fine under Charles III (B), 1.85 g from 1759 (B), carried to 1817 (C); a ducat is 100 grana (derived).
  Still open: the ducat before 1734 (the viceroyalty) and Cologne's albus.
- 2026-12-15: Egypt's gold from Bacharach, "The Dinar Versus the Ducat" (IJMES 4, 1973, the user's copy): the
  Ayyubid and Mamluk dinar traded as a mithqal of 4.25 g (`X-EGM`, 1171–1424), C, the coins of varying weight and
  "a very high degree of fineness"; the Mamluk ashrafi (`X-EGA`) now starts in 1425, when Barsbay first ordered it
  (Fragner's 1407–08 in the note), at Bacharach's 3.41 g (C), Qaytbay's 3.37 g for 1468–1496 (C) and at most that to
  1517 (D). Links for reading only: Fatimid dinar to the mithqal in 1171 at par, the mithqal to the ashrafi in 1425
  at 1.05 (Table II). Still open: the Mamluk dirham (no silver standard here).
- 2026-12-15: the Siamese tical (`X-THS`) now has values from 1782 (by the user's decision), from Crawfurd's assay
  at the Calcutta mint during the embassy of 1821–22 (_Journal of an Embassy … to the Courts of Siam and Cochin
  China_, 1828, p. 331): 236 grains (15.29 g), "its standard, however, was uncertain", worth 1 rupee 3 annas 3–7
  pies. In sicca rupees of 175.923 grains of pure silver (Prinsep 1834, p. 42; that the rupee is the sicca is an
  inference) that is 13.72–13.95 g (derived): C for 1822, D for 1782–1821 and 1823–1855. La Loubère (_A New
  Historical Relation of the Kingdom of Siam_, 1693, tome II, p. 164) gives the Ayutthaya tical as "the weight of half an
  Ounce" (about 15.3 g) and worth 37½ sols, more than its weight in écus, but no fineness, so 1238–1781 stay
  empty (1638 and 1688–1690 filled 2027-01-02, [R-196](#r-196)). Still open: an assay of Ayutthaya-era bullet coins (Le May, _The Coinage of Siam_, 1932, not found open).
- 2026-12-15: predecessors for currencies that had none. 25 links from English Wikipedia, each with a checked quote
  (`scripts/data/lineage.ts`): sterling to the British pounds in South Africa, Australia and New Zealand, the Bahamian,
  Fijian, Falkland Islands, British West African, Cypriot, Maltese, Western Samoan, Saint Helena, Tongan and Southern
  Rhodesian pounds, at par; the Portuguese real to the Cape Verdean and Portuguese Guinean reals; the French franc to the
  Algerian franc (par) and the Monégasque franc (100 to 1 in 1960); the Spanish to the Andorran peseta; the Luxembourg
  franc of 1854 to that of 1944 (display only); the Indian rupee to the Gulf rupee; the Ceylonese rupee to the Maldivian;
  the East African shilling to the Ethiopian birr (2 to 1, 1945); the Egyptian to the Palestine pound (0.975); the Dutch
  to the Surinamese guilder; the US dollar to the Dominican peso. Left for later: the Iraqi dinar (Wikipedia's "1
  dinar = 11 rupees" conflicts with the dinar at par with sterling and the rupee at 1s 6d, 13⅓), predecessors not in the
  catalogue (Latin America's colonial reales and pesos, the Tunisian and Moroccan rials, the Latvian ruble, the mohar,
  the East African florin, the 1947 North Korean won), and the currencies before 1800. Wikipedia's "Bahamian pound" has
  been rewritten since it was cached: the four quotes for `X-BSP` fail against the current article and need new ones.
  Before 1800, four display-only links: the Roman solidus to the Merovingian solidus and to the Umayyad dinar (copies
  of it), the Florentine florin to the Hungarian (1325), and sterling to the Gibraltar pound (1898). The rest of the
  older roots are first currencies (the deben, the shekel, the daric, cowries, wampum, cacao) or have predecessors
  that no source found so far ties by value: the Gupta dinar to the Kushan, the Umayyad dirham to the Sasanian drachm,
  the Wallachian leu to the kuruş, the Swiss franc to the cantonal currencies, and the colonial pounds to sterling
  (rated by exchange, not at par).
  Display-only links from the Spanish dollar of 8 reales to the pesos whose articles state the changeover in reales:
  Chile (1817), Paraguay (1856), Guatemala (1859), Peru (1863, 10 reales to the sol, so 1.25 dollars, derived) and
  Argentina (1881). The Costa Rican, Uruguayan, Bolivian, Ecuadorian, Honduran and Salvadoran articles don't give the
  changeover in reales, and the Colombian peso of 1837 is not the catalogue's (from 1905).
  Eight more: the yen to the Taiwanese and Korean yen (par), sterling to the British West Indies dollar ($4.80 to the
  pound), and for display only the Portuguese real to the pataca (450 réis), the Mexican peso to the Indochinese
  piastre (par, 1885), the Ottoman to the Egyptian piastre (1834), the Indian rupee to the Seychellois rupee (face value, 1914) and to the East African shilling (2 shillings to the rupee by way of the florin, derived). Still without a
  predecessor in the catalogue: the Omani rial and Guinean franc (no rate found), the Syrian pound (pegged to the franc,
  but it replaced Egyptian money at no stated rate), the Belgian franc (its 1832 rate is to the Brabant gulden, not the
  Dutch), the kyat (the Burmese rupee is not catalogued), and the CFP, Djibouti and Comorian francs (pegs, not
  changeovers).
  Then the pesos the colones, lempira and sucre replaced, added by the user's decision: the Costa Rican (1850–1896),
  Salvadoran (1877–1919), Honduran (1862–1931) and Ecuadorian (to 1884) pesos (`X-CRP`, `X-SVO`, `X-HNP`, `X-ECP`),
  each replaced at par. Only the Ecuadorian has values: pegged to the franc at 5 from 1856, C. The others have no rates
  or prices before their successors (Clio Infra has none either), so they show in the lineage but don't convert; the
  Salvadoran peso was "initially" at 5 francs, but the article gives no years for the peg.
  Then the Nepalese mohar (`X-NPM`, c. 1650–1931, 2 to the rupee in 1932; 128 dams, from 1903 50 paisa) and the
  Burmese rupee (`X-MMR`, 1852–1951, the Indian rupee in Burma and at par with it, B; replaced by the kyat at par).
  The mohar has no values: the Nepalese rupee's own rates start in 1952. The Latvian rublis (1919–1922, 50 to the
  lats) followed: `X-LVU`, linked to the lats of 1922 at 50; no values, as its fixed rate of 1919 ("1 ostmark, 2
  papiermarks") is ambiguous. The East African florin (`X-EAF`, 1920; 2 shillings sterling, B; 2 East African
  shillings to the florin in 1921) and a link from sterling to the Bermudian dollar ($1 = 8s 4d, 1970), Bermuda having
  used sterling since 1842.
  Then the Tunisian rial (`X-TNR`, 1847–1890; 60 centimes from 1887, B, the rate of the franc of 1891), the Moroccan
  rial (`X-MAR`, 1882–1920; 5 French francs before 1914, C; 10 francs in 1921) and the first North Korean won (`X-KPA`,
  1947–1958; 100 to the new won in 1959, no values). The Tunisian rial's bimetallic standard of 1855 (2.7873 g of
  silver) could give it values for 1855–1886. The Mongolian dollar (1921–1925) has no stated rate to the tögrög, and
  the Korean yen no stated rate to the 1947 won, so neither is linked.
  Then the Afghan rupee (`X-AFR`, 1891–1922; 1.1 to the afghani, C) and the Bolivian sol (`X-BOS`, 1827–1863; 8 to the
  boliviano), neither with values, and display-only links from sterling to the Irish pound (1928, 1:1), from the
  Indian rupee to the Iraqi dinar (1932; Wikipedia's 11 doubtful against the 13⅓ that sterling parity implies) and
  from the Danish krone to the Icelandic króna (1918).
  And display-only links from the Indian rupee to the Pakistani rupee (1948, par), the French franc to the CFP franc
  (December 1945, 2.40) and the Dutch guilder to the Belgian franc (1832, by silver: 4.5 g to 9.613 g, derived, C).
  Then the Mauritian dollar (`X-MUD`, 1820–1876; 2 rupees to the dollar in 1877), with no values: Wikipedia's pegs (2
  Indian rupees, then 4 shillings sterling) are undated. Still without a stated rate: the Romanian leu of 1867 (from the
  Wallachian leu), the litas of 1922 (from the ostmark), the balboa of 1904 (from the Colombian peso), and the
  Djiboutian and Comorian francs.
  The Tunisian rial now has values for 1855–1886 from its 1855 standard (2.7873 g of silver, B), joining the 60-centime
  peg of 1887.
  Then the Lithuanian auksinas (`X-LTA`, the ostmark, 1919–1922; at par with the papiermark, B), linked to the litas at
  175 (2 October 1922, Lithuanian Wikipedia; 850 by the end of December), and a display-only link from the French
  franc to the Djiboutian franc (March 1949, at par; Liganda). The MPRA paper of 2017 says Djibouti was detached from
  the CFA franc zone, but Liganda says it "did not take over the CFA Franc"; the 214.392 to the dollar matches France's
  own rate, so at par with the French franc is kept. Then the Colombian peso to the balboa: Panama's Ley 84 of 28 June
  1904, art. 6 (Gaceta Oficial no. 33, read from the scan on Justia), exchanged Colombian silver of 835 fine at $212.50
  to 100 balboas (2.125, A). Then the Madagascar–Comores CFA franc (`X-MGC`, 1945–1974; 1.70 old French francs to
  October 1948, then 2, then 0.02 new francs from 1960, B), linked to the Comorian franc at par in 1975 (both 50 to the
  French franc). The Colombian peso now starts in 1837 (`VALIDITY_FIXES`; its data in 1905), with display-only links
  from the Spanish dollar to it (8 reales to the peso) and to the Bolivian sol (a real, 1827). Still open: the Romanian
  leu of 1867. Then the Portuguese real at par to the reals of Angola and São Tomé (B; Mozambique's is the same, but English Wikipedia
  no longer has its article, so it waits for another source); the Madagascar–Comores
  franc to the Malagasy franc on 1 July 1963 at par (B); and display-only links from the Spanish dollar to the pesos of
  Honduras, El Salvador and Ecuador and to the Straits dollar (C).
  Then three new predecessors with no values: the silver escudo of Spain (`X-ESE`, 1864–1868, to the peseta at 2½
  pesetas, which now starts in 1868, not CLDR's 1800), the Nicaraguan peso (`X-NIP`, 1878–1911, to the córdoba at 12½)
  and the Greek phoenix (`X-GRP`, 1828–1831, from the Ottoman kuruş at 6 to the kuruş, corrected on 2026-12-28 to about 2 kuruş each; to the drachma at par); and
  sterling to the Newfoundland dollar at 50 pence (display only).
  Then the West African CFA franc to Guinea's franc on 1 March 1960 at par (B, French Wikipedia, “Franc guinéen”).
  Still open, no changeover rate found: the Estonian mark (Estonian Wikipedia gives only the Tallinn banks' later buying
  rates) and the Lebanese–Syrian pound from the Egyptian pound.
  Then Haiti's first and second gourdes (`X-HTA` 1813–1869, `X-HTB` 1870–1871; 10 to 1, then 300 to 1 into the gourde
  of 1872; the colonial livre before them is not in the catalogue), the Saidi rial (`X-OMS`, 1970–1972, to the Omani
  rial at par; the rate from the Gulf rupee is still to find), the tögrög from 1925 (not CLDR's 1915) with a display-
  only link from the Soviet ruble at par, and the Belgian franc to the Luxembourg franc of 1854 at par (display only).
  The Mongolian dollar (1921–1925) waits for its rate into the tögrög. (Found 2026-12-24: 1 to 1,
  Liganda; `X-MNZ`.)
  Then the Saidi rial from the Gulf rupee at 21 (B) and pegged to sterling at par for 1970–1972 (B), and the Belgian
  franc to the Belgian Congo franc of 1887 at par (display only, C: inferred from its being “restored to parity” in
  1919). Oman's own figures before 1970 (the Gulf rupee restated in rials) are now left out (`LEFT_OUT`): read through
  the new link they displaced the rupee's rates and two of India's. Remaining colonial currencies and predecessor gaps
  are in [R-097](#r-097).
  Then display-only links: the Maria Theresa thaler to the convention gulden (2 to the thaler, B), the Ethiopian birr
  (about 1.07 thalers, D), the Saudi riyal (about 0.46 by silver, D) and the Saidi rial (about 5.84, D); the riel of
  1953–1975 to that of 1980 (nominal, D: no money 1975–80); and the commodity monies to what followed them: the coast
  cowrie to sterling (80,000 to the pound, 1901, D), wampum to the New Jersey pound (1,440 white beads, D), cacao to the
  Mexican peso (1,152 beans, D, Seeger and Humboldt) and Yunnan's cowrie to Chinese cash (about 46, D, Peng). The
  Niger Bend and Bengal cowries and the milch cow wait for their ends (Hogendorn and Johnson; Kelly).
  Barbados and Grenada into sterling (Chalmers pp. 57, 90): Barbados's Act of 21 August 1848 at £156 currency to £100
  (A), its pound now running to 1847 at the doubloon's £5 (C); Grenada's Act of 24 August 1840, at the 1838
  proclamation's 2s 6d currency to the shilling (B; the Act's own rate is not given).
  Further successors: the Albanian gold franc to the lek of 1947 at 5 (B); and display only, the monme to the ryō at the
  official 60 (D; the 1868 exchange went by silver content), the grivna to the Muscovite ruble at 1 (D), the Milanese
  lira to the Italian lira at 270 to 207.23 (B), the Genoese lira by silver, 1.233 (D), and the Timorese escudo to the
  rupiah at its par with Portugal's (D; the escudo now ends in 1976, not CLDR's 2002). The Flemish pound and the
  Spanish lliuras still need rates to the Brabant groot and the real.
  Then display-only successors for 22 more (2026-12-16), each from its article, the ratio from a stated rate where one
  exists and otherwise from the two currencies' metal in the app's data (derived, D): the daric to the Attic drachma,
  the Carthaginian shekel and Ptolemaic drachm to the denarius, the Seleucid drachm to the Parthian, the Sasanian drachm
  to the Umayyad dirham, the Kushan dinara to the Gupta dinar, the Aksumite coin to the Umayyad dinar, the stavraton and
  Mamluk ashrafi to the akçe, the Delhi tanka to the Mughal rupee, Bengal's cowries to the rupee, the Pisan lira to the
  Florentine, the Flemish pound (6 gulden) and Brabant groot (60 to the gulden) to the guilder (B, the 1434 reform), the
  Rhenish gold gulden to the gulden of account (0.8, C, 1559), the Hungarian ducat to the convention gulden, the
  Wallachian leu to the Romanian leu, the Qing tael (0.72, B) and cash (1,000, nominal) to the yuan, and the Catalan
  (2.67 pesetas, C), Valencian (3.75, C) and Majorcan lliuras (by silver) to the peseta (Catalan Wikipedia). Left
  without a successor, for want of any source naming one: the Egyptian debens, the Babylonian shekel, the kārṣāpaṇa,
  the Gupta dinar, the Gurjara-Pratihara, Shahi and gadhaiyā drammas, the Abbasid dinar and dirham, the Navarrese penny
  and the Cologne albus (Wikipedia's "Albus" is a disambiguation page). The Niger Bend cowrie and the milch cow wait
  for Hogendorn and Johnson and for Kelly; the Confederate dollar is R-093's.
  Later the same day, from the user's borrowed copies (Chrome worker): the milch cow to sterling at 1497, the Annals of
  Ulster's "milch cow worth a shilling" (Kelly, p. 598; 20 to the pound, D), and the Niger Bend cowrie to the French
  franc at 1,000 (Hogendorn and Johnson, pp. 142, 148: the official French rate after the conquest; treasuries barred
  from accepting cowries by the law of 18 January 1907, p. 79; C). Also the Mexican peso to the Hong Kong dollar, at
  par (the 1866 dollars were struck "of the same value" as the Spanish and Mexican ones; C). All display only.
  The papiermark to the Estonian mark at par (C): Estonian Wikipedia's Tallinn bank rates rate the Ober Ost mark with the
  German mark, so the ostmark the Estonian mark first equalled was at par with it. Bulgarian, Serbian, Dutch and Italian
  Wikipedia state no rate for the lev (1880), the dinar (1868), the Netherlands Indies guilder (1817) or the Neapolitan
  ducat (1734); German Wikipedia's Prussian thaler was not archived.
  Successors (2026-12-16, at the user's request): the Merovingian solidus to the Frankish denier at 675; and,
  where no source names an heir, display-only regional successors (D), each note saying so: the two Egyptian debens
  to the Ptolemaic drachm, the Babylonian shekel to the Parthian drachm, the kārṣāpaṇa to the Kushan dinara, the
  Gupta dinar to the Pratihara dramma, the Shahi coin and the dramma to the Delhi billon, the gadhaiyā to the
  Delhi tanka, the Abbasid dinar and dirham to the Mamluk dinar (1258), the Navarrese penny to the maravedí, and
  the Cologne albus to the Prussian thaler. Ratios from the app's metal values, derived. Metz (1991) gives the
  albus of account to 1781–1790 but names no successor; the cache has no source on Navarre's 1512 union or
  Cologne's money after 1794. The mandat and the Confederate dollar are left to R-094 and R-093.
  Then, at the user's asking: Navarre's link is now to the Spanish dollar in 1524 at 1,088 pennies (C), from Charles
  V's ordinances (Heiss 1869, in Spanish Wikipedia's "Tarja (moneda)": the Castilian real at 11 sueldos 4 dineros of
  Navarre), agreeing with the Real Provisión of 30 March 1524 ("Moneda en Navarra": a libra of 120 cornados = 60
  maravedís); Pamplona struck coin until 1837. Cologne's link is dated 1815 (English Wikipedia, "Cologne": French
  1794–1815, then Prussian); the GESIS tables run to 1797. Not found: what money Cologne reckoned in under France,
  or a rate from the albus to the franc or the thaler. German Wikipedia's "Albus (Münze)", "Kölner Bankwesen",
  "Rur-Departement", "Linkes Rheinufer" and "Franzosenzeit" say nothing of it. Leads: Sabine Graumann, Französische
  Verwaltung am Niederrhein. Das Roerdepartement 1798–1814 (Essen 1990); Metz's 1990 book, Tables A3.
  Predecessors (2026-12-16): the Portuguese real to the Brazilian (1747, 6,400 to 7,040 réis), the Spanish dollar to
  the Mauritian (1820, par), the papiermark to the Lithuanian auksinas (1919, the ostmark at par) and the silver ruble
  to the assignat (1769, par by the manifesto). Not linked: British Honduras's dollar replaced the silver Guatemalan
  peso in 1894 ("with $4.866 = 1 pound", English Wikipedia, "Belize dollar"), but the app has no values for the peso
  before 1921 to give a ratio; the New Hebrides used the French franc until its own notes of 1941, at no stated rate;
  the Haitian gourde of 1813 replaced "the livre at a rate of G 1 = 8 livres and 5 sous", but Saint-Domingue's livre
  is not in the catalogue. Continental currency is left to R-093.
  Also: the livre tournois to the Helvetic franc (1799, at 1½ livres, C, English Wikipedia, "Swiss franc"; the Bern
  livre it was modelled on is not in the catalogue), and the Ottoman lira to the Serbian dinar (1868) and Bulgarian
  lev (1880) as regional successors (D; Serbia reckoned in the Turkish kuruş; ratios from the app's 1875 and 1890
  values). A rate from the groš to the dinar, or from Ottoman money to the lev, would replace them.
  The Ottoman kuruş to the Wallachian leu (1774, D, regional; the app's values give about 1¼ kuruş to the leu). The
  Netherlands Indies guilder has no predecessor link: English Wikipedia makes it the VOC's unit of account from 1602,
  so the question is the catalogue's start (1817), not a changeover.
  From 1854, when Dutch money became legal tender in the Indies, it is taken at par with the Dutch guilder (to 1920,
  C); 1817–1853, the years of debased copper and the Javasche Bank's copper notes, stay empty.
  Bolivia's boliviano of 1864, introduced at five francs, takes the five-franc piece's 22.5 g of silver until its gold
  law of 1908 (D; that it stayed on silver is inferred). Its predecessor the sol (1827–1863), the debased moneda feble,
  needs a numismatic source for its silver.
  Four more pars before yearly rates: the Finnish markka at a quarter ruble (1860–1864), the Icelandic krona at par with
  the Danish krone (1918–1921, before the devaluation of 1922), the Greek drachma at 0.9 franc by its silver
  (1832–1867) and the Egyptian piastre at 97.5 to the sovereign (1834–1868), all C. The baht's sterling pegs are
  dated after all: 13 to the pound from 1908 (B) and 12 from 1919 (C), to 1920; 1902–1907, while the baht was raised
  step by step from 21.75 to the pound, stay empty.
  The afghani: 9 g of silver for 1927–1934 (D) and 4 to the Indian rupee in 1935 (C); its official rate for
  1936–1954 is still wanted. The Yugoslav dinar's 1948–1954 rates in the UN Statistical Yearbook 1955 (50, then 300
  to the dollar) are the registered par the app excludes, so 1945–1954 stay empty.
  The Spanish silver escudo (1864–1868) at 2½ francs, the Egyptian pound at 97.5 piastres to the sovereign
  (1885–1889) and the lempira at par with the peso (1926–1930), all C. Colombia's peso of 1837–1870, the venezolano,
  the Tunisian rial before 1855 needs a source for its silver. The Shanghai tael has no years to fill before 1857:
  Wagel (Chinese Currency and Banking, 1915, p. 53) dates its adoption as the money of account to "about 1856",
  so its catalogue entry now starts in 1856 (the user's decision, 2026-12-17); the Qing tael covers the years before.
  The franc of 1795–1800 goes in at its silver against the dollar's (5.346 to the dollar, C).
  Barbados 1651–1686 and Bermuda 1658–1706 go in at their ratings of the piece of eight (Chalmers pp. 48–49,
  153–154) over its 4s 6d sterling: Barbados 6s, 4s 8d (both D), then 5s from 1669 (C); Bermuda 5s, 5s 4d (C), then
  6s 8d from 1686 (D, Chalmers's conjecture). Bermuda 1707–1737 (a gold standard of unknown rating) is still empty.
  Virginia 1645–1690 (6s, C; 5s from 1655, D), New York 1672–1682 (6s, C) and Maryland 1659–1701 (6s, D) go in at their
  first ratings of the piece of eight (Crosby 1875, pp. 22, 289; Chalmers p. 6). New Jersey goes in for 1681 (West Jersey,
  the sterling shilling at 18d) and 1686–1702 (East Jersey, the crown at 7s 1d; D after 1686), from Leaming and Spicer
  (1881 edn, pp. 434, 287); 1682–1685 is empty.
  The Latvian ruble in 1919 at 2 papiermarks (C) and the Greek phoenix 1828–1831 at the drachma of 1832 (D) go in.
  Still without values: the Afghan rupee 1891–1922 (no weight given), the lats 1922–1923 (on gold, weight not given),
  the gold yuan, the old Taiwan dollar, the North Korean won of 1947 and the đồng of 1975 (no rates), and the mon
  (left without a conversion in R-038).
  Colombia's peso 1837–1846 (8 reales) at the Spanish dollar's silver (D); its decimal peso of 1847–1870 has no weight.
  Bermuda 1707–1737 at the Proclamation's 6s piece of eight (133⅓ to £100 sterling, D), from the 1707 gold Act and Popple's
  report of 1739 (Chalmers pp. 155–156); Chalmers's light-coin reading would give 1.48, McCusker's 1738 rate is 1.40.
  The Portuguese real 1688–1721 by the moidore (4$800 for 9.86 g of fine gold, C); before 1688 it has no weights (filled from 1457 on 2027-01-02, [R-197](#r-197)).
  The Netherlands Indies guilder 1817–1853 stays empty: its money was copper notes, at 6 to 5 against silver recepis,
  and no source ties its silver guilder to the Dutch standard before 1854.
  The Afghan rupee 1919–1922 at its last coins' silver, 9/1.1 g from the afghani's quoted rate (D); 1891–1918 is empty.
  The Danish West Indian daler 1849–1903 at the US dollar (D, inferred: countermarked US coins, and the 1904 reform's
  "from dollar" to 5 francs); the Angolan real 1750–1800 at the Portuguese real's gold (D). Not in the catalogue: the
  Danish West Indian rigsdaler (1766–1849, "4⁄5 Danish rigsdaler", Wikipedia), a candidate predecessor.
  The baht in 1902 at 21.75 to the pound (C); 1903–1907 have no figures. Still empty, checked 2026-12-17: the Tunisian rial
  1847–1854, the Serbian dinar 1868–1872 (bronze only before the franc par of 1873), the Honduran peso 1862–1894 (copper
  and cupro-nickel, no weights), the Uruguayan peso 1862–1870 (the law of 1862 has no content in the sources read), the
  Paraguayan peso 1856–1922 (paper). Georgia 1735–1764 goes in at sterling par, from McCusker pp. 227–228 (read in a
  borrowed copy, 2026-12-17): C for 1735–1740, when the bills ran £95–107, and D for 1741–1764.
  By the user's decision (2026-12-17) the bolívar's catalogue start moves from 1871 to 1879 (the venezolano covers
  1872–1879) and the Moroccan franc's from 1881 to 1921, when it replaced the rial (VALIDITY_FIXES).
  New Hampshire 1709–1745 by Bullock's prices of silver in its bills (8s an ounce in 1709 to 35s in 1745, pp. 212,
  222, 230, 238; read from the page images), Connecticut 1709–1712 at the 6s dollar (D), Grenada 1763–1766 at the
  Windward dollar of 8s 3d (D; McCusker doubts it) and the Virgin Islands 1799–1838 at the same dollar, 16 to the
  doubloon (D; Chalmers pp. 73, 76, 82). Georgia 1735–1764 has no rate in Bullock or Chalmers.
  The Sarawak dollar 1858–1897 at the Mexican dollar (C), the Straits' silver dollar before 1898. Still empty: the
  colón 1896–1899 (silver until gold redemption in July 1900, Young pp. 195–196), the gourde 1872–1880 (no par
  before the 5 francs of 1881), the Indies guilder 1817–1853, Georgia 1735–1764.
  The Swiss franc 1799–1849 as the Helvetic franc of 6⅔ g of silver (C to 1803, then D for the cantonal francs).
  Chile's peso 1817–1826 at the Spanish dollar's silver (D), Guatemala's peso in 1870 at 5 francs (C). The Danish
  rigsbankdaler 1813–1818 is left empty: its notes stood far below the silver par.
  The Manchukuo yuan 1932–1934 at 23.91 g of silver and the tögrög 1925–1928 at 18 g (C); the Nepalese rupee in
  1939 at 1.60 to the Indian rupee (D). Wikipedia ("Nepalese rupee") gives two mohars at 1.28 Indian rupees "between
  1857 and 1930"; Rhodes, Gabrisch and Valdettaro (1989, p. 175) give 120 mohar rupees to 100 Indian rupees (1.2),
  dated 1831, 1876 and 1877, which the mohar uses. The tögrög 1929–1954 and the rupee's other years to 1951 are empty.
  Decided by the user, 2026-12-17: the mohar keeps Rhodes's rate (120 mohar rupees to 100 Indian), not Wikipedia's
  1.28, to 1877 (from 1878 it is 1.28, by the user's later choice, R-107); and the mon stays without a conversion, its official rate of 4,000 to the ryō (1609, restated 1700) shown
  only, as events on its line (currency-events.ts).
  Bolivia's sol (1827–1863) from Mitre, El monedero de los Andes (1986, open on the Internet Archive): the colonial
  real to 1829 (C), then the moneda feble of 8 dineros at the old weight (D; discounted up to 35% at the coast).
  Nepal's mohar now runs 1650–1931 from Rhodes, Gabrisch and Valdettaro (1989, the user's borrowed copy): its silver
  by reign to 1834, then 2.4 to the Indian rupee (m0-data-sources.md). The Nepalese rupee's rates for 1932–1951 are
  still wanted.
  The Romanian leu of 1867 had no values until its yearly rates begin in 1882; at the user's word it now holds the
  law's par with the French franc for 1867–1881 (C; English Wikipedia, "Romanian leu": 5 g of 83.5% silver or
  0.29032 g of gold, 20-franc pieces at par for 20 lei). A market series for the leu's paper and silver in the
  1870s (the war years 1877–1878 above all) would replace it.
  The same way, legal pars from each currency's English Wikipedia article now fill the years before its yearly rates:
  the speciedaler at two Danish rigsdaler (1819–1874, in the years the rigsdaler has rates: Clio Infra's series has
  gaps in 1821–1847), and the franc pegs of Switzerland (1850–1851), Greece
  (1868–1876), Colombia (1871–1885, 5 francs), Venezuela (1879–1886), Bulgaria (1881–1889) and Haiti (1881–1912,
  5 francs), with the Tongan pound at par with sterling (1921–1935). Guatemala's franc peg (1870–1894) was replaced
  the same day by the market rates in Young, _Central American Currency and Finance_ (1925), p. 39, at the user's word:
  the peso fell from par with the dollar in 1874 to two to the dollar in 1895, so the legal par overstated it. Young's
  chapters on Salvador, Honduras, Nicaragua and Costa Rica fill those currencies' years before the League of Nations'
  rates too (m0-data-sources.md). Pars whose dates the articles leave open (El Salvador's franc peg, Mauritius's dollar, Macau's pataca, the baht's sterling pegs, the
  Yugoslav dinar's dollar peg, the tögrög's ruble par, Egypt's piastre and Nepal's rupee) are not filled. Three more
  pars filled on 2026-12-16: Ceylon's rupee with the Indian rupee (1872–1884, B), the Gibraltar pound with sterling
  (1898–1926, B), and Macau's pataca with the Hong Kong dollar (1901–1935, C, both silver units until 1935). Puerto Rico's
  peso of eight reales takes the Spanish dollar's silver for 1812–1883 (D). Haiti's first gourde (1813–1869) stayed
  empty until R-136 found rates for 13 years from 1842 (2026-12-24). Portuguese India's
  rupia takes the Mughal rupee's silver for 1668–1834 (D), as the rupee of the rest of India to which it was declared
  equal; Goa's own coins' silver would make it C.
  Mauritius's colonial dollar is now valued at two rupees, 1820–1876 (C, the user's choice), from Chalmers (1893),
  pp. 361–368: reckoned at two sicca rupees from 1810 and "still regarded as consisting of two rupees" after the
  law of 1826 rated it at 4 shillings. The legal rating would differ by about 3% in most years.
  Cologne's albus now runs to 1815 (D, the user's choice), from Metz (1990) as GESIS gives his tables (ZA8055, which
  the user supplied): the albus's silver for 1704–1790 (table A.3.g), and the thaler at 154 albus every year from
  1790 to 1814, 147 in 1815 (table 01), so the albus was still Cologne's money under France. Metz replaces Ebeling and
  Irsigler from 1704 (they agree about 1700, then run 18% below him by 1777). The 1815 link to the Prussian thaler is
  now about 91 albus (it was 106, from 1777's silver).
  The livre of Saint-Domingue (`X-HTL`, 1672–1813) is added, from McCusker (1978), pp. 280–290, in the user's borrowed
  copy: the colonial par of 133⅓ livres to 100 livres tournois (1672–1726), then 150 (C), the Gazette de
  Saint-Domingue's yearly averages for 1764–1774 (B), and the par carried to 1813 at D (1796–1800 were empty until
  2026-12-28, when the app had the franc for them: R-136, §28). It links to Haiti's first gourde at 8 livres 5 sous (1813, C).
  Predecessors, display only: the Danish rigsdaler courant to the Norwegian speciedaler (1.25, B), the Spanish dollar to
  the Costa Rican peso (1, C), the Korean yen to the North Korean won (par, B), the French franc to the Madagascar–Comores
  CFA franc (1.7, B) and to the CFP franc (2.40 in December 1945, B; a duplicate link of 2026-12-15 removed 2026-12-16). Not linked: Haiti's first gourde (it replaced
  Saint-Domingue's colonial livre, not the livre tournois), the assignat ruble (a paper ruble beside the silver one; a
  link would loop), and the Wallachian leu (named after the Dutch lion thaler, not in the catalogue).
- 2026-12-15: five ancient coins for the lineage timeline's gaps (asked by the user through the timeline session), each
  by its metal from English Wikipedia: the Lydian stater (`X-XLY`, 650–501 BCE: electrum of about 14.1 g at 45–55%
  gold, the silver counted at Croesus's 13.3:1, E; Croesus's gold of 10.7 g from about 550 BCE, then 8.1 g, D), the
  Persian siglos (`X-XPS`, 500–330 BCE: 5.4–5.6 g at 97–98% silver, C, then 94–95% by the mid-4th century, D), the
  Seleucid drachm (`X-XSE`, 312–63 BCE, the Attic 4.31 g, D), the Parthian drachm (`X-XPA`, 247 BCE–224 CE, 3.5–4.2 g
  taken as fine, D) and the punch-marked kārṣāpaṇa (`X-INA`, about 600–1 BCE, 3.3 g of silver, D). Display-only links:
  Lydian stater → daric (about 515 BCE), siglos → Athenian drachma (330 BCE, 1.21 by silver, derived), Athenian →
  Seleucid drachm, Parthian → Sasanian drachm (224). Still open: (assays of Parthian drachms: done 2027-01-01, R-184) Seleucid mint weights, the date the Croeseid was lightened, and prices in any of
  these coins.
- 2026-12-15: the Imperial ruble (`X-RUE`) now has values before its yearly rates (1839), by its silver: about 25–26 g
  in 1704–1710 (Spasskii 1962, p. 45, from the 2010 archived copy; Russian Wikipedia), C; 20.74 g by the standard of
  1718 (70 zolotnik fine, 14 rubles 40 kopecks to the 409.51 g pound, derived; English Wikipedia's 28.1 g at 72% is the
  same standard), C; and 18 g from 1764, B. 1711–1717 and 1719–1763 are bridged, E: Spasskii says the silver fell
  gradually until the 1760s. By the user's decision the paper assignat is a currency of its own (`X-RUA`, 1769–1843):
  the silver ruble's 18 g divided by its yearly price in assignat kopecks (Russian Wikipedia's table, after Obruchev and
  Raeff), C, with an informational link at 3.5 to the silver ruble in 1839. Still open: the ruble's standards between
  1718 and 1764 (Uzdenikov or Yukht would give them), and Paul I's brief reform of 1797.
- 2026-12-15: the Prussian thaler (`X-DET`) has Graumann's standard of 1750, 16.704 g of silver (English
  Wikipedia), B, for 1750–1756 and 1764–1820, before its yearly rates from 1821. The Seven Years' War's years,
  1757–1763, are left empty: Prussia debased its own sixth-thalers from 1757 without announcing it, and the
  Ephraimite coins stayed legal, valued in courant, until 1820 (German Wikipedia, "Ephraimiten"). No source here
  gives the war coins' silver year by year.
- 2026-12-15: Frankfurt's gulden of account (`X-DEF`, 1349–1689, D), by the user's decision a currency of its own:
  240 of Metz's Frankfurt pfennigs (Allen–Unger, from Moatsos: each year's average, carried forward; flagged
  interpolated), the gulden being 60 kreuzer of 4 pfennigs (Wikipedia). It gives 12.96 g in 1690 against the Leipzig
  standard's 12.992 g, and an informational 1:1 link joins it to the South German gulden (`X-DES`) in 1690. The
  pfennig gives 9.84 g in 1754 against the convention's 9.744 g, but 11.04 g in 1741–1753 against the Carolin
  rating's 9.9 g. Augsburg's and Munich's pfennigs (Elsas; Jacks) miss 1690 and 1754 by 5% to over 50%, so they aren't
  the same gulden's.
- 2026-12-15: the old Polish złoty (`X-PLO`) now has values before 1807, 30 grosz to the złoty (Wikipedia: approved by
  the Sejm in 1496, 30 grosz "until the 19th century"), from Jacks's grosz series via Allen–Unger, C: Poznań's for
  1497–1600 (0.77 g, so 23 g a złoty, falling to 20 g) and Lwów's for 1701–1771 (3.0–2.9 g; the city was Austrian
  from 1772). Lwów's 1767–1773 matches Stanisław August's 2.9232 g. The 17th century (no grosz series) and 1772–1806
  are bridged, E. Left out: Malbork's grosz (Royal Prussia's own reckoning) and Kraków's "Krakow Gold" (not the
  złoty: it rises from 9.5 g to 15 g while the złoty fell).
- 2026-12-15: the Valencian lliura (`X-ESV`) now starts in 1351, from Hamilton's diner via Allen–Unger, 240 to the
  lliura (C). It joins Feliu's sueldo in 1501 without a step: Hamilton's 0.1674 g in 1495 gives 2.009 g a sou, Feliu
  2.012 g (derived). Allen–Unger's "Aragon Penny" is left out: its 1379 value (0.31 g) is half as much again as 1380's (0.21 g),
  and its source is a bare file name.
- 2026-12-15: from Allen–Unger: Navarre's penny (`X-ESN`, 1351–1451,
  Hamilton; 0.29 g to 0.038 g) and Pisa's lira (`X-ITP`, 1252–1406, Malanima, given by period; to Florence's taking
  of Pisa). Cologne's albus of account (`X-DEA`, 1386–1777, D), by the user's decision, from Allen–Unger's series after
  Ebeling and Irsigler. Their own table (GESIS ZA8014, "Geldwerte", read from a copy in the user's cache) names coin
  reforms behind the jumps of 1494, 1511 and 1566, with alternative values 0.750, 0.520 and 0.472 g (Allen–Unger lists
  1511 and 1566 twice: the source's value and the alternative), and the Raderalbus as the albus of account from 1512.
  The table ends in 1777; Allen–Unger repeats 0.157 g to 1797, so the currency ends in 1777. Metz (1991, Historical
  Social Research, CC BY on SSOAR) checks it: 1.737 g in 1399, 0.178 g in 1784, and high inflation in 1511–1560. Rated
  D for the equal yearly steps, which suggest interpolation between benchmarks. Rahlf (1996, CC BY on SSOAR) gives no
  albus table. Also left out: Naples' carlino (a constant 3.34 g, source unknown), so the Neapolitan ducat before 1734
  stays open; Kraków's "Krakow Gold" (the złoty of account read back to 1144, breaking in 1879); Frankfurt's gulden
  (Elsas: 17.32 g from 1660 to 1799, against the Leipzig standard's 12.99 g of 1690 and the 9.74 g Frankfurt
  adopted in 1754, so another unit), and with it Elsas's Pfund Heller until a second source checks it. Bavaria's,
  Modena's and Rome's series need their units' relations sourced.
- 2026-12-15: cowries, from Hogendorn and Johnson, The Shell Money of the Slave Trade (1986), read by the Chrome worker
  from the user's borrowed copy; two currencies by the user's decision. The Niger Bend (`X-MLC`, renamed, now to
  1900): Table 9.2's 20,000 to an ounce of gold from 1700 to 1820 and 25,000 in 1850, after Ibn Battuta's rate of
  1352 (Table 9.2's 14th-century 8,000 agrees with it within 6%). The Guinea coast (`X-NGC`, 1500–1900, valued
  1700–1895): 15,360–16,000 to the ounce in 1700–50, 25,600–38,400 to 1850, then Lagos's sterling values (Table
  9.4) at the sovereign's gold. All D. Leo Africanus's bracketed 2,667 (c. 1520) and Table 9.4's unclear 1881 are
  left out.
- 2026-12-15: early medieval North India from Deyell, Living Without Silver (1990), read by the Chrome worker from the
  user's borrowed copy: the Gurjara-Pratihara dramma (`X-INV`, 750–1000: 1.83, 1.38, 0.88 g of silver), the Shahis'
  coins (`X-AFS`, 750–1001: 2.3 g, then 1.94 g at D), Gujarat's gadhaiyā dramma (`X-INC`, 940–1299, Pheru's net
  silver by reign) and Delhi's billon (`X-IND`, 1100–1210: 0.55 and 0.5 g), with a link for reading only to the
  tanka at 21 (Pheru). Still open: the Ghaznavid Lahore coins (about 25% of 3.2 g), Malwa's billon, and base gold.
- 2026-12-15: the Abbasid dinar (`X-XAD`, 750–1258) and dirham (`X-XAH`, valued 750–999). Weights from Encyclopædia
  Iranica ("Dinar. ii", "Dirham. ii", the user's copies): 4.25 g, and 7/10 of it. The dinar's gold from Ehrenkreutz.
  JESHO 2 (1959, the user's copy): 96% for 750–812 (121 dinars without a mint name, C); 94% for al-Ma'mun's debased
  coins of 813–832 (median of Table IV, derived, D); 96% for Baghdad 833–945 (C); 92.5% for 1214–1258 (13 coins, D,
  as the weight had no standard after 974). JESHO 6 (1963), read from MMIE's transcription by the user's decision:
  93% for 946–999 (C) and 64% for 1000–1055 (D). No values 1056–1213 (added 2027-01-01, R-194). The dirham at its weight taken as fine, D,
  until it was debased in the 11th century. Links for reading only from the Umayyad coins at par. Still open: dirham
  assays.
- 2026-12-14: Chinese cash in the late Tang (`X-CNW`): gold at 8,000 cash a Tang ounce of 37.3 g in 836–859 (Zhao Lin,
  in Peng p. 282), D, which joins the high Tang point (734) to the Song (980). Eastern Han to Sui (9–712) is left open:
  Peng's gold prices there are undated ("Possibly it was a Three Kingdoms, Jin or still later price").
- 2026-12-14: the doubtful Allen–Unger series, followed up from other sources. Frankfurt's "gulden" (17.3 g) is not
  the gulden of the time; added instead the South German gulden (`X-DES`, 1690–1875), from Wikipedia's standards: the
  Leipzig 12.992 g from 1690, 9.9 g by the Carolin (C, 1741–1753), 9.744 g from 1754, 9.524 g from 1807, 9.545 g from
  1837 and 9.524 g from 1857, B, into the mark at 7/12 gulden. Naples: the carlino's 3.34 g (source unknown) does not
  fit the 27.50 g piastra of 12 carlini, so is not used; added the Two Sicilies ducat (`X-ITN`, 1816–1861) by the law of
  1818, 19.119 g of silver, B, which agrees with the lira's 5.1 to the piastra within 0.1%. Brazil: Allen–Unger's colonial real (0.7 g of silver) is a different unit; the Brazilian real
  (`X-BRS`) now starts in 1747, when the gold peça was raised to 7,040 réis in Brazil, B (Wikipedia), within 8% of the
  1808 rate. Cologne's albus: Allen–Unger's figures fall to 0.03 g by 1600, a tenth of what the Reichstaler of 78 albus
  (Jülich-Berg, 1620, German Wikipedia) implies; not added, still open.
- 2026-12-14: the Brabant groot (`X-BEB`, 1363–1601), C, van der Wee's series in Allen–Unger: a third of the
  1.63 g stuiver from 1435 (Wikipedia), and two-thirds of Munro's Flemish groot in 1466–1484, within 3% (derived).
  Added as the groot itself: no source found here names a Brabant pound of account and its divisions.
- 2026-12-14: the Flemish pound of 240 groten (`X-BEG`, 1300–1484), B, from Munro's table of the groot's pure silver
  at each of 35 mint ordinances, 1300–1482 (Working Paper 361, 2009, Table 1A; his 1988 _Explorations in Economic
  History_ article, Table 4, agrees), each year taking the ordinance in force on 1 July. It replaces Allen–Unger's
  Flemish groat, which matches Munro to 1% until 1392 but misses the changes of 1409–1428 and runs 40–50% above him
  from 1434. The Wallachian leu is carried from 1832 to 1866 at the Organic Regulation's rating of the gold ducat,
  31 lei 20 para (Romanian Wikipedia, "Romanat"), 0.1093 g of gold (derived), C; within 1% of Popa's 1831.
- 2026-12-14: the Wallachian leu (`X-ROW`, 1774–1831), Romania's money of account before the leu of 1867, in gold from
  Popa's series in Allen–Unger, C (40 para to the leu, derived from his two series). It runs 1.3 to 3 times the Ottoman
  kuruş's silver at 15.5 to 1, so it is not the piastre under another name. Still open: a source that describes the
  leu of account directly (Romanian Wikipedia only gives the name's origin).
- 2026-12-14: the lliures of Catalonia (`X-ESB`, 1491–1808), Valencia (`X-ESV`, 1501–1800) and Majorca (`X-ESY`,
  1500–1800), 20 sous each (Catalan Wikipedia), from Feliu's sueldos in Allen–Unger, C. Check: the 18th-century lliura
  of "2,67 pessetes" is about 12.0 g of silver (derived); Feliu's is 12.8 g in 1800. Not used from Allen–Unger: the
  Flemish groat (source unknown; 1.14 g in 1434, where the reform of 1434 made it 0.815 g, as the guilder's series
  has it); the Portuguese réis of Godinho, 1750–1855, which sit a steady 22% below the yearly rates from 1801:
  the silver coin was undervalued against the gold. The user chose gold for the real before 1801: the peça of 13.145 g
  at 6$400 réis, 1722–1800, B (Wikipedia), about 733 réis to the dollar (derived), against 883 in 1801 after the
  paper money of 1797.
- 2026-12-14: four European units of account from Allen–Unger's Currencies table, C: Vienna's pound of 240 pfennigs
  (`X-ATP`, 1354–1753, Pribram; equal to 60 kreuzer every year, and 11.7 g in 1754, the convention gulden's; gaps
  1458–1460 and 1619–1623), the Danish mark of 16 skilling (`X-DKM`, 1541–1712, Christiansen and Friis–Glamann; gaps
  1564–1571 and 1700), and the lire of Genoa (`X-ITG`, 1252–1797) and Milan (`X-ITM`, 1252–1806) (Malanima; 4.17 g in
  1746 against Wikipedia's 4.19 g, and 3.50 g in 1806 against 3.45 g from the conversion). Display-only links to the
  gulden (1:1, 1754) and the rigsdaler courant (6 marks, 1713). The gulden (`X-AHG`) now has the convention standard,
  11.6928 g, for 1754–1796 (Wikipedia, B; Pribram within 0.2%). For 1797–1857 the user chose the paper gulden over the coin: Pribram's series, C (the Bancozettel to 1810, then
  Wiener Währung; the series steps up in 1811 and again in 1858, where the unit changed). Still open: Sweden before
  1777 (Allen–Unger's riksdaler is the coin's fixed silver, not the unit of account).
- 2026-12-14: Mesoamerican cacao (`X-MXC`, money "by at least 400 BC" to 1821) added, valued only at Viceroy Velasco's
  official rate of 17 June 1555, 140 beans to the real (Seeger, _The Americas_ 35(2), 1978, p. 172), 1555–59, C:
  0.0228 g of silver a bean (derived). The user chose this over Seeger's other figures: Simpson's undated 80–100 to the
  real (p. 171), Herrera's 200 "among the Indians", and 40 to the real in 1560 (p. 182). No metal value before 1555.
  Then Humboldt's rate for 1803–04 (_Political Essay_, 1811, vol. 3, p. 26: six beans to the sou, twelve sous to the
  half real, so 144 to the real, derived), C; and the counting units (Seeger pp. 171–172): the zontle of 400, the
  xiquipilli of 8,000 (Riva Palacio's 24,000 noted) and the carga of 24,000. Seeger's 1560 rate of 40 is from a Mixtec
  codex (Berlin, on Yanhuitlán), regional, so not used. Then Gibson, _The Aztecs Under Spanish Rule_ (1964), borrowed
  on the Internet Archive and transcribed by the Chrome worker, checked against the page images: p. 358's ratios by
  period (200 and 180 to the real in the middle sixteenth century; 150, 100, 80 late; 140, 120, 80, 60, 50 in the
  seventeenth; 80 at the end of the colonial period) as ranges at D, 1540–54, 1575–1600 and 1601–1700, each valued
  at its geometric middle (the user's choice); and p. 128's 1610 rate at Xochimilco, about 400 to the peso, so 50 to
  the real, C. Gibson's 80 at the end disagrees with Humboldt's 144, which stays; both are in the note. Then two of
  Gibson's own sources, out of copyright: Gage (1648, chap. XII, Mexico "the yeare 1625"), 120 or 140 large beans or
  200 small to the real, C, 1625; and Gemelli Careri (_Giro del mondo_, vol. 6, 1699, p. 55; in Mexico from January
  1697), 60 or 80 to the real "as the price of cacao is high or low", C, 1697. Clavigero's _History of Mexico_ (1787)
  gives no rate. Thompson's paper was not found online. Still open:
  Thompson, "Notes on the Use of Cacao in Middle America" (1956), Gibson's source for eighteenth-century prices
  (pp. 97 ff.), for 1701–1802; and Pradeau's _Numismatic History of Mexico_, Seeger's source for 1555.
  2026-12-28 (R-136): searched again for 1701–1802 without a dated rate; the books read are in [R-136, §32](investigations/R-136-silver-pesos/REPORT.md).
  Costa Rica's cacao peso (`X-CRM`, 1699–1817) was added there.
  Later the same day: 160 to the real in 1763–68 (Covarrubias, 2000) and 128 in 1777 (Viera, in Miño, 2013), C, and 1718–35 from the price of a pound of cacao
  (Quiroz, 2014), D ([§33](investigations/R-136-silver-pesos/REPORT.md)). Leads: a decree of 1591 at 150 to the real (Zavala, 1987), and Nicaragua's cacao money to 1869.
  Then 39 years of 1701–1818 from the price of Tabasco's cacao at Veracruz (Ruiz Abreu, 1994), D and E, and 1741, E (§34 there). The same day `X-HNP` 1863–65 was filled with a rough estimate (E), between the copper peso's last known rate and its metal; a dated rate would improve it.
  2026-12-29: nine goods that were money (`X-MXQ`, `X-MXH`, `X-BOC`, `X-PYH`, `X-CLT`, `X-COT`, `X-BBS`, `X-AGS`, `X-USB`), cacao in
  1528, 1536 and 1540, and Mexico's and Potosí's day wages (§35 there). Prices of people were weighed and not used. Leads: the
  edition of the _Información_ of 1554 (Scholes and Adams, 1957) for cloaks.
  2026-12-29: seven more goods (`X-MAI`, `X-USK`, `X-USL`, `X-USY`, `X-VER`, `X-BRA`, `X-BRP`; §36 there). No rate was found for
  axe-money in Ecuador and Peru, Chumash beads or Quito's _chaquira_. Leads: New England cod (Felt), Pará's cacao, clove and
  sarsaparilla (Lima 2006, p. 42), Carolina and Creek deerskins (Braund), and James Kenny's Fort Pitt journal.
  2026-12-29: better rates for `X-USK`, and `X-USH`, `X-USF` and `X-BRK` added (§37 there). Still no rate for axe-money in
  Ecuador and Peru, Chumash beads or Quito's _chaquira_. Leads: the full text of Montalvo-Puente and others 2026, the
  Pittsburgh Waste Book of 1759–60, the Fort Wayne trading house's records, and Braund on the Creek trade.
  2026-12-29: `X-USS` (Carolina's trade deerskins) and `X-USM` (Chumash beads) added, `X-USK` valued from 1759, and 42 American
  currencies given map colours of their own (§38 there). The axe-money study was read in full and gives no rate. Leads: Woodward
  1934 for Hill's bead rate, Salomon 2011 (pp. 176–178) for Quito's axes.
  2026-12-29: `X-USS` valued yearly from 1732 from _The South-Carolina Gazette_, `X-USB` to 1897 and `X-BRK` to 1750; the
  goods' areas on the map cut to where they were used, and the thirteen colonies' pounds recoloured (§39 there). Leads: a
  price of deerskins for 1719–31, and Gallica's yearly reports on the colonial banks for `X-GPF`, 1862–82 (E).
  2026-12-31: `X-USK` valued from 1806 to 1811 from the Fort Wayne trading house's account book, and `X-BRK` yearly from 1730
  from Alden 1976 (§40 there). Gallica's reports on the colonial banks give no rate for `X-GPF` before 1883 (E stays).
  2026-12-31: axe-money searched again ([axe-money.md](investigations/R-136-silver-pesos/axe-money.md)). `X-ECQ` added: the Quijos'
  strings of bone beads, east of Quito, 1577–95 (D, E). Still no rate for axe-money in Ecuador and Peru, and no estimate made, as it
  would mislead.
  2026-12-31: Ortegón's report on the Quijos read in print (Oberem 1958), and `X-ECQ` carried on to 1604 (E). `X-COQ` added: the Pastos'
  fathoms of bone beads, two gold tomines in 1570 (D), 1558–71 (Salomon 2011). Leads: Lobato de Sosa's memorial of about 1595 (Landázuri,
  1989, to p. 388), and the price list of 1570 itself (AGI, Quito 60:2, f. 217v).
  2026-12-31: Calero 1997 read. `X-COQ` carried on to 1616, when payment in beads was ended (E), with a day's work in it (E). `X-ECQ`: a
  string was a week's pay for forced work about 1595, now in the range of its day's work. Leads: Oberem's _Los Quijos_ (1980), free from its publisher, for the memorial.
  2027-01-01: Oberem's _Los Quijos_ (1980) and Gutiérrez Marín's _Baeza_ (2002) searched for the beads. Oberem confirms the tomín and the week's pay, for carrying firewood and fodder. The strings
  given in 1604 went towards what officials called a loan to the king; historians call it tribute or a special tax. `X-COQ` still has no picture, as the beads from graves can't
  be tied to the money with reasonable certainty. No rate changed. Leads left: Landázuri (1989) and the archive's papers.
  2027-01-01: bead pictures searched again. `X-ECQ` shows a string of bone beads from the Quijos' country (Paris, as fair use, the user's decision). `X-COQ`: still none. Berkeley's necklace from a Carchi grave is of shell and has no photograph (OUTREACH 38); Groot and Hooykaas (1991) have one bone bead, of about the 6th century. A shell string attributed to Nariño (Museo del Oro, K01110) is in the gallery, and not the main picture (the user's decision).
  2027-01-01: Cárdenas-Arroyo's _Arqueología del valle de Atríz_ (2020) read. It names bone beads from Maridíaz, in Pasto, without a picture, grave or date (OUTREACH 39). Its one dated grave with shell beads is of 1324–1440, so shell in the money's time is no longer supported. No rate or picture changed.
  2027-01-02: looked for again, without a picture. The governor of Otavalo's report of 1582, on a district that took in the Pasto towns of Carchi, says "chaquira de hueso blanco ó colorado"; it is now in the app's note. Salomon's quotation from Cieza for the Pastos is about Cali.
  2027-01-02: Bernal Vélez's thesis (1998), from the tribute books, read. It takes the bone beads of 1582 as the Pastos', and doubts that beads were money before the Spaniards; the app's note now says so. No price of beads, fineness or picture in it. No rate changed.
  2027-01-02: Landázuri's book (1995) read, free from its publisher. The will of 1606 has red beads, without a material or price. It confirms the tomín as an eighth of a peso. A lot of beads sold for four reales in 1596, without a quantity. No picture of beads. No rate changed.
  <a id="r-044"></a>

**Closed 2026-12-24 by Claude Code** (commit `R-037, …: …`). A verdict for each chain the question names:

1. **Muscovite denga and kopek: added.** `X-RUM` for 1400–1703 and `X-RUG` before it, with a link for reading only to `X-RUE` in 1704. Prices: not now, as Mironov's and Korchmina's workbooks state no licence.
2. **Chinese cash and tael: added.** `X-CNW`, `X-CNL` and `X-CNT`. Without a value: 9–712, 756–835 and 860–959, where Peng
   gives no usable price of metal.
3. **Maria Theresa thaler: added.** `X-ATT`, 1741–1945. The State Bank of Ethiopia's bullion price of 1945 was not found and isn't
   needed, as that link is for reading only.
4. **Islamic dinar and dirham: added as separate regional coins, not one chain.** `X-XUD`, `X-XDH`, `X-XAD`, `X-XAH`, `X-EGF`,
   `X-EGM`, `X-EGA`, `X-XAM` and `X-XAK`. No price index;
   the wheat prices found for Egypt are in "In wheat" ([R-088](#r-088)).
5. **The Rhenish gulden's successors: added.** `X-DEI`, `X-DEF` and `X-DES`, with links for reading only from `X-XRG`.
6. **Spanish prices (Hamilton): later, and no longer blocked.** Hamilton's nominal prices are in the Allen–Unger file the
   project already uses under CC0. Now [R-152](#r-152).
7. **The Venetian ducat's prices: later, and now open.** A paper of 2026 under CC BY 4.0 has yearly indices for 1390–1790; its
   numbers are in a supplement that has to be downloaded by hand. Now [R-153](#r-153).

The open points above about weights and assays would refine currencies already added; none is needed for these verdicts.

### R-044 · The English penny: estimated stretches and prices

Codex filed the [Edgar reform handoff](investigations/R-044-english-penny-evidence/HANDOFF.md) on 2026-12-09.

P3 · Suited to: Codex · Origin: [deep-history-backlog §2.3, §6](deep-history-backlog.md#23-english-penny-c-7801209-silver-and-sparse-prices); [m5/english-penny.md](m5/english-penny.md)

**Integrated 2026-12-10 by Claude Code** (commit `R-044: …`), as the user decided: a `PENNY_STANDARDS` entry for
Edgar's reform, 973–975, 1.55 g (Lyon 2012 p. 17, re-read) at 95.07–96.09% silver (Metcalf and Northover 1986,
nos. 418–423, re-read), D: 1.48 g, 2.8% under the interpolated figure it replaces at 973. The pre-reform 57% is held
(one region; Chester shows 85.5%). Lyon's volume is CC BY-NC-ND 4.0; only figures and short quotes are used. Open:
the later intervals and price evidence the handoff lists.

- **Question:** The penny's silver is estimated for 797–850, 940–988 and 1088–1128, with no quotable figure in the
  sources read; Edgar's reform (c. 973) has no open source for its standard. Find quotable weights and fineness,
  and price points before 1209 beyond the serjeant's penny of the 1160s.
- **Acceptance:** S1–S5.

**Integrated 2026-12-24 by Claude Code** (commit `R-032, R-036, R-040, R-044, R-045, R-046: …`): thirteen stretches of 976–1152 at D, from Lyon's weights and
Metcalf and Northover's assays; see m0-data-sources. The price part is met by the Pipe Roll wheat of 1177–1185 (R-088).

**797–839, integrated 2026-12-24 by Claude Code** (commit `R-044: the penny of 797–839…`): 1.36 g (Lyon 1969, p. 213, "The coins of the Kentish mints from the early ninth century have a median weight of about 21 grains") at 90% silver
(MacKay 2015, p. 131, "a typical silver content of c.90% has been noted before 840"): 1.22 g, D. **Still open, no source found:** 840–851, when the debasement had begun (interpolated to Burgred's
0.89 g; Lyon gives mid-century coins of Wessex and Mercia 1.30 g, but no fineness is given for those years); and 940–972, where Lyon says only that "barely one in ten of the weights of Eadred's coins in BMC exceeds 24-0 grains", and
the pre-reform 57% is held by the user's decision. Blunt, Lyon and Stewart 1963 gives no weight standards; Naismith 2012 has no open copy.

**846–851, integrated 2026-12-24 by Claude Code** (commit `R-044: Berhtwulf's penny…`): fineness was given after all, in MacKay 2015: “a single coin of Berhtwulf, which tested at 76.1% silver” (p. 130, note 188: “c.846–51”) and “the 75% silver noted by Metcalf and
Northover for a coin of Berhtwulf”, similar to a Rochester penny of Æthelwulf (p. 118, note 133). At Lyon's 1.30 g that is 0.98 g, D (two coins). It was 1.03 g falling to 0.92 by interpolation.

**940–959, integrated 2026-12-25 by Claude Code** (commit `R-044: the penny of 940–959…`), all D and derived:

| Years   | Gram of silver | Was  | Weight                                                                                                                                | Silver                                                                |
| ------- | -------------- | ---- | ------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------- |
| 940–945 | 1.32           | 1.48 | 1.55 g: the weight standard of the Rome (Forum) hoard "in most regions", which "persisted into Eadmund's reign" (Metcalf 1992, p. 90) | 85% (Metcalf 1992, p. 64: averages "declining to around 85 per cent") |
| 946–955 | 1.22           | 1.48 | 21.5 grains: our median of Eadred's 107 whole coins in the British Museum's catalogue (1893, pp. 144–155)                             | 85–90% (Wikipedia, "Eadred", after Naismith 2014)                     |
| 956–959 | 1.18           | 1.48 | 20.3 grains: our median of Eadwig's 32 whole coins there (pp. 158–162)                                                                | 85–95% (Wikipedia, "Eadwig", after Naismith 2014)                     |

The catalogue prints no weight for a chipped, broken or pierced coin (13 of Eadred's 120, four of Eadwig's 36), so those are out. The weights, read from the page images, are in
[data/](investigations/R-044-english-penny-evidence/data/bmc-1893-eadred-eadwig-weights.csv). Checks: Lyon's "barely one in ten" of Eadred's over 24.0 grains is 8 of 107 here, and Wikipedia
(after Blunt, Stewart and Lyon 1989) puts the fall by Eadred's time at about 3 grains from 24. Against the silver: "The coinage varies widely in fineness", with one moneyer's two coins of a type
at 34% and 92% (Kruse and Tate 1992, p. 318, after McKerrell and Stevenson 1972), and Forbes and Dalladay's two c. 950 coins from the Chester area had 80.3 and 77.8%. So single coins could be far baser.

**What is left:**

- **840–845**, interpolated (E) from 1.22 to 0.98 g. Kruse and Tate (p. 304, after Metcalf and Northover 1989) give only 61% to 90% silver for "the middle three decades of the ninth century", which the
  interpolation keeps within. **What would settle it:** Naismith, _Medieval European Coinage_ 8 (Cambridge, 2017; [publisher](https://www.cambridge.org/9780521260169)), from p. 151, "The age of
  Ecgberht and Æthelwulf (825–c. 854)". A search engine's summary of an unauthorised copy, which was not opened, says Canterbury's silver fell from the start of Æthelwulf's reign and
  Rochester's from the mid-840s: **unverified**. The book needs a library, as do Metcalf and Northover 1989 (pp. 118–119) and Naismith 2011 (vol. II, p. 129 and Table IIa, which MacKay 2015 cites for Wessex).
- **960–972**, Eadgar before his reform, interpolated (E) from 1.18 to 1.48 g. The same volume's pp. 193–195, "Metrology and fineness", would settle it.
- **Tried on 2026-12-25:** the British Numismatic Journal's contents list for volumes 1–86 and its subject lists (no title on the silver of 840–845 or 946–972); Oxford's repository
  (three papers, none on these years); OpenAlex for the closed works (no open copy). CORE and King's College London's repository
  have a bot check and were left, so no copy of Naismith's "Prelude to Reform" (2014, p. 69) was read. The Society of Antiquaries of Scotland's journal site refuses AI agents, so the Archaeology Data Service's copy was read. The British Numismatic Society is putting its
  out-of-print Special Publications online; no. 8 (Naismith 2011) is out of print and not yet there.

**Evidence on the held 57% (nothing changed), and on 899–939 (changed)**

1. **Eadgar before his reform, 960–972.** The decision to hold the 57% stands. New evidence on it: Kruse and Tate (1992, p. 318) say of Eadred's, Eadwig's and Eadgar's pre-reform coins that "The coinage varies widely in fineness, with some as
   fine as previous issues, but many which are very base". Wikipedia ("Edgar, King of England", after Naismith 2017, p. 15) says that "A few less fine coins were produced in the 950s, and the number increased significantly in Edgar's pre-reform
   coinage". So the country's coins were getting worse, though neither gives an average. The app's estimate now rises through these years, from 1.18 to 1.48 g, which is probably too high. **Options:** (a) leave it, at E, until pp. 193–195 of
   Naismith 2017 are read (recommended); (b) hold Eadwig's 1.18 g to 972, at E.
2. **Edward the Elder and Æthelstan, 899–939** (1.54 and 1.48 g, D). They stood on Blunt's weights (1974) at an assumed 91.4% silver. The Forum hoard has a later weight and tested silver for them too: a standard of about 1.55 g in all
   three reigns (Metcalf 1992, p. 90; 203 of Edward's coins and 363 of Æthelstan's), at about 90% falling to 85% (p. 64). **Decided 2026-12-25 by the user** (commit `R-044: the penny of 899–939…`): 899–939 are on the same basis: 1.40 g for Edward (90%) and 1.36 g for Æthelstan (85–90%), D.

**Reviewed by Claude Code, 2026-12-25:** Eadmund was first put at 1.22 g, from the average of his 197 coins (1.44 g). Metcalf (p. 90) finds the average misleading, as a few light and broken coins pull it down, and takes the commonest weight as the standard,
so that is used.

**Closed 2026-12-25 by Claude Code** (commit `R-044: the penny of 840–845…`). The user supplied Naismith's _Medieval European Coinage_ 8 (2017).

- **840–845: added**, 1.11 g, D: Lyon's 1.30 g at 80–90% silver (Naismith, p. 153). This replaces "What is left" above.
- **960–972: stays interpolated, E, and nothing more is expected.** Naismith (p. 195) says the fineness is "poorly known" and gives no average, only "considerable variation" under Eadgar. His weights (medians of 1.42–1.49 g at major mints) can't
  give silver alone.
- **899–945: not changed.** Naismith's round figures would give 3 to 6% more silver than Metcalf's, which the user chose; see m0-data-sources.md, "The English penny".

<a id="r-045"></a>

### R-045 · Frankish deniers: what is left

Codex filed the [Frankish denier handoff](investigations/R-045-frankish-denier-evidence/HANDOFF.md) on 2026-12-09. Louis the Pious, Nevers and account-law findings are in review. Broad West Frankish and cross-metal work remain open.

**Louis the Pious integrated 2026-12-10 by Claude Code**, after the R-064 fix (commit `R-045: …`): the standard
splits into class I, 814–817 (1.7 g, 92.3%), and class II, 818–821 (a nominal 1.8 g, 93.3%, C; Devroey 2015, Table 1
p. 183, Table 2 p. 188 and the hedged p. 198, re-read from the text). Class III still starts in 822, as in Devroey's
Table 2; the review ledger's 823 had no support. 100 deniers of 818–821 are 167.94 g of silver. **Not integrated:**
the 1647 parisis rule (the data model has no account notes for `X-XLT`), the Nevers assays (a local issue), and the
806 and 829 prices (they wait on a gold:silver ratio, R-032).

P3 · Suited to: Codex · Depends on: R-032 (for the prices) · Origin: [deep-history-backlog §2.4](deep-history-backlog.md#24-carolingian-and-frankish-deniers-c-670c-900); [m5/frankish.md](m5/frankish.md)

- **Question:** Louis the Pious's possible 1.8 g of 816/8–822; the 10th century's decline after 877; a quotable
  open source for livre parisis = 1.25 livres tournois; a Merovingian denier weight from a scholarly open source.
  Prices already found but not used (806, 829, the Reims wage) need a gold:silver ratio for 800–1070 (R-032). A ratio for
  698–983 is shipped since 2026-12-15 (R-032), so they could now be used.
- **Acceptance:** S1–S5.

**Done 2026-12-24 by Claude Code** (commit `R-032, R-036, R-040, R-044, R-045, R-046: …`): the 806 and 829 prices and the Reims commutation are checks, not points: the
app's 5.27 l of wheat a denier in 806 and 4.83 l in 829 lie between what they imply (m0-data-sources). Livre parisis is shipped
(`X-XLP`). Lafaurie 1982 (p. 29, Persée) gives the Merovingian denier 1.35 g, as shipped. The decline after 877 is dropped: Devroey
(p. 204) describes irregular weight and fineness and lost royal control, and a search found no royal standard for 877–987.

<a id="r-046"></a>

### R-046 · Prices for the livre tournois

P2 · Suited to: Deep Research, then Codex · Origin: [deep-history-backlog §2.4, §3](deep-history-backlog.md#24-carolingian-and-frankish-deniers-c-670c-900)

**Decided 2026-12-10 by the user** (commit `R-013, …: …`): Allen–Unger stays registered as CC0 1.0, the licence of the legacy DANS deposit (doi:10.17026/dans-zsu-xavf) the cached files match byte for byte; the migrated deposit (doi:10.34894/IPVXMW) says CC BY-SA 4.0, noted in `sources/index.ts`. Sent back: Hoffman et al. Table 4B is in silver, not livres.

- **Question:** The livre tournois has its silver 1258–1795 but no price series. Assess Hoffman et al.'s French prices
  (GPIH) and d'Avenel (with care): licence, coverage, units, and agreement with Allen–Unger's Paris rows.
- **Acceptance:** S1–S5.
- **Partial handoff:** [Verification and decisions](investigations/R-046-livre-tournois-prices/HANDOFF.md).
- **Integrated in part 2026-12-11 by Claude Code** (commit `R-046: …`): France's prices now start in 1500, from
  Allen–Unger's Paris commodity prices (CC0; source `allen-unger-paris`), built as Japan's and England's indices are:
  38 series by source and good, in six weighted groups (grain 4, drink 1.5, dairy, meat, fuel 1, other 0.5); livres
  tournois to 1790, francs (× 1.0125 livres) from 1797; sources that run across the Revolution (Labrousse's wheat,
  Lachiver's wine, Husson's beef, Chabert's salt and sugar) carry the level. Chained to Clio Infra over 1798–1870,
  within 13% a decade (12% low in the 1820s, otherwise within 8%). C where at least four groups are priced (80
  years, mostly from 1727), D otherwise (mostly grain and wine, before 1727). 1791–1796, when prices were paid in
  assignats, lie between 1790 and 1797, D. The livre tournois now has `economy: 'FR'`, so it converts by prices.
  - **Left out:** d'Avenel's rows (he restated prices in francs of his day by their silver; the database labels
    them livres) and every 1791–1796 price. Allen–Unger's French _currency_ rows stay unused (`m5/frankish.md`);
    this uses only its nominal prices, which Codex matched to Hoffman's to four decimals.
  - **Paris stands for France,** as southern England stands for England and Kyoto, Osaka and Edo for Japan. R-055's
    question (cities as economies) is still open; this follows the existing practice.
  - **Still open:** Hoffman et al.'s own baskets (GPIH) as a check, and d'Avenel's original prices.

**Done 2026-12-24 by Claude Code** (commit `R-032, R-036, R-040, R-044, R-045, R-046: …`): d'Avenel's rows are in livres of their time, not francs, against what "Left
out" says above: his tables print both, and the database has the old money. His beef and wine are now in the index; 1708–1709 are
D, as the beef price changes source. Hoffman et al.'s worker's basket is within 2% in the 1550s and 1600s and 21% below in the 1650s
(check only). His pepper, vinegar, coal and cloth rows are unchecked and unused. See m0-data-sources.

<a id="r-047"></a>

### R-047 · The denarius's silver reign by reign

P2 · Suited to: Deep Research, then Codex · Origin: [deep-history-backlog §2.7](deep-history-backlog.md#27-denarius-211-bce215-ce); [m5/golden-refs.md R12](m5/golden-refs.md)

**Integrated in part 2026-12-09 by Claude Code** (commit `R-047: …`): Rodrigues et al. (2011) p. 986, "the Roman
mint changes in AD 100 to a standard of 80%", is cited at the 100 CE standard (`rodrigues-2011` in `BOOKS`, quoted
only: the PDF carries the publisher's copyright, though Zenodo gives CC BY 4.0). Values and tiers unchanged; golden
test pins 99 CE 9.60384 and 100 CE 8.53679 XAG per 100 denarii, tier B. Open: issue weights (Woytek's paired table)
and the reigns after 117.

- **Question:** The denarius's weights are Wikipedia's ranges, joined (E) between reigns. Find quotable weights and
  fineness by emperor from Walker's _Metrology of the Roman Silver Coinage_ and Butcher and Ponting's
  _Metallurgy of Roman Silver Coinage_ (2014), or open summaries of them, for 64–300 CE.
- **Acceptance:** S1–S5; a table by reign to compare with golden-refs R12.
- **Partial handoff:** [Verification and decisions](investigations/R-047-denarius-metrology/HANDOFF.md).
- **Integrated in part 2026-12-11 by Claude Code** (commit `R-047: …`): 107–214 by reign, from a University of
  Oregon course table (klio.uoregon.edu/maps/re/debasement2.htm, archived 2015-07-10; the site now answers 403 to
  every request, robots.txt included). Unsigned; its figures look like Walker's surface analyses: 89% for 107–148,
  where the assays give 80% from 100. **The user's decision (2026-12-11):** keep each period's weight and change in
  fineness, scale the fineness by 80/89 (**derived**), tier D, with the table's figures in each note. Eleven periods,
  2.57 g of silver a denarius in 107–147 down to 1.50 g under Caracalla (212–214); the 200 CE point (at most 1.9 g,
  Wikipedia) goes, its "under 60% by 200" now cited at 196–211 (50.8% scaled). Golden test in `golden.test.ts`.
  The table's 193–241 denarius and 238–274 antoninianus rows aren't used: the app follows the antoninianus from
  215 (Marussi; Estiot and Mairat). **Still open:** Butcher and Ponting, "The beginning of the end? The denarius in
  the second century" (_NC_ 172, 2012, pp. 63–83; JSTOR 42678930, not free), whose assays would replace the
  scaled table; and weights by issue for 64–100.

- **Done 2026-12-24 by Claude Code** (commit `R-047, …`). Butcher and Ponting (2012) is free from the Royal Numismatic
  Society, and its assays replace the scaled Oregon table: 2.72 g of silver for 100–117 (B), 2.64 g for 138–154 (C), 2.41 g
  for 156–160 (C) and 1.48 g from 194 (D). Weights by issue for 2 BCE–99 CE come from their book's Appendix 1 (2015,
  p. 701). Table by reign: [m0-data-sources](m0-data-sources.md), last section. Weights from 193 are still the unsigned
  table's (D). Later years are R-049's.

<a id="r-048"></a>

### R-048 · Roman prices and wages as points

P2 · Suited to: Deep Research · Origin: [deep-history-backlog §2.7](deep-history-backlog.md#27-denarius-211-bce215-ce); [m5/grain-wages.md §2](m5/grain-wages.md)

Codex checked the [Deep Research report](investigations/R-048-roman-price-wage-anchors/2026-12-08-R-048-research.md) on 2026-12-08. The [partial handoff](investigations/R-048-roman-price-wage-anchors/HANDOFF.md) records local wheat benchmarks and the disputed military pay estimates. Daily wage evidence, local measures and reuse review remain open.

- **Question:** Price and wage points outside Egypt, as anchors with spans: legionary pay (225, 300, 400, 600
  denarii a year), Scheidel's wheat wages (_JESHO_ 2010), prices in Duncan-Jones, Rathbone, Temin and Harl. Also
  record what it would take to get the non-free books listed in deep-history-backlog §2.7 (for the user to decide).
- **Acceptance:** S1–S5.

- **Done 2026-12-24 by Claude Code** (commit `R-047, …`), as notes with no new point. Roman Egypt's wheat notes to 199 CE now
  say what wheat cost elsewhere (Rathbone and von Reden, Table 8.2), and Rome's wage note gives a legionary's 225 and 300
  denarii a year. The later rises are disputed and stay out. Scheidel's wheat wages are worked out from data the app has.
  Of the books in §2.7, Rathbone and von Reden is held; Duncan-Jones 1994 only in part; the rest and how to get them
  are in the Deep Research report, section 6.

<a id="r-049"></a>

### R-049 · The third century: antoninianus and Egypt's inflation

P3 · Suited to: Deep Research · Origin: [deep-history-backlog §2.6](deep-history-backlog.md#26-diocletian-and-the-3rd-century-collapse-215309)

Codex checked the [Deep Research return](investigations/R-049-antoninianus-egypt-inflation/2026-12-08-R-049-research.md) and filed a [partial handoff](investigations/R-049-antoninianus-egypt-inflation/HANDOFF.md) on 2026-12-08. The Weklice measurement is verified and the app baseline is replayed. Separate bulk-coin regimes and the Egyptian price transition remain open.

- **Question:** Quotable silver contents for 244–266 (Estiot's chart has no text to quote), and evidence for treating
  Egypt's 3rd–4th-century price rise as a high-inflation episode (Rathbone): where it starts and ends, and stable
  years either side.
- **Acceptance:** S1–S5.

- **Done 2026-12-24 by Claude Code** (commit `R-047, …`). Nine points at D for 244–267, 0.838 to 0.085 g of silver a denarius,
  from Pannekeet's self-published averages of Le Gentilhomme (1962), at the app's tariff of 2 denarii, which the author
  doubts (said in each note). Egypt's inflation ran from about 312 to the 360s or 370s, stable at the Edict's price for
  304–311 and in gold after: a note, since an episode needs a price index. Le Gentilhomme's article (Persée, by hand)
  would check the averages; it isn't needed to close.

<a id="r-050"></a>

### R-050 · Byzantine and Merovingian gold: what is left

Codex filed the [handoff](investigations/R-050-byzantine-merovingian-evidence/HANDOFF.md) on 2026-12-09. The printed inventory contains 101 records. Merovingian gold, stavraton and Byzantine wage remain open.

P3 · Suited to: Codex · Origin: [deep-history-backlog §2.5, §6](deep-history-backlog.md#25-late-roman-and-early-byzantine-gold-309c-700); [m5/byzantine-gold.md](m5/byzantine-gold.md)

**Integrated in part 2026-12-09 by Claude Code** (commit `R-050: …`): the 800–1070 wheat note now calls the price
the usual one and the measure the sea modios (modios thalassios, Morrisson and Cheynet p. 817), and says prices in
dearth and other modioi differed. Values, tiers and refusals unchanged. Zuckerman's reading (the older grain modios
was the annonikos, two-thirds of the thalassios) stays a recorded alternative. Open: Merovingian gold, the stavraton
and Byzantine gold wages.

- **Question:** Merovingian gold (solidus and tremissis, 5th–7th century) by period; Morrisson and Cheynet's ~25
  single-year wheat prices (Table 5): which are usable as points; the stavraton's fineness (1367–1453); a Byzantine
  wage in gold.
- **Acceptance:** S1–S5.
- **Second packet 2026-12-13** ([2026-12-13-gold-handoff.md](investigations/R-050-byzantine-merovingian-evidence/2026-12-13-gold-handoff.md)).
- **Decided by the user 2026-12-13 and integrated** (commit `R-050: …`), every quote checked by
  `pnpm data:citations` against DOC 3, DOC 5 (registered as `grierson-doc3-1973`, `grierson-doc5-1999`) and the
  _Economic History of Byzantium_:
  - The solidus by assay: 4.48 g to 679 (B), 4.20 g from the 680s (B, was 4.48), 94.4% of 4.5 g for 913–1033
    (C, was pure), new points for 1034–41 (90.0%) and 1056–58 (about 74%, DOC 3 Table 3), and Morrisson's averages
    for 1042–55, 1068–71, 1072–78 and 1079–81 in place of Wikipedia's carats. 1059–67 keeps 18 carats.
  - The hyperpyron by DOC 5's weights (4.35, 4.10, 3.6 g) and Morrisson and Cheynet's Table 2: 4% to 24% less
    gold after 1092, most in 1304–52 (D). `wiki-hyperpyron` is no longer a source.
  - The stavraton, a new currency `X-XBT` (silver, 1367–1453, C), and a link hyperpyron → stavraton (1367, half,
    shown only).
  - The wage of 10 coins a year carried into the hyperpyron, 1092–1300, D. Through gold it also reaches other
    money of those years: a pound of 1300 now has a wage (the Byzantine one), D.
  - Merovingian gold, from Blet-Lemarquand, Bompaire and Morrisson (2010; the user downloaded the PDF): a new
    currency `X-XMS`, the Merovingian solidus (575–675), with the tremissis as a third (the user's choice, "solidus
    too"). 3.67 g (Table 1's royal solidi, derived) at 95%, 91% and 87% gold by reign to 639 (C), then 47% and
    38.5% (D). No link to the Frankish denier: no source found for the solidus in deniers at 675.
  - DOC 4 for Nicaea, read 2026-12-14: "somewhat in excess of 16 carats" (pp. 51–52), now the low end of the 1204–58
    range (see m5/byzantine-gold.md); no average weight.
  - Nicaea's average weight, 2026-12-14: none in DOC 4. Its commentary on John III (part 2, pp. 475–476) gives
    analyses of his hyperpyra from 19.0 to 16.8 carats (15 coins), 17.8 on average, which agrees with the app's 17½;
    and its introduction (part 1) calls the average weight of groups of coins "largely redundant, except, perhaps, as
    an aid to classification", payments in hyperpyra by then being made by weighing. Closed: no weight to look for.
  - Still open: stavraton weights for 1449–53; Grierson and Blackburn, _Medieval European Coinage_ 1, for a legal
    weight of the Merovingian coins.

- **Done 2026-12-24 by Claude Code** (commit `R-047, …`). The stavraton of 1449–53: 6.50 g on average (DOC 5, p. 238) at 93%,
  6.05 g of silver, C. The Merovingian legal weight, 21 siliquae or 3.99 g, is in Prou (1892, p. XXIV), so Grierson and
  Blackburn isn't needed.

<a id="r-051"></a>

### R-051 · Rice for East Asia; barley norms for Mesopotamia

Codex filed the [Suzhou rice handoff](investigations/R-051-east-asian-rice-mesopotamian-barley/HANDOFF.md) on 2026-12-09. Broader Ming coverage, Japan and Mesopotamian barley remain open.

P3 · Suited to: Codex · Origin: [m5/grain-wages.md §7](m5/grain-wages.md); [deep-history-backlog §1, §6 item 7](deep-history-backlog.md#6-order-of-work)

**Decided 2026-12-10 by the user** (commit `R-013, …: …`): research only until the grade conflict, the University of California Press's rights and R-055 are settled. Wang's 13 Suzhou prices were verified.

- **Question:** Rice prices and wages for China (Ming and Qing) and Japan (Bassino–Ma) for an "in rice" measure;
  the Ur III and Eshnunna barley norms and Hammurabi's wages as points; Altaweel and Squitieri's Appendix A:4;
  the HPW `.xls` files (Canton, Korea).
- **Acceptance:** S1–S5.

**Barley done 2026-12-24 by Claude Code** (commit `R-141, R-051, R-088, R-090: …`): Samsu-iluna's years 1–11 (1749–1739 BCE, six prices) and 21–23
(1729–1727 BCE) from Farber 2021, and 733 BCE from Kleber 2016, all D ([m0-data-sources](m0-data-sources.md), "Grain in Mesopotamia, Egypt and
Constantinople"). The Ur III and Eshnunna norms and Hammurabi's wage were added earlier.

**Suzhou rice, 1696–1856, done 2026-12-24 by Claude Code** (commit `R-051: …`), approved by the user: 149 yearly prices in taels, for "In rice", C. The grade is settled as second,
as Wang says; the evidence is in [m0-data-sources](m0-data-sources.md), "Suzhou's rice".

**Closed 2026-12-24.** Rice in Japan is Osaka's Higo rice, 1701–1867, under R-143. Altaweel and Squitieri's Appendix A:4 is not open. The file for Canton (Allen et al.) has indices, no price of
rice; Korea's has rice at Yŏngam, a change of its own. Ming rice is not proposed: Peng's figures are averages of whole reigns, with places and
tax commutations mixed, and the catalogue has no Ming tael.

<a id="r-052"></a>

### R-052 · Athenian prices and wages

P3 · Suited to: Deep Research · Origin: [deep-history-backlog §4, §6 item 7](deep-history-backlog.md#4-other-ancient-currencies-worth-adding)

Codex checked the [Deep Research return](investigations/R-052-athenian-prices-and-wages/2026-12-08-R-052-research.md) on 2026-12-08. The [partial handoff](investigations/R-052-athenian-prices-and-wages/HANDOFF.md) records licensed auction and carpentry evidence and measures the effect of extrapolating the skilled rate. Basket capacity, the general wage proxy and Eleusis reuse remain open.

- **Question:** The drachma (`X-XAR`) has two points from Wikipedia. Loomis's _Wages, Welfare Costs and Inflation in
  Classical Athens_ is under copyright and in print. Find open or quotable sources for Athenian prices and wages,
  5th–4th century BCE.
- **Acceptance:** S1–S5.

- **Done 2026-12-24 by Claude Code** (commit `R-047, …`). Wheat about 400 BCE is 5½ drachmas a medimnos (5–6, D), from
  Rathbone and von Reden, not Wikipedia's 3, which their table marks "Comic figure?". Wages have points for 451–296 BCE;
  the carpenters' drachma of 409/8 BCE (IG I³ 475) agrees with the one for 430–370 BCE. The sale of 415 BCE stays out as a
  point of its own, the basket's size being assumed.

<a id="r-053"></a>

### R-053 · The florin in sterling, c. 1300

P3 · Suited to: Codex · Origin: [m5/golden-refs.md §5](m5/golden-refs.md)

Codex checked the [Deep Research report](investigations/R-053-florin-sterling-1300/2026-12-08-R-053-florin-sterling.md) on 2026-12-08. The [partial handoff](investigations/R-053-florin-sterling-1300/HANDOFF.md) gives a same-year comparison for the 1305 London-to-Curia contract. Primary-page and settlement checks remain open.

- **Question:** No open, page-checked source gives the florin's rate in sterling around 1300, which would test the
  gold:silver bridge between the florin and the pound.
- **Acceptance:** S1, S4, S5.
- **Done 2026-12-18 by Claude Code.** R-077 found the open, page-checked sources and the app now uses them: 30 pence in
  1292 (Turner 1841, p. 118) and 37½ in 1314 (_Calendar of the Patent Rolls 1313–17_, p. 205), both C, with 1293–1313
  joined through Schäfer's papal accounts. The Gallerani letter of 5 October 1305 (37⅓ pence) was not used to set them,
  so it tests them: it stood 31.5% above the app at the handoff and stands 2.5% above now (36.4 pence, E). The firm's
  other bills of 1305 give 27.8 and 35.6 pence (mint unverified), so it is one check, not proof. The letter stays out
  of the data: it still rests on a thesis's transcription.

## Decision briefs

<a id="r-054"></a>

### R-054 · Decision brief: bullion or market rate before 1800

P2 · Suited to: Codex · Origin: [spec §10 Q2](../spec.md#10-open-questions); [TODO, "Open questions"](../../TODO.md#open-questions)

Codex filed the [first comparison tranche](investigations/R-054-market-versus-bullion/HANDOFF.md) on 2026-12-08. The 1600 market anchor replay demonstrates that the current shared path also changes explicit metal results. French and Spanish market matches remain open.

**Decided 2026-12-10 by the user; recorded by Claude Code** (commit `R-031, R-054: …`): routing by method. The
exchange methods will use a market rate once a licensed series with a known basis exists; "by weight of metal" keeps
the metal. Nothing is implemented beyond rating the metal stand-in C (spec §4.2, §10 Q2). Open: a licensed
London–Amsterdam, London–Paris or Spanish-dollar series for 1600–1800, and the brief's disagreement with R-037 on
Clio's upstream source.

- **Question:** When both a market rate and a rate derived from silver content exist before 1800, which should
  win? Proposed: the market rate, with the bullion figure as a check. Gather the evidence: where the app has or could
  have both (sterling, guilder, livre tournois, Spanish dollar, 1600–1800), how far apart they are, and why.
- **Deliverables:** a brief for the user with the comparison and a recommendation. No data change.
- **Acceptance:** S1, S2, S4, S5.
- **Tranche 2, 2026-12-13** ([HANDOFF-2026-12-13.md](investigations/R-054-market-versus-bullion/HANDOFF-2026-12-13.md)).
  Fixed by Claude Code the same day: a rate that reaches the dollar through gold's or silver's price on one side
  only (a ducat of 1795 to the pound) was rated as its sources, B; it is now capped at C in the market methods,
  like a rate through the metal (`convert.ts`, golden test). Licence check in Chrome, 2026-12-13: Clio Infra's
  exchange-rate dataset (doi:10.34894/5NLBWR) was CC0 to version 3.1 (2026-01-08), which the cached file was
  fetched under; version 3.2 (2026-12-14 CET) changed only the licence, to CC BY-SA 4.0. Open: the market rates
  for the guilder and the livre (option B), which wait on the user's decision on that licence.
- **Decided by the user 2026-12-13 and integrated** (commit `R-054: …`): keep the CC0 copy (version 3.1), and use
  McCusker's agio (1978, table 2.6, transcribed from the user's borrowed copy by the Chrome worker; data in
  [the folder](investigations/R-054-market-versus-bullion/data/2026-12-13-mccusker-table-2.6-agio.csv)) to turn
  Clio's bank guilders into current ones. `History.market` holds market rates to the pound for the guilder
  (1638–1775, the years with an agio) and the livre tournois (1663–1715, 1727–1788), C, read only by `itc`, `cti`
  and `ref`; a conversion into silver or gold keeps the metal. 100 guilders in 1750: £9.15 by exchange, £8.63 by
  metal. Not done: Spain and Italy (Clio's units unknown; the follow-up in the handoff), the agio after 1775.

<a id="r-055"></a>

### R-055 · Decision brief: cities and regions as economies

P3 · Suited to: Codex · Origin: [spec §10 Q1](../spec.md#10-open-questions); [deep-history-backlog §1, "Economies that aren't countries"](deep-history-backlog.md#1-engineering-first-blocks-everything-before-1000)

- **Question:** Should `EconomyId` map to cities and regions with validity ranges? Inventory the pre-modern price
  and wage series the app uses or could use by place (Allen–Unger's cities, Roman Egypt, Babylon, Florence,
  Venice, Paris), with their years, and what modern territories each would cover for search.
- **Deliverables:** the inventory and a recommendation. No data change.
- **Acceptance:** S4, S5.
- **Decided by the user 2026-12-13: option C, integrated** (commit `R-055: …`). `History.places` is built from the
  price segments' sources (England 1209–1498, Paris 1500–1797, Kyoto 1741–1817, Kyoto, Osaka and Edo 1818–70,
  rice in Hanyang 1739–98); the inflation step carries the places within its years, and the explanation says
  "Prices in Paris stand in for France's, 1600–1797." Factors unchanged. Not done from the handoff: a `place` on
  the ancient anchors (item 4), and a reason in why.ts (the note under the step says it); both left in
  deep-history-backlog §1. R-051 and R-048 can use other cities as comparison points.

## Symbols, names and pictures

<a id="r-056"></a>

### R-056 · Symbols in real use: unchecked and uncertain pairs

P2 · Suited to: Codex · Origin: [currency-audit-report.md, "Symbols in real use"](../currency-audit-report.md#symbols-in-real-use); `docs/currency-audit-progress.json` (`symbols`)

- **Question:** Of 381 country and symbol pairs, 97 have no document yet and 67 fewer than three. The audit's
  standard: three documents (original language preferred, never Wikipedia) from two or more publishers, each
  opened, with the symbol beside an amount.
- **Deliverables:** for each pair, the documents found (URL, publisher, date, the quoted amount); proposed changes
  where documents write the symbol differently.
- **Acceptance:** S1, S4, S5; results in the shape of the progress file's `symbols` entries, so they can be merged.

- **Batch of 2026-12-24 by Claude Code:** signs for 51 currencies cited to writing of their own years and country, read on
  the page images or, for shops and databases of today, on the page. The Internet Archive's full-text search was down, so items
  were found by place and date of printing. The audit's list now has 390 pairs: 233 verified, 84 uncertain, 73 unchecked.
  - Signs changed: PEI `I/.`, ARM `$ m/n` (too long for a badge, which shows ARM), HTG `G.`, X-XWD `$`, X-DER `RM`, XEU
    `ECU`, X-BRS `$` (amounts still read "Rs 1$700"), X-DZR and X-TNF `fr.`, ALL `Lek`. HTG and CYP now stand before the
    amount and X-TNF after it, as printed. X-IDP keeps `Rp`; print of its years has "Rp.".
  - Still wanted: a third document for HTG, ARM, PEI, X-TNF, X-HIP, X-CLS, X-NFD, X-GBP-NZ, X-PEL and FJD; a second
    publisher for XEU, X-NIG, X-ICP, X-MYN, X-FJP, X-ZAP and X-CZB; two more documents for ARA, CUP, X-HUP, X-MWP, X-NZP,
    X-BMP, X-JMC, X-GBP-ZA, X-JMP and X-CAP. X-SKD, X-MYN, X-FJP, X-MWP and X-XWD rest on colonial government reports, to be
    replaced or joined by local people's writing.
  - Leads, signs unchanged: TZS "Shs. 5/-" (_Darlite_, Dar es Salaam, 1969, `sim_darlite_1969_3_index`, image 2); MTP
    "£12,000" (Zammit, _Malta_, Valletta, 1926, image 319); SVC "¢ 100.000" (Legislative Assembly's decree 504 of 1993,
    tariff, p. 2); X-PAP "£P.319,555" (Jewish Agency, _Statistical handbook of Middle Eastern countries_, Jerusalem, 1945,
    p. 26). X-ICP's documents set `$` between the piastres and the cents ("6,286 $ 71"), which the app doesn't.
  - Unread leads, seen in the text layer only: X-XMB `$` (`b31833792`, 1953; `b31415738`, 1964); X-BCD `$` (`cihm_14501`,
    1870); X-GHN `£G` (`b31841545`); X-PLM `mk.`; X-BCF `fr.`.
  - Rejected: an Irish school society's report catalogued as 1813 (X-IEO), whose page is in the fifteenth report, of 1827;
    "Ltq." for X-OTL, printed in London; the web text of the Brazilian central bank's Resolução 2010, which swaps CR$ and cr$.

- **2026-12-24 by Claude Code (codes A to X-F):** the pairs of the United States dollar in Micronesia, the Australian dollar in
  Nauru, BGN and LTL are verified, with the pairs listed in [R-123](#r-123) of that day. In this half of the alphabet the
  rest have fewer than three documents or one publisher: the audit file marks them `uncertain` or `unchecked`. Several Gulf,
  Sudanese and Iranian news sites and the Wayback Machine (after about 40 pages) returned nothing to a plain request.

- **2026-12-24 by Claude Code (second pass, signs2):** the audit's list has 456 pairs: 359 verified, 70 uncertain, 27 unchecked
  (before the pass 449: 292, 100, 57). The details are in [R-123](#r-123) of that day. Of the unchecked, most are signs too new for
  prices to use them (AED, BYN, KGS, OMR, SAR, MVR `⃂`) or Arabic abbreviations whose countries' sites answer 403.

- **2026-12-25 by Claude Code (third pass, signs3):** the list has 492 pairs: 366 verified, 100 uncertain, 26 unchecked (before
  456: 359, 70, 27). The uncertain ones grew because most new signs of [R-057](#r-057) have one document. Of the unchecked,
  X-TWL gained documents; AED, BYN, KGS, OMR, SAR and MVR are signs too new for prices to use them. The rest were not reached.
  A search for X-ZMP and X-GHD on archive.org found nothing legible.

- **2026-12-25 by Claude Code (fourth pass, signs4):** the list still has 492 pairs: 384 verified, 88 uncertain, 20 unchecked (before
  366, 100, 26). The documents are in [R-123](#r-123) of that day. Three signs changed, each to what print of its years writes:
  - LVR `Lvr` to `rbļ.` (Ministry of Finance, letter of 15 June 1993; one document).
  - RUR `р.` to `руб.` (a Tomsk newspaper of 1995, two Moscow magazines of 1996 and 1997). `р.` also occurs (_Мурзилка_, July 1997) and is in the note.
  - X-GRC `₯` to `δρχ.`, before the amount (a Thessaloniki journal, two issues of 1951).
  - **Not changed, for the user:** northern Cyprus writes "TL", not `₺` (the news agency TAK and the newspaper _Kıbrıs_, 2026). Liechtenstein's
    laws of 1969 and 1974 write `Fr.`, but its municipalities and museums write "CHF" today.
  - **Nothing found:** BYB and BYR (a Minsk handbook of 2003 has "1200 руб."; the bank's and regional sites didn't answer), SDD and SDG (the
    central bank writes "جنيه" in full), YDD, X-TON, X-GHD, X-NHF. TPE has one document
    (_A Voz de Timor_, the government's paper; the Australian National University has more issues).

<a id="r-057"></a>

### R-057 · Symbols for codes that have none

P3 · Suited to: Codex · Origin: [data-backlog §5, "Symbols of older codes"](data-backlog.md#5-coverage-gaps)

- **Question:** No quotable symbol for CSD, ISJ, NIC, ROL, TMM, UGS and VNN; none shown for XOF, XAF, XPF, UZS and
  MOP, and ALL's "Lekë" is too long. Find documents of the time writing amounts in each.
- **Acceptance:** S1, S4, S5; each as a proposed `CITED_SYMBOLS` entry.
- **Widened 2026-12-16 by Claude Code.** A sweep of the 217 catalog currencies with no symbol (or only their
  code) against CLDR, the Wikipedia infoboxes and the articles' text found six whose article ties a sign to the
  currency's own years. Four have since been found in writing of their years and are in `CITED_SYMBOLS` (commit
  `R-056: signs for four older currencies…`): X-AHK `K` (Statistisches Jahrbuch der Stadt Wien 1906, p. 36), X-LVT
  `Ls` (Latvijas Lauksaimnieks, 1 November 1933), X-LTS `Lt` (Žemės ūkio ministerijos metraštis 1918–1938, p. 57)
  and X-LUR, whose Mémorial of 1935 writes `fr.`, not Wikipedia's `F`. Still without a document: TMM `m`. CLDR has nothing for the
  rest. A second pass, through the Internet Archive's full-text search, found eight more in documents of their
  time, each checked on the page scan (commit `R-056: signs for eight more…`): X-AHG `fl.`, X-GRR `δρχ.`, BGO
  `лв.`, X-YUA `Din`, X-PLO `złp.`, X-PLL and X-PLG `zł`, X-HUK `K`. A third pass added seven, in two more R-056
  commits: X-YUF `din.` (Statistički godišnjak FNRJ 1955, p. 466), YUD `din.` (Doboj, 1978, p. 48), ISJ
  `kr.` (Ísland: stutt lýsing, 1922, p. 32), X-EER `kr.` (Õpetatud Eesti Selts 1838–1938, p. 56), and `$` for
  X-XCD (Confederate produce-loan instructions, 1862, p. 3), X-GYB (Timehri, 1890, p. 8) and X-UYN (Anuario
  estadístico 1897, p. LXV). The peso's `$` has one stroke: the yearbook of 1886 prints two, like the cifrão, but
  the Diario Oficial of 1916, 1936 and 1956 one. Then X-PLB `zł` (Kraków's gazette, 1948, no. 1, p. 2) and X-SVP
  `đ`, after the amount with no space (Chính Luận, Saigon, 15 March 1972: "Giá 600,000đ"), not Wikipedia's `Đ`.
  Then X-NIR `C$` (Monografía de Managua, 1964, an advertisement: "a un costo anual de C$230.00") and X-LSP
  `L.S.` (France's report on Syria and Lebanon for 1923, p. 49: "était de L. S. 9,775,900"). Then MCF `F` (Journal
  de Monaco, 10 January 1975, masthead, from a copy the user saved) and X-HTB `g.`, before the amount (Le
  Moniteur, Port-au-Prince, 15 June 1872: "cy g. 300", on the Digital Library of the Caribbean's scan); the
  Moniteur of 28 June 1851 writes the gourdes only in words, but X-HTA has `g.` too, before the amount (Le
  Moniteur haïtien, 20 November 1847: "cent gourdes pour l'emplacement cy. . . g. 100"), found by a sweep of
  every fifth issue of 1847–61 on dLOC. Then ALK `Lek`, before the amount (the back
  cover of Gëte, Poezi, Tirana, 1962: "Çmimi: Lek 40"). Then YUN `din`, without a full stop (Dolenjski list,
  Novo mesto, 9 May 1991, p. 3: "prodajali po 10 din", from dLib.si). Then X-ALF `Fr. ar`, before the amount
  (the Council of State's laws for 1928, Tirana, 1939, p. 417: "nuk kapërcen Fr. ar 20"); X-MGC `frs`
  (Institut de recherches agronomiques de Madagascar, 1959, no. 3, p. 72: "200 kg à 36 frs le kg"); X-THS
  `Tl.`, after the amount (Bangkok Calendar for 1865, p. 31: "For $100 … 150· Tl."); X-AFR `Kabuli Rs.`, after
  the amount (Report of the Bombay Chamber of Commerce for 1905, p. 477: "1,350 Kabuli Rs. cash = 675 British
  Rs."); VNN `đ`, after the amount (Từ điển thực vật học, 1982, back cover: "Giá : 10,00đ"; books of 1979
  and 1983 space it); and AOK `Kz`, from running text in the _Diário de Lisboa_ of 13 December 1984, p. 14:
  "865 milhões de Kz". Then X-LRK `k.`, after the amount, from a French order on school fees in Laos
  (_Journal officiel de la République française_, 6 August 1958, p. 7391: "cent kips (100 k.)").
  **Narrowed 2026-12-17 at the user's direction:** a sign is cited only to writing from the currency's own
  country, and it must be short. Taken out again (commit `R-056: signs only from writing of the currency's own
country…`): X-LSP `L.S.` (a report printed in Paris), X-AFR `Kabuli Rs.` (Bombay; too long), AOK `Kz`
  (Lisbon), X-LRK `k.` (the French _Journal officiel_), X-MGC `frs` (a plural) and X-THS `Tl.` (the _Bangkok
  Calendar_, printed in Bangkok but written in English by American missionaries). X-KPA was given `원`, after the
  amount with no space (조선중앙년감 1958, p. 119: "호당 평균 4만4,000원"), as the user decided. Six signs already
  in were re-cited to their own countries (commit `R-056: six signs re-cited…`): MLF `FM` (_Journal officiel de
  la République du Mali_, 1 January 1983, p. 5), TMT `manat` (the Turkmen government's oilgas.gov.tm, 2025),
  SDP, now `L.S.` (_Sudan Notes and Records_, Khartoum, 1958, p. 47), XAF `FCFA` (Cameroun24.net, 2026), MZM
  `MT` (_Estudos Moçambicanos_, Maputo, 1980) and X-FIR `mk` (a Finnish arithmetic book of 1944, p. 42).
  A fourth pass, also 2026-12-17, kept to the country's own writing and checked each sign on the scan
  (commits `R-056: …`): X-LSP `L.L.S.` (Menassa and Naggear, _Plan de reconstruction de l'économie libanaise_,
  Beirut, 1948, p. 29, quoting the issuing bank's report of 1945); X-MGC `fr. CFA` (Institut de recherches
  agronomiques de Madagascar, 1959, no. 3, p. 189: "800 fr. CFA par ha"); X-DET `Thlr.` (_Neue Preußische
  Zeitung_, 23 August 1851); X-DES `fl.` (_Münchener Tages-Anzeiger_, 1865, p. 870); X-DKR `Rbd.` (Bergsøe,
  Copenhagen, 1844, p. 187); X-SER `rdr` (_Wermlands-Posten_, 1853); X-RSN `дин.` (Belgrade, 1895); X-RUE and
  X-SUB `руб.` (Vladivostok, 1916; _Огонёк_, 1927); BOL `Bs.` (_El Diario_, La Paz, 1951); X-NOR `Spd.`
  (_Almueskole-Tidende_, 1868, p. 15); X-LTA `auks.` (_Lietuvos ūkis_, 1922, p. 32); X-CSO `Kč` (Prague, 1924,
  p. 36); X-CSR `Kčs` (1946, p. 31); X-MMR `Rs.` (Report on the Administration of Burma, Rangoon, 1908, p. 15);
  X-ROE `lei` (_Filatelia_, Bucharest, 1945); X-ITN `D.` (Abate, _Delle acque pubbliche della città di Napoli_,
  1840, p. 43); X-SOM `So.` (_Il Corriere della Somalia_, 2 April 1952, p. 3); and `$` for X-GTP (Guatemala,
  1920, p. 106), X-SVO (San Salvador, 1890, p. 2), X-CRP (San José, 1895, p. IX), X-HNP (Tegucigalpa, 1930),
  X-NIP (Managua, 1896, p. 11) and X-PYP (Asunción, 1891, p. 299, where the sign has two strokes, like the
  cifrão). Rejected on the way: _Náš cíl_ (1923), whose scan did not match its text and whose politics make it
  no source to quote, and a Romanian book of 1916 whose `lei` converts seventeenth-century Italian postage.
  Then X-PRP `$` (Acosta's notes to Abbad's _Historia geográfica_, Puerto-Rico, 1866, p. 230: "$226,328");
  X-VEV `V.` (the Guzmán Blanco statues commission's _Memoria_, Caracas, 1876, p. IX); X-EGQ `P. T.` (the
  Egyptian State Railways' report for 1882, p. 27); X-TZR `Rp.`, after the amount (the Tanganjikabahn's
  timetable of 1 July 1914: "zum Preise von 2 Rp."); MAF `fr.`, after the amount (the Protectorate's budget
  for 1925, Casablanca, p. XI); X-SSD and X-MYD `$` (Singapore's Government Printing Office: the Straits
  Settlements' departmental reports for 1902, Christmas Island, p. 1, and the Colony of Singapore's report for
  1951, p. 8); and `руб.`, after the amount, for X-RUA (the _Полное собрание законов_, vol. 38, 1830, p. 237,
  a law of 1822), X-SUA (_Крокодил_, no. 4, 1922, masthead: "Цена 25 руб.") and X-SUL (_Крокодил_, no. 15,
  1949, imprint); and X-INP `Rs.` (Filipe Nery Xavier, _Bosquejo histórico das comunidades_, vol. 2, Bastorá,
  1907, p. 54). Searches that found only foreign writing: X-AOG (the angolar, in Lisbon's _O Século_ and
  American consular reports), X-GUR (the Gulf rupee, in a German press directory), X-ERT (the tallero, in
  Rome's _Gazzetta Ufficiale_); X-OMS, X-RSO, X-LVU and X-ROU had no hits in their years.
  Still without a document: X-ECP `$` (the _Anales_ of Quito's university that has "$ 20" is of 1908, the
  sucre's years); X-SUC, the rouble of 1923 (_Крокодил_ of 1 January 1923 has "Цена 200 руб.", but whether in
  roubles of 1922 or 1923 is not clear); X-SUD, the chervonets (_Крокодил_ of 13 January 1924 has "Цена 15
  коп. (червон.)", the kopeck, not the unit). The thirteen colonies' pounds: by the user's choice
  (2026-12-17), "£" from each colony's own printing, falling back to the period's "l." after the amount (Webb's
  _Office and Authority of a Justice of Peace_, Williamsburg, 1736: "5 l. Current Money") only where "£" can't be
  found. All thirteen now have "£" before the amount, each checked on the page image: Maryland, Pennsylvania,
  New York, Virginia, Massachusetts, South Carolina, Connecticut (their newspapers, 1768–87), Georgia (the
  _Georgia Gazette_, Savannah, 1763), New Jersey (the Legislative Council's journal, 1781), New Hampshire (the
  province's laws, Portsmouth, 1761), Rhode Island (Carter's almanack, Providence, 1776), North Carolina (the
  finance report with the laws of 1790, Edenton) and Delaware (the convention's minutes, Wilmington, 1792). The
  archive's OCR text drops or garbles "£", so a search of it proves nothing: OCR the page images. Its volumes
  of Delaware session laws dated 1776–77 are of the 1860s to 1900s. The _Georgia Gazette_'s site has a bot
  check; it was read in the user's browser.
  Signs cited to colonial-government printing (X-SSD and X-MYD, Singapore's Government Printing Office; X-MMR;
  MAF; X-TZR; X-EGQ) are to be replaced where the local people's own writing of the years has the sign (the
  user, 2026-12-17). Not found yet: the _Straits Chinese Magazine_ (Singapore, 1897–1907) and the
  _Usambara-Post_ (Tanga, 1904–16) are not on the Internet Archive; the French-language books on Morocco there
  are Paris memoirs.
  A fifth pass, 2026-12-17, again from page images (commits `R-056: …`, 21 signs; each citation is in
  `CITED_SYMBOLS`): X-TTD `$`, X-PHF `$`, X-ZAR and X-LKR `Rds.`, X-HTL and X-FRA `liv.`, X-ITM, X-ITG and X-XFL
  `lir.`, X-XVL `L.`, X-GYG `ƒ`, X-DKC `Rdlr.`, X-VIR `Rd.`, X-INF `Rs.`, X-SED `Dalr.`, X-DEH `Mrk. B.`, and `$`
  between the thousands and the units for X-AOM, X-CVR, X-GWR, X-MZR and X-STR. Those of Cape Verde, Guinea,
  Mozambique and São Tomé were written in or from documents of the province but printed in Portugal, and X-VIR's is
  a report from the islands printed in Copenhagen; printing from the place itself would be better. One lead for
  Cape Verde is the _Indice remissivo da legislação ultramarina_ (Praia, 1882, `indiceremissivo00portgoog`).
  Rejected on the way, because the archive misdates them: the Quito _Anales_ catalogued as 1883 (really 1907) and a
  Tehran memoir catalogued as 1932 (1351 in the Iranian calendar, 1972). Also rejected: "mandats territoriaux de 5
  fr.", in a report of September 1798, after the mandat (X-FRM) had ended. Leads: X-OTK `غروش`, a word, in Ottoman
  histories printed in Cairo (1832); X-ESE, whose books of 1866–68 write "escudos" in full; X-USC, "dollars" in full
  in the Journals of Congress. No usable hits: X-LVU, X-ROU, X-RSO, X-GNR, X-BOS, X-MUD, X-PGM, X-NPM, X-XTF,
  X-GRP, X-TWY, KRO and KRH (the Korean magazines there are North Korean).
  A sixth pass, 2026-12-17, from page images (commits `R-056: …`, 25 signs; each citation is in `CITED_SYMBOLS`):
  GEK `კუპ.`, CSD `din.`, X-ROU `lei`, X-INH `Pags.`, UGS `Shs.`, X-XVD `duc.`, X-DEA `Alb.`, X-ESB `ll.`, X-ESV
  `libras`, X-XRG `fl.`, X-RUM `рублев`, X-ESM `mrs.`, KRO, X-CNN, X-CNM, X-CNJ and X-TWY `圓`, X-CNF `元`, X-CNG
  `金圓`, X-CNL and X-CNT `兩`, X-CNW and X-JPC `文`, X-JPR `両`, X-JPM `匁`. Two kinds of source did most of it, and
  neither shows up in a text search: printed arithmetics of the unit's own years, and newspaper mastheads, which
  print the paper's price. The Internet Archive has runs of 申報 (Shanghai, 1872–1949), 盛京時報 (Shenyang),
  臺灣日日新報 (Taipei), 青島新民報 (Qingdao), 京報 (Nanjing) and the 朝鮮日報 (Seoul; the listing has issues of 1946 to
  1950, none of 1953).
  Leads: X-DKM, the mark's looped-m sign in _En ny Regnekonstis Bog_ (Copenhagen, 1576,
  `den-kbd-pil-130018166675-001`, image 112: "2000 [mark] skyldig"), which has no Unicode character, so print with
  "Mk." or "Marck" is needed (the drafts of the Danish Law, 1669–72, have "40 Mk.", read only in Secher and Støchel's
  edition, `forarbejderneti00dengoog`, p. 227); X-DEF `₰`, in Egenolff's arithmetic (Frankfurt, 1544, `ldpd_6422765_000`, image 108),
  but its sum counts 30 pfennigs to the shilling, not Frankfurt's reckoning; X-NPM `मोहोरु`, in the Muluki Ain of
  1854, read only in the Law Ministry's edition of 1965 (2022 in the Nepalese calendar), and perhaps a double mohar;
  X-XFF, in Calandri's arithmetic (Florence, 1491), of which the archive has one page image; KRH, for which no South
  Korean paper of 1953–62 was found. Rejected: the kip in a Lao grammar of 1972, as the copy is a modern
  retyping; `Kz` in _Angola: natureza, população, economia_ (1986), printed in Moscow; and the archive's
  Tehran books for X-IRQ, whose catalogue dates can't be trusted (the _Blind Owl_, of 1936, is dated 1908). Tokyo Gakugei University's image server refuses automated
  requests (403), so it was not used. NIN (Belgrade, 2000) writes YUM as the word "dinara"; `din.` is still wanted.
  A seventh pass, 2026-12-18: X-MUD `$`, from the Mauritian courts' printed judgments of 1869. Leads: X-ECP, "200,000
  pesos" as a word (Wolf, _Memoria sobre el Cotopaxi_, Guayaquil, 1878, `memoriasobreelco00wolf`), a sign being
  wanted; X-MAR, "40 pesetas hassani" (_Compendio de gramática árabe vulgar_, Tangier, 1908,
  `compendiodegram00santuoft`), and `p. h.` only in a Paris book (Bernard, _Le Maroc_, 1916); X-PTI, `$` in the
  _Revista michaelense_ (Ponta Delgada, 1918), but the amounts checked are not shown to be in island money; HRD, the
  _Narodne novine_ online, whose decisions of December 1991 write "dinara". Rejected: the "$ 4" that the text layer of
  _La Época_ (La Paz, 23 August 1845) gives, which the page has as "ó á".
  An eighth pass, 2026-12-18, mostly from official gazettes' own prices: AOK `Kz` (1978), GWP `PG` (1977), NIC `C$`
  (28 March 1990; the mastheads of 1988 to February 1990 have a C with a stroke through it, but the notices of
  26 February 1990 also print `C$`), X-GPF `fr.` (1860), X-VID `$` (1870), and the Yugoslav dinars YUR, X-YUO and
  YUM `дин.` and X-YUG `дин`. The last is from a price list, "дин/кг", of the three weeks it was money; the
  gazette's masthead of those weeks has "д." and "динара". Leads:
  - X-MQF: "1 fr. 30" in _La Martinique en 1910_ (Mâcon and Paris), so not the island's printing. The _Annuaire de la
    vie martiniquaise_ of 1936 (Fort-de-France, `MMC16033`) is on manioc.org, but its 85 MB file stopped at about 4 MB
    each time; the _Annuaire_ of 1893 is there too.
  - HRD: the National Bank of Croatia's report for 1992 writes `HRD`, the code itself ("55 HRD/DEM").
  - X-GNR: the Guinean government's site for its _Journal officiel_ has issues of 1920–45 and from 1994; none of the
    1960s was found.
  - X-PGM: "88000 Mk." in _Deutsch-Neuguinea_ (W. Süsserott, 1901, `deutschneuguine00tappgoog`), German printing. The colony's _Amtsblatt_ is
    at the National Library of Australia (`nla.obj-60438915`), not yet read.
  - X-ERT: "5 talleri" as a word in Italian books of the 1890s; a sign is wanted.
  - LTT: the Lithuanian register shows a bot check, so it was left alone.

  A ninth pass, 2026-12-18: KRH `환`, a word, as X-KPA's is, from the Criminal Code of 1953; X-EUA `EUA`,
  from a Council decision of 1978; X-VNL `đ`, from Ho Chi Minh City's price list of 31 March 1978, whose unit is
  "đồng tiền miền Nam". Leads:
  - X-SUD: _Книжная летопись_ (Internet Archive, issues of 1923 and 1924) prices books at "1 червонец" and "75 черв.
    коп.", and Moscow's _Право и жизнь_ of 1924 at "6 черв. руб.". The last two are roubles and kopecks in chervonets
    money, not chervontsy.
  - X-BOS: _La Época_ (La Paz, 16 May 1846) has "(4500 ps.)", but that is the peso of eight soles. Its price, "20 rs.",
    may be in soles; nothing read says so.
  - TJR: a decree of 15 February 1996 sets a wage of "230 рублов", a word; a sign is wanted.
  - X-ECP: "500 $" in papers printed in 1860 is colonial money, and "50,000 $" was printed in Peru (1883).
  - X-RSO: the _Ново време_ images at missingstories.unilib.rs are cuttings, without the masthead's price.
  - X-LVU: the National Library of Latvia's PDFs (dom.lndb.lv) were too slow to load.

  A tenth pass, 2026-12-18: X-ESE `Escs.`, from the state press's prices in the _Gaceta de Madrid_ of 1867, headed
  "Escs. Mils." (its articles write "escudos" in full); X-MQF `fr.`, from a Fort-de-France judgment of
  1870 in a book printed at Saint-Pierre in 1883; X-PTI `reis`, a word, from a Ponta Delgada journal of 1919 that
  converts English prices into "moeda insulana". Leads:
  - X-PGM: the _Amtsblatt für das Schutzgebiet Deutsch-Neuguinea_ (Rabaul, 1909–14) is digitised at the National
    Library of Australia (`nla.obj-48330386`) and the Deutsche Digitale Bibliothek. Both check for bots, so a person
    has to open it. Settled in the eleventh pass from another source.
  - X-GNR: the government's archive of the _Journal officiel_ (journal-officiel.sgg.gov.gn) has nothing from 1946 to 1985.
  - LTT: the government's resolution no. 329 of 14 May 1993 has "2680 talonų", a word; an abbreviation is wanted.
  - X-UAO: museum-digital.de, which shows wartime Ukrainian papers, was down.

  An eleventh pass, 2026-12-18: X-PGM `Mark`, a word, from the governor's ordinance at Finschhafen in 1887, printed in
  the Neu Guinea Compagnie's _Nachrichten_; X-ROW `lei`, a word, from a Bucharest newspaper's price of 1863; X-THS
  `Tls.`, from the _Bangkok Calendar_ for 1865. Notes:
  - X-ROW: before about 1860 Romanian was printed in Cyrillic. The official _Vestitorul Românesc_ of 1 October 1846
    (p. 308) heads an account "леї: пар:".
  - The Bavarian State Library's items can be searched by word without a browser, at
    `api.digitale-sammlungen.de/iiif/services/search/v1/<bsb number>?q=`.
  - X-ECP: the `$` in Guayaquil's _La Nación_ of 1884 is for Peruvian and Chilean sums.

  A twelfth pass, 2026-12-18: X-EAF `Fls.`, from a coffee planters' handbook printed in Nairobi in 1922; X-FRM `liv.`,
  from a Paris memoir of December 1796; X-KHL `riels`, a word, from Cambodia's plan for 1956–57; X-ESY `lib.`, from
  Palma's daily paper of 1809; X-INM `Rs.`, from Calcutta's "Sa. Rs." (sicca rupees) of 1833. Leads:
  - X-KHL: the Buddhist Institute's _Kambuja Suriya_ (Phnom Penh, January 1958, on Wikisource) prints its yearly price
    as "230 r 00" in French. The Khmer page has a mark in the same place, perhaps `៛`, but the scan is too coarse to
    tell. A sharper copy would settle it.
  - X-INM: Persian or Indian writing of the Mughals' own time would be better than the Company's English.
  - X-DKM: the mark here ends in 1713, so "4 Mk. 8 ß." in a Copenhagen journal of 1803 is too late.
  - X-REF: "5 francs" (_Papiers de Joseph Hubert_, Saint-Denis, 1881) is a word; an abbreviation is wanted.
  - X-SOR: "rupie 300,000" in the Ministry of Colonies' _Bollettino_ of 1921 is a word, printed in Rome.
  - X-ERT: "65 901 T. M. T." in the governor's report (Rome, 1913, `relazionesullaco03erit`) is for Maria Theresa
    thalers, not the colony's tallero.
  - X-GUR: Bahrain's reports with "Rs." are of 1937–44, before the Gulf rupee.
  - X-BOS: "170,159 pesos 6 rs." in a presidential manifesto of 1858 is again the peso.
  - LTT `tal.`, from Vilnius's Polish daily _Kurier Wileński_ of 17 December 1992, which prints both "tal." and
    "talonów". The University of Warsaw's library has the paper at `pbc.uw.edu.pl`; its other address,
    `nowe.pbc.uw.edu.pl`, doesn't answer. A Lithuanian-language source would be better still.
  - X-USC: the Library of Congress shows a bot check, and the Internet Archive had nothing usable.

  A thirteenth pass, 2026-12-18 (16 signs; each citation is in `CITED_SYMBOLS`): X-SUC `руб.`, X-SUD `черв.`, X-ECP
  `$`, BAD and BAN `BHD` and X-RSO `дин.`; and words, where a word is what was found: X-USC and X-USN `dollars`,
  X-XTF `Fiorini`, X-GNR `francs`, HRD `dinara`, X-IRQ `قران`, X-OMS and X-TNR `ريال`, X-GUR `روبية`, X-AFR
  `روپیه`. X-IRQ, X-OMS,
  X-GUR, X-TNR and HRD are from laws as printed on law sites, and X-RSO from a reprint, not from page images. What found
  most of them was the Internet Archive's full-text search, which can be asked without a browser
  (`archive.org/services/search/beta/page_production/`, `service_backend=fts`). Notes:
  - X-QDR: Qatar's law portal (almeezan.qa) has laws of 1967–71 in `ريال`, but its firewall blocked the automated
    browser, so it was left alone. A person can open it.
  - TMM: a Moscow news site quotes a presidential decree of 2001, "950 тысяч манатов"; a Turkmen source is wanted.
  - TJR: the wage decree of 1996 and the tax code both have "рублов", which is not standard Russian. A cleaner source
    is wanted; the state budget law for 1999 (no. 673, 13 November 1998) is at ncz.tj.
  - X-LVU: an article in _Latvijas Vēstnesis_ gives a tax of January 1920 as "7 rbļ. 20 kap."; the law's own printing
    in _Valdības Vēstnesis_ is wanted.
  - X-AFR: the Kabul paper _Siraj al-Akhbar_ of 1911–18 is at New York University (`adl0616`); image 9 has the price.
  - X-MAR: "200 p. h." again, in books printed in Madrid (1916) and Paris (1914). The French gazette of the
    Protectorate, printed in Morocco, would settle it; its copies online need a login or refuse automated requests.
  - X-UAO: _Волинь_ (Rivne) cost 1 karbovanets in 1942, says Kyiv's Institute of Journalism; no scan was found.

  A fourteenth pass, 2026-12-18 (6 signs): X-REF `fr.`, from a book on the island's produce, printed in Paris but
  written as from the island ("nos forêts", "vaut ici"); X-ERT `talleri` and X-SOR `rupie`, both from decrees of Italy,
  which issued the coins and notes; X-AOG `angolares`; X-MAR `douros`; X-DKM `Marck`. Notes:
  - X-AOG: from a report sent from Luanda in January 1947 and printed in Lisbon. A paper printed in Angola would be
    better.
  - X-MAR: the app's rial is the douro of five pesetas hassani ("Le Douro (5 pesetas)", `lemaroc00saurgoog`, 1905), so
    the "P. H." noted in earlier passes is a fifth of it and can't be its sign. `douros` is from the survey made for the
    Residency, printed in Paris.
  - X-LAL: the Vientiane papers _Bulletin quotidien_ (French) and _Khaosan Pathet Lao_ gave sums in kip in 1979
    ("4,858,000 kips"), but only American translations were read (`jprs-report_jprs-74443`). An issue is wanted.
  - X-DKM: `Marck`, from a Copenhagen book of 1597. "Mk." has still been read only in a later edition.

  A fifteenth pass, 2026-12-18, for short forms in place of words (the user asked for this): X-USC `dol.`, X-USN `doll.`,
  X-XTF `Fior.`, X-SOR `R.`, X-ESV `lib.`, and X-AOG `$`, written at the decimal point like the
  escudo's. New: X-QDR `ريال`, from a law of 1969 whose text the user read on Qatar's law portal; the citation is to
  a legal site with the same words. Still words, after a search for something shorter:
  - X-ERT `talleri`: "Tal. 4" (_Le attitudini della colonia Eritrea all'agricoltura_, 1902, `leattitudinidel00giolgoog`)
    is a tallero of 2.50 lire, the Maria Theresa thaler, not Eritrea's of 5 lire.
  - HRD `dinara`: the _Narodne novine_ of 1992 write "89.000 HRD" or the word, and `HRD` is the code.
  - X-KHL `riels`: the two state plans on the Internet Archive (`micro_IA40244302_0131`, `_0158`) have only the word.
  - GNS `sylis`: so does the Guinean _Journal officiel_ no. 2 of 1986. Its site has no issues of 1946 to 1985, so it
    can't help X-GNR. "FG" in that issue is the new franc of 1986.
  - X-GNR `francs`, X-DKM `Marck`, X-RUM `рублев`, AZM `manat`: nothing shorter found in the Internet Archive's
    full-text search. Magnitsky's _Арифметика_ of 1703, searched by its poor text layer, shows no "руб." either.
  - X-MAR `douros`: changed to `D. H.` for a few hours, then back. One book writes "20 Douros Hasani (D. H.)", as a weight;
    nine others that mention douros hassani don't shorten it.
  - ERN `Nakfa`: 15 issues and laws of the Gazette of Eritrean Laws (FAOLEX and cms.int) have only the word.
  - TMT `manat`: shops in Turkmenistan (gerekli.tm, tmcars.info, business.com.tm) write the code, "15 447 TMT".

  TJS then went from `сомонӣ` to `с.`, which Tajik shops write after the price (alifshop.tj, 2022; somon.tj, 2024).

  A sixteenth pass, 2026-12-20 (13 signs, each read on the page image): X-ITH `L.`, X-ITR `sc.`, X-ITV `A. L.`, X-MTS `Sc.`,
  X-ESR `rs.`, X-DEI `Rthlr.`, X-SRC `ƒ`, X-CWP `Ps.`, X-VEP `$`, X-PEP `ps.`, X-XCA `ps.`, X-DOS `$` and X-KER `Rs.`. Notes:
  - X-ITV: four issues of 1849 to 1857 print "austr. L." or "austr. Lire" far more often than "A. L."; the short form was
    taken because it is the gazette's own.
  - X-ITR: the _Giornale di Roma_ also prints a joined sign for the scudo ("pari a L. 439 03 8", July 1868, image 7). Unicode
    may not have it; not followed up.
  - X-TXD: the laws of 1838 and 1840 on the Internet Archive (`texas-republic-4th-congress-2nd-session-1840-laws`, "$100") are
    modern retypings, so not used. A scan is wanted. The Portal to Texas History disallows Claude's crawler in robots.txt.
  - X-DOR, X-DOT: García's _Compendio_ (Santo Domingo, 1893, `compendiodelahis03garc`) prints "$ 1.097,332", but for an earlier
    year than its own; a document of 1844–61 or 1865–70 is wanted.
  - X-PEP: "$ 2.965,569" in a Lima book of 1863 (`coleccindedocume11odri`) reprints an older text, so `ps.` was taken.
  - X-KER: "Rs. 15 a year" in Hutchins's forest report of 1909 is German East Africa's rupee.
  - X-IRT: `تومان` is in two histories of Iran (`in.ernet.dli.2015.491292`, `dli.ernet.470963`), but both look like modern
    printings; a paper of before 1932 is wanted.
  - X-ITD: nothing found but the word "lire", in a Turin arithmetic of 1814 (`TO0E041810_TO0324_PNI-2788_000000`).
  - X-CAL, X-GRP, X-LVU, X-OTK, X-DEL: one full-text search each, nothing usable.

  A seventeenth pass, 2026-12-20, beyond the Internet Archive's search (4 signs, each read on the image): X-TXD `$`, from a
  treasury draft of 1837 on Wikimedia Commons; X-CAL `liv.`; X-RUS `руб.`; and X-IRT, the word `تومان`. Notes:
  - X-IRT: the book is under a wrong title on the Internet Archive (an Arabic collection of laws printed in Beirut). Its own title
    page says laws of Iran's National Consultative Assembly, 1324 to 1341 AH.
  - X-IRT: _Kashf al-hiyal_ (`kashful-heel-part-3`), dated 1930 there, is a website's retyping.
  - X-ITV: five more issues of the Venetian gazette, 1852 to 1857, and the _Foglio di Verona_ of 1849 agree: "austr. L." or
    "austr. Lire" most often, "A. L." less.
  - X-DEL: Schröder's topography of Holstein and Lübeck (1841, `bub_gb_vdwwAAAAYAAJ`) prints a joined sign before "ß"
    (image 188), but it may be the thaler's. No amount in Lübeck's own money was found.
  - X-DOR: the peso note of 1849 and Santo Domingo's 25 pesos of 1864, both on Commons, have words only.
  - X-LVU: the National Library of Latvia has _Valdības Vēstnesis_ as PDFs (`dom.lndb.lv/data/obj/file/1372854.pdf` and
    others of 1920), but they didn't finish downloading.
  - Closed to this project's automated reading (robots.txt or a refusal, 2026-12-20): the Portal to Texas History, BAnQ, the
    Korean History Database, the Hemeroteca Digital of Spain, Cologne's library, Delpher, Europeana, HathiTrust and
    Chronicling America. Open: the Munich library's search inside a given book (`api.digitale-sammlungen.de`).

  An eighteenth pass, 2026-12-20: X-KRW `圓`, from the price list of the magazine _Sonyeon_ (Seoul, 1908), read on the image.
  - X-ITV: the user decided on 2026-12-20 to keep `A. L.`, with the note on "austr. L.".
  - X-LVU: the National Library of Latvia's PDFs time out, for the user too. An art catalogue (Riga, 1920,
    `frick-31072003197540`) has no prices.
  - X-KRJ: nothing found. The Seoul papers of 1905 on the Internet Archive (`kjnp-…`) are Japanese.
  - X-PEB: _El Perú Ilustrado_ (Lima, 1887) prints its prices as bare figures ("3 50").
  - X-ETM: Heruy's book on Japan (Addis Ababa, 1931, `haile-selassie-visit-to-japan`) has no amounts in ብር.

  A nineteenth pass, 2026-12-20: X-OTK, the word `غروش`, from the first issue of the _Takvim-i Vekayi_ (1831), read on the
  image. The gazette's issues of 1247 to 1256 AH are in `Takvim-i-Vekayi48-56` on the Internet Archive, one file per issue.
  - X-GRP: no Greek printing of 1828–1832 on the Internet Archive but the classics. The University of Crete's Anemi library
    and the National Library's newspapers didn't answer.
  - MDC: legis.md, Moldova's register of laws, has a bot check.

  A twentieth pass, 2026-12-20: X-VNQ `q.`, from an arithmetic printed at Tân Định in 1885, read on the image. The same page
  has "của chú Cam 167 q." (image 37).

  A twenty-first pass, 2026-12-20: X-ETM, the word `ብር`, from Heruy Wolde Selassie's book on his mission to Japan (Addis Ababa,
  1931–32), read on the image.
  - X-XTB: the _Tibet Mirror_ (`ldpd_6981643_018` and later volumes) prints prices in ཊམ་, but at Kalimpong, in India.
  - X-ATT: no Austrian print with the thaler as an amount was found.
  - X-EGD, X-EGR, X-XSE, X-XPA, X-XSN and the other ancient coins: Unicode has the papyri's drachma sign 𐅻 (U+1017B) and
    the obol's 𐅼, as X-XAR uses. Whether the Unicode chart is enough, or a photograph of a papyrus is needed, is for the user.

  A twenty-second pass, 2026-12-20: X-KRJ `兩`, from a judgment in the Korean government gazette of 1896, read on the image of
  Asea Munhwasa's facsimile (`aseamunhwasa_kwanbo_v_1_1910` to `_v_22_`; the archive dates them all 1910, but they run from
  1894). Vol. 8 has "千三百五十五兩" (1899, image 40).

  A twenty-third pass, 2026-12-21: the ancient signs. The user ruled that a papyrus photograph using a Unicode sign is enough.
  X-EGD `𐅂`, from SB XIV 11965 (Ghoran, about 232 BCE), read on the Sorbonne's photograph on Nakala: line 11 has the sign
  ⊢ before ΚΔ, which the edition prints in its lowercase convention as "(δραχμαὶ) κδ". That is U+10142, GREEK ACROPHONIC ATTIC ONE DRACHMA, not U+1017B (𐅻,
  drawn "<·" in the chart); the font subset now carries it. The Roman form differs: SB XXII 15454, an ostracon from Maximianon
  (2nd century CE; photograph on Nakala), line 10, writes a large S-shaped stroke and then Δ (the edition: "(δραχμὰς) δ"), a stroke that
  matches no Unicode character, so X-EGR stays without a sign. papyri.info has a bot check and Michigan's images a
  Cloudflare check; the texts are read from papyri/idp.data on GitHub, the images from Nakala and the Duke Papyrus Archive.

  A twenty-fourth pass, 2026-12-21: X-XAR changes from `𐅻` to `𐅂`. Its note said 𐅻 was the drachma of Attic inscriptions, but the
  stones write ⊢: on the first tribute-list stele (Marsyas's photograph on Commons, lower left fragment) a row reads
  ΔΔΔ⊢⊢⊢ΙΙ, 33 drachmas 2 obols, the quota of a 2,000-drachma tribute. 𐅻 stays an accepted prefix when amounts are typed.
  A UBC squeeze of the lists on Commons is mirror-reversed, and the Met's fragment (26.60.5) has only talents.

  A twenty-fifth pass, 2026-12-21: X-EGF, the word `دينار`, from a Fatimid land-tax receipt of 1047 in the Cairo Geniza (T-S
  Misc.22.280 verso, line 5: "اثنا عشر دينارا"), read on Cambridge's IIIF image with Khan's transcription. The Princeton
  Geniza Project's tables and transcriptions are on GitHub (princetongenizalab/pgp-metadata and pgp-text) and list many more
  dated Arabic-script documents. Cambridge's viewer pages refuse scripts, but its IIIF image server answers. The ANS's
  Umayyad dinar of 78 AH (1971.49.1) has public-domain photographs, but its Kufic margin could not be read with confidence.
  The British Museum's collection pages have a bot check.

  A twenty-sixth pass, 2026-12-21: X-EGM, the word `دينار`, from an Ayyubid record of 1199 in the Cairo Geniza (T-S
  Ar.42.171, line 9: "ذهبا عدده مائة وسبعين دينارا"), read the same way. The Geniza tables list no Arabic-script document
  that names the ashrafi (X-EGA, 1425–1517).

  Leads for the Umayyad and Abbasid dinars and dirhams (X-XUD, X-XDH, X-XAD, X-XAH), 2026-12-21: the Arabic Papyrology
  Database (apd.gwi.uni-muenchen.de, open to scripts; search form `asearch.jsp`, word table 601) finds 22 papyri of 750–900
  with "دينار", e.g. CPR XXVI 37 (P.Vindob. A.P. 3346), line 3 "من سدس دينار", and P.Hamb.Arab. II 2 (Idfu), line 15. Their
  images are behind Hamburg's bot check, Michigan's Cloudflare check, or Vienna's viewer (viewer.onb.ac.at), whose IIIF
  address was not found. The Geniza tables have only untranscribed Arabic documents before 960.

  A twenty-seventh pass, 2026-12-21: the user accepted `𐅂` for X-EGD and X-XAR, and asked that quotes keep the delta's case as
  written. The papyrus quote for X-EGD was "χρόνον 𐅂 κδ", the edition's lowercase and accents; it is now "ΧΡΟΝΟΝ 𐅂 ΚΔ", as
  written. X-XAR's "ΔΔΔ𐅂𐅂𐅂ΙΙ" was already as carved (Greek capital delta and iota). For X-EGR, the abbreviation δρ was looked
  for among 500 papyri with Nakala photographs: only P.Rein. I 45 (Soknopaiou Nesos, 173 CE, line 3) has it, and its hand is
  too cursive to read the letters with confidence, so X-EGR stays without a sign.

  A twenty-eighth pass, 2026-12-21: X-SBP `£`, from the protectorate's annual report for 1938 (the Colonial Office series,
  written for the protectorate's government), read on the image of its import table. X-PMF `fr.`, from the 1931 colonial
  exhibition volume, whose part on Saint-Pierre et Miquelon is by the colony's own administration. The archive's full-text
  search timed out on every query this pass; items were found through its metadata search instead.

  A twenty-ninth pass, 2026-12-21: X-SAH, the word `ريال`, from the masthead of al-Qibla (Mecca, 1917), whose issues of
  1916–1924 are on the archive as `AlqiblaNewspaper_NNN` (Arabic OCR poor; read on the images). X-XWA `$`, from a 1937
  report printed by Trinidad's Government Printing Office. Leads: Port of Spain's and Bridgetown's government printers
  have more reports on the archive (publisher search); nothing printed in Belize before 1895 or in Zanzibar was found.

  A thirtieth pass, 2026-12-21: the index units, by their own laws' acronyms (the user ruled these acceptable even where
  close to the ISO code). MXV `UDI` (Banco de México, DOF 4 April 1995), UYI `UI` (Ley 17.761, 2004), UYW `UP` (Ley
  19.608, 2018), X-BRU `URV` (Lei 8.880, 1994) and X-COA `UPAC` (Decreto 1222 of 1976, in the Revista del Banco de la
  República, read on the scan). Brazil's planalto.gov.br and Mexico's dof.gob.mx refuse connections from here; banrep.gov.co
  has a bot check, so the Revista is read on publicaciones.banrepcultural.org. Each still wants a newspaper use (R-123).

  A thirty-first pass, 2026-12-21: X-CNK `關平`, from the Maritime Customs' Returns of Trade for 1915 (Shanghai), whose
  tables print "值關平" beside the English "Hk.Tls."; X-CWG `fl.`, from the masthead of Amigoe di Curaçao (Willemstad,
  1890; issues 1884 on are on the archive as `AMIGOE-YYYY-MM-DD`). X-SAN is still open: Umm al-Qura (Mecca, issues of
  1924–1925 as `UmAlquraNewspaper_NNN`) prices its subscription in جنيه and قرش, not riyals. X-ECV is open: the one
  contemporary article found, Leonardo Suárez, "La unidad de valor constante", Ecuador Debate 31 (1994), sits behind a
  bot check on repositorio.flacsoandes.edu.ec.

  A thirty-second pass, 2026-12-21: three post-Soviet currencies take the unit word their own banknotes print (photographs
  on Commons, public domain): MDC `CUPON` (1992), TMM `MANAT` (1993), TJR `рубл` (1994). X-ITT is open: the Tuscan
  government's Atti e documenti (1860) write "lire italiane" in full, and their "L." means the old Tuscan lira.

  A thirty-third pass, 2026-12-21: X-PLF `M`, from the Danzig Senate's 100-Mark note of 1922; X-MMJ `RUPEE`, from the
  Japanese Government's one-rupee note for Burma (both National Museum of American History photographs on Commons).

  A thirty-fourth pass, 2026-12-21: the unit's name as its own coins or notes give it. X-TZS `ريال` (Zanzibar ryal of
  1299 AH), X-UAO `KARBOWANEZ` (Zentralnotenbank Ukraine, 1942), GQE `EKUELE` (coins of 1975). Commons has no photograph
  of an Italian Somaliland lira coin or note (the "Lire 5 anno 1927" file is the Kingdom of Italy's), none of the Japanese
  occupation guilder, and none of a Hejaz and Nejd riyal.

  A thirty-fifth pass, 2026-12-21: the user decided that money with no sign of its own takes a pictograph, as wheat's 🌾
  does. The four cowrie currencies take 🐚 (Unicode has no cowrie; Noto draws a conch), wampum 📿, the Irish milch cow 🐄
  and Gold Coast gold dust ☉, gold's old sign. The emoji subset now carries U+1F41A, U+1F4FF and U+1F404. Still to do
  under that decision: the cacao bean (X-MXC), for which Unicode has no Aztec glyph, so the Codex Mendoza's is to be
  drawn into the sign font; and the deben (X-EGB, X-EGG), which is to take its hieroglyphic spelling from a photograph.

  A thirty-sixth pass, 2026-12-21: X-MXC, the cacao bean, takes 🫘 (U+1FAD8, beans), which the app's derived font
  draws as the load of cacao in the Codex Mendoza's tribute lists (folio 47r, "cient cargas de cacao"; the Bodleian's
  photograph on Commons): an oval pack in herringbone with a bean at its middle, drawn, not traced. Unicode has no
  Aztec glyphs. X-ECV `UVC`, from Leonardo Suárez Giordano, "La unidad de valor constante (UVC)", Ecuador Debate 31
  (Quito, 1994), p. 166, read from a copy in the user's cache, as the repository has a bot check.

  The same day the cacao glyph was redrawn after the Matrícula de Tributos (about 1520), sheet 25, "Carga de Cacao"
  (public-domain photograph on Commons), as the user found the first drawing unlike the Aztec glyph: a bale with rounded
  ends, two bands and herringbone weave, with the bean on its middle drawn as the Matrícula draws it, an oval split by
  three strokes. B. E. Dahlgren's Cacao (Field Museum, 1923), fig. 1, redraws the same glyph from that book.
  **Traced from that drawing on 2027-01-01**, as the user asked for a bundle true to its strokes (`scripts/data/cacao-bale.ts`). The app's
  glyph had two bands, a bean of three strokes and a few chevrons; the drawing has three ropes, a crossed bean and its own weave. Every stroke
  of the bale is kept in place. The pennants (the number, 80) and the flower, which Dahlgren's caption says was added "to the usual glyph",
  are left out. The outline, ropes and bean are heavier, as the drawing's lines all fade to grey under about 60 px, and the small badge has
  them without the weave.

  The deben (X-EGB, X-EGG) took the pictograph ⚖ and then, at the user's request the same day, its hieroglyphic
  spelling 𓄲𓈖 (dbn: the intestine, Gardiner F 46, over water, N 35), from the Old Kingdom weight Berlin ÄM 8032
  (labelled 50 deben, 2504–2347 BCE), read on Sandra Steiß's photograph on museum-digital (smb.museum-digital.de/object/246,
  CC BY-NC-SA, cited, not hosted). Gardiner's Egyptian Grammar (1927), sign-list F 46, n. 1, cites this same weight for
  "dbn 'deben-weight', O.K.", and §266.4 gives the spelling with a ring determinative early and a stone block later
  (𓊌, left out of the sign). The font is a new Noto Sans Egyptian Hieroglyphs subset (signs-hieroglyphs.woff2).
  The signs stand one over the other, so the text joins them with U+13430 (EGYPTIAN HIEROGLYPH VERTICAL JOINER);
  Noto's font (v2.002, the latest) has no layout for the joiners, so the app's derived font stacks the pair as a
  ligature (a drawn notation, like the old shekel's). Searched
  without result first: the Met's inscribed weights (35.9.5 has a circle and strokes; 15.3.233 writes gold, 𓋞, after its
  70), Turin's hieratic weights (S 9651, S 9659), the Walters' weight of Senusret I (titulary only), the Juridical Stela
  (photograph too small), and the Louvre's blocks of Thutmose III's Annals (Gary Todd's CC0 photographs; the Annals
  regularly write dbn with F 47, Urk. IV 699, 718, but the group was not found on the photographed blocks).

  The drachma signs were checked against the proposal behind them, the TLG's "Proposal to add Greek numerical
  characters" (WG2 N2612, 2003). It describes U+1017B 𐅻 as the drachma of weight in the metrologists ("1 Drachma is
  c.4.3g. Not the same as the currency symbol. Example: Heiberg 2.29"), and says the papyri's year sign 𐅹 "May also be
  used as … Drachma (but not in texts with Greek Drachma Symbol)" (Kenyon). So 𐅻 is not the papyri's currency sign,
  whatever general accounts say. X-XAR and X-EGD keep 𐅂, which their photographs show; X-EGR's S-shaped stroke
  (SB XXII 15454) is neither 𐅻 nor 𐅹 and stays unencoded.

  What is left are leads, not evidence; each needs a document of its own years writing an amount:
  - **The successor's sign, from an article the two share:** X-LAL `₭`; X-KHL `៛`; X-QDR `QR`; X-GNR `FG`.
  - **Found only in writing from abroad:** X-AFR `Kabuli Rs.` (and "Rs. 100 Kabuli" in British
    legation papers of 1932); X-LRK `k.`; X-THS `Tl.`. Each needs the same sign in the country's own writing.
  - **Found but not yet enough:** X-QDR `QDR`, in K. G. Fenelon's _The United Arab
    Emirates_ (London, 1973), a lending-library copy whose text is not open; X-KHL
    `Rls`, in English-language IMF and ECAFE reports (1956, 1966), not Cambodian writing; French writing of
    Cambodia (1969) and Laos (1962, 1969) has "riels" and "kip" as words, not signs.
  - **Not to be confused:** "(L. S.)" beside signatures in French mandate documents for Syria is _locus
    sigilli_; beside an amount, the same documents mean the pound.
  - **Routes tried beyond the Internet Archive (2026-12-16):** Gallica refuses automated queries (a Cloudflare
    check), so it was not used. The Journal de Monaco's site (journaldemonaco.gouv.mc) lists every issue back to
    the 1960s as HTML, but the text is only in the PDFs, which its robots.txt disallows; a copy saved by hand
    would do for MCF, for example issue 6120 of 10 January 1975, p. 23, an order fixing an allowance. The
    Digital Library of the Caribbean (dloc.com, for Haiti's gourdes) is a JavaScript site with no documented
    search interface; its page images and OCR are served from ufdcimages.uflib.ufl.edu, by the item's METS file
    (for example AA/00/09/82/15/00129/AA00098215_00129.mets.xml). The Siamese tical is written "ticals", as a word, in _American Trade with Siam_ (1898).
    The Internet Archive's full-text search drops `$` from queries; the dollar signs were found by searching the
    texts of period publications directly. The archive has no Malagasy or Guinean gazettes; a 1964 thesis on
    Madagascar (archive.org `IA41541117_0013`) has "140 frs.", but in MGF's years, not X-MGC's. The colophons of
    Hanoi books of 1981 and 1984 there print no legible price for VNN. dLib.si (Slovenia's digital library) has
    no robots.txt and serves each document's text and PDF through its EDM/JSON record; it covers Slovenia only,
    so not the dinars after 1991. The National Library of Serbia's digitalna.nb.rs disallows its search pages
    (`/Search.jsp`) in robots.txt, so it was not searched. Searches of 2026-12-17 found nothing for X-GNR
    ("FG", "F.G.", "francs guinéens"), TMM (in Turkmen, Russian and Turkish) or NIC (the archive's texts
    about Nicaragua in 1988–91 are American). The French _Journal officiel_, which gave the kip, writes the riel
    only as the word "riels" in the issues the full-text search found.
    Slovene newspapers of 1994 on dLib.si write the Serbian dinars as the word "dinarjev", not a sign.
  - **Settled:** X-KPA takes the word `원`, as MDL takes "lei" (the user, 2026-12-17).
  - **Settled:** X-EER, the kroon of 1928–40: Wikipedia has `KR` for both kroons, but writing of the time has
    `kr.`, as EEK's documents have `kr`.

- **2026-12-24 by Claude Code:** the last three of the first list are cited: UZS `soʻm` (Lex.uz), MOP `MOP$` (judgments of
  Macao's courts; the press and hotels write the code, MOP) and ALL `Lek`, short enough for a badge, with "Lekë" and "L" in
  its note. ALL has one shop's list only. Left: the currencies that still have no sign, mostly ancient and medieval, and
  the leads above.

- **2026-12-24 by Claude Code (codes A to X-F):** three more codes have a sign: X-COB `$` (two Bogotá books, 1896 and 1901),
  X-DEB `Thlr.` (a Bremen society's price, 1866) and X-DEN `Thlr.` (Leipzig, 1774 and 1833). X-ESY (Majorca) writes the word
  "libras" only, in books of 1836 and 1840.

- **2026-12-24 by Claude Code (second pass, signs2):** two codes gained a sign: X-ITK `lir.` (Napoleon's Kingdom of Italy) and
  X-ITQ `lire` (Naples, 1812–13). 118 codes still have none, mostly ancient and medieval. Searched without result: X-IDJ, X-ZAT, X-HUT, X-TRR, X-MNZ, X-LRK, X-DOT, X-TTS, X-VAT, X-MDT, X-COR, X-DEL, X-LVU,
  KRH (archive.org has no South Korean print of 1953–62) and the Italian states' X-ITU, X-ITB, X-ITD and X-ITE.

- **2026-12-25 by Claude Code (third pass, signs3):** 36 more codes have a sign, each read on the page, note or coin, and
  93 still have none (129 before). The old Taiwan dollar (X-TWL) takes `元`, from a Taipei journal of 1947–48, in place of
  Wikipedia's `TW$`.
  - **From print:** X-INS `Rs.`, X-IDJ `ƒ`, X-CDK `francs`, X-CHZ `fl.`, X-CHG `florins`, X-ITD `ll.`, X-ITT `lire`,
    X-SVR `reales`, X-VAT `lb.`, X-MDT `l. Tobacco` and others. X-ITT is no longer open: its word is taken, as words are
    accepted where nothing shorter is found (the user, 2026-12-18).
  - **From the currency's own notes and coins:** X-VNH and X-VNO `ĐỒNG`, X-LRK and X-LAL `ກີບ`, X-LVU `RUBLIS`, X-RUP `РУБЛЬ`,
    X-GRP `ΦΟΙΝΙΚΕΣ`, X-LYM `LIRE`, X-BOS `S`, X-COR `R`, X-ITF `FRANCHI`, X-MBV `NB`, X-DOT `PESOS`, X-DOR `peso` and others.
    `CITED_SYMBOLS` has every source.
  - **Expected to keep no sign: coins (32).** X-AFS, X-AMT, X-BDT, X-ETA, X-INA, X-INC, X-IND, X-ING, X-INK, X-INT, X-INV, X-RSM, X-TNC, X-XAD, X-XAH, X-XAK, X-XAM, X-XCB, X-XDH, X-XGA, X-XGH, X-XGK, X-XIK, X-XLY, X-XMS, X-XPD, X-XPS, X-XTA, X-XTY, X-XUD, X-XVT, X-XFD. They are known by the coins,
    which name no unit or only spell it out, and no list of prices of their years with a sign is known here. Images of the
    Arabic dinars and dirhams were tried, but the legends could not be read with confidence. The others were not searched in this pass.
  - **Expected to keep no sign: Greek and Iranian drachms (4).** X-EGR, X-XSE, X-XPA, X-XSN. The papyri's stroke for X-EGR matches no Unicode
    character (see above); for the other three, no document of their own with a drachma sign is known here.
  - **Handwriting only (23).** X-ATP, X-BEB, X-BEG, X-CNH, X-CNQ, X-CZG, X-DEF, X-EGA, X-ESN, X-HUD, X-INY, X-ITP, X-OTA, X-PLK, X-PTL, X-RUG, X-RUK, X-SEM, X-XBH, X-XBT, X-XFF, X-XLP, X-XRP.
    Accounts and charters of their years may abbreviate them, but there is little or no price print. A sign needs a
    photograph of a dated account. Not searched in this pass, so not settled.
  - **Open, with print possible (34).** MVP, X-AOZ, X-ATT, X-BZC, X-BZH, X-CRR, X-DEL, X-ETS, X-HNR, X-INJ, X-INQ, X-ISV, X-ITA, X-ITB, X-ITC, X-ITU, X-JPS, X-MAM, X-MMS, X-MNZ, X-NGM, X-NLL, X-NPM, X-RUN, X-SAN, X-SOL, X-TRR, X-TTB, X-TTS, X-UZB, X-UZQ, X-XTB, X-YUL, X-ZAT.
    What was found or tried:
    - X-DEL: Lübeck printed a real sign, one joined character for "Mark", before `ß` ("529,054 [sign] 1 ß", Neue Lübeckische
      Blätter, 1852, p. 28, archive.org `bub_gb_yRstAAAAYAAJ` n38; also `geschichtederlbe00hell` n51, "100 bis 120 [sign]").
      No Unicode character for it was identified. It could be drawn in the derived font; that is the user's choice.
    - X-TRR: only the words "переводных рублей" (Финансы и кредит СССР, 1988), too long for a badge.
    - X-BZH: `$` is in Morris, The Colony of British Honduras (1883), which was printed in London, so it doesn't count.
    - X-INJ: a guidebook of 1898 has "chilki" as a word only.
    - X-ITA, X-ITB, X-ITC, X-ITU: no Parma, Modena or Lucca print with amounts of their years turned up. The coins seen name
      soldi and bolognini, not lire.
    - X-CRR, X-HNR, X-TTS, X-TTB, X-BZC, X-ZAT, X-SOL, X-NGM, X-NPM, X-MMS: searches of the archive found nothing usable.
    - X-RUN, X-YUL, X-SAN: no photograph of a note or coin that names the unit was read. X-SAN's countermark says only "نجد".
  - **Added by R-171 (2026-12-28), still without a sign:** `X-YEM`, `X-DZB` and `X-SDM`. No price in their own country's writing of their time was found. `X-AMR` and `X-AMS` have the word on their notes, `ռուբլի`.
  - **Dead ends:** numismatics.org disallows this agent in robots.txt; a few of its pages were requested before that was read,
    and none after. Its coin for X-COR was read on the app's own picture. Wikimedia Commons limits repeated picture requests
    (429), and archive.org's full-text search often failed (502). Rejected: a pamphlet on Georgia of 1919 whose sums predate
    Georgian money, a Brussels magazine for X-CDK.

- **2026-12-31 by Claude Code (fourth pass):** 41 more codes have a sign, and 121 still have none (162 before, with the
  currencies added since the third pass).
  - **Goods that were money (25)** take a pictograph from Noto Emoji, as decided on 2026-12-21; they are listed in
    `PICTOGRAPHS` (scripts/data/overrides.ts). Deerskins and the Creek chalk 🦌, Massachusetts corn 🌽, Chiloé's boards 🪵,
    Potosí's coca 🌿, Pará's cacao 🫘 (the plain beans, not the Aztec drawing), salt bars 🧂, axe-money 🪓, pearls 🦪, bead
    and dentalium money 📿, nzimbu shells 🐚, Kazakh sheep 🐑, the bodo 🐄. Unicode has no cloth and no sable: seven cloth
    moneys take a spool of thread 🧵. The sable takes 🐾, which the app's derived font draws as a sable skin (the user found
    the paw prints poor, 2026-12-31).
  - **From notes, coins and a printing plate, each read on the picture:** X-CNO `半兩`, X-CNH `貫`, X-XTB `ཊམ`, X-XTS `སྲང`,
    MVP `ރުފިޔާ`, X-RUN `руб.`, X-SOL `L.`, X-ZAT `£`, X-YUL `LIRE`, X-CHR `FRANCS`, X-MNZ `DOLLARS`. Tibetan and Thaana have
    new font subsets (signs-tibetan, signs-thaana). The Chinese, Japanese and Korean signs have them too (signs-han,
    signs-hangul), as they showed as empty boxes on a device without such a font.
  - **From print and texts:** X-JPS `石`, from a directory of the daimyo, on the image; X-BBS and X-AGS `lb.`, from the
    islands' printed Acts, on the images. X-KRC and X-XSK `匹` are from texts of 1356 and 822 as Wikisource gives them: a page
    image of either would be better.
  - **Cowries** (the user, 2026-12-31): the Chinese character for a cowrie, `貝`, only where China used the money or traded in
    its market, and in the form of the money's own time. X-CNB (the Yuan History: 雲南民以貝代錢) and X-INW (Fei Xin, 1436) take
    it in place of 🐚. Both are far later than oracle bones, so neither takes the bone-script form; a Shang or Zhou cowrie
    money would, drawn after Heji 8490 (殷虛書契前編 5.10.2; Commons has a public-domain drawing, `貝-oracle.svg`). X-MLC, X-NGC
    and X-UGC keep 🐚, as a local sign was wanted and none was found that is sure: the Akan adinkra _nserewa_ ("cowries",
    adinkrasymbols.org) is four shells round a cross, but nothing read dates it to the money's years.
  - **Leads:**
    - X-TRR: Soviet books write "млн. переводных рублей" in full; a search for "пер. руб." timed out.
    - X-INV: the Siyadoni inscription (Epigraphia Indica I, pp. 162–179, `in.ernet.dli.2015.56636`) counts in drammas. Whether
      it shortens the word was not checked on the plate.
    - X-IDV: the _Java Government Gazette_ (Batavia, 1812–16, `ddd_…_mpeg21` on the Internet Archive) prints "Rupees" as a
      word in the six issues searched by their text layer. The images were not read.
    - X-YEM: the imadi riyal of 1344 AH names itself "عمادي", not riyal. A Sanaa newspaper or law is wanted.
    - X-RUG, X-RUK: Novgorod's birch-bark letters may shorten гривна; not searched.
    - X-ISV: _Búalög_ (Hrappsey, 1775) may print a short form of alin; not searched.
    - X-INQ: Madras regulations of 1806 write "Arcot Rupees" in full.
  - The Internet Archive's full-text search refuses several queries at once (400): send them one at a time.

- **2026-12-31 by Claude Code (fifth pass):** the user asked for better signs than the whole words. 17 words now have a short
  sign, six more codes have a sign, and 121 still have none.
  - **Stamps** are the new source: a state's own writing, dated, and usually short. Each value was read on the picture.
    X-MNZ `$` (1924), X-GEA `მან` (1920), X-AMR `ՐԲ` (1920), X-XRU `f` (Rwanda 1962, Burundi 1963), AZM `m.` (1994, 1998),
    TMM `m` (1994, 2001), X-LYM `M.A.L.` (1950), X-YUL `L.` (1948), X-GQP `PTAS.` (1972).
  - **From print, read on the page image:** X-CHR `fr.`, X-CHG `fl.`, X-CDK `fr.`, X-ARF `$f.`, X-SVR `rs.`, X-VNO and X-VNH `đ`,
    X-ITE `L. c.`. X-SVR's page was printed in 1878, a year after the real ended, for a sum of 1877.
  - **From Chinese and Japanese texts, as Wikisource gives them** (a page image would be better): X-CNQ `貫`, X-XBA `錠`, X-JPK
    `文`, X-THC `貝`. Siam's cowrie takes the Chinese character by the user's rule: Fei Xin (1436) describes Chinese goods
    traded there.
  - **Pictographs:** X-ISV 🧵, like the other cloth moneys, and X-ECQ 📿.
  - **Armenian and Georgian letters** now ship with the app (signs-armenian, signs-georgian), and `錠` in signs-han.
  - **Still whole words, nothing shorter found:** ERN, GNS, GQE, HRD, MDC, TJR, TMT, X-AMS, X-DKM, X-DOR, X-DOT, X-ERT, X-GNR,
    X-GRP, X-HUT, X-ITF, X-ITJ, X-ITQ, X-ITT, X-KHL, X-LBN, X-LVU, X-MAR, X-MDT, X-MMJ, X-MUL, X-PEI, X-PGM, X-PTI, X-RUC, X-RUF,
    X-RUM, X-RUP, X-UAO, X-UZV, X-XTU, and the words in Arabic script: X-AFR, X-EGF, X-EGM, X-GUR, X-IRQ, X-IRT, X-OMS, X-OTK, X-QDR,
    X-SAH, X-TNR, X-TZS. Not all were searched again in this pass.
  - **Looked at without result:** stamps of Tajikistan (1996–98) and Moldova (1992) give bare numbers; Tuva's (1936, 1943) give
    kopecks only, and Fiume's (1919) centesimi; Hungary's of 1946 say "ezer P", the pengő's. For X-ITA, the Parma court
    almanacs of 1824 and 1858 have no sums in their text layers. For X-ITC, Modena's money tables (`tavolediragguagl00cava`)
    write "lire" in full, and "L. 80" only for Piedmont's coins. X-ITU's coin of 1838 says "LIRA". X-CRR: Molina's _Bosquejo_ (1851)
    has "reales" as a word. X-HNR: its real of 1832 names no unit.
  - **Lübeck's mark**, X-DEL (the user, 2026-12-31): its joined sign is drawn in the app's derived font (`lubeckMark`), after a
    Lübeck book of 1859 whose scan is large enough to show the strokes (`geschichtederlbe00hell` n51). Unicode has no character
    for it. 120 codes are left without a sign.
    **Redrawn the same day**, as the user found the first drawing a poor likeness. The character is the "old flourish mark sign" of the
    Medieval Unicode Font Initiative, U+F2F1 (private use). Cardo and Junicode (both under the OFL) have it, but with wide loops and a
    light stem; UnifrakturMaguntia and UnifrakturCook lack it, and Quivira has another sign at that code. So the strokes follow those fonts'
    construction and were fitted to the average of the three signs on pp. 80–81. A Hamburg book of 1838 (Petersen,
    _Geschichte der Hamburgischen Stadtbibliothek_) prints the same sign, seen only in a small clipping on numismatikforum.de.
    **The text under it is "Mk."** (2027-01-01), which the drawing replaces as a ligature, as the old shekel's does "IS". It was `₻`
    (U+20BB) at first, which was wrong: that is another sign, a flourished "m" of 18th-century Denmark and Norway (L2/12-242; examples of
    1729–65), as R-130's report had said. Lübeck's own books write "Mk." in letters: Müller's coin cabinet (1790, `11928294bsb` n103, "50 Mk.
    Lüb. Cour."), von Melle (1787, `10020458bsb` n403, "155800 Mk. Lüb. Cour."), both read on the image, and Dreyer's collection of ordinances
    (1769, `10509315bsb`, about 50 times in the OCR).
  - **The riel's sign**, `៛`, is scaled to the height of Western figures (2027-01-01, the user). Ten Khmer fonts draw it as tall as
    Khmer's letters, 0.82 to 1.10 of the same font's Western "5"; Noto Sans Khmer, which the app has, is the lowest. The font file is as
    it was: a second `@font-face` (`size-adjust: 120%`, `--riel` in app.css) is used unless amounts are written in Khmer digits. It goes by
    the digits and not the language, since Cambodia's own locale writes Western ones. Of the other signs, measured against the same
    figures, none needed it: `₶` and Ghana's `¢` are 0.94 and 0.89 of the figures' height, and the low ones are words in lower case or in
    Arabic letters, which are at their own scripts' size. In the badge, signs less than half as wide as tall (`៛`, `؋`) may now fill
    more of it, but not Latin letters: Ruanda-Urundi's `f`, white on blue, looked like Facebook's logo. No example of `៛` in handwriting was found.
  - **The Danish mark's sign**, X-DKM: the sign of 1576 (`den-kbd-pil-130018166675-001` n112, "2000 [mark] skyldig") was compared with `₻` and is
    not it. It is an "m" followed by a looped flourish, built as the Medieval Unicode Font Initiative's U+F2F2 (private use; in Junicode), but
    rounder. **Traced on 2027-01-01** (`danish-mark.ts`), as the user decided, from the other copy of the same book, whose scan is clearer
    (`den-kbd-pil-130018149983-001` n113, five times on one page; the five averaged). Junicode Bold's own U+F2F2 was used for a few hours first, but
    its flourish has a straight bar and sharp diagonals, where the print's is two round loops and a curl. No font was found with the print's form: the
    Initiative's database lists the character ("marked small letter m sign") only in Cardo (a plain "m"), Junicode and Palemonas (both with the bar).
    Its site, mufi.info, checks for bots, so it was read in the user's browser after the user had passed the check.
    **Redrawn the same day** by hand over the sharpest two of the five prints, as the user asked: the trace of the averaged ink had made the "m" a
    blob and lost the thick and thin. The "m" is as a flat nib writes it, with straight downstrokes, slanting feet and hairlines that run on from the
    cut of each foot. The swoop is a stylised S in one line, its spine unbroken from the top of the loop into the hook.
    **The text under it is "Marck"**, a ligature as Lübeck's "Mk." is. The same book prints the word (n213, "Tal / Daler / Marck / Skilling"). No
    shorter form in letters was found in Danish print before 1713: the OCR of about 20 books was searched (arithmetics of 1552–99, recesses and
    ordinances of 1551–90, the war articles of 1678, Huitfeldt's chronicle of 1652, which has "Marck" about 230 times), but that of the
    blackletter ones is poor, so a short form may have been missed. `₻` itself fits only the mark
    as a sixth of the rigsdaler courant (X-DKC, 1713–1812).
  - **The barred "m" is Hamburg's** (2027-01-01; the user asked where the fonts' form was used). Kruse, _Allgemeiner und besonders Hamburgischer
    Contorist_ (Hamburg, 1753, `10227416bsb`), p. 88 (n107), on Hamburg: "rechnet nach [sign] zu 16 ß a 12 [pfennig sign] Lübisch, oder Hamburgisch", an
    upright "m" joined to a loop, a crossing and a straight bar along the line, as in the Initiative's U+F2F2, with a curled hook below. He uses it for
    other towns' marks too (Copenhagen, p. 66; Pernau, p. 141) and for the mark weight (p. 112). So this is the fonts' form in
    use, for Hamburg's mark.
    Another Hamburg book, Heins's _Tyrocinium mercatorio-arithmeticum_ (1726, `tyrociniummercat00hein`), prints a different sign for the same mark,
    before or after the sum: "7350 [sign]" (p. 101, n120), "1 [sign] Lübisch" (the same page). It looks like `₻` as L2/12-242 shows it in
    Danish print of 1729–65: a small loop, a bowl with a bar through it and a curl below. So `₻` was not only Danish and Norwegian.
    Kruse's volume of 1777 (`10227417bsb`), p. 91 (n110), has that sign for this very money, before the sum: "an [sign] Banco?", "Fac. [sign] 4844:14: 9",
    beside "[sign] Courant". So X-DEH now has `₻`, before the sum (the user's choice), in place of
    "Mrk. B." from the volume of 1784. The app's Noto Sans already has the sign, in the printed form.
    Swedish print: nothing found. One page of the trading company's contract of 1625 (`swerigesrijkesge00usse` n12) counts in "Daler", in
    words; the listing has no Swedish arithmetic from before 1779, and X-SEM ends in 1533, so its sign would have to come from manuscripts.
  - **The lev's letters** (2027-01-01, the user: general shapes before 1962, and see how the 20th century printed it). `лв.` can
    have the general shapes, as in Russian, or Bulgarian ones: a pointed `л` and a tall `в`. Read on page images at archive.org:
    - General: books of 1963 (`instrumentoznanie` n74, "Цена 0.36 лв."), 1968 (`2_20260510_20260510_2109` n135), 1979
      (`3_20260804` n277), 1980 (`6_20260806` n335), 1982 (`1_20241224_20241224_1702` n510) and 1989 (`ao94_mecw-bulgarian-49`
      n540); the state gazette of 1992 (`88-1992` n29) and 1996 (`2-1996_202511` n0, "Цена 20 лв."); a magazine of 1993
      (`games-music-1` n22).
    - Bulgarian: the covers of a magazine in April, June and September 1998 (`master-games-01`, `-03` and `-05` n0, "Цена:2990
      лв."). In capitals, `ЛВ.` has the pointed `Л` in 1994 (`computer-games-bg-1994-n1` n18), but not in a later issue of 1995.
    - Mixed since 1999: general on a cover of January 2002 (`pc-mania-bg-045` n0); both in one bank's advertisement of 2015
      (`bulgaria-air-on-air-2015-01` n6), the Bulgarian in its small print.

    A second search the same day (the user: keep looking for price samples), again read on the page images:
    - General: nine more books, of 1963 (`1-._20260415` n178, `2-._20260415` n120), 1965 (`1_20261110` n171), 1966
      (`2_20260801` n236), 1969 (`bulgaria-015.4977-d959` n41), 1982 (`8_20260806` n314), 1984 (`1_20260406_202604` n381),
      1985 (`5_20260617` n388) and 1989 (`11_20260701` n415), all but that of 1969 from one publisher and one printer; the cover
      of a computer magazine of 1988 and an advertisement in it (`computerforyou`, `4-5'88.pdf`, "Цена 1,20 лв."); a magazine's
      subscription rates of December 1994 (`computer-games-bg-1994-n3` n34, "73лв."); the state gazette of 15 September 1998
      (`108-1998` n0, "Цена 450 лв."); an order form and two advertisements of 1998 (`igromania-bg-02` n12,
      `master-games-06` n19, `pc-mania-bg-005` n1).
    - Bulgarian: a sports weekly of 1 May 1973 (`br-120-09-1973` n0), the earliest price found in these shapes, though in
      stotinki: "25 ст.", with the `т` like an m. Its articles are set in them too. A second magazine's cover of September 1998
      (`igromania-bg-06` n0, "990 лв."), and the first one's of October (`master-games-06` n0). `ЛВ.` in capitals with the
      pointed `Л` in two more issues of 1994 (`computer-games-bg-1994-n2` and `-n3` n34).
    - Between the two: railway tickets that their Commons title dates to January 1995, "9.00лв", with a pointed `л` and a small
      `в`.
    - Not prices: the hanging signs of a Sofia supermarket in the 1970s and of one in 1981 are in Bulgarian shapes
      (lostbulgaria.com, `?p=3224` and `?p=1077`). The type specimens of two printers have only general text faces: the state
      printing house "Дечо Стефанов", 1957, and Profizdat in Sofia, undated.
    - Not found: a price tag or a shop's price list with `лв.` Price cards in a Sofia department store in the 1960s give the
      figure alone (`?p=33`). No daily newspaper was found.

    So BGN has the Bulgarian shapes (`symbolLang`), and BGL, BGM and BGO the general ones. For BGL both were in print, the Bulgarian
    ones in the press and on signs from the 1970s; but every `лв.` in small letters found before 1995 is general, and after
    that the two kinds are about even. The sample is still small. Two scans, of books of 1977 and 1997, are texts set again in a modern font, and don't count. Type.today's article on
    Bulgarian Cyrillic dates the shapes to after the Second World War, with posters and stamps from 1963 on.

  - **Leads:** X-MMS: Mindon's coin (1852) may read `ကျပ်`; not read with confidence. X-IDG: the Batavia Society's _Verhandelingen_
    print "Rds." for the rixdollar; no guilder sum was found in four volumes. X-RUF: a Chita paper of 1922
    (`dalnie-vostochnyj-put---dvr----nnn`) prints "руб.", but for silver money, after the paper rouble.
  - **A mistake:** about ten requests were made to numismatics.org, which disallows this agent (see the third pass), before that
    note was read again. Nothing from it is used. Do not request it.
    Its collection has an API, but robots.txt closes the whole site to this agent, the API too. Nomisma's query service
    (nomisma.org/query, no robots.txt) holds 97,501 of its objects, under the ODbL. A search there for Honduras, Costa Rica or San José
    found none, so it does not help with the reales. To use the API itself, the society's permission is needed (OUTREACH.md).

- **2027-01-01 by Claude Code (sixth pass):** seven more codes have a sign; 121 have none. All seven were on the third pass's lists of
  coins and handwriting "expected to keep no sign": published inscriptions and accounts do have short forms. Each was read on the page image.
  - **From inscriptions:** X-INU and X-INY `ಗ` ("ga 738", Belur 107 of 1273; "ga 5", Belur 28 of 1556, also Belur 31, "ga 25"), from
    _Epigraphia Carnatica_ V; X-INV `द्र` (the Siyadoni stone, 912–913: वराहद्र १३५०); X-INC `द्र` (Sanchor, 1288; also Bhinmal, 1249,
    "द्र १५", same volume, n77); X-XMA `𑼪𑼴`, "mā" (the Mantyasih plates of 907: "pirak mā 5"). All stand before the figure.
    The Carnatica and Sarkar's _Corpus_ print Roman letters, so the letter shapes are the script's, not read on a stone or plate. A
    photograph showing `ga` or `mā` would settle them.
  - **From print and accounts:** X-PLK `gr.` (Kraków's accounts for 1390, "XX gr."); X-DEF `pf.` (the city's price list for
    apothecaries, 1656, with columns "Güld. | Kr. | pf.").
  - **Fonts:** signs-devanagari, signs-kannada and signs-kawi, in the last family of the stacks, which is now called "Last Signs" (it was
    "East Asian Signs"). signs-devanagari holds every Devanagari letter of the catalogue, and a test keeps it so.
  - **Looked at without result:** X-ING: the Baigram plate (Gupta year 128) shortens only its land measures and writes dīnāra in full
    (`in.ernet.dli.2015.56981` n119–n120), and the Damodarpur plates show only the full word in the text layer. X-XLP: the text layers of the Paris ordinances of 1499 and
    1649, the _Grand coustumier_ of 1536 and the city council's registers from 1499 have "parisis" in full or nothing.
    X-CZG: no "gr." in the text layers of four volumes of Bohemian and Moravian charters and church accounts; Kraków's books write "gr. prg.", which is not Bohemian
    writing. X-XRP: Ragusa's statutes give no short form in the text layer. _Historical Inscriptions of Gujarat_ 3: none found.
    archive.org has no Bulgarian daily of 1962–1999.
  - **Leads:** X-ATP: Lower Austria's toll tariff of 1681 (`10487989bsb`) has columns "fl. ß. pf.", with no pound among them.
    X-NPM: a set of dated legal documents (`collection-of-legal-nepalese-documents-item-count-`) writes the mohar short; nepalica.hadw-bw.de
    disallows all robots, so don't use it. X-XFF: Ghaligai's _Pratica d'arithmetica_ (1548 and 1552, `bub_gb_RtpztA72NS0C`), printed after the florin's last year here.

**2027-01-01 by Claude Code (seventh pass): thirteen more signs.** Each was read on the page image:

- From accounts, rent-rolls and wills: the livre parisis (X-XLP, `l. p.`), Viennese pfund (X-ATP, `tal.`), Prague
  groschen (X-CZG, `gr.`), Hungarian florin (X-HUD, `fl.`), Ragusan perpera (X-XRP, `ypp.`), Pisan lira (X-ITP,
  `lib.`), Flemish pound (X-BEG, `℔`), Florentine florin (X-XFF, `f.`) and Swedish mark (X-SEM, `marc.`).
- From registers, laws and an almanack: the VOC guilder (X-IDG, `ƒ`), British Honduras currency (X-BZC, `£`), and the
  liras of Parma (X-ITA) and Modena (X-ITC), both `L.`

`℔` is drawn by Noto Sans, added to `signs-latin`. The medieval forms are read in printed editions, which keep the
clerks' abbreviations but may set them in modern type.

What helped: the Internet Archive's full-text search finds abbreviations inside scans. It refuses some queries
(HTTP 400), so keep to a few plain ones at a time. 109 currencies still have no sign. Leads, seen in search results
or machine text only:

- **Delhi tanka (X-INT):** Sircar's Indian Epigraphical Glossary gives "ṭaṃ" for ṭaṅka. It needs an inscription of the
  Sultanate's own years.
- **Arcot rupee (X-INQ):** "Arcot Rs." is in the Calendar of the Madras Despatches, 1744–1755, but that is a modern
  summary. It needs the original records.
- **Nepalese mohar (X-NPM):** published legal documents (OAPEN's Slavery and Unfree Labour in Nepal) are unread.
- **State of Franklin (X-USF):** the 1785 acts in Ramsey's Annals of Tennessee; the acts' prices weren't found in the one copy whose text loaded.

Looked for and not found: the Java rupee (X-IDV) in two issues of the Java Government Gazette; the Frankish denier
(X-XFD) as "den." in the 1886 edition of Irminon's polyptych; the Honduran real (X-HNR) in the official bulletin of
1832; and a transferable rouble (X-TRR) shortened in print before 1991.

**2027-01-01 by Claude Code (eighth pass): four more signs**, each read on the page image:

- **Brazilian sugar (X-BRA) `@`:** the arroba's sign, in a Bahian sugar mill's account books of 1622–1653.
- **Medieval pfennig (X-DEO) `d.`:** Aachen's city accounts, 1344.
- **Dried cod (X-NFC) `qtl.`:** the tariff in the Newfoundland Almanac for 1891.
- **Indo-Scythian tetradrachm (X-XIS) `𐨯`:** the Kharosthi letter _sa_, for the stater, on a silver saucer from Taxila. It was
  on the third pass's list of moneys expected to have no sign. It has a font of its own (signs-kharoshthi), and amounts
  now treat the ancient right-to-left scripts as they do Arabic.

106 of the catalogue's 856 currencies still have no sign. Settled or rejected:

- **Nepalese mohar (X-NPM):** documents of about 1900 write `मोरु` and `मोहरु`, but that is the mohar rupee, of two mohars
  (the glossary of Slavery and Unfree Labour in Nepal). It would be wrong by half for the app's mohar. A sign for the single mohar is
  still wanted.
- **Frankish denier (X-XFD):** the polyptychs of Saint-Germain and Saint-Remi, as printed, spell out "denarios".
- **Indo-Greek drachm (X-XIG):** the Taxila silver also has _dra_ for the drachm, but a century after this coin's last year here.
- **Trinidadian dollar (X-TTS):** Fraser's History of Trinidad has `$`, but in its own words of 1891 or in a letter after 1819.
- **British Honduras dollar (X-BZH):** the two books of 1883 with `$` were printed in London, as noted before.

Leads, in machine text only: the **Norwegian penny (X-NOP)** is `pen.` in Bishop Eystein's land register ("xv. pen."), which was
written just after this currency's last year (1387), though some entries copy older ones. The Madras Almanacs of 1813 and 1815
mention the **Arcot rupee (X-INQ)** only in words in the parts that could be read; their scans are poor.

**2027-01-01 by Claude Code (ninth pass): one more sign, and two checked again at the user's request.**

- **Navarrese penny (X-ESN) `d.`:** "XV d. carlines blancos" in the royal accounts of 1365. 105 currencies still have no sign.
- **Brazilian sugar (X-BRA) `@`:** now cited to the page of white-sugar sales: 250 @ at 720 réis make 180,000 réis, so the sign is
  the arroba. The book is a printed transcription. A photograph of the manuscript, or another from Brazil of 1614–1697, would
  show the sign's shape then; none was found in the other volumes of the series.
- **Indo-Scythian tetradrachm (X-XIS) `𐨯`:** the letter can be seen in Konow's plate XIX, no. 3, beside the numeral 20, as
  the font draws it but with a curl at the foot. That it means the tetradrachm is Marshall's view (Taxila II, pp. 609–610). John
  Allan took the same figures for weights in Parthian tetradrachms.

Looked for and not found: **Alexander's drachma (X-XAL)**: an Athenian account of 306/5 BCE (IG II² 1492) pays out "Alexandrian
silver", but in talents. **Crusader bezant (X-XCB)**: the Teutonic Order's charters (Strehlke, Tabulae) write "bisantii" in
full. **Sasanian drachm (X-XSN)**: silver vessels give their weights as "S" (stater) and "ZWZN" (drahm), the second a whole word and
both of them weights. **Hyperpyron (X-XBH)**: the text layer of Miklosich and Müller, vol. 4, is unusable. The papal tithe accounts
of Hungary (Rationes collectorum, 1887), for **X-HUA**, weren't found online.

**2027-01-01 by Claude Code (tenth pass): four more signs**, each read on the page image. 101 currencies still have no sign.

- **Grivna of kuna (X-RUK) and grivna of silver (X-RUG) `грⷡн`:** a wooden seal from a sack of tribute, Novgorod, about 1075–1125
  (cylinder no. 19), has the word shortened, with its в above the line. The drawing on p. 142 shows it. Birch-bark letter no. 710
  (about 1160–1200) names both moneys and shortens both the same way, so both get the sign. The в has a small font
  (signs-cyrillic). The volumes are one item on the Internet Archive, `novgorod-letters-on-birch-bark`, files NGB-1 to NGB-12.
- **Kashmir chilki rupee (X-INJ) `Rs.`:** Logan's report on the state's finances, 1891.
- **Luccan lira of the duchy (X-ITU) `L.`:** Mazzarosa, Lucca, 1841.

Looked for and not found: **State of Franklin (X-USF)**: its acts in Ramsey's Annals (pp. 296–297 of the copy `annalsoftennesse01rams`)
have "twenty-five pounds" in words. **Paraguayan peso hueco (X-PYH)**: nothing in El Archivo Nacional de la Asunción (1900) or the first volume of
the Revista del Instituto Paraguayo. **Novgorod denga (X-NVD)**: not in Valk's charters (1949) in a short form.

The same day, a fifth sign, which leaves 100: **Java rupee (X-IDV) `Rop.`**, in the Java Government Gazette of 3 June 1815, p. 1 (page
image). The user downloaded the Bataviasche Courant of 7 September 1816 from Delpher; its supplement has only the word, "2½ Ropy". The
earlier searches of the Gazette missed the short form because they covered few issues and looked for the English word. The
Gazette's issues on the Internet Archive are open; some of the Courant's are not, and Delpher doesn't allow automated reading.

**2027-01-01 by Claude Code (eleventh pass): no new sign**; 100 currencies still have none. What was read, so that nobody repeats it
(by text layer unless a page image is named; a text layer can miss a short form):

- **Gupta dinar (X-ING):** the Baigram plate (Epigraphia Indica XXI, pp. 81–82) shortens its land measures at the end ("dro 2") and writes
  dīnāra in full. So do Fleet's Gupta inscriptions (nos. 7–9, 62) and, as far as searched, the plates in Epigraphia Indica XV, XX and XXIII.
- **Krishnaraja rupaka (X-INZ):** the Anjaneri plates have the word in full, "कृष्णराजरूपकशतं १००" (Epigraphia Indica XXV, p. 232, line 38,
  page image).
- **Transferable rouble (X-TRR):** two handbooks on Comecon and its organisations, one on its technical cooperation, and Финансы и кредит СССР
  (1988) write "переводных рублей" in full every time. No "перев. руб." was found.
- **Maria Theresa thaler (X-ATT):** Peez and Raudnitz (Vienna, 1898) and four volumes of the Oesterreichische Monatsschrift für den Orient
  write it in full. "Maria Ther.-Thlr." is in a Berlin journal of 1866, which is foreign. Lead: the Austrian consuls' trade reports.
- **Norwegian penny (X-NOP):** in Norges gamle Love I the laws have "peningar" in full; "pen." is in the editors' footnotes. Four volumes
  of the Diplomatarium Norvegicum gave no "pen." after a number before 1387.
- **Others:** the Madras Almanac of 1815 has "Arcot Rupees" in full (X-INQ). Two Russian books on Bukhara have "тенговъ" in full (X-UZB).
  Three Portuguese collections gave no short form of the libra (X-PTL), and Mertens and Torfs III none of the groot (X-BEB).

**2027-01-01 by Claude Code (twelfth pass): three more signs**, each read on the page image. 101 currencies still have no sign
(new currencies have joined the catalogue since the last count). Editions that photograph the manuscript are the way in: the printed text
writes the word out, and the photograph shows how it was shortened.

- **Trebizond asper (X-XTA) `ἄσπ.`:** the Vazelon monastery's book of deeds, main hand of the early 15th century, in Uspensky and Beneshevich
  (1927), item `vazelonskieakty42`. The edition prints "ἄσπρα"; plates 3, 6 and 7 (leaves 10v, 55v, 57v) show ἄ with σπ above it and a stroke.
- **Abbasid dinar (X-XAD) `د`:** a poll-tax receipt of October 953 from al-Ashmunein, in Karabacek, Mittheilungen Papyrus Erzherzog Rainer
  II/III, pp. 162–163, who calls it the usual abbreviation. On plate III the letter is only a small stroke, so the reading is his.
- **Umayyad dinar (X-XUD) `νᵒ`:** the Greek tax accounts of Aphrodito, 699–705, P. Lond. IV 1412, pp. xliv and 87. The
  scribes also write it quickly with a dot for the o, “ν·”; Bell prints νᵒ (p. xliv). Unicode has no raised
  Greek omicron, so the sign has the raised Latin o.

Looked for and not found: **Serbian dinar (X-RSM)**: the charters in Stojanović and in Miklosich's Monumenta Serbica have "динара" in full, as far
as their garbled text layers show. **Costa Rican real (X-CRR)**: the laws of 1839–40 and of the 1850s write "reales" in full; the volumes for
1842–50 weren't found. **Hyperpyron and stavraton (X-XBH, X-XBT)**: the deeds of Mount Athos with plates aren't open on the Internet Archive.

Leads: the Fatimid dinar (X-EGF) has the whole word; Karabacek no. 5 (1036, plate III) uses a shorter sign for it. For the Abbasid and Umayyad
dirham (X-XAH, X-XDH), try the same volumes. Grohmann's Arabic Papyri in the Egyptian Library is lending-only on the Internet Archive.

**2027-01-01 by Claude Code (thirteenth pass): five more signs**, each read on the page image. 96 of the catalogue's 863 currencies still
have no sign. All five are single words: the sources have nothing shorter for these coins.

- **Delhi tanka (X-INT) `टंका`:** the gem prices in Thakkura Pheru's Ratnapariksha, from a manuscript copied in 1347. In the same manuscript
  "टं०" is the weight called ṭaṅka, not the coin, so it isn't the coin's sign. signs-devanagari gained ट and ं.
- **Ottoman akçe (X-OTA) `اقچه`:** the market dues in the Kanunname-i Al-i Osman, p. 26.
- **Rasulid dirham (X-YER) `درهم`:** the court's book of prices, Nur al-maarif, 1294–1295, vol. 1, p. 226.
- **Abbasid dirham (X-XAH) `درهم`:** a lead poll-tax seal, perhaps of 900, in Karabacek (1887), p. 176.
- **Mamluk ashrafi (X-EGA) `أشرفي`:** Ibn Iyas, Badai al-zuhur, vol. 2, p. 22, on 1438.

The same day, a sixth (100 of 869 currencies have none, as new ones have joined the catalogue): **Burmese kyat (X-MMS) `ကျပ်`**, Judson's dictionary (Maulmain, 1852), p. 163,
`adictionaryburm01judsgoog` n164. It has a font of its own, signs-myanmar, with every Burmese letter of the catalogue, and a test keeps it so.

Looked for and not found: **Hejaz and Nejd riyal (X-SAN)**: Umm al-Qura (Mecca; its issues are on the Internet Archive as
`sim_umm-al-qura_1926-1928_N`) counts gifts in majidi riyals in May 1927 (no. 128, p. 4), which are Ottoman coins. About 27 issues were searched by text layer.
**British Honduras dollar (X-BZH)**: the Honduras Almanack printed in Belize in 1829 has "$3 to $6", 26 years too early. **Frankish denier (X-XFD)**:
"den." in the fragments of the Reims polyptych (Guérard, 1844, p. 288) comes from a later copy. **Visigothic tremissis (X-XVT)**: the slates have
"tremisse" in full. Nothing usable for X-HNR, X-DZB, X-HUA or X-XKH in the books tried. Lead: the Crimean khans' letters
(`vivasss_mail_1864_201809`, page images only) for the Crimean akçe (X-UAC).

**2027-01-02 by Claude Code (fourteenth pass): twenty more signs.** 80 of 869 currencies still have no sign. Each was read on the
page image. Four are short forms; fifteen are the word itself, as nothing shorter was found.

- **Short forms:** Norwegian penny (X-NOP) `den.`, the papal collectors' accounts, 1327; Parthian drachm (X-XPA) `δρ.`, a Greek deed
  of sale from Avroman in Kurdistan, November 88 BCE; Brabant groot (X-BEB) `gr.`, a deed of Lier, 1500; Trinidadian dollar
  (X-TTS) `dol.`, the island Treasurer's account of July 1803, whose columns are headed "dol. bits.".
- **Words on the money:** Umayyad dirham (X-XDH) and dirham of Córdoba (X-XCO) `درهم`; Almoravid dinar (X-XAM) `دينار`; Bukharan
  tenga (X-UZB) `تنگه`, on a note of 1918 that says it again in Russian. The Córdoba coin is of 767, five years before the app's first value.
- **Words in texts:** Almohad (X-XAK) and Hafsid and Marinid dinar (X-XHF) `دينار`; Ilkhanid dinar (X-XIK) `دینار`; Moroccan mithqal
  (X-MAM) `مثقال` and falus (X-MAF) `فلوس`; Aceh mas (X-IDM) `امس`; Cilician tram (X-AMT) `դրամ`; medieval Serbian dinar (X-RSM) `динар`,
  King Milutin's letter of 1320 ("динаре"); Crusader bezant (X-XCB) `besans`; Visigothic tremissis (X-XVT) `tremisse`, slate 102;
  Frankish denier (X-XFD) `denarii`, the polyptych of Saint-Germain, whose edition may spell out what the manuscript shortens.
- **Sulu cotton cloth (X-PHK) 🧵**, as the other cloth moneys have.

signs-armenian gained դ, ր, ա and մ for the tram.

Read and not used: **Eastern Karakhanid dirham (X-XEK)**: BM Oriental Coins II, no. 432 has "هذا الدرهم", but it was struck at Bukhara in 1003, 43 years before
the app's first year and in the western lands. **Alexander's drachma (X-XAL)**: "ἀργυρίου Ἀλεξανδρείου δραχμάς" in OGIS 326, from about
152 BCE, long after 291 BCE. **Mahdist riyal (X-SDM)**: Shuqayr (1903) has "ريال", but he wrote in Egypt after the event.
**Transferable rouble (X-TRR)**: "TRbl" is from West German papers; the Czechoslovak and Polish ones write it in full.
**Hejaz and Nejd riyal (X-SAN)**: no. 40 of Umm al-Qura (October 1925) has none on its first page or the lower half of its last; the early issues are items
`UmAlquraNewspaper_0NN`, and their text layers are poor.

Lead: the other Umm al-Qura issues of 1925–27 are unread.

**2027-01-02 by Claude Code (fifteenth pass): ten more signs and two stronger citations.** 70 of 869 currencies still have no sign. Each was
read on the page image. The user had four small fonts downloaded for this (Noto Sans Phoenician, Lycian, Brahmi and Old South Arabian); a
test checks that each holds every letter of its script in the catalogue.

- **A short form in place of a word:** Frankish denier (X-XFD) `den.`, from the grain prices of the Synod of Frankfurt, 794 (MGH Capitularia I,
  p. 74): "ordeo den. I, sigalo den. II". It replaces `denarii`.
- **A better date:** dirham of Córdoba (X-XCO): Lavoix lists coins of 775 to 781 as the same type as that of 767, so the legend falls within the
  app's years.
- **In the coin's own script:** Carthaginian shekel (X-TNC) `𐤔𐤒𐤋`; Lycian stater (X-XLC), first given the word _ada_ and corrected in the next pass;
  Western Satraps drachm (X-XWS) `𑀓𑀸𑀳𑀸𑀧𑀡` and punch-marked kārṣāpaṇa (X-INA) `𑀓𑀸𑀳𑀸𑀧𑀦𑀸`, each spelt as its inscription has it; Gupta dinar (X-ING)
  `𑀤𑀻𑀦𑀸𑀭`, whose plate writes a later Brahmi than the font draws.
- **A letter on the coin:** South Arabian silver unit (X-YES) `𐩬`. Hill leaves open whether it names the value or a mint. The Qatabanian word
  ḫbṣt wasn't used: Irvine (1964) says none of these words can be matched safely to one coin.
- **Words in texts:** Krishnaraja rupaka (X-INZ) `रूपक`, the Anjaneri plates of 709/710; Novgorod denga (X-NVD) `денгі`, the treaty of 1470–71, from a copy;
  Portuguese libra (X-PTL) `libras`, a royal charter of 1258; Golden Horde dang (X-XGH) `دنك`, on coppers of New Sarai.

Looked for and not found: a short form of the Crusader bezant (X-XCB) in Strehlke's _Tabulae_ and Delaville Le Roulx, vol. 2. "Biz." is in Venetian papers
of about 1300 on Tunis (`bub_gb_t9l2VezCLp4C` n406–n409), which count Tunis's bezants, not Acre's.

Leads: "δι" for διναρο, dinar, in an undated Bactrian letter, ac, line 3 (Sims-Williams, _Bactrian Documents_ II, p. 39), might suit the Kushan dinar (X-INK) if
it is early enough. Tyre's first coins name their
value in Phoenician (X-XTP), which the new font could show; Hill's catalogue of 1910 wasn't open to read.

**2027-01-02 by Claude Code (sixteenth pass): the weak signs again.** Two new signs and two corrections; 68 of 869 currencies still have no sign. The user
had two more small fonts downloaded, Noto Sans Imperial Aramaic and Noto Sans Nabataean.

- **Corrected, Lycian stater (X-XLC) `𐊖𐊆𐊜𐊍𐊀`**, _sixla_, in place of _ada_. eDiAna glosses _sixla-_ as "Lycian stater (coin)", after Frei (1977), who takes _ada_ for
  more likely the Persian siglos. Read on TL 57, which Kalinka (1901) spells _sikla_.
- **Corrected, Iranian tūmān (X-IRT):** the word was cited to laws of 1906–1923, a century after the currency's last year. It now rests on the Safavid state manual
  Tadhkirat al-muluk, about 1726, in facsimile.
- **Persian siglos (X-XPS) `𐡔`**, one letter for shekel, in a list of gifts from Elephantine, about 419 BCE: "כ ש //", silver, 2 sh.
- **Nabataean drachm (X-XNB) `𐢖𐢑𐢗𐢍𐢔`**, selaʿin, on a tomb at Hegra, about 5 CE. Hill identified these selaʿs with Aretas IV's drachms (see the page's note).

Checked and left as they were:

- **South Arabian silver unit (X-YES):** Hill repeats his doubt in the British Museum's catalogue of 1922. Munro-Hay's _Coinage of Arabia Felix_ (2003) is lending-only,
  and the museum's site has a bot check.
- **Livre of the Isles of France and Bourbon (X-MUL):** "5 liv. 8 s." to the piastre in February 1793 (d'Unienville, `bub_gb_IJE9AAAAMAAJ` n592) must be French livres: the
  islands' own stood at 10 in coin by 1791 and at 25½ in paper that September. His other "liv." are pounds of sugar and grain.
- **Dominican pesos (X-DOR, X-DOT):** "$ 150.000" (`geografafsicohi00gurigoog` n28, 1871) is the United States' rent for Samaná. A geography of 1866 has only "pesos fuertes".
- **Crusader bezant (X-XCB):** no short form in Paoli's _Codice diplomatico_ (1733) or the charters of Josaphat (1880).
- **Medieval Serbian dinar (X-RSM):** none in Stojanović, vol. 1, part 1. These were all searched by text layer only.
- **Persian daric (X-XPD):** an Aramaic word for the gold coin is still to be looked for.

**2027-01-02 by Claude Code (seventeenth pass): a drachma for Roman Egypt, and the Merovingian solidus.** 68 of 871 currencies still have no sign (two were added the same day).

- **Roman Egyptian drachma (X-EGR) `𐆌`** (first drawn over `δραχ`, changed later the same day; see below). The S-shaped stroke that earlier passes left out because Unicode lacks it. Kenyon (_Palaeography of Greek Papyri_,
  p. 154) lists it among the Roman signs; the Ptolemaic one is 𐅂. It is in BGU XV 2501 of 183 CE, line 6. BGU XV 2539 (149–151) and
  BGU III 791 (205–206) have the same sign. "δραχ" is the scribes' short form, clear in line 12 of BGU XV 2501. The Berlin museum's site (berlpap.smb.museum) gives the photographs.
- **Merovingian solidus (X-XMS) `sol.`**, in the will of Ermintrude on papyrus. Tardif took it for an original of 700. It is a copy of the will's own time (Barbier), and Laporte
  puts the will between 590 and 630/645.

Looked for and not used:

- **Later copies:** `scill'` for the Kentish gold shilling (X-XEE; Liebermann I, p. 11) is in the Textus Roffensis, of the 12th century. `soł` in the Wolfenbüttel Lex Salica is
  of the 8th.
- **Hejaz and Nejd riyal (X-SAN):** the official paper _Umm al-Qura_ (`sim_umm-al-qura_1924-1926_*`, `UmAlquraNewspaper_*`) counts in Majidi, Indian and "French" riyals in the
  issues whose text could be searched (to no. 70, by a poor text layer), never in the new state's own.
- **Maria Theresa thaler (X-ATT):** "M. Th. Thaler" is in German and Dutch print (von Maltzan, 1873), which is foreign. Not found in four volumes of the Vienna ministry's _Nachrichten_
  or three of the Vienna Geographical Society's _Mittheilungen_.
- **Nummus (X-XRN):** "N XLII" is on the Vandals' bronze (Wroth, 1911), another kingdom's coin.
- **Hungarian denár (X-HUA):** no "den." in Theiner's _Vetera monumenta_, vol. 2, by its text layer.

The same day, the dinars and dirhams that have only the whole word:

- **Changed, Fatimid dinar (X-EGF) `ينر`**, in place of the whole word. It is the sign on a poll-tax receipt of 1036: the end of the word in one stroke, without its first letter. Karabacek (1887, p. 170) says
  several papers confirm it, and it is clear on his plate III, no. 5.
- **Abbasid and Umayyad dirham (X-XAH, X-XDH):** no sign for the dirham in Karabacek's volumes of 1887, or in vols 3–5 of Grohmann's _Arabic Papyri in the Egyptian Library_, whose scans
  `grohmann-arabic-papyri-in-the-egyptian-library-vol.-3.-administrative-texts` and the next two are open. Searched by text layer only, and it is poor.
- **Not searched:** the Ayyubid and Mamluk, Maghribi, Ilkhanid and Rasulid coins, and the later rials, rupees and tengas. Lead: the accountants' siyaq script, for the tūmān and the Ilkhanid dinar.

Later that day, after the user asked for a more standard drachma sign:

- **Roman Egypt's drachma has a Unicode character: 𐆌 (U+1018C, GREEK SINUSOID SIGN)**, added in 2014. This corrects the notes above and of 2026-12-21, which say that none matches. The chart says only that it "designates year", but
  the papyrologists' proposal ([L2/12-034](https://www.unicode.org/wg2/docs/n4194.pdf), p. 2) says it "can have a variety of other meanings, including the drachma", and dates it from 30 BCE. F. W. G. Foat, "Sematography of the Greek
  Papyri", _Journal of Hellenic Studies_ 22 (1902), p. 157, prints the same curve, "used alone before numerals: drachmae"; on p. 159 he gives the normal form as an angled stroke with a small tail. Noto Sans Symbols 2 has the character, but
  `signs-symbols-2.woff2` left it out. Done: it is added there, X-EGR has `𐆌` in place of the drawn `δραχ`, and the drawing is gone.
- **Persian siyaq (X-IRT, X-IRQ, X-XIK): not usable beside amounts; on badges since 2027-01-02 (below).** Accountants marked tomans with a long dash and dinars and qirans with a slash, beside siyaq numbers ([L2/15-122](https://www.unicode.org/L2/L2015/15122r-persian-siyaq.pdf), pp. 7–12,
  from a primer of 1923 and a modern manual). Beside the app's figures the dash would read as a minus sign. Unicode has not encoded them. Its Indic rupee mark 𞲰 is a slash too.
- **Ottoman siyaq (X-OTA, X-OTK):** the proposal ([L2/17-348](https://www.unicode.org/L2/L2017/17348r-ottoman-siyaq.pdf)) has numbers only, no mark for the coin. Its text was searched, not its pictures of documents.
- **Dirhams (X-XAH, X-XDH):** full-text search finds "د" for the dirham only in modern reference books; nothing in Becker's _Papyri Schott-Reinhardt_ (1906) or the Rainer collection's guide (1894), by text layer.

2027-01-02, later: two more signs, leaving 66 of 872 currencies without one.

- **Bactrian drachm (X-AFB): `δρχ`.** A label on a jar in the treasury at Ai Khanoum: "καὶ Ὀξυβάζου δρχ φ", 500 drachms (Lerner 2011, p. 106; first edition Rapin 1983, not read). Lerner, p. 110: "Greek Baktrian drachmas, abbreviated as δρχ".
- **Arcot rupee (X-INQ): `Rs.`** "Arcot Rs. 365 for 100 pagodas" in a Madras government notice of 10 January 1807 (Selections from Calcutta Gazettes, vol. 4, p. 31). "Arcot Rs." itself is longer than the six characters the app shows beside an amount. "Ar. Rs." is in Calcutta papers of 1782, before the app's years (Bengal Past & Present 8, 1914; `in.ernet.dli.2015.500682`, n89–n95).

The Fatimid dinar's sign (X-EGF), letter by letter. The word is دينار, written دينر without its alif. A receipt of June 980 (Rainer 8663, Karabacek 1887, p. 166 and plate III no. 3) has all of it: a tick for د, one flat line for ي and ن run together, and a tail for ر. The receipt of 1036 that the app cites has the flat line and the tail only. So the typed `ينر` shows teeth and dots that the clerk didn't write. Other ways to show it: `ــر`; a drawing traced from the ink; or `د`, which Karabacek (pp. 163, 170) calls the usual abbreviation, but whose dated example (953) is before the Fatimids held Egypt. **Decided by the user, 2027-01-02: `ــر`** (two joining lines, U+0640, and ر), the nearest to the ink in existing characters. It replaces `ينر`.

Persian accountants' script (siyaq): besides the slash and the dash, the primer of 1923 ends 10 to 90 dinars in a flat line with a tail. It looks like the Fatimid sign; that it is the same shortened word is an inference.

No short form found: Seleucid drachm (P.Dura 15 writes "ἀργυρίου δραχμὰς ἑκατὸν εἴκοσι" in full; the tax receipt of Antimachus counts staters); lion dollar (sources on the Dutch exchange banks, vol. 2, by text search); hyperpyron; Hungarian and Alexandrian silver. State of Franklin pound: the 1785 salaries and prices are in words in three copies of Ramsey's Annals (1853; `annalsoftennesse00rams`, n320–n321), and its Franklin chapters have no £ by text search. Costa Rican real: the compilation of monetary laws (San José, 1900, `compilaciondeley00cost`) has no abbreviated amount in reales by text search. Lead: Sabaic `blṭ`, a coin name, for the Himyarite silver (Jamme 1962, Ja 608 and 609), if an inscription of 1–199 has it.

**Badges of the Iranian moneys, decided by the user 2027-01-02.** Their words are too long for a badge, so each has a sign for the badge alone (`BADGE_SIGNS` in overrides.ts); amounts keep the word.

- **Qiran (X-IRQ): `Kr`**, as Iran's stamps print it: 5 Kr of 1903 and 1909, 2 and 20 Kr of 1911, 1 Kr with the overprint 1333 (1915); all on Wikimedia Commons, read on the pictures.
- **Tūmān (X-IRT): `ت`**, from a decree of Shah Abbas II of 1655–6 (L2/15-122R, pp. 79–80, from asnad.org's document 703). Its amounts are in accountants' script, tomans above and dinars below. Tens of tomans end in a bowl with two dots over it, and 1 to 9 tomans in a long thick stroke; amounts under a toman have neither. The decree gives its total in words as well, in tūmān, thousands and dinars. Primers of 1906 (Ashal al-hisab fi ilm al-siyaq, Commons, p. 16) and 1923 (L2/15-122R, pp. 55–56) write both the same way. The bowl is the toman's alone: the tens of dinars, man and kharvar end otherwise (the same, pp. 4–5). It is probably not the first letter of "tūmān", as we first guessed. Kazem-Zadeh, "Les chiffres siyâk et la comptabilité persane", Revue du monde musulman 30 (1915), pp. 26–28 and pl. III, explains the toman's sign as a small bowl with a stroke to its left, probably a worn form of "tūmān"; over tens it shrinks to the stroke alone, "le dernier vestige" of the sign, set above the number. By that account the lower bowl belongs to the number and only the mark over it is the toman's. The decree has that fuller sign too: 1 toman is a small bowl and a long stroke that rises at its right end; 3 to 9 have the number and the stroke, without the bowl. The primer of 1923 has the bowl for 1 and 2 tomans and for most round hundreds. Tried in the badge on 2027-01-02, the fuller sign is a faint line at small sizes, so `ت` stays: it is of the currency's own time (1501–1824) and ends only tomans, but it is the end of an amount in tens, not a sign that stood alone. The choice by amount: `ت` where it ends in 10 to 99, the stroke otherwise (1 to 9, round hundreds and thousands, 101 to 109); round hundreds and thousands are in papers of 1799 and 1819 (below); 101 to 109 are known from 1856, 1915 and 1923 only. The stroke was used for a day; it looked like a minus sign.
- **More of the tūmān's own time**, from pictures on Wikimedia Commons (public domain), read 2027-01-02. Three amounts have the same sum in words in the line below:
  - a decree of April 1696 (`A late Safavid farman relating to the tax affairs of the local Armenian community…`): 1 toman (and dinars), the long stroke with its rising end and the small cup, over "one toman"; and 7 tomans, the number and the stroke, over "seven tomans";
  - a decree of 1724 by Commons' date (the file with Paata-beg's salary in its Georgian title): 50 tomans, the bowl with two dots, over "fifty tomans";
  - a decree of September–October 1668 on the pay of troops at Darband (`Farman by Shah Suleiman I (Safi II) concerning the payment of salaries…`, a printed picture of low resolution): 420 and about 1,215 tomans, both ending in the bowl with two dots. These are our readings, by the primer of 1923; the words below are too blurred to check them, and the 5 is less sure.
  - two papers in Harvard's "Women's Worlds in Qajar Iran" archive (free for research; reuse of its pictures needs Harvard's permission, so none is kept here): a settlement of 1799 (item 1256A50) has 100 tomans, the number, the small cup and the stroke, over "one hundred tomans", and 10 and 20 tomans, the bowl with two dots, over the same sums in words;
  - a royal marriage contract of 1819 (item 31a007) ends in an itemised account. Cash, gold and silver at 2,000 tomans each, jewels at 4,000, three slaves at 100 (300) and four at 100 (400) make its subtotal of 10,700; the land adds 4,300; the whole is 15,000, and the text says "fifteen thousand tomans". The items are our readings, by the primer; that they add up confirms them. Every one ends in the small cup and the stroke.
  - Rule, as far as these show: tens last, the bowl with two dots; units last, the stroke alone; 1 toman and round hundreds or thousands, the small cup and the stroke.
  - Nearest to 104: 102 tomans and 1,250 dinars in a deposition of 1856 (item 14142A505 in the same archive), over "one hundred and two tomans, one thousand two hundred and fifty dinars". The hundred has its own small cup and stroke; the 2, two small cups, has another stroke after it, as the primer writes 104. It is after 1824. From 1501–1824 none was found: that archive's descriptions of its papers before 1826 have no amount of hundreds and units.
  - **Decided by the user, 2027-01-02:** signs traced from old documents may be used, as drawings of our own that point to the originals. For the tūmān they are traced from the settlement of 1799, one clerk's hand: the stroke and small cup from its 100 tomans, the bowl and dots from its 20, each cut where the number begins. Credit the archive and the document. Whether amounts show these signs, by the rule above, or keep the word is still open.
  - Not seen, since Commons stopped serving files after about a dozen: Shah Sulayman's order about 980 and 450 tomans (`Hukm by Shah Suleiman I.jpg`) and the pension of fifty tomans of 1658 (British Library Or. 4935).
- **Ilkhanid dinar (X-XIK): a small hook**, drawn for `،` (U+060C), from an account of 1340 (L2/16-017, pp. 27–30, from Elitaş and others 2008, pp. 126–130, not seen). Every amount of hundreds or thousands there ends in it, and those of tens (90, 120) don't. The primer of 1923 has the same hook after 100–900 and 1,000 dinars, and not after tens (L2/15-122R, p. 54), and Pandey calls it the dinar mark (the same, p. 7); a table of plain numbers has none (L2/16-017, p. 31). Kazem-Zadeh says what it is: the signs left of the hundreds "sont les vestiges du mot دينار, dînâr, qu'on écrivait primitivement à côté de chaque chiffre", and not the last letter of "hundred" (the same article, p. 25, note 6, and pl. II; read on the page images at HathiTrust, uc1.b3604825). He writes of Persian accounts of his time and of Ali ibn Isa's lists, not of the account of 1340; that its hook is the same one is our reading, from the shape and place. Until 2027-01-02 the badge had a slash, misread from the primer at low magnification.
- Not read: Kondo's chapter on accountants in Safavid Iran (Cambridge, paid); Solas and Otar 1994 on the Risala-yi Falakiyya (the PDF at eGrove opens only in a browser); the tables of 1, 100 and 1,000 dinars, mithqals and plain counts in the accounting manual Jami al-hisab of about 1340, which the Turkish translation on archive.org (`camiul-hesab`) leaves out. Iranica's "Siāq" was read in a browser: its folios of Waṣṣāf show the Abbasid budget of 306 (918–19), not Ilkhanid money.

A page of Iran's military rules of 1865 in the same script (Commons, `Qanoun-Nezamieh-p5.jpg`) counts troops, not money. asnad.org's robots.txt disallows AI agents.

papyri.info now shows a bot check; its texts are open at github.com/papyri/idp.data, under `DDbDP/`. persee.fr's robots.txt disallows all agents it doesn't name.

Blocked or down: Nakala (no answer that day; its ostraca HGV 24005 and 29692 have the drachma sign), papyri.uni-koeln.de (refuses), digi.ub.uni-heidelberg.de (bot check).

<a id="r-058"></a>

### R-058 · Pre-decimal subdivisions and former country names

P3 · Suited to: Codex · Origin: [data-backlog §3](data-backlog.md#3-curated-lists-needing-a-systematic-source)

- **Question:** Quotes stating the subdivisions (20 shillings of 12 pence) of the South African, Jamaican and Saint
  Helena pounds, and Saint Helena's decimalisation year; quotes for the former names Belgian Congo and Portuguese
  Timor (search aliases).
- **Acceptance:** S1, S4, S5; each as a proposed `PRE_DECIMAL` or `FORMER_NAMES` entry.
- **Pounds done 2026-12-10 by Claude Code (R-071):** `PRE_DECIMAL` entries for `X-ZAP`, `X-JMP` and `SHP`,
  quoting their Wikipedia articles; Saint Helena's to 1970, as it used sterling ("Until 1976, St. Helena used
  sterling currency"). The former names remain.
- **Done 2026-12-11 by Claude Code** (commit `R-058: …`): `FORMER_NAMES` gains Belgian Congo and Congo Free State
  for CD, quoting "Democratic Republic of the Congo" ("known in the past as, in chronological order, the Congo
  Free State, Belgian Congo"), and Portuguese Timor for TL, quoting "Portuguese Timor" ("a Portuguese colony on the
  territory of present-day Timor-Leste from 1702 until 1975"). Searching either finds the country's currencies;
  pinned in `catalog.test.ts`.

<a id="r-059"></a>

### R-059 · How older money was written in accounts

Codex filed the [handoff](investigations/R-059-older-account-notation/HANDOFF.md) on 2026-12-09. The Spanish-dollar example is ready for review. The exact early penny and denier marks and the issuer-specific Venetian legend remain open.

P3 · Suited to: Deep Research · Origin: [data-backlog §6, "Abbreviations from accounts"](data-backlog.md#6-imagery-m3)

**Reviewed 2026-12-09 by Claude Code** ([review](REVIEW-2026-12-09.md#catalog-references-and-audits)): sent back.
No exact entry supports the `X-XSD` note, and the day 1778-09-12 comes from a Commons description, not Cajori. The
`overrides.ts` comment calling the pillars "the likely origin of the $ sign", which no checked source says, was
corrected (commit `R-059: …`).

- **Question:** The penny and denier as "d.", the ducat's Dꝭ and later sign, the Spanish dollar's $ and ps: each
  needs a quoted document of its own time (a pipe-roll or Domesday transcription, a merchant's ledger) before it
  goes in.
- **Acceptance:** S1, S4, S5; the era each form was used in.
- **Meanwhile (2026-12-11, at the user's request):** the Spanish dollar shows `$`, cited to Wikipedia's "Spanish
  dollar" ("Until 1642: $1 = 8 reales"), which uses the sign without saying it was used at the time. A document of
  the dollar's own time would replace that citation, or change the sign.
- **The Spanish dollar, 2026-12-14 (Claude Code):** Cajori, _A History of Mathematical Notations_, vol. 2 (1929,
  §403, p. 23; public domain in the US) read the manuscripts of the time: "These were the abbreviations used by the
  Spanish-Americans from the sixteenth century down to about 1820 or 1830" (ps, p, pss, pos), and the $ in both copies
  of Oliver Pollock's letter of 1778 from New Orleans, made by English speakers out of the ps. The `$` stays, now cited
  to Cajori with that note; `ps.`, `ps` and `p.` were already accepted when amounts are typed. Still open: the penny
  and denier marks and the Venetian legend.

**Closed 2026-12-24 by Claude Code** (commit `R-037, …: …`).

- **The English penny (`X-XEP`) shows `đ.` after the amount.** The Pipe Roll for 1170–71 (Pipe Roll Society, vol. 16, 1893,
  p. 31; page image read) has "In tħro .lxvi. li. 7 .xiii. s̃. 7 .iiii. đ.". It is a printed edition "from the original" that keeps
  the roll's abbreviations; the manuscript was not seen. One roll stands for all of 765–1208, and the sign's note says so.
  Volumes 25 and 26 are no evidence: they are spelled out, and rule 3 of vol. 26 sets "L. s. d." in italic.
- **The Frankish denier (`X-XFD`) stays without a sign.** The best example found, "den. xxv" in the polyptych of
  Saint-Remi (Guérard, _Polyptyque de l'abbé Irminon_, 1844, appendix, p. 288), is printed from Du Chesne's later copy, so the
  abbreviation may be the copyist's. Others are later than 877, where the denier ends. (Since 2027-01-02 it has the word
  `denarii`, from the polyptych of Saint-Germain: R-057, fourteenth pass.)
- **The Venetian ducat** keeps `duc.`, from Pacioli (1494). No witness was found for `Dꝭ`, and the later hash-like sign rests on
  German printed lists of 1795 and 1848: both dropped.

<a id="r-060"></a>

### R-060 · Pictures: the drachma of 1944–53, union currencies

P3 · Suited to: Codex · Origin: [data-backlog §6](data-backlog.md#6-imagery-m3); [TODO, "Data gaps"](../../TODO.md#data-gaps)

- **Question:** A freely licensed picture of a Bank of Greece note of 1944–53 (the search of 2026-11-30 stopped at
  Commons' rate limit); an emblem or coin for XOF, XAF, XCD, the British West African pound and the East African
  shilling.
- **Deliverables:** candidate Commons files with licence, and why the design itself is free (sourcing-guide,
  "Pictures and other media").
- **Acceptance:** S4, S5; each candidate's licence checked on its file page.
- **Result (2026-12-17, Claude Code):** met by earlier picture passes; licences checked in the catalogue's credits.
  `X-GRC` shows the Bank of Greece's 100 drachmas of 1944 (CC BY-SA 3.0); XOF its coins (CC0, CC BY-SA 4.0); XAF
  its coins (CC BY-SA 4.0), a 5,000 francs specimen of 1961 and a 1,000 francs note of 2022 (fair use); XCD two
  1 dollar coins and a 5 dollar note; the British West African pound a 20 shillings note of 1953 (public domain) and a
  2 shillings coin; the East African shilling three coins of 1924–1935 (CC BY-SA 3.0).

<a id="r-061"></a>

### R-061 · Dates for era flags

P3 · Suited to: Codex · Origin: [data-backlog §6, "Era flags without dates"](data-backlog.md#6-imagery-m3); [TODO, "Data gaps"](../../TODO.md#data-gaps)

**Done 2026-12-18 by Claude Code:** nothing was left to do. All five have dated era flags in `FLAG_ERAS`, each citing the flag's Wikipedia article: Burma 1948–74 and
1974–2010, Zaire 1971–97, South Yemen 1967–90, Serbia and Montenegro 1992–2006, and New Zealand since 1902.

- **Question:** Historical currencies whose issuer's Wikidata flag statements carry no dates show no flag (Burma,
  Zaire, South Yemen, Serbia and Montenegro, New Zealand). Find referenced adoption and retirement dates for each.
- **Deliverables:** the dates with sources, as proposed `FLAG_ERAS` entries or as statements for a person to add to
  Wikidata. Agents don't edit Wikidata.
- **Acceptance:** S1, S4, S5.

<a id="r-062"></a>

### R-062 · The audit's uncertain sample values

P2 · Suited to: Codex · Origin: [currency-audit-report.md, "Sample values", "Uncertain (38)"](../currency-audit-report.md#sample-values)

Codex replayed all 38 sample pins on 2026-12-08. Five lack a rate in the current app and the other 33 return a value. See the [first-pass handoff](investigations/R-062-uncertain-sample-values/HANDOFF.md) for source checks on the five and further verification scope.

**Integrated in part 2026-12-09 by Claude Code** (commit `R-062: …`): BHD 1965 = 0.476191 per US dollar at B, a
tenth of the Gulf rupee's rate, from 16 October 1965 (Bundesbank currency metadata, PDF p. 21, registered as
`bundesbank-metadata`). **2026-12-10**, as the user decided: SUR 1991 = 59.0125 at D, the mean of the twelve monthly
auction rates (World Bank P-5834-RU, p. 72, re-read from the page image: January 25.26, November 106.56, December
169.73); DKK 1873–74 = 2 × `X-DKR` at C. Open: BAD 1993 goes to R-028; ZWR 2008 stays a gap (R-026); the 32
replayed results without an independent source check.

**Done 2026-12-18 by Claude Code** (commit `R-062: …`; [checks](investigations/R-062-uncertain-sample-values/2026-12-18-independent-checks.md)): the 32 were checked against a second file, a
peg or the source itself. No wrong value and no data change. Four rest on one source, three of them rated D. BAD 1993 and ZWR 2008 stay with R-028 and R-026.

- **Question:** The audit of 2026-12-06 left 38 sample values uncertain (a parity, peg or partial series might give a
  rate, or the app defers the currency). Data has been rebuilt since. Re-check each against the current
  `history.json` and settle it: a rate exists and is right, a rate exists and is wrong, or a documented rate is
  missing (with the source).
- **Acceptance:** S1–S5; every one of the 38 settled or listed under S4.

<a id="r-064"></a>

### R-064 · Ancient anchors reach a year before their range

P1 · Suited to: Claude Code (code and data model) · Origin: [review of 2026-12-09](REVIEW-2026-12-09.md#found-in-review)

- **Question:** `anchorsOf` (`scripts/data/sources/ancient.ts`) turns a standard's `[from, to]` into a centre and a
  symmetric span (`floor((from+to)/2)`, `ceil((to-from)/2)`). When the range covers an even number of years the anchor
  reaches one year before `from`, and the runtime's nearest-anchor rule can give that year the wrong standard:
  `X-XFD` 863 takes the post-Pîtres standard (B) though Devroey dates it from 864; 813 takes Louis the Pious in
  Charlemagne's reign; also `X-XFD` 750 and 793, `X-XEP` 792, `X-XRG` 1398 and 1408, `X-XSD` 1727, `X-XRS` 1067.
- **Scope:** let anchors carry their exact coverage (a data-model change, spec §6.1), or otherwise keep them inside
  their range; list every year that changes; golden tests for X-XFD 863 (pre-Pîtres, D) and 813 (Charlemagne).
  R-045's class II split waits on this.
- **Acceptance:** S2, S3; no anchor covers a year outside its source's range.

**Done 2026-12-09 by Claude Code** (commit `R-064: …`): `anchorsOf` and the gold:silver points in
`scripts/data/sources/ancient.ts` now centre each standard on `(from + to) / 2` with span `(to − from) / 2`, as
`mmie.ts` and `allen-unger.ts` already did; no data-model change was needed, since a centre may fall on a half year.
Years that changed standard: `X-XFD` 750, 793, 813, 863; `X-XEP` 792; `X-XRG` 1398, 1408; `X-XSD` 1727; `X-XRS` 1067;
`XAU` in silver 1680. The year before each currency's first standard is no longer covered (`X-XRS` 311, `X-XFF` 1251,
`X-XVD` 1283, `X-XBH` 1091, `X-XBS` 2100 BCE, `X-XTF` 1825), and the last year before a gap between standards
(`X-XEP` 851, 989, 1129; `X-XRS` 1041; `XAU` 1500) is now joined (E) instead of taking the next standard. The E years
between points move by under 1%. Golden test in `golden.test.ts` (the Frankish denier). R-045's class II split can
go ahead.

<a id="r-067"></a>

### R-067 · A price index for the silver monme, 1741–1871

P2 · Suited to: Claude Code (data), Codex (checking the series against the GPIH workbook) · Origin: the search for
alternatives to the Kobe database (R-038, 2026-12-10)

- **Question:** The monme (`X-JPM`) and the ryō have no price index, so they convert across years only by metal.
  Allen–Unger (CC0, already a source) holds the Mitsui Bunko retail prices in silver monme: Kyoto nine goods in
  1713, 1741–1762 and 1791–1871; Osaka and Edo 1818–1871, with Osaka white rice
  ([note](investigations/R-038-japanese-ryo/2026-12-10-alternatives-to-kobe.md)).
- **Scope:** a fixed-weight basket of the Kyoto goods as an annual index for the monme, with the gap of 1763–1790
  left a gap; Osaka and Edo as a check from 1818; which goods, and their weights, with the reasons; whether the
  ryō may use it through the monme (it would then depend on the metal route's ryō–monme rate). Kyoto white rice is
  in Bassino's GPIH file only (no licence stated): check-only.
- **Acceptance:** S2, S3; tier by what the basket supports (C or D); a golden test pinning one year's index and its
  tier.
- **Done 2026-12-10 by Claude Code.** `kyotoPrices()` in `scripts/data/sources/allen-unger.ts`: ten Kyoto goods
  (miso, salt, soy sauce, vinegar; sake, tea; firewood, lamp oil, candles; tobacco), weighted by group (food 3,
  drink 2, fuel 2, tobacco 0.5, shared within a group), fitted as the English index is (the fit is now shared,
  `fitIndex`). 1713 stands alone and is left out. Checks: within about 15% a decade of the same goods in Osaka and
  Edo over 1818–1871 (25–28% in the 1860s); an independent Python fit agrees to 1e-5.
  - **Found:** Japan's series already ran from 1818 on Clio Infra, and its figures before 1871 are Osaka's white
    rice price alone: they match Allen–Unger's year for year (correlation of changes 1.00). Its notes now say so.
    Rice rose about twice as fast as the Kyoto goods over 1818–1850, so the two measures disagree.
  - **Chained** onto `JP` before 1818, scaled by the geometric mean of the ratio over 1818–1870 (not one year, since
    1818 was a cheap rice year): source `allen-unger-kyoto`, tier D. 1763–1790 stays a gap, declared as a break at
    1791 (`CPI_BREAKS`), since prices really fell 12% across it. The join steps down 22% from 1817 to 1818.
  - **The monme** now has economy `JP`, so it converts across years within 1741–1762 and 1791–1868 (D before 1818,
    C on rice after), where before it had no price index. Compared on every method over a grid of monme, ryō, yen,
    dollar and pound cases: only those that failed before changed; the yen's and the metal method's are unchanged.
  - **Not done:** the ryō is left without an economy, and the rice-or-basket question for 1818–1870 is R-068.
    Golden tests pin Kyoto 1800–1817 and 1741–1762, the 1820–1850 rice step, and the gap.

<a id="r-070"></a>

### R-070 · Spain 1949–58: what the IMF's figures measure; the Bank of Spain workbook

P2 · Suited to: Codex, after a manual download · Origin: R-002

R-002 rated 1946–48 C. Two things are left. 1949's 30.385 (C) isn't the official rate: _Estudios de Historia
Económica_ 66, appendix A.4 (p. 115), has the official rate (series 26a) at 10.95 and the weighted official rate
(26b) at 14.89. The IMF's 1950–58 figures (39.65–39.80, C) aren't series 26a either.

- **Question:** What do 1949's figure and the IMF's 1950–58 figures measure (a free-market rate, a tourist rate, a
  weighted rate), and which rate should the app show for each year, at what tier? Does the Bank of Spain's
  1880–1998 workbook give a better annual series for 1939–1958?
- **Manual download:** `https://repositorio.bde.es/handle/123456789/15657?locale=en` (the repository rejects scripts).
  Save the file and its licence page to `.cache/sources/`.
- **Scope:** In: ESP and Andorra's peseta, 1939–1959. Out: other years.
- **Acceptance:** S1–S5; each year's value and tier proposed with a quote; the workbook's licence recorded.

**Done 2026-12-11 by Claude Code** (commit `R-070: …`): the user chose 26b at B for 1939–1958; see m0-data-sources.md, "Spain's weighted official rate, 1939–58". The research:

- **The workbook**, `SH_TC_Peseta.xlsx` (Banco de España, July 2021, 19 series): the repository rejects scripts, so
  it was taken from the Internet Archive's copy of the record (snapshot 2025-01-18,
  `https://web.archive.org/web/20250118132804/https://repositorio.bde.es/bitstream/123456789/15657/1/SH_TC_Peseta.xlsx`),
  kept in `.cache/research/R-002/bde/`. **Licence:** the record's metadata gives "Reconocimiento 4.0 Internacional
  (CC BY 4.0)" (`DC.rights`, with `https://creativecommons.org/licenses/by/4.0/`). Its 1939–1975 dollar series are
  the study's series 26a and 26c ("Martínez y Nogues (2014)"); 26b is not in it.
- **What the rates are** (_Estudios de Historia Económica_ 66, appendix A.1, p. 109; table A.4, p. 115):
  - 26a, the official rate: 10.95 from 1941 to 1956, then 33.92 (1957), 42.00 (1958), 51.07 (1959).
  - 26b, "Tipo de cambio spot oficial ponderado", from Martínez-Ruiz (2003), cuadro 1.14, p. 59: the official
    rates weighted by the basic balance. 11.10, 11.31, 11.28 (1946–48); 14.89 (1949); 19.58, 27.63, 30.48, 32.25,
    33.35, 34.05, 35.28 (1950–56); 41.75, 44.75 (1957–58); 51.07 (1959).
  - 26c, the market rate, "mercado de Tánger" to 1961: 25.47, 33.93, 34.02 (1946–48); 40.27 (1949); 52.52 to 43.16
    (1950–55). The table calls it annual averages; the text (p. 71) calls the chart's points year-end ("al final de
    cada año").
- **The app's figures match none of the three:** 1949's 30.385 (Reinhart and Rogoff) and the IMF's 38.95–39.80
  (1950–56) lie between 26b and 26c. What the IMF measured is still unread.
- **Recommendation:** 26b for 1939–1958 at B (a reconstruction from the official rates in force, weighted by what
  passed through each), with 26a and 26c in the note. It is the nearest thing to "the rate trade paid", and it
  joins 1959 and the World Bank's 1960 without a jump.

<a id="r-069"></a>

### R-069 · Malta's pound and lira: catalog years against the 1972 changeover

P3 · Suited to: Claude Code · Origin: R-005

The catalog ends MTP in 1968 and starts MTL in 1968, because the World Bank's official rate (WDI) starts under MTL in
1968; the lineage link MTP→MTL is 1972, when Malta decimalised (Wikipedia, "Maltese lira": "from May 1972 it was
decimalised"). The two were the same unit at par, so no conversion changes.

- **Question:** Should the catalog boundary be 1972, with WDI's 1968–1971 rates moved to MTP, or should the link note
  that the 1968–1971 rates are the pound's?
- **Scope:** In: MTP and MTL's catalog years and their 1968–1971 rates. Out: anything else about Malta.
- **Acceptance:** catalog and lineage agree, or the difference is explained in the note; data:validate passes.
- **Done 2026-12-13 by Claude Code** (commit `R-069: …`): the link's note now explains the difference. The 1968
  boundary is kept, where WDI's MTL rates start (the Central Bank of Malta opened on 17 April 1968); the note says
  1968–1971 are the pound's rates under the lira's code, quoting the article on the 1972 decimalisation. The two
  are one unit at par, so no conversion changes, and moving four years of rates between codes would gain nothing.

<a id="r-068"></a>

### R-068 · Japan's prices 1818–1870: rice alone, or a basket

P2 · Suited to: the user (decision), then Claude Code (data) · Origin: R-067 (2026-12-10)

- **Question:** Japan's price index before 1871 is Clio Infra's, which is Osaka's white rice alone (R-067). The
  Mitsui Bunko tables in Allen–Unger (CC0) also have nine or more other goods in Osaka, Edo and Kyoto for
  1818–1871. Should 1818–1870 become a basket of rice and those goods (rice weighted as the staple), replacing
  Clio's rice there, so the measure is the same before and after 1818? And should the ryō (`X-JPR`) take economy
  `JP` too? Its prices would then be in silver, so a ryō's inflation would ignore the ryō's rise against the monme
  (about 73 to 103 monme between 1750 and 1850 by the metal route).
- **Recommendation:** the basket, rice weighted 4 against the English index's grain; rice stays the larger part.
  Leave the ryō without an economy until a market ryō–monme rate exists (OUTREACH item 5).
- **Acceptance:** the user's decision recorded here; if a basket, S2, S3 and golden tests as for R-067.
- **Decided by the user 2026-12-10:** the basket, as a price index only (not a commodity unit like wheat or
  barley); the ryō stays without an economy.
- **Done 2026-12-10 by Claude Code.** `japanPrices()` replaces `kyotoPrices()`: every Mitsui series in Allen–Unger
  (Kyoto, Osaka, Edo; 35 city-goods), grouped rice 4 (Osaka's white and glutinous), food 3 (miso, salt, soy
  sauce, vinegar, wheat), drink 2, fuel 2, tobacco 0.5, fitted over 1741–1871 at once. Source `allen-unger-japan`,
  C from 1818 and D before; it replaces Clio Infra's rice for 1741–1870 and is scaled to the series at 1871. The
  1817–1818 step is −8% (−22% with the earlier join). 1866 is no longer a doubling year (+74%, where rice alone
  doubled). An independent Python fit agrees to 1e-5. Golden tests updated.
  - Also: the three Japanese units were renamed to the country pattern (`X-XRY` → `X-JPR`, `X-XMM` → `X-JPM`,
    `X-XMN` → `X-JPC`; none had been published) and given Japan as issuer, so the browse dialog's country filter
    lists them. AGENTS.md now states the pattern.

<a id="r-066"></a>

### R-066 · Gold and silver in 1797–1820

P2 · Suited to: Claude Code (data), Codex (checking the transcriptions) · Origin: integrating the Japanese monme
(R-038, 2026-12-10); deep-history-backlog §5.1

- **Question:** Gold (`XAU`) and silver (`XAG`) have no rate for 1797–1820, while sterling was inconvertible
  (`scripts/data/sources/bullion.ts`), so every conversion through either metal fails in those years by every method:
  the ryō against the monme, the ducat's and the Spanish dollar's last years, gold against silver. Tooke's London
  prices (vol. II pp. 384–385, public domain) and Cannan's are transcribed in `docs/research/m5/gold-silver.md`
  §2b and §4, not yet used.
- **Scope:** gold's market price in paper pounds and silver's, 1797–1820, from those transcriptions, re-read
  against the page images; the pound's own rate in those years; tier by what the source supports.
- **Acceptance:** S2, S3; a golden test that `XAU` → `XAG` converts in 1800 and 1815 near Soetbeer's ratios.
- **Done 2026-12-10 by Claude Code.** Gold is the year's mean quotation of standard gold from Tooke (pp. 384–385,
  re-read against the page images; every figure agreed with the transcription), with the Bullion Report (1806–1808,
  early 1810) and Cannan's introduction p. xxvii (late 1810, 1813, 1814, 1815) where Tooke has none, ×12/11 for fine
  gold. B with two plain Tooke quotations; C otherwise; D for 1803 and 1818 (no quotation, between neighbours) and
  1813 (the August peak only). Silver is gold × Soetbeer's ratio, C (D where gold is D); Tooke's silver is not used.
  The pound has a dollar rate in every year (BIS), so both metals are held per pound as before. The pound's
  metal-method note now says it was paper in these years. Golden tests pin 1797, 1813 and 1820 gold and the 1800 and
  1815 ratios, and that the ryō converts to the monme in every year 1797–1820. Commit: see `git log --grep R-066`.

<a id="r-065"></a>

### R-065 · Price breaks at an annual conversion's endpoint

P1 · Suited to: Claude Code (code) · Origin: [review of 2026-12-09](REVIEW-2026-12-09.md#found-in-review) (R-017, R-018)

- **Question:** `priceRatio` in `src/lib/domain/inflation.ts` (about lines 210–213) leaves the endpoint years out of
  its unbridgeable check, and the later `breakIn` check runs only for monthly endpoints. An annual conversion whose
  later year is a break year, with no null year before the break, crosses it silently. Latent: every shipped break has
  a null year before it. It becomes live when R-018 fills Greece 1942–43 or R-017 puts a break in Colombia at 1932.
- **Scope:** apply the break check to annual endpoints; tests for Greece 1943→1944 and 1944→1943 and a break with no
  gap year.
- **Acceptance:** S2, S3.

**Done 2026-12-09 by Claude Code** (commit `R-065: …`): `priceRatio` now checks for a break at the later end of every
conversion, annual or monthly. Test in `inflation.test.ts`; no shipped result changes, since every shipped break has a
missing year before it. The Greek case comes with R-018's data.

<a id="r-071"></a>

### R-071 · Named multiples: guineas, louis d'or, minae

P2 · Suited to: Claude Code (code and data) · Origin: the user's request of 2026-12-10

- **Question:** Read amounts typed in named multiples ("5 guineas") at their worth in the year asked about,
  as far back as sources give one, including those that floated with the market.
- **Done 2026-12-10 by Claude Code.** `Currency.multiples` and `scripts/data/multiples.ts`
  ([m6-spec §6.1](../m6-spec.md#61-named-multiples-r-071)). The guinea from 1663, from Ruding's _Annals_ (1840,
  vol. 2, pp. 10, 38, 47), Shaw's _History of Currency_ (1895, p. 226), the 1717 proclamation and Wikipedia; the
  louis d'or and écu in livres tournois from 1640, from Shaw pp. 167–168 and Wikipedia; the mark, the Australian
  guinea, the sestertius, the Attic and Babylonian mina and talent, and the kan, each from Wikipedia. Each value
  has its own tier, and a conversion is rated no better than the value it used. Golden tests in `catalog.test.ts`,
  reading tests in `multiples.test.ts`, an end-to-end test in `browse-settings.test.ts`. Also R-058's three pounds.
  - Not taken: Wikipedia's "at times up to 30s" for the guinea before 1694, and the guinea in paper pounds during
    the Restriction (27s in 1813, the coin's price, not the unit of account).
  - Shaw's figures from p. 405 (the louis d'or at 15 livres after 1703) are left out: the scan's text reads
    "1 5 livres" and "75 livres" on p. 168, so the figure can't be quoted as printed (R-073).

<a id="r-072"></a>

### R-072 · The guinea's missing years, and the Irish guinea

P3 · Suited to: Deep Research or Codex · Origin: R-071

- **Question:** What was a guinea worth in silver shillings in 1668–1679, which have no value now, and year by
  year in 1680–1695 (one value covers 1680–93 now, from Wikipedia's "by the 1680s")? The guinea passed at 22s 9d
  in Ireland from 1717 ("In Ireland the guinea was fixed to a value of 22 (Irish) shillings and ninepence"); the
  catalog has no Irish pound before 1826, so this needs that currency first. Were guineas a unit of account in New
  Zealand, South Africa or the colonies, as in Australia?
- **Leads:** Shaw, _Select Tracts_ (1896), the Lowndes and Locke tracts and Newton's Mint reports; Li Ming-Hsun,
  _The Great Recoinage of 1696 to 1699_ (1963); Horsefield, _British Monetary Experiments 1650–1710_ (1960);
  Pepys's diary for other dated prices.
- **Acceptance:** S1–S5; each value as a proposed `MULTIPLES` entry with its years, basis and tier.
- **Integrated in part 2026-12-11 by Claude Code** (commit `R-072: …`): the Irish pound of 1701–1826 (`X-IEO`) at
  its par of 13 to 12 pounds sterling (tier B), with pounds, shillings and pence, a link to sterling in 1826, and
  the guinea at 22s 9d Irish from 1737, all from Wikipedia's "Irish pound". The guinea article gives the 22s 9d
  without a year; the Irish pound article's 1737 is used. Still open:
  - the guinea in England, 1668–1679 and year by year in 1680–1695: Shaw's _Select Tracts_ (1896, Internet
    Archive `cu31924030196020`) and Ruding vol. II were searched and give no dated prices for these years;
    **done 2026-12-13** (commit `R-072: …`), by the user's decision, from Horsefield, _British Monetary
    Experiments 1650–1710_ (1960): its conventional price "around 1690 (21s. 6d.)" and "by 1694 … 22s.", the
    premium over 20s having risen to 7½% in 1663–88 (p. 76); 1668–88 rising evenly from 20s to 21s 6d (derived,
    D); 1689–93 at 21s 6d (C); 1694 and 1695 the means of London's monthly prices in his Table C (p. 254, from
    Houghton, read from the page image; derived): 22s 0.4d (B) and 27s 6.5d (C). They replace Wikipedia's 22s "by
    the 1680s" and Ruding's 30s, the peak of 1695;
  - ~~the Dublin exchange on London, 1797–1821~~: done 2026-12-11 (commit `R-072: …`) from Clio Infra's rates to
    the pound, which has Ireland each year 1698–1826 (1.152 Irish pounds to sterling in 1803–04, against the par's
    1.083). They replace the par for 1701–1825, at C. **1460–1700 added 2026-12-25**, from Simon's _Essay on Irish
    Coins_ and Clio's earlier years (see m0-data-sources.md);
  - guineas as a unit of account in New Zealand, South Africa or other colonies: **not found 2026-12-14.**
    English Wikipedia's "Guinea (coin)" names only Britain and Australia ("used in a similar way in Australia until
    that country converted to decimal currency in 1966"; the app has Australia's); "New Zealand pound", "South
    African pound", "Rhodesian pound" and "Fijian pound" don't mention the guinea. A source naming another colony
    would be a new task.
- **Done 2026-12-14 by Claude Code:** closed with the colonial question unanswered, as above.

<a id="r-073"></a>

### R-073 · The louis d'or and écu: 1703–1725, and 1726

P2 · Suited to: Deep Research · Origin: R-071

- **Question:**
  - The louis d'or 1703–08: Shaw (1895, p. 405) gives 15 livres after the 1703 recoinage, but the scan reads
    "1 5 livres" there and "75 livres" on p. 168. A clean printed source is needed.
  - 1710–1725, John Law's years: the louis d'or and écu changed by decree many times (Shaw pp. 405–406 give
    some of 1719–20). Is a yearly value defensible, or should these years stay without one?
  - The écu 1689–92 (Shaw's "3 livres b sols", read as 3 l. 6 s.?).
  - 1726: Shaw and Wikipedia give the louis d'or at 20 livres from 1726 and 24 from 1740, but Wikipedia also has
    the écu at 6 livres from 1726, which at the louis's weight suggests 24 livres from 1726. Which is right, by
    the edicts themselves?
- **Leads:** the edicts in Isambert's _Recueil général des anciennes lois françaises_ and Gallica; Natalis de
  Wailly, _Mémoire sur les variations de la livre tournois_ (1857); Dupré de Saint-Maur, _Essai sur les monnoies_
  (1746).
- **Acceptance:** S1–S5; each value as a proposed `MULTIPLES.X-XLT` entry.
- **Integrated in part 2026-12-11 by Claude Code** (commit `R-073: …`): the écu at 3 l. 6 s. for 1689–92, from
  French Wikipedia, « Écu (monnaie) »: "En 1689, le cours de l'écu blanc, la pièce en argent pesant 27,45 g, monta
  à 3 livres et 6 sols", which is how Shaw's "3 livres b sols" reads.
- **Decided by the user 2026-12-11 and integrated** (commit `R-073: …`): the louis d'or at 24 livres for 1726–39,
  tier C (derived below), and John Law's years at the French table's points, tier D: 29 livres for 1716–17, 52 for
  1718–22, 26 for 1723–25, each note saying the louis was cried at other values within those years. 1710–15 stay
  without a value. 1709 stays at Shaw's 20 (the table's 19 in the note). The evidence:
  - French Wikipedia, « Louis (monnaie) », has a table of the louis d'or's legal value after Antonetti (2001):
    11½ livres (1640), 19 (1709), 29 (1716, Law), 52 (1718), 26 (1723), 23 (1726), 24 (1785). It disagrees with
    Shaw's 20 for 1709, with French Wikipedia's « Mirliton (monnaie) » for 1723 ("un cours de 27 livres"), and
    with English Wikipedia's 20 livres from 1726 to 1740.
  - French Wikipedia, « Livre tournois », puts the livre at 0.312 g of fine gold from 1726 to 1785. At the 1726
    louis's 8.16 g of 22 carats, that is **derived** 8.16 × 22/24 ÷ 0.312 = 23.97, about 24 livres from 1726,
    which fits the écu at 6 livres from 1726 (English Wikipedia, "French livre"). English Wikipedia's 20 until
    1740 is the outlier.
  - The same article gives the livre in gold on four dates in 1720 alone (0.249 g on 1 January, 0.199 g on 1
    July, 0.166 g on 30 July, 0.124 g on 16 September): a yearly value for 1720 would hide a halving.
  - The louis d'or of 1703–08 (15 livres) still has no clean printed source.
- **Decided by the user 2026-12-13 and integrated** (commit `R-073: …`): the louis d'or for 1700–1739 from Wailly
  (1857), whose gold table (pp. 82–90, PDF pp. 90–98; the book is already cited for the livre's silver) gives the
  louis's legal value at every decree from 1693 to 1793. The app takes the value in force on 1 July for the newest
  louis then current: tier B where it held all year, C where it changed within the year (1701, 1714, 1715, 1719,
  1723, 1724), D for 1720 (31 to 72 livres within the year). This replaces the French table's Law-year points and
  fills 1703–15; 1709 moves to B. 1726: the louis aux deux écussons was 20 livres in January and 24 from 26 May 1726,
  so the 24 from 1726 now rests on Wailly at B. The rows were read from the page images (the text layer garbles the
  figures, so each cite pins its page by a coin's name) and are transcribed in
  [R-073-louis-ecu/data/wailly-louis-1693-1793.csv](investigations/R-073-louis-ecu/data/wailly-louis-1693-1793.csv).
  1693–99 stay at Shaw's 13; Wailly has 14 from 1 October 1693 (in the basis).
- **Done 2026-12-13 (Claude Code):** the écu for 1700–1725 from Wailly's tables of the silver coins, pp. 176–184,
  by the same rule as the louis d'or (the newest écu on 1 July): 3 l. 8 s. (1700), 3 l. 5 s. (1701), 3 l. 16 s.
  (1702), 3 l. 12 s. (1703), 4 (1704), then down to 3 l. 10 s. (1708), 5 (1709–13, the écu aux trois couronnes),
  4 l. 10 s. (1714), 3 l. 12 s. 6 d. (1715), 5 (1716–17), 6 (1718–19, ten to the marc), 7 l. 10 s. (1720–23),
  5 (1724), 4 (1725). Tier C where it changed within the year, B where not, D for 1720 (5 l. 8 s. to 12 livres).
  It replaces Shaw's 3 l. 8 s. for 1700–02 and 4 for 1703–08, which Wailly does not bear out year by year; 1693–99
  stay at Shaw's. 1726's 6 livres now rests on Wailly (from 26 May; 5 at the issue in January). Transcribed in
  [R-073-louis-ecu/data/wailly-ecu-1700-1726.csv](investigations/R-073-louis-ecu/data/wailly-ecu-1700-1726.csv);
  the number of coins to the marc is left blank where the scan's fraction could not be read with certainty.

<a id="r-074"></a>

### R-074 · Older sub-unit systems

P2 · Suited to: Codex · Origin: R-071 (the user's question of 2026-12-10)

**Done 2026-12-14 by Claude Code** (commits `R-074: …`, last 0346810): every system the question named is in
`PRE_DECIMAL` or, where a currency had two reckonings at once, in its named multiples.

- **Question:** Cited subdivisions, with their dates, for the older currencies that weren't decimal. The app can
  read only four systems now (£sd, piastres, annas, ryō); these need quotes before the sub-unit code is made
  general (TODO.md, M6):
  - the livre tournois and the Venetian and Florentine lire: 20 sous (soldi) of 12 deniers (denari);
  - the Spanish dollar: 8 reales;
  - the Prussian thaler: 30 silver groschen of 12 pfennig from 1821;
  - the Danish rigsdaler (96 skilling), the Swedish riksdaler (48 skilling), the Norwegian speciedaler
    (120 skilling);
  - the Ottoman kuruş: 40 para;
  - the Austro-Hungarian gulden: 60 kreuzer to 1857, then 100;
  - the Dutch guilder before 1817: 20 stuivers;
  - the Athenian drachma: 6 obols.
- **Acceptance:** S1, S4, S5; each as a proposed `PRE_DECIMAL` entry with its years.
- **Integrated in part 2026-12-11 by Claude Code** (commit `R-074: …`). Sub-units are now data
  ([m6-spec §6](../m6-spec.md#6-sub-units-phase-64)): periods with their own units and years. Added, each quoting
  the currency's Wikipedia article: the livre tournois (20 sous of 12 deniers); the Venetian lira to 1805 ("supplanted
  … in 1806") and the Tuscan lira (20 soldi of 12 denari); the Spanish dollar (8 reales); the Prussian thaler (24
  groschen of 12 pfennige to 1820, in Brandenburg; 30 silver groschen of 12 from 1821); the Danish rigsdaler (96
  skilling); the Norwegian speciedaler (120 skilling); the kuruş (40 para); the Ottoman lira (100 kuruş of 40 para);
  the Austrian gulden to 1857, the year the article gives for decimalisation (60 kreuzer of 4 pfennig); the Dutch
  guilder to 1816 (20 stuivers); the Athenian drachma (6 obols); the denarius (10 asses to about 141 BCE, then 4
  sestertii of 4 asses, to 275 CE, the last sestertii). The signs (s, d, sgr, pf, sk, HS) are the usual
  abbreviations; how each was written at the time is R-059's question.
  - **Swedish riksdaler, 2026-12-11:** 48 skilling of 12 rundstycken to 1854, then decimal (English Wikipedia,
    "Swedish riksdaler": "subdivided into 48 skilling", "each of which was divided into 100 öre", of the 1855
    riksmynt). The riksgälds question is settled by the ordinance itself: Swedish Wikipedia, "Skilling", gives the
    royal ordinance of 27 November 1776 as dividing "varje riksdaler" (every riksdaler) into 48 skilling of 12
    rundstycken, and the Debt Office struck its own skilling tokens from 1799. So each kind of riksdaler, specie,
    banco or riksgälds, had 48 skilling of its own kind; the app reads skilling as 1/48 of whichever riksdaler the
    amount is in. Both articles are cited: a sub-unit period may now have several sources, and the details page
    lists them all.
  - **Athenian chalkoi, 2026-12-11:** 8 to the obol, so 48 to the drachma (Wikipedia, "Obol (coin)": "In Classical
    Athens … Each obol was divisible into eight coppers"; "In some other cities the obol was instead divided into
    twelve chalci"). The drachma's entry is Athens's, so it takes 8; cited with "Ancient drachma".
  - **Done 2026-12-14 (Claude Code):** Prussia proper before 1821, as named multiples of the Prussian thaler
    (one currency cannot have two sub-unit systems at once): the Polish gulden, a third of a thaler, and the
    schilling, a ninetieth, to 1820, B ("Prussian thaler": "3 Polish Gulden … each of 30 Groschen … or 90
    Schilling"). Brandenburg's 24 groschen stay the thaler's sub-units. The Austrian gulden: 60 kreuzer to 1857,
    100 from 1858, now also cited to German Wikipedia ("Österreichischer Gulden", Internet Archive copy: "Er wurde
    1858 … eingeführt"); the English article's 1857 is the year of the Vienna treaty.

<a id="r-075"></a>

### R-075 · Other named multiples, and the réis written `1$000`

P3 · Suited to: Codex · Origin: R-071

- **Question:** Sources for other multiples prices were given in: the Portuguese and Brazilian conto
  (1,000,000 réis), which needs the réis in the catalog first; the Ottoman kese (purse); the pistole and doubloon
  in livres and reales; the Venetian ducat of account. And how réis were written: `1$000` for a thousand,
  `1:000$000` for a conto.
- **Acceptance:** S1, S4, S5; each as a proposed `MULTIPLES` or `NOTATIONS` entry with its years and tier.
- **Doubloons done 2026-12-11 by Claude Code:** `MULTIPLES.X-XSD` has the escudo ($2), doubloon or pistole
  ($4), doubloon of four ($8) and doubloon of eight or onza ($16) from 1642, from Wikipedia's "Spanish escudo"
  and "Doubloon" (C to 1736, B from 1737). Each meaning of "doubloon" (two escudos in Spain, the $8 coin in
  English, the $16 in America) has its own name. Still open:
  - ~~the escudo before 1642~~: done 2026-12-14 from Shaw's table of Spain's gold coins (pp. 334–335, read
    from the page images, as the text layer is unreadable): 350 maravedís from 1537, 400 from 23 November 1586,
    440 from 1609, in dollars at 272 maravedís (8 reales of 34, derived), C. Shaw goes on to 550 (December 1642)
    and 612 (January 1643) in maravedís of vellón, which the 16 reales de plata of 1642 already cover;
  - ~~Mexico's escudos after 1821~~: done 2026-12-11 (below);
  - ~~the pistole in livres~~: done 2026-12-11 at about 10 livres for 1641–85, D (below).
- **Integrated further 2026-12-11 by Claude Code** (commit `R-075: …`), all from English Wikipedia:
  - réis written by the thousand, `60$500`, and Brazil's `Rs 1$712` ("Portuguese real", "Brazilian real (old)"),
    as new notation fields (`decimalScale`, `lead`), with the cifrão as the Portuguese real's symbol;
  - the mil-réis and conto (B), and the gold escudo at 1$600 from 1722 and 2$000 from 1837 in Portugal, and
    1$760, 2$500 (1834) and 4$000 (1846) in Brazil;
  - Venice: the ducat of account of 6.2 lire from 1472, the lira di grossi of ten of them (derived, C), the scudo
    (7 lire in 1578, 12.4 by 1739), and the zecchino, ducatello, ducatone and doppio of the coinage after 1750;
  - the pistole at about 10 livres (D): its source gives no years, so it is taken for 1641–85, when three écus
    were 9 livres and the louis d'or of nearly the pistole's weight stood at 10.
- **The kese, 2026-12-14 (Claude Code):** 50,000 akçe for 1601–1687, C, from Pamuk (2000) p. 97, note 21: "the
  kese-i Rumi equalling 50,000 akçes", for large sums in the financial registers from "the seventeenth century"
  (the Egyptian purse, kese-i Mısri, 25,000 paras or 60,000 akçe). Not on the kuruş: no source here gives its value
  in kuruş after 1688.
- **Brazil's escudo after 1846, 2026-12-14 (Claude Code):** 4$000 for 1847–1888, C, by the gold standard of 1846
  ("Brazilian real (old)": the mil réis "set at 822.076 mg gold", the peça "16,000 Brazilian réis in 1846"; a quarter
  of the peça's 13.145 g over 0.822 g, **derived**). Not struck after the reform of 1848–54; no value after the
  Republic of 1889.
- **The kese in kuruş after 1688** (done 2026-12-24, below): Pamuk (2000, p. 97) gives only the kese-i Rumi (50,000 akçe) and the
  Egyptian kese-i Mısri (25,000 paras); Turkish Wikipedia has no article on the kese (searched 2026-12-14). The escudo
  before 1642 is done from Shaw (above).
- **Mexico's escudo, 2026-12-11:** 2 pesos for 1822–1862, C (Wikipedia, "Mexican peso": "15 or 16 silver reales were
  worth a gold escudo"; Mexico "retained the peso of eight reales until 1863"; "the gold peso or half escudo").
  After 1863 the gold peso rose against the silver one, so later years have no value.
- **The moidore, 2026-12-11:** 4$800 réis for 1688–1800, B (Wikipedia, "Moidore": "its real value was 20% higher
  or 4,800 réis from 1688 to 1800"); the dates were found in the article's body.

- **The kese in kuruş, 2026-12-24 (Claude Code):** 500 kuruş (`X-OTK`), D for 1688–1767 and C for 1768–1843, and 5 lira
  (`X-OTL`) for 1844–90, C. Tournefort in 1701 (_A Voyage into the Levant_, 1718, vol. ii, p. 196): "Each Purse is 500
  Crowns, as in all the other parts of Turkey"; that his crown is the kuruş is an inference, hence D. Porter (1768, vol. ii,
  p. 104) has purses "of five hundred dollars each", Thornton (1807, p. 175) bags of "five hundred piastres", Kelly (_Universal
  Cambist_, 1821, p. 92) "a Chise or Purse is 500 Piastres", the piastre being "mostly called Grouch by the Turks, and Dollar by the
  English", and Redhouse (1890, p. 164) "(A purse of money) Five Hundred piastres". Egypt's purse was 25,000 paras. All the
  multiples of the question now have their values; the task is closed.

<a id="r-076"></a>

### R-076 · West Indies currencies before 1840: McCusker's tables

P2 · Suited to: Claude Code with the user's borrowed copy · Origin: R-054 (2026-12-13)

- **Question:** McCusker (1978), chapter 4, gives each British Caribbean colony's currency against sterling:
  Barbados (table 4.1, 1687–1775), Jamaica (table 4.2, 1675–1775), the Leeward Islands and others. The app has no
  West Indian currency before the Jamaican pound of 1840. Which to add, with what years, and what fills
  1776–1839?
- **Found 2026-12-13:** table 4.2 transcribed (yearly averages in
  [the folder](investigations/R-054-market-versus-bullion/data/2026-12-13-mccusker-table-4.2-jamaica.csv)): about
  106–125 Jamaica pounds per £100 sterling before 1705, 125–135 to 1733, 140 from 1734 to 1775. The user chose to
  keep it in the notes for now and add the colonies together.
- **Integrated 2026-12-15:** Tables 4.1 and 4.3–4.7 transcribed by the Chrome worker from the user's borrowed copy.
  Seven currencies quoted against sterling, from each table's yearly averages (C on two or more monthly quotations,
  D on one): Barbados (`X-BBC`, 1687–1775), Jamaica (`X-JMC`, 1675–1775), Antigua (`X-AGC`, 1704–1775), St
  Christopher (`X-KNC`, 1710–1770), Nevis (`X-KNN`, 1706–1775), Grenada (`X-GDC`, 1767–1772) and Bermuda (`X-BMC`,
  1738–1770, no years printed 1750–1763). McCusker's pars from the text are in the notes and not carried on.
  Montserrat (three rates in a footnote), the Bahamas, Dominica and St Vincent have no table. Still open: a source
  for 1776–1839, and links to the Jamaican pound (1840) and others.
- 2026-12-15: after 1775, coin pars from Chalmers, A History of Currency in the British Colonies (1893), by the user's
  decision: each island's rating of the Spanish doubloon in currency over its 64s sterling (derived). Jamaica
  1788–1802 at 1.64 (£5 5s, D) and 1803–1839 at 1.667 (£5 6s 8d, C), with a link to the Jamaican pound in 1840 at
  1.667 (A, the Act of 1839); Barbados 1791–1815 at 1.41 (90s, C) and 1816–1838 at 1.56 (£5, D). Pars, not
  exchange rates: Jamaica's 1775 exchange sat about 9% below the par of its day. 1776–1787 (Jamaica) and 1776–1790
  (Barbados) are bridged at E.
- 2026-12-15: the Leeward Islands on the same method: from 1799 Antigua, St Kitts and Nevis rated the dollar at 9s and
  the doubloon at £7 4s (Chalmers pp. 73, 76), 2.25 to the pound sterling (C), the rate their Acts later used to
  convert currency to sterling (p. 78). The three currencies now run to those Acts (Antigua 1847, St Kitts 1849,
  Nevis 1858), each linked to sterling at 2.25 (A); 1776–1798 bridged at E.
- 2026-12-15: Grenada and Bermuda on the same method. Grenada (to 1840): 2.25 from President Mitchell's proclamation
  of 1798 (9s dollar, £7 4s double doubloon), 2.5 from the Act of 1827 rating the shilling at 2s 6d (C); no link,
  as Chalmers gives no rate for its change to sterling in 1841. Bermuda (to 1841): 1.6155 from the Act of 1787 (3d
  a grain of gold, Chalmers' working), 1.667 from 1825 (the quarter-dollar shilling), and a link to sterling on
  1 January 1842 at 1.667 (A, the Act of 1841). Still open: exchange rates for 1776–1839; Grenada's conversion
  rate.
- 2026-12-15: Montserrat, Dominica and the Virgin Islands added from Chalmers alone (no McCusker table), each from the
  first rating he dates to its Act converting to sterling (p. 78), with a link to sterling at that Act's rate (A):
  Montserrat (`X-MSC`, 1799–1863) at the Leewards' 2.25; Dominica (`X-DMC`, 1798–1841) at 2.25 in 1799 and 2.5 in
  1840–41 (the £8 doubloon, its £250 to £100), bridged at E between, as the date its rating rose is not given; the
  Virgin Islands (`X-VGC`, 1799–1851) at 2.0 from the proclamation of 1839 (the £6 8s doubloon, its £200 to £100),
  with no value before, as no earlier gold rating is given. Still open: exchange rates for 1776–1839, Grenada's
  conversion rate, and the Virgin Islands and Dominica before 1839–40.
- 2026-12-18: the pars corrected for the paper pound (Claude Code, the user's choice;
  [report](investigations/R-076-west-indies-exchange/REPORT.md)). Sterling was inconvertible from 1797 to 1821, so a gold
  par overstated island currency to the pound: a Jamaica pound, three dollars by law, came out at $2.17 in 1812. In
  1799–1815 the ten islands' pars now carry the discount shown by Canada's exchange, year by year (D; up to 28% more
  in 1812). Jamaica's quoted exchange replaces the par in 1810 (£154, the Bullion Committee's evidence), 1823 (£168,
  Stewart) and 1836 (£161, the mean of Martin's twelve months), C. The other islands' rates of 1836 are recorded in the report.
- 2026-12-18: four more pounds (Claude Code, the user's choice;
  [evidence](investigations/R-076-west-indies-exchange/FIVE-ISLANDS.md)): St Vincent (`X-VCC`, 1798–1839), St Lucia
  (`X-LCC`, 1817–1840), Trinidad (`X-TTC`, 1804–1839) and the Bahamas (`X-BSC`, 1700–1838), from Chalmers' ratings, with
  the quoted exchange of 1836 for the first two (Martin) and of about 1805 for Trinidad. None for Tobago. The Bahamas'
  pound has Spanish dollars as its picture (R-086; its copper penny of 1806 would suit better). Still open: exchange for 1776–1787.
- **Acceptance:** S1, S4, S5; a proposed catalog entry per colony, with its rates and tiers, and a source for the
  years after 1775.

- **2026-12-24, Claude Code** (commit `R-076, R-093, R-095, R-096, R-104: …`): exchange for 1776–1793, read on the page images. Jamaica 1.40: 1776–87 D,
  1788–93 C (the par of 1.64 is kept from 1794); Barbados 1776–90 1.40, D; Antigua 1786 1.70 (D), 1789–91 1.75 (C); Nevis and St Christopher 1790 1.7375, the
  middle of 1.60–1.875 (D); Grenada 1787 1.725, the middle of 1.65–1.80 (D); Dominica from 1791, 1.80 (C). Sources: the abridged evidence to the House of
  Commons on the slave trade (Number I, p. 26; II, pp. 102 and 201; III, p. 79), Beckford (1790), Edwards (1793, vol. 2, p. 242), Luffman (1789, p. 9),
  Oliver (1894, vol. 1, p. cxxxix), Grenada's almanac for 1787, Atwood (1791, p. 184). The 1789 witness is printed only as "Knox", a ship's captain in the African trade;
  no forename is given here, as the page naming one wasn't read. Not used: Dickson (1789), Barbados, "about" 1.33.
  Searched without result: Bermuda, Montserrat, the Virgin Islands and St Vincent; dated quotations in the war years. Unread leads: a Kingston bill of 12 July 1782 at 40 per cent
  (Noonans, seen in a search extract); Denzel's _Handbook_ (paywalled). Closed: every series has a source or a record of the search.
- **2026-12-28, Claude Code** (commit `R-136: …`): the Bahamas 1722–28 at par with sterling, inferred from Governor Phenney's reports, and 1745–49; Dominica 1825–39 at £8 the doubloon (all D). Still estimates: the Bahamas 1729–44, Dominica
  1800–24 and the Leewards' war years ([R-136, §31](investigations/R-136-silver-pesos/REPORT.md)).

<a id="r-077"></a>

### R-077 · Medieval rates against Spufford's quotations: florin, ducat and lira gaps

P2 · Suited to: Codex or Deep Research · Origin: Claude Code's check, 2026-12-13
([report](investigations/R-077-spufford-check/REPORT.md))

- **Found:** against Spufford's _Handbook of Medieval Exchange_ (via MEMDB, check only by the user's decision;
  its terms forbid reuse in another website), the app's florin is about 15% low in sterling (20–30% in 1294–1323);
  the ducat is 20–38% high in Venetian lire in 1324–1338 (interpolated, E) and 15–21% low in 1418–1442.
- **Question:** why, and what citable source (not MEMDB) fixes each: England's gold:silver ratio and the state of
  its silver coin c. 1300–1350; the Venetian lira's silver in 1324–1338 and 1418–1442 (Lane and Mueller, _Money
  and Banking in Medieval and Renaissance Venice_, vol. 1).
- **Acceptance:** S1–S5; proposed standards or ratios with their tiers.
- **The ducat in lire, 2026-12-14 (Claude Code; the user's choice):** from the appendix of Papadopoli's _Le monete
  di Venezia_, vol. 1 (1893, public domain, Project Gutenberg #30164), the ducat's value in lire at each dated change,
  held to the next: 2.4 (1284), 3.2 (1328–78), 3.85 (1379), 4.275 and 4.125 (1380–81, the War of Chioggia), 3.975
  (1382–98), 4.65 (1399–1407), 4.8 (1408–16), 5.0 (1417–28), 5.2 (1429–43), 5.7 (1444–71); B for decrees (1284,
  1328, 1408, 1429), C for reported prices. They replace Malanima's lira silver for 1390–1471 and the interpolation of
  1285–1349. Where the app already had a value (1284, 1350, 1399, 1408, 1472) it was within 1.3% of them. Still
  open: the florin in sterling, about 15% low (England's gold:silver ratio and its coin c. 1300–1350); Lane and
  Mueller vol. 1 is borrow-only on the Internet Archive.
- **Done 2026-12-17 by Claude Code** (commit `R-077: …`; [report](investigations/R-077-spufford-check/FLORIN-REPORT.md),
  [handoff](investigations/R-077-spufford-check/HANDOFF.md)): as the user decided, gold against silver in 1291–1323 now
  rests on dated prices of the florin in English, French and Venetian silver (11.42 in 1292, 14.40 by 1309; tier E
  between points), so the florin is 30 to 37.8 pence, not about 28. What is left is [R-105](#r-105).

<a id="r-078"></a>

### R-078 · China's prices 1942–49: joining 1941 to 1950

P2 · Suited to: Deep Research · Origin: R-019, closed 2026-12-13

**Handed off 2026-12-17 by Claude Code:** [handoff](investigations/R-078-china-prices-1942-49/HANDOFF.md). A national retail index covers
1938–47, and 22 goods in Shanghai join 1937 to 1950 at D. 1948 and 1949 keep no yearly figure. The user settled all three decisions.

**Integrated 2026-12-17 by Claude Code** (commit `R-009, R-020, R-022, R-078: …`). Departures: the 1937 figure is now the retail index's own, with Clio Infra's
rates joined before it, so one run goes from 1857 to today; the optional monthly dollar rates are left out. The silver yuan of 1949 isn't
in the catalog.

- **Gap:** China's index runs from Clio Infra to 1941 and from the National Bureau of Statistics from 1950. Nothing
  covers 1942–49, the wartime and civil-war hyperinflation, so the two cannot be compared.
- **Leads:** Chou, S. H., _The Chinese Inflation, 1937–1949_ (Columbia University Press, 1963), with Shanghai's and
  Chongqing's price indices; Chang Kia-ngau, _The Inflationary Spiral: The Experience in China, 1939–1950_ (MIT Press,
  1958). Chou (1966) gives Shanghai wholesale prices only from June 1949 (official index, 1949 = 100: 411.96 in
  1950).
- **Question:** a yearly index for 1941–50 (national or Shanghai, consumer or wholesale), with the currency changes it
  spans (the fabi to the gold yuan in August 1948, at 3,000,000 to 1; the renminbi from 1948–49), so the app can link
  1941 to 1950.
- **Acceptance:** S1–S5; the index with its tier, and how each currency change is handled.

<a id="r-079"></a>

### R-079 · Articles for four currencies without one

P3 · Origin: documentation grades (docs/research/doc-grades.md), 2026-12-14 · **Done** (Claude Code, 2026-12-14)

- **Gap:** the South Vietnamese piastre (`X-SVP`), the đồng of 1975–78 (`X-VNL`), the Merovingian solidus (`X-XMS`)
  and the Frankish denier (`X-XFD`) had no Wikipedia article; "Denier" had become a disambiguation page.
- **Integrated:** `X-SVP` and `X-VNL`, "South Vietnamese đồng" (the latter its "Second đồng, 1975 to 1978" section,
  whose date and 500:1 rate agree with the Bundesbank's and lineage.ts); `X-XFD`, "French denier" ("takes its name
  from the Frankish coin first issued in the late seventh century"); `X-XMS`, "Tremissis", a neighbour's article
  (the Franks struck mostly tremisses; no article covers Merovingian gold as such). The royal and liberation kips
  and the gold yuan had sections of "Lao kip" and "History of Chinese currency" in the first commit. The date
  question moved to [R-080](#r-080).

<a id="r-080"></a>

### R-080 · When the royal kip and the South Vietnamese piastre began: 1953 or 1955

P3 · Suited to: the user's decision, or Deep Research · Origin: R-079, 2026-12-14

- **Sources disagree:** the catalog's 1955 (`X-LRK`, `X-SVP`) is the Bundesbank's table: "5 May 1955: Introduction
  of the kip; conversion rate: 1 Indochinese piastre = 1 kip" (p. 140) and "30 September 1955: Own banknotes
  denominated in piastre / dong are issued for the first time" (p. 264). Wikipedia gives 1953: "The kip was
  reintroduced in 1953, replacing the French Indochinese piastre at par" (Lao kip) and "The đồng, also called the
  piastre, was the currency of South Vietnam from 1953" (South Vietnamese đồng).
- **Inference:** both articles say the Institut d'Émission's notes of 1953 were "dual denominated" in piastre and
  kip or đồng, so 1953 is when the names first appeared on notes still of the Indochinese piastre, and 1955 when
  each became a currency of its own. Unverified against a primary source.
- **Found 2026-12-14 (Claude Code):** the UN _Statistical Yearbook 1955_ (table 159, p. 462 of the scan, read
  from the page image) still gives one currency, "Cambodia, Laos and Vietnam (Piastre)", for every year to 1954:
  4.869, 4.858 and 4.857 US cents in 1950–52, 2.857 in 1953 ("Beginning 11 May", note 37) and 2.857 in 1954. It
  supports the Bundesbank's 1955 for the kip and the South Vietnamese piastre as currencies of their own, and the
  inference above for 1953. Not a decree; the issuing bank's reports and the Paris agreements of December 1954 are
  still unread. Searches of the Internet Archive for the Institut d'Émission's and the Banque Nationale du Laos's
  reports found nothing.
- **Question:** which date is each currency's own, from the decrees or the issuing banks' reports; if 1953, the
  French Indochinese piastre (`X-ICP`) and its successor links change too.
- **Decided 2026-12-14 by the user** (commit `R-080: …`), on the Bundesbank's table and the UN's: one currency to the
  end of the union, "31 December 1954: End of the currency union with Cambodia and Laos" (Bundesbank p. 264). The
  Indochinese piastre now runs to 1954, with the UN's 35 to the dollar for 1954 (A) and 29.87 for 1953, the year's
  20.59 and 35 weighted by days (**derived**, C). The riel starts in 1955 ("1 January 1955: Introduction of the
  riel", p. 44; link moved from 1953), as the kip and South Vietnam's piastre already did; their 1955–56 rates are
  35 by par with the piastre (**derived**, C). Wikipedia's 1953 is when kip, riel and đồng first appeared on the
  common notes; the riel's article stays its Wikipedia link.
- **Acceptance:** S1, S3, S4.

<a id="r-081"></a>

### R-081 · The escudos' $: cifrão or one stroke, by currency and era

P3 · Suited to: Codex (images and documents), or Deep Research · Origin: R-059, 2026-12-14

- **Now:** the app draws the cifrão (a `$` with two strokes, its own glyph from `derived-glyphs.ts`) for the
  Portuguese real (`X-PTR`), Brazil's réis (`X-BRS`) and every escudo (`PTE`, `CVE`, `MZE`, `GWE`, `TPE`, `X-AOE`),
  through `NOTATIONS` in `overrides.ts`. All of them cite Wikipedia only. "Cifrão" says it "is always written with two
  vertical lines like , and is the official sign of the Cape Verdean escudo"; for Portugal, that "the cifrão
  continued to be used as the decimal separator"; for the colonies, "all using the cifrão as decimals separator".
  Only Cape Verde's citation says two strokes; the others say only that a `$` stood in the decimal's place.
- **Question:** for each currency, how many strokes the sign had on its own banknotes, coins and official documents
  (the Banco de Portugal's, the Banco Nacional Ultramarino's, the colonies' official bulletins), and whether that
  changed over time. Printed matter often shows a one-stroke `$` in Portuguese amounts.
- **Use:** where the sources show one stroke, the app writes the standard `$` for that currency (or era) instead of
  drawing the cifrão; where two, a citation of the currency's own time replaces Wikipedia's.
- **Acceptance:** S1 (an image or page per currency, with its date and where it is held), S4.
- **Pages read, 2026-12-17** (Claude Code; each `$` counted on the page image, all held by the Internet Archive):
  - **Two strokes**, now cited in `NOTATIONS` instead of Wikipedia (`881a0d56`): `X-PTR` 1858 (`b2234648x`), `X-BRS` 1873
    (`ciamogiana1873set`), `PTE` 1916 (`camillianadescri00santuoft`), `X-STE` 1918 (`dli.ernet.535202`), `X-AOP` 1926
    (`angolanotasecome00ferr`), `GWE` 1956 (`dli.ernet.448002`, the colony's own press) and `MZE` 1962
    (`dli.ernet.535207`). The réis of Angola, Cape Verde, Mozambique and São Tomé, already cited, have two as well;
    the scan of the page cited for `X-GWR` is too coarse to count.
  - **One stroke:** `X-AOE` 1965 (`dli.ernet.535194`, p. 171), `TPE` 1970 (`timor-monografia`, p. 162, a list of the
    notes and coins: "500$00 100$00 60$00 30$00") and `CVE` 1995 (the _Boletim Oficial_ of 16 February 1995, "PREÇO
    DESTE NÚMERO — 106$00", `dec-lei-9-a-95-transformacao-estatutos-ctt-1`).
  - **It varied with the printer's type, not by a rule:** one stroke also in Portugal in 1927, 1946, 1994 and 1997, in
    the Guinea bulletin in 1949 and 1965, and for Mozambique in 1971.
  - **Not used:** `dli.ernet.484993` (Lisbon, 1940) prints two strokes, but its "250$00" is a sum of 1877, in réis.
- **Decided by the user, 2026-12-18:** `TPE` and `X-AOE` take the standard `$`, each citing the page above. `CVE`
  keeps the cifrão until its banknotes have been looked at.
- **Cape Verde's notes, 2026-12-18:** the Banco de Cabo Verde's pictures of its notes (`bcv.cv`, "Notas" and
  "Notas Retiradas de Circulação", issues of 1989 to 2015) show no `$` at all, only "ESCUDOS". The decrees and laws of
  1995 to 2005 that the bank put on its site write "100.000.000$00" with the ordinary one-stroke sign. So `CVE` takes
  the standard `$` too, citing the _Boletim Oficial_ of 1995.
- **Portuguese India's notes, 2026-12-18:** the 100 escudos of 1959 (Wikimedia Commons) has no `$`, only "CEM ESCUDOS".
- **Portuguese India's page, 2026-12-18:** no Goan page of 1959–61 was found, but Goa's gazette is on the Internet
  Archive from January 1962, when sums were still in escudos. The issue of 8 February 1962 prints "60$00
  (Rs. 10-00-00)" with one stroke, so `X-INE` takes the standard `$`. It also converts at six escudos to the rupee
  throughout ("45.000$00 (Rs. 7.500/-)", "494$20 (Rs. 82.38 np)"), so the link to INR rises from C, derived, to B. An
  order fixing the rate would make it A. No currency cites Wikipedia for the cifrão now.
- **Notes and coins, 2026-12-24** (Claude Code; pictures on Wikimedia Commons and at the American Numismatic Society, strokes counted by eye):
  - **Two strokes:** the 2$50 note of the Banco Nacional Ultramarino for Angola, 1 January 1921, on both sides, now cited for `X-AOP`
    in place of the book of 1926; Portuguese India's 1$00 coin of 1959, so `X-INE` takes the cifrão again: its own coin outweighs a gazette
    printed after the annexation; Portugal's 2$50 coin of 1981.
  - **One stroke:** São Tomé's 50$00 coin of 1970, stylised. `X-STE` keeps the two strokes of its page of 1918.
  - **No sign, only "ESCUDOS":** Portugal's notes of 1920, 1922, 1925, 1933, 1940 and 1965 and its last series; Angola's of 1921 (50 centavos, 1 escudo),
    1956, 1970 and 1973; Cape Verde's of 1945; Timor's of 1963; Mozambique's of 1972; and Guinea's 1 escudo coin of 1946.
  - **Too coarse to count:** Timor's coins of 1970 and Mozambique's 2$50 of 1955; both currencies keep the signs of the pages cited above. Angola's 10$00 of
    1952 seems to have two strokes, but the picture is small and it precedes `X-AOE` (1958). `TPE`, `X-AOE` and `CVE` stay as the user decided.
    Numista and uCoin are behind bot checks. Sharper photographs of those coins would settle the counts.

<a id="r-082"></a>

### R-082 · Missing escudos: Angola 1914–28, São Tomé, Portuguese India

P3 · Suited to: Codex · Origin: R-081, 2026-12-14

- **Gap:** Wikipedia's "Cifrão" lists escudos for "Portuguese India (1958–1961), Angola (1914–1928 and
  1958–1977) … and São Tomé and Príncipe (1914–1977)". The catalog has Angola's of 1958–77 (`X-AOE`) and the angolar
  between, but not Angola's first escudo, São Tomé's escudo (before the dobra, `STD`, 1977) or Portuguese India's
  escudo (after the rupia).
- **Question:** each one's dates, the currency it replaced and its successor with the ratios (official texts where
  possible), its sub-units, and exchange rates or a par with the Portuguese escudo for its years.
- **Acceptance:** S1, S3, S4.
- **Done 2026-12-14 by Claude Code** (commit `R-082: …`), from each currency's Wikipedia article: `X-AOP`, Angola's
  escudo of 1914–1928, to the angolar at 1.25 ("Banknotes were exchanged at a rate of 1.25 escudos = 1 angolar");
  `X-STE`, São Tomé and Príncipe's of 1914–1977, to the dobra at par; `X-INE`, Portuguese India's of 1959–1961 ("The
  escudo was introduced for accounting purposes on 1 January 1959"; an archived copy of 2025 said 1958), to the
  Indian rupee at 6 (the rupia was 6 escudos and at par with the rupee: **derived**, C). All at par with the
  Portuguese escudo (C), in centavos, with the cifrão. Still open: the currencies they replaced (Angola's and São
  Tomé's réis), which the catalog lacks, so neither has a predecessor link. **Angola's, 2026-12-14:** `X-AOM`, the
  Angolan real, from Wikipedia's "Angolan real": "equal to the Portuguese real" (at par 1801–1910, then 1,000 to
  Portugal's escudo for 1911–13, **derived**, C), to the escudo in 1914 at "1000 réis = 1 escudo", with the macuta
  of 50 réis. The article dates its first coins only to "the mid-eighteenth century", taken as 1750. São Tomé's
  réis: `X-STR`, from the article's archived copy of 2026-01-15 (the API refused it): "equivalent to the
  Portuguese real" (rates as Angola's), to the escudo in 1914 at "1000 réis = 1 escudo"; it gives no start (coins
  "until 1825"), so the app starts it in 1801, with the Portuguese real's rates. Cape Verde's (`X-CVR`) and Portuguese
  Guinea's (`X-GWR`) likewise, from their articles ("It was equal to the Portuguese real"; to the escudo in 1914 at
  1,000 réis), also from 1801 for want of a start. Mozambique's (`X-MZR`): the API returned no text, so from the
  article's archived copy of 2025-12-27, "equivalent to and circulated alongside the Portuguese real", to the escudo
  at 1,000 réis; rated C, since the article cites no sources.
- **The rupia, 2026-12-14 (Claude Code):** `X-INP`, Portuguese India's rupia, 1668–1959, from Wikipedia's
  "Portuguese Indian rupia": "equal in value to the Indian rupee" (at par from 1835, C; no rate before), 10 tangas or
  600 réis to 1871 and 16 tangas or 960 réis after, and to the escudo in 1959 at "1 rupia = 6 escudos".

<a id="r-083"></a>

### R-083 · Labourers' day wages 1703–1793 from Rogers vol. VII's entries

P2 · Suited to: Codex · Origin: R-034, 2026-12-14

- **Gap:** `X-XWG` has English wages from Rogers' decade averages to 1702 (vols. IV–V), then none until the US
  minimum wage of 2010, so "in days of work" stops at money of 1702 (spec D14). Rogers' vol. VII (1902, edited by his
  son after his death) prints the entries for 1703–1793 but no averages: "Prices of Labour", part I, printed
  pp. 493–528 ([PDF pp. 513–548](https://archive.org/details/historyofagricul07rogeuoft)), with the Brandsby
  estate's weekly employment after them (pp. 529–532). The OCR text of these tables is unusable; read the page
  images.
- **Question:** transcribe every day rate for an unskilled man (entries such as "Labourer", "Labourers building",
  "Farm labourers"), with year, place, season if given and whether board is included, into the evidence register
  (`investigations/R-034-english-day-wages/data/english-day-wages.csv`, ids `rogers7-*`). Then give a decade median
  and count, 1703–1712 to 1783–1793, separately for building and farm work. Say which decades rest on one place
  (the Yorkshire entries the editor added are many). Arthur Young's tours (part II, document XI) give a check
  about 1770.
- **Acceptance:** S1, S2, S3; every figure read from the page image, with its printed page.
- **Done 2026-12-14 by Claude Code** (commit `R-083: …`): 453 day rates transcribed into
  [rogers-vol7-entries.csv](investigations/R-034-english-day-wages/data/rogers-vol7-entries.csv) (found by OCR on
  column crops, every figure read from the page image; recall incomplete, see the
  [report](investigations/R-034-english-day-wages/REPORT.md)). Decade medians, building and farm work together as the
  entries rarely say which: outside London and Yorkshire 13, 12, —, 14, 14, 14, 14, 16d; London 20d to 1713; Yorkshire
  8–10d in the 1740s, 16d from the 1770s. `X-XWG` takes the first, D, with 1783–1793 from Yorkshire; "in days of work"
  is offered before 1794 (spec D14). Not done: Arthur Young's tours as a check.

<a id="r-084"></a>

### R-084 · England's farm minimum wage, 1962–68 and 1985–97

P3 · Suited to: Codex or Deep Research (sources may need a library) · Origin: R-034, 2026-12-14

- **Gap:** `X-XWG` (a day's wage) follows the Agricultural Wages Board's minimum for an ordinary adult farm worker
  in England and Wales, but has no point for 1985–1997 (£82.80 for 40 hours in June 1984, then members' £4.12 an
  hour in 1998) or for 1962–63 and 1966–68 (169s for 46 hours in 1961, £9 10s for 45 hours in 1964, £11 11s for 44
  hours in 1969). Those years are interpolated (E).
- **Question:** the minimum weekly (or hourly) rate for the ordinary / standard adult worker, with the standard
  week's hours and the date each rate took effect, for every award 1962–1968 and 1985–1997. Likely sources: the
  Board's or MAFF's yearly reports (_Safety, Health, Welfare and Wages in Agriculture_ to the 1960s; _Report on Wages
  in Agriculture_ later), the Agricultural Wages Orders themselves, MAFF's _Wages and Employment Enquiry_ or
  _Earnings and Hours of Agricultural and Horticultural Workers_, or Hansard (Commons and Lords).
- **Already searched (2026-12-14, Claude Code):** Hansard written answers listed on the yearly pages of 13 MAFF
  ministers and 6 questioners, 1982–99, and 7 ministers 1961–68, on api.parliament.uk (rates found only for
  1982–84 and 1964–65); TheyWorkForYou (indexes written answers from about 2000 only); hansard.parliament.uk
  (refuses scripts; a browser search found members' figures only); the Internet Archive (the 1962 report and the
  2009 one; the 1999 report is a lending copy only); GOV.UK (reports for 2009–13 only); the 2013 impact assessment
  (current rates only). Peers' answers were not searched.
- **Found 2026-12-14 (Claude Code, integrated):** House of Commons Library Research Papers 95/7 (£145.09 for a 39-hour
  week, January 1995) and 97/133 (£4.12 an hour from 1 June 1997), C. Still open: 1985–1994, 1996, 1962–63 and
  1966–68. The Library's other papers searched (SN06897, RP99/18, SN03339) give no rate.
- **Hansard read in full, 2026-12-14 (Claude Code):** every sitting day's index on api.parliament.uk for 1962–63,
  1966–68 and 1985–96, both Houses and written answers (3,068 pages), matched on titles naming agricultural or farm
  wages, workers, earnings or the Wages Board: 153 items, each read for rates. No new England and Wales minimum.
  Ministers gave average earnings instead (e.g. £129.92 for 46.6 hours, year to September 1985). Leads only: the
  adult male minimum rose by 6s a week from 6 February 1967 (HC Deb 2 February 1967 vol 740 cc165–7W), but whether
  an award came between it and £10 2s of 4 January 1965 is unknown; another award took effect in February 1968
  (HC Deb 29 November 1967 vol 755 c424), amount not given; skilled workers' minimum £106.16 (Order of 2 June 1985,
  HC Deb 22 July 1985); Scotland's general farm worker £150.55 a week (HC Deb 1 July 1996 vol 280 cc271–2W; a
  separate board). The remaining years need the Board's printed reports or orders.
- **1998 from the Board's report (2026-12-14, Claude Code):** the 1999 report (a lending copy the user borrowed)
  gives 1998's basic pay, £166.08 from 7 June 1998 (Appendix II, p. 25), C, in place of a member's speech; it has no
  table of earlier years.
- **Dropped 2026-12-14 by Claude Code, then reopened:** the user rules out library visits for this. The remaining years (1962–63, 1966–68, 1985–94, 1996) stay interpolated (E). The reports are held in print only (OUTREACH.md item 12 lists where); a remote copy
  service, such as the British Library's, is the one route left if this is reopened.
- **Done 2026-12-14 by Claude Code** (commit `R-084: …`): the Board's own tables of minimum rates, 1961–2009,
  released under FOI on WhatDoTheyKnow (the user downloaded them past the site's bot check), give every year but
  1963, C; they agree with every figure from Hansard, the Library and the reports. Hours from the tables' footnote or
  derived from the overtime rate (m0-data-sources, 2026-12-14). 1963 stays interpolated: its award's date is unknown.
- **Acceptance:** S1, S2, S3; each rate quoted with its page or column, and the week's hours.

<a id="r-085"></a>

### R-085 · English labourers' own day wages, 1351–1400

P3 · Suited to: Deep Research (licence question for the user) · Origin: R-034, 2026-12-14

- **Gap:** `X-XWG` for 1351–1400 is Rogers' decade average for a thatcher (3½d to 4⅛d, D), standing in for a
  labourer, as Rogers' vols. I–II price no unskilled man by the day. A thatcher was paid above a labourer (2⅞d
  against the statute's 1½d in 1341–50).
- **Question:** an openly licensed or public-domain series, or quotable points, of an unskilled or building
  labourer's day wage in England for 1351–1400. Leads: Westminster's accounts (Ayers 2020, Table 5b and the
  accounts 40–46; its licence is unresolved, see the R-034 handoff), Curtler's 3d for 1351–1400, and published
  fabric rolls in public-domain editions.
- **Acceptance:** S1–S5; the licence of each source quoted; the figures compared with the thatcher's.
- **Done 2026-12-14 by Claude Code** (commit `R-085: …`), as the user decided: Curtler's "Labourer per day without
  food", 3d for 1351–1400 (1909, p. 348, public domain in the US), one point, D, in place of the thatcher (3½d to
  4⅛d), which stays in the note. It agrees with Westminster's 3d of 1351–52. A dated labourer's series (Westminster's
  accounts 40–46, licence unresolved) would still be finer; not pursued.

<a id="r-086"></a>

### R-086 · Pictures not found: a Gambian pound, and missing centuries

P3 · Suited to: Codex; Claude Cowork for the [brief of 2026-12-21](investigations/R-086-pictures-not-found/DEEP-RESEARCH-PROMPT.md) · Origin: the picture passes of 2026-12-14 ([scripts/pictures/README.md](../../scripts/pictures/README.md))

- **Gap:** the Gambian pound (`X-GMP`, 1965–71) has no picture of its coins or notes: Commons's only one, the 4
  shillings of 1966, was copied from a collector's site. And these currencies lack a picture from a century of
  their life in which their money changed, after searches of Commons, the Wikipedias' local files and the issuers'
  sites: the Cuban peso (`CUP`) in the 2000s, the Gibraltar pound (`GIP`) in the 1700s, the Bahamian pound
  (`X-BSP`) and the Algerian franc (`X-DZR`) in the 1800s, the Babylonian shekel (`X-XBS`) for the 200s BCE
  (a Seleucid or Parthian coin struck at Babylon or Seleucia on the Tigris, 300–201 BCE; the Timarchos drachm on
  Commons is from Ecbatana) and before 2000 BCE except the 2100s, and the Qing tael (`X-CNL`) for a sycee that can
  be dated to the 1600s or 1700s.
  Also, from the currencies added on 2026-12-14: Majorcan lliura (`X-ESY`) coins of the 1600s and 1700s, a
  Catalan lliura (`X-ESB`) coin of the 1500s, a Milanese (`X-ITM`) coin of 1252–1299, and a Viennese pfund
  (`X-ATP`) coin of the 1400s. And from 2026-12-15: any picture of the East African florin (`X-EAF`, 1920), whose
  only coin on Commons looks like a screenshot of a grading service's photograph, and of the Moroccan rial
  (`X-MAR`, 1882–1920), whose coins on Commons come from a grading service's photographs or are of 1859–1873; and
  a coin of the Afghan rupee (`X-AFR`, 1891–1922), whose two on Commons come from collectors' sites; and any picture
  of the gourde of 1870–1872 (`X-HTB`), the Saidi rial (`X-OMS`, 1970–1972) or the somalo (`X-SOM`, 1950–1962).
- **Found since (2026-12-17):** the East African florin, the Saidi rial, the Moroccan rial, the Babylonian shekel's
  200s BCE (Antiochos II, Seleucia on the Tigris) and the Algerian franc's 1800s (notes of 1880 and 1884). The
  Gibraltar pound now starts in 1898, so its 1700s no longer count.
- **Searched without result, 2026-12-18 (third round):** for the somalo, the _Rivista italiana di numismatica_ of 1950–1953
  (socnumit.org; scans, searched by OCR) has no picture of it. Its 1952–53 volume, p. 85, gives 31,480,000 "somali"
  struck, "coniati nel 1940"; its table on p. 87 has 31,488,544 foreign and colonial coins in 1950 and 4,516,200 in 1940,
  so 1940 is probably a misprint for 1950 (an inference). Pagani's _Monete italiane_ (1965; Internet Archive,
  `moneteitalianeda00paga`) is for borrowers only and was not read. For the gourde of 1870–1872, the Banque de la
  République d'Haïti's site, its museum page and its archived banknote page show modern notes only. Not answered or not
  readable by script: the Library of Congress, dLOC, the New York Public Library, and DigitaltMuseum without an owner
  filter.
- **Found, 2026-12-20:** the Dominican paper peso (`X-DOT`) has notes of 1867 and 1866 from the central bank's museum. Its
  [repository](https://repositoriocultural.bancentral.gov.do/) holds the book they come from, which also pictures
  Dominican notes and coins of 1844–1899 (pp. 15–47). On 2026-12-20 only `X-SOM` and `X-HTB` had no coin or note.
- **Searched without result, 2026-12-20:** the user found that Pagani's _Monete italiane_ can't be borrowed from the
  Internet Archive, and that dLOC's results for "gourdes 1871" are newspaper scans without pictures of notes. The Banca
  d'Italia's museum page on its overseas issues ends with the lira of Italian East Africa (1938–1941) and has no
  pictures; Strangio's chapter on the Cassa per la Circolazione Monetaria della Somalia (2021, Sapienza's repository)
  has a diagram only. The Smithsonian's open-access records have nothing for either currency.
- **Found, 2026-12-20:** the somalo (`X-SOM`) has the Cassa's 10 somali note of 1950, both sides, from the British Museum
  (1984,0605.1699, CC BY-NC-SA 4.0), searched through the user's browser. Its 5, 20 and 100 somali and its coins of 1950
  have no photograph; nor do the American Numismatic Society's coins of 1950 (1950.143.14–18). For the gourde of
  1870–1872, the British Museum has a 20 gourdes of 1871 (1984,0605.1302) without a photograph: a photograph could be
  asked of the museum. The Society's Haitian notes are of 1827 and 1868 (the southern government's), and the
  Rijksmuseum has none. Now only `X-HTB` has no coin or note.
- **Found, 2026-12-20 (later):** the gourde of 1870–1872 (`X-HTB`) has its 20 and 10 gourdes of the law of 22 July 1871
  (Pick 65 and 64), cut from p. 33 of Schaaf's _Paper Money of Haïti_ (2011; Internet Archive `haitipapermoney`), a
  collector's book whose pictures have no stated source. The user allowed it on 2026-12-20, since nothing else was found;
  a free photograph should replace it. Searched without result that day: Te Papa, Auckland Museum, Powerhouse, Museums
  Victoria, DigitaltMuseum, Finna, Yale, Harvard, the Library of Congress, Gallica, the National Museum of Denmark, the
  Newman Numismatic Portal's image records and NYPL (the user); the Fitzwilliam (certificate error) and Penn (403) could
  not be read. Their Haitian notes are of 1827, 1904 or later. Leads: the British Museum's unphotographed 20 gourdes of
  1871 (1984,0605.1302); the auction catalogues of Almanzar's (5 December 1977, the Arthur Phillips collection) and
  Ponterio (sale 119, April 2002), not opened, whose pictures would be a dealer's. That covered the currencies then in the catalog.
- **Found, 2026-12-21:** 21 currencies added since had no picture of their money (commits 86f7c3f0 and a3418424);
  the sources are in `scripts/pictures/README.md`. Four have another country's money as a stand-in, as they used it:
  `X-SBP` (an Australian penny), `X-SOL` (an Italian 20 centesimi), `X-PMF` (a French note) and `X-BCD` (a Canadian
  5 cents). `X-XWA`, a dollar of account, had none until 2026-12-25. Searched without result that day for their own money (the
  Italian Somaliland 5 and 10 lire of 1925, the Solomon Islands government notes of 1916–1932, the Saint Pierre
  notes of the Banque des Îles and the 1 and 2 francs of 1948, and the British Columbia gold of 1862): Commons, the
  American Numismatic Society, Europeana, the Smithsonian and Te Papa (shell and feather money only). The APIs of
  Museums Victoria and Auckland Museum refused the requests (403).
  Rejected: Commons's 27 francs of Saint Pierre (from cgb, a dealer), its 20 francs (from a collector's blog),
  "SPM001.JPG" (no source), the Hejaz and Nejd qirsh of 1925 (from uCoin) and an unsourced Madras rupee.
- **Found, 2026-12-21 (later), by Claude Code with the user's browser, taking over the Cowork brief:** Saint Pierre and
  Miquelon (`X-PMF`) has the 5, 10 and 20 francs of the Caisse Centrale de la France d'Outre-Mer for the islands
  (British Museum 2005,1212.1–.3, dated by the museum 1950–1960, CC BY-NC-SA 4.0), and British Columbia (`X-BCD`) the
  crown side of the Government's gold 10 dollars of 1862, a trial issue (1864,1203.2, CC BY-NC-SA 4.0; task 1 of the
  brief). The museum's image server leaves out its intermediate certificate; adding the certificate its issuer
  publishes (Sectigo's "Corporation Service Company RSA OV SSL CA 2") lets a script fetch the files. The museum has no
  photograph of the 10 dollars' other side, only of its ticket; its 20 dollars (1864,1203.1) is "not available for
  download"; its Saint Pierre 2005,1212.4 and .5 have only a Canadian note's photograph, filed by mistake.
  Searched without result that day: the British Museum for Gambia Currency Board money (1999,0903.266–.268, specimens
  of 1964, no photograph; its Gambian coins of 1971 are not available for download), Solomon Islands notes of before
  1977, Somalia's coins of 1909–1925 (1935,0401.9403–.9409, .9411 and others, no photograph), the Saint Pierre 1 and
  2 francs of 1948 (no photograph) and Haitian notes of 1871; Museums Victoria (its Gambian 4 shillings of 1966,
  83102, is all rights reserved), Auckland Museum, the National Museum of Australia, the Reserve Bank of Australia's
  museum (no object catalogue), the Australian War Memorial (only Japanese occupation notes), Library and Archives
  Canada (no pictures) and Citéco. Not readable: the Fitzwilliam (certificate for the wrong name), Penn Museum (403),
  BC Archives (502; closed from 22 November) and the Archives de Saint-Pierre-et-Miquelon (connection refused); the
  Musée de l'Arche has no online catalogue.
  The Bank of Canada Museum photographs both sides of Victoria notes of Macdonald & Co. (6 September 1863; 1, 5 and
  10 dollars) and the Bank of British North America (1859–1860, 1867), and gilded-silver patterns of the 1862 10 and
  20 dollars, at 800 pixels. Its pages state no licence and it has no terms page, but the images carry a large
  "© Bank of Canada / Banque du Canada" watermark over the note (seen on the 1 dollar of 1863, 1963.0053.00046.000;
  scripts are refused with 403). The Royal BC Museum's three Macdonald notes (981.160.1A–C) are licensed only on
  application. **Decided by the user, 2026-12-21:** the Bank of Canada Museum's scans aren't used, for the watermark's
  copyright claim; neither are the Royal BC Museum's.
- **Found but all rights reserved, 2026-12-21 (evening):** the Royal Mint Museum photographs both sides of the Italian
  Somaliland 5 and 10 lire of 1925 (RMM 38204–38207, "Presented by Italian Government, 1.2.1926") and of The Gambia's
  penny, threepence, sixpence, shilling, two shillings and four shillings of 1966 and eight shillings of 1970 (RMM
  37202–37228); its terms allow personal use only, not distribution "except with our express written permission". The
  Powerhouse Museum photographs both sides of a British Solomon Islands 10 shillings of 2 January 1926 (90/620), whose
  image copyright it holds ("Please submit an Image Licensing Enquiry"); its Gambian £1 of 1965–1970 (2008/194/1-14)
  has no image. Permission is asked of both in [OUTREACH.md](OUTREACH.md) (17, 18), and a photograph of the British
  Museum's 20 gourdes of 1871 (19).
  Rejected: Commons's "Italian somaliland-5-lire-1925" and "-10-lire-1925" files and their "(1)" copies (from uCoin);
  the Internet Archive's "Coins of The Gambia" (no licence; some files are eBay photographs).
  Searched without result that day: the Central Bank of Solomon Islands' site (current notes only), Openverse, the
  Internet Archive, Italy's Catalogo generale dei beni culturali (its one Somalian coin is a 2 bese), Gallica (Haitian
  coins of 1811 and 1881 only; results pages opened directly are blocked, its search box works), the Ashmolean, the
  Hunterian, Princeton's catalogue and DPUL, Paris Musées, Trove and the National Library of Australia's catalogue
  (only the Powerhouse note), the US National Archives' catalogue (State Department files, no single notes), and the
  Bank of England Museum (no searchable catalogue). Then, after the user cleared their checks: the State Library of New
  South Wales (`collection.sl.nsw.gov.au/search?search=…`, objects filter: its Solomon Islands, Gambian, Somalian and
  Haitian items are stamps and papers) and Queensland Museum ("Solomon Islands", "paper money", "ten shillings",
  Gambia, Somalia, Haiti, shillings; searched by the user, whose browser it checks again after a search or two). Not
  searched: the Western Australian Museum (site under maintenance). Manioc has a 1 gourde
  note photographed from a schoolbook (PAP110770290i1), undated.
  Also without result that day: the Berlin Münzkabinett's catalogue (ikmk.smb.museum; Somalia, Somaliland, Gambia,
  Saint-Pierre, Miquelon, Salomonen, Solomon, Gourdes, Haiti), Dresden's Münzkabinett (SKD, the same words; its
  Haitian items are coins), the Kunsthistorisches Museum (khm.at/kunstwerke) and the Rijksmuseum (its Haitian coins
  are of 1817–1905; no notes). museum-digital stopped answering part-way: its global site has no Somalian money and
  nothing Gambian on the first page of results; Salomonen, Haiti and Saint-Pierre there, and the Landesmuseum
  Württemberg's bawue site, were not searched.
- **Searched again, 2026-12-24:** no picture that may be used for the Solomon Islands, Italian Somaliland, Gambian or 1871
  Haitian money. What was found:
  - _I.B.N.S. Journal_ 15/4 (1976), pp. 189–195, John Pettit, "Banknotes of British Solomon Islands" (Internet Archive
    `IBNS_Journal_15_4`), pictures the 10 shillings of 1921 and £1 of 1916 (p. 192, "Photos: Courtesy Albert Pick") and
    the £1 of 1932 (p. 193). Not used: the journal says its articles "are copyright and may not be reproduced in any
    form without the written consent of the I.B.N.S." It also gives the regulations of 1916, 1919 and 1937 and the
    numbers printed, and says that a specimen set went to the review _Contrefaçons et Falsifications_ in Vienna in 1932.
    Issues 21/2 ("Banknotes of Haiti") and 37/1 (The Gambia) are leads under the same terms, not read.
  - Pick's collection was the HVB Stiftung's in Munich, and since October 2021 is the Giesecke+Devrient Stiftung's. KENOM
    did not answer that day or evening, by script or in a browser, but a selection is on bavarikon
    (`https://www.bavarikon.de/search?terms=TERM&lang=en`, CC BY-NC-ND 4.0) and in the Deutsche Digitale Bibliothek, in a
    browser. Its inventory numbers are a country code and Pick's number, as guessed. **Neither has the notes wanted:** its
    23 Haitian notes are of 1827 and from 1875 on (HTI-41, then HTI-68; no HTI-64 or -65), its "Italienisch-Somaliland"
    is the 1 rupia of 1920 already used, and nothing Gambian or from the Solomon Islands was found. Only part of the
    collection is online, and the I.B.N.S. pictures credited to Pick suggest that it holds the Solomon Islands notes:
    [OUTREACH](OUTREACH.md) 21. Nor has bavarikon a free note for Tonga, Mozambique, Mali, Vietnam, or Croatia and Bosnia of the
    1990s, whose pictures are fair use.
  - KENOM through the Wayback Machine, later on 2026-12-24: it has no usable copy of KENOM's searches (the first 5,000 captures are
    other projects' coins), and record pages of the foundation (`record_DE-MUS-106425_kenom_NNNNNN`) for 159 of its
    notes. 58 were read, none of them Haitian, Gambian, Somalian or from the Solomon Islands; then the archive refused
    connections, and the reading was stopped. To finish: list the captures under `www.kenom.de/objekt/` and
    `www.kenom.de/id/` with that prefix, and read the titles slowly, one at a time. Little is expected: bavarikon's
    record numbers are KENOM's, and HTI-41 (398072) and HTI-68 (398073) are consecutive, so the notes of 1871 were
    probably not digitised with the others (an inference).
  - From the same collection, the gourde from 1872 (`HTG`) has four notes of 1875 to about 1932, added 2026-12-24 at the
    user's request. The other Haitian ones on bavarikon, of 1827 to about 1942, are free to use too.
  - For the somalo, the issuer's own book, _La Cassa per la circolazione monetaria della Somalia_ (1966;
    `cassa-somalia-1966`), has facsimile plates 8–15 (PDF pp. 87–94) of the notes of 1, 5 (two types), 10, 20 and 100
    somali and the coins of 1 somalo and 50, 10, 5 and 1 centesimi. D15 allows a picture without a free licence only
    where there is no free one, and the somalo has the British Museum's. **Decided by the user, 2026-12-24:** an
    exception; all but the 10 somali are used, as fair use.
  - Without result: the web at large, Europeana again (its Haitian note in the Nordic Museum, NM.0160652E:54, is a 1
    gourde of the law of 1827) and the Wikipedia articles on these currencies. museum-digital has nothing for "Haiti
    Gourde" or "Salomonen Geldschein", then stopped answering. Searched that evening: ikmk.net, the joint portal of the
    German and Austrian coin cabinets (Gambia, Somalia, Somaliland, Salomonen, Solomon, Haiti, Gourdes; only Haitian
    coins, those in Berlin and Vienna noted above). The Western Australian Museum's online collection, back up, opens on
    a postal collection, and no search of its money was found. The University of Queensland's Anthropology Museum has no
    "banknote", one "shilling" (not opened), and forbids reproducing its pictures. The Smithsonian's Gambian coins, MOTAT's and
    Commons's 4 shillings came up again; all are ruled out in this entry. Not searched: the Austrian National Bank's Geldmuseum
    (its site's certificate is wrong) and the Fiji Museum (no catalogue linked from its home page).
- **Searched again, 2026-12-25:**
  - **Found:** the Solomon Islands pound (`X-SBP`) has the Government's 5 shillings of 1926, from the _Solomon Islands
    Historical Encyclopaedia 1893–1978_ ([D00000114](https://www.solomonencyclopaedia.net/objects/D00000114.htm), "courtesy of
    Clive Moore"; CC BY-NC-ND 3.0 Australia, by the site's footer). Only a copy 150 pixels wide is online: the larger
    files give 404, and the Internet Archive has none. A larger one is asked for in [OUTREACH](OUTREACH.md) 26. Moore's
    open-access books _Tulagi_ (2019; the notes of 5s, 10s, £1 and £5, p. 95) and _Making Mala_ (2017) have no picture of one.
  - **Correction, the same day:** that picture appears to be copied from Numismondo, a collector's site; see "Collectors' sites" below. Its
    licence is not relied on.
  - **Found, not used:** the National Museum of American History (Smithsonian) now shows both sides of the Gambia Currency
    Board's [£1 of about 1965](https://americanhistory.si.edu/collections/object/nmah_986713) (NU.79.112) and of The
    Gambia's coins of 1966: 4 shillings (nmah_1941423, 1935363; proofs 1911148, 1911128), 2 shillings (1935369),
    1 shilling (1935371), 6 pence (1935373), 3 pence (1935377) and 1 penny (1935379). They are marked "Usage Conditions
    Apply", not CC0. The Smithsonian's [terms](https://www.si.edu/termsofuse) let such content "only be used for personal,
    educational, and other non-commercial uses consistent with the principles of fair use", with the source cited and
    linked. **Decided by the user the same day:** use them; see below.
    The museum has no Solomon Islands note, no Italian Somaliland lire, and no Haitian note of 1871.
  - KENOM still did not answer. The foundation's other 100 archived records were read one at a time through the Wayback Machine: none is Haitian, Gambian, Somalian or from the Solomon Islands (one, 331436, has no archived copy). That lead is finished.
  - Without result: the Danish National Museum (its Gambian items are ethnographic, and it has no Somalian coin; its Haitian coins were not
    opened, as the gourdes of 1871 are notes), eHive with the Solomon Islands National Museum's collection (shell money
    only, on the first pages), DigitalNZ, the DPLA, Calisphere (Solomon Islands only), Victorian Collections (Solomon Islands and
    Gambia), PatER of Emilia-Romagna (Somalia, first page), Alvin (Haiti only), the Wereldmuseum, National Museums Scotland (the
    six Gambian coins of 1966, without photographs) and Estonia's MuIS (one undated "2 gourdes"; Gambia).
  - Not settled: the Imperial War Museums' search returned no list. Not tried: unimus.no, esbirky.cz (502), Quai Branly, Teylers,
    the Swiss National Museum, the Pitt Rivers Museum and Cambridge's MAA.
- **Found, 2026-12-25 (later):**
  - The Gambian pound (`X-GMP`) has the Smithsonian's £1 and its six coins of 1966, both sides, under the Smithsonian's terms (the user's
    decision). They replace the £5 of Greek Wikipedia.
  - The Italian Somaliland lira (`X-SOL`) has its own 10 and 5 lire of 1925, both sides, from the Museo della Zecca di Roma's
    [case 14](https://www.museozecca.ipzs.it/esposizione/dettaglio.html?vetrina=14) (moneta 735 and 738). The Rome Mint struck them, and
    its [legal notes](https://www.museozecca.ipzs.it/notelegali.html) allow use "esclusivamente per uso scientifico e didattico, non
    finalizzato a scopo di lucro", which D15 covers. The case also has the somalo's coins of 1950 as proofs (moneta 743–752), clearer than the
    plates of the Cassa's book. **Decided by the user the same day:** five of them (743, 746, 748, 749 and 751) replace the coins' plates; the
    notes' plates stay.
  - The coins' decrees have no drawings: R.D. 18 June 1925, no. 1143 (Gazzetta Ufficiale 162, 15 July 1925, pp. 3074–3075) and R.D. 17 January
    1926, no. 268 (Gazzetta Ufficiale 48, 27 February 1926, pp. 903–904), which approves their type and describes both sides.
  - **No larger Solomon Islands five shillings.** The encyclopaedia's larger-file addresses all give 404, and the Internet Archive's listing of its files has only the 150-pixel copy; Moore's _Honiara_ (ANU Press;
    lists of plates and chapters 1–3) does not mention the notes; Bennett's _Wealth of the Solomons_ is closed on Fulcrum; _The
    Numismatist_ of 1917–1923 and 1925–1928 (Internet Archive text; four of the monthly files, March 1925, August 1926, and April and November 1928, were not there) has nothing on them.
    [OUTREACH](OUTREACH.md) 18, 21 and 26 remain.
  - **Nothing new for the gourde of 1870–72:** a web search gave only collectors' and dealers' sites. The Fitzwilliam's certificate is still for the wrong name.
    Cambridge's MAA has no Solomon Islands banknote; the search addresses tried for Quai Branly, the Swiss National Museum, unimus.no and
    the Pitt Rivers Museum gave no results page, so those stay unsearched.
- **Searched the web archives for the Solomon Islands note, 2026-12-25:** the full-size file was
  `objects/images/Curency_BsoP_15Shillings2_1_1926.jpg` (the link is in the Internet Archive's copy of the
  [currency page](https://web.archive.org/web/20160702131653/http://www.solomonencyclopaedia.net:80/biogs/E000084b.htm) of 2 July 2016). The live site gives 404
  for it and for the other full-size file tried. The Internet Archive has six of the site's full-size pictures, not this one. The National Library of
  Australia's PANDORA copied the site twice (`pan/148989`, 20141030-1403 and 20171030-0028): it has the note's page, its thumbnail
  and, in the second, its viewer page, but not the picture. The viewer writes the picture's address with a script, which is probably why crawlers missed it. Arquivo.pt has
  no full-size pictures. Common Crawl: five of its indexes, from 2013 to 2021, gave nothing. The Internet Archive's own copy of PANDORA gave 404 for the
  file; its listing kept going offline.
  - **Cleared by the user, 2026-12-25:** archive.today and the University of Queensland's eSpace have nothing.
  - **For the 1871 gourde:** the New York Public Library has no "haiti gourdes". The Banque de la République d'Haïti has a Musée numismatique,
    whose page shows no pictures ([OUTREACH](OUTREACH.md) 27). The Library of Congress was down (503).
- **Searched again, 2026-12-25 (evening), for the Solomon Islands note and the 1871 gourde; nothing usable:**
  - The British Museum has 42 Haitian banknotes; only one has 1871 as its date (1984,0605.1302, 20 gourdes, still without a photograph).
    It has no Solomon Islands banknote.
  - The American Numismatic Society: of 72 Solomon Islands records the only paper money listed is a modern note; its two Haitian Treasury notes are of
    1827 and 1868.
  - Manioc's public-domain "Une gourde" (PAP110770290i1, from the _Manuel d'histoire d'Haïti_, p. 280) is of the law of 16 April
    1827: the earlier gourde (`X-HTA`).
  - Chile's Surdoc has two Haitian notes, both with François Duvalier. The Australian War Memorial has only Japanese occupation notes for "British
    Oceania". No result: the National Museum of Australia, Trove's images, Quai Branly, and DigitalNZ (news items only). The Swiss National Museum's nine for
    "haiti" are photographs or slides.
  - Not searched: the Library of Congress (down, or not answering), unimus.no and Teylers (no working search address found), Commons (its search was too busy;
    searched on 2026-12-21).
  - What is left is the requests: [OUTREACH](OUTREACH.md) 18, 21, 26 and 28 for the note; 19, 21, 27 and 28 for the gourde.
- **Collectors' sites, 2026-12-25 (asked by the user):** none lets its pictures be reused without asking.
  - **Numismondo** (http://www.numismondo.net/) shows the 5 shillings of 1921 and 1926 and the 10 and 20 gourdes of 1871. It calls itself "a free,
    non-commercial, no-signup website", but its British Solomon Islands page has a right-click message, "Site Copyright [the owner], Request Permission",
    and Haiti's ends "Please email us for permission"; its 2006 home page (Wayback Machine) said "All Rights Reserved". Collectors sent in the images.
  - **The app's 5 shillings of 1926 appears to come from it:** the same serial number (A/1 04707) and corner stain, and the file names
    `BsoP.15Shillings2.1.1926.jpg` there and `Curency_BsoP_15Shillings2_1_1926.jpg` at the encyclopaedia. The user kept it for now, as fair use, a one-off
    exception like the Gambian £5 of 2026-12-18. The free Australian penny is the icon.
  - **Numista's** [terms](https://en.numista.com/conditions.php) (16 December 2026, section 12) forbid reproduction "without the prior express authorisation of
    NUMISTA". It credits the 5 shillings to Heritage Auctions, the 10 shillings and £1 to Stacks Bowers, and the 10 gourdes of 1871 to
    Bank Note Museum (banknote.ws), which states no terms.
  - The International Bank Note Society is a non-profit, but "All rights reserved unless otherwise stated".
- **Searched again, 2026-12-25 (night), nothing usable for either note:**
  - Harvard's Baker Library has one Haitian note, [2 gourdes of 1827](https://id.lib.harvard.edu/ead/c/bak01758c01872/catalog), with no digital copy, and no Solomon Islands note.
  - Yale (LUX) has about 30 gourde records, none matching 1871, and only the Solomon Islands' 2 dollars of 1977 and 1986.
  - The Library of Congress's prints and photographs catalogue: nothing for "haiti gourdes" or "solomon islands currency". Its main search gave nothing relevant for Haiti.
  - The Science Museum Group: no Haitian or Solomon Islands note in the first results. Nothing from the Wellcome Collection.
  - The Digital Library of the Caribbean finds newspapers and books, not notes, in its first results (3,522 for "gourdes 1871", not read through).
  - Not searched: Commons (still limiting requests), Otago Museum (a browser check) and the National Museum of Denmark (no answer).
- **Still open:** the Azorean real's 1700s, and the other
  centuries above. Searched without result on 2026-12-17: KENOM (a few terms each) for the Haitian, Majorcan, Catalan and
  Viennese gaps. MOTAT's Gambian coins of 1966 are all rights reserved, and Canterbury Museum's somalo has unknown
  rights (both through DigitalNZ).
- **2026-12-18:** the dobra of 2018 has its 200 dobras note (the central bank's poster), and the new Azorean real
  (`X-PTI`) a note of 1905 and coins of the 1800s, but nothing from the 1700s. Leads: the Cory Library's scans of
  [Cape notes of 1808–1824](http://hdl.handle.net/10962/22000), which need a licence from it; the Fitzwilliam's Cape
  note of 1819 (object 136313) and Azorean 10 réis of 1795 (object 264570), whose site couldn't be read; the Banco
  Central de Cuba's [1 peso of 2006](https://www.bc.gob.cu/billetes/cup), whose terms forbid copying without
  authorisation. The Gambian central bank's history page has no pictures of the coins or notes of 1964–1971.
- **Found on 2026-12-18:** the Bahamian pound's 1800s (the Bank of Nassau's 5 shillings, at the American Numismatic
  Society), and the Bahamas' own penny of 1806 (`X-BSC`, Museums Victoria 82759).
- **Also found on 2026-12-18:** the Majorcan 1600s and 1700s, the Catalan 1500s, the Milanese 1200s and the Viennese
  1400s, from the BnF's coins on Commons (search its French titles, `intitle:"Monnaie"`) and the Kunsthistorisches Museum
  through Europeana. Neither they nor Europeana have anything for the Gambian pound, the somalo, the Cape rix-dollar, the
  gourde of 1870–1872, the Afghan rupee's coins or the Azores' 1700s; the Chinese ingots there are dated 1893 and
  1894, or only to the 1800s. Gallica itself, the Science Museum and Yale refuse automated requests.
  Also without result that day: the Netherlands' heritage portal (data.collectienederland.nl; De Nederlandsche
  Bank's collection there is in copyright), and open-access articles. One of those, Gardner's "A tale of paper and
  gold" (2021, CC BY-NC-ND), shows a Cape note of the late 1820s, but in sterling. The Internet Archive's "Banknotes
  of The Gambia" has the £1 and 10 shillings, with no licence.
  Later the same day, also without result: Sweden's K-samsök (its Haitian notes name Geffrard, so they are the older
  gourde's; one was added there); the Central Bank of The Gambia's currency history (text only; it dates the Currency
  Board's notes to October 1964 and its coins to 21 November 1966). Greek Wikipedia's non-free £5 of The Gambia comes
  from banknote.ws, a collector's site. Finna and Auckland Museum refuse automated requests. The trust territory's
  Bollettino Ufficiale (Roma Tre's ArcAdiA, <https://arcadia.sba.uniroma3.it/handle/2307/6294>, supplement 1 to no. 2,
  18 May 1950; and 2307/6384, 22 July 1950) describes the somalo's coins and notes in words, without pictures. Its
  ordinances 14, 15 and 17 of 16 May 1950 (the gold parity, the designs, and the exchange against the East African
  shilling and the lira) are a lead for that currency's rates. Il Corriere della Somalia of 15–27 May 1950 printed no
  picture of the money.
- **Found, 2026-12-18:** the Gambian pound has the Currency Board's £5, as fair use, from Greek Wikipedia. The copy
  comes from banknote.ws, so it is a one-off exception the user allowed "for now". Replaced on 2026-12-25 by the Smithsonian's photographs.
- **Searched again, 2026-12-18 (evening), without result:** the user declined using the Cory Library's scans without its
  licence. The South African Reserve Bank's history page pictures only modern rand, and its older page on the notes of
  1782–1920 (Wayback Machine, 12 April 2011) is text. The Banca d'Italia's Quaderno dell'Archivio storico 3 (2017), on the
  branches and the somalo's issuing Cassa, has no pictures of the notes. For the gourde of 1870–1872, a dealers' listing
  gives the notes of 1871 as Pick 64 (10 gourdes) and 65 (20 gourdes), unverified; KENOM's 25 gourdes is Pick 7, an
  older type, the Smithsonian's Haitian notes have no pictures, and Commons's other Haitian notes come from Numista.
- **Found, 2026-12-18:** the Cape rix-dollar has the notes of 1822 and 1814 from the plate in Cory's _The Rise of South
  Africa_, vol. 1 (1910), out of copyright. They are the notes the Cory Library scanned; its scans were not used.
- **Decided by the user, 2026-12-18:** MOTAT's Gambian coins and Canterbury Museum's somalo aren't used as fair use,
  and the Cuban 1 peso of 2006 is left out. Searched again that day for the Gambian pound and the somalo, without
  result: Commons, the Wikipedias' own files, the American Numismatic Society, KENOM, Openverse, Te Papa and the
  Smithsonian (four Gambian records, CC0, but no pictures). Commons's somalo coins come from uCoin and its
  10 somali note from Ron Wise's site; Flickr's are enamelled pendants from a coin shop. Museums Victoria's
  Gambian [8 shillings of 1970](https://collections.museumsvictoria.com.au/items/83101) is all rights reserved (the
  user read its page), so it isn't used either. Not searched: the British Museum's collection, behind a bot check.
- **Question:** a freely licensed (or public-domain) photograph of each, with its source, licence, and the year or
  reign it shows. Under decision D15 (docs/spec.md), a picture of a design under copyright may come from a
  Wikipedia's non-free copy or the issuer's own site, but never from a dealer's or collector's site.
- **Acceptance:** S1, S4; each file's licence and source page quoted; the date it is shown at, with its evidence.

**2026-12-24, pictures pass.** 26 currencies that had no picture of their money have one; the sources, stand-ins and rejected
files are in [scripts/pictures/README.md](../../scripts/pictures/README.md). They are X-AOZ, X-ARE, X-CHZ, X-CNQ, X-DEN, X-ETS,
X-ISV, X-ITB, X-ITF, X-JPS, X-LBN, X-LRL, X-MAM, X-MBV, X-MDT, X-MNZ, X-NGM, X-RSM, X-RUP, X-RUV, X-UAN, X-VAT, X-VNH, X-VNO, X-XGH
and X-XIK.

**2026-12-25, the British Museum's collection:** searched through a browser, it gave pictures of seven currencies, all CC BY-NC-SA 4.0: the North
Russian rouble (`X-RUN`), the Salvadoran real (`X-SVR`), the Colombian paper peso (`X-COB`), the Azorean real of 1829 (`X-PTI`), a silver ingot of the
1600s (`X-CNL`), silver that passed by weight about 2250 BCE (`X-XBS`) and a paisa of 1913–14 (`X-AFR`, with a Kabul rupee from Commons).
Records, licences and rejected files are in [scripts/pictures/README.md](../../scripts/pictures/README.md).

**2026-12-25, circulating currencies without a picture:** eight of the ten left have one: `X-CDK`, `X-MDK`, `X-MDR`, `X-SOH`, `X-INS` and `X-YUL` their
own money, as has `X-INJ` since a second search that day; `X-ITC` has a stand-in that says so. Sources and rejected files are in [scripts/pictures/README.md](../../scripts/pictures/README.md).

**Exactly what is still missing:**

- **No free picture:** the Ruanda-Urundi franc (`X-XRU`; Commons's note is used as fair use since 2026-12-28, by the user's exception). Commons's only one, the
  [100 francs of 1960](https://commons.wikimedia.org/wiki/File:RwandaBurundiP5-100Francs-600915-donatedth_f.jpg), comes from a collector's site and is marked with
  the National Bank of Belgium's notice, though the Banque d'Émission du Rwanda et du Burundi issued it. Flickr, Openverse, Europeana, the British Museum and the
  Smithsonian have no photograph of its notes or 1 franc coin. The American Numismatic Society
  holds both (1992.117.9592–9598, 1961.82.1 and 1961.182.4) but has not photographed them; it could be asked. The collector's terms refuse any use of scans donated to him, as this one is, so it is not used.
- **No coin exists:** the duchy of Modena struck no lira (`X-ITC`; Crespellani 1884, pp. 175–177), so its picture is of the Kingdom of Italy's, whose system it kept.
- **A freer picture wanted:** the Transvaal pound of 1865–73 (`X-ZAT`). The British Museum has photographed its
  [£1 of 1866](https://www.britishmuseum.org/collection/object/C_CIB-17435) (CIB.17435, assets 778095001 and 959598001), but both images are "not
  available for download". The credit, "Reproduced by permission of the artist", looks like a mistake for a note of 1866, so the museum may free them if asked. A collector's
  photograph of the [£1 of 1872](http://www.tokencoins.com/zar01.htm) is shown under his terms, for "non-profit purposes", as the user decided on 2026-12-25.
- **A better picture wanted:** a larger Solomon Islands note (`X-SBP`) and a free photograph to replace the gourde of 1870–72's
  book scans; an original note of Mongolia's loan of 1921 (`X-MNZ`), its icon being a reprint; a real tobacco note of Maryland's (`X-MDT`; Virginia
  has one since 2026-12-28, below).
- **A century missing:** none of the listed ones since 2026-12-25 (next entry).

- **Found, 2026-12-25** (files, sources and licences in [scripts/pictures/README.md](../../scripts/pictures/README.md)): the Azorean real's 1700s (ANS, 20 and 10 réis
  of 1795); a Qing tax ingot of 1798 (National Museum of History, Taipei); the shekel before 2300 BCE (Urukagina's cone, whose text has taxes in silver); the mithqal's silver
  (ANS); Icelandic vaðmál (National Museum of Iceland, in a CC BY article); and for Maryland's tobacco, a map's title scene of 1775.
- **Decided 2026-12-28** (the bond only, under its terms; see below): Colonial Williamsburg has a Virginia
  [tobacco note of 1,000 lb](https://emuseum.colonialwilliamsburg.org/objects/45040/tobacco-note-1000-lbs-virginia), 25 July 1780 (1994-210,926), a debt to a soldier in "nett
  inspected tobacco", and a [Maryland tobacco bond](https://emuseum.colonialwilliamsburg.org/objects/107443/1744-maryland-tobacco-bond), 19 December 1744 (2020-1). Both are photographed.
  It [licenses images for a fee](https://research.colonialwilliamsburg.org/library/visit/visual-resources/licensing/), non-profits included ([OUTREACH](OUTREACH.md) 30).
  The user asked for alternatives on 2026-12-25; the laws' own wording is shown instead (next entry).
- **Found in a further search, 2026-12-25** (commit `R-086: …`; details in [scripts/pictures/README.md](../../scripts/pictures/README.md)):
  - **Tobacco notes:** the form of the receipt in Virginia's act of 1764, as printed in 1769, and Maryland's act of 1763 on paying dues in inspectors' notes, as printed in 1765.
  - **Mongolian dollar:** the Bank of Mongolia's pictures of the notes printed in 1921 and never issued ("Danzan dollars"); 50 cents and 3 dollars were added then, and 1, 5, 10 and 25 dollars on 2026-12-28.
- **Searched in that further search, without result:**
  - **Ruanda-Urundi franc:** the British Museum has a [1 franc of 1961](https://www.britishmuseum.org/collection/object/C_1993-1101-94) (1993,1101.94) with no photograph
    ([OUTREACH](OUTREACH.md) 31), and no notes of the Banque d'Émission. The sites of the two banks that followed it (Rwanda's and Burundi's) show no old money. The Smithsonian's coins of Burundi
    begin in 1965. Europeana, museum-digital, Commons and the Wereldmuseum have none; the National Bank of Belgium's museum puts only Belgian money online. The AfricaMuseum's site search is closed to visitors ("Access denied").
  - **Tobacco notes:** the Smithsonian and the Library of Virginia's blog have none. The University of Central Florida shows a transfer note of 1777, but it is
    Colonial Williamsburg's. Tatham's _Essay_ on tobacco (1800), pp. 78–81, describes the note without picturing it. Not finished: the Library of Congress (its site was down) and DPLA
    (a check for robots after one search, which found none).
  - **Mongolia's loan notes of 1921:** Commons has other scans, one from a collector's site and one, a "Danzan dollar", claimed as its uploader's own. The Russian state catalogue of museums did not load.
- **2026-12-28** (commit `R-086: …`): the user had the 1, 5, 10 and 25 dollars of Mongolia added, with a note on the swastika (_khas_) at their centre; its best source is
  [Pop](https://ebook.ek.szte.hu/index.php/btk-magyarnyelviirodalmi-intezet/catalog/download/143/445/1146?inline=1), p. 102, on these very notes.
- **Found, 2026-12-28, by tracing Colonial Williamsburg's two pictures** (commit `R-086: …`): its Virginia note is a printed form, so other copies exist. No. 1221, from
  Eric P. Newman's collection, is pictured in _Studies on Money in Early America_ (American Numismatic Society, 1976), p. 95, which
  [HathiTrust](https://hdl.handle.net/2027/mdp.39015005336733) gives as CC BY-NC-SA 4.0. It is now in `X-VAT`'s gallery.
  - **Other uses of Williamsburg's pictures:** the note is in [Encyclopedia Virginia](https://encyclopediavirginia.org/2885-8fc89446fff8636/) and
    [Our American Revolution](https://www.ouramericanrevolution.org/index.cfm/object/view/ob0006), both credited to Williamsburg. An image search found no other use of the bond.
  - **A warehouse note, found the same day:** [a letter of 4 March 1985 in Newman's papers](https://archive.org/details/williamsonraymond1963to1997epncorr) says the Library of Virginia has
    seven printed warehouse notes of 1795–99 and nine more of the 1780 notes. One of each is pictured in [_The Colonial Newsletter_ 72](https://archive.org/details/CNLno072) (1986), pp. 942–943.
    The note of 8 August 1795 is now in `X-VAT`'s gallery: it is a state record, which the [library's policy](https://www.lva.virginia.gov/use/policies/photography) puts in the public domain.
  - **Maryland's notes, held but not pictured online** ([OUTREACH](OUTREACH.md) 32): the State Archives has [tobacco certificates nos. 10 and 11](https://speccol.msa.maryland.gov/pages/speccol/unit.aspx?speccol=13&serno=1&item=2&subitem=-1)
    of 5 August 1780, issued under the Act to procure a loan (MSA SC 13-1-2), and a [promissory note for 1,000 lb of tobacco](https://speccol.msa.maryland.gov/pages/speccol/unit.aspx?speccol=1515&serno=1&item=1&subitem=-1) of 17 April 1747
    (MSA SC 1515-1-1). The letter's "D418 (Brooks Papers)" is its Brooke Collection (MSA SC 418): none of the 973 entries is a tobacco note, the nearest being a "Certificate of 'Inspection'" of 1745 (418-1-68).
    All 581 of its special collections' items that mention tobacco were read by their descriptions.
- **Auction records searched, 2026-12-28**, at the user's request, for leads only (D15 bars dealers' and auction houses' photographs).
  - **Access:** eBay's robots.txt forbids automated access without its permission. NumisBids, CoinArchives, WorthPoint, iCollector and Stack's Bowers name Claude's crawler in theirs.
    Noonans and Heritage refused a script, and Biddr asked it to slow down. None of these was opened further; what is known of their lots comes from web search results.
    Noble and London Coins allow reading, but their searches gave nothing of use to a script. Spink's [website terms](https://storage.spink.com/source/terms-and-conditions/T_and_C_Website_English.pdf)
    allow one copy for personal use only.
  - **APIs:** eBay's Browse API covers items on sale now, not past sales. Its Marketplace Insights API covers about 90 days of sales, for partners eBay approves; using the Browse API in production needs eBay's approval and a contract too. eBay's
    [licence](https://developer.ebay.com/join/api-license-agreement) requires a listing's content to be deleted once the listing is no longer public, so its photographs could not be kept. No public API was found for Heritage, LiveAuctioneers,
    Delcampe, acsearch, Sixbid or NumisBids. Numista has one, which the project uses. The eBay terms were read in search extracts, not in full.
  - **Seen at auction:** Ruanda-Urundi's notes of 1960, often as specimens ([Spink 14008, lot 1447](https://spink.com/lot/14008001447), 100 francs); Haiti's 10 and 20 gourdes of 22 July 1871
    (Heritage 61180, lots 99098 and 99099); the Solomon Islands' 10 shillings of 2 January 1926, no. A/1 04001 (Spink, [reported in 2016](https://www.solomontimes.com/news/british-solomon-islands-10-shillings-worth-thousands/8519)),
    and 5 shillings, no. A/1 05483 (Noble 121, 2019); a Transvaal £1 of 25 January 1872, no. 5279 (Noonans). No sale was found of a Maryland tobacco note or of Mongolia's loan notes of 1921.
  - **Numista:** its API gives each photograph's licence. For the notes above, none has an open one. The north-eastern yuan's [100 yuan](https://en.numista.com/214349) is CC BY-SA.
- **Free photographs found the same day and added** (commit `R-086: …`; details in [scripts/pictures/README.md](../../scripts/pictures/README.md)), for currencies catalogued since with no picture: `X-XNB`, `X-XSH`, `X-XKH`,
  `X-XCO`, `X-XYP`, `X-KPL`, `X-XMK`, `X-NVD`, `X-XYU` and `X-YEM`.
  - **Found later that day:** `X-MUL` (Musée Carnavalet, CC0), `X-XMD` (American Numismatic Society) and `X-CNE` (National Museum of History, Taipei, CC BY 3.0 TW): see
    [the pictures README](../../scripts/pictures/README.md#the-last-currencies-without-a-picture-2026-12-28).
  - **Only the Ruanda-Urundi franc (`X-XRU`) then still had no picture.** Searched on 2026-12-28: the American Numismatic Society, the Smithsonian, the British Museum (in a browser), Openverse, French Wikipedia, and Numista's API, whose
    pictures are dealers' or carry no licence. The National Bank of Rwanda's site refuses scripts and the Bank of the Republic of Burundi's was not reachable. One candidate: Commons's 100 francs of 15 September 1960
    (`RwandaBurundiP5-100Francs-600915-donatedth f.jpg`), a collector's site's scan of an image donated to it. The user decided the same day to use it as fair use, an exception to D15; a museum's photograph is still wanted to replace it.
  - **The goods and livestock** (`X-UGC`, `X-SNG`, `X-XBD`, `X-XGZ`, `X-XDF`, `X-XBR`, `X-XKS`, `X-XSK`, cattle, horses, sheep and rice) have pictures since 2026-12-28, some of them stand-ins:
    see [the pictures README](../../scripts/pictures/README.md#goods-and-livestock-2026-12-28). Still wanted: a ganza, Darfur's cloth and Aksum's brass themselves (nearer stand-ins for the first two were added later that day:
    a piece of Burmese lump lead money and Sennar's dammur). Darfur's cloth has since been found at the Musée du quai Branly, whose photographs need permission ([OUTREACH](OUTREACH.md) 35); one is used as fair use meanwhile, by the user's exception. Searched later that day without finding
    them: the museums above, the V&A, Cleveland, Wellcome, the Library of Congress, _The Indian Antiquary_ for 1897, El-Tounsy's _Voyage au Darfour_ (1845), Masaki's article on guinée cloth (2021, CC BY; its figures are charts and
    maps) and _Archaeology at Aksum, 1993–7_ (its text describes copper strips, but no pieces of brass money were found in it).
  - **A lead for Aksum's brass, 2026-12-29 (the user chose not to add it then; the plaque was added 2027-01-02):** brass from Aksum does survive. Phillipson, _Archaeology at Aksum, Ethiopia, 1993–7_, vol. 2, pp. 497–498 (Feuerbach's analysis): the inlaid
    plaque B/226 has a frame of copper "with c. 15% zinc, indicating brass"; the inscribed rondel B/3a3, a "cover" and a "trough" had under 4% zinc and no tin in their corrosion, "suggesting that their original composition may have
    been brass". All are from the Tomb of the Brick Arches, late 4th century, so later than `X-XBR` (1–269), and none is known to be money. The dig's photographs are at the
    [Archaeology Data Service](https://archaeologydataservice.ac.uk/archives/view/1004223/) (CC BY 4.0; open it in a browser, as it refuses scripts): `bieaaks016273.jpg` (B/226) and `bieaaks016009.jpg` (the rondel), both captioned "bronze", seen
    only as thumbnails. Strips and bars from the same block of scrap (B/3) are there too; no analysis of them was found. The British Museum has a brass bracelet (EA71653) and a "brass (?)" ear-ring (EA71651) from Aksum, without pictures. The
    report itself is "All rights reserved" on OAPEN.
  - **A lead not followed:** the same letter says _Two Centuries of American Banking_ (Clain-Stefanelli, 1975), p. 14, pictures a Virginia receipt of 1743 for 561 pounds of
    tobacco. The scans on the Internet Archive couldn't be read (errors 500 and 403).
  - **Williamsburg's terms:** its [terms of use](https://www.colonialwilliamsburg.org/terms/) let a personal website show its pictures if the site has no advertisements, sponsors,
    fees or sales, doesn't alter them, and credits it. They also forbid automated access, so don't search or download from its sites by script. The user decided on 2026-12-28 to use the Maryland bond under these terms, and saved the picture by hand. It is in `X-MDT`'s gallery.
  - **No Maryland note:** the American Numismatic Society's open digital library has none. Mossman's _Money of the American Colonies and Confederation_ shows
    Virginia's £5 of 1771, a counterfeit, issued to pay for tobacco lost in floods.
- **Searched again for a tobacco note, 2026-12-28, without result:**
  - **Colonial Williamsburg:** its online collection has only the two pieces above; "tobacco warehouse", "transfer", "inspectors", "receipt" and "bond" find no other. The transfer note of 1777 is not in it.
  - **None found:** Virginia Museum of History & Culture (its museum catalogue; the first two of three pages of its library catalogue), the University of Virginia's
    images, Duke, the John Carter Brown Library and Openverse; the websites of the Massachusetts Historical Society and the Maryland Center for History and Culture gave nothing relevant.
  - **US National Archives:** 77 records online for "tobacco note". The only close one, the pension file of Edward Greenelsh of Virginia
    ([S. 5,209](https://catalog.archives.gov/id/54724439)), has the words in a written statement (image 3; image 4 not read), not a note.
  - **Old books:** 12 volumes of the _Journals of the House of Burgesses_, Bruce's _Economic History of Virginia_, Jacobstein, White and _Commercial Paper and Bills of Exchange of the World_: their text mentions
    no picture of one. HathiTrust has 321 more books that match, not opened.
  - **Not finished:** the Library of Congress, whose servers were overloaded. One search worked and gave only the papers of Washington, Madison and others, not opened.
- **Searched in the same pass, without result:**
  - **Ruanda-Urundi franc:** the ANS has the Banque d'Émission's notes (5 francs 1992.117.9592 to 9594; 10 francs 1992.117.9595, 9596 and 1987.88.285; 20 francs 1992.117.9597 and
    1987.88.286; 100 francs 1992.117.9598) and 1 franc coins (1961.82.1, 1961.182.4), none photographed: [OUTREACH](OUTREACH.md) 29. Bavarikon has none.
  - **Mongolian note of 1921:** the ANS and bavarikon have none; the web shows only dealers' and collectors' pictures.
  - **Tobacco notes:** the ANS, New York Public Library and Commons have none. William & Mary has a warehouse receipt of 12 December 1777 (SC 00260), with no picture
    online; its permission is needed to reproduce it. Herndon's _Tobacco in Colonial Virginia_ (Project Gutenberg 27117) has only drawings of warehouses and casks.
  - **Refused or blocked, left alone:** the Azorean museums' catalogue (150 réis of 1794, MG13440) and the Louvre's (bot checks), the Penn Museum (403) and
    the National Palace Museum, Taipei (403).

- **Searched without result, 2026-12-25:** Iceland's Sarpur has the National Museum's excavated vaðmál (2002-71-120, from Bjarneyjar), but its
  [terms](https://sarpur.is/is/terms) allow private and educational use only, and forbid other republication. DigitaltMuseum and Te Papa have nothing for
  the Transvaal, Icelandic cloth or the Azores; Te Papa's one old Moroccan coin (101891) has no date. The British Museum's Moroccan coins with
  photographs are ancient, Saadian or a copper of 1871. Finna's site has a bot check, and Openverse was over its limit.
- **Searched again for the Transvaal pound, 2026-12-25** (commit `R-086: …`): no free picture found.
  - **Wikimedia Commons:** its categories for banknotes and money of the South African Republic hold only the notes of 1900 and coins. One file from Griqualand East (1868) comes from a collector's site, and is another state's.
  - **Smithsonian** (open access, CC0): 57 records for "South African Republic" and "pond", none before 1874. Its search then limited requests, so "Transvaal" was not tried. Gardner's article on its South African money ([2021](https://eprints.lse.ac.uk/110367/1/Gardner_a_tale_of_paper_and_gold_published.pdf),
    CC BY-NC-ND 4.0) shows no Transvaal note of these years.
  - **Internet Archive:** no book on Transvaal money by its title; the rest are dealers' sale catalogues, which aren't used.
  - **By web search only:** the Giesecke+Devrient collection (bavarikon and the Deutsche Digitale Bibliothek), the Rijksmuseum, Teylers, the University of Pretoria and Museum Africa gave no such note. Every picture found is a dealer's, a collector's or an auction's.
  - **The other gaps** were searched later the same day (above).
- **What would unblock it:** letters: to the British Museum, to free its two images of the Transvaal £1 ([OUTREACH](OUTREACH.md) 19); to the ANS, to photograph
  its Ruanda-Urundi notes (29); and to the British Museum again, to photograph its 1 franc of 1961 (31).

**Dropped:** the Cuban peso's 2000s (the user left out the 2006 note), and pictures of coins or notes for the units of account that had none: `X-COA`,
`X-TRR`, `X-BRU`, `ECV`, `XDR`, `CLF`, `COU`, `MXV`, `UYI` and `UYW` (`X-XWA` did have notes; see the next entry). Searched again without result for the old gaps: Commons, Europeana and
the Berlin Münzkabinett. The Azores' law of 1795 on their coins is at the Bavarian State Library
(bsb10636062), a document marked for non-commercial use, not used.

**2026-12-25, the units of account.** All 11 now have a picture (`CLF` and `ECV` were added later the same day). Files, sources and licences are in
[scripts/pictures/README.md](../../scripts/pictures/README.md).

- **`X-XWA` had notes.** Banks issued them in Barbados in this dollar: the Colonial Bank's $5 of 1 December 1902, and the Royal Bank of Canada's $20 of
  3 January 1938, "Twenty Barbados dollars the equivalent of £4-3-4", which is 4s 2d each. Both are on Commons. The second's file name says "Trinidad,
  1920"; the note itself says Bridgetown, Barbados.
- **No coin or note was found for the other ten.** Nine are shown by the law or official table that made or valued them: `CLF`, `ECV`, `X-COA`, `COU`, `X-BRU`,
  `MXV`, `UYI`, `UYW` and `X-TRR`. `XDR` has the United States' Special Drawing Rights Act of 1968. Each caption says it is not money.
- **`CLF`, its licence:** the central bank's monthly notice of the UF's values, from the Diario Oficial of 9 September 2026. Ley 17.336 has no words on official texts, and its
  article 88 gives the State the copyright in its officials' work. But the bill did exclude "cualquier documento público del Estado, tales como decretos, reglamentos,
  resoluciones" once published (article 45; p. 163). The Senate's committee struck that out as unnecessary: "por innecesario"; such documents, "cuanto puestos en conocimiento público, pueden ser
  libremente utilizados por cualquiera" ([Historia de la Ley 17.336](https://www.leychile.cl/Navegar/scripts/obtienearchivo?id=recursoslegales%2F10221.3%2F37422%2F1%2FHL17336.pdf), p. 211). Commons's
  page on Chile reads it the same way. So the ground is the lawmakers' stated intent, not an article of the law; no ruling was looked for.
- **`ECV`:** articles 12 and 13 of Ley 2000-4 (Registro Oficial, supplement 34, 13 March 2000), in the finance ministry's later copy (`trole.pdf`, p. 7), without its letterhead. Article 12: "cada unidad de
  valor constante y cada salario mínimo vital general tienen un valor fijo e invariable equivalente a, respectivamente, dos coma seis dos ocho nueve y cuatro dólares". Official texts are not protected: Código
  Ingenios, article 107, "No son objeto de protección las disposiciones legales y reglamentarias". No scan of the gazette's own page was found, nor of supplement 199 of 28 May 1993, the law that made the unit. It is in the gallery only: its letters, UVC, stay as its badge.
  - **Its rates, checked (derived, no change):** the law's 2.6289 dollars at 25,000 sucres is 65,722 sucres. Our formula, as used for the rates, gives 65,741 on 11 January 2000, the day to which the law's article 7 brings such debts
    up to date: 0.03% apart. A study of two credit unions has 24,657 sucres "as of January 1997" ([1999](https://www.findevgateway.org/sites/default/files/publications/files/mfg-en-case-study-case-studies-in-microfinance-ecuador-oscus-ambato-and-progreso-quito-credit-unions-1999.pdf), PDF p. 2);
    the formula gives 22,329 to 22,609 that month, and reaches the study's figure on 23 March. The study also says "early 1997", so its date may be loose.
- **Not found for any of the ten:** a bond, passbook, stamp or advertisement under an open licence (Openverse, Commons and the web). Commons limited requests that
  day, so its categories were not read, and its search for "unidades indexadas" and the UVR got no answer.
- **Thin galleries, 2027-01-01** (the user: "fill in more images and improve coverage"). 228 currencies had one picture of their own, flags aside. Added: 103 coins and notes from the American Numismatic Society for 59 of
  them, and 55 pictures from Commons for 21, most with their other sides; details and what was left out are in the [pictures README](../../scripts/pictures/README.md#more-pictures-for-the-thinnest-galleries-2027-01-01).
  - **Searched, and nothing usable:** the Smithsonian's open data has no image files for the American History museum's coins. Openverse and Commons's search refused or limited requests that day.
  - **Still to read, one category at a time and slowly** (Commons answers 429 after a few): the renminbi of 1948–1955 ("First series of the renminbi" is empty or named otherwise), the Central Reserve Bank of China's notes by year, Transnistria's by value, Laos's by value, and Trinidad and Tobago's. Hungary's 2, 10, 50, 100 and 500 korona are there too, as the same owner's scans, and not used. Israel, Zambia, Malawi, Mozambique, Mali, Geneva, Lübeck, Bremen and British Honduras were read.
  - **Wanted from an owner's own scan or a museum:** X-CNJ, X-TWL, X-PLM, YUM and X-YUK, whose Commons files mostly come from dealers and auction sites.
- **The phoenix, stand-ins and single pictures, 2027-01-02** (the user: "Start with standins, then poor sources, then one picture"). The Greek phoenix has a clear silver coin; 30 of the American Numismatic Society's pieces went to 18 currencies,
  with a few from Commons and Flickr; four poorly sourced pictures were taken out. Real objects replace two stand-ins (X-IRO, X-XBR); the Muisca cloth found for X-COT is from a burial, so the cotton stays. Korea's sealed cloth doesn't survive.
  **For the user:** 227 Commons files in use, on 89 pages, come from sources the picture rules exclude. 13 of the 15 currencies with nothing else now have a free picture too (all but `GEK` and `X-DZF`), and the excluded files were removed from 12 of them (the user, 2027-01-02); `X-CNT` keeps its notes. The rest wait for the user's decision. Details in the [pictures README](../../scripts/pictures/README.md#the-phoenix-stand-ins-and-single-pictures-2027-01-02).
- **The ten currencies without a picture, 2027-01-02:** all have one: coins of the American Numismatic Society for `X-IDC`, `X-IDS`, `X-KHM`, `X-KHT` and `X-XEK`; a stand-in for `X-PHK`; the prison service’s own picture of the packs for `X-GBV`, as fair use; packs of 1969 for `X-USG`; Forever stamps for `X-USP`, and two photographs of stamps seized in a North Carolina prison; a pouch for `X-USR`; a prison shop list for both. **Still wanted:** a kangan and a dirham of Kashgar or Yarkand after 1046. Details in the [pictures README](../../scripts/pictures/README.md#the-ten-currencies-without-a-picture-2027-01-02).

<a id="r-087"></a>

### R-087 · Egyptian wages in deben, New Kingdom, from an open scholarly source

P3 · Suited to: Codex or Deep Research · Origin: the deben's integration, 2026-12-14 ([m0-data-sources](m0-data-sources.md), "The deben, `X-EGB`")

- **Gap:** the New Kingdom copper deben (`X-EGB`, 1550–1070 BCE) converts to days of work only through silver and
  Babylonia's wages. Egypt's own evidence is Deir el-Medina: Eyre (British Academy, p. 54 n. 114) gives Janssen's
  "valuation of 2 deben of copper per khar of either grain" as the notional standard, and popular sites give a
  workman's month as 4 khar of emmer and 1½ of barley (about 11 deben), but no open scholarly text read so far
  states that ration. Morfini's Leiden thesis (2019) translates journal entries with varying rations ("8 men, each
  one 4 sacks"; "22 men, each one 1 sack"). Janssen's _Commodity Prices from the Ramessid Period_ (1975) and Černý's
  _Prices and Wages in Egypt in the Ramesside Period_ (1954) are not open. Janssen (via Wood 2017) puts the support
  staff (smdt) at ¾ to 1 khar a month.
- **Question:** an open, citable statement of a New Kingdom worker's monthly pay in khar or deben (the tomb-builders,
  flagged as skilled, or better, unskilled support staff), with its date; and whether 2 deben a khar holds for it.
- **Acceptance:** S1, S4; each figure quoted with its page.

- **Done 2026-12-24 by Claude Code** (commit `R-047, …`). Vymazalová (_UCLA Encyclopedia of Egyptology_ 2016, p. 7, free): 4
  sacks of emmer and 1½ of barley a month, at 2 deben a sack 11 deben, 2.73 days a deben (derived), E, 1550–1070 BCE. The
  men were skilled; no open scholarly source was found for support staff beyond a student essay, which isn't used. The 2 deben is a notional
  standard over the whole period. The point serves the deben alone (`ownHub`).

<a id="r-088"></a>

### R-088 · Wheat's remaining gaps: 675–793, 1071–1160, 1209–1235, 394 BCE – 1 CE

P3 · Suited to: Codex · Origin: the wheat pass of 2026-12-14 ([m0-data-sources](m0-data-sources.md), "Wheat: filling 1236–1259, 1161–1227, 1–24 CE and the New Kingdom")

- **Done 2026-12-14 (Claude Code):** England 1236–1259 from Clark's wheat in Allen–Unger (shillings, not the pence
  the database says; a year earlier; raised 7% to Rogers's), C; the hyperpyron's wheat 1161, about 1170 (E) and 1227
  (D) from Morrisson and Cheynet's Table 5; Egypt 1–24 CE from Harper (D); New Kingdom grain at 2 deben a khar (Eyre
  n. 114, E); Sicily 73–71 BCE from Cicero, _Against Verres_ (D).
- **Gap (as it stood on 2026-12-15; see the note of 2026-12-24 below):** `X-XWT` gives no result before 1595 BCE, nor for 1071–1072, 616–615 BCE and 419–416 BCE. 1595–1551 and
  1069–416 BCE are wheat from Mesopotamia's barley (E) since 2026-12-15, apart from the direct prices.
- **Done 2026-12-14 (Claude Code, the user's decision):** Clark's 1209–1236 wheat from his GPIH file (harvest
  years 1208–1235, C). No licence is stated by GPIH or on Clark's data page, and his working paper on the medieval
  grain market prints only figures; the user chose to cite the prices as facts. The file's values equal Allen–Unger's
  where they overlap (1237–1262). Cost: the hyperpyron's join of 1171–1207 (E) and 1228–1229 is lost, as England's
  points in silver now fall between the hyperpyron's.
- **Decided 2026-12-14 (the user, on Claude Code's recommendation):** the interpolation stays as it is, joining
  only neighbouring points with the same hub. Joining the hyperpyron's 1170 and 1227 across England's points would
  need a precedence rule in the engine for every series, would put a Constantinople estimate beside English prices,
  and would step at 1208, for 37 years at E.
- **Done 2026-12-14 (Claude Code):** Delos 282–169 BCE from Reger (1994, free to read in the UC Press E-Books
  Collection): the temple's wheat in Athenian-standard drachmas, seven monthly prices in 282 BCE and one each in 190,
  178, 174 and 169 BCE, joined between them (E). D, not C (the user's decision): Sosin (_Hermes_ 2002, not read)
  would halve Reger's prices, as Bransbourg (ISAW Papers 3) reports; the second-century ranges reach down to half. The Massinissa sale (3 to 4 dr 1 ob, "considerably below the
  market price") is not used. Reger's barley prices (Table III.4) could serve "In barley" for the same years.
  Athens about 335 BCE from Demosthenes 34.39 (Murray, Perseus, CC BY-SA): "the normal price of five drachmae a
  medimnus", D, which joins 404 and 282 BCE (E). Egypt 118 and 99 BCE from two papyri (Duke Databank, CC BY) at
  von Reden's model of the bronze tariff (Rathbone and von Reden 2015, read from the e-book in the user's cache), D.
  The drachma and denarius points are now stated in silver, so wheat joins (E) from 415 BCE to 24 CE. Their Table A8.10 confirms Bransbourg for Rome: for 168–74 BCE only
  Polybius's two anecdotes, the Gracchan subsidy and an undated Lucilius line. Their Table A8.4 keeps Reger's
  10–11 drachmas for Delos 190–169 BCE as prices a medimnos; Sosin (read from Duke's repository copy) argues
  the entries are sums of unknown quantities.
- **Decided 2026-12-15 (the user, on Claude Code's recommendation): one region per era.** Aegean prices ran three
  to five times Egypt's, so joins between regions made blends no market saw. Wheat is now Athens to about 335 BCE
  and Egypt from 271 BCE to the 3rd century CE, joined once (E). Delos (Reger) and Sicily (Cicero) are taken out of
  the series (their code is in commits 0fb605c, 6ac3969 and 9702137, their sources in the research notes). Egypt
  271–99 BCE: eight papyri read in the Duke Databank (CC BY), grouped by period at their median, D; von Reden's
  Table A8.6 (an image) used only to find them, so no figure rests on reading it.
- **Question:** (1) A wheat price in English or other western European silver for the 1170s–1200s, which would join
  Clark's 1208 directly (none found in an open source). (2) The Byzantine price of 766/767 (60 modioi a nomisma),
  which R-050 left unconverted: is it sound? (Miletos 1073 was read in the Patmos edition on 2026-12-15 and added, D.) (3) An open
  source of Egyptian wheat prices for 186–119 BCE and 98 BCE – 1 CE; SB V 7617 (158 BCE: the Databank's text,
  P.Mil. II 27, has no line 98 or wheat price; which edition does von Reden cite?), Botti, Test. Dem. 4 (111 BCE,
  demotic, not in the Databank), and the papyri left out for their dates (SB VI 9420, about 129 BCE, at the change
  of tariff; P.Tebt. I 120 and 121, 97/64 and 94/61 BCE); and a normal 4th-century BCE Egyptian price to replace the
  Athens–Egypt join (the _Oeconomica_'s ten drachmae "a measure" under Cleomenes, 1352b, is a famine price in an
  unknown measure: not used). Bransbourg (ISAW Papers 3, 2012): "We have no hint regarding grain prices at
  Rome during that period except for the subsidized Gracchan scheme." The newer compilations, Rathbone, "Mediterranean
  and Near Eastern Grain Prices c. 300 to 31 BC" (in Baker and Jursa, eds., 2014) and Rathbone and von Reden,
  "Mediterranean grain prices in classical antiquity" (in van der Spek et al., eds., 2015), were the newer
  compilations; the 2015 chapter is now read (above).
- **Searched 2026-12-15 for the BCE gaps (Claude Code, at the user's request; not yet used):** direct wheat prices
  found: (1) a boundary stone of Nabû-mukīn-apli's 16th year (about 964 BCE ±5), M. Weszeli, _Revue d'Assyriologie_
  104 (2010) 99–130, free on Cairn: in the goods paid for a field, "5 kurru of wheat for 20 (shekels) of silver"
  (I 27) and "1 (kurru) of wheat for 3 (shekels)" (V 9), emmer 2 shekels a kurru (I 28, V 9) and barley 2.23 and 2
  (I 26, V 7), so wheat 1.5–1.8 times barley in one document; valuations in a land sale; (2) emmer, "138 qa spelt
  grain for 2 shekels", Strassmaier, _Nbk._ 270 (Nebuchadnezzar's 34th year, month 7: autumn 571 BCE, from
  Strassmaier's header "270. Nbk. 34.7.0."), in Dubberstein, _Comparative Prices in Later Babylonia (625–400 B.C.)_
  (1934, reprinted _AJSL_ 56, 1938; open on archive.org), n. 30. Each would cover only its own years. Searched without
  a wheat price: Dubberstein's other notes (barley, dates, sesame); Rathbone and von Reden's Tables A8.2–A8.3 (Athens:
  wheat from the Attic Stelai of 415 BCE, barley 430 BCE from Plutarch); Cameron's _Persepolis Treasury Tablets_
  (silver rates for sheep and wine only); Radner on Neo-Assyrian prices (barley in copper under Tiglath-pileser III);
  the Chronicle of Market Prices (barley, dates, sesame, wool); Elephantine (grain as rations and debts); Peiser's
  _Keilinschriftliche Bibliothek_ IV, _Babylonische Verträge_ and Kohler–Peiser, _Aus dem babylonischen Rechtsleben_
  (wheat, GIG.BA, only as quantities). Not available openly: Jursa, _Aspects of the Economic History of Babylonia_
  (2010; the Semantic Scholar PDF is its front matter); Dandamayev, "Wages and prices in Babylonia" (_AoF_ 15, 1988);
  Radner, "Money in the Neo-Assyrian Empire" (1999). Also found: tarmu grain ("wheat?") at Persepolis, 509–494 BCE
  (Hallock, OIP 92, p. 17). **Done 2026-12-15 (Claude Code, the user's decision):** the boundary stone (D), the emmer
  and the Persepolis tarmu (E) added as standalone points (`alone`), covering their own years, not joined across
  regions; 2 Kings 7 not used. Jursa 2010 or Dandamayev 1988 could give more Babylonian points.
  **Searched further 2026-12-15:** the rest of Weszeli's article (its comparisons with other boundary stones are
  barley only, apart from emmer at 2 shekels a kurru on the same stone); Fales, "Prices in Neo-Assyrian sources"
  (_SAAB_ 10, 1996, open: barley only); Pirngruber's dissertation (VU Amsterdam 2012, open: no wheat before the
  Hellenistic period); Jursa 2010, from a copy in the user's cache (no wheat or emmer prices: "contrary to Vargyas
  2001 we have not included emmer prices", n. 2472, p. 443); CDLI's transliteration dump (none of the
  Neo-Babylonian emmer texts). Vargyas 2001 (_A History of Babylonian Prices in the First Millennium BC_ 1, HSAO 10),
  which has the emmer prices, could not be had (OUTREACH.md). **Done 2026-12-15 (Claude Code, the user's
  decision):** barley from Jursa's table, 617–487 BCE (C), and Weszeli's barley about 964 BCE (D), within the Ur
  III convention, now 2003–618 BCE; wheat for 573–416 BCE taken as 1.5–1.8 times Babylonia's barley (E, region
  `Babylonia`: joined among themselves, not to Solon or the Attic prices). Wheat still gives no result for
  419–416 BCE, between the last barley price (420 BCE) and the Attic Stelai. **Done 2026-12-15 (Claude Code, the
  user's decision):** 1069–618 BCE the same way: barley at Weszeli's post-Kassite norm ("The rate of 90 l for 1
  shekel of silver is well attested in these periods", n. 33; 2 shekels a kurru, E, 1069–723 BCE), her dated
  valuations RA 77 (about 1034 BCE) and BBSt 9 (about 954 BCE) at 2 (D), and Nineveh's 100 litres a shekel in a
  good year of the late 8th century (ND 2355, from Jursa 2010, p. 815, E), joined to 617 BCE; wheat at 1.5–1.8 times
  it, E, region now `Mesopotamia`. The Ur III convention now ends at 1070 BCE. **Done 2026-12-15 (Claude Code, the
  user's request to fill 1601–1551 BCE):** Weszeli's norm covers "the Kassite or post-Kassite period", so it now
  runs from the fall of Babylon, 1595–723 BCE, with her BBSt 7 valuation (Marduk-nādin-aḫḫē, about 1100–1083 BCE,
  1.99 shekels, D); the Ur III convention ends at 1596 BCE. Wheat from it covers 1595–1551 BCE; New Kingdom Egypt's
  grain keeps 1550–1070 BCE (cut out of the norm's span). 1601–1596 BCE (late Old Babylonian) stays empty: no
  wheat price, and Jursa (2010, n. 4018) gives Old Babylonian barley only as "well above 1.5 shekels per kurru".
- **Acceptance:** S1, S4; each figure quoted with its page and licence.

**Done 2026-12-24 by Claude Code** (commit `R-141, R-051, R-088, R-090: …`): 1071–1072 CE at the usual price (E); 699 CE at 20 artabas a solidus (Bell 1910,
E), where Ashtor has 8; and wheat from 2100 BCE, from barley (E), with one account's own price in 2032 BCE (Snell 1982, E).
**Remains:** question 3, the Ptolemaic papyri for 394–1 BCE: papyri.info gave no text to an automated reader. 616–615 and 419–416 BCE still have no result.

**Done 2026-12-24 by Claude Code, second pass** (commit `R-090, R-088: …`): question 3's papyri are read, from the Databank's files on GitHub: 256 BCE (D); 209, 184–183, 145, 131 and 97–61 BCE (E). 616–615 and 419–416 BCE have no
result, as no price was found. Evidence and what was left out: [m0-data-sources](m0-data-sources.md), "Egypt's wheat, second pass".

<a id="r-090"></a>

### R-090 · Wheat's weak stretches: years filled from barley, by joins, or by one notional value

P2 · Suited to: Deep Research or Codex · Origin: the user's request of 2026-12-15, closing the wheat pass (R-088)

`X-XWT` ("In wheat") gives a result from 1595 BCE to today, but many stretches rest on stand-ins rather than a
wheat price of their own. This task lists them so research can replace them with direct prices; R-088 holds the
history of how each came in. Years below are as the app shows them (from `static/data/core/history.json` at
b3b8b94). A replacement should be a dated wheat (or emmer) price in a named measure and money, from the same region
as the neighbouring points, or a reason why none survives.

- **No result at all:** before 1595 BCE (Old Babylonian and earlier: the barley norm exists, but no wheat:barley
  ratio or wheat price was used so early); 616–615 BCE and 419–416 BCE (between Mesopotamia's barley and the
  neighbouring points); 1071–1072 CE (between Byzantium's usual price of 800–1070 and Miletos 1073).
- **Wheat taken from barley (E, region `Mesopotamia`):** 1595–1551 and 1069–420 BCE, wherever no direct price
  covers the year, as 1.5–1.8 times Babylonia's barley. The ratio comes from one boundary stone of about 964 BCE
  (Weszeli, _RA_ 104); the barley itself is Weszeli's Kassite and post-Kassite norm (E) for 1595–723 BCE, then
  Nineveh's one letter, Jursa's table (617–487 BCE) and the astronomical diaries. Wanted: Babylonian emmer or wheat
  prices (Vargyas 2001, HSAO 10, has emmer; OUTREACH.md row 13), Neo-Assyrian wheat prices, or a better-attested
  wheat:barley ratio.
- **Joins (E, straight lines between points of the same money and region):**
  - 699–618 BCE: Nineveh's letter (about 719 BCE) to Jursa's 617 BCE; many single years 569–421 BCE between
    Jursa's and the diaries' years.
  - 394–1 BCE: Athens (404 BCE, Demosthenes about 335 BCE) to Egypt (271–99 BCE, grouped papyri), with stretches
    of 54, 59, 53, 68 and 98 years between points; the Athens–Egypt step is a change of region (about 330–271 BCE).
    R-088's open question 3 names the papyri still to read.
  - 50–74, 275–299, 475–499, 625–649 and 675–698 CE: the 25-year gaps between Harper's quarter-century medians
    for Egypt, and Ashtor's 8th century.
  - 1074–1207 CE: Byzantium's Miletos 1073 to the hyperpyron's points (about 1170, 1227) and England's first prices
    (1208 on), including 1074–1169 (96 years) with no price; and single years between Clark's English prices
    to 1258.
- **One value for a long period:**
  - 1550–1070 BCE (480 years): New Kingdom Egypt at Janssen's notional 2 deben of copper a khar (Eyre, E), with
    copper at the New Kingdom's silver ratio. Wanted: dated Deir el-Medina grain prices (Janssen 1975, Černý 1954,
    neither open; see R-087).
  - 700–799 CE: Ashtor's 8th-century Egyptian average, E, valued at the papyri's 38.8-litre artaba although Ashtor
    reads the irdabb as 109.7 kg (the user's decision of 2026-12-15); a source settling the 8th-century irdabb
    would fix the value or the range.
  - 800–1070 CE: Morrisson and Cheynet's usual Byzantine price (C), with only a few dated points (Basil I, 960,
    about 963, Miletos 1073).
- **Standalone points (`alone`, E or D, covering only their own years):** the boundary stone of about 964 BCE,
  Nebuchadnezzar's emmer (571 BCE), Persepolis tarmu (509–494 BCE, "wheat?"), Solon's Athens (614–574 BCE). Each
  is one document; a second source for any of them would strengthen it.
- **Question:** for each stretch above, a direct and dated wheat price from an open or citable source, or a
  statement that none survives, so that the stand-in can be kept knowingly.
- **Acceptance:** S1, S4; each figure quoted with its page and licence; a proposed anchor (year, span, value,
  measure, money, tier) for each.

**Reviewed 2026-12-24 by Claude Code** (commit `R-141, R-051, R-088, R-090: …`). Changed: see R-088. The ratio of wheat to barley, 1.65, has a second document: an
account of 2032 BCE (Snell 1982, pp. 138, 140). The other stretches keep their stand-ins knowingly; what was searched for each is in
[m0-data-sources](m0-data-sources.md), "Grain in Mesopotamia, Egypt and Constantinople". **Remains:** the Ptolemaic papyri (R-088, question 3); and two sources
not open: Paulus 2014, p. 143 (emmer and wheat on boundary stones, an unread lead) and Vargyas 2001.

**Done 2026-12-24 by Claude Code, second pass** (commit `R-090, R-088: …`): Egypt has nine more papyri for 256–61 BCE (D and E, see R-088), and 475–499, 625–649 and 675–698 CE at the normal range of Rathbone and von Reden's
Table A8.17 (D). It also bears out Ashtor's 10, 12 and 13 for 706–715. The stretches that keep a stand-in, each with its reason, are in [m0-data-sources](m0-data-sources.md), "Wheat's other stand-ins". They need books that are not open: Janssen
1975, Černý 1934 and van Pelt and Heinrich 2018 (New Kingdom), Paulus 2014 and Vargyas 2001 (Babylonia).

<a id="r-091"></a>

### R-091 · Years older currencies came into use, where the app has only its data's first year

P2 · Suited to: Codex or Deep Research · Origin: the user's question of 2026-12-15 on the lineage timeline ("why did
so many different currencies all come into being in 1252 in Italy?")

The catalog's `validFrom` for some older currencies is the first year of a source's table, not the year the
currency came into use. The lineage timeline showed the Genoese, Milanese, Pisan and Florentine lire all "coming
into use" in 1252, where Malanima's series begin; the florin really was first struck in 1252. These currencies are
listed in `scripts/data/data-starts.ts`. The timeline now draws a dotted lead-in into that year instead of a
start, until a sourced year is found.

- **Currencies:** the 24 in `data-starts.ts`: the Genoese, Milanese, Pisan, Florentine and Venetian lire; the
  livre tournois; the pounds of New York, Pennsylvania, Virginia, New Jersey, Maryland, North Carolina and South
  Carolina; the Catalan, Valencian and Majorcan lliures; the
  Brabant groot; the Flemish pound; the Wallachian leu; the Viennese pfund; the Navarrese penny; the Frankfurt
  gulden of account; the Cologne albus; and the Castilian maravedí. Check also whether any other catalog
  currency's `validFrom` is only a series start (`scripts/data/sources/ancient.ts`, the entries' comments).
- **Question:** for each, the year (or period, with its uncertainty) the money came into use: the first coin, or
  the first record of reckoning in it, as the source supports. Where the app's currency is a money of account
  whose meaning changed (a lira of a particular coin), say which money the year belongs to and whether it is the
  same money the series values.
- **Acceptance:** S1, S4; each year quoted with its page and the source's licence and reliability; a proposed
  `VALIDITY_FIXES` entry (code, year, quotation) for each currency, or a reason to keep the series start; a list
  of any other currencies whose `validFrom` is only a series start.
- **Handoff:** [Start years and proposed entries](investigations/R-091-currency-start-years/HANDOFF.md). Partial
  findings, 2026-12-15 (Claude Code research subagent): 14 sourced earlier years, the Flemish pound's 1300 shown
  to be its start, 9 still open (Milanese, Pisan and Florentine lire, Catalan lliura, Brabant groot, Wallachian
  leu, Frankfurt gulden of account, Pennsylvania and South Carolina pounds). Four decisions for the user.
- **Follow-up, 2026-12-15:** the user allowed Spufford's introduction for X-BEG and chose 1203 for the livre
  tournois. New Jersey is now sourced to 1681 (Leaming and Spicer, p. 434; and 1686, p. 286). Frankfurt: before
  1551 its gulden of account was 216 heller (Schneider 2010), not 240 pfennigs; the choice of unit is the user's
  (REPORT.md §6).
- **Done 2026-12-16 by Claude Code** (commit `R-091: …`). Quotations checked against the sources: the Wikipedia
  ones for the livre tournois, the albus and the North Carolina pound at their revisions, and Leaming and Spicer's
  1681 and 1686 acts in the Internet Archive's text. By the user's decisions: New Jersey from 1681 (C); the
  livre tournois from 1203 (C); Spufford's introduction quoted for the Flemish pound, whose 1300 stays; and the
  Frankfurt currency is now the pfennig itself (factor 1, from about 1160, C; Schneider 2010, p. 103), with 240
  pfennigs to the South German gulden of 1690, since the gulden of account of 240 pfennigs dates only from 1551.
  Fourteen start years are in `VALIDITY_FIXES` (lineage.ts), which the catalog now applies to every currency,
  not only ISO codes. Eight stay in `data-starts.ts` with a dotted lead-in: the Milanese, Pisan and Florentine
  lire, the Catalan lliura, the Brabant groot, the Wallachian leu, and the Pennsylvania and South Carolina
  pounds. Not done: the other series starts in REPORT.md §4 (the West Indian pounds, the Portuguese colonial
  reals, the Neapolitan ducat; X-RUM's 1400 against its comment's 1535), and Metz's Table A10 (heller or
  pfennig), for a new task.

## Ideas (post-v1)

<a id="r-063"></a>

### R-063 · Second measures: purchasing power parity, share of income

P3 · Suited to: Deep Research · Origin: [data-backlog §5, "Next steps", item 5](data-backlog.md#5-coverage-gaps); [TODO, "Ideas"](../../TODO.md#ideas-post-v1)

**Handed off 2026-12-22 by Codex** on local main at `848b4769`. [Report](investigations/R-063-alternative-purchasing-power-measures/REPORT.md) · [Handoff](investigations/R-063-alternative-purchasing-power-measures/HANDOFF.md)

- **Question:** Both methods end at a market exchange rate, which undervalues money in poorer countries. Which open
  sources could give a second figure beside the result: the World Bank's PPP (`PA.NUS.PPP`, from 1990), wages or GDP
  per person for a "share of income" figure? Licences, coverage and how MeasuringWorth explains its "relative worth".
- **Acceptance:** S1, S4, S5.

**Done 2026-12-24 by Claude Code** (commit `R-063: …`). The user lifted the hold on household PPP on 2026-12-24 and asked for it to be somewhat robust. "Household
purchasing power" is an option of its own, never a default: `PA.NUS.PRVT.PP`, household spending only, for a place on each side, 1990–2025 (spec §4.2, D16;
[integration](investigations/R-063-alternative-purchasing-power-measures/HANDOFF.md#integration-2026-12-24)). `PA.NUS.PPP` isn't used, as it includes government and
investment. A "share of income" measure isn't built. Land and rent stay on hold (R-150).

<a id="r-089"></a>

### R-089 · Bengal's cowries (kauri) per rupee, and cattle as a unit of account

P3 · Suited to: Deep Research or Codex · Origin: the user's request of 2026-12-15 for more shell money

- **Question 1:** how many cowries (kauri) went to the rupee, or to the copper pice, in Bengal, and when? The aim is a
  "Cowrie (Bengal)" currency like the Yunnan and West African ones, valued in silver through the rupee. Dated figures
  are needed, each with its source and page. Likely sources: Hogendorn and Johnson, _The Shell Money of the Slave
  Trade_ (1986), chapter on the Maldives and Bengal; Prinsep's _Useful Tables_ (1834; the copy in the user's cache has
  no cowrie rates); Perlin's work on Indian small money; Deyell, "Cowries and Coins: The Dual Monetary System of
  the Bengal Sultanate" (_Indian Economic and Social History Review_ 47, 2010); Yang Bin, _Cowrie Shells and Cowrie
  Money_ (2019).
- **Question 2:** the user asked whether cattle should be added where sources treat them as a unit of account and
  not just as wealth (Ireland's _sét_ and _cumal_, Homer's oxen as a measure of value, cattle money among peoples of
  China's south-west, which Peng, p. 557, mentions). For each case: what the sources say the unit was worth in metal
  or another money, with dates. Mules and asses were considered and set aside: no source found treats them as a unit
  of account.
- **Done 2026-12-15 (Claude Code):** the Yunnan cowrie (`X-CNB`, 1271–1647), from Peng's four silver values for a
  string of 80, D.
- **Done 2026-12-15 (Claude Code, the user's decisions):** the Bengal cowrie (`X-INW`, 1669–1860), valued in silver
  through the rupee of the day: Bowrey's 3,200 to the rupee in 1669–1679 (Marshall's 2,480–3,200 as the range), C;
  Elliot's 2,400 in 1740, 2,660 in 1766 and 6,600 c. 1845 (in Prinsep's _Useful Tables_, 1858, p. 94), C; Milburn's
  kahan "about ¼ of a rupee" at Calcutta in 1813 (5,120), D. Its gunda (4), pun (80) and kahan (1,280) are
  multiples. Hogendorn and Johnson (read by the Chrome worker from the user's borrowed copy) have no yearly table;
  their figures (pp. 40–66: Maldive prices per kotta of 12,000, the Orissa collapse of 1812) agree and are left as
  checks. A Maldivian cowrie could follow from them (12,000 to the larin c. 1602–07, to the rupee at Male in 1835),
  once the larin's silver is sourced.
- **Done 2026-12-15 (Claude Code, the user's decisions):** early Irish cattle money, the milch cow (`X-IEB`, c.
  600–1500), from Kelly's _Early Irish Farming_ (1997, read by the Chrome worker from the user's borrowed copy):
  "1 ungae or ounce (of silver) = 24 scruples = 2 séts = ⅓ cumal" (p. 587). The sét and scruple are sub-units and
  the cumal (3 cows, the usual value; Kelly gives 3 to 10) a multiple. Valued at an ounce of silver, taken as Joyce's
  "about 432 grains Troy" (1913, vol. 2, p. 378), about 28.0 g, for 600–1105, and ¾ ounce in 1106 from the Annals
  of Ulster's levy (CELT), both D. Kelly's later rates (1497: a cow for a shilling) aren't used. Viking Dublin's
  ounce of about 26.6 g rests on a newspaper summary of Wallace's work; a numismatic source would settle it.
- **Done 2026-12-24 (Claude Code):** the ox at Athens (`X-XOX`), in 594 BCE only, E: 5 drachmas, 21.55 g of silver at the Attic drachma's 4.31 g
  (derived). Plutarch, _Solon_ 23.3 (Perrin): "the man who brought in a wolf, was given five drachmas, and for a wolf’s whelp, one; the former sum,
  according to Demetrius the Phalerian, was the price of an ox". Plutarch wrote some 700 years later, through Demetrius, and the drachma's weight before Athens
  had coins is assumed. Homer's oxen (Il. VI 236) and Draco's "price of twenty kine" have no value in metal; Ridgeway's ox of 130
  grains of gold is his conjecture, and Delos's two drachmas for an ox a customary sum; neither is used.
- **Done 2026-12-31 (Claude Code, asked for by the user):** the ox (`X-XOX`), now "Ox (early Greece)", runs from 750 BCE, for Homer and Draco, with a value in 594 only. What cattle
  cost at Athens later, from its inscriptions, is under Cattle (`X-XCT`): 45 drachmas about 440–400 BCE (D) and 77 in 377–350 BCE (C)
  ([evidence](m0-data-sources.md#the-ox-at-athens-in-its-inscriptions-2026-12-31-r-089)).
- **Dropped 2026-12-24: the cattle money of south-west China.** Peng (1994, pp. 556–557) says that peoples of the south-west used cattle as a medium of
  exchange and a measure of value, but gives no price of an ox in metal, and a search in Chinese found none.

<a id="r-105"></a>

### R-105 · Gold against silver 1324–1374, and the Florentine lira c. 1320

P2 · Suited to: Codex or Claude Code · Origin: [R-077](#r-077) (2026-12-17); see its handoff

- **Question:** The florin is still about 19% low in sterling in 1337–1349. Florence's ratio of 9.40 for 1350–1374 is low beside
  England's 11.15 (1353) and France's 12.0 (1361), yet raising it worsens the livre tournois. The app gives 75 soldi to the florin in 1325
  where Shaw has 60 in 1324. Which ratio and which silver content of the lira do dated sources support?
- **Acceptance:** S1–S5.

**Claimed 2026-12-17 by Claude Code (shared checkout):** [report](investigations/R-105-florin-1324-1374/REPORT.md).
Zanetti's table of the florin in soldi (1775) supports a ratio of about 11.2 for 1350–1374, not 9.4, and a lira of
14.5–16.8 g for 1320–1336, not 12.8–14.4 g. Shaw's 60 soldi of 1324 misreads Zanetti. Waiting on the user's decision
between these and Cipolla's and Malanima's figures.

- **Done 2026-12-17 by Claude Code** (commit `R-105: …`; [report](investigations/R-105-florin-1324-1374/REPORT.md);
  the user's choice of Zanetti's figures for both): Florence's ratio for 1350–1374 from the florin's price in soldi,
  11.17 (1352–1353), 11.34 (1355) and 10.83 (1370), C, joined at E between; Cipolla's 9.4 dropped. The lira's silver
  for 1320–1336 from the same prices over the app's ratio, 15.37 g (1322), 14.47 g (1327), 16.80 g (1331) and
  16.39 g (1333), C, joined at E; Malanima's 12.8 g and 14.4 g dropped there. Check only (Spufford): the florin's gap
  in pence for 1350–1374 goes from −15.2% to −2.3%, in soldi from −15.6% to 0.0%, and in soldi for 1320–1336 from
  +17.6% to −0.2%. The livre tournois gets worse in 1350–1374 (+23.6% to +46.9%): [R-110](#r-110). 1337–1349 stays
  (Zanetti agrees with Cipolla there; the sterling gap is R-077's English overvaluation).

<a id="r-110"></a>

### R-110 · The livre tournois 1350–1374 against dated florin prices in France

P3 · Suited to: Codex or Claude Code · Origin: [R-105](#r-105) (2026-12-17); see its report, finding 5

- **Question:** With Florence's ratio at 11.2 for 1350–1374, the florin in sous tournois is a median 47% above
  Spufford's eight quotations (24% before). France changed its coinage month by month in 1350–1360, and the app takes
  yearly figures from Wailly. In the franc's years, 1361–1374, the franc was a livre: if it held about 3.89 g of gold
  (unchecked), the florin was about 18 sous, where the app now gives 20. Are the app's yearly silver figures for the
  livre right, and should the florin's price in France (or the franc's gold) set them in these years?
- **Acceptance:** S1–S5.
- **Claimed 2026-12-17 by Claude Code;** [report](investigations/R-110-livre-tournois-1350-1374/REPORT.md). The 47%
  came mostly from a flaw in R-105's check, which dropped every quotation dated to the month or day; fixed, and
  R-105's conclusions hold. 1361–1374 fits (a median 0.6% from 18 quotations). 1348–1360 cannot be fitted by a yearly
  series: the quotations are local moneys of account and hardly follow the mutations. Proposed: no value change; the
  livre's C years for unsettled coinage to start in 1349, not 1352 (1349–1351 from B to C). Waiting on the user.
- **Done 2026-12-18 by Claude Code** (commit `R-110: …`; the user's choice): `UNSETTLED` in
  `scripts/data/sources/wailly.ts` starts in 1349; the livre's points for 1349–1351 are C, no value changes. Golden
  test "rates the livre tournois C from the mutations of 1349 to 1360 (R-110)". Not done: 1375–1380, five quotations a
  median 17% below the app, with no second source; left as a note in the report.

<a id="r-107"></a>

### R-107 · Asian rates R-013 left: Macau 1936–49, Nepal before 1932, Cambodia 1974

P3 · Suited to: Codex or Claude Code · Origin: [R-013](#r-013) (2026-12-17); see its handoff

**Done 2026-12-17 by Claude Code** (commit `R-107: …`): [handoff](investigations/R-107-macau-nepal-cambodia-fx/HANDOFF.md). The pataca at par
with the Hong Kong dollar in 1936–41 and 1946–49, the mohar at 2.56 to the Indian rupee from 1878, the riel of 1974 at 689.2: the user's
choices. The decrees on the pataca weren't found. The session that did the research integrated it, so the evidence has had no independent review.

- **Question:** The UN's trade tables imply about 3.3 patacas to the dollar in 1937–38 and 4.0 in 1948, not the app's 4.05–4.52: which rate
  was in use? Was the Nepalese rupee 1.28 or 1.20 to the Indian rupee before 1932? Does Cambodia's 391.125 for 1974 miss the change to
  1,100 that September?
- **Acceptance:** S1–S5.

<a id="r-108"></a>

### R-108 · Syria's prices in 2013 and 2014

P2 · Suited to: Codex or Claude Code · Origin: [R-009](#r-009) (2026-12-17); see its handoff

**Done 2026-12-17 by Claude Code** (commit `R-108: …`): [handoff](investigations/R-108-syria-prices-2013-14/HANDOFF.md). The commission is right; its figures replace
2011–2019 at B, by the user's decisions. The bureau's months from October 2013 are the IMF's, unscaled. R-109 looks for the same fault elsewhere.

- **Question:** Syria's statistics commission has prices up 82% and 23%, where the app has 40% and 11%. Find the statistics bureau's
  monthly bulletins for 2013 and decide which is right.
- **Acceptance:** S1–S5.

<a id="r-109"></a>

### R-109 · Annual prices averaged from part of a year, and breaks of base in IMF months

P1 · Suited to: Codex or Claude Code · Origin: [R-022](#r-022) (2026-12-17); see its handoff

**Handed off 2026-12-17 by Claude Code:** [handoff](investigations/R-109-part-year-prices/HANDOFF.md), with a patch. Fourteen economies have a real fault. The user
chose Kenya's revised index, and to ship the central banks' figures for Lesotho and Nigeria with the source named.

**Integrated 2026-12-18 by Claude Code** (commit `R-109: …`), as handed off: 397 yearly values in 14 economies (the handoff's 392, five more as
Romania 1942–47 had been added since and Croatia's 1986 doesn't move). The WEO loader, the build check and the unsettled cases are [R-115](#r-115).

- **Question:** The World Bank's annual index seems to average only some months in Costa Rica 1973–74, Dominica 1964, Burma 2003,
  Rwanda 1995 and 1997, Saudi Arabia 1980 and Chad 1983–86. Check each. Look too for breaks of base inside the IMF's monthly data like
  Mongolia's of January 1995, as the app's monthly figures use it.
- **Related, in code:** R-009 reports that the WEO loader drops 16 countries whose last actual year is written as a fiscal year
  ("FY2023/24"). Claude Code should confirm and fix that.
- **Acceptance:** S1–S5.

<a id="r-111"></a>

### R-111 · Part-year averages in the BIS and IMF exchange rates

P2 · Suited to: Codex or Claude Code · Origin: [R-107](#r-107) (2026-12-17); see its handoff

- **Question:** Cambodia's 1974 averaged January to August only. Which other yearly rates average part of a year, because the monthly series stops
  or has gaps? R-109 covers the same fault in prices.
- **Acceptance:** S1–S5.

**Handed off 2026-12-17 by Claude Code:** [report and handoff](investigations/R-111-part-year-fx/REPORT.md). Ten currency-years average
part of a year and are 2% or more out; the old dong of 1985 is 15 times too high. Replacements are proposed for all ten, from
the IMF's 1986 report, the Central Bank of Iraq, the UN and the Penn World Table.

**Done 2026-12-18 by Claude Code** (commit `R-111: …`): all ten integrated, and Iraq 2001–2002 raised from C to B, as the user
decided. Leads left in the report: Vietnam 1986 and Bulgaria 1990.

<a id="r-112"></a>

### R-112 · Macau's retail prices, 1940–49

P3 · Suited to: Codex or Claude Code · Origin: [R-107](#r-107) (2026-12-17); see its handoff

- **Question:** Portugal's colonial yearbook for 1949 has a retail index on 1939 = 100 (table 78, p. 117), seen but not transcribed. Transcribe it, and
  say whether it can join a later series.
- **Acceptance:** S1–S5.

**Handed off 2026-12-18 by Claude Code:** [report and handoff](investigations/R-112-macau-prices-1939-1952/REPORT.md). Transcribed for 1939–52
from five editions. It can't join the series from 1988, but could stand alone.

**Done 2026-12-18 by Claude Code** (commit `R-112: …`): in the app as a run of its own, C, with D for 1942–45 and 1948, as the user
decided.

<a id="r-113"></a>

### R-113 · Lineage citations: the 218 links R-006 didn't reach

P3 · Suited to: Codex or Claude Code · Origin: [R-006](#r-006) (2026-12-18)

- **Question:** For the links below A that convert and date from 1900 on, find the law, the central bank's account or the IMF's report of the time.
  `weak-links.csv` in R-006's folder ranks them; start with the 53 of rank 2, in packets of about 20. Also apply the rule of 2026-12-17 to links
  rated B before it, such as `ALK→ALL` (R-005).
- **First packet (Claude Code, 2026-12-18):** 32 links read against the IMF's reports already in the cache, and against two central banks'
  own accounts. 21 rise to A: `ZRZ→ZRN`, `RUR→TMM`, `RUR→AMD`, `X-LAL→LAK`, `AOK→AON`, `ETB→ERN`, `ZAR→NAD`, `ZAR→LSL`, `X-GHD→GHC`,
  `X-JMP→JMD`, `X-ZMP→ZMK`, `GBP→BMD`, `X-XMB→MYR`, `X-XMB→SGD`, `X-XMB→BND`, `GQE→XAF`, `MVP→MVR`, `X-DZR→X-DZF`, `X-NIR→NIC`, `ALK→ALL`
  and `GHC→GHS`. For the Jamaican, Zambian, Bermudian and second Ghanaian changes the ratio is derived from the two par values the Fund
  printed. 11 stay at B with a report beside them that gives only the day. No ratio changed. `MVP→MVR` moved from December 1989, the day ISO
  changed the code, to 1 July 1981, the day the name changed; `GQE→XAF` from 2 to 1 January 1985; `X-NIR→NIC` from 14 to 15 February 1988.
- **Found and not applied:** the 1996 report has the lari introduced on 25 September 1995 (p. 188), where the app has 2 October. The 1970 report
  has the Fiji dollar's par value from 14 May 1969 (p. 135), where the app has 15 January for the change itself. Latvia's rouble and
  Belarus's were the only legal tender from 20 July 1992 and 18 May 1994, but their links keep the year alone, since both were in use before
  and a later date would drop months of rates. The Guyana dollar began on 15 November 1965; the catalog still starts it in 1966.
- **Tried, 2026-12-18:** Romania's Law 348/2004 (`ROL→RON`): the state's law portal didn't answer, and the National Bank's old links lead to
  its home page.
- **Paraguay, 2026-12-18:** `X-PYP→PYG` rises to A from the text of Decree-Law 655, in a book of 1943 on the central bank's site, which the
  user saved by hand. The date moves from 5 October, when it was signed, to 7 November 1943, when it took effect.
- **Second packet (Claude Code, 2026-12-18):** from the laws themselves, on the states' and other legal portals. 12 rise to A: `X-AHK→X-CSO`,
  `X-HUK→X-HUP`, `X-LUR→LUF`, `X-CSO→X-CSR`, `X-CZB→X-CSR`, `X-SKS→X-CSR`, `RUR→EEK` (the Bank of Estonia's own history), `RUR→AZM`,
  `RUR→KZT`, `RUR→UZS`, `CUC→CUP` and `X-SYL→SYP`. `X-LUR→LUF` was wrong: the decree of 14 October 1944 has the old franc at 1.25 new ones, not at
  par. The link is for reading only. `X-ATC→ATS` (dated from 21 December 1945) and `DDM→DEM` now cite the law, but stay at C, because each change had more
  than one rate.
- **Found on the way:** the builder reached the euro from the guilder by a display-only link to the Belgian franc, so the guilder stood at about 32.7
  to the dollar for 1953–59 instead of 3.80 (since `846895bd`). It now tries the converting links first.
- **Third packet (Claude Code, 2026-12-18):** 5 more rise to A: `YUN→HRD` (the decision in Narodne novine 71/1991), `SRG→SRD` (S.B. 2003 no. 89),
  and, from copies the user saved by hand, `X-FIR→FIM` (the Bank of Finland's yearbook for 1963), `MKN→MKD` (the National Bank's report for 1993,
  which dates it 10 May, not 1 May) and `VEB→VEF` (the central bank's notice of 2007). Samoa's Act of 1966 stands beside `X-WSP→WST`, at B: it gives
  the ratio and leaves the day to a proclamation.
- **Fourth packet (Claude Code, 2026-12-18):** `ROL→RON` rises to A from art. 1 of Law 348/2004, as lege5.ro gives it. `YUN→SIT` now cites the
  Slovenian government's own account, at B: par held for 9–11 October 1991, and the rate varied after. The acts are nos. 598 and 599 in Uradni
  list 17/1991, whose site has a certificate that browsers reject.
- **Fifth packet (Claude Code, 2026-12-18):** 8 more rise to A, from central banks' own accounts (`AUD→PGK`, `ZAR→BWP`, `XOF→X-GNR`, `X-GNR→GNS`) and
  the IMF's annual reports (`X-XWD→XCD`, `X-XWD→GYD`, `X-NZP→NZD`, `X-BSP→BSD`). Two were wrong: Guyana's dollar replaced the West Indian dollar on
  15 November 1965, not the East Caribbean dollar, and Guinea's syli came on 2 October 1972, not in 1971. Kuwait, Barbados and Uganda gain a day
  and stay at B, as do the Qatar and Dubai riyal, Kenya and Ghana, whose official source gives only part.
- **Sixth packet (Claude Code, 2026-12-18):** 6 more rise to A: `ZWD→X-ZWN` and `X-ZWN→ZWR` (S.I. 199 of 2006 and 109 of 2008), `USD→DOP` (the Monetary
  Law of 1947), `X-HUP→HUF` (the central bank's history of the forint, beside the decree), `X-FRR→XPF` (the overseas issuing bank, which dates it
  25 December 1945) and `X-FJP→FJD` (the Reserve Bank of Fiji, 13 January 1969, not the 15th). Not found, or not answering scripts: Zimbabwe's 2009
  regulations, the Soviet decrees of 1924 and 1960, Germany's Münzgesetz of 1924, Tunisia's Law 58-109, Estonia's Monetary Law of 1927.
- **Seventh packet (Claude Code, 2026-12-18):** `X-AOE→AOK` (Law 1/77: at par from 8 January 1977) and `MZE→MZM` (Law 3/80) rise to A, as does `X-DEP→X-DER` (the Bundesbank: introduced on 11 October 1924). `INR→IQD` is
  corrected from 11 to 13⅓ rupees, after the Central Bank of Iraq. Better cited at B: `X-EEM→X-EER` (the Monetary Law of 1927 gives the ratio; it took
  force when Eesti Pank received £1,000,000 of the League of Nations loan, a day not yet found), `X-SUL→SUR`, `X-EAS→ETB`, `X-PAP→ILP` (17 August
  1948), `ZAR→SZL` (6 September 1974) and `X-XWP→X-GMP`. Not read: São Tomé's central bank history (expired certificate), and the pages of the central
  banks of Oman, Somalia and the United Arab Emirates, which don't answer scripts.
- **Eighth packet (Claude Code, 2026-12-18):** `X-PTR→PTE` and the five African colonies' links (`X-AOM→X-AOP`, `X-CVR→CVE`, `X-GWR→GWE`,
  `X-MZR→MZE`, `X-STR→X-STE`) rise to A, from the Diário do Governo: the decree of 22 May 1911 (art. 1, 1$000 réis in gold to the escudo;
  India excepted) and Decree 141 of 18 September 1913 (the five colonies' public accounts in escudos from 1 January 1914, now the links' day).
  Better cited at B: `X-VID→USD` (96.5 cents for 5 francs) and `RUR→UAK` (the National Bank gives the day, not the rate). Whole issues of the
  Diário do Governo, series I, can be downloaded free as scans (`files.diariodarepublica.pt/gratuitos/1s/<year>/<month>/<number>00.pdf`); they need OCR.
- **Ninth packet (Claude Code, 2026-12-18):** `X-AHG→X-AHK` (the act of 2 August 1892: two kronen to the gulden, in force on 11 August) and
  `X-ATK→X-ATC` (the act of 20 December 1924: 10,000 kronen to the schilling, from 1 January 1925; the link's day was 1 March, when notes
  could be changed) rise to A, from Austria's law database (RIS). `X-DET→X-DEG` and `X-DES→X-DEG` cite the coinage act of 9 July 1873 (3 and
  1 5/7 marks) and the ordinance of 22 September 1875 (in force everywhere on 1 January 1876); they stay at B, since states changed over on
  different days.
- **Tenth packet (Claude Code, 2026-12-18):** `X-NOR→NOK` (Norges Bank: the act of 17 April 1875, 4 kroner to the speciedaler) and `X-NIP→X-NIR` (the
  law of 20 March 1912; 12.50 notes by the decree of 28 February 1913) rise to A. `X-BOS→BOL` is corrected from 8 to 10 soles, B: the law of 29
  June 1863 puts the boliviano at 5/4 of the 400-grain peso, the piece of 8 soles struck from 1859 (derived; Wikipedia gives 8). Better cited at
  B: `X-SER→SEK` (the Riksdag's text of the act of 1873: one krona to the riksdaler riksmynt; the day is open, since public accounts had until 1
  January 1875) and `EGP→X-PAP` (the Palestine Currency Order, 1927, which leaves the day to a proclamation).
- **Eleventh packet (Claude Code, 2026-12-18):** better cited at B: `X-ESE→ESP` (the decree of 19 October 1868, compulsory from 31 December 1870; 2.50
  pesetas to the escudo from Serrano Sanz 2018) and `CSD→RSD` (the code applies from 25 October 2006). `X-AHG→X-AHK` also cites Hungary's Act XVII
  of 1892. No use: Bangladesh's Currency Order (P.O. 84 of 1972) gives neither the day nor the rate; the State Bank of Pakistan's circular on
  Sudan's pound and Malta's Central Bank Act refuse scripts (403). Nothing found online: Costa Rica's law of 1896, Venezuela's of 1879, Ecuador's
  of 1884, Honduras's decree 102 of 1926. Secondary sources disagree on the peso's rate to the lempira (1 or 2).
- **Malta (Claude Code, 2026-12-18):** `MTP→MTL` cites Act XX of 1971, which the user saved by hand, and is dated 16 May 1972 instead of the year alone,
  from a University of Malta library record. It stays at B: the act leaves the day to a notice in the Gazette, not found. The central bank's currency
  page gives the same day, but refuses scripts.
- **Sudan (Claude Code, 2026-12-18):** `SDD→SDG` rises to A from the Central Bank of Sudan's announcement, annexed to the State Bank of Pakistan's
  EPD Circular Letter 07 of 2007, which the user saved by hand: introduced on 10 January 2007 at 100 dinars, beside the dinar until 30 June.
  It also gives ten old pounds to the dinar, now listed with `SDP→SDD`, which stays at B: its day, 8 June 1992, still rests on Wikipedia.
- **Leads:** Zimbabwe's S.I. 60 of 2024 gives the formula and takes effect on
  5 April 2024, where the app has 8 April, but not the figure 2,498.7242. The Bank of Guatemala gives 60 pesos to the quetzal, without a day.
- **Left:** the rest of the 218. The IMF reports have been searched for those of 1950–1999, so what remains mostly needs laws and
  central banks.
- **Deliverables:** as R-006: per link, the citation with its quote, what it states (day, ratio) and the tier.
- **Acceptance:** S1, S4, S5.

- **Twelfth packet (Claude Code, 2026-12-24): laws and central banks.** All 190 links still below A were looked at; the verdicts, with quotes, are in
  [verdicts.csv](investigations/R-113-lineage-citations/data/verdicts.csv) ([report](investigations/R-113-lineage-citations/REPORT.md)). 34 rise to A: `X-SUL→SUR`, `X-ROE→X-ROU`, `BGM→BGL`, `RUR→LVR`, `GEK→GEL`, `RUR→GEK`, `X-SUC→X-SUB`, `RUR→UAK`, `MCF→EUR`, `X-REF→FRF`, `X-UYN→UYP`, `XCD→BBD`, `X-BMP→BMD`, `X-PTI→PTE`, `GBP→X-XWD`, `X-INP→X-INE`, `XOF→MLF`, `X-GHN→X-GHD`, `X-TNF→TND`, `X-XWP→X-GHN`, `ZWL→ZWG`, `X-USD-ZW→ZWL`, `X-AOP→X-AOG`, `X-EAS→ETB`, `ZAR→SZL`, `X-EAS→TZS`, `MGF→MGA`, `X-CNR→CNY`, `X-CNU→X-CNG`, `X-CNT→X-CNU`, `X-TWL→TWD`, `ILP→ILR`, `X-GUR→X-OMS`, `X-LYP→LYD`.
- **Corrected on the way:** `X-GUR→X-OMS` is 13⅓ Gulf rupees, not 21: Oman's decree gives 75 new baiza for each rupee, and the Gulf rupee now keeps
  13⅓ to the pound to May 1970 (it followed Kuwait's dinar before). Kuwait, Bahrain, Qatar and the Trucial States had left it, so their links are marked
  `leftEarly`: their money of 1965 passes into their own at the old value, not at Oman's rate of 1967–70. `ITL→X-LYP` is shown and no longer converts: the law's 480 is for the British
  Military Authority's lira ([R-155](#r-155)). The West Indian dollar starts on 1 August 1951, the day its notes became legal tender; Trinidad's, British Guiana's and
  the dollar of account run to that day at the same 4s 2d. Days moved, at B: `X-INE→INR` (15 May 1962), `X-PMF→FRF` (1 January 1973), `SDP→SDD`
  (March 1992), `X-MGC→KMF` (1976), `X-SUD→X-SUB` (10 March 1924).
- **Held:** 14 more have a source for both the day and the ratio, but not one that counts (`held_because` in the table). The World Bank does not count as the IMF does,
  so `X-BCF→ZRZ` stays at B.
- **Left as they are, with new evidence:** `GBP→FKP`: the Currency Note Order, 1899, was in operation from 16 October 1899, but starting the pound then
  would lose the conversions of 1899–1900, which borrow Britain’s prices. `X-INE` keeps its last year, 1961, though it was legal tender to May 1962: with 1962, the builder reads
  India’s own rate as the escudo’s. `X-RHP→RHD`: a World Bank report (PU-44) has 16 February 1970, not 17 (OCR, not
  read on the page). `X-DOS→USD`: the law passed on 19 June 1905, was signed on the 21st and took force when published (_Foreign Relations of the United States_ 1905, doc. 373). `X-PAP→JOD`: Law 35 of 1949
  sets 1 January 1950; the order that put it off to July was not found.
- **Closest to A among what is left:** `X-GRC→GRD` (Law 2824/1954, FEK A 79), `RUR→LTT` (the Bank of Lithuania's page refuses scripts) and `ADP→EUR`.
- **Another search (Claude Code, 2026-12-24):** no more links rise. `X-YUG→YUM` gains a second source for 12 million: the National Bank first set 13 million and soon changed it
  (Bukvić and others, 1994). Pages that search results say would help but that don't answer a script: the Bank of Lithuania's on the talonas
  (`RUR→LTT`: 1 October 1992, 1:1), the Reserve Bank of Vanuatu's history (`X-NHF→VUV`: 1 January 1981), the Bank of Aruba's (`ANG→AWG`), the Bank of Uganda's archive
  (`UGS→UGX`) and Tajikistan's (`RUR→TJR`: a resolution of 6 May 1995). Saved by hand, the first two may be enough for A. Not found online: Greece's Law 2824/1954,
  Nicaragua's exchange of 1991, the Kyrgyz resolution of 3 May 1993, Qatar's Decree 24 and the UAE's Law 2 of 1973, and the Soviet decrees of 1921 and 1922.
- **Third search (Claude Code, 2026-12-24):** three rise to A: `RUR→LTT` and `X-LTA→X-LTS` (the Bank of Lithuania's Money Museum, read in a browser) and `X-NHF→VUV`, now 1 January 1981
  (the Reserve Bank of Vanuatu's history, in the Internet Archive's copy; a change of name, so one for one). `RUR→KGS` stays at B, better cited: an article on the National Bank's site,
  with no author named, gives the day and the rate.
- **`UGS→UGX` is A (the user's decision, 2026-12-24):** the IMF's 1988 exchange-arrangements report (p. 493) gives the day and 100 to 1.
- **What only a document can settle** (none was found online in a form a script or browser could read):
  - `X-GRC→GRD`: Greece's Law 2824/1954, FEK A 79/1954 (National Printing House).
  - `X-VNL→VNN`: Viet Nam's Decision 87-CP of 25 April 1978 (vbpl.vn, item 30828; the page doesn't load) and Resolution 230 of 2 May 1978 for the day.
  - `X-EAS→KES` and `X-EAS→UGS`: Kenya's Legal Notice 253 of 1966 (kenyalaw.org, a scan with no text) and Uganda's notice of the same year.
  - `X-EAS→YDD`: Kratz, “The East African Currency Board”, _IMF Staff Papers_ 1966 (Springer refuses scripts), for the 20 shillings.
  - `SDG→SSP`: the IMF's country notes to its exchange-rate data, whose file has gone from data.imf.org.
  - `RUR→TJR`: Tajikistan's resolution of 6 May 1995. `X-QDR→QAR`: Qatar's Decree 24 of 1973. The dirham's links: the UAE's Law 2 of 1973 (the central bank's page refuses scripts).
  - `X-GBP-NZ→X-NZP`: the proclamation of 30 November 1933. The Coinage Act 1933 (No 12) leaves the day to it; newspapers say 1 December (search results only).
- **Dead ends:** the central banks of Aruba (no par), Korea (nothing before 1950), Kenya's currency history (neither day nor rate), Uganda's archive, Bosnia (the day, no rate), Nicaragua and Cayman; Sierra Leone's
  anniversary speech (gone). No official text turned up for Moldova, Belarus, Mauritania, Kuwait, Bhutan, Burma, Cambodia, Lebanon, Tonga, Rwanda, Malawi, Zambia or Rhodesia.

### R-114 · Retail prices in Portugal's African colonies, 1939–53

P2 · Suited to: Codex or Claude Code · Origin: [R-112](#r-112) (2026-12-18)

- **Question:** The tables with Macau's index also have Praia (1914 = 100), Bissau, São Tomé, Luanda and Lourenço Marques. The app has no prices
  before 1980 for Cape Verde, Guinea-Bissau, São Tomé, Angola or Mozambique. Transcribe the totals, and look for later indices, such as the UN's
  and the ILO's yearbooks of 1954–79, that could carry them towards the app's series.
- **Start from:** the editions and pages in R-112's report. The 1953 edition has the latest revisions; Lourenço Marques' 1946 and 1947 differ
  from earlier editions, where they cover one quarter.
- **Acceptance:** S1–S5.

**Handed off 2026-12-18 by Claude Code:** [report and handoff](investigations/R-114-portuguese-africa-prices/REPORT.md). Praia 1939–78,
Lourenço Marques 1939–76, Luanda 1939–62, Bissau 1939–52, São Tomé 1939–53. Only Cape Verde can reach the app's later series, by an estimate
for 1979.

**Done 2026-12-18 by Claude Code** (commit `R-114: …`): all five runs are in the app, and Cape Verde's is joined to today's prices at D, as the
user decided.

<a id="r-115"></a>

### R-115 · Yearly prices R-109 left: unsettled cases, the WEO loader and a build check

P2 · Suited to: Codex or Claude Code · Origin: [R-109](#r-109) (2026-12-18); see its handoff and the report's "Gaps"

**Started 2026-12-18 by Claude Code** ([note](investigations/R-115-yearly-prices/2026-12-18-recent-years.md)): three recent faults, Sri Lanka 2024–25, Malawi
2018 and Ghana 2018, corrected the same day by the user's decision (B). The build check and the WEO's fiscal years are done too; the cases left are the
"Unsettled" entries in `scripts/data/price-years-accepted.ts`. A plain refresh of the World Bank file would lose Nepal 2017–2025.

**Older years checked 2026-12-18 by Claude Code** ([note](investigations/R-115-yearly-prices/2026-12-18-older-years.md)): Libya 1978–79, Ethiopia 1996 and DR Congo
1986–87 and 1996 were wrong and are corrected, by the user's decision. Haiti 1993–97 and Kuwait 1990–91 are lowered to C. Liberia, Bolivia, Paraguay and Iran 1987–90 are confirmed; Iran 1986 is open.

**Unsettled years before 2015 checked 2026-12-18 by Claude Code** ([note](investigations/R-115-yearly-prices/2026-12-18-unsettled-years.md)): corrected, by the user's decision: Poland (the statistics office's own rates,
1951–2025), Sierra Leone 2008–14, Syria 1975–77, Nepal 2006–08, Guinea 2007–08, Libya 1965 and Burma 1961. Twelve others are confirmed; Bahrain, the Bahamas, Mauritania and Serbia are open.

**Last cases before 2015 settled 2026-12-18 by Claude Code** ([note](investigations/R-115-yearly-prices/2026-12-18-sierra-leone-and-last-cases.md)): Bahrain, the Bahamas, Mauritania, Serbia and Iran 1986 need no change. For Sierra Leone, the central bank's own
rates for 2008–14 and 8.1% for 2015 are in, by the user's decision.

**From 2015, checked 2026-12-18 by Claude Code** ([note](investigations/R-115-yearly-prices/2026-12-18-from-2015.md)): Rwanda, Uganda, Mozambique, Guinea-Bissau 2017 and Guinea 2023–24
need no change. Corrected, by the user's decision: Guinea 2014–15, St Lucia 2020–25, Mali 2018–19 and Zimbabwe 2022, with Zimbabwe's months.

**The 82 unexamined rows, checked 2026-12-19 by Claude Code** ([note](investigations/R-115-yearly-prices/2026-12-19-smaller-differences.md)): no change needed in the rows themselves; Malawi 1991,
Libya 1990 and 1994 and DR Congo 2000 and 2002 have no second source that settles them. Two faults found beside them, both from Clio Infra, are corrected by the user's decision: Nicaragua 1961–99 (the
central bank's own yearly averages) and Uganda 1992–93 (the statistics department's composite index).

**Done 2026-12-19 by Claude Code** (commits `R-115: …`). Left as they are, for want of a second source: Haiti 1993–97 and Sudan 1986–89 (C), Malawi 1991, Libya 1990 and 1994, DR Congo 2000 and 2002 and Uganda 1989. The notes
say what would settle each. Clio Infra's later years are [R-135](#r-135).

- **Question:** Which of the cases without a second source are wrong? Start with Libya 1978–79, about 20% high for 15 months. Then Haiti 1993–97,
  Ethiopia 1996–97, Liberia 2004–05, DR Congo 1986–88 and 1996–97, Iran 1986–90 and the rest, and the 82 rows of `weo-screen.csv` not yet examined.
- **In code (Claude Code):** done. The World Bank file isn't refreshed: the new one drops Nepal 2017–2025 (see the note).
- **Second sources:** the OECD's prices can't confirm the World Bank's. Both have the same wrong figures for South Africa 2004–2008
  ([R-001](#r-001)). Check against the statistics office, and use `CPI_RATES` in `stale-cpi.ts` for official yearly rates.
- **Acceptance:** S1–S5.

<a id="r-116"></a>

### R-116 · Currency events before 1914

P2 · Suited to: Claude Code, Codex · Origin: the content survey of 2026-12-18 · Claimed 2026-12-18 by Claude Code

Of the 588 events on 2026-12-18, two are dated before 1900 (one in the 1600s, one in the 1700s) and one is from the 1910s. The
catalogue has 233 currencies that start before 1900, and 187 of them have no event.

- **Question:** for the main currencies before 1914, when was convertibility suspended or resumed, a metal standard adopted or left, or
  the coin's legal content or official rate changed, where that made no new currency?
- **Scope:** In: to 1913, starting with the 1700s and 1800s. Leads, all unverified: the Bank of England's restriction (1797) and
  resumption (1821), the American greenbacks (1862) and resumption (1879), France in 1848–50 and 1870–78, Italy's corso forzoso
  (1866), Austria, Russia, Spain, Portugal, Argentina, Brazil and Chile, the Latin Monetary Union, the closing of India's mints
  (1893) and the moves to gold of the 1870s–1890s. Out: changes of currency, which are the lineage's; 1914 on (R-100).
- **Deliverables:** events for `scripts/data/currency-events.ts`, each with date, kind, rate if set, text, tier and a checked quote. If a kind
  of event doesn't exist yet (`CurrencyEvent` in `src/lib/domain/types.ts`), propose it to the user.
- **Acceptance:** S1–S5; the 25 best-known pre-1914 currencies covered, or listed with what was searched.
- **Authorized writes:** the task's folder, its entry here and its row in INDEX.md. Claude Code may also integrate findings that
  follow existing rules and decisions, with the checks in the sourcing guide. A new rule, a licence question or a choice between
  two defensible sources goes to the user first.

**Handed off 2026-12-18 by Claude Code** (commits `R-116: …`): [report and handoff](investigations/R-116-early-events/REPORT.md). 66 events
for 30 currencies are in the app, tier B, in `scripts/data/currency-events-early.ts`.

**The user's decision, 2026-12-18:** a new event kind, `standard`, labelled "changed standard" in the timeline ("USD changed standard, 1873").
It is used only where a metal was dropped or added and no new parity was set (the United States 1873, the Latin Monetary Union in the 1870s,
India 1893). Where a new parity was set, including a move from silver to gold, the kind is `peg`, as for returns to gold. Each event's text
says which metal was dropped or added.

**Done 2026-12-19 by Claude Code** (commit `R-116: …`): Spain left gold in 1891, by the user's decision, from the Banco de España's study. 1883,
which Wikipedia gives and the study calls symbolic, is named in the event's text.

<a id="r-117"></a>

### R-117 · Events for currencies in use that have none, and events since 2000

P2 · Suited to: Claude Code, Codex · Origin: the content survey of 2026-12-18 · Claimed 2026-12-18 by Claude Code

On 2026-12-18, 57 of the 155 ISO currencies in use had no event, the boliviano, cedi, sol, złoty, Romanian leu, Turkish lira, lari,
dram and Syrian pound among them. Only 54 of the 588 events are from 2000 on, since R-100's IMF volumes end in 1999.

- **Question:** for each of the 57, which pegs, devaluations, revaluations or floats has it had? And which such events since 2000
  are missing for the other currencies in use?
- **Scope:** In: the 57 from their start to today; every currency in use from 2000. Out: events before 1914 (R-116); metals (XAU, XAG); moves of a
  basket or crawling peg of a few percent, as R-100 decided.
- **Leads (unverified):** the IMF's _Annual Report on Exchange Arrangements and Exchange Restrictions_ from 2000; central banks' own
  histories and press releases; IMF country reports.
- **Acceptance:** S1–S5; each of the 57 has an event, or a line saying why it has none.
- **Authorized writes:** the task's folder, its entry here and its row in INDEX.md. Claude Code may also integrate findings that
  follow existing rules and decisions, with the checks in the sourcing guide. A new rule, a licence question or a choice between
  two defensible sources goes to the user first.

**Done 2026-12-18 by Claude Code** (commit `R-117: …`): [report](investigations/R-117-modern-events/REPORT.md). 232 events for 103 currencies are in the
app, in `scripts/data/currency-events-modern.ts`; 141 are from 2000 on. 34 of the 57 have an event, and the report says why each of the others has none.
Two held events were wrong and are corrected (the koruna 2008, the hryvnia 2000). Still open, if a person can download them: the IMF's reports on exchange
arrangements for 2000–2011, 2015 and 2019–2024, which would give days for the events dated by year. The report lists the files.

<a id="r-118"></a>

### R-118 · Fuller histories for the 52 currencies with the shortest

P2 · Suited to: Claude Code · Origin: the content survey of 2026-12-18 · Claimed 2026-12-18 by Claude Code

On 2026-12-18, 52 currencies had under 400 characters of history and no quotation of their own: ALK, ARA, AWG, BOP, BRC, BRE, BRL, CLE, ECS,
FJD, IEP, ISJ, JMD, MKN, MZM, NAD, NIC, PEI, PES, ROL, SIT, SLE, SLL, SRG, TMM, UAH, UGS, UYP, UYU, X-ATC, X-ATK, X-AUP, X-BSP, X-EAS,
X-GHN, X-GRC, X-GRR, X-ICP, X-INF, X-JMP, X-KRY, X-NHF, X-NIR, X-NZP, X-PLM, X-ROE, X-ROU, X-TWL, X-VIR, X-XWP, YDD and ZMK.

**Done 2026-12-18 by Claude Code** (commit `R-118: …`; [report](investigations/R-118-fuller-histories/REPORT.md)): each of the 52 has passages of
its own in `scripts/data/sources/histories.ts`, from Wikipedia, central banks, governments and the IMF. Their text goes from 15,186 characters to
59,693; the shortest is 715. The Aruban florin is thin: its central bank's site has a bot check.

- **Question:** what does a reader need to know about each: why it was made, what it replaced, what happened to its value, how it ended?
- **Scope:** the text in `static/data/core/details.json` (its builder and sources, not the built file). Use the article section about that very
  currency where the article covers several, or quotations from central banks, laws and histories, as the 340 currencies that have them
  do. Both Nicaraguan córdobas and both modern drachmas come first: they have under 200 characters each. Out: new design.
- **Acceptance:** S1, S4, S5; each of the 52 covered, or listed with what was searched; licences recorded.
- **Authorized writes:** the task's folder, its entry here and its row in INDEX.md. Claude Code may also integrate findings that
  follow existing rules and decisions, with the checks in the sourcing guide. A new rule, a licence question or a choice between
  two defensible sources goes to the user first.

<a id="r-119"></a>

### R-119 · Currencies still missing: Asia and Africa

P3 · Suited to: Claude Code, Deep Research · Origin: [R-024](#r-024), [R-095](#r-095) (2026-12-18) · Claimed 2026-12-18 by Claude Code

A search of the catalogue's names and aliases on 2026-12-18 found none of these. Their details are leads, all unverified: Korea's mun, yang and
won before the Korean yen of 1910; Vietnam's cash coins before the piastre; Tibet's tangka and srang; Hyderabad's rupee; the Hejaz's and
Saudi Arabia's riyal before 1952; Ethiopia's birr before 1945; the Central Asian khanates' tenga; the Japanese issues of the
Netherlands Indies (R-095 has the doubtful figures).

- **Question:** for each, its dates, units, issuer, what it came from and became, and what it was worth: by its metal, a rate or prices.
- **Deliverables:** a list ranked by the evidence; for the best supported, proposed catalogue entries, links, values with tiers, a history, a
  symbol if one was in use, and a picture whose licence allows it. Add others found on the way.
- **Acceptance:** S1–S5; at least five proposed in full, or the searches that failed recorded.
- **Authorized writes:** the task's folder, its entry here and its row in INDEX.md. Which currencies to add, and their codes, is
  the user's decision: propose a ranked list with evidence before changing the catalogue.
- **Researched 2026-12-18 by Claude Code.** Nine proposals in seven places. Not proposed, for want of a usable rate: Vietnam's cash, the Central Asian
  tenga, Travancore's rupee, Kutch's kori, Katanga's franc, Biafra's pound and the Japanese issue of the Netherlands Indies.
  [Report](investigations/R-119-asia-africa-currencies/REPORT.md) · [Handoff](investigations/R-119-asia-africa-currencies/HANDOFF.md).
- **Integrated 2026-12-19 by Claude Code** (commit `R-119: …`), all nine, as the user decided: the rupees of Hyderabad (`X-INO`), Zanzibar (`X-TZZ`) and East Africa
  (`X-KER`), Zanzibar's ryal (`X-TZS`), Korea's yang (`X-KRJ`) and won (`X-KRW`), Ethiopia's birr of 1894–1936 (`X-ETM`), Tibet's tangka (`X-XTB`, issuer Tibet) and the
  Saudi riyal from 1928. Vietnam's cash and the Central Asian tenga go on as [R-124](#r-124).

<a id="r-120"></a>

### R-120 · Currencies still missing: Europe

P3 · Suited to: Claude Code, Deep Research · Origin: [R-024](#r-024), [R-096](#r-096) (2026-12-18) · Claimed 2026-12-18 by Claude Code

A search of the catalogue's names and aliases on 2026-12-18 found none of these. Their details are leads, all unverified: the Papal States' scudo
and lira; Sardinia-Piedmont's scudo and lira; Sicily's own money; Lombardy–Venetia's lira and florin; the Danzig gulden; the Saar's francs;
Fiume's krone; the Swiss cantons' money before the franc of 1850; Norway's money before 1816; Ukraine's of 1917–1920 (R-096).

- **Question:** as R-119. Check first that an existing currency doesn't already stand for it (the Danish and Swiss ones may).
- **Deliverables:** as R-119.
- **Acceptance:** S1–S5; at least five proposed in full, or the searches that failed recorded.
- **Authorized writes:** the task's folder, its entry here and its row in INDEX.md. Which currencies to add, and their codes, is
  the user's decision: propose a ranked list with evidence before changing the catalogue.
- **Researched 2026-12-18 by Claude Code.** Eight currencies proposed in seven places. Not proposed: the Saar's francs (the French franc),
  Fiume's krone and Ukraine's money (no usable rates), the Swiss cantons' (`CHF` covers the main one), Norway's (Danish money, which the app has).
  [Report](investigations/R-120-europe-currencies/REPORT.md) · [Handoff](investigations/R-120-europe-currencies/HANDOFF.md).
- **Integrated 2026-12-18 by Claude Code** (commit `R-120: …`), as the user decided: the Danzig gulden (`X-PLD`, with Danzig's own prices, `PL-DZ`), the
  Roman scudo (`X-ITR`), the Papal lira (`X-ITH`), the Sardinian lira (`X-ITS`), the Maltese scudo (`X-MTS`) and the Lombardo-Venetian lira (`X-ITV`).
  The user left the Montenegrin perper and the Sicilian onza for later: [R-122](#r-122).

<a id="r-121"></a>

### R-121 · A second picture for currencies that have only one

P3 · Suited to: Claude Code · Origin: the content survey of 2026-12-18 · Claimed 2026-12-18 by Claude Code

On 2026-12-18, 148 currencies had a single picture of their money (flags aside), and 89 of those were in use for ten years or more: the UAE
dirham, taka, Barbadian dollar, Turkish lira and South Korean hwan among them.

**Done 2026-12-18 by Claude Code** (commit `R-121: …`; [report](investigations/R-121-second-pictures/REPORT.md)): 73 of the 89 have a second picture. X-AFR is
R-086's. 15 are left with one, and the report says what was searched for each: X-EGG, X-BMC, X-GWR, X-STR, X-STE, GWE, MZN, MZM, BGL, BGM, BGN, MLF, SDG, X-TTD, AON.

- **Left for later:** the Technoseum's CC0 coins of 1952, 1962 and 1974 for BGM and BGL, when its server answers; Commons's full-text search for GWE, MLF, BGM, BGL and MZN, which was too busy twice.
- **Decided by the user, 2026-12-19:** photographs that a dealer licenses freely itself may be used. GQE and X-SOR were added after that.
- **Decided by the user, 2026-12-19:** Commons's "Attribution" licence is accepted, with the holder named in the credit. GNS was added after that.
- **Question:** for each of the 89, longest in use first, a second picture that shows something else: a coin where there is a note, or another period.
- **Scope:** the rules of [scripts/pictures/README.md](../../scripts/pictures/README.md) and decision D15 (docs/spec.md). Out: currencies
  with no picture, and missing centuries, which are R-086's; R-086's dead ends.
- **Acceptance:** S1, S4; each file's licence, source page and date shown; the currencies left with one picture listed with what was searched.
- **Authorized writes:** the task's folder, its entry here and its row in INDEX.md. Claude Code may also integrate findings that
  follow existing rules and decisions, with the checks in the sourcing guide. A new rule, a licence question or a choice between
  two defensible sources goes to the user first.

<a id="r-122"></a>

### R-122 · The Montenegrin perper and the Sicilian onza

P3 · Suited to: Claude Code, Deep Research · Origin: [R-120](#r-120), left for later by the user (2026-12-18)

**Handed off 2026-12-19 by Claude Code** ([report](investigations/R-122-perper-onza/REPORT.md), [handoff](investigations/R-122-perper-onza/HANDOFF.md)). Both can be
added, if the user decides so. The onza held about 57.8 g of fine silver; Liganda's 62 g is an error, and Commons has a free picture. Paper perpera went at two to the krone from 16 June
1916, by the occupation army's order. No yearly value was found for 1915. Found on the way: the app's Neapolitan ducat may be 2.4% to 3.3% low in silver for 1784–1817.

**Integrated 2026-12-19 by Claude Code** (commit `R-122: …`), both, as the user decided: the onza (`X-ITO`), 57.79 g of silver, B; the perper (`X-MEP`), C, with no value for 1915 or 1918. **2027-01-01 (R-174):** the user decided to fill 1918, at the occupation's rate (D). 1915 was filled the next day, at their request, from the price of gold coins (D).

**Strengthened 2026-12-19 by Claude Code:** Bianchini (1841) extends the onza to 1735–1839 and confirms its fineness, and both currencies have a sign from their own country's writing. Still no value for the perper in 1915 or 1918.

R-120 drafted both entries ([report, §§6–7](investigations/R-120-europe-currencies/REPORT.md)); neither was added. The perper (1906–1918) can be
valued only to 1914, at par with the Austrian krone. The onza (1785–1820) has two sources for about 57 g of silver and one, Liganda, for 62 g, and no
picture with a free licence.

- **Question:** what was the perper worth in 1915–1918, in kronen or at Cetinje's or Vienna's rates? Which silver is right for the onza, and is
  there a picture that may be used?
- **Leads (unverified):** Wikipedia's two paper perpera to the krone in 1917; Fabris (2015) on the perper, which cbcg.me would not serve to a script, so a
  person would have to save it; the Sicilian mint ordinance of 22 July 1785 itself.
- **Acceptance:** S1–S5; for each, an entry ready to add, or what was searched.
- **Authorized writes:** the task's folder, its entry here and its row in INDEX.md. Adding either currency is the user's decision.

<a id="r-123"></a>

### R-123 · Three sources for each older currency's sign

P3 · Suited to: Codex or Claude Code · Origin: the user, 2026-12-18 · Claimed 2026-12-18 by Claude Code

`CITED_SYMBOLS` (scripts/data/overrides.ts) gives most older currencies' signs a single source. One source can mislead: Morocco's
"D. H." turned out to be one author's shorthand.

- **Question:** for each entry, two more documents, so that it reaches the standard R-056 uses: three documents from two or more
  publishers, each opened, with the sign beside an amount. Here they must also be of the currency's own years and country, with
  both official (laws, gazettes, government tables) and private ones (newspapers, advertisements, price lists).
- **Scope:** writing printed in the ruling country counts if it was written in the territory, made for its government, or is the
  issuer's own decree (the user, 2026-12-18). Ancient and medieval units may not reach three; say what was searched.
- **Deliverables:** `also` entries (it takes a list). If the documents disagree, the most usual form becomes the sign, and `note`
  names the other.
- **Acceptance:** S1, S4, S5; the page image checked, not only the text layer.
- **Done 2026-12-18:** three each for X-PLL, YUD, X-AHK, X-LTS, X-CSO, X-CSR, X-DET, X-DES, BOL, X-RSN, X-RUE,
  X-SUL, X-NOR, X-ITS, X-PLB, X-SUB and BGM; three for X-LVT, X-FIR, X-YUA, X-ROE and X-HUK, which still lack an official one.
  Two for:
  - X-SOR, whose official port charges head the column "R. b." but write "Rp. 0,25" in a sentence;
  - X-PLD, X-PLO, X-YUF, X-GTP, X-NIR, X-DKR and X-PLG, which have an official source, and need another private one;
  - X-PYP, X-UYN and X-LUR, both sources official;
  - X-EER, X-SER, BGO and X-GRR, which need an official one.
- **Checked 2026-12-19, no change:** X-SUL stays `руб.`; "р." is the short form of price lists, and Krokodil no. 8 of 1949 prints
  both. X-YUA stays `Din`; "din." is the rarer form (5 to 64 in Socijalna misao, 11 to 37 in the congress book of 1937).
- **Beware:** the sermons of Petar Danov on the Internet Archive (`Besedi-Petar-Danov-1937`) are a modern resetting, not print of the
  1930s; `graficki_almanah_1926-jakov_keimel` gives wages of 1933, so it isn't of 1926.
- **Not counted:** Stern's _Die Arbitrage_ (Leipzig, 1911) for X-AHK and the Gazeta Lwowska of 1831 for X-PLO, printed abroad;
  Paraguay's Revista mensual of 1896, whose trade figures are in gold pesos.

- **2026-12-24 by Claude Code:** the batch in R-056 came in with three documents each for CLE, BRB, BRE, BRZ, HTG, X-SKD,
  X-NFP, X-GBP-AU, X-AUP, X-IDP, X-DZR and X-TNF. The three
  documents cited for CLE are all from _La Nación_; the audit file also counts bcn.cl and leychile.cl, so CLE meets the
  standard. The entries that had one source before that day, about 200, are still to do.

- **2026-12-24 by Claude Code (codes A to X-F):** about 65 currencies gained documents of their own country and years. The count
  is by country and symbol: 262 pairs are verified, where 233 were. Signs changed on at least two documents: TWD `NT$`
  (was `$`), WST and TOP `$`, TND `DT` in French-language print, SSP `SSP`, BYN `руб.` before the sign of 2026, VEF `Bs.F.`,
  X-CNU `元`, X-DEG and X-DEP `M` (were the script `ℳ`), X-CWG `ƒ`. The form replaced stays in the note.
  - **Left with one or two documents:** NLG, PTE, TND, LYD, CLF, CUP, JOD, MKN, MOP, VEF, X-ARE, X-ARC, X-CAP, X-BCD, X-COB,
    X-CWG, X-ATK, X-DEB, X-DEI, X-DEN, X-DEG, RHD, ZWD, ANG, GWE, MAF, LUF, UYP and ILR among them. TZS has one press group.
  - **Chinese and Korean dailies:** archive.org holds long runs of them, and the front page prints the paper's price.
    X-CNU takes `元` (was `¥`) from three of 1935 and 1946; X-CNF and X-CNR have a second one each. The same runs should give
    X-CNM, X-CNN, X-CNJ and KRO (`tongailbo-*`, `chosun-ilbo-*`) their third. No Korean issue there is of KRH's years.

- **2026-12-24 by Claude Code (second pass, signs2):** verified pairs went from 292 to 359; each citation is in `CITED_SYMBOLS`.
  - **Dates put right:** X-XCA `ps.` (was `$`) and X-UAN, whose documents were not of the currency's years.
  - **Signs changed, to the form the documents use most:** ADP `PTA`, ANG `NAf`, ARL `$`, CUC `CUC`, KPW `원`, MOP `MOP`, MTP `£`,
    MVR `MVR`, SOS `Sh. So.`, SRG `Sf`, TZS `Sh`, X-BCF and X-FRR `fr.`, X-CNN `元`, X-EEM `Emk.`, X-OTL `Ltq.`, and ZWD, X-ZWN
    and ZWR `$`.
  - **Good runs of priced print:** archive.org's `usda-nurseryandseedcatalog` collection (nursery price lists of Vienna, Tunis,
    Casablanca, Erfurt); epa.hu (Hungary); ahira.com.ar (Argentine magazines); sitiosdememoria.uy (Uruguay); joradp.dz (Algeria's
    official journal); kaowarsom.be (Belgian Congo's); consellgeneral.ad (Andorra's laws).
  - **Still one publisher:** AOR, SOS, LUF, XEU, X-FJP, X-DZF, X-TZZ, ADP, X-BCF, X-EEM, X-MWP and X-NJC among them. The audit file
    has each pair's documents.
  - **Leads:** X-NHF is written "FNH" in the New Hebrides Condominium Gazette (1974 no. 11, 1977 no. 3), seen in search results
    only; paclii.org refuses plain requests, so a browser would do. GWE: _Boletim Cultural da Guiné Portuguesa_ nos 41, 42 and 44
    (`dli.ernet.448000`, `448002`, `448003`). X-LYP: the National Bank of Libya's statements of 1960 on lawsociety.ly write "ج.ل" by
    the search results; the site answers 403.
  - **Dead ends:** gazettes.africa has closed (its archive answers 401); zambialii.org answers 403; the central bank of Peru and
    zakon.rada.gov.ua have bot checks. Two Belgian Congo school rules on archive.org are modern retypings. The colonial American
    newspapers' text layers do not catch `£`.

- **2026-12-25 by Claude Code (third pass, signs3):** X-HIP, X-VEV, X-COB, X-PTR and X-HNP now have three documents from two or more
  publishers. X-IEO has two. X-FJP has three, all from Suva's government printer, so it still needs a private one.
  - **Not counted:** the Providence Library's catalogue (1768) for X-RIC, whose prices are headed "Sterl."; a New York pamphlet of
    1770 for X-NYC, whose sums are Connecticut's and in sterling; the Handbuch für Künstler (1819) for X-DEI, whose entry ends in 1750.
  - **Lead:** X-RUA: Записки и замечания о Сибири (Moscow, 1837, archive.org `byt1837` n21) prices goods in "р.", by its text layer;
    the image was not checked.

- **2026-12-25 by Claude Code (fourth pass, signs4):** these pairs now have three documents from two or more publishers: RHD, X-VEL, XEU, GWE,
  LUF, XOF in Guinea-Bissau, X-BMP, XPF in Wallis and Futuna, RUR, X-MUD, X-NYC, X-IEO, CUP, X-CWG, X-PAC, SOS, JOD and X-DEI. X-ZMP has two.
  - **Good runs:** _Nô Pintcha_ (Bissau, 1975–2000, on the University of Lisbon's site), _Halgan_ (Mogadishu, on marxists.org), forum.lu (Luxembourg),
    mozambiquehistory.net (Maputo press), Wallis and Futuna's official journal, _Amigoe di Curaçao_ (archive.org).
  - **Taken out:** EEK's court decision of 2005, as riigiteataja.ee's robots.txt closes its court decisions to programs and the quotation held a bank account number. EEK has two documents left.
  - **Still one publisher:** ADP, AOR, X-DZF, X-FJP, X-NJC, X-TWL, X-TZZ and MZE, whose third document is a state leaflet of 16 June 1980.
  - **Not counted:** _Gallery_ (Harare, 1994) for X-ZWF, the dollar of 2009; the Providence Library's catalogue again for X-RIC ("Sterl. Cost");
    _Записки и замечания о Сибири_ (1837) for X-RUA, which writes "5 р.", not `руб.` (page image read).
  - **To put right:** one of MKN's two documents is a fuel price of 2026, outside the currency's years (1992–93).
  - **Leads:** X-CZB: a list of books by Orbis (Prague, 1941, `vzpouraevropyzak00vajt` n71) prices them "K 9.—"; it is occupation propaganda, so the
    user should decide. X-ATK has two documents; Vienna booksellers' catalogues of 1922 are at Heidelberg, behind a bot check. X-DZF: `IA41546524_0060` (1961),
    n14, "300 NF en Algérie", place of printing unknown. X-FJP: _The Cyclopedia of Fiji_ (1907), private but printed in Sydney.
  - **Dead ends:** zn.ua's articles of 1995 write "карбованцев" in full (UAK). dw.angonet.org bars Claude. lawsociety.ly answers 403. The gazettes of the
    New Hebrides are on hosts of paclii.org, which refuses plain requests.

<a id="r-124"></a>

### R-124 · Vietnam's cash and the Central Asian tenga

P3 · Suited to: Claude Code, Deep Research · Origin: [R-119](#r-119) (2026-12-19)

**Handed off 2026-12-19 by Claude Code** ([report](investigations/R-124-vietnam-cash-tenga/REPORT.md), [handoff](investigations/R-124-vietnam-cash-tenga/HANDOFF.md)). Both can be added, if the
user decides so. The cash is one currency, the quan of 600 zinc cash, with dated rates for 1839 to 1934: its 4 to 12 strings were different years,
provinces and seasons. The tenga is three currencies. Bukhara's was about 20 kopeks to the 1880s and 15 from April 1901, when Russia fixed it.
Khiva's and Kokand's were about 20, on thinner evidence.

**Integrated 2026-12-19 by Claude Code** (commit `R-124: …`), all four, as the user decided: the quan (`X-VNQ`) and the tengas of Bukhara (`X-UZB`), Khiva (`X-UZV`) and Kokand (`X-UZQ`).
A second search gave Khiva rates for 1819, 1858 and 1873–75, and found the Russian decree of 1869 that fixed the tenga at 20 kopeks. Still open: the quan in 1915–20 and 1930–31, and Bukhara's tenga after 1918.

**The limits, 2026-12-19:** more rates for all but Kokand, at C and D; prices for the piastre 1910–42 and for Bukhara's tenga 1862–71; a coin for Khiva ([report](investigations/R-124-vietnam-cash-tenga/REPORT.md#third-pass-the-gaps-prices-and-khivas-coin-2026-12-19)).
Mirza Salimbek's chronicle then gave Bukhara's rate for 1917–18, and an archive file that for 1896.
Lead: the edition of another Bukharan chronicle, with prices and the tenga's rate for 1901–22. It isn't Salimbek's.
The _Bulletin économique de l'Indochine_ then gave the quan's rate in Tonkin for 1900–1912, and other books and press cuttings 1899, 1913–14, 1932 and 1938–39. The yearbooks of statistics then gave 2 strings for 1921–29, and Kostenko (1870) and _Russkii vestnik_ (1902) two more years for Khiva; Lansdell (1885) and an article of 2025 then gave 1882 and 1898, with 1876–81 between equal rates. Pochekaev (2020) gave 1890–1901 (D). Nebolsin (1856) gave all three tengas about 1850, and Bukhara's state plan of 1923 the paper tenga in 1919; years between close rates were then filled at D. The _Turkestan Collection_ (594 volumes, archive.org) gave market rates for Bukhara in 1877–87, Khiva in 1838 and 1894–1902 and Kokand in 1841, but no monthly series. White (1823), Crawfurd (1830) and Meyendorff (1826) gave the quan for 1819–22 and Bukhara for 1820; Bukhara’s 1821–33 and 1835–40 are estimates (D). La Bissachère (1812), Roberts (1837), Itier (1853) and Gutzlaff (1849) then gave the quan about 1812 and in 1833, 1845 and 1849, with estimates between, and Basiner (1848) Khiva in 1842. Launay (1893), Luro (1878), Grammont (1863) and Benoist (1874) gave it for 1858–62 and 1871, with estimates to 1895 and for 1935–37. Launay also gave Tonkin about 1850, and Viénot (1883) Haiphong in 1882, and Toda (1882) the open ports in 1881; 1930–31 stay empty. Izzet Ullah (1843) then gave Bukhara and Kokand in 1813, and Potanin a check on Kokand for 1829–40. UNESCO’s history of Central Asia (2003) gave the coins of Bukhara from 1785 and Kokand to 1822, and Basiner’s white tenga Khiva in 1843–49 (all D). The last empty years, the quan in 1930–31, Kokand in 1814–21 and Bukhara in 1785–90 and 1920, are estimates at D. The quan now follows Annam from 1895, so the step from 2 to 7 strings in 1932 is gone. Nothing dated was found for the quan in 1915–20 (an estimate, D) or 1930–31. Lead: its no. 68 (1907), p. 849, "La question des sapèques au Tonkin", which HathiTrust doesn't have.

R-119 found no usable rate for either ([report, "Gaps"](investigations/R-119-asia-africa-currencies/REPORT.md#gaps-not-proposed)). The cash passed at 4 to 12 strings a piastre by
metal and year, all from Wikipedia. The Bukharan tenga has 5d., 20 kopeks and 15 kopeks, undated.

- **Question:** what were they worth, in which years and which metal?
- **Leads (unverified):** the _Note sur la circulation monétaire_ of 1894 for the cash; Russian sources for the tenga of Bukhara, Khiva and Kokand.
- **Acceptance:** S1–S5; for each, an entry ready to add, or what was searched.
- **Authorized writes:** the task's folder, its entry here and its row in INDEX.md. Adding either is the user's decision.

<a id="r-125"></a>

### R-125 · Events for European currencies that have ended

P2 · Suited to: Claude Code · Origin: the content survey of 2026-12-19 · Claimed 2026-12-19 by Claude Code

On 2026-12-19, 76 European currencies that ended in 1800 or later had no event on the lineage timeline: ADP, ALK, BAD,
BAN, BGM, BYB, CSD, DDM, HRD, LTT, LVR, MCF, MDC, MKN, MTP, SUR, UAK, X-AHK, X-ALF, X-ATK, X-ATT, X-CZB, X-DEA, X-DEG,
X-DEH, X-DEP, X-DES, X-DET, X-DKC, X-DKR, X-EEM, X-ESB, X-ESE, X-ESV, X-ESY, X-EUA, X-GRP, X-HRN, X-HUK, X-HUP, X-ITH,
X-ITM, X-ITN, X-ITR, X-ITS, X-ITV, X-LTA, X-LTS, X-LVU, X-MTS, X-NOR, X-PLB, X-PLD, X-PLG, X-PLM, X-PLO, X-PTI, X-ROU,
X-ROW, X-RSO, X-RUA, X-SER, X-SKS, X-SUA, X-SUB, X-SUC, X-SUD, X-UAO, X-XFL, X-XTF, X-XVL, X-YUA, X-YUG, X-YUO, XEU,
YUR.

- **Question:** for each, when was it pegged, devalued, revalued, floated, made inconvertible or moved to another
  standard, where that made no new currency?
- **Scope:** In: each one's whole life, the best known first. Out: changes of currency, which are the lineage's; a
  kind of event the app doesn't have.
- **Acceptance:** S1–S5; each has an event with a checked quote, or a line saying why it has none.
- **Authorized writes:** the task's folder, its entry here and its row in INDEX.md. Claude Code may also integrate
  findings that follow existing rules and decisions, with the checks in the sourcing guide. A new rule, a licence
  question or a choice between two defensible sources goes to the user first.

**Done 2026-12-19 by Claude Code** (commit `R-125: …`): [report](investigations/R-125-ended-europe-events/REPORT.md). 116 events are in the app, for 64 of the 76
currencies and two other Yugoslav dinars, in `scripts/data/currency-events-ended-europe.ts` (33 at A, 82 at B, 1 at C). The report gives the reason for each of the other 12:
11 have nothing to mark, and in one no step stands out. The Slovak koruna's rate for 1939–40 was corrected to 11.62. Bosnia's official rates of 1992–94 were found on 2026-12-25, in a thesis that prints Kreso's table of the National Bank's rates; they replaced Liganda's two pegs of 1993, which were wrong. Still open: Kreso's book itself, on paper.

<a id="r-126"></a>

### R-126 · Events for Asian and African currencies that have ended

P2 · Suited to: Claude Code · Origin: the content survey of 2026-12-19 · Claimed 2026-12-19 by Claude Code

On 2026-12-19, 106 Asian and African currencies that ended in 1800 or later had no event on the lineage timeline: AOK,
AZM, GEK, GNS, GQE, GWE, KRH, KRO, MVP, MZE, RHD, SDD, TJR, TPE, X-AFR, X-AOE, X-AOG, X-AOM, X-AOP, X-CNF, X-CNG,
X-CNJ, X-CNL, X-CNM, X-CNN, X-CNR, X-CNT, X-CNU, X-CNW, X-CVR, X-DZF, X-EAF, X-EAS, X-EGQ, X-ERT, X-ETM, X-GBP-ZA,
X-GHA, X-GNR, X-GUR, X-GWR, X-HKJ, X-IDP, X-INE, X-INF, X-INH, X-INM, X-INO, X-INP, X-INW, X-IRQ, X-IRT, X-JPM, X-JPR,
X-KER, X-KHL, X-KPA, X-KRJ, X-KRW, X-KRY, X-LAL, X-LKR, X-LRK, X-LSP, X-MAR, X-MLC, X-MMJ, X-MUD, X-MYD, X-MYJ, X-MZR,
X-NGC, X-NIG, X-NPM, X-OMS, X-OTK, X-PHF, X-PHJ, X-REF, X-RHP, X-RNP, X-RUS, X-SKD, X-SOM, X-SOR, X-SRP, X-STE, X-STR,
X-SVP, X-THS, X-TNR, X-TWL, X-TWY, X-TZR, X-TZS, X-TZZ, X-USD-ZW, X-VNL, X-XMB, X-XTB, X-XWP, X-ZAR, X-ZWF, YDD, ZRN,
ZWR. Another 57 in the Americas and Oceania are left for a later task.

- **Question:** as R-125.
- **Scope:** as R-125. The colonial and occupation currencies were mostly pegged, so their pegs come first.
- **Acceptance:** as R-125.
- **Authorized writes:** the task's folder, its entry here and its row in INDEX.md. Claude Code may also integrate
  findings that follow existing rules and decisions, with the checks in the sourcing guide. A new rule, a licence
  question or a choice between two defensible sources goes to the user first.

**Done 2026-12-19 by Claude Code** (commit `R-126: …`): [report](investigations/R-126-asia-africa-events/REPORT.md). 188 events for 85 of the 106 are in the
app, in `scripts/data/currency-events-asia-africa.ts` (56 at A, 130 at B, 2 at C). The report says why each of the other 21 has none, and where the main
source, Schuler's tables, was found wrong. The currency
boards' own laws, from Johns Hopkins's archive, were added the same day.

<a id="r-127"></a>

### R-127 · Coins and banknotes of the currencies in use

P2 · Suited to: Claude Code · Origin: the content survey of 2026-12-19 · Claimed 2026-12-19 by Claude Code

The app lists a currency's coins and notes from its Wikipedia infobox (`scripts/data/denominations.ts`). On
2026-12-19, 69 currencies in use had no list: AFN, ALL, AWG, BIF, BOB, BRL, BWP, BZD, CDF, CHF, CLP, CRC, CUP, DJF,
DKK, EGP, ERN, ETB, FKP, GMD, GNF, GTQ, GYD, HNL, ILS, ISK, JMD, JOD, KES, KMF, KRW, LAK, LKR, LSL, MUR, NAD, NGN,
OMR, PAB, PGK, PHP, PLN, PYG, QAR, RSD, RWF, SCR, SDG, SHP, SOS, SRD, SSP, STN, SYP, SZL, THB, TTD, TZS, UAH, UGX,
UYU, VES, WST, XAF, XCD, XCG, XOF, XPF, YER.

- **Question:** which coins and notes does each have now, and which are common, rare or withdrawn?
- **Scope:** In: today's coins and notes, from the central bank or mint first. Find out first why each is missing: the
  builder may fail to read an infobox that has them. Out: commemorative pieces; ended currencies.
- **Acceptance:** S1–S5; each has a list with its source and the date it was read, or a line saying why not.
- **Authorized writes:** the task's folder, its entry here and its row in INDEX.md. Claude Code may also integrate
  findings that follow existing rules and decisions, with the checks in the sourcing guide. A new rule, a licence
  question or a choice between two defensible sources goes to the user first.

**Done 2026-12-19 by Claude Code** (commit `R-127: …`): [report](investigations/R-127-coins-and-notes/REPORT.md). All 69 have a list. The builder did not read two of the
infobox's fields, nor infoboxes shared with older currencies; 33 older lists gained the half they lacked. 16 currencies have lists read from the issuer or Wikipedia's text, in
`scripts/data/sources/coins-and-notes.ts`. The user settled the rest on 2026-12-19: commemoratives have a heading of their own, and NGN's 1 and 10 kobo are listed with a note.

**Kenya, 2026-12-24 by Claude Code** (commit `R-127: …`): the 50 cents added as rare, 40/= as current and the coins withdrawn in 2010 as past, from the central bank's pages.

**Papua New Guinea and Guinea, 2026-12-25 by Claude Code** (commit `R-127: …`): the 1t, 2t and 2 kina coins, and the 25 and 50 franc notes, are now past. To do: Guinea's 50,000 franc note, in use from 4 January 2027.

<a id="r-128"></a>

### R-128 · Fuller histories for the next 57 shortest

P2 · Suited to: Claude Code · Origin: the content survey of 2026-12-19 · Claimed 2026-12-19 by Claude Code

On 2026-12-19, 187 currencies had no quoted passage of their own. Of these, 57 have under 700 characters of text: KWD,
SVC, ARM, HRK, ARL, X-MWP, X-HUP, SRD, TPE, X-HTA, X-HTB, X-PTR, X-NGP, X-XWD, DDM, BSD, X-SKS, KRW, X-KPA, LVL, SSP,
X-CLS, JOD, GNS, X-NYC, EGP, TRL, TRY, X-EGQ, BND, MGA, LSL, MTL, AFA, AFN, ETB, ILS, PTE, STD, X-ZAP, XPF, X-PGM,
X-LKR, LBP, BYB, BYN, BYR, MOP, X-CNR, CSD, RSD, X-RSN, X-RSO, BBD, TOP, X-SCC, MMK.

**Done 2026-12-19 by Claude Code** (commit `R-128: …`; [report](investigations/R-128-fuller-histories/REPORT.md)): each of the 57 has passages
of its own in `scripts/data/sources/histories.ts`. Their text goes from 33,623 characters to 86,653; the shortest is the Argentine Peso Ley (1970–1983)'s (993).
Each has at least one source other than Wikipedia. Timor's escudo was corrected from Portugal's decrees: from 2 January 1960 at 6.25 to the pataca,
not 1959 at 5.6.

- **Question:** as R-118: why each was made, what it replaced, what happened to its value and how it ended.
- **Scope:** as R-118, in `scripts/data/sources/histories.ts`, in the sources' own words. Central banks and laws
  first; Wikipedia only where nothing better is open.
- **Acceptance:** S1, S4, S5; each covered, or listed with what was searched; licences recorded.
- **Authorized writes:** the task's folder, its entry here and its row in INDEX.md. Claude Code may also integrate
  findings that follow existing rules and decisions, with the checks in the sourcing guide. A new rule, a licence
  question or a choice between two defensible sources goes to the user first.

<a id="r-129"></a>

### R-129 · Currencies still missing: the Americas and Oceania

P3 · Suited to: Claude Code · Origin: the content survey of 2026-12-19 · Claimed 2026-12-19 by Claude Code

**Handed off 2026-12-19 by Claude Code** ([report](investigations/R-129-americas-oceania-currencies/REPORT.md), [handoff](investigations/R-129-americas-oceania-currencies/HANDOFF.md)). Seven are drafted in full, if the
user decides so: Nova Scotia's dollar and pound, Buenos Aires's paper peso, Prince Edward Island's pound, New France's livre to 1717, Suriname's
card-money guilder and the Republic of Texas's dollar. The silver pesos of Peru, Central America and Colombia need more work. Nothing usable was found for Samoa, Tahiti or French Guiana.

**Integrated 2026-12-19 by Claude Code** (commit `R-129: …`), all seven, as the user decided: Nova Scotia's pound (`X-NSC`) and dollar (`X-NSD`), Prince Edward Island's pound (`X-PEC`), New France's livre
(`X-CAL`, to 1840), Buenos Aires's paper peso (`X-ARC`), Suriname's card money (`X-SRC`, from 1761) and the Republic of Texas's dollar (`X-TXD`, joined to the US dollar in 1846). The pesos go on as [R-136](#r-136).
The missing years were filled the same day, all but Suriname's 1803–05, 1808–10 and 1815 ([handoff, "Review"](investigations/R-129-americas-oceania-currencies/HANDOFF.md)).

**Oceania revisited 2026-12-19:** the Fijian pound (1930–66) and the New Hebrides franc (1941–45) filled and corrected. Samoa and Tahiti used foreign coin, so neither needs a currency. New South Wales currency
(1800–1829, `X-AUC`) added as the user decided, with the holey dollar and the dump. Tonga's 1936 is filled (C): its pound was fixed to Australia's under an act of 1935. A rate for Japan's Oceania pound was not found.

R-119 and R-120 covered Asia, Africa and Europe. A search of the catalogue's names and aliases on 2026-12-19 found
none of these. Their details are leads, all unverified: New France's card money and livre; the Republic of Texas's
dollar; the Central American Republic's real; Gran Colombia's and New Granada's money; Buenos Aires's paper peso; the
Dutch West Indies' guilders before the Antillean one; German Samoa's mark; Tahiti's money.

- **Question:** for each, its dates, units, issuer, what it came from and became, and what it was worth: by its metal,
  a rate or prices. Check first that an existing currency doesn't already stand for it.
- **Deliverables:** a list ranked by the evidence; for the best supported, proposed catalogue entries, links, values
  with tiers, a history, a symbol if one was in use, and a picture whose licence allows it. Add others found on the
  way.
- **Acceptance:** S1–S5; at least five proposed in full, or the searches that failed recorded.
- **Authorized writes:** the task's folder, its entry here and its row in INDEX.md. Which currencies to add, and their
  codes, is the user's decision: propose a ranked list with evidence before changing the catalogue.

<a id="r-130"></a>

### R-130 · Currencies still missing: before 1800

P3 · Suited to: Claude Code · Origin: the content survey of 2026-12-19

**Handed off 2026-12-19 by Claude Code** ([report](investigations/R-130-before-1800-currencies/REPORT.md), [handoff](investigations/R-130-before-1800-currencies/HANDOFF.md)).
Eight currencies are drafted in full, ranked: Yuan paper money, the Reichsthaler, the Lübeck mark, the lion dollar,
the Prague groschen, the Prussian mark, the Almoravid dinar and the Vijayanagara pagoda. The Conventionsthaler is
already covered by `X-ATT` and `X-AHG`. Aegina, Corinth and Tyre wait for a published fineness.

**Integrated 2026-12-19 by Claude Code** (commit `R-130: …`): the user chose all eight, `X-CNZ`, `X-DEI`, `X-DEL`, `X-NLL`,
`X-CZG`, `X-PLT`, `X-XAM` and `X-INY`. The Prussian mark's units, sign, end and picture were settled first. Still open, in the
handoff's review: the Prague groschen's silver rests on a chart, with no value for 1427–68; Pošvář (1981) backs it for 1384–1407 and 1469. The Lübeck mark's 1609–1724 was added later the same day, by Hamburg's
thaler rate and standards.

The catalogue's older money follows a few chains (Rome, Byzantium, the caliphates, England, France, Italy, Spain). A
search of its names and aliases on 2026-12-19 found none of these. Their details are leads, all unverified: the Prague
groschen; the Reichsthaler and the Conventionsthaler; the Lübeck and Teutonic Order's marks; Ragusa's money; the Swiss
cantons' money; the Almoravid and Almohad dinars; the crusader states' bezants; Trebizond's aspers; the Visigothic
tremissis; the coins of Aegina and Corinth; the Vijayanagara pagoda; the Yuan dynasty's paper money.

- **Question:** as R-129.
- **Deliverables:** as R-129. Read R-043's verdicts first, and prefer open sources for weight and fineness.
- **Acceptance:** as R-129.
- **Authorized writes:** the task's folder, its entry here and its row in INDEX.md. Which currencies to add, and their
  codes, is the user's decision: propose a ranked list with evidence before changing the catalogue.

<a id="r-131"></a>

### R-131 · The Neapolitan ducat's silver, 1784–1817

P3 · Suited to: Claude Code · Origin: [R-122](#r-122)

The app gives the ducat 18.5 g of fine silver for 1759–1817. Liganda and Carboneri give more from 1784. Find which is right, against an independent assay.

**Handed off 2026-12-19 by Claude Code** ([report](investigations/R-131-neapolitan-ducat/REPORT.md), [handoff](investigations/R-131-neapolitan-ducat/HANDOFF.md)). The app is 2.4% to 3.2% too low.
The standards give 18.957 g for 1784–1794 and 19.119 g for 1795–1817, both tier B, and Kelly's assays of 1821 agree. The years 1749–1783 also look low, but their sources disagree: [R-132](#r-132).

- **Integrated 2026-12-19 by Claude Code** (commit `R-131: …`), as the user decided and as handed off. Golden tests pin 1784, 1790, 1794, 1795, 1805 and 1817.

<a id="r-132"></a>

### R-132 · The Neapolitan ducat's silver, 1734–1783

P3 · Suited to: Codex, Deep Research, Claude Code · Origin: [R-131](#r-131)

**Handed off 2026-12-19 by Claude Code** ([report](investigations/R-132-neapolitan-ducat-1734/REPORT.md), [handoff](investigations/R-132-neapolitan-ducat-1734/HANDOFF.md)). One standard held: 19.22 g a ducat, B, from 570 acini at the
fineness the decree of 20 December 1756 calls usual. The app is 3.8% to 6.4% too low. Nothing supports a change in 1759.

- **Integrated 2026-12-19 by Claude Code** (commit `R-132: …`), as the user decided and as handed off. Golden tests pin 1734, 1750, 1758, 1759 and 1783.

The app has 18 g of fine silver a ducat for 1734–1758 and 18.5 g for 1759–1783, from Italian Wikipedia ("Grano (moneta)"). Other evidence is higher but disagrees
([R-131's report, §4](investigations/R-131-neapolitan-ducat/REPORT.md)): Liganda has 19.568 g from the decree of 21 November 1749, Kelly's assay of the 12 carlini "before 1784" gives 18.916 g, and Carboneri, as
transcribed, gives a fineness that Kelly's assay contradicts.

- **Question:** what did the piastra and the ducat weigh, and how fine were they, from 1734 to 1783? Did anything change in 1759?
- **Leads (unverified):** the decree of 1749 itself; Carboneri's printed pages (1915, pp. 66–73), where the transcription's "oncie 10" may be 11.
- **Acceptance:** each standard with its dates, weight and fineness from a named source, read on the page and checked against an assay or a coin; or the reason it can't be settled.
- **Authorized writes:** the task's folder, its entry here and its row in INDEX.md.

<a id="r-133"></a>

### R-133 · Coins and banknotes of currencies that have ended

P3 · Suited to: Claude Code · Origin: [R-127](#r-127)

On 2026-12-19, 151 ended currencies had coins or notes in their article's infobox, in the fields `used_coins` and `used_banknotes`, which the app reads only for currencies in use.

- **Question:** for which is the infobox about that currency, and over which years were the pieces used?
- **Scope:** In: ended currencies whose infobox has either field. Out: infoboxes about another currency sharing the article (the złoty's, for the złoty of 1832).
- **Acceptance:** each has a list, or a line saying why not; the page doesn't present the pieces as in use today.
- **Authorized writes:** the task's folder, its entry here and its row in INDEX.md.

**Done 2026-12-24 by Claude Code** (commit `R-133, R-134: …`): [report](investigations/R-133-ended-coins-and-notes/REPORT.md). The fields now cover 170 ended currencies: 128 have a list, in
`scripts/data/sources/ended-coins-and-notes.ts`, and 42 a reason why not. The page says "Used 1959–1970", or "Formerly used" where no years are known. Where the article doesn't date the
pieces, the years are the currency's own, a default the table marks. All of it rests on Wikipedia; no issuer's page was checked.

<a id="r-134"></a>

### R-134 · Sub-units of currencies whose article is shared

P3 · Suited to: Claude Code · Origin: [R-127](#r-127)

16 currencies in use have no "Divided into" line: ALL, EGP, ETB, GNF, GYD, KMF, LAK, OMR, PHP, PLN, QAR, RSD, SYP, THB, TTD, UYU. `subunitsByCurrency` (`scripts/data/subunits.ts`) skips an
infobox shared with older currencies unless `INFOBOX_IS_ABOUT` names the currency. R-127 gave the coins and notes a wider rule: the infobox is about the currency in use whose ISO code it carries.

- **Question:** do those infoboxes give the right sub-units for today's currency?
- **Acceptance:** each has its sub-units, checked, or a line saying why not; a unit test; no other currency's sub-units change.
- **Authorized writes:** the task's folder, its entry here and its row in INDEX.md.

**Done 2026-12-24 by Claude Code** (commit `R-133, R-134: …`): [report](investigations/R-134-shared-subunits/REPORT.md). All 16 have their sub-units: the infobox's, or the article's text for six
whose infobox doesn't say that a unit is out of use. COP, DOP and SAR gain a line too: they had it until older currencies came to share their articles. No other currency's change.

<a id="r-135"></a>

### R-135 · Clio Infra's prices from 1948 against the UN's yearbooks

P1 · Suited to: Claude Code · Origin: [R-115](#r-115) (2026-12-19), where Nicaragua's hyperinflation was a year early; [R-102](#r-102) stopped in the mid-1940s

- **Question:** where do the years the app takes from Clio Infra after 1948 disagree with an independent series, and which is right?
- **Acceptance:** S1–S5; the economies compared, the disagreements, and a proposal for each.
- **Authorized writes:** the task's folder, its entry here and its row in INDEX.md.

**Done 2026-12-20 by Claude Code** (commits `R-135: …`; the user chose to apply all the corrections; [report](investigations/R-135-clio-prices-1948-2005/REPORT.md)). Most of about 45 economies agree. Wrong: Bolivia 1960 (prices before it 2.7 times too low),
Haiti 1949–53, Uruguay 1951–59, Iran 1953–54, Honduras 1951–59, Venezuela 1946–51 and 1964, Nigeria 1958–59 and Ghana 1962–63. Mauritius 1946–57 can be joined to its later prices.

<a id="r-136"></a>

### R-136 · The silver pesos of Peru, Central America and Colombia

P3 · Suited to: Claude Code, Deep Research · Origin: [R-129](#r-129) (2026-12-19), by the user's decision

**Handed off 2026-12-20 by Claude Code** ([report](investigations/R-136-silver-pesos/REPORT.md), [handoff](investigations/R-136-silver-pesos/HANDOFF.md)). Peru's, Central America's and Curaçao's pesos are ready to add, and Colombia's by extending `COP` back to 1819.
Peru and Colombia each had two silver pesos, of about 24.4 g and 18 g; the law of 1863 gave 0.8 of a sol to the lighter. The app's `COP` for 1837–1846 looks about a third too high. The Dominican pesos were added later (below).

**Integrated 2026-12-20 by Claude Code** (commit `R-136: …`), as the user decided: `X-PEP` (Peru, 1822–1863), `X-XCA` (Central America, 1824–1858) and `X-CWP` (Curaçao, 1799–1826) added; `COP` begins in 1819, and is 18.11 g of silver for 1826–1846, not 24.443.
The gaps were filled the same day: Peru's 1854–56 from US consuls (C), 1841–53 carried (D), and Central America to 1858 (C). The first Dominican peso (`X-DOR`, 1844–1861) was added too ([report, §7](investigations/R-136-silver-pesos/REPORT.md#7-the-gaps-second-pass)). So were the Dominican paper of 1865–1870 (`X-DOT`) and the silver peso of 1877–1905 (`X-DOS`), and then Venezuela's peso (`X-VEP`), Newfoundland's pound (`X-NFP`) and Peru's libra (`X-PEL`) ([report, §8](investigations/R-136-silver-pesos/REPORT.md#8-venezuela-newfoundland-and-perus-libra-2026-12-20)). The Peruvian sol's rates for 1875–1900 were filled the same day, with its paper money as `X-PEB` (report, §9). Peru's inca followed (`X-PEI`, report §10). A last sweep of the Americas and Oceania lists the currencies still missing (report §11).

The last of the region's missing currencies were added later the same day ([report, §12](investigations/R-136-silver-pesos/REPORT.md#12-the-rest-of-11-2026-12-20)): Bermuda's, New Guinea's and the Solomon Islands' pounds, Curaçao's guilder, British Columbia's and British Honduras's dollars, and the West Indian dollar of account. The index units of account followed, as the user decided ([§13](investigations/R-136-silver-pesos/REPORT.md#13-index-units-of-account-2026-12-20)): Chile's UF, Mexico's UDI, Uruguay's UI and UP, Colombia's UVR and UPAC, the SDR and Brazil's URV. Ecuador's UVC is derived from its rule (C). The last gaps followed ([§14](investigations/R-136-silver-pesos/REPORT.md#14-the-last-gaps-in-the-americas-and-oceania-2026-12-20)); Central America's reales after 1858 remain open. Years without rates were filled for Nicaragua, Uruguay, Guatemala, Salvador and Costa Rica ([§15](investigations/R-136-silver-pesos/REPORT.md#15-years-without-a-rate-2026-12-20)); Colombia, Paraguay and Costa Rica followed on 2026-12-24, with Colombia’s paper peso as `X-COB` ([§16](investigations/R-136-silver-pesos/REPORT.md#16-colombia-paraguay-and-costa-rica-2026-12-24)). Colombia's peso was moved to silver for 1876–85, as the user decided, and Paraguay 1876–79 and 1920–22 and Honduras 1871–78 were filled ([§17](investigations/R-136-silver-pesos/REPORT.md#17-colombias-silver-and-more-of-paraguay-and-honduras-2026-12-24)). Paraguay's 1860 was corrected and 1865–70 and 1890 filled ([§18](investigations/R-136-silver-pesos/REPORT.md#18-paraguays-war-notes-1860-and-1890-2026-12-24)). Paraguay 1861–64 and 1889 were updated, as the user decided, and Haiti's gourdes of 1842–80, Honduras 1870, Salvador's real of 1859–76 and the war years of Peru, Ecuador and Venezuela were filled ([§19](investigations/R-136-silver-pesos/REPORT.md#19-haitis-gourdes-the-first-world-war-and-other-years-without-a-rate-2026-12-24)), which lists what remains open.

The smaller currencies' missing years were searched on 2026-12-24 ([§20](investigations/R-136-silver-pesos/REPORT.md#20-the-smaller-currencies-missing-years-2026-12-24)): the Argentine real, the Danish West Indian rigsdaler (whose rate for 1819–48 was wrong) and ten others. Haiti's 1820–25, 1838–39 and 1841, Venezuela's 1915–17 and a corrected Bolivian 1917 followed on 2026-12-25 ([§21](investigations/R-136-silver-pesos/REPORT.md#21-haitis-early-gourde-venezuela-191517-and-bolivias-1917-2026-12-25)). Haiti's remaining years but 1868, the Dominican peso's of 1845–47 and 1859–60, Martinique's 1857 and Guadeloupe's 1856–57 were filled the same day, most of them with estimates between known rates ([§22](investigations/R-136-silver-pesos/REPORT.md#22-the-last-gaps-in-haiti-santo-domingo-and-the-french-antilles-2026-12-25)), which lists what is still open.

On 2026-12-25 ([§23](investigations/R-136-silver-pesos/REPORT.md#23-haitis-civil-war-cuba-18991914-and-the-american-states-2026-12-25)): Haiti's gourde through the civil war of 1867–69, from dated letters in the _New York Herald_
([haiti-1867-69.csv](investigations/R-136-silver-pesos/data/haiti-1867-69.csv)), Cuba's gold peso for 1899–1914, nine American states' pounds for 1784–93, and three colonies' pounds before 1789.

Later the same day ([§24](investigations/R-136-silver-pesos/REPORT.md#24-haiti-by-month-and-five-colonial-pounds-2026-12-25)): Haiti's 1868 and 1869 by month, from market letters in two Dutch papers as well as the _Herald_, and estimates for the years McCusker leaves out in five colonies.
The KB's open file of Dutch papers then gave August 1868, a firmer March 1869 and a sourced 1866 ([§25](investigations/R-136-silver-pesos/REPORT.md#25-haitis-letters-in-the-kbs-open-file-1866-and-186869-2026-12-25)).
On 2026-12-28 the pounds of seven American states gained their war years, 1775–83, from the states' own scales of depreciation, and Virginia's follows its paper in 1777–81 ([§26](investigations/R-136-silver-pesos/REPORT.md#26-seven-american-states-pounds-in-the-revolutionary-war-177583-2026-12-28)).
Still without a reading: Haiti in January, June and September 1868. Honduras's copper real (1832–62) and its peso of 1862 gained values on 2026-12-28 ([§27](investigations/R-136-silver-pesos/REPORT.md#27-hondurass-copper-money-183262-2026-12-28)). The Demerara guilder's 21 missing years between 1809 and 1837 and Haiti's gourde of 1884–89 followed the same day ([§28](investigations/R-136-silver-pesos/REPORT.md#28-the-demerara-guilder-180937-and-haitis-gourde-188489-2026-12-28)). Haiti's 1903, North Carolina's 1712–14 and 1716–21, New Jersey and Maryland in 1781, Suriname's 1803–05, 1808–10 and 1815 and the Dominican paper of 1866 came last ([§29](investigations/R-136-silver-pesos/REPORT.md#29-haitis-1903-and-the-last-gaps-2026-12-28)). New England's four pounds gained a value for each year of their paper money, 1703–64, and follow the states' scales in 1777–80, and Rhode Island's in 1786–89 ([§30](investigations/R-136-silver-pesos/REPORT.md#30-new-englands-paper-pounds-170364-and-177780-2026-12-28)). Still empty: Honduras 1863–69, Georgia in 1781 and South Carolina in 1781–82.

The app goes from the Spanish dollar, which it ends in 1821, to the national moneys of the 1850s to 1870s. Between them stood Peru's peso (1822–63), the Central American Republic's (from 1824) and
Colombia's (1819–37). R-129 has assays by Eckfeldt and Du Bois for each ([report, "Gaps"](investigations/R-129-americas-oceania-currencies/REPORT.md#gaps-not-proposed)).

- **Question:** what was each peso's legal weight and fineness, in which years, and what did it become, at what ratio?
- **Leads:** 10 reales of the peso to Peru's sol in 1863 (unverified); Central America's states after about 1838; more than one coin called a peso in Colombia between 1819 and 1839 (17.17, 24.59 and 15.69 g, derived).
- **Also:** the Curaçao piece of eight and the Dominican peso (1844–1905), which lack dates or rates.
- **Acceptance:** S1–S5; for each, an entry ready to add, or what was searched.
- **Authorized writes:** the task's folder, its entry here and its row in INDEX.md. Adding any is the user's decision.

<a id="r-137"></a>

### R-137 · Older currencies that lack a published fineness

P3 · Suited to: Deep Research, Claude Code · Origin: [R-130](#r-130) (2026-12-20)

**Done 2026-12-20 by Claude Code** ([report](investigations/R-137-older-fineness/REPORT.md), [handoff](investigations/R-137-older-fineness/HANDOFF.md)). The user chose all six that a fineness was found for: the crusader bezant, the Almohad dinar,
the staters of Aegina and Corinth, the Tyrian shekel and the Visigothic tremissis. Trebizond, Ragusa and the Song and Jin notes still lack a usable figure. Tyre's silver was
settled the same day from the York archive's measurements: 96.0%.

R-130 looked at these and could not propose them, mostly for want of one figure. What was found for each is in its
[report, "Not proposed"](investigations/R-130-before-1800-currencies/REPORT.md#not-proposed).

- **Question:** what fine metal did each hold, in which years, from a source that can be cited?
- **Wanting only a fineness:** the Aegina stater (12.57 g) and the Corinthian stater (8.42 g), both from Head; the Tyrian shekel (Wood, Ponting and Butcher, 2023, whose data archive may have it, not checked); the Almohad dinar (4.6 to 4.7 g).
- **Wanting weight and fineness:** the crusader states' bezants (Gordus and Metcalf), the Visigothic tremissis (Bartlett, Yoon and Pliego, 2017, not open), Ragusa's ducat before 1800, and Trebizond's aspers.
- **Not looked into:** the paper money of the Song and the Jin, before the Yuan's `X-CNZ`.
- **Left out:** the Swiss cantons' money, which R-120 set aside because `CHF` covers the main one.
- **Acceptance:** S1–S5; for each, an entry ready to add, or what was searched.
- **Authorized writes:** the task's folder, its entry here and its row in INDEX.md. Adding any is the user's decision.

<a id="r-138"></a>

### R-138 · Four more currencies from before 1800

P3 · Suited to: Claude Code · Origin: the user, after [R-137](#r-137) (2026-12-20)

**Done 2026-12-20 by Claude Code** ([report](investigations/R-138-pre-1800-second/REPORT.md), [handoff](investigations/R-138-pre-1800-second/HANDOFF.md)). All four were added at the user's word: the Spanish real de
vellón (1497–1864), the Kraków grosz (1369–1496), the Piedmontese lira (1755–1816) and the drachma of Roman Egypt (20–296 CE), valued at a quarter of the denarius, its official rate, by the user's choice.

- **Question:** what was each worth in metal, in which years, from a source that can be cited?
- **Correction:** the Kraków grosz's silver is in Pelc's tables (Global Price and Income History Group), not in Allen and Unger's file, as R-130 had it.
- **Acceptance:** S1–S5; for each, an entry ready to add, or what was searched.
- **Authorized writes:** the task's folder, its entry here and its row in INDEX.md.

### R-139 · More currencies the catalogue lacks

P3 · Suited to: Claude Code · Origin: the user, after [R-138](#r-138) (2026-12-20)

**Done 2026-12-20 by Claude Code** ([report](investigations/R-139-missing-currencies/REPORT.md), [handoff](investigations/R-139-missing-currencies/HANDOFF.md)). The twelve ready units were added at the
user's word: the Song huizi, the Ming baochao, the Bremen thaler, the Genevan florin, the Burmese kyat, the Swedish mark, the Portuguese libra,
the Cilician tram, the Trebizond asper and the Bengal tanka, and the Neapolitan ducat and Sicilian onza reach back to 1442 and 1531. The rest
are [R-140](#r-140).

- **Question:** for each unit in [TASK.md](investigations/R-139-missing-currencies/TASK.md), what was it worth in metal or at a rate to a catalogue currency, in which years, from a source that can be cited?
- **Acceptance:** S1–S5; for each, an entry ready to add, or what was searched.
- **Authorized writes:** the task's folder, its entry here and its row in INDEX.md.

### R-140 · R-139's currencies that need another source

P3 · Suited to: Claude Code, Codex or Deep Research · Origin: [R-139](#r-139) (2026-12-20)

R-139 found too little to add these; its [handoff](investigations/R-139-missing-currencies/HANDOFF.md) and notes record what was searched.

- **Question:** for each, a cited value series, from the source named:
  - the Moroccan mithqal, 1820–1878: Schroeter, _Merchants of Essaouira_;
  - the Liberian dollar, 1847–1942: the Statesman's Year-Books, read directly;
  - the Transvaal paper pound of the 1860s and 1870s: dated discounts and its redemption;
  - the Kongo's nzimbu: rates beyond the one of 1666–67;
  - the Danish mark before 1541: a mint-standard table;
  - the Zurich gulden: the start of its standard;
  - the Golden Horde's silver by khan: Fedorov-Davydov or Petrov;
  - the Ilkhanid dinar: Ghazan's dirham, from Smith (JESHO 1969);
  - the Sichuan jiaozi: Sichuan's iron cash;
  - the Serbian dinar: a weight standard (Ivanišević);
  - the Afghan rupee, 1747–1890: Masson, Burnes and the consular reports;
  - the Bengal tanka after 1410: assays (Deyell, Karim).
- **Acceptance:** S1–S5; for each, an entry ready to add, or what was searched.
- **Authorized writes:** the task's folder, its entry here and its row in INDEX.md.

**Done 2026-12-24 by Claude Code** (commit `R-140, R-024: …`). [Report](investigations/R-140-missing-currencies/REPORT.md).
Nine currencies added: X-MAM, X-LRL, X-ZAT, X-AOZ, X-CHZ, X-XGH, X-XIK, X-CNQ and X-RSM. X-DKM now starts in 1231 and X-AFR in 1747, with rates
for 1836, 1857 and 1898. Years without a figure stay empty. The Bengal tanka is unchanged: no fineness study could be opened. The report lists
what was searched for each. Would add most: Ivanišević (2001) for the Serbian dinar after 1345, Hürlimann (1966) for Zurich before 1780, and a
value for the Portuguese real before 1688, without which most of the nzimbu's figures don't convert (found 2027-01-02, [R-197](#r-197)).

## Additional currencies and measures requested on 2026-12-22

The user allocated R-141–R-150 for research and handoffs only. PPP continues in [R-063](#r-063): the user lifted its hold on 2026-12-24, and it is built. Land and rent stay on hold (R-150).
[Pilot decisions and open questions](investigations/R-150-comparable-measures/DECISIONS.md) · All eleven handoffs await review.

<a id="r-141"></a>

### R-141 · Hungary’s tax pengő alongside the ordinary pengő

P3 · Suited to: Codex · Origin: user request of 2026-12-22 · [Brief](investigations/R-141-tax-pengo/TASK.md)

**Handed off 2026-12-22 by Codex** on local main at `848b4769`. [Report](investigations/R-141-tax-pengo/REPORT.md) · [Handoff](investigations/R-141-tax-pengo/HANDOFF.md)

**First part implemented 2026-12-23 by Claude Code:** `X-HUT`, with its changeover to the forint (A), a note and pictures. No yearly or daily
rates: the daily tables have no reuse terms. The newspaper prices aren't used yet.
**2026-12-24:** rates by month and day added, January to July 1946.

- **Question:** What was one adópengő worth in ordinary pengő on each supported day, and when could it be spent?
- **Acceptance:** S1–S5. Quote ordinary pengő per tax pengő. Check one observed overlap day and the last redemption against independent evidence. Test a missing date. Keep X-HUP and its historical daily path intact. Never turn a variable index into a fixed subdivision.

**Done 2026-12-24 by Claude Code** (commit `R-141, R-051, R-088, R-090: …`). The note on `X-HUT` now has two prices read on the front pages of a
Szeged daily, _Délmagyarország_: 20,000 tax pengő on 5 July 1946 and 20 million on 31 July; and the last day of its use, 30 September 1946
(Pénzmúzeum). A test covers a missing date (Sunday 14 July 1946). The daily rates, the overlap with the ordinary pengő and the changeover were done
before. X-HUP's daily path is unchanged, and there is no fixed subdivision.

<a id="r-142"></a>

### R-142 · Virginia and Maryland tobacco money and warehouse notes

P3 · Suited to: Codex · Origin: user request of 2026-12-22 · [Brief](investigations/R-142-tobacco-notes/TASK.md)

**Handed off 2026-12-22 by Codex** on local main at `848b4769`. [Report](investigations/R-142-tobacco-notes/REPORT.md) · [Handoff](investigations/R-142-tobacco-notes/HANDOFF.md)

**First part implemented 2026-12-23 by Claude Code:** the act of 1758 and the Rock Creek prices, as cited notes on `X-VAC` and `X-MDC`.

**Done 2026-12-24 by Claude Code** (commit `R-142, R-143: …`): `X-VAT` and `X-MDT`, tobacco by the pound as money of account in Virginia (1619–1788) and Maryland (1659–1775), at the user’s request. Evidence, what was left out and leads: [EXCHANGE-RATES.md](investigations/R-142-tobacco-notes/EXCHANGE-RATES.md). Virginia 1711–38 and 1776–80 were filled on 2026-12-28; 1781 stays empty ([R-136, §31](investigations/R-136-silver-pesos/REPORT.md)).

- **Question:** What did a debt stated in pounds of tobacco mean, and how much local currency discharged it?
- **Acceptance:** S1–S5. Express local currency per documented net pound. Give X-VAC and X-MDC separate dates and evidence. Reject a gross hogshead without weight, a sterling price without a local link and a statutory rate applied to all trade.

<a id="r-143"></a>

### R-143 · Agricultural accounting units, starting with Japan’s koku

P3 · Suited to: Codex · Origin: user request of 2026-12-22 · [Brief](investigations/R-143-agricultural-accounts/TASK.md)

**Handed off 2026-12-22 by Codex** on local main at `848b4769`. [Report](investigations/R-143-agricultural-accounts/REPORT.md) · [Handoff](investigations/R-143-agricultural-accounts/HANDOFF.md)

**First part implemented 2026-12-23 by Claude Code:** Osaka's glutinous rice, 1818–1867, as "In rice" for `X-JPM`, and the two Girsu receipts
as a note on `X-XBS`.

**Done 2026-12-24 by Claude Code** (commit `R-142, R-143: …`): `X-JPS`, the koku of stipend rice at Edo in gold ryō (1652–1866), at the user’s request; Osaka’s Higo rice, 1701–1867, in place of the glutinous rice; and the gur and a range on `X-XBL` under Ur III. That the Edo column is the posted price is inferred. Evidence and the page that would settle it: [EXCHANGE-RATES.md](investigations/R-143-agricultural-accounts/EXCHANGE-RATES.md).

- **Question:** When does a koku denote a physical rice payment, an assessment of output or a money claim?
- **Acceptance:** S1–S5. Give monme per local koku and an inverse example or identify the missing evidence. Distinguish gross assessed yield from rent, tax and disposable income. No universal kg per koku. Share physical rice observations with [R-149](#r-149).

<a id="r-144"></a>

### R-144 · Fur-trade accounts and cloth money

P3 · Suited to: Codex · Origin: user request of 2026-12-22 · [Brief](investigations/R-144-fur-textiles/TASK.md)

**Handed off 2026-12-22 by Codex** on local main at `848b4769`. [Report](investigations/R-144-fur-textiles/REPORT.md) · [Handoff](investigations/R-144-fur-textiles/HANDOFF.md)

**First part implemented 2026-12-24 by Claude Code:** `X-ISV` (vaðmál, 930–1785) and `X-MBV` (Made Beaver, 1713–1908). Evidence and gaps: [EXCHANGE-RATES.md](investigations/R-145-clearing-units/EXCHANGE-RATES.md). Gaps searched again the same day: vaðmál of 1496–1571 and 1782, and the beaver of 1783–1802, 1808 and 1862–1908, were added.

- **Question:** Can a Hudson’s Bay Company Made Beaver or an Icelandic vaðmál account be priced at a particular place and date?
- **Acceptance:** S1–S5. Propose separate entries only for documented post or cloth standards. Give a priced goods example if no cash conversion survives. Do not equate a unit of account, a token and any raw pelt or length of cloth.

<a id="r-145"></a>

### R-145 · International clearing currencies and trade accounts

P3 · Suited to: Codex · Origin: user request of 2026-12-22 · [Brief](investigations/R-145-clearing-units/TASK.md)

**Handed off 2026-12-22 by Codex** on local main at `848b4769`. [Report](investigations/R-145-clearing-units/REPORT.md) · [Handoff](investigations/R-145-clearing-units/HANDOFF.md)

**First part implemented 2026-12-24 by Claude Code:** `X-TRR`, the transferable rouble, 1964–1990. Evidence and gaps: [EXCHANGE-RATES.md](investigations/R-145-clearing-units/EXCHANGE-RATES.md). The Comecon bank’s own rates for 1985–90 were added the same day.

- **Question:** Which settlements can be reconstructed for the Comecon transferable rouble and a second clearing arrangement?
- **Acceptance:** S1–S5. Demonstrate an authorised settlement in both directions where allowed. A one-way settlement stays one-way. Never route via the domestic Soviet rouble, a gold definition or a retail price index by assumption. Show information alone if the rules prevent a defensible exchange.

<a id="r-146"></a>

### R-146 · Specialised metal money and Ethiopian salt bars

P3 · Suited to: Codex · Origin: user request of 2026-12-22 · [Brief](investigations/R-146-metal-salt/TASK.md)

**Handed off 2026-12-22 by Codex** on local main at `848b4769`. [Report](investigations/R-146-metal-salt/REPORT.md) · [Handoff](investigations/R-146-metal-salt/HANDOFF.md)

**Implemented 2026-12-24 by Claude Code:** `X-NGM`, the manilla of south-eastern Nigeria (1900–49), and `X-ETS`, the Ethiopian salt bar at Gondar (1769–1929), as units with rates, at the user’s request. Evidence and gaps: [EXCHANGE-RATES.md](investigations/R-145-clearing-units/EXCHANGE-RATES.md). The manilla’s rates for 1902–48 are Naanen’s own table (1993, p. 431) since 2026-12-25. Open: Martin (1988), who may have a second series for 1931–38.

**First part implemented 2026-12-23 by Claude Code:** the frontier salt purchase, as a cited note on `X-ATT`. Manilla redemption waits for the
schedule's page.

- **Question:** Can a market-specific value be supported for a manilla, another metal currency and an amole?
- **Acceptance:** S1–S5. Distinguish redemption, metal content and transactions. Provide a dated local anchor or a precise gap per packet. Do not average places or price objects by scrap. Test that two contemporaneous markets cannot silently substitute for each other.

<a id="r-147"></a>

### R-147 · Emergency currencies and labour-backed money

P3 · Suited to: Codex · Origin: user request of 2026-12-22 · [Brief](investigations/R-147-emergency-labour/TASK.md)

**Handed off 2026-12-22 by Codex** on local main at `848b4769`. [Report](investigations/R-147-emergency-labour/REPORT.md) · [Handoff](investigations/R-147-emergency-labour/HANDOFF.md)

**First part implemented 2026-12-24 by Claude Code:** `X-LBN`, the labour note, 1832–34. Evidence and gaps: [EXCHANGE-RATES.md](investigations/R-145-clearing-units/EXCHANGE-RATES.md). A discount for December 1833 was added the same day.

- **Question:** When did emergency issues circulate at a distinct value, and what could a labour note actually purchase?
- **Acceptance:** S1–S5. For each, choose a separate unit, an issue of existing currency, or information only. Show the treatment before and after expiry. Keep a labour credit distinct from a market wage, an elapsed hour and [R-150](#r-150) occupational earnings.

<a id="r-148"></a>

### R-148 · Daily market prices for BTC, ETH, DOGE, LTC, XRP, SOL, USDC and USDT

P3 · Suited to: Codex · Origin: user request of 2026-12-22 · [Brief](investigations/R-148-digital-assets/TASK.md)

**Handed off 2026-12-22 by Codex** on local main at `848b4769`. [Report](investigations/R-148-digital-assets/REPORT.md) · [Handoff](investigations/R-148-digital-assets/HANDOFF.md)

The user approved Bitcoin (BTC), ether (ETH), Dogecoin (DOGE), Litecoin (LTC), XRP, Solana (SOL), USD Coin (USDC) and Tether (USDT) for research on 2026-12-22. [Eight-asset checks](investigations/R-148-digital-assets/data/pilot.csv)

**Implemented 2026-12-24 by Claude Code** (approved by the user that day; spec §2, §4.2, D8): the eight assets, in an
optional pack of their own. How: [m0-data-sources.md](m0-data-sources.md#digital-assets-2026-12-24-r-148). Left out, as the handoff
says: aliases for tokens on other networks.

**Logos added 2026-12-28 by Claude Code** (asked for by the user): BTC, ETH, DOGE, LTC, XRP and SOL, under free licences. USDC and USDT
keep the badge alone, as their issuers' terms restrict their logos ([why](../../scripts/pictures/README.md#the-digital-assets-logos-2026-12-28)).
All eight also have pictures of them in use, or of their records ([list](../../scripts/pictures/README.md#the-digital-assets-in-use-2026-12-28)).

- **Question:** How could the app value a holding through rapid price rises and falls without assigning a consumer price index to a token?
- **Acceptance:** S1–S5. Deliver a coverage and rights matrix and examples of gains and losses. Separate asset price, issuance and consumer inflation. No automatic CPI episodes. Test USDC and USDT at their separate observed prices, including departures from dollar parity.

<a id="r-149"></a>

### R-149 · Rice and bread as purchasing-power measures

P3 · Suited to: Codex · Origin: user request of 2026-12-22 · [Brief](investigations/R-149-rice-bread/TASK.md)

**Handed off 2026-12-22 by Codex** on local main at `848b4769`. [Report](investigations/R-149-rice-bread/REPORT.md) · [Handoff](investigations/R-149-rice-bread/HANDOFF.md)

**First part implemented 2026-12-23 by Claude Code:** the US yearly prices of bread, rice and (from
[R-150](#r-150)) electricity, as "In bread", "In rice" and "In electricity" for dollars against dollars
(spec F9, §4.2). Still open: the reference timelines, the matched months and quarters, and the local series.

- **Question:** How much rice or bread could an amount buy at named retail prices, and what would the same quantity cost elsewhere or later?
- **Acceptance:** S1–S5. Give matched examples for each product and test missing months, a changed loaf weight and a volume-only source. Reject a wheat-to-bread shortcut or undocumented density. Keep both measures optional.

**Reviewed 2026-12-24 by Claude Code:** not taken: the cross-market timelines (they change country, unit and product, and need exchange rates between),
the matched eleven months (October 2025 was never collected, so 2025 has no full year) and the matched quarters (no way to pick a quarter in the app).
London bread, 1545–1914 (Allen, from Mitchell and Deane), is added for pounds: C, and D before 1700. Korean rice (GPIH) is added for the yang, under R-051.

**Second pass, 2026-12-24, by Claude Code:** the file for Korea has rice at Yŏngam, a change of its own (R-051). London bread is built, as the user approved.

**Checked against the acceptance, 2026-12-24, by Claude Code** (commit `R-149: …`): each point is met.

- **Matched examples:** $10 of 1980 in 2024 is $20.22 in rice and $38.73 in bread; also London's loaf (1750 to 1914), and rice at Osaka, Suzhou and Yŏngam.
- **Missing months:** a year without all twelve has no price (rice 2000–02 and 2020, bread 2025), and nothing is filled in.
- **A changed loaf weight:** a two-pound loaf at $4, then a one-pound loaf at $3, turns $4 into $6. The data check refuses bread sold by a loaf of no stated weight.
- **Volume only:** the koku, the shi and Korea's 120 litres stay in their own measure and money; no density is used.
- **No wheat for bread:** 1970 has wheat in dollars, and no bread or rice.
- **Optional:** neither is chosen unless asked for.
- **Not built, with the reason:** the comparisons listed above as not taken; Szeged's bread of 1946 (one price, on one day); Osaka's glutinous rice (Higo rice covers the same years and more).

<a id="r-150"></a>

### R-150 · Comparing land, rent, energy and skilled labour across time

P3 · Suited to: Codex · Origin: user request of 2026-12-22 · [Brief](investigations/R-150-comparable-measures/TASK.md)

**Handed off 2026-12-22 by Codex** on local main at `848b4769`. [Report](investigations/R-150-comparable-measures/REPORT.md) · [Handoff](investigations/R-150-comparable-measures/HANDOFF.md) · [Coverage by type and region, 2026-12-23](investigations/R-150-comparable-measures/DENSITY.md)

- **Question:** Which units and evidence let a comparison survive a change in place, product definition or technology?
- **Acceptance:** S1–S5. Deliver a decision brief with cases that pass and fail for all four, candidate sources, proposed labels, safeguards, a validation prototype and an integration sequence. No universal series assumed.

## Tasks added by integration and audits, 2026-12-24

<a id="r-151"></a>

### R-151 · Turkey’s prices, 1915–1923

P1 · Suited to: Claude Code, Codex or Deep Research · Origin: [R-041](#r-041) (2026-12-24)

The app’s prices, from Clio Infra’s yearly rates, are 1.49, 4.46, 10.69 and 9.29 times those of 1914 in 1915–18. Pamuk’s index for
Istanbul ([table 1.1](https://web.archive.org/web/20261003210758/https://ata.bogazici.edu.tr/sites/ata.boun.edu.tr/files/faculty/sevket.pamuk/database/1.1._tablo_istanbulda_tuketici_fiyatlari.pdf),
p. 7) has 1.20, 2.50, 7.50 and 18.00 (**derived** from 307.59 in 1914, and 369.10, 768.97, 2,306.90 and 5,536.57). His chapter on
the war (table 4.4) gives 130, 212, 1,465 and 2,205 at the end of each year, with 1914 as 100. So the app’s 1918 is about half
of Pamuk’s. It has been D, with a note, since 2026-12-24; 1916 and 1917 already were, for high inflation.

A lead: Pamuk's [table 1.3](https://web.archive.org/web/20240514010716/https://ata.bogazici.edu.tr/sites/ata.boun.edu.tr/files/faculty/sevket.pamuk/database/1.3._tablo_gecmis_yillara_ait_parasal_buyukluklerin_esdegerleri.pdf)
puts one kuruş of 1914 at 148,106 lira of the end of 1998, a rise of 14.8 million times (**derived**, 100 kuruş to the lira). The app has 9.7
million to the average of 1998, which was below the year's end. So the long span looks sound, and the doubt is about the war and the years
just after it. The table's note names the chapter with its sources for the years after 1914, not read yet.

- **Question:** which prices are right for 1915–18, and what joins 1918 to 1919 and later? Conversions from 1914 or before to
  today cross these years.
- **Acceptance:** S1–S5. A source that covers 1918 and at least one year from 1919 to 1923 on one base, or a reasoned break.
- **Authorized writes:** the task’s folder, its entry here and its row in INDEX.md.

**Done 2026-12-24 by Claude Code** (commit `R-151: …`), in `sources/turkey-prices.ts`. **Clio Infra dates its Turkish rates a year too early
from 1916 to 1963, and its “1915” is the mean of 1915 and 1916.** They are now in their own years.

- **Evidence.** Pamuk’s chart of yearly inflation, 1820–2005 ([archived](https://web.archive.org/web/20240513213951/https://ata.bogazici.edu.tr/sites/ata.boun.edu.tr/files/faculty/sevket.pamuk/database/annual_inflation_1820-2005.pdf), p. 2) is a
  drawing whose points can be measured to about 0.1 point ([values](investigations/R-151-turkey-prices/2026-12-24-pamuk-chart.csv)). It has
  Clio’s rates one year later, within 0.04 points for 1917–39 and 0.08 to 1964, and the same years up to 1914. The League of Nations’ cost of living in Istanbul, January–June
  1914 = 100 (Statistical Year-Book 1934/35, table 113, p. 232), is 1,381, 1,272, 1,203, 1,172, 1,047 and 1,031 in 1929–34. Clio’s rates moved a year give the
  same numbers.
- **On one base.** Clio’s rates are ratios of an index with 1918 = 100: 6.53 in 1914, 7.85, 13.92 and 41.7 (**derived**; the mean of the first two rises is its
  “1915” to ten digits). So prices were 1.20, 2.13, 6.39 and 15.31 times those of 1914 in 1915–18, and 13.8 times in 1929, as the League has it. The app had 8.2 times.
- **Table 1.1** agrees but for the rise of 1916, 108% against 77%, which leaves 1916–18 17% higher: 18.0 in 1918. It stops there. The war chapter (p. 129) puts eighteen-fold at the last quarter of 1918. It is in the note.
- **Tiers.** 1915 and 1919–37 B; 1916 C; 1917 and 1918 D, as prices more than doubled.
- **Effect.** Prices to 1914 are 29% lower against today’s, so an amount of 1914 or before is worth 41% more in later money.
- **Not found:** the chapter named in table 1.3 (“1914 Sonrasında İstanbul’da Fiyatlar”), and the index as first printed. Neither is needed.

Clio Infra’s other misdated years: [R-156](#r-156).

<a id="r-152"></a>

### R-152 · A Spanish price index from Hamilton’s nominal prices

P3 · Suited to: Claude Code · Origin: [R-043](#r-043) (2026-12-24)

Spain’s prices for 1500–1810 are Clio Infra’s (C), with its blank years taken as 0%. The Allen–Unger file the project already
uses (CC0) has Hamilton’s nominal prices: New Castile, 6 goods, 1501–1799 (284 years with data); Valencia, 6 goods,
1501–1650 (150); Old Castile, León and Andalusia to 1650; Aragon 1381–1498; Navarre 1351–1451.

- **Question:** does a basket from New Castile’s goods give a better index than Clio’s, and can Valencia and Navarre have prices of
  their own?
- **Acceptance:** S1–S5. The basket and its weights stated; years with too few goods left out; a comparison with Clio’s series; a
  join to the prices from 1800.
- **Authorized writes:** the task’s folder, its entry here and its row in INDEX.md.

**Done 2026-12-24 by Claude Code** (commit `R-152: …`), in `sources/castile-prices.ts`. Spain’s prices for 1501–1800 are now New Castile’s.

- **The Allen–Unger file isn’t enough.** After 1650 it has only wheat for New Castile (and barley, in silver, to 1750). Four goods or more cover 1551–1650 only.
- **Used instead:** Reher and Ballesteros (1993), _Revista de Historia Económica_ 11(1), Appendix 1, table 1, pp. 131–134, a basket of Hamilton’s prices for New Castile
  that its authors carry on past 1800. Weights (p. 105): grain 48%, meat and fish 23.5%, wine 14%, oil, charcoal and candles 7.5%, linen and twine 4%, cheese 3%.
  Open to read at [e-archivo.uc3m.es](https://e-archivo.uc3m.es/handle/10016/1888); figures cited as facts.
- **Silver and money kept apart.** The authors divide the index by the premium on silver (p. 106). It is put back in vellón, the app’s money, by the maravedí’s silver (**derived**).
  Their chart of the index in vellón (p. 107) agrees within 7% at 1549, 1599, 1606, 1650, 1664, 1678, 1710, 1720 and 1753, measured on the page image.
- **Against Clio Infra.** Clio has this same table from 1801, so the join at 1800 holds. Before 1650 its yearly changes follow Hamilton’s goods for Valencia (correlation 0.86 in 1502–50, against 0.22 for New
  Castile). That Valencia is its source is an inference. By decade the new index is 0.42–0.56 of Clio’s in 1501–1600 (1800 = 1), 0.56–0.73 in 1601–50 and 0.8–0.9 after.
- **Tiers:** C, and D for 1501–50. 1500 has no figure now. “Years with too few goods left out” can’t be tested year by year: the authors interpolate a few gaps and don’t list them.
- **Navarre: no.** Beef, paper, rice and wine, 63 to 77 years each in 1351–1451, without bread grain.
- **Valencia: possible, not built.** Oil, rice, soap, sugar, wheat and wine in the kingdom’s own money, 1501–1650, and four or five goods in 1413–1500. Now [R-157](#r-157).

<a id="r-153"></a>

### R-153 · Venice’s prices, 1390–1790

P3 · Suited to: Claude Code, once the user has downloaded the supplement · Origin: [R-043](#r-043) (2026-12-24)

Buscemi and Ridolfi, “The Decline of a Fully Matured Economy” (_European Review of Economic History_, 2026,
doi:10.1093/ereh/heag002, CC BY 4.0), build yearly price indices for Venice and the Terraferma, 1390–1790 (§3.2, figure 3). The
numbers are in the journal’s supplement, which refuses scripts (HTTP 403), so the user has to download it in a browser. No value
has been read off the figure.

- **Question:** can the index price the Venetian lira and ducat? It is in grams of silver, so it would join through `X-XVL`’s
  silver.
- **Acceptance:** S1–S5. The supplement’s own terms checked; nominal and silver prices kept apart; the ducat’s prices only where its
  rate in lire is known.
- **Authorized writes:** the task’s folder, its entry here and its row in INDEX.md.

**Done 2026-12-25 by Claude Code** (commits `R-153: …`), in `sources/venice-prices.ts`, from the supplement the user downloaded.

- **Terms:** the article is CC BY 4.0. The supplement (a workbook and an appendix) states none of its own.
- **Which basket:** the baseline. The authors call it “our baseline specification”; its goods don't change. The maize, household and historical baskets change over time, and the rent one is the baseline and 4.8%.
- **Lire:** the sheet is in grams of silver a year. It is divided by the authors' own silver content of the lira (derived), never by the app's, so that an error in it cancels out. In lire, a craftsman's wage stays at 3.13 across the change of 1608.
- **Economies:** `IT-VE` for the lira, 1391–1789, and `IT-VED` for the gold ducat, only in 1391–1429, 1450–1512 and 1716–89, when a source gives it in lire (Papadopoli; Lazari 1851). For 1473–1512 the middle of Lazari's
  range is used. Neither is joined to Italy's prices.
- **Tiers:** C from 1550. D before, when wheat without a price in Venice follows Florence's. **1430–1449 are a gap:** about 5% of the cost has prices of its own then (figure C4, read by eye). The workbook doesn't say which years are estimated.
  The app compares no years across more than five missing ones, so 1391–1429 stand apart from 1450 on, and the ducat's three runs from each other. Filling 1430–49 with the authors' figures at E would join them, but on almost no Venetian evidence, so the gap stays.
- **Checks:** the two columns give the article's own 13% gap and 0.94 correlation. Yearly changes against wheat in Allen–Unger, same year: Udine 0.81 and Bassano 0.58 (1651–1789), Bassano 0.61 (1550–1650), Modena 0.84 (1527–49), Florence 0.47
  (1391–1549). Peaks in 1591–92 and 1629. The app has no yearly prices for Florence or northern Italy before 1861 to compare.
- **The lira's silver, 1473–1749,** now comes from the same table (Lane and Mueller; Mueller; Federico, Schulze and Volckart) in place of Malanima's. Malanima's 2.27 g in 1688 would put gold at 10.9 times silver, with the zecchino at 17 lire
  (Lazari); 3.13 g makes it 15.1. The scudo's points of 1578 and 1739, and Papadopoli's ducat to 1471, stay.
- **Terraferma: a note only.** The lira was the same money, and prices there moved with Venice's.
- **Not settled:** the lira in 1706, where the silver ducat at 7 lire 4 soldi gives 2.61 g against the table's 2.72; Papadopoli's later volumes, not found online, which would date the zecchino and the scudo in 1513–1715 and fill the ducat's gaps;
  the authors' prices of single goods, which aren't in the supplement and would show which years are estimated.

<a id="r-154"></a>

### R-154 · Czechoslovak prices, 1929–48 and 1953–90

P3 · Suited to: Claude Code · Origin: R-020, 2026-12-24

**Done 2026-12-24 by Claude Code** (commit `R-154: …`), in `sources/czech-prices.ts`, all at C and read on the page images of the UN's yearbooks:

- **1953–89:** the state's price index for Czechoslovakia, from the issues of 1961, 14, 20, 26, 33, 37 and 38, joined to the Czech Republic's at 1990.
  The 38th issue, p. 349, gives 113 for 1989 and 124 for 1990 (1980 = 100). Its 196 for 1991 is up 58%, against 57% in our Czech series. That covers the
  split of 1993: both koruny that followed replaced the Czechoslovak one at par, but Slovakia keeps its own index.
- **Prague 1929–48:** the 1948 yearbook, p. 367. It stands alone. No source spans 1949–52, and the exchange of June 1953 had two rates, so there is a break at 1953.

- **Question:** What did prices do in Czechoslovakia before 1990?
- **Acceptance:** S1–S5, with no join across 1949–52 unless a source spans it.

### R-155 · The British Military Authority’s lira in Tripolitania, 1943–1952

P3 · Suited to: Codex or Claude Code · Origin: [R-113](#r-113) (2026-12-24)

Libya's Law no. 4 of 1951 exchanged “480 ليرة عسكرية” (military lire) for the Libyan pound, from 24 March 1952. The app linked
the Italian lira to the pound at that rate; the link is now shown only. The Military Authority's lira is not in the catalogue.

- **Question:** Is it worth a currency of its own? Its first and last days, its fixed rate to sterling (480 to the pound by the law of 1951;
  earlier rates unread), and its relation to the Italian lira and to the francs used in the Fezzan (Algerian, 980 to the pound by the same law).
- **Acceptance:** S1–S5; the proclamations or notices that set its rate, with the days, and a recommendation.

**Added 2026-12-24 by Claude Code** (commit `R-155, R-024: …`): `X-LYM`, “Tripolitanian lira (Military Authority)”, 1943–1952, at 480 to the pound sterling, B.

- **First days.** Proclamation no. 46 of 16 September 1943 brought it in as Tripolitania's sole legal currency, in place of the Italian lira and the
  British Military Authority's sterling notes, exchanged until 30 November (Rennell of Rodd, _British Military Administration of Occupied Territories in Africa_, HMSO, 1948, pp. 282–283;
  [scan](https://archive.org/details/brit-mil-admin-africa)). It kept “the local sterling-lira rate at 480” (p. 375), the rate of Proclamation no. 7 for the sterling notes (pp. 274–275).
  Italian lire were taken at par. Italy's own rate was 400 to the pound.
- **Last days.** Law no. 4 of 1951 redeemed 480 for a Libyan pound, equal to sterling, from 24 March 1952.
- **In the app.** The military lira is now the main line into the Libyan pound (A), and converts. Italy's lira keeps its links for display only.
- **The rest of Libya.** Cyrenaica used the Egyptian pound and the Fezzan Algerian francs, both redeemed by the same law; they need no entry.
- **Remains:** the proclamation itself and a source for the rate between 1943 and 1951 (it is the same at both ends); a market rate; prices in Tripoli.
  No sign: “M.A.L.” is the book's abbreviation, and the notes only print “lire” and “ليرة”.

<a id="r-156"></a>

### R-156 · Clio Infra’s rates in the wrong year

P2 · Suited to: Claude Code · Origin: [R-151](#r-151) and [R-007](#r-007) (2026-12-24)

- **Question:** where else does Clio Infra have its yearly inflation a year early or late, and does the app use those years?
- **Acceptance:** S1–S5; each suspect compared with an independent index at lags of −1, 0 and +1 years; a fix only where one lag fits and its own year doesn’t.

**Done 2026-12-24 by Claude Code** (commit `R-156: …`), in `sources/clio-redated.ts` and `CLIO_REPLACED`. Correlations are of yearly changes, in Clio’s own year and one year away.

| Economy            | Clio’s years | Own year → moved | Against                                           | What was done                                         |
| ------------------ | ------------ | ---------------- | ------------------------------------------------- | ----------------------------------------------------- |
| Nicaragua          | 1948–61      | −0.45 → 0.95     | Managua, UN 1955 p. 447, UN 1962 p. 484           | moved a year earlier                                  |
| Zambia             | 1943–59      | −0.19 → 0.88     | Northern Rhodesia, UN 1955 p. 445, UN 1962 p. 484 | moved a year later; 1942 dropped                      |
| Mauritius          | 1946–57      | 0.32 → 0.98      | UN 1955 p. 444, UN 1962 p. 483                    | moved a year later; the UN’s 1959–60 joins it to 1961 |
| Dominican Republic | 1943–48      | 0.78 → 0.90      | Santo Domingo, UN 1955 p. 446                     | moved a year earlier; 1948 from the UN                |
| Ireland            | 1922–50      | 0.11 → 0.99      | League of Nations 1931/32 p. 317                  | only 1921 rested on it; dropped                       |
| Australia          | 1910–21      | 0.37 → 0.71      | ABS, calendar years                               | 1901–21 from the ABS                                  |

- **Ecuador: no shift, but wrong.** Clio’s 1954–59 rise and fall by the same 6% in turn. 1952–60 now follow the UN’s index for Quito. Its 1960–69 are a year early against the World Bank, but aren’t used.
- **Chile: not an error of year.** Clio’s 1928–39 fit rates of December on December (League of Nations 1938/39, p. 234: 24.1% in 1932, Clio 23.6), so they look early against yearly averages. The app uses the BIS there.
  Nothing independent was found before 1928.
- **Also found, no effect here:** Thailand 1935–55 is a year early and Mexico from 1940 a year late, in years the app takes from other sources. Thailand 1902–37 can’t be tested.
- **In step:** some 40 economies with a League or UN index beside them, among them Egypt, India, Peru, Finland from 1921, France, Italy, Norway, Sweden, Kenya, Cuba, Panama, Bolivia, Ceylon, Burma, Uruguay, Jamaica, Nigeria and Pakistan.
- **Differences that aren’t shifts, left alone:** Colombia 1948–50 (the UN has 17%, 7% and 21%, the app 12%, 13% and 11%), Guatemala 1948 (6% and 13%), Morocco 1940–48, Finland 1915–19, Venezuela 1937–44.
- **Corrects R-135**, whose report has the Dominican Republic, Northern Rhodesia and Ecuador agreeing with the UN, and Mauritius within three points.

<a id="r-157"></a>

### R-157 · Valencia’s prices, 1413–1785

P3 · Suited to: Claude Code · Origin: [R-152](#r-152) (2026-12-24)

- **Question:** does the Valencian lliura deserve prices of its own?
- **Acceptance:** S1–S5; a citable series in the kingdom’s own money; no join to Spain’s.

**Done 2026-12-24 by Claude Code** (commit `R-157: …`), in `sources/valencia-prices.ts`: yes. The economy is `ES-VC`, “Kingdom of Valencia”, used by `X-ESV` alone.

- **Source:** Robert Allen’s workbook of Hamilton’s prices, [archived](https://web.archive.org/web/20120401231149/http://www.nuffield.ox.ac.uk/users/Allen/studer/valencia.xls), section A4, column “NEW CPI” in diners. It states no licence; its figures are cited as facts.
- **Checked:** the original prices are in diners in every period, so the silver the workbook interpolates after 1650 cancels out. Its weights aren’t stated; a fit to its own columns reproduces
  all 368 years that have every price (**derived**; see the file’s header).
- **Tiers:** C, and D to 1503, when eggs, soap and some cheese are worked out from other goods.
- **Left out:** 1786–1800, which the workbook doesn’t sum. New Castile’s prices no longer stand in for them.
- **Reher and Ballesteros** cover New Castile only.

<a id="r-158"></a>

### R-158 · England’s harvest-year and calendar-year prices, 1499–1769

P3 · Suited to: Codex or Claude Code · Origin: [R-156](#r-156) (2026-12-24)

Clio Infra’s British rates to 1660 follow prices by harvest year (Allen’s loaf, 0.91–0.99 in the same year). The BIS index, used for 1661–1769, runs a year later than Clio’s (1735–59: 0.90 a year later, 0.01 in the same year). The app takes
Clio’s 17.0% for 1661 and the BIS’s 3.7% for 1662, so the rise of 1661 may be counted wrongly where the two meet.

- **Question:** which year does each source’s price belong to, and what should the join at 1660–61 be?
- **Acceptance:** S1–S5, with the sources’ own words on how they date a year.

**Settled 2026-12-24 by Claude Code** (commit `R-158: …`), in `CLIO_MOVED`: Clio Infra’s rates for 1500–1660 are moved one year later, and the join stays at 1661.

- **Every series is by harvest year; they name it differently.** Schumpeter (1938, p. 33): “The harvest year extended from the beginning of October in one year to the end of September in the following year”. Her 1660/1 (109) is the BIS’s 1661
  and her 1661/2 (113) its 1662. Clio Infra’s rates are Allen’s London index (no difference to the tenth decimal), whose grain to 1702 is Rogers’s. Clark (2003, p. 4, note 1): “Beveridge and Thorold Rogers both date prices according to the
  calendar year of the beginning of the account year”; he himself takes “the year of the following January since most of the account falls in that calendar year”. So Allen’s 1660 is Schumpeter’s 1660/1.
- **What was wrong:** Allen’s rise of 17.0% to 1661/2 was counted in 1661 and Schumpeter’s 3.7% for the same harvest in 1662. Now 1661 falls 0.1% and 1662 rises 3.7%.
- **Checks:** Clark’s index has the 1650s and 1660s level within 2%; ours had the 1660s 23% dearer, now 5%. At the other end, our index of Clark’s goods fits Allen a year earlier (0.75 against −0.17 over 1501–1519), so 1500 joins better too.
  At 1770 both sides are calendar years (0.97 in the same year over 1770–1820), so nothing moves there.
- **£1 in pounds of 1900, before → after:** 1400 7.61 → 6.53; 1500 7.58 → 7.05; 1600 2.16 → 1.88; 1650 1.41 → 1.05; 1660 1.46 → 1.25; 1662 1.21 and 1700 1.45, unchanged.
- **Against the Bank of England’s index (check only):** £1 of 1600 in 2016 was 3% below the Bank’s and is now 15% below; of 1400, 5% and now 19%. The error had hidden two differences: 8% from the ONS’s revision of 1950–87, and
  Allen’s index against Clark’s. To pounds of 1860, eleven-year means for 1550–1655 went from 6–14% above the Bank’s to 2–5% below.
- **1661–95 now C:** Schumpeter’s index to 1696/7 has five goods, a number she calls “of course, inadequate”.
- **A choice left:** the join rests on one harvest, 1660/1. The two indices’ mean ratio over 1661–97 would put earlier prices 5% lower, and over 1661–70 5% higher. One harvest keeps each source’s changes, with no false step.
- **Not changed:** Schumpeter’s index falls about 15–20% further than Clark’s or Allen’s between the 1660s and 1700–20. Whether another index should replace it for 1661–1750 is a new question. “In bread” (R-149) and wheat (Rogers) keep the names of
  years their sources use.
- **Dead end:** Mitchell and Deane (1962) and Mitchell (1988), which reprint the index the BIS uses, can only be borrowed; Schumpeter’s own article answers the question.

**Approved by the user on 2026-12-24**, after a comparison with the Bank's table (A47, column D). What makes our prices of about 1400 some 24% higher than the Bank's, against 2015:

| Period      | Share    | Cause                                                                                                                             |
| ----------- | -------- | --------------------------------------------------------------------------------------------------------------------------------- |
| 1948–87     | about 8% | the ONS has revised 1950–87 since the Bank's table was made, and the app uses the revision                                        |
| 1661–1948   | about 1% | different sources from 1770, but almost no net effect                                                                             |
| Around 1661 | about 5% | where each series is joined; the Bank uses Clark's index to 1661                                                                  |
| 1500–1660   | about 8% | Allen's index for London here, Clark's for England there; the gap opens before 1550, returns in the 1560s and is small after 1580 |
| 1400–1500   | under 1% |                                                                                                                                   |

- **On the same modern figures** (a factor of 1.082), £1 of 1300, 1400, 1500 and 1600 is 6%, 12%, 14% and 8% below the Bank's. The reference conversions in `golden.test.ts` now compare on those terms, at the same 15%.
- **Not shown by this comparison:** both series use Schumpeter's index after 1661, so an error in it would be hidden. That is [R-164](#r-164).

<a id="r-159"></a>

### R-159 · Australia’s prices, 1850–1900

P3 · Suited to: Claude Code · Origin: [R-156](#r-156) (2026-12-24)

The Bureau of Statistics’ table (Year Book Australia 2003, table 28.4) has Sydney’s retail prices for 1850–1900 too. The app keeps Clio Infra’s rates there, joined at 1901. The two differ, and why isn’t known.

- **Question:** should Sydney’s index take the place of Clio Infra’s rates for 1850–1900?
- **Acceptance:** S1–S5, with the difference explained first.

**Done 2026-12-24 by Claude Code** (commit `R-159: …`): yes. Sydney's index is used for 1851–1900, at C (`SYDNEY_PRICES`).

- **1851–61 explained.** Clio Infra's rates are the change in the plain sum of six Sydney prices, each per kilogram: bread, tea, sugar, butter, cheese and potatoes (**derived**; all eleven years agree with
  [the Global Price and Income History Group's file](https://gpih.ucdavis.edu/files/NS_Wales_food_p_w_1818-1983.xls) of Shergold's prices to seven decimals). Tea, at ten times the price of bread, counts for ten times as much. Clio Infra's note
  names Reinhart as its source, and Reinhart and Rogoff ([2008](https://lauder.wharton.upenn.edu/wp-content/uploads/2015/06/Reinhardt_and_Rogoff_Financial_Crises_NBER_2008.pdf), table AI.1, p. 90) list “Shergold, GPIHG” and “Sidney, food” for 1850 on.
- **1862–1900 partly explained.** The series changes there (the sum of six prices no longer fits) to the one that table lists as “1861–2007, GFD/WEO”, from Global Financial Data, which is closed and doesn't name its maker.
- **The Bureau's index.** Worked out in 1912 from “newspapers and government reports”, in four groups: “groceries, dairy products, meat and rent” ([Year Book 1995](https://web.archive.org/web/20151226120521/http://www.abs.gov.au/Ausstats/abs@.nsf/Previousproducts/1301.0Feature%20Article111995?opendocument&tabname=Summary&prodno=1301.0&issue=1995&num=&view=)).
- **Checks.** Shergold's six prices, counted alike, move with it in the same year (0.92 over 1851–70, 0.71 over 1872–1900), so its years are right. Against the Macrohistory database's index over 1870–99 it is 4% away on average, Clio Infra's 14%.
- **£1 in pounds of 1920, before → after:** 1850 1.83 → 1.94; 1855 1.09 → 1.00; 1860 1.21 → 1.43; 1880 1.71 → 2.29; 1890 1.63 → 2.02; 1900 2.35 → 2.40. Years before 1850 move with 1850, by 6%.
- **Remains, for a new task:** 1818–50 are still Clio Infra's, from New South Wales food prices in the same file, and may be an unweighted sum too. McLean's index for the colonies, 1850–1914 (_Australian Economic History Review_ 39, 1999), would cover more
  than Sydney; the History Group has its raw prices, not the index.
- **Dead ends:** Adelaide's repository copy of McLean and Woodland (1992) needs a browser; NBER refuses scripts.

<a id="r-160"></a>

### R-160 · Cuba’s prices in banknote pesos, 1872–97

P3 · Suited to: Codex or Claude Code · Origin: [R-007](#r-007) (2026-12-24)

Santamaría García (2000), appendix 2, has a price index for 1872–97 in gold pesos. The app’s Cuban money of 1872–92 is the Spanish bank’s notes, which stood below gold.

- **Question:** can the index be turned into notes by a yearly gold premium, and is that premium printed anywhere?
- **Acceptance:** S1–S5; the premium cited for each year used; the result marked derived; years without a premium left out.
- **Built 2026-12-24 by Claude Code** (commit `R-160: …`): 1872–97, C (1896–97 D), read from the page image of p. 374. The general index is used (32 goods and housing), not the food column.
  - **The premium** is Roldán's, which the rates already use: June and December of each year (Cuadros IV.2 and VI.1, pp. 74 and 118), and Havana's telegraphed quotations for 1883. Every year of 1872–92 has one. Its
    reading for 1885–92 was wrong and was corrected first ([R-030](#r-030)).
  - **The money:** Santamaría's prices are in gold pesos because his sources give them so (p. 349). Shops sold for notes (Roldán, p. 138) until these were withdrawn in 1892. After that wholesale trade was in gold and shops sold for
    silver, below gold (p. 150). The app's peso of 1893–98 is the gold one, so 1893–97 take the index as printed. The step of 1893, 218 to 89, is the change of money at the decree's 249 to 100.
  - **Not joined to 1903.** He prints both indices on one base, by comparing prices in 1914 (p. 348), but doesn't say in which money. (US money was official in 1899–1914, while trade in Havana still reckoned in the Spanish gold peso: R-136, §23.)
  - **Dead ends:** no month or yearly mean of the premium was found. The Library of Congress's newspapers, which gave 1883, returned errors on 24 December (503), so 1885–91 have no outside check of the
    premium. A few telegrams headed "Spanish gold" would give one.

<a id="r-161"></a>

### R-161 · Australia’s prices, 1818–50

P3 · Suited to: Codex or Claude Code · Origin: [R-159](#r-159) (2026-12-24)

Clio Infra's rates for 1851–61 turned out to be the change in the plain sum of six foods' prices. Those for 1818–50 come from the same file of New South Wales food prices.

- **Question:** are they an unweighted sum too, and is there a better index for these years?
- **Acceptance:** S1–S5; the sum tested against the file; a replacement only from a citable index or stated weights.

**Answered 2026-12-24 by Claude Code** (commit `R-161: …`), in `NSW_PRICES`: yes to both. A published index for New South Wales takes the place of Clio Infra's rates, at D.

- **The sum.** Clio Infra's rates for 1819–50 are the change in the plain sum of nine prices (**derived**; all 32 years agree to eleven decimals), in whatever unit [the History Group's file](https://gpih.ucdavis.edu/files/NS_Wales_food_p_w_1818-1983.xls)
  gives: shillings a litre of wheat, maize, barley and oats, pence a loaf, shillings a kilogram of potatoes, a pair of poultry and a dozen eggs, and butter. The file marks butter as pence; the original has shillings. Grain and potatoes count for almost nothing.
- **The index.** Butlin, Ginswick and Statham, _Colonial Statistics before 1850_ ([1986](https://rse.anu.edu.au/files/2026-02/sp12_001b.pdf)), table NSW-B7, p. 27, read on the page image: the same prices from Sydney's newspapers, and “index where av. 1848–1850 = 100”.
- **Its weights** aren't printed, but follow from the prices of 1825–50 (**derived**; largest error 0.06): fine flour 25.7%, potatoes 12.2, cheese 11.1, wheat 10.4, barley 8.3, oats 8.2, maize 7.9, bread 7.2, poultry 4.8, butter 2.4, eggs 1.8.
- **Its fault.** Flour has no price to 1824, nor cheese and oats in some years. The paper scales the other goods up by how many are missing, not by their weight (reproduced to 0.15 in all seven years), so 1825 seems 53% dearer than 1824.
  1818–24 are worked out again with the same weights; the printed figures are kept in `clio-redated.ts`.
- **Checks.** Against the GDP deflator of M. Butlin and others for 1828–50 (in [Panza and Williamson 2017](https://www.cbe.anu.edu.au/researchpapers/CEH/WP201702.pdf), table 3), yearly changes correlate at 0.83; Clio Infra's at 0.72. It may share prices with that deflator.
  Food swings more: from 1828–30 to 1846–50 prices fall by half here, and by a third in the deflator.
- **Why D:** food only, called farm prices, with no meat, tea, sugar, clothing or rent.
- **Not used:** Panza and Williamson's basket for a worker (2017, WP 2017-01, table 3) has stated quantities, but yearly prices exist for only five of its goods, and the weight of the loaf isn't given.

<a id="r-162"></a>

### R-162 · Transnistria’s rouble, from 1994

P3 · Suited to: Claude Code or Codex · Origin: [R-024](#r-024) (2026-12-24)

The user decided on 2026-12-24 to add it, described neutrally as money used in Transnistria. See [sensitivities.md](../sensitivities.md).

- **Question:** which source gives current rates that the app may use, and yearly rates from 1994, with the changes of unit?
- **Acceptance:** S1–S5; a current rate whose terms allow the use and that `pnpm data:rates` can fetch. Without one, record what was tried and leave the currency out.

**Found, 2026-12-25 (Claude Code).** The source is the Transnistrian Republican Bank (cbpmr.net). Its bulletins (_Вестник_) are on the site as zip files.

- **Current rate:** a script can fetch it (`csv.php?vid=val&date=…`, Windows-1251, back to 2001-01-01; nothing earlier). 16.10 roubles to the dollar on 2026-12-10. Browsers can't: the site sends no CORS header. The list of fawazahmed0 lacks the currency.
- **Terms: not stated; accepted by the user on 2026-12-25, with credit.** There is no `robots.txt` (404), the pages say “index, follow”, and the footer says «Все права защищены». The rates page offers the CSV file without conditions.
  Another page invites other sites to show the rates by its panel («Вы можете установить информер … на своём сайте»). No page on reuse was found.
- **Units:** Soviet notes with stamps from 23 July 1993; own notes (“coupons”) from 22 August 1994 at 100 to 1; a new rouble of 1,000,000 from 1 January 2001 (decree no. 534 of 24 October 2000).
- **Yearly rates:** the bank's averages for 2000–25; the World Bank's for 1995–97 (report 17886-MD, June 1998, table 4.1, p. 17), which are commercial banks' rates. 1994 has December only. In 1998 and 1999 the official rate
  (about 746,000 and 1,131,000) was far below the market's: 1,200,000 from mid-March 1998 (World Bank), and 3.0 to 3.7 million at the bank's own auctions of July to December 1999.
- **Prices:** the statistical service's monthly index, which the bank republishes, gives 1997–2025. For 1995 and 1996 the bank has rises of 401 and 5.5 times from December to December, the World Bank about 134 times and 10.4% a month (3.3 times). Both name the same service. Unexplained, so left out.
- **Sign:** the bank prints «руб.» after the amount. It approved a sign of its own on 31 May 2012 (П and Р with a double stroke), which Unicode lacks.

**Closed 2026-12-25 by Claude Code** (commit `R-162: Transnistria's rouble added`). **Not found:** the cash-market rate of 2015–17, when the bank held the official rate down and dollars were short (bulletin 228, pp. 37–39), as no figure was found; the first half of 1999; the prices of 1995–96.

**Dead ends:** old.cbpmr.net doesn't answer; the Internet Archive was offline; the bank's link to rates for “1992–2004” opens a table for 2006; monitorul.fisc.md refuses scripts.

<a id="r-163"></a>

### R-163 · First review of the register of sensitive subjects

P3 · Suited to: Claude Code (the `cultural-sensitivity-reviewer`) · Origin: the user (2026-12-24)

- **Question:** for each row of [sensitivities.md](../sensitivities.md) marked `to review`, is the wording accurate and neutral, and in which regions does it matter? Which subjects are missing?
- **Acceptance:** every row has cited evidence for its regions and either a proposed wording or “nothing to change”; the user has decided the ones that need it.

**Reviewed 2026-12-24 by Claude Code.** Two readers, one for places and names, one for occupations, slavery and emblems. The plain errors of fact are corrected (`YUR`, the Soviet roubles’ republics, the flags of `X-TWY`, `X-TWL` and `X-PHJ`, two aliases, the caption of the 1938 coin, a senseless sentence about the kuna). [sensitivities.md](../sensitivities.md) has every subject, what the app shows, and the evidence.

- **Decided 2026-12-25:** the user accepted the ten proposals on wording and pictures, and “Place today” for Biafra.
- **Decided 2026-12-25, the other eight:** Taiwan, Western Sahara, Tibet, the Confederate dollar and Fiume stay as they are; Kosovo too, with a line on names in the Methodology; Somaliland’s shilling is to be researched ([R-165](#r-165)); camp and ghetto money stays out.
- **Second review, 2026-12-25:** Biafra, the Far Eastern roubles, the Baltic currencies of 1940–41 and Transnistria, and the laws on Soviet emblems. Two plain errors are corrected: the date the Baltic currencies were abolished, and “Issuer: Russia” for the Far Eastern roubles.
- **Closed 2026-12-25 by Claude Code:** the user accepted the last five proposals: who issued Biafra’s, Chita’s and the Far Eastern Republic’s money, notes on them and on Transnistria, the Soviet annexation of the Baltic states, and notes in place of the Soviet flag as icons.
- **Not found or not read:** a source for the regions of a few rows, listed at the end of the register; Lithuania’s law of 2022 on propagating totalitarian regimes. New subjects get rows of their own as they come up.
- **Seen, not changed:** Republika Srpska used Yugoslavia’s dinar from 1994 to 1998 (Wikipedia, “Republika Srpska dinar”), but `X-YUG` and `YUM` don’t list Bosnia. (2026-12-25: `YUM` now does; `X-YUG` stays, as Liganda says it never reached there.) Estonia, Latvia and Lithuania are not listed for `RUR`, though its links to their currencies date from 1992.

<a id="r-164"></a>

### R-164 · England’s prices, 1661–1750: which index

P3 · Suited to: Claude Code or Codex · Origin: [R-158](#r-158) (the user’s request, 2026-12-24)

The app uses Schumpeter’s and Gilboy’s index (from the BIS), as the Bank of England does. By 1711–20 it has fallen about 15% further from 1661 than Clark’s cost of living. If Clark is right, pounds from before 1661 are worth up to about 17% more than the app says.

- **Question:** which index is best supported for 1661–1750, and what makes them differ: goods, weights, place, or the kind of price? And why do Allen and Clark part before 1550?
- **Acceptance:** S1–S5; the indices compared for level, coverage, weights and the year they name; the effect on £1 of 1400, 1600, 1650, 1680, 1700 and 1720; a recommendation. The user decides.

**Answered 2026-12-24 by Claude Code; the change of index waits for the user.** Recommended: use Allen's London index for 1661–1770 too, as for 1500–1660 and 1771–1870. The app already has it, under CC0: Clio Infra's British rates are Allen's index in every year of 1501–1913
(equal to ten decimals). It would leave one index from 1500 to 1870 and no join at 1661 or 1770. The change is commit `R-164 (FOR THE USER TO DECIDE): …`.

**Schumpeter's index stands alone.** Means of each index, 1661–70 = 100 (**derived**; Allen moved to the year his harvest year ends in, as in R-158):

| Index                                | 1641–60 | 1671–80 | 1681–90 | 1691–1700 | 1701–20 | 1721–40 | 1741–60 | 1771–90 |
| ------------------------------------ | ------- | ------- | ------- | --------- | ------- | ------- | ------- | ------- |
| Schumpeter (BIS, used now)           | –       | 91      | 85      | 93        | 81      | 75      | 80      | –       |
| Allen, London                        | 102     | 103     | 96      | 109       | 97      | 96      | 99      | 121     |
| Clark, cost of living                | 101     | 100     | 94      | 108       | 100     | 100     | 100     | 125     |
| Phelps Brown and Hopkins             | 99      | 97      | 90      | 104       | 98      | 92      | 97      | 130     |
| GDP deflator (Broadberry and others) | 98      | 99      | 97      | 105       | 100     | 97      | 99      | 118     |

- **Where it goes wrong:** before 1701. Set against 1771–90, the 1701–20 level of all five lies between 75 and 84, and Schumpeter's 75 is Phelps Brown's. For the 1660s hers is 93 and the others' 77 to 85.
- **The four aren't independent.** All lean on Rogers's and Beveridge's prices, and Broadberry's farm prices are largely Clark's. They agree about the same evidence used with proper weights, not four separate times.

**Why they differ**

| Index                    | Goods                                                                                              | Weights                                                                                        | Prices and place                                                                               | Year                                                                                                                                                             |
| ------------------------ | -------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Schumpeter 1660/1–1696/7 | 5: broadcloth, kersey, leather backs, tallow candles, wheat (1938, p. 22)                          | none: “a simple unweighted arithmetic mean” (p. 33), so wheat is 20% and cloth and leather 60% | contracts of the Admiralty, Greenwich Hospital, Westminster School and the like, mostly London | harvest year, named by the BIS by the year it ends in                                                                                                            |
| Schumpeter 1695/6 on     | 31: 22 of food and drink, 9 of fuel, light and clothing (p. 22)                                    | none; cereals about 30% (p. 23)                                                                | the same                                                                                       | the same                                                                                                                                                         |
| Allen                    | 12 and rent at 5%: bread, beans, meat, butter, cheese, eggs, beer, soap, linen, candles, oil, fuel | a fixed yearly basket (182 kg of bread, 26 kg of meat, 182 l of beer)                          | London and the south: Rogers, Beveridge, Mitchell and Deane's London loaf from 1545            | harvest year by its first year to 1759, calendar from 1761 (**derived**: Clark's changes fit 0.93 a year later over 1751–60, 0.96 in the same year over 1761–70) |
| Clark                    | about 44, with house rents                                                                         | shares of spending: food 72%, clothing 12%, lodging 4.5% (2010, table 29)                      | England                                                                                        | the year of the January inside it                                                                                                                                |
| Phelps Brown and Hopkins | up to 20; no rent, and drink inferred from malt and hops (Clark 2004, app. 1)                      | fixed quantities of 1451–75                                                                    | southern England                                                                               | the year it ends in, by its peaks (1711, 1757)                                                                                                                   |
| Humphries and Weisdorf   | no index of their own: “CPI per day: Allen (2009)” (2016)                                          |                                                                                                |                                                                                                |                                                                                                                                                                  |

- **The goods.** She calls the five “of course, inadequate”. In Allen's file, from the 1660s to 1701–20, wheat falls 15% and a London school's broadcloth from 9s. to 8s. a yard, while beer rises 23% and meat 4%. Beer, meat, bread and rent aren't among her five.
- **The join.** The two indices share two years, 1695/6 and 1696/7, both dear, and the old one is raised by their ratio (p. 33). All of 1661–94 rests on that.
- **Not retail against wholesale.** Contract prices “frequently remained unchanged for years” (p. 22), which dulls her yearly changes; she says it matters little over long periods (p. 33).
- **Feinstein** starts in 1770, and Crafts and Mills in 1750, so neither helps before 1750.

**Allen and Clark, 1500–50.** From 1501–20 to 1581–1600 Allen's index rises 2.9 times and Clark's 3.2 (**derived**).

- **The loaf explains it.** Allen has no price of bread before 1545. He works it out, in grams of silver, as 0.063 + 0.031 × the day's wage + 1.226 × a litre of wheat (his file, sheet Prices, column CO). From 1545 he uses the printed price of the London loaf, which is a fifth
  below that formula in 1546–55 and a sixth in 1576–95. So bread, two-fifths of his basket, drops where the two meet. With the formula throughout, half the gap goes. With Clark's wheat in place of the loaf, all of it does.
- **Two smaller faults:** his meat is one unchanging price from 1501 to 1540, and his beer rises 2.7 times by 1541–60 where Clark's rises 1.1, which hides part of the gap.
- **Clark is better supported there:** he has prices for wheat, beer, butter, eggs, fuel, cloth and rent in nearly every one of those years, and no change of method at 1545. After 1580 there is little between them.
- **Not proposed:** using our index of Clark's goods up to about 1550 instead of 1499 would lower prices before then by about 8% against later ones. It is a separate change, inside tier C's margin.

**Effect on £1, in pounds of 2016**

| £1 of | Now (R-158) | With Allen, 1661–1770 | Change | The Bank's, on the ONS's revision |
| ----- | ----------- | --------------------- | ------ | --------------------------------- |
| 1400  | 538         | 582                   | +8.0%  | 610                               |
| 1600  | 155         | 168                   | +8.0%  | 169                               |
| 1650  | 86          | 93                    | +8.0%  | 101                               |
| 1680  | 121         | 125                   | +3.6%  | 122                               |
| 1700  | 119         | 125                   | +4.4%  | 120                               |
| 1720  | 134.5       | 134.7                 | +0.1%  | 135                               |

- **Single years mislead.** Over eleven years the change is +13% for the 1660s, nothing around 1680, −2% around 1700, −7% around 1720 and −9% around 1750. The Bank's own figures use Schumpeter, so they can't judge the change.
- **Every year to 1660 moves by the same 8%.** With Clark's index in its place it would be 5 to 7%, and with Phelps Brown and Hopkins's 20 to 22%.

**Licences:** Clio Infra CC0. Clark's and Phelps Brown's indices are in copyright, with no open licence; their yearly figures here were read for checking, Clark's from the Bank of England's workbook, which is for checking only.

**Not read:** Mitchell (1988) and Allen (2001; the file sends readers there for its methods), and Broadberry and others' book of 2015 (their working paper of 2010 was). **Dead ends:** web searches found no published criticism of Schumpeter's index for these years; Officer's old series for MeasuringWorth has been replaced by Clark's.

**The case for Schumpeter, argued and judged, 2026-12-25, by Claude Code** (the user's request; research only, no data changed). **Verdict:** the case fails for the level, with about 85% confidence, but it weakens the other side. The others hide a real fall in the price of goods. A fair reading of 1661–70 to 1701–20 is
a fall of 0 to 10%, not 19%. Allen's −3% is inside that; Schumpeter's is outside it. If the change is made, all of 1661–1770 should be C, not B from 1696.

_The strongest case for her_ (percentages compare 1701–20 with 1661–70, and are **derived**, unless said):

- **Their agreement hides disagreement.** Clark's meat falls 17% (his table 5, 2004, pp. 52–53) and Allen's rises 4%; Clark's dairy rises 20%, and Allen's butter and cheese fall 1% and 11%.
- **Allen's basket is partly frozen.** Beans, meat, cheese, eggs, soap and linen, 28% of it in the 1660s, change in only 5 to 11 of 59 years, by steps. His beef is 3s. 6d. in every year from 1657 to 1689. The four goods that move nearly every year (bread, butter, candles, coal) fall 10% together. (His note “Prices up to 1702 are from Rogers”, then Mitchell and Deane, belongs to the raw grain columns. The basket's bread is London's loaf, one source throughout, so that splice doesn't count against it.)
- **Taxes and rent hold Clark's index up.** Beer (+22%), salt (×2.7), soap, light and rent (+24%) offset grain (−10%), meat, sugar and clothing (−5%). Without the first four and rent his index falls 4%; grain and clothing alone, 8%. His bread isn't a price of bread: “I infer bread prices from wheat prices” (p. 18), later with wages, salt, fuel and candles too (2010, §19).
  Gaps are filled by “an 11 year centered moving average” (2010, §18).
- **The GDP deflator is flat because services rise.** In the Bank's workbook (sheets A6 and A7) farm prices fall 9% and industry's 3%, and services rise 11%. Broadberry and others price services with “wage rates and house rents from Clark (2004)” (2010, p. 15). They also deflate government spending by her index (p. 12), so it isn't wholly independent of her.
- **Phelps Brown and Hopkins disclaim theirs:** “we know little or nothing about some important costs, notably rent, and the prices we do have are more wholesale than retail” (1956, p. 296). Some of their weights were set “in the half-light of general knowledge” (p. 298). Drink is malt, hops and sugar, not beer (p. 303).
- **Allen and Clark each attack the other's foods.** Allen: “For most foods categories, Feinstein's methods are superior” to Clark's, whose beer series “is a producer price, not a consumer price” (_Pessimism Preserved_, working paper, p. 9). That is about 1770–1869, not these years.
- **Money.** Coin rose 5% (Palma, in sheet A22) while real output rose about a third (A6, A7; England, then Great Britain). At an unchanged velocity, prices would fall about a fifth. This is weak: coin rose by nearly half from 1640 to 1660 while prices rose by about a tenth, and notes and bills aren't counted before 1696.

_The strongest reply:_

- **No other set of goods falls 19%.** Of 50 goods in Clark's yearly prices (Allen and Unger's database), 23 fall and 27 don't; the median is +1%. Only stockings (−27%), cheese (−24%) and wool (−21%) fall by as much. Farm prices, the lowest of the broad groups, fall 9%. Allen without beer, soap and eggs falls 7%.
- **Beer really rose.** A quart in London went from “2d. in 1688 to 2½d. per quart by 1694”, as the duty on strong beer rose “from 2s. 6d. to 4s. 9d. a barrel” (Pryor, _Brewery History_ 161, 2015, pp. 57–58). That is 25%, from the history of brewing, and it supports Allen's 23% and Clark's 23%. A tax is part of the price a buyer pays.
- **Grain abroad and at home fell by a tenth or so, not a fifth.** In silver, wheat: Amsterdam −6%, Utrecht −7%, Arnhem −15%, Leiden −16%; rye at Arnhem −20%. Eton and Exeter wheat −11%, Winchester +10%, Edinburgh +9%. London's assize loaf −12%. For Scotland's grain, prices fell “from mid century until the late 1670s” and then crept up (Gibson and Smout 1995, p. 165); for England,
  Bowden “emphasised the rather moderate nature of the downward trend” (p. 166).
- **Wages didn't fall by a fifth.** Farm workers' fell 6%, and craftsmen's rose 10% (Clark, in sheet A47). The exception is on her side: Allen's London craftsmen fall 15%, though his London labourers rise 10%.
- **Her fall is in four goods.** Taking Eton wheat out, her broadcloth, kersey, leather and candles fall about 14% to the 1680s and 10% to 1696–97 (approximate). Leather may drive much of it: Rogers finds backs and butts in naval stores at 28s. 8½d. in 1663 and 14s. 3¾d. in 1669, “a marked contrast” (1887, p. 413, read on the page). That fall may be real, or a change of quality; either way, one good that halves takes about a tenth off an average of five. On candles he finds “a steady rise towards the conclusion of the period” (p. 383).
- **She misses the dear 1690s.** From 1661–70 to 1696–97 hers falls 2.5% where the others rise 9 to 15%. After 1696–97 hers falls 17%, theirs 10 to 14%.
- **She has the same faults, worse:** contract prices, five goods, and wheat from Tooke. Her prices are also Beveridge's, not a separate witness.
- **Published criticism exists.** Eltis, who used it for 1663–97: “The Schumpeter price index used to convert current to constant values is neither weighted nor broadly based” (_Journal of African History_ 35, 1994, note 13, taken from the publisher's extract by a fetching tool, not read on the page itself). This corrects the dead end above.

_How independent the others are:_ less shared than said above. By Allen's own source notes, London's loaf (Mitchell and Deane) is 49% of his basket in the 1660s; beans, meat, beer, butter and cheese, from his _Enclosure and the Yeoman_, which draws on Bowden, are 34%; the 18% left is Rogers and Beveridge. Clark leans on Rogers and Beveridge for most
goods, and Phelps Brown and Hopkins on Beveridge (McCusker 1992, p. 334). Broadberry's farm prices are Clark's. So there are about two and a half witnesses, not four. The loaf (−12%) and Clark's wheat (−10%) are the best independent check.

_The Bank of England_ calls her index part of its “preferred measure” (sheet A47) but gives no reason there. The same sheet has an “RPI based index” that uses Clark for 1600–1750. In 2022 one of the workbook's compilers, with Jason Lennard, used Clark's domestic expenditure deflator “from 1209 to 1830” instead
([LSE](https://www.lse.ac.uk/Economic-History/AlumniNewsletter/Newsletter-21-22/Summer-21-22/Inflation)). That deflator rises about 1.5% from the 1660s to 1700–19 (Clark 2010, table 27).

_Which concept suits the app:_ cloth, leather and candles did get cheaper, and a general price level should count them. But hers counts cloth and leather as 60%, where Clark gives clothing 12%. The app's price index is “normally CPI” (spec §3), what households paid; Allen's basket is nearer that, and is what the app uses on both sides of these years.

_A correction to the join above:_ the series in use (Mitchell's, through the BIS) is linked at 1696/7 alone (122 ÷ 100), not at both years. By both years the factor would be 1.24, the 1660s 1.6% higher, and her fall 20%. So the fault isn't in the link.

| Choice for 1661–1770                | £1 of 1400 | 1600 | 1650 | 1680 | 1700 | 1720 | Judgement                                                                                                   |
| ----------------------------------- | ---------- | ---- | ---- | ---- | ---- | ---- | ----------------------------------------------------------------------------------------------------------- |
| Keep Schumpeter                     | 538        | 155  | 86   | 121  | 119  | 134  | Defensible only as C throughout, with a note that other indices put earlier pounds 5 to 22% higher          |
| Allen (commit `780cdd33`)           | 582        | 168  | 93   | 125  | 125  | 135  | **Recommended**, but C for all of 1661–1770: spec §6.3 has “Clio Infra before 1900” at C                    |
| Geometric mean of the two (derived) | 560        | 161  | 90   | 123  | 122  | 135  | Not recommended: no source gives it, and it averages a sound figure with a poor one. Useful as a check only |

- **A stated range** is the honest middle course: Allen's figure, C, and a note that goods alone fell by up to a tenth, so pounds before 1661 could be worth up to about 7% less than shown. (Allen's fall is 3%; a fall of 10% would take 0.90 ÷ 0.97.)
- **What would change the verdict:** Beveridge's 1939 tables showing that ordinary cloth, shoes and candles fell by a fifth or more at several buyers; yearly retail prices of meat and beer from 1660 to 1720 that fall; or a published index with proper weights that falls 15% or more.
- **Beveridge (1939) read, 2026-12-25**, from a borrowed scan of the 1965 facsimile (the user's loan; page images, by eye). The test set above fails: cloth, shoes and candles did not fall by a fifth. Means of the 1660s against 1700–19 (**derived**, from the price-relatives, base 1720–44, or shillings where said; some series have gaps):
  - Leather backs, naval stores +2% (pp. 738–740). The table prices them by the back “to 1654 and by the doz. lb. thereafter” (p. 640); a mix of measures may explain Rogers's halving (inference).
  - Cloth: Winchester 0% (pp. 702–704), Eton −7% (pp. 708–709), Westminster broadcloth −11% (pp. 712–713).
  - Candles: Eton +5% (pp. 709–711), Westminster +14% (pp. 712–713). Raw tallow, naval stores, −17%.
  - Shoes, royal Maundy: 3.50s. in 1660–66, mostly 3.75s. in 1711–19 (p. 457).
  - Meat: Winchester 0%, Charterhouse beef +13% (from 1666–69 only, p. 716), Eton mutton −24%. Malt: Winchester +27%, Eton +5%. Charterhouse bread −2%.
  - Beer at court: about 52 to 70s. a tun in the 1660s, 65 to 80s. in 1700–19 (p. 434).
  - The median of the fourteen series averaged is about +1%. It is unweighted, a check and not an index.
  - Court prices were cut in 1667 by reform as well as by the market: from 1666 to 1667 “17% for Holland A and Maundy Cloth”, where the cut in fees alone would make 5% (p. 444).
  - Not read: the folding tables of price-relatives (not in the scan where looked for), and which of these series Schumpeter used.
- **Not read:** Mitchell (1988), and so Mitchell's reasons; Deane and Cole; Wrigley and Schofield's appendix 9; Hatcher and Stephenson's _Seven Centuries of Unreal Wages_ (abstracts only: it is about wages and work, and nothing on these prices was found); Bowden (1985); Allen (1992, 2001); Phelps Brown on Gregory King's notebook (1990);
  O'Donoghue and others (2004); Broadberry and others' book of 2015, so the pre-1700 make-up of services is assumed to match the 2010 paper's; Eltis's text beyond the note.
- **Dead ends:** the statute site's text of the 1660 excise Act was read only in part; Holland's yearly consumer index wasn't found in an open file.

**Decided 2026-12-25 by the user, and done:** Allen's index, through Clio Infra's rates, for 1661–1770, all C, with a note that pounds from before 1661 could be worth up to about 7% less than shown. £1 of 1400 goes from £538 to £582 of 2016, and £1 of 1700 from £119 to £125. A golden test pins the rates and tiers.

<a id="r-165"></a>

### R-165 · Somaliland’s shilling, from 1994

P3 · Suited to: Claude Code or Codex · Origin: [R-163](#r-163) (2026-12-25)

The user decided on 2026-12-25 to research it. It would be described neutrally as money used in Somaliland, as Transnistria’s rouble is ([R-162](#r-162)). See [sensitivities.md](../sensitivities.md). The date in the title is unverified.

- **Question:** when was it issued and at what rate to the Somali shilling, which yearly and current rates may the app use, and where was it used beside the dollar and the Somali shilling? Is there a price index?
- **Acceptance:** S1–S5, with a current rate whose terms allow the use, or a cited last rate. Without either, record what was tried and leave the currency out.
- **Leads, unread:** the Bank of Somaliland; FEWS NET and the World Food Programme, whose market data for Somalia may price goods in it.

**Found, 2026-12-25 (Claude Code).**

- **Start:** introduced on 18 October 1994 at 1 for 100 Somali shillings (Wikipedia, “Somaliland shilling”), or put into circulation that November at 50 to the dollar (Symes, “The Bank Notes of Somalia, Part 4”). Somali shillings stopped being legal tender there after 31 January 1995.
- **Yearly rates:** the planning ministry's _Somaliland in Figures_ gives a buying and a selling rate for 2007–10 (edition 8, table 105, p. 86) and 2011–15 (2015, table 89, p. 86). The two headings are the other way round in the second, so the app uses the middle (**derived**); B. For 2021–25 the DOOR Center's summary report (November 2026, p. 5) prints the averages of _Somaliland in Figures 2026_, table 58; B, as the yearbook itself wasn't found. ISIR gives 8,660 for 2023 and 9,000 for 2024 (_2025 Budget Analysis_), 1% and 5% lower.
- **1994, D:** the rate at the notes' introduction that November.
- **1996–2006:** the monthly survey by FSNAU and FEWS NET, from a file the user downloaded on 2026-12-25 (see m0-data-sources). Yearly averages, C; D for 1996, 2000 (five months) and 2001 (December alone). 1996 and 1997 have their months too, as the dollar went from 501 to 4,000 shillings in 1996.
- **2016–20, C:** the World Food Programme's monthly survey in Hargeysa, Burco and Borama, on the Humanitarian Data Exchange (added 2026-12-25; see m0-data-sources). It has no year in which the rate moved by more than about 40%, so months aren't stored for those years: the app keeps them only for episodes above 100% a year ([m6-spec](../m6-spec.md)).
- **Current rate:** the monthly survey by FSNAU and FEWS NET, 10,900 in October 2026, C, read with Somalia's (`src/lib/data/rates/fews.ts`; the user's decision). The backup, once that is over 100 days old, is the official 11,000 (buying) and 11,100 (selling) of 6 August 2026, from Radio Ergo (25 August) and Horn Diplomat (24 December); C. It is written by hand in `src/lib/data/rates/somaliland.ts`. The yearly 2026 is the survey's average of January to October, 10,808.9 (**derived**).
- **Prices:** yearly inflation for 2021–25 from the same page of the DOOR Center's report; B. The ministry's index of 2012 to January 2016 (_Report on the Development of the Consumer Price Index_, February 2016) isn't used, as nothing readable joins the two.
- **Use beside other money:** the ministry prints rates for the birr and the Djibouti franc too, and dollars circulate through mobile money (Radio Ergo).

**Not found:** 1995. **Not readable:** the Ministry of Finance is reported to give about 7,556 for 2016, 9,328 for 2017 and 10,189 for 2018 (a search engine's summary of `govsomaliland.org/uploads/files/2020/08/2020-08-28-06-16-22-8949-1598595382.pdf`, **unread**). That site returned error 522 all day and the Internet Archive was offline. The survey's figures for those years are 0.4%, 3% and 2% lower. The Bank of Somaliland's site (bankofsomaliland.com) refused or didn't answer.

**Closed 2026-12-25 by Claude Code** (commit `R-165: Somaliland's shilling added`).

<a id="r-166"></a>

### R-166 · A map of where and when each currency was used

P3 · Suited to: Claude Code; the open points to Codex or ChatGPT Deep Research · Origin: the user (2026-12-25)

The map is built ([spec §4.6](../spec.md#46-map), D17). What it still lacks needs sources:

- **States by currency before 1886.** The 186 currencies in `scripts/data/map-states.ts` are drawn as the states named there, chosen by issuer and years. The rest are dotted, by today's borders. Which of those can be tied to a state in Cliopatria?
- **Borrowed borders** (2026-12-25). In years for which Cliopatria has none of a currency's states, the nearest year's stand in, dotted. The first of Babylonia's are only the land around the city, so the shekel before 1800 BCE shows as a small patch. Which earlier states of Mesopotamia should it be tied to?
- **Wartime.** Neither the Reichsmark in Austria (1938–45) nor the money of occupied countries has borders of the war. Cliopatria has Germany's occupied territory, and could be used for 1938–45.
- **Places left blank** because the catalogue lists no currency there in some years. Africa 1880–1960 was researched on 2026-12-25 and 26, and the user has yet to look it over: [the evidence and what is still open](m0-data-sources.md#colonial-africas-money-on-the-map-2026-12-25-r-166). Its 19th century was researched on 2026-12-26: [evidence, what is still blank, areas that look too wide, and money the catalogue lacks](m0-data-sources.md#africas-money-in-the-19th-century-on-the-map-2026-12-26-r-166). Two of those were added the same day, [Uganda's cowries and guinée cloth](m0-data-sources.md#ugandas-cowries-and-guinée-cloth-2026-12-26-r-166); open there: guinée before 1842 and after 1895, cowries before 1893. Before 1886 the rest of the world was gone through on 2026-12-27: [the report](incoming/2026-12-27-R-166-money-in-blank-states.md), with [every area it proposes](incoming/2026-12-27-R-166-proposed-areas.csv). Its known money and its states without coins are [on the map](m0-data-sources.md#known-money-third-round-and-states-without-coins-2026-12-27-r-166); its 62 new currencies, Bengal’s cowries before 1669, and what was found on 2026-12-28 are not. **Pending work is one checklist, [the report’s section 15](incoming/2026-12-27-R-166-money-in-blank-states.md#15-to-do-what-is-ready-and-what-is-pending):** four live notes to correct, 80 areas to draw, the currencies to build, the Tarim’s label to change, notes for the user to approve, and the checks to run first. Balhae has [silk and rice](m0-data-sources.md#silk-and-rice-in-balhae-2026-12-28-r-166).
- **Equatorial Guinea's CFA franc** starts in 1993 (CLDR). Wikipedia ("CFA franc") has the country joining in 1985. The history has the same gap.
- **Towns:** ten that were renamed. Danzig/Gdańsk, Lemberg/Lviv and Königsberg/Kaliningrad are left out until someone has settled which name to give for which years.
- **Occupied China, 1938–45:** the Federal Reserve Bank's and the Central Reserve Bank's yuan are dotted over all of China. Which provinces did each cover?
- **Sarawak and North Borneo, 1942–45:** their own dollars are still shown beside the Japanese dollar. Were they withdrawn, and when?
- **Occupied eastern and southern Ukraine** (researched 2026-12-25; coloured the same day, by the user's decision):
  - **Donetsk and Luhansk "people's republics", the area held before 2022.** Both used several currencies from spring 2015, and the rouble was the main one by September: "Сейчас основная денежная единица - это рубль" ([Interfax, 12 September 2015](https://www.interfax.ru/world/466311), quoting a Donetsk official); in Luhansk from 1 September it was "the official monetary unit for taxes, the budget, wages, pensions, and other social benefits" ([RFE/RL](https://www.globalsecurity.org/wmd/library/news/ukraine/2015/ukraine-150903-rferl01.htm)). In February 2017 Luhansk still used roubles "unofficially alongside the Ukrainian hryvnia" ([Moscow Times](https://themoscowtimes.com/news/ukraines-breakaway-luhansk-republic-adopts-russian-ruble-57280)). Wikipedia dates the rouble in Donetsk to 1 January 2015, but the Interfax report it cites does not say so.
  - **Kherson and Zaporizhzhia.** In Kherson a zone "when both the Ukrainian hryvnia and the russian ruble were in circulation" began on 23 May 2022 ([Ukraine's ombudsman, 24 May 2022](https://ombudsman.gov.ua/en/news_details/upovnovazhenij-rosijski-zagarbniki-vvodyat-v-obig-rubl-u-timchasovo-okupovanij-chastini-hersonskoyi-oblasti)). Until the end of 2022 "w regionach obowiązywał system dwuwalutowy – ukraińska hrywna i rosyjski rubel" ([Rzeczpospolita](https://www.rp.pl/finanse/art37708881-na-wschodzie-ukrainy-rubel-zastapil-hrywne), on Zaporizhzhia).
  - **All four from 2023.** Russia's laws of 4 October 2022 make the rouble the currency and allow the hryvnia "До 31 декабря 2022 года" (article 19 in each: [Donetsk](https://www.zakonrf.info/doc-37493235/st19/), [Luhansk](https://www.zakonrf.info/doc-37493158/st19/), [Zaporizhzhia](https://legalacts.ru/doc/federalnyi-konstitutsionnyi-zakon-ot-04102022-n-7-fkz-o-prinjatii/), [Kherson](https://www.zakonrf.info/doc-37493291/st19/)). In April 2023 the hryvnia was "still used, even if partially" ([OPORA](https://oporaua.org/en/viyna/24687-ponad-rik-v-okupatsiyi-iak-provaliuiutsia-plani-rosiyi-v-ukrayini-24687)). Nothing was found on its use since. Ukraine's central bank holds the hryvnia to be the only legal tender in all of Ukraine ([NBU](https://bank.gov.ua/en/news/all/zaprovadjennya-obigu-rosiyskogo-rublya-na-timchasovo-zahoplenih-teritoriyah-ukrayini--tse-zuhvale-porushennya-rf-ta-tsentrobankom-rf-mijnarodnih-konventsiy)).
  - **Shapes.** Natural Earth has the two pre-2022 areas (`C02`, `C03`; already outlined) but no front line. Russia holds about 99% of Luhansk region, and roughly three quarters each of Donetsk, Zaporizhzhia and Kherson ([Wikipedia's table](https://en.wikipedia.org/wiki/Russian_occupation_of_Ukraine), undated). The four regions come from its 1:10m file. DeepState maps the front line; its licence has not been checked.
  - **On the map.** The two pre-2022 areas: hryvnia and rouble 2015–2022, rouble from 2023. The rest of the four regions from 2022: both currencies, dotted ("used somewhere within these borders"), because the front line moves.
  - **Open.** A front line with a licence that allows it, by year; whether the hryvnia is still used behind it; the small parts of other regions that Russia holds, which show the hryvnia alone.
- **Contested places still shown by their state's money alone** (found by the sensitivity review of the timeline; researched and applied to the map and timeline 2026-12-25; the _Proposal_ lines say what was applied). By the user's rule for Crimea and the Golan Heights, the map shows the money used, not whose land it is.
  - **Northern Cyprus.** The Turkish lira "became current immediately after the occupation" of 1974; just before the declaration of November 1983 it became "the nominal accounting unit", and the Cyprus pound was "tolerated for private use until it got fully demonetized in March 1991" ([liganda.ch](https://liganda.ch/ligmohi/CY_monhist.html)). The pound was fixed at 36 lira in "1974 yılı ve sonrasında" ([Yenidüzen](https://www.yeniduzen.com/troyka-ile-turkoyka-kibrisin-neo-kurtaricilari-80669h.htm)). It was abolished by a decision of 16 May 1983 ([Turkish Wikipedia](https://tr.wikipedia.org/wiki/K%C4%B1br%C4%B1s_liras%C4%B1), which cites nothing). Law 27/1991 is said to give the same date; its server did not answer, so it is unread.
    - _Proposal:_ Natural Earth's area `B20`: pound and lira 1974–1983, then the lira (`TRL`, `TRY`). The pound and the euro in the rest of the island.
  - **Abkhazia.** The rouble, "rather than any currency of its own"; it "may shun the Georgian currency (lari)" ([openDemocracy, 2005 or earlier](https://www.opendemocracy.net/en/abkhazia-2772jsp/)). In both Abkhazia and South Ossetia "the basic means of payment is the Russian ruble" ([_After Shevardnadze_](https://www.files.ethz.ch/isn/105015/fulltext.pdf), PDF p. 48, about 2004).
  - **South Ossetia.** "The currency is the Russian rouble" ([Crisis Group, June 2010](https://www.files.ethz.ch/isn/117221/205%20South%20Ossetia%20-%20The%20Burden%20of%20Recognition.pdf), PDF p. 9). The Akhalgori district, taken in 2008, used the lari: "Both the Russian rouble and Georgian lari are in circulation in Akhalgori" (note 49), until its shops were barred from taking it from 15 January 2011 ([Caucasian Knot](https://www.eng.kavkaz-uzel.eu/articles/15784)). Traders at the Ergneti market, closed in 2004, are said to have preferred the lari ([JAMnews](https://jam-news.net/georgian-ossetian-conflict-and-ergneti-market/)).
    - _Proposal for both:_ areas `B35` and `B37`: the rouble, with the lari dotted in South Ossetia to 2010. **The first year is open.** Nothing read is earlier than about 2004. A US State Department chronology is said to have the rouble in use in Abkhazia in 1998 (the site refused the download). That it simply went on from 1992–93, when Georgia left it for the kuponi (5 April 1993), is likely, but an inference.
  - **Kosovo.** From 4 October 1999 "the designated currency to be used for compulsory payments shall be Deutsche Marks", with a fee of "ten percent" for paying in dinars ([UNMIK direction 1999/2](https://unmik.unmissions.org/sites/default/files/regulations/02english/E1999ads/ADE1999_02.htm)); contracts could be in "any currency agreed upon by the parties" ([regulation 1999/4](https://unmik.unmissions.org/sites/default/files/regulations/02english/E1999regs/RE1999_04.htm)). The euro followed in 2002 ([direction 2001/24](https://bqk-kos.org/wp-content/uploads/2024/11/Administativ-Direction-2001-24.pdf)). In January 2024 the dinar was still "the main currency used in everyday life" in areas with a Serb majority ([BIRN](https://balkaninsight.com/2024/01/18/kosovo-institutions-silent-on-enforcing-euro-only-rule-in-serb-areas/bi/)), which ten municipalities had kept "for two decades" ([RFE/RL](https://www.rferl.org/a/kosovo-serbia-dinar-ban-sever-lifeline/32790027.html)). Only the euro may be used in cash from 1 February 2024, but in November 2025 the dinar "continues to circulate" in the north ([Vreme](https://vreme.com/en/ekonomija/dinar-i-dalje-u-opticaju-u-srpskim-opstinama-na-kosovu/)).
    - _Proposal:_ the mark 1999–2002 and the euro from 2002 all over; the dinar (`YUM`, `CSD`, `RSD`) dotted from 1999 to now.
  - **Tibet.** The srang was used "between 1909 and 1959", beside the tangka until the 1950s ([Wikipedia](https://en.wikipedia.org/wiki/Tibetan_srang)); notes of 100 srang were issued every year from 1951 to 1959 ([_China's Tibet_](http://www.ctibet.org.cn/xzwh/201404/t20140402_2262198.htm)). The renminbi was not Tibet's money from 1951: the army paid in silver dollars ("一切购买活动全用藏族人民信任的银元（“袁大头”）支付"). A notice of 15 July 1959 made the renminbi "法定本位币", at 1.5 to the silver dollar, both circulating; one of 10 August abolished Tibet's own money; silver dollars were barred from circulation by rules of 10 May 1962 ([an unsigned article on China's monetary unification](https://www.lsqn.cn/teach/LUNWEN/200907/132501_8.html)). The rate was 50 srang in notes to the yuan ([Chinese Wikipedia](https://zh.wikipedia.org/zh-hans/%E8%A5%BF%E8%97%8F%E8%B4%A7%E5%B8%81%E5%8F%B2); _China's Tibet_ has the same).
    - _Proposal:_ no renminbi before 1959. Silver dollars (`X-CNU`, which the catalogue ends in 1948) 1951–1962. The srang is in the catalogue as `X-XTS`, 1909–1959: 1 srang = 6⅔ tangka, 50 to the yuan in 1959. The notices themselves should be found.
  - **Western Sahara.** "From the last quarter of the 19th century until 1976, the Spanish peseta was used as the main currency". Since then the dirham in the part Morocco holds, and in the rest "the Algerian dinar is mainly used" ([Andreev 2022](https://jceeas.bdi.uni-obuda.hu/index.php/jceeas/article/download/82/171/524)).
    - _Proposal:_ the peseta 1886–1976, dotted, as nothing read says how far inland it was used. From 1976 the dirham in area `B19` (about 178,000 km²) and the Algerian dinar, dotted, in `B28` (about 91,000 km²), both measured from Natural Earth. The line between them is recent, so the dirham stays dotted over the whole for the years of the war. Mauritania's ouguiya in the south, 1976–79, is already shown.
  - **Second pass, 2026-12-25** (a subagent's research; the items marked † were reopened and checked before use, the others are as it reported them):
    - _Abkhazia and South Ossetia:_ the first year is no longer an inference. "The Russian rouble, the de facto currency in Abkhazia, quickly shed its value" in the early 1990s, and old roubles were exchanged there after the war ([International Alert 2004](https://www.international-alert.org/app/uploads/2021/09/Caucasus-War-Economies-To-Peace-Economies-EN-2004.pdf), p. 160)†. In summer 1992 South Ossetia's Supreme Soviet decreed "что Южная Осетия остается в рублевой зоне"; Georgia's coupon lost all value within a year ([_National Banking Journal_ 2008](https://nbj.ru/publs/archive-publ-14057/29483/))†. The decree itself wasn't found. In Gali both the rouble and the lari are reported in 2011 and 2019 only, so the map has no lari in Abkhazia.
    - _Applied since the first pass:_ the rouble in South Ossetia is dotted to 2007, as Akhalgori was under Georgia until 2008, with the kuponi (1993–95) and the lari (1995–2010) dotted beside it.
    - _Tibet:_ **corrects the first pass.** "1955年昌都地区改为人民币与银元混合流通市场", and from 1958 Tibetan cadres and the army used the renminbi among themselves ([西藏在线](https://www.tibetol.cn/2013/06/20/b4ceccafba8e11eeb3d00c42a1e8003a.html))†. So the renminbi is dotted for 1955–58. The notice of 10 August 1959 is (59)筹布字第003号; its clauses are in a [numismatic article](http://coin.shouxi.com/news/opinion/2016/0803/2597.html), not an official edition. _China's Tibet_ has its rate of 50 srang to the yuan†.
    - _Srang, not applied:_ [Bertsch 1996](https://d1i1jdw69xsqx0.cloudfront.net/digitalhimalaya/collections/journals/bot/pdf/bot_1996_03_01.pdf), p. 12, has "50 Srang were worth 3.33 Mexican silver dollars in Sakya" in 1947, and 26.1 paper srang to the Indian rupee in 1959 (derived there). Read by OCR: check the page image before giving `X-XTS` a rate for 1947.
    - _Northern Cyprus:_ Anadolu Agency also gives a decision of 16 May 1983 that withdrew the pound; that may be the day the central bank's law was published. **Corrects the first pass:** 36 lira to the pound was not the first rate, which was 40, then 38 (a former finance minister, writing in 1982).
    - _Western Sahara:_ in about 1919 "Trade is conducted both in the Spanish national currency and in Hassani currency" ([Foreign Office handbook 124](https://archive.org/details/peace-handb-v20-spanish-italian), p. 31). Not applied: it gives no years for Morocco's hassani money there.
    - _Kosovo:_ in 2005 "Belgrade's dinar is the accepted currency" in Leposavić, Zubin Potok and Zvečan ([Crisis Group](https://www.files.ethz.ch/isn/13565/165_bridging_kosovos_mitrovica_divide.pdf), p. 5)†. Elsewhere the dinar was vanishing by September 1999. No border file in use has the municipalities, so the dinar stays dotted over the whole.
    - _Still open:_ the text of the 1983 law; the peseta inland, 1934–75, and the dirham's legal start; the dinar in 1999–2001 and in the southern enclaves; the kuponi in Sukhumi in 1993.
  - **Refused or unread:** Crisis Group's own site (403; its 2010 report was read in ETH Zürich's published copy, its _Abkhazia Today_ of 2006 not at all), the State Department's (403), the CIA's factbooks of 1973 and 1979 (no text came), Law 27/1991 (no answer).
- **Acceptance:** S1–S5 for each date or link to a state, with a quotation.

<a id="r-168"></a>

### R-168 · Belgrade's street rates in _Borba_, July–November 1993 and February 1994

P3 · Suited to: Codex or Claude Code · Origin: [R-027](#r-027), 2026-12-25

- **Question:** Do the tables "Devizni barometar" in the newspaper _Borba_ for July to November 1993 and February 1994 agree with the months the app reads off Nielsen's graph, above all November 1993 (D)? The archive, its terms and the
  units are in [m0-data-sources](m0-data-sources.md#belgrades-street-dollar-by-the-day-2026-12-25-r-027).
- **Found 2026-12-25 by Claude Code** (commit `R-168: …`): the tables agree with the graph. 126 days are in the app: 76 from 1 July to 30 September (`YUR`) and 50 from 1 October to 30 November 1993 (`X-YUO`). C, and D for 13 of them. The
  [research notes](m0-data-sources.md#belgrades-street-dollar-july-to-november-1993-and-february-1994-2026-12-25-r-168) have the units, the comparison and the gaps.
- **No month was changed.** The graph's months are 1% below to 16% above the paper's: 10% above in July, 13% in October and 16% in November, within what the graph can be read to (D).
- **February 1994** agrees too: 1.70 new dinars to the dollar on the street from 13 to 25 February, against 1.74 in the app, the official rate (D). No days were added: the price hardly moved.
- **Not found:** tables for the days before the issues of 6 July, 9 and 23 August 1993, and 12 and 19 February 1994.
- **Acceptance:** S1–S5; read on the page images, with the unit of each issue recorded.
- **Reviewed 2026-12-25 by Claude Code:** 23 of the tables were read again on the page images, with the units printed under them; all agree. The months stay as read off the graph. **Status:** `done`.

<a id="r-169"></a>

### R-169 · Iceland's free rate for the króna in 1921

P3 · Suited to: Codex or Claude Code · Origin: [R-014](#r-014), 2026-12-25

- **Question:** What did foreign money cost outside the banks in Reykjavík, month by month, from the second half of 1920 to June 1922? The app has the banks' rate, at par with the Danish krone (D for 1921), though the pound cost 26 to 27 krónur
  at the end of 1921 against 20.90 Danish kroner (Thorsteinsson 1928, p. 42).
- **Lead, unread:** Reykjavík's newspapers on timarit.is. Read its robots.txt and terms first.
- **Acceptance:** S1–S5; enough dated quotations for a yearly average for 1921.

**Worked on 2026-12-25 by Claude Code** (commit `R-169: …`). Evidence: m0-data-sources.md, 2026-12-25, "Iceland's króna in 1921".

- **Changed:** 1921 is 6.45 to the dollar in place of 5.69, still D: a yearly average published by Statistics Iceland, 1.15 krónur to the Danish krone. It is a later estimate, not an average of prices paid outside the banks.
- **1920 stays** at par (C). The same table's figures for that year don't agree with each other. Its note now says so.
- **1922–25 stay.** The table's dollar is 1–3% above the app's, but its pound comes to within 2% of them.
- **Not met:** the acceptance as written. No dated quotations were read: timarit.is and baekur.is ask for a captcha.
- **To open in a browser, unread.** A search engine's summary says what each has, and none of it was checked:
  - [Morgunblaðið, 13 December 1921](https://timarit.is/page/1207112): the pound sold locally at about 26 to 27 krónur.
  - [Heimskringla, 15 September 1920](https://timarit.is/page/2157688): a premium of about 5% on Danish money.
  - _Vísir_ of [14 April](https://timarit.is/page/1122783), [8 August](https://timarit.is/page/1123163) and [12 October 1921](https://timarit.is/page/1123387), and
    [Morgunblaðið, 17 December 1921](https://timarit.is/page/1207130): tables of rates. At least one such table is headed Copenhagen, so check whose krónur they are.
  - [Hagskinna, p. 667 of the viewer](https://baekur.is/bok/8f318e69-dc49-4a9f-a8ec-805b2352bad0/0/667/Hagskinna), and Nordal and Tómasson, _Frá floti til flots_, pp. 227–229, for how the figures of 1920 and 1921 were reached.
  - The Althing's debates of 1921 and 1922. Its pages refuse scripts (403), but its robots.txt points automated users to an
    [XML service](https://www.althingi.is/altext/xml/), whose speech lists start with the 20th session. It was left alone, as the site had just refused.
- **Dead ends:** skemman.is (403) and paperspast.natlib.govt.nz (bot check) were left alone; sogulegar.hagstofa.is answered 502. The Internet Archive's full-text search has nothing on the króna in 1921 but Thorsteinsson.
- **Reviewed 2026-12-25 by Claude Code:** the table was asked for again and has the same figures; the estimate is used, as par is known to be too strong.

**Newspapers read 2026-12-28 by Claude Code** (commit `R-169: …`), in the user's browser. The table is in m0-data-sources.md.

- **Found:** dated prices of the pound in Reykjavík for August, November and December 1921, and the discount in September and October 1920 and in July and October 1921. They come to about 7.2 krónur to the dollar in August and 6.4 in December (derived), so 6.45 stands, and its note now says so.
- **Not found:** any such price from January to June 1921, in a dozen searches of timarit.is. A yearly average can't be made from prices, so the figure stays an estimate at D.
- **Not opened:** Hagskinna, p. 667 (baekur.is asks for a captcha), and _Frá floti til flots_. They could say how the estimate was reached.
- **Status:** `dropped`: the acceptance asks for a yearly average from quotations, and half the year has none. Take it up again if a price from early 1921 turns up.

<a id="r-170"></a>

### R-170 · Pennsylvania’s paper money below coin, 1781–89

P3 · Suited to: Claude Code · Origin: [R-093](#r-093), 2026-12-25

- **Question:** Bezanson (1951), Appendix Table 4, p. 345, gives Pennsylvania's paper money against coin in scattered months: 1.33 to 5.00 for one in 1781, 3 to 4 in 1782, 1.05 to 3.00 in 1785–86, 1.10 to 1.58 in 1787–89. The app values
  `X-PAC` by its rated par. Which years should follow the market, at what tier, and is the pound of account that merchants used for sterling the same money? (Table 6, p. 346, has monthly exchange on London, 1780–90.)
- **Acceptance:** S1–S5.
- **Source:** a copy is in the user's cache (`.cache/books/`, `bezanson-1951` in cite.ts).

**Answered 2026-12-25 by Claude Code** (commit `R-170: Pennsylvania's pound…`). The pound merchants used for sterling is not the paper. In 1783–89 the exchange on London stayed between 166.7 and 180 (table 6, p. 346; par 166.7),
while the paper passed at 1.05 to 3 for one in coin (table 4, p. 345); both tables were read on the page images. So `X-PAC`, which follows the exchange, is the pound in coin, and its values stay. The paper gets a note in the years with readings (1781–83, 1785–89) and no series, because:

- it has readings in 1 to 8 months of a year, and none in 1784;
- "Even in transactions between merchants the depreciation was frequently disregarded", and to "tradesmen and laborers—it passes at full value" (p. 326).

Bezanson leaves her own index unadjusted for the same reason. **Status:** `done`.

<a id="r-167"></a>

### R-167 · Did Italian Somaliland's 5 and 10 lire of 1925 circulate?

P3 · Suited to: Codex; ChatGPT Deep Research · Origin: the picture search of R-086 (2026-12-25)

- **Gap:** the app's note on the Italian Somaliland lira (`X-SOL`, `scripts/data/curation.ts`) says "its coins circulating beside Italy's", from
  Wikipedia. Sessa, "Le politiche monetarie del fascismo in Somalia", _Diacronie_ 46 (2/2021), p. 8 of the
  [PDF](https://www.studistorici.com/wp-content/uploads/2021/06/01_SESSA.pdf), says of the 5 and 10 lire: "Queste ultime però non entrarono mai in circolazione
  perché le autorità non ritennero necessario il loro utilizzo". The note 33 there cites the colony's Bollettino Ufficiale of 18 July 1925 in the Banca d'Italia's archive, for the decree.
- **Question:** were any of the 400,000 and 100,000 coins ordered (R.D. 1143/1925, art. 9) issued in the colony, and when were they withdrawn?
- **Acceptance:** S1, S4; then the note in `curation.ts` says what the evidence supports.

**Worked on 2026-12-25 by Claude Code** (commit `R-167: …`). Evidence: m0-data-sources.md, 2026-12-25, "Italian Somaliland's own 5 and 10 lire".

- **Answer:** the coins were struck but not put into circulation, so there was nothing to withdraw. The _Annuario delle Colonie Italiane_ says so in its editions of 1927 (p. 464) to 1935 (p. 803). Sessa says the same.
- **Against it:** the edition of 1926 (p. 386) says they were "coniate e messe in circolazione". The next edition, "completamente aggiornata, riveduta e corretta", took that back. Wikipedia still has them circulating.
- **Changed:** the note of `X-SOL`. No value or tier changes.
- **Not found:** where the coins went, and any order that ended their legal tender. The archive's search of the _Gazzetta Ufficiale_ gave only the two decrees that made them.
- **Not opened:** Tuccimei, _La Banca d'Italia in Africa_ (Laterza, 1999), and Caroselli's articles (1931–34), which the yearbook cites. Neither was found online. Banca Popolare di Novara, _La Moneta Italiana: Un Secolo dal 1870_ (1971), is
  [on loan only](https://archive.org/details/lamonetaitaliana00banc) and mentions the decree of 1925.
- **Reviewed 2026-12-25 by Claude Code:** the sentences of 1927 and 1935 were read again on the page images. **Status:** `done`.

<a id="r-171"></a>

### R-171 · Currencies on collectors' sites that the catalogue lacks

P3 · Suited to: Claude Code · Origin: the user (2026-12-25)

- **Question:** which currencies do the collectors' sites have that the catalogue lacks, and which does it have that they lack?
- **Scanned 2026-12-25 by Claude Code** ([report](investigations/R-171-collector-sites/REPORT.md)): ABanknote's 1,535 currency headings and the Atlas of Money's 2,392 entries, with 22 issuers looked up on Numista.
  - **Missing, worth adding first:** North Yemen's rial to 1990, Algeria's budju, the Mahdist dollar, the West Irian and Riau rupiahs, China's customs gold unit and its Northeastern Provinces yuan, the livre of the
    Isles of France and Bourbon, the Azerbaijani and Armenian roubles, the Tuvan akşa, the first North Vietnamese đồng and Okinawa's B yen. Weaker ones are in the report.
  - **Ours, with no entry on either site:** 74 of 746. About 19 are money that was never a coin or a note one could collect.
  - **Limit:** Numista's terms forbid extracting its catalogue, even in small steps; uCoin, Colnect and onlinecoin.club refuse automated requests. So coins, above all ancient and medieval ones, were not compared in full.
- **Researched 2026-12-25 by Claude Code, at the user's request** ([handoff](investigations/R-171-collector-sites/HANDOFF.md)): all twelve can be added, as thirteen new entries and `YER` carried back to 1964. The Azerbaijani rouble and the first đồng are thin.
  It also found that `X-VNO` quotes a wrong 100 to 1 for 1951 (the decree says 10), and that the IMF gives the 26 rials to the dinar of 1990 that the app cites from Wikipedia.
- **Done 2026-12-28 (R-171), at the user's request:** all were added, after a second round of research on the thin ones. Armenia's rouble became two entries, since a source gives the exchange of January 1922 at 15 to 1. So there are fourteen new ones: `X-YEM`, `X-DZB`, `X-SDM`, `X-CNC`, `X-CNE`, `X-JPB`, `X-MUL`, `X-AZR`, `X-AMR`, `X-AMS`, `X-XTU`, `X-IDB`, `X-IDK` and `X-VNT`.
  `YER` starts in 1964, with prices from 1972. The two faults above are corrected. Our 74 were looked up through Numista's API by name; the outcome is in the report.
- **Acceptance:** S1–S5 for each currency chosen, with an entry ready to add, or what was searched.

<a id="r-172"></a>

### R-172 · Indonesia's rupiah in 1963–64: the rate that applied

P3 · Suited to: Codex or Claude Code · Origin: R-171 (2026-12-25)

- **Question:** what did a US dollar cost in `X-IDP` in 1963 and 1964? The app has the official rate: 45 for all of 1963 and 198.75 for 1964, both D.
- **Lead:** the US Commerce Department says "The crossrate on the U.S. dollar is Rp 315 per $1" after the change of 27 May 1963 (_International Commerce_, 1963-09-23, p. 27, [archive.org](https://archive.org/details/sim_international-commerce_1963-09-23_69_38)). Weighted by days, 1963 would be about 207 (derived: (146 × 45 + 219 × 315) / 365).
  The dollar in West Irian and Riau was reckoned at the same 315 (R-171).
- **Second lead (R-171, 2026-12-28):** the US Treasury reckoned the dollar at 45.00 old rupiah on 30 June 1962, 315.0 in 1963 and 516.9 in 1964 and 1965 ([table](https://www.govinfo.gov/content/pkg/GOVPUB-T63_100-037ecb92058805a0e9d132ac54191604/pdf/GOVPUB-T63_100-037ecb92058805a0e9d132ac54191604.pdf), p. 3; [data](investigations/R-171-collector-sites/data/south-east-asia-indonesian-rupiah-1962-69.csv)).
  That supports 207 for 1963, and gives about 458 for 1964 if the change came on 17 April, a date only liganda has (derived: (107 × 315 + 259 × 516.9) / 366).
- **Done 2026-12-28 by Claude Code:** 207 for 1963 and 460 for 1964, both still D ([data pass](m0-data-sources.md#indonesias-rupiah-in-196364-2026-12-28-r-172)). The decrees and the US Commerce Department give the rates by date and by transaction, and the IMF kept its own books at 315.
  The rates came from Indonesia's decrees, not from Bank Indonesia.
- **Extended to 1965–66 and corrected the same day, at the user's request:** 320.55, 788.35 and 2,683 old rupiah for 1963–65, and 36 new for 1966, all D ([data pass](m0-data-sources.md#indonesias-rupiah-in-196366-2026-12-28-r-172)). They are Pitt's yearly averages of what rubber exports earned.
  The 460 for 1964 was too low: it took 520 to hold all year, but the certificates' price had nearly quadrupled by late November.
- **1962 and 1967 settled the same day, at the user's request** ([data pass](m0-data-sources.md#the-rupiah-in-1962-and-1967-and-a-check-on-1965-2026-12-28-r-172)): 1962 is Pitt's 136.50, D. 1967 is 135.21, D, the central bank's certificate rate averaged over twelve months, and its months are now shown too. 1965's 2,683 holds: it can be rebuilt to within about 2%.
- **Left open:** the certificates' prices from June to December 1965, which that check has to estimate.
- **Acceptance:** S1–S4; the rates of 1963–64 by date from the IMF or Bank Indonesia, which transactions each applied to, and a yearly figure proposed for both years.

<a id="r-173"></a>

### R-173 · Governments’ holdings of the eight digital assets, by date

P3 · Suited to: Deep Research then Codex · Origin: user request of 2026-12-28 · [Brief](investigations/R-173-government-digital-assets/TASK.md)

**First part reported 2026-12-28 by Claude Code:** the PlusToken judgment and the United States ([report](investigations/R-173-government-digital-assets/REPORT.md)).
Court records give exact seizures by asset and date, but no balances over time. China's 194,775 BTC may well have been sold, so trackers that still show it shouldn't be followed.
On these two, a dated list of seizures and sales is sound and a map of holdings is not.

**Second part reported 2026-12-28 by Claude Code:** the United Kingdom, Germany (Saxony) and El Salvador (same report).
El Salvador's published wallets give a balance for any day since March 2024. Saxony's coins have a dated receipt and sale. The United Kingdom gives only "more than 61,000".
All three add amounts for Bitcoin only. Still a dated list and not a map.

**Last part reported 2026-12-28 by Claude Code:** those seven governments, and the IMF's report on El Salvador ([handoff](investigations/R-173-government-digital-assets/HANDOFF.md)).
Taiwan has an official inventory by asset, and Finland a dated sale. The other five give no official amount. El Salvador's published wallets include about 1,400 BTC that the IMF doesn't count as the state's.

**Done 2026-12-28** (`49085263`). The user decided to keep this as research: no map and no list in the app. Digital assets stay limited to prices.
Showing any of it later needs a new decision, a check of reuse terms and an independent audit of the figures.

- **Question:** how much BTC, ETH, DOGE, LTC, XRP, SOL, USDC and USDT has each government held, and on what dates, by official records? Is there enough to show on a map over time?
- **Why governments:** no public source places holders in general. Addresses carry no country, and the country figures found are surveys or models of crypto as a whole (the brief lists what was looked at).
- **First part:** the PlusToken judgment (China, 2020), which is reported to list six of the eight assets, and the United States.
- **Gate:** research only. Spec §2 and D8 limit digital assets to prices, so showing holdings needs the user's decision after the handoff.
- **Acceptance:** S1, S2, S4 and S5; a tier for each figure (S3); a table of dated holdings and events by government and asset; “no record found” kept apart from zero; and a recommendation for each asset: map, list or leave out.

<a id="r-174"></a>

### R-174 · Exchange rates for the years that lack one

P2 · Suited to: Claude Code · Origin: the audit of thin pages (2026-12-28)

**Done 2026-12-28 by Claude Code.** Filled: `THB` 1903–07, `SAR` 1929–51, `X-IRQ` 1913 and 1915–20, `X-OTL` 1915–20,
`X-BCF` 1915–18, `X-INO` 1951–59 and `X-INL` 1945–49; `HTG` 1903 came from R-136. The riyal of 1933 was
corrected. A second pass filled `X-IRQ` before 1900, `X-INO` 1868–1903, `X-RSN` 1868–72, `X-REF`, `NPR` and most of
`X-OTL` before 1873, many of them estimates at tier D. A third filled `X-INB` 1881–92 and 1908–17, `X-AFR` 1899–1918,
`X-XTB` 1881–1905 and 1920–37, `X-XTS` 1920–37 and 1947, `X-VNO` 1956–57, `X-VNH` 1970–78 and `X-VNL` 1978. A fourth, after
the user's rule of 2026-12-28 (below), filled `X-SUB` and `X-SUL` 1930–49, `X-CNU` 1942–46, `X-GRR` 1942–44, `THB` 1946–47, `MNT` 1929–42, and estimates
for `X-LRL`, `X-INO`, `X-OTL`, `X-INB`, `X-ETS`, `X-XTS`, `X-XTB` and others. A fifth, by neutral currencies, gold and free markets,
filled `X-CNN` 1942–45 and `X-DER` 1946–48, and put market rates in place of the official ones in `X-GRR` 1941, `X-GRC` 1945 and `JPY` 1946–48. `JPY` 1943–45 are estimates from black-market prices (E). A sixth pass (2026-12-31): `X-FRR` 1945–47 and `ITL` 1945 at the black market's rate (D), `X-IDP` 1950–52 at what importers paid (C), `X-YUF` 1947 and 1952–54 (C–E). A seventh, the user's decision of the same day: `X-DER`, `X-FRR`, `BEF`, `NLG`, `ITL` and `X-HUP` 1941–44 at the price of their notes in Switzerland (D). Still empty then: `THB` 1942–44 and the other wartime money nobody
could change into dollars (estimates since 2027-01-01, below); `X-RUV` stays E. An eighth, the user's decision of the same day: `GHC` 1977–82, `GNS` 1981–85 and `UGS` 1975–80 at the black market's rate (D). A ninth: the second legal rates of `EGP` 1985–90, `NGN` 1995–98, `GTQ` 1985–86, `SVC` 1985 and `HTG` 1990–91, and the cedi's black-market months. A tenth: `BOL` 1950–56 at import and free-market rates, with months for 1953–56, `KRO` 1946–53 and `KRH` 1953–55 at market rates; `ATS` 1946–48 kept at 10. An eleventh, 2027-01-01: `GHC` 1983 at the black market's rate to April and the legal rates after (D); and, at the user's request, prices for Bermuda from its own index (B) and for Monaco from France's (C), in place of the GDP deflator. A twelfth, the same day: Bermuda's own index by the quarter for 1961–71, Monaco from 1960, and `GHC` 1980 at 16.70, a misprint corrected. A thirteenth, the same day: Bermuda's prices for 1939 and 1946–59 from its wartime index and American prices (D), and the evidence for `GHC` 1977–80 weighed again, the black market's rate kept. A fourteenth: `GEK` 1993–94 (D), with months to September 1995 (C, D to July 1993), and `X-GEA` 1921 (E). A fifteenth, 2027-01-01: `X-CLS` 1945–59 at what importers paid (C), `BOP` 1982–85 at the market's rate and `SRG` 1993–94 at the legal free market's (D), with months for the last two. The other official rates far from the market's were kept, each with its reason ([evidence](investigations/R-174-missing-rates/OFFICIAL-RATES.md)). A sixteenth, the same day: `AFA` 1953–76 at the legal free market's rate (D to 1958, C after) and `PHP` 1961 at what exporters got (C). A seventeenth, the same day: the second legal rates of `EGP` 1976–78 (1974–75 stay official), `LKR` 1968–77 and `JMD` 1977–78 (C), and `GNS` 1972–80 at the black market's (E to 1977, D after). An eighteenth, the same day: `X-DER` 1945 at 200 and `THB` 1945 at 60 to the pound (D), `THB` 1946 corrected to 24.875, and `UGS` and `UGX` 1986–89 at the black market's rate (D). A nineteenth, the same day: `AFA` 1985–2001 at Kabul's free market (D, and C from 1996), and `LRD` 2025 (A). A twentieth, the same day: `X-YUF` 1946–51 at the rates foreign trade worked out at, and `X-SOH` 1995 (both D), and `XAU` 1933 (C). A twenty-first, the same day: `X-YUF` 1952–53 at what trade worked out at (D, in place of a market's 600 and an estimate at E), `X-KRJ` 1897–1904 from a chart of the nickel coin's market rate (C in 1897, D after), `X-CNT` 1868 (C) and 1867 (an estimate, D), and `X-PRP` 1879–89 at a Mexican peso's silver (D; to 1889 by a twenty-second round, which also set `X-KPA` 1950–53 between its neighbours, E, and `X-NIG` 1941 and 1945 at its peg to the pound, C). **The rule:** a year is left empty only until there are better data, or where practically no real conversions
could be made at the stated rate ([sourcing guide](sourcing-guide.md#when-to-leave-a-year-empty)). See
[m0-data-sources.md](m0-data-sources.md#exchange-rates-for-years-that-lacked-one-2026-12-28-r-174).

- **Done 2027-01-01, years the converter had no rate for:** 54 currencies, and Norway's speciedaler of 1819–74 at the Christiania exchange's own rates in place of a par that was up to 1.6 times off ([evidence](m0-data-sources.md#years-the-converter-had-no-rate-for-2027-01-01-r-174)). Still empty: [REMAINING-GAPS.md](investigations/R-174-missing-rates/REMAINING-GAPS.md). Would strengthen it: the rix-dollar's bills in Ceylon, 1806–24; the discount on Java's copper and paper, 1817–53; a dated rate for the Macedonian denar in 1992.
- **Done 2027-01-02, single years and short-lived money:** the perper of 1915, China in 1948–49, the Caucasus in 1918–24, and single years of some 25 others, D and E ([evidence](m0-data-sources.md#single-years-and-short-lived-money-2027-01-02-r-174)). Would strengthen it: a dated rate for the Republic of Indonesia's rupiah in 1948–49, Biafra's pound in 1968–69, and the Tiflis exchange in 1922–23.
- **Done 2027-01-02, second pass:** the Mahdist dollar 1886–94, China's copper cash 1908–12, the Transvaal pound 1872–73, the Tunisian rial 1847–54, the notes of Japan's client governments in China in 1945 and Ukraine's karbovanets in 1920, D and E (same section). Would strengthen it: the Transvaal's law no. 3 of 1873, the weight of Tunis's coins of 1847, and H. S. Job's "The Coinage of the Mahdi and the Khalifa" (_Sudan Notes and Records_ 3, 1920).
- **Done 2027-01-02, third pass:** Japan's wartime money in Inner Mongolia, Burma and Indochina to 1945, the Czech and Slovak notes of 1945, and the first years before 1793: the Persian tūmān 1629–1767, the Afghan rupee 1747–1835, the pound Scots 1136–1208 and most of the Irish pound's years 1461–1543, C to E (same section). Would strengthen it: an assay of Safavid and Durrani silver; the price of the ducat or thaler in Polish grosz, 1602–97; the weight of Philip II's deniers.
- **Done 2027-01-02, fourth pass, 1800–1900:** the Korean yang 1800–93, the Afghan rupee 1837–97, the Tibetan tangka 1800–80, the Persian tūmān 1800–24, cowries on the Niger, the Guinea coast and in Bengal, and short gaps of five others, C to E ([evidence](m0-data-sources.md#the-yang-the-kabul-rupee-and-others-18001900-2027-01-02-r-174)). Years before 1800 went to a session of their own. Would strengthen it: a dated price of silver in Korean cash, 1800–83 (the _Man'gi yoram_ of 1808; Japanese consular reports from Pusan, 1876–93), and a Kabul rate of the 1860s.
- **Done 2027-01-02, a day's wage in England, 1800–1963:** a figure for every year but six, C and D, in place of estimates between Bowley's inquiries; Cambodia's prak bat 1848–68 and Mexico's cacao beans 1802 and 1819–21, D ([evidence](m0-data-sources.md#a-days-wage-in-england-year-by-year-from-1800-2027-01-02-r-174)).
- **Done 2027-01-02, Chinese cash 1800–69 and the złoty 1800–06:** `X-CNW` from Lin's yearly series, read off a chart, D (1856–58 E); `X-PLO` from
  Kruse (1808), C ([evidence](m0-data-sources.md#chinese-cash-18001869-and-the-złoty-of-prussian-warsaw-2027-01-02-r-174)).
  Cowries, the same day: `X-INW` by Cuttack’s market in 1805–12, C, and D for most years to 1858; `X-MLC` and `X-NGC` by travellers’ rates in francs, dollars
  and shillings, D ([evidence](m0-data-sources.md#cowries-in-bengal-and-west-africa-18001900-2027-01-02-r-174)).
  Also `X-DMC` 1800–21 and most of `X-MBV` 1848–87, D ([evidence](m0-data-sources.md#dominicas-pound-to-1821-and-the-made-beaver-from-1848-2027-01-02-r-174)).
- **Done 2027-01-02, the Kutch kori's end, the cacao peso 1798–1816 and the tögrög 1934–42:** the kori at 3 to the rupee in 1949, B; the others from E to D ([evidence](m0-data-sources.md#the-kutch-kori-the-cacao-peso-and-the-tögrög-2027-01-02-r-174)). Honduras was searched again without result.
- **Done 2027-01-02, the Niger Bend's cowries 1882–85 and 1897–1900, D, and 1889–90 corrected** ([evidence](m0-data-sources.md#the-niger-bends-cowries-188290-and-18971900-2027-01-02-r-174)).
- **Done 2027-01-02, the Made Beaver 1804–07 and 1896–1907, D** ([evidence](m0-data-sources.md#the-made-beaver-in-180407-and-18961907-2027-01-02-r-174)). Would strengthen it: Hammond's thesis for 1825–26, once the University of Victoria's archive reopens on 3 January.
- **Done 2027-01-02, Newfoundland's cod 1834–50:** eight years from official returns, C and D ([evidence](m0-data-sources.md#newfoundlands-cod-183450-2027-01-02-r-174)). Would strengthen it: the Board of Trade's _Tables_ for 1837–47.
- **Done 2027-01-02, single values:** the Kutch kori at the market's 3.26 to the rupee in 1943–45, US coal scrip in 1912 and the mackerel pouch in 2007–08, D ([evidence](m0-data-sources.md#the-kori-in-194245-coal-scrip-in-1912-and-mackerel-in-2008-2027-01-02-r-174)). Would strengthen it: any rate for the kori in 1918–41.
- **Done 2027-01-02, guinée cloth 1824–1900:** travellers' and customs' prices fill 1824–41 (E) and 1896–1900 (D), and make 1850, 1855 and 1891 firmer, D ([evidence](m0-data-sources.md#guinée-cloth-18241900-and-the-kori-again-2027-01-02-r-174)). Would strengthen it: Duchon-Doris's brochure of 1842, and any price in francs for 1800–23 or 1901–07.
- **Done 2027-01-02, the Persian tūmān 1787–1824:** Album's silver standards, C from 1797 and D before, in place of Poole's gold coin and an estimate.
- **Done 2027-01-02, other weak estimates:** Chinese cash 1807–52, C; Liberia's paper 1880–89 and Guadeloupe's franc 1862–82, D ([evidence](m0-data-sources.md#chinese-cash-liberian-paper-and-guadeloupes-franc-2027-01-02-r-174)).
- **Done 2027-01-02, the yang again:** Pusan's own daily and yearly rates replace the estimates for 1877–91, C and D; 1800–65 rises from E to D; 1866–76 stays E ([evidence](m0-data-sources.md#the-korean-yang-again-18001891-2027-01-02-r-174)).
- **Done 2027-01-01, the lands Japan held, 1942–44,** by the user's decision: estimates for `PHP`, `HKD`, `X-MYD`, `X-SKD`, `X-MYN`, `X-MMR`, `X-NIG`, `JPY` 1942, `THB`, `X-ICP`, `X-KRY`, `X-TWY`, `X-CNM`, `X-CNF`, `X-CNJ` 1942, `X-MMJ` and `X-IDJ` (D and E). Korea's prices of 1910–39 joined to today's, and Taiwan's carried back to 1939 ([evidence](m0-data-sources.md#the-lands-japan-held-194244-and-prices-for-korea-and-taiwan-2027-01-01-r-174)). Would strengthen it: a black-market price of gold or dollars in any of these places, Kim and Park's own article, and Taiwanese consumer prices before 1951.
- **Question:** which of these years can be given a rate? Each currency's missing years, from `history.json` against `catalog.json`:
  - `THB` 1903–07 (and 1942–47); `SAR` 1929–32, 1934–42 and 1944–51; `MNT` 1929–42; `HTG` 1903; `NPR` 1935–36 and 1940;
  - `X-IRQ` 1827–33, 1835–41, 1843, 1849–50, 1855, 1865, 1886–89, 1891, 1893, 1895–96, 1913 and 1915–20;
  - `X-OTL` 1845–48, 1851–52, 1854, 1856–61, 1865–67, 1872 and 1915–20; `X-BCF` 1915–18; `X-RSN` 1868–72; `X-HNP` 1863–69;
  - `X-REF` 1853, 1856–73, 1876–77 and 1938–43; `X-INO` 1854–1903 and 1951–59; `X-INL` 1945–49; `X-LRL` 1863–74, 1880–92, 1894–1902, 1904 and 1907.
  - `X-RUV` has both its years, at tier E: a dated market series would improve them.
- **Acceptance:** S1–S4; each gap is filled with a cited, tiered rate, or stays open with what was searched.

<a id="r-175"></a>

### R-175 · Blank places on the map, also those a note explains

P3 · Suited to: Claude Code · Origin: the user (2026-12-29), after R-166

- **Question:** which blank states can be given money that a source supports? A note saying that none is known explains a blank, but doesn't close it.
- **Done 2026-12-29:** sheep for the Xiongnu and the Xianbei, horses for the Wusun and the Göktürks ([evidence](m0-data-sources.md#the-steppe-in-antiquity-sheep-and-horses-2026-12-29-r-175)).
- **Done 2026-12-29, the second round:** sheep for the Yenisei Kyrgyz, the Northern Yuan, the Tümed and the Nogais; horses for the Oghuz, the Kipchaks and the Four Oirats ([evidence](m0-data-sources.md#the-steppe-after-antiquity-sheep-and-horses-2026-12-29-r-175)).
- **Done 2026-12-29, the third round:** firmer sources for the Nogais (with a price), the Oghuz and the Kipchaks; gold for the Tibetan Empire, 640–799, and barley for the Tibetans, 850–999 ([evidence](m0-data-sources.md#the-steppe-again-and-tibet-before-1000-2026-12-29-r-175)). Would strengthen it: payment in animals among the Kipchaks themselves (Berend on the Cuman laws of 1279; the _Codex Cumanicus_); an account of the Mongols between 1375 and 1570; and one of central Tibet between 850 and 999.
- **Done 2026-12-29, the fourth round:** sable skins, a new good (`X-XSB`), for the Khanate of Sibir, 1429–1587, with Russian kopeks beside them from 1555; gold taxes in the Tibetan Empire in 708–709; and horses for the Tibetans, 960–999 ([evidence](m0-data-sources.md#sibir-and-tibet-again-2026-12-29-r-175)). Would strengthen it: a price in sable inside the khanate, and an account of its tribute before 1555.
- **Done 2026-12-29, the fifth round:** a yearly tax in furs inside the Khanate of Sibir, now in its note; for the Kipchaks, a captive's ransom in horses, barter at Sudak, and the _Codex Cumanicus_, which has words for money but none found for a bride-price or fine ([evidence](m0-data-sources.md#the-kipchaks-and-furs-in-sibir-2026-12-29-r-175)). Would strengthen it: the old text of the tale of the Polovtsian; the Cuman laws of 1279; Giganov's word list of 1801 for squirrel as a coin.
- **Done 2026-12-29, the sixth round:** what rested on inference was gone through ([evidence](m0-data-sources.md#what-rests-on-inference-2026-12-29-r-175)). Barley and horses are off the Tibetans of 850–999, and horses off the Kipchaks before 1103. The khan of Sibir's tax in sable now has the chronicle's own words. Rule for the next ones (the user): an inference needs specific evidence, not general knowledge.
- **Done 2026-12-29, the seventh round, coins first:** the ban liang (`X-CNO`), Bactria's drachm (`X-AFB`), Lahore's jital (`X-PKJ`), the Deccan's gadyāṇa (`X-INU`) and the Crimean akçe (`X-UAC`); gold for Chu, the Satraps' drachm for the Satavahanas, Chinese cash for the Türgesh and the kahavanu for the Cholas; notes on the Warring States' spades and knives ([evidence](m0-data-sources.md#coins-first-2026-12-29-r-175)). Would strengthen it: assays of the jital, the gadyāṇa and Bactria's silver.
- **Done 2026-12-29, the eighth round:** the Indo-Greek drachm (`X-XIG`), Krishnaraja's rupaka (`X-INZ`) for the Chalukyas of Badami, the dramma for the Rashtrakutas from 843, and the nummus (`X-XRN`) for the later empire and Anurādhapura; the jital and the gadyāṇa revalued, and Chu's gold started in 322 BCE ([evidence](m0-data-sources.md#the-deccan-and-sri-lanka-and-firmer-coins-2026-12-29-r-175)). Would strengthen it: Tye's _Jitals_ or Deyell for Lahore's silver by reign; the Anjaneri plates' text (Mirashi, _CII_ IV, no. 31); the metal and weight of the Rashtrakutas' dramma.
- **Done 2026-12-29, the ninth round, the largest blanks:** Korean hemp cloth (`X-KRC`), the Pyu coin (`X-MMP`, also Funan), Himyar's silver (`X-YEH`) and Bornu's cotton strips (`X-NGK`); silver for Elam, the Medes and Champa, cash for the Liao, solidi for the Avars; notes on Dali, the Zhou, Middle Assyria and the Kazakhs ([evidence](m0-data-sources.md#the-largest-blanks-2026-12-29-r-175)). Would strengthen it: an assay of a Pyu coin, a date for Oc Eo's coins, Himyar's weights by reign (Munro-Hay 2003), and a rate of _annaku_ to silver.
- **Done 2026-12-31, the tenth round, the weak ones reviewed:** the Avars' solidi taken off, the Pyu coin revalued, Silla's cloth and Funan's coins given evidence of their own; Wadai's cotton strips (`X-TDT`) and the silver of Saba and Qataban (`X-YES`) added; notes on the Avars and the Hadhramaut ([evidence](m0-data-sources.md#the-weak-ones-reviewed-2026-12-31-r-175)). Still thin: the Oghuz (one account), the Medes (one hoard).
- **Done 2026-12-31, the eleventh round, payment among themselves:** horses taken off the Kipchaks, the Wusun and the Four Oirats, whose known payments all went to outsiders, with notes in place; Berend read ([evidence](m0-data-sources.md#payment-among-themselves-2026-12-31-r-175)). Rule for the next ones (the user): ransoms, gifts and tribute to foreigners don't show a good used as money. Thinnest left: the Xiongnu's sheep.
- **Done 2026-12-31, the twelfth round, payment in coins:** Alexander's drachma (`X-XAL`), Japan's imperial coins (`X-JPK`), the Rasulid dirham (`X-YER`), Siam's cowrie (`X-THC`) and Arakan's tanka (`X-MMA`); gold for Ghana, cash for Sunda, Java's sultanates and Palembang, silver for Champa to 1515, the dinar for Sind; notes on Malacca and the Tahirids ([evidence](m0-data-sources.md#payment-in-coins-a-twelfth-round-2026-12-31-r-175)). The Xiongnu's sheep looked weaker, and were settled in the next.
- **Done 2026-12-31, the thirteenth round, the Xiongnu's own taxes:** their sheep kept for 208 BCE – 91 CE on Miller (2024), whom Kradin contradicts, and for 92–105 as the Xianbei then held the land; taken off 106–153, with a note in place ([evidence](m0-data-sources.md#the-xiongnus-own-taxes-2026-12-31-r-175)). Han coins among the Xianbei were looked into and not drawn ([why](m0-data-sources.md#han-coins-among-the-xianbei-not-drawn)). Yü Ying-shih (1967), read since, has nothing on coins used among them. Would settle it: the coins counted by grave at Sandaowan.
- **Done 2027-01-01, the fourteenth round:** early pennies for England, Frisia and Ribe (`X-XSC`), gold by weight for the Cholas, gold and silver for Funan, and notes on Makuria, Scythia, the Tuyuhun and Northumbria; Altan Khan's code for the Mongols' sheep ([evidence](m0-data-sources.md#early-pennies-and-more-of-the-largest-blanks-2027-01-01-r-175)). Would strengthen it: assays of Ribe's and Northumbria's pennies.
- **Done 2027-01-01, the fifteenth round:** gold shillings (`X-XEE`) and Frankish gold in Kent and East Anglia, the Spanish dollar in Newfoundland from 1775, and rice prices of 729–772 for Japan's coins ([evidence](m0-data-sources.md#gold-shillings-dollars-and-the-price-of-rice-2027-01-01-r-175)). Would strengthen it: Metcalf's _Thrymsas and Sceattas_ (1993) for assays, and a dated account of dollars in Newfoundland.
- **Done 2027-01-01, the sixteenth round:** Newfoundland's dried cod (`X-NFC`, 1681–1901) with its prices; the laws kept under Tauke Khan for the Kazakh sheep ([evidence](m0-data-sources.md#newfoundlands-cod-2027-01-01-r-175)). Would strengthen it: Palliser's _Remarks_ of 1765.
- **Done 2027-01-01, the seventeenth round:** the cod's prices for 1700–75, from the commodores' returns and Lydon's table; the Deccan gadyāṇa over the Kakatiyas, 1228–1321 ([evidence](m0-data-sources.md#cod-from-1700-to-1775-the-kakatiyas-and-kashgar-2027-01-01-r-175)).
- **Done 2027-01-01, the eighteenth round:** the Eastern Karakhanids' dirham (`X-XEK`, 1046–1138), by the user's decision, with a value for 1062–1068 only; the Sasanian drachm at al-Hira under its last king, 580–601 ([evidence](m0-data-sources.md#kashgars-dirham-and-al-hira-2027-01-01-r-175)). Would strengthen it: the metal and weight of Kashgar's own coins.
- **Done 2027-01-01, the nineteenth round:** gold to 848 and silver from 787 for the Tibetan Empire, from documents that name the metal of the _srang_; the Timurid tanga in the Chagatai Khanate, 1429–1462, which struck its own; the Deccan gadyāṇa in the Kakatiya kingdom from 1205, not 1228 ([evidence](m0-data-sources.md#the-srang-at-last-and-a-tanga-of-kashgar-2027-01-01-r-175)). Would strengthen it: Takeuchi's _Old Tibetan Contracts_ on the _dmar srang_.
- **Done 2027-01-01, the twentieth round:** the tin cash of Malacca, 1456–1511, the gold drama of Pasai, 1416–1520, the gold mas of Aceh, 1530–1820, and of Makassar, 1615–1669, and the cloth of Sulu, 1761–1776, each with a rate for some years; the Spanish dollar, 1688–1826, and gold dust, 1783–1811, in Aceh; a note on Qocho's sealed cloth, 1001–1138, which has no value yet ([evidence](m0-data-sources.md#the-malay-sultanates-and-qochos-sealed-cloth-2027-01-01-r-175)).
- **Done 2027-01-02, the twenty-first round:** Cambodia's silver mas, 1595–1846, with four rates to the dollar, and its tical, 1847–1869; the zinc cash and the Spanish dollar beside them ([evidence](m0-data-sources.md#cambodias-own-coins-2027-01-02-r-175)).
- **Done 2027-01-02, the twenty-second round:** silver by weight in Lan Xang from 1363, in Vientiane, Luang Prabang and Lan Na; Siam's tical in Champasak; Mali's cowries from 1324 ([evidence](m0-data-sources.md#silver-in-laos-and-lan-na-and-malis-cowries-from-1324-2027-01-02-r-175)).
- **Done 2027-01-02, the twenty-third round:** the dollar in Aceh, 1827–1885, Chinese cash in Sulu, 1878–1879, and silver in the Shan States, 1396–1445 ([evidence](m0-data-sources.md#dollars-in-aceh-chinese-cash-in-sulu-and-shan-silver-2027-01-02-r-175)).
- **Done 2027-01-02, the twenty-fourth round:** gold, 1114–1395, and cowries, 1140–1439, in Orissa; cowries in Lavo, 1330–1394, and in Ayutthaya from 1352; ganza in Pegu from 1512; values for Bengal's cowrie in 1349 and 1512 and for ganza in 1512 ([evidence](m0-data-sources.md#orissa-lavo-and-pegu-and-early-values-of-cowries-2027-01-02-r-175)).
- **Done 2027-01-02, the twenty-fifth round:** gold, 889–1349, and silver, 889–1439, at Angkor; gold in Orissa to 1406; dated sources for Aceh's dollars, which were the old Spanish coin ([evidence](m0-data-sources.md#gold-and-silver-at-angkor-and-firmer-sources-for-orissa-and-aceh-2027-01-02-r-175)).
- **Done 2027-01-02, the twenty-sixth round:** two new currencies, Kashmir's dinnāra (855–1586) and Assyria's mina of copper (803–609 BCE), with values; dinars for the Ghurids from 1177 and the Rustamids from 894 ([evidence](m0-data-sources.md#kashmirs-dinnāra-assyrias-copper-and-dinars-at-ghazna-and-tahert-2027-01-02-r-175)).
- **Done 2027-01-02, the twenty-seventh round:** the places marked off with a note were gone over again for money that was used but has no known value. Seven currencies without a rate, agreed by the user, and Malacca's tin block with one; the spades, knives and the Hadhramaut's coins given firmer dates and sources before landing; the Maya before 600 and Scythia looked at again and left ([evidence](m0-data-sources.md#money-without-a-value-2027-01-02-r-175)).
- **Next, the largest first** (millions of km² times years, derived):
  - Pagan's silver before 1196 (79): Than Tun's thesis of 1955, on 1044–1287, is behind a bot check where it was found; nothing dated in Maung Wun or Aye Chan (read 2027-01-02).
  - Assyria's copper in silver, year by year: Fales, “Prices in Neo-Assyrian Sources” (_SAAB_ 10, 1996), and Müller (1997), neither found open; barley and the prices of people both give about a shekel the mina. A rate for its bronze, 835–788 BCE. Kashmir's coins before 855, in dinnāras, and a ratio of copper to silver from Kashmir itself before 1595. Gold dinars found at Tahert (Mahouz, 2024, and Ilisch, “The Coinage of the Rustamid State”, 2017, neither read).
  - Gold in Orissa, 1145–1308 (dated gifts are known to 1124, perhaps 1144, and in 1309): _Inscriptions of Orissa_ III and VI (the copies found open are behind a bot check); _South Indian Inscriptions_ V and VI have the temples' deposits of _madas_, and a [SOAS thesis](https://soas-repository.worktribe.com/OutputFile/408445) covers the dynasty, about 1038–1238 (its site asks for a bot check). The dynasty's gold _fanam_ could be a currency of its own.
  - Orissa before 1114, Lavo before 1330 and Pegu, 1294–1511. Tripathy's _Early and Medieval Coins and Currency System of Orissa_ (1986) is still to be read.
  - Tin among the Ghuzz at Saqsin, about 1131–53 (al-Gharnati), and what his _danik_ was.
  - Kush (461) and the Indus (464): only if new evidence turns up.
  - The Maya before 600 (417): cacao and cloth. Baron's article of 2018 is still to be read.
  - Scythia, 650–224 BCE (377, a note since 2027-01-01): Khazanov, and what the arrowhead money was worth. _Toxaris_ was read on 2027-01-02 and has no payment among Scythians.
  - The Rouran, 402–422 and 515–554 (307, nothing in the southern histories); the Kazakhs, 1468–1599 (288): Ibn Ruzbihan shows trade only, and their laws, which reckon in sheep, can't be dated before Tauke (about 1680).
  - Alodia, 347–1506 (287): Welsby's reports on Soba and al-Aswani says nothing of its money (read 2027-01-01); Wadai before 1811; the Minaeans; the Lakhmids before 580 (110).
  - The Shan States before 1396 and in 1446–1563 (about 60).
  - The Kimeks before 1055 (438): Gardizi, on sable given for salt.
  - Sulu before 1761 and in 1777–1877: Hunt's report of 1814, in Moor's _Notices of the Indian Archipelago_ (1837), and a price for the cotton cloth of the 1880s. Maguindanao, but for 1775–1776. Gowa, 1512–1614. Pasai before 1416.
  - A value for Qocho's sealed cloth, 1001–1138: Moriyasu 2004 and Raschmann 1995 and 2015, none found open.
  - More states with coins: the Chagatai Khanate, 1371–1428, and Moghulistan, 1463–1518 (92; coins of Tashkent only), the Maitrakas (72; no fineness), the Indo-Parthians (45; no assay), the Kakatiyas before 1205; and a value for spades and knives.
- **Acceptance:** S1–S3; each state is drawn with cited evidence, dotted where it shows payment and not price, or stays blank with what was searched.

<a id="r-176"></a>

### R-176 · Where digital assets were legal, restricted or banned, by year

P3 · Suited to: Deep Research then Codex · Origin: user request of 2026-12-31 · [Brief](investigations/R-176-digital-asset-legal-status/TASK.md)

**Claimed 2026-12-31 by Claude Code**, for the first part: the two surveys and ten countries.

**First part done, 2026-12-31** ([report](investigations/R-176-digital-asset-legal-status/REPORT.md)). The changes can be dated: 17 in ten countries, each to the day.
Years before a country's first rule stay "not known". The surveys lead to the laws, but their labels can't be copied. Two questions for the user: whether to go on to the other countries,
and whether "banned" should be split where holding isn't forbidden (China, Bolivia).

**Claimed 2026-12-31 by Claude Code**, for the second part. The user's answers, 2026-12-31: go on; a ban even on holding is a level of its own; use colour coding; settle Bangladesh;
read the stablecoin rules; and add government seizures over time, with what was sold or returned, so that each asset's map differs (this reopens R-173's figures for the map).

**Second part done, 2026-12-31** ([report](investigations/R-176-digital-asset-legal-status/REPORT.md#second-part-2026-12-31), [sample map](investigations/R-176-digital-asset-legal-status/preview.html)).
Bangladesh is "unclear" from 2014 and banned to use or trade from 2022. Of the 2021 survey's nine absolute bans, only Algeria's forbids holding. USDC and USDT part ways in the EU and Canada.
Seizures: 47 rows, with sales where found. Left: the 42 "implicit" bans, the handoff, terms of reuse, and the user's decision on the app.

**Claimed 2026-12-31 by Claude Code**, for the third part: the 42 "implicit" bans. The user, 2026-12-31: go on; and draw the seizures as a group of symbols in different colours, not one circle a country.

**Third part done, 2026-12-31** ([handoff](investigations/R-176-digital-asset-legal-status/HANDOFF.md), [report](investigations/R-176-digital-asset-legal-status/REPORT.md#third-part-2026-12-31)).
99 rows for 55 places. Of the 42 implicit bans, only Kazakhstan's was a ban on everyone in 2021; Kuwait and DR Congo have banned dealing since. A map would be sound from 2018 on.
In the sample, each seizure symbol stands for a set number of coins (the user, 2026-12-31). Left: the user's decision on the app, an independent audit, and terms of reuse.

**Audited 2027-01-01,** at the user's word ([report](investigations/R-176-digital-asset-legal-status/REPORT.md#audit-2027-01-01)). Nepal has forbidden even holding since April 2024. A US court did not order coins returned to Bitfinex, as the second part said.
Now 110 rows for 55 places and 54 seizure rows. The user, 2027-01-01: disputed places show their administrator's rules; dark red for a ban on holding, regular red for a ban on use or trade.
Both are in the sample, with Israel and Transnistria added (112 rows, 57 places).

**Done 2027-01-01** (the commits named R-176). The user's decision, 2027-01-01: build it. It opens from a digital asset's details (spec §4.6), and D8 is extended to allow it. The app carries facts, our sentences and links, and no source's own text.
Open then, and read in the fourth part: countries in neither ban list (Canada, Brazil, Australia and South Korea among them) and Ukraine's law of December 2026.

**Claimed 2027-01-01 by Claude Code**, for the fourth part, at the user's word: the large countries still blank. First Canada, Brazil, Australia, South Korea and Ukraine; then Argentina, Mexico, Chile, Colombia, Peru,
Venezuela, South Africa, Ethiopia, Angola, Kenya, Sudan, Iran, Mongolia, Uzbekistan, Belarus, the Philippines, Malaysia and New Zealand.

**Fourth part done, 2027-01-01** ([report](investigations/R-176-digital-asset-legal-status/REPORT.md#fourth-part-2027-01-01)). All 23 are on the map: 164 rows for 80 places, and 101 countries and territories known for Bitcoin in 2026. Sudan and Ethiopia ban use and trade.
Ukraine's new law applies only from July 2027. Regions that Russia and Ukraine each hold in part now show both rules. Still open: smaller countries, gaps before the first licensing laws, and more seizures.

**Claimed 2027-01-01 by Claude Code**, for the fifth part, at the user's word: the blank years between rows. Brazil, Argentina, Chile, Ukraine, the US and the UK; then Turkey, India, Kazakhstan, Oman, Georgia, Malaysia and El Salvador.

**Fifth part done, 2027-01-01** ([report](investigations/R-176-digital-asset-legal-status/REPORT.md#fifth-part-2027-01-01)). 13 rows fill the blank years in all of them but El Salvador: 176 rows for 80 places. Still open: smaller countries, El Salvador 2018–2021, and more seizures.
The seizures' symbols were redrawn at the user's word: upright shapes that overlap, a shorter one for a part-amount.

- **Question:** in which countries, and between which dates, was each of the eight digital assets legal tender, legal, restricted or banned? Is that well enough dated for the map?
- **Why this:** it asks what the map asks of any money, where it could be used and when, and it rests on published law. Holders by country are only surveyed or modelled (R-173).
- **The user's requirement (2026-12-31):** a ban and what is legal must be very clear on the map. The brief sets eight statuses and ten rules for the drawing. “No ban found” is never shown as legal, nor a restriction as a ban.
- **First part:** the Library of Congress's surveys of 2018 and 2021, and ten countries.
- **Gate:** passed 2027-01-01. It was research only until the user decided, as spec §2 and D8 limited digital assets to prices.
- **Acceptance:** S1–S5; every ban and every “legal” rests on the law's own text, or says that it doesn't; the years not known are listed; and a recommendation: map, list or neither.

<a id="r-177"></a>

### R-177 · Morocco's copper falus as a currency of its own

P3 · Suited to: Claude Code · Origin: user question of 2026-12-31 · No brief

**Done 2026-12-31** (the commits named R-177): `X-MAF`, 1664–1902, and the same figures for the mithqal (`X-MAM`), 1690–1881. Every year from 1767 to 1902 has a rate or lies on a line between two (1806–36 since R-174, 2027-01-02). Before that, 1690–1710 and 1721, and also 1821
([research notes](m0-data-sources.md)). Still open: 1664–89, 1711–20, 1722–66, 1806–20 and 1822–36; the exact year when the quarte took the name falus (1852–54); and Michaux-Bellaire's article in
_Archives marocaines_ XI (1907), which Beyda follows and which was not found online.

### R-178 · What a string of Zhou cowries was worth in metal

P3 · Suited to: Deep Research · Origin: user request of 2026-12-31 · No brief

**Blocked 2027-01-01 (Claude Code), for the user to decide:** Cai Yunzhang gives a rate, one string to one _lüe_ of bronze (2012, p. 288). It isn't used, because it rests on the price of enslaved people and joins two reigns, which this task rules out. [The evidence](m0-data-sources.md#a-string-of-zhou-cowries-in-bronze-2027-01-01-r-178) has his steps.

- **To get first:** 朱鳳瀚 (Zhu Fenghan), 西周金文中的「取□」與相關諸問題 (2007), reprinted in his 甲骨與青銅的王朝 (上海古籍出版社, 2022), vol. 2, pp. 489–502. Its abstract says the _lüe_ had a fixed rate against cowries. See what the rate is, and whether it rests on the price of people.
- **To decide, after that:** leave `X-CNS` unvalued (recommended unless Zhu's rate rests on something else), or use Cai's rate at tier E, with its basis stated.
- **Less likely to help:** 杨冲 (Yang Chong), 西周青铜农具普及状况刍议, _农业考古_ 2022/3, pp. 124–127, is free at ncpssd.cn to those who register, but its abstract uses incomes of slaves and free households. Zhu's talk of 2021 has no recording or slides online.

`X-CNS`, the cowrie of the Western Zhou (1042–900 BCE), is in the catalogue with no value, by the user's decision of 2026-12-31. It is marked `unvalued`, so nothing
converts to or from it and the app says why. Remove the mark once a rate is found.

- **Question:** what was a string (朋, _peng_) of cowries worth in bronze by weight (寽, _lüe_), grain, or any other money? How many shells were on a string?
- **Not usable:** 1 _peng_ = 1 _lüe_, in a collectors' article (coin.shouxi.com, 2015). It joins the price of a slave under King Cheng to one on the Hu ding, from another reign. The weight of the _lüe_ is disputed too.
- **Still not read:** Yung-ti Li (2003), beyond its abstract, its references and sentences in a search engine; Ma Chengyuan (2000); Zhou Xiang (2019), beyond its opening; Huang Xiquan, beyond an abstract; Yang Bin; Kakinuma, except through others; Cook and Goldin (2016), pp. 88–89.
- **The Shang, left out:** no price or purchase in cowries was found. The inscriptions read record gifts (Heji 29694 and 40073, the Xiaochen Yi jia). Li's abstract puts their use as a standard of value in the
  middle Western Zhou, and Peng Xinwei puts their use as money at the change from Shang to Zhou. Huang Xiquan infers that they were money under the Shang. A Shang inscription with a price would change this;
  its sign would be the oracle-bone form.
- **The dates:** from the first year of King Cheng, the earliest the Kang ding can be if its Grand Protector is the Duke of Shao (an inference), to the end of King Gong's reign, for the Qiu Wei he. No price was found after it.
- **Acceptance:** a rate from a named source, with its quotation, the vessels it rests on and their dates; or a statement that specialists give none.

<a id="r-179"></a>

### R-179 · Wheat, gold and silver to today: hand over to a price index

P2 · Suited to: Claude Code · Origin: user question of 2026-12-31 · No brief

**Done 2026-12-31** (the commit named R-179). Decided by the user: where the automatic choices fell back on wheat kept until today, they now go through British prices, with wheat only before England's
index begins in 1209 (spec §4.2, `handover.ts`). "In wheat" and "by weight of metal" are unchanged when chosen.

- **Why not hand over from metal:** silver's buying power never held steady. All figures here are **derived** from the app's own series, to 2024. A denarius of 40 CE kept as silver and handed over at 1300 comes to $14, at 1500 to $22, at 1600 to $10 and at 1800 to $4.
  Gold and silver are instead exchanged at once, for wheat or pounds of the same year.
- **Check on other countries, 1695–1785 (France and the Netherlands 1505–1785):** each money against its own price index. British prices give 1.41 times the French result, 1.05 the Portuguese, 1.13 the
  Ottoman, 1.09 the American and 3.06 the Dutch. Metal kept to 2024 gives 0.47, 2.84, 0.54, 0.52 and 1.01.
- **Settled 2027-01-01 ([R-185](#r-185)):** the guilder alone came to a third of the British result because Clio Infra's Dutch prices fall far too much over the 19th century. With a better index it is 1.41.
- **Closed 2027-01-01:** in the years with a price of barley and none of wheat (2600–2101, 616–615 and 419–416 BCE), barley is now kept to 1270 and sold at England's price. No other commodity needed it. [Evidence](m0-data-sources.md#barley-to-england-about-1270-2027-01-01-r-179).

### R-180 · Kyrgyz sheep, horses and lambskins as money

P3 · Suited to: any · Origin: user question of 2026-12-31 · No brief

Wikipedia's "Numismatics" says that the Kyrgyz used horses as their main currency unit and gave small change in lambskins.

**Done 2027-01-01 (Claude Code):** the Kyrgyz sheep (`X-KGK`), 1856–1857, at 1 silver rouble, 18 g of silver, D. Valikhanov (1856) and Semenov-Tyan-Shansky (1857) both call it the unit. [The evidence](m0-data-sources.md#the-kyrgyz-and-their-sheep-2027-01-01-r-180) has the other prices and what was left out. Nothing was found for the horse or the lambskin as money.

- **Einzig, _Primitive Money_ (1966), p. 107:** read 2027-01-01. His "Kirghiz" are the Kazakhs, by his sources, and the original is Pallas (1771), I, p. 390: see the [notes](m0-data-sources.md). Unread: Sykes, _The Quest for Cathay_ (1936), p. 103, on wages counted in sheep on the Pamirs.
- **Would strengthen it:** an account after 1857 (Schuyler's judges of 1873 are a lead), or Zagryazhsky on the customary law of Tokmak (1876), which wasn't found online.

### R-181 · Cattle as money: what is left to check

P3 · Suited to: any · Origin: user request of 2026-12-31 · No brief

Rome, Wales, Scotland and Iceland were added on 2026-12-31 ([evidence and reasons](m0-data-sources.md#cattle-as-money-2026-12-31-r-181)).

**Done 2027-01-01** (the commit named R-181; [evidence](m0-data-sources.md#cattle-as-money-the-rest-2027-01-01-r-181)):

- **Iceland:** the cow-value by date, from McCooey's thesis. It is fixed at 120 ells from 1301 (C), and ranges from 72 to 198 before (D).
- **Wales:** both quotations checked on the page in _Welsh Medieval Law_ (1909).
- **Three units added:** the cow of ancient India (`X-INX`), the ox of Sasanian Iran (`X-IRO`) and Old Saxony's year-old ox (`X-DEY`).
- **Priced, not counted:** the Ripuarian law's ox, 2 solidi, is a price under Cattle. The Alamannic law's is not used.
- **Pictures** for all seven, from their own countries.

**What would improve it:**

- **Sasanian Iran's ox:** a date for the Pahlavi commentary, from the Encyclopaedia Iranica's page, which refused the request.
- **India:** settled by [R-187](#r-187). The price isn't that Kātyāyana's, and is withdrawn.

### R-182 · Coins of the Persian governors, and Croesus's silver

P3 · Suited to: any · Origin: user questions of 2026-12-31 · No brief

**Done 2027-01-01 (Claude Code):** the Lydian silver stater (`X-XLS`), 550–501 BCE, 10.7 g of silver, D, from [Wikipedia, "Croeseid"](https://en.wikipedia.org/wiki/Croeseid). Its half, 5.35 g, is what numismatists call the siglos: [the ANU Classics Museum](https://slll.cass.anu.edu.au/classics-museum/catalogue/objects/siglos-kroisos-croesus-lydia-196811) has twenty to the gold stater. Wikipedia's "0.5 Lydian Siglos of 10.73–10.92 grams" means the full stater. Its picture was added later that day.

**Done 2027-01-01 (Claude Code):** the governors' coin, as the Tarsus stater (`X-XCI`), 386–334 BCE, about 9.6–10.1 g of silver, D and C. [The evidence](m0-data-sources.md#the-persian-governors-stater-of-tarsus-2027-01-01-r-182) has the weights, the assay and which coins the Parthian drachm copied. Its page now links to it.

**The rest, done 2027-01-01 (Claude Code):** [the evidence](m0-data-sources.md#governors-byblos-arwad-and-orodes-ii-2027-01-01-r-182-r-184) has each in full.

- **Mallus, Issus and Soli** struck the same stater for Tiribazus, with a median of 10.60 g. They are in `X-XCI`'s first period.
- **The assayed coin of Mazaeus** was struck at Tarsus (von Rauch 1874, p. 38). A coin of Pharnabazus's kind was assayed with it, so his value is now C.
- **Pictures:** all are chosen, the Lydian silver stater's too (`6bd3ddb7`). An earlier line here said it had none; that was out of date.

- **Rezakhani (2013), Petac and others (2011) and Sheedy (2022)** were read in copies the user supplied; the quotations are right. Petac's figures also [lowered the later siglos's silver](m0-data-sources.md#three-papers-and-the-later-sigloss-silver-2027-01-01-r-182) (`X-XPS`, 400–330 BCE).

**Dead ends, and what would settle each:**

- **Caria's dynasts:** the tetradrachm is in, as `X-XHE` (392–334 BCE), D, with its silver estimated. An analysis of any of these coins would settle it. [Caunus's stater](m0-data-sources.md#three-dead-ends-tried-again-2027-01-01-r-182-r-184) is in too, as `X-XKN` (490–390 BCE), C, by an analysis of the city's small coins.
- **Lycia:** the stater is in, as `X-XLC` (520–362 BCE), D, with its silver estimated. Three searches found no analysis. One of any Lycian coin would settle it. Kraay and Emeleus (1962) wasn't read.

### R-183 · Rates and prices for 2026, now that it has ended

P1 · Suited to: Claude Code · Origin: found on 2027-01-01 · No brief

Claimed 2027-01-01 by Claude Code: the 2026 rates, the BIS files, South Sudan's 2026 and Cuba before 2020.

**Progress, 2027-01-01** (commit `R-183: The yearly data rebuild…`): the yearly files were downloaded again. None has a whole 2026 yet. Prices for 2025 were added by hand for Gambia, Somalia, South Sudan and Cuba, and Cuba's from 2021 now follow household spending ([m0](m0-data-sources.md), "The yearly rebuild").

**Rule settled 2027-01-01 by the user, and built by Claude Code** (commit `R-183: …`): until 2026's own figures are out, 2026 uses the latest rates and prices, with a note ([spec §4.2](../spec.md#42-calculation-model), "The year just ended"). It applies to any year just ended, so it needs no change next January. Bread, rice, electricity and digital assets have no result for the whole of 2026 until then.

Until 31 December 2026 a side set to 2026 meant "now". Since then it is a past year, and the yearly rates and prices stop at 2025, so a conversion to or from 2026 had no result until the rule above. 2027 works, as it is "now".

**Done 2027-01-01 (Claude Code)**, with sources, sums and checks in [m0](m0-data-sources.md#rates-and-prices-for-2026-2027-01-01-r-183): 2026 rates for 139 currencies from central banks' daily rates, and the market's for Cuba, North Korea and Venezuela; 2026 prices for South Korea, Slovenia, Uganda, Peru, Belgium, Kenya, Zambia and South Sudan; Cuba's household prices for 1996–2020. The BIS has nothing for 2026 yet.

**No 2026 result until their figures are added.** Dates are when to look, not promises.

| Look again          | For                                                                                                                                                                                                                                                                                |
| ------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| From 5 January 2027 | Gold, silver, rice and wheat (`XAU`, `XAG`, `X-XRI`, `X-XWT`): the World Bank's Pink Sheet with December. The day's wage (`X-XWG`) follows wheat's last year; its £12.71 is in `NMW` already                                                                                       |
| Mid-January 2027    | Transnistria (`X-MDR`): [the bank's averages](https://www.cbpmr.net/content.php?id=75) have 16.1000 for each month to November. WFP's survey with December: Malawi (`MWK`) and South Sudan (`SSP`), which had 11 months                                                            |
| Mid-January 2027    | Somalia (`SOS`): FEWS NET's survey, to October. Somaliland (`X-SOH`) already shows January to October as 2026, and says so; replace it with the whole year                                                                                                                         |
| January 2027        | Units of account: `CLF`, `COU`, `MXV`, `UYI`, `UYW`, from their central banks' daily values                                                                                                                                                                                        |
| During 2027         | Sudan (`SDG`, 11 months in WFP), Yemen (`YER`, 9) and Libya (`LYD`, 5: January, February, June, October, November): late months, or the World Bank's estimate. Ethiopia (`ETB`), Burundi (`BIF`), Burma (`MMK`), Turkmenistan (`TMT`) and Eritrea (`ERN`): no yearly average found |
| During 2027         | Livestock (`X-XCT`, `X-XOV`): NASS                                                                                                                                                                                                                                                 |

**Prices.** Most countries' December index comes out in January, and the databases have the year later:

- **United States:** 13 January 2027. **Sri Lanka:** about 21 January, the national index; Colombo's alone is out, +6.2%. Zimbabwe's yearly average wasn't found.
- **Mid-February 2027:** the BIS's yearly prices and rates, and the IMF's months to December. Best done as one pass then, rather than country by country.
- **April and July 2027:** the IMF's outlook and the World Bank's yearly file. Then run `pnpm data`, check that they replace `frankfurter-years.json` and the 2026 entries in `stale-cpi.ts`, and delete those they cover.
- **Cuba, 2025 and 2026:** household spending at current and 1997 prices, in the next _Anuario_.

<a id="r-184"></a>

### R-184 · Phoenician shekels of Tyre and Sidon, and links from coin standards

P3 · Suited to: any · Origin: user questions of 2027-01-01 · No brief

**Done 2027-01-01 (Claude Code):** both links, a note beside the quotation, and two currencies: the early Tyrian shekel (`X-XTP`, 450–333 BCE) and the Sidonian double shekel (`X-XSI`, 435–333 BCE). [The evidence](m0-data-sources.md#the-shekels-of-tyre-and-sidon-under-persia-2027-01-01-r-184) has the weights and the silver.

**Also done 2027-01-01 (Claude Code):** Sidon's copper, where the two accounts turned out to rest on the same coins; [the Parthian drachm's silver by reign](m0-data-sources.md#the-parthian-drachms-silver-by-reign-2027-01-01-r-184), from 3.9 to 2.3 g; and pictures.

**The rest, done 2027-01-01 (Claude Code):** [the evidence](m0-data-sources.md#governors-byblos-arwad-and-orodes-ii-2027-01-01-r-182-r-184) has each in full.

- **Byblos and Arwad** are in, as `X-XBY` (450–333 BCE) and `X-XAW` (440–333 BCE), C and D.
- **Orodes II:** 2.40 g of silver, C, from 144 coins of one hoard (Caley 1955, Table XLIII).
- **Rogers (1927)** was read on the American Numismatic Society's page. The words are right.

**Dead ends, and what would settle each:**

- **Parthian silver before Mithridates I:** one assay, of a coin whose king is in doubt, now supported by five coins measured in Tehran (2015). That study doesn't say which sample is which king's, though the order of its table shows it nearly, so it stays D. The same coins' first publication, Oliaiy and others (1999), _International Journal of PIXE_ 9, pp. 495–500, would settle it: a copy is needed (OUTREACH.md).

**The Sasanian drachm, done 2027-01-01 (Claude Code):** [its silver by reign](m0-data-sources.md#the-sasanian-drachms-silver-by-reign-2027-01-01-r-184), 3.3–4.0 g, C and D, in place of 4 g throughout. Still open: Gordus's figures as a table. His article of 1972 with Bacharach has none; his chapter of 1974 was not found online (OUTREACH.md).

**Settled 2027-01-01 (Claude Code):** Tyre's silver fell between 395 and 358 BCE, [from 98–99% to 66%](m0-data-sources.md#three-dead-ends-tried-again-2027-01-01-r-182-r-184). The shekel of 450–394 BCE was corrected.

<a id="r-185"></a>

### R-185 · Dutch prices, 1800–1899: the guilder against British prices

P2 · Suited to: Claude Code · Origin: R-179, and a user request of 2027-01-01 · No brief

**Done 2027-01-01** (the commits named R-185). The guilder's exchange rate was right and its price index wrong. Clio Infra's rates for 1800–1899 gave way to van Riel's index of what working families paid (2021, CC BY 4.0),
joined at 1900. Earlier years are rescaled to it, by way of 1795–1799. [Evidence, figures and licence](m0-data-sources.md#dutch-prices-18001899-2027-01-01-r-185).

- **Before 1800, corrected the same day:** Clio Infra's rates are sound to about 1790 but miss part of the rise of 1795. By the user's choice, only the figures for the join come from van Zanden and van Leeuwen's index (2018, CC BY-SA 4.0). A guilder of 1499–1794 is worth 1.20 times as much as before.

<a id="r-186"></a>

### R-186 · Late antique wheat, 300–700: thin years, and prices outside Egypt

P2 · Suited to: Claude Code · Origin: R-181, and a user request of 2027-01-01 · No brief

**Done 2027-01-01** (the commits named R-186). The price of 609 is a clothing allowance turned into wheat, and is out. Harper's prices from 375 now count for every quarter-century their papyri's dates
reach. No usable price was found for Sasanian Iraq or for India. [Evidence and figures](m0-data-sources.md#late-antique-wheat-300700-2027-01-01-r-186).

- **Left open:** wheat in Persia's and Syria's own coin is now [R-190](#r-190). India still needs a grain price in coin, 300–600; two gifts to feed monks agree with Egypt's wheat to the order of magnitude. The loaf of 626 at Constantinople has no recorded weight.

<a id="r-187"></a>

### R-187 · How a cow's worth changed within each society

P2 · Suited to: Claude Code · Origin: user request of 2027-01-01, after R-181 · No brief

A cow or ox used as money has a value in metal in one year, or a few, of the centuries it was counted in. To convert it in other years, the app needs to know how its worth moved in its own society. Borrowing England's or America's drift isn't good enough (the user).

- **Find:** dated values of cattle in money, and in grain or wages at the same place and date: Greece and Rome, Mesopotamia and Iran, Ireland, Wales and Scotland, Iceland, India.
- **Then propose** how to carry each unit's value to its years without one, with limits and tiers drawn from that evidence. The user decides before anything is built.
- **Agreed:** a note, wherever cattle link two eras, that today's animal gives more meat: about twice that of an English ox in 1548.

**Done 2027-01-01** (the commits named R-187; [report](investigations/R-187-cattle-worth/REPORT.md)):

- **Two values were wrong, and are corrected:** Ireland's link of 1497 and India's price of a cow.
- **Six dated values are added:** the Irish cow in 1295–1314 and 1460–1483, and cattle in Babylonia (two), on Delos and in Roman Egypt.
- **The note on weight is in.**
- **The user's answer, the same day:** look for real prices in the gaps first; carrying 50 years is fine in principle, if nothing better is found. No gap needs the 200 years first proposed. The longest is 1107–1160, within the 100 years over which other moneys' points join.
- **Ireland:** eleven more dated values, 1161–1540. Every year from 600 to 1500 now has one, or is filled between two (E).
- **Greece, Iran, India:** the first or last value is carried 50 years (E). A second search on 2027-01-02 found a cow for fifty coins in a Jain story of the later 7th century, so India now has values for 601–700 too. It also found a scale of 634–644 at 50 dirhams a head, which supports Iran's 48 drachms. Nothing was found for Greece.

**What would improve it:** the books named at the end of the report. Most are for loan or download, and the user decides on those.

<a id="r-188"></a>

### R-188 · Context lines for three quotations: Sibir, Luxembourg, the Dzungars

P3 · Suited to: Claude Code · Origin: the sensitivity review of all quotations, 2027-01-01 · No brief

**Done 2027-01-01** (the commits named R-188). Each passage has a line of context under it, in the app's words. [The sources](m0-data-sources.md#context-lines-for-three-quotations-2027-01-01-r-188).

- **Luxembourg's first rate, settled 2027-01-01:** Germany fixed it on 10 May 1940, at 8 francs to the Reichsmark, not the 4 of Wikipedia. The franc's last day moves from 20 to 29 January 1941. Perdue's book has since been read, and bears the Yarkand line out.

<a id="r-189"></a>

### R-189 · Cotton cloth as small change in the Dzungar Khanate

P3 · Suited to: any · Origin: Falk, read for R-180 on 2027-01-01 · No brief

**Done 2027-01-01** (the commit named R-189). Yes: added as `X-XZD`, 2.07 g of silver, D, 1723–1756 ([evidence](m0-data-sources.md#cotton-cloth-in-the-dzungar-khanate-2027-01-01-r-189)).

- **Strengthened the same day:** pictures of such cloth, and Müller's account of 1758, which gives the same 10 kopecks while the khanate stood.
- **Yarkand's pul corrected with it** (`X-XYP`, 0.75 g to 0.355 g): Millward (1998) shows the 50 to a tael was an official rate at half silver's market value.
- **Would strengthen it further:** a witness from inside the khanate before 1723; which _zenden_ Unkovsky's prices are in; a second price inside the khanate to test Müller's 10 kopecks; and which sort of cloth the Qing bought at Yarkand in 1762. Leads not read: Wang Xi and Lin Yongkuang (_新疆社会科学_ 1987/5), Wang Kejie (_清史研究_ 2020/1), the customs book of Tara for 1674/75 (_Таможенные книги сибирских городов XVII века_, part 1, 1997), and Ugrimov's unpublished diary of 1731–33 (АВПРИ, Moscow).
- **Acceptance:** S1–S3; a currency with a value, years, tier and map area, or the reason for none.

<a id="r-190"></a>

### R-190 · Wheat in Persia and Syria in their own coin, 300–700

P3 · Suited to: any · Origin: R-186, 2027-01-01 · No brief

Egypt's wheat stands for every country in these years. Two sets of prices from elsewhere are [recorded but not used](m0-data-sources.md#late-antique-wheat-300700-2027-01-01-r-186): Edessa in 494–505, and a Persian tax valuation of 682/3 at one _grīw_ to the dirham.

- **Found 2027-01-01:** 7.5 to 10.4 litres, derived from a day's bread of one _kabīz_, a tenth of a _grīw_, at two published estimates of Byzantine rations (580 and 800 g of wheat a day). The Mishnah's rule for two meals gives a _se'ah_ of similar size, but doesn't test the litres. The valuation of 682 is then 2.5 to 3.5 times Egypt's wheat, and the Talmud's price below it. Recommended: leave the app on Egypt's wheat.
- **Still open:** a size in litres from a named source, and a Persian market price, or several valuations, to set beside the one of 682.
- **Leads, not read:** Weber, "Studies in some documents from the 'Pahlavi Archive'", _Bulletin of the Asia Institute_ 26, pp. 61–95, on rations; Weber (2013), "Taxation in Pahlavi documents from early Islamic times"; the price lists Berk. 46 and Berk. 97; Hinz, _Islamische Masse und Gewichte_; _Encyclopaedia Iranica_, "Weights and measures i" (it refused the download).
- **Then propose** whether Persian silver should buy wheat at Persia's own price. The app has one wheat series, so this changes the model, and the user decides.
- **Acceptance:** a size in litres from a named source, with its range; the prices restated at it; and a recommendation.

<a id="r-191"></a>

### R-191 · Company scrip, camp money and prison money that have an exchange rate

P3 · Suited to: any · Origin: the user, 2027-01-01 · No brief · [Report](investigations/R-191-company-camp-money/REPORT.md)

The user's rule: none is added without an exchange rate, against a commodity if need be. The spec leaves out private currencies "unless trivially available", so each needs the user's yes.

**Status:** `done`, 2027-01-02: nine monies added, and two goals moved to R-201 and R-202.

- **Found 2027-01-01:** the Łódź ghetto mark has dated rates against the Reichsmark, 1940–42 and 1944, at second hand. US coal scrip sold at about 75 cents on the dollar. Mackerel and stamps in US federal prisons have dollar values, 2010–2026. Radford's camp, probably Oflag 79 rather than Stalag VII-A, has prices in goods only: a loaf was about 40 cigarettes or 45 Bully Marks in early 1945. British truck has no common unit.
- **Still open then:** the pages of Poznański's diary that the Łódź rates of 1944 come from; a cigarette's price in pounds or Reichsmarks in any camp.
- **Prisons, 2027-01-01:** a mackerel pouch cost $0.95 to $1.40 at US federal prison shops, 2010–2026, with no trend to speak of. Vape capsules in England and Wales have a national shop price: £1.33 in 2017, £0.96 in 2024 and 2026. Tobacco is priced in Portugal (2023) and Western Australia (2015, 2021). The Lagermark was officially one Reichsmark, and Culion's coins were at par with the peso.
- **Decided by the user, 2027-01-01:** the Made Beaver and the labour note are company or private money, a new kind (`private`).
- **Added 2027-01-01, as the user asked:** the vape capsule of English and Welsh prisons (`X-GBV`), 2017–2026, D.
- **What they pass for between prisoners, 2027-01-01:** capsules, goods worth 68p to £2.08 in 2024, about the shop's price; mackerel, about half to seven tenths of it in dollars; stamps, about half to four fifths. An account of 2022 has mackerel at about the shop's price.
- **Added 2027-01-01, as the user asked:** mackerel pouches (`X-USR`, 2004–2025) and stamps (`X-USP`, 2004–2024) of US federal prisons, D, at those values.
- **Coal scrip and the Lagermark, 2027-01-01:** a dollar of scrip sold for 75 cents in 1890, 65 to 85 about 1908 and 75 to 85 in 1934, all read in the source, so it can be added at D. The Lagermark's voucher is itself for 1 Reichsmark. The Łódź books are on archive.org for loan only.
- **Added 2027-01-01, as the user asked:** US coal company scrip (`X-UST`, 1890–1934), D, at what a dollar of it sold for in cash.
- **Oflag 79's loaf, 2027-01-01:** 1,500 grams, from the diary's rations. At Brunswick's official bread price a Bully Mark was about 1 pfennig and a cigarette 1.1 to 1.4, but prisoners couldn't buy at it, so the report says to hold.
- **The Łódź mark, 2027-01-01:** the rates of 1942 were read in Dobroszycki and Trunk, in copies the user borrowed: 4 ghetto marks to the Reichsmark on 1 April, 8 to 10 in early May, 3 at its end. No rate was found for June 1942 to December 1943.
- **Added 2027-01-01, as the user asked:** the Łódź ghetto mark (`X-PLE`), D, for 1940 and 1942, with March to May 1942 by month, tagged “Ghetto or camp money”. 1944 waits for Poznański's diary.
- **Found on the way, 2027-01-01:** the Primorye rouble's monthly rates of 1920 ([R-096](#r-096)) were quoted in yen and used as dollars, so each was about half what it should be. Fixed.
- **The leftovers, 2027-01-02:** cigarettes in US prisons have cash rates: $3.50 a carton in 1966–68, $2 in 1976–77, and $2 a pack by 2001. Coal scrip sold at 80 to 90 cents in Alabama in 1922. Rosenfeld has the Łódź mark at 4 on 15 May 1942. A Polish article says the Germans proposed the ghetto's money. No rate was found for a camp's cigarettes, nor for Łódź in 1943–44.
- **Added 2027-01-02, as the user asked:** packs of cigarettes in US prisons (`X-USG`), D, for 1966–68 and 1976–77, at what prisoners traded them for in cash; coal scrip at 85 cents in 1922; and Rosenfeld's rate in the Łódź mark's May 1942, now 6.4.
- **Closed 2027-01-02, by the user's decision.** Two goals go on as tasks of their own: the Łódź mark after May 1942 ([R-201](#r-201)) and US prison cigarettes after 1977 ([R-202](#r-202)). The rest is left out:
  - the Lagermark and Culion's coins, which would only repeat the Reichsmark and the peso;
  - cigarettes and the Bully Mark in prisoner-of-war camps, for which no price in money was found;
  - tobacco in Western Australian prisons, which has a shop's price but no rate between prisoners;
  - cigarettes in the Urals, with one journalist's figure.
- **Looked at again 2027-01-02, as the user asked:** three that were left out that day do have rates, all D. Cigarettes at Carandiru were 50 centavos a pack inside (Varella, 1994–99). Tobacco in Portugal was €7.00–8.50 an ounce (2023). British truck tickets sold at 15 to 20 per cent below face in 1829 and about 25 in 1869 (Hilton).
- **Added 2027-01-02, as the user asked:** those three, D: packs at Carandiru (`X-BRC`, 1995–99), tobacco in Portuguese prisons (`X-PTT`, 2023) and British truck tickets (`X-GBT`, 1829 and 1869). Each has a picture ([pictures README](../../scripts/pictures/README.md#three-private-monies-2027-01-02)).
- **Left unsettled:** whether Polish law protects the design of the Łódź note. The app's picture is from a scan marked as public domain.
- **Acceptance:** for each money, rates read in the source with page and quotation, and a tier, or the reason for leaving it out; the Łódź mark reviewed for sensitivity before it is added.

### R-192 · National price indices that disagree with British prices, 1500–1914

P2 · Suited to: any · Origin: Claude Code's check of 2027-01-01, after R-179 and R-185 · No brief

Each money was taken to dollars of 2019 two ways: by its own country's prices, and through British prices. Fourteen differ more than four times over. [Figures and method](m0-data-sources.md#national-prices-against-british-prices-2027-01-01-r-192).

- **Austria, done 2027-01-01** (the commit named R-192): the index left out the gulden's changes of unit in 1811 and 1858. A gulden of 1811–1857 was 2.4 times too high, and one of 1800–1810 11.9 times.
- **The Cape, done 2027-01-01** (the commit named R-192: South Africa): Clio Infra's rates for 1653–1911 divide each change by the later price. De Zwart's own basket replaces them, in the money in use.
- **Argentina, done 2027-01-01** (the commit named R-192: Argentina and Chile): the national index of 2007–2015 rose too slowly. San Luis province's replaces it, as the statistics office itself recommended. Older money is worth 2.9 times what it was.
- **Chile, done 2027-01-01** (the commits named R-192 that name Chile): the official index of 1962–1980 used set prices. Díaz and Wagner's corrected one makes money of 1961 and before worth 2.67 times what it was. Before 1928, done 2027-01-02: Díaz and Wagner's index replaces Clio Infra's, whose rates seem a year late to about 1880.
- **Venezuela, done 2027-01-01** (the commits named R-192 that name Venezuela): the gap opens in 2014–2017, when the official index counted controlled prices. A family's basket priced in shops (Cendas-FVM, in press reports) replaces it for those years, C, as the user decided; 2011–2013 are A. Money of 2013 and before is worth 5.33 times what it was. The bulletins themselves and a second report of December 2017 are left to [R-204](#r-204).
- **Scotland, done 2027-01-02** (the commit named R-192: Scotland): bear alone rose 4½ times where bread, ale, mutton and candles rose 1.8 to 2.6. A basket of food, drink, shoes and candles, 1547–1707, weighted by a family budget, [replaces it](m0-data-sources.md#scotlands-prices-15471707-a-basket-in-place-of-bear-2027-01-02-r-192). Own prices of 1570–1595 are now about half to four fifths of the British result. Clothing (Aberdeen's shoes and boots) was added from the authors' database the same day. Rent and cloth, which have no prices there, are left to [R-204](#r-204).
- **Slightly over four, done 2027-01-02:** Germany's prices before 1913 now come from Metz's groups of goods and Pfister's basket in place of Clio Infra's food prices; a Prussian thaler is 1.6 to 2.4 times the British result. The groups also replace the official food-only index for 1881–1912, as the user decided. Japan 1873–1895 and France 1590 are unchanged ([notes](m0-data-sources.md#germany-before-1881-japan-and-france-2027-01-02-r-192)). Pfister's index, in silver, prices Germany's older money from 1500 ([notes](m0-data-sources.md#germany-before-1800)), as the user decided.
- **Wheat's region, settled 2027-01-02** ([R-198](#r-198)): wheat stays one series, England's from 1157, averaged over nearby years where it carries value.
- **The pound Scots, 1136–1208, done** (R-174): it is now quoted in the English penny before 1209, and gives a result through British prices.
- **Closed 2027-01-02:** every country on the list is corrected, or was checked and left with the reason. Germany's last part, 1500–1799, is commit `ae7cc747`.

<a id="r-193"></a>

### R-193 · Months for the high-inflation periods that have only years

P2 · Suited to: any · Origin: the user's question, 2027-01-01 · [Brief](investigations/R-193-missing-months/TASK.md)

**Claimed 2027-01-01 by Claude Code.**

**Done 2027-01-01 by Claude Code** ([report](investigations/R-193-missing-months/REPORT.md)). 36 of the 41 have months, in
`scripts/data/sources/missing-months.ts`. 5 are recorded as searched, with the reason and the best lead. Kyrgyz prices of
1992 and 1993 are corrected, and the official rates of Mozambique, Sierra Leone, Cambodia and Vietnam are C while a parallel market existed.
Austria 1811 and Syria 2020–24 were added on 2027-01-02, from Beer (1877) and the World Bank's market rates; Syria's yearly rates follow the market too. Poland 1940–44 followed the same day: Kraków's prices by month, in place of Warsaw's round multiples. Norway 1812–13, Romania 1945–47, Finland 1918 and Cuba 2021 came last, with Norway's yearly prices of 1777–1830 corrected from Norges Bank. Taiwan 1945–50 and Korea 1946–47, which were not among the 41, have months too. Italy 1944 followed: food in Rome and Milan, read off a chart in the Bank of Italy’s report for 1945. So did January to March of Thailand 1944.

- **Question:** 77 of the app's 118 periods of high inflation have months, and 41 have only years. Which of the 41 have a source for monthly prices or exchange rates?
- **Not part of this:** the Łódź ghetto mark ([R-191](#r-191)).
- **Acceptance:** each of the 41 has months, with source, tier and test, or is recorded as searched, with what was searched and why it has none.

<a id="r-194"></a>

### R-194 · Wheat at Kanesh about 1900 BCE, and in Iraq from the 9th century

P3 · Suited to: any · Origin: the user's question on Babylonia's wheat, 2027-01-01 · No brief

**Done 2027-01-01** (the commit named R-194): the app's wheat stays as it is. [Prices and reasons](m0-data-sources.md#wheat-at-kanesh-and-in-iraq-under-the-caliphs-2027-01-01-r-194).

- **Kanesh, about 1900 BCE:** wheat at 1⅔ to 20 shekels a sack, at least 2.5 times the app's Babylonian price. It can't stand for Babylonia.
- **Iraq, 769–1225:** seven ordinary prices from Ashtor (1969), read in a transcription. They are 0.8 to 2.2 times the app's wheat from 918 to about 1105, and 1.3 times in 1225.
- **Added later that day:** the Abbasid dinar's gold in 1056–1101 (D) and 1201–1213 (E), with 1102–1200 joined (E), where the app had no value. Egypt's and Baghdad's prices of 1101–1150 lie either side of the app's joined wheat, which stays. [Evidence](m0-data-sources.md#wheat-in-10741169-checked-and-the-seljuk-dinars-gold-2027-01-01-r-194).
- **Left open:** a measured dinar of 1102–1213; a Byzantine price of wheat between 1074 and 1169 (Maniatis 2004, _Byzantinoslavica_ 62, not read, and not in his collected essays of 2009); the Kanesh sack's size in litres from a work that has been read.

<a id="r-195"></a>

### R-195 · The Portuguese real's gold in 1511–1515, for Malacca's and Pasai's coins

P3 · Suited to: any · Origin: batch checks by the CI session, 2027-01-01 · No brief

**Claimed 2027-01-02 by Claude Code.**

**Done 2027-01-02** (the commit named R-195, R-196). The real now has its gold for 1496–1521, by the gold cruzado: 3.51 g of fine gold, for 390 réis and from 1517 for 400, B ([evidence](m0-data-sources.md#the-gold-cruzado-of-14961521-and-the-tical-of-16881690-2027-01-02-r-195-r-196)). Malacca's cash and Pasai's drama convert by it, C, and their cards show a line by metal.

- **The years before and after,** 1457–1687, came from the same book the same day ([R-197](#r-197)).

Malacca's tin cash (`X-MYC`, 1511) and Pasai's gold drama (`X-IDS`, 1512–1515) are rated only in Portuguese réis, by Pires ([R-175](#r-175)). The app has the real's gold (`X-PTR`) only from 1688. So both convert to réis and no further, and their pages show no line of coverage.

- **Wanted:** the weight and fineness of the Portuguese gold cruzado, and the réis it passed for, in about 1511–1515, from a source that has been read. Pires's own figures give about 395 réis at Malacca (derived).
- **Then propose** an anchor for `X-PTR` in those years, with its tier.
- **Acceptance:** the anchor with its quotation, or a record of what was searched. If it is added, take `X-MYC` and `X-IDS` off the exception in `scripts/data/build-summary.test.ts`.

<a id="r-196"></a>

### R-196 · The silver of Siam's tical about 1690, for the cowrie

P3 · Suited to: any · Origin: the user, 2027-01-02 · No brief

**Claimed 2027-01-02 by Claude Code.**

**Done 2027-01-02** (the commit named R-195, R-196). The tical has a value for 1688–1690: 14.0 g of silver, D ([evidence](m0-data-sources.md#the-gold-cruzado-of-14961521-and-the-tical-of-16881690-2027-01-02-r-195-r-196)). The cowrie converts by it, D, and its card shows a line by metal.

- **Added the same day:** the tical and the cowrie in 1638, by Van Vliet's rates, C ([evidence](m0-data-sources.md#the-reals-gold-in-14571687-and-siams-money-in-1638-2027-01-02-r-197-r-196)).
- **Left open:** an assay of an Ayutthaya coin. It would raise the tier of 1688–1690, and could fill other years. Leads not read: Krisadaolarn and Mihailovs, _Siamese Coins_ (2012); the Dutch company's _Uytrekening van de goude en silvere munts waardye_ (1691).

Siam's cowrie (`X-THC`) is rated only in ticals, 5,200 in 1690. The app has the tical's silver (`X-THS`) only from 1782. So the cowrie converts to the tical and no further, and its card shows no line of coverage.

- **Known:** La Loubère (1693, tome II, p. 164) gives the tical the weight of half an ounce, and no fineness ([R-024](#r-024)).
- **Wanted:** the weight and fineness of the silver tical (baht, pod duang) in about 1690, from a source that has been read.
- **Acceptance:** an anchor for `X-THS` with its quotation, page and tier, or a record of what was searched. If it is added, take `X-THC` off the exception in `scripts/data/build-summary.test.ts`.

<a id="r-197"></a>

### R-197 · The Portuguese real's gold in 1457–1688, for the Kongo's nzimbu

P3 · Suited to: any · Origin: what R-195 left open, 2027-01-02 · No brief

**Claimed 2027-01-02 by Claude Code.**

**Done 2027-01-02** (the commit named R-197). The real has its gold for 1457–1687, from Teixeira de Aragão: B to 1608 (1461–1472 D, an estimate between two prices), C from 1609 ([evidence](m0-data-sources.md#the-reals-gold-in-14571687-and-siams-money-in-1638-2027-01-02-r-197-r-196)). All the nzimbu's years now convert, D.

- **Left open:** what gold really passed for in Portugal in 1609–1641, when its legal price was too low. It would narrow the range and could raise the tier.

The Kongo's shell money (`X-AOZ`) is rated in Portuguese réis in 1540, 1553, 1622, 1651 and 1680. Those rates convert to réis and no further, as the app has no value for the real (`X-PTR`) in those years.

- **Known:** Teixeira de Aragão (1875, 1877) gives the gold coin's weight, fineness and price in réis at each change, from the cruzado of 1457 to the law of 4 August 1688.
- **Wanted:** the real's gold in each period, read on the page images, with years left empty where he gives no price.
- **Acceptance:** the anchors with quotations, pages and tiers, and the nzimbu's notes corrected.

<a id="r-198"></a>

### R-198 · English wheat from 1157, and the step in wheat at 1177

P2 · Suited to: Claude Code · Origin: the user, 2027-01-02 · No brief

**Done 2027-01-02** (the commit named R-198): the user chose both changes. England's wheat starts in 1157, 1075–1156 are joined, and wheat that carries value is averaged within 25 years. All 85 purchases were checked on the page images. [As built](m0-data-sources.md#english-wheat-in-11571176-and-the-step-at-1177-2027-01-02-r-198).

The app's wheat falls from 49 to 7 g of silver a hectolitre between 1176 (Crete) and 1177 (England). Money valued through wheat jumps about seven times, England's own pound included. [Prices and tests](m0-data-sources.md#english-wheat-in-11571176-and-the-step-at-1177-2027-01-02-r-198).

- **Found:** priced purchases in the Pipe Rolls for 1157 and 1165–1176. England's wheat was already cheap, so the step is between regions. The user prefers to keep wheat as one series (2027-01-02).
- **Left open:** Farmer's prices of 1956, and a Byzantine price for 1074–1156, neither of which was found.

<a id="r-199"></a>

### R-199 · Lineage gaps, and why a currency has no predecessor

P2 · Suited to: Claude Code · Origin: the user, 2027-01-01 and 2027-01-02 · [Report](investigations/R-199-lineage-gaps/REPORT.md)

**Done 2027-01-02 by Claude Code** (commit `R-199: …`). Every ended currency now has a successor or a cited ending, and every dated one
a predecessor or a cited beginning, a new line in its details. `pnpm data:validate` checks it, so a new currency needs one or
the other. Six older links were corrected or replaced. All the new links are shown only and no conversion uses them.

<a id="r-200"></a>

### R-200 · Values for years before 1800 that have none

P2 · Suited to: Claude Code · Origin: R-174, 2027-01-02

**Done 2027-01-02 by Claude Code** (commit `R-200: …`). About 8,750 currency-years before 1800 gained a value and none lost one. Evidence:
[m0-data-sources.md](m0-data-sources.md#years-before-1800-that-had-no-value-2027-01-02-r-200). What stays empty, and what would fill it, is in
[REMAINING-GAPS.md](investigations/R-174-missing-rates/REMAINING-GAPS.md#before-1800).

**Question.** On 2 January 2027, 118 currencies had a year before 1793 that the converter couldn't value
([the list](investigations/R-174-missing-rates/REMAINING-GAPS.md)). Find a standard, a rate or a price for each, and
add it at the tier it supports. R-174 keeps 1800 onwards.

**Acceptance criteria.**

- Each gap has a cited value with a tier, or is recorded in REMAINING-GAPS.md with what was searched and what would fill it.
- What was assumed is said in the note, and arithmetic is marked derived.
- No year that had a value loses it.

**Second pass, 2027-01-02, by Claude Code:** 1,236 more currency-years, and the tūmān of 1695–1767 by Album's dated standards. Evidence:
[m0-data-sources.md](m0-data-sources.md#more-years-before-1800-and-the-tūmān-from-1695-2027-01-02-r-200).

**Third pass, 2027-01-02, by Claude Code:** the salt bar's step and the long carries, at the user's request, and 295 more currency-years (Vienna from 1194,
Hungary from 1020). Evidence: [m0-data-sources.md](m0-data-sources.md#long-carries-before-1800-and-the-salt-bar-2027-01-02-r-200). The books that would fill
more are in [REMAINING-GAPS.md](investigations/R-174-missing-rates/REMAINING-GAPS.md#books-that-would-fill-gaps-before-1800).

**Fourth pass, 2027-01-02, by Claude Code:** four books the user borrowed. Cowries on the Guinea coast from 1515, at the Niger Bend from the 1590s and in Bengal from 850, Pisa's lira from
1155 and Gujarat's coin from 843. Leo Africanus's rate for cowries no longer stands for 1460–1575. Evidence:
[m0-data-sources.md](m0-data-sources.md#four-borrowed-books-cowries-pisa-and-gujarat-2027-01-02-r-200).

**Fifth pass, 2027-01-02, by Claude Code:** Barcelona's lliura in 878–999 and Navarre's penny in 1134–1233 and 1264, from the preview of _Medieval European Coinage_ 6 and three works on Navarre. Evidence:
[m0-data-sources.md](m0-data-sources.md#barcelona-before-1000-and-navarre-before-1244-2027-01-02-r-200).

**Sixth pass, 2027-01-02, by Claude Code:** Serbia's dinar in 1346–1459 (1346–95 corrected), the German pfennig in 1101–1400, Frankfurt's in 1160–1299 and Norway's penny in 1093–1274, from sources free to read. Evidence:
[m0-data-sources.md](m0-data-sources.md#serbia-13461459-and-the-pfennigs-and-norways-penny-before-1300-2027-01-02-r-200).

**Seventh pass, 2027-01-02, by Claude Code:** Chinese cash in 59–712 and bolts of silk in 317–724 and 889–1149, from Peng, period texts and the Turfan documents. Evidence:
[m0-data-sources.md](m0-data-sources.md#china-between-han-and-tang-and-silk-to-1149-2027-01-02-r-200).

<a id="r-201"></a>

### R-201 · The Łódź ghetto mark after May 1942

P3 · Suited to: any · Origin: [R-191](#r-191), kept by the user, 2027-01-02 · No brief · [Report so far](investigations/R-191-company-camp-money/REPORT.md)

- **Question:** what did a ghetto mark (`X-PLE`) pass for against the Reichsmark from June 1942 to the ghetto's end in August 1944? The app has 1940 and 1942, with March to May 1942 by month.
- **Known, at second hand:** up to 5 to the Reichsmark in January 1944 and 20 in February, from Poznański's diary, pp. 135 and 145, as Hanke quotes it.
- **Needed:** those two pages, in _Dziennik z łódzkiego getta_ (Warsaw, 2002) or _Tagebuch aus dem Ghetto Litzmannstadt_ (Berlin, 2011). Hanke's page numbers are for the diary under the title _Pamiętnik_, so they may differ in these. Neither was found online.
- **Also unread:** Blustein et al. (2022), _Studies in Applied Economics_ 222, which has the full data; its addresses gave "404".
- **Searched without a rate:** Dobroszycki, Trunk, Rosenfeld, Sierakowiak, and Adelson and Lapides, by search inside the books.
- **Acceptance:** each rate read in the source, with page and quotation, and added by month at a tier, as 5 and 20 are too far apart for a year's average; or the reason for leaving 1944 out. A change to the page gets a sensitivity review.

<a id="r-202"></a>

### R-202 · Cigarettes as money in US prisons after 1977

P3 · Suited to: any · Origin: [R-191](#r-191), kept by the user, 2027-01-02 · No brief · [Report so far](investigations/R-191-company-camp-money/REPORT.md)

- **Question:** what did a pack or a carton pass for in cash between prisoners after 1977, until each prison banned tobacco? The app's pack (`X-USG`) has 1966–68 and 1976–77.
- **Lead:** Lankenau (2001) has a pack "valued at $2" in trade, and $1.25 to $2.25 at the shops of six prisons and jails. The article was read in part. How the $2 was found, and for which prisons and years, isn't checked.
- **Not wanted:** the shop's price alone, or the price of a smuggled carton where tobacco was banned ($200 to $500), which is contraband's and not a currency's.
- **Acceptance:** at least one dated rate between prisoners, read in the source with page and quotation, and added at a tier; or the reason for leaving the years after 1977 out.

<a id="r-211"></a>

### R-211 · Follow Clio Infra's updates while keeping the CC0 copies

P2 · Suited to: Claude Code · Origin: [R-205](#r-205), 2027-01-02 · No brief

**Decided by the user 2027-01-02:** keep the CC0 copies of Clio Infra's files, and plan for keeping up with later updates. The datasets became CC BY-SA 4.0 on 2026-12-14
([licences and baseline](m0-data-sources.md)). About a fifth of the app's price years (3,926 of 20,134) and 6,232 exchange-rate years rest on them.

**What is at risk**

- **The copies can be lost.** They are only in the gitignored `.cache/`. A new machine, or `--refresh`, downloads them again under the new licence.
- **An update would go unseen.** The code asks for fixed file numbers. Dataverse gives a replaced file a new number, so the old one should go on giving the old file (how that software
  works in general; not tested here). The dataset's version number is what shows an update.
- **A new file can't simply be swapped in.** Share-alike could reach the whole history file, and the app ships no share-alike dataset in its rates or prices.

**Plan**

1. **Keep the copies safe.** Commit the three files (730 KB, CC0) with their checksums, and read them from there, never from the network. `--refresh` then leaves them alone, and a clean build needs no download.
2. **Notice an update.** A small command, `pnpm data:updates`, reads each dataset's version, date and licence from DataCite, which is open to scripts, and compares them with the baseline. It changes nothing.
   Run it at each refresh of the historical data (README). It can watch other deposits with a DOI too, such as Allen and Unger's (CC0, version 2.2).
   DataCite doesn't say whether a file changed, only that the version did.
3. **Compare.** When a version is new, read its notes. If files changed, the user downloads the new one, or allows one download (the archive's robots file shuts scripts out). It stays out of the repository.
   List every country and year that differs, and mark those the app uses. Check them against the [error log](SOURCE-ERRATA.md) as well: an update may mend one of its 35 entries.
4. **Take up the changes, by kind:**

   | What changed                        | What to do                                                                                                                            |
   | ----------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------- |
   | Only the licence or the description | Move the baseline. Nothing else                                                                                                       |
   | An error we already correct         | Keep our correction, and mark the log's entry as mended                                                                               |
   | A few figures                       | Find each in the source Clio names, and enter it from there with its page, as corrections are made now                                |
   | Many figures, or new series         | Ask the user: permission for CC0 (request 43 in [OUTREACH.md](OUTREACH.md)), or share-alike data in a file of its own, as CShapes has |

5. **Record it.** Each pass gets a dated line in m0-data-sources.md, with the versions seen.

**Accept when:** steps 1 and 2 are built and tested, a clean build gives the same `history.json` as now, and step 3 has been tried once with the present files (no difference expected).

**Until then** the README has the check by hand. Updates look rare: the deposits date from 2015, and the newest Clio year the app uses is 2007.

<a id="r-210"></a>

### R-210 · Prices of the Makassar mas, and money at Sulu in 1814

P3 · Suited to: Codex or Claude Code · Origin: [R-208](#r-208), 2027-01-02 · No brief

- **Makassar:** `X-IDC` has one rate, Tavernier's guilder, given for 1648 (C) and carried to 1669 (E). Netscher and Van der Chijs (1864, [pp. 186–187](https://archive.org/details/verhandelingenv311864bata))
  have a Spanish real in 1650 and 1½ guilders in 1669; Boxer (1967, [p. 108](https://library.oapen.org/handle/20.500.12657/32172)) has 30 stuivers in 1691; Andaya (1981, [p. 141](https://library.oapen.org/handle/20.500.12657/32242)) has
  104,000 mas for 52,000 rixdollars. Decide which rates to use, and whether the mas should run past 1669, as it was still priced in 1691.
- **Sulu:** Hunt's report of 1814, wanted in the [notes](m0-data-sources.md), is in a facsimile (archive.org `micro_IA40243709_1653`, p. 46 of Moor). By a blurred image, 4 sanampuries still made a kangan, and 450 to 500 Chinese
  brass coins a Spanish dollar. Read it in a clearer copy. It could carry `X-PHK` from 1776 to 1814 and start Chinese cash there.
- **Accept when:** each rate has a page read by eye and a tier, or the reason for leaving it out.

<a id="r-208"></a>

### R-208 · Better evidence for eight weak reasons for a beginning

P3 · Suited to: Claude Code · Origin: [R-203](investigations/R-203-lineage-reasons/REPORT.md#limits), 2027-01-02 · No brief

**Done 2027-01-02 by Claude Code** (commit `R-208: …`), at the user's request. The eight reasons in `beginnings.ts` now rest on sources about each place. What stays unknown is said in the
text: when Sulu's cloth became money, the year of Makassar's first gold coin, and what Kutch used before the kori.

- **Corrected:** Dominica was officially neutral before 1763, not a French colony. `X-IDC` → `X-IDG` is two thirds of a mas to the guilder, not one (Speelman 1669, and the Company's table of 1691).
- **Not settled:** the unit of account of the French settlers on Dominica and St Vincent. Livres are likely, but no source read says so.
- **Left over:** [R-210](#r-210). First years that look late for Dominica (1778), St Vincent (1767) and Pisa (before 1155) went to the session of [R-207](#r-207).

**Question.** What was used before `X-PHK`, `X-IDC`, `X-INB`, `X-DMC`, `X-GDC`, `X-VCC`, `X-NOP` and `X-ITP`, and how the change came.

- **Accept when:** each reason says so from a source about that place, or says what historians hold to be unknown.

<a id="r-206"></a>

### R-206 · Wrong Wikipedia sentences that the app still quotes

P2 · Suited to: Claude Code · Origin: [R-205](#r-205), 2027-01-02 · No brief

**Done 2027-01-02 by Claude Code** (the commit `R-206: …`). All of them showed on a page. Each wrong passage is left out, marked […], by `GARBLED` in `build-details.ts` or by
a shorter quotation in `histories.ts`. No rate or ratio changes.

- **Left out:** `X-NFP` equal to sterling; `TPE` 5.6 escudos and 1959; `ILS` 1 January 1986; `X-SKS` 10 to the mark until October 1940; `X-UZV` 1873;
  `X-XBH` 4.1 and 4.8 grams; `X-VNH` 100 to one in 1951; `BGO` and `BGM` 143.25 and 9.52 leva; `MAD` 16 October 1960. The evidence is in [the log](SOURCE-ERRATA.md#wikipedia).
- **Found on the way, and left out too:** the old shekel's article has the same wrong date (`ILR`, WP-39). Newfoundland's "4s.2d." to the dollar is sterling; in
  the island's own pound it was 5s. (act of 1862; Chalmers 1893, p. 172).
- **Added:** Chalmers on the pound currency, the Slovak central bank on 11.62, and the Bank of Israel on September 1985 for `ILR`.
- **Khiva:** the note of `X-UZV` → `X-SUC` said no source gives a rate. Wikipedia has five tenga to the Soviet rouble, without a source, and the note now says so.

<a id="r-205"></a>

### R-205 · Log of errors found in outside sources

P3 · Suited to: Claude Code · Origin: the user, 2027-01-02 · No brief

**Done 2027-01-02 by Claude Code** (commit `R-205: …`): [SOURCE-ERRATA.md](SOURCE-ERRATA.md), 208 entries, 166 of them clear errors and 42 disagreements or conventions. 134 clear errors were seen in the live source that day.
Two couldn’t be checked live (DATA-6 and DATA-7), and 30 are in print. Nothing has been reported. PROTOCOL.md §8 has the rule for adding to it. What the app still quotes is [R-206](#r-206).

Errors found in the sources the app uses are recorded only in scattered reports, notes and code comments.

- **Wanted:** one log, `docs/research/SOURCE-ERRATA.md`, so that corrections could later be sent to the sources. Each entry quotes the
  source, gives the evidence against it, separates clear errors from disagreements, and says whether it still stands in the live source.
- **Accept when:** the errors recorded so far are in it, grouped by source and rechecked where the source can be reached, and
  PROTOCOL.md and AGENTS.md point to it. Reporting anything to a source stays the user's decision.

<a id="r-204"></a>

### R-204 · Venezuela's prices in December 2017, and Scotland's rent and cloth, 1547–1707

P3 · Suited to: any · Origin: what [R-192](#r-192) left open, 2027-01-02 · No brief

- **Venezuela:** the app's prices for 2014–2017 are Cendas-FVM's family basket, from press reports (C). One report gives December 2017, which is nearly half of
  that year's average. **Needed:** a second report of that month, or the bulletins themselves.
- **Scotland:** the basket for 1547–1707 has food, drink, shoes and candles. Gibson and Smout's book and their database give no prices of rent or cloth.
  **Needed:** a run of either, in Scots money, from a named source.
- **Acceptance:** each figure read in its source, with page or link and quotation, and added with its tier; or the searches made, if nothing is found.

<a id="r-203"></a>

### R-203 · Lineage reasons from history, not from what the catalogue holds

P2 · Suited to: Claude Code · Origin: the user, 2027-01-02, on R-199 · [Report](investigations/R-203-lineage-reasons/REPORT.md)

**Done 2027-01-02 by Claude Code** (commit `R-203: …`). No reason or note rests on the catalogue, and `pnpm data:validate` checks it. Liberia went to
sterling itself, and its British coins were bought in for US dollars in 1942–43. Italian Somaliland's lira is 480 to the pound in 1941, no longer
Italy's official 71.25. Decisions and limits: the [report](investigations/R-203-lineage-reasons/REPORT.md).

R-199 explained many beginnings, endings and regional links by what the catalogue lacks ("the app has no earlier money of…").
The user's rule: a reason is always a fact of history, and where history doesn't settle it, the text says what is and isn't known.

- **Wanted:** a historical reason or a real predecessor for each of them; evidence for the regional successions; what Liberia used after
  its dollar in 1907; and what the lira of Italian Somaliland was exchanged for in 1941.
- **Accept when:** no reason or regional note rests on the catalogue, and `data:validate` checks it.

<a id="r-207"></a>

### R-209 · The dirhams of the taifas of al-Andalus, 1031 to the 1090s

P3 · Suited to: ChatGPT Deep Research or Codex · Origin: [R-207](investigations/R-207-first-last-years/REPORT.md), 2027-01-02

**Question.** After the caliphate of Córdoba ended in 1031, over 20 small states struck silver that sank until it was nearly pure copper (Album 2011, p. 66).
The catalogue goes from Córdoba's dirham (to 1031) to the Almoravid dinar (in Spain from the 1090s). Can one or more of these coinages be valued as a money of its own?

**Accept when:** dated weights and finenesses, or rates against the gold dinar, are given with their pages for at least one taifa (Seville, Toledo or Zaragoza first), with a
recommendation on a new currency; or the search is recorded as a dead end.

### R-207 · First and last years that R-203's reading contradicts

P3 · Suited to: Codex or Claude Code · Origin: [R-203](investigations/R-203-lineage-reasons/REPORT.md), 2027-01-02 · [Report](investigations/R-207-first-last-years/REPORT.md)

**Done 2027-01-02 by Claude Code** (commit `R-207: …`). New first years: Macedon 480 BCE, the kori 1617, Baroda's rupee 1793 and Nepal's mohar 1640.
New last years: Aegina 320 BCE and the Crimean akçe 1783. Kept: the daric and siglos (500 BCE), Córdoba (1031) and the Almoravids (1058).
145 currency-years gain a value and none loses one. The taifas' dirhams are [R-209](#r-209).
Added the same day from R-208's reading: St Vincent's pound from 1767, Dominica's from 1778 and Pisa's lira from 1151, and the kori's rate for 1838–78 (E). 89 more currency-years gain a value.

**Question.** The sources read for R-203 put some first or last years elsewhere than the catalogue does. Check each and propose a change:

- `X-XPD`, `X-XPS`: the daric and siglos began "probably around 515 BC"; the links are dated 500 BCE.
- `X-XMK`: Head puts Macedon's first royal coins at about 480 BCE; the catalogue starts in 498 BCE.
- `X-XGA`: Aegina struck staters again from 404 to about 350 BCE; the catalogue ends in 431 BCE.
- `X-UAC`: the khanate struck akçes until 1783; the catalogue ends in 1774.
- `X-XCO`, `X-XAM`: the Almoravids struck at Seville from about 1096; the catalogue starts them in 1058, in the Maghreb. The taifas' dirhams fill 1031 to the 1090s.
- `X-INB`, `X-INS`, `X-NPM`: Kutch's kori (about 1617), Baroda's rupee (about 1800) and Nepal's mohar are older than the catalogue's first year.

**Accept when:** each has a source with a page, and a year to use or a reason to keep the present one.
