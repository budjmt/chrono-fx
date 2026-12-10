# R-032 handoff · Local medieval gold–silver evidence

Review two documented observations in the [report](REPORT.md) and [register](data/medieval-gold-silver.csv). Retain the coverage gap in the global bullion hub. The observations are suitable for a research citation about their own market or instrument.

| Evidence                                                              | Use                                                                                                                           | Review condition                                                                                                                                                        |
| --------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| West Francia, 864-06-25, nominal 12:1 maximum for highly refined gold | Cite the legal limit from MGH II, no. 273, chapter 24, p. 320. Share with R-045 where the date and legal price concept apply. | A model that presents the limit as a legal maximum should preserve its area and document equal pound weights and unknown fineness and duration.                         |
| Bukhara, 522 AH (1128), about 7.5:1 by weight                         | Preserve a local bullion valuation derived via common Ghitrifi prices.                                                        | Confirm the edition and rights for any distributed quotation, the preferred reading and the weight convention. A second contemporary price could strengthen confidence. |
| Byzantine hexagram, conditional 17.55:1                               | Research check of the proposed tariff.                                                                                        | Establish an independent witnessed date and price concept before reconsidering.                                                                                         |

## Integration guard

Keep these rows outside the global `GOLD_IN_SILVER` table in `scripts/data/sources/ancient.ts`. The [replay](data/check-bridge.mts) shows a local Frankish cap automatically pricing English pennies and Byzantine gold through the hub. For Bukhara, one exact-year anchor also interpolates 18 unsupported years. An appropriate future representation would keep legal constraints and local price observations identifiable by kind and geography, without providing a global cross-rate or an interpolated bridge.

For [R-045](../R-045-frankish-denier-evidence/TASK.md), the Pîtres evidence supplies a narrow local comparison at 864. The earlier 806/829 measures still need same-era inputs. Review the Reims record’s dating and terms before treating it as overlapping.
