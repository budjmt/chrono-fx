# Review choices, 2026-12-23

[Additional dated evidence by type and region](DENSITY.md)
Use [coverage by measure](DECISIONS.md#time-coverage), the [usage register](USAGE.md)
and the evidence linked below. No release decisions are assumed. The selected
research series use provisional prices with visible labels. Keep a stricter
view available that rejects modelled endpoints.

## Choices that affect the result

| Question | Working choice | Evidence and unresolved issue |
| --- | --- | --- |
| May one reference cross local markets? | Yes for a named quantity, with both market names and period dates visible. Keep local lookups separate. | [R-150](GAPS.md). [Withheld Lisbon tests](GAPS.md#lisbon-continuity-test-2026-12-23) favour local interpolation when the goal is Lisbon continuity. Never describe the result as a local inflation rate. |
| Should estimates extend bread before 1264? | Include five tier E years in research. Exclude in observed-only mode. | [Bread sensitivity](GAPS.md#bread-from-1259-and-the-alternative-builders-series). The overlap checks consistency against predictions. |
| Can a building craftsman replace a carpenter? | No. Keep the broader decade series separate. Add the Southwark account as one period. | [Wage evidence](GAPS.md#southwark-12081209). [American Builder, October 1931, PDF p. 76](https://www.usmodernist.org/AB/AB-1931-10.pdf#page=76) ends its carpenter table at “1930”. The issue date cannot supply a 1931 rate. The [BLS retrospective](GAPS.md#chicago-in-1931) resolves that gap. |
| Which mon quote should appear? | Select the [labelled market](data/mon-selection.csv) for research with warnings on three conflicting rows. Offer official schedules separately. | [Cash midpoints](USAGE.md#annual-japanese-market-evidence). No interpolation, no silver rate for medieval Japan. |
| Can a rice koku imply a tax or stipend? | No. Retain 35 conditional glutinous comparisons and eight separate sensitivity cases in research only. | [R-143](../R-143-agricultural-accounts/HANDOFF.md). The monme match and cash settlement basis remain uncertain. |
| Can the US retail series reach 2025? | Permit eleven matched months only with explicit selection. | [R-149](../R-149-rice-bread/HANDOFF.md). No October 2025 estimate. The main series already reach 2025. |
| Which digital price belongs to a year? | Use complete daily means for average-price comparisons. Use dated closes for holdings. | [R-148](../R-148-digital-assets/HANDOFF.md). Never impose parity on USDT or USDC. Retain attribution and non-commercial review. |

## Cases requiring a specific instrument

| Study | Working choice | Keep unavailable |
| --- | --- | --- |
| [R-141](../R-141-tax-pengo/HANDOFF.md) | Separate daily tax factors, private quotes and local produce. | Mixed-market calculations, Sunday estimates, reuse of uncleared daily tables |
| [R-142](../R-142-tobacco-notes/EXTENSION.md) | Distinguish 1755 and 1758 debt discharge from crop prices. | A constant tobacco price, note redemption, or any unsupported cash issue |
| [R-144](../R-144-fur-textiles/LOCAL.md) | Show named posts, legal cloth, accounting values and tribute cloth separately. | A generic beaver token or fixed physical ell |
| [R-145](../R-145-clearing-units/HANDOFF.md) | Require the specific agreement and account. Honour suspension even where a unit is defined. | Unrestricted retail exchange or automatic succession to a national unit |
| [R-146](../R-146-metal-salt/LOCAL.md) | Keep place, season, piece type and counter-unit. | Averaging across markets or converting a cattle valuation into cash |
| [R-147](../R-147-emergency-labour/HANDOFF.md) | Index catalogue examples by issuer. Separate credited labour from wages. | Unverified redemption, inferred expiry, or a universal hourly cash rate |

Land and rent remain on hold as requested. No change to their reviewed examples. The user lifted
the hold on [household PPP](../R-063-alternative-purchasing-power-measures/HANDOFF.md#integration-2026-12-24)
on 2026-12-24.

## Reproduction

From the repository root, run the following read-only checks. The first
uses the research extracts alone. The next four require cached inputs.
The research extracts contain no production authorisation.

```sh
python3 -I docs/research/investigations/R-150-comparable-measures/data/review.py
python3 -I docs/research/investigations/R-150-comparable-measures/data/bread-backcast.py
python3 -I docs/research/investigations/R-150-comparable-measures/data/journal-check.py
python3 -I docs/research/investigations/R-148-digital-assets/data/calendar.py
sha256sum -c docs/research/investigations/R-150-comparable-measures/data/priority-inputs.sha256
```

## Remaining source checks

* The [index check](MON.md#edo-index-reconciliation) supports three disputed Edo values. Keep the conflicts visible until original records confirm them. Retain the four
  regional substitutions in the research view only.
* [The Guinea continuation](../R-146-metal-salt/LOCAL.md#forest-guinea) resolves the 1910 count. The
  Nigerian withdrawal table still needs a legible page image and any
  amendment. A text-only match is insufficient for redemption.
* A matching sale book is still missing for Virginia warehouse receipts
  and the Maryland lot. Treat the overseas tobacco price as a different
  basis. Identifying a publication year alone cannot date an older tariff.
* The main reference timelines reach 2025. Additional value would come
  from a Lisbon record for 1763, better
  local coverage for military and ration years, and contemporary evidence
  replacing predictions. Keep missing observations visible.
* The [local link and table checks](data/links.py) run with the offline
  suite. They do not assert that remote links are live or grant rights.

[Further East African comparisons](USAGE.md#east-african-comparisons)
include 53 salt records, 14 cloth equivalents and nine iron comparisons.
Default to local examples only. To omit all three disputed Japanese records,
run `python3 -I data/mon-markets.py --strict` from this folder.

## Decisions after the additional coverage pass

See [dated evidence by type](DENSITY.md). The following defaults allow
review of the findings without deciding publication rights.

| Question | Default pending review |
| --- | --- |
| Combine the Japanese locations and the two new early quotes? | Offer the 268-year reference with market labels. For a strictly local request reject any substitution. Keep the two imputed prices in the previous purchasing-power work identifiable. |
| Give a single tobacco price in 1772 or 1773? | Show both results with the exchange assumptions. Keep receipt redemption unavailable without the corresponding sale record. |
| Substitute another district when a cloth row is blank? | Only for the explicitly regional comparison. Show Mýrasýsla for both weaves from May 1900. |
| Treat the regnal account labels as modern dates? | Retain regnal dates. Require a selected edition and chronology before any calendar mapping. |
| Fill the remaining post, metal, clearing and labour gaps between accounts? | Require dated returns or contracts. Keep the German delivery valuation separate from final debt settlement. Retain gross labour values while fee rules conflict. |
| Combine seasonal and annual data? | Keep period and grade explicit. Offer complete quarters for US products, separate harvest observations in Korea and complete UTC months for digital assets. |
| Revisit land, rent or household PPP? | Keep land and rent on hold as requested. Household PPP: hold lifted by the user on 2026-12-24, and built (R-063). |
