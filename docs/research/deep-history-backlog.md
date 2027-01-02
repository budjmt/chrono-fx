# Deep-history backlog: back to Rome (opened 2026-12-05)

Goal: **an unbroken chain from today back to at least 211 BCE** (the first denarius). For every year in that span,
at least one currency in the catalog is valid, and it converts to today by some method (cited links, prices, or a
bullion bridge), with a rating. Every gap that remains is stated, not papered over.

This is M5 (spec §M5, D2). The rules don't change: every value in `curation.ts`, `overrides.ts` or
`older-currencies.ts` carries a citation with a verbatim quote, checked by `pnpm data:citations`
([sourcing-guide.md](sourcing-guide.md)). The dates, weights and sources below are **leads, from the literature, not
yet checked**; each one needs its quote before it enters the data.

## Where we are

- **Earliest currencies:** Portuguese real (1430), Dutch guilder (1434), pound sterling (1489, which is the first
  pound coin, not the unit's start), Ottoman kuruş (1688), the imperial ruble (1704).
- **Earliest prices:** Great Britain from 1500 and the Netherlands from 1499, Spain from 1501 (New Castile; Reher and Ballesteros, C); Norway 1665,
  Portugal 1672, the US 1720.
- **Earliest exchange rates:** 1789–1794 (GBP, USD, NLG, the kuruş).
- **So nothing converts before 1499**, and nothing converts _between countries_ before about 1790.
- **Research reports (2026-12-06), every figure with a verbatim quote, page and licence:**
  [m5/gold-silver.md](m5/gold-silver.md) (gold:silver ratios, silver 1912–1959, gold in £ 1663–1838),
  [m5/medieval.md](m5/medieval.md) (the sterling penny by silver; Allen–Unger, CC0; Frankish laws),
  [m5/late-roman.md](m5/late-roman.md) (the antoninianus, Diocletian's Edict, 4th-century Egypt),
  [m5/grain-wages.md](m5/grain-wages.md) (Babylonian barley, CC0; wheat wages by era; China and Japan),
  [m5/golden-refs.md](m5/golden-refs.md) (21 candidate golden tests).

## 1. Engineering first (blocks everything before 1000)

- [x] **Years before 1000 and BCE** (done 2026-12-06: `formatYear`, `formatYears`, `parsePeriod` and `NAME_YEARS` in
      `period.ts`; links write `fromYear=44BCE`; pins reach 3000 BCE). The slider reaches a currency's first
      year; over 300 years its track is drawn to a weighted scale (1900 on ×6, 1500–1899 ×2), long runs without
      data are squeezed behind a break mark, and Page Up/Down step 10 years (Shift: 100); see
      `YearPin/scale.ts` and `m5/slider-design.md` (done 2026-12-06). `Year` is a number, but several places assume four digits:
      `lineage.ts:18` (`^(\d{4})-…`), `catalog.ts:45` and `currency-links.ts:90` (the `(1817–1960)` suffix), URL
      parsing of `fromYear`/`toYear`, the slider, and every formatter of a year. Convention: astronomical years
      internally (1 BCE = 0, 44 BCE = −43). **Shown as BCE and CE (decided 2026-12-06), never BC and AD**: "44 BCE",
      and "CE" only where a year could be misread (years below 1000, and ranges that cross zero: "211 BCE – 215 CE").
      There is no year 0 on screen. Test the 1 BCE → 1 CE boundary.
- [x] **Sparse series** (done 2026-12-06: `AnnualSeries.anchors` and `reach`, read by `anchorAt` in `history.ts`;
      years within a point's span take it, years between points within `reach` are joined geometrically and rated E;
      the gap between the last point and the first yearly value is not yet joined. Ranges are carried on
      `SeriesPoint.low`/`high` but not yet shown with a result). `AnnualSeries` is a dense array with `null` gaps. Two thousand years of mostly empty values
      is wasteful, and ancient data comes as points ("wheat at 8 drachmas an artaba, c. 150 CE") or periods. Add
      anchor points with a span ("c. 150, ±25 years") and a rule for between them: interpolate, or refuse, with a rating.
      A standard of `[from, to]` is the point `(from + to) / 2 ± (to − from) / 2`, which may fall on a half year, so
      it covers exactly its years (fixed 2026-12-09, R-064: whole-year centres reached a year before `from`).
- [x] **A rating below D: `E` (order of magnitude)** (done 2026-12-06, spec §6.3; the range beside the figure waits
      for data that has one). A Roman price converted to today is right to within a factor
      of 2 or 3 at best, and coarse conversions are acceptable (decided 2026-12-05) as long as they say so. Add `E` to
      `Tier`, with its own badge and wording, and show a range beside the figure ("about £15, between £8 and £25")
      where the sources give one. Everything marked (E) below is expected to rate `E`: a weight of metal and a few
      prices, not a series.
  - **E must be clearly different from D (decided 2026-12-06),** not one more step on the same scale. D is a
    figure that may be wrong; E is not a figure at all, only an order of magnitude. So E gets its own colour, fill
    pattern and badge (the tiers already use both colour and pattern: `src/app.css` `--tier-*`, `.tier-fill-*`). The
    result shows a range or "about", never a bare precise number, and its wording says it is an estimate to within
    a few times.
  - 'D' is used as "any" or "worst" in code (`browse.ts` `minTier`, `prefs.svelte.ts`, Settings "Show all
    currencies", `CurrencyBrowser.svelte`, `converter.svelte.ts:349`). Each must become 'E' or be decided case by
    case, or E currencies will be hidden or misfiled.
- [ ] **Methods for deep time.** CPI chaining across 2,000 years means little. Add the bridges the spec plans
      (§6.1 `hub`, open question 2) as methods the user picks and the explanation names:
  - [x] **Silver weight and gold weight** (done 2026-12-06, decided by the user the same day: method `metal`, "By
        weight of silver/gold", `convert.ts`). Buy the metal at the earlier year's rate, keep it (a `hold` step), sell
        it at the later year's. Offered wherever a side is metal money (`Currency.metal`, or XAU/XAG themselves),
        gold for paper money; "most accurate" and "most supported" fall back on it when no prices reach back. Rates
        through a metal come from `AnnualSeries.hub` (fx.ts follows hubs until both sides meet), so a denarius never
        passes through a dollar. The summary says "at today’s price of silver", not "prices".
  - [ ] **The gold:silver ratio by period,** so gold money converts by silver and the reverse. Started
        (2026-12-06): `XAU` has anchors in silver (hub `XAG`) for antiquity, 1:12 in 301 (Wikipedia, "Siliqua")
        and 1:14.4 for 350–650 (Harper 2016, p. 819: the ratio his wheat prices in gold were put into silver
        with), each C. Needed: the rest of antiquity, the Middle Ages, and 1650–1837.
  - [x] **Wheat** (done 2026-12-06: method `wheat`, "In wheat"; `X-XWT`, a hectolitre, in
        `sources/ancient.ts`). What the money bought in wheat then, at a later year's price of wheat. Ancient prices:
        Harper's database (Roman Egypt, 1–700 CE, grams of silver a hectolitre; used with its citation, decided
        2026-12-06), by quarter-century, C with three prices or more, D with fewer; joined between, E. Today: the
        World Bank's US hard red winter wheat from 1960, at 77.23 kg a hectolitre (Wikipedia, "Bushel"); "now" is
        its latest year, as no live rate quotes wheat. The hold step is C: wheat stands for all prices. Offered when a
        side is pinned before 1500; the automatic choices take it before weight of metal, which is then the comparison.
        Wheat now runs from 2100 BCE (R-088; before 1595 BCE from barley, E, since 2026-12-24). The stretches that rest on barley, joins or one notional value, and the
        years with no result, are listed for research in [R-090](BACKLOG.md#r-090) (2026-12-15).
  - [ ] **Barley, rice:** the same for Mesopotamia and East Asia.
  - [x] **Labour** (done 2026-12-06: method `labour`, "In days of work"; `X-XWG`, a day of unskilled work). How
        many days of work the money paid for then, paid at a later day's wage. Ancient wages: Harper's daily wages in
        obols, 75–174 CE, at 0.12 g of silver an obol (his Table 2, p. 814: a 3.36 g denarius = a tetradrachm = 4
        drachmai of 7 obols; his sheet's `grams_silver_per_day` counts 0.48 g, four times too much against his own
        wheat prices, and is not used), so about 5 l of wheat a day, as Scheidel 2008 finds; by quarter-century as
        wheat is (his later wages are in wheat and are left out
        rather than turned back into silver). Today: eight hours at the US federal minimum wage, $7.25 since July 2009
        (Wikipedia), 2010 to wheat's last year. The hold step is C (one wage for all incomes). Offered before 1500
        beside wheat, never picked automatically (far fewer data), compared against wheat. Before 1500 the two price
        methods are offered only where they give a result. **2026-12-14 (R-034, R-084 and R-085, done; 1351–1400 is Curtler's labourer, 3d, D; 1261–1341 Curtler's 2d, D; Rome about 27 BCE a denarius, D):** England 1401–1702 from Rogers'
        ten-year averages (public domain), C (the 1690s D), and the method offered before 1703 (spec D14); 1351–1400
        from Rogers vol. I's thatcher, standing in for a labourer (D). **2026-12-14 (R-083):** 1703–1793 from decade medians of
        Rogers vol. VII's entries (D), and the method offered before 1794 (from 2026-12-14 before 1915, as "in wheat" is, though the wages run to 2009). 1795–1893 from Bowley's average farm wages (C), 1894–1913 from the Board of Trade's index chained to them (C), 1915–1920 from Bowley's wartime estimates (C), 1921–2009 from farm workers' minimum wages in Hansard and the Wages Board's reports (C; 1998 and 2000 from members' speeches, D). **2026-12-14, before 1342 (R-034):** money wages, D, from Farber (Babylon by reign,
        1749–1626 BCE), Radner (Assur, about 620 BCE), Jursa (Babylonia, 610–501 BCE), the daric (Persia, about 500 BCE), Athens (5th–4th century),
        Pakkanen (Delos, 3rd century), Polybius and the denarius (Rome), Harper (Egypt to 174 CE), West 1916 (Egypt,
        178/79 and 215–259) and the Edict (301), Banaji (314 CE; a keration a day, 315–549), then Morrisson and Cheynet from 550. Anchors are now kept in year order. 1625–632 BCE (wages mostly in barley) by the kurru-or-shekel convention, 30 days a shekel, E; 538–501 BCE from Persepolis, E. Back to 2100 BCE from Ur III (Cripps, D) and the Laws of Eshnunna (E), and to 2600 BCE, when the shekel now starts, with Ur III's wage carried back (E): Englund finds no silver money in the archaic texts before it. Before 2600 BCE, 3300–2601, a labourer's daily ration of barley (`X-XBL`, about 100 days a hectolitre, E); barley has the Ur III norm's silver price from 2600 BCE. The copper deben (`X-EGB`: the Old and Middle Kingdoms' 28 g from 2700 BCE, E; the New Kingdom's 91 g, 1550–1070 BCE, D) and the gold deben (`X-EGG`, 13.6 g, 2700–1551 BCE, at 2 to 3.33 of silver, E) convert through silver; Egyptian wages are R-087. Next: Allen's welfare ratios; today is the UK's national minimum wage (changed 2026-12-14).
- [ ] **Units of account vs coins.** Medieval money was a unit (the pound of 240 pence) whose silver changed with each
      coinage. Model the unit as the currency, with a silver-content series (grams per unit, per year or per coinage)
      as its own series beside `fx` and `cpi`.
- [ ] **Economies that aren't countries.** The Roman Empire, the Carolingian realm, Byzantium, the caliphates. `issuers`
      and `economy` take ISO territories; add `X-` regions (spec M5: "region-based economies"), with the modern
      territories they covered for search. Cities and regions within a country are settled (R-055, 2026-12-13):
      `History.places` names them under the price step; not yet done, the place of the ancient anchors (Egypt,
      Babylon, Athens, Constantinople).
- [ ] **(Deferred, §5) Priced items, not just currencies.** Tulip bulbs, a modius of wheat, a legionary's year: things with a price in a
      currency at given dates, entered as "1 item" and converted through that currency. A small catalog kind of its own,
      so commodities that were never money can be added without pretending they were.
- [ ] **Packs.** Keep `core/history.json` modern; deep history loads as era packs (spec M5, M4's pack plumbing).
- [ ] **Golden tests** (M5 exit): reference conversions from published estimates, e.g. a denarius as a day's wage
      (Matthew 20:2 is the cliché; Scheidel and Rathbone give data), Diocletian's Edict prices, a florin of 1300,
      £1 of 1300 by Clark's index.

## 2. The spine, newest to oldest

One unbroken line, the shortest route to Rome. **Pound sterling → (bullion bridge) → Carolingian denier → Merovingian
denier → late Roman solidus and nummus → denarius.** The £sd system is itself the Carolingian _libra, solidus,
denarius_, so the names carry through even where no legal ratio does.

### 2.1 Pound sterling, 1209–1499: prices

- [ ] **Bank of England, _A Millennium of Macroeconomic Data_** (v3.1, fetched and read 2026-12-06): sheet A47 has
      an English CPI from 1209 (column D, "preferred measure", 2015 = 100), Clark's and Allen's daily wages, and more.
      It has **no gold or silver prices** (only coin and bullion holdings and trade flows), so the earlier lead was
      wrong. **Licence: not the Open Government Licence.** The Bank's legal page applies the OGL to its statistical
      _Database_ only; other resources, research datasets included, are for "personal use or internal use within an
      individual organisation for non-commercial purposes", and re-use needs the Bank's permission ("typically
      grants permission for non-commercial re-use ... particularly in an academic or education context"). Much of
      the data is also third parties' (Clark). **Decided 2026-12-06: validation only** (as MeasuringWorth), never shipped. Openly licensed sources for 1209–1498 are
      still to find: Clark's own published series, Allen's GPIH data.
- [x] **Move GBP's start** from 1489 (done 2026-12-06): to **1209**, where its data starts (decided with the user;
      the unit is older, "By the ninth century it was equal to 240 silver pence", noted in `lineage.ts`). Its
      silver every year 1209–1788 from Allen–Unger (CC0; `sources/allen-unger.ts`): 26 points in silver (hub `XAG`),
      B from Allen's own series (1259 on), C for 1209–1258 (carried back along Clark's); Wikipedia's 1158 penny
      and 1601 pound confirm it. So a pound of 1300 converts by weight of silver; "by weight of metal" now takes
      the metal a currency's history is quoted in for the year (`metalOf(ctx, id, when)`). Wheat in England
      every year 1260–1914 (Allen–Unger's `Commodities.tab`, B): Rogers's Southern England to 1702, then
      Mitchell's averages, which match England's average prices (1745–64: 66 g of silver a hectolitre against
      about 63 g from 32s. a quarter). It joins Egypt's in `X-XWT`, so a pound of 1300 converts "in wheat"
      (≈ $212 of 2020; $211 by silver). Clark's "England" wheat was 12 times low because Allen–Unger reads his shillings as pence; corrected,
      shifted a year and raised 7% to Rogers's level, it gives 1236–1259 (C, 2026-12-14, R-088). Not used: Exeter wheat and the
      Winchester series (a steady two-thirds of Mitchell's; another measure). **1915–1959** (done
      2026-12-06): the US farm price of wheat (USDA ERS Wheat Data, Table 1, public domain), raised 11.8%
      (C): the farm gate was that much cheaper than English wheat over 1900–1914 (13.4%) and the World
      Bank's export price over 1960–1974 (10.2%), so the series joins both without a jump. Wheat now runs
      every year from 1260. "In wheat" is offered as a method only where a side is pinned before 1915
      (`wheatEra`; decided 2026-12-06: a fifth method button folds the display options into the "Display"
      menu on desktop, which years as common as 1950 shouldn't pay for), and picked by itself only before
      1500, where no prices reach. Later years are still priced in wheat as the other side. Since 2026-12-31
      (R-179) wheat isn't kept to today by itself: it hands over to England's prices at about 1270 (spec §4.2).
      **English prices 1209–1498** (`englishPrices`, done 2026-12-06): an index fitted to 22 of Clark's series
      (an item's level plus a year's, groups weighted towards food), chained to Clio Infra over 1500–1520 (1499–1520 before R-158).
      Checked against Clark's own index (Bank of England A47, validation only): within 8% by decade from 1330
      (C); before, 11–17% below in 1250–1329 and 2–27% below in 1209–49 (D; from cheap herring and
      imported wine, not the missing meat, ale and rent; R-036, 2026-12-24). So a pound of 1300 inflates: ≈ $906 of 2020 (about 14% less since R-158). Methods that give no result are no longer offered (`ConverterState.gives`).
- [x] Cross-check with Thorold Rogers, _A History of Agriculture and Prices in England_ (1259–1793, public domain):
      done, wheat and ten other goods (R-036). No open copy of Farmer's chapters in _The Agrarian History of England and Wales_ vols II–III.

### 2.2 Exchange rates before 1790 (so other countries join the spine)

- [x] **Spufford, _Handbook of Medieval Exchange_** (Royal Historical Society, 1986): quoted rates between medieval
      currencies, 12th–15th century. Check only (R-077): the online copy's terms forbid use in another database.
- [x] **Denzel, _Handbook of World Exchange Rates, 1590–1914_** (2010; spec §6.2). Print, in copyright: check only
      (R-037, 2026-12-24). Clio Infra's CC0 rates to the pound, partly from Denzel, are in the app.
- [ ] **Allen–Unger Global Commodity Prices database**: prices in grams of silver for dozens of cities from the
      13th century, with the silver content of each money. Gives the bullion bridge for many currencies at once.
      Check licence.
- [x] Clio Infra's "Silver content of currencies": there is no such dataset in its index (R-037, 2026-12-24).

### 2.3 English penny, c. 780–1209: silver and sparse prices

- [x] **Currency:** done 2026-12-06 as `X-XEP`, "English penny (before 1209)", 765–1208, its own currency so the
      pound's slider keeps starting at 1209 (research in `m5/english-penny.md`). Sixteen periods of weight from free
      BNJ/NC articles (Naismith 2010, MacKay 2015 and 2019, Blunt 1974, Lyon 2006, Nightingale 2008, Allen 2005;
      © the societies, quotes page-checked). Fineness measured for Burgred (60–70%), Æthelred I (30–35%), Alfred's
      Lunettes (20%), William I (91.4%, one assayed coin, Brooke 1916) and sterling from 1158; elsewhere taken as
      William I's 91.4% with a range from 60% to fine, D. The 9th-century debasement is the big swing: 0.89 g of
      silver in the 850s, 0.22 g in 871–876, 1.46 g from c. 880. Not used: Wikipedia's "22½ grains since the
      Conquest" (the hoards say 1.37 g), and Biggs 2013 (973–1200 weights, not found). **Edgar's reform, 973–975
      (R-044, 2026-12-10):** Winchester's median 1.55 g (Lyon 2012, p. 17) and five assays of the first reformed issue
      at 95.07–96.09% (Metcalf and Northover 1986, pp. 52–53): 1.48 g of silver, D, as the two samples are from
      different mints. The pre-reform Circular type (53–67% at Oxford and Wallingford, 85.5% at Chester) is left out.
      **976–1152 (R-044, 2026-12-24):** each type's weight (Lyon 2012 and 2006, Nightingale) at the median of its assays
      (Metcalf and Northover), D: 1.28 g in 985–990 and 1.35, then 1.26 g in 1003–1016, where 1.55 g stood. **797–839
      (R-044, 2026-12-24):** 1.36 g (Lyon 1969, p. 213) at 90% (MacKay 2015, p. 131), 1.22 g, D. **846–851** (R-044,
      2026-12-24): 0.98 g, D. **840–845 (R-044, 2026-12-25):** 1.11 g, D, from Naismith 2017 and Lyon 1969. **899–939 (R-044, 2026-12-25):** 1.40 g, then 1.36 g from 925, D, from Metcalf 1992. **940–959 (R-044, 2026-12-25):** 1.32 g, 1.22 g from 946 and 1.18 g from 956, D, from Metcalf 1992 and the British Museum's
      catalogue of 1893. Left as estimates: 840–845 and 960–972.
- [ ] **Prices:** a serjeant's penny a day in the 1160s (Round 1895, Pipe Rolls), D, a point in the penny for "In
      days of work". Not used: Hall's 1173 wheat (garbled scan, "load" size unclear), Domesday, the law codes.
      Wheat now starts in 1208 (Clark, corrected: from his GPIH file to 1235, no licence stated, cited as facts; from
      Allen–Unger after; C), so "In wheat" works for the penny from 1208. The hyperpyron's wheat (Morrisson and
      Cheynet) adds 1161 and 1170 (E) through gold; 1171–1207 is not joined, as England's points in silver fall
      between the hyperpyron's (R-088). Since 2027-01-02 wheat is England's from 1157 (the
      Pipe Rolls, D), and these two are dropped (R-198).
- [x] **Join to 1209:** the Short Cross penny × 240 is within 5% of Allen–Unger's pound of 1209 (golden test). Not
      joined by prices: wheat doubled in silver between 1173 and the 1260s (`m5/english-penny.md` §D), so silver
      alone would overstate 12th-century prices.

### 2.4 Carolingian and Frankish deniers, c. 670–c. 900

- [x] **Merovingian silver denier** (from about the 670s), **Pepin's reform (755)**, **Charlemagne's (c. 793–794)**:
      done 2026-12-06 (`X-XFD`, 675–877, `sources/ancient.ts`; research in `m5/frankish.md`). Each period's
      weight × its assayed fineness from Devroey, _RBN_ 161 (2015; free PDF, no licence stated; Table 2, p. 188):
      Merovingian 1.35 g at 40–100% (D), Pepin 1.24 g at 92.0%, Charlemagne before 793/4 1.3 g at 88.1%, after
      1.7 g at 92.8% (B), Louis 92.3%, then his reformed denier of 818–821 at a nominal 1.8 g and 93.3% (C; Devroey's
      "peut-être", added 2026-12-10, R-045), then 83.8% from 822, Charles the Bald 66.6% before Pîtres (D), 94.2%
      after (B). Ends 877, where the assays do; the 10th
      century has no royal standard to give (Devroey, p. 204; R-045, 2026-12-24).
- [ ] **Prices:** the Capitulary of Frankfurt (794): done, wheat at 4 deniers a modius of 40–55 l, a point quoted in
      the denier itself (D). Not used, because Byzantium's wheat in gold coins holds 800–1070 and a year takes one
      point: the famine maximum of 806 (6 d.), the free price of 829 (12 d.), the Reims wage of 0.44 d. a day. With a
      gold:silver ratio shipped they serve as checks: the app's 5.27 l a denier in 806 and 4.83 l in 829 lie between
      them (R-045, 2026-12-24).
- [ ] **Links:** to the English penny (Offa followed the Frankish model) and to the French denier, and so the
      **livre tournois** (2.6) and the Italian lira. By silver, not by law.
- [x] **Livre tournois, 1258–1795:** done 2026-12-06/07 (`X-XLT`, `sources/wailly.ts`). Wailly 1857, Table V's
      silver pied at each change (366 rows, pp. 222–230, to 6 February 1793), transcribed from the page images into
      `sources/wailly-1857.txt` and checked by eye by the user (14 rows corrected; three read otherwise than printed,
      noted in the file); grams = Table IV's 17.374436744 francs at pied 12 × 12 ÷ pied × 4.5 g (Table IV quote
      page-checked, p. 204), averaged over each year. B; C where Wailly calculated a pied, in 1352–1360, 1417–1438
      and John Law's 1718–1726, and for 1793–1795, the last standard carried to the franc. 80.3 g in 1258
      (Wikipedia's 80.88 g is at legal fineness), 6.6 g in 1420, 20.6 g in 1500, 7.3 g in 1700, 4.45 g from 1726
      (the écu's 27.03 g ÷ 6 = 4.505 g; the franc's 4.5 g ÷ 1.0125 = 4.444 g). Linked to `X-FRR` in 1795 at
      1.0125 livres a franc. Not used: Allen–Unger's French rows (wrong, `m5/frankish.md`). Prices from 1500: Paris's (2026-12-11, R-046),
      from Allen–Unger's nominal commodity prices, chained to Clio Infra in 1798.

### 2.5 Late Roman and early Byzantine gold, 309–c. 700

- [x] **Solidus** (Constantine, c. 309/312, 72 to the Roman pound), kept to the 11th century: the
      steadiest coin of the whole span, so the gold bridge is strong here. Hendy, _Studies in the Byzantine
      Monetary Economy c. 300–1450_ (1985). Done 2026-12-06 (`X-XRS`, 312–1092, `sources/ancient.ts`):
      4.45–4.51 g of gold to 1033 (Wikipedia; Harper p. 814), B; then each reign's carats from Wikipedia,
      1042–1081, C; Alexios I before 1092 at 10.6% gold by assay (Morrisson 2002, p. 931), C. Revised 2026-12-13
      (R-050) by the assays: 4.48 g to 679 (B; Morrisson 98% from 491), 4.20 g from the 680s (B), 94.4% of 4.5 g
      for 913–1033 (C), and each reign's assay average from 1034 (Morrisson's Table 5; DOC 3 for 1056–58), so the
      gaps 1034–41 and 1056–58 are points now. Through gold's price in silver it
      buys wheat as Harper's prices in gold say (3–5 hl, about 10–12 artabai, 350–600).
- [x] **Merovingian gold** (solidus and tremissis, 5th–7th century), which leads to the silver denier. Done
      2026-12-13 (R-050, `X-XMS`, 575–675): a solidus of 3.67 g (the mean of the royal solidi in Blet-Lemarquand,
      Bompaire and Morrisson 2010, Table 1, derived) at each reign's gold: 95% in the emperors' names, 91% under
      Clotaire II, 87% under Dagobert (C), then 47% for 640–656 and 38.5% to 675 (D). The tremissis is a third
      (Wikipedia). No link to the denier: no source gives the solidus in deniers at 675.
- [x] **Prices:** done 2026-12-06 from Morrisson and Cheynet, "Prices and wages in the Byzantine world"
      (_Economic History of Byzantium_, 2002, CC BY-NC-ND; `m5/byzantine-gold.md`). Wheat at 1⁄12 nomisma a modios of
      17.084 l, 800–1070, C; a modest wage of 10 nomismata a year over their 250 working days, 550–1092, D. Both are
      quoted in the coin itself (a point's own `hub`, `X-XRS`), since no gold:silver ratio is known for 700–1100;
      points in different hubs are never joined, so 700–799 has no wheat price. Left: their ~25 single-year wheat
      prices (Table 5, many in crises), and the hyperpyron after 1092.

### 2.6 Diocletian and the 3rd-century collapse, 215–309

- [x] **Antoninianus** (215) and its debasement to a few percent silver by 270; Aurelian's reform (274);
      Diocletian's reform (294) and the **denarius communis** as unit of account. Started 2026-12-06: the
      denarius's silver at 215 from Caracalla's antoninianus (2 denarii, 5.11 g of about 50%: 1.28 g a
      denarius, C, Marussi et al. 2022 p. 2), replacing Wikipedia's "3 g of 5% by 300" (a coin's metal, not
      the unit's worth). The collapse and the reforms from Estiot and Mairat's text (RIC V online, quotes
      checked against the cached page; the citation checker now reads web pages as text): 238, about 2.2 g
      in an antoninianus of 2 denarii (1.1 g, C); 268, under 0.1 g (0.05 g, an upper bound, D); 274,
      Aurelian's 4.03 g at 5% for 2 denarii (0.10 g, C); 294, the same coin at 4 denarii (0.05 g, C). Years
      between are estimated (E). Not used: Estiot's chart readings for 244–266 (no text to quote); 244–267 is
      Pannekeet's averages of Le Gentilhomme's assays instead, at 2 denarii a coin (D, 2026-12-24, R-049). **After
      301** (done 2026-12-06): the denarius runs to 388 as a unit of account, from the price of gold in
      Egypt's papyri (Harper's sheet "Silver prices 4C", from Bagnall; 18 years, 305–388; D). A talent is
      1,500 denarii, each step cited: a talent of 6,000 drachmae (Wikipedia, "Talent"), a tetradrachm of four
      (Wikipedia, "Tetradrachm"), "1 tetradrachm = 1 denarius" (Estiot and Mairat). Gold in silver at 12
      (301) to 14.4 (350), geometric between. Skipped: P. Oxy. 48.3429 (380; Harper's figure drops its
      thousands). Check: 13,200 T a pound in 339 is 275,000 denarii a solidus, as Harper has it.
- [ ] **Diocletian's Edict on Maximum Prices (301)**: hundreds of prices in denarii, and the currency edict
      that doubled face values the same year. The best single price list of antiquity. Started 2026-12-06:
      its pound of refined silver at 6,000 denarii (Kropff p. 58; a pound of 328.9 g) ends the denarius,
      0.055 g of silver a denarius (B). Its wage (done 2026-12-06): a farm labourer's 25 denarii a day with
      his keep (Kropff p. 17), 1.37 g of silver, is a point of `X-XWG` (D: a ceiling, and cash beside
      meals), so "In days of work" works for 301; it buys about 5.5 l of wheat, near the 2nd century's 4.8 l.
      Its wheat (100 denarii a kastrensis modius of 17.51 l, pp. 5, 10: about 31 g of silver a hectolitre) is
      a golden test of Harper's 300–324 papyri (24.7 g), not a point of its own: it is a maximum, and
      Harper's group already covers 301.
- [x] **A high-inflation episode** (spec §6.4): prices in Egypt rose many times over the 3rd and 4th centuries
      (Rathbone). Closed 2026-12-24 (R-049) as a note, not an episode, since Egypt has no price index here:
      stable to about 311, then rising to the 360s or 370s.

### 2.7 Denarius, 211 BCE–215 CE

- [x] **First cut (2026-12-06, `scripts/data/sources/ancient.ts`):** `X-XRD`, 211 BCE–300 CE, by weight of
      silver. Wikipedia's "Denarius" for 211 BCE–63 CE (4.5 g, then 3.9 g at over 90%), 200 CE (at most 1.9 g, D) and
      300 CE (0.15 g). 64–100 CE reign by reign from Butcher and Ponting's assays (2011, page-checked) at Wikipedia's
      3.24–3.4 g: Nero after 64, 80–90% (C); 69–81, 80% (B); Domitian 82–84, pure (C); 85–99, 90% (B); Trajan's
      reform of 100, 80% (B). Years between are joined, E. Walker's metrology (1976) would add the weights.
      Trajan's 80% of 100 is also cited to Rodrigues et al. (2011, p. 986), who assayed his coins (2026-12-09,
      R-047); weights by issue for 64–100 and the later reigns are still open. **107–214 (2026-12-11, R-047):** an
      unsigned University of Oregon table of weight and fineness by reign (archived 2015-07-10; apparently Walker's
      figures, through Harl), scaled by 80/89 so that 107–148 matches Trajan's assayed 80% (**derived**), D. It
      replaces the single 200 CE point; Butcher and Ponting's second-century assays (_NC_ 2012) would replace it. **Replaced 2026-12-24
      (R-047)** by those assays, which are free, with weights by issue for 2 BCE–99 CE from their book's appendix; the
      table is in m0-data-sources.md.
- [ ] **Currency:** the denarius (c. 211 BCE, 10 asses, retariffed to 16 c. 141 BCE), the sestertius (¼ denarius,
      the usual unit of account), the as; the aureus (25 denarii under Augustus). Sub-units for F10.
- [ ] **Sources held as PDFs, quotes page-checked (2026-12-06, `BOOKS` in `scripts/data/cite.ts`):** Butcher and
      Ponting, "The denarius in the first century" (2011; Nero to Trajan, by assay); Wood, Ponting and Butcher, "Mints
      not mines" (_Internet Archaeology_ 61, 2023, CC BY); Duncan-Jones, "The price of wheat in Roman Egypt under the
      Principate" (_Chiron_ 6, 1976); Harper, "People, plagues, and prices in the Roman world" (_JEH_ 2016; its
      data file is on DARMC, darmc.harvard.edu, which refuses scripted downloads); Kelly, "Third-century price
      inflation reassessed" (_TRAJ_ 2021, CC BY, with a data supplement); Scheidel, "Real wages in Roman Egypt"
      (2008 working paper). Not found free: Scheidel's _JESHO_ 2010 paper (SSRN blocks scripts; Academia.edu has
      it), Rathbone 2009 and 1997, Duncan-Jones's books (archive.org lends _Money and Government_ only).
