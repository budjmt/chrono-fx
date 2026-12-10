# R-012 · Brazil's exchange-rate restatement discrepancy

The [monthly and annual source comparison](data/brazil-restatement.md)
reproduces the historical scale difference from the IMF, BIS, BCB and World Bank
series. The IMF/BIS ratio is approximately 1.1901 in December 1993 and May 1994,
falls to 1.0014 in June and is 1.0043 in July. The near-constant earlier factor
and its abrupt disappearance are consistent with a scale/link change. The size
implies about 2,311 BRR per BRL under that interpretation. A different roughly
1.193 ratio in the 1989–90 samples and differences in annual methods should be
retained in any request for clarification.

Law 9.069, art. 1 §3, ties the 1 July 1994 BRL/BRR parity to the June 30 URV
fixing. Banco Central do Brasil's *Plano Real* chronology confirms “CR$2.750
passaram a valer R$1,00”. The implied 2,311 is an arithmetic inference from
comparing published rates. The current IMF response marks June 1994 with a
distinct status and supplies no Brazil-specific splice or divisor note. I also
found no divisor explanation in the ER description or the policy history.
Whether historical reprojection, a different source feed or a particular
URV reference day caused the gap remains unverified. Confirm the methodology
with the publisher if the project needs a definitive explanation.
[Law](https://www.planalto.gov.br/ccivil_03/leis/l9069.htm) · [BCB chronology](https://www.bcb.gov.br/controleinflacao/planoreal?modalAberto=30anosreal_noticia1) · [IMF ER description](https://data.imf.org/Datasets/ER) · [IMF policy history](https://www.elibrary.imf.org/display/book/9781589061880/back-1.xml)

BCB quotes change between administered and free-market categories across the
historical span, and the period averaging switches from calendar to working
days starting in 1974. The published BCB catalogue entry describes the annual
rates and gives ODbL for the paired end-of-period series. The IMF statistical
data terms require attribution and disclosure of transformations. As the
present work checks a discrepancy, retain both original levels and their
derived comparisons. [BCB catalogue and basis](https://dadosabertos.bcb.gov.br/dataset/3692-sgs) · [IMF data terms](https://www.imf.org/en/About/copyright-and-terms)

## Quantitative impact

The app already uses BCB annual rates in this period. In 1989 its `BRN`
benchmark is 2.83 per USD (tier D with the inflation downgrade). The restated
WDI equivalent is 3.372565 BRN per USD. This gives USD 35.34 versus USD 29.65
per 100 BRN (**derived** as `100/rate`, a USD 5.68 difference at full precision).
The 1966 and 1993 WDI examples exceed the BCB by 19.01% and 16.66%. The 1995
values agree at the BCB precision. Zero app observations are added. Preserve
the production series and document the inference as a comparison rather than
an established decision by the data publisher.
