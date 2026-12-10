# R-005 lineage date precision audit

2026-12-07. Baseline revision `844ba8cc539a6d98a45b7eb233b34b36469329f7`. Built history
`history-eadc6b0213b9`, catalog `cldr-49.0.0-e1600b116f62` and monthly
`monthly-7ccb57fc3f1a`. The [evidence table](data/lineage-dates.csv) records all 12 shipped links,
sources, effective events, dated recommendations and unchanged ratios. Raw downloads and rendered pages
are local to `.cache/research/R-005/`. No image or PDF is part of the handoff.

## Findings

Three day values should change, two links should use month precision, and seven can retain their shipped
date. The proposals cover legal conversion, the start of exchange, or a catalog boundary for decimal
subunits. Adoption, publication, physical issue, legal tender withdrawal and reported IMF par value can
fall on different dates.

| Link          | Shipped    | Proposed   | Tier | Basis                                                                                                                             |
| ------------- | ---------- | ---------- | ---- | --------------------------------------------------------------------------------------------------------------------------------- |
| AON → AOR     | 1995-07-01 | 1995-07-01 | A    | The act takes effect on publication on 1 July. It changes the accounting unit and allows legacy notes to circulate temporarily.   |
| ALK → ALL     | 1965-08-01 | 1965-08-16 | B    | The Bank of Albania records national exchange and accounting in the new unit from 16 August.                                      |
| GQE → XAF     | 1985-01-02 | 1985-01-02 | A    | The contemporary BEAC notice puts demonetisation and exchange on 2 January.                                                       |
| BRB → BRC     | 1986-02-28 | 1986-02-28 | A    | Decree-law of 27 February comes into force on publication on 28 February.                                                         |
| X-SRP → X-RNP | 1956-04-03 | 1956-04    | B    | The monetary history attests April. The exact day of legal replacement or exchange is unresolved.                                 |
| X-GHD → GHC   | 1967-02-23 | 1967-02    | B    | Sources differ on the domestic date. The IMF par value’s date is explicit. Review February-month routing before applying.         |
| GHC → GHS     | 2007-07-01 | 2007-07-03 | B    | The Bank of Ghana's dedicated chapter records effective issue on 3 July. Its summary and the Bundesbank use 1 July.               |
| X-DZF → DZD   | 1964-04-01 | 1964-04-10 | A    | Promulgation and publication of Law 64-111 establish the dinar and convert prior obligations. Note exchange started the next day. |
| MLF → XOF     | 1984-06-01 | 1984-06-01 | A    | BCEAO's notice dates the old currency's demonetisation and the replacement to 1 June.                                             |
| X-BSP → BSD   | 1966-05-25 | 1966-05-25 | B    | Bundesbank metadata gives the day and conversion rate. It agrees with the Bahamian issuer's chronology.                           |
| ZRZ → ZRN     | 1993-10-22 | 1993-10-22 | B    | The implementing bank's contemporaneous report gives 22 October. Its successor's history gives 28 September.                      |
| MTP → MTL     | 1972       | 1972       | B    | Retain the model's decimalisation year. The 1983 legal English rename was a different event.                                      |

## Evidence and cross-checks

