# R-173 handoff: Governments’ holdings of the eight digital assets, by date

| Field | Value |
| --- | --- |
| Task | R-173 |
| From | Claude Code (Claude Opus 5.6) |
| Date | 2026-12-28 |
| Checkout and baseline | `main` at `6f196bfc`; no data or app changes |
| Report | [REPORT.md](REPORT.md) |

## Outcome

Answered. Official records give dated seizures and sales, but almost never a balance over time. No map of holdings is recommended for any asset. A dated list would be sound for BTC, ETH and USDT.

## Acceptance criteria

| Criterion (from TASK.md) | Met? | Evidence |
| --- | --- | --- |
| Official record, or a lower tier for a secondary report | yes | [holdings.csv](data/holdings.csv), columns `source`, `tier`, `reason` |
| Conflicting totals side by side, with the reason | yes | PlusToken; El Salvador; "Five governments with no official amount" |
| "No record found" never written as zero | yes | [coverage.csv](data/coverage.csv) |
| A recommendation for each asset, with counts | yes | "What this supports, for each asset" |
| S1–S5 | partly | Reuse terms are not checked for every source (see below) |

## Proposed changes

None yet. The [spec](../../../spec.md) limits digital assets to prices, so showing any of this needs the user's decision first.

## Decisions needed

Decided by the user on 2026-12-28: keep as research.

1. **Show a dated list, or stop here?** Recommended: stop here, and keep the findings as research. A list would have 30 or so entries, most of them court cases, and does not help anyone convert money.
   The alternative is a short list on the pages for BTC, ETH and USDT, which would need a change to the spec.

## Not checked

- Reuse terms for the court, police and ministry pages, and for the Bitcoin Office's data. Needed only if figures are shown.
- An independent audit by the `financial-history-auditor`. Needed before any figure goes into the app.
- The leads in REPORT.md, above all the $225 million US case, which may be mostly USDT.

## Follow-up tasks

None proposed unless a list is wanted.

## Review

2026-12-28: closed with no change to the app. The user chose to keep the findings as research. The figures have not been audited independently.
