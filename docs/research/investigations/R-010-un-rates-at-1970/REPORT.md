# R-010 · Czechoslovak and North Korean rates at the 1970 join

Checked 2026-12-09 against revision `844ba8c`, `history-eadc6b0213b9`.
[Filed Deep Research report](sources/deep-research-2026-12-09.md).

## The sources at the join

The current `history.json` switches from `stjb-ddr-1970` to `un-ama` in 1970 for both
currencies. The same production reader used by `build-history.ts` returned 27 for
`Czechoslovakia (Former)` and 2.57 for `D.P.R. of Korea` in 1970 and 1971 from the cached UNSD
workbook. This is the `IMF based exchange rate` measure. The workbook and the app agree.
The project records reuse under UN terms with attribution. The online methodology describes
several possible inputs. The country-specific choice and averaging are unresolved.
[UN workbook endpoint](https://unstats.un.org/unsd/amaapi/api/file/30)
[UN methodology and downloads](https://unstats.un.org/unsd/snaama/Index)

- **CSK.** The 1970 DDR Statistical Yearbook, printed p. 86*, table 61, was read from the image.
  It gives Czech gold content of 0.123426 g fine gold per koruna, distinguishes its DDR and
  rouble quotations, and gives a separate rounded New York 14 dollars per 100 koruny for
  November 1969. The [Czech National Bank history](https://www.historie.cnb.cz/cs/menova_politika/prurezova_temata_menova_politika/3_kurzovy_vyvoj_a_zlata_mena.html)
  identifies 7.20 Kčs per dollar official parity. The World Bank country study, printed p. 151
  (PDF p. 181), Table 3.5, was read from the image. In its `Period average` section the CSFR
  authorities report 7.20 official, 27.00 commercial and 16.20 noncommercial for 1970, in koruny
  per USD. The official and commercial end-period rows show the same 1970 figures. The table
  does not settle which basis the UN selected. Separate UN contribution statistics (A/CN.2/R.300,
  PDF p. 30) give 16.20 for both 1969 and 1970, supporting the need to identify the UN product.
  [DDR yearbook scan](https://digi.bib.uni-mannheim.de/fileadmin/statjahrb/514402644_1970/pdf/514402644_0643.pdf)
  [World Bank Table 3.5](https://documents1.worldbank.org/curated/en/197971468746734285/pdf/multi-page.pdf#page=181)
  [UN contribution statistics](https://digitallibrary.un.org/record/1476854/files/A_CN-2_R-300-EN.pdf#page=30)
- **KPW.** The same yearbook's image gives `74,93` Soviet roubles per 100 won in January 1970,
  with a dash for its New York dollar quotation. At the period parity of 0.90 roubles/USD this
  implies about 1.2011 won/USD (derived as 90 / 74.93). The exact shipped figure comes from the
  builder literal `400 / 333`, which rounds to 1.2012. The printed cell and calculation support
  the approximate level. The sub-fourth-decimal provenance of the builder literal is unresolved.
  A CIA table dated 1970-04-01 shows 1.20 commercial and 2.57 noncommercial in the searchable
  text. The Nautilus compilation identifies the noncommercial 2.57 rate for capitalist-country
  transactions. The scan download and screenshot went to CIA's HTML landing page. Treat that
  table as text-layer corroboration and the 2.57 category as a documented match to the UN number.
  [DDR yearbook scan](https://digi.bib.uni-mannheim.de/fileadmin/statjahrb/514402644_1970/pdf/514402644_0643.pdf)
  [CIA Table 176, PDF p. 197](https://www.cia.gov/readingroom/docs/CIA-RDP79S01091A000200010001-8.pdf#page=197)
  [Historical North Korean exchange arrangements](https://nautilus.org/publications/books/dprkbb/economy/dprk-briefing-book-tables-of-modern-monetary-systems-asia/)

## Quantitative impact

The shipped observations are all tier C. A note-only change has zero amount or coverage effect.
The table shows the actual seam's size and the result of converting 100 local units to USD.
Derived rate changes use `new / old - 1`. USD amounts use `100 / rate`.

| Currency | 1969 → 1970, local units/USD | Rate difference | 100 local units in USD | USD difference |
| --- | --- | --- | --- | --- |
| CSK | 7.20 → 27.00 | +19.80 (+275.00%) | 13.8889 → 3.7037 | −10.1852 (−73.33%) |
| KPW | 1.2012 → 2.57 | +1.3688 (+113.95%) | 83.2501 → 38.9105 | −44.3396 (−53.26%) |

Applying one transaction class to both years would need documented comparable observations.
A replacement based on one diplomatic, tourist or commercial schedule could degrade the
historical meaning for users. A transaction-class label for the join improves provenance.
No continuous 1969–70 free-market series was established.
