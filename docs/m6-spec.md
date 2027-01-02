# M6 spec: high-inflation detail and sub-units

Status: **built** (2026-12-03), days included. Covers F10, F11, §6.4, D4 and D5 of the
[spec](spec.md). Where the build departed from the plan, this says what was built; section 11
lists the departures and what is still open.

## 1. Summary

M6 is two unrelated features. They share no code and can ship in either order.

- **High inflation (F11).** Inside a period of high inflation, a year is too coarse: the German price
  cost of living rose about 1.1 billion-fold between January and December 1923. Let people pin a **month** there,
  tell them when their year falls in such a period, and offer the last stable year before it.
- **Sub-units (F10).** Let people enter and read £2 7s 6d instead of £2.375.

| Phase | What ships                                                       | Size         | Depends on |
| ----- | ---------------------------------------------------------------- | ------------ | ---------- |
| 6.0   | German prices before 1924, Bosnia, Guinea-Bissau: **done**       | S            | –          |
| 6.1   | Episodes, stable-year prompt, month pins, monthly data: **done** | L            | –          |
| 6.2   | Weimar 1920–23 and Hungary 1945–46 by month: **done**            | M            | 6.0, 6.1   |
| 6.3   | Yugoslavia 1992–93 and Zimbabwe 2008: **done**                   | L (research) | 6.1        |
| 6.4   | Sub-units and the amount style setting: **done**                 | M            | –          |
| 6.5   | Days: Germany 1922–23 and Hungary 1945–46: **done**              | S each       | 6.2, 6.3   |

M6 is done after 6.1, 6.2 and 6.4, which meet the spec's exit criteria. 6.3 ships one economy at a
time, whenever its data is ready.

### Decisions

Settled with the user on 2026-12-03.

1. **Months inside episodes, and days only where they illustrate something.** The month control appears
   only for years in an episode. Days (6.5) are for single episodes: Germany from July 1922 to
   November 1923 and Hungary from March 1945 to July 1946, where the dollar was quoted daily.
2. **One monthly file**, loaded when needed, instead of D5's pack per episode. Measured: 15 economies'
   monthly prices and rates for 1970–2002 are 27 KB gzipped. Split it if it passes 150 KB. This removes
   the dependency on M4's packs (U8).
3. **Annual and monthly data work together.** Each calculation uses whichever exists (4.3), so a year pin
   can be answered from months. The app is unreleased, so old links don't matter and the URL format is
   free to change.
4. **Sub-units are shown by default**, with one setting for how amounts are written (6):
   currency-specific or standard.

## 2. Out of scope

