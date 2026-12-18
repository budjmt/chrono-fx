# ChronoFX research execution plan

Prioritisation starts from revision `844ba8c` and the [orientation audit](orientation-2026-12-07.md).
All 63 backlog IDs have briefs. These are commissioning recommendations. Claims, owners and task status live
in [BACKLOG.md](BACKLOG.md). Each brief identifies a first assignment, how to check it and where to stop.

## Workflow review

The existing backlog, source notes and dated reports give the operation its scope and evidence standard.
The repository already defines independent source review and implementation ownership. The handoff was
missing populated briefs, single-file external prompts and a ranked queue. The protocol now explains how
to record a local claim without Git authorisation, keep production files read-only, verify an incoming
report before handoff, and work around dependencies that affect only part of a task. The templates ask for
exact evidence locators, quantitative impact and a regression assessment.

The [orientation backlog proposals](orientation-backlog-proposals-2026-12-07.md) retain older gaps and
possible new tasks. The briefs retain the existing IDs. R-031 starts from the existing
golden tests, R-014 starts from refreshed wartime counts, and R-060 starts from the catalogued 1944
Greek note and union coins. The Claude reviewer definitions still describe A–D, while the specification
and the Deep Research prompts include E for deep history. That documentation discrepancy is also in
the orientation audit.

## First five to commission

| Order | Task                                                               | First commission                                                                                       | Research output                                                                                            |
| ----- | ------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------ | ---------------------------------------------------------------------------------------------------------- |
| 1     | [R-005](investigations/R-005-lineage-date-precision/TASK.md)       | Codex. Audit the 12 named lineage links against their cited precision.                                 | One disposition per link, with effective date and source, or a proposal to reduce precision.               |
| 2     | [R-002](investigations/R-002-spain-1946-48/TASK.md)                | Deep Research, then Codex. Establish which Spanish rates applied to each transaction class in 1946–48. | A dated regime table, recommendation and tier for each year, and the 1949 seam check.                      |
| 3     | [R-003](investigations/R-003-controlled-official-rates/TASK.md)    | Codex. Poland 1979–84 and Hungary 1968–84.                                                             | A controlled-rate evidence register covering all 23 years and exact supported rating intervals.            |
| 4     | [R-004](investigations/R-004-exchange-controls-after-1998/TASK.md) | Codex. Nigeria 2016–23 and Argentina 2019–21.                                                          | A year-by-year control and premium assessment with dated quotes and interval recommendations.              |
| 5     | [R-001](investigations/R-001-national-cpi/TASK.md)                 | Codex. US and Canada, 1960 to their latest common completed year.                                      | A reusable annual comparison, flagged runs and evidence for each known difference in definition or source. |

The five can start independently. If running across separate checkouts, coordinate task ownership and write
to separate investigation folders. Record shared source leads once and link to them from the other task.
R-062 has completed its first baseline pass. Its remaining gaps and the R-031 benchmark recommendations can be reviewed independently.

## Deep Research commissioning

These commissions can go to ChatGPT Deep Research or Claude Cowork.

Use the [complete commissioning queue](DEEP-RESEARCH-QUEUE.md) for the current submission order,
standalone prompts and later evidence dependencies. It accounts for all 63 backlog IDs. One active
commission is enough, and the first two can run independently.

## Current verification and extraction queue

Local follow-through is ordered by readiness and expected utility.

The WSL follow-up timer exited successfully at **03:00:00 Eastern on 2026-12-09**.
The resumed work produced the six review records below.

