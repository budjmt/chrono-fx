# R-047 · Denarius silver, 64–100 CE

Codex verification, 2026-12-08. Baseline `844ba8c`, `history-eadc6b0213b9`. Builds on the [received report](2026-12-08-R-047-denarius-silver.md). The [issue ledger](data/denarius-silver-by-reign.csv) records standard estimates, app spot checks and later gaps. The source files are in `.cache/research/R-047/`.

## Findings

1. The public ADS denarius workbook contains 728 distinct specimen IDs and all 728 values in `WEIGHT` are the literal `<null>`. It contains zero rows with `EMPEROR` or `NAMED` set to Trajan. The collection and workbook titles extend to the Trajan reform, so use the file's actual contents when defining its coverage.
2. The publisher's page 701 confirms distinct Rome issues in 68, 69 and 82–85 CE. The appendix gives approximate reconstructed mint targets. ADS reports elemental Ag and bullion in separate columns. An issue standard expressed as nominal bullion cannot directly replace a fine-Ag conversion.
3. The Vienna team's published follow-up confirms the drop to an approximately 80% Ag mint target in 100 CE and reports about 88% measured average for both Nerva and Trajan COS II. This supports the direction and year of ChronoFX's existing step. An original paired gross weight–fineness table is still needed to assess the 100 CE level.

## Sources and checks

