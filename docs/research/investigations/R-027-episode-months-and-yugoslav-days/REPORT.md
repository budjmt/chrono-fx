# R-027 · Yugoslav market days, December 1993 and January 1994

The NBS market grids yield 31 December 1993 cells and 23 January 1994 cells before
the new dinar entered on 24 January. I inspected both December page images and
the January table acquired by [R-015](../R-015-yugoslavia-long-series/NBS-1994-2000-REPORT.md).
The series title is “Tržišni kurs u 1993”. In the December row, printed p. 4 /
PDF p. 1, day 1 is 50,000,000. Printed p. 5 / PDF p. 2, day 31 is
5,000,000,000,000. January 1 is 5,000 and January 23 is 18,000,000 in printed p. 6 /
PDF p. 1 of the 1994–95 grid. January 24 reads 1.00 in the new unit. The
31 December and 1 January cells agree through the existing billion-to-one
redenomination. Values are dinars of the date per DEM as inferred from the
series context and corroborating sources. [1993 NBS PDF](https://www.nbs.rs/export/sites/NBS_site/documents/statistika/kursevi/trzis_kurs_93.pdf) · [1994–95 NBS PDF](https://www.nbs.rs/export/sites/NBS_site/documents/statistika/kursevi/trzis_kurs_94_95.pdf)

## Matched cross and differing observations

The Federal Reserve's H.10 historic German mark spot table gives DEM per USD,
including 1.7175 on 1 December 1993, 1.7395 on 31 December, 1.7420 on 3 January
1994 and 1.7470 on 21 January. It contains 37 same-date quotes within the early
dinar range (23 December dates and 14 January dates). The
[62-date evidence register](data/yugoslavia-daily-coverage.csv) shows 17 early
dates without a same-date Federal Reserve quote. It marks eight later dates
as YUM and excludes them from the early-dinar analysis. Daily USD estimates
are **derived** as `NBS market dinars/DEM × Federal Reserve DEM/USD` on matched
dates. The fixing is a cross-market comparison. Calendar cells without the
second currency quote remain gaps. [H.10 dated table](https://www.federalreserve.gov/releases/h10/hist/dat96_ge.htm)

The NBS early grids do not label quote side or the collection method.
Schrotenboer's Table 6.3 (printed p. 114 / PDF p. 133), after Dušanić, is an
explicit Belgrade black-market series in dinars/DEM. 17 January agrees at 5
million. 21 January is 15 million versus 20 million in the bank grid. The
repository copy of the dissertation returned HTTP 500, the other institutional
URL returned 403 and the web screenshot failed, so those cells are text-checked
leads. Lyon's contemporary diary discussion gives 150,000 on 11 January and
30 million on 17 January, versus 250,000 and 5 million in the NBS grid.
The diary and publication identify different rates for cash and electronic
transfers. Keep the observations separate and ask which quote the NBS table
represents. [Thesis table](https://pure.uvt.nl/ws/portalfiles/portal/4522678/Dissertation_Irene_Schrotenboer_final_version3_Nov_2014.pdf#page=133) · [Lyon, 1996](https://doi.org/10.1177/0888325496010002005)

## Quantitative impact

Baseline `monthly-7ccb57fc3f1a` has no `days` key for either Yugoslav dinar.
The current December `X-YUO` monthly average is 592.76 billion per USD (D).
The matched-day mean is 612.81 billion (+3.38%). The January `X-YUG` monthly
average is 3.499 million per USD (D). The matched-day mean is 7.486 million
(+113.94%). These means use different day sets and methods from the shipped
historical graph and serve only as comparison. One million `X-YUG` gives
USD 0.286 at the shipped monthly rate and about USD 0.0286 at the 21 January
indicative cross (34.94 million/USD), a difference of about −90%. That last
calculation compares a particular day with a monthly aggregate. The packet
identifies 37 potential new daily inputs, with zero approved for production.
Source clearance, difference in rate basis, a cross-market time mismatch and
the redemption boundary define the likely regression risks.

Raw downloads stay under `.cache/research/`. The 1993 NBS PDF SHA-256 is
`14b33c989106fdf41e4b1e2bfe3de090fb863d7d9ab977a101168dd0b172e8c3`.
The H.10 HTML SHA-256 is
`9bd1a59627d730b7f8253a9045170ba835b6f0a4f39b59db094bd64ac6d4bf86`.
No redistribution grant was found on the NBS disclaimer. [NBS rights page](https://www.nbs.rs/en/copyright/index.html)
