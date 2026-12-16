# R-098: handoff

**Integrated 2026-12-16** as proposed, with the user's agreement to all three. 1922's rate came to 7.50
million, not 7.37: the report's figure, like R-096's 6.71, valued 1 December 1922 and 1 January 1923 at the gold
rouble's official price (11.0 and 17.4 million) times the gold par; the code takes Table 26's official dollar
(23 and 32.25 million), as 1923's rate does. April and July alone move 6.83 million to 7.50 (derived). The 1922 rouble has monthly rates only for 1922: the lineage
replaces it with the 1923 rouble on 1 January 1923.

## Proposed

1. **Yearly prices for Russia, 1913–1924**, from one index on 1913 = 1: 1913 = 1; 1914 and 1915 Table 9's yearly
   figures (1.01, 1.30); 1916–1917 Table 9's quarterly and monthly points, and 1918–1923 the Labour Statistics
   index, each year's mean log-linear by day (the report's table). C (D for 1916–1917, a few points a year). A run
   of its own, not joined to Clio Infra's 1853–1910 (1911 and 1912 are missing), so prices convert within
   1913–1924 only. It also makes the yearly rouble rates and prices check each other (`validate.ts`).
2. **A monthly episode for `RU`, 1918–1924** (`HYPERINFLATIONS`): the index for each month as that month's mean
   (log-linear between first-of-month figures, derived), C; rates by month where the sources have them:
   `X-SUC`, `X-SUA` and `X-RUE` from Table 26's official dollar, December 1922 – February 1924 (B, as the
   chervonets's), and `X-SUD` from Table 26's chervonets over its dollar, the same months; the 1922 points above
   for `X-SUA` and `X-RUE` (D). 1918–1921 would have monthly prices and no monthly rates.
3. **Revise 1922's yearly rate** (`sources/soviet.ts`): 7.37 million paper roubles to the dollar (737 in the 1922
   rouble), D, with Yurovsky's April and July.

## For the user to decide

- Whether to add the yearly index (1) as a run of its own, unjoined to 1910.
- The episode's span: 1918–1924 (prices throughout, rates from December 1922) or 1922–1924 only (where the
  short-lived roubles are).
- Whether to take Yurovsky's coin, which runs near the free market, for April and July 1922 (3), where the rest
  of the year is official or Gosplan's.

## Checks for integration

- Golden tests: the 1923 index mean (610 million), a month in 1923 (100 roubles of 1923 in July to the dollar),
  the 1922 rate.
- Quotes for Tables 19 and 27 from their titles; Yurovsky p. 82 is already registered (`yurovsky-1925`).