- Times of day (Hungary's price level changed by the hour in July 1946).
- Months outside episodes. The annual figures are fine there, and offering months would imply a
  precision that the other side of the conversion lacks.
- Episodes whose currency or annual prices aren't in the catalog yet. This drops several from §6.4's
  list: Austria, Hungary and Poland 1921–24, Greece 1941–44, China 1947–49. Their annual price series
  start in 1937, 1924, 1945, 1944 and 1962, so a month would have nothing to connect to. They move to
  M5, which adds older currencies. Their monthly data is easy to find then: Sargent (1982) prints
  Austria, Hungary and Poland. **Austria 1921–24 added 2026-12-10 (R-029), the others 2026-12-24.**
- Livres, sols and deniers, guilders and stuivers: M5, with the currencies that used them.

## 3. Data

### 3.1 What exists

Tested against every economy with a year rated D since 1940 (48 economies). "Complete" means all twelve
months of every such year, for both prices and exchange rates.

| Group                         | Economies                                                                             | Source                                                                                                                       |
| ----------------------------- | ------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------- |
| Complete in BIS (8)           | Argentina, Bulgaria, Brazil, Chile, Israel, Mexico, Peru, Turkey                      | BIS `WS_LONG_CPI` and `WS_XRU`, monthly                                                                                      |
| Partly in BIS (9)             | Croatia, Japan, Latvia, Lithuania, North Macedonia, Poland, Romania, Serbia, Slovenia | Same, plus a second source for the missing years                                                                             |
| No monthly prices in BIS (31) | Bolivia, Nicaragua, Angola, DR Congo, Russia, Ukraine, Georgia, Zambia…               | The IMF's monthly CPI and exchange rates, from its API (`api.imf.org`), which takes scripted requests. It fills most of them |

The annual pipeline already uses both BIS datasets; the monthly ones are the same URLs with `M` for `A`.
BIS states exchange rates in the currency's latest unit, so they need the same unit handling
(`planUnits`) as the annual ones.

Hand-transcribed, for 6.2 and 6.3:

| Episode             | Prices                                                                                                                                                                                                                                                        | Exchange rate                                                                                                                                                                                                                                               | Open problem                                                                                                                                                                                                                                                                                                                                                                                              |
| ------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Germany 1920–24     | Cost of living, 1913/14 = 1, every month from February 1920 to December 1923: Statistisches Reichsamt (1925), p. 33. Wholesale prices, every month 1914–23: pp. 16–17                                                                                         | Dollar in Berlin, monthly averages 1914–23, p. 6; every trading day 1920–23, pp. 7–10                                                                                                                                                                       | 1924's months for the join. The old index is in _Wirtschaft und Statistik_ 1924 (no. 24, p. 770: 116, 114, 116, 122, 122.5 for July to November), but it was reformed in 1925 with a wider basket, so it doesn't mix with the 130.8 the annual series uses                                                                                                                                                |
| Confederacy 1861–65 | Lerner's commodity prices, eastern Confederacy, January–March 1861 = 100, every month to January 1865: Burdekin and Weidenmier (2002), data appendix                                                                                                          | Gold in Confederate notes, monthly February 1861 – March 1865: Schwab (1901), p. 167; over gold in greenbacks, Mitchell (1908), Table 2                                                                                                                     | Lerner's February–April 1865 (HSUS Eh128); April 1865's rate (R-092)                                                                                                                                                                                                                                                                                                                                      |
| Russia 1918–24      | Labour Statistics index, 1913 = 1, the first of every month from January 1918 to March 1924: Arnold (1937), Tables 15, 19 and 27                                                                                                                              | Official dollar and chervonets, the first of each month from December 1922: Arnold, Table 26. 1922 from points in gold (Yurovsky; Gosplan)                                                                                                                  | Monthly rates for 1918–21: only half-years (Arnold, Table 14). An index for 1911–12 to join 1910 (R-098)                                                                                                                                                                                                                                                                                                  |
| Hungary 1945–46     | Cost of living, August 1939 = 1, every month end from July 1945 to July 1946: the National Bank's table in Botos (2016), table 6, p. 180                                                                                                                      | Private dollar rate, every day from 1 March 1945 to 31 July 1946, from the National Bank's archive: Danyi (2022b). Official rate from October 1945, month ends: Botos, same table                                                                           | None blocking. July's index is from the 24th or so, when the currency was losing value daily, so it doesn't match the dollar rate of the 31st. The two tables agree at month ends within a few percent, up to about 20% at the peak, except September 1945 (6,207 against 3,800; Varga has 5,400)                                                                                                         |
| Yugoslavia 1990–93  | Retail prices, every month January 1990 to December 1996: Bukvić and Ilić (1996), reprinted in Panić (2023), tables 5 and 7                                                                                                                                   | Black-market mark, month ends, December 1990 to January 1994: read from Nielsen (2004), figure 1. Days, July 1993 to January 1994: _Borba_. Official: National Bank lists by date (kursna-lista.com)                                                        | Annual: done for 1990–91 (3.2). An official 1990 average on 1989, to replace our estimate of the join                                                                                                                                                                                                                                                                                                     |
| Zimbabwe 2006–09    | March 2007 to July 2008, official monthly and yearly rates: Hanke and Kwok (2009), table 1. The yearly rates also give the levels of January 2007 and of March 2006 to February 2007. August to 14 November 2008 are the authors' estimates from share prices | BIS to 2023, but June 2008 (1.1 × 10¹⁰) and December 2008 (4.9 × 10⁶) are in different units                                                                                                                                                                | Three redenominations; official rates were nominal. The estimates don't agree with each other: chaining their monthly rates gives 0.5 to 1.3 times the printed yearly rate for August to October, and 7,000 times for 14 November (its monthly rate overlaps October's). Use the yearly column, rated D. Nothing found for November 2008 to January 2009's join. Annual: done to 2007 and from 2019 (3.2) |
| Venezuela 2016–     | Official CPI from December 2007, published late for 2016–19. World Bank annual: 2008–16 only                                                                                                                                                                  | BIS monthly, none from August 2018 to May 2019. The label says VEF throughout, but values from June 2019 are in the 2018 bolívar and from October 2021 in the 2021 one. Parallel rates: DolarToday, month by month 2012–2021, in Wikipedia's table (ranges) | Annual: done (3.2). The months: official and parallel rates differ widely until 2019                                                                                                                                                                                                                                                                                                                      |
| Croatia 1990–94     | Retail prices, every month 1990 to 1994 (previous month = 100): Anušić and others (1995), p. 165, reprinted in _Mednarodno inovativno poslovanje_ 14(2), 2022, table 2                                                                                        | Not looked for yet                                                                                                                                                                                                                                          | Found 2026-12-03, not checked against the annual series                                                                                                                                                                                                                                                                                                                                                   |
| Haiti 1868–69       | None found. Rates only: letters from Port-au-Prince in two Dutch papers and the _New York Herald_, 21 of the 24 months (R-136, §25)                                                                                                                           |
| Bosnia 1992–94      | Annual: done (3.2). Months from December 1993 to June 1996, the Federation and Republika Srpska apart: IMF report 96/104, table 15                                                                                                                            | Pegs to the Deutsche Mark by date, April 1993 to July 1994: Liganda                                                                                                                                                                                         | No months before December 1993. 1993 has no yearly rate: until April the dinar followed the Yugoslav one                                                                                                                                                                                                                                                                                                  |

The Yugoslav table is from a student thesis, so it was checked. Its yearly averages rise 2.18-fold in
1991, 95.4-fold in 1992 and 1.145 × 10¹²-fold in 1993. Bogetić and others have 2.17, 95.4 and
1.145 × 10¹². Its 1990 rise (221.5 on December 1989 = 100) is the Federal Bureau of Statistics' own
(Žižmond 1991, table 2).

Serbia shows how far sources can differ inside an episode. For January 1994 BIS implies prices rose
2.4 million-fold and Bogetić and others 3.1 million-fold. Over January and February together they agree
within 4%. A single month near a changeover is rated D whatever its source.

### 3.2 Fix first (phase 6.0)

**Venezuela, Zimbabwe and Yugoslavia 1990–91: opened 2026-12-03**, as yearly figures.

- **Venezuela.** The code VES covers two units a million apart, so the catalog has `X-VEL`
  (2018–2021), and VES starts in 2021. Prices: World Bank to 2016, then the IMF's _World Economic Outlook_.
  The official average can't be used for 2012–2019 (nominal, or only part of the year) or 2021 (two units
  in one average). The World Bank's alternative conversion factor (PA.NUS.ATLS) replaces it, rated C or D.
  It isn't the parallel rate: for 2017 it is 3,003, where the parallel market asked 5,000 to 111,000. From
  2019 the two are close (13,774 against about 15,000).
- **Zimbabwe.** `X-ZWN` (2006–2008) and `X-ZWF` are new, because ZWN was never used and ZWL was used
  twice. Prices for 1980–2007 are Clio Infra's rates. Its 2007 figure (+24,411%) fits the official monthly
  rates in Hanke and Kwok. From 2009 to 2018 prices were in US dollars; section 11 says how the two are
  joined. The official average for 2024 mixes ZWL and ZWG, so the World Bank's factor replaces it too.
- **Yugoslavia 1990–91.** Prices are yearly averages of the monthly index. The join to 1989 is our estimate.
  The OECD's 1990 survey (table 18) gives monthly and yearly changes that fix January to April, November
  and December 1989. If the monthly rate never fell between April and December, the 1989 average is
  0.252 to 0.266 of December's, so 1990 is 6.87 to 7.26 times 1989 (7.06 used, D). Rates: 7 dinars per mark
  in 1990; 9, then 13 from 21 April 1991.

**German prices before 1924: done 2026-12-03.** The app had prices up 50-fold by 1921. The official index
says 13-fold. Clio Infra's German rates can't be used: they have prices up 98% in 1917, where the
official series gives about 27%, and changing by −200% in 1924. How they were made isn't known. Replaced
by official figures (1913 = 100):

| Years     | Source                                                                      | Rating             |
| --------- | --------------------------------------------------------------------------- | ------------------ |
| 1873–80   | Bundesbank purchasing power table (Nuremberg prices)                        | C                  |
| 1881–1913 | Federal Statistical Office (1972), p. 250: food only                        | C                  |
| 1914–19   | Bundesbank table, marked "major uncertainty", rounded to one decimal        | C                  |
| 1920–22   | Statistisches Reichsamt (1925), p. 5: 1,044, 1,337 and 15,036               | B; D in 1920, 1922 |
| 1924      | Federal Statistical Office (1972), p. 250: 130.8 on 1913/14, in reichsmarks | joins to BIS       |

The last row is an official comparison across the hyperinflation, so the 1924 break is gone and a gold
mark now reaches today's money. The result is within 4% of the Bundesbank's. The mark's dollar rates for
1914–22 now come from the 1925 report too. Clio averages cents per mark, which gave 407 marks per dollar
in 1922, where the average price of a dollar was 1,886.

1923 still has no annual value, and the app no longer interpolates one: a gap across which prices moved
more than tenfold is left empty.

**Bosnia from 1992: done 2026-12-03.** The 1994 dinar was fixed at 100 to the Deutsche Mark from 15 July
1994 (Liganda), and exchanged for the convertible mark at 100:1 in June 1998. Prices are the IMF's from
1995 (C until 1997: an estimate for a country then using several currencies) and the World Bank's from 2005. For 1992–94 they come from yearly changes in IMF report 96/104, table 15, rated D: 1993 +44,069%,
1994 +780%, 1995 −12%. They cover the government-held area only. The first dinar had an exchange rate for
1994 alone; since 2026-12-25 it has rough market estimates for 1992 and 1993 too (R-028). CLDR lists the reformed Yugoslav dinar (YUR) under Bosnia; it is now in Yugoslavia's economy,
which is deferred.

**Hungary across 1946: done 2026-12-03 (annual).** The Statistical Office compared the forint's opening
prices with 1938's: 3.7 forints to the pengő (Marton 2012, table 2). That removes the 1946 break, so a
1938 pengő now reaches today's money, rated C. Other official comparisons, against August 1939, are 3.5
(the 1948 yearbook, in Danyi 2022, p. 1135) and 3.43 (the National Bank, in Botos 2016, p. 173). Prices for
1953–71 are now the official index too. Clio Infra had +13% in 1956, where it has −1%.

**Guinea-Bissau: done 2026-12-03.** The sources didn't really disagree. The World Bank and IMF print the
CFA franc's rate (Senegal's, to the last digit) for decades before the country joined it. The BIS has the
peso's own rate, stated in CFA francs at 65 to one, and it matches the World Bank's 1982 country report
for 1976–80 and the CIA Factbooks for 1990–96. Since 2026-12-25 the app has the
parallel market's rate for 1976–92 instead (R-028; 1976 is an estimate): over twice the official one until 1986.

