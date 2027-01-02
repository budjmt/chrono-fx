# TODO

Remaining work, by milestone. Requirement IDs and § numbers refer to [docs/spec.md](docs/spec.md). Data gaps are tracked in more detail in [docs/research/data-backlog.md](docs/research/data-backlog.md) and [docs/research/deep-history-backlog.md](docs/research/deep-history-backlog.md). Research tasks drawn from them, with IDs, are in [docs/research/BACKLOG.md](docs/research/BACKLOG.md).

## M4: Offline, polish, resilience

Done 2026-12-24 (docs/spec.md, M4). Left over:

- [x] A licence for each source that had none recorded: done 2026-12-24 (`scripts/data/licences.ts`); a test keeps it so

## M5: Deep history

- [ ] Pre-1900 currencies and units of account
- [ ] Long-run price indices and exchange rates (Clio Infra, BoE millennium dataset, GPIH…)
- [ ] GBP and bullion hubs for FX series (`hub` on each series), and the bullion bridge (§4.2)
- [x] Region- and city-based economies (§10 Q1): decided 2026-12-13 (R-055); the place is recorded and shown, not a separate economy
- [ ] Packs split by era and region
- [ ] Exit: reference conversions (1700 GBP → today, 1600 Dutch guilder → GBP) match published estimates within documented tolerances, with correct tiers

## M6 follow-ups

From [docs/m6-spec.md §10](docs/m6-spec.md#10-left-to-do):

- [x] Zimbabwe mid-November 2008 – January 2009, and a better join across 2008–09: dropped 2026-12-24 after searches (R-026)
- [x] Venezuela's market rate from 2016, and by month (2026-12-24, R-025)
- [x] Daily rates for Yugoslavia, December 1993 – January 1994 (2026-12-25, R-027: 40 days, from the newspaper _Borba_), and July–November 1993 (R-168: 126 days)
- [x] Monthly prices for Hungary April–June 1945 and Yugoslavia 1987–89 (2026-12-24, R-027); Hungary January–March 1945, Romania before October 1990 and Japan before August 1946 dropped
- [x] Months for the periods that had only years (2027-01-02, R-193): 29 of 41 have them; the other 12 are recorded as searched
- [x] Sub-units as data: any chain of named units and ratios with their years, in place of the four systems in
      `format/subunits.ts`, so that the older systems of [R-074](docs/research/BACKLOG.md#r-074) need only their
      citations (2026-12-11)
- [x] Named multiples ([m6-spec §6.1](docs/m6-spec.md#61-named-multiples-r-071)): the missing values
      ([R-072](docs/research/BACKLOG.md#r-072), [R-073](docs/research/BACKLOG.md#r-073),
      [R-075](docs/research/BACKLOG.md#r-075))

## Data gaps

- [ ] Exchange rates for 1946–49 cover only about 26–62 currencies
- [ ] Price indices before 1913 partly rely on Clio Infra years filled with 0% (rated C)
- [x] A coin or banknote picture for the drachma (every drachma has one)
- [x] Era flags where Wikidata's flag statements carry no dates

## Open questions

- [x] Pre-modern economies: map `EconomyId` to cities/regions with validity ranges? No: `History.places` instead (R-055, 2026-12-13)
- [x] Before 1800, when both a market rate and a bullion-derived rate exist, which wins? Decided 2026-12-10 (R-054): by method; the exchange methods use a market rate once a licensed series exists, metal stands in at C until then (spec §4.2).

## Ideas (post-v1)

- [ ] Alternative deflators (wages, GDP per capita), like MeasuringWorth's "relative worth"
- [ ] Chart of a value over a range of years, shaded by tier
- [ ] CLI or JSON API reusing `lib/domain`
