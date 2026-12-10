# R-012 · Brazil restatement review handoff

[Verification](REPORT.md) · [Reproducible sample and locators](data/brazil-restatement.md)

Keep the app's BCB annual values and existing reliability labels. The data
reproduce the approximate pre-June 1994 gap, and the comparison supports the
published BCB scale. The origin of the IMF link remains an open question.

## Unsent query for the data providers

Could you confirm the original currency and conversion method for the
pre-June 1994 Brazilian observations in IMF Exchange Rates
`BRA.XDC_USD.PA_RT.M` and World Bank WDI `BRA/PA.NUS.FCRF`?

The IMF series returns 0.686121580165999 for May 1994 and 0.835 for June in its
2026-12-09 release. The BIS BCB-sourced BRL-per-USD averages are
0.5765327272727 and 0.8338045021645. I calculate ratios of 1.190083 and
1.001434. BCB's chronology identifies 2,750 cruzeiros reais per real at the
1 July 1994 reform. For an annual cross-check, the WDI 1989 observation
`0.00000122638743473743` gives 3.372565 cruzados novos per USD if multiplied
by 2,750,000. BCB SGS 3694 gives 2.8300 in the original unit.

If available, please point to the documented currency rebase, the meaning of
June's IMF observation status `T` in this series, and any differences in rate
basis relevant to the comparison.
