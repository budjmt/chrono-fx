# Decisions for the ChronoFX research pilots

[Additional dated evidence by type and region](DENSITY.md)
[Review choices and exceptions, 2026-12-23](REVIEW.md)

Codex · 2026-12-22 · local main `848b4769`. The links lead to implementation handoffs,
with the source records in each report. All choices below are provisional. This review
changes no production files. Retain the existing default conversion in every case.

## Research order

Reordered 2026-12-22. This is the investigation sequence. Production changes remain outside scope.

1. [Japanese mon](MON.md). Check Kyoto 1261–1360 and 1411–1420 against dated exchange evidence.
2. [Made Beaver](../R-144-fur-textiles/FOLLOWUP.md). Compare post tariffs across dates.
3. [Salt and specialised metal money](../R-146-metal-salt/FOLLOWUP.md). Verify regional quotes and redemption terms.
4. [Textile currencies](../R-144-fur-textiles/FOLLOWUP.md). Trace dated cloth standards and transactions.
5. [Tobacco money](../R-142-tobacco-notes/HANDOFF.md).
6. [Ancient skilled labour](EXTENSIONS.md#other-carpenter-evidence).
7. [Emergency currencies](../R-147-emergency-labour/HANDOFF.md).
8. [Clearing currencies](../R-145-clearing-units/HANDOFF.md).

[Historical currency usage spans and dated valuations](USAGE.md)

## Time coverage

### One reference series per purchasing-power measure

Use the [revised research handoff](GAPS.md) and [1,743 periods](data/timeline.csv)
for these four measures. Keep market names, original periods and model flags visible.
Land and rent remain at the earlier pilot stage, on hold by request. The user lifted the hold on
household PPP on 2026-12-24, and it is now an option of its own ([R-063](../R-063-alternative-purchasing-power-measures/HANDOFF.md#integration-2026-12-24)).

| Measure | Proposed timeline and region | What the dates mean |
| --- | --- | --- |
| **Rice** | China 961–1260, 1361–1410, 1421–1600. Kyoto, Japan 1261–1360 and 1411–1420. Japan 1601–1867 → Korea 1868–1870 → Japan 1871–1959 → Bangkok, Thailand 1960–2025. | 486 price periods. Chinese decades and Kyoto twenty-year averages. Kyoto mon have no FX route. Some Japanese wartime figures are provisional. |
| **Electricity** | New York City 1882–1919 → US residential 1920–2025. | 121 periods. Two lamp-hour equivalents, six interpolations in 1884–1889, then tariff periods from 1890 and published annual averages from 1920. |
| **Carpenter pay** | Athens 409/408 BCE. Southwark 1208–1209. England 1263–1702 → Portugal 1703–1910 (Lisbon, Porto, Évora) → Chicago 1911–1970 → Toronto 1971–2025. | 369 periods including Athens and Southwark. English period averages, one remaining interpolation in Lisbon in 1763. |
| **Bread** | London with English building wages 1259–1263 → London 1264–1817 → England 1818–1869 → Sydney, Australia 1870–1912 → US cities 1913–1970 → UK 1971–2016 → Canada 2017–2025. | 767 years. Five backcasts and published predictions in 1264–1544, then compiled loaf and weight prices from 1545. |

The [local Korean series](data/korea-rice.csv) covers 1713–1910 except 1729, 1737 and 1818.
[Seasonal evidence](GAPS.md#southern-korea-seasonal-rice) adds separate mixed-grade comparisons for 1729 and 1737.
[US carpenter medians](data/employee-medians.csv) cover each May from 2016 to 2025.

### Local series, individual observations and PPP

These are the earlier pilots and alternative local choices. Use the table above for reference
coverage. Ranges include both endpoints. Dates joined by “and” are separate observations.

| Type | Market or instrument | Dates | Scope |
| --- | --- | --- | --- |
| **Land** | [Spanish arable land](data/levels.csv) | 2023 and 2024 | Two annual sale prices per hectare |
| **Rent** | [England one-bedroom private rent](data/levels.csv) | 2015-01 to 2026-11 | 143 consecutive months in one release |
| **Bread** | [US white pan bread](../R-149-rice-bread/data/annual.csv) | 1980–2024 | 45 complete years |
| **Bread** | [England, per pound](../R-149-rice-bread/REPORT.md#historical-checks) | 1818–1869 | 52 annual prices await confirmation of the retail basis. |
| **Bread** | [London, four-pound loaf](../R-149-rice-bread/REPORT.md#historical-checks) | 1914-07 and 1929-11-01 | Two separate loaf prices |
| **Rice** | [US long-grain white rice](../R-149-rice-bread/data/annual.csv) | 1980–1999, 2003–2019, 2021–2024 | 41 complete years. Missing months exclude 2000–2002 and 2020. |
| **Rice** | [Osaka glutinous rice](../R-143-agricultural-accounts/data/osaka.csv) | 1818–1867 | 50 annual prices per Kyoto rice koku. Exclude the 1868 currency transition and 1869–1871. |
| **Energy** | [US retail electricity](../R-149-rice-bread/data/annual.csv) | 1979–1984, 1986–2024 | 45 complete years. Partial 1978 and 1985 excluded. |
| **Skilled labour** | [US carpenter earnings](data/levels.csv) | 2021-05 and 2023-05 | Two median hourly wage estimates |
| **PPP** | [Household PPP](../R-063-alternative-purchasing-power-measures/data/benchmark.csv) | 2021 only | Germany, India, Japan, Portugal, UK and US. The [1990–2025 source extract](../R-063-alternative-purchasing-power-measures/data/alternative-deflators-review.md) has wider coverage than the reviewed comparisons. |

All three US annual product series stop at 2024 because [October 2025 is missing](../R-149-rice-bread/REPORT.md#us-retail-pilot).
The annual coverage is derived from rows with twelve monthly observations.

### Commodity money and accounts

See [overall usage](USAGE.md) for the broader historical bounds. The
dates below refer to evidence for individual examples. They include
publication periods where transaction years are unavailable.

| Type | Market or instrument | Dates | Scope |
| --- | --- | --- | --- |
| **Tobacco** | [Virginia tobacco](../R-142-tobacco-notes/REPORT.md) | 1755-11-08 and 1758-10-12 | [Statutory examples at signature](../R-142-tobacco-notes/EXTENSION.md). The 1730 inspection rules and 1759-08-10 disallowance supply context. |
| **Tobacco** | [Maryland tobacco](../R-142-tobacco-notes/REPORT.md) | 1761 and 1764–1769 | One Rock Creek sale then inspectors’ accounting. [Separate note rules](../R-142-tobacco-notes/EXTENSION.md#maryland-transfer-notes) in 1747, 1787 and 1789. |
| **Barley** | [Girsu barley](../R-143-agricultural-accounts/REPORT.md#girsu) | Š 31 to IS 4, 35 regnal years | Two checked receipts and [the regnal accounts](../R-143-agricultural-accounts/HANDOFF.md). No absolute calendar year assigned. |
| **Fur** | [Fort Albany, Made Beaver](../R-144-fur-textiles/REPORT.md) | 1733 | One post tariff |
| **Fur** | [Canadian posts and traders](../R-144-fur-textiles/FOLLOWUP.md) | 1706, 1714–1715, 1740, 1795 and circa 1809 | Separate tariffs. [Athabasca](../R-144-fur-textiles/LOCAL.md#athabasca-route-published-1909) is dated by publication only. |
| **Textiles** | [Ethiopian markets](../R-144-fur-textiles/LOCAL.md#ethiopian-cloth-and-lugh) | 1770s to 1905–1906 report | Separate cloth sizes. Lugh remains undated. |
| **Textiles** | [Iceland, vaðmál](../R-144-fur-textiles/REPORT.md) | Undated | Legal cloth standard. No dated sale. |
| **Salt** | [Salt bars](../R-146-metal-salt/REPORT.md) | 1841–1842 visit | One frontier purchase, exact date unknown |
| **Salt** | [Ethiopian markets](../R-146-metal-salt/LOCAL.md) | 1805 to early 20th century, scattered | Separate route, regional and seasonal rates. [Earlier evidence](USAGE.md#ethiopian-salt) uses different counter-units. |
| **Metal** | [Ethiopian iron](../R-146-metal-salt/LOCAL.md#ethiopian-iron) | Medieval account to early 20th century | Distinct objects and regions. |
| **Metal** | [Nigerian manillas](../R-146-metal-salt/REPORT.md) | 1948-10-01 to 1949-03-31 | [Assembly text](../R-146-metal-salt/FOLLOWUP.md) corroborates the schedule. Image and amendments unchecked. |
| **Metal** | [Kissi pennies](../R-146-metal-salt/REPORT.md) | 1891 and 1923 in Liberia. Guinea lots in 1910, 1930 and 1938–1939 | [Liberian market accounts](../R-146-metal-salt/LOCAL.md) and separate Guinea valuations |

### Issued money, service credits and clearing units

| Type | Market or instrument | Dates | Scope |
| --- | --- | --- | --- |
| **Indexed money** | [Hungarian tax pengő](../R-141-tax-pengo/REPORT.md) | 1946-01-01 to 1946-07-31 | 212 daily accounting factors. Private dollar quotes cover July only, excluding the four Sundays. The forint changeover is 1946-08-01. Note use through 1946-09-30 adds no price observations. |
| **Emergency money** | [Worms emergency issue](../R-147-emergency-labour/REPORT.md) | Issued 1923-10-15, printed expiry 1924-04-01 | Face value at issue only. Redemption unverified. |
| **Labour notes** | [London labour exchange](../R-147-emergency-labour/REPORT.md) | 1832-09 | Gross value. [Fee conflict and later designs](../R-147-emergency-labour/COVERAGE.md). [Note dated 1832-09-17](../R-147-emergency-labour/HANDOFF.md) |
| **Time credits** | [Timebanking UK](../R-147-emergency-labour/REPORT.md) | 2026-12-22 | Date the service exchange rules were checked |
| **International clearing** | [Transferable rouble](../R-145-clearing-units/REPORT.md#transferable-rouble) | 1964–1990 general system. 1968-12-03 and 1981-01-20 | Effective dates for the railway agreement and amended bank charter. No market rate series. |
| **International clearing** | [Asian Clearing Union](../R-145-clearing-units/REPORT.md#asian-clearing-union) | Pakistan’s 2016 manual and 2016-07-28 circular | Historical settlement examples. The euro channel began 2009-01-01 and was suspended 2016-07-28. Dollar instructions continued on that date. [2020 adds yen](../R-145-clearing-units/HANDOFF.md), with euro still suspended. |

### Digital assets

The [daily USD closes](../R-148-digital-assets/data/pilot.csv) run without gaps from each
first price through **2026-12-21**. All eight overlap from **2020-04-10**. The separate
[Kraken comparison](../R-148-digital-assets/data/verification.csv) covers 2025-01-01 to 2026-12-21 only.

| Type | Asset | First UTC day | Last UTC day |
| --- | --- | --- | --- |
| **Cryptocurrency** | Bitcoin (BTC) | 2010-07-18 | 2026-12-21 |
| **Cryptocurrency** | Litecoin (LTC) | 2013-04-01 | 2026-12-21 |
| **Cryptocurrency** | Dogecoin (DOGE) | 2014-01-23 | 2026-12-21 |
| **Cryptocurrency** | XRP | 2014-08-15 | 2026-12-21 |
| **Cryptocurrency** | Ether (ETH) | 2015-08-08 | 2026-12-21 |
| **Cryptocurrency** | Solana (SOL) | 2020-04-10 | 2026-12-21 |
| **Stablecoin** | Tether (USDT) | 2014-10-06 | 2026-12-21 |
| **Stablecoin** | USD Coin (USDC) | 2018-09-28 | 2026-12-21 |

## What to implement first

| Order | User question | Proposed scope | Decision to revisit |
| --- | --- | --- | --- |
| 1 | What did the same quantity cost? | [Combined series](EXTENSIONS.md) for bread, rice and electricity. Retain [US city prices](../R-149-rice-bread/HANDOFF.md) as a local option. | Show both markets and changes in price basis. Never fill an absent year. |
| 2 | What did the same local service or asset cost? | Use the [carpenter timeline](EXTENSIONS.md). Hold the 11 England rent years and 14 Spanish land years. Preserve 143 rent months. | Keep rent, outright purchase, billed energy and employee earnings distinct. Show a local quantity alone if the other end is incompatible. |
| 3 | What would support similar household spending elsewhere? | [R-063](../R-063-alternative-purchasing-power-measures/HANDOFF.md) covers six participating economies in 2021. Require place at each end, including for two euro amounts. | Hold lifted by the user, 2026-12-24. Built for 1990–2025 with period currency, participation and release checked, and across years by each place's own consumer prices ([integration](../R-063-alternative-purchasing-power-measures/HANDOFF.md#integration-2026-12-24)). |
| 4 | What was a fixed digital holding worth at the close? | [R-148](../R-148-digital-assets/HANDOFF.md) covers BTC, ETH, DOGE, LTC, XRP, SOL, USDC and USDT. Use observed prices for both stablecoins. | Present asset price moves separately from monetary inflation. Review the spec exception and non-commercial distribution terms before integration. |
| 5 | Which historical comparisons can be demonstrated? | [R-143](../R-143-agricultural-accounts/HANDOFF.md) supports 50 local Osaka observations. [R-141](../R-141-tax-pengo/HANDOFF.md) supports the Hungarian changeover. | Keep rice assessments separate from actual deliveries. Use the central bank value for the changeover. Hold full daily tables for rights review. |

## Where an example is the right scope

| Subject | Enable as a named example | Keep unavailable |
| --- | --- | --- |
| [R-142 · Tobacco](../R-142-tobacco-notes/HANDOFF.md) | Virginia legal option, Maryland sale lot and inspection accounts | Generic note redemption, gross weight, sterling and onward exchange |
| [R-143 · Barley](../R-143-agricultural-accounts/HANDOFF.md) | Girsu receipts P111470 and P111486 in their own terms | General barley rate, inferred interest and cross-period silver |
| [R-144 · Fur and cloth](../R-144-fur-textiles/HANDOFF.md) | Fort Albany combs, fish-hooks or feathers. Icelandic legal cloth standard | Disputed goods, raw pelts, ungraded cloth, modern silver and cash |
| [R-145 · Clearing](../R-145-clearing-units/HANDOFF.md) | Eligible historical ACU funding and repatriation. Explain transferable rouble accounts | Open-market FX, domestic rouble parity and suspended settlements |
| [R-146 · Metal and salt](../R-146-metal-salt/HANDOFF.md) | Frontier salt purchase. Explain iron money and withdrawal by type | Shoa resale, scrap value, Kissi cash and manilla redemption pending page verification |
| [R-147 · Emergency and labour](../R-147-emergency-labour/HANDOFF.md) | Municipal face value, assessed goods and time-bank service hours | New national currency, cash redemption, wages and indefinite acceptance |

## Further evidence from 2026-12-23

Use [the price and wage additions](GAPS.md#southwark-12081209) and
[historical usage review](USAGE.md) ahead of the initial commodity examples.
The eight assets have [complete-year means](../R-148-digital-assets/data/full-years.csv).
The [US matched months](../R-149-rice-bread/data/matched-months.csv) and
[conditional Osaka calculations](../R-143-agricultural-accounts/HANDOFF.md)
are separate research options.

## Review checks

Run this [offline check](data/review.py) from the repository root. It exercises the handoff
examples and rejection rules without fetching data or changing the checkout.

```sh
python3 -I docs/research/investigations/R-150-comparable-measures/data/review.py
```

To recheck sources as well, follow the individual reports. The saved inputs are required.

For a price level, retain the original quantity, unit, place, date precision and market definition.
For a legal or accounting example, require scope, authority and direction. Do not let examples
become intermediate exchange rates. No generic conversion code is proposed for any of the
examples. A failed lookup should explain the missing evidence.

[Research scripts](data/) exercise the local cases and price comparator. From the repository
root use `python3 -I` with the following paths relative to docs/research/investigations.
The reports document the pinned caches and retrieval instructions. Refreshes of source data
may require a new baseline. The scripts write research extracts only.

| Folder | Run in order |
| --- | --- |
| R-063-alternative-purchasing-power-measures/data | compare.py, benchmark.py |
| R-141-tax-pengo/data | check.py |
| R-146-metal-salt/data | redemption.py (provisional schedule only) |
| R-148-digital-assets/data | check.py, options.py, verify.py |
| R-149-rice-bread/data | prices.py, quantity.py |
| R-143-agricultural-accounts/data | check.py after R-149 |
| R-150-comparable-measures/data | levels.py after R-149, check.py, local_examples.py |

The arithmetic tests check proposed rules against the fixtures. A passing test does not
resolve source conflicts or grant permission to publish a dataset. At integration record
method choices in spec §§2 and 4, material decisions in §9, data provenance and licence in
m0-data-sources.md and any dated tax pengő behaviour in m6-spec.md. Preserve existing FX,
CPI, wage and historical results in the application tests.
