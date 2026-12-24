# R-145 handoff · Restricted settlement

Codex, 2026-12-22. [Report](REPORT.md) · [Acceptance rows](data/cases.csv).

In scripts/data/sources/clearing.ts propose historical examples keyed by agreement,
authority, date or version, eligible counterparty class, purpose, direction and pair.
Require every field. ACUD and ACUE are the manual's labels, with factors of 1 against
USD and EUR respectively in the specified scenarios. A blank result prohibits the
route. Test the same-day divergence on 2016-07-28. Keep transferable roubles
informational. Do not invert a debt or infer a route for a different contract.

Review question — list these in the currency picker? Default to reference examples
only. The account kind in src/lib/domain/types.ts cannot by itself restrict a route
to the parties or purpose. No FX graph edges, lineage, interpolation or current
transfer advice. Obtain contemporaneous eligibility, dated reopening notices and
commission rules before handling a specific bank transfer.

[Shared rule checks](../R-150-comparable-measures/data/local_examples.py) exercise these
fixtures and reject unknown scopes. [Baseline and acceptance](TASK.md).

## Additional dated rules, 2026-12-23

[IBEC institutional history, entries for 1964 and 1990](https://www.ibec.int/about/general/)
dates introduction to 1964 and the change to convertible currency settlement
“from January 1, 1991”. **Derived** final full calendar label 1990 for
the general system. Keep individual treaty dates distinct. Old debts can
survive the switch. Tier A for institutional boundaries only.

[SBP Foreign Exchange Manual 2020, XIII, ACU Accounts of Authorized Dealers,
(ii)(a)–(c) and (iii)(b)](https://archive.sbp.org.pk/fe_manual/pdf/2020/Chp-13.pdf#page=23)
adds “one Japanese Yen” to the named equivalents. It also states
“operations in 'ACU Euro' are currently suspended”. That specific exception
controls even though the next paragraph lists all three units.
[FE circular 07 of 2019](https://www.sbp.org.pk/circulars/fe-circular-no-07-of-2019)
mentions ACUY “from January 01, 2020” in indexed text. Direct access failed,
so use the manual version for the test. No exact euro reopening inferred.

[2020 snapshot](data/snapshot.csv), tier A for the rule. **Derived** for
eligible authorised dealer funding under this edition, 100 JPY × 1 =
100 ACUY and 100 USD × 1 = 100 ACUD before charges. Refuse EUR funding
inside the mechanism regardless of the nominal parity. No inference for
other central banks, dates or private accounts. Reuse terms unverified.

[Sri Lankan activity](ACTIVITY.md) adds two quarters and ten annual totals. Keep this series separate from the Pakistan funding example. Require an eligible dealer rule even in years with positive counts.

## German delivery contracts in 1990

[Delivery rule](data/deliveries.csv). The [Bundestag, 11/7961, PDF p. 28,
answer 55 of 1990-09-20](https://dserver.bundestag.de/btd/11/079/1107961.pdf#page=28)
gives “einem Rubel gleich 2,34 DM” and “Lieferungen zwischen dem 1. Juli
1990 und dem 31. Dezember 1990”. Use delivery date, inclusive, only for
the covered contracts in transferable roubles. The final treatment of the
credit balance beyond December was still being negotiated.

[Bundestag research service, WD 4-3000-104/18, p. 4](https://www.bundestag.de/resource/blob/566994/796784c0ba822d03cf9c029ed6e07116/WD-4-104-18-pdf.pdf#page=4)
confirms “2,34 DM) pro Transferrubel” and “an die Exporteure ausgezahlt”.
It separately describes subsequent negotiations with debtor countries.
Tier A for this administrative valuation. Reuse of the documents unchecked.

**Derived** eligible German exporter example, 100 TR × 2.34 = 234 DEM.
Refuse the same example for June, January 1991, a balance owed by a foreign
state, a reverse purchase or a Soviet cash rouble. Use TR as a local label
only. The later brief's XTR spelling does not reserve a catalogue code.
