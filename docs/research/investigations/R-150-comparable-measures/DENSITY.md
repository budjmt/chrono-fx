# Additional dated evidence, 2026-12-23

[Reference timelines](DECISIONS.md) · [Historical usage](USAGE.md) · [Review choices](REVIEW.md)

A date in the following table means the source supplies evidence for
that date or period. Each link gives the specific market, unit, gaps,
source locators, checks and restrictions. Counts are **derived** from
the linked extracts. All choices are research defaults.

| Type | Region and dates | What can be compared |
| --- | --- | --- |
| [Tax pengő](../R-141-tax-pengo/HANDOFF.md#newspaper-cover-prices-around-the-reform) | Szeged, Hungary, 1946-07-02 to 1946-08-01 | 26 cover dates across three units, 22 tax-pengő dates. [Daily flags](../R-141-tax-pengo/HANDOFF.md#daily-coverage) cover January–July, with 18 dates common to local AP covers and the Budapest quote. |
| [Rice koku](../R-143-agricultural-accounts/REGIONAL.md) | Japan, mainly Osaka 1600–1650, Hiroshima 1651–1700, Osaka 1701–1867 | [268 year labels](../R-143-agricultural-accounts/REGIONAL.md#selected-supplementary-evidence) including two uncertain locations in 1604 and 1606. The workbook alone covers 266. Local alternatives include 239 years of Hiroshima merchant accounts and 212 Edo government prices. |
| [Barley accounts](../R-143-agricultural-accounts/HANDOFF.md#ur-iii-barley-accounts) | Girsu, Umma, Nippur and Puz-Dag, Š 31 to IS 4 | 157 account rows. 146 dated to 35 regnal years. Two Girsu receipts checked against their editions. |
| [Copper mon](MON.md#medieval-gold-accounts) | Japan 1232 and 1298, [Osaka audit](MON.md#osaka-diary-cross-check-2026-12-23) 1787–1867 | Two medieval gold accounts. Eight further conditional cash years per Osaka rice grade. No inferred medieval silver rate. |
| [Tobacco](../R-142-tobacco-notes/EXTENSION.md#chesapeake-annual-comparison-16151789) | Virginia and Maryland 1615–1789 | 172 of 175 year labels. Sterling per lb covers 147 years, including every year from 1653 to 1775. No local quote for 1616, 1627 or 1650. |
| [Fur trade](../R-144-fur-textiles/LOCAL.md#york-factory-benchmarks) | York Factory, Hudson Bay, 1716, 1720 and every fifth year to 1770 | Twelve Made Beaver accounts with four article lines each. One shared schedule. [Fort Simpson](../R-144-fur-textiles/LOCAL.md#nineteenth-century-post-and-token-comparisons) adds eight item prices in the 1820s. |
| [Textile transfers](../R-144-fur-textiles/LOCAL.md#icelandic-gifts) | Iceland and Norway, 1283 and 1330, Icelandic annal of 1332 | Gifts, with a separately identified promise. |
| [Textile valuation](../R-144-fur-textiles/ICELAND.md) | Western Iceland, mid-May 1875 to May 1904 | 25 complete schedules covering Dalasýsla. Four more using Mýrasýsla. District change required for the longer comparison. |
| [Iron, brass and cloth](../R-146-metal-salt/HANDOFF.md#earlier-bars-and-regional-standards) | Nigeria 1790, Old Calabar 1856, Nigeria 1869. Borno undated | Separate later accounts of iron bars, brass rods, wire and cloth. |
| [Salt](../R-146-metal-salt/HANDOFF.md#earlier-bars-and-regional-standards) | Southern and western Ethiopia, accounts published 1900–1901 and 1913 | Three regional comparisons. Small bars and full amole differ. |
| [Manillas and brass rods](../R-146-metal-salt/FOLLOWUP.md#nigerian-market-coverage-19021949) | Southern Nigeria 1902, Opobo area 1902–1918, Azumini 1912, Calabar and Ngwa region 1919–1929, official reports 1946–1949 | 18 additional records including type distinctions, repeat reports and a statutory range. Withdrawal end confirmed. |
| [Labour notes](../R-147-emergency-labour/COVERAGE.md#england-18321834) | London and Birmingham, September 1832 to mid 1834 | 19 catalogue records with dated designs through July 1833 plus undated fractional cards. Suppress the disputed commission by default. |
| [Emergency issues](../R-147-emergency-labour/COVERAGE.md) | Germany 1917, 1921 and 1923, Wörgl in Austria 1932–1933 | Three more German faces and [four Bonndorf grain vouchers](../R-147-emergency-labour/COVERAGE.md#bonndorf-in-baden-1923). Three Austrian stamp calculations. |
| [Clearing](../R-145-clearing-units/ACTIVITY.md) | Sri Lanka, 2012 and 2013 Q4, annual 2014–2023, membership confirmed 2025 | Count, receipts and payments. Use the later 2021 vintage. The reporting currency cannot price an ACU balance. |
| [Transferable rouble](../R-145-clearing-units/HANDOFF.md#german-delivery-contracts-in-1990) | German deliveries, July–December 1990 | 2.34 DEM per transferable rouble on eligible contracts only. |

## Other research

| Type | Region and dates | What can be compared |
| --- | --- | --- |
| [Rice](GAPS.md#southern-korea-seasonal-rice) | Southern Korea 1713–1910 | Seasonal data through 1900 add 1729 and 1737 comparisons. Only 1818 lacks both summary and seasonal evidence. |
| [Bread, rice and electricity](../R-149-rice-bread/HANDOFF.md#complete-us-quarters) | US cities, electricity from 1979 Q1 and food from 1980 Q1, through 2025 Q3 | 542 complete quarters. Compare like seasons. No October 2025 estimate. |
| [Digital assets](../R-148-digital-assets/HANDOFF.md#complete-utc-months) | USD prices, staggered starts August 2010 to May 2020, through November 2026 | 1,118 complete asset-months and 82 full asset-years through 2025. Non-commercial terms. |

## Defaults to revisit

* Use the Japanese market selection for a physical rice quantity with
  changes of location visible. Keep the government assessments separate.
  Review the different silver ratios before allowing conversion to gold.
* Keep all tobacco quotes available by denominator. Do not use them to
  value an undated receipt. No inferred pounds per hundredweight.
* Show local, dated account values and face amounts when cash settlement
  is unverified. For a fee disagreement give the gross value first.
* No new series here replaces a production timeline. The existing
  purchasing-power timelines already contain some of the Osaka source
  values. Do not double count them.

## Reproduction

Run the [offline checks](data/review.py) from the repository root.
They also check the new selection and the cash scenarios. To compare
directly against cached inputs, run these read-only commands.

```sh
python3 -I docs/research/investigations/R-142-tobacco-notes/data/quotations.py
PYTHONPATH=.cache/pylib python3 docs/research/investigations/R-143-agricultural-accounts/data/regional.py
python3 -I docs/research/investigations/R-141-tax-pengo/data/check.py
python3 -I docs/research/investigations/R-143-agricultural-accounts/data/barley.py
python3 -I docs/research/investigations/R-148-digital-assets/data/periods.py
python3 -I docs/research/investigations/R-150-comparable-measures/data/diary.py
PYTHONPATH=.cache/pylib python3 docs/research/investigations/R-150-comparable-measures/data/korea.py
sha256sum -c docs/research/investigations/R-150-comparable-measures/data/priority-inputs.sha256
```

The two workbook checks using PYTHONPATH need xlrd. The hashes identify local input versions.
They cannot verify the underlying historical claims.
