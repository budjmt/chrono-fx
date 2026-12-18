# ChronoFX research context

A self-contained orientation for an agent or researcher starting work on ChronoFX with no other background.
It summarises and links; where it and a linked document disagree, the linked document wins. Written
2026-12-07; check the "Status" line of [spec.md](../spec.md) and the dates in the backlogs for anything newer.

## 1. What the project is for

ChronoFX answers questions such as "what were 50 Deutsche Marks of 1975 worth in today's US dollars?" or "what
would a denarius of 100 CE buy today?", and shows exactly how it got there. Its goals ([spec §1](../spec.md#1-goals))
that matter most for research:

- **Go as far back as the data allows** (G3, D2): the modern era first, then deep history (milestone M5), with
  an unbroken chain from today to 211 BCE as the current target.
- **Be transparent** (G8): every step names its source and carries a reliability tier.
- **Wrong is worse than missing:** a value that can't be sourced is left out, and the app says no rate is
  available ([sourcing-guide](sourcing-guide.md#the-rules-in-brief)).

It is non-commercial (D11), which decides which data licences are usable. There is no backend: a static site
whose data is built ahead of time and committed.

## 2. What it can do now (2026-12-07)

| Area                           | State                                                                                                                                                                                                                                                                                                                                                                                                         |
| ------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Current rates                  | Live from Frankfurter, falling back to fawazahmed0, then a bundled snapshot (spec §6.5).                                                                                                                                                                                                                                                                                                                      |
| Modern history (M2)            | Annual exchange rates and price indices from about 1900, for 393 catalog currencies; redenominations and euro rates as cited lineage links (253).                                                                                                                                                                                                                                                             |
| High inflation (M6)            | Monthly data in 45 economies, days for Germany 1922–23 and Hungary 1945–46, sub-units such as £sd ([m6-spec.md](../m6-spec.md)).                                                                                                                                                                                                                                                                              |
| Deep history (M5, in progress) | Currencies back to the Babylonian shekel; the pound from 1209, the English penny, Frankish deniers, the livre tournois, solidus, hyperpyron, florin, ducat, Venetian and Florentine lire, Spanish dollar, denarius, drachma. No year from 211 BCE to today is without a convertible currency (`checkContinuity` in `pnpm data:validate`). State and plan: [deep-history-backlog.md](deep-history-backlog.md). |
| Not done                       | Offline use and data packs (M4), packs split by era, region-based economies, the Attributions page. See [TODO.md](../../TODO.md).                                                                                                                                                                                                                                                                             |

## 3. Terms

The spec's [glossary](../spec.md#3-glossary) defines currency, unit of account, denomination system, lineage,
redenomination, pinned period, price index, reliability tier and high-inflation episode. Further terms used in
the research notes:

- **Tier** A Official, B Secondary, C Uncertain, D Rough, **E** Order of magnitude (deep history only; not one
  more step below D but "no figure, only a size"). Definitions: [spec §6.3](../spec.md#63-data-governance-and-reliability).
- **Method**: how a conversion crosses time. `itc` inflate then convert; `cti` convert then inflate; `ref`
  through US prices; `metal` by weight of silver or gold; `wheat`, `barley` "in wheat/barley"; `labour` "in days
  of work" (`ConversionMethod` in `src/lib/domain/types.ts`; spec §4.2; deep-history-backlog §1).
- **Hub**: the currency or metal a series is quoted in (`AnnualSeries.hub`; `XAG` for silver, `XAU` gold). FX
  follows hubs until two sides meet; the **bullion bridge** is a hub through a metal.
- **Anchor**: a sparse data point with a span (`AnnualSeries.anchors`), for history that comes as points ("wheat
  at 8 drachmas an artaba, c. 150 CE"); years joined between anchors are rated E.
- **Measures**: units that aren't money but carry value across time: `X-XWT` a hectolitre of wheat, `X-XBL` of
  barley, `X-XWG` a day of unskilled work.
- **Informational link**: a lineage link shown to the user but not converted through.
- **Golden test**: a reference conversion pinned in `src/lib/domain/golden.test.ts`, with its tier.
- **Pass**: a dated section of [m0-data-sources.md](m0-data-sources.md) recording one round of data fixes.

## 4. Method

- **Calculation:** [spec §4.2](../spec.md#42-calculation-model). Move the amount through time with one economy's
  price index and convert at annual-average rates, following lineage at fixed legal ratios. Both orders are
  computed; the result shows the range between them and the weakest tier used.
- **Deep time:** chaining price indices over centuries means little, so before about 1500 the app converts by
  weight of metal, by grain, or by days of work, using sparse anchors. The gold:silver ratio by period joins gold
  money to silver money.
- **Sourcing:** [sourcing-guide.md](sourcing-guide.md) is the method for every data change: preference order of
  sources, how to settle disagreements (compare year-on-year changes, neighbours on the same anchor, official
  against market, units), how to transcribe printed tables from page images, how to quote and cite, how to rate.
- **Every curated fact is quoted.** Entries in `curation.ts`, `overrides.ts`, `lineage.ts`, `older-currencies.ts`
  and `sources/ancient.ts` carry a citation with a verbatim quote that `pnpm data:citations` finds in the source
  (web pages, Wikipedia, and PDFs held in `.cache/books/`, `BOOKS` in `cite.ts`).

## 5. Data sources

The full list, with licences, units and what was done with each, is [m0-data-sources.md](m0-data-sources.md);
the registry the build uses is `SOURCES` in `scripts/data/sources/index.ts`, and the context shown to users is
`src/lib/data/source-context.ts`. The main ones:

- **Modern series:** World Bank (FX and CPI from 1960), BIS (long CPI and FX), Eurostat, IMF (WEO, par values),
  UK ONS (CPI from 1950), Brazil's central bank, the UN national accounts.
- **Long-run:** Clio Infra (CC0; FX and inflation before 1960), the Federal Reserve's _Banking and Monetary
  Statistics_, League of Nations and UN statistical yearbooks, the two Germanies' yearbooks, Reinhart–Rogoff
  (exchange rates and parallel premia), Penn World Table, US Mint reports (gold and silver).
- **Deep history:** Allen–Unger Global Commodity Prices (CC0), Harper's Roman Egypt prices (DARMC), van der
  Spek's Babylonian prices (CC0), Wailly 1857 (livre tournois), Devroey 2015 (Frankish deniers), Morrisson and
  Cheynet (Byzantium), Malanima (Italian lire), Wikipedia (quoted, tier B), and papers listed in `BOOKS`.
- **Used for checking only, never shipped:** the Bank of England's _Millennium of Macroeconomic Data_,
  MeasuringWorth, Jordà–Schularick–Taylor, Measuring the Medieval Islamic Economy (licence terms).
- **Not usable:** the Global Macro Database (no redistribution).

## 6. Data formats

| What                                  | Where                                                                                                                        | Shape                                                                                                                                                                           |
| ------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Built data (committed, generated)     | `static/data/core/{catalog,history,monthly,summary,details}.json`, `static/data/rates/latest.json`, `static/data/index.json` | Types in `src/lib/domain/types.ts`: `Catalog`, `History` (`sources`, `economies`, `lineage`, `fx`, `cpi`, `notes`, `episodes`), `Monthly`, `Summary`, `Details`, `RateSnapshot` |
| Annual series                         | `history.fx[id]`, `history.cpi[economy]`                                                                                     | `AnnualSeries`: `start`, dense `values` with `null` gaps, `segments` (`[from, to, source, tier, note]`), optional `hub`, `anchors`, `reach`                                     |
| Lineage                               | `scripts/data/lineage.ts`                                                                                                    | `link(from, to, date, ratio, tier, cite)`; ratio is old units per new; date only as precise as the source                                                                       |
| Curated corrections and facts         | `scripts/data/curation.ts`, `overrides.ts`, `older-currencies.ts`                                                            | Lists of entries, each with `cite` (see the table in sourcing-guide, "Wikipedia and other quotable texts")                                                                      |
| Transcribed and derived source tables | `scripts/data/sources/*.ts`, `*.json`, `wailly-1857.txt`; derivation scripts in `scripts/data/derive/`                       | One module per source; yearbook prices in `YEARBOOK_CPI` (`source`, `where`, `values`, `tier`, `scope`)                                                                         |
| Citations                             | `scripts/data/cite.ts` (`wiki`, `factbook`, `book`, `DOCS`, `BOOKS`), `citations.ts`                                         | `Reference` (APA 7, D12)                                                                                                                                                        |
| Caches (gitignored)                   | `.cache/sources/`, `.cache/books/`, `.cache/catalog/`, `.cache/pictures/`                                                    | Downloads and PDF text extracts; never committed                                                                                                                                |
| Research proposals                    | `docs/research/investigations/<ID>-<slug>/`                                                                                  | Plain tables in Markdown or CSV, with a column for the quote and page ([PROTOCOL.md §5](PROTOCOL.md#5-evidence-and-deliverables))                                               |

## 7. Known limitations

- Historical figures are estimates, not financial-grade data. Against today's dollar, the two methods differ by a
  median factor of 1.27 for 1913, 1.61 for 1960 and 1.19 for 2000 (spec §4.2).
- Exchange rates for 1946–49 cover only about 26–62 currencies; many gaps remain before 1950 (data-backlog §5).
- Official rates under exchange controls are rated C where evidence shows the market differed; after 1998 that
  rests on a quoted list, which has gaps (data-backlog §3).
- Clio Infra blanks before 1913 are taken as 0% inflation (rated C).
- Several countries' price series stop before today (rated D); several current rates are official only
  (Sudan, Cuba, North Korea and others), so conversions through prices to today can be several times too high.
- Outside the UK, the World Bank's CPI hasn't been checked against national statistics offices (the UK's was
  0.5–2.5 points a year off over 1974–2001).
- Deep history is coarse by design (tiers D and E). Gold money can't meet silver money for 651–1146 (no shipped
  gold:silver ratio), nor for 200–47 BCE and 100–300 CE.
- Many deep-history sources are copyrighted or held only as PDFs in one person's `.cache/books/`; a citation check
  on another machine reports such a book as not held.

## 8. Outstanding research

Actionable tasks, with IDs, priorities and acceptance criteria, are in [BACKLOG.md](BACKLOG.md). The largest
themes:

1. Honest tiers for the modern era: checking series rated A against national sources, and quotes for
   exchange-control periods after 1998.
2. Filling exchange-rate and price gaps for 1914–1960 and for dissolved states.
3. M5: reference conversions for its exit test, the gold:silver ratio before 1150, wages and prices for the
   medieval and Roman stretches, and legal links for parallel chains (the ryō, the pound Scots, the akçe).

## 9. Where things are

| Path                                                                                   | What                                                                                           |
| -------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------- |
| `AGENTS.md`, `CLAUDE.md`                                                               | Agent instructions                                                                             |
| `docs/spec.md`, `docs/m6-spec.md`                                                      | Specification                                                                                  |
| `docs/research/`                                                                       | Research: this file, the protocol, backlogs, the sourcing guide, the M0 notes                  |
| `docs/research/m5/`                                                                    | M5 research reports (2026-12-06), the model for new reports                                    |
| `docs/research/investigations/`                                                        | One folder per research task in progress or done                                               |
| `docs/research/incoming/`                                                              | Material from outside the repository (Deep Research or Claude Cowork reports), not yet triaged |
| `docs/research/doc-grades.md`, `docs/doc-scoring.md`                                   | Each currency page's documentation grade, and the rubric                                       |
| `docs/currency-audit-report.md`, `docs/currency-*.json`, `docs/currency-pictures.html` | The picture, sample-value and symbol audit (2026-12-05/06) and its review page                 |
| `scripts/data/`                                                                        | The data pipeline; `sources/` loaders and transcriptions                                       |
| `scripts/pictures/`                                                                    | The picture harvest and review                                                                 |
| `src/lib/domain/`                                                                      | The conversion engine; `golden.test.ts` and `golden-months.test.ts`                            |
| `src/lib/data/source-context.ts`                                                       | What the app tells users about each source                                                     |
| `.claude/agents/`                                                                      | Read-only reviewer agents (auditor, i18n reviewer)                                             |
