# R-147 · Emergency currencies and labour-backed money

| Field | Value |
| --- | --- |
| Task | [R-147 in BACKLOG.md](../../BACKLOG.md#r-147), P3, Codex |
| Origin | User request and allocation on 2026-12-22. Research and handoff only. |
| Readiness | Pilot handed off on 2026-12-22. See [report](REPORT.md) and [handoff](HANDOFF.md). |
| Baseline | Local main `848b4769`, catalogue `cldr-49.0.0-b6bcdb7e9236`, history `history-5f955500625e`, monthly `monthly-77b433187735`. Recheck at claim. |
| Authorized writes | Own investigation and workflow fields under [protocol §4](../../PROTOCOL.md#4-who-may-write-what). No production edits. |

## Question

When did emergency issues circulate at a distinct value, and what could a labour note actually purchase?

## Scope and first step

Begin with a municipal German Notgeld issue and a labour exchange note from Britain. Seek the issuing ordinance, redemption notice, tariff and actual transaction. Record expiry, issuer, accepted goods, fees and restrictions. Extend to a siege issue or a time bank after the initial pair.

## Prior work and leads

Leads to verify include municipal collections, labour exchange ledgers and museum specimens. Check illustrated issues against [the catalogue](../../../../static/data/core/catalog.json) and the [existing wage method](../../../spec.md#41-conversion).

## Deliverables and acceptance

For each, choose a separate unit, an issue of existing currency, or information only. Show the treatment before and after expiry. Keep a labour credit distinct from a market wage, an elapsed hour and [R-150](../../BACKLOG.md#r-150) occupational earnings.

Apply [S1–S5](../../BACKLOG.md#standard-acceptance-criteria). Deliver a report, a handoff and
a table of evidence or decision cases in `data/`. For each proposed rate give the date, place,
unit, direction, record or quotation with locator, reuse terms, check, tier and reason. Compare
with the baseline. Record unsupported cases and the precise missing evidence. Include a test
for each permitted route and for one route that must remain unavailable.

## Integration question for the handoff

For at-par issues, consider a search alias and dated history note. For a distinct, circulating balance, propose a separate dated entry only with a supported route. Review the local/private exception in spec §2 before implementation.
