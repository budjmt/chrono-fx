# R-147 handoff · Issue or account

Codex, 2026-12-22. [Evidence](REPORT.md) · [Acceptance rows](data/cases.csv).

- In scripts/data/sources/histories.ts add a proposed X-DEP issue note for the
  specific Stadt Worms voucher, with printed amount, validity and treasury. Search
  under “Worms Notgeld”. Do not alias every emergency issue to Papiermark. Verify
  the face against a specimen before lifting the provisional flag.
- In scripts/data/sources/trade-standards.ts propose distinct records for the London
  goods assessment and Timebanking UK. Keep 6d per credited hour and commission
  1/24 in separate fields. Keep the latter scheme's unit at one credit per accepted
  service hour. No cross-scheme equivalence, cash path or wage index.
- Review question — include private membership schemes? Default to examples outside
  the currency selector under spec §2. A blank test output must remain unavailable
  regardless of date proximity. Missing expiry never confers continuing validity.

[Shared rule checks](../R-150-comparable-measures/data/local_examples.py) exercise these
fixtures and reject unknown scopes. [Baseline and acceptance](TASK.md).

## London object check, 2026-12-23

[London Museum, object 2017.18, description and date](https://www.londonmuseum.org.uk/collections/v/object-957249/banknote/)
identifies serial 95 and “17 September 1832, the date written on this note”.
It corroborates the inscription “each labour hour was nominally valued at
sixpence”. Tier B for note and nominal rate. Use the day for this object
only. The conflicting opening accounts in the [report](REPORT.md) remain.
The museum describes closure “by mid-1834” and disposal of residual assets
in 1836. No continuous validity, redemption date or extension to that sale.

**Derived** the museum's opening exchange volume of 900 hours at 6d is
5,400d of assessed goods value. The 18,000 deposited hours and 900 exchanged
hours describe separate flows. No inference of cash reserves or losses.
Museum rights unverified. Link only. A further search for Stadt Worms
200 million vouchers returned the same catalogue and listings, without
a verifiable independent face image. Keep the denomination provisional.

## Other emergency issuers

[Three catalogue fixtures](data/issues.csv) from HVB Stiftung Geldscheinsammlung
in the Deutsche Digitale Bibliothek, each under Originaltitel, Weitere Titel
and Inventarnummer. Tier B for identification only. These establish three
more examples for searching by issuer. They give no terms for Worms.

| Issue | Catalogue wording | Implementation guard |
| --- | --- | --- |
| [Laufen district, 1920](https://www.deutsche-digitale-bibliothek.de/item/LDQWIHW32GYKMYG4UWSH422YKRZB5VZA) | “Notgeld über 25 Pfennig” | Preserve district, no day inferred |
| [Kulmbach brewery, 1923-08-31](https://www.deutsche-digitale-bibliothek.de/item/ONKBGDHIABLWVGVMV6NZZ7O2AG7LS2G7) | “Gutschein über 3 Millionen Mark” | Keep the private issuer distinct from the municipality |
| [Fürth city, 1923-11-15](https://www.deutsche-digitale-bibliothek.de/item/B7UTRWBXEGPVMMCDSMYFKZOX65KSDD7O) | “Gold-Notgeld über 1 Goldmark” | Never substitute one paper mark |

Catalogue metadata checked. No independent face readings, settlement dates,
circulation calendars or realised amounts. Keep list entries informational
before, on and after their issue dates. Never invent an expiry date.
Image and record rights not assessed for redistribution. Use links only.

[Further issues and fee conflict](COVERAGE.md) supersede any default labour fee. Keep the halfpenny fixture specific to the original bulletin. Require an identified branch and let the user choose a fee account. For Wörgl allow the stamp example only.

[Bonndorf grain vouchers](COVERAGE.md#bonndorf-in-baden-1923) add a dated cash rule and three wheat faces. No local cash series inferred.
