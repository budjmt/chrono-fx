# R-055: Cities and regions as economies (decision brief, 2026-12-13)

For ChronoFX, task R-055 from `BACKLOG.md`. Builds on: spec §10 Q1, deep-history-backlog §1 ("Economies that aren't
countries"), the work of R-046, R-048, R-051, R-052, R-067 and R-068, and m5/grain-wages.md.

Researched by: Claude Code subagent (Opus 5.5), in the research role. The harness blocked the subagent from writing
this file; Claude Code saved its text unchanged on 2026-12-13.

Conventions: tiers as the app's. **Derived** marks arithmetic of mine. Code facts cite revision `53eb213`; data facts
cite `static/data/core/history.json` `history-c699bfe35e4c`. Downloads: none new. The cached
`.cache/sources/allen-unger-commodities.tab` was counted by `Market` with a scratch script kept outside the
repository. Evidence table: [data/historical-economy-scope.csv](data/historical-economy-scope.csv).

## Headline findings

1. **The app already runs on cities.** Of 182 `history.cpi` series, four have pre-modern runs that the build names as
   one city or region:
   - FR 1500–1797: Paris
   - JP 1741–62 and 1791–1817: Kyoto; 1818–70: Kyoto, Osaka and Edo
   - CN 1739–98: rice in Hanyang
   - GB 1209–1498: England

   That is 750 series years (**derived**: 298 + 102 + 60 + 290). A fifth run, ZA 1652–1799, is Clio Infra's. Clio's
   Inflation page attributes it to Cape VOC archives. Seven other pre-1800 Clio runs (ES 1500, NL 1499, NO 1665, PT
   1672, SE 1732, TR 1778, US 1720) state no place.
2. **The goods methods are city series too.**
   - Wheat (`X-XWT`, 680 points): Southern England 1260–1702 (443) and England 1703–1914 (212), Roman Egypt 37–662 CE
     (22), and one point each for Athens, Francia (794) and Constantinople (935).
   - Barley (`X-XBL`): Babylon only, 174 points, 582–61 BCE.
   - Wages (`X-XWG`, 10 points): Babylonia, Athens, Roman Egypt (4), the Edict, Byzantium and England (2).

   The notes already say so: "Egypt's prices stand for the empire's" (ancient.ts:838, 848, 928), "England's prices
   stand for Europe's" (history.json note 2382), "Babylon's barley stands for the Near East's" (ancient.ts:724).
3. **One price index per currency, for all its years.** `Currency.economy` is a single `EconomyId`
   (src/lib/domain/types.ts:242). The comment calls it "ISO 3166 alpha-2, or 'EA'" (types.ts:25-26). convert.ts reads
   it once per currency (convert.ts:145-151) and merges neighbouring segments in the same economy (convert.ts:170-178).
   The place is carried only in segment notes and sources.
4. **The defect is labelling, not routing.** For a livre of 1600 the explanation says "Inflate by France consumer
   prices" (Explanation.svelte:276-279; `MEASURES` at 50-54). Those years are in fact a Paris goods index, and China
   1739–98 is one good in one city.
5. **Search for old places is already solved, for currencies.** `HISTORICAL_POLITIES` (X-BAB, X-ROM, X-BYZ) and
   `FILED_UNDER` (Athens under GR; Venice and Florence under IT; Francia under FR and DE) are in
   scripts/data/overrides.ts:596-640. They are applied at build-catalog.ts:558-559 and named at 654-665. Economies are
   never searched, only named.
6. **Two pending tasks wait on this decision.** R-051 (Suzhou rice, 1742–54, 13 verified prices) and R-048 (Pisidian
   Antioch c. 93 CE; Sicily 73–71 BCE) both ask for "local representation consistent with R-055". Each overlaps a
   series already in use: Hanyang rice for Suzhou, Roman Egypt wheat for R-048's points.
7. **Recommendation: option C** (below).

## Inventory

### In history.cpi

| Economy              | Years                | Place                  | Measure                         | Tier now          | Currencies       | Evidence                                                                    |
| -------------------- | -------------------- | ---------------------- | ------------------------------- | ----------------- | ---------------- | --------------------------------------------------------------------------- |
| GB                   | 1209–1498            | England                | goods index in pence (Clark)    | D to 1329, C after | GBP             | build-history.ts:1314-1341                                                  |
| FR                   | 1500–1797            | Paris                  | goods index, livres then francs | D (C some years)  | X-XLT, X-FRR     | build-history.ts:1375-1390 ("Paris stands for France")                      |
| JP                   | 1741–62, 1791–1817   | Kyoto                  | goods without rice, silver monme | D                | X-JPM            | allen-unger.ts:516-549; build-history.ts:1349-1372                          |
| JP                   | 1818–1870            | Kyoto, Osaka, Edo      | goods with Osaka rice           | C                 | X-JPM            | same                                                                        |
| CN                   | 1739–1798            | Hanyang                | one good: rice, taels a shi     | D                 | X-CNL            | price-of-rice.ts:97 ("one good in one city, standing in for China's prices") |
| ZA                   | 1652–1799            | Cape (per Clio's page) | Clio inflation rates            | C                 | X-GBP-ZA from 1825 | cpi.ZA                                                                    |
| ES NL NO PT SE TR US | pre-1800 starts above | not stated            | Clio inflation rates            | C                 | national         | cpi segments                                                                |

Japan's earlier Clio series was "Osaka's white rice alone" and has been replaced (build-history.ts:1349-1351;
m0-data-sources.md line 633).

### Candidates by place, not in the app

| Place                  | Years                     | What                                                                                                  | Currency                           | Modern territory     |
| ---------------------- | ------------------------- | ----------------------------------------------------------------------------------------------------- | ---------------------------------- | -------------------- |
| Florence               | 1286–1620                 | Allen–Unger, 1,438 rows, 21 goods (CC0)                                                               | X-XFL, X-XFF (no economy today)    | IT                   |
| Pisa; Tuscany          | 1548–1818; 1263–1859      | 2,661; 613 rows                                                                                       | X-XFL, X-XTF                       | IT                   |
| Venice                 | none                      | No Venice commodity rows in Allen–Unger. Nearby: Udine 1600–1825, Bassano 1501–1799, one good each    | X-XVL, X-XVD                       | IT (and HR, SI, GR, CY) |
| Antwerp                | 1366–1826                 | 3,152 rows                                                                                            | Brabant money (not in catalog)     | BE                   |
| Amsterdam              | 1462–1900                 | 618 rows, 2 goods                                                                                     | NLG (NL uses Clio from 1499)       | NL                   |
| Istanbul               | 1489–1853                 | 137 rows, 1 good                                                                                      | X-OTA, X-OTK                       | TR                   |
| Suzhou                 | 1742–1754                 | 13 rice prices (R-051); UC Press rights open                                                          | X-CNL                              | CN                   |
| Pisidian Antioch; Sicily | c. 93 CE; 73–71 BCE     | wheat (R-048)                                                                                         | X-XRD                              | TR; IT               |
| Eleusis/Athens         | 4th c. BCE                | wheat and barley sales (R-052)                                                                        | X-XAR                              | GR                   |
| Canton; Korea          | 1704–1833                 | HPW files (CC BY-SA 4.0), not parsed                                                                  | X-CNL                              | CN; KR               |

All Allen–Unger row counts are **derived** (192 markets in the file). Others in the file: Augsburg 1417–1820,
Frankfurt 1350–1800, Vienna 1439–1810, Krakow 1371–1914, Barcelona 1494–1808, Valencia 1413–1789, New Castile
1501–1799, Milan 1601–1860.

### Where a place doesn't match a territory

- Roman Egypt is in EG, but its prices stand for an empire covering some 40 of today's countries. The denarius is
  filed under X-ROM.
- Babylon is in IQ, but its barley stands for the Near East.
- Southern England is part of GB, and the GB economy also serves IE, GG, JE and others.
- Hanyang and Suzhou are both in CN, and they disagree. Cheung gives 4.30 taels (table 3.2) against 2.63 (table 3.1)
  for 1786 (m0-data-sources.md, Qing tael pass).
- Venice ruled lands now in HR, SI, GR and CY, but `FILED_UNDER` gives IT only.
- Francia is filed under FR and DE, but also covered today's BE, NL, LU, CH, AT and northern IT.

## Options

**A. Status quo.** No cost. It leaves "France consumer prices" over Paris goods years, and gives an overlapping local
series (Suzhou) nowhere to go.

**B. City and region EconomyIds with validity ranges** (the spec's proposal; e.g. X-PAR, X-HAN, X-MIT).

- **Model.** `Currency.economy` becomes a list of `{economy, from, to}`. Every reader changes: convert.ts:145-178,
  converter.svelte.ts:208-218, CurrencyDetail.svelte:101-102, validate.ts:204 and build-history.ts.
- **Names.** Economy names come from Intl.DisplayNames (build-history.ts:2440-2449), which can't name an `X-` code,
  so a name table is needed.
- **Joins.** Each city series needs an explicit join to the national one. A conversion across it becomes two inflate
  steps.
- **UI.** An extra step at each join. Tier reasons in why.ts:71-78 change. Where two places overlap, the user needs a
  control to pick one.
- **Numbers.** Unchanged: each city run is already chained (Paris to Clio; Mitsui at 1871) or kept apart by a break
  (Hanyang; break at 1857). This is an inference; no builder was run.
- **Risk.** Golden and convert tests that pin economies and step counts need review (golden.test.ts:1587-1589;
  convert.test.ts:97, 161, 206).

**C. Country routes; place as structured data (recommended).**

- **Routing.** `EconomyId` stays a territory, `EA`, or an `X-` polity code where no territory fits.
- **Model.** Add `History.places?: Record<EconomyId, {from, to, place, kind: 'city'|'region'|'country', measure:
  'basket'|'one-good'|'inflation-rate'}[]>`, built where build-history.ts already knows the place (2169-2171,
  2285-2298). Add an optional `place` on `AncientAnchor` (ancient.ts:1289-1300) and `SeriesAnchor`. convert.ts
  routing is untouched.
- **UI.** The inflate step reads "by prices in Paris (for France)". A one-good run says so instead of "consumer
  prices". Add one why.ts reason, and list places in CurrencyDetail.
- **Search.** Unchanged: issuers, FILED_UNDER and HISTORICAL_POLITIES. Optionally add place aliases (Hanyang, Kyoto,
  Osaka, Edo), as the catalog already does for Athens and Venice.
- **Local series.** Overlapping series (Suzhou, Pisidian Antioch, Sicily) are kept with their place as comparison
  points. They are never chained, and stay out of medians.
- **When an `X-` economy is right.** Only when an `X-` polity's currency gets a real price index, for example X-ROM
  with place "Egypt". None is needed today.

### Two series distinguished under C

- **Hanyang rice:** economy CN, place Hanyang (city), 1739–98, one good. It inflates X-CNL.
- **Suzhou rice:** no economy, place Suzhou Prefecture, 1742–54, one good. A comparison only.
- **Roman Egypt wheat:** X-XWT anchors, place Egypt (province) standing for X-ROM, 37–662 CE. Used by the wheat
  method.
- **Pisidian Antioch wheat:** a context point, place Pisidian Antioch (city), c. 93 CE. Note only.

## Comparison and impact

- **Factors and tiers:** unchanged under A and C at history-c699bfe35e4c, and under B by inference.
- **Labels:** C changes the wording for 750 series years in FR, JP, CN and GB, plus ZA 1652–1799 if the Cape
  attribution is confirmed.
- **Coverage:** none added by the decision. It unblocks R-051 and R-048 as labelled comparisons.
- **Risk:** C is additive (optional fields). B changes a field's type and the step structure.

## Cross-checks

- The four city runs in history.json match the four places the build names (build-history.ts notes at 1327, 1360 and
  1387; price-of-rice.ts:97).
- Goods anchors grouped by source and note sum to 680, 174 and 10.
- All 192 Allen–Unger markets were listed; there is no Venice commodity market. Venice appears only as Malanima's lira
  silver (allen-unger.ts:277-300).

## Problems found

- types.ts:25-26 describes `EconomyId` as ISO alpha-2 or EA, but `X-` issuers exist.
- spec.md:296 shows `economy` as required; in the code it is optional.
- BACKLOG.md line 86 shows R-046 `open`, but its entry records Paris prices integrated in part on 2026-12-11.

## Unverified leads / gaps (S4)

- **Clio Infra's pre-1800 sources.** Checked clio-infra.eu/Indicators/Inflation.html on 2026-12-13 (first 100,000 of
  128,029 characters read). It names only VOC archives for Ceylon and South Africa: "pre-twentieth century Ceylon and
  South Africa stem from my own research on prices in the archives of the Dutch East India Company (VOC)". A
  page-reading tool relayed this quote; recheck it. The page states no licence. The cached clio-inflation.xlsx has one
  "Data" sheet and no metadata. Settled by Clio's working paper or Dataverse record, or Reinhart and Rogoff's data
  appendix.
- **A Venice price series:** HPW dataset or Malanima's files, licence to check. Allen 2001 is paywalled.
- **Whether users want to choose a place:** a user decision, needed only for B's full benefit.
- **Repository docs:** only Japan's Clio place (Osaka rice) is recorded.