- [R-023 Taiwan CPI](investigations/R-023-taiwan-dgbas-cpi/HANDOFF.md). Verify integration of 67 direct official annual levels and the 1959 deflator splice.
- [R-015 Yugoslav annual rates](investigations/R-015-yugoslavia-long-series/NBS-1994-2000-REPORT.md). Review the 2,529 matched dates and the 2000 transaction-rate note.
- [R-027 Yugoslav daily rates](investigations/R-027-episode-months-and-yugoslav-days/HANDOFF.md). The 37 same-date cross rates are candidates pending source definition and rights.
- [R-001 US and Canadian CPI](investigations/R-001-national-cpi/HANDOFF.md). The pilot found no substantial growth discrepancy. Continue with the remaining countries after review.
- [R-007 early price outliers](investigations/R-007-extreme-price-moves/HANDOFF.md). The Thai source table reproduces the shipped proxy. China and Colombia benchmarks identify cases for further review.
- [R-012 Brazil FX](investigations/R-012-brazil-imf-factor/HANDOFF.md). The scale disparity is reproduced and an unsent provider query seeks its cause.

- [R-004 Nigeria and Argentina](investigations/R-004-exchange-controls-after-1998/HANDOFF.md). The WDI values match all eleven shipped official observations at their precision. Review the proposed reliability downgrades.
- [R-021 Gibraltar and East Germany](investigations/R-021-economies-without-prices/HANDOFF.md). The official workbook yields 53 full Gibraltar years for review. The narrow DDR household index remains a benchmark.

- [R-011 Taiwan exchange](investigations/R-011-doubtful-midcentury-rates/HANDOFF.md). Review eight historical FX grades. The 1957 IMF period-average corroborates the monthly arithmetic but differs from the shipped PWT measure.
- [R-018 Belgian and Greek prices](investigations/R-018-pre-1945-price-joins/HANDOFF.md). Review Belgium’s endpoint benchmark and hold the two Greek pre-reform observations until price-break endpoints are handled correctly.
- [R-036 English prices](investigations/R-036-medieval-english-cpi/HANDOFF.md). The original Rogers annual wheat table now covers all seven pilot decades. Keep the tier and widen the category evidence before changing the index.

- [R-014 Albanian and Bulgarian exchange](investigations/R-014-wartime-regional-fx-gaps/HANDOFF.md). Review the 1948 Albanian fixed rate and the partially covered 1947 fixing; distinguish Bulgaria’s complete selling-bills series from its dated official quotations.
- [R-013 Japan and Thailand](investigations/R-013-asian-fx-gaps/HANDOFF.md). Keep the ten generic gaps. Complete the provenance and month coverage of the Bank of Thailand’s 1947 market-rate table before proposing an annual result.

- [R-015 Yugoslavia](investigations/R-015-yugoslavia-long-series/HANDOFF.md). Review nine published official book-money annual rates separately from the later settlement series. Household price evidence for 1952–55 needs a methodological join check. The 1994–2000 parallel-rate packet remains open.
- [R-016 Liberia](investigations/R-016-liberia-market-rates/HANDOFF.md). Review the proposed 1995–96 regrade and the Liberty-dollar basis of the 1997 rate. The 1995 IMF mission and historic central-bank or dealer observations remain acquisition targets.

- [R-020 missing files](investigations/R-020-missing-source-discovery/HANDOFF.md). Review the six-year Italian price bridge and the controlled official 1946 Czechoslovak rate. The Hungarian, Romanian, Bulgarian and Polish leads have separate acquisition steps.
- [R-043 parallel chains](investigations/R-043-parallel-chain-feasibility/HANDOFF.md). Review the thaler benchmark and Ethiopian legal note, then the Muscovite specimen and local data. For Venice, acquire the local basket and dated exchange units.

Three currency investigations have partial handoffs for review.

- [R-038 ryō](investigations/R-038-japanese-ryo/HANDOFF.md). The 1871 facsimile confirms 1:1 nominally. A normal app lineage also resolves after reform, when instrument-specific redemption is required. Gold issues and Osaka prices have separate evidence.
- [R-040 pound Scots](investigations/R-040-pound-scots/HANDOFF.md). The 1707 statute establishes a common coin standard, and 12:1 is supported as an account rule. The 1708 proclamation defines separate coin and bank cutoffs. The 1706–08 price rows remain an acquisition item.
- [R-042 Mughal rupee](investigations/R-042-mughal-rupee/HANDOFF.md). The Company coin standard, named Sicca terms, ten historical alloys and local grain benchmarks are verified at their applicable evidence levels. Paired weights and extended series remain open.

