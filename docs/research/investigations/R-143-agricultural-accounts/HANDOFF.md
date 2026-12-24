# R-143 handoff · Agricultural accounts

Codex, 2026-12-22. [Evidence](REPORT.md). Run
`python3 -I docs/research/investigations/R-143-agricultural-accounts/data/check.py`
from the root after [R-149](../R-149-rice-bread/REPORT.md). The check reconciles
the raw file with the shared extract and exhausts the eligible ordered pairs.

- In scripts/data/sources/allen-unger.ts select the six original fields in the report,
  retaining grade and market. Emit only rows marked local in [osaka.csv](data/osaka.csv).
  Suggested key osaka-glutinous-kyoto-koku, C. Calculate amount / first price × second
  price. Verify 150.4 → 134 and back. Reject 1868, unknown units, white rice, other
  grades, stipend, yield, rent and mass. Keep the existing index intact.
- Show P111470 in a separate agricultural account example in scripts/data/sources/ancient.ts,
  exactly 134 gur valued at 134 shekels under this receipt. Reject another tablet,
  cash settlement and a modern calendar lookup. No new currency or lineage.
- Question — accept the inferred silver monme match? Default to an isolated Osaka
  comparison naming the native unit. Require the original price table and settlement
  basis before making X-JPM a bridge.

## Conditional Osaka comparison, 2026-12-23

The [new Osaka research calculation](data/osaka-conditional.csv) pairs
[glutinous rice](REPORT.md#osaka) with [the local cash midpoint, column B](../R-150-comparable-measures/USAGE.md#annual-japanese-market-evidence).
**Derived** mon per Kyoto rice koku = 1,000 × Osaka monme per koku / Osaka
silver monme per kanmon. In 1818, 1,000 × 75.2 / 8.96 = 58,750 / 7 mon.
Use the exact fraction. The reverse recovers 75.2. This compares different
annual summaries, not a simultaneous settlement.

There are 35 conditional matches in 1818–1867 after excluding missing B,
1824 and 1843–1849 with inconsistent Osaka conversions. Never substitute
Edo, impute a missing rate or extend to 1868. Tier E research scenario only.
The shared monme basis remains an inference. Default to no production join.

[CDLJ 2017:2 §§8.5.5–6](https://cdli.earth/articles/cdlj/2017-2) also gives
“22 shekels of silver in lieu of 22 gur” and a second bala receipt for
“60 gur equivalent to 60 shekels of silver”. Both support the earlier account
ratio without proving a market rate. Neither is assigned a Gregorian year.
See the later [receipt check](#ur-iii-barley-accounts) for P111486.

[Regional rice koku](REGIONAL.md) supplies a 266-year local selection, source cells for alternative regions and a separate conditional cash calculation. Never use the implied gold series as an automatic FX edge.

[Expanded regional selection](REGIONAL.md#selected-supplementary-evidence)
covers 1600–1867. Offer the two new entries only when changes of place
and quote basis are visible. The strict workbook option still has two gaps.

[Osaka diary audit](../R-150-comparable-measures/MON.md#osaka-diary-cross-check-2026-12-23) supports a separate tier E sensitivity view. Require an explicit choice for the eight additional years.

## Ur III barley accounts

[Appendix extraction](data/barley.csv) from the Cuneiform Digital Library
Initiative, [CDLJ 2017:2, The Structure of Prices in the Neo-Sumerian
Economy (I), Appendix, list of referenced texts](https://cdli.earth/articles/cdlj/2017-2).
Adapted under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/),
article footer. Exclude images. The row locator counts from one below
“Text ID”. Preserve the edition siglum, regnal label and source unit.
The final column refers to numbered Tables 1–7, whose ratio heading
specifies “sila₃ barley per shekel silver”. Some ratios are summaries.
The stars mark overlap with an earlier compilation, preserved as
also_listed. [Extraction](data/barley.py) splits the first field, restores
the opening bracket on rows 11, 115 and 116, strips stray markup on row
26 and normalises spacing. Keep all repeats and the uncertain Umma label.

**Derived** 157 ratio rows, 146 dated across 35 regnal labels, 11 undated.
Within the span from Š 31 to IS 4 the extract lacks Š 34, 36, 41,
AS 4 and ŠS 1. Girsu has 71 rows, Umma 58 plus one uncertain, Nippur
26 and Puz-Dag one. The seven account categories include settlement
in place of delivery (1–2), expenditures (3–4), loans (5), receipts
(6) and miscellaneous disbursements (7). Use regnal dates directly.
Leave absolute calendar assignment open.

**Derived** the range is 102–600, with 64 rows at 300. Rounded mean
316, sample deviation 95, median 300 and mode 300 reproduce the appendix
summary. These figures count rows, including repeated texts. No pooling
into an annual series. Tier C for the compilation. Given §5.1 “1 gur
(300 sila₃)”, compute shekels per gur as 300 / reported ratio. Row 15
gives 300 / 120 = 2.5 for the probable loan in §8.5.2. Reject use of
that ratio in the two ŠS 4 receipts.

[CDLI P111486, ITT 5, 06776](https://cdli.earth/artifacts/111486) is now
accessible. The edition confirms Girsu and “Šū-Suen.04.00.00”.
Obverse 1–2 give “1(gesz2) sze gur lugal” and “ku3-bi 1(disz) ma-na”.
Reverse 1 reads “bala-sze3”. Together with §8.5.6 and appendix rows
118–119 this supports a second tier B receipt. **Derived** 60 gur ×
300 / 300 = 60 shekels. Permit this tablet alongside P111470 only
with the account identity shown. The transliteration was checked,
the physical tablets were not re-edited. The other entries remain
secondary comparisons pending individual verification.