- **Angola.** Lei n.º 4/95, _Diário da República_, series I, no. 26, masthead and arts. 1, 3, 4 and 10
  (PDF pp. 1–2), was read from page images. Art. 10 says “A presente lei entra em vigor na data da sua
  publicação.” The issue is dated 1 July. The legislation redenominated balances from entry into force.
  The December date in art. 3 concerns continued use and exchange of old notes, subject to extensions.
  The existing currency article also gives 1 July. [Gazette facsimile](https://files.lex.ao/assembleia-nacional/1995/lei-n-o-4-95-de-01-de-julho/download/lei-n-o-4-95-de-01-de-julho_assembleia-nacional_lex-ao.pdf), [existing citation](https://en.wikipedia.org/wiki/Angolan_kwanza).

- **Albania.** The Bank of Albania's _Historia e Bankës Qendrore në Shqipëri_, p. 115, read from the
  page image, places currency exchange under “16 gusht - 15 tetor 1965” and starts accounting for prices,
  wages and other transactions in the new lek on 16 August. The Albanian Association of Banks quotes the
  same date and refers to decree 4028 of 14 July 1965. These accounts may both draw on the same law.
  Wikipedia gives the year only. [Bank of Albania, p. 115](https://www.bankofalbania.org/rc/doc/Historia_e_Bankes_Qendrore_ne_Shqiperi_2047_1_6451.pdf#page=115), [association's account](https://aab.al/en/kembimi-i-lekut-te-vjeter-me-ate-te-ri/), [existing citation](https://en.wikipedia.org/wiki/Albanian_lek#Second_lek).

- **Equatorial Guinea.** BEAC's notice reproduced in _Le Monde_ on 28 December 1984 gives 2 January 1985
  for ekwele demonetisation and 2–6 January for exchange at four bikwele per CFA franc. BEAC's anniversary
  brochure, printed p. 63 (PDF p. 61, image checked), dates entry to the zone to 1 January. For this link
  the contemporary operational notice is more specific. Wikipedia gives 1985 and the ratio in its
  succession box. [Contemporary BEAC notice](https://www.lemonde.fr/archives/article/1984/12/28/adhesion-de-la-guinee-equatoriale-a-la-banque-des-etats-de-l-afrique-centrale-et-a-la-zone-franc_3021633_1819218.html), [BEAC brochure](https://www.beac.int/wp-content/uploads/2016/11/billets-et-pieces-brochure-du-30eme-anniversaire.pdf#page=61), [existing citation](https://en.wikipedia.org/wiki/Equatorial_Guinean_ekwele).

- **Brazil.** Decreto-Lei n.º 2.283, arts. 1 and 44, sets the new currency and its publication-day
  commencement. The official transcription identifies the _Diário Oficial da União_ issue as 28 February 1986. Banco Central do Brasil gives the same start date. The existing article gives a year in the lead
  and 28 February in its succession box. [Presidency's legal text](https://www.planalto.gov.br/ccivil_03/decreto-lei/del2283.htm), [Banco Central do Brasil](https://www.bcb.gov.br/cedulasemoedas/moedasemitidas), [existing citation](https://en.wikipedia.org/wiki/Brazilian_cruzado).

- **Rhodesia and Nyasaland.** _Zimbabwe: Selected Issues_, IMF Country Report 20/82, “A Brief Monetary History
  of Zimbabwe,” paragraph 1, printed p. 2 of that chapter (PDF p. 93), gives replacement starting in April 1956. Krus and Schuler, _Currency Board Financial Statements_, printed p. 216 (PDF p. 217), date the bank's
  succession to 1 April. The Reinhart and Rogoff country histories list 1 April in their Malawi and Zambia
  rate chronologies. Those sources strengthen the month. The existing article's narrative has a 1955
  creation statement and 1956 issues, while 3 April appears as the date on notes in its banknote table.
  A note date alone does not settle the predecessor's conversion day. [IMF, PDF p. 93](https://www.imf.org/-/media/files/publications/cr/2020/english/1zweea2020001.pdf#page=93), [currency board history](https://sites.krieger.jhu.edu/iae/files/2017/04/Krus-Schuler_Currency_Board_Financial_Statements_2014.12.21.pdf#page=217), [exchange arrangement chronology](https://www.researchgate.net/publication/23984663_The_Modern_History_of_Exchange_Rate_Arrangements_The_Country_Histories_1946-2001), [existing citation](https://en.wikipedia.org/wiki/Rhodesia_and_Nyasaland_pound).

- **Ghana 1967.** The issuer's history dates the domestic introduction to 17 February and gives 1.20 old
  cedis per new cedi. The IMF's contemporaneous _Annual Report 1967_, p. 130 (PDF p. 147), gives 23 February
  specifically as the effective date of the IMF par value. The later IMF history and Bundesbank metadata
  (PDF p. 98, currency history row, image checked) also call the 23rd the introduction. Their retrospective
  descriptions may conflate par value and introduction, but the domestic Gazette could settle it. Wikipedia's
  23 February is in the succession box. Use February in the evidence and preserve the two dates in the
  note. [Bank of Ghana history](https://www.bog.gov.gh/bank-notes-coins/evolution-of-currency-in-ghana/), [IMF annual report](https://www.imf.org/external/pubs/ft/ar/archive/pdf/ar1967.pdf#page=147), [IMF retrospective history](https://www.elibrary.imf.org/abstract/book/9781451971477/ch023.xml), [Bundesbank, PDF p. 98](https://www.bundesbank.de/resource/blob/710190/bdb65d76a0d2f93425fdb54224dc87ef/472B63F073F071307366337C94F8C870/metadaten-en-data.pdf#page=98), [existing citation](<https://en.wikipedia.org/wiki/Ghanaian_cedi#Second_cedi_(GHC),_1967%E2%80%932007>).

- **Ghana 2007.** The issuer's dedicated chapter, _Annual Report and Accounts 2007_, p. 33 (PDF p. 35),
  visibly gives “The exercise took effect on July 3, 2007” and separately documents first circulation that
  day, at the stated conversion ratio. Its short summary on p. 7 (PDF p. 9, image checked) calls 1 July
  introduction, and Bundesbank metadata gives 1 July for conversion. For a domestic cash changeover, prefer
  the detail chapter and record both dates. The transition allowed old notes to circulate through December.
  The existing article gives different dates for the succession box and the first issue of notes. I did
  not obtain the notice gazetted on 23 March 2007 to establish any distinct legal commencement.
  [Bank of Ghana dedicated chapter](https://www.bog.gov.gh/wp-content/uploads/2019/07/AnnRep-2007.pdf#page=35), [Bank summary](https://www.bog.gov.gh/wp-content/uploads/2019/07/AnnRep-2007.pdf#page=9), [Bundesbank](https://www.bundesbank.de/resource/blob/710190/bdb65d76a0d2f93425fdb54224dc87ef/472B63F073F071307366337C94F8C870/metadaten-en-data.pdf#page=98), [existing citation](https://en.wikipedia.org/wiki/Ghanaian_cedi).

- **Algeria.** Laws 64-111 and 64-112 in _Journal officiel_ no. 30, p. 443 (PDF p. 7, image checked), were
  signed and published on 10 April. Art. 3 of Law 64-111 directly converts obligations predating publication
  at par. The implementing arrêté, p. 446 (PDF p. 10, image checked), starts ordinary exchange on 11 April
  and ends legal tender for specified old notes on 13 April. This supports 10 April for the statutory
  monetary-unit link. The cited _Algerian franc_ article only gives a year. The separate _Algerian dinar_
  article says 1 April, without accounting for the legal and cash sequence in the Gazette.
  [Laws 64-111 and 64-112](https://joradp.dz/FTP/Jo-Francais/1964/F1964030.pdf#page=7), [cash exchange order](https://joradp.dz/FTP/Jo-Francais/1964/F1964030.pdf#page=10), [existing citation](https://en.wikipedia.org/wiki/Algerian_franc), [dinar article](https://en.wikipedia.org/wiki/Algerian_dinar).

- **Mali.** BCEAO, _History of WAMU_, vol. II, p. 549, reproduces its notice in the framed panel. The page
  image confirms demonetisation and the new unit from 1 June 1984. Cash could be exchanged until 31 August.
  Wikipedia already gives the day in its exchange-rate section. The IMF's later country report agrees on
  the date Mali joined the union. [BCEAO notice](https://www.bceao.int/sites/default/files/inline-files/Vol.-II_History-of-WAMU.pdf#page=549), [IMF country report](https://www.elibrary.imf.org/view/journals/002/1994/011/article-A001-en.xml), [existing citation](https://en.wikipedia.org/wiki/Malian_franc#Exchange_rates).

- **Bahamas.** The Bundesbank's “Bahamas” metadata table, PDF p. 20, was image-checked. Seven local
  shillings per dollar is **derived** as 7 ÷ 20 = 0.35 old Bahamian pounds per dollar. The issuer's historical
  booklet dates release into circulation to 25 May, and a UN report (§268) gives the same conversion day
  and rate. Wikipedia's own prose dates the change to the year. [Bundesbank table](https://www.bundesbank.de/resource/blob/710190/bdb65d76a0d2f93425fdb54224dc87ef/472B63F073F071307366337C94F8C870/metadaten-en-data.pdf#page=20), [Bahamian exhibit](https://cdn.centralbankbahamas.com/download/056058200.pdf#page=22), [UN report §268](https://digitallibrary.un.org/record/848357), [existing citation](https://en.wikipedia.org/wiki/Bahamian_pound#History).

- **Zaïre.** The issuing bank's _Rapport annuel 1993_ dates the implemented reform and domestic parity
  in “Monnaie et Crédit,” PDF p. 18. The successor institution's online chronology gives 28 September.
  The IMF case study independently identifies the operational exchange as 22 October. The supporting
  report also says the new money was not accepted by the diamond trade in the two Kasaï provinces,
  separate from the national implementation date. The existing article places the change in 1993 and
  lists October in its succession table. The official PDF was read through the web text extraction
  only. [Annual report](https://www.bcc.cd/sites/default/files/publications/livre_rapport_annuel_bcc_1993.pdf#page=18), [successor bank's chronology](https://www.bcc.cd/la-banque/histoire/historique-de-la-banque-centrale), [IMF case study](https://www.elibrary.imf.org/view/journals/001/1997/050/article-A001-en.xml), [existing citation](<https://en.wikipedia.org/wiki/Zaire_(currency)#New_zaire_(1993%E2%80%931998)>).

- **Malta.** The Central Bank of Malta dates decimal coin issue to 16 May 1972 in its HTML currency
  history. Its fiftieth-anniversary history, pp. 130 and 135, says the Malta pound was retained at
  decimalisation and renamed later. Act XIII of 1983, §§4–5, specifies the English name and preserves
  the underlying monetary unit. The official legislation metadata dates publication to 15 July 1983.
  The existing article covers the decimal era from 1972 and dates the English name differently.
  ChronoFX's built validity fields place the MTP/MTL code boundary in 1968. Moving the link alone to 1983 would leave the built validity periods and the decimal-era boundary unexplained.
  Retain the current modeled year and correct the note. [Central Bank currency page](https://www.centralbankmalta.org/en/currency), [bank history](https://www.centralbankmalta.org/site/excel/publications/CBM-50-Anniversary-Publication.pdf#page=135), [Act XIII](https://parlament.mt/media/123817/act-13-of-1983-central-bank-of-malta-amendment-act.pdf), [publication metadata](https://legislation.mt/eli/act/1983/13/eng/pdf), [existing citation](https://en.wikipedia.org/wiki/Maltese_lira).

The source register in the CSV records the reuse review per link. Statutory texts are cited as governing
instruments. For the other public documents an open redistribution licence was not verified. The proposal
requires a source reference and a short quotation or factual notes, with no broader reuse assumed.

## Quantitative impact

The proposal adds zero FX or price observations. The 12 old-units-per-new-unit ratios are identical
before and after. The main effects are corrected dates, cited authority, and more precise explanations
across the audited links. Five link tiers could move from B to A on the strength of the
governing instrument or explicit notice (Angola, Equatorial Guinea, Brazil, Algeria and Mali). An A-rated step only raises a result if another step does not set
a lower tier.

The [date comparison script](data/compare-dates.mts) used unchanged built data and changed only the 12
link dates in memory. It tried 100 units across each link and 100 units of each endpoint against USD
at the same date, for the changeover year and its 12 months. Of 468 comparisons, two amounts differed
at the displayed test precision. All 12 annual fixed-ratio examples agreed. For example, 100 ALK → 10 ALL
and 100 X-DZF → 100 DZD in their changeover years had absolute and percentage differences of zero.

| February 1967 example |          Existing | Trial with date precision reduced |   Absolute change | Percentage change |
| --------------------- | ----------------: | --------------------------------: | ----------------: | ----------------: |
| 100 X-GHD → USD       | 96.8082325721 (B) |                 96.8078202132 (B) | −0.0004123589 USD |      −0.00042595% |
| 100 GHC → USD         | 116.169879087 (B) |                 116.169384256 (A) | −0.0004948310 USD |      −0.00042595% |

Percentages are derived as `100 × (trial / baseline − 1)`. The engine rounds exact days after the 15th
forward one month. Month-only dates are instead treated as that month's first day. The trial therefore
puts the Ghanaian changeover in February when _both_ asserted exact days fall after the 15th. The result
tier changed in one check because the route stopped including the B-rated lineage step. This is a
consequence of date handling, not evidence that the February market rate improved. Keep the existing
March month bucket for integration if the model can represent it alongside an uncertain historical day,
or review the February effect explicitly before applying the month-precision proposal. Albania's
effective 16 August moves its month bucket from August to September, changing the validity placement
of the old and new codes in August. The cases sampled showed equal amounts for Albania.

The test isolates dates and the committed snapshot. It does not establish the effect of re-building
producer-side history, changing source tiers, or routing any out-of-scope conversions. Annual values
for the sample and ratios are unchanged. Recheck representative month routes and the displayed legal
basis during integration.

## Access limits and follow-ups

- The Ghana Gazette index listed issue 13 dated 17 February and issues 14–16 dated 23 February 1967.
  Direct fetches of those issue pages returned HTTP 403 and browse could not open them. The catalog
  entries establish dates of issues only. A manual copy of any new-cedi notices in those issues, and
  of the notice gazetted 23 March 2007 under §41(4), would resolve the specific legal-date questions.
  [Gazette index](https://ghalii.org/gazettes/1967).
- The Angola, Albania, BEAC, Algeria, Mali and Bundesbank PDFs downloaded directly. The initial Ghana
  2007 download was truncated by a timeout and the second attempt completed. The original currency-board
  PDF, IMF archive direct download for 1967, Bahamas exhibit and Maltese Parliament PDF returned HTTP
  403 to the command-line client. The Zaïre PDF returned HTTP 404 on both direct host forms. The available
  web-rendered passages were opened or read from their indexed excerpts, as identified above. PDF
  screenshot requests for the IMF annual report, Bahamas booklet, Malta Act and Zaïre report returned
  a content-type error. The short excerpts from those documents are web-text checks. The primary
  scanned statute and other image-checked claims are marked individually above.
- Decree 4028 and the original Bank of Rhodesia and Nyasaland Act 1956 / operational notice would
  strengthen the Albanian legal attribution and the precise Rhodesia issue sequence, respectively.
  No full legal instrument was found at the ordinary public source routes checked for those links.
- A follow-up candidate surfaced while checking Brazil. The BCB summary gives 16 January 1989 for
  conversion to the cruzado novo, while ChronoFX ships 15 January for BRC → BRN. This adjacent link
  was outside the 12-link audit and needs its own governing instrument check.
  [BCB, _Sumário de Planos e Programas_, p. 16](https://www.bcb.gov.br/content/publicacoes/outras_pub_alfa/sumario_planos_programas-jul2019.pdf#page=16).
