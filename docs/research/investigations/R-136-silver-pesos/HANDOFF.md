# R-136 handoff: the silver pesos

Evidence: [REPORT.md](REPORT.md). **Integration status:** integrated 2026-12-20, as the user decided; see [Integration](#integration-2026-12-20).

## Decisions for the user

1. Add `X-PEP` (Peruvian peso, 1822–1863), `X-XCA` (Central American peso, 1824–1858) and `X-CWP` (Curaçao peso, 1799–1826)?
2. Colombia: extend `COP` back to 1819 (recommended), or add a separate currency?
3. Correct `COP` for 1837–1846 from 24.443 g to 18.11 g, with a range of 15.34 to 24.43 g?

The Dominican peso is not ready.

## Proposed entries

- **Silver standards**, in `scripts/data/sources/ancient.ts`: the tables in the report for Peru (1822–1839, 1862–1863), Central America, Colombia and Curaçao, as `Standard[]` lists with a market series each, `hub: 'XAG'`, `reach: 0`.
- **Pegs to sterling**, in `FX_PEGS`, `scripts/data/curation.ts`, for `X-PEP`: 240/46 to the pound in 1840 (C), 240/42 in 1857–1860 (C), 240/37 in 1861 (B). Leave 1841–1856 empty.
- **Links**, in `scripts/data/lineage.ts`:

| From    | To      | Date       | Old per new | Tier | Note                                                                        |
| ------- | ------- | ---------- | ----------- | ---- | --------------------------------------------------------------------------- |
| `X-XSD` | `X-PEP` | 1822       | 1           | C    | Replaces `X-XSD` → `PES`                                                    |
| `X-PEP` | `PES`   | 1863-02-14 | 1.25        | B    | The law's 80 centavos to the debased peso                                   |
| `X-XSD` | `X-XCA` | 1824       | 1           | C    | The Spanish standard kept                                                   |
| `X-XCA` | `X-CRP` | 1850       | 1           | C    | Replaces `X-XSD` → `X-CRP`; 8 reales to the peso                            |
| `X-XCA` | `X-GTP` | 1859       | 1           | C    | Replaces `X-XSD` → `X-GTP`                                                  |
| `X-XCA` | `X-HNP` | 1862       | 1           | C    | Replaces `X-XSD` → `X-HNP`; Honduras's own reales were far worse: informational |
| `X-XCA` | `X-SVO` | 1877       | 1           | C    | Replaces `X-XSD` → `X-SVO`; informational                                   |
| `X-XCA` | `X-NIP` | 1878       | 1           | C    | Replaces `X-XSD` → `X-NIP`; informational                                   |
| `X-CWP` | `NLG`   | 1827-01-01 | 0.75        | C    | 1⅓ guilders to the peso (derived); Wikipedia's 3⅓ reaal is wrong, report §4 |

If `COP` is extended, date its link from `X-XSD` 1819.

## Checks when integrating

- Read each quoted figure on its page image, above all the laws of 1826, 1836 and 1839 and Flatt's pence.
- Check that the pegs meet the silver values: 37 pence in 1861 against 18.0 g in 1862.
- Look again on Commons for coins of Peru, Colombia and Curaçao.
- Golden tests: `X-PEP` 1830, 1840 and 1861; `X-XCA` 1830 and 1847; `COP` 1830 and 1840; `X-CWP` 1805 and 1820.
- Follow the sourcing guide's checks. No builder was run here.

## Integration (2026-12-20)

The user's decision: add all three, extend `COP` to 1819 and correct its value.

- **Added** as proposed: the standards, pegs and links above, with pictures. None has a sign: no writing of the time was found with one.
- **Changed:** Curaçao's peso leads to the Dutch guilder (`NLG`), not `ANG`, which the app starts in 1940. The decree of 1826 brought in the Dutch coin system itself.
- **Checked on the page images:** every figure from a scan. The second book by Eckfeldt and Du Bois is cited to p. 2.
- **The pegs meet the silver:** 18.0 g, the value for 1862, was worth about 38 pence (derived, at 60.8 pence to the ounce of sterling silver), against the 37 that Flatt gives for July 1861.
- **Still open:** the text of Central America's law of 1824. The other gaps were filled the same day, below.

## Gaps filled (2026-12-20)

Evidence in [REPORT.md §7](REPORT.md#7-the-gaps-second-pass).

- **`X-PEP`:** 90 US cents in 1854 and 82.5 in 1855–56 (C); 1841–53 carries 1840's 46 pence (D).
- **`X-XCA`:** the range for 1840–58 now goes from worn cut silver, 19.5 g, to the full dollar, 24.1 g. 1850–58 is C, not D.
- **`X-DOR`:** the first Dominican peso, 1844–1861, added by the user's decision, from 10 paper pesos to the silver peso in 1848 to 250 in 1861. Gaps in 1844–47 and 1859–60. It has no successor in the app: Spain took over in 1861.
- **`X-DOT` and `X-DOS`:** the Dominican paper of 1865–1870 and the peso of 1877–1905, added the same day (report, §7). The first is tied to the Mexican silver peso, the second to it until 1896 and then to the US dollar, which replaced it at 5 pesos in 1905.
- **`X-VEP`, `X-NFP` and `X-PEL`:** Venezuela's peso, Newfoundland's pound and Peru's libra, added the same day (report, §8).
- **`PES` 1875–1900 and `X-PEB`:** the silver sol's missing rates, and the paper sol beside it, from the central bank's series (report, §9).
- **`X-PEI`:** Peru's inca of 1880–1882 (report, §10).
