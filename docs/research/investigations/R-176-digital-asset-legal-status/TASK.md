# R-176: Where digital assets were legal, restricted or banned, by year

| Field             | Value |
| ----------------- | ----- |
| ID                | [R-176](../../BACKLOG.md#r-176) |
| Priority          | P3 |
| Coordination      | See BACKLOG.md for status and owner. |
| Suited to         | Deep Research then Codex |
| Readiness         | Pilot ready |
| Dependencies      | None for the research. Showing the result needs the user's decision on scope (spec §2 and D8). |
| Baseline          | Local main `03c6580c`. Recheck at claim. |
| Origin            | User request of 2026-12-31: is there anything geographic to show for the digital assets that makes sense? |
| Authorized writes | Own investigation and workflow fields under [protocol §4](../../PROTOCOL.md#4-who-may-write-what). No production edits. |

## Question

In which countries, and between which dates, was each of the eight digital assets legal tender, legal, restricted or banned? Is that well enough dated to show on the app's map year by year?

## What the user requires

"We need to be very clear when visualizing what's a ban vs what's legal" (the user, 2026-12-31). This binds the research as well as the drawing. A row whose source doesn't settle the status isn't given the nearest one: it is "not known".

## The statuses

One for each country and period. _Banned_ was split in two on 2026-12-31, at the user's word; _Unclear_ was added the same day, for Bangladesh. The words are part of the finding, and are the ones the app would show.

| Status | Means | Needs |
| --- | --- | --- |
| Legal tender | A law makes it legal tender. | The law. Say whether people had to accept it. |
| Legal | A law or an authority's rule allows people to hold and deal in it, with or without a licence. | The law or rule. |
| No ban found | A source looked for a ban and found none, and no rule allowing it is known. | The source that looked. **Not the same as legal.** |
| Restricted | Something narrower is forbidden, and holding it isn't: paying with it, banks dealing in it, exchanges. | The rule, and what it forbids, in words. |
| Banned to use or trade | Using it or dealing in it is forbidden to everyone. Holding it isn't named. | The law or the authority's order. |
| Banned, even to hold | Owning it is forbidden too. | The law, with the word it uses for holding. |
| Unclear | The authorities contradicted each other, and no order settles it. | What each said, with its date. |
| Not known | No source for that place and year. | What was searched. |

**Three rules, from the audit of 2027-01-01.** A licensing law is _legal_ if it names who can give a licence, and _restricted_ while nobody can. A rule that allows dealing outranks a narrower ban, and the words say what is still barred. A ban on firms' services alone is _restricted_.

A warning by a central bank isn't a ban. Nor is "not legal tender", which is true of most money almost everywhere. Tax and money-laundering rules show that it is dealt in, but are not by themselves a law that allows it.

## How it must look

For the handoff's proposal. The map's present rules are W1–W10 in [the spec](../../../spec.md).

1. **Words first.** The status is named in the key, where a place is pointed at, and in the list beside the map. Colour is never the only sign (W7).
2. **Banned and legal can't be mistaken for each other:** opposite colours that also differ in lightness and in pattern. They must stay apart in greyscale and to a colour-blind reader, on light and dark.
3. **Not in the asset's own colour.** On the currency map, a coloured country means that the money was used there. A ban drawn so would say the reverse.
4. **No dots and no broad bands,** which already mean borders not known and several currencies (W2).
5. **Restricted has a look of its own,** and says what is forbidden. It isn't a paler ban or a paler legal.
6. **"No ban found" and "not known" don't look legal,** nor like each other.
7. **The title asks the question,** such as "Was Bitcoin allowed here in 2021?". The key says that a ban doesn't mean that nobody used it.
8. **A change within a year** shows the status on 1 July, as borders do, with the date of the change in words.

9. **Colour coding** (the user, 2026-12-31): one colour a status, the same for every asset. The blues are what is legal, the reds are bans, and amber is a restriction. The user, 2027-01-01: dark red for _banned, even to hold_, and regular red for _banned to use or trade_. The lines over each are a shade of the same red. The values are in the [sample](preview.html).
10. **A second layer, of coins taken by governments** (the user, 2026-12-31), with what was sold or returned. The user, the same day: not one circle a country, but a group of symbols in different colours. Shape and colour say what happened (taken, made state property, held, sold, sale or return ordered). No size: every symbol is alike and stands for a set number of coins, which is fixed for each asset and written above the map. A pale symbol is less than half that number. A star marks a regulator that names the coin. No symbol is a total or a present balance.

## Scope

- **In:** the law of a state, or of a territory with its own (Hong Kong). From 2009.
- **Out:** how widely it was used; mining bans, unless holding or paying was forbidden too; tax rates; one firm's or exchange's decision; a central bank's own digital money.
- **Which assets:** most rules name cryptocurrencies as a group. Record whom and what the text names. Legal tender is for the asset named only. Rules on stablecoins (USDC, USDT) are kept apart.
- **First part:** both Library of Congress surveys, and ten countries: El Salvador, the Central African Republic, China, Algeria, Bangladesh, Bolivia, Nigeria, India, Japan and Germany. Stop there and report whether each change of status can be dated.

## Leads

Only the first was opened, on 2026-12-31. The rest are from search results and are not verified.

- **Library of Congress, _Regulation of Cryptocurrency Around the World: November 2021 Update_** ([PDF](https://tile.loc.gov/storage-services/service/ll/llglrd/2021687419/2021687419.pdf), 67 pp.). It "identifies 9 jurisdictions with an absolute ban and 42 with an implicit ban" (p. 1), with sources for each. Its "implicit" ban, as of banks or exchanges, is mostly this task's _restricted_, not _banned_. Its "No" is _no ban found_.
- **The same library's survey of 2018:** 8 absolute and 15 implicit, as the update says. The web archive's copy was down on 2026-12-31.
- **El Salvador:** Decreto No. 57, _Ley Bitcoin_ (2021), and its reform of January 2025, after which accepting it is voluntary. Reports disagree on whether it is still legal tender. Read the decree.
- **Central African Republic:** legal tender by a law of April 2022, dropped by a vote in March 2023 ([Central Banking](https://www.centralbanking.com/central-banks/currency/digital-currencies/7956294/car-to-drop-crypto-as-legal-tender)). Find both laws. The second's exact date is from one report.
- **China:** the People's Bank's circular of 15 September 2021, and earlier notices.
- **Algeria:** Finance Law No. 17-11 of 27 December 2017, art. 117 (the survey prints "No. 11-17"; check).
- **Bolivia:** the central bank's resolution No. 144 of 15 December 2020, which replaced No. 044 of 6 May 2014. Check whether it still holds.
- **Since 2021:** the [Atlantic Council's tracker](https://www.atlanticcouncil.org/programs/geoeconomics-center/cryptoregulationtracker/), said to cover 75 countries. Its terms are not checked. Use it to find changes, not as a table to copy.

## Points to settle

- **Reuse:** the surveys are by the staff of a US government library. Check for a rights statement, and the laws' own terms by country.
- **Between two dated sources:** a status is carried forward only from a law known to be in force. Otherwise the years between are "not known".
- **Sensitive subjects:** whose law is shown for a contested place (Crimea, Taiwan, Kosovo, Western Sahara). List them for [sensitivities.md](../../../sensitivities.md). The user, 2027-01-01: show the administrator's rules, and assume that it enforces them there. A ban is stated, not judged.
- **Not legal advice:** the app would have to say so, and give the date its information ends.

## Deliverables

- `REPORT.md` and `HANDOFF.md`.
- `data/status.csv`: place, asset or group named, status, what is forbidden or allowed, from, to, source, article or page, quotation, translation, licence, tier, reason.
- `data/stablecoins.csv`, `data/named.csv` and `data/seizures.csv`: rules for one stablecoin, coins a regulator names, and coins taken, sold or returned.
- `data/areas.csv`: the disputed places, who administers each, and whose rule is shown.
- `data/coverage.csv`: for each place, the years with a status and those not known.

## Acceptance criteria

- [S1, S2, S4 and S5](../../BACKLOG.md#standard-acceptance-criteria) apply, and S3 to every status proposed.
- Every _banned_ and every _legal_ rests on the law or the authority's own text, quoted. On a survey or report alone, it says so and has a lower tier.
- No survey's "implicit ban" is recorded as _banned_, and no absence of a ban as _legal_.
- The handoff says, with counts, for which years and how many countries a map would be sound, and recommends a map, a list or neither.
- The handoff's proposal for the map meets the ten points above, with a sample seen in greyscale and in a colour-blind simulation.
