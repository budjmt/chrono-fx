# R-150 handoff · Comparable measures

[Additional coverage by type, region and date](DENSITY.md) ·
[Review choices and exceptions, 2026-12-23](REVIEW.md)

Codex, 2026-12-22, [baseline](TASK.md). [Decision brief and source records](REPORT.md) · [All pilot decisions](DECISIONS.md).

**Updated recommendation.** Use [one reference timeline per measure](GAPS.md)
for the standard quantity comparison. It extends the coverage below and takes precedence
where the two differ. Keep the original checks for explicitly local comparisons.

The strategy and four worked examples are ready for review. Run `python3 -I data/check.py` here.
It checks four positive routes, reversals, specific mismatches and common invalid inputs. It models a
single reviewed segment only. It does not infer market compatibility or implement general conversions.

1. Record explicit quantity comparisons and unavailable cases in docs/spec.md F9 and §4.2.
   Begin with R-149 and retail electricity. Keep the default conversion and its range intact.
2. Add separate local price series and a reviewed definition ID in src/lib/domain/types.ts.
   Store prices per stated unit outside FX and CPI. Check scope and gaps in scripts/data/validate.ts.
   Expose a pure quantity comparison from src/lib/domain/convert.ts, with evidence for each step.
3. Pilot land and rent within stable boundaries and skilled hours within an occupation. Add cross-market
   comparisons only after signed-off definitions. Label both places in the explanation and preserve
   explicit choices in links. Block stale mappings when source definitions change.
4. Use the numeric tests in data/check.py at one-cent tolerance and reject each named mismatch.
   Add tests for interval bounds, unknown loaf weight, an index with no level, a month presented as a
   year and a same-currency comparison between two places. Keep R-063 separate.

No production edits. The examples establish feasibility only. Historic sources, charge inclusions,
unit equivalences and any long-run joins need the checks in the report before release.

[Candidate levels and exact tests](REPORT.md#pilot-records-and-validation) supersede the
initial Great Britain example for implementation. Use England E92000001, one-bedroom
private rental stock, Table 1 column L in one release. Keep the earlier example only
for the boundary test. Use the stated edition on every record. Prefer a new definition
key to overwriting a release. Keep price levels and index values distinct.

Review question — what survives a change of technology or occupation? Default to a
local quantity plus a reason if the next endpoint is incompatible. Only a reviewed
mapping may translate scope. Test the examples with
`python3 -I docs/research/investigations/R-150-comparable-measures/data/local_examples.py`.

See the [medieval mon examples](MON.md) and [input hashes](data/priority-inputs.sha256) for the priority review.

[Usage spans, dated prices and open checks](../R-150-comparable-measures/USAGE.md) extend this handoff.
