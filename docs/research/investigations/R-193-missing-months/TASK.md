# R-193: Months for the high-inflation periods that have only years

| Field             | Value                                                                                                       |
| ----------------- | ----------------------------------------------------------------------------------------------------------- |
| ID                | R-193                                                                                                       |
| Priority          | P2                                                                                                          |
| Coordination      | See BACKLOG.md for status and owner.                                                                        |
| Suited to         | Any                                                                                                         |
| Readiness         | Ready                                                                                                       |
| Dependencies      | None                                                                                                        |
| Baseline          | Commit f1fdcb03 and the built data in it                                                                    |
| Origin            | The user's question of 2027-01-01: do we have monthly data where relevant?                                  |
| Authorized writes | Claude Code: data, code, tests and documents, landed through the CI session. Nothing is pushed (2027-01-01) |

## Question

Months are offered only inside periods of high inflation ([m6-spec.md](../../../m6-spec.md)). 77 of the 118 periods in
`static/data/core/history.json` have months and 41 have only years. Which of the 41 have a source for monthly prices or
exchange rates?

## The 41

- **From 1900 on (35):** Austria 1947; Bosnia 1993–94; Cuba 2021; Finland 1918; Guyana 1991; Iraq 1991–95; Iran 1943;
  Italy 1944; Kyrgyzstan 1993–94; Cambodia 1990–93; Laos 1985; Lebanon 1987–88; Macao 1941; Mozambique 1987; Nicaragua
  1985–91; Poland 1940–43 and 1982; Paraguay 1952; Romania 1945–47; Sierra Leone 1987–91; Syria 2020–24; Thailand 1944;
  Tajikistan 1993–96; Turkmenistan 1993–96; Turkey 1917–18; Uganda 1981 and 1985–88; Uzbekistan 1992–95; Vietnam 1946 and
  1986–88; Transnistria 1999–2000; Colombia in paper pesos 1901–03; occupied Burma 1943–45; occupied Java 1944–45; North
  Korea 2011.
- **Before 1900 (6):** Austria 1811; Spain 1811; France 1524 and 1565; Norway 1812; Bukhara (`UZ`) 1870.

## Scope

- **In:** monthly prices and exchange rates, and dated quotations that give a month.
- **Out:** the Łódź ghetto mark (R-191); the periods that have months for only part of their years, unless a source met
  on the way covers them.

## Order of work

1. The datasets the pipeline already uses: the BIS's and the IMF's monthly series, Reinhart and Rogoff's workbook.
2. Then the periods in which prices moved fastest and a monthly source is likeliest.

## Acceptance criteria

- Each of the 41 has months, with source, tier and a test, or is recorded in `REPORT.md` as searched, with what was
  searched and why it has none.
- Figures from a printed table are read from the page image and checked against a second source or the yearly value.
