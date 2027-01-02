# R-174: currency-years that still have no dollar rate (working notes, 2027-01-02)

Found by asking the app's own converter for every national currency and year since 1793. What was filled is in
m0-data-sources.md, for [1 January](../../m0-data-sources.md#years-the-converter-had-no-rate-for-2027-01-01-r-174) and
[2 January](../../m0-data-sources.md#single-years-and-short-lived-money-2027-01-02-r-174).

The hyperinflations are not gaps. `X-HUP` 1945–46, `X-HUT` 1946, `ZWR` and `X-ZWN` 2008 and `X-PLM` 1923 have a rate for each
month in `monthly.json`; a yearly average would mean little.

`X-XTR` has no rate for 1920–22, when Georgia, Armenia and Azerbaijan had money of their own.

## Goods, shells and metal used as money

`X-CLT`, `X-ETS`, `X-NGK`, `X-SNG`, `X-TDT`, `X-UGC`, `X-USM`, `X-USY`, `X-XDF` and `X-XKS`. They have values only in the years a
source gives one, or between two such years (`X-SNG`, `X-UGC`). From 1800 on, `X-AFR`, `X-IDM`, `X-INW`, `X-KRJ`, `X-MAF`, `X-MLC`, `X-MXC`, `X-NGC`, `X-USL` and `X-XTB` were filled on 2 January 2027
([notes](../../m0-data-sources.md#the-yang-the-kabul-rupee-and-others-18001900-2027-01-02-r-174)). The cowries were made firmer the same day ([notes](../../m0-data-sources.md#cowries-in-bengal-and-west-africa-18001900-2027-01-02-r-174)). Weakest: the yang in 1866–76 ([later evidence](../../m0-data-sources.md#the-korean-yang-again-18001891-2027-01-02-r-174)).

`X-PLE`, the Łódź ghetto's mark, has 1940 and 1942 only. No rate is known for 1941 or 1943–44.

## Left empty on purpose

- `BGO` 1879–80: no money of the Congo had been struck.

## Before 1800

R-200 searched these on 2 January 2027, twice. What it filled is in
[m0-data-sources.md](../../m0-data-sources.md#years-before-1800-that-had-no-value-2027-01-02-r-200). These stay empty.

**No conversion at a rate could be made, or the money wasn't yet in use**

| Money | Years | Why |
| --- | --- | --- |
| `X-GAC`, `X-SCC`, `X-VAT` | 1781–82 | The paper had become worthless, and no rate is given until hard money returned |
| `X-CNZ`, `X-CNQ` | 1351–68, 1216–56 | Paper in its final collapse. A price in copper or silver for a dated year would do |
| `X-CNW` | 1276–1367 | The Yuan used paper |
| `X-GBS` | 1124–35 | No Scots coin is known before about 1136 |
| `X-KRJ` | 1633–77 | The first coins hardly circulated before 1678 |
| `X-XAH` | 1050–1234 | Few dirhams were struck. A dirham-to-dinar rate at Baghdad would do |

**No figure found within about 50 years**

The books named are leads, not read.

| Money | Years | What would fill it |
| --- | --- | --- |
| `X-DEF`, `X-DEO` | 1160–1299, 1101–1400 | A weight and fineness for a regional pfennig |
| `X-NOP` | 1117–1274 | Norwegian pennies assayed by reign (Gullbekk, Skaare) |
| `X-ESN`, `X-ESB` | 1134–93, 928–49 | A fineness for Navarre's first pennies; Barcelona's 10th-century penny |
| `X-ITP` | 1155–1201 | Herlihy's _Pisa_ (1958). The _Liber iurium_ of Genoa was searched by its text layer, without result |
| `X-PTR` | 1430–56 | Left to R-197 |
| `X-RSM` | 1396–1459 | Serbian dinars of the Despotate, by weight |
| `X-IRO`, `X-INX`, `X-ING`, `X-INC` | 224–450; before 350 BCE and 451–600; 518–50; 843–89 | Dated coins with a weight, or prices |
| `X-XSB`, `X-XBD` | 1429–1529; 1622–99 | The same |
| `X-XEK`, `X-XKS`, `X-XGZ` | 1046–61 and 1069–1138; 1700–76; 1620–1727 | The same. R-175 values the Karakhanid dirham only in 1062–68 |
| `X-XYU`, `X-XNB`, `X-AFB`, `X-CNO`, `X-TNC`, `X-XMK`, `X-XOX` | the first or last years of each, BCE | Weights for the earliest and latest issues. |
| `X-CNW`, `X-XSK` | 59–712; 221–724 and 889–1149 | A price of gold, silver or silk in cash between Han and Tang |
| `X-JPK`, `X-KRC` | 708–11 and 729–1000; 244–1050 | The coin has prices in rice (711–855), but rice has no price in metal then |
| `X-XMA` | 900–1299 | The coins soon held less silver; no assay found |
| `X-THS`, `X-THC` | 1238–1781, but for a few years | R-196. The cowrie follows the tical |
| `X-MYC`, `X-KHM` | 1456; 1771–99 | A visitor’s rate. `X-MYC` is counted in the Portuguese real, so it waits for R-197 |
| `X-MXC`, `X-MXH`, `X-MXQ` | to 1527; to 1547; 1486–1527 | None before the conquest: Mexico had no silver money to price them in |
| `X-INW`, `X-NGC`, `X-NGK` | 850–1298; 1500–1649; to 1799 | Shell prices. Hogendorn and Johnson, _The Shell Money of the Slave Trade_ |
| `X-BBS` | 1640–50 | The Barbados pound has no rate before 1651 either |

## Books that would fill gaps before 1800

None of these is free to read in full, as far as a search of the Internet Archive and the source library showed on 2 January 2027.
"Loan" means that the Archive lends it to a signed-in reader. Nobody has read them for this, so what they hold is expected, not known.

| Book | For | Look for | Where |
| --- | --- | --- | --- |
| Hogendorn and Johnson, _The Shell Money of the Slave Trade_ (1986) | `X-NGC`, `X-NGK` to 1799; `X-INW` 850–1298 | Tables of cowries to the ounce of gold, the pound or the rupee | Loan: `shellmoneyofslav0000hoge` |
| Kluge, _Numismatik des Mittelalters_ I (2007) | `X-DEF` 1160–1299, `X-DEO` 1101–1400 | Weight and fineness of regional pfennigs | Loan: `numismatikdesmit00klug` |
| Gullbekk, _Pengevesenets fremvekst og fall i Norge i middelalderen_ (2009), or Skaare, _Norges mynthistorie_ (1995) | `X-NOP` 1117–1274 | Silver in the penny by reign | Library |
| Herlihy, _Pisa in the Early Renaissance_ (1958) | `X-ITP` 1155–1201 | The chapter on money: the Pisan penny's silver, or its rate in Lucca's or Genoa's | Loan: `pisainearlyrenai0000herl` |
| Crusafont, Balaguer and Grierson, _Medieval European Coinage_ 6: _The Iberian Peninsula_ (2013) | `X-ESN` 1134–93, `X-ESB` 928–49 | Fineness of Navarre's first pennies; Barcelona's 10th-century penny | Loan: `medievaleuropean00crus` |
| Ivanišević, _Novčarstvo srednjovekovne Srbije_ (2001) | `X-RSM` 1396–1459 | Weights of the Despotate's dinars | Library |
| Deyell, _Living without Silver_ (1990) | `X-INC` 843–89 | Weights and assays of Gujarat's and Rajasthan's coins | Loan: `livingwithoutsil0000deye` |
| Kochnev, _Numizmaticheskaya istoriya Karakhanidskogo kaganata_ (2006) | `X-XEK` 1046–61, 1069–1138 | Silver in the dirham by decade | Library |
| Hazard, _The Numismatic History of Late Medieval North Africa_ (1952) | `X-XHF` 1250–1574, now D and E | Dinar weights by ruler | Library |
| Pankhurst, _An Introduction to the Economic History of Ethiopia_ (1961) | `X-ETS` 1520–1768, mostly E | Salt bars to the ounce of gold or the dollar, by year | Loan: `introductiontoec0000pank` |
| Lin Man-houng, _China Upside Down_ (2006), the table of silver prices | `X-CNW` 1781–97, weak | The dated prices behind her yearly series | Library |
