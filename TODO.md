# TODO

Remaining work, by milestone. Requirement IDs and § numbers refer to [docs/spec.md](docs/spec.md). Data gaps are tracked in more detail in [docs/research/data-backlog.md](docs/research/data-backlog.md) and [docs/research/deep-history-backlog.md](docs/research/deep-history-backlog.md). Research tasks drawn from them, with IDs, are in [docs/research/BACKLOG.md](docs/research/BACKLOG.md).

## M4: Offline, polish, resilience

- [ ] PWA: work offline after first load, with stale data labelled (U7)
- [ ] Data packs loaded on demand and cached, plus "Download everything for offline use" in settings, with the size shown first (U8)
- [ ] Enforce the performance budget in CI (N1)
- [ ] Attributions & Methodology page at `/about/sources`, generated from the source manifest (§6.3)
- [ ] Decide on the "monthly historical refresh workflow" (N5): CI has no scheduled jobs by design (§8)
- [ ] Exit: Lighthouse ≥ 90 in every category on mobile; offline e2e scenario passes

## M5: Deep history

- [ ] Pre-1900 currencies and units of account
- [ ] Long-run price indices and exchange rates (Clio Infra, BoE millennium dataset, GPIH…)
- [ ] GBP and bullion hubs for FX series (`hub` on each series), and the bullion bridge (§4.2)
- [x] Region- and city-based economies (§10 Q1): decided 2026-12-13 (R-055); the place is recorded and shown, not a separate economy
- [ ] Packs split by era and region
- [ ] Exit: reference conversions (1700 GBP → today, 1600 Dutch guilder → GBP) match published estimates within documented tolerances, with correct tiers

## M6 follow-ups

From [docs/m6-spec.md §10](docs/m6-spec.md#10-left-to-do):

- [ ] Zimbabwe mid-November 2008 – January 2009: no price index, and cash and bank rates differ a thousandfold
- [ ] A better join for Zimbabwe's prices across 2008–09
- [ ] Daily rates for Yugoslavia, December 1993 – January 1994
- [ ] Monthly prices for Hungary Jan–Jun 1945, Yugoslavia 1987–89, Romania before Oct 1990, Japan before Aug 1946
- [x] Sub-units as data: any chain of named units and ratios with their years, in place of the four systems in
      `format/subunits.ts`, so that the older systems of [R-074](docs/research/BACKLOG.md#r-074) need only their
      citations (2026-12-11)
- [ ] Named multiples ([m6-spec §6.1](docs/m6-spec.md#61-named-multiples-r-071)): the values still missing
      ([R-072](docs/research/BACKLOG.md#r-072), [R-073](docs/research/BACKLOG.md#r-073),
      [R-075](docs/research/BACKLOG.md#r-075))

## Data gaps

- [ ] Exchange rates for 1946–49 cover only about 26–62 currencies
- [ ] Price indices before 1913 partly rely on Clio Infra years filled with 0% (rated C)
- [x] A coin or banknote picture for the drachma (every drachma has one)
- [ ] Era flags where Wikidata's flag statements carry no dates

## Open questions

- [x] Pre-modern economies: map `EconomyId` to cities/regions with validity ranges? No: `History.places` instead (R-055, 2026-12-13)
- [x] Before 1800, when both a market rate and a bullion-derived rate exist, which wins? Decided 2026-12-10 (R-054): by method; the exchange methods use a market rate once a licensed series exists, metal stands in at C until then (spec §4.2).

## Ideas (post-v1)

- [ ] Alternative deflators (wages, GDP per capita), like MeasuringWorth's "relative worth"
- [ ] Chart of a value over a range of years, shaded by tier
- [ ] CLI or JSON API reusing `lib/domain`
