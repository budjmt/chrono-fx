# R-142 handoff · Tobacco

Codex, 2026-12-22. [Evidence](REPORT.md) · [Acceptance fixtures](data/cases.csv).

In scripts/data/sources/ancient.ts keep X-VAC and X-MDC unchanged. Propose a
separate local examples file scripts/data/sources/tobacco.ts with keys va-act
(2d/net lb), md-lot (159d for this sale only), md-book (3/2 d/account lb).
Use integer ratios and display local pence plus pounds. Keep the source date precision.
Show basis, grade if known, warehouse or jurisdiction, charges unknown and relevant
exceptions. A blank output means unavailable. Disable reverse sales, interpolation,
redemption, onward FX and a generic price for a hogshead. No change to existing conversions.

Review question — should users enter arbitrary amounts? Default to fixed examples for the
sale and statute, scaled accounting amounts only for the specified inspection books.
To widen scope obtain inspection details, the matching original sale account, proof of the
currency issue and receipt terms including locality, shrinkage and fees.

[Shared rule checks](../R-150-comparable-measures/data/local_examples.py) exercise these
fixtures and reject unknown scopes. [Baseline and acceptance](TASK.md).

[Virginia price and legal extensions](EXTENSION.md) add an earlier statutory example.

[Maryland transfer notes](EXTENSION.md#maryland-transfer-notes) now have
three statutory fee examples and auction procedures. Keep the 1761 sale
independent. No evidence that its stated price covered any of these charges.

[Virginia price coverage](EXTENSION.md#virginia-price-table-16151789) adds two local price bases. Require an explicit quantity unit and year. Keep missing years empty.

[Maryland 1659–1710](EXTENSION.md#maryland-16591710) is a separate sterling farm comparison. Expose method and appraisal range. Keep local pound accounting distinct.

[Consolidated coverage](EXTENSION.md#chesapeake-annual-comparison-16151789) now takes priority. Keep both 1772 and 1773 assumptions visible. Hold redistribution pending review of the revised regional study.
