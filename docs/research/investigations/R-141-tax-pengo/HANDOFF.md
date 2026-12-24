# R-141 handoff · Hungary

Codex, 2026-12-22. [Evidence and exceptions](REPORT.md). Ready for a dated account feature.
No existing X-HUT route. Defaults for review follow.

- In scripts/data/lineage.ts propose X-HUT → HUF on 1946-08-01, 200000000 old per new, A
  under spec §6.3, reuse hu-mnb-forint-70 p. 22 and the quoted date in the existing X-HUP link.
  Preserve X-HUP as HUF's default predecessor. No fixed link between the two pengős.
- Add typed daily factors alongside scripts/data/sources/daily.ts. Keep the official and market
  operations distinct. Display “Official tax calculation” or “Budapest private dollar quote”.
  A single calendar year in the picker cannot stand in for a day. Suppress ordinary annual FX.
- Test 1946-07-01 AP 1 → 7.5e9 ordinary, 1946-07-13 AP 19e6 → USD 1, 1946-07-14
  Sunday fill excluded, 1946-07-15 AP 28.3e6 → USD 1, changeover AP 200e6 → HUF 1.
  Disable indirect loops and keep the ordinary quote unchanged. No percentage correction applies.
- Question for review — may the daily tables be republished? Default to the MNB changeover
  and cited examples pending open terms or a direct Gazette transcription. The script is a
  verification aid, not a rights clearance. Record method and coverage in m6-spec §10 at integration.

## Contemporary market check, 2026-12-23

[Délmagyarország no. 155, front page, lower market column](https://dmarchiv.bibl.u-szeged.hu/10775/1/dm_1946_155.pdf#page=1)
dates the issue “Szeged, 1946. július 13, szombat”. The report refers to
Friday (“péntekre”), hence **inferred** market day 1946-07-12. At the
Tisza Lajos körút market vendors asked up to “100 ezer adópengőt” per
green pepper, with eggs at the same price. “Egy fej káposzta 500 ezer”
gives half a million for a cabbage. Milk was around 200 thousand per
litre. Image checked, including the kilogram prices in the [extract](data/szeged.csv).
Leave barack untranslated pending identification of the fruit.

Tier C for the contemporary report. **Derived** 500,000 / 100,000 = 5
eggs per head of cabbage at the quoted prices. Keep local goods examples
separate from the Budapest private dollar quote and the official tax
multiplier. The report independently supports use at market. It cannot
settle the 13 July Gazette discrepancy. Archive terms unverified, link only.

## Newspaper cover prices around the reform

[27 mastheads](data/covers.csv) from the [Szeged newspaper archive, 1946](https://dmarchiv.bibl.u-szeged.hu/view/year/1946.html).
Image checked for every linked page 1, date at centre and “Ára” at right.
File numbers are archive locators. Printed issue numbers sometimes have
handwritten corrections. Both files 163 and 165 show 25 July and the same
price. Select one. Leave 23 July and all other unseen dates empty. Tier B
for posted prices, no assertion of the amount actually paid. Archive reuse
terms unverified. Link only.

The first three mastheads use billió P. Preserve that printed unit.
[5 July](https://dmarchiv.bibl.u-szeged.hu/10768/1/dm_1946_148.pdf#page=1)
shows “20.000 adópengő”. This is evidence for local pricing before
the official 9 July boundary. Neither the date of first legal tender
nor universal payment in the unit follows. Keep Sunday cover prices as
observations without creating Sunday dollar quotes. **Derived** 22 distinct
tax-pengő dates. [31 July](https://dmarchiv.bibl.u-szeged.hu/10790/1/dm_1946_170.pdf#page=1)
shows “20 millió adópengő”, a 20,000,000 / 20,000 = 1,000-fold price
ratio since 5 July. [1 August](https://dmarchiv.bibl.u-szeged.hu/10791/1/dm_1946_171.pdf#page=1)
uses “40 fillér”. Keep this separate from the official redenomination.

[26 July, p. 3, right column](https://dmarchiv.bibl.u-szeged.hu/10786/1/dm_1946_166.pdf#page=3)
reports a ministerial bread price, “kilónkinti ára 3 millió 200 ezer
adópengő”, from Friday following the 25 July dateline. **Inferred**
effective date 1946-07-26. The separate private baking fee is 2 million
per kg. Tier C for the reported rule. **Derived** one kg of bread
cost 3,200,000 / 1,000,000 = 3.2 newspaper cover prices that Friday.
Do not treat the baking fee as a second loaf price or the regulated
figure as a national annual average.

## Daily coverage

[Availability only](data/availability.csv), with one flag per independent
source from 1946-01-01 through 1946-07-31. [Calendar check](data/check.py)
re-reads the dates and columns specified in the [report](REPORT.md).
**Derived** intersecting the 27 private market dates with the 22 selected
Szeged AP dates yields 18 matches. All four remaining cover dates are
Sundays. Do not use a zero flag as a price or a non-trading-day fill.

For an optional dated comparison, divide the Budapest AP quote per
dollar by the Szeged AP cover price on the same date. **Derived** from
the [dated samples](data/sample.csv) and mastheads, 1946-07-13 gives
19,000,000 / 20,000 = 950 cover prices and 1946-07-31 gives
2,300,000,000 / 20,000,000 = 115. Cross-town illustration, tier D.
No claim of convertibility or availability. The renewed Gazette search
found the contemporary newspaper again without resolving the discrepancy
from the original decree. Retain the rights hold on the full daily values.
