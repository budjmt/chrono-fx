# R-094: report

## The source

_Tableau de dépréciation du papier-monnaie dans le département de la Seine, calculé sur l'unité de 100 liv.
assignats et 100 liv. mandats, à partir du premier janvier 1791 (v. st.) jusqu'au premier thermidor an IV_
(Paris, an V–VI, 1797). It is the Seine's table under the law of 5 messidor an V (23 June 1797), which had each
department fix "la valeur successive du papier-monnaie" for settling private debts. Public domain. Two printings on
archive.org, both read from the page images:

- `tableaudedprciat00sein`: the department's own printing, the table across pp. 1–5. 1791 has one figure a
  month; from April 1795 the rows switch to the revolutionary calendar.
- `tableaudedprciat00sein_0`: Paris, Calixte Volland, an VI (1797), with the law; the table on pp. 4–8. Every
  décade of 1791 filled (the month's figure repeated); clearer type.

The transcription follows the second and was checked against the first wherever the second was unclear or the
two differed: March 1791 is 90 10 in both (the first's type looks like 99 10); the mandats' last five days of
Germinal an IV are 17 11 (the second's is smudged); Floréal an IV's assignat values for the first décade are
8 sous in the second and blank in the first.

## What it gives

The value in coin (livres, sous, deniers) of 100 livres in assignats: by décade (1–10, 11–20, 21–end of the
month) from January 1791 to 20 March 1795; by décade of the revolutionary months from 1 germinal an III (21
March 1795) to the jours complémentaires; by five days from 1 vendémiaire an IV (23 September 1795) to 20
prairial an IV (8 June 1796). And of 100 livres in mandats, by five days, 1 germinal to 30 messidor an IV (21
March to 18 July 1796). 248 rows in [data/seine-depreciation.csv](data/seine-depreciation.csv), each with its
dates and page; no gaps or overlaps.

## Yearly means (derived)

Paper livres per livre of coin, the mean of 100 / value over the days of each year (as Schwab's and Phillips's
months are averaged for R-092 and R-093):

| Paper    | 1791  | 1792  | 1793  | 1794  | 1795  | 1796                          |
| -------- | ----- | ----- | ----- | ----- | ----- | ----------------------------- |
| Assignat | 1.194 | 1.651 | 2.471 | 3.021 | 46.09 | 290.2 (1 January – 8 June)    |
| Mandat   |       |       |       |       |       | 10.02 (21 March – 18 July)    |

1795's mean is dominated by its last months (from 4.5 to the livre in January to over 200 in December), and
1796's by the assignat's end; for these years a yearly average hides most of the movement, as for the
Papiermark. Monthly data would need a price index (the app makes monthly rates only within an economy's
episode).

## How good it is

Harris, _The Assignats_ (Harvard, 1930; in the US public domain since 2026, archive.org `assignats0000seha`),
ch. 7: the local tables were built from the prices of gold and silver in Paris and, in part, of commodities and
land, so they "moved more sluggishly" than the Treasury's tables, which follow the price of coin. Harris prefers
an average of the eighty-odd departments' tables to the Treasury's as "a general measure of depreciation"; he
gives them as charts, not figures. All the tables were republished by P. Caron, _Tableaux de dépréciation du
papier-monnaie_ (1909; not read). The Treasury's own tables, from private notes, its purchases of coin and
bankers' quotations, August 1789 – March 1796 (Harris quotes their preface), were not found.

Proposed tier: C, as for Pennsylvania's scale (R-093): an official, after-the-fact legal scale for one
department, not a market series. 1796: D (five months, and the end of the paper).

## Not found or not read

- 1790: the table starts on 1 January 1791. The assignat became money (legal tender, no interest) by the
  decree of 17 April 1790.
- The mandats after 18 July 1796: the law of 29 messidor an IV ended their forced circulation, and they were
  demonetized in pluviôse an V (February 1797); no table covers those months.
- Caron (1909); the Treasury's tables; Sargent and Velde (1995), whose data were not looked for.