### 3.3 Rules for monthly data

- **One index, one basket.** An economy's monthly index comes from one source where possible, and says
  whether it measures consumer prices, wholesale prices or an exchange rate.
- **Monthly averages** where they exist. Mid-month and end-month figures are allowed and labelled,
  because inside an episode they can differ several-fold.
- **Values are in the currency in use that month**, as annual ones are.
- **Official and market rates.** If both exist, use the market rate and cite the official one in the note.
- **Hungary:** Varga's index and the black-market dollar, both at month ends (Botos 2016, table 5), in plain pengő throughout, because the link to the
  forint (4 × 10²⁹) is in plain pengő. July 1946's dollar is quoted in tax pengő, at 2 × 10²¹ pengő each:
  2,300 million of them is 4.6 × 10³⁰ pengő, or 11.5 forints, against the official 11.74. Use the private
  dollar rate; the official one was about half of it. **Don't use Danyi's monthly rates** (2022, table 6).
  Each is an average over the month of daily 30-day changes, which can't be multiplied into an index: doing
  so puts the dollar of December 1945 about a hundred times too high.
- **Rates alone are enough.** A period without monthly prices still gets the months of its exchange rate, curated or from
  the BIS and the IMF (since R-193). Its prices stay yearly.
- **Ratings** follow §6.3, with one more rule. A month in which prices rose by more than half is C at
  best (Cagan's threshold), and one in which they more than doubled is D. Other months keep their
  source's own rating. So most of Brazil 1981–94 goes from D as years to A or B as months.

### 3.4 Ratings across an episode

A conversion takes the worst rating of every year it passes through, so 1913 → 2025 in Germany is D
because of 1920 and 1922, although the join it rests on skips both. Only the years at each end matter when
an index is compared directly. Change this with 6.1: a D that comes from high inflation
(`HIGH_INFLATION_NOTE`) counts at the ends of a price step, not in between. Other D ratings still count
everywhere, because they mean the index itself is doubtful.

## 4. Model

### 4.1 Types

`Period` already allows a month, and `periodOf` and `comparePeriod` exist. Changes to
`src/lib/domain/types.ts` and `period.ts`:

```ts
type When = Period | 'now'; // was Year | 'now'; Period can also hold a day (6.5)

/** Like AnnualSeries, by month. Segments are [from, to, source, tier, note?] in months from `start`. */
interface MonthlySeries {
	start: string; // "1919-01"
	values: (number | null)[];
	segments: [number, number, number, Tier, number?][];
	timing?: 'mid' | 'end'; // absent: monthly average
}

interface Monthly {
	// static/data/core/monthly.json
	version: string;
	sources: Source[];
	notes: string[];
	cpi: Record<EconomyId, MonthlySeries & { measures: 'consumer' | 'wholesale' | 'exchange-rate' }>;
	fx: Record<CurrencyId, MonthlySeries>;
}

interface InflationEpisode {
	// in history.json, so the prompt works without monthly.json
	economy: EconomyId;
	from: Year;
	to: Year;
	stableYear: Year; // "stableAnchor" in §6.1
	peak?: { month: string; rate: number }; // computed from the monthly index
	months?: [string, string]; // months on offer
}
```

`inflate` steps gain optional `fromMonth` and `toMonth`. `fx` steps already carry a `Period`.

### 4.2 Episodes

The pipeline derives them, then a curated list in `curation.ts` corrects them.

1. A year is high-inflation if prices more than doubled (`highInflationYears`, which exists).
2. Runs with gaps of one or two years are one episode.
3. The stable year is the last one before the episode with inflation under 50% and a rating of C or
   better. If the data starts inside the episode there isn't one, and the app doesn't offer it.
4. Curated changes need a citation and a quote, like every other curated fact.

This answers open question 3 in the spec (§10) as it proposed: 100% a year, with Cagan peaks marked.

### 4.3 Conversion

**Currency in use.** For a month, `inUseAt` uses the lineage link's date when it has a month. A
changeover on or before the 15th gives that month to the new currency; a later one starts it the month
after. This is today's rule for years (second-half changeovers count from the next year) one level
down. Links dated only by year need a month if they fall inside an episode.

**Exchange rates.** For a month pin, use each currency's monthly rate. A currency without one uses its
annual average, and the step says so. That is normal for the stable side (a dollar rate is 1 anyway).

**Prices**, moving between month _m_ and some other period in the same economy:

| To                     | Factor                  |
| ---------------------- | ----------------------- |
| Another month on offer | index(month) ÷ index(m) |
| Any year               | annual(Y) ÷ index(m)    |

_J_ is the nearest year towards _Y_ that has all twelve months and an annual value in the same run. A
monthly index that runs across a declared break joins the two sides. The joined result is rated D unless an official comparison confirms it, as it does for
Germany and Hungary (3.2).

**Year pins.** A year uses its annual value if it has one. If it has none, it uses the mean of its twelve
months, for prices and exchange rates alike: 1923 becomes 158.97 billion times 1913/14 and 534.9 billion
marks per dollar, both as the Statistisches Reichsamt printed them. It is rated D, and the prompt to choose
a month matters most there, because such a mean describes only the last weeks of the year.

The pipeline puts the months on the yearly index's scale, so no join year is needed: each year's twelve
months are scaled to average to its yearly value. Where no year has both, one named year ties them.

**Method.** "Most reliable" (now "most supported") needs no change, and "most accurate" leaves D-rated prices for a better-rated rate. It compares the two results as it does now, and for a month
deep in a hyperinflation it will usually pick "convert then inflate", which avoids the local index.

**Worked example** (and golden test): 1,000,000 marks, June 1923, to dollars in the same month. The
dollar averaged 109,996 marks in Berlin, so $9.09. New York's average of 0.000984 cents a mark gives
$9.84; they differ because one averages the price of a dollar and the other the price of a mark. At
1923's annual average the same amount is $0.000002.

## 5. Interface

**Choosing a month.** When the pinned year is in an episode with months, the year control gains a row:
"Whole year" and twelve months, each shaded by its rating like the slider. Months without data are
disabled. "Whole year" is the default, so nothing changes for anyone who ignores it. It is a radio group
for keyboard and screen readers, and wraps to two rows on narrow screens.

**The prompt.** When a pin is in an episode, one line under that side, not a dialog:

> Prices in Argentina more than doubled in most years from 1975 to 1991. **[Choose a month]** or
> **[use 1974]**, the last stable year.

- It appears for year pins only, and goes once a month is chosen.
- "Use 1974" can change the currency as well as the year (australes to pesos ley), so the button names
  the currency when it differs. It never rescales the amount typed.
- Without months, only the stable year is offered; without either, the existing warning stands.

**Slider.** Episodes are a hatched band on the track (U2), listed in the legend with their years.

**Text.** Results say "at June 1923 prices". Steps in "How this was calculated" name the month, the
index's kind when it isn't consumer prices, and any annual average standing in for a month.

**Links.** `fromYear` and `toYear` accept `1923-06` as well as `1923`. A month
with no data opens as its year, with the same kind of notice as an invalid year.

**Very large numbers.** Text already switches to scientific notation at 10¹⁵, but amount fields show
plain digits, so 1 forint in pengő would be a 30-digit field. Amount fields must also accept and show
`4e29`. All values fit in a double.

## 6. Sub-units (phase 6.4)

**Data.** `preDecimal` is a list of periods, each with its own units (name, plural, sign, how many
make the unit before), optional `from` and `until` years, the prefixes skipped when typed, and its
subdivision and source. The build fills it from `PRE_DECIMAL` in `scripts/data/overrides.ts`, where
shared systems come from the presets in `format/subunits.ts`; a new system needs only a cited entry.
The year asked about picks the period (the Prussian thaler is 24 groschen to 1820 and 30 silver
groschen from 1821; the denarius 10 asses, then 4 sestertii of 4 asses from about 141 BCE to 275 CE).
27 currencies are £1 = 20s = 240d. The Cypriot pound is £1 = 20s = 180 piastres, so a shilling is 9 piastres. The Indian
rupee to 1956 and the Pakistani one to 1960 are 16 annas = 192 pies; there `5/8` is 5 rupees 8 annas,
where in pounds `7/6` is 7s 6d. The Japanese ryō (1601–1871) is 4 bu = 16 shu, written `2 3bu 1shu`; `3/2` is
3 ryō 2 bu. Since R-074 (2026-12-11) also: the livre tournois and the Venetian and Tuscan lire in
20 sous (soldi) of 12 deniers (denari), the Spanish dollar in 8 reales, the Danish rigsdaler in 96
and the Norwegian speciedaler in 120 skilling, the kuruş in 40 para, the Ottoman lira in 100 kuruş of
40 para, the Austrian gulden to 1857 in 60 kreuzer of 4 pfennig, the Dutch guilder to 1816 in 20
stuivers, the Swedish riksdaler to 1854 in 48 skilling of 12 rundstycken (100 öre from 1855), and the
Athenian drachma in 6 obols of 8 chalkoi. A period may cite several sources; the converter's note shows the first, and the
details page lists them all.

**Entry.** One field, no separate boxes. Where the currency and year had sub-units, it accepts:

| Typed                                  | Read as          |
| -------------------------------------- | ---------------- |
| `£2 7s 6d`, `2 7 6`, `2/7/6`, `£2-7-6` | £2 7s 6d         |
| `7/6`, `7s 6d`                         | 7s 6d            |
| `7/-`                                  | 7s               |
| `6d`, `6½d`, `6 1/2d`                  | 6d, 6½d          |
| `2.375`                                | £2 7s 6d, as now |

Out-of-range parts are accepted and normalised (`25s` is £1 5s). `1,200` stays twelve hundred pounds in
locales that group with commas. Anything else is invalid, as today.

**Display.** Results are rounded to the nearest penny, or farthing under one shilling (typed amounts keep
their farthings). An amount under a farthing is shown as a decimal. The explanation
shows the arithmetic (£2 7s 6d = 2 + 7/20 + 6/240 = £2.375) and the unrounded decimal. It
replaces the "shown in decimal pounds" note.

**Amount style**, one choice in Settings (U9), applied to both sides and to the explanation:

|                                 | £sd      | Escudo                                        | Kyat         |
| ------------------------------- | -------- | --------------------------------------------- | ------------ |
| **Currency-specific** (default) | £2 7s 6d | 250$50                                        | Ks. 100/-    |
| **Standard**                    | £2.375   | 250.50 with the sign where the locale puts it | 100 likewise |

Réis are written by the thousand, the cifrão after the thousands (60,500 réis as `60$500`, a conto as
`1,000$000`), with Brazil's `Rs` before (`Rs 1$712`) (`Notation.decimalScale` and `lead`, R-075).

Currency-specific is how the money was written at the time. Standard is a decimal with the sign in the
locale's usual place. Both keep the reader's digits, decimal and grouping separators, and the number format
setting (U3). Typing accepts either style whatever the setting.

**Links and storage** keep decimal pounds. A penny is 1/240, which doesn't terminate, so links carry at
least six decimals and reading one back snaps to the nearest farthing (1/960) when within 10⁻⁵.

**Decimalisation.** £1 stayed £1, so there is no lineage step. For 1971 the app shows decimal, as its
annual `until` already implies.

### 6.1 Named multiples (R-071)

Prices were also given in named amounts whose worth in the currency was set by law or floated with the market:
guineas for the pound, louis d'or and écus for the livre tournois, minae and talents for the drachma.
`Currency.multiples` lists them (`scripts/data/multiples.ts`), each with its worth by period, and each value
with its source, its tier, and a few words on what it was ("fixed by royal proclamation in December 1717",
"market price in clipped silver"). Values come only from a source; a year with none doesn't read the name.

**Entry.** `5 guineas`, `5 gns`, `2½ guineas`, `a guinea`, `1,000 guineas`, in either field, read at that
side's year (today's value when no year is set). An amount in sub-units can't be combined with one
(`5 guineas 6d` is invalid). In a year without a value the error says which years have one ("No value for the
guinea in 1675: sources give one for 1663–1667, 1680–").

**Explanation.** One line, with its source linked: "In 1700 a guinea was worth £1 1s 6d (the rate the revenue
took it at): 5 guineas = £5 7s 6d. Tier B, Secondary." The result is rated no better than the multiple's value.

