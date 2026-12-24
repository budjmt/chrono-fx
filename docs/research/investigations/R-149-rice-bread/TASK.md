# R-149 · Rice and bread as purchasing-power measures

| Field | Value |
| --- | --- |
| Task | [R-149 in BACKLOG.md](../../BACKLOG.md#r-149), P3, Codex |
| Origin | User request and allocation on 2026-12-22. Research and handoff only. |
| Readiness | Pilot handed off on 2026-12-22. See [report](REPORT.md) and [handoff](HANDOFF.md). |
| Baseline | Local main `848b4769`, catalogue `cldr-49.0.0-b6bcdb7e9236`, history `history-5f955500625e`, monthly `monthly-77b433187735`. Recheck at claim. |
| Authorized writes | Own investigation and workflow fields under [protocol §4](../../PROTOCOL.md#4-who-may-write-what). No production edits. |

## Question

How much rice or bread could an amount buy at named retail prices, and what would the same quantity cost elsewhere or later?

## Scope and first step

Start with matched US city average prices by weight. Extend to local historic observations with grade, state, quantity and price basis. Review a historical loaf with a known weight. Share Japanese evidence with [R-143](../../BACKLOG.md#r-143).

## Prior work and leads

[R-051 Suzhou handoff](../R-051-east-asian-rice-mesopotamian-barley/HANDOFF.md) retains unresolved grade and rights. [R-068](../../BACKLOG.md#r-068) covers an index. Start modern work with [BLS retail prices](https://www.bls.gov/regions/mid-atlantic/data/AverageRetailFoodAndEnergyPrices_USandNortheast_Table.htm).

## Deliverables and acceptance

Give matched examples for each product and test missing months, a changed loaf weight and a volume-only source. Reject a wheat-to-bread shortcut or undocumented density. Keep both measures optional.

Apply [S1–S5](../../BACKLOG.md#standard-acceptance-criteria). Deliver a report, a handoff and
a table of evidence or decision cases in `data/`. For each proposed rate give the date, place,
unit, direction, record or quotation with locator, reuse terms, check, tier and reason. Compare
with the baseline. Record unsupported cases and the precise missing evidence. Include a test
for each permitted route and for one route that must remain unavailable.
