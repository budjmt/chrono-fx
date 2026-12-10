# R-010 · Handoff for the 1970 FX provenance notes

**Decision requested:** Retain the four annual C observations and approve two 1970 source notes.
The [source and conversion checks](REPORT.md) identify the series join and corroborating quote
types. Neither currency's underlying UN country conversion method is pinned down.

In [`scripts/data/sources/un-ama.ts`](../../../../scripts/data/sources/un-ama.ts), give the 1970
point of each affected `UN_FILLS` entry its own note. A one-year entry, preserving the
remaining run's existing grade, source, and note, confines the historical claim to the documented
boundary. Keep the existing generic controlled-rate sentence if adding the comparison below.

| Country key | Currency | Year | Value | Proposed note addition |
| --- | --- | ---: | ---: | --- |
| `Czechoslovakia (Former)` | CSK | 1970 | 27 | “The UN series starts here. Its figure matches the commercial rate reported by the Czechoslovak authorities. The official parity was still 7.20 koruny per US dollar (World Bank country study, table 3.5).” |
| `D.P.R. of Korea` | KPW | 1970 | 2.57 | “The UN series starts here. Its figure matches a noncommercial quote for transactions with capitalist countries. The preceding series used a nominal rate of about 1.20 won per US dollar (CIA handbook, table 176).” |

Check both currencies at 1968–1971, the affected source notes, and exact-year and intervening-date
conversions. If a visible discontinuity or a break in interpolation is wanted, review date-routing
behaviour separately before specifying it. Recover country-level AMA inputs or operational-rate
registers before changing either value. The CIA image remains a follow-up for the KPW comparison.
