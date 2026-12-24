# R-146 handoff · Local scope

Codex, 2026-12-22. [Evidence](REPORT.md) · [Acceptance rows](data/cases.csv).

Propose a single cited example in scripts/data/sources/ancient.ts alongside X-ATT,
25 black salt bars bought for 1 thaler on the named route. Keep the interval as text.
No ordinary anchor, nearest year, interpolation, fractional lot or extrapolation.
Test that the unpriced contemporaneous resale remains blank. Show a museum description
for the Kissi penny and withdrawal history for the manilla. No currency codes yet.

Review question — how to handle withdrawal schedules? Default to a separate one-way
operation by type and authorised batch, with exact dates and payment office, only
after page 137 and any superseding notices have been checked. No market price.

[Secondary batch reconstruction](REPORT.md#secondary-reconstruction-for-testing-only)
now supports a test fixture for each type. Run `python3 -I data/redemption.py` here.
Keep this separately gated from the checked examples.

[Shared rule checks](../R-150-comparable-measures/data/local_examples.py) exercise these
fixtures and reject unknown scopes. [Baseline and acceptance](TASK.md).

See the [seasonal salt quotations and redemption check](FOLLOWUP.md).

The [assembly announcement OCR](FOLLOWUP.md#assembly-announcement-recovered-in-searchable-text)
agrees with the secondary model on all three multiples. It supplies no evidence
of a completed transaction. Keep the image and amendment checks open.

[Usage spans, dated prices and open checks](../R-150-comparable-measures/USAGE.md) extend this handoff.

[Local evidence, 2026-12-23](LOCAL.md) adds examples and exclusions.

[Guinea lots](LOCAL.md#forest-guinea) and [regional salt evidence](LOCAL.md#ethiopian-regional-comparisons)
are additional examples only. Key on period, locality, account, grade and
counter-unit before displaying a lot. Block computations across accounts.

[Early and late Nigerian evidence](FOLLOWUP.md#nigerian-market-coverage-19021949) separates type, market, report and statutory terms. The 1950 account confirms the actual withdrawal end.

## Earlier bars and regional standards

[Seven comparisons](data/bars.csv) from [National Open University of
Nigeria, TSM 241, printed p. 124, §§3.3.3–4](https://nou.edu.ng/coursewarecontent/TSM%20241%20Understanding%20Tourist%20and%20Hosts.pdf#page=134).
The iron bar passage reads “1790 a bar was worth 40 manilas or five
shillings” and “1869 it was worth only six pence”. Preserve both
denominators, the unspecified type and the missing market. **Derived**
40 ÷ 5 = 8 unspecified pieces per shilling in that example alone.
The separate “one shilling in Old Calabar in 1856” is for the so-called
copper bar, described there as a brass rod. No price path between the three
dates. Pending earlier trade records, use tier D. No guaranteed sterling
conversion. The course's rounded withdrawal count conflicts with the
[later legislative return](FOLLOWUP.md#nigerian-market-coverage-19021949).
Prefer the latter for that question.

The same page gives “1 gabada was worth 8 cowries”, “4 gabada worth
1 copper bar” and “18 to the ‘bar’”. **Derived** 4 × 8 = 32 cowries
in the Borno cloth example. The last quotation concerns Calabar wire.
Keep both episodes undated. Do not join the regionally different bars.

[Southern Ethiopian salt](data/southern.csv) extends the [amole study](LOCAL.md).
[Journal des Africanistes, ‘Primitive money’ in Ethiopia, p. 222](https://www.persee.fr/doc/jafr_0037-9166_1962_num_32_2_1358?pageId=T1_222)
identifies “Wallega, Illubabor, Mocha and Kaffa”. [P. 223 and notes
1–2](https://www.persee.fr/doc/jafr_0037-9166_1962_num_32_2_1358?pageId=T1_223)
give “about one twelfth of a dollar”, “between 700 and 900 grammes”,
“between 3 and 6 to a dollar”, “200 or 300 grammes” and “9 or 10 to
the dollar”. **Derived** 1 ÷ (1/12) ≈ 12 small bars per source dollar.
The notes cite Paris editions of 1900, 1901 and 1913. These are publication
years only. Tier C for the secondary account. Keep the Saki boundary and
the distinction between bagé, amole and unspecified smaller pieces. Both
Kaffa and Mocha recur across accounts. Do not assume identical bars,
pair a particular weight with a price, or equate the dollar to USD.
Reuse rights for both studies unverified.
