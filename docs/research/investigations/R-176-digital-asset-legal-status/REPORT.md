# R-176: Where digital assets were legal, restricted or banned (research report, 2026-12-31)

For ChronoFX, task R-176 from [BACKLOG.md](../../BACKLOG.md#r-176). First part: both Library of Congress surveys and ten countries.
Researched by: Claude Code (Claude Opus 5.6).

Conventions: tiers as the app's. **Derived** marks arithmetic of mine. The statuses are the six in the [brief](TASK.md#the-statuses).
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
| Bolivia | 2014-05-06 | Banned | Using them in the payment system, for everyone; holding isn't named | A |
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
- **Bangladesh, 2017–2022.** The central bank asked people to refrain, told the police in July 2021 that trading wasn't in itself a crime, and then said it was not allowed. The brief's rule gives _not known_.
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
- **Bangladesh:** whether anything has changed since September 2022.

## Gaps

- The years before each country's first rule. A source that looked for a ban then and found none would turn them into _no ban found_.
- Rules on stablecoins alone, which would separate USDC and USDT from the rest.
- None of the ten is a contested place. Those are for the next part.

## What the next part would take

The surveys of 2018 and 2021 name the places with a ban of either kind: 9 absolute and 42 implicit in 2021. Each needs its own order read, and any change since.
Start with the absolute bans, as those are the claims that must not be wrong. A place with no rule read stays _not known_.