Earlier partial handoffs remain available for review.

- [R-047 denarius silver](investigations/R-047-denarius-metrology/HANDOFF.md). The ADS workbook contains 728 assays and no gross weights. A separate published study supports the 100 CE fineness step. A mass revision depends on paired original evidence.
- [R-046 Paris prices](investigations/R-046-livre-tournois-prices/HANDOFF.md). Ten matched years identify a 15.5% silver standardisation discrepancy between same-source nominal series. Paris-specific coverage depends on the chosen basket and source rights.
- [R-041 Ottoman akçe](investigations/R-041-ottoman-akce/HANDOFF.md). The 120:1 accounting denomination is supported. A dated conversion edge and an annual Istanbul CPI import require more evidence.

1. [R-029 Greece handoff](investigations/R-029-earlier-hyperinflations/GREECE-HANDOFF.md). The ILO scan and the parallel SEEMHN workbook are checked. Review the two price bases, the constrained 1941 official FX and the 1944 reform seam before proposing a public episode. The [Austria handoff](investigations/R-029-earlier-hyperinflations/HANDOFF.md) is independently reviewable.
2. [R-025 verification handoff](investigations/R-025-venezuela-zimbabwe-parallel-rates/HANDOFF.md). The 2012–15 Venezuela estimates are credible market comparisons. Obtain the original market observations and clarify permission, averaging and settlement before replacing the current rates. Zimbabwe's CPI comparison can continue independently.
3. [R-054 market and bullion handoff](investigations/R-054-market-versus-bullion/HANDOFF.md). The 1600 commercial trial changes the explicit metal method through the shared path. Review method-specific routing and obtain Denzel's source table before considering the Clio quote. Further market benchmarks are needed for the French and Spanish pairs.
4. [R-017 verification handoff](investigations/R-017-thailand-colombia-prices/HANDOFF.md). Review the estimated Colombia join and fix annual break handling before relying on a break. Thailand's verified Bangkok series is a separate benchmark while the 1942 join remains unresolved.

The [Spain handoff](investigations/R-002-spain-1946-48/HANDOFF.md) proposes grading 1946–48.
The [Zimbabwe handoff](investigations/R-026-zimbabwe-2008-09-join/HANDOFF.md) documents early USD CPI and leaves the old-dollar join unresolved.
The [medieval metal handoff](investigations/R-032-medieval-gold-silver/HANDOFF.md) records local observations for West Francia and Bukhara. Its app replay shows that the current global hub would overextend both observations.
The [M5 benchmark handoff](investigations/R-031-m5-exit-reference-conversions/HANDOFF.md) records a dated Bank of England benchmark and recommends replacing the 1600 guilders-to-sterling test bracket.
The [current market-rate handoff](investigations/R-008-current-market-rate-sources/HANDOFF.md) verifies one Sudan feed for integration review and records the remaining market and licensing checks.
The [English day-wage handoff](investigations/R-034-english-day-wages/HANDOFF.md) checks a 1351–52 Westminster benchmark beyond the app's current English interval. Further local coverage requires scoped wage records and verified reuse terms.
The [florin–sterling handoff](investigations/R-053-florin-sterling-1300/HANDOFF.md) gives R-031 and R-054 a provisional 1305 contractual comparison. The letter's primary pages and settlement record remain acquisition targets.
The [Roman prices and wages handoff](investigations/R-048-roman-price-wage-anchors/HANDOFF.md) checks the Sicily and Pisidian Antioch wheat ranges and replays the Egypt proxy. It identifies two local wheat candidates for R-055 and separates disputed military pay from civilian day wages.
The [Athenian prices and wages handoff](investigations/R-052-athenian-prices-and-wages/HANDOFF.md) records the BBAW auction and carpenter payments and shows how a standard wage anchor would interpolate 21 unsupported years between different jobs.
The [ancient gold–silver handoff](investigations/R-033-ancient-gold-silver/HANDOFF.md) checks the Roman–Aetolian treaty, recovers the published spreadsheet and identifies shared metrology sources for R-047.
The [third-century coin and price handoff](investigations/R-049-antoninianus-egypt-inflation/HANDOFF.md) verifies the licensed Weklice specimen and quantifies the difference between interpolated nominal denarii and conditional coin comparisons.
The [38-sample audit handoff](investigations/R-062-uncertain-sample-values/HANDOFF.md) replays all original pins and gives dated leads for the five remaining gaps.

