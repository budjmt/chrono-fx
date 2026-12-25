# R-127: coins and banknotes of the currencies in use

2026-12-19, Claude Code. All 69 currencies now have a list in their details: 53 wholly from their Wikipedia infobox, 16 with one or both lists
read elsewhere. Built data compared: `static/data/core/details.json` at `4d4a6168`.

## Why they were missing

| Cause | Currencies |
| --- | --- |
| The builder never read `used_coins` and `used_banknotes`, the infobox's fields for money in use without saying how commonly. Most of the 69 have only these, among them BRL, KRW and (for its notes) THB. | 61 had at least one |
| The infobox is shared with older currencies, and the rule leaves a shared one out unless told whose it is. | ALL, CDF, EGP, ETB, GNF, GYD, KMF, LAK, OMR, PHP, PLN, QAR, RSD, SDG, SYP, THB, TTD, UYU |
| The amounts are in templates the builder dropped: `{{val}}`, `{{shilingi}}`, `{{KRW}}`, `{{Currency}}`. | BZD, CRC, JMD, KES, KRW, RSD, TZS, UGX |
| The infobox has nothing. | CHF |

A currency can have more than one cause.

## What changed in the builder

In `scripts/data/denominations.ts`, with unit tests:

- It reads the two fields, for currencies in use only. Such a group is `current`, a new value of `DenominationGroup.use`, so that the data doesn't claim
  "common" where the source doesn't. The page shows both without a heading.
- A shared infobox belongs to the currency in use whose ISO code it carries. The rule's purpose, not giving the złoty of 1919 today's coins, still holds.
- It reads those templates; a list broken over lines after a comma; a sign written once for several numbers ("c.10, 20, 50; Bs1, 2, 5");
  "1.000" as a thousand; and four more singulars (penny, sente, quetzal, piastre).
- An article link drops its section, which made a broken address.

Lists read elsewhere are in `scripts/data/sources/coins-and-notes.ts`. Each replaces the infobox's, and the page names its source and the day it was read.
Their quotes are checked by `pnpm data:citations`.

## The 122 lists there were

87 are unchanged. The other 35:

- 33 gained the half they lacked, from the same two fields: AED, AOA, AZN, BAM, BBD, BDT, BMD, BTN, CAD, CVE, CZK, FJD, GBP, GEL, GIP, HTG, HUF, IQD, JPY, KZT, LYD, MAD, MNT, MRU, MZN, NIO, NOK, RUB, SAR, SBD, SLE, TOP, ZAR. Of these FJD and RUB had also lost part of a list to a line break or a template.
- BSD showed only the $½ note, and now shows all eight, and its $1 and $2 coins.
- ZWL lost a broken link.

No item was removed from any of them.

## The 69

"Agrees" means the issuer's own page was read, live or in the Internet Archive, and has the same pieces. "Curated" lists are not the infobox's.

