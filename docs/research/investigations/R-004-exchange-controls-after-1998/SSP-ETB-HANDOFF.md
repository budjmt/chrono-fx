# R-004 · South Sudan and Ethiopia handoff

**Decision requested:** Approve tier C on existing official annual observations for SSP 2018–21 and
ETB 2016–23. Use the [verification](SSP-ETB-REPORT.md) and
[annual review ledger](data/ssp-etb-annual-review.csv). 12 annual grades and zero amounts or new
observations are proposed. This packet is independent of the
[Nigeria and Argentina handoff](HANDOFF.md).

Proposed entries use the existing `EXCHANGE_CONTROLS` list in
[`scripts/data/curation.ts`](../../../../scripts/data/curation.ts). The `cite` fields below give
the underlying citation locators and exact text. Use the helper conventions already in that list.
Put the separate 2021 context in a supported note field if the implementer adds one.

| ids       | from |   to | cite and reason                                                                                                                                                                                  |
| --------- | ---: | ---: | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `['SSP']` | 2018 | 2019 | IMF CR 19/153, Annex I §2, PDF p. 36, “the premium peaked at about 120 percent in mid-2018”.                                                                                                     |
| `['SSP']` | 2020 | 2021 | IMF CR 21/246, p. 5, fig. 1, “618 SSP/US$, compared to an official exchange rate of about 184 SSP/US$”. Annual 2021 spans the transition to a market-based reference in mid-August.              |
| `['ETB']` | 2016 | 2023 | IMF CR 25/189, pp. 4–5, fig. 1, “the parallel market premium increased steadily from early 2013 to mid-2022”. The figure and the 2019 consultation support the proposed narrower control period. |

`exchangeControl()` also runs in the monthly builder. Calendar 2021 SSP contains months after
convergence. Review any monthly effects before approving the range. In the current checkout, the
year-level list cannot represent that within-year boundary on its own. Validate annual rates
and tier changes, then verify SSP 2022–23 and ETB 2015/2024 at the boundaries. In this built
snapshot there are zero SSP monthly observations for 2018–23, and no ETB monthly FX series.
No current monthly points would change. The shared list still matters for future imports. The proposed note should identify the official source and its limited
market access. Keep the 2008–10 ETB candidate and missing matched annual market series open.

## Integration status (Claude Code, 2026-12-09)

Integrated as proposed (SSP 2018–21, ETB 2016–23 rated C), with the quotes re-read from the PDFs. Ethiopia is cited in
two entries: 2016–20 to CR 25/189 p. 4 and 2021–23 to CR 25/188 p. 65, whose fiscal-year averages (32%, 78%, 101%)
are stronger evidence than the chart. SSP 2018–19 adds the May 2019 "remains high" sentence (CR 19/153 p. 31) to show
the premium lasted into 2019. ETB 2008–10 stays open.
