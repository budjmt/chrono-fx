# R-031 · M5 exit: published reference conversions and tolerances

| Field                | Value                                                                                                                                                    |
| -------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Task record          | [R-031 in BACKLOG.md](../../BACKLOG.md#r-031)                                                                                                            |
| Priority             | P1                                                                                                                                                       |
| Suited to            | Deep Research, then Codex                                                                                                                                |
| Readiness            | Ready                                                                                                                                                    |
| Dependencies         | No preceding task required for the first part.                                                                                                           |
| Branch if authorised | `research/R-031-m5-exit-reference-conversions`                                                                                                           |
| Authorized writes    | Own investigation and workflow fields under [PROTOCOL.md §4](../../PROTOCOL.md#4-who-may-write-what). Production changes require separate authorisation. |

## Question

Find independent published estimates and defensible tolerances for the two existing M5 reference conversions. The required cases are 1 GBP of 1700 to a stated modern GBP year, and a Dutch guilder of 1600 to pounds of 1600.

## Baseline and prior work

Start from revision `844ba8c` and history `history-eadc6b0213b9`. Recheck the relevant catalog, history, monthly data, rate snapshot or audit at claim time. Record the exact revisions and data versions used. Treat backlog figures as baselines or leads until compared with the built data or originals.

Both exit examples have existing test cases. Use the baseline and comparison method in the first part above. The task seeks independent corroboration, better evidence or a defensible revised tolerance.

Review [TODO, "M5"](../../../../TODO.md#m5-deep-history); [spec, M5](../../../spec.md#m5-deep-history-deferred); [m5/golden-refs.md](../../m5/golden-refs.md). Check [the research index](../../INDEX.md) for earlier investigations before using external sources.

## Scope and methods

- First part: Check existing benchmarks before proposing replacements. Tests already compare GBP 1700→2016 with Bank of England A47 (129.94 GBP per £1, tolerance 15% across the benchmark set, a 10% inner check for 1700, tier B). The shipped spec records 119.30 GBP for that app comparison. The guilder 1600 same-year silver test is bracketed by 1583 and 1618 rates from historical silver equivalents, with tier B and about 10.08 guilders per pound in the spec. Prioritise independent published comparisons.
- Methods: Academic benchmarks, then pinned engine tests.
- Optional cases are the florin c. 1300, the pound c. 1300 and the livre tournois c. 1700. Keep validation-only data out of proposed distribution.
- Coordination: Deep Research finds independent publications; Codex re-runs the pinned engine checks. [R-053](../../investigations/R-053-florin-sterling-1300/TASK.md) can supply an optional florin point.

## Deliverables

- `data/m5-reference-tests.csv` with amount, source and target units and years, method, source point/range, independent source or explained absence, shipped output/tier, tolerance and reason.
- `REPORT.md` using the [report template](../../REPORT-TEMPLATE.md), including quantitative impact where measurable.
- `HANDOFF.md` using the [handoff template](../../HANDOFF-TEMPLATE.md), with exact proposed entries or a decision brief, checks, and unresolved parts.

## Evidence and acceptance

1. Return two required same-method benchmark dossiers covering GBP to dated modern GBP and 1600 NLG to 1600 GBP. Mark which existing checks are corroborated or need revision; keep market-rate checks distinct from silver equivalents. Include other 1300–1800 cases only after those dossiers.
2. Meet the applicable [S1–S5 criteria](../../BACKLOG.md#standard-acceptance-criteria) and the [sourcing guide](../../sourcing-guide.md). Each material claim needs a source and locator, a brief excerpt or exact data record, units, and applicable reuse terms. Visually inspect printed tables. Label derived values and give their inputs and formula.
3. For a proposed app change, include the existing result and tier or its absence, the proposed value or method, the absolute and percentage difference where defined, affected units and dates, newly covered observations, representative conversions, impact category and regression risk. Give the reason for any impact that cannot be quantified.
4. Give each target a disposition. Log inaccessible evidence, failed searches, deferred parts and what would settle each open point. A handoff may report partial evidence.

## Commissioning prompt

[Submit this Deep Research prompt](DEEP-RESEARCH-PROMPT.md). Verify its returned evidence against the originals before handoff.