- [x] **Harper's database** (DARMC Scholarly Data Series 2016-5, `.cache/sources/harper-2016-egypt-prices.xlsx`,
      from a Google Sheet export): wheat prices in drachmas, denarii and solidi, in silver grams per hectolitre;
      wages; rents; the denarius against gold. No licence stated; **used with its citation (decided 2026-12-06).**
      Wheat in silver is in use (§1, method `wheat`), and wages in silver (method `labour`).
- [ ] **Not free: to buy or borrow.** Scheidel, "Real wages in early economies" (_JESHO_ 53, 2010; Brill,
      https://doi.org/10.1163/156852010X506038; no free copy reachable: SSRN blocks scripts, Academia.edu's
      download is broken). Rathbone, "Earnings and costs" in Bowman and Wilson (eds.), _Quantifying the Roman
      Economy_ (OUP 2009; e-book ISBN 9780191570049, Oxford Academic,
      https://doi.org/10.1093/acprof:oso/9780199562596.001.0001). Rathbone and von Reden, "Mediterranean grain
      prices in classical antiquity" in van der Spek et al. (eds.), _A History of Market Performance_ (Routledge
      2015; chapter e-book on Taylor & Francis; prices in grams of silver per hectolitre). Duncan-Jones, _Money and
      Government in the Roman Empire_ (CUP 1994; e-book on Cambridge Core; archive.org lends it) and _The Economy of
      the Roman Empire_ (CUP 1974/1982; print only). Butcher and Ponting, _The Metallurgy of Roman Silver Coinage_
      (CUP 2014; e-book on Cambridge Core). Rathbone, "Prices and price formation in Roman Egypt" (1997; print only).
