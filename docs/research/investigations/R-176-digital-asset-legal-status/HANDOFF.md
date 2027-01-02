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
| Years and countries for which a map is sound, with counts | Yes | For Bitcoin: 45 countries and territories in 2018, 61 in 2021, 101 in 2026 |
| The map meets the brief's ten points, seen in greyscale and colour-blind views | Yes | Both layers were seen in both. The colour-blind view is a simulation of green-blind sight |
| Reuse terms checked | No | Below. The app carries no source's text, so it doesn't rest on them |

## Proposed changes, if the user approves

1. **Spec §2 and D8:** digital assets may show the law and coins taken, as well as prices.
2. **Data:** a builder that reads `status.csv`, `stablecoins.csv`, `seizures.csv`, `named.csv` and `areas.csv`. A rule for one coin comes first, then the country's own, then its union's.
3. **Page:** a "Show on the map" button for digital assets, as currencies have. The brief's ten display rules apply. A phone needs a way to zoom in.
4. **Contested places:** use `areas.csv` with the currency map's outlines, names and notes. Settle the other two rows added to `docs/sensitivities.md`.

## Decided by the user, 2027-01-01

- **Build it in the app.** Built the same day: spec §4.6, `pnpm data:asset-map`, `src/lib/components/AssetMap/`.
- **Disputed places show their administrator’s rules,** on the assumption that it enforces them there. They keep a dashed outline and a note of who claims them. [areas.csv](data/areas.csv) lists them. A place that administers itself shows its own rule, or _not known_.
- **Dark red** for _banned, even to hold_, and **regular red** for _banned to use or trade_.

## Not checked

- **Terms of reuse,** country by country. The tables hold facts and one short quotation a row.
- **Countries in neither ban list.** The large ones were read on 2027-01-01 ([fourth part](REPORT.md#fourth-part-2027-01-01)): 80 places in all. Smaller ones stay _not known_.
