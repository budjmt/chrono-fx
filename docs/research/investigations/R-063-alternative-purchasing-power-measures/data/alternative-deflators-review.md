# Which question does each measure answer?

Data checked on 2026-12-22. Use one nominal local unit at each end, in a specified economy and year.
Each multiplier below is **derived** as the target observation divided by its source counterpart.

| User-facing label | Denominator | Coverage in this extract, derived | Limits and recommendation |
| --- | --- | --- | --- |
| Household purchasing power | [World Bank WDI PA.NUS.PRVT.PP](https://data.worldbank.org/indicator/PA.NUS.PRVT.PP), local currency per international dollar spent by households and non-profit institutions serving them | 6,356 positive records across 209 economies, 1990–2025 | First choice for average household spending. No claim about a specific basket or town. |
| GDP purchasing power | [WDI PA.NUS.PPP](https://data.worldbank.org/indicator/PA.NUS.PPP), local currency per international dollar of GDP | 7,052 across 205 economies, 1990–2025 | Broader aggregate including investment. Retain as a research comparator only. |
| Share of annual output per person | [WDI NY.GDP.PCAP.CN](https://data.worldbank.org/indicator/NY.GDP.PCAP.CN), current local currency per person | 11,875 across 214 economies, 1960–2025 | Matches a fraction of output. Avoid calling this household income or a percentile. |
| Hours of elementary work | [ILOSTAT EAR_EHRA_SEX_OCU_CUR_NB_A](https://rplumber.ilo.org/data/indicator/?id=EAR_EHRA_SEX_OCU_CUR_NB_A&format=.csv.gz), mean local earnings per hour | 131 reporting areas in local units, 125 with PPP hours priced in international dollars, 1991–2025 | Optional separate comparison. Match occupation, population, period and earnings definition. Preserve the existing UK adult minimum benchmark. |

All three WDI pages state “License : CC BY-4.0” below the source credits. Credit the World Bank and
the contributors listed on each page, link the release and licence, identify the extract and calculations.
For the hourly series the [ILO terms](https://www.ilo.org/rights-and-permissions) cover “videos and datasets”
under the policy for products from 2023-05-03, CC BY 4.0 unless otherwise indicated. See also the specific
dataset quotation in [M5 §5](../../../m5/grain-wages.md). Attribute ILOSTAT and identify derived figures.
These licences permit attributed reuse. No third-party microdata are required.

## Matched examples

[2021 records and calculations](example.csv) compare US$100 at the same date. Each row retains the
exact WDI inputs, the committed exchange rate, and differences in target units and per cent.
For example, **derived** US$100 in 2021 corresponds to £73.55 in household prices, £66.89 in GDP
prices, £48.75 as the same share of output per person and £72.71 at exchange. Only the last is FX.

[Matched wage records](wages.csv) use both sexes, ISCO-08 group 9. In 2024 the hours represented by
US$100 of US household purchasing power were **derived** as 100 divided by each published PPP hourly
wage. The US, UK, India and Nigeria give 4.10, 5.44, 42.92 and 57.27 hours. That holds consumption
power fixed. To hold hours fixed instead, US$100 at the US wage buys 100 / 24.378 hours.
At the British wage those hours cost 100 × 12.554 / 24.378 pounds. Use local earnings for this second
question. Applying PPP again would double count it.

[MeasuringWorth](https://www.measuringworth.com/calculators/uscompare/), “Relative Labor Earnings”
uses “the wage of the average worker”, while “Relative Income” uses “per capita GDP”.
Concepts only under the project's [validation-only decision](../../../CONTEXT.md). No values copied.