| Source                                                                                                                                                                                       | Verified evidence                                                                                                                                                                                                                                                        | Reuse                                                                                                                                                                                                                                                                                       |
| -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| [ADS deposit 10.5284/1035238](https://doi.org/10.5284/1035238), denarius workbook `ads.xlsx`                                                                                                 | Sheet `Denarii JC to Trajans reform`, row 1 `I1 WEIGHT`, `AA1 SILVER`, `AB1 BULLION`. Row 2 sample BCC10 has `I2 <null>`, `AA2 78.395403330497004`, `AB2 79.370093293038806`. Element concentrations are weight percentages.                                             | The deposit links the [ADS terms](https://archaeologydataservice.ac.uk/about/policies/use-access-to-data/ads-terms-of-use-and-access/), including a legacy common access agreement limiting duplication. Diagnostic use here. Confirm deposit-specific rights before shipping a derivative. |
| [Butcher and Ponting, Appendix 1 p. 701](https://static.cambridge.org/content/id/urn%3Acambridge.org%3Aid%3Abook%3A9781139225274/resource/name/firstPage-9781139225274apx1_p701-703_CBO.jpg) | Publisher image checked. Caption says “All figures are approximate.” The ledger records the approximate gross, fineness and printed silver-weight columns. Page ends at Trajan 98–99.                                                                                    | Publisher preview. Check only.                                                                                                                                                                                                                                                              |
| [Rodrigues et al. 2011, pp. 985–986, Table 2](https://zenodo.org/records/7997691)                                                                                                            | PDF retrieved and page 986 visually checked. Table lists 3 Nerva specimens, 8 from Trajan COS II (98–99), 4 from COS III (100). Text identifies “a standard of 80%” adopted in 100, broadly maintained through 117. Same specimen programme as the earlier Woytek study. | Zenodo record says CC BY 4.0. The PDF carries a publisher copyright notice. Cite factual results and check rights before supplying source tables.                                                                                                                                           |
| [ADS introduction](https://archaeologydataservice.ac.uk/archives/view/coins_lt_2005/) and [Wood et al. 2023](https://intarch.ac.uk/journal/issue61/10/)                                      | The ADS team explains surface enrichment in Walker's XRF studies and the use of interior material. Wood uses the same ADS family, so it cannot serve as independent coin evidence.                                                                                       | Check only.                                                                                                                                                                                                                                                                                 |

Programmatic audit used Python's ZIP/XML reader to resolve shared strings. Count one unique `REF` per main-sheet data row. For Rome, filter `MINT` to `Rome`, group by `EMPEROR` and count records. Keep `NAMED` separate since junior figures can appear on coins of another reign. The eight Rome groups total 577 records. The 29 Otho rows and 124 Domitian rows pool issues and therefore have no annual interpretation. The aggregate counts below are descriptive.

| Rome regime | ADS records | With elemental Ag | With paired gross mass and Ag |
| ----------- | ----------: | ----------------: | ----------------------------: |
| Nero        |          56 |                56 |                             0 |
| Galba       |          18 |                18 |                             0 |
| Otho        |          29 |                29 |                             0 |
| Vitellius   |          36 |                36 |                             0 |
| Vespasian   |         201 |               201 |                             0 |
| Titus       |          61 |                61 |                             0 |
| Domitian    |         124 |               124 |                             0 |
| Nerva       |          52 |                52 |                             0 |
| Trajan      |           0 |                 0 |                             0 |

SHA-256 of the exact ADS workbook `368dc43fabf4c54c8553f37d7cbe3d524a815d089cf0c951f9699eb9f244c580`. No source workbook or specimen table is reproduced here.

## Quantitative impact

Ran the application's conversion function via `pnpm exec tsx` on checked-in catalog, history and rate JSON. A request for 100 `X-XRD` on a pinned year to `XAG` on the same year with `metal` gives the following results. **Derived** grams per denarius = troy ounces × 31.1034768 ÷ 100. The ranges below reflect the shipped annual model during the pilot.

| Years | XAG from 100 denarii | g fine Ag per denarius | Tier |
| ----- | -------------------: | ---------------------: | ---- |
| 64–68 |              9.05461 |                2.81630 | C    |
| 69–81 |              8.53679 |                2.65524 | B    |
| 82–84 |             10.40075 |                3.23500 | C    |
| 85–99 |              9.60384 |                2.98713 | B    |
| 100   |              8.53679 |                2.65524 | B    |

- The 99→100 CE app step is −0.33189 g/denarius, −1.06705 troy oz per 100, or −11.11%. The Vienna evidence corroborates a reduction at 100. It measures composition, so the direction can be confirmed separately from the mass of 100 coins.
- The received report's Woytek-derived 2.562 g mean for four surviving 100 CE coins is about −0.0932 g/coin, −9.32 g per 100 or −3.51% against the checked app baseline. This is a sensitivity comparison. The original paired rows in Woytek Table 1 still need to be image-checked. The four specimens do not measure the mint target or a representative annual mean.
- Domitian's post-reform I printed proxy of 3.55 g differs by +0.3150 g or +9.74% against the 83 CE shipped result. This comparison mixes nominal bullion with elemental Ag. Replacing an annual point would also conceal the coexistence of standards near the issue boundary.
- Zero newly covered app years and zero replacements are proposed. The recovery improves source documentation and the reliability of the date assigned to the 100 CE step. A future accuracy change needs issue-dated paired weights and assays, including mint, specimen wear and the intended meaning of the conversion.

## Gaps and failed routes

The ADS file contains no gross masses. Obtain Woytek et al. 2007, [Table 1](https://www.jstor.org/stable/42666937), and Cambridge Appendix p. 702 plus its methods. Obtain the original gross weight tables by issue before estimating elemental mass. Walker's surface XRF is useful for tracing earlier scholarship and gross weights where checked. Use a method-compatible interior assay for fineness. The Duncan-Jones 103-per-pound claim remains unchecked at the original table.

The ledger treats 101–117 as independently supported for fineness. Reign-level fine mass for 118–243 and the change in meaning from a physical coin to a tariffed account unit in 267–300 remain open. The [R-049 handoff](../R-049-antoninianus-egypt-inflation/HANDOFF.md) owns the 244–266 Antoninianus gap and the specific coin-to-account conversion assumptions. The 301 edict is a boundary accounting benchmark. It supplies no mass for a physical 300 CE denarius.
