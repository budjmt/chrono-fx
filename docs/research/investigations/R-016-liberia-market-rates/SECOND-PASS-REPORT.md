# R-016: Liberia's market exchange rate, 1992–94, second pass (research report, 2026-12-17)

For ChronoFX, task R-016 from `BACKLOG.md`. Builds on the first pass ([REPORT.md](REPORT.md), [HANDOFF.md](HANDOFF.md)
and the [incoming report](2026-12-08-R-016-liberia-market-fx.md)), which are unchanged.
Researched by: Claude Code (Opus 5.5), as a research agent.

Baseline: commit `1dc25318`, history `history-793a2fcedad2`. `main` moved during the work; the Liberian values were the
same at `80e4821d`.

Conventions: rates are Liberian dollars per US dollar. Tiers are the app's (A Official, B Secondary, C Uncertain,
D Rough, E Order of magnitude). **Derived** marks my arithmetic. "Image-checked" means read from the page image.
Downloads are in `.cache/research/R-016/pass2/`. The quotations are in
[second-pass-quotations.csv](data/second-pass-quotations.csv) (Q and RR numbers below), the years in
[second-pass-years.csv](data/second-pass-years.csv).

## Headline findings

1. **Keep the gap in all three years.** No annual series was found, and the scattered quotations don't support a yearly
   figure at any tier. 1992 has one dated quotation, from its first week. 1993 has an undated 10 and a reported 45 at
   the end of the year. 1994 has none.
2. **The fall came between January 1992 and the end of 1993.** AFP gives 7 on 7 January 1992 (Q02). A 1994 paper,
   which I could not open, is reported to give 45 at the end of 1993 (Q05). AFP gives the equivalent of 50 in May 1995 (Q06).
3. **1994 is the nearest to an answer.** It lies between 45 and 50 if Q05 is right. That is a bracket, not an
   observation: nothing dated inside 1994 was found.
4. **Two IMF Board papers probably hold the missing rates.** They are reviews of Liberia's overdue obligations, of
   August 1994 and February 1995. The IMF archive's website refused my client, so they need a person to download them.
5. **Reinhart and Rogoff have nothing for 1994, and no monthly detail for 1989–93.** Each of those years is one value
   repeated twelve times (4.95 in 1992, 4.50 in 1993). Their rates are below AFP's in January 1991 and January 1992.
   This is a better reason to reject them than the mismatch with 1995.
6. **The Liberty note's dates are settled.** It was exchanged for the J.J. Roberts note in Monrovia from 6 to 17 January
   1992, and both became legal tender across Liberia on 14 March 1994. No quotation says which note it refers to.

## Sources found