Share the Frankish legal comparison with R-045.

## Dependencies and parallel assignments

- R-029 can continue independently with Hungary, Poland or China. Austria and Greece have local handoffs.
- R-045 can start with coin weights and legal quotations. Its cross-metal price calculation needs a
  relevant gold:silver ratio from R-032 or equally suitable evidence.
- For R-002 and R-031, local baseline and method checks can run while Deep Research locates evidence.
  Verification of its consequential findings follows the report's arrival.
- R-005 and R-006 share legal sources. R-003 and R-004 cover separate periods. R-004 and R-008 should share
  any Ethiopia or Libya source that covers both dates. Keep conclusions specific to period and rate type.
- R-013, R-014, R-017, R-018 and R-020 can share source acquisition and page references. Assign separate
  countries, eras or measures to keep transcription work distinct.
- R-015 and R-027 share some Yugoslav archives, but own different frequencies or years. R-025 owns earlier
  Zimbabwe series and R-026 the missing months and join. R-027 and R-028 share Hungarian sources across
  different frequencies.
- R-037 and R-053 can feed R-054. R-053 can supply an optional R-031 benchmark. Those briefs can start
  with evidence already held. R-047 and R-049 share Roman coin sources and have distinct research spans.
- Stage R-056 by issuer or script. R-057 handles absent or disputed forms and R-059 covers earlier account
  documents. Start R-060 and R-062 with the current catalog or app so older findings are only pursued if
  they still apply.

## Reasoning effort when selectable

Use medium for task-file drafting, routine dataset retrieval and structured data processing. Use high for
historical investigations and reconciling conflicting sources. Use extra high for complex methodological
questions. Use low or medium for formatting reports. Keep evidence requirements the same at each setting.

## Readiness and ranking

**Ready** means the full bounded research question can start. **Pilot ready** means the named part can
start and the larger queue has a staging point. **Partly ready** means an explicit dependency affects
only part of the work. **Baseline check first** means a short local reconciliation can start now and its
result defines what to research externally. **Deferred** is post-v1. These labels describe scope and
readiness. The backlog records work status separately.

The three scores estimate potential improvement in accuracy, coverage and reliability, in that order.
Each uses 0 for no direct effect, 1 for local or exploratory effect, 2 for material effect and 3 for a
large or recurring effect. Order gives more weight to wrong or over-rated shipped results, immediate
readiness, then broad coverage and enabling evidence. It also accounts for existing checks and licence
or source access constraints. These estimates guide commissioning and aren't measured task results.

