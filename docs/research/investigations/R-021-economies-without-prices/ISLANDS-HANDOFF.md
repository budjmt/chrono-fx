# R-021 · Falklands and Saint Helena handoff

**Decision requested:** Obtain a documented reuse decision for both government
series, then review two independent local CPI candidates. The
[verification](ISLANDS-REPORT.md) records recovered sources, correspondence
between columns, transition breaks and app conversions. This packet is
independent of the [Gibraltar and East Germany handoff](HANDOFF.md).

| Economy | Data for review                                                                                                                                                                                          | Transition handling                                                                                                  |
| ------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------- |
| `FK`    | 23 annual means in 1990–2012 from `hist!G85:G176`. 12 annual means in 2014–2025 from `hist!N181:N228`. Require genuine period labels in C. Use tier B for the Stanley scope and four-quarter convention. | Leave 2013 empty for the basket change. Mark a break at 2014. Do not use G as the modern level.                      |
| `SH`    | 29 annual means in 1995–2023 and one separate mean for 2025 from `Quarterly!G11:DZ11`, code `CPI.ALL`. Use tier B pending the territorial and transition review.                                         | Leave 2024 empty for the RPI/CPI scope change. Mark a break at 2025. Never read `Annual!CPI.RATE.AVERAGE` as levels. |

If approved, register the two official vintages as separate price inputs in
[`scripts/data/build-history.ts`](../../../../scripts/data/build-history.ts).
Record quarterly inputs and explicit annual mean wording. Preserve
`FKP`/GBP and `SHP`/GBP nominal handling. Make Saint Helena geographic scope
clear for the jointly issued `SHP`, which also has Ascension in the catalog.
Check a same-year FX example and a cross-currency time-scale selection
before release, alongside both islands' same-economy fixture values.

For Falklands, test missing 1975/1989 annual lookup, 1999 overlap,
100 FKP 2004→2012 = 144.11248, 100 FKP 2024→2025 = 101.42596 and
a held 2012→2014 cross-break route. For Saint Helena test
100 SHP 2004→2012 = 153.71858, 100 SHP 2020→2021 = 101.32196 and
the 2023→2025 and 2024→2025 held bridge. Mid-year observations available
in the source through Q3 2026 do not constitute full-year data.
Treat the two omitted transition years as explicit research decisions
and revisit them when methodology and publisher clarification are available.
