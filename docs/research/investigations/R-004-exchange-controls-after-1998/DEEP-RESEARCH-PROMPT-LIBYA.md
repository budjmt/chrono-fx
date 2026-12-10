# R-004 · Libya exchange controls, 2016–2020

Prepare a standalone source report for ChronoFX, a historical currency and purchasing-power converter. You have no repository access. Use the supplied baseline and return Markdown plus an inline CSV under the title `R-004 · Libya exchange controls, 2016–2020`. Suggested filename is `2026-12-09-R-004-libya.md`.

## Decision and baseline

Decide whether each of five historical official LYD/USD observations should retain its grade, be regraded, gain a stronger provenance note, or be reviewed for a separately sourced rate. The app quotes dinars per USD. Baseline at revision `844ba8c`, history `history-eadc6b0213b9` is the World Bank annual official series PA.NUS.FCRF. There are no shipped LYD monthly FX observations. Current annual data:

| Year | Official LYD per USD | Tier |
| --- | ---: | --- |
| 2016 | 1.39037 | A |
| 2017 | 1.39382 | A |
| 2018 | 1.36497 | A |
| 2019 | 1.39826 | A |
| 2020 | 1.38867 | C |

The 2020 note currently uses a secondary summary of the 2021 devaluation. The app keeps nominal official series when an indicative market figure has inadequate sources or reuse terms, but marks materially restricted quotes. Grades are A Official, B Secondary, C Uncertain, D Rough and E Order of magnitude. Official provenance does not establish access to the official rate. Restore neither live rates nor later years within this assignment. Use January 2021 only to delimit the regime.

## Evidence to retrieve

- Read [IMF 2023 Article IV](https://www.elibrary.imf.org/view/journals/002/2023/201/article-A001-en.xml) and [Selected Issues](https://www.elibrary.imf.org/view/journals/002/2023/202/article-A001-en.xml), including the source for the parallel series or charts. The 1.44 and 9 figures in the narrative are initial comparison leads. Confirm their quote direction and dates before computing a premium. Identify any more granular data source behind a chart and the dates of data collection.
- Recover contemporaneous Central Bank of Libya circulars, IMF AREAER entries and dated World Bank economic monitors covering permitted bank purchases, importer letters of credit, card/household allowances and cash availability. Locate the 2018 levy orders and changes through 2020. Date the effective boundary, verify who paid the levy and whether the advertised, actually charged and exempt rates differed. Distinguish parallel cash dealers by location and direction when available. Institutional division may matter to how the source defines the market.
- For every proposed annual value, require an expressly comparable annual average or a reproducible aggregation from documented observations. For dated quotes preserve the actual observation date and frequency and keep them as context. Avoid converting chart points to purported tabular precision or using a year-end rate as a year average. Obtain relevant redistribution terms and distinguish factual quotations, images and datasets. Record failures and named alternatives without bypassing access controls.

## Deliverables and acceptance

1. Disposition for each of 2016–2020. Return a CSV with year, quote date or period, geography, access class, frequency, published basis and direction, normalised LYD/USD where justified, source locator, licence and confidence. Document independent comparison or consistency check for every proposed change.
2. Distinguish the untreated official exchange rate, the tax-inclusive official cost for a specified transaction class, and the parallel cash quote. For the same date/period provide formula and percent difference only where bases align. If a market series is insufficient, give a concrete grade or note proposal for the official entry with its precise regime boundaries.
3. Give at least two 100 USD examples with current amounts, any proposed comparison amounts and absolute and percentage changes. Count grade changes, value changes and added verified observations separately. Explain any failure to quantify and identify risk to currently correct official quotes. Include recommended checks on 2020/2021 behaviour and other dates at the edge of scope.
4. Include original source links, an exact page/table or short excerpt for each material claim and a rights/access register. Cite figures rather than reproducing source tables where rights are unclear. Keep the report and CSV usable without repository access.