| Key | Source | Licence or terms | Use | Link |
| --- | --- | --- | --- | --- |
| F | Foreign Broadcast Information Service, _Daily Report: Sub-Saharan Africa_, 1991–96 | US government publication of others' broadcasts and wire copy. Several pages carry a notice that they may contain copyrighted material | Check only; short quotations | [Internet Archive](https://archive.org/details/jprs-report_fbis-afr-92-005) |
| N | _New Internationalist_, issue 245, July 1993, "Liberia" | Copyright; terms not checked | Check only | [newint.org](https://newint.org/features/1993/07/05/profile) |
| W | Richard Carver, "Liberia: What Hope for Peace?", WRITENET, 1 October 1994 | Not checked | **Not opened.** Lead | [Refworld](https://www.refworld.org/reference/countryrep/writenet/1994/en/96699) |
| A | The Advocates for Human Rights, _A House with Two Rooms_ (2009), ch. 7 | Copyright; terms not checked | Check only | [PDF](https://www.theadvocatesforhumanrights.org/r/3860/chapter_7-liberia_s_first_civil_war_1989-1997.pdf) |
| RR | Reinhart and Rogoff, "Exchange Rates (Official and Parallel)" workbook, sheet `black` | Published by the authors for research use, with citation (as the app records it) | Already registered in the app | [Author's page](https://carmenreinhart.com/exchange-rates-official-and-parallel/) |
| M | Monetary Frameworks, "Liberia" | Not checked | Pointer to the IMF papers | [Page](https://monetaryframeworks.org/liberia/) |

## Main tables

### Quotations

| No. | Date | Rate | Note and place | Quote | Locator |
| --- | --- | ---: | --- | --- | --- |
| Q01 | 25 Jan 1991 | 8 | Not stated; Monrovia. Only the J.J. Roberts note was then in issue (inference) | "currently traded eight-to-one with the American greenbacks on the black market" | F, FBIS-AFR-91-020, p. 27, image-checked |
| Q02 | 7 Jan 1992 | 7 | Not stated; Monrovia, on the second day of the exchange of notes | "the American greenback costs seven Liberian dollars on the black market" | F, FBIS-AFR-92-005, p. 26, image-checked |
| Q03 | Operation Octopus, from Oct 1992 | none | Not stated; Monrovia | "One statement giver estimated that the Liberian currency depreciated 85 percent overnight" | A, PDF p. 29, text layer |
| Q04 | Undated, published July 1993 | 10 | Not stated | "Though still the notional official rate, the real exchange is 10 to 1." | N, "Monetary unit" |
| Q05 | End of 1993 | 45 | Not stated | "the fall of the Liberian dollar from parity with the US dollar to 45:1 at the end of 1993" | W, **search-index extract only** |
| Q06 | 19 May 1995 | 50 | Not stated; banks in Monrovia | "maximum withdrawals of 500 Liberian dollars, that is $10" | F, FBIS-AFR-95-100, p. 12, image-checked |
| Q07 | 12 Apr 1996 | 50 | Not stated; Monrovia | "being sold for 25 Liberian dollars (50 US cents)" | F, FBIS-AFR-96-072, p. 11, image-checked |
| Q08 | 14 June 1996 | 50 | Not stated; Monrovia | "rose to 5,000 Liberian dollars — equivalent to $100" | F, FBIS-AFR-96-117, p. 24, image-checked |

Q06 to Q08 are **derived** from a stated equivalent: 500 / 10, 25 / 0.50 and 5,000 / 100. A reporter's round conversion
may be a rule of thumb, so three fifties don't show that the rate stood still.

### The two notes

| Date | What happened | Quote | Locator |
| --- | --- | --- | --- |
| 6–17 Jan 1992 | The National Bank exchanged J.J. Roberts notes for the new ones in Monrovia | "the exchange of old bank notes, commonly called the J.J. Roberts, for new bank notes, beginning on Monday, 6 January. The exercise ends on 17 January" | FBIS-AFR-92-007, p. 27, image-checked |
| 7 Jan 1992 | Taylor refused the new note in his territory | "the J.J. Roberts $5 bill presently being used in the country will remain the legal tender" | Same page |
| 14 Mar 1994 | Both became legal tender everywhere | "The Transitional Council declared both the old and the new $5 notes legal tender throughout Liberia" | FBIS-AFR-94-050, p. 23, image-checked |
| 4 Aug 1994 | J.J. Roberts notes still the main money around Gbarnga; worn ones refused | "Bundles of the older J.J. Roberts bank notes can be found in market places, but they are not accepted" | FBIS-AFR-94-152, p. 22, image-checked |

The last row shows that even J.J. Roberts notes passed at more than one value in 1994, depending on their condition. The
first pass recorded the sources' disagreement over 1991 or 1992 for the Liberty note. The note is dated 6 April 1991 in
collectors' catalogues (search results, not opened), but it reached the public on 6 January 1992. FBIS-AFR-92-007 prints
the date of the Monrovia broadcast as "9 Jan 91", a misprint for 1992.

### Reinhart and Rogoff, month by month

| Months | Parallel rate | Rows |
| --- | ---: | --- |
| 1989, all 12 | 2.50 | 524–535 |
| 1990, all 12 | 3.25 | 536–547 |
| 1991, all 12 | 4.00 | 548–559 |
| 1992, all 12 | 4.95 | 560–571 |
| 1993, all 12 | 4.50 | 572–583 |
| Jan 1994 – May 1995 | n.a. | 584–600 |
| June, July 1995 | 48 | 601–602 |
| August 1995 | n.a. | 603 |
| September – November 1995 | 40 | 604–606 |
| December 1995 | 38 | 607 |

The backlog's "42 in 1995" is the mean of six months, all in the second half: (48 + 48 + 40 + 40 + 40 + 38) / 6 = 42.33
(**derived**). The _World Currency Yearbook_, 27th edition (1990–93), has a "Free Market Liberian Dollar" table and
gives other values at the end of each year. It may be where the repeated figures come from. That is an inference: the
book is for borrowing only and I saw search extracts, not the page.

## What each year supports

**1992: no.** One quotation, on 7 January. If the rate stayed at 7 until mid-October and then fell by 85% (Q03), it would
have gone to 7 / 0.15 = 46.7, and the year would average (9.5 × 7 + 2.5 × 46.7) / 12 = 15.3 (**derived**). If it fell only in
1993, the average would be about 7. The two differ by a factor of 2.2, and the choice rests on one person's
recollection. The agreement between 46.7 and Q05's 45 is suggestive, no more.

**1993: no.** The two figures, 10 and 45, differ by a factor of 4.5. The first is undated and may be old. The second was
not opened and is for the end of the year. If the fall came in October 1992, 10 is wrong for July 1993; if 10 is right,
most of the fall came in the second half. Nothing found decides it.

**1994: not yet.** The neighbours are 45 and 50, 11% apart, with a midpoint of 47.5 (**derived**). A value in this range is likely
for the Liberty note in Monrovia. But it would be an interpolation between a quotation I haven't read and one from the next
May, across 17 months with fighting in September and a second note in use. The sourcing guide says: "Don't fill a gap
with a guess." One dated quotation from inside 1994 would change this, probably to tier D.

## Comparison with the app

| Year | App now | Proposed | Difference | Note |
| --- | --- | --- | --- | --- |
| 1991 | 1.00, C | No change | none | Nominal. AFP's 8 in January means L$1,000 was worth $125, not $1,000 |
| 1992 | none | none | none | Q02 alone |
| 1993 | none | none | none | Q04 and Q05 conflict |
| 1994 | none | none | none | Bracketed only |
| 1995 | 49.8383, C | No change | none | Q06 is 0.3% higher; the World Factbook's October figure, also 50, agrees |
| 1996 | 46.8375, C | No change | none | Q07 and Q08 are 6.8% higher; the UN's 80 on 1 July is far above the 50 of 14 June, and Q08 may be a round conversion |

**Consistency with 1991 and 1995.** The quotations run 8, 7, (45), 50. The market was already far from parity in 1991, so
1991's 1.00 and 1995's 49.84 are different kinds of rate and no line can be drawn between them. The World Bank's repeated
46.44 is close to Q05 and Q06, but it is also given for 1988, a year before the market was at 2.5. It carries no
information about a particular year.

## Quantitative impact

None on conversions: no value, tier or coverage changes. Newly covered observations: none. The change is to the
documentation, which would state correctly what Reinhart and Rogoff give. There is no risk to existing results.

## Cross-checks done

- Reinhart and Rogoff against AFP: 4.00 against 8 in January 1991 (50% lower), and 4.95 against 7 in January 1992 (29% lower).
- Against the World Factbook: in October 1995 they have 40 and the Factbook 50 (20% lower).
- The World Factbook's "7 (January 1992)" matches AFP in value and month. It may come from the same report, so it is not counted
  as a second observation. The 1993 and 1994 editions still give January 1992, so they add nothing.
- The quotations, the arithmetic above and the two CSV files were recomputed and compared before finishing.

## Problems found in sources

- `m0-data-sources.md` ("Liberia 1992–94 (4.50–4.95, against 42 in 1995)") and `data-backlog.md` §"Liberia 1992–94" imply that
  Reinhart and Rogoff cover 1994. They don't.
- The first pass says their workbook was not acquired. It is in `.cache/sources/`.
- Human Rights Watch dates the new notes to early 1993 (search extract). The broadcasts of January 1992 show that is a
  year late.

## Unverified leads

| Lead | What it might give | Why not read |
| --- | --- | --- |
| IMF, "Further Review following Declaration of Ineligibility", August 1994, pp. 3–5, 7 | Rates for 1993–94, perhaps by note. Cited for Liberia's monetary system by Monetary Frameworks | `archivescatalog.imf.org` returns "Access Denied" to my client |
| The same title, February 1995, pp. 2–3 | Rates for late 1994 | Same |
| Carver, WRITENET, October 1994 | The wording, place and source of the 45 | Refworld's bot check |
| _World Currency Yearbook_, 27th ed. (1990–93), p. 106 | Year-end or monthly free-market rates to 1993 | [Internet Archive](https://archive.org/details/worldcurrencyyea00phil), borrowing only |
| Stephen Ellis, _The Mask of Anarchy_ (1999), first chapters | The three currencies in use; perhaps rates | [Internet Archive](https://archive.org/details/maskofanarchydes00elli), borrowing only |
| _West Africa: A Lonely Planet Travel Survival Kit_ (1995) | "well over eight Liberian dollars to one US dollar", undated | Borrowing only; search extract seen |

## Gaps

All three years remain open. The IMF papers are the best chance for 1994 and late 1993. For 1992 and the first half of
1993, a dated Monrovia quotation is needed on each side of October 1992.

## Searched without result

- **FBIS, 1992–94.** Internet Archive lists 171, 240 and 250 items for the three years. I searched all of them through its full-text
  index and ran a script over the text of 253 for passages on Liberian money. The index missed some passages because of
  misread words ("Libernan dollar"), so the items not scanned may hold more. Petrol "has risen by 5 Liberian dollars"
  (FBIS-AFR-93-129, July 1993) is a price without a rate.
- **UN.** Secretary-General's reports S/26200, S/26422, S/26868, S/1994/168, 463, 588, 760, 1006 and 1167, S/1995/158, 279 and 473,
  and the reports on assistance to Liberia A/47/528, A/48/392, A/49/466 and A/50/522. No exchange rate in the extracted text. A/47/528 is a
  scan whose text layer may have errors.
- **World Bank.** Documents search for Liberia, 1991–99: project completion reports only.
- **USAID.** Two documents in the AidData copy of its archive (PNACG605, PDACT466): no rate. Its disaster-relief situation
  reports found were from 1996 and later.
- **US State Department.** No commercial guide or trade report for Liberia before the late 1990s. The 1993 and 1994 human
  rights reports were found on Refworld but not opened.
- **Relief and rights reports.** Overseas Development Institute, Network Paper 22 (1997): exporters had dollars "refunded in
  Liberian at the 1 to 1 rate", no market rate. Human Rights Watch, June 1993 and November 1997: no rate.
- **Central Bank of Liberia**, Working Paper 01/2016: says the parallel rate left parity after 1982, with no figures.
- **Court cases.** _Bridgeway v. Citibank_ and _Younis Brothers v. CIGNA_ turn on payment in Liberian dollars. The opinions were
  refused to my client; the search results show no rate.
- **Newspapers.** General searches only. The New York Times, Los Angeles Times, AP, Independent and Guardian can't be searched with
  my tool. Google Books' search refused further requests, and I stopped.
- **Not reached.** World Food Programme evaluations, the IMF's later country reports and its history volume (all refused the client);
  National Bank of Liberia records; Economist Intelligence Unit reports (none found open).
