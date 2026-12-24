# R-143 · Agricultural accounting units, starting with Japan’s koku

| Field | Value |
| --- | --- |
| Task | [R-143 in BACKLOG.md](../../BACKLOG.md#r-143), P3, Codex |
| Origin | User request and allocation on 2026-12-22. Research and handoff only. |
| Readiness | Pilot handed off on 2026-12-22. See [report](REPORT.md) and [handoff](HANDOFF.md). |
| Baseline | Local main `848b4769`, catalogue `cldr-49.0.0-b6bcdb7e9236`, history `history-5f955500625e`, monthly `monthly-77b433187735`. Recheck at claim. |
| Authorized writes | Own investigation and workflow fields under [protocol §4](../../PROTOCOL.md#4-who-may-write-what). No production edits. |

## Question

When does a koku denote a physical rice payment, an assessment of output or a money claim?

## Scope and first step

Start with a named Osaka rice grade and market. Find the contemporary local measure, date, conversion to X-JPM and evidence of settlement. Trace a stipend from nominal assessment to actual payment only if the terms survive. Extend the test to another agricultural account, for example a barley obligation in a named Mesopotamian archive.

## Prior work and leads

[R-038 alternatives](../R-038-japanese-ryo/2026-12-10-alternatives-to-kobe.md), [R-051](../../BACKLOG.md#r-051), [R-068](../../BACKLOG.md#r-068) and the [Japan basket](../../../../scripts/data/sources/allen-unger.ts#L1359). The basket is an index. Obtain the underlying price and exact quantity.

## Deliverables and acceptance

Give monme per local koku and an inverse example or identify the missing evidence. Distinguish gross assessed yield from rent, tax and disposable income. No universal kg per koku. Share physical rice observations with [R-149](../../BACKLOG.md#r-149).

Apply [S1–S5](../../BACKLOG.md#standard-acceptance-criteria). Deliver a report, a handoff and
a table of evidence or decision cases in `data/`. For each proposed rate give the date, place,
unit, direction, record or quotation with locator, reuse terms, check, tier and reason. Compare
with the baseline. Record unsupported cases and the precise missing evidence. Include a test
for each permitted route and for one route that must remain unavailable.

## Integration question for the handoff

[R-149’s original records](../R-149-rice-bread/data/historical.csv) distinguish a Kyoto rice koku from an unspecified unit. Start with the glutinous series and test the observed 1818–1819 example in [the report](../R-149-rice-bread/REPORT.md). Keep physical volume in the comparison method unless a monetary account is demonstrated.
