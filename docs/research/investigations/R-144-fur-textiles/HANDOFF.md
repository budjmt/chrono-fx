# R-144 handoff · Local examples

Codex, 2026-12-22. [Report](REPORT.md) · [Directional tests](data/cases.csv).

Propose scripts/data/sources/trade-standards.ts with two reference entries,
Albany-1733 (one standard pelt, three alternative goods) and Gragas (one accepted
piece per cloth eyrir). Display the tariff and legal standard separately. Keep the
latter undated. Show 98.4 × 295.2 cm only with the specified ell assumption.
Test all rows with empty results rejected. No interpolation, cash, scrap, other post,
exchange hub or bidirectional goods trades. Keep X-IEB and the currency list unchanged.

Review question — should a private trading standard appear in search under spec §2?
Default to an educational entry outside the currency selector. Reserve any private
currency exception until a cash settlement is documented.

[Shared rule checks](../R-150-comparable-measures/data/local_examples.py) exercise these
fixtures and reject unknown scopes. [Baseline and acceptance](TASK.md).

See the [post tariffs and Icelandic accounting examples](FOLLOWUP.md).

The [reported winter trade and cloth schedule](data/valuations.csv) add two
display examples. Keep the Heart Lake dollar estimate tied to the 1889 report
and the Icelandic lot tied to the undated proclamation within 1413–1426.
Neither establishes a cash settlement or an annual price.

[Usage spans, dated prices and open checks](../R-150-comparable-measures/USAGE.md) extend this handoff.

[Local evidence, 2026-12-23](LOCAL.md) adds examples and exclusions.

[East African local lots](LOCAL.md#ethiopian-cloth-and-lugh) extend textile
examples. Preserve the dimensions and alternatives in the evidence view.
No cross-market or inter-period rate follows.

[York Factory benchmarks](LOCAL.md#york-factory-benchmarks) add twelve dated accounts. Permit account comparisons, with the article values displayed as portions of their totals.

[Fort Simpson and East Main](LOCAL.md#nineteenth-century-post-and-token-comparisons) add a decade schedule and token fractions. Require a condition for guns. Keep the 1910 token lead outside the cash path.

[Iceland](ICELAND.md) adds dated reckonings and 25 consecutive schedules covering Dalasýsla and a further four with regional alternatives. Require a specific weave and mid-May period. Do not extend medieval legal tender to these dates.
