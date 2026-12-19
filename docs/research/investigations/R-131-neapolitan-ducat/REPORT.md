# R-131: the Neapolitan ducat's silver, 1784–1817

## Result

The app's 18.5 g of fine silver a ducat is too low for 1784–1817. The mint's standards give:

| Years     | App now      | Standard     | Difference |
| --------- | ------------ | ------------ | ---------- |
| 1784–1794 | 18.5 g, B    | **18.957 g** | +2.5%      |
| 1795–1817 | 18.5 g, B, C | **19.119 g** | +3.3%      |

Kelly's assays of the coins themselves (1791, 1796, 1799, 1805) give 19.11 to 19.22 g, so they agree with the standards and not with the app.
A silver-based conversion from ducats in these years is 2.4% to 3.2% too low. The standard of 1795 is also the standard of 1818, so the app's step of 3.3% in 1818 disappears.

The years before 1784 look low too, but their standard is not settled (§4).

All gram figures are **derived**, by [data/derive.mjs](data/derive.mjs).

## 1. Where the app's figure comes from

Italian Wikipedia, "Grano (moneta)", read again on 2026-12-19: "Il carlino da 10 grana passò da 2 g a 2,22. Il titolo cambiò in 833/... ma il peso totale del fino salì da 1,8 g a 1,85."
Ten carlini make 18.5 g. The article dates this to 1759 and gives nothing for 1784. Its fineness, 833, is the one the other sources date from 1784. The carlino of 1784 would weigh
2.275 g (51.06 acini, derived) and not 2.22 g. The app's entry for 1800–1817 carries the same figure on.

## 2. The standards

The Neapolitan pound is 320.759 g, of 7,200 acini; 20 acini make a trappeso. Silver "of 10" is 10 twelfths fine.

- **21 May 1784.** Carboneri (1915), in a web transcription without page numbers: "Ducato del 1784 e seg del peso di 25 trappesi e 10 5/8 acini al titolo di oncie 10".
  That is 510.625 acini, **18.957 g** fine. The half ducat (12 trappesi 15 5/16 acini) is exactly half.
- **The same, in Liganda:** "Piastre of 1.2 Ducats at 612¾ Neapolitan acini of 10-deniers silver (Ducat = 18'941.43mg AG fine)". 612¾ acini is 1.2 × 510.625, so it agrees with Carboneri's ducat.
  Liganda's gram figure does not follow from it: 612¾ gives 18.957 g, and 18.941 g is what 612¼ gives. Carboneri's piastre is transcribed as 30 trappesi 12¼ acini, which is 612¼.
  The ducat and the half ducat both point to 612¾, so 12¼ is taken as a slip. The choice moves the result by 0.08%.
- **27 November 1794.** Liganda: "Piastre of 1.2 Ducats at 618 Neapolitan acini of 10-deniers silver (Ducat = 19'119.32mg AG fine)". Recomputed: 19.119 g, the same.
  Carboneri does not mention this change. The assays in §3 support it.
- **1818.** Kelly, vol. 1, p. 263: "the silver Ducat, which weighs 515 Neapolitan Grains (Acini), 354 English Grains, or 22,943 Grammes". 515 acini is 618 ÷ 1.2: the law of 1818 kept the weight of 1794.

Carboneri says the coins of Joseph Bonaparte (1806–1808) "corrispondono per titolo, peso e diametro a quelle borboniche", and that Murat struck piastres "dell'antico sistema" in 1809 and 1810.
Nothing found puts a different silver coin of account between 1795 and 1817.

## 3. The assays

Kelly, _The Universal Cambist_ (2nd ed., 1821), vol. 2, p. 165, "New Table of Silver Coins", read on the page image. The pure silver printed in each row was recomputed from its weight and assay; every row agrees within 0.1 grain.

| Coin                                     | Weight, dwt gr | Pure silver, grains | Fineness | Fine g a ducat | Against 18.5 g |
| ---------------------------------------- | -------------- | ------------------- | -------- | -------------- | -------------- |
| Ducat, old                               | 14 0           | 305.2               | 0.908    | 19.777         | +6.9%          |
| Piece of 12 carlini (before 1784)        | 16 7           | 350.3               | 0.896    | 18.916         | +2.2%          |
| Ducat, new                               | 14 15          | 295.4               | 0.842    | 19.142         | +3.5%          |
| Piece of 12 carlini of 1791              | 17 15          | 356                 | 0.842    | 19.224         | +3.9%          |
| Ditto of 1796                            | 17 16¾         | 353.9               | 0.833    | 19.110         | +3.3%          |
| Ditto of the Neapolitan Republic (1799)  | 17 16¾         | 353.9               | 0.833    | 19.110         | +3.3%          |
| Ditto of 1805                            | 17 18¼         | 355.2               | 0.833    | 19.180         | +3.7%          |
| Ditto of 10 carlini (1818)               | 14 18          | 295.1               | 0.833    | 19.122         | +3.4%          |

- The coins of 1796, 1799 and 1805 are within 0.3% of the standard of 1794. The piece of 1796 weighs 618 acini.
- The two coins of the 1784 standard are 1.0% and 1.4% above it, because they assayed finer than 10 twelfths. The standard is preferred to two coins.
- Kelly's assays don't depend on Liganda or Carboneri.

## 4. Before 1784: not settled

The app has 18 g for 1734–1758 and 18.5 g for 1759–1783, from the same article. Other evidence is higher, but it does not agree with itself:

- Liganda, for the decree of 21 November 1749: a piastre of 575 acini at 11 deniers, 19.568 g a ducat.
- Kelly's 12 carlini "before 1784": 18.916 g. It weighs 569 acini and is 0.896 fine, between 10 and 11 twelfths.
- Carboneri, as transcribed, gives the piastre before 1784 as 28 trappesi 10 acini, 570 acini, "al titolo di oncie 10". That would be 17.63 g, which Kelly's assay contradicts. The scan's "10" may be a misreading of 11.

Settling this needs Carboneri's printed page or the text of the 1749 decree. No change is proposed for these years.

## 5. What limits the result

- **It is the value of the coin.** From 1795 the banks' paper ("fedi") had forced currency, and Carboneri says it fell to less than a fifth of its face value. Prices in those years may be in paper. The entry should say so.
- The texts of the 1784 and 1794 decrees were not seen. Liganda is a modern compilation, and Carboneri was read in a transcription.
- The decree of 18 October 1811 rated the ducat at 4.40 lire, 19.8 g at the lira's 4.5 g (derived): 3.6% above the standard. It is an official tariff for the change to the lira, and isn't used.

## Sources

| Source                                                                           | Where                                                                            | Read as             |
| -------------------------------------------------------------------------------- | -------------------------------------------------------------------------------- | ------------------- |
| Kelly, P. (1821). _The Universal Cambist_, 2nd ed., vol. 1, p. 263; vol. 2, p. 165 | archive.org `b22012060_0001`, image n308; `b22012060_0002`, image n192 (public domain) | Page images         |
| Carboneri (1915), chapter on the Two Sicilies                                    | The transcription described in [R-122's report](../R-122-perper-onza/REPORT.md)  | Web transcription   |
| Liganda, "Monetary History - Sicily (Italy)"                                     | As in [R-122's report](../R-122-perper-onza/REPORT.md)                           | Web page            |
| Italian Wikipedia, "Grano (moneta)"                                              | it.wikipedia.org, read 2026-12-19                                                | Page source         |
