# R-093 handoff: Continental currency, 1775–1790

Written and integrated in part on 2026-12-15 by Claude Code.

## Outcome

`X-USC`, "Continental currency", 1775–1781, valued in silver through the Spanish dollar by Pennsylvania's scale
of depreciation.

## Decisions (the user's, 2026-12-15)

- Series: Pennsylvania's scale (Phillips, p. 207), over Congress's scale (stops March 1780, understates) and
  Bullock's highest rate (quarterly).
- Code: `X-USC`, filed under the US.
- 1775–1776: at par with the Spanish dollar, D.
- End: 1781; the 1790 funding at one cent on the dollar in a note, no lineage link (the US dollar starts in 1792).

## Integrated

- `scripts/data/sources/phillips.ts`: the catalog entry and `CONTINENTAL_SERIES` (hub silver).
- `cite.ts` (`DOCS`: `phillips-1866`, `bullock-1895`), `sources/index.ts`, `source-context.ts`, `overrides.ts`
  (`FILED_UNDER`), `ancient.ts` (`ANCIENT`, `ANCIENT_FX`, `ANCIENT_CITES`), `build-details.ts` (`SECTION_FOR`:
  the article's "Continental currency" section; page graded B).
- Golden test: "values Continental currency by Pennsylvania's scale of depreciation (R-093)".
- Research notes: m0-data-sources.md, "Continental currency, 1775–1781 (2026-12-15, R-093)".

## Acceptance criteria

S1–S5 met for what is integrated. Lineage links to the state pounds are not proposed: they are valued in the same
silver, so they already convert through it, and their fixed ratings of the dollar (7s 6d in Pennsylvania) were
for coin, not the Continental bills.

## The link to the US dollar (2026-12-16)

At the user's request: `X-USC` → `USD` on 4 August 1790 at 100, B, `informational` (lineage.ts), pinned in the
golden test. A converting `X-XSD` → `USD` (1792, par) was tried, so that "convert then inflate" could reach US
prices before 1792, and backed out: it gave the Spanish dollar yearly rates of 1 to the dollar for 1792–1821 in
place of its silver (its weight moved by more than 5% in 11 of those years, by 22% in 1815), and changed the summaries of 221 currencies (rate
coverage before 1792 for every currency that reaches the dollar). Five tests caught it. The diff is not kept; it
was three lines (the link's `informational` dropped, `primary` on it, `primarySuccessor` on `X-XSD` → `MXP`).

Then, at the user's choice (option C), the link converts with `pricesForward`: a US dollar before 1792 is the
Spanish dollar, valued with US prices on the way into the dollar (the inflate step's `standIn`), with no yearly
rates, no family and no fixed-year successor, so the Spanish dollar keeps its silver after 1792. Golden tests pin
\$96.90 of 2020 for 100 Continental dollars of 1779 and 24.443 g for the Spanish dollar of 1800 and 1815.

## The US prices before 1792 (2026-12-16)

Clio Infra's US series is "1721-2010 (Reinhart)" (de Zwart, _Inflation_, the Clio Infra working paper). Its
yearly changes match HSUS (1975) series Z 557 for 1721–1774 exactly (1770 −1.5%, 1771 +6.1%, 1772 +15.7%, 1773
−7.4%, 1774 −7.3%), and MeasuringWorth's CPI (David and Solar) from 1775 to within 0.1 a year (1776 +14.1%,
1777 +21.9%, 1778 +29.7%, 1779 −11.4%). Z 557 is a wholesale index in local money: in the war it is in paper
(1777 329.6, 1779 2,969.1, 1780 10,544.1, 1781 5,085.8; 1850–59 = 100), which the series used does not follow,
so from 1775 it is in coin (inferred). Before 1775 it is in colonial currency: by the app's rates the Spanish
dollar went from 6.37 Pennsylvania shillings in 1720 to 7.4–7.7 in 1735–55 and about 7.1 in 1775, so Spanish
dollars of the 1720s are inflated up to 15–20% too much, later ones by less than 10%. Within tier C.

Not reached: the notes to HSUS Millennial Edition table Cc155–169 (login), Reinhart and Rogoff's own source
notes (403 at Harvard, an access check at NBER), Bezanson (1951, not on archive.org).

## Still open

1. The new-tenor notes of 1780, which circulated to 1790 (Bullock, pp. 137–138). Searched 2026-12-16: Phillips
   and Bullock give no series, only Josiah Quincy's "two dollars of it were given for one hard one" (Braintree,
   27 November 1780; Phillips, p. 171). Not enough for a catalog entry; a source with the new emission's rates
   by month or year is needed.
   **2026-12-17:** found in Felt (1839), p. 196, Massachusetts's scale for 1781; integrated as `X-USN` (see
   m0-data-sources.md). Market rates are still open.
2. Monthly values: the CSV holds Pennsylvania's months, but the app makes monthly rates only within an economy's
   episode of high inflation, and the Continental has no price index of its own.

Done 2026-12-16: pictures (a 20 dollars of 1775, University of Notre Dame, and a 1 dollar of 1776, Baker Library;
public domain). The Massachusetts-Bay new-emission 20 dollars of 1780 on Commons is credited to a dealer's site.
