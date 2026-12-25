# R-096: report

## What the app has

The imperial rouble (`X-RUE`, to 1922) has yearly rates to 1917; 1918–1922 are excluded on purpose (Clio
Infra's 7.32 and 7.14 to the dollar for 1918–19 are not a rate anyone traded at; `curation.ts`). The Soviet
rouble (`X-SUB`) starts in 1924. A display-only link joins them at 5 × 10¹⁰ (7 March 1924). Russia has no price
index between 1910 and 1989.

## Sources read

All three were read from the page images; their text layers are unreliable for figures.

- **Yurovsky (1925)**, _Currency Problems and Policy of the Soviet Union_ (London, Leonard Parsons; archive.org
  `in.ernet.dli.2015.228655`; in the US public domain). The author headed the Currency Department of the People's
  Commissariat of Finance. Gives the redenominations ("the issue of new notes of the so-called 1922 pattern, 1
  rouble of which was made equal to 10,000 roubles of all previous issues"; the 1923 rouble "equal to a hundred
  roubles of the 1922 pattern, or to one million roubles of all previous issues", pp. 47–48), the decree's index
  of 60,000 for October 1921 (p. 71), the purchasing power of the gold ten-rouble coin in Moscow through 1922
  (pp. 82–83) and the chervonets's dollar and sterling rates for 1923–24 (p. 97).
- **Arnold (1937)**, _Banks, Credit, and Money in Soviet Russia_ (Columbia University Press; archive.org
  `in.ernet.dli.2015.190041`). His tables come from _Our Monetary Circulation_ (Yurovsky, ed., Commissariat of
  Finance, 1926), which was not found. Table 9 (p. 49): the retail price index and the sterling rate, 1914–17.
  Table 14 (p. 87): "Paper Tokens for Gold Ruble" in Moscow by half-year, 1918 to the first half of 1921. Table 15
  (p. 91): the Bureau of Labour Statistics' index, first of each month, January 1918 – January 1922. Tables 24 and
  25 (pp. 168–173): Gosplan's index in chervonets prices. Table 26 (pp. 182–183): the chervonets, the dollar,
  sterling and the gold rouble in paper roubles, official and free, December 1922 – March 1924, "In millions of
  treasury notes".
- **League of Nations (1926)**, _Memorandum on Currency and Central Banks 1913–1925_ (archive.org
  `memorandumoncurr0001leag`). Table VIII (pp. 199, 210): Gosplan's wholesale index in paper roubles, monthly
  July 1922 – December 1923, and in chervonets roubles for 1924. Table I (p. 111): New York's rate on the
  chervonets from October 1923.

230 figures are in [data/sources.csv](data/sources.csv), each with its source, page, date and unit.

## Checks between them

- The units agree. Table 26's "millions of treasury notes" are pre-1922 roubles: its chervonets on 8 March 1924,
  450,000 million, is 45,000 million to the gold rouble, near the reform's 50,000 million.
- Gosplan's paper index divided by its chervonets index gives 16.4 million paper roubles to the chervonets rouble
  on 1 January 1923 (15.79 million / 0.96, derived). Table 26 gives 17.5 million official and 16.7 million free.
- Yurovsky's gold coin in October 1922 (7 roubles 91 kopeks for ten) fits Gosplan's chervonets index of 1.23 on 1
  October (8.13, derived).
- Arnold's Table 15 for 1 July 1921 (80,700) matches Yurovsky's real and nominal money that day (2,346,139 million
  roubles / 29.1 million, 80,624, derived).

## Yearly rates (derived)

Paper roubles of the old (pre-1922) denomination per US dollar: the paper price of the gold rouble, times 1.9434
gold roubles to the dollar ("The then Par=1.943 Rubles per Dollar", Arnold, Table 23).

| Year | Per dollar   | How                                                                                     | Tier |
| ---- | ------------ | --------------------------------------------------------------------------------------- | ---- |
| 1918 | 27.2         | Table 14, mean of the halves (7.8, 20.2)                                                | C    |
| 1919 | 610          | Table 14 (105, 523)                                                                     | C    |
| 1920 | 5,554        | Table 14 (1,633, 4,083)                                                                 | C    |
| 1921 | 71,800       | First half 11,300; second half interpolated to 127,000 on 1 January 1922 (below)        | D    |
| 1922 | 6.71 million | Interpolated between 1 January (127,000), Gosplan's 1 August – 1 October and 1 December | D    |
| 1923 | 794 million  | Table 26's official dollar, first of each month, interpolated daily                     | C    |

- 1 January 1922: the Labour index (288,000) times the gold coin's purchasing power (4.41 pre-war roubles for ten,
  Yurovsky), 127,000 paper roubles to the gold rouble.
- 1 August – 1 October 1922: Gosplan's paper index over its chervonets index (2.37, 3.23 and 5.02 million).
- 1 December 1922 on: Table 26's official gold rouble.
- Interpolation is log-linear by day; February–July 1922 have no figure of their own.

The gold rate is a black-market rate under severe penalties. Arnold: "the depreciation of the paper ruble in terms
of gold was much smaller than in terms of all other commodities". In the first half of 1920 the gold rouble cost
1,633 paper roubles and prices stood at 6,983 times 1913. So a rouble of 1918–21 converted at these rates buys
about four times what its price index says. The price index gives the other choice, a purchasing-power rate
(handoff).

## Not done

- Ukraine (the karbovanets and hryvnia of 1917–20) and the White governments' notes: no source read.
- The kerenki: Yurovsky describes them (p. 23) as Treasury notes of 20 and 40 roubles at par with the other notes,
  so they need a note, not a currency.
- _Our Monetary Circulation_ (1926) and Katzenellenbaum (1925): not found online.

## The Russian Far East and Kolchak's Siberian notes (2026-12-17, Claude Code)

Pogrebetsky, _Денежное обращение и денежные знаки Дальнего Востока за период войны и революции (1914–1924)_
(Harbin, 1924), in Arnold's bibliography, is free on archive.org (`denezhnoeobraschenieidenezhnyeznakidaln24`,
public domain). Read from the page images; transcription in [data/pogrebetsky-yen.csv](data/pogrebetsky-yen.csv).

