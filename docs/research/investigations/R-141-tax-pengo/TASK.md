# R-141 · Hungary’s tax pengő alongside the ordinary pengő

| Field | Value |
| --- | --- |
| Task | [R-141 in BACKLOG.md](../../BACKLOG.md#r-141), P3, Codex |
| Origin | User request and allocation on 2026-12-22. Research and handoff only. |
| Readiness | Pilot handed off on 2026-12-22. See [report](REPORT.md) and [handoff](HANDOFF.md). |
| Baseline | Local main `848b4769`, catalogue `cldr-49.0.0-b6bcdb7e9236`, history `history-5f955500625e`, monthly `monthly-77b433187735`. Recheck at claim. |
| Authorized writes | Own investigation and workflow fields under [protocol §4](../../PROTOCOL.md#4-who-may-write-what). No production edits. |

## Question

What was one adópengő worth in ordinary pengő on each supported day, and when could it be spent?

## Scope and first step

Start with the July 1946 overlap and the forint changeover. Separate the tax index, issue of notes, general use and redemption. Transcribe the daily index and actual dollar quotes separately. Record holidays, gaps and the exact basis of each observation.

## Prior work and leads

[Daily input](../../../../scripts/data/sources/daily.ts#L54) converts late quotes back to ordinary X-HUP by estimate. [Money Museum](https://www.penzmuzeum.hu/fedezd-fel/gyujtemeny/bankjegy-es-ermegyujtemeny/egymillio-adopengo-1946/), object description, “egy naponta változó, fogyasztói árakon alapuló indexszám” (read, terms unknown). Check the archive behind danyi-2022 and the decrees.

## Deliverables and acceptance

Quote ordinary pengő per tax pengő. Check one observed overlap day and the last redemption against independent evidence. Test a missing date. Keep X-HUP and its historical daily path intact. Never turn a variable index into a fixed subdivision.

Apply [S1–S5](../../BACKLOG.md#standard-acceptance-criteria). Deliver a report, a handoff and
a table of evidence or decision cases in `data/`. For each proposed rate give the date, place,
unit, direction, record or quotation with locator, reuse terms, check, tier and reason. Compare
with the baseline. Record unsupported cases and the precise missing evidence. Include a test
for each permitted route and for one route that must remain unavailable.

## Integration question for the handoff

Propose a distinct dated unit alongside X-HUP in scripts/data/sources/daily.ts. Preserve the original quote and flag a reconstructed leg. Verify the forint endpoint against scripts/data/lineage.ts. An observed tax quote must never be reconstructed from the existing estimate.