| Currency | Banknotes | Coins | From | Against the issuer |
| --- | --- | --- | --- | --- |
| AFN | Afs. 10, Afs. 20, Afs. 50, Afs. 100, Afs. 500, Afs. 1,000 | Af. 1, Afs. 2, Afs. 5 | infobox | No current list at Da Afghanistan Bank; its history pages fit |
| ALL | Common: 200 Lekë, 500 Lekë, 1,000 Lekë, 2,000 Lekë, 5,000 Lekë; Rare: 10,000 Lekë | Common: 5 Lekë, 10 Lekë, 20 Lekë, 50 Lekë, 100 Lekë; Rare: 1 Lek | infobox | Agrees. The bank does not call the 1 lek or 10,000 lekë rare: those words are Wikipedia’s |
| AWG | Afl. 10, Afl. 25, Afl. 50, Afl. 100, Afl. 200 | 5¢, 10¢, 25¢, 50¢, Afl. 1, Afl. 5; Withdrawn: Afl. 2½ | infobox; curated coins | Bank’s site behind a bot check. The 2½ florin is withdrawn, by the article’s text |
| BIF | 100 francs, 500 francs, 1,000 francs, 2,000 francs, 5,000 francs, 10,000 francs | 1 franc, 5 francs, 10 francs, 50 francs | infobox | Agrees (an old page) |
| BOB | Bs10, Bs20, Bs50, Bs100, Bs200 | c.10, c.20, c.50, Bs1, Bs2, Bs5 | infobox | Agrees |
| BRL | R$2, R$5, R$10, R$20, R$50, R$100, R$200 | 5 centavos, 10 centavos, 25 centavos, 50 centavos, R$1 | infobox | Agrees; the bank also still lists 1 centavo |
| BWP | 10 pula, 20 pula, 50 pula, 100 pula, 200 pula | 5 thebe, 10 thebe, 25 thebe, 50 thebe, 1 pula, 2 pula, 5 pula | infobox | Agrees |
| BZD | $2, $5, $10, $20, $50, $100 | 1 cent, 5 cents, 10 cents, 25 cents, 50 cents, $1 | infobox | Agrees |
| CDF | 50 francs, 100 francs, 200 francs, 500 francs, 1,000 francs, 5,000 francs, 10,000 francs, 20,000 francs | none | infobox; curated notes | The bank issues eight notes, 50 to 20,000 francs; the infobox added nine small ones. No coins exist |
| CHF | 10 francs, 20 francs, 50 francs, 100 francs, 200 francs, 1000 francs | Common: 5 centimes, 10 centimes, 20 centimes, 50 centimes, 1 franc, 2 francs, 5 francs; Withdrawn: 1 centime, 2 centimes | curated | The bank’s and the mint’s lists |
| CLP | 1,000 pesos, 2,000 pesos, 5,000 pesos, 10,000 pesos, 20,000 pesos | 10 pesos, 50 pesos, 100 pesos, 500 pesos | infobox | Agrees; $1 and $5 coins are legal tender but not issued since 2017 |
| CRC | ₡1000, ₡2000, ₡5000, ₡10,000, ₡20,000 | ₡10, ₡25, ₡50, ₡100, ₡500 | infobox | Agrees with the bank’s menu; another of its pages still lists ₡1 and ₡5 |
| CUP | $1, $3, $5, $10, $20, $50, $100, $200, $500, $1,000, $2,000, $5,000, $10,000, $20,000 | Common: 5¢, 20¢, $1, $3, $5; Rare: 1¢, 2¢ | infobox; curated coins | Notes agree. The infobox’s 10¢, 25¢ and 50¢ were the convertible peso’s |
| DJF | 1000 Fdj, 2000 Fdj, 5000 Fdj, 10,000 Fdj | 1 Fdj, 2 Fdj, 5 Fdj, 10 Fdj, 20 Fdj, 50 Fdj, 100 Fdj, 250 Fdj, 500 Fdj | infobox | The bank’s page shows the same four notes; the 40 francs is commemorative. Coins not checked |
| DKK | 50 kroner, 100 kroner, 200 kroner, 500 kroner | 50-øre, 1 krone, 2 kroner, 5 kroner, 10 kroner, 20 kroner | infobox | Agrees |
| EGP | Common: £1, £5, £10, £20, £50, £100, £200; Rare: 25 PT, 50 PT | 25 PT, 50 PT, £1 | infobox | Bank’s site refuses automated requests; the article’s text agrees |
| ERN | 1 nakfa, 5 nakfa, 10 nakfa, 20 nakfa, 50 nakfa, 100 nakfa | 1 cent, 5 cents, 10 cents, 25 cents, 50 cents, 100 cents | infobox | No issuer page found |
| ETB | 5 birr, 10 birr, 50 birr, 100 birr, 200 birr | 1 santim, 5 santim, 10 santim, 25 santim, 50 santim, 1 birr | infobox | Notes agree, except that the bank’s page (2023) also shows the old 1 birr note |
| FKP | £5, £10, £20, £50 | 1p, 2p, 5p, 10p, 20p, 50p, £1, £2 | infobox | Agrees |
| GMD | 5 dalasis, 10 dalasis, 20 dalasis, 25 dalasis, 50 dalasis, 100 dalasis, 200 dalasis | 25 bututs, 50 bututs, 1 dalasi; Disappeared from circulation: 1 butut, 5 bututs, 10 bututs | infobox; curated coins | The article’s text says 1, 5 and 10 bututs have disappeared. The 25 dalasi note is replaced by the 20 but legal tender, and stays |
| GNF | Common: 100 francs, 500 francs, 1,000 francs, 2,000 francs, 5,000 francs, 10,000 francs, 20,000 francs; Past: 25 francs, 50 francs | 1 franc, 5 francs, 10 francs, 25 francs, 50 francs | infobox; the bank's notice of November 2024, in Mediaguinee | The 25 and 50 franc notes of 1985 were not accepted after 30 June 2025. A 50,000 franc note comes into use on 4 January 2027 ([Guineenews](https://guineenews.org/2026/12/22/guinee-la-bcrg-anonnce-un-billet-commemoratif-de-50-000-gnf-pour-celebrer-lentree-en-production-de-simandou/), 2026-12-22): add it then |
| GTQ | 1 quetzal, 5 quetzales, 10 quetzales, 20 quetzales, 50 quetzales, 100 quetzales, 200 quetzales | 5 centavos, 10 centavos, 25 centavos, 50 centavos, 1 quetzal | infobox | Agrees, but the bank’s security page has the 1 quetzal note only as the commemorative of 2024 |
| GYD | $20, $50, $100, $500, $1000, $2000, $5000 | $1, $5, $10 | infobox | Bot check; the article’s text agrees |
| HNL | L1, L2, L5, L10, L20, L50, L100, L200, L500 | 5 centavos, 10 centavos, 20 centavos, 50 centavos | infobox | Page needs a browser; the article’s text agrees |
| ILS | ₪20, ₪50, ₪100, ₪200 | 10 agorot, ₪½, ₪1, ₪2, ₪5, ₪10 | infobox | Agrees |
| ISK | 500 krónur, 1,000 krónur, 2,000 krónur, 5,000 krónur, 10,000 krónur | 1 króna, 5 krónur, 10 krónur, 50 krónur, 100 krónur | curated | Agrees; plural corrected to the bank’s “krónur” |
| JMD | Common: $50, $100, $500, $1000, $2000, $5000 | Common: $1, $5, $10, $20 | infobox | Agrees |
| JOD | 1 dinar, 5 dinars, 10 dinars, 20 dinars, 50 dinars | 1 piastre/qirsh, 2½ piastres/qirsh, 5 piastres/qirsh, 10 piastres/qirsh, ¼ dinar, ½ dinar, 1 dinar | infobox; curated coins | The bank also has the 1 dinar and 2½ qirsh coins |
| KES | 50/=, 100/=, 200/=, 500/=, 1,000/= | 1/=, 5/=, 10/=, 20/=, 40/=; Rare: 50 cents; Withdrawn in 2010: 5, 10 and 25 cents, 2/= | infobox; curated coins | 2026-12-24: the bank's [Currency Services](https://web.archive.org/web/20251111084549/https://www.centralbank.go.ke/currency-services/) (archived 2025-11-11) lists the same notes, and coins from 50 cents to 40/=, and quotes the law making 50 cents legal tender up to 20/=. Its [Currency History](https://www.centralbank.go.ke/currency-history/), read in the user's browser, has the withdrawals. In 2009 it had [withdrawn none](https://web.archive.org/web/20110104180534/http://www.centralbank.go.ke/downloads/PublicNotices/circulationcoins.pdf). The article says traders refuse the 50 cents |
| KMF | 500 FC, 1,000 FC, 2,000 FC, 5,000 FC, 10,000 FC | Common: 25 FC, 50 FC, 100 FC, 250 FC; Rare: 1 FC, 2 FC, 5 FC, 10 FC | infobox | Notes agree; small coins not on the bank’s pages |
| KRW | ₩1,000, ₩5,000, ₩10,000, ₩50,000 | ₩1, ₩5, ₩10, ₩50, ₩100, ₩500 | infobox; curated notes | The 2,000 won is commemorative, by the bank |
| LAK | Common: 500₭, 1,000₭, 2,000₭, 5,000₭, 10,000₭, 20,000₭, 50,000₭, 100,000₭; Rare: 1₭, 5₭, 10₭, 20₭, 50₭, 100₭ | Rare: 10 att, 20 att, 50 att | infobox | Bank’s site unreachable; the article’s text agrees |
| LKR | 20 rupees, 50 rupees, 100 rupees, 500 rupees, 1000 rupees, 2000 rupees, 5000 rupees | 1 rupee, 2 rupees, 5 rupees, 10 rupees, 20 rupees | infobox | The bank’s pages disagree with each other on the Rs 2,000 note and the Rs 20 coin; see below |
| LSL | M10, M20, M50, M100, M200 | 1 sente, 2 lisente, 5 lisente, 10 lisente, 20 lisente, 50 lisente, L1, M2, M5 | infobox | Agrees |
| MUR | Rs. 25/-, Rs. 50/-, Rs. 100/-, Rs. 200/-, Rs. 500/-, Rs. 1,000/-, Rs. 2,000/- | 5c, 20c, 50c, Rs. 1/-, Rs. 5/-, Rs. 10/-, Rs. 20/- | infobox | Bank’s site unreachable; the article’s text agrees |
| NAD | N$10, N$20, N$50, N$100, N$200 | 10c, 50c, N$1, N$5; No longer minted, but still legal tender: 5c | curated | N$30 and N$60 are commemorative; the bank lists no 20c or N$10 coin; 5c no longer minted |
| NGN | ₦5, ₦10, ₦20, ₦50, ₦100, ₦200, ₦500, ₦1000 | 50 kobo, ₦1, ₦2 | infobox | Notes agree; coins disputed, see below |
| OMR | Common: 100 baisa, ½ rial, 1 rial, 5 rials, 10 rials, 20 rials, 50 rials | Common: 5 baisa, 10 baisa, 25 baisa, 50 baisa | infobox | Agrees |
| PAB | none | 1 centésimo, 5 centésimos, 1/10 balboa, ¼ balboa, ½ balboa, 1 balboa | infobox | No issuer page; the article’s text agrees. US notes are used |
| PGK | K2, K5, K10, K20, K50, K100 | 5t, 10t, 20t, 50t, K1; Past: 1t, 2t, K2 | infobox; for coins, the bank's governor in _The National_, 2012-11-23, and RNZ, 2007-04-23 | The 2 kina coin ceased to be legal tender on 30 June 2013, with the paper notes; the 1t and 2t in April 2007 |
| PHP | Common: ₱50, ₱100, ₱500, ₱1000; Rare: ₱20, ₱200 | Common: 25¢, ₱1, ₱5, ₱10, ₱20; Rare: 1¢, 5¢, 10¢ (no longer minted) | infobox | Agrees; “rare” is Wikipedia’s word |
| PLN | 10 zł, 20 zł, 50 zł, 100 zł, 200 zł, 500 zł | 1 gr, 2 gr, 5 gr, 10 gr, 20 gr, 50 gr, 1 zł, 2 zł, 5 zł | infobox | Agrees |
| PYG | ₲2,000, ₲5,000, ₲10,000, ₲20,000, ₲50,000, ₲100,000 | ₲50, ₲100, ₲500, ₲1,000 | infobox | Bot check; the article’s text agrees |
| QAR | Common: QR 1, QR 5, QR 10, QR 50, QR 100, QR 200, QR 500 | Common: 25 dirhams, 50 dirhams; Rare: 1 dirham, 5 dirhams, 10 dirhams | infobox | Notes agree, less the QR 22 of the 2022 World Cup. Coins not checked |
| RSD | Common: 10 din, 20 din, 50 din, 100 din, 200 din, 500 din, 1,000 din, 2,000 din; Rare: 5,000 din | Common: 1 din, 2 din, 5 din; Rare: 10 din, 20 din | infobox | Agrees; “rare” is Wikipedia’s word |
| RWF | 500 francs, 1000 francs, 2000 francs, 5000 francs | 1 franc, 5 francs, 10 francs, 20 francs, 50 francs, 100 francs | infobox | Agrees |
| SCR | R25, R50, R100, R500; Withdrawn: R10 | 1c, 5c, 10c, 25c, R1, R5, R10 | infobox; curated notes | The R10 note ended on 15 February 2018 |
| SDG | LS 100, LS 200, LS 500, LS 1,000, LS 2,000; Withdrawn on 30 July 2026: LS 1, LS 2, LS 5, LS 10, LS 20, LS 50 | 1 PT, 5 PT, 10 PT, 20 PT, 50 PT, LS 1 | infobox; curated notes | Notes of LS 1 to 50 were withdrawn on 30 July 2026. Coins not checked |
| SHP | £5, £10, £20 | 1 penny, 2 pence, 5 pence, 10 pence, 20 pence, 50 pence, £1, £2 | infobox | Notes agree; coins not checked |
| SOS | 5 shillings, 10 shillings, 20 shillings, 50 shillings, 100 shillings, 500 shillings, 1000 shillings | 5 cents, 10 cents, 50 cents, 1 shilling | infobox; curated notes | No current list. The article’s text has no 5,000 or 10,000. Most notes in use are unofficial copies |
| SRD | 1 dollar, 2½ dollar, 5 dollar, 10 dollar, 20 dollar, 50 dollar, 100 dollar, 200 dollar, 500 dollar | 1 cent, 5 cent, 10 cent, 25 cent, 100 cent, 250 cent | infobox | Agrees |
| SSP | SSP 1, SSP 5, SSP 10, SSP 25, SSP 50, SSP 100, SSP 500, SSP 1,000 | 10 piasters, 20 piasters, 50 piasters, SSP 2 | curated | The bank’s page (8 December 2026) has no SSP 20 note or SSP 1 coin |
| STN | 5 dobras, 10 dobras, 20 dobras, 50 dobras, 100 dobras, 200 dobras | 10 cêntimos, 20 cêntimos, 50 cêntimos, 1 dobra, 2 dobras | infobox | Agrees |
| SYP | LS 10, LS 25, LS 50, LS 100, LS 200, LS 500 | none | infobox | Agrees; no coins of the new pound yet |
| SZL | E10, E20, E50, E100, E200 | 5c, 10c, 20c, 50c, E1, E2, E5 | infobox; curated coins | The bank also has the 5 cents, and writes E1, not L1 |
| THB | ฿20, ฿50, ฿100, ฿500, ฿1000 | Common: 25 satang, 50 satang, ฿1, ฿2, ฿5, ฿10; Rare: 1 satang, 5 satang, 10 satang (internal use in banks; not in circulation) | infobox | Notes agree; the coins’ issuer, the Treasury Department, not read |
| TTD | $1, $5, $10, $20, $50, $100 | 5¢, 10¢, 25¢, 50¢ | infobox; curated coins | The bank’s page (March 2025) has no $1 coin |
| TZS | 500/=, 1,000/=, 2,000/=, 5,000/=, 10,000/= | 50/=, 100/=, 200/=, 500/= | infobox | Bank’s page is images only; the article’s text agrees |
| UAH | ₴20, ₴50, ₴100, ₴200, ₴500, ₴1,000, ₴2,000 | 50 kopiyka, ₴1, ₴2, ₴5, ₴10 | infobox | Agrees; the 10 kopiikas is legal tender but being withdrawn |
| UGX | 1,000/=, 2,000/=, 5,000/=, 10,000/=, 20,000/=, 50,000/= | Common: 100/=, 200/=, 500/=, 1,000/=; Rare: 50/= | infobox | Bank’s site needs a browser; the article’s text agrees |
| UYU | $20, $50, $100, $200, $500, $1000, $2000 | Common: $1, $2, $5, $10 | infobox | Agrees; the $50 coin is commemorative |
| VES | Bs. 5, Bs. 10, Bs. 20, Bs. 50, Bs. 100, Bs. 200, Bs. 500 | 25 céntimos, 50 céntimos, Bs. 1 | infobox | No list at the bank. The article says the coins were “worthless by June 2025”, not withdrawn |
| WST | $5, $10, $20, $50, $100 | 10 sene, 20 sene, 50 sene, $1, $2 | infobox | Agrees |
| XAF | 500 francs, 1,000 francs, 2,000 francs, 5,000 francs, 10,000 francs | 1 franc, 2 francs, 5 francs, 10 francs, 25 francs, 50 francs, 100 francs, 200 francs, 500 francs | infobox | Bank’s site unreachable; press of April 2025 gives the same nine coins |
| XCD | EC$5, EC$10, EC$20, EC$50, EC$100 | 5 cents, 10 cents, 25 cents, EC$1 | infobox; curated notes | Bank’s site refuses automated requests. The EC$2 is the commemorative of 2023, by the article’s text |
| XCG | 10Cg, 20Cg, 50Cg, 100Cg, 200Cg | 1c, 5c, 10c, 25c, 50c, 1Cg, 5Cg | infobox | Agrees |
| XOF | 500 francs, 1,000 francs, 2,000 francs, 5,000 francs, 10,000 francs | 1 franc, 5 francs, 10 francs, 25 francs, 50 francs, 100 francs, 200 francs, 250 francs, 500 francs | infobox | Notes agree; the bank’s coin page describes only 200 and 500 |
| XPF | F 500, F 1,000, F 5,000, F 10,000 | F 5, F 10, F 20, F 50, F 100, F 200 | infobox | Agrees |
| YER | YRls 50, YRls 100, YRls 200, YRls 250, YRls 500, YRls 1,000 | YRl 1, YRls 5, YRls 10, YRls 20 | infobox | No currency page at the bank; the article’s text agrees |

Quotes and addresses for the curated lists are in the code. Where the issuer could not be read, the list rests on Wikipedia, as the app's other lists do.

## Settled by the user, 2026-12-19

1. **Commemoratives have a heading of their own** in every list, old and new, so none is left out. The builder moves there those an infobox marks
   "(commemorative)". `COMMEMORATIVES` in `scripts/data/sources/coins-and-notes.ts` names, with a source, those it doesn't mark or that a curated list lacks:
   FJD, KHR, KRW, LKR, MYR, NAD and XCD.
2. **NGN's 1 and 10 kobo are listed, with a note.** The Central Bank of Nigeria contradicts itself. Its
   [legal tender page](https://www.cbn.gov.ng/currency/legaltender.html) says "five coin denominations (1k, 10k, 50k , ₦1 , and ₦2 )"; its
   [page on the 1991 issue](https://www.cbn.gov.ng/currency/Oldnotes/1991.html) has both as "Withdrawn : 2007". A Commons photograph of the 10 kobo of 1973 and 1991
   is in the gallery. No freely licensed picture of the 1 kobo was found; the search of Commons was cut short by its rate limit.
3. **LKR's Rs 20 coin and Rs 2,000 note are commemoratives made to be spent**, which explains why the bank's pages seemed to disagree. The coin marks the bank's
   70th anniversary: "issued into circulation", "Five million coins have been minted" (The Sunday Times, 7 March 2021). The note marks its 75th, in August 2025: "50
   Million Notes", which "will come into circulation only gradually as replacement to damaged notes" (Lakdiva). They are headed "Commemorative, but issued for
   circulation". The bank's own press release on the note refused the request (HTTP 403).

## A sample of the older lists against their issuers

21 were looked at: USD, EUR, GBP, JPY, CAD, AUD, NZD, CNY, INR, SEK, NOK, CZK, HUF, TRY, MXN, ZAR, SGD, GHS, BSD, KWD, MYR. None was changed.

- **Agree with the issuer:** JPY, SEK, NOK, CZK, ZAR, SGD and KWD; the notes of EUR and CAD; the coins of HUF.
- **Out of date or wrong:**
  - **MXN** lacks the $20 coin. The Bank of Mexico's [current designs](https://www.banxico.org.mx/billetes-y-monedas/disenos-actuales-circulacion-.html) have "20 pesos (C1)". The infobox also gives $10 as both common and rare.
  - **USD** has the penny as common. The Mint struck the last one for circulation on 12 November 2025; it is still legal tender. This is from a search summary: the Mint's site refused the request.
- **Different only in emphasis:** GHS has the GH₵1 and GH₵2 notes as rare, and the Bank of Ghana counts them in the current series. AUD has the withdrawn $1 and $2 notes, marked "no longer in production".
- **Not settled:** the issuer's page could not be read for NZD, CNY, INR, TRY, BSD and MYR. For GBP, the Bank of England doesn't give the Scottish and Northern Irish banks' £1 and £100 notes.

## Not found

- **Behind a bot check, refused or unreachable; not worked round:** the central banks of Aruba, Egypt, Guyana, Honduras, Laos, Mauritius, Papua New Guinea, Paraguay, Uganda, the Eastern Caribbean and Central
  Africa, and Qatar's. A person with a browser could settle most.
- **No page on current coins or notes found:** Afghanistan, Eritrea, Somalia, Venezuela, Yemen.
- **Ended currencies** are out of this task's scope. 151 have either field in their article, some of them another currency's: see [R-133](../../BACKLOG.md#r-133).
- **Sub-units:** the shared-infobox rule also leaves 16 currencies in use without a "Divided into" line: see [R-134](../../BACKLOG.md#r-134).
