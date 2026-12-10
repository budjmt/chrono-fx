# R-012 · Restatement checks

Date of direct retrieval: 2026-12-09.

## Monthly, expressed in BRL per USD

The IMF SDMX dataflow `IMF.STA:ER(4.0.1)`, series `BRA.XDC_USD.PA_RT.M`,
update timestamp `2026-12-09T06:24:38.860972900Z`, returned these cells.
The BIS nominal exchange-rate series `M.BR.BRL.A` gives the comparison
levels in the same direction, BRL/USD. The BIS compilation note identifies
Banco Central do Brasil before 1995. Divide the IMF value by the BIS value.
The pre-reform level of 2,750 implied by Brazilian law divided by that ratio
gives a hypothetical restatement divisor in old cruzeiros reais per real.
[IMF request](https://api.imf.org/external/sdmx/2.1/data/IMF.STA,ER/BRA.XDC_USD.PA_RT.M?startPeriod=1989-01&endPeriod=1995-01) · [BIS documentation](https://www.bis.org/pages/statistics/xrusd-documentation.pdf#page=3)

| Month | IMF | BIS | IMF/BIS (derived) | Implied BRR/BRL divisor (derived) |
| --- | ---: | ---: | ---: | ---: |
| 1989-12 | 0.00000400686491307105 | 0.0000033584636 | 1.193065 | 2,304.99 |
| 1990-01 | 0.00000619400124211965 | 0.0000051919504 | 1.193001 | 2,305.11 |
| 1993-12 | 0.120905140525507 | 0.101592055336 | 1.190104 | 2,310.72 |
| 1994-01 | 0.169139966886882 | 0.1421233333333 | 1.190093 | 2,310.74 |
| 1994-05 | 0.686121580165999 | 0.5765327272727 | 1.190083 | 2,310.76 |
| 1994-06 | 0.835 | 0.8338045021645 | 1.001434 | outside scale inference |
| 1994-07 | 0.933 | 0.9290238095238 | 1.004280 | outside scale inference |
| 1995-01 | 0.847 | 0.8460909090909 | 1.001074 | outside scale inference |

The SDMX series returned `OVERLAP=OL`, `IFS_FLAG=true` and `SCALE=0`. Each
sample is marked `DERIVATION_TYPE=R`. The June 1994 observation additionally
has `STATUS=T`. The returned series and observation nodes provide no country
note about which base link or conversion formula was used. IMF XML SHA-256
`eb5d324c5c66f3655f7b6f8ab70aaae619f333d370a71b08b29dd423f3a75256`.

## Annual, original year-end currency units per USD

World Bank `PA.NUS.FCRF`, release updated 2026-11-11, compared to BCB SGS `3694`
annual selling averages. The World Bank levels are multiplied by the documented
chain of denomination ratios. The years 1994–95 already use BRL. This checks
comparability and scale without attributing the residual to one exact cause.
[World Bank sample](https://api.worldbank.org/v2/country/BRA/indicator/PA.NUS.FCRF?format=json&date=1989:1995) · [BCB API](https://api.bcb.gov.br/dados/serie/bcdata.sgs.3694/dados?formato=json&dataInicial=01/01/1960&dataFinal=31/12/1995)

| Year | Units per USD | BCB | WDI expressed in those units (derived) | WDI/BCB change (derived) |
| --- | --- | ---: | ---: | ---: |
| 1966 | BRZ | 2,220 | 2,641.96089 | +19.007% |
| 1989 | BRN | 2.83 | 3.37256545 | +19.172% |
| 1993 | BRR | 90.23 | 105.26068005 | +16.658% |
| 1994 | BRL | 0.6453 | 0.66468351 | +3.004% |
| 1995 | BRL | 0.9177 | 0.91766667 | −0.004% |

The 1966 row uses the repository's pinned World Bank API extract of the same
revision. The smaller fresh 1989–95 request succeeded after the wider request
timed out. The BCB XML-free JSON SHA-256 is
`f10e2ce4e9dcc19ea5de14629e7a7a504987cae6e59a49872696d0114d4c0fb5`.
