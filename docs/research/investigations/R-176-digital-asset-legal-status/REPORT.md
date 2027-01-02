# R-176: Where digital assets were legal, restricted or banned (research report, 2026-12-31)

For ChronoFX, task R-176 from [BACKLOG.md](../../BACKLOG.md#r-176). First part: both Library of Congress surveys and ten countries. The [second part](#second-part-2026-12-31) adds Bangladesh, the surveys' absolute bans, stablecoins and seizures. The [third](#third-part-2026-12-31) adds the implicit bans and four large places, and changes Bolivia. The [audit](#audit-2027-01-01) corrects all three. **A later part replaces an earlier one where they differ,** and the tables in `data/` hold only the corrected rows.
Researched by: Claude Code (Claude Opus 5.6).

Conventions: tiers as the app's. **Derived** marks arithmetic of mine. The first part uses six statuses; the [brief](TASK.md#the-statuses) now has eight.
Downloads are kept outside the repository. Quotations from text were checked against the downloaded files by a script.
The two Nigerian orders are scans, read from the page image. India's reply of 2026 was read in a browser.

## Headline findings

1. **Yes, the changes can be dated.** The ten countries give 17 changes of status, and each has a day. Two of the days are derived (below). Six changes rest on a copy or a report, not the official text: all three in the Central African Republic, and one each in China (2013), Bolivia (2020) and Germany.
2. **The years before a country's first rule can't be filled.** Of 180 country-years (ten countries, 2009–2026), 84 have a status on 1 July. Most of the other 96 come before the first rule found, and are _not known_.
3. **The surveys can't be copied in as they stand.** They are good for finding laws. Their two words for a ban, _absolute_ and _implicit_, mix things that the brief keeps apart.
4. **"Banned" covers two different things.** Algeria forbids even holding them, since 2025 with prison. China forbids all business in them and their use as money, but doesn't name holding as an offence. The words beside the colour must say which.
5. **El Salvador's law still calls Bitcoin legal tender** after the reform of 2025. Accepting it is now voluntary, and the state may not take or pay it.
6. **The rules in force name groups, not coins.** Today nine of the ten countries would look the same for all eight assets. Only El Salvador's law is for one. China's first notice, of 2013, was for Bitcoin alone.
7. **Recommendation:** go on to the other countries, taking the laws behind the surveys and not the surveys' labels.

## Main table

Every row, with its quotation, address, licence and tier, is in [status.csv](data/status.csv). The status on 1 July of each year is in [coverage.csv](data/coverage.csv).

| Country | From | Status | What is forbidden | Tier |
| --- | --- | --- | --- | --- |
| Algeria | 2018-01-01 (derived) | Banned | Buying, selling, using and **holding** | A |
| Bangladesh | 2017-12-24 | Not known | The sources disagree | C |
| | 2022-09-15 | Banned | Dealing, for every person and firm | A |
| Bolivia | 2014-05-06 | Banned (since corrected to Restricted) | Using them in the payment system, for everyone; holding isn't named | A |
| | 2020-12-15 | Restricted | Financial firms dealing in them; electronic payments for them | B |
| | 2024-06-25 | Legal | | A |
| Central African Republic | 2020-10-23 | Restricted | Offering services in them | B |
| | 2022-04-22 | Legal tender | (Accepting them was compulsory) | C |
| | 2023-04-06 | Legal | (Accepting them is voluntary) | C |
| China | 2013-12-03 | Restricted | Banks and payment firms; use as money | B |
| | 2017-09-04 | Restricted | The same, with token sales and exchanges | A |
| | 2021-09-15 | Banned | All business in them; use as money; holding isn't named | A |
| El Salvador | 2021-09-07 (derived) | Legal tender | (Accepting it was compulsory; Bitcoin only) | A |
| | 2025-04-30 (derived) | Legal tender | The state taking or paying it (accepting it is voluntary; Bitcoin only) | A |
| Germany | 2013-12-19 | Legal | Trading as a business without a licence | B |
| India | 2018-04-06 | Restricted | Banks and other regulated firms | A |
| | 2020-03-04 | No ban found | Known to November 2021, and again on 2026-02-05 | A, B |
| Japan | 2017-04-01 | Legal | Exchanging them as a business without registration | A |
| Nigeria | 2017-01-12 | Restricted | Banks and financial firms | A |
| | 2023-12-22 | Legal | Banks trading on their own account | A |

**Derived dates.** El Salvador's two decrees each take effect 90 days after they were published. The first was promulgated on 9 June 2021, giving 7 September. The second was
published on 30 January 2025, giving 30 April. Algeria's is the first day of the year its finance law is for. No status on 1 July depends on any of the three.

## Where the brief's words were hard to apply

- **Banned or restricted.** The brief says _banned_ when "holding, using or dealing in it is forbidden to everyone", and _restricted_ when "holding it isn't". China from 2021 and Bolivia from 2014 fit both.
  I have called them _banned_, as an ordinary person was left with no lawful way to use them or, in China, to trade through any firm. The column on what is forbidden says that holding isn't named.
  The choice is the user's. The other way is to split _banned_ in two: "banned, even to hold" and "banned to use or trade".
- **Legal with limits.** Nigeria's banks may not trade on their own account, but licensed firms may serve the public. I have called that _legal_, with the limit in words.
- **Bangladesh, 2017–2022.** Settled in the [second part](#bangladesh).
- **India.** The government says crypto-assets are "unregulated". That isn't a law allowing them, so it is _no ban found_, never _legal_.

## Problems found in the surveys

| Place | Survey | The source says |
| --- | --- | --- |
| Algeria | 2021 prints "Finance Law No. 11-17" | Loi n° 17-11 |
| Bolivia | 2018 absolute, 2021 implicit | Both are right: the rule was changed in December 2020 |
| China | 2018 implicit, 2021 absolute | Both are right: the rule was changed in September 2021 |
| Bangladesh | 2018 implicit, 2021 absolute | The notice cited is the same one, of 2017. The change is the survey's reading |
| Central African Republic | 2018 not covered; 2021 implicit | A regional regulator's notice about services, not a ban on people |
| Nigeria | 2018 not covered; 2021 prints "BSD/DIR/GEN/LAB/14/001" | BSD/DIR/PUB/LAB/014/001 |

## Reuse

The table holds facts, dates and one short quotation a row. Neither survey prints a rights statement, and the laws' own terms were not checked by country. Both need doing before anything ships.

## Unverified leads

- **Central African Republic:** an IMF paper is said, in search results, to call the amending law No. 23.005. The IMF's site refused a script, and its file was not at the address given. The gazette was not found.
  A regional ban on banks of May 2022 (COBAC) was not read.
- **El Salvador:** the first article 7, which made accepting it compulsory, was read only through the survey. The court's copy is the reformed text.
- **India:** Parliament's replies of 2024 and 2025 would fill the gap from December 2021. The site did not answer.
- **Germany:** BaFin's article of 19 December 2013 is gone from its address. The EU's regulation on crypto-assets was not read, nor its rules for stablecoins.
- **Nigeria:** the Investments and Securities Act 2025. Its text was not found, and law firms disagree on its date.
- **China:** the notice of 2013 on a government site.

## Gaps

- The years before each country's first rule. A source that looked for a ban then and found none would turn them into _no ban found_.
- None of the ten is a contested place. Those are for the next part.

## What the next part would take

The surveys of 2018 and 2021 name the places with a ban of either kind: 9 absolute and 42 implicit in 2021. Each needs its own order read, and any change since.
Start with the absolute bans, as those are the claims that must not be wrong. A place with no rule read stays _not known_.

# Second part, 2026-12-31

The user asked for five things: settle Bangladesh, make a ban on holding a level of its own, use colour coding, read the stablecoin rules, and add government seizures with what was sold or returned.

## Findings

1. **Bangladesh was unclear from 2014 to 2022, and has had a ban on dealing since 15 September 2022.**
2. **Of the nine "absolute bans" in the 2021 survey, one forbids even holding: Algeria.** Five are bans on using or trading, two are restrictions on banks or payments, and one isn't settled.
3. **Stablecoin rules separate USDC from USDT.** In the EU and Canada, USDC is legal and USDT is restricted.
4. **Seizures differ most from one asset to the next,** but only Bitcoin has more than four governments on record.
5. **No confirmed return of coins to victims was found.** ~~One was ordered (Bitfinex, 94,643 BTC).~~ **Wrong:** the court awarded Bitfinex $0, and two small returns are confirmed. See the [audit](#audit-2027-01-01).
6. **Recommendation:** two layers, the law and the coins taken, once the other countries have been read. The [sample](preview.html) shows both.

The tables now hold 24 changes of status in 17 places (the EU counted as one). A status is known for 132 of 306 place-years.

## Bangladesh

| Date | What was said |
| --- | --- |
| 2014-09-15 | Bangladesh Bank warns that trading would break the exchange and money-laundering laws, and asks people to refrain. The world's press called it a ban. |
| 2017-12-24 | A second notice asks people to refrain. |
| 2021-05-18 | The bank tells the police by letter that owning or trading them "does not appear to be a crime", though it could become one under three laws. The letter reached the press in July. |
| 2021-07-28 | The police say that it is illegal. |
| 2021-07-29 | The bank says in public that it allows neither holding nor trading. |
| 2022-09-15 | FE Circular No. 24, made under s. 20(3) of the Foreign Exchange Regulation Act 1947, tells everyone to refrain from dealing. A breach is punishable under s. 23(1). |
| 2026-10-29 | FEPD-2 Circular No. 09: "The restrictions remain in force". It is valid for one year. |

So the surveys of 2018 and 2021 read the same notice two ways because the authorities did too. The status is _unclear_ from 2014-09-15 to 2022-09-14, then _banned to use or trade_.
The circular of 2022 doesn't name holding. The notices of 2014, 2017 and 2021 were read in press reports; both circulars were read in full.

## The survey's nine absolute bans

| Place | Status here | From | Why |
| --- | --- | --- | --- |
| Algeria | Banned, even to hold | 2018-01-01 | The law names holding |
| Bangladesh | Banned to use or trade | 2022-09-15 | Above |
| China | Banned to use or trade | 2021-09-15 | All business in them; holding isn't named |
| Egypt | Banned to use or trade | 2020-09-16 (derived) | Forbidden without a licence. Commentators say that none has been given |
| Morocco | Banned to use or trade | 2017-11-20 | Transactions break the exchange rules |
| Nepal | Banned to use or trade (since corrected: even to hold, from 2024-04-12) | 2017-08-13 | Law firms say that holding is covered. The notices were not read (tier C) |
| Iraq | Restricted | 2022-03-30 | Cards and electronic wallets. The notice of November 2021 only warns |
| Qatar | Restricted | 2018-02-08 | An order to banks |
| Tunisia | Not known | | The notice was not read, and the summaries disagree |

## Stablecoins

[stablecoins.csv](data/stablecoins.csv). A rule for one coin comes before the country's rule for the group.

| Place | USDC | USDT |
| --- | --- | --- |
| European Union | Legal, 2024-07-01 | Restricted, 2024-06-30 |
| Canada | Legal, 2024-12-03 | Restricted, 2024-12-31 |
| Japan | Legal, 2025-03-04 | Not known |
| Thailand | Legal, 2025-03-16 | Legal, 2025-03-16 |
| Hong Kong | Restricted, 2025-08-01 | Restricted, 2025-08-01 |
| United Arab Emirates | Restricted, 2024-08-21 | Restricted, 2024-08-21 |

- **EU:** no text read names USDT. The link is **derived**: only an authorised issuer may offer such a token, and Tether isn't in the regulator's register. Keeping USDT isn't forbidden.
- **United States:** the GENIUS Act of 18 July 2025 was not yet in effect, so it gives no row.
- **Not opened:** Hong Kong's ordinance and the UAE's rulebook. Their rows rest on a register and a law firm.

## Coins taken by governments

[seizures.csv](data/seizures.csv): 47 rows, 33 of them from [R-173](../R-173-government-digital-assets/REPORT.md) and 14 new. El Salvador is left out, as it bought its coins.

| Asset | Governments | Sold, or ordered sold or returned |
| --- | --- | --- |
| BTC | 9 | Sold: US, Saxony, Finland, France, South Korea, Lithuania. ~~Return ordered: US~~ (wrong; see the audit) |
| ETH | 4 | Sold: Lithuania |
| USDT | 4 | Sold: Ukraine. Sale ordered: US |
| LTC | 2 | Sold: US (150 LTC) |
| XRP | 2 | None found |
| USDC | 2 | None found |
| SOL | 1 | None found |
| DOGE | 1 | None found |

- **The rows can't be added up.** The same coins can be seized, held and sold in different rows, and many cases are missing.
- **Most of the new sales rest on press reports** (tier C). "None found" is not "still held".
- **Iran-linked USDT (474,308,844):** a US court allowed the sale on 23 November 2026, and the issuer destroyed the frozen coins on 17 December. No payment is confirmed.
- **Lithuania's Bitcoin is a correction of mine** (tier D). LRT prints 36.85. The €6.4 million received fits about 337.
- **US, June 2025:** $225.3 million is a dollar value, taken as USDT at one dollar each. Most of it was USDT, by one report.

## Other ways to tell the assets apart

- **Coins a regulator names** ([named.csv](data/named.csv)) is in the sample's list. The US named six of the eight as "digital commodities" on 23 March 2026. Thailand lists BTC, ETH, XRP, USDC and USDT.
- **The first exchange-traded fund for each coin, by country,** would suit BTC, ETH, SOL and XRP. Not researched.

## Colours

The sample was looked at in light, dark, greyscale and a simulation of green-blind sight. Distances are OKLab × 100, **derived**.

- The closest pair in light is _no ban found_ and _legal_: 12.1 in normal sight and 10.2 for a red-blind reader. Neither is a ban.
- The general check for chart palettes fails an earlier draft of these colours on evenness of lightness. That is on purpose, as the darkest colour is the worst ban.
- Lines are added to both bans, _restricted_ and _unclear_, as greyscale alone doesn't separate _legal tender_ from a ban well.
- Small places (Qatar, El Salvador, Hong Kong) are hard to see at world size. The list names them.

## What remains

- **Countries in neither ban list.** The 42 implicit bans are in the [third part](#third-part-2026-12-31).
- **Not read:** Nepal's and Tunisia's notices, and Egypt's Arabic text.
- **Before anything ships:** terms of reuse, an independent audit, and the user's decision on scope (spec §2 and D8). See the [handoff](HANDOFF.md).
- **Contested places:** the EU's and Morocco's shapes are the app's own. Whose law is shown was settled [later](#disputed-places-2027-01-01).

# Third part, 2026-12-31

The survey's 42 implicit bans, with the United States, the United Kingdom and Russia. Three helpers (Claude Code subagents) read the sources. I reviewed every row, and read again the texts behind the bans they proposed in Burundi, Libya, DR Congo, Tanzania, Kuwait and Kazakhstan.
A script found each quotation in its saved source, apart from three read by eye in the first part.

## Findings

1. **Only one of the 42 implicit bans was a ban on everyone when the survey was made: Kazakhstan.** Nineteen were restrictions on banks, payments or firms. In eleven a source found no ban, three were already legal, one was unclear and seven aren't known.
2. **Two have become bans since:** Kuwait (2023) and DR Congo (2025). Kazakhstan's ended.
3. **Fourteen of the 42 are legal now.** Most changed between 2023 and 2026.
4. **Only Algeria forbids holding,** of all the places read. (Since corrected: Nepal does too.)
5. **"Legal" often still bars paying with them,** as in Indonesia, Turkey, Vietnam and Russia. The words beside the colour say so.
6. **A map is sound from 2018 on.** It would have a known status for 35 countries on 1 July 2018, 50 in 2021 and 79 in 2026. Before 2018 there are eight or fewer.

The table now has 99 rows for 55 places. Two of the places are currency unions and one is the EU, and the counts of countries above give each member the union's status.

## The 42 places

| Status in November 2021 | Places |
| --- | --- |
| Banned to use or trade | Kazakhstan |
| Restricted | Bolivia, Cameroon, Central African Republic, Chad, Ecuador, Gabon, Jordan, Kuwait, Lebanon, Macao, Maldives, Namibia, Nigeria, Pakistan, Palau, Republic of the Congo, Turkey, Vietnam, Zimbabwe |
| Unclear | Tanzania |
| No ban found | Benin, Burkina Faso, Côte d'Ivoire, DR Congo, Georgia, Lesotho, Mali, Niger, Senegal, Tajikistan, Togo |
| Legal | Bahrain, Indonesia, United Arab Emirates |
| Not known | Burundi, Guyana, Libya, Moldova, Oman, Saudi Arabia, Turkmenistan |

| Status on 31 December 2026 | Places |
| --- | --- |
| Banned to use or trade | DR Congo, Kuwait |
| Restricted | Benin, Burkina Faso, Cameroon, Central African Republic, Chad, Côte d'Ivoire, Ecuador, Gabon, Guyana, Lebanon, Macao, Maldives, Mali, Moldova, Palau, Republic of the Congo, Senegal |
| Unclear | Tanzania |
| No ban found | Lesotho, Niger, Togo |
| Legal | Bahrain, Bolivia, Georgia, Indonesia, Jordan, Kazakhstan, Namibia, Nigeria, Pakistan, Turkey, Turkmenistan, United Arab Emirates, Vietnam, Zimbabwe |
| Not known | Burundi, Libya, Oman, Saudi Arabia, Tajikistan |

The three large places: the United States is _legal_ from 2020-07-22 and the United Kingdom from 2023-10-08. Russia is _restricted_ from 2021-01-01 (no paying with it) and _legal_ from 2026-09-01.

## Decided on review

| Place | The helper's status | Here | Why |
| --- | --- | --- | --- |
| Burundi, 2019 | Banned | Not known | The press said so. The words quoted from the bank say only "not legal tender" |
| Libya, 2018 | Banned | Not known | A newspaper says everyone, the survey says banks |
| Tanzania, 2019 | Banned, then unclear | Unclear | The bank called dealing unlawful under older rules. The country later told a regional body that it neither bans nor allows it, and a court held that trading isn't illegal |
| DR Congo, 2025 | Banned (tier B) | Banned (tier C) | The law and the regional report on it were read only in a summary |
| Kuwait, 2023 | Banned (tier A) | Banned (tier B) | Worded for the whole country, but addressed to firms |
| Lebanon, 2013; Saudi Arabia, 2018 | Unclear | Not known | The texts leave a doubt, but no two authorities contradict each other |

**Bolivia is corrected.** The first part called its order of 2014 a ban. The order's title limits it to the national payment system. A bar on payment alone is _restricted_ everywhere else, so it is here too.

## Weakest rows

- **DR Congo from 2025** and **Nepal** are bans that rest on others' accounts of the text (tier C).
- **Restricted, for want of a licence:** in the two African unions, firms need a licence that nobody had been given. It could also be read as _legal_ with a licence.
- **Guyana from 2026** is derived: the bar on licences ran out, but the need for one did not.
- **Vietnam, Pakistan, Jordan, the UAE:** the start of _legal_ could move by weeks or months, by which law or licence is taken as the start. Each row says so.
- **Not open to a script, so not read:** among others, the State Bank of Pakistan, the Bank of Russia, the regional bank commission's decision for Central Africa, and the laws of Jordan and Turkmenistan.

## Rules due after 2026

Moldova's licensing law (17 March 2027), the US stablecoin law (expected 18 January 2027), Russia's rule that residents use licensed firms (1 July 2027), and the UK's full licensing (25 October 2027). The table would need another pass then.

# Audit, 2027-01-01

Five reviewers (Claude Code subagents) checked every row: three read the law, one the seizures and stablecoins, and one the contested places and wording. They were asked not to read this report; two saw the gatherers' notes.
I read the sources behind the main findings before changing anything. Of 38 new quotations, a script found 33 in the saved sources; I read the other five from page images.

## Errors found

| Where | It said | Now | Evidence |
| --- | --- | --- | --- |
| Nepal | Banned to use or trade | **Banned, even to hold,** from 2024-04-12 | Penal Code s. 262A, by a law firm and the central bank's intelligence unit |
| Bitfinex, 94,643 BTC | A court ordered their return | Removed | The court's order of 4 April 2025 "awards $0 in restitution to Bitfinex" |
| Pakistan | Legal from 2026-03-05 | From 2025-07-08 | The ordinance of 2025 |
| Senegal | From the vote, 2024-02-02 | From 2024-02-14, when signed | The official gazette |
| Iraq | From 2022-03-30, cards and wallets | From 2021-11-11, all banks and financial firms | The central bank's own summary |
| Tanzania | Unclear from 2019 | Banned to use or trade to 2024-12-12, then unclear | Two notices; the High Court's ruling |
| Qatar | Banks only | From 2019-12-26, all firms offering services | The press, on the FATF's report |
| Nigeria | Restricted to December 2023 | Legal from the end of May 2022 | The securities regulator's rules |
| Namibia, August 2022 | Restricted | Legal | The bank's paper lets shops accept them and providers in |
| West African union; Tajikistan; Oman | No ban found | Not known for most years | The 2021 survey marks an implicit ban, which my rows left out |
| Guyana | The bar on licences had run out | It was extended | Guyana Times |
| USDT in Japan | Not known | Restricted (derived) | The regulator's register |
| US, USDT and USDC | A dollar value; a wrong date | 225,364,961 USDT; 27 October 2023 | The complaints |

- **Added to the seizures:** nine rows, among them the 69,370 BTC seized in the US in 2020, a sale of 24,518 BTC in Australia, and **two confirmed returns to victims:** 27.66 BTC (US, 2019) and 4.8 BTC (South Korea, 2024).
- **Better sources:** China 2013, Egypt, Bolivia and Kazakhstan now rest on the authorities' own texts.
- **The sample map** left out Crimea and the Golan Heights, showed EU law in the north of Cyprus and Georgia's in Abkhazia and South Ossetia, and had notes that read as their opposite. Each entry is now a full sentence, and those places are drawn apart as _not known_.

## Rules now written down

1. **Licences.** A law that lets firms deal with a licence is _legal_ if it names who can give one. If nobody can yet, it is _restricted_.
2. **Both at once.** A rule that allows dealing outranks a narrower ban, such as one on banks or payments. The words say what is still barred.
3. **Services.** A ban on firms' services alone is _restricted_. _Banned to use or trade_ needs words that reach everyone's own dealing.

## Where I didn't follow the reviewers

- **Libya** stays _not known_. A reviewer leaned to a ban. The press and the US survey disagree on whom it binds, and the notice wasn't found.
- **Nepal, August 2022,** stays a ban on dealing. The notice names "taking ownership", which is acquiring, not keeping.
- **Jordan** stays _legal_ from September 2025, by rule 1. The words say that no licence could be applied for until early 2026.
- **The West African union and Oman** are _not known_, not _unclear_: no two authorities contradicted each other.

## Results after the audit

110 rows for 55 places, and 54 seizure rows. Counts of countries with a known status for Bitcoin on 1 July: 25 in 2018, 41 in 2021, 77 in 2026.

| Status on 31 December 2026 | Places |
| --- | --- |
| Banned, even to hold | Algeria, Nepal |
| Banned to use or trade | Bangladesh, China, DR Congo, Egypt, Kuwait, Morocco |
| Restricted | Benin, Burkina Faso, the Central African union, Côte d'Ivoire, Ecuador, Guyana, Iraq, Lebanon, Macao, Maldives, Mali, Moldova, Palau, Qatar, Senegal |
| Unclear | Tajikistan, Tanzania |
| No ban found | The West African union's other members |
| Legal | Bahrain, Bolivia, Central African Republic, European Union, Georgia, Germany, Indonesia, Japan, Jordan, Kazakhstan, Namibia, Nigeria, Pakistan, Russia, Turkey, Turkmenistan, UAE, UK, US, Vietnam, Zimbabwe |
| Legal tender | El Salvador |
| Not known | Burundi, Libya, Tunisia; and, for want of a source that late, India, Lesotho, Oman, Saudi Arabia |

Of the 42 implicit bans, two were bans on everyone in November 2021 (Kazakhstan and Tanzania), 19 were restrictions, three were legal, in three a source found no ban, and 15 aren't known.

## Still open

- **Not read:** Nepal's gazette, DR Congo's law, Kuwait's rulings, the FATF's report on Qatar, and Libya's and Tunisia's notices.
- **Leads for more seizures,** not checked: the reviewer lists the Qakbot case's BTC and USDT, Hydra, Colonial Pipeline, and five smaller US auctions.
- **Gaps that show on a map:** the US from December 2015 to July 2020, and the UK from December 2021 to October 2023.

# Disputed places, 2027-01-01

The user decided: show the rule enforced in a disputed place, and assume that whoever administers it enforces its rules there. That assumption is the user's, and no source was sought for each place. Who administers what is from the app's own map.

| Place | Administered by | Shown |
| --- | --- | --- |
| Crimea | Russia, since 2014 | Russia's rule |
| Donetsk and Luhansk, the parts held since 2014 | Russia | Russia's rule from 2023, when the app's map has the rouble alone; before that _not known_ |
| The rest of Donetsk and Luhansk, with Zaporizhzhia and Kherson | Russia and Ukraine, each a part | Both rules from 2022, with bands where they differ; Ukraine's before that (changed in the [fourth part](#fourth-part-2027-01-01)) |
| Golan Heights | Israel | Israel's rule |
| Western Sahara, west of the sand wall | Morocco | Morocco's ban |
| Western Sahara, east of the wall; the north of Cyprus; Abkhazia; South Ossetia | Themselves | _Not known:_ no rule of their own on holding or dealing was found |

Kashmir, the southern Kurils, the Halayib Triangle and the others already follow their administrator, as the country shapes do. Small islands do too. Taiwan and Kosovo have shapes of their own.

**Two places added to the table.** It now has 112 rows for 57 places. For Bitcoin, the countries with a known status on 1 July are 25 in 2018, 42 in 2021, 78 in 2026.

- **Israel:** _legal_ from 2018-10-01 (tier B). Firms need a licence. Two law firms and the survey of 2018 say so; the law was not read.
- **Transnistria:** _restricted_ from 2026-10-12 (tier C). Firms may not own digital currency and nobody may pay with it. The body that licenses exchanges had not been named. It rests on one press report, and the date is the signature's.

**Abkhazia** has banned mining since 2018, with gaps. That isn't a rule on holding or dealing, so it doesn't count here. A wider bill passed its first reading on 16 December 2024. No later vote was found.

# Fourth part, 2027-01-01

The large countries that were still blank, at the user's word. I read Canada, Brazil, Australia, South Korea and Ukraine; three helpers (Claude Code subagents) read 18 others, and I checked their rows. A script matched 49 of the 51 quotations to the saved sources. The other two, Kenya's and Sudan's circulars, are scans, and I read both pages.

The table now has **164 rows for 80 places**. For Bitcoin, the countries and territories with a known status on 1 July are 41 in 2018, 60 in 2021 and 101 in 2026 (they were 25, 42 and 78).

## Findings

| Country | Course | Tier at the end |
| --- | --- | --- |
| Angola | No ban found 2021; **restricted** from 2024-07-04 | B |
| Argentina | No ban found 2014–2021; restricted from 2022-05-05 (banks); **legal** from 2025-04-28 | A |
| Australia | No ban found 2018; **legal** from 2021-10-29 | A |
| Belarus | **Legal** from 2018-03-28; since 2024-09-20 only through High-Tech Park firms | B |
| Brazil | No ban found 2018–2021; **legal** from 2023-06-20 | A |
| Canada | No ban found 2017; **legal** from 2020-08-07 | A |
| Chile | No ban found 2018–2021; **legal** from 2024-02-03 | A |
| Colombia | **Restricted** from 2014-03-26 (supervised firms) | A |
| Ethiopia | Restricted June 2022; unclear from 2022-08-24; restricted from 2026-02-27; **banned to use or trade** from 2026-07-23 | B |
| Iran | **Restricted** from 2018-04-22 (banks), and from 2019-08-04 (payments) | B |
| Kenya | Restricted from 2015-12-18 (banks); **legal** from 2025-11-04 | A |
| Malaysia | No ban found 2014–2018; **legal** from 2019-01-15 | A |
| Mexico | **Restricted** from 2014-03-10 (regulated firms) | A |
| Mongolia | **Legal** from 2022-02-25 | A |
| New Zealand | **No ban found** 2017 to October 2026 | B |
| Peru | **No ban found** 2022 to October 2026 | B |
| Philippines | **Legal** from 2017-02-21 | B |
| South Africa | No ban found 2014; **legal** from 2022-10-19 | A |
| South Korea | Restricted from 2018-01-30; **legal** from 2021-03-25 | A |
| Sudan | **Banned to use or trade** from 2022-12-12 | B |
| Ukraine | Restricted from 2014-11-10 (payments, Bitcoin named); no ban found 2017–2021; **restricted** from 2022-04-21 (card purchases) | A |
| Uzbekistan | **Legal** from 2019-01-23; residents could only sell from 2019-12-20 to 2021-11-21 | A |
| Venezuela | No ban found 2017; legal from 2018-04-09; restricted from 2023-03-24; not known from 2024-06-28; **legal** from 2026-01-02 | B |

- **Ukraine's new law doesn't count yet.** No. 5085-IX, signed on 23 December 2026, applies from 1 July 2027. The law of 2022 (No. 2074-IX) never took effect. What binds people is the central bank's limit on paying by card, which stands in Resolution No. 18 as amended to 24 December 2026.
- **Iran caps stablecoins:** a person may buy 5,000 dollars' worth a year and hold 10,000 (September 2025). The central bank's deputy governor named Tether. Both coins have a row of their own in `stablecoins.csv`; USDC's is tier C, since no source names it.

## Decided on review

- **An authority's advice isn't a rule.** Canada's consumer agency told people that they could buy and sell, and Mexico's central bank writes that exchanges may go on. Neither is a law or rule, so Canada before August 2020 is _no ban found_, and Mexico stays _restricted_.
- **South Korea, 2018 to 2021, is _restricted_ and not _legal_.** Trading was allowed through named accounts only, and the regulator wrote that this was not meant to recognise the exchanges.
- **Iran stays _restricted_ to the end of 2026.** The central bank invited applications for licences on 30 December. A helper proposed _legal_ for the last two days; nobody is known to have a licence.
- **Sudan is tier B, not A.** The circular forbids dealing to "any natural or legal person". The copy is on the site of the company that built the central bank's own, and isn't on the bank's.
- **Kenya is _legal_ from the Act,** as Jordan is: it names who licenses, and firms at work had a year to comply. No licence was known by 17 November 2026.
- **Angola is _restricted_:** its law is one on money laundering, and no way to get a licence was found.

## The regions held in part by Russia and in part by Ukraine

Ukraine's rule was not known when the map was built, so bands there showed Russia's rule and _not known_. The map now shows both rules, each named, with bands only where the two differ. Before 2022 it shows Ukraine's. On 1 July of 2022 to 2026 both were _restricted_, for different reasons, so no bands are seen in those years.

## Weakest rows

- **Venezuela, 2023–2024:** one lawyer's word that the exchanges were ordered shut. The decree of 2019 was never repealed.
- **Ethiopia, 2022:** press reports only. The notice of July 2026 is known from a law firm and a newspaper, and may restate an older ban.
- **Iran, 2019:** the decision forbids use in _mobadelat_ inside the country. I take this as payments, because the same paragraph says that people use them at their own risk. If it means all dealing, this is a ban.
- **Philippines:** the start is the earliest day possible, derived.

## Still open

- **Gaps on the map:** Brazil from December 2021 to June 2023, Argentina to May 2022, Chile to February 2024, Ukraine to April 2022. Filled in the [fifth part](#fifth-part-2027-01-01).
- **Not read:** Belarus's Edict No. 367, Ethiopia's Proclamation 1359/2025 (a scan of 84 pages), the chapters of Sudan's Banking Act of 2026, and the Philippine circulars of 2025.
- **Sites that refused:** the parliament of Ukraine's law database, ASIC (read in the web archive), New Zealand's FMA, Belarus's legal portals, CriptoNoticias, and the central bank of Peru.
- **Still blank, by size:** Greenland, Mauritania, Mozambique, Zambia, Afghanistan, Myanmar, Somalia, South Sudan, Madagascar, Botswana, Norway, Yemen and Papua New Guinea. Libya and Saudi Arabia have rows, but no settled status for 2026.
- **A lead on seizures,** not checked: an Israeli order of 2026 on 187 addresses, reported as 1.5 billion dollars in Tether. That may be what passed through them.

# Fifth part, 2027-01-01

The blank years between rows, at the user's word. 13 rows were added and one replaced: **176 rows for 80 places**. A script matched all 13 quotations to the saved sources. For Bitcoin, the countries and territories with a known status on 1 July are now 45 in 2018, 61 in 2021 and 69 in 2023 (they were 41, 60 and 66). 2026 stays at 101.

| Country | Years filled | Status | Tier |
| --- | --- | --- | --- |
| Argentina | 2021-12-01 to 2022-05-04 | No ban found | B |
| Brazil | 2021-12-01 to 2023-06-19 | No ban found | B |
| Chile | 2021-12-01 to 2024-02-02 | No ban found | B |
| Georgia | 2022-04-06 to 2022-12-31 | Restricted (banks) | B |
| India | 2021-12-01 to 2026-02-04 | No ban found | B |
| Kazakhstan | 2018-02-14 to 2020-07-06 | Restricted (banks) | B |
| Malaysia | 2018-07-01 to 2019-01-14 | No ban found | B |
| Oman | 2020-10-06 to 2023-06-05 | No ban found | C |
| Turkey | 2014-02-01 to 2017-11-30 | No ban found | B |
| Turkey | 2017-12-01 to 2021-04-29 | Restricted (brokers) | B |
| Ukraine | 2021-12-01 to 2022-04-20 | No ban found | B |
| United Kingdom | 2021-12-01 to 2023-10-07 | No ban found | B |
| United States | 2015-12-03 to 2020-07-21 | No ban found | B |

- **_No ban found_ runs between two dated looks.** Each of these rows has a source from inside its years, and a known state of the law on both sides. None is called _legal_: nobody had been given a permission yet.
- **Kazakhstan's row of June 2018 is replaced.** The survey found no ban in law. But the National Bank had barred banks in February 2018, and a bar on firms' services is _restricted_ here, as it was for India.
- **Turkey is _restricted_ from December 2017,** for the same reason: the Capital Markets Board told brokers to offer no dealings in virtual currencies. Its letter was read in a law book's quotation. The day is derived.
- **Georgia's bar on banks** is probably the "implicit ban" that the survey of 2021 marks without naming a rule. Its start isn't known, so December 2021 to April 2022 stays blank.
- **Oman is the weakest.** The survey of 2021 says that banks were barred, citing a release that wasn't found. If so, it was _restricted_.

**Still blank:** El Salvador from July 2018 to September 2021. Nothing read says what the law was between the survey of 2018 and the Bitcoin Law. **Sites that refused:** the UK Parliament's, Freeman Law, the Council of Europe's file store, Borsatek and Business Standard. The Indian Parliament's library didn't answer.

# The seizures' symbols, 2027-01-01

The user asked for symbols with more character that stay legible when they overlap, and for height in place of paleness. Each kind is now an upright shape with its own outline at the top and left: a padlock, a courthouse, a pile of coins, an auction paddle (a price tag at first, which looked too like the padlock), an arrow turning back and a flag. A whole one still stands for a set number of coins. A shorter one is a part of that, to the nearest quarter. The four heights aren't in proportion, since a quarter would be too low to recognise, so the key shows them. All are drawn smaller on a phone.
