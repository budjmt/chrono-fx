# R-148 · Daily market prices for BTC, ETH, DOGE, LTC, XRP, SOL, USDC and USDT

| Field | Value |
| --- | --- |
| Task | [R-148 in BACKLOG.md](../../BACKLOG.md#r-148), P3, Codex |
| Origin | User request and allocation on 2026-12-22. Research and handoff only. |
| Readiness | Pilot handed off on 2026-12-22. See [report](REPORT.md) and [handoff](HANDOFF.md). |
| Baseline | Local main `848b4769`, catalogue `cldr-49.0.0-b6bcdb7e9236`, history `history-5f955500625e`, monthly `monthly-77b433187735`. Recheck at claim. |
| Authorized writes | Own investigation and workflow fields under [protocol §4](../../PROTOCOL.md#4-who-may-write-what). No production edits. |

## Question

How could the app value a holding through rapid price rises and falls without assigning a consumer price index to a token?

## Scope and first step

The user approved Bitcoin (BTC), ether (ETH), Dogecoin (DOGE), Litecoin (LTC), XRP, Solana (SOL), USD Coin (USDC) and Tether (USDT) for research on 2026-12-22. Compare all eight on matching days. Test source identity, quotation direction, precision, timestamps, missing days and terms. Evaluate other candidates against the same evidence. Review high-inflation date controls separately from episode classification.

## Prior work and leads

[Spec D8 and §2](../../../spec.md#9-decisions) currently exclude crypto. The user commissioned this research on 2026-12-22. Check the [fallback provider](../../../../src/lib/data/rates/providers.ts) and an independently documented market series.

## Deliverables and acceptance

Deliver a coverage and rights matrix and examples of gains and losses. Separate asset price, issuance and consumer inflation. No automatic CPI episodes. Test USDC and USDT at their separate observed prices, including departures from dollar parity.

Apply [S1–S5](../../BACKLOG.md#standard-acceptance-criteria). Deliver a report, a handoff and
a table of evidence or decision cases in `data/`. For each proposed rate give the date, place,
unit, direction, record or quotation with locator, reuse terms, check, tier and reason. Compare
with the baseline. Record unsupported cases and the precise missing evidence. Include a test
for each permitted route and for one route that must remain unavailable.
