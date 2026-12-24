# Seasonal salt prices and metal redemption

2026-12-22 · R-146 · [Earlier evidence and scope](REPORT.md)

## Aliu Amba, Shoa, Ethiopia

[Travels in Southern Abyssinia, vol. II, chapter XV](https://www.gutenberg.org/files/73260/73260-h/73260-h.htm),
[plain text](https://www.gutenberg.org/files/73260/73260-0.txt) lines 5515–5525
and 5681–5698. The market narrative opens on “July 29”. **Inferred** 1842
from the earlier dated entry at line 829 and the Friday reference. The rates
describe seasons rather than individual trades on that Friday.

New bars fetch “twenty for the most favoured Austrian dollar” in dry months.
August through November give “from sixteen to eighteen ahmulahs” for the best
dollars. Restrict the [two quotations](data/seasonal.csv) to the preferred
Maria Theresa issue with headband, shoulder star and F. S. marks. Exclude
other dollars and damaged bars (lines 5740–5755). The frontier quotation
in the report comes from a different place and a separate travel account.

**Derived** preferred dollars per bar = 1 / bars per dollar. Dry price 1/20,
wet range 1/18 to 1/16. The implied premium per bar runs from
20/18 − 1 to 20/16 − 1, about 11.11% to 25%. Keep both endpoints.
Tier C for the reported custom, D for using it as a price estimate. Ask for
the season or display both. Do not assign unspecified months to the dry season
or attach a general X-ATT rate. Historical text in the US public domain.
Retain the citation and check local rights before republication.

## Nigerian manillas

The [Eastern House proceedings, printed p. 137, PDF p. 121](https://ir.nilds.gov.ng/bitstream/handle/123456789/710/Binder1.pdf?isAllowed=y&sequence=1#page=121)
initially remained unverified. A repeat download timed out after 50 seconds with zero bytes.
The search index points to October 1948 through March 1949. It cannot confirm
the individual redemption rates. Keep [the arithmetic](data/redemption.py)
provisional until the page can be read and each type, amount and eligibility
condition checked. No new exchange rates proposed.

[Offline checks](../R-150-comparable-measures/data/priority.py) cover the salt range.

### Assembly announcement recovered in searchable text

[1948-07-31, Eastern House of Assembly, Enugu, printed p. 137](https://ir.nilds.gov.ng/bitstream/handle/123456789/710/Binder1.pdf?isAllowed=y&sequence=1#page=121),
Announcements §§1–2, searchable lines 6563–6588. The full text now resolves
the rows in sequence. This advances the earlier search result to an OCR
cross-check. The archive again timed out after 80 seconds and the page
image service returned an access error.

| Type | Rate as read | Required multiple |
| --- | --- | ---: |
| Okpoho | “Four to the shilling” | 4 |
| Okombo | “Twelve to the shilling” | 12 |
| Abi | “Twenty-four to the shilling” | 24 |

The first multiple has damaged OCR. The numeral word is legible. The window
starts “lst of October, 1948” and runs “up to, and including” 1949-03-31.
Government or accredited agents can exchange the pieces. Official taxes and
dues are an additional use. The next paragraph proposes asking banks and
large firms for help. That alone does not establish any bank's accreditation.

The three rows agree with the [secondary reconstruction](REPORT.md#secondary-reconstruction-for-testing-only).
Treat as tier C for the announcement only. Retain the existing gate on actual
redemption pending visual confirmation and a check for amendments. Rights
to the scan remain unclear. [Test data](data/announcement.csv) record the
announcement separately from any completed exchange.

## Nigerian market coverage, 1902–1949

[Market and statutory evidence](data/nigeria.csv). Use alongside the
[Ukana group](data/ukana.csv) and [later accounts](data/markets.csv).
The unit is pieces per shilling. Keep alternatives discrete. No automatic
price for an unknown type, market or year. Link to original works and
clear rights before reuse. No images or prose for redistribution.

* N11. [Southern Nigeria 1902, printed p. 11, Currency](https://wasc.org.uk/Nigeria%20history%20docs/Annual%20reports%20SN/SN%20report%201902.pdf#page=12).
  Image checked. Proclamation 14 and Order 6 distinguish brass rods at
  “four rods to one shilling” from five manilla types spanning “four to
  twenty-four”. Tier B for the official summary. No assignments of individual
  manilla types from the extremes. Only applies where previously current.
* P. [Palm Oil and Protest, p. 43 n. 54](https://cwas.uestc.edu.cn/__local/B/95/5B/E593EB885D7B6C223E98B3FECAB_6FF7F431_7B1A54.pdf?e=.pdf#page=55)
  gives the Opobo hinterland sequence including “9 per shilling in 1909”.
  [pp. 49–50 nn. 37–39](https://cwas.uestc.edu.cn/__local/B/95/5B/E593EB885D7B6C223E98B3FECAB_6FF7F431_7B1A54.pdf?e=.pdf#page=61)
  repeat the first figure and add 1913 and Azumini. A bottle priced at 6d
  in Opobo cost three pieces in Azumini in 1912. **Derived** at the local
  quote that is 3 × 12 / 7 ≈ 5.14d. Do not force cross-market parity.
  [p. 92 n. 7](https://cwas.uestc.edu.cn/__local/B/95/5B/E593EB885D7B6C223E98B3FECAB_6FF7F431_7B1A54.pdf?e=.pdf#page=104)
  gives “from 10 to 7” April to June 1916 in an Opobo discussion. No May
  observation. [pp. 97–98 nn. 44, 48](https://cwas.uestc.edu.cn/__local/B/95/5B/E593EB885D7B6C223E98B3FECAB_6FF7F431_7B1A54.pdf?e=.pdf#page=109)
  give Calabar and later regional rates including “6 or 7” in 1924.
  Town unknown in the last three. Tier C for named markets, D for inferred
  locations. The 1929 Ukana figure agrees with one regional alternative.
* S30. [Southern Nigerian currency study, PDF p. 30 area, n. 134](https://escholarship.org/content/qt0jn89711/qt0jn89711.pdf#page=30)
  distinguishes “twelve to a shilling” from “five to a shilling”.
  Indexed full text at note 134 only. The direct file was empty. Tier D
  pending image and exact page confirmation. Keep these two types separate.
* N31 and N30. Colonial Office reports for [1946, p. 31](https://www.wasc.org.uk/Nigeria%20history%20docs/Annual%20Reports%20Nigeria/Nigeria%20colonial%20report%201946.pdf#page=33)
  and [1947, p. 30](https://www.wasc.org.uk/Nigeria%20history%20docs/Annual%20Reports%20Nigeria/Nigeria%20colonial%20report%201947.pdf#page=32)
  repeat the same range (“18 to 7”). Tier C for the report, no independent
  dates for the underlying exchanges. The 1946 issue mentions 1947 on the
  same page. Retain the edition label only.
* [1948 report, p. 32](https://www.wasc.org.uk/Nigeria%20history%20docs/Annual%20Reports%20Nigeria/Nigeria%20colonial%20report%201948.pdf#page=34)
  confirms the October start in Calabar and Owerri. [Legislative Council
  1950, vol. 1, PDF p. 56, searchable lines 2158–2179](https://ir.nilds.gov.ng/bitstream/handle/123456789/338/Debates%20Legislative%20Council%20of%20Nigeria%2C%20Fourth%20Session%201950%20Volume%201.pdf?isAllowed=y&sequence=1#page=56)
  reports that withdrawal “ended on the 31st March, 1949”, with about
  32.5 million pieces surrendered. This confirms the end independently of
  the earlier announcement. No individual rates inferred from scrap or net
  programme cost. Later ceremonial use confers no redemption right.
