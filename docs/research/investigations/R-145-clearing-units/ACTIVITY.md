# Asian Clearing Union activity and restrictions

2026-12-23 · [Sri Lankan transactions](data/sri-lanka.csv)

## Reported activity

Central Bank of Sri Lanka Payments Bulletin, “ACU Transactions of Sri Lanka”
or the earlier equivalent. The first three rows in each table give the count,
receipts and payments. Use the **annual column**, often for the previous
year. The first two records here are fourth quarters only. Tier B pending
inspection of the original images. Public indexed table text checked.
A direct 2025 bulletin download returned 403. Retain attribution and clear
reuse of the compilation before publication.

* [2013 Q4, PDF p. 11](https://www.cbsl.gov.lk/sites/default/files/Payments_Bulletin_4Q2013.pdf#page=11) (Q4 columns only).
* [2014 Q4, PDF p. 11](https://www.cbsl.gov.lk/sites/default/files/Payments_Bulletin_4Q2014.pdf#page=11) (Q4 columns only).
* [2015 Q4, PDF p. 25](https://www.cbsl.gov.lk/sites/default/files/Payments_Bulletin_4Q2015.pdf#page=25), Table 20.
* [2016 Q4, PDF p. 26](https://www.cbsl.gov.lk/sites/default/files/Payments_Bulletin_4Q2016.pdf#page=26), Table 21.
* [2017 Q4, PDF p. 26](https://www.cbsl.gov.lk/sites/default/files/Payments_Bulletin_4Q2017.pdf#page=26), Table 21.
* [2018 Q4, PDF p. 26](https://www.cbsl.gov.lk/sites/default/files/Payments_Bulletin_4Q2018.pdf#page=26), Table 22.
* [2019 Q4, PDF p. 26](https://www.cbsl.gov.lk/sites/default/files/Payments_Bulletin_4Q2019.pdf#page=26), Table 22.
* [2020 Q4, PDF p. 26](https://www.cbsl.gov.lk/sites/default/files/Payments_Bulletin_4Q2020_e.pdf#page=26), Table 25.
* [2021 Q4, PDF p. 27](https://www.cbsl.gov.lk/sites/default/files/Payments_Bulletin_4Q2021_e1.pdf#page=27), Table 25.
* [2022 Q4, PDF p. 28](https://www.cbsl.gov.lk/sites/default/files/Payments_Bulletin_4Q2022_e.pdf#page=28), Table 24.
* [2023 Q4, PDF p. 30](https://www.cbsl.gov.lk/sites/default/files/Payments_Bulletin_4Q2023_e.pdf#page=30), Table 25.

Use the latest listed vintage once per period. **Derived** in millions
of Sri Lankan rupees, multiply the billion columns by 1,000. Net receipts
= receipts − payments. For example 2019 gives −460,622 million LKR.
A published 0.0 billion carries only one decimal of precision. Do not
infer no payments. No exchange rate or settlement currency can be deduced
from these local reporting totals.

The 2013 Q4 row matches in both adjacent bulletins. For 2021 the next
edition gives one more transaction and different values even allowing
for units. Keep the older row for audit only. The 2022 figures repeat in
the 2023 issue and the [2022 Annual Report, part II p. 114](https://www.cbsl.gov.lk/sites/default/files/cbslweb_documents/publications/annual_report/2022/en/Full_Text_Volume_II.pdf#page=122)
also gives “3,301” for January–October. Do not spread the total across
twelve months. **Derived** (47 / 3301 − 1) × 100 ≈ −98.6%, matching
the 2023 count change.

## Date and party controls

* [2025 Q3 chronology, PDF p. 38](https://www.cbsl.gov.lk/sites/default/files/Payments_Bulletin_3Q2025_e.pdf#page=38)
  records entry in December 1974 and the January 2009 choice of “US Dollar or Euro”.
* [Reserve Bank of India, Circular 22, 2020-03-17, opening paragraph](https://rbi.org.in/scripts/NotificationUser.aspx?Id=11825&Mode=0)
  corroborates the three nominal parities including “one Japanese Yen”.
  This supports the unit in the [Pakistan snapshot](data/snapshot.csv).
  Dealer permissions remain jurisdiction-specific.
* The 2023 Q4 note repeats the 2022-10-14 instruction to banks to settle
  trade “outside the ACU mechanism”. The 47 entries in 2023 give no
  evidence of the reason, counterparty or eligibility of a new payment.
  [2025 Financial Statements and Operations, PDF p. 52](https://www.cbsl.gov.lk/sites/default/files/cbslweb_documents/publications/fsor/financial_statements_operations_2025_e.pdf#page=52)
  reports continued participation on a “net basis”. This establishes
  membership through 2025 only. Leave 2024–2025 totals empty and reject
  bank-level conversions without an applicable authorisation.