**Values**, with the tier their source supports:

| Currency                 | Multiple                                                                       | Worth                                                                                                                                                                                                       |
| ------------------------ | ------------------------------------------------------------------------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Pound sterling           | guinea                                                                         | 20s 1663–66 (C); 24s 6d 1667 (D, Pepys); 22s 1680–93 (C); 30s 1694–95 (C); 22s 1696–98 (B); 21s 6d 1699–1717 (B); 21s from 1718 (A)                                                                         |
| Pound sterling           | mark                                                                           | 13s 4d (B)                                                                                                                                                                                                  |
| Australian               | guinea                                                                         | 21s to 1966, $2.10 after (B)                                                                                                                                                                                |
| Livre tournois           | louis d'or                                                                     | 10 l. 1640–85, 11 l. 10 s. 1686, 11 l. 5 s. 1687–89 (C), 12 l. 10 s. 1690–92, 13 l. 1693–1702, 20 l. 1709 (C), 29 l. 1716–17, 52 l. 1718–22, 26 l. 1723–25 (D), 24 l. from 1726 (C, derived), from 1740 (B) |
| Livre tournois           | écu                                                                            | 3 l. 1641–88, 3 l. 6 s. 1689–92, 3 l. 8 s. 1693–1702, 4 l. 1703–08, 5 l. 1709 (C), 6 l. from 1726 (B)                                                                                                       |
| Livre tournois           | pistole                                                                        | about 10 l. 1641–85 (D: undated in its source)                                                                                                                                                              |
| Irish pound (1460–1826)  | guinea                                                                         | 22s 9d Irish from 1737 (B)                                                                                                                                                                                  |
| Pound Scots              | merk, bawbee                                                                   | 13s 4d (B); 6d from 1537 (B)                                                                                                                                                                                |
| Venetian lira            | ducat of account, lira di grossi, scudo, zecchino, ducatello, ducatone, doppio | 6.2 lire 1472–1797 (B); 62 lire (C, derived); 7 lire 1578, 12.4 lire 1739–97; 22, 8, 11 and 38 lire 1750–97 (B)                                                                                             |
| Portuguese real          | mil-réis, conto, gold escudo, moidore                                          | 1,000 and 1,000,000 réis (B); 1$600 1722–1836, 2$000 1837–53 (B); the moidore 4$800 1688–1800 (B)                                                                                                           |
| Brazilian real (to 1942) | mil-réis, conto, gold escudo                                                   | 1,000 and 1,000,000 réis (B); 1$760 1808–33, 2$500 1834–45, 4$000 1846 (B)                                                                                                                                  |
| Spanish dollar           | escudo, doubloon, doubloon of four, doubloon of eight                          | $2, $4, $8, $16 from 1642: C to 1736, B from 1737, when the escudo was 40 reales de vellón                                                                                                                  |
| Mexican silver peso      | escudo                                                                         | 2 pesos 1822–1862 (C)                                                                                                                                                                                       |
| Denarius                 | sestertius                                                                     | ¼ denarius (B)                                                                                                                                                                                              |
| Drachma                  | mina, talent                                                                   | 100 and 6,000 drachmae (B)                                                                                                                                                                                  |
| Shekel                   | mina, talent                                                                   | 60 and 3,600 shekels (B)                                                                                                                                                                                    |
| Mon                      | kan                                                                            | 1,000 mon (C: "generally")                                                                                                                                                                                  |

