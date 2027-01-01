# R-176 handoff: where digital assets were legal, restricted or banned

| Field | Value |
| --- | --- |
| Task | R-176 |
| From | Claude Code (Claude Opus 5.6) |
| Date | 2026-12-31; audited and corrected 2027-01-01 |
| Checkout and baseline | local main; no production file changed |
| Report | [REPORT.md](REPORT.md) |

## Outcome

Answered for 55 places. **Recommendation: a map, from 2018 on, with two layers:** whether the asset was allowed, and coins taken by governments. The [sample](preview.html) shows both. Before 2018 the law layer would be almost empty.

## Acceptance criteria

| Criterion | Met? | Evidence |
| --- | --- | --- |
| Every ban and every _legal_ rests on the law's own text, or says that it doesn't | Yes | The tier and reason in [status.csv](data/status.csv) |
| No "implicit ban" is recorded as a ban without its own source | Yes | REPORT.md, "The 42 places" |
| Years and countries for which a map is sound, with counts | Yes | For Bitcoin: 25 countries in 2018, 41 in 2021, 77 in 2026 |
| The map meets the brief's ten points, seen in greyscale and colour-blind views | Yes | Both layers were seen in both. The colour-blind view is a simulation of green-blind sight |
| Reuse terms checked | No | Below |

## Proposed changes, if the user approves

1. **Spec §2 and D8:** digital assets may show the law and coins taken, as well as prices.
2. **Data:** a builder that reads `status.csv`, `stablecoins.csv`, `seizures.csv` and `named.csv`. A rule for one coin comes first, then the country's own, then its union's.
3. **Page:** a "Show on the map" button for digital assets, as currencies have. The brief's ten display rules apply. A phone needs a way to zoom in.
4. **Contested places:** settle the rows added to `docs/sensitivities.md`. Reuse the currency map's outlines and names.

## Decisions needed

- **Whether to build it in the app.** Recommended, now that it has been audited.
- **Whose law to show in disputed places.** (a) The rule enforced there, if a source shows it, and otherwise _not known_: recommended, as it is nearest to what the currency map does. (b) _Not known_ in all of them, which is what the sample does for now. (c) The law of the state that the UN recognises, which nobody can enforce there.

## Not checked

- **Terms of reuse,** country by country. The tables hold facts and one short quotation a row.
- **Countries in neither ban list,** apart from the EU, US, UK, Russia and Japan. Canada, Brazil, Australia, South Korea and others stay _not known_.
