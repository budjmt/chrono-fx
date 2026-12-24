# R-145 · International clearing currencies and trade accounts

| Field | Value |
| --- | --- |
| Task | [R-145 in BACKLOG.md](../../BACKLOG.md#r-145), P3, Codex |
| Origin | User request and allocation on 2026-12-22. Research and handoff only. |
| Readiness | Pilot handed off on 2026-12-22. See [report](REPORT.md) and [handoff](HANDOFF.md). |
| Baseline | Local main `848b4769`, catalogue `cldr-49.0.0-b6bcdb7e9236`, history `history-5f955500625e`, monthly `monthly-77b433187735`. Recheck at claim. |
| Authorized writes | Own investigation and workflow fields under [protocol §4](../../PROTOCOL.md#4-who-may-write-what). No production edits. |

## Question

Which settlements can be reconstructed for the Comecon transferable rouble and a second clearing arrangement?

## Scope and first step

Start with an IBEC agreement and one dated bilateral trade protocol. Then investigate the Asian Clearing Union’s accounting units independently. Record participating parties, unit, invoicing convention, settlement currency, relevant date and restrictions.

## Prior work and leads

[IBEC history](https://ibec.int/about/general/), entry for 1964, “the multilateral system of payments in this currency” (read, terms unknown). Seek original clearing agreements and accounts. The second case is an unverified lead.

## Deliverables and acceptance

Demonstrate an authorised settlement in both directions where allowed. A one-way settlement stays one-way. Never route via the domestic Soviet rouble, a gold definition or a retail price index by assumption. Show information alone if the rules prevent a defensible exchange.

Apply [S1–S5](../../BACKLOG.md#standard-acceptance-criteria). Deliver a report, a handoff and
a table of evidence or decision cases in `data/`. For each proposed rate give the date, place,
unit, direction, record or quotation with locator, reuse terms, check, tier and reason. Compare
with the baseline. Record unsupported cases and the precise missing evidence. Include a test
for each permitted route and for one route that must remain unavailable.

## Integration question for the handoff

Consider kind account in src/lib/domain/types.ts. Keep purpose, counterparty and direction on each proposed rate. Reject use as an intermediate FX hub when a settlement is restricted to a specific agreement.