- [x] **Silver content by emperor** (done 2026-12-24, R-047, to 267): Walker, _The Metrology of the Roman Silver Coinage_ (BAR, 1976–78); Butcher and
      Ponting, _The Metallurgy of Roman Silver Coinage_ (2014). Nero's reform (64) is the first big step.
- [ ] **Prices:** wheat in Roman Egypt (Rathbone, "Prices and price formation in Roman Egypt", 2009); Duncan-Jones,
      _The Economy of the Roman Empire_ and _Money and Government in the Roman Empire_; Temin, _The Roman Market
      Economy_ (2013); Harl, _Coinage in the Roman Economy, 300 BCE to 700 CE_ (1996). Points, D or range.
- [x] **Wages:** legionary pay (225 denarii a year under Augustus, raised by Domitian and Severus), and Scheidel's
      wheat wages ("Real wages in early economies", _JESHO_ 2010). Closed 2026-12-24 (R-048): pay is in the note of
      Rome's wage, not a point; Scheidel's wages are worked out from prices and wages the app already has.

### 2.8 Stretch: Roman bronze before the denarius

- [ ] **Aes grave and the as** (early 3rd century BCE). Thin data; only worth it if 2.7 is solid.

## 3. Parallel chains (after the spine)

Each joins the spine by the bullion bridge and gives a second, independent line, which is the best check on the first.

