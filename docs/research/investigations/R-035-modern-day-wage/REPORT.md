# R-035 · ILOSTAT's elementary-occupation earnings as "today's" day of work

Claude Code, 2026-12-14. Builds on [m5/grain-wages.md §5](../../m5/grain-wages.md), which found the series and its
licence. Data downloaded on 2026-12-14 to the gitignored `.cache/r035/` from
`https://rplumber.ilo.org/data/indicator/?id=EAR_EHRA_SEX_OCU_CUR_NB_A&format=.csv.gz`.

## The series

- **Indicator:** `EAR_EHRA_SEX_OCU_CUR_NB_A`, "Average hourly earnings of employees by sex, occupation and
  currency", annual. Rows used: `sex=SEX_T`, `classif1=OCU_ISCO08_9` (ISCO-08 major group 9, "Elementary
  occupations"), `classif2` one of `CUR_TYPE_LCU` (local currency), `CUR_TYPE_USD` (at exchange rates) and
  `CUR_TYPE_PPP` (at purchasing power parities).
- **Licence:** CC BY 4.0 for ILO datasets from 3 May 2023 (quoted in grain-wages.md §5).
- **Sources behind it:** mostly labour force surveys processed by the ILO from microdata (note `R1:3513`,
  "ILO-STATISTICS - Micro data processing"), some administrative records and establishment surveys.

## Coverage

- 131 countries have local-currency values for group 9; 125 have PPP values. China and Japan have none.
- Latest PPP year by country: 2025 (32 countries), 2024 (19), 2023 (4), 2022 (14), 2021 (12), 2020 (6), 2019 (7),
  2018 (17), and 14 countries older (2009–2017).
- 13 countries' latest values carry status `B`, a break in series. The United States' 2025 value is one
  (`I11:264`, "Break in series: Methodology revised"), and is an 11-month average: "Annual estimates for 2025 are
  11-month averages that exclude October. Data for October 2025 were not collected due to the federal government
  shutdown" (`R1:2803`).
- **Update frequency:** values are added as countries' surveys come in; the file read on 2026-12-14 holds 2025 for 32
  countries.

## PPP handling

- ILOSTAT's metadata: "Data are converted to U.S. dollars as the common currency, using exchange rates or using
  purchasing power parity (PPP) rates for private consumption expenditures" (grain-wages.md §5).
- The factor implied by local currency ÷ PPP value changes from year to year (India 19.52 in 2023, 19.84 in 2025;
  derived), so each year is converted at that year's own PPP rate, not at a fixed base year's.
- **Not checked:** which ICP benchmark the rates come from (probably 2021), and whether they match the World Bank's
  `PA.NUS.PRVT.PP`. The World Bank API returned HTTP 502 on 2026-12-14. To complete: compare the implied factors
  below with `PA.NUS.PRVT.PP` for the same years.

## Worked figures (derived: a day is 8 hours at the hourly figure)

| Country        | Year | Hourly, local | Day, local | Hourly, PPP $ | Day, PPP $ | Implied PPP factor |
| -------------- | ---- | ------------- | ---------- | ------------- | ---------- | ------------------ |
| United Kingdom | 2025 | £13.074       | £104.59    | 18.636        | 149.09     | 0.7015             |
| India          | 2025 | ₹50.806       | ₹406.45    | 2.561         | 20.49      | 19.84              |
| Nigeria        | 2024 | ₦463.705      | ₦3,709.64  | 1.746         | 13.97      | 265.6              |
| United States  | 2025 | $24.74        | $197.92    | 24.74         | 197.92     | 1                  |

For comparison, the app's "today" is eight hours at the US federal minimum, $7.25: $58.00 a day. ILOSTAT's average
for US elementary occupations is 3.4 times that.

## A cross-country figure

- The unweighted median of each country's latest PPP value: 4.746 PPP $ an hour (111 countries, latest year 2018 or
  later), about 37.97 PPP $ a day (derived). It depends a little on the cut-off: 4.641 (117 countries, 2015 or
  later), 4.613 (87, 2020 or later), 4.403 (69, 2022 or later).
- It is our own aggregate, so C at best. An employment-weighted figure would need ILOSTAT's employment by occupation
  and would still lack China and Japan.

## Assessment

- **Per country (a day of work in the chosen currency's own country):** usable, B, for about 130 countries, with a
  clear unit (8 hours at the average hourly earnings of elementary occupations). It measures an average, not a
  minimum, so it sits well above the US minimum-wage day the app uses now.
- **One world figure:** possible as a median, but it is our aggregate, depends on the cut-off year and the countries
  present, and is in PPP dollars, which the app doesn't otherwise use.
- **What would change:** "in days of work" for 2010 on now divides by $58; with ILOSTAT's US figure it would divide by
  about $198, so every modern "days of work" result would fall to about 0.29 of today's.
- **For the user to decide:** keep the US federal minimum (official, A, a minimum, US only); use ILOSTAT per country
  (B, an average, about 130 countries); or offer ILOSTAT as a second, labelled figure.

## Decision (2026-12-14)

The user chose to keep eight hours at the US federal minimum wage as "today". A minimum is closer to the unskilled
and farm minimum wages of the historical series than an average of earnings is.