The guinea's years 1668–79, the louis d'or's 1703–08 and 1710–15, and the écu's 1710–25 have no value yet
([R-072](research/BACKLOG.md#r-072), [R-073](research/BACKLOG.md#r-073)); nor have the Ottoman kese and Brazil's
gold escudo after 1846 ([R-075](research/BACKLOG.md#r-075)). During the Restriction
(1797–1821) the guinea is still 21s: that was its legal worth and the unit of account, though the coin sold for
more in paper pounds.

## 7. Pipeline

- `scripts/data/sources/`: monthly BIS and IMF loaders; `hyperinflations.ts` for transcriptions
  (Germany, Yugoslavia, Zimbabwe, Hungary), with page references.
- `pnpm data:history` writes `core/monthly.json` too (`scripts/data/monthly.ts`), and adds episodes and
  their months to `history.json`.
- An economy listed in `HYPERINFLATIONS` with rates but no price index at all (Chita and the Far Eastern Republic,
  1920–21, R-096) is an episode too, with months for its exchange rates only.
- Only episode years are kept: 83 KB, 26 KB compressed, for 45 economies and 74 currencies.
- Source errors in single months are corrected in `FX_MONTH_FIXES` and `CPI_MONTH_FIXES`, with the reason,
  and the yearly rates they had spoilt are recomputed.
- `data:validate` also checks: every value has a segment, source and rating; every unit matches the
  currency in use that month; joins (4.3); month-on-month moves over 10× are rated D; episode years
  match the annual data.
- `monthly.json` loads when a pinned year has months, and is bundled in the single-file build.
- `core/summary.json`, the browse cards and the details view stay annual. Explanations cite the monthly
  sources.

## 8. Tests

- **Exit tests from the spec:** £sd round-trips for every farthing from 0 to £2, through text, link and
  storage. Weimar 1923 and Hungary 1946 convert by month with a D warning.
- **Golden, each against a figure from a source other than the one used:** a 1923 mark against a
  published dollar quotation; July 1946 pengő to forint and to dollars at 11.74 forints; Argentina,
  July 1989; Brazil across the July 1994 real.
- **No unintended change:** a snapshot of annual conversions for all currencies before and after 6.1.
  Only years with no annual value, and the ratings in 3.4, may differ.
- **Amount style:** both styles in a locale with a decimal comma and one with non-Latin digits.
- **Properties:** month to month and back is 1; going through a third month changes nothing.
- **e2e:** the prompt's two buttons; choosing a month by keyboard; a month link reopening; axe on the
  month row in both themes; the £sd field.

## 9. Risks

- **Unit mix-ups** are the likeliest bug: BIS restates old rates in the latest unit, sometimes halfway
  through a series (Zimbabwe 2008). The 10× check and the unit check are there for this.
- **False precision.** A month looks exact. The ratings in 3.3 and the one-line warning have to carry
  that, so C and D months need checking with someone who hasn't read this spec.
- **`When` becoming an object** touches conversion, the store, caching keys and the slider. Do it first,
  alone, with no behaviour change, against the annual snapshot.
- **Sources that can't be had.** No table of Yugoslavia's monthly black-market rates was found, so they were
  read from a published graph (section 11). The newspaper _Borba_ printed them by the day, and agrees (R-027, R-168).

## 10. Left to do

- **Venezuela's market rate before 2011** (R-025). From 2011 its yearly rates, and from 2015 its months, are the parallel market's.
- **Dropped 2026-12-24, after searches (R-026, R-027):** prices in Zimbabwe from mid-November 2008 to January 2009 and a
  better join there; Hungary January–March 1945, Romania before October 1990, Japan before August 1946. 2008 has months for
  Zimbabwe (to November) but no yearly figure, which would be November's alone.

- **14 of the 122 periods have no months** (R-193, 2027-01-02): Spain 1811, Cuba 2021, Finland 1918, France 1524 and
  1565, Italy 1944, Macao 1941, Norway 1812, Poland 1940–43, Romania 1945–47, Thailand 1944, Bukhara 1870, and Korea 1945–47 and Taiwan 1945–50, which were added later and not searched here. What was searched and the leads left are in the
  [report](research/investigations/R-193-missing-months/REPORT.md).

## 11. What changed while building

- **Days.** `Monthly.days` holds the dollar's daily rate, in the same file, and a calendar under the months (both in disclosures, closed at first)
  shades each day by its rating. Days without a quotation can't be chosen. No price index was kept by the day,
  so a day's prices are its month's, moved with the dollar from the month's rate to the day's: rated C within
  twice the month's rate and D beyond, so "most reliable" mostly uses the day's exchange rate itself.
  - Germany: the Berlin quotation, Statistisches Reichsamt (1925), pp. 9–10. Each figure was checked against the
    index beside it, and each month's average against p. 6.
  - Hungary: Danyi (2022b). Sundays and holidays, which it fills in, are left out. From 14 July 1946 it quotes the
    dollar in tax pengő. Those days are turned into pengő by estimate, right to about a quarter (D).
  - Yugoslavia: the cash dollar on Belgrade's streets on 166 days from 1 July 1993 to 21 January 1994, from the
    newspaper _Borba_ (R-027, R-168), the middle of buying and selling (C; 16 days D). The three dinars have a
    series each, and a day's prices use the one quoted that day.
- **Yugoslavia's rates for 1991–93 are the black market's**, not the official ones. Nielsen (2004), figure 1,
  plots the mark at each month's end as vector graphics, and the curves were read by program. The price
  curve in the same figure, read the same way, gives the published rises to about 3%. November 1993 to January
  1994 can only be read from the level, within 10–25% (D). A month's average is taken between its two ends.
  The official rate stays for 1990, when the two were the same.

- **Hungary** uses table 5 of Botos (2016), not the National Bank's table 6 with Danyi's daily rates. Table
  6's June index is 60 times Varga's, and its July figure predates the month's last week. Table 5 has prices
  and the dollar for the same days.
- **Zimbabwe** uses the official index to July 2008 and Hanke and Kwok's estimates to mid-November. Its
  parallel rates are read off an IMF chart for 2001–04 and come from Wikipedia's tables from 2005. All are rated D.
- **Older episodes (2026-12-24, R-029):** Hungary and Poland 1921–24, Greece 1941–46 and China's dollar 1947–49, in
  `sources/older-inflations.ts`. Poland's prices are wholesale; its 1921 has rates only. Greece's 1944 has months but no
  yearly value, as December is missing.
- **A month can have its own source, rating and note** (`MonthlyPrices.own`): Yugoslavia 1987–89 (a chart, C), Hungary April–June
  1945 (another index, D), Greece in December 1941 (worked out from the year's average).
- **Zimbabwe is continuous.** Between its own dollars it used the US dollar, which the catalog has as
  `X-USD-ZW` (2009–2018), one to one with the US dollar but following Zimbabwe's prices. Old dollars of 2009
  became it at 250 to 1 (what banks paid in 2015; the market's last rate was about 300), and bank balances
  became ZWL at par in February 2019. Prices are joined by an estimate (`CPI_JOINS`), rated D:
  - In 1996 the market set the exchange rate, and from 2009 prices were in US dollars. So only the rise in
    dollar prices from 1996 to 2011 is needed. World Bank price levels relative to the United States make it
    1.39, GDP in current over constant dollars 2.01, and Penn World Table's consumption deflator 0.77. The
    price-level estimate (1.39, the median of the three) is used.
  - The index in market dollars follows Penn World Table's deflator within about 10% from 1986 to 2000, then
    falls to a twentieth of it by 2007: official prices and market rates part. That is why an earlier join through the
    2005 price survey was ten times out, and was dropped.
  - 100 Zimbabwe dollars of 1990 are US$59 in 2012 through Zimbabwe's prices and US$72 through American ones.
- **The last year of an episode** isn't rated D if prices were already steady: a yearly average at most 1.25
  times the December before (Germany 1924; Armenia, Croatia, Georgia and Latvia in their first calm year).
- **Nothing is deferred any more.** The app's "needs monthly data" message is gone. The pipeline still leaves
  out the databases' exchange rates for Zimbabwe 2008–2018 (`LEFT_OUT`) and prices for 2008 (`NO_PRICES`).
- **Yearly rates corrected**, after the months showed single wrong entries in the sources:

  | Currency and year     | Was    | Now    |
  | --------------------- | ------ | ------ |
  | Macedonian denar 1993 | 452.72 | 23.0   |
  | Angolan kwanza 1994   | 59,515 | 53,087 |
  | Tajik somoni 2000     | 2.076  | 1.842  |
  | Pound sterling 1857   | 0.1973 | 0.2050 |
  | Yugoslav dinar 1992   | 81.287 | 4,418  |

  (Per US dollar. The dinar's was the Slovenian tolar's rate; now it is the black market's. Officially it averaged 1,772.)

- **"Convert, then inflate" gave the old unit** when the target year was one in which a currency was
  replaced: €1 today came out as 0.62 kuna of 2002 instead of 4.60. Fixed in `convert.ts`.

## Sources

- Bank for International Settlements, long consumer price and US dollar exchange rate series, monthly:
  <https://stats.bis.org/api/v1/data/WS_LONG_CPI/M..?format=csv>,
  <https://stats.bis.org/api/v1/data/WS_XRU/M...A?format=csv>
- Bogetić, Ž., Dragutinović, D., & Petrović, P. (2022). Hyperinflation and stabilization in FR
  Yugoslavia: 1992–1994. _Panoeconomicus_, 69(2), 173–204. <https://doi.org/10.2298/PAN2202173B>
- Botos, J. (2016). A pengő megsemmisülése, a forint születése. _Múltunk_, 2016(1), tables 5 and 6, pp. 178–180.
  <https://www.multunk.hu/wp-content/uploads/2017/01/botosj_16_1.pdf>
- Danyi, P. (2022b). _A hiperinfláció mértéke aranyban és dollárban_ (daily gold and dollar prices, from the
  National Bank's archive). Ártörténet.
  <https://artortenet.hu/a-hiperinflacio-merteke-aranyban-es-dollarban/>
- Marton, Á. (2012). Infláció, fogyasztói árak Magyarországon a második világháború után. _Statisztikai
  Szemle_, 90(5), 373–393, and 90(6), 489–520.
  <https://www.ksh.hu/statszemle_archive/2012/2012_05/2012_05_373.pdf>
- Panić, N. (2023). _Implications of hyperinflation on economic activities: The example of the former
  Yugoslavia_ (bachelor's thesis, Modul University Vienna), tables 5 and 7, citing Bukvić and Ilić (1996).
  <https://aas.modul.ac.at/MU/MUDoc.pl?file=thesis1361.pdf&tid=1361>
- Danyi, P. (2022). Az 1945–1946-os hiperinfláció mértékének kritikai újraszámítása. _Statisztikai
  Szemle_, 100(12), 1106–1148. <https://doi.org/10.20311/stat2022.12.hu1106>
- Nielsen, B. (2004). _Money demand in the Yugoslavian hyperinflation 1991–1994_ (Nuffield College Economics
  Working Paper 2004-W31). <https://www.nuffield.ox.ac.uk/economics/papers/2004/w31/NielsenYugo.pdf>
- Mladenović, Z., & Nielsen, B. (2009). _The role of income in money demand during hyper-inflation: the case
  of Yugoslavia_ (Working Paper 2009-W02), p. 11, on where the rate comes from.
  <https://www.nuffield.ox.ac.uk/economics/papers/2009/w2/MladenovicNielsen.pdf>
- Hanke, S. H., & Kwok, A. K. F. (2009). On the measurement of Zimbabwe's hyperinflation. _Cato Journal_,
  29(2), 353–364. <https://www.cato.org/sites/cato.org/files/serials/files/cato-journal/2009/5/cj29n2-8.pdf>
- International Monetary Fund (1996). _Bosnia and Herzegovina: Recent economic developments_ (Staff Country
  Report 96/104). <https://www.elibrary.imf.org/view/journals/002/1996/104/article-A001-en.xml>
- Hanke, S. H., & Krus, N. (2012). _World hyperinflations_. Cato Institute.
  <https://www.cato.org/research/world-inflation-and-hyperinflation-table>. Dates and peaks to check
  episodes against; it has no monthly series.
- Sargent, T. J. (1982). The ends of four big inflations. In R. E. Hall (Ed.), _Inflation: Causes and
  effects_. <https://www.nber.org/system/files/chapters/c11452/c11452.pdf>
- Statistisches Reichsamt (1925). _Zahlen zur Geldentwertung in Deutschland 1914 bis 1923_ (Sonderheft 1 zu
  _Wirtschaft und Statistik_).
  <https://www.statistischebibliothek.de/mir/servlets/MCRFileNodeServlet/DEMonografie_derivate_00001667/WiSta-Sonderheft-01.pdf>
- Statistisches Bundesamt (1972). _Bevölkerung und Wirtschaft 1872–1972_.
  <https://archive.org/details/bevoelkerung-und-wirtschaft-1872-1972>
- Deutsche Bundesbank (2026). _Purchasing power equivalents of historical amounts in German currencies_.
  <https://www.bundesbank.de/resource/blob/622372/87bb480b1c663920e787ace4585e40f0/mL/purchaising-power-equivalents-data.pdf>
- Benati, L. _The monetary dynamics of hyperinflation reconsidered_, appendix B: where the monthly data
  for 20 episodes comes from. <https://conference.nber.org/conf_papers/f186555/f186555.pdf>
