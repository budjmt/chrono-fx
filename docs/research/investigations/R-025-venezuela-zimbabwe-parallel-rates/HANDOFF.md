# R-025 handoff · Venezuela and Zimbabwe rates

Partial handoff at `844ba8c` on 2026-12-08. [Verification](REPORT.md) and [evidence register](data/ve-zw-alternatives.csv).

- Retain the current Venezuela rates for now. In `docs/m6-spec.md` §3.2, cite the image-checked Harvard Table B5.1 as a comparison for 2012–15, and identify the shipped `PA.NUS.ATLS` entries as World Bank alternative conversion factors. The comparison could refine market-oriented results once rights, sample basis and the intended app method are settled. The 2016 Harvard figure covers January–August. The 2017 and 2018 full-year gaps remain open.
- Record Zimbabwe's 2007 Clio growth as `24410.980379%` in the source notes. Continue with the original national and IMF tables needed for a comparable series. Match the time basis and scope before reconciling the different growth figures. Keep cash, transfer and share-implied observations distinct. The reproduction is a check of the shipped source and arithmetic.
- For an integration review, test USD 100 to VEF in 2015 with the existing annual value (8,463.08 VEF) and with the proposed market definition (51,785 VEF). Before considering 2018, normalise all observations to one denomination before annual averaging. Keep Zimbabwe FX and consumer prices on their separate paths.

Four market candidates were checked against the original table. The underlying observation method, re-use grant, 2016–18 coverage and the independent Zimbabwe comparison remain unresolved. The production datasets retain their current values.