| Rank | Task                                                                        | Backlog P | Accuracy / coverage / reliability | Readiness            | First methods                                                 |
| ---: | --------------------------------------------------------------------------- | --------- | --------------------------------- | -------------------- | ------------------------------------------------------------- |
|    1 | [R-005](investigations/R-005-lineage-date-precision/TASK.md)                | P1        | 2/0/3                             | Ready                | Statutes, archive downloads and document inspection           |
|    2 | [R-002](investigations/R-002-spain-1946-48/TASK.md)                         | P1        | 3/0/3                             | Ready                | Academic search, download, scan and calculate                 |
|    3 | [R-003](investigations/R-003-controlled-official-rates/TASK.md)             | P1        | 2/0/3                             | Pilot ready          | Web, official reports and FX comparison                       |
|    4 | [R-004](investigations/R-004-exchange-controls-after-1998/TASK.md)          | P1        | 2/0/3                             | Pilot ready          | Web, published reports and FX comparison                      |
|    5 | [R-001](investigations/R-001-national-cpi/TASK.md)                          | P1        | 3/2/3                             | Pilot ready          | Download and calculate                                        |
|    6 | [R-062](investigations/R-062-uncertain-sample-values/TASK.md)               | P2        | 3/2/3                             | Baseline check first | Repository sweep, calculation and targeted source checks      |
|    7 | [R-031](investigations/R-031-m5-exit-reference-conversions/TASK.md)         | P1        | 1/0/3                             | Ready                | Academic benchmarks, then pinned engine tests                 |
|    8 | [R-009](investigations/R-009-stale-price-indices/TASK.md)                   | P2        | 3/2/3                             | Pilot ready          | Web, direct download and index comparison                     |
|    9 | [R-026](investigations/R-026-zimbabwe-2008-09-join/TASK.md)                 | P2        | 3/2/3                             | Ready                | Academic and official sources, scans, join analysis           |
|   10 | [R-008](investigations/R-008-current-market-rate-sources/TASK.md)           | P2        | 3/2/3                             | Pilot ready          | Academic and web discovery, endpoint probes                   |
|   11 | [R-032](investigations/R-032-medieval-gold-silver/TASK.md)                  | P2        | 2/3/3                             | Ready                | Academic and legal texts, assays and calculation              |
|   12 | [R-025](investigations/R-025-venezuela-zimbabwe-parallel-rates/TASK.md)     | P2        | 3/2/3                             | Pilot ready          | IMF reports, archive scans and annualisation                  |
|   13 | [R-014](investigations/R-014-wartime-regional-fx-gaps/TASK.md)              | P2        | 1/3/2                             | Partial handoff      | Programmatic coverage, archive scans and calculation          |
|   14 | [R-013](investigations/R-013-asian-fx-gaps/TASK.md)                         | P2        | 1/3/2                             | Partial handoff      | Baseline inventory, archives, scans and conversion            |
|   15 | [R-016](investigations/R-016-liberia-market-rates/TASK.md)                  | P2        | 2/2/3                             | Partial handoff      | IMF staff reports, scans and arithmetic                       |
|   16 | [R-006](investigations/R-006-primary-lineage-citations/TASK.md)             | P2        | 2/0/3                             | Pilot ready          | Legal and central-bank documents, scans                       |
|   17 | [R-010](investigations/R-010-un-rates-at-1970/TASK.md)                      | P2        | 2/1/3                             | Ready                | UN metadata, archive reports and calculation                  |
|   18 | [R-023](investigations/R-023-taiwan-dgbas-cpi/TASK.md)                      | P3        | 2/2/3                             | Ready                | Statistical office, files and overlap comparison              |
|   19 | [R-007](investigations/R-007-extreme-price-moves/TASK.md)                   | P2        | 2/0/3                             | Pilot ready          | Web, printed tables and index comparison                      |
|   20 | [R-011](investigations/R-011-doubtful-midcentury-rates/TASK.md)             | P2        | 2/0/3                             | Partial handoff      | Archive tables, PDF images and annualisation                  |
|   21 | [R-017](investigations/R-017-thailand-colombia-prices/TASK.md)              | P2        | 2/2/3                             | Pilot ready          | Academic discovery, archive scans and index splicing          |
|   22 | [R-022](investigations/R-022-weo-cpi-joins/TASK.md)                         | P3        | 2/2/3                             | Pilot ready          | Download and programme comparative analysis                   |
|   23 | [R-015](investigations/R-015-yugoslavia-long-series/TASK.md)                | P2        | 2/3/2                             | Partial handoff      | National and IMF archives, page images and comparison         |
|   24 | [R-019](investigations/R-019-hard-to-fetch-files/TASK.md)                   | P2        | 0/2/3                             | Ready                | Academic catalogues, lawful access and licence checks         |
|   25 | [R-018](investigations/R-018-pre-1945-price-joins/TASK.md)                  | P2        | 1/3/2                             | Partial handoff      | Printed yearbooks, scans and splicing                         |
|   26 | [R-036](investigations/R-036-medieval-english-cpi/TASK.md)                  | P2        | 2/0/3                             | Partial handoff      | Academic books, page images and index comparison              |
|   27 | [R-054](investigations/R-054-market-versus-bullion/TASK.md)                 | P2        | 2/1/3                             | Ready                | Matched comparison and decision brief                         |
|   28 | [R-037](investigations/R-037-early-exchange-and-silver-sources/TASK.md)     | P2        | 0/3/3                             | Ready                | Academic bibliography, legal access and sample comparison     |
|   29 | [R-047](investigations/R-047-denarius-metrology/TASK.md)                    | P2        | 2/1/3                             | Pilot ready          | Academic numismatics, scans and calculations                  |
|   30 | [R-034](investigations/R-034-english-day-wages/TASK.md)                     | P2        | 1/3/3                             | Pilot ready          | Academic archives, open datasets, scans and calculations      |
|   31 | [R-046](investigations/R-046-livre-tournois-prices/TASK.md)                 | P2        | 1/3/2                             | Ready                | Academic datasets, scans and price joins                      |
|   32 | [R-038](investigations/R-038-japanese-ryo/TASK.md)                          | P2        | 2/3/3                             | Ready                | Japanese law, academic sources, scans and metrology           |
|   33 | [R-040](investigations/R-040-pound-scots/TASK.md)                           | P2        | 1/3/3                             | Pilot ready          | Primary law, academic sources, scans and comparison           |
|   34 | [R-048](investigations/R-048-roman-price-wage-anchors/TASK.md)              | P2        | 1/3/3                             | Pilot ready          | Academic and epigraphic research, scans and metrology         |
|   35 | [R-024](investigations/R-024-missing-historical-currencies/TASK.md)         | P3        | 1/3/2                             | Pilot ready          | Statutes, catalog inspection and archived FX                  |
|   36 | [R-021](investigations/R-021-economies-without-prices/TASK.md)              | P3        | 1/3/2                             | Pilot ready          | Publisher and academic search, candidate comparison           |
|   37 | [R-027](investigations/R-027-episode-months-and-yugoslav-days/TASK.md)      | P3        | 1/2/2                             | Pilot ready          | Scans, downloads, programmatic validation                     |
|   38 | [R-029](investigations/R-029-earlier-hyperinflations/TASK.md)               | P3        | 1/3/2                             | Partly ready         | Statistical archives, image transcription and joins           |
|   39 | [R-028](investigations/R-028-bosnia-guinea-bissau-hungary/TASK.md)          | P3        | 1/2/2                             | Pilot ready          | Local sources, scans and comparison                           |
|   40 | [R-033](investigations/R-033-ancient-gold-silver/TASK.md)                   | P3        | 1/3/2                             | Pilot ready          | Academic search, primary texts and metrology                  |
|   41 | [R-052](investigations/R-052-athenian-prices-and-wages/TASK.md)             | P3        | 1/3/3                             | Ready                | Academic search, epigraphy, direct records and calculations   |
|   42 | [R-055](investigations/R-055-historical-economy-geography/TASK.md)          | P3        | 1/2/3                             | Ready                | Repository inventory, source scopes and decision brief        |
|   43 | [R-050](investigations/R-050-byzantine-merovingian-evidence/TASK.md)        | P3        | 1/2/2                             | Pilot ready          | Academic numismatics, table images and calculations           |
|   44 | [R-053](investigations/R-053-florin-sterling-1300/TASK.md)                  | P3        | 1/1/3                             | Ready                | Medieval exchange records and metrology                       |
|   45 | [R-044](investigations/R-044-english-penny-evidence/TASK.md)                | P3        | 2/1/3                             | Pilot ready          | Numismatic papers, scan inspection and comparison             |
|   46 | [R-045](investigations/R-045-frankish-denier-evidence/TASK.md)              | P3        | 1/2/2                             | Partly ready         | Academic sources, page images and metal comparisons           |
|   47 | [R-049](investigations/R-049-antoninianus-egypt-inflation/TASK.md)          | P3        | 2/2/3                             | Pilot ready          | Academic research, scans and chronological comparison         |
|   48 | [R-030](investigations/R-030-metal-parity-exceptions/TASK.md)               | P3        | 2/1/2                             | Pilot ready          | Economic history, Mint tables and rates comparison            |
|   49 | [R-020](investigations/R-020-missing-source-discovery/TASK.md)              | P3        | 0/2/2                             | Partial handoff       | Academic catalogues and source audit                          |
|   50 | [R-041](investigations/R-041-ottoman-akce/TASK.md)                          | P3        | 1/3/2                             | Pilot ready          | Academic search, original records and metal conversion        |
|   51 | [R-042](investigations/R-042-mughal-rupee/TASK.md)                          | P3        | 1/3/2                             | Pilot ready          | Academic books, contemporary sources and metrology            |
|   52 | [R-039](investigations/R-039-shanghai-tael/TASK.md)                         | P3        | 2/2/2                             | Ready                | Historical trade tables and metrology                         |
|   53 | [R-035](investigations/R-035-modern-day-wage/TASK.md)                       | P3        | 2/2/2                             | Ready                | Official download and comparison                              |
|   54 | [R-051](investigations/R-051-east-asian-rice-mesopotamian-barley/TASK.md)   | P3        | 1/3/2                             | Pilot ready          | Archive discovery, worksheet parsing, texts and metrology     |
|   55 | [R-012](investigations/R-012-brazil-imf-factor/TASK.md)                     | P3        | 1/0/2                             | Ready                | Official metadata and arithmetic                              |
|   56 | [R-043](investigations/R-043-parallel-chain-feasibility/TASK.md)            | P3        | 0/3/2                             | Partial handoff       | Academic source triage and baseline inventory                 |
|   57 | [R-056](investigations/R-056-attested-currency-symbols/TASK.md)             | P2        | 0/1/2                             | Pilot ready          | Native-language documents, visual review and queue comparison |
|   58 | [R-057](investigations/R-057-missing-currency-symbols/TASK.md)              | P3        | 0/1/2                             | Pilot ready          | Repository and display inspection, documentary search         |
|   59 | [R-058](investigations/R-058-subdivisions-and-former-names/TASK.md)         | P3        | 1/1/2                             | Ready                | Legal/archival texts and typography inspection                |
|   60 | [R-060](investigations/R-060-historic-and-union-pictures/TASK.md)           | P3        | 0/1/2                             | Baseline check first | Catalog and licence audit, visual check                       |
|   61 | [R-061](investigations/R-061-era-flag-dates/TASK.md)                        | P3        | 0/1/2                             | Pilot ready          | Official sources, catalog review and image provenance         |
|   62 | [R-059](investigations/R-059-older-account-notation/TASK.md)                | P3        | 0/1/2                             | Pilot ready          | Academic archives, original images and palaeographic evidence |
|   63 | [R-063](investigations/R-063-alternative-purchasing-power-measures/TASK.md) | P3        | 0/2/2                             | Deferred             | Academic evidence, official datasets and decision brief       |
