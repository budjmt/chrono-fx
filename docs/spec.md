# ChronoFX specification

The source of truth for scope, behaviour and data rules. Code comments cite it by section (`§6.3`) or requirement ID (`F9`, `U2`, `D6`). Setup and commands are in the [README](../README.md); remaining work is in [TODO.md](../TODO.md).

> **Status:** M0–M4 and M6 implemented. M5 (deep history) is under way. Decisions made are in [§9](#9-decisions); open items in [§10](#10-open-questions).

---

## 1. Goals

| ID | Goal |
|----|------|
| G1 | Convert between any two currencies using reasonably current exchange rates. |
| G2 | Let either side of the conversion be pinned to a specific year, so users can reason about value over time (inflation + historical exchange rates). |
| G3 | Support an exhaustive currency list, including currencies that no longer exist (e.g. DEM, FRF, ITL, Soviet ruble, pre-decimal GBP). Go back as far as the data allows, as early as the 15th century or before, and clearly mark how reliable the data is. |
| G4 | Make that large list easy to navigate, with year-aware filtering, quick search, and an advanced browse/search dialog. |
| G5 | Make every currency recognizable at a glance through an icon plus supporting text. |
| G6 | Work equally well on mobile and desktop. |
| G7 | Work as seamlessly as is reasonable in offline environments. |
| G8 | Be transparent. Every result can be traced step by step, including its data sources and how reliable they are. |

## 2. Non-goals (v1)

- Real-time / intraday rates or trading use cases. Daily granularity is enough for "current". **Yearly** granularity is enough for historical, except for high-inflation periods (see F11).
- Cryptocurrencies, except eight digital assets (BTC, ETH, DOGE, LTC, XRP, SOL, USDC, USDT) in an optional data pack of their own (D8, R-148). No others, no token on another network, no live prices. A map shows where they were allowed and what authorities seized (§4.6, R-176).
- User accounts, saved history synced across devices. Local persistence only.
- Sub-national or private currencies (company scrip, local currencies), unless trivially available.
- Financial-grade accuracy guarantees. Historical figures are estimates based on the most reliable data and are presented as such.

## 3. Glossary

- **Currency**: A monetary unit with an identity (code, name, issuer) and a validity period. Example: `DEM`, 1948–2002. The validity period runs to the last year the currency was legal tender (Deutsche Mark notes were accepted until 28 February 2002, though the euro replaced it in 1999), so it can end after the changeover the lineage records.
- **Unit of account**: A currency that existed for reckoning but had no (or few) physical coins, e.g. the *livre tournois* or the pound sterling before 1489. It is modeled as a currency with `kind: 'account'`.
- **Company or private money**: Money that a company or a society issued, not a state: the Made Beaver of the Hudson's Bay Company and Robert Owen's labour note (`kind: 'private'`; the user, 2027-01-01, R-191), the scrip of US coal companies (`X-UST`), and the truck tickets of British employers (`X-GBT`). `issuedBy` names the issuer. So is a good that people made their own money beside the state's, which has none: the vape capsules of prisoners in England and Wales (`X-GBV`), the mackerel pouches and stamps of US federal prisons (`X-USR`, `X-USP`; the user, 2027-01-01), packs of cigarettes in US prisons (`X-USG`; the user, 2027-01-02), cigarettes in Carandiru prison (`X-BRC`) and tobacco in Portuguese prisons (`X-PTT`; the user, 2027-01-02). One that was also a unit of account, as the Made Beaver was, goes here. It is never taken as a territory's own money.
- **Ghetto or camp money**: What the people held in a ghetto or a camp were made to use in place of money: the receipts of the Łódź ghetto (`X-PLE`, `kind: 'camp'`; R-191, 2027-01-01). `issuedBy` says who issued it and on whose orders. It has no flag, and is never taken as a territory's own money.
- **Denomination system**: How a currency's units subdivide. It may be non-decimal, e.g. pre-1971 GBP: £1 = 20 shillings (s), 1s = 12 pence (d).
- **Lineage**: The graph of currencies that succeed each other in an economy, connected by fixed conversion ratios. Example: `FRF (old franc) → FRF (new franc, 1960, 100:1) → EUR (1999, 6.55957:1)`. It is a graph, not a chain, because currencies can merge (EUR has many predecessors) and split (the ruble after 1991).
- **Redenomination**: A succession event with a fixed legal ratio, such as a currency reform or euro adoption.
- **Pinned period**: The point in time one side of a conversion is anchored to. Normally a year. It can be a year-month for high-inflation periods, or a day where the dollar was quoted daily (F11). If a side has no pin, it means "now".
- **Price index**: A per-economy, per-period deflator (normally CPI, or a reconstructed price series for early periods) used to move value through time.
- **Reliability tier**: A grade attached to every data point and carried through to every result (see §6.3).
- **High-inflation episode**: A curated period for a given economy where annual averages are misleading (see F11).

---

## 4. Functional requirements

### 4.1 Conversion

| ID | Requirement |
|----|-------------|
| F1 | The user picks a **source** currency + amount and a **target** currency. The result is computed once both currencies are selected, and recomputes whenever the amount, a currency, or a pin changes. |
| F2 | Each side has an optional **pin** (year, or month or day where F11 applies). Unpinned means "current". |
| F3 | Amounts can be entered on either side. Editing the target recomputes the source (bidirectional). |
| F4 | A **swap** control exchanges the two sides, including their pins. The typed amount stays in its field, so the conversion runs the other way (100 USD in GBP becomes 100 GBP in USD). |
| F5 | The result shows a short **explanation of the calculation path**, e.g. "100 DEM (1975) → inflated via German CPI 1975→1998 → 1.95583 DEM/EUR → inflated via Eurozone HICP 1999→2026 → USD at today's rate". It is a collapsible disclosure. Each step shows its source and reliability tier. |
| F6 | When a pinned year is outside a currency's validity period, the app either offers to use the lineage successor/predecessor automatically (default) or shows a clear message. |
| F7 | When the data needed for a calculation is missing, interpolated, or low-tier, the result is flagged with a visible **reliability indicator** (the lowest tier used in any step) and a note. |
| F8 | The sources behind the result shown are always visible, by publisher, with the date of current rates and the year of past ones (e.g. "Rates: Frankfurter, 2026-11-27", "Prices: BIS + World Bank"). Sources the result doesn't use aren't named: two pinned years need no current rate. |
| F9 | A **method toggle** offers **"most accurate"** (default), which uses "inflate then convert" and turns to the other method only where that has no result or, rated D, a worse one; **"most supported"**, which uses whichever of the two rests on better-rated data; or a fixed choice of "inflate then convert" or "convert then inflate"; and, where a side is metal money (gold, silver, or coins of them), **"by weight of gold" or "of silver"**: the metal bought then, kept, and sold later (M5); where a side is pinned before 1915, **"in wheat"**: what the money bought in wheat then, at a later price of wheat; and, where a side is pinned before 1915, **"in days of work"**: how many days of unskilled work it paid for then, at a later day's wage (England's wages from Rogers for 1401–1793, Bowley for 1795–1893, the Board of Trade's index for 1894–1913, Bowley's wartime estimates for 1915–1920 and farm workers' minimum wages from Hansard and the Wages Board's reports for 1921–2009; decided 2026-12-14, R-034 and R-083). where a side is pinned before 1915, **"in sheep"**, **"in cattle"** and **"in horses"** (R-166), from the places and years with a price, D at best and only ever chosen. Before 1500, **"in barley"** likewise, with Babylon's barley prices (582–61 BCE). The first two fall back on **British prices**, reached with wheat (§4.2), then wheat, then barley, then metal, when no prices reach back; days of work is only ever chosen. For one currency against itself, with a side pinned, where it has such prices (US dollars; Japan’s silver monme, rice only), **"in bread"**, **"in rice"** and **"in electricity"** (R-149): what the same quantity of that one product cost in one place (§4.2); each only where both years have a complete year of prices, and only ever chosen. Apart from the methods, a switch of its own turns on **"household purchasing power"** (R-063): what buys the same household goods and services in another place, not what a bank would pay (§4.2). It needs a place on each side, filled in only where one place alone uses the money, and is never picked automatically; the usual conversion is shown beside it. Before 1500, the two price methods are offered only where they give a result. Under the first two, the method in use is highlighted with the reason, and when neither has the data the amount goes **through US prices** (§4.2), which is said. Under the result, the range the two methods give and how much they differ. |
| F10 | **Denomination-aware input/output** *(done for £sd, Cypriot piastres, rupees of 16 annas and the ryō's bu and shu; the rest come with their currencies, M5)*: Currencies with non-decimal denomination systems (e.g. £sd, Dutch guilders/stuivers/penningen, livres/sols/deniers) can be entered and displayed in their native sub-units (e.g. `£2 7s 6d`). The explanation shows the sub-unit arithmetic, e.g. "£2 7s 6d = 2 + 7/20 + 6/240 = £2.375". Decimalisation events are also covered (e.g. 1971 UK: 1 new penny = 2.4d). |
| F11 | **High-inflation handling**: When a pin falls inside a curated high-inflation episode, the result is flagged. The user is prompted to (a) use the nearest stable year *before the episode* (not just the previous year, since episodes often span several years) or (b) switch to a month, or to a day in the two episodes with daily rates (Germany 1922–23, Hungary 1945–46). The finer data is one file, loaded on demand and cached for offline use (U8). See §6.4. |

### 4.2 Calculation model

When both sides are pinned to different periods, the order of the steps changes the result. Both orders are supported (F9). The default, "most accurate", keeps to "inflate then convert", the closest to what the amount was worth to the person paying it, and turns to the other only where that has no result, or only an order of magnitude (D) when the other does better. "Most supported" picks the one resting on better-rated data, and "inflate then convert" when they tie, so it can answer a different question from one year to the next. Both are deterministic. It isn't configurable, so a link without a method means the same for everyone.

**The year just ended** (R-183)

A year's average rates and prices come out in the months after it. Until then a side in that year goes by the latest rates and prices, as "now" does, and the result says so. Only for a whole year, the one before the current one, where a figure the conversion needs isn't out.

- Rates, or prices, of a year count as out once at least half the series that have the year before have it too. From then on, a currency or country without a figure has a gap, and no result.
- Household purchasing power goes by the latest factors, until the year has its own.
- Digital assets and one product's price stay without a result, as nothing is filled in for them.
- The slider rates the year by those latest figures, and its caption says they stand in. The browse dialog's coverage lines show only years with figures of their own.
- A conversion between that year and now in one currency gives the same amount back. It is shown with "≈", as an estimate, and has the tier of the index's latest year, which stands for both (below).

**The latest year with prices**

"Now" is the latest year a price index has, if it ends no more than two years ago. An amount of that very year comes to the same amount today, but that rests on the index too, and leaves out what prices did since. So the result takes the index's tier for that year, its step says so, and it is shown with "≈". The same pinned year on both sides, or now on both, is exact.

**"Inflate then convert"**

1. Start with amount `A` in currency `X` at period `P1`. If `X` was not valid in `P1`, resolve it through `X`'s lineage to the currency valid in `P1` (F6).
2. Move `A` through time from `P1` to `P2` using the price index of `X`'s economy. Follow `X`'s lineage across redenominations (applying fixed ratios) to the currency valid in `P2`, called `X'`.
3. Convert `X'` → target currency `Z` at the `P2` exchange rate. If `Z` was not valid in `P2`, resolve through `Z`'s lineage (see "Merge predecessors" below).

This answers "what is this money worth in its own economy at `P2`, expressed in the target currency?" It reflects the source economy's inflation.

**"Convert then inflate"**

1. Convert `X` → `Z` using the exchange rate for `P1`. If `Z` did not exist in `P1`, convert to `Z`'s **lineage predecessor** valid in `P1`, called `Z₀`.
2. Move the amount through time from `P1` to `P2` using the price index of `Z`'s economy, following `Z`'s lineage from `Z₀` to `Z`.

This answers "what was this money worth in the target currency back then, and what is that worth in the target currency at `P2`?" It reflects the target economy's inflation.

**"Through US prices"** (only when both of the above fail, and only under "most accurate" and "most supported")

1. Convert `X` → US dollars at the exchange rate for `P1`.
2. Move the dollars from `P1` to `P2` with the US price index.
3. Convert the dollars → `Z` at the exchange rate for `P2`, resolving `Z` as above.

This needs an exchange rate at both ends and no price index of either side's. It answers "what would this money's worth in dollars buy in the US, expressed in the target currency?", which is neither economy's own inflation, so it is never rated above C. It can't be chosen or put in a link. It isn't used for one currency across time, where another country's prices would say nothing. Measured over every currency in use in a year against every current one, unweighted, it raised the pairs that convert from 56% to 95% for 1925, 61% to 94% for 1938 and 71% to 94% for 1950.

**"Through British prices"** (R-179; only when all of the above fail, a side is pinned before 1915, and only under "most accurate" and "most supported")

1. Convert `X` → pounds at the exchange rate for `P1`.
2. Move the pounds from `P1` to `P2` with England's price index, later the United Kingdom's.
3. Convert the pounds → `Z` at the exchange rate for `P2`.

Where the earlier year is before 1209, when that index begins, wheat carries the amount to it: buy wheat in `P1`, keep it to 1270, and sell it at England's price. That price is the geometric mean of 1260–1280, each year's put into the prices of 1270, as one harvest moves a year's price by a third or more. The same steps run backwards when the target is the older side. In a year with a price of barley and none of wheat (2600–2101, 616–615 and 419–416 BCE), barley is kept instead, and sold at England's price of barley, averaged the same way over the 19 of those years that have one. Between two years with no index to hand over to (both before 1281, one of them before 1209), it gives no result, and wheat is used alone.

The grain is bought, or sold on the way back, at its average price around `P1`, not that year's alone (R-198). The average is the geometric mean of its price in silver in the years within 25 on either side. A year `d` away counts for `1 − d/26`, times 4 at tier A or B, 3 at C, 2 at D and 1 at E. Old prices are few and uneven: with single years, an ounce of silver was worth seven times as much in 1177 as in 1176, and moved by more than 1.3 times from one year to the next 57 times between 2600 BCE and 1214. Averaged, it does so 3 times, each where barley hands over to wheat or back. "In wheat" keeps the year's own price, as does wheat itself when it is what is converted.

Wheat kept until today made old money look several times too small, because wheat is now very cheap beside other goods. For the pound of 1300, 1400 and 1600, which has its own prices, wheat to 2024 gives 23%, 15% and 12% of the inflated value. One good should cover as few years as it can, so the hand-over is at the start of the index, not at the last year that would do. The denarius of 40 CE comes to $21–38 of 2024 for hand-overs from 1270 to 1870, then falls: $17 at 1890, $9 at 1930, $5 at 1990, and $4.59 with none.

It is rated D with wheat, C at best without, as with US prices. Chosen methods ("in wheat", "by weight of metal") are unchanged: they ask what the same wheat or metal is worth later. It can't be chosen or put in a link.

**"In bread", "in rice", "in electricity"** (R-149, R-150; only when chosen)

1. Take the product's average price in `P1` and in `P2`, in the same place and the same money.
2. Multiply `A` by the later price over the earlier one.

This answers "what did the same quantity of this product cost?", not what money was worth in general. The prices are levels, kept in `History.quantities`, apart from exchange rates and price indices. The comparison never goes through an exchange rate, so both sides must be the money the product is priced in: US dollars, at US city average prices (BLS, 1979–2024), silver monme, for Higo rice in Osaka (1701–1867, R-143), pounds, for a four-pound loaf in London (1545–1914, Allen), Qing taels, for second-grade rice in Suzhou (1696–1856, less 12 years without a price, R-051), Korean yang, for unhulled rice at Yŏngam (1745–1891, R-051), or North Korean won, for rice on the markets of three cities (2010–2025, R-021). A year without a full year's price has no result, and nothing is interpolated. An unpinned side takes the last complete year, which the result names, where the prices are still published; the older ones need a year on both sides. Rated C, or D where a London price is from before 1700 or a North Korean one from 2010.

**"In sheep", "in cattle", "in horses"** (R-166; only when chosen)

1. Buy as many head as `A` pays for at the price in `P1`.
2. Sell the same number at the price in `P2`.

As wheat and barley do, this links two moneys through a good, where neither grain nor a rate may reach. Each price keeps to its own place and years: none is interpolated, joined to another or carried forward, as an animal's price differed several times over from one country to the next, and animals have grown much heavier. So it is D at best, an order of magnitude. Where two places have a price in one year, the lesser known is read only for its own money (Delhi's sheep for its tanka, England's for the rest). "Now" is the US average for 1 January 2025. Horses range too far, from a plough beast to a warhorse, so they have no price of today, and link old moneys to each other only.

Money that was itself an animal (the ox of early Greece, Rome and Sasanian Iran, the cow of ancient India, Ireland, Wales, Scotland and Iceland, the Kazakh sheep) is one head of its kind, and Old Saxony's year-old ox half a head, as its law put a grown ox at two, in every year it was used, with a price or without (R-181). That counts animals and doesn't say what one was worth, which differed between societies and from today, so it is E, and the step says so.

What one was worth in silver comes from its own society's prices alone (R-187). Between two of them the years are filled in, as for other moneys, up to 100 years apart; the first or last is carried up to 50 years beyond; both are E. Further out there is no value, only the count of animals.

**Digital assets** (R-148, D8)

No economy's prices are set in a digital asset, so it has no price index, lineage or high-inflation episode. Its price is a price, and a fall in it isn't inflation. The two methods ask two questions:

- **"Keep, then sell"** ("inflate then convert"): the holding stays the same, and is exchanged at its price at `P2`.
- **"Sell, then inflate"** ("convert then inflate"): it is exchanged at its price at `P1`, and the proceeds move from the sale to `P2` with the price index of the economy whose money they are in.

With an asset as the target, they are "Inflate, then buy" and "Buy, then keep". The automatic choices take the first and never turn to the other when a price is missing. "Through US prices", metal, grain, products and days of work don't apply.

- A day's price is its close, the price at 00:00 UTC of the next day (B). A month's or year's is the average of all its daily closes, and says so (C). "Now" is the last close, with its date (B, or D when it is more than 7 days older than the other rates).
- Nothing is carried forward or estimated. A day without a price has no result, nor has a month or year that lacks one of its days.
- USD Coin and Tether go by their own observed prices, never an assumed dollar.
- Two assets are exchanged by their two prices of the same time. Other money goes through the dollar, at a rate of the same day, month or year. A yearly rate never stands in for a day's, so most money other than the dollar has no result for a single day.
- A day or month of the current year is itself, not "now", as it has a price. Consumer prices of that year aren't out, so the proceeds aren't moved within it.
- An asset's page has its Wikipedia article, cited facts (when it began, who issues it, its limit, what backs it, its smallest unit) and its price in short: the first, highest, lowest and last closes, then each year's lowest, average and highest. The average is only for a year with every day's close. The prices load when such a page is opened.

**"Household purchasing power"** (R-063; only when chosen)

1. Take the World Bank's factor for household spending (`PA.NUS.PRVT.PP`, local money per international dollar) for each side's **place** in the same year.
2. Multiply `A` by the target place's factor over the source place's.

This answers "what would buy the same household goods and services there?", an average over a country's household spending. It is not a rate: no exchange rate is used, the international dollar is never shown as money, and the factors are kept in their own file (`household.json`, a pack of its own, loaded with the code that reads it when the option is chosen), apart from `History.fx`.

- **Places, not currencies.** €100 in Germany is €82.47 in Portugal (2021), so this comes before any rule that takes one currency on both sides for the same money. Where several places use a currency (the euro, the dollar, the CFA franc) the user chooses; only a sole user is filled in. Links carry `fromPlace` and `toPlace`.
- **Nothing stands in for a missing factor:** not GDP's PPP, a market rate, a neighbouring year or US prices. The app says why there is none, and the last year with figures where they have ended. An unpinned side is the latest year with factors, which the result names; a place whose figures end before it has no result there. Months and days are refused. It isn't offered with a digital asset on either side, which has no country.
- **Different years:** the places are compared in the *later* of the two years, and the earlier side's amount is carried there by its own place's consumer prices and fixed redenominations (German prices for euros in Germany, not the euro area's), or back from it. The reverse then gives the amount back. This is how the World Bank itself carries its factors from one year to another. Using the earlier year's factors instead differs by 7% in the middle case for 2017 to 2021 and 14% for 2011 to 2021, so such a result is C at best. A place with only a neighbour's price index is refused.
- **Tiers:** B for a year of the International Comparison Program (2011, 2017, 2021) in which the place took part; C for years between and up to ten years away; D for imputed figures, longer extrapolations and years when prices more than doubled. The weaker side's counts.

**Why a range, and not an error that compounds with the years:** the gap between the two methods doesn't grow steadily with time (median ×1.27 for 1913, ×1.61 for 1960 and ×1.19 for 2000, against today's dollar), and much of it is a real change in relative prices, not bad data. So the result shows the range, and the tiers speak for the data.

**Rules**

- Within a lineage, redenominations are exact fixed ratios. They are never market rates.
- A link marked `lastDayOnly` holds only on the day of the changeover (the tax pengő's, R-141). It converts into the successor, and never through it into another currency the successor replaced.
- A link marked `leftEarly` is one where a country left a money that stayed in use elsewhere and later lost value there (the Gulf rupee, which Oman kept to 1970, R-113). Money going on into the successor passes at the ratio on the link's date, with the old money's prices, and the old money is no fixed denomination of the successor afterwards.
- If `P1 == P2`, there is no inflation step, only the FX step for that period. Both methods give the same result.
- Historical FX uses **annual average** rates (monthly within high-inflation episodes).
- When no direct rate exists between two currencies in a period, use a **cross rate via a hub** (USD from the 20th century, GBP in the 19th century, and a bullion bridge before that, see below). The hub used appears in the explanation.
- **Bullion bridge (pre-modern):** Before reliable market FX series exist, rates are derived from each currency's official silver (or gold) content per unit in that period. Where that stands in for an exchange rate (both orders, and "through US prices" or "British prices"), the step is tier C or lower, with a note saying it isn't a traders' rate. Under "by weight of metal", where the metal is what was asked for, it keeps its data's tier (B for the guilder and the pound of 1600). Decided 2026-12-10 (R-031, R-054): once a licensed market series with a known basis exists, the exchange methods use it and "by weight of metal" keeps the metal. Done 2026-12-13 for the guilder (1638–1775, London on Amsterdam in bank money, turned into current guilders by McCusker's agio) and the livre tournois (1663–1715, 1727–1788), from Clio Infra's rates to the pound (`History.market`, C). A conversion into silver or gold itself keeps the metal. Clio's rates were already the only ones for some currencies before 1800 (the Irish pound, the Danish and Cape rixdollars), where every method uses them.
- **Merge predecessors:** When a currency has several predecessors (e.g. EUR from DEM, FRF, ITL…), the app picks one. It uses the predecessor in the source currency's own lineage when there is one, otherwise the link marked `primary`. The user can override this choice in the explanation panel.
- **Split successors:** When a currency that has ended has several successors (the peseta went on to the euro, after Equatorial Guinea's ekwele split from it in 1975), conversions forward follow the link marked `primarySuccessor`. The two flags are separate, so a link can be the main line one way only: ESP → EUR is the peseta's main successor, while the euro's main predecessor is the ECU. The data check fails for an ended currency with several successors and none marked. Links from a currency still in use (sterling's to the Ceylon rupee) mark where another began; conversions don't follow them, and the currency's card doesn't list them as successors.
  - **EUR:** The primary predecessor is the basket-unit series: **ECU** (`XEU`, 1979–1998, converted 1:1 to EUR) and before that the **EUA** (European Unit of Account, 1975–1978, 1:1 with the ECU at its introduction). The price index is Eurostat's euro-area HICP from 1996 (tier A), BIS euro-area back data for 1990–1995 (tier B), and before that a synthetic index: the national CPIs of the 11 founding members, weighted by GDP (tier C). Before the basket units existed, there is no default for EUR, and the user must pick a national predecessor (e.g. DEM).
- Price index gaps of 5 years or fewer are log-linearly interpolated (a constant inflation rate across the gap) and flagged (F7). Larger gaps make the calculation unavailable for that path, and the app says which data is missing.
- Every step records `{ operation, inputs, output, source, tier }`. The explanation (F5) and the reliability indicator (F7) are derived from these records.

### 4.3 Currency selection

| ID | Requirement |
|----|-------------|
| S1 | Each side has a compact **quick picker**, a combobox with type-ahead search by code, name, country, or symbol (e.g. typing `mark`, `DEM`, `Germany`, or `₰` all find DEM). Any of a currency's symbols finds it, old or new, however it is typed (see "Set by hand", M3). |
| S2 | The quick picker shows **favorites/recents** first, then the rest grouped (Current / Historical, or by region). |
| S3 | When a side has a pinned year, its list is **filtered to currencies valid in that year**. A toggle lets users show all. |
| S4 | A top-level **advanced search dialog** shows a responsive **card grid**. It includes filters for region, status (current/historical), era/year range, type (national, monetary union, colonial, unit of account, etc.), and minimum reliability tier. It has sort options (name, code, start year). |
| S5 | Each card shows the icon, name, code, symbol, issuer/country, validity years, successor/predecessor if any, and the data coverage range with its reliability. Selecting a card assigns it to the active side. |
| S6 | Pickers are fully keyboard-accessible and screen-reader friendly (ARIA combobox/listbox/dialog patterns). |

### 4.4 Currency iconography

| ID | Requirement |
|----|-------------|
| I1 | Every currency shows a **generated glyph badge** (currency symbol or code on a colored disc). When a **primary icon** exists, it leads, with the badge tucked into its corner. The primary icon is, in order: the issuer's current flag (while the currency is current, or for the issuer's last currency when it has no current one of its own); the issuer's flag of the time, when no other currency shows the same flag; a banknote; a coin; for a unit that was never a coin or a note (a shekel, a commodity), a picture of the object; for a digital asset, its logo. If there is none, the badge appears alone. A badge is one flat colour, for old currencies as for current ones: the same as on the map and in the lineage (the user, 2026-12-26). It comes from the currency's code, or from its line of descent; many currencies of the Americas have one set by hand instead, so that they stand out from what was in use beside them (the user, 2026-12-29), and so have a few others, listed with their reasons under "Set by hand" (M3). The details view has a gallery of every picture of the currency. |
| I2 | Icons always appear alongside text (code + name). Color or images are never the only identifier. |
| I3 | Icons are small (SVG preferred, otherwise optimized WebP), lazily loaded in large lists, and have alt text. |
| I4 | All imagery has a recorded source and license (see §6.3). |

### 4.5 General UX

| ID | Requirement |
|----|-------------|
| U1 | Mobile-first responsive layout. On narrow screens the sides stack vertically. On wide screens they sit side by side. |
| U2 | Year pin control: a toggle plus year input/slider, bounded by the data available for that currency. The slider track is **shaded by reliability tier** so users can see where the data gets thin before they pick a year. Each side's track is shaded by its own data alone (its years converted against the other currency today or, if it has ended, in its last year with data), so moving one slider never reshades the other, and a conversion between two pinned years is rated at least as well as the weaker side. Changing a currency moves a pinned year it has no data for to the nearest covered one (a year from a link is kept). High-inflation episodes are marked on the track. |
| U3 | Number formatting follows the user's locale (`Intl.NumberFormat`). Currency-specific decimals apply (e.g. JPY has 0). It can be optionally customized in settings (U9). |
| U4 | A **Copy link** button puts the current state in the URL (`?from=DEM&fromYear=1975&amount=50&to=USD&method=itc`) and copies it, so conversions are shareable and bookmarkable. The URL doesn't change as you edit. Each copied link is a history entry, so the browser's back and forward move between them. |
| U5 | Favorites, recents, and last-used conversion persist in `localStorage`. |
| U6 | Light and dark themes follow the system preference. There is also an unobtrusive in-UI toggle, with the choice persisted. |
| U7 | Works offline after the first load, using cached data (PWA). Stale data is labeled as such, e.g. "Rates from 2026-11-20 (offline)". A new build that has arrived says so on the page, with a button to change to it (the user, 2026-12-26): otherwise it was used only from the second visit on. |
| U8 | **Offline data packs:** Data that loads on demand (deep-history tables, high-inflation detail series, bespoke icons) is cached once fetched. Settings offer "Download everything for offline use" with the size shown first. |
| U9 | **Settings panel**: number format override, amount style (currency-specific or standard), amounts from a million and below 0.0001 (named by default: 1.235 M, 123 Qi; or in digits: 1,234,567.89, 1.23E20), whether results show currency codes, theme, offline data packs (U8), and minimum reliability tier shown in lists. Settings persist in `localStorage`. |

### 4.6 Map

A map of where each currency was used, and when (R-166). It opens from the tools at the top of the page and from a
currency's details.

| ID | Requirement |
|----|-------------|
| W1 | **Two views.** *One currency*: its area in the chosen year, in its own colour (I1's badge colour), the rest of the world grey. *All currencies*: every area in the colour of its currency that year, units of account aside, as nobody paid in them. Two stay, as people did pay in them (`ALSO_PAID_IN`; the user, 2026-12-28): Virginia's tobacco and the West Indian dollar. Company and private money is shown with the rest. Before coins, or without them, silver by weight, barley, rice and silk are shown where they were the money (`ALSO`; the user, 2026-12-26). A unit of account can still be chosen, and the map then says that it was used for reckoning. One shared by several countries is shown over them all, with what the area stands for and its source (the user, 2026-12-25): the ECU and the European unit of account where the currencies in their baskets were used, the transferable rouble over the members of Comecon's bank (`MEMBERS`). The SDR is shown over the IMF's members in its scheme, from the year each came in (`map-sdr.ts`; the user, 2026-12-25). A year slider spans the years the view has; a second one has the thirty years on either side of the year chosen, for a finger to pick one (the user, 2026-12-25). The step buttons repeat while held. |
| W2 | **What is coloured.** Solid: the state of the time, by its borders on 1 July of that year. Dotted: the borders of that year aren't known, and the currency was used somewhere within those shown: the state's own of the nearest year, or else today's. Occupation money is dotted where the area it was used in isn't mapped. What is dotted has dots on a paler ground, in the colours of its currencies by turns; where a currency was used all over the larger area around it, that currency's colour is the ground, as the US dollar's for Texas in 1846, in whatever part of it lies there, as old Babylonia's borders in the Seleucid Empire; the dots are then lighter or darker than it. Today's borders, dotted under the states of the time, go over them where their money would be seen nowhere else: Ireland's pound under England's (`within.ts`; the user, 2026-12-27). An area that lies over other money, by more than borders of two sources cross each other, has a thin line round it on a light band, whether or not the year's borders are shown: today's Sichuan was lost among the Tibetans' dots in 1118 (the user, 2026-12-29). The dots are large enough not to shimmer as the map moves: lines looked too much like the bands below (the user, 2026-12-26). Land without colour is of two kinds, a state whose money the app doesn't have, greyer, and none that the source has. A state known to have had no coins, or none in general use, says so when it is pointed at, with how people paid and the source (`STATE_NOTES`; R-166); it is coloured like any other without colour, and a state without such a note is one the app says nothing about. Several currencies have broad bands of full colour in every year, three at most (the user, 2026-12-26), with a light edge between, set apart in lightness where two are nearly alike. A number after a name, “(2)”, counts the currencies there. An unknown area and a disputed one never look alike (the user, 2026-12-26): a contested place whose currencies were each used in a part of it (`DIVIDED`) has the bands and isn't dotted, and a disputed border is the dashed outline of W3. The map says which, in words. It shows the territory in which a currency was used, not whose land it is, nor how widely it circulated. |
| W3 | **Borders.** Two layers, each switched on its own: the borders of the year, and today's (dashed). No state reaches over a country or island that its own outline doesn't touch: Dominica, which CShapes leaves out, was drawn half as Guadeloupe and half as Martinique. Areas that Natural Earth lists as disputed (2022) have, in the years of the dispute only (`DISPUTES`; the user, 2026-12-26), and not before the states in it were on the map (the user, 2026-12-27), a dashed outline of their own on a light band, or a ring where they are too small, also switched; pointed at, each gives its name, when the dispute began and ended, to the day or month where that is known (`DATES`; the user, 2026-12-27), and who administers and claims it, by that source (`map-contested.ts`; the user, 2026-12-25); Israel as a whole, Hans Island, leases and zones inside a country are left out. The Arctic has its sea ice, of a typical September of the decade from the 1850s on (`map-ice.ts`); before them it isn't known, and that of the 1850s is shown paler, which the map says (the user, 2026-12-26). Water is blue enough to tell a lake from land without colour. Lakes of more than 2,500 km² are water in every year, but for reservoirs and the Aral Sea: the border down the middle of the Great Lakes made no sense without them. The coast is today's in every year (the user, 2026-12-25): each source has one of its own, and Britain changed shape between 1885 and 1886. The map's notes say so, and that some coasts were different in early years (the user, 2026-12-28), above all in southern Iraq, named so rather than by the Gulf, whose own name is disputed: the sea reached furthest inland there "at about 6000 B.P.", "about 400 km inland from the present shoreline" ([Cooke 1985](https://www.osti.gov/biblio/6614268), abstract). |
| W3a | **Two sliders for the year:** all of the map's years, with a notch for each thousand, and the sixty around the year shown, with one for each ten (the user, 2026-12-27). |
| W4 | **Projections:** Equal Earth (the default: areas compare fairly), globe, Natural Earth, Robinson, Winkel Tripel, Mollweide, Gall–Peters, plate carrée and Mercator (more of them for the user, 2026-12-26). Remembered (U5). |
| W5 | **Names follow the year.** A state or town has the name it had then: Persia before 1935, Leningrad 1924–1991. A dotted area has its name of today, and says so: “Mexico (today)”; one in the borders of another year says which: “Ptolemaic Kingdom (borders of 28 BCE)”. Pointing at an area, or tapping it, lists the names and currencies there that year: a disputed area first, then the state of the year, and today's country standing in for an older area last. The first is outlined. |
| W6 | **Zoom and pan** by wheel, pinch, drag, double click, buttons, and the keyboard (arrows, `+`, `-`, `0`); the globe turns. A double click or tap glides, unless the device asks for less motion, and so does Ctrl with the wheel, by about a third at each notch (the user, 2026-12-28). Moving it keeps up with the screen (16 ms a frame): what is drawn is kept in tiles, laid on a sphere by WebGL for the globe, and new ones are drawn a few milliseconds at a time (the user, 2026-12-26). It is drawn with the screen's own pixels, a whole number of them: stretched by a part of one, all of it was blurred. The mouse pointer over it is a finger over anything that a click selects, and an arrow elsewhere, with no hand that opens and closes while the map is dragged (the user, 2026-12-28 and 2026-12-29). It stays sharp meanwhile: while it is zoomed the whole screen is drawn again and again, ahead of the zoom, and never left stretched until it rests. One picture has all of the screen, and wider ones are kept for zooming out, so that its edges are as sharp as its middle. The whole world, coarser, is drawn as soon as what is on the screen is, so that no pan or zoom comes to a gap, and then what lies up to three tiles around the screen, as far as there is memory for it (the user, 2026-12-28). One picture of the whole map comes before its tiles, for a zoom out soon after a new year; of the globe, the side that is seen comes first. A picture of the globe shows nothing past its own edge: its last pixels were drawn out into stripes there, seen when it was zoomed out quickly (the user, 2026-12-28). Borders keep their shape, and stripes, dots and dashes their place on the land, while the map moves; on the globe they turn with it. Stripes and dots are not in the pictures kept: WebGL draws them in every frame at the map's exact scale, so that they never jump, flicker or drop to one colour (the user, 2026-12-27); without WebGL they are drawn in the pictures. The same goes for every line: coasts, borders, disputed borders, the grid and the chosen area's edge are drawn in every frame at their own width, so none blurs while the map is zoomed (`lines.ts`; the user, 2026-12-27). Closed and opened again, the map is as it was left (the user, 2026-12-26), until the page is loaded anew. The globe follows the finger as far at a pole as at the equator, and over it, with north up again farther away (`turn.ts`). A place too small to see is a dot, which a fingertip can hit. A page that was magnified goes back to its own size as the map opens, or part of the map would be out of reach. A currency's area can be brought into view. Dots keep about the same size at every scale: as they move apart, new ones grow between them (the user, 2026-12-27). Bands are all as wide as each other, and 15 pixels wherever the map rests, or within a notch of the wheel of that. While it is zoomed they lie on the land and grow with it: standing still on the screen, they seemed to slide, as all else moved (the user, 2026-12-31). Once the zoom is over, new ones of the usual width come through the old in a quarter of a second, in place, so nothing moves (`layAt`). It is over half a second after its last step, or after the last finger of a pinch is lifted: at 160 ms, a pause between two turns of the wheel set that off again and again (the user, 2027-01-01). Within a zoom it is done only each time the map is eight times closer, or 4.6 times farther. When new ones grew among the old there were stripes of two sizes, and splitting all of them made them suddenly thinner (the user, 2026-12-29). Areas that touch and have the same money are filled with one pattern, as if they were one (`joined.ts`; the user, 2026-12-29); each keeps its name and its borders, and is selected by itself. Each drawing of a zoom fades into the next in at most 120 ms, so that borders don't flash; the dots of small places and their rings are drawn anew in every frame, at their own size. The area chosen has a yellow edge with a thin dark line on either side of it, and none around its lakes. The edge lies outside the area, so that all of it is seen in its true shape, and other borders are drawn over the edge (the user, 2026-12-28). Its inner dark line stands for the area's own border and coast, which are pale in the dark theme and looked like a ragged gap. With WebGL, the edge is placed in every frame by its distance from the area's colour as the screen shows it (`rim.ts`), not along the border lines, which are of another level of detail for a while of each zoom: it broke up along coasts. It is as wide round every area, whatever the area's size, but for one under 14 pixels across. Round an island of less than three pixels it is narrower, down to none at three quarters of one, so that it grows with the island (the user, 2026-12-29); until it was eight, those north of Luzon were hardly seen to be chosen (the user, 2027-01-01). A second tap within 40 pixels of the first counts as a double tap. The browser’s Back closes the map; a currency’s details opened from it lie over it, and closing them, or Back, returns to it as it was. |
| W7 | **Not by colour or pointer alone (N2):** the same places, years and names are listed as text beside the map, and that list needs no map. A place tapped on the map has the list to itself: its currencies in that year, each with a button to its details, until all are asked for (the user, 2026-12-26). The key under the map is the same in every year, or the map would change size as the year does; the sources and longer notes open over the map. On a tablet the map has most of the screen (the user, 2026-12-26). So it has on a wide monitor: the dialog is as wide as the window (the user, 2026-12-28). The map's settings and the list are in a sidebar that has the whole of its side, with the legend only under the map, and which a tab on its edge slides away to give the map its width too, at once where the device asks for less motion; whether it is open is remembered (`mapSidebar`; the user, 2027-01-01). On a phone they stay under the map, where there is no side to fold. |
| W8 | **Drawn within a second of the click** (N1, U8; the user, 2026-12-25). Neither the drawing code nor the borders are part of the first page. They are read once the conversion on screen is complete and the page has nothing else to do, or as soon as the map's button is pointed at: at least 420 KB, and the border file of the amount's year. Not ahead for a browser set to save data. The first outlines are traced then too, so that opening the map only has to place them. Borders come in files by era, an optional offline pack. What a browser would work out from them before it can draw is worked out by the build: the level of detail at which each point is first drawn, and the area, middle and box of each of today's shapes. The list beside the map is filled after the first drawing, a few rows at a time. The single-file build has the map too (the user, 2026-12-25), its files packed inside as all its data are (`scripts/build/in-file.ts`), each unpacked when it is needed. |
| W9 | **A timeline beside the map** (the user, 2026-12-25). A row for each country and territory of today, and for each area the map names apart (Crimea, the Golan Heights), under its continent as the UN groups them; a bar for each currency used there, in the currency's colour, on one axis of years. Bars that overlap were in use together. A solid bar: used all over the place, or nearly; a dotted one: in a part of it, or somewhere within it. The map's year is marked across all rows, and each row lists what was in use that year. Rows can be searched by place, and kept to those with several currencies at once in the year. With one currency chosen, only the places that used it are shown, with the others they used. Each row opens to the same in words, and leads to the map. |
| W10 | **A list of one year** (the user, 2026-12-25). The timeline's places without the bars: under each continent, every place with the names of the money used there in the map's year, what was used all over it first. “In part” means what a dotted bar does. Places with no money in the app's data that year are named at the end of their continent. It can be searched by place or currency, and kept to places with several currencies at once. With one currency chosen, only the places that used it that year are shown. A place leads to the map. |

**Where the areas come from.** `pnpm data:map` works them out, so the app only looks them up:

1. *Which territories, and when:* CLDR's dates for each country and currency, with the catalogue's own corrections (`EXTRA_PERIODS`, `VALIDITY_FIXES`). A currency outside CLDR has its issuers for its whole life.
2. *From 2012:* today's borders. No state recognised by the UN has been formed since South Sudan (July 2011).
   Natural Earth's file that follows ISO 3166 leaves out most disputed land. Each area is given to the country that administers it by Natural Earth's notes (`ADMINISTERED`), and keeps a dotted outline. Crimea and the Golan Heights are named apart, under the money used there: the hryvnia to 2013 and the rouble from 2014, and Israel's money from 1967. So are the parts of Donetsk and Luhansk held since 2014: the hryvnia and the rouble from 2015, the rouble alone from 2023. The four regions of Ukraine that Russia has held in part since 2022 have bands of both. The same rule, the money used and not whose land it is, holds for the northern part of Cyprus (the pound and the lira 1974–1983, then the lira), Abkhazia and South Ossetia (the rouble; Georgia’s money too in South Ossetia to 2010), Kosovo (the mark, then the euro, with the dinar in a part of it), Tibet (its own money to 1959) and Western Sahara (the peseta to 1976, then the dirham and the Algerian dinar). Land that no country administers alone is drawn as land without colour, never as sea.
3. *1886–2011:* CShapes 2.0, by a table from the catalogue's country codes to its states. Where a treaty had moved a border before the source does, its later shape is used from then (`REDRAWN`): Mauritania and the Spanish Sahara from 1905 (the user, 2026-12-26).
   A part of a union isn't drawn over it (the Soviet republics before 1992). Palestine, Western Sahara and East Timor (1977–2001) are drawn over the states CShapes counts them to, as the catalogue lists them apart.
4. *Before 1886:* Cliopatria, for the states named one by one in `scripts/data/map-states.ts`. A colony's money never takes the whole empire's area. Where states of the same years are drawn out to today's shore, no two get the same land: New Sweden and Maryland did (the user, 2026-12-27). In a year for which Cliopatria has none of a currency's states, the nearest year's borders of one stand in, dotted (the user, 2026-12-25); `BORDERS_OF` names a state for a province that had none of its own, as the Ptolemaic Kingdom for Roman Egypt.
   What falls up to 0.4° short of today's shore, by the source's rougher coast, is made to reach over it (`map-coast.ts`), and nothing is drawn beyond it. It doesn't reach over a landmass of which the state holds only a speck, and land that a source gives to a state that had none there is left out (`NOT_THERE`): Denmark in Ireland from 1395 to 1546 (the user, 2026-12-27). A coast is an edge that only one of today's areas has, so none may run inland: Morocco's border with Western Sahara did, in every year (`map-edges.ts`; the user, 2026-12-27). A border along a lake's shore is put in its water, and what a state had beyond it goes to the state whose shore it is, as Malawi's slivers of Tanzania's did (the user, 2026-12-28).
   The thirteen colonies that became the United States are solid, each by its counties of the year (`map-colonies.ts`; the user, 2026-12-26), without the land a charter gave it beyond them or a change of less than a tenth. The empire's own borders, and from 1776 the union's, are cut to theirs. Their pounds were first shown by today's states, dotted, as though it weren't known where they were used.
5. *Otherwise:* today's borders of the country, or of the part of it the currency was named for (Nova Scotia for its pound, Tuscany for its fiorino, Hamburg for its mark: a town by the province that has it), dotted; solid for an island, whose borders haven't changed (`UNCHANGED`).

**The timeline's rows** (`places.json`, by `scripts/data/map-places.ts`) come from the same areas, by today's borders. About 60 points spread over each place are tried against each state of the past. A currency was used *all over* a place if its state held nine tenths of the points; *in part* if it held a tenth of them, or if a quarter of the state lay there (Pisa in Italy). A currency's states count together. Less than that is left out, as old borders are no more exact. Where a place has an area of its own in a year, that is used, not the larger state's around it. So the denarius is in France's row, and the Soviet rouble in Latvia's.

**Digital assets have a map of their own** (R-176, the user, 2027-01-01), opened from an asset's details. No country issues them, so it asks two other questions, by year and for each of the eight: was it allowed, and what did authorities seize, sell or return? Its data is loaded when it is opened.

- **Eight statuses, never told apart by colour alone:** _Banned, even to hold_ (dark red, cross-hatched), _Banned to use or trade_ (red, diagonal lines), _Restricted_ (amber, level lines), _Unclear_ (violet, upright lines), _Legal tender_ (dark blue), _Legal_ (light blue), _No ban found_ (stone) and _Not known_ (the paper's colour). Nothing is filled in: a year or country without a source is _not known_, and _no ban found_ isn't _legal_.
- **Which rule is shown:** the one in force on 1 July. A rule about the asset itself comes first, then the country's own, then its union's. A rule that names only Bitcoin is shown for Bitcoin alone. A change later in the year is given in words.
- **Places in dispute** show the rules of whoever administers them, assumed to be enforced there, with a dashed outline and a note of the claims. A region held in part shows both rules, in bands where they differ, and before that its country's. A place that administers itself shows its own rule, or _not known_.
- **Seizures** are groups of upright symbols that overlap, one shape and colour for each kind of event: a padlock (seized), a courthouse (made state property), a pile of coins (held), an auction paddle (sold; dashed and without its tick if only ordered), an arrow turning back (returned) and a flag (named by a regulator). All whole symbols are of one size, and each stands for a set number of coins: 10,000 BTC, 25 million XRP. A shorter one is a part of that, to the nearest quarter, and the key shows the four heights (the user, 2027-01-01). Nothing is paler for being less.
- **The list beside the map** says all of it in words, with each rule's sentence, date, tier and source. A screen reader or keyboard needs only the list.
- **Data:** `pnpm data:asset-map` reads R-176's own tables, the one copy of them. The file has the facts, our sentences and the links. The sources' own words stay in the tables.

---

## 5. Architecture

### 5.1 Stack

| Concern | Choice | Notes |
|---------|--------|-------|
| Language | TypeScript (strict) | Shared types between the data pipeline and the app. |
| Framework | **SvelteKit** (Svelte 5, runes) | `adapter-static`. The app can be fully static. |
| Build | Vite | |
| Offline | SvelteKit's own service worker (`src/service-worker`) | Stores each build's pages, scripts and icons whole, and data packs once fetched, checked against the digest their build recorded. No Workbox: the two rules it would not give (never mix builds; renew kept data on update) are most of the code. |
| Styling | Scoped Svelte styles + CSS custom properties for design tokens | No heavy UI kit. Small in-house component library. |
| Unit tests | Vitest | The conversion engine needs heavy coverage. |
| Component tests | Vitest + @testing-library/svelte | |
| E2E | Playwright | Mobile and desktop viewports in Chromium, plus an offline scenario. What depends on how a browser draws (slider patterns, drawn signs, flyouts: `e2e/rendering.test.ts`) also runs in Firefox. |
| Lint/format | ESLint + Prettier + svelte-check | Enforced in CI. |
| Maps | D3 on a canvas, borders as TopoJSON | §4.6, D17. Loaded when a map is opened. |
| Package manager | pnpm | |

### 5.2 Module layout (as built through M2, with planned modules marked)

```
src/
  lib/
    domain/              # Pure TS, no Svelte imports
      types.ts           # Currency, LineageLink, PriceIndex, FxSeries, Period, Step, ConversionRequest/Result
      period.ts          # All date handling: ISO date parsing, periods, year bounds, Temporal-based day arithmetic and display
      lineage.ts         # Lineage graph: resolve currency valid at P, fixed-ratio hops, merge predecessor choice
      denominations.ts   # (planned) Non-decimal sub-unit parsing/formatting/arithmetic (F10)
      inflation.ts       # Index lookups, interpolation, tier propagation
      fx.ts              # Rate lookup (current + historical), hub cross rates, bullion bridge
      convert.ts         # The §4.2 methods; returns result + Step[]
      household.ts       # Household purchasing power between two places (§4.2)
      reliability.ts     # Tier definitions, min-tier aggregation
      history.ts, coverage.ts  # Series lookups; per-year coverage for the slider
    data/
      loader.ts          # Fetch datasets
      in-file.ts         # Read them from the page itself, in the single-file build (scripts/build/in-file.ts)
      packs.ts           # The data that loads on demand: the one list of packs (U8)
      rates/             # Live current rates: providers, merge, fallback chain (§6.5)
      catalog.ts         # Currency catalog queries: search (folded, aliases), filter by year
      browse.ts          # Advanced search filters and sorting (S4)
      source-context.ts  # What each source is used for, for the Sources panel
    format/              # Locale-aware numbers and money, citations, failure and summary text
    offline/             # What is kept offline, updates, and the download in Settings (U7, U8)
    stores/
      converter-past.ts    # Its months, days and yearly ratings, loaded with the history
      converter.svelte.ts  # Selection, pins, method, amounts, URL (canonical amounts)
      session.svelte.ts    # Page orchestration: link problems, history/summary loading, live rates
      prefs.svelte.ts      # Favorites, recents, last conversion, settings (localStorage, guarded)
    components/
      primitives/        # Dialog, CurrencyIcon (sprite art + badge), GlyphBadge, TierBadge
      CurrencyPicker/    # Quick picker (S1–S3)
      CurrencyBrowser/   # Advanced search dialog + currency cards (S4–S5)
      ConversionSide/    # One side: picker + amount + pin
      YearPin/           # Tier-shaded slider + episode markers (U2)
      Explanation/       # F5 calculation path + method toggle (F9)
      Settings/          # Settings dialog (U3, U6, U9)
      CurrencyMap/       # The map (§4.6): dialog, canvas, list of places
  routes/
    +page.svelte         # Main converter (rendering only; logic lives in stores/ and format/)
    about/sources/       # Attributions + data methodology (§6.3), made from the data at build time
    catalog/             # The catalog in two parts: the page's, and the pictures, loaded after (N1)
  service-worker/        # Offline use (U7, U8)
scripts/
  data/                  # Build-time pipeline: fetch, normalize, emit JSON
    curation.ts          # Hand-curated corrections from the data audit, each with its reason
    build-summary.ts     # Per-currency coverage (by running the app's conversions) and lineage
    build-details.ts     # Wikipedia lead sections per currency (CC BY-SA, credited)
    icons.ts             # Chooses each currency's icon and renders the sprite (src/lib/assets/icons.webp)
    sources/wikimedia.ts # Wikidata, Wikipedia and Commons (cached in .cache/catalog)
    build-map.ts         # Areas and borders for the map (§4.6), by the rules in map-states.ts
    map-detail.ts        # Which points of a border each level of detail draws
    validate.ts          # Invariants over the committed data (also run as a Vitest test)
    write.ts             # Idempotent writer: content-hash versions, data manifest
  rates/                 # Build-time fallback rate snapshot (§6.5)
static/
  data/
    index.json           # Manifest: each data file's version (content hash) and size
    core/                # Catalog; history (lineage, FX, CPI), summary and details, loaded on demand
    packs/               # (planned, M5) Per-era / per-region deep history
    map/                 # Where currencies were used, and borders by era (§4.6)
    rates/latest.json    # Build-time fallback snapshot
src/lib/assets/icons.webp  # Icon sprite: flags (flag-icons, MIT), era flags and coins/notes (Commons)
src/lib/assets/first-icons.webp  # The most common currencies' icons, cut from it, for the first page (N1)
```

Principle: everything in `lib/domain` is pure and framework-free, so it can be unit-tested exhaustively and reused (e.g. later in a CLI or API).

### 5.3 Architecture and data flow

There are no servers, no scheduled jobs, no secrets, and no paid services. Everything runs either at build time (on a developer machine, or in CI on a PR) or in the visitor's browser.

```mermaid
flowchart LR
  subgraph BUILD["Build time · developer machine or PR CI (free)"]
    direction TB
    SRC["Open datasets<br/>CLDR · World Bank · BIS · Eurostat<br/>Wikidata seed"]
    CUR["Hand-curated<br/>lineage + ratios · overrides<br/>euro fixed rates"]
    PIPE["scripts/data<br/>normalize · validate · tier"]
    RATES["scripts/rates<br/>fallback rate snapshot"]
    DATA[("static/data<br/>core/ · packs/ · rates/latest.json")]
    VITE["vite build"]
    OUT[["build/<br/>static site"]]
    ONE[["build-file/index.html<br/>single file, opens from disk"]]
    SRC --> PIPE
    CUR --> PIPE
    PIPE --> DATA
    RATES --> DATA
    DATA --> VITE
    VITE --> OUT
    VITE -.->|"pnpm build:file"| ONE
  end

  HOST[("Static host<br/>(GitHub Pages)")]
  OUT -->|"manual upload"| HOST

  subgraph BROWSER["Visitor's browser"]
    direction TB
    APP["SvelteKit app<br/>prerendered HTML + JS"]
    SW["Service worker cache"]
    APP <--> SW
  end

  HOST -->|"HTML, JS, core data, packs"| APP

  subgraph LIVE["Free public rate APIs (CORS *)"]
    direction TB
    FK["Frankfurter<br/>api.frankfurter.dev · tier A"]
    FZ["fawazahmed0<br/>jsDelivr → pages.dev mirror · tier B"]
  end

  APP -->|"1 · live current rates"| FK
  APP -.->|"2 · if 1 fails"| FZ
  APP -.->|"3 · if both fail: snapshot<br/>bundled at build (with notice)"| DATA
```

- **Build time:** `scripts/data` pulls the source datasets (§6.2), normalizes them into the app's schema, validates them (schema + invariants such as "lineage ratios exist", "every currency has an icon", and "every data point has a tier and source"), and writes versioned JSON. Output is split into **core** (precached) and **packs** (lazy). `scripts/rates` refreshes the fallback rate snapshot whenever the site is built.
- **Runtime:** The prerendered page already contains core data and the build-time rate snapshot, so it renders immediately. The app then fetches live rates directly from Frankfurter, falling back to fawazahmed0 and then to the bundled snapshot (§6.5). Packs load when a pin or browse filter needs them, and are then cached (U8).
- **Freshness:** Historical data changes rarely and ships with each deploy. Current rates are always live, so redeploying is never needed just to keep rates fresh.

---

## 6. Data

### 6.1 Data model (sketch)

```ts
type CurrencyId = string;     // ISO 4217 where available, else namespaced e.g. "X-XLT"
type Year = number;           // may be < 1500; negative for BCE if ever needed
type Period = { year: Year; month?: 1|2|3|4|5|6|7|8|9|10|11|12 };
type Tier = 'A' | 'B' | 'C' | 'D';   // see §6.3

interface Currency {
  id: CurrencyId;
  iso?: string;               // "DEM"
  isoNumeric?: string;
  name: string;               // "Deutsche Mark"
  aliases: string[];          // search terms
  symbol?: string;            // "DM"
  notation?: Notation;        // how its home writes amounts (side, space, decimal sign)
  drawn?: string;             // set when the app's font draws `symbol` as a sign Unicode lacks
  minorUnits: number;         // decimals for modern decimal display
  denominations?: Denomination[]; // non-decimal systems (F10)
  issuers: string[];          // ISO 3166 (incl. historical codes like "DD", "SU") or the app's polities ("X-ROM")
  region: Region;
  validFrom: Year;
  validTo?: Year;             // undefined = current
  kind: 'national' | 'union' | 'colonial' | 'private' | 'account' | 'other' | 'digital';
  economy?: EconomyId;        // which price index applies, where it has one
  icon?: CurrencyIcon;        // primary icon (I1): sprite cell, kind, placeholder colour, alt, credit
  wiki?: string;              // English Wikipedia article, for the detail view
}

interface Denomination {      // ordered largest → smallest
  name: string;               // "shilling"
  symbol?: string;            // "s"
  perParent: number;          // 20 shillings per pound
}

interface LineageLink {       // predecessor -> successor
  from: CurrencyId;
  to: CurrencyId;
  date: string;               // ISO date or partial date ("1999-01-01", "1989-12", "1967"); parsed via period.ts
  ratio: number;              // units of `from` per 1 unit of `to`
  primary?: boolean;          // default predecessor when `to` has several (§4.2)
  primarySuccessor?: boolean; // default successor when `from` has several (§4.2)
  informational?: true;       // shown for the lineage, not used to convert
  regional?: true;            // with informational: a regional successor, the next currency for the
                              // region, which no source names as the heir; no rate between them
  source: SourceId;           // required: the authority for the ratio and date (see §6.3)
  citation: string;           // the specific instrument, e.g. "Council Regulation (EC) No 2866/98, Art. 1"
  url?: string;               // link to the instrument or its official text
  tier: Tier;                 // reflects the citation's authority (see §6.3)
  note?: string;              // e.g. which of several rates applied is used
}

// Price indices (per economy) and exchange rates (per currency) share one columnar shape:
// History.cpi[economy] and History.fx[currency] (units per US dollar, in the currency of the time).
interface AnnualSeries {
  start: Year;
  values: (number | null)[];  // null marks a gap
  // Runs of years sharing a source, tier and note: [from, to, sourceIndex, tier, noteIndex?]
  segments: [Year, Year, number, Tier, number?][];
  breaks?: Year[];            // changes of base no ratio may span
}
// Planned (M5): a `hub` per FX series (USD, GBP, XAG, XAU) for the bullion bridge and the GBP era.

interface InflationEpisode {  // F11
  economy: EconomyId;
  from: Year; to: Year;
  stableYear?: Year;          // suggested year before the episode
  peak?: { month: string; rate: number };
  months?: [string, string];  // first and last month in monthly.json
}
```

### 6.2 Historical data sources (to be validated in M0 / M5)

> **M0 spike done:** the findings, coverage counts, licenses and gotchas are in [docs/research/m0-data-sources.md](research/m0-data-sources.md). The M2 picks are:
> - World Bank: FX and CPI from 1960.
> - BIS: FX cross-check and long CPI series from 1900.
> - **Clio Infra (CC0):** FX and inflation for 1900–1959.
> - Eurostat: ECU/EUA rates from 1971, HICP from 1996.
> - Lineage: hand-curated, cited per link, seeded from Wikidata.
>
> The app is **non-commercial**. That makes IMF data usable with attribution, and JST Macrohistory (CC BY-NC-SA) and MeasuringWorth usable as validation cross-checks. Neither of the latter two is redistributed.

| Need | Candidates | Era | Notes |
|------|-----------|-----|-------|
| Historical FX (annual, modern) | World Bank `PA.NUS.FCRF`, IMF IFS, FRED / Bank of England series, ECB SDW | about 1950+ | Broad coverage, generally tier A–B. |
| Historical FX (long-run) | Clio Infra "Exchange rates to UK£ / US$", Global Financial Data (paid), Denzel *Handbook of World Exchange Rates 1590–1914* (print) | about 1500–1950 | Clio Infra is open. Coverage is uneven. Tier B–C. |
| Bullion content | Clio Infra "Silver content of currencies", Allen–Unger Global Commodity Prices DB | pre-1800 | Feeds the bullion bridge. Tier C–D. |
| Price indices (modern) | World Bank CPI `FP.CPI.TOTL`, OECD, national statistics offices | 1960+ | Tier A. |
| Price indices (long-run) | Bank of England *A Millennium of Macroeconomic Data* (UK CPI 1209–2016, OGL), MeasuringWorth (check terms), Jordà-Schularick-Taylor Macrohistory DB, Global Price and Income History Group (UC Davis) | 1200s–1960 | Strongest for UK, US, NL, FR, ES, IT. Tier B–D. |
| High-inflation detail | National statistics archives, academic reconstructions (e.g. Weimar monthly WPI/CPI, Hungarian pengő 1945–46), IMF country reports | episode-specific | Monthly where possible. Hand-curated. |
| Currency catalog | ISO 4217 current + historic lists (List One / List Three), Wikidata (CC0) for pre-ISO currencies and succession | all | |
| Euro fixed rates | Council Regulation (EC) 2866/98 and later accession regulations | 1999+ | Exact, tier A. |
| Flags | `flag-icons` (MIT) for current. Wikimedia Commons for historical (per-file license). | | |
| Coin/note imagery | Wikimedia Commons, Numista (check terms) | | Per-asset attribution required. |

### 6.3 Data governance and reliability

Every data point carries a **tier**. Each result shows the lowest tier used in any of its steps.

| Tier | Label | Meaning | Applied to | UI treatment |
|------|-------|---------|------------|--------------|
| A | Official | From an official body or a legal instrument | Frankfurter rates; World Bank, IMF, Federal Reserve, Eurostat, BIS (1960+) data; fixed ratios set by law or official notice | No flag |
| B | Secondary | From a reputable compilation or reference work, checked against other data where possible | fawazahmed0 fallback rates; Clio Infra (1900+); BIS prices and exchange rates before 1960; ratios checked against encyclopedia articles; official figures with a caveat | Subtle badge |
| C | Uncertain | Estimated, assumed, proxied or ambiguous | Official exchange rates under exchange controls, where the market rate differed (curated list: multiple-rate regimes, inconvertible currencies); Clio Infra before 1900; the synthetic euro-area index; union currencies priced with one member's index; 0% gap-fill assumptions; changeovers with several ratios | Visible warning + note |
| D | Rough | Interpolated, unverified, or averaged over hyperinflation: a figure, but it may be far off | Years in which prices more than doubled; interpolated price-index endpoints and ratios found in no source (none at present) | Prominent warning |
| E | Order of magnitude | Not a figure, only its size: right to within a few times either way | Deep history (M5): money converted through a weight of metal, or a few prices with no series; years between two sparse data points (`AnnualSeries.anchors`) | Its own hue (red-violet, outside A–D's green-to-red run), a pattern of short dashes, a dashed hollow badge and a dashed rule; the result is rounded to two significant figures and reads "about" in words |

**E is not one more step down from D (decided 2026-12-06).** D is a figure that may be wrong; E is no figure at all, only a size. So E differs from D in every cue at once (hue, pattern, badge, rule, wording, rounding), not just in its letter, and "Show all currencies" in the reliability filters now means E or better. Settings saved before E, whose 'D' meant "show all", are read as E.

Labels were revised after M2 (previously Authoritative and Estimated for B and C): "Authoritative" overstated encyclopedia-checked ratios and the fawazahmed0 fallback, and "Estimated" didn't cover assumptions, proxies or ambiguous changeovers. The app explains the levels in "Reliability levels" (footer), and "All sources" labels each source with the level its values usually get.

- Every dataset and asset records `source`, `license`, `retrievedAt`, and `url` in a manifest. An **Attributions & Methodology** page (`/about/sources`) is generated from it.
- **Lineage is cited per link, and rated by its citation.** Every `LineageLink` names where its ratio and date come from. Not every changeover has an authoritative instrument that can be pointed to, especially for older or pre-ISO currencies: the law may survive only in archives, a change may have been de facto, or several ratios may have applied at once. Lower-authority citations are accepted and rated like any other data:

  | Tier | Citation |
  |------|----------|
  | A | The ratio is stated in the governing instrument or an official notice: EU regulation, ECB or central-bank notice, ISO 4217 amendment. A central bank's own later account, or an IMF report of the time, counts where it gives both the day and the ratio (the user's decision, 2026-12-17). |
  | B | The ratio is stated in a reputable secondary reference (encyclopedia, numismatic or scholarly handbook) and was checked against its text. |
  | C | Several ratios applied at the time (the one used is named, e.g. 1:1 for prices in 1948 Germany), or the reference is ambiguous or marked "citation needed". |
  | D | The ratio was not found in any source checked. |

  The pipeline rejects a link without `source` and `citation`. The explanation panel (F5) shows the citation, link and note on each redenomination step, and `/about/sources` lists them all. Which currencies existed when comes from CLDR (Unicode License v3); successor codes were cross-checked against ISO 4217's historic list.
- Data is split by era/region so deep history never slows down the common case (N1).
- **Curated corrections and validation.** Values found wrong in a source, with no sourced replacement, are left out rather than shown (a conversion then says no rate is available); suspect index values are interpolated and rated D. Each correction states its reason in `scripts/data/curation.ts`, using only evidence from the data itself or a cited source.
- **Every curated fact is cited and quoted.** Hand-curated lists (exchange-control periods, events explaining extreme moves, former country names, pre-decimal currencies) carry a citation and a verbatim quote; `pnpm data:citations` fetches each cited article and checks the quote is in it (Vitest repeats the check when the article cache exists). Nothing curated rests on unstated knowledge: an entry without a supporting quote is removed. Names in other languages come from CLDR, not a hand list. An extreme one-year move that no cited event explains is rated D rather than allow-listed. `pnpm data:validate` (also a Vitest test) checks the committed data: every value covered by a segment, indices in range, lineage endpoints in the catalog, no lineage cycles, every source described, and plausibility (an exchange rate moving more than 10× in a year, or a price index falling more than 20% in a year from 1900, unless rated D or on a reviewed list of genuine events).

### 6.4 High-inflation episodes

Is prompting the user to use the previous year sufficient? **No, not on its own.** Many episodes lasted several years, so the previous year is often also distorted. Examples (to be curated and validated):

| Economy | Approx. episode | Notes |
|---------|-----------------|-------|
| Germany | 1921–1923 | Peak 1923. Monthly and some daily data exist. Rentenmark reform 1923 (10¹² : 1). |
| Austria, Hungary, Poland | 1921–1924 | Post-WWI. Several redenominations. |
| Greece | 1941–1944 | Wartime. |
| Hungary | 1945–1946 | Worst recorded hyperinflation (pengő → forint). |
| China | 1947–1949 | |
| Argentina, Brazil, Peru, Bolivia, Nicaragua | 1970s–1994 | Long *high*-inflation periods (often 100 %+/yr for years) with brief hyperinflation peaks and multiple redenominations. |
| Yugoslavia | 1992–1994 | |
| Former Soviet states | 1992–1995 | |
| Zimbabwe | 2007–2009 | Official data ends mid-2008. Later data is estimated (tier D). |
| Venezuela | 2016–present | Ongoing. Official data is irregular. |

Approach:
1. **Curate episodes** (`InflationEpisode`) using a threshold, e.g. annual inflation above 100 %, extended to the surrounding high-inflation years. The threshold is applied in the pipeline and then reviewed by hand.
2. **Suggest the stable anchor**: the last year before the episode began, not simply the previous year.
3. **Offer finer granularity**: monthly FX and price series for episode years, in one file loaded on demand and cached (U8). Pins inside episodes can then be year-month.
4. Where no finer data exists, keep the annual figure but mark it tier D with an explicit note.

*Status (2026-11-30):* step 4 is implemented in the pipeline. Any year in which an economy's price index more than doubles is rated D, along with that year's exchange rates for its currencies, with a note. Clio Infra blanks next to high inflation (over 50% a year in Clio's own neighbouring values) are no longer taken as 0%; they were for Hungary 1946, Zimbabwe 2008 and Thailand 1942–43. Steps 1–3 are done since 2026-12-03 (M6).

### 6.5 Current rates provider

Options researched (Nov 2026). Limits are from the providers' pricing pages. Redistribution terms **must be confirmed in each provider's ToS during M0**, because a public snapshot counts as redistribution.

*Superseded by D6: rates are now fetched live in the browser, with a build-time snapshot as fallback, and there is no scheduled job or key. The comparison below is kept for reference.*

Because the snapshot job runs **once a day from CI**, it uses only about 30–60 requests/month per source. Even the smallest free tiers are enough for volume. The deciding factors are **license terms** (commercial use, redistribution) and **data quality**, not quotas. Keys live in CI secrets and never reach the client.

**Keyless**

| Option | Coverage | Terms / limits | Fit |
|--------|----------|----------------|-----|
| **Frankfurter** (`api.frankfurter.dev`) | 219 currencies, blended from about 112 central banks + BIS/IMF. Outlier screening and official pegs are applied. Daily. USD history back to 1948. | No key. Rate-limited without a fixed quota. No uptime guarantee. Code is MIT and self-hostable. Data is subject to each provider's terms. | **Primary.** Official sources and a transparent methodology. |
| **fawazahmed0/exchange-api** (jsDelivr + Cloudflare Pages mirror) | 200+ (incl. crypto/metals, filtered out). Daily. Dated snapshots from 2024. | No key. **CC0** (public domain). No rate limits. Author asks clients to implement the mirror fallback. | **Fallback.** See below. |
| ExchangeRate-API open access (`open.er-api.com`) | ~160. Daily. | Attribution link required. **Redistribution not allowed.** 429 lockout for 20 min. | Poor fit. Its terms don't allow publishing a cached snapshot. |

**Keyed (free tier → first paid tier)**

| Provider | Free tier | First paid tier | Coverage | Notes |
|----------|-----------|-----------------|----------|-------|
| **CurrencyBeacon** | 5,000 req/mo, hourly | $10/mo: 50k, 15 min | Broad fiat | Most generous free tier. Commercial use is listed as a feature, but confirm per plan. |
| **ExchangeRate-API** (keyed) | 1,500 req/mo, daily | $10/mo: 30k, hourly, 30+ yrs history | ~161–165 | Simple, established. Check whether the keyed tiers allow redistribution. |
| **Open Exchange Rates** | 1,000 req/mo, hourly, **USD base only** | $12/mo: 10k, any base | 200+ | Long-running and widely used. A USD-only base is fine for us (cross rates). Terms are in its T&C/Acceptable Use pages. |
| **currencyapi.com** | 300 req/mo, daily, **private use only** | $12.99/mo: 15k, hourly, commercial | 171 fiat | The free tier is ruled out for a public app. Paid is fine. |
| **Fixer** (apilayer) | 100 req/mo, hourly | $14.99/mo: 10k, any base | ~174 | The free tier is likely restricted to an EUR base. apilayer siblings (currencylayer, exchangerate.host) have similar 100/mo tiers. |

**What fawazahmed0 adds over Frankfurter**
- **Independent failure domain.** It is a different maintainer, different infrastructure (jsDelivr npm CDN + Cloudflare Pages), and different upstream data. An outage or rate-limit at Frankfurter doesn't affect it.
- **Clear license.** The data is CC0, so republishing it in our snapshot raises no license questions. Frankfurter's blend is presumably fine, but its data is "subject to each provider's terms".
- **No rate limits** and static files on a CDN. This matters if the client ever fetches directly (§10 Q4), because Frankfurter's public API is rate-limited.
- **Possible coverage gaps filled.** It includes some currencies central banks don't publish daily (e.g. heavily controlled or sanctioned currencies), which Frankfurter may lack. This needs verifying in M0.
- **Trade-offs:** Its upstream sources aren't documented, there's no outlier screening, and it depends on a single maintainer. Values from it are therefore **tier B** in the snapshot, versus tier A for Frankfurter, and are used only to fill gaps or when Frankfurter fails.

**Recommendation (revised after M0): live client-side fetch, with no scheduled job or extra infrastructure.**
- M0 confirmed that Frankfurter, jsDelivr and the pages.dev mirror all send `access-control-allow-origin: *`, and that both free sources cover all 153 current catalog currencies. Frankfurter allows caching and commercial use, and has no quotas.
- The client fetches **Frankfurter** directly. On failure it falls back to **fawazahmed0/exchange-api** (mirror fallback as its author asks), then to the **snapshot bundled at build time** with a visible notice (N4). Per-currency source and date are recorded for F8 as before.
- **Sudanese pound (R-008, 2026-12-10):** before either source, the client takes the parallel-market midpoint from
  [Rate Sudan](https://www.ratesudan.com/en/data) (CC BY 4.0, CORS open), tier C, if it is dated today or up to three
  days earlier and its quotes aren't crossed; then a bundled Rate Sudan quote of the same age; then the official
  rate at tier D. Other currencies are unaffected. The official rate was about 600 pounds to the dollar against a
  street rate near 11,800.
- **As they arrive (2026-12-25):** live data improve the page as they come in, each provider's as soon as it
  answers; none waits for another. Until a currency's own provider has answered or failed, it keeps the rate already
  shown (the last visit's or the bundled one). The Sudanese pound therefore never shows the official rate while Rate
  Sudan is awaited.
- **Monthly market rates (R-008, 2026-12-24):** Malawi, Yemen (Aden), South Sudan and Libya (Tripoli) take the World Food Programme's
  "exchange rate (unofficial)", published each month on the
  [Humanitarian Data Exchange](https://data.humdata.org/organization/wfp) (CC BY 3.0 IGO), tier C, before the official
  rate. Browsers can't read the files, so they are bundled at build time only (`market` in the snapshot). A figure
  counts for 100 days from its own date, not from the build's; after that, or if the build got no usable figure, the
  official rate is used, C for Malawi, B for Libya and D for the other two. Figures out of line with the official rate (under 0.8
  or over 50 times) or with the month before (more than double or less than half) are refused. The month is in the
  rate's note. If every live source fails, the bundled snapshot is shown as it is, with its notice, whatever its
  age. Sudan's figure is used after both forms of Rate Sudan's, whose limit stays at three days. Libya's survey has
  gaps (none from March to September 2026); without a recent figure it keeps the official rate at B, with a note.
  Somalia takes FSNAU and FEWS NET's monthly rate on the same terms (public, with credit), C, before the official rate at D; it may be up to 100 times the official one, as it was 55 times in October 2026. If the survey can't be read and the last figure is too old, the World Bank's estimate (Real Time Prices, CC BY 4.0) is used at D, for 180 days from its date, as that file lags.
- **One basis for the last years and today (R-008, 2026-12-24):** a currency whose current rate is a market rate takes
  the market's yearly averages for the years before it, back to the year when market and official rates were last close
  (`market-years.ts`), at C, with the official figure in the note. Burundi takes them too, though today's rate for it is official: it carries a note. The World Bank's alternative factor counts as a market
  rate only in the years it follows one (`market-basis.ts`). A test fails if a currency's last year and its current rate
  are on different bases and neither says so. So Venezuela, whose past years are the parallel market's, takes
  the same file's newest daily figure (xjp.cl, CC BY 4.0), bundled like the monthly ones but for 30 days only; after
  that the official rate, C, with a note. A dollar cost 18% more than officially on 10 December 2026.
- **Cuba (R-008, 2026-12-24):** the central bank's floating rate ("Segmento III", 911 pesos on 10 December 2026), which banks and exchange offices have used with the public
  since 18 December 2025, is bundled the same way, C, for 30 days. After that the fixed 24, D. The years 2021–25 take the informal market's averages (`market-years.ts`): ECLAC's for 2023–25, C, and estimates for 2021–22, D.
- **North Korea (R-008, 2026-12-25; for the user's decision):** AsiaPress's weekly report of what a dollar costs on markets in the northern provinces (66,000 won on 4 December 2026), bundled the same way, C, for 30 days. After that the
  official 130, D. The years 2003–25 take the market's rate too. AsiaPress's site states no terms of reuse.
- **Somaliland (R-165, 2026-12-25):** the market's monthly rate from the same request as Somalia's, C, for 100 days from its date; then the last official rate found, C, held by hand with its own date.
- **Market rates held by hand (R-008, 2026-12-25):** where a market rate is published only in reports and the press, one figure is written in `rates/held-market.ts` with its own date and source. It is bundled like
  the monthly ones and counts for 100 days from that date; then the official rate is used and `pnpm data:rates` says that a newer figure is needed.
  - **Ethiopia:** 194 birr at the end of November 2026 (UNDP, as the newspaper Capital reports it), C, a fifth over the official 161.4. After that the official rate, B.
  - **Burma:** 5,100 kyats in November 2026 (World Bank), C, against the central bank's fixed 2,100; then the official rate, C. The years 2022–25 take the market's averages, C.
  - **Eritrea:** 21.1 nakfa, D: the official 15.075 raised by the African Development Bank's undated “around 40%” (2025 paper). It counts until September 2027, not 100 days; then the official rate, C. The year 2025 takes it too.
  - **Turkmenistan:** 18 manats in October and November 2026 (Chronicles of Turkmenistan, free to use with a link), C, against the official 3.5; then the official rate, D. The years 2017–25 take the market's rate, C or D.
- **Transnistria (R-162, 2026-12-25; for the user's decision):** the Transnistrian Republican Bank's official rate, A, which no other
  provider has. Its table is closed to browsers, so the rate is only ever bundled, and counts as current for 30 days; after that it is shown as stale.
- `scripts/rates` still produces the bundled snapshot, but only when the site is built. No daily job.
- **Trade-off accepted:** visitors' browsers contact frankfurter.dev (and, on failure, jsDelivr/Cloudflare). This is disclosed on the Attributions & Methodology page. It also removes the earlier advantage of no third-party calls.
- A keyed provider (§10 Q5) is not possible without a proxy under this design, because keys can't ship to the client. That is another reason not to add one in v1.

---

## 7. Non-functional requirements

| ID | Requirement |
|----|-------------|
| N1 | **Performance:** Initial JS under ~100 KB gzipped. Initial (core) data under ~150 KB gzipped. Deep history, episode detail, and icons load lazily. LCP under 2.5 s on mid-range mobile on 4G. |
| N2 | **Accessibility:** WCAG 2.2 AA. Full keyboard operation. Meets the contrast requirements. Supports reduced motion. Reliability tiers are conveyed by text/icon as well as color. |
| N3 | **Correctness:** The conversion engine has ≥ 95 % line coverage plus golden tests against known reference values (e.g. euro fixed rates, BoE/BLS inflation calculators, MeasuringWorth-style references), covering both methods. |
| N4 | **Resilience:** If live rates can't be fetched, the app falls back to the bundled snapshot, per currency, with a visible notice. It never shows a blank result. |
| N5 | **Maintainability:** The data pipeline is re-runnable and idempotent: file versions are content hashes, unchanged files aren't rewritten, and retrieval dates come from the cached downloads. Current rates are fetched live. Historical datasets are regenerated by hand and reviewed via PR; there is no scheduled refresh (§8, D6). The steps are in the [README](../README.md#refreshing-the-historical-data). |
| N6 | **Browser support:** The last 2 versions of evergreen browsers. The JavaScript Temporal API is required for live rates and date display; without it the app shows a warning and converts with the bundled snapshot. |

---

## 8. Hosting and CI

- Static hosting on GitHub Pages, at <https://budjmt.github.io/chrono-fx/>. Each push to `main` is deployed by the `deploy` job in `.github/workflows/ci.yml` once the other jobs pass. It builds with `BASE_PATH=/chrono-fx`, since the site isn't at the domain root.
- No paid services and no other infrastructure (§5.3).
- CI on each PR: install, lint, type-check, unit, build, the performance budget (N1), e2e (Playwright, mobile and desktop projects, offline scenario).
- No scheduled workflows. Current rates are fetched live (§6.5). Historical datasets are regenerated by hand (`pnpm data`) and reviewed as a normal PR.

---

## 9. Decisions

| # | Topic | Decision |
|---|-------|----------|
| D1 | Two-pin semantics | Default is **most accurate** (since 2026-12-04): **inflate then convert**, or **convert then inflate** where that has no result or is rated D and the other isn't, or, when neither has one, US prices (rated C at best). **Most supported**, the earlier default, takes whichever rests on better-rated data. A toggle picks either of the two outright (F9, §4.2). |
| D2 | Historical depth | Go **as far back as data allows** (15th century or earlier). Reliability is clearly marked (§6.3). Modern era (about 1900+) ships first. Deep history is a deferred phase (M5). |
| D3 | "Exhaustive" scope | All ISO 4217 current + historic codes, plus notable pre-ISO currencies and units of account, added as data allows. |
| D4 | Sub-units / pre-decimal | Denomination-aware entry and display with transparent sub-unit arithmetic (F10), shown by default, with a setting for currency-specific or standard amounts (U9). Done (M6). Decimal entry works until then. |
| D5 | Hyperinflation | Curated episodes, a stable-anchor suggestion, and monthly data inside episodes, in one file loaded when needed; days only where an episode is illustrated by them. Annual and monthly data are used together, whichever exists (F11, §6.4, [spec](m6-spec.md)). |
| D6 | Live rates provider | Live client-side fetch from Frankfurter → fawazahmed0/exchange-api → build-time bundled snapshot (§6.5). No scheduled job, no paid services. Keyed providers are not used. |
| D7 | Icon sourcing | Flags + generated glyph badges for everything. Banknotes and coins chosen for about 20 notable legacy currencies, plus those in the infobox of a Wikipedia article about that currency alone. Symbols from CLDR (English, then the issuer's official languages), then Wikidata, then that Wikipedia infobox. |
| D8 | Crypto | Out of scope, with one exception. **Decided 2026-12-24 (R-148):** Bitcoin, Ether, Dogecoin, Litecoin, XRP, Solana, USD Coin and Tether, at their daily closing prices in US dollars from Coin Metrics Community Data. That data is licensed CC BY-NC 4.0, which D11 allows. It is kept apart in `static/data/packs/digital-assets.json`, with its licence and credit, and loaded only when one of the eight is chosen. The licence and credit are shown with every such conversion and in “All sources”. **Extended 2027-01-01 by the user (R-176):** the app also shows where each was legal, restricted or banned by year, and the coins that authorities seized, sold or returned (§4.6), in a file of its own, `static/data/packs/asset-map.json`. |
| D9 | Merge predecessors | Use the source currency's own lineage first, otherwise the `primary` link. For EUR, the primary is the ECU/EUA series with a synthetic Eurozone index. It is shown in the explanation and can be overridden (§4.2). |
| D10 | Icon layout | A glyph badge is always shown. A primary icon (flag, flag of the time, banknote or coin; see I1) leads when available, with the badge as a small mark in its corner (I1). Glyphs are centered by their measured ink and scaled to fit, since currency symbols differ widely in width, depth and font (see M3). A sign the app draws is shown whole, however many letters are under it ("Marck", "Mk."), and fills a round badge as far as the circle allows; one with a tail below the line (the Danish and Lübeck marks) is placed by its baseline too, halfway between centring all its ink and centring what stands above the line. |
| D11 | Commercial status | The app is **non-commercial**. Data licensing is chosen on that basis (§6.2). |
| D12 | Citation style | **APA 7th edition.** It has explicit, widely adopted forms for every kind of source cited here: data sets (with version and series code), web pages (with retrieval dates), encyclopedia entries, software and APIs, reports, legislation and print. References are stored structured (`Reference` in `types.ts`) and formatted in one place (`src/lib/format/citation.ts`). The app shows author–date citations on each step, linked to a reference list. |
| D13 | Coin and note pictures | **Decided 2026-12-12.** A picture is used when the photo's own license allows non-commercial use (D11), with credit. The copyright in the design of the note or coin is not a test: the app shows small, credited pictures to identify a currency, in a non-commercial reference work. The GNU Free Documentation License (GFDL) is allowed (2026-12-15), with a link to its text in the credit. Commons's "Attribution" license, which allows any use with credit, is allowed (2026-12-19) where the credit names the holder. So is the MIT license (2026-12-28), under which the digital assets' projects publish their logos with their software; the credit links to it. Non-commercial licenses (CC BY-NC and its variants) are allowed and are named in each credit and in `scripts/pictures/README.md`. A no-derivatives license (ND) means the picture is shown whole: no crop and no circle mask, in the icon as in the gallery. A collection's own terms are kept (Te Papa: its "All Rights Reserved" pictures only through its link, at most 1,000 pixels). Copies the build stores are at most 2,000 pixels on the longer side. Photos copied from dealers' and catalogue sites, with no license from their maker, are not used; a dealer's own photos are, where the dealer licenses them freely (2026-12-19). A picture is removed on request. |
| D14 | Days of work after 1500 | **Decided 2026-12-14 (R-034).** "In days of work" (F9) is offered where a side is pinned before 1703, not 1500: Rogers' ten-year averages give England's cash day wage for 1401–1702 (masons' labourers, then labourers to artisans; public domain), rated C, the 1690s D. Other money of those years reaches the English wage through its exchange rate. No wage series follows until today's (2010 on), so 1703–2009 has none. **Extended 2026-12-14 (R-083)** to sides pinned before 1794: decade medians of the day rates in Rogers' vol. VII (1703–1793, entries without averages), outside London, rated D. **Extended 2026-12-14 (R-034)** to sides pinned before 1894: Bowley's general average of farm labourers' weekly wages in England (1900), a sixth of a week, C, at nine inquiry dates 1795–1893, interpolated (E) between. **Extended 2026-12-14 (R-034)** to sides pinned before 1914: the Board of Trade's yearly index of farm labourers' cash wages (1894–1913), chained to Bowley's 1892–93, C. **Extended again 2026-12-14** to sides pinned before 1982: ministers' answers in Hansard on the average minimum wage of ordinary adult male farm workers in England and Wales (1921–1981, C); a day is a sixth of the week, or eight hours where the answer gives the hours (1969 on). **Extended again 2026-12-14** to sides pinned before 2008: the statutory minimum in a minister's table for 1982–84 (C), the hourly minimum from members' speeches in 1998 and 2000 (D) and a minister's table for 2006–07 (C); the Wages Board's reports give 1953–1961 and 2009 (C), so it reaches 2010, where today's minimum wage begins. **Today (changed 2026-12-14 by the user, R-035):** eight hours at the UK's national minimum wage for adults in force on 1 July, 2010 on (GOV.UK, B), in place of the US federal minimum. **Offered only before 1915 (decided 2026-12-14),** as "in wheat" is: for later years a fifth method button folds the display options into a menu; a link naming the method still gives a result for 1915–2009. **Local wages 2026-12-29 (R-136):** Spanish dollars of 1530–1815, and American goods priced in them, take Mexico City's wage; Potosí's coca takes Potosí's; cacao and cloaks of 1486–1600 take pay in cacao beans. |
| D15 | Pictures of designs under copyright | **Decided 2026-12-14; widened the same day to withdrawn currencies.** Where no freely licensed picture of a currency's notes or coins exists (their design being under copyright), whether the currency is in use or withdrawn, a picture is used without a free license: within the issuer's published conditions for reproductions where it has them (the Bank of England's, for one), otherwise as fair use. Permission is not requested from issuers. Such a picture is taken from a Wikipedia's non-free copies (English Wikipedia's first) or from the issuer's own site, never from a dealer's or collector's site, stored at most 500 pixels on the longer side, used as the icon only where the currency has no freely licensed picture (allowed 2026-12-15; before, never), and credited to the issuer with its basis ("Fair use", or the issuer's conditions, linked). A note shown flat and whole carries a "SPECIMEN" overprint, as the Bank of England asks, unless it already has one. Each is recorded in `OUTSIDE_FILES` with `use` (basis and rationale). A picture is removed on request, and replaced when a free one appears. The Smithsonian's photographs marked "Usage Conditions Apply" are used the same way, under its terms (non-commercial use, cited and linked), as the user decided on 2026-12-25 for the Gambian pound; they replaced a £5 from a collector's site, an exception allowed on 2026-12-18. The packs of vape capsules in the English and Welsh prison service's factsheet of 2017 are another exception, allowed on 2027-01-02; they, and the US Forever stamps, are also the icons beside free pictures that show no such goods. The Solomon Islands' 5 shillings of 1926 is a like exception, allowed on 2026-12-25 for now: its copy appears to come from a collector's site, whose permission is to be asked. The Transvaal's £1 of 1872 is a collector's own photograph, used under his published terms (non-profit use), as the user decided on 2026-12-25; his name printed across it stays. The Ruanda-Urundi franc's 100 francs of 1960 is another, allowed on 2026-12-28: Commons's copy comes from a collector's site, and stays until a museum's photograph can be had. So is the Musée du quai Branly's photograph of a cotton cloth for Darfur's cloth, allowed the same day: a museum's own picture, used before its permission is asked; and, on 2026-12-31, its photograph of a cotton strip for Wadai's (`X-TDT`), on the same terms; and, on 2027-01-01, its photograph of a string of bone beads for the Quijos' bead money (`X-ECQ`). One exception, allowed on 2026-12-24: the somalo's other notes, from facsimiles in the issuer's own book of 1966, although the somalo has a free picture (its 10 somali note), which stays its icon. Its coins came from the same book until 2026-12-25, when the user chose the Rome Mint museum's photographs, under its terms. Colonial Williamsburg's Maryland tobacco bond of 1744 is used under its website terms, as the user decided on 2026-12-28: whole, unaltered and credited in its words, on a site with no advertisements, sponsors, fees or sales. It must go if the app ever has any of these. |
| D16 | Household purchasing power | **Decided 2026-12-24 (R-063).** The user lifted the hold on household PPP and asked for it to be somewhat robust; land and rent stay on hold. It is a switch of its own beside the methods, never a default. All economies and years of `PA.NUS.PRVT.PP` that pass the checks on unit, participation and outliers are used (205 places, 1990–2025), not only the six reviewed for 2021. Two years are compared through the earlier place's own consumer prices, with the later year's factors (§4.2). GDP's PPP isn't offered: it includes government and investment. |
| D17 | Map library and borders | **Decided 2026-12-25 (R-166).** The user asked for coloured maps of where and when currencies were used, with several projections, old and modern borders that can be switched, names by period, and full zoom and pan, and accepted this choice. **D3** (`d3-geo`, `d3-geo-projection`, `d3-zoom`) on a canvas: MapLibre GL has only Mercator and globe projections and is ten times the size; OpenLayers has no true globe and three times the size. **Borders:** Cliopatria 0.2.2 (CC BY 4.0) before 1886, CShapes 2.0 (CC BY-NC-SA 4.0, which D11 allows) for 1886–2011, Natural Earth 5.1.2 (public domain) for today. CShapes stays in a file of its own, under its own licence. Of Natural Earth's versions, the one that follows ISO 3166 is used, with the disputed land it leaves out given back by the rule in §4.6. The user confirmed that rule on 2026-12-25, and chose to colour Crimea and the Golan Heights by the money used there too: which currency is used is not who rightfully holds a place. Not used: historical-basemaps (GPL, about 55 years only) and OpenHistoricalMap (needs its tile server online). The same day the user chose to colour the occupied parts of eastern and southern Ukraine by the same principle (§4.6 rule 2). |

## 10. Open questions

1. **Pre-modern economies:** Price indices are city- or region-based before nation-states (e.g. Amsterdam, Antwerp, Florence). Should "economy" map to these regions explicitly? **Decided 2026-12-13 (R-055, option C):** no new economies. Each currency-year keeps one economy (the country, or a polity such as `X-ROM`), and `History.places` records where its prices were measured when that was one city or region (England 1209–1498, Paris 1500–1797, Kyoto and later Kyoto, Osaka and Edo 1741–1870, rice in Hanyang 1739–1798). The explanation names the place under the price step. Choosing between places for the same years is left for later. Where a country's early prices are counted in silver and not in its money (Germany, 1500–1799, R-192), `History.silverPrices` says so, and "inflate then convert" also multiplies by the change in the coin's own silver.
2. **Bullion bridge vs market rates:** When both a market rate and a silver-content-derived rate exist pre-1800, which wins? **Decided 2026-12-10 (R-054):** by method. The exchange methods use the market rate once a licensed series with a known basis exists; "by weight of metal" keeps the metal. Until then the metal rate stands in, at C (§4.2).
3. ~~**Episode threshold**~~ *Resolved in M6 as proposed: above 100 %/yr, with Cagan peaks (above 50 %/month) marked within episodes ([m6-spec.md](m6-spec.md)).*
4. ~~**Snapshot staleness**~~ *Resolved by D6: the client always fetches live and uses the bundled snapshot only as a last resort.*
5. ~~**Keyed provider**~~ *Resolved by D6: not used. Keys can't ship to the browser, and M0 found no coverage gaps.*

---

## Milestones

Each milestone should produce shippable increments and maps cleanly to plan phases.

### M0: Foundations and data spike
- Scaffold SvelteKit + TS + Vite + PWA plugin + ESLint/Prettier + Vitest + Playwright + CI.
- Spike the modern data sources (§6.2) and current rates (§6.5). Confirm coverage and licenses. *Done: [docs/research/m0-data-sources.md](research/m0-data-sources.md).*
- Define the domain types (`lib/domain/types.ts`), tiers, and JSON schemas. Resolve the open questions in §10 as far as they affect M1–M2.
- **Exit:** Repo builds and tests in CI. Live rates work with fallbacks. Source decisions recorded.

### M1: Core converter (current rates only)
- Data pipeline v1: catalog of current ISO currencies. Daily rate snapshot.
- `fx.ts` and `convert.ts` (no time dimension).
- UI: two `ConversionSide`s, quick picker (S1–S2), swap, bidirectional entry, locale formatting, URL state, source/date display (F8).
- **Exit:** A usable current-rate converter is deployed, mobile and desktop.

### M2: Time dimension (modern era, about 1900+)
- Pipeline: historical ISO currencies, lineage graph (incl. euro fixed rates and merges), CPI indices, annual FX, tiers.
- `period.ts`, `lineage.ts`, `inflation.ts`, `reliability.ts`. Both §4.2 methods with step records.
- UI: year pins with tier-shaded slider (F2, U2), year-filtered lists (S3), explanation panel + method toggle (F5, F9), validity handling (F6), reliability indicator (F7).
- **Exit:** Golden tests pass for a reference set of cross-era conversions under both methods.
- **Status (2026-11-29): implemented.** Lineage with per-link citations (`scripts/data/lineage.ts`), `scripts/data/build-history.ts`, `lib/domain/{lineage,inflation,history,coverage,convert}.ts`, year pins with tier-shaded slider, year-filtered picker, method toggle with side-by-side difference, step explanations. Golden tests: BLS CPI-U 1913/1970→2020, euro fixed rates (exact, both methods), sterling's 1913 gold parity, the yen's Bretton Woods parity, the 1990 Deutsche Mark and ECU, the 1938 French franc. Known gaps:
  - Exchange rates for 1946–47 cover about 26 currencies (Clio Infra, Federal Reserve table 15.24). 1948–49 cover about 62, adding IMF par values (tier B, or C where multiple rates applied) to the Fed and Clio market rates; see the research doc for why this period is hard and what remains missing. From 1950 coverage is about 75–83 currencies, after adding mid-century currencies (CFA franc zones, East African shilling, British West African, Nigerian, Gambian, Ghanaian, Jamaican and Bahamian pounds, British West Indies dollar, Algerian francs, pre-1954 drachma, Central African pounds, Belgian Congo franc).
  - Every rescaled, derived, spliced or assumption-based value carries a note that the explanation shows under "Data adjusted".
  - Price indices before 1913 rely partly on Clio Infra years filled with 0% where its export left zero-inflation years blank. Those years are rated C.
  - Zimbabwe's prices before 2008 are joined to those from 2009 by an estimate (rated D; [m6-spec.md](m6-spec.md), section 11). 2008 itself has months only.

### M3: Browse, identify, settings
- Advanced search dialog with card grid, filters (incl. tier), and sorting (S4–S5).
- Icon system with fallback chain (I1–I4). Flags + generated badges for all currencies. Bespoke images for the priority set.
- Favorites/recents (S2, U5). Settings panel (U3, U6, U9).
- **Exit:** Every currency in the catalog has an icon and a card. The accessibility audit passes.
- **Status (2026-11-30): implemented.**
  - **Browse dialog** (`CurrencyBrowser/`): search, region, country, status, type, era ("in use between"), country, minimum reliability, favorites only; sorting by best match (the picker's order: favorites, recent and common first), name, code, start or end year, region, country or number of countries, either way. Every currency but a commodity has a country: an earlier state's is filed under the country it lies within (Athens under Greece, Venice and Florence under Italy: `FILED_UNDER`, which leaves out that country's flag and notation; a currency of an occupation authority, written the country's way but not under its flag, is in `NO_FLAG`, which leaves out the flag alone), and a polity no country stands for has an entry of its own (Babylonia, Ancient Rome, the Byzantine Empire: `HISTORICAL_POLITIES`, with the app's own codes such as `X-ROM`). Opened from the header or from either picker. The filters and sort sit on one line; minimum reliability is picked on the year slider's own swatches, and favorites-only is a star. Cards render a screenful at a time, more as you scroll (opening went from 3.6 s to 0.5 s, and a keystroke from 0.6 s to under 0.2 s, at 4× CPU throttling). The dialog code loads when the browser is idle after page load.
  - **Cards** show the icon, code, symbol, region, status and type, issuers (each filters the list to that country), years in use, predecessors and successors (each jumps to its card; the most relevant first: the `primary` link for predecessors and the `primarySuccessor` link for successors, then the earliest, so the euro's list starts with the ECU; a currency still in use lists no successors, and its details view lists the currencies that split off from it, such as sterling's Ceylon rupee, under "Split off"), and the years with price data and with a rate to USD, each with its tier range, in the currency's own colour. Only its "As source" and "As target" buttons pick the currency (the side the dialog was opened for is emphasised). Coverage comes from `core/summary.json` (`pnpm data:summary`), which runs the app's own conversion for every currency and year.
  - **Detail view** (the card's ⓘ): the lead section of the currency's Wikipedia article (credited, CC BY-SA 4.0; `pnpm data:details`), after passages quoted from its sources where no article covers the currency itself or the lead is short, each in the source's own words and language with its source and page, and none written for the app (`scripts/data/sources/histories.ts`: the Merovingian solidus, Frankish denier, Rhenish gulden, stavraton, akçe, Mughal rupee, Qing tael, ryō and monme, from the scholarly works and the French, German, Japanese and Turkish texts their data cites), every changeover with its citation, the sources behind its exchange rates and its economy's prices year by year with their tiers, what it is divided into (names, ratios and symbols, from the article's infobox or a quoted source: `scripts/data/subunits.ts`; pre-decimal units too), series found but kept out of conversions, each cited with its licence, the reason and its published values (`scripts/data/sources/unused.ts`; the Yugoslav dinars' official days of December 1993 and January 1994), cited notes on its data that no single rate carries, such as why its first years have no rate (`scripts/data/sources/notes.ts`; the Shanghai tael before 1857), for a currency that ended with no successor the cited reason, where a successor would be (`scripts/data/sources/endings.ts`; the Confederate dollar), for a currency with no predecessor the cited reason, where a predecessor would be (`scripts/data/sources/beginnings.ts`; the Lydian stater; `pnpm data:validate` requires one or the other of every dated currency), and the icon's credit. The picture opens large (the Commons file, or the flag-icons SVG; the sprite's copy offline and in the single-file build), and a linked currency opens its own details. Articles come from Wikidata (ISO 4217 code → article) or, for old codes and pre-ISO currencies, a curated list whose quotes `pnpm data:citations` checks.
  - **Icons** (D7, I1–I4): one 2,343 KB near-lossless WebP sprite (`scripts/data/icons.ts`, each cell in a 2px gutter of its own edge so scaled drawing doesn't bleed) instead of a request per flag; photographs in it are sharpened, with their contrast and colour lifted, so they read at icon size, while flags are left as drawn; each icon shows its dominant colour until the sprite has decoded, then fades in. The sprite loads after the page, once the conversion is shown; the icons of the currencies the picker lists first (`COMMON`) come with it, in a sheet cut from the sprite (`scripts/data/first-icons.ts`, `src/lib/assets/first-icons.webp`). Of 418 currencies, 176 show their issuer's current flag (flag-icons), 67 their issuer's flag in their last year when Wikidata dates one to it and no other currency shows it (the Nazi flag is excluded), and 160 a banknote or coin (24 of them coins of pre-modern units: the Chinese cash, the denarius, the Merovingian solidus, the stavraton, drachma, solidus, denier, penny, hyperpyron, Florentine florin and lira, Venetian lira, ducat, livre tournois, akçe, Rhenish gulden, Mughal rupee, mon, ryō, Spanish dollar, Irish penny, kuruş and qiran, and a Bank-portugaleser medal of 1665 for the Hamburg mark banco; the ryō's oval koban is not masked to a circle), and 9 an object, for units that were never coins or notes or whose money was bullion (a Mesopotamian duck-shaped weight for the shekel, an ear of barley, ears of wheat, a gold bar, a silver bar, a painting of a day labourer, a one-monme mameitagin for the monme of silver, a sycee for the Qing tael, a pod duang bullet coin for the Siamese tical) (Wikimedia Commons, credited, each looked at before use, licensed as D13 allows: `scripts/pictures/README.md`; where Commons has nothing usable, a museum's own photo, which may be licensed for non-commercial use only, from `OUTSIDE_FILES` in `scripts/data/overrides.ts`, whose copy for the gallery is stored in `static/pictures/` and credited to the photographer and the collection). The rest show the glyph badge alone. The details view's gallery holds all 2,677 pictures (601 currencies have more than one), newest first (each dated by its caption or file name, else `PICTURE_YEARS`, a flag by the last year it flew in the currency's life: `scripts/data/picture-year.ts`), each credited, with thumbnails to switch between them. Current flags also record the same flag on Commons (Wikidata's current flag of the issuer, 174 of 176), shown where flag-icons files can't be loaded: the single-file build. Withdrawn issuer codes (DD, SU, YU…) are named after the country they were, with citations.
  - **Glyphs:** measured, the badge glyphs differ by 5× in ink width (ƒ 0.44 em, ℛℳ 2.1 em), descenders and marks put Q, Rp, ₫ and ฿ about 0.1 em low when centred by em box, and symbols such as ؋, ֏ and ៛ come from whatever fallback font the device has. Signs in the Currency Symbols block that IBM Plex lacks (₼ ₾ ₯ ₧ ₠ and the Kyrgyz som's ⃀, which few devices have a font for) come from a 4 KB subset of Noto Sans (SIL Open Font License), second in every font stack; so do ؋ ﷼ ৳ ֏ ៛ and ฿, each under 1.2 KB from its script's Noto Sans, for devices without that script. Signs newer than any common font (the Saudi riyal's ⃁, the Omani rial's ⃄, the rufiyaa's ⃂, the new Belarusian ruble's ⃅) come from a font the data pipeline builds from the SVG on Commons that Wikidata links to each sign (`scripts/data/sign-font.ts`, 1 KB, credited in the details), so text holds the real character and copies as it. The badge shows a symbol of up to three characters once a closing full stop is dropped (лв, ден, ر.ق, Kčs), otherwise the code. So each glyph is measured with canvas text metrics in the badge's own font stack (again once web fonts load), centred by its ink and scaled to fit. The glyph stays CSS-generated text, outside any control's accessible name.
  - **"Most supported" method** (F9): first called "most reliable", and the default until "most accurate" (2026-12-04). It compares both methods' results (a result beats a failure; then the better worst tier; then, below A, fewer steps at that tier; all-A results tie, and a tie uses "inflate then convert"), highlights the method in use and says why. The year slider is shaded by the better method for each year.
  - **Why a rating** (U2, §6.3): every reliability badge opens a flyout saying why that value has its level: the weakest inputs, by source, years and adjustment (conversion steps record the series segments they use as `basis`), with a run of changeovers summarised as one line. Each square of the year slider's legend lists the years at that level and why. Warnings beside low-rated results are one line ("Order of magnitude only").
  - **Favorites, recents and the last conversion** (S2, U5): the quick picker lists favorites, then recent, then common currencies. A visit without a link restores the last conversion.
  - **Settings** (U3, U6, U9): theme (also a header toggle, applied before first paint), number format, minimum reliability tier in the pickers, and a way to forget stored favorites and recents. Stored in localStorage, with every access guarded.
  - **Accessibility:** e2e runs axe (WCAG 2.2 AA tags) on the converter, the open picker, the browse dialog, a detail view and settings, in light and dark.
  - **Symbols:** 300 of 373 currencies have one: CLDR's English symbol, else CLDR's in the issuer's official languages (CHF Fr., BGN лв., MKD ден.), else Wikidata's unit symbol, else the infobox of a Wikipedia article about that currency alone. Where documents from the country write it otherwise, or where those sources have none, their form is used and one document is cited (`CITED_SYMBOLS` in `scripts/data/overrides.ts`; FDJ, N$, FCFA, δρχ.). A symbol that is only the ISO code is a last resort: where documents write the code, CLDR's home-locale symbol or another cited form is used instead (Suriname $, Macau MOP$, Guinea FG, Comoros FC, Seychelles R); the tolar keeps SIT, having no other. The details view says which. Signs too new for any common font (U+20C1 onwards, such as the Saudi riyal's) are bundled into a small font which is used for that range of codepoints.
  - **Signs from Wikipedia:** when CLDR gives a letter abbreviation (ریال, Rs) and the lead of the currency's own Wikipedia article names a dedicated sign (﷼, ₨) or a short one in the issuer's own script (रु), that sign is used (`preferredSign`); hand-chosen symbols stay. A lead that shows a sign as an image (the Belarusian ruble's) gets the sign's character back.
  - **Subregions:** each currency has its UN M49 subregion from CLDR (Western Asia, Southeast Asia, Central America, the Caribbean…), shown on its card and offered under each continent in the browse Region filter; one used across subregions (the euro) has none.
  - **How amounts are written** (`Currency.notation`): the symbol's side, its space, and any sign standing in the decimal separator's place come from CLDR's pattern for the currency's home country and main language, read from the data files rather than through `Intl.NumberFormat` (which, for a currency it has no symbol for, prints the code and adds a space). The side is the one the symbol is seen on: in Arabic's and Hebrew's right-to-left patterns, a sign written after the number stands on its left. Amounts written this way are laid out left to right for every reader. Central banks' own rules for their signs (⃁ ⃃ ⃄ ⃂ to the left with a space, ₺ to the left without) and other cited exceptions are in `NOTATIONS` (`scripts/data/overrides.ts`): the kyat's "Ks.100/-", the colonial escudos. A currency without one home (the euro) follows the reader's locale.
  - **Signs the app draws** (`Currency.drawn`): where Unicode has no character of its own for a sign, `symbol` stays the ordinary characters people write, which is what is copied, and the app's font draws them as the sign: `$` as the cifrão for the escudos (250$50), "IS" as the old shekel's. The same small font (`pnpm fonts:derived`) gives the cedi (₵) Ghana's upright stroke. These and Lübeck's mark are made from IBM Plex Sans's letters or to suit them, except the old shekel (a public-domain drawing). The other signs drawn are listed under "Set by hand", below.
  - **Set by hand:** what looks as it does because someone chose it, not by a rule. A new exception is added here, with its reason, in the same commit.
    - _Colours_ (`currency-colour.ts`). A currency's colour comes from its code or its line of descent, but for: gold, silver, wheat, barley, rice and silk, in the colours of what they are; silver by weight in Babylonia (`X-XBS`), lapis blue, as its code's hue was a grain's and barley was money beside it (the user, 2026-12-26); the hryvnia, its flag's yellow, as its line's blue was too near the rouble's in the map's stripes (the user, 2026-12-27); the Ruanda-Urundi franc (`X-XRU`), brick red, as a white "f" on its code's blue looked like Facebook's logo (the user, 2027-01-01). Those of the Americas are in `FIRST` (`lineage-colours.ts`), chosen to stand apart from their neighbours on the map and in time.
    - _Likeness to a logo:_ look at a new or changed badge at its real size. A single white letter on a strong colour can look like a company's mark, and then the colour is changed, not the symbol.
    - _Size in the badge_ (`GlyphBadge.svelte`). A sign less than half as wide as it is tall (៛, ؋) may fill more of the badge than others. Latin letters may not: enlarged, the Ruanda-Urundi franc's "f" looked still more like that logo.
    - _Size beside figures._ Two signs are scaled up to the figures' height, as they are single signs like $ and their font draws them small: the som's ⃀, in the font file, as the National Bank's own sign is a capital; and the riel's ៛, by 120% (`--riel` in `app.css`), unless amounts are in Khmer digits. Symbols that are words (лв., сом, د.ع., kr) keep their script's own size.
    - _Cyrillic letters_ are IBM Plex Sans's own, so that лв. and руб. have the weight of the figures. The font also has Bulgarian shapes of them, which browsers use only for text marked as Bulgarian (`lang="bg"`). Only the lev of 1999–2025 is marked so (`symbolLang` in `format/currency.ts`), as print of its time may have лв. with the pointed л and the tall в (both kinds are in use). The levs before it keep the general shapes, which books had up to 1989 and the state gazette up to 1998 at least. The press and shop signs had the Bulgarian ones from the 1970s, but no лв. in them was found before 1998; the evidence is in R-057.
    - _Signs for the badge alone_ (`BADGE_SIGNS` in `scripts/data/overrides.ts`), where the currency's own is a word too long for a badge; amounts keep the word. The Iranian qiran has `Kr`, from its stamps; the tūmān has `ت` and the Ilkhanid dinar a small hook, as Iran's accountants ended those amounts in 1655–6 and 1340. They belong to the accountants' own numerals, so they stay off amounts (the user, 2027-01-02).
    - _Signs drawn for the app_ (`derived-glyphs.ts`), besides the cifrão, the cedi and the old shekel: Lübeck's mark, for "Mk.", after the city's printers; the Danish mark, for "Marck", after a Copenhagen book of 1576 (`danish-mark.ts`); the load of cacao, for 🫘, traced from a drawing of 1923 (`cacao-bale.ts`); the sable skin, for 🐾, drawn freely; the Ethereum symbol, for ⟠, in the proportions of the proposal to encode it; the cowrie of the Western Zhou, for 貝, from a public-domain drawing; and the Egyptian deben's two hieroglyphs, stacked. The cifrão and the load of cacao have a simpler form for the badge, where fine strokes would be lost (the font's feature `ss01`).
    - _Search_ (`catalog.ts`). Full stops and spaces in a symbol don't count, its start is enough, and Cyrillic letters are taken for the Latin ones they look like ("com" finds the som's "сом"). Where many share a symbol, the currencies most looked for (`COMMON`) come first. A digital asset's symbol has to be typed exactly, or "l" would find Litecoin's Ł.
  - **Symbols by era:** a pinned year shows the symbol in daily use then, cited (`SYMBOLS_BEFORE`, `SIGNS_SINCE` in `scripts/data/overrides.ts`): the lira was YTL in 2005–2008 and TL in 2009–2011 before ₺, the rupee Rs before ₹, the ruble руб. before ₽, the hryvnia грн before ₴, the som сом before ⃀; the old ouguiya UM before 2018 (the new one is written MRU, since UM still often means old ouguiyas); the new Gulf signs (⃁ ⃃ ⃄) show from the year they were adopted. The tolar had no symbol of its own (written SIT) and the nuevo peso was N$ (CIA World Factbook 1995 and 1990).
  - **Currencies named in text** (`format/currency-links.ts`, `primitives/CurrencyText.svelte`): a code, name or unambiguous abbreviation in a result, note, step, flyout, source, article or quoted passage opens that currency's details. A name several currencies carried is settled, in turn, by: the currencies the text is about; the page's own currency ("kuna" in the 1941 kuna's article), unless the sentence's years are another's ("in 1995 … one new złoty"); in "replaced the …" and "replaced by the …", the one the lineage says the page's currency replaced or gave way to ("The balboa replaced the Colombian peso in 1904", not the paper peso), where the sentence's years fit it; "the 1990 version of" (or "the 1944 issue of", a year off); a change dated in the sentence ("in 1914 … replaced the German mark", the gold mark; "on 30 April 1992, the Yugoslav dinar ceased", the one that ended that year); the sentence's years, the nearest to the name first, then a year or two off; an ordinal by the currencies' order ("the second Sudanese pound"); "the current"; a sentence in the present tense, the one in use today ("such as the renminbi in the People's Republic"); a change without a year, by the page's own ("the syli replaced the Guinean franc", that of 1959–72); the nearest year in the passage; a year that can only be about one of them, from a year before it began to ten after it ended ("in 2015 … demonetise the Zimbabwean dollar"); the page's own years; and the currency whose own name it is where the others had it only as an article's title or a shared unit ("yen" in 1906, or with no year on a page whose years meet its own). A common word of one currency's own name in the sentence settles it ("the gold standard at the rate previously used by the German mark": the German gold mark). A name several currencies share equally can be settled by the page's country ("Guinea-Bissau adopted the CFA franc": the West African), and one whose years miss the text's by a few by the nearest ("in 1803 … 0.84 Italian lira": Napoleon's of 1806). In a list that shares its last noun ("Spanish, Mexican, and Colombian silver dollars", "the British and Australian pounds") each adjective links as its own name would. A name settled earlier in the same text keeps that meaning where it can't be settled again ("its satellite Italian lira … the new Italian lira"). Years read: "until 1813" is 1812, "since 1953" runs to today, and the year something was founded or born is left out. Otherwise it stays plain ("Chinese yuan" with no year), as does a name whose years in or near the text fit none of them ("the Italian lira" in 1780), a word explained in brackets that isn't the page's ("zloty (Polish: …"), and one that says which ("the new Italian lira") without a year. A code opens its ISO currency, not one of this app's own that shows as the same letters (KRW, not the won of 1905), unless the text is about the older one alone; letters that also stand for something else ("BMC", a coin catalogue; "STD", standard) need an amount or a text about that currency. "First the …, then" is the first currency of that name. The kuruş is a coin of its own to 1843 and the Ottoman lira's hundredth from 1844, and is left plain on the Ottoman and Turkish lira's own pages. Where other sources settle a shared name for one page, it is told by hand: the "CFA franc" on Saint Pierre and Miquelon's is the Central African, and the "Chinese yuan" first based on the Spanish and Mexican dollars is the yuan of 1914, the earliest here. A unit's bare name after "replaced the" or "replaced by the" ("it replaced the escudo at par") is the page's neighbour in the lineage with that unit, if there is only one. A unit's bare name isn't taken where its sentence has no year and the passage's nearest is more than 30 years before the currency began ("gold dobra" in 1380). A name with its years left off ("Korean won") is not taken in another period's sentence, nor any name in a sentence whose years all come more than 30 years before the currency began. Not taken: an article's title about a coin in general ("Thaler", "Dirham", "Gold dinar"), the wage and commodity units' articles, and part of a hyphenated term ("Syro-Lebanese pound").
  - **Year field and slider by finger:** the year steps with the arrow keys, Page Up/Down and its own buttons. On touch screens the slider follows the finger itself: sideways drags move the year, also when the page is zoomed in, and vertical ones scroll. The currency list opens as a sheet sized to what the on-screen keyboard leaves.
  - **High inflation on the slider:** a heavy line under the years with months to choose, a dotted one under those known by the year only.
  - **Source count:** "All sources" counts works (`workKey`): an article or report cited several times, or by section, is one; Wikipedia and publishers' headings aren't counted beside their own works. Beside it, the citations: every use of a source, so one for each data set, each currency change a work supports and each further reference.
  - **Opening the currency list:** each picker's list is built while the page is idle and kept, laid out but clipped away and inert, so opening it only has to show it (about 10 ms on a desktop, 70 ms at 4× CPU throttling; building it on opening took up to 130 ms and 1 s). It follows the pinned year once the year settles.
  - **Slider marks:** a pinned year's slider marks the currency's changeovers (cited lineage: its code changes, what it became, its main predecessor) and the years its fixed rate was reset, read from the annual exchange-rate series (a rate held within 1% against the dollar, sterling, the French franc, the mark or the euro for four years, then a step of 3% or more that held two years: sterling in 1949 and 1967, the CFA franc in 1994). Each is listed in the slider's legend and in the year's spoken value. The legend has the levels on its first line, and "No data", which is no level, with the marks on the second.
  - **One currency, several codes:** a code change that kept the currency's name, usually a redenomination (AFA → AFN at 1000:1, TRL → TRY at 1,000,000:1, BYB → BYR → BYN), is one entry: 25 currencies, 52 codes (`groupEras` in `scripts/data/build-catalog.ts`). A side converts with its year's code, so its units are that year’s: the afghani pinned to 1990 is AFA, and the picker, symbol and result say so ("₹24.04 INR at 2000 prices"), with a cited note on the changeover. A code counts from the year after a changeover made in the second half of a year. An older code still finds its currency in search, and a link naming one opens its currency pinned to that code's last year. Renamed currencies (the cruzeiro and the cruzado) stay separate. Its page shows the pictures of every code, the latest code's first and a shared flag once (the user, 2027-01-02; `joinGalleries` in `src/lib/data/loader.ts`): before that, the earlier codes' pictures were on no currency's page.
  - **Left for later:** see [TODO.md](../TODO.md).

### M4: Offline, polish, resilience
- PWA offline (U7), data packs infrastructure + "download everything" (U8), theming toggle (U6), performance budget enforcement (N1), Attributions & Methodology page (§6.3).
- Monthly historical refresh workflow (N5): **closed as not needed** (2026-12-24). CI has no scheduled jobs (§8), current rates are fetched live (D6), and yearly series change once a year. The refresh is by hand: see the [README](../README.md#refreshing-the-historical-data).
- **Exit:** Lighthouse ≥ 90 across categories on mobile. The offline e2e scenario passes.
- **Status (2026-12-24): done.**
  - **Offline (U7):** a service worker (`src/service-worker`) stores each build whole, under its version. A new build waits until the last page of the old one closes or is loaded again. Data is checked against the SHA-256 its build recorded, so code never gets another build's data: an open page that needs some says that the site has been updated. The single-file build has no service worker.
  - **Packs (U8):** `src/lib/data/packs.ts` is the one list. Add an entry for a new pack, and it is kept, offered in Settings and renewed with the rest. The pictures stored with the site (52 MB) are a separate tick; those on Wikimedia Commons always need a connection.
  - **Budget (N1):** `pnpm perf:budget` in CI, on the scripts and data the first page needs, gzipped (1 KB = 1000 bytes). Before: 180.7 KB and 252 KB. Now 96.3 KB and 140.6 KB, digital assets included (without them 99.0 KB and 130.1 KB, before the first page's scripts were put in one file: `scripts/build/first-page.ts`). Household purchasing power (R-063) took the scripts to 97.7 KB: its checkbox alone is on the first page. On 2026-12-24 the documents behind the signs, which had grown the data to 164.9 KB, moved to the part that loads with the pictures. On 2026-12-28 the scripts went from 99.9 KB to 97.3 KB: what works out the lineage's colours is the build's alone, the digital assets' sign documents load with the pictures, what is said of a link that can't be used and of a currency's earlier codes loads after the page, and `scripts/build/leave-out.ts` leaves out two parts of the libraries that never run in a browser. On 2026-12-28 the scripts went from 97.3 to 90.7 KB: conversions across time (`src/lib/stores/engine.ts`) load with the history they need, and `convert-now.ts` does today's rates until then. The icon sprite, 2.5 MB, was fetched with the page and shared the connection with the history; it now loads once the conversion is shown, and the service worker after it, and the nine most common currencies' icons come with the page in a sheet of 9 KB. The budget counts no images. Later that day they went to 85.2 KB: a pinned year's months, days and ratings (`src/lib/stores/converter-past.ts`) come with the engine, and `leave-out.ts` also leaves out SvelteKit's code for data from a page's server, and `devalue`, for which JSON does. The build stops if a page with scripts gains a server `load`, or the hooks a `transport`, which need them. Load what is new after the page. This doesn't depend on splitting history (M5), which loads on demand.
  - **Lighthouse 13.9.1, mobile, local build served gzipped, three runs each (2026-12-24):** `/`: performance 96, accessibility 100, best practices 96, SEO 90. `/about/sources`: performance 96, the others 100. LCP 2.1–2.3 s, simulated. Performance varies with the machine's load. Best practices loses its points to the RateSudan request, which that site's server blocks from `localhost` (CORS); not checked from the live site.

### M5: Deep history (deferred)
- Pre-1900 currencies and units of account. Long-run price indices and FX (Clio Infra, BoE millennium dataset, GPIH, etc.). Bullion bridge. Region-based economies.
- Packs split by era/region.
- **Exit:** Reference conversions (e.g. 1700 GBP → today, 1600 Dutch guilder → GBP) match published estimates within documented tolerances. Every result shows the correct tier.
- **Status (2026-12-06): started.** Plan and order of work: [research/deep-history-backlog.md](research/deep-history-backlog.md). Done: years before 1000 and BCE (shown as BCE, and CE below 1000), sparse series (anchor points), tier E (§6.3), gold and silver by the troy ounce (`XAU`, `XAG`), a "by weight of metal" method (rates through a metal hub, `AnnualSeries.hub`), the Roman denarius by weight of silver, 211 BCE–300 CE (Nero to Trajan from assays), the solidus by weight of gold, 312–1092, with gold's price in silver in antiquity, an "in wheat" method (Harper's prices for Roman Egypt, the World Bank's from 1960), an "in days of work" method (Harper's Roman wages, 75–174 CE; today, the US federal minimum wage), and an "in barley" method (van der Spek's Babylonian prices, 582–61 BCE, CC0; the World Bank's to 2019). Later (2026-12-07): the Frankish denier, the English penny before 1209, the livre tournois 1258–1795, the drachma and the shekel, and a continuity check in `pnpm data:validate`. "By weight of metal" values the pound by gold from 1717 (its gold standard in practice), with a note saying so, though its figures before 1789 are in silver. Exit tests (golden.test.ts, "M5 exit"): £1 of 1300–1900 inflated to 2016 is within 15% of the Bank of England's preferred CPI for every year checked (1700: £119.33 in 2016 pounds against £129.94, 8% low; the furthest is 1500, 14% low), the tolerance being the difference between independently built long-run indices; a guilder of 1600 converts to pounds by silver (10.08 to the pound), between Wikipedia's 1583 and 1618 guilder values, each matched within 3%. Found on the way (2026-12-07): the UK now uses the ONS's CPI from 1950 (D7BT from 1988, its modelled estimates before; the World Bank's series ran above it in 1974–2001), and Clio Infra's yearly rates for 1771–1870 (BIS's series showed a quarter less inflation there than Clio's or Feinstein's). The Bank of England's long-run data is validation only (licence), so English prices before 1499 need another source.

### M6: Sub-units and high-inflation detail

Spec, data and what is left: [docs/m6-spec.md](m6-spec.md).
- Denomination systems + native entry/display + sub-unit explanations (F10).
- Curated high-inflation episodes, stable-anchor prompts, monthly data, year-month pins (F11, §6.4).
- **Exit:** £sd round-trips correctly. Weimar 1923 and Hungary 1946 conversions work at monthly granularity with appropriate warnings.
- **Status (2026-12-03): implemented.**
  - **Months:** a year pinned inside an episode offers its months, each shaded by its rating, and the last steady year before. `core/monthly.json` (45 economies, 74 currencies, 29 KB compressed) loads only then. Links take `fromYear=1923-06`.
  - **Days:** a calendar under the months, for Germany July 1922–November 1923 and Hungary March 1945–July 1946, on the days the dollar was quoted. Links take `fromYear=1923-11-15`.
  - **Opened:** Germany 1923, Hungary 1945–46, Yugoslavia 1992–93, Zimbabwe 2008 (to mid-November). Nothing is deferred any more.
  - **Sub-units** (`lib/format/subunits.ts`, units as data in each currency's `preDecimal` periods): £2 7s 6d, 7/6, 6½d, Rs 5/4/6, ₶3 6s 8d, 1 15sgr 6pf are read and written in the years that had them, and the note under the result shows the sum. Links keep decimals. The amount style setting switches to plain decimals, and is also beside the conversion when either currency has a style of its own.

### Post-v1 ideas
- Alternative deflators (wages, GDP per capita) as in MeasuringWorth's "relative worth" measures.
- Chart of a value over time across a year range, with tier shading.
- CLI or JSON API reusing `lib/domain`.
