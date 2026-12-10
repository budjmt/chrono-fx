# R-047 handoff · Denarius silver

| Field    | Value                                                                           |
| -------- | ------------------------------------------------------------------------------- |
| From     | Codex                                                                           |
| Date     | 2026-12-08                                                                      |
| Baseline | `844ba8c`, `history-eadc6b0213b9`                                               |
| Evidence | [Verification](REPORT.md) and [issue ledger](data/denarius-silver-by-reign.csv) |

## Outcome

Partial handoff. Keep the existing 64–100 CE anchors pending issue-level weight evidence. The Vienna work supports the 100 CE drop. The recovered ADS workbook supplies assay concentrations but zero paired weights and zero Trajan rows.

| Acceptance item                           | Disposition                                                                                                                                                    |
| ----------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 64–100 CE reigns, units and uncertainties | Documented. Some years have multiple evidenced issues.                                                                                                         |
| Later reigns and account units            | Open for 118–243 and 267–300. [R-049](../R-049-antoninianus-egypt-inflation/HANDOFF.md) covers the 244–266 dependency.                                         |
| Primary evidence and reuse                | Appendix p. 701 and Vienna p. 986 checked visually. ADS workbook inspected and terms recorded. Paired Woytek table and ADS production reuse remain unresolved. |
| Quantitative comparison                   | Actual app outputs verified. Zero new years or replacements proposed.                                                                                          |

## Proposed review

If updating source notes in `scripts/data/sources/ancient.ts`, cite Rodrigues et al. p. 986 at the 100 CE anchor for the date and approximate fineness only. Preserve the existing value, tier and attribution for the mass estimate. A golden check should retain 9.60384 and 8.53679 XAG per 100 denarii in 99 and 100 CE respectively, within 0.0001 XAG, if the change is documentation only.

Commission the next metrology pass only with a source edition or original tables available. Begin with the paired Woytek table for 97–100 and separately resolve the standard changes within 69 or 82–85. Any app representation of same-year issues requires a decision on the assumed coin.