| Chain                                                                                                                                                                                                                                 | Links to today                                                                                                  | Leads                                                                                                                                                                                            | Priority                                                                                    |
| ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------- |
| **Livre tournois** (c. 1203–1795)                                                                                                                                                                                                     | Franc germinal at 1 franc = 1 livre 3 deniers (80:81), a cited legal ratio to `X-FRR`                           | French prices: Hoffman et al. (GPIH); d'Avenel (with care)                                                                                                                                       | High: a legal link, and Paris prices are good                                               |
| **Venetian ducat (1284) and lira; Florentine florin (1252)**                                                                                                                                                                          | Italian lira 1862 (`ITL`) via the Austrian lira or the Sardinian lira                                           | Lane and Mueller, _Money and Banking in Medieval and Renaissance Venice_ (1985); Malanima's Italian prices 1250–1860                                                                             | High: the spec's own example is a ducat of 1500                                             |
| **Spanish maravedí and real; real de a ocho (1497)**                                                                                                                                                                                  | US dollar (Coinage Act 1792, "the value of a Spanish milled dollar"), the Mexican peso, the peseta              | Hamilton, _American Treasure and the Price Revolution_ (1501–1650) and his Valencia, Aragon and Navarre volume (1351–1500)                                                                       | High: links three current currencies                                                        |
| **Pound Scots** (`X-GBS`, to 1707; added 2026-12-11, R-040)                                                                                                                                                                           | GBP at 12:1 (a convention from 1603, carried on after the Union of 1707; R-040)                                 | Gibson and Smout, _Prices, Food and Wages in Scotland 1550–1780_                                                                                                                                 | Medium: a conventional ratio (tier B), not a legal one                                      |
| **Rhenish gulden and Reichstaler**                                                                                                                                                                                                    | `X-DET`, `X-AHG`                                                                                                | Allen–Unger; Metz for Germany                                                                                                                                                                    | Medium                                                                                      |
| **Ottoman akçe** (`X-OTA`, 1327–1687; added 2026-12-11, R-041)                                                                                                                                                                        | `X-OTK` at 120 akçe to the kuruş, for reading only; both converted by silver (R-041)                            | Pamuk, _A Monetary History of the Ottoman Empire_ (2000) and his Istanbul prices from 1469 (in, 2026-12-24)                                                                                      | Medium                                                                                      |
| **Muscovite denga and kopek** (1534 reform)                                                                                                                                                                                           | `X-RUE` (1704)                                                                                                  | Mironov's prices                                                                                                                                                                                 | Low                                                                                         |
| **Mughal rupee** (`X-INM`, 1540–1835; added 2026-12-11, R-042)                                                                                                                                                                        | INR (1835): about the same weight of silver, so a bullion link                                                  | Habib, _The Agrarian System of Mughal India_; the _Ain-i-Akbari_ (1595) price list                                                                                                               | Medium: takes INR back three centuries                                                      |
| **Japanese ryō and mon** (Tokugawa, 1601)                                                                                                                                                                                             | JPY at 1 yen = 1 ryō for accounts (New Currency Act, 1871); old coins were redeemed at their own prices (R-038) | Osaka rice prices; Miyamoto                                                                                                                                                                      | High: a legal ratio for accounts                                                            |
| **Chinese cash and tael** (wu zhu 118 BCE, kaiyuan tongbao 621, Song paper 1024; cash `X-CNW`, Song to Qing (960–1912), added 2026-12-12 from Peng, and Western Han (80 BCE–8 CE) and high Tang (713–755) by gold, 2026-12-13, R-043) | `X-CNT` (1843)                                                                                                  | Peng Xinwei, _A Monetary History of China_ (rice prices by dynasty); von Glahn, _Fountain of Fortune_                                                                                            | Medium: a second chain to antiquity, by rice                                                |
| **Byzantine nomisma and hyperpyron** (to 1092, then to the 1350s)                                                                                                                                                                     | Venice (the ducat replaced it in the Levant)                                                                    | Hendy; Morrisson and Cheynet                                                                                                                                                                     | Medium: joins 2.5 to the Venetian chain                                                     |
| **Maria Theresa thaler** (`X-ATT`, 1741–1945; added 2026-12-11, R-043)                                                                                                                                                                | The Ethiopian birr (1945), and the Austro-Hungarian gulden (`X-AHG`, 2 gulden to the thaler; check)             | Silver content fixed since 1780; rates to the birr and the rupee in Red Sea and Aden trade; Tschoegl, "Maria Theresa's thaler: a case of international money" (_Eastern Economic Journal_, 2001) | Medium: a trade coin used across Ethiopia, Arabia and East Africa into the mid-20th century |
| **Islamic dinar and dirham** (Abd al-Malik's reform, 696–697)                                                                                                                                                                         | the akçe, Mamluk and Safavid coins (`X-IRQ`)                                                                    | Ashtor, _Histoire des prix et des salaires dans l'Orient médiéval_ (1969)                                                                                                                        | Low: hard to join to today                                                                  |

## 4. Other ancient currencies: worth adding?

Nothing is ruled out (2026-12-05): coarse, `E`-rated conversions are welcome where better data is missing. Verdicts use four tests: a known metal content or a stated ratio to a neighbour; some prices; a quotable source; and
whether people ask about it.

| Currency                                                   | Era                           | Data                                                                                                                                                                       | Verdict                                                                                                                                                                |
| ---------------------------------------------------------- | ----------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Athenian drachma** (6 obols; mina = 100, talent = 6,000) | c. 510–c. 100 BCE             | Silver well known; wages and prices in Loomis, _Wages, Welfare Costs and Inflation in Classical Athens_ (1998); Scheidel's wheat wages                                     | **Add.** Asked about constantly (talents in the Bible and the histories); good data for 5th–4th c. BCE                                                                 |
| **Babylonian silver shekel** (≈ 8.3 g; 60 to the mina)     | c. 2600–100 BCE, by weight    | Laws of Eshnunna and of Hammurabi (prices and wages in silver and barley); the astronomical diaries' prices for Babylon, 385–61 BCE (van der Spek et al., an open dataset) | **Add, by weight.** The longest and densest ancient price series there is                                                                                              |
| **Persian daric and siglos**                               | c. 520–330 BCE                | Weights known; ratio 20 sigloi to the daric                                                                                                                                | **Added** 2026-12-15 (R-024): the siglos `X-XPS` by its silver (5.4–5.6 g, 97–98% then 94–95%), beside the daric `X-XPD`                                               |
| **Ptolemaic drachma** (silver, then copper)                | 305–30 BCE                    | Copper inflation in the papyri; von Reden, _Money in Ptolemaic Egypt_ (2007)                                                                                               | **Maybe:** an inflation episode, hard units                                                                                                                            |
| **Egyptian deben** (a weight of copper, later silver)      | New Kingdom, c. 1550–1070 BCE | Janssen, _Commodity Prices from the Ramessid Period_ (1975), Deir el-Medina                                                                                                | **Maybe:** good prices, a unit of account rather than coin                                                                                                             |
| **Lydian electrum stater**                                 | c. 630–550 BCE                | The first coins; gold:silver mix varies                                                                                                                                    | **Added** 2026-12-15 (R-024): `X-XLY`, electrum by its gold and silver (E), then Croesus’s gold (D); display-only link to the daric                                    |
| **Seleucid, Parthian and Sasanian drachms**                | 312 BCE–651 CE                | Weights; few prices                                                                                                                                                        | **Added** 2026-12-15 (R-024): the Seleucid drachm `X-XSE` (Attic 4.31 g) and the Parthian `X-XPA` (3.5–4.2 g), D, linked for display to the Attic and Sasanian drachms |
| **Carthaginian shekel; Celtic staters**                    | 4th–1st c. BCE                | Few prices                                                                                                                                                                 | **Maybe:** by weight (E)                                                                                                                                               |
| **Mauryan and Kushan coins; Gupta dinar**                  | 3rd c. BCE–6th c. CE          | Weights; prices rare                                                                                                                                                       | **Added:** Kushan `X-INK`, Gupta `X-ING`, and 2026-12-15 (R-024) the punch-marked kārṣāpaṇa `X-INA` (3.3 g of silver, c. 600 BCE–1 BCE), D                             |
| **Qin ban liang, Han wu zhu**                              | 221 BCE on                    | Rice and grain prices in Peng                                                                                                                                              | **Add** as the start of the Chinese chain (3); wu zhu in `X-CNW` by gold, 80 BCE–8 CE (2026-12-13)                                                                     |
| **Aksumite gold**                                          | 3rd–7th c.                    | Very few prices                                                                                                                                                            | **Maybe:** by gold weight against the solidus (E)                                                                                                                      |

## 5. Commodities and commodity money (deferred 2026-12-05)

**Deferred,** except gold and silver: no other commodity as something to convert from or to (wheat, priced items
such as tulips or an acre of land, commodity money). **In scope (2026-12-05):** `XAU` and `XAG` (5.1). **Still needed now:** the series the spine
uses internally as bridges, under §1 Methods and §2: silver and gold prices, the gold:silver ratio, grain prices and
wages. The notes below are kept for when this is picked up.

Two different things: **measures** (gold, silver, wheat, wages), which every deep conversion needs as a bridge or a
result, and **commodity money** (cowries, cacao), which people ask about and which can sometimes be joined to a currency.

### 5.1 Measures

- [x] **Gold and silver as currencies** (`XAU`, `XAG`; done 2026-12-06, `scripts/data/sources/bullion.ts`). A troy
      ounce of either converts from and to anything. No price index of their own: an ounce moves through time only
      as money (sold in its year, or bought in its year), so one method of the two works each way. Current rates:
      Frankfurter quotes both. Yearly prices:
  - Gold 1789–1796 and 1821–1878 through sterling (the guinea's gold, 1717), 1879–1932 at $20.67, 1934–1959 at $35
    (statutes, B); 1797–1820 at gold's market price in paper pounds (Tooke, Cannan; B–D, R-066); 1960 on, the World
    Bank's monthly prices (CC BY 4.0, A). Not 1933 (the price was moved).
  - Silver 1837–1911 from the US Mint's report through sterling (B); 1960 on, the World Bank (A).
  - [x] **Silver 1912–1959** (done 2026-12-06, `bullion.ts` `SILVER_NY`): New York averages from the Mint's
        reports for 1950 (p. 72, 1912–1949; "official" prices from 1945, not the 1947 report's bid–asked mean) and
        1961 (table 25, p. 37), B; every year checked against the page images (research: `m5/gold-silver.md`).
  - [ ] **Silver before 1837.** Done for 1789–1836: the pound's gold × the year's ratio (Soetbeer, Mint report 1912
        p. 291), C; in 1797–1820 gold's paper price × the ratio (R-066, done 2026-12-10). Still open: before 1789.
  - [ ] **Gold before 1789** (the pound's series starts then). 1797–1820 done 2026-12-10 (R-066): gold's market
        price in paper pounds, from Tooke and Cannan (`m5/gold-silver.md` §2b, §4), B–D.
  - [ ] **Gold:silver ratio** by period, which also links the gold and silver spines (2.5, 2.4). Have: 301 and
        350–650 CE (anchors), 1789–1836 yearly (Soetbeer). Sourced in `m5/gold-silver.md` and not yet used:
        Soetbeer yearly from 1687 and 20-year means from 1501 (Laughlin 1895, p. 220), English mint ratios of
        1344–1464 (Wikipedia), ancient points. MeasuringWorth's gold price from 1257 stays validation only.
        The book checker can force OCR on given pages (`ocrPages`) for scans whose own text garbles a table.
- [ ] **Wheat** (and barley for Mesopotamia, rice for China and Japan) as a measure: "what it bought in grain". The
      common denominator from Babylon to today. Today's price: FAO or the World Bank's commodity prices ("Pink Sheet").
- [ ] **A day's unskilled wage** (§1, Methods).
- [ ] **Copper:** only as the bridge for bronze coins (the as, Chinese cash, the deben). Not as a result.

### 5.2 Commodity money: evaluated

| Commodity                                                                                                                                                                                    | Where and when                                                                       | Joins a currency?                                                                                                                                                                                                                                                                                                                                                                                                      | Verdict                                                                                                               |
| -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------- |
| **Cowrie shells**                                                                                                                                                                            | Shang China; Indian Ocean; West Africa to the early 20th c.                          | Yes: Hogendorn and Johnson, _The Shell Money of the Slave Trade_ (1986), give cowries per pound sterling over the 18th–19th c.                                                                                                                                                                                                                                                                                         | **Add**, with care in the notes about the trade they financed                                                         |
| **Manillas** (brass bracelets)                                                                                                                                                               | West Africa, 15th c. to 1949                                                         | Yes: redeemed for British West African pounds in 1948–49, at stated rates                                                                                                                                                                                                                                                                                                                                              | **Add**: a legal exit to a currency already in the catalog                                                            |
| **Cacao beans**                                                                                                                                                                              | Aztec and colonial Mexico                                                            | A Tlaxcala price list of 1545 (Nahuatl) gives prices in beans; colonial rates in reales                                                                                                                                                                                                                                                                                                                                | **Add**: well documented and often asked about                                                                        |
| **Cloaks, axe-money, coca, boards, cotton cloth, sugar, clam beads**                                                                                                                         | The Americas, late 15th c. to 1897                                                   | Yes: added 2026-12-29 ([R-136 §35](investigations/R-136-silver-pesos/REPORT.md))                                                                                                                                                                                                                                                                                                                                       |
| **The Quijos’ bone-bead strings**                                                                                                                                                            | East of Quito, 1577–1604                                                             | Yes: added 2026-12-31 ([R-136, axe-money](investigations/R-136-silver-pesos/axe-money.md))                                                                                                                                                                                                                                                                                                                             |
| **The Pastos’ fathoms of bone beads**                                                                                                                                                        | Southern Colombia, 1558–71                                                           | Yes: added 2026-12-31 ([R-136, axe-money](investigations/R-136-silver-pesos/axe-money.md))                                                                                                                                                                                                                                                                                                                             |
| **Indian corn, bucks and deerskins, dentalium, pearls, Brazil's sugar and cloth**                                                                                                            | The Americas, 1595–1851                                                              | Yes: added 2026-12-29 ([R-136 §36](investigations/R-136-silver-pesos/REPORT.md))                                                                                                                                                                                                                                                                                                                                       |
| **The Creek trade's chalk, Franklin's money, Pará's cacao**                                                                                                                                  | The Americas, 1723–97                                                                | Yes: added 2026-12-29 ([R-136 §37](investigations/R-136-silver-pesos/REPORT.md))                                                                                                                                                                                                                                                                                                                                       |
| **Carolina's trade deerskins, Chumash beads**                                                                                                                                                | The Americas, 1716–1823                                                              | Yes: added 2026-12-29 ([R-136 §38](investigations/R-136-silver-pesos/REPORT.md))                                                                                                                                                                                                                                                                                                                                       |
| **Tobacco** (Virginia, Maryland)                                                                                                                                                             | 1619–18th c., legal tender and tobacco notes                                         | Yes: statutes rate it in shillings                                                                                                                                                                                                                                                                                                                                                                                     | **Added** 2026-12-24 (`X-VAT`, `X-MDT`, R-142)                                                                        |
| **Wampum**                                                                                                                                                                                   | New England, legal tender c. 1637–1661                                               | Yes: Massachusetts rated beads per penny (check the years and rates)                                                                                                                                                                                                                                                                                                                                                   | **Add** if the statutes can be quoted                                                                                 |
| **Made Beaver** (Hudson's Bay Company)                                                                                                                                                       | 18th–19th c. unit of account                                                         | Yes: the company's standards of trade                                                                                                                                                                                                                                                                                                                                                                                  | **Maybe:** documented, narrow                                                                                         |
| **Vaðmál and the cow-value (kúgildi)**                                                                                                                                                       | Iceland, from the Grágás law                                                         | Law gives equivalences in silver and cloth                                                                                                                                                                                                                                                                                                                                                                             | **Maybe**                                                                                                             |
| **Cattle** (Homeric oxen)                                                                                                                                                                    | Iliad: armour worth 100 oxen against 9                                               | No money to join                                                                                                                                                                                                                                                                                                                                                                                                       | **Maybe:** through early Roman fines restated in asses (an ox at 100 asses, a sheep at 10; check) (E)                 |
| **Salt**                                                                                                                                                                                     | "Salary" etymology is mostly folk tale; salt bars in Ethiopia (amole) to the 20th c. | Ethiopian amole has some rates to the Maria Theresa thaler                                                                                                                                                                                                                                                                                                                                                             | **Maybe:** the amole, by its rates to the Maria Theresa thaler (E)                                                    |
| **Tulip bulbs** (and, by the same route, **an acre of land** per region: English farmland from Clark 2002, US farmland from the USDA, a Roman iugerum from Columella; never one global acre) | Dutch Republic, the mania of 1634–37 and after                                       | Already priced in guilders (`NLG`, prices from 1499), so a bulb converts once it has a price: Thompson, "The tulipmania: fact or artifact?" (_Public Choice_, 2007) indexes the contract prices; Garber, _Famous First Bubbles_ (2000) and Goldgar, _Tulipmania_ (2007) give single sales and later prices. Contracts of 1637 were mostly never paid (Haarlem let buyers settle for a small fraction; check the share) | **Add** as priced items, not money: "a Semper Augustus bulb, 1637" → guilders → today, rated D for the mania's prices |
| **Hacksilver** (Viking)                                                                                                                                                                      | 9th–11th c., by weight                                                               | Silver weight only                                                                                                                                                                                                                                                                                                                                                                                                     | **Maybe:** the silver measure under its Norse weights (the eyrir) (E)                                                 |
| **Rai stones** (Yap)                                                                                                                                                                         | Prices not quantifiable                                                              | No                                                                                                                                                                                                                                                                                                                                                                                                                     | **Maybe:** an entry that explains why no figure is possible; nothing to convert                                       |
| **Tea bricks, iron bars, Katanga crosses, Kissi pennies**                                                                                                                                    | 19th–20th c.                                                                         | Scattered                                                                                                                                                                                                                                                                                                                                                                                                              | **Maybe:** where a colonial rate to a currency can be quoted (E)                                                      |

## 6. Order of work

1. §1 years before 1000 and BCE; ranges; sparse series. Nothing ancient can ship without them.
2. `XAU` and `XAG` (5.1): done, except silver 1912–1959 and the gold:silver ratio.
3. 2.1: Clark's English index to 1209. Biggest gain for the least work, but the Bank of England's data is
   validation only (2.1): needs another source.
4. 2.2: Allen–Unger and Clio Infra's silver contents; then the livre tournois, ducat, Spanish real and ryō (legal links).
   Done 2026-12-07: the livre tournois (1258–1795, to the franc); the Dutch guilder's silver, 1450–1791, from
   Allen–Unger (van Zanden's Amsterdam series; within 1% of Wikipedia's 1434, 1541 and 1680 figures, within 3% of
   the 1792 dollar rate; C before 1540); `X-XVD` (3.545 g of 99.47% gold, 1284–1797) and `X-XSD` (25.561,
   24.809 and 24.443 g of silver from 1497, 1728 and 1772; £0.2228 in 1750, near the usual 4s 6d), from Wikipedia.
   Done 2026-12-10 (R-038): the ryō (`X-JPR`, 1601–1871) by the gold in its koban, issue by issue (Japanese
   Wikipedia, agreeing with Ueda), C; its 1871 one-for-one link to the yen shown only, as old coins were redeemed by
   their metal; bu and shu as sub-units. Then the silver monme (`X-JPM`, 1601–1868) by its chōgin's silver, C, and the
   copper mon (`X-JPC`), shown without a conversion until 2026-12-25, then by gold's price in cash (1336–1543 and some years to 1590, D and E), at prices in silver (most of 1605–93, D and E), Edo's market rate to the ryō (most of 1694–1867, C from 1719), Tokyo's (1868–70, D), and 10,000 to the yen from 1871. The monme moves through time by Japan's
   prices (R-067, R-068): the Mitsui house's goods, Kyoto's alone 1741–1762 and 1791–1817 (D), then with rice in Kyoto,
   Osaka and Edo to 1870 (C). (Allen–Unger's "Osaka Ryo" of 12.9 g in 1600 can't be grams of silver a
   ryō, against Wikipedia's official 50 monme, about 187 g, and isn't used.) Not done: the Shanghai tael before 1857 (Allen–Unger's is a general tael
   of 37.3 g, 6% off the 1857 dollar rate).
   Gold against silver, 1344–1788 (done 2026-12-07): England's mint ratios 1344 (the Continent's 11), 1351, 1412
   and 1464 from Wikipedia ("Pound sterling", D); Soetbeer's 20-year averages 1501–1686 from Laughlin (1895,
   Appendix II.A, page-checked heading, C); Soetbeer's yearly figures 1687–1788 from the Mint's 1912 report (C), every
   one found in the page's OCR. Checks: gold at £4.23 an ounce in 1717 against Newton's £4.25; a ducat at 4s 4d in
   1500 and 9s 2d in 1750. Still no ratio for 651–1343, so gold coins (the solidus, the ducat before 1344) can't meet
   silver money or wheat then. The 1790 hole (no sterling–dollar rate that year) is filled: a year a yearly series
   leaves empty now takes a point whose span covers it (history.ts pointAt, never estimated between points), and the
   pound's silver and Soetbeer's ratios run to 1791 for it; only GBP and XAU 1790 are affected. Decided 2026-12-07: "by weight of metal" values the pound by gold from 1717 (Newton's guinea; gold
   by law from 1816) to 1931, though its figures before 1789 are in silver; before 1717, by silver. `Currency.goldStandard`
   (overrides.ts) carries the years and a note, which the explanation shows on the metal step. It applies only where
   the data is in silver (1717–1788), so a pound of 1900 is still paper and isn't offered the method.
5. 2.7 then 2.6: the denarius and Diocletian, with wheat and wages. The end the user cares about. Started
   (2026-12-06): the denarius by weight of silver, and the method that carries it (§1).
6. 2.5, 2.4, 2.3: fill the middle (gold solidus, Frankish denier, English penny). At this point the chain is unbroken.
7. 4: the drachma and shekel. Started 2026-12-07: `X-XAR` (c. 510–100 BCE, 4.31 g of silver on the Attic
   standard, C; wheat c. 404 BCE at 5½ drachmas a medimnos of 51.84 L (3 before R-052) and a labourer's third of a drachma a day before
   431 BCE, both D) and `X-XBS` (c. 2100–61 BCE, a weight of 8.4 g, C; Hammurabi's ten shekels a year, D), all from
   Wikipedia. Barley done the same day: `X-XBL` and an "in barley" method, with van der Spek's CC0 Babylonian
   prices, 582–61 BCE (each year's median; B from 385 BCE, C before; years without a price E) and the World Bank's
   barley to 2019 (61.78 kg a hectolitre). Left: Loomis's Athenian prices (copyright, print). The Ur III and Eshnunna wages were added 2026-12-14 (R-034).
8. The maybes in 4, rated `E`, as data turns up: none of them blocks continuity.
9. Deferred: the rest of §5 and priced items (other commodities, tulips, land).

**Continuity check in `pnpm data:validate`** (done 2026-12-07, `checkContinuity`; no gaps: the denarius to 388, the
solidus 312–1092, the English penny 765–1208, then sterling): for each year from −210 to today, list the currencies valid that
year that convert to today by any method; fail if a year has none.

**Lineage of older money (2026-12-07).** Links only where value carried over, each with a checked quote
(`ANCIENT_LINK_QUOTES`, lineage.ts): converting links `X-XEP` → `GBP` (1209, 240) and `X-XSD` → `MXP` (1822,
par), both B; shown but not converted through (`informational`), `X-XSD` → `USD` (1792, par, B; it outlived the
link), `X-XRD` → `X-XRS` (c. 312, 275,000 denarii, D), `X-XAR` → `X-XRD` (146 BCE, par, D) and
`X-XFD` → `X-XEP` (c. 765, par, D). Informational links no longer make yearly rates in the build. Not linked:
the denarius to the denier (a name passed on, centuries and grams apart), the denier to the livre tournois
(240 deniers, but not the Carolingian denier's), the shekel (Josephus's half-shekel of two drachmas is the Tyrian
one, not the Babylonian 8.4 g), the solidus after 1092 (its successor, the hyperpyron, isn't in the catalog), the
ducat (Venice's end in 1797 has no successor in the catalog).
Added the same day to close gaps in the lineage: `X-XBH` (gold, 1092–1352: 4.45 g at 20.5 carats, 18 under
Nicaea, 15 under Michael VIII, 12 from Andronikos II; C/D) and `X-XVL` (silver: 4.30 g in 1578 and 2.43 g in
1739 from the scudo of 30.1 g at 7 and 12.4 lire, 2.4 g from 1750 to 1848; C/B), all from Wikipedia. Links, shown
only: solidus → hyperpyron (1092, about 8 to one, worked out from their gold, D), ducat → Venetian lira (22 lire to
the zecchino after 1750, B), Venetian lira → Italian lira (0.5116, 1848, B). Checks: a ducat of 1780 is 21.6 lire;
a lira of 1840 is 0.529 francs. The stavraton was not added then, since Wikipedia gives its weight but not its
fineness; it was added 2026-12-13 (R-050, `X-XBT`, 1367–1453) from DOC 5's weights and assays, and the hyperpyron
re-based on DOC 5's weights and Morrisson and Cheynet's Table 2. Not added: the Venetian lira before 1578 (its figures before then are in gold ducats).
Then, the same day: the Venetian lira back to 1200 from the grosso of 2.1 g (26 piccoli in 1200, 32 in 1284, 48 in
1350; C) and the ducat at 6.2 lire in 1472 (a point in ducats); `X-XFF` (3.499 g of gold, 1252–1533, B) and
`X-XRG` (3.54 g at 98% in 1354, 3.51 g at 79% by 1419, 3.240 g at 77% by 1626; C), from Wikipedia ("Florin");
links, shown only, florin → ducat (1284, par) and florin → Rhenish gulden (1354, par); and gold against silver in
1284, 10.7, from Venice's ducat at 18 grossi of 2.1 g (D), so gold money meets silver money from 1284, not 1344.
Still empty: the Venetian lira 1351–1471 and 1473–1577, the Rhenish gulden 1420–1625 (figures more than 100 years
apart, or in different metals).
Then, harder data from Allen–Unger (CC0) in place of scattered points:

- Gold against silver, 1252–1499: yearly, from the florin's price in silver in Florence (Cipolla, "Florentine
  Florin") over its 3.499 g of gold (C). It replaces Venice's 1284 point and England's four mint ratios (1344, 1351,
  1412, 1464; `wiki-pound-ratios` removed): Florence's is a market price every year, England's were legal ratios and
  run up to 21% off it (12.5 in 1412 against 10.3). Checks: 10.6 in 1284 against Venice's 10.7; 10.4 in 1499 against
  Soetbeer's 10.75 for 1501–1520. Gold now meets silver from 1252. **1291–1323 replaced 2026-12-17 (R-077):** the
  florin's price in English pence, gros tournois and Venetian grossi gives 11.4 (1292) to 14.4 (1309–1323), against
  Florence's 10.0–10.8. **1350–1374 replaced 2026-12-17 (R-105):** the florin's price in soldi (Zanetti, 1775) over
  the lira gives 11.17 (1352–1353), 11.34 (1355) and 10.83 (1370), against Cipolla's 9.4. Still open: 1337–1349,
  where the florin is about 19% low in sterling (it was overvalued in England). The livre tournois in 1350–1374
  (R-110, 2026-12-18): no change to its values; 1361–1374 fits Spufford's quotations, and 1349–1351 are now C, as
  1352–1360 were.
- The Venetian lira, 1390–1471 and 1473–1577, from Malanima ("Venetian Lire", C; replaced since, by Papadopoli to 1471 and, on 2026-12-25, by Buscemi and Ridolfi's table, R-153). Not before 1390: there it runs about
  40% above the lira the grosso implies (14.8 g in 1350 against 10.5 g). 1351–1389 is estimated (E).
- `X-XFL`, the Florentine (Tuscan) lira, 1252–1826, from Malanima ("Florentine Lira", C): 35.0 g in 1252, when the
  florin was "equal to the lira" (the app: 1.07); 3.80 g from 1791, against Wikipedia's 3.78 g in 1803. **1320–1336
  from the florin's price in soldi (2026-12-17, R-105):** 15.37 g (1322) to 16.80 g (1331), Zanetti over the app's
  ratio, in place of Malanima's 12.8 g and 14.4 g; joined at E between.
- `X-XTF`, the Tuscan fiorino, 1826–1859: 1⅔ lire of 3.78 g = 6.3 g, and at its end 1.4 Italian lire of 4.5 g,
  also 6.3 g (C). Links, shown only: Florentine lira → fiorino (1826, 1⅔), fiorino → Italian lira (1859, 1.4).
- The Rhenish gulden's 1559 standard, 2.50 g of fine gold, "minted until the 18th century", runs 1559–1626 (B), in
  place of the lone 1626 figure. Its 1420–1558 stays empty: the silver Guldengroschen was its "equivalent
  denomination value in silver" (1486, 1524), but points in silver don't join the gold points either side.
  More gaps filled after a scan of every older currency's own years:
- Gold against silver from 1147, not 1252: 10.3 in 1147 (French crusaders' exchange at Constantinople, Odo of Deuil)
  and 11.9 in 1190 (the accord of Frederick I and Isaac II), both from Morrisson, "Byzantine money" (2002), p. 965,
  D; 1148–1251 estimated (E). The hyperpyron meets silver money, and the penny gold, from 1147. 651–1146 stays empty:
  the miliaresion's tariff is no metal ratio (m5/byzantine-gold.md §D).
- (Replaced 2026-12-25 for 1579–1749 by Buscemi and Ridolfi's table, R-153.) The Venetian lira, 1601–1738 and 1740–1749, from Malanima (4.3 g in 1601 matches the scudo's 4.30 g of 1578; 2.38 g
  in 1738 against 2.43 g in 1739); 1579–1600 estimated, since Malanima's 5.0 g there is 16% above 1578's figure. No
  year of the lira is empty now.
- The guilder from 1434: Wikipedia's gulden of 32.6 g (`wiki-guilder`), within 0.6% of Allen–Unger's 32.4 g from 1450;
  1435–1449 estimated.
  Still open: the Rhenish gulden's 1420–1558; gold against silver 651–1146; the penny's estimated stretches (797–850,
  940–988, 1088–1128 and others).
  Then: the Rhenish gulden in full, 1354–1626, from German Wikipedia ("Rheinischer Gulden", a checked web document,
  `dewiki-rhgulden`): 3.469 g in 1354, 3.396 g from 1386, 3.322 g from 1399, 3.248 g from 1409, 2.952 g by 1417,
  19 carats 1420–1489 (2.80–2.723 g), 2.527 g from 1490; the ordinances' ideal weights (C), agreeing with English
  Wikipedia's 1354, 1419 and 1559 figures. Gold against silver c. 500–330 BCE, 13.1 (12.7–13.8), from the Persian daric
  of 8.4 g at 20 sigloi of 5.40–5.60 g (D; `wiki-daric`), so the drachma and the shekel meet gold in those years. The
  penny of c. 1052, Edward the Confessor's heavy Expanding Cross, 1.65–1.69 g (Lyon 2006, p. 236; D). Not usable: the
  mancus (4.25 g of gold, "or a unit of account of thirty silver pence"): with the penny's silver it implies 1.5 to 10.9,
  since 30 pence stayed its book value while the penny was debased, so no metal ratio. Still estimated: the penny's
  797–850, 940–988 and 1088–1128 (no quotable figure in the sources read).
  Gold against silver 698–1065 from the Islamic world (scripts/data/sources/mmie.ts) is CHECK ONLY, not shipped:
  Measuring the Medieval Islamic Economy (Western University) has no licence, and Western's terms forbid re-using its
  content "without the express prior written permission of Western" (decided 2026-12-07; the project's contact is
  maya@uwo.ca, if permission is wanted). From Ashtor's and Goitein's dinar–dirham rates and the coins' assays it gives
  10.5–13.0 for six periods 698–1065; a golden test, run where its files are cached, checks that this stays between the
  ratios shipped either side (14.4 to 650, 10.3 in 1147). 651–1146 stays without a shipped ratio.
  **698–983 shipped 2026-12-15 (R-032, the user's decision):** from Ashtor (1976), D: his own 1:8.5 (Umayyads)
  and 1:8.4 (early Abbasids), p. 84, then the dinar's rate in dirhams implied by his revenue tables, pp. 172–174
  (786–809 14.6, 819 13.6 (11.1–16.1), 870 18.1, 879–905 10.5, 959–983 11.1), at the app's dinar and dirham. 651–697
  joins 650 (E). Silver money now reaches gold wages and wheat to 983. **1005–1145 from the Cairo Geniza**
  (Goitein 1967, App. D: four prices of full silver in dinars, E), so no year of 651–1146 is without a ratio.
  And Rome (`wiki-aureus`): the treasury's 1 to 12 in the 3rd century BCE (300–202 BCE), and the aureus at 25 denarii:
  11.7 (10.9–12.5) for 46 BCE–63 CE, from Caesar's aureus of about 8 g and Augustus's 7.79 g against the denarius's
  3.5–3.9 g of silver; 10.0 (8.9–11.6) for 64–99, Nero's aureus of 7.3 g against denarii of 3.24–3.4 g at 80–100%. All D,
  being tariffs. Not 100–300: the 25 held "during the 1st and 2nd centuries" while the denarius lost its silver, so
  by 160 it would imply 7.4, no metal ratio. **Filled 2026-12-15 (R-033), E:** 189–49 BCE from the Aetolian treaty,
  Sulla's aureus and Caesar's Gallic gold, and 100–295 CE from the tariff at the denarius's full silver weight, not
  a market price; also 680–500 BCE from Babylonia and Anatolia (Ross and Bettenay), so the Lydian stater converts.
  Before 680 BCE (2026-12-16): Mesopotamia's best gold a period with its range, E, and Ur III at 10 from NBC 6641,
  D; gaps remain where periods are more than 100 years apart. Gelb (Akkad dynasty) and Kleber 2016 (Kassite and
  post-Kassite red gold) closed 2298–2112 and 1224–1035 BCE; 1756–1451 and 942–681 BCE are bridged at E (9 and
  12), as no source records a price there. Gold now has a silver price from 2450 BCE on.
  A labourer's day in England, 1342–1350 (`wiki-statute-labourers`): 1½ pence in summer without food, a mason's
  servant's wage as the Statute of Labourers (1351) held it to 1346's (Wikipedia's translation of the schedule). D, being
  a summer ceiling. A pound of 1346 is 160 days; a day's 1.8 g of silver bought about 5 litres of wheat. It doesn't
  join the serjeant's penny of 1164 (a different currency) or reach past 1350: English wages for 1351–1914 are still
  open (Clark's and Phelps Brown–Hopkins's series have no open licence).