- **The credit rouble in Vladivostok, 1916–1918** (p. 22): roubles for one yen on the private market, by month:
  1.60–1.80 in 1916, 1.77 in January 1917 to 8.20 in December, then back to 3.45 in May 1918 and 5.07 in December.
  Printed yearly means 1.66, 3.47, 5.32.
- **The Omsk government's Siberian notes ("сибзнаки"), 1919–1920:** monthly means for one yen, April–December 1919,
  in Harbin (11.96 to 152.20) and Vladivostok (12.58 to 153.11) (p. 30); the nine-month means printed (61.40, 58.45)
  agree with the months. For 1920, Vladivostok's monthly means: February 106.75, March 159, April 352.4, May
  727.50, to 25 June 2,061 (p. 124), with minimum and maximum (p. 41). The Primorye reform of 5 June 1920 replaced
  them; the Soviet authorities annulled them in the west in the spring of 1920.
- **Use:** these would value a Siberian rouble (Kolchak's, late 1918 – June 1920) month by month through the yen,
  which has dollar rates for these years. Not integrated: a new currency is the user's decision (code, dates, and
  whether Harbin's or Vladivostok's series). No price index of its own, so like `X-HKJ` it would convert in its own
  months and years only, unless joined to Russia's. **Integrated 2026-12-17** as `X-RUS`, Vladivostok's means, as
  the user decided.
- **Harbin's 1920 means** (pp. 341 and 354), added to the transcription: 118.65 in January to 2,478.84 in June; from
  July the notes were "nullified", and the bourse's figures (3,453.84 in July to 10,000 from October) were nominal.
  `X-RUS` uses Vladivostok's, as decided; Harbin's add January.
- **The Primorye notes of June 1920** (the "new notes" of the reform of 5 June): fixed at 9.50 roubles to the yen
  (9.70 in July), but 19.12 in practice at the end of June, a mean of 36.70 in July (p. 124), near 90 by the end of
  July (p. 86), and 17–20, then 27–30 in Harbin in the days of the exchange (p. 354). Scattered figures, not a
  series: not enough for a currency yet.
- **Blagoveshchensk, 1920** (p. 222): the Chinese silver dollar (dayan) in Siberian notes, from official sources, which
  the author says understate it: 200 in January, 800 in March, 2,000 in April, 4,000 in May, 10,000 in June, 15,000 in
  July, 80,000 in August, 100,000 in September (the market gave over 150,000). The Amur notes ("kuksinki") fell with
  them.
- **Chita's and the Far Eastern Republic's notes:** read in full and added on 2026-12-25 ([quotations](data/far-east-roubles-1920-1921.csv)).
- **Still to read in it:** Harbin's 1920 table of the yen in the old notes
  (romanovskie, kerenki), and gold prices for 1916–1919 (chapter IV, Sakhalin).
