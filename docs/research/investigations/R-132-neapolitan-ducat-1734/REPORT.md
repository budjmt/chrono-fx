# R-132: the Neapolitan ducat's silver, 1734–1783

Carried out 2026-12-19 by Claude Code, in research mode. It continues [R-131](../R-131-neapolitan-ducat/REPORT.md), §4. Baseline: `main` at `037e3f88`.
Nothing in `scripts/`, `src/` or `static/` was changed.

## Result

One standard held: a piastra of 12 carlini weighing 570 acini, 10 ounces 18 sterlini fine in 12. That is **19.22 g of fine silver a ducat** (derived, [data/derive.mjs](data/derive.mjs)).

| Years     | App now | Found       | Difference | Tier |
| --------- | ------- | ----------- | ---------- | ---- |
| 1734–1758 | 18 g    | **19.22 g** | +6.8%      | B    |
| 1759–1783 | 18.5 g  | **19.22 g** | +3.9%      | B    |

Nothing was found that supports a change in 1759.

## 1. Fineness: 10 ounces 18 sterlini

- **The decree of 20 December 1756** (Prammatica LXVIII _De monetis_), on new half carlini: they were found "della solita bontà di carate dieci, e sterlini dieciotto, con cui di suo Real ordine sono state battute tutte
  le altre precedenti monete di argento". In _Nuova collezione delle prammatiche_, vol. VII (Naples, 1804), p. 367, read on the page image.
- **Galiani**, _Della moneta_, note XIV to the second edition, pp. 329–330 of the 1915 edition (p. 329 read on the page image): silver was "di undici once di puro a libra. Su questo piede si è battuta fino al 1735", then "si battettero di once
  dieci e sterlini 18". In October 1747 the coinage deputies protested. The king ordered the coin to be struck at the weight and value of that of 1735 and 1736 (dispatch of 11 October 1747).

Twenty sterlini make an ounce: Galiani calls 18 "due sterlini meno delle once 11". The fineness is 10.9/12, or 0.9083.

## 2. Weight: 570 acini

- **Carboneri** (web transcription): the "piastra nuova anteriore al 1784" weighed "28 trappesi e 10 acini", 570 acini, or 25.39 g.
- **Kelly** (1821), vol. 2, p. 165: the 12 carlini "before 1784" weighed 16 dwt 7 gr, which is 568.7 acini (derived). That is within 0.3%.

## 3. Why the other figures differ

- **Liganda's 19.57 g** joins 575 acini to 11 ounces and dates them to 21 November 1749. Carboneri gives 575 acini to the _old_ piastra, and 11 ounces ended in 1735 by Galiani. The decree published in December 1749
  (Prammatica LXVI) sets gold coins only.
- **Carboneri's "oncie 10"** for the coins before 1784 drops the 18 sterlini, or is a fault of the transcription. The decree of 1756 and Kelly's assay both contradict it.
- **Kelly's assay**, 18.92 g, is 1.6% lower. The coin's fineness was 0.896. Its date isn't given.
- **Italian Wikipedia's** 18 g and 18.5 g match neither the decree nor the assay.

## 4. Limits

- **1734:** Galiani puts the change in 1735. Coins dated 1734 may be on the old footing of 11 ounces, 19.40 g: 0.9% more. One value is proposed for all the years.
- **After 1756** no text on fineness was found. Kelly's assay and Carboneri's single "new" piastra before 1784 are the evidence that it held.
- The weight rests on a transcription and one coin. Carboneri's printed page was not seen.
- Museum coin weights were not checked: the Italian catalogue (sigecweb.beniculturali.it) did not answer. Numista's page was seen only as a search summary, which gives 25.61 g, and is not used.
- A proposed range is 18.92 to 19.57 g, from Kelly's assay to Liganda's figure.

## Sources

| Source                                                                        | Where                                                      | Rights                     |
| ----------------------------------------------------------------------------- | ---------------------------------------------------------- | -------------------------- |
| _Nuova collezione delle prammatiche del Regno di Napoli_, vol. VII (1804)     | archive.org `bub_gb_A9m2H-WMJAoC`, image n367 = p. 367     | Public domain              |
| Galiani, F., _Della moneta_, ed. F. Nicolini (Bari: Laterza, 1915)            | archive.org `dellamoneta00galiuoft`, image n338 = p. 329   | Facts and short quotes     |
| Kelly, Carboneri, Liganda                                                     | As in [R-131](../R-131-neapolitan-ducat/REPORT.md#sources) | As there                   |

Also searched: the _Pragmaticae_ of 1772 and volumes VI, VIII, IX and X of the _Nuova collezione_, by their text layers; nothing more on silver after 1735 was found. Downloads are in the gitignored `.cache/research/R-132/`.
