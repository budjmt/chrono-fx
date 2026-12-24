# R-146 · Specialised metal money and Ethiopian salt bars

| Field | Value |
| --- | --- |
| Task | [R-146 in BACKLOG.md](../../BACKLOG.md#r-146), P3, Codex |
| Origin | User request and allocation on 2026-12-22. Research and handoff only. |
| Readiness | Pilot handed off on 2026-12-22. See [report](REPORT.md) and [handoff](HANDOFF.md). |
| Baseline | Local main `848b4769`, catalogue `cldr-49.0.0-b6bcdb7e9236`, history `history-5f955500625e`, monthly `monthly-77b433187735`. Recheck at claim. |
| Authorized writes | Own investigation and workflow fields under [protocol §4](../../PROTOCOL.md#4-who-may-write-what). No production edits. |

## Question

Can a market-specific value be supported for a manilla, another metal currency and an amole?

## Scope and first step

Separate packets for Nigerian okpoho manillas, Kissi pennies or Katanga crosses, and Ethiopian amole. Prioritise the redemption schedule by type and dated cash trades. Recheck the location of each salt quote, bar condition and trade direction. Preserve contemporaneous differences by market.

## Prior work and leads

[R-139 Africa §§4 and 6](../R-139-missing-currencies/notes/africa.md) records the missing Gazette, inaccessible papers and dispersed salt quotes. Reuse its evidence. Verify the Wollo frontier purchase separately from Shoa resale. Seek museum identifications for other metal types.

## Deliverables and acceptance

Distinguish redemption, metal content and transactions. Provide a dated local anchor or a precise gap per packet. Do not average places or price objects by scrap. Test that two contemporaneous markets cannot silently substitute for each other.

Apply [S1–S5](../../BACKLOG.md#standard-acceptance-criteria). Deliver a report, a handoff and
a table of evidence or decision cases in `data/`. For each proposed rate give the date, place,
unit, direction, record or quotation with locator, reuse terms, check, tier and reason. Compare
with the baseline. Record unsupported cases and the precise missing evidence. Include a test
for each permitted route and for one route that must remain unavailable.

## Integration question for the handoff

Assess single dated market observations in scripts/data/sources/ancient.ts. Do not apply a general reach or interpolate across different objects or markets. Report when a location cannot be represented unambiguously.
