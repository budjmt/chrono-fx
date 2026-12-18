# R-102: report

## Method

The app's yearly prices (`cpi`) for the 18 economies of the Macrohistory database were compared with its `cpi`
column, 1871–1949: each year's inflation in both, and the change in level over five spans. Where Clio Infra is the
app's source and the two disagree by much, a third series was looked for. Figures are in
[data/years-vs-macrohistory.txt](data/years-vs-macrohistory.txt) and
[data/drift-vs-macrohistory.txt](data/drift-vs-macrohistory.txt) (**derived**; the database's own figures are not
committed, because of its licence).

## Found

**Clio Infra follows the same series as Macrohistory for most of these economies.** Its yearly inflation differs
by under 2 points a year on average (root mean square) for Canada, Finland, France, Italy, Portugal and the
United States, 2.6 for Japan, and 3–4 for Denmark and the Netherlands. Change in level over 1870–1950, the app's against
Macrohistory's:

| Economy     | 1870–1900 | 1900–1913 | 1913–1929 | 1929–1950 | 1870–1950 |
| ----------- | --------- | --------- | --------- | --------- | --------- |
| Switzerland | +115%     | −14%      | −3%       | −7%       | +67%      |
| Spain       | −12%      | −10%      | −1%       | −17%      | −34%      |
| Japan       | −20%      | 0%        | 0%        | −1%       | −21%      |
| Australia   | −11%      | −3%       | +1%       | −8%       | −20%      |
| Germany     | +12%      | +8%       | −3%       | 0%        | +17%      |
| Netherlands | −13%      | −4%       | 0%        | 0%        | −16%      |
| Denmark     | +15%      | −5%       | +2%       | −2%       | +9%       |

The other eleven are within 10% over the whole span (Belgium and Ireland have too little overlap).

### Switzerland, 1850–1913: Clio Infra is wrong

Clio's Swiss prices rise steadily, 1.78 times from 1870 to 1913. Macrohistory's fall to 1886 and end at 0.96 times
1870, as prices did across Europe in 1873–96. The Federal Statistical Office's table (Historical Statistics of
Switzerland, T 5.1.1, consumer prices "1804–1913 nach Föllmi", 1914 = 100) settles it: 100.3 in 1870, 75.4 in
1885, 99.9 in 1913. Its wholesale index (Projer) agrees in direction. On 1914 = 100:

| Year | App (Clio Infra) | Federal Statistical Office |
| ---- | ---------------- | -------------------------- |
| 1850 | 36.9             | 67.2                       |
| 1870 | 56.1             | 100.3                      |
| 1885 | 68.0             | 75.4                       |
| 1900 | 91.5             | 83.0                       |
| 1913 | 100.0            | 99.9                       |
| 1918 | 201.6            | 204.0                      |
| 1925 | 165.3            | 168.2                      |

From 1914 the two agree within 2%. Before, the app makes a franc of 1870 worth about 79% more today than the
office's index does, and one of 1850 about 82% more. The office's series also starts in 1804, where the app's starts
in 1850. [data/hsso-ch-prices.csv](data/hsso-ch-prices.csv) has both its columns, 1804–1925.

The table's sources (its notes): Gross et al. (1982), _Reallöhne schweizerischer Industriearbeiter von 1890 bis
1921_; Projer (1990), _Die schweizerischen Grosshandelspreise 1806–1928_; BIGA (1932); Föllmi (2001), _Die Messung
der Preisbewegung in der Schweiz – Landesindex der Konsumentenpreise 1800–2000_.

### The rest: two defensible series, not settled

- **Spain** (all Clio to 1949): years apart by over 10 points in 1896–98, 1915, 1918 (Clio +12%, Macrohistory +45%),
  1921–22 and 1943. Macrohistory's Spanish prices are from Spanish historical statistics; Clio's source for Spain was
  not found in its file. A third series (the _Estadísticas históricas de España_) would settle it.
- **Japan 1871:** −33% against −16%; early Meiji, both rough.
- **Australia 1874–1891 and 1920–21, the Netherlands 1876, Germany 1871–73 and 1917–20** (Germany's from 1873 are
  the Bundesbank's and the Reich statistical office's, not Clio's): single years apart.

## Proposal (for the user)

1. **Switzerland:** replace `cpi.CH` before 1914 with the Federal Statistical Office's consumer prices (Föllmi),
   1804–1913, joined at 1914, tier B (an official compilation; C before 1850 if the user prefers). The app's Swiss
   prices would start in 1804 instead of 1850.
2. **Spain:** a follow-up task, to find the source of each series and a third one.
3. **A test:** a check in the pipeline that compares `cpi` with Macrohistory where they overlap and fails on a
   drift over 25% in any span (m0-data-sources.md already plans this use of the database).

## Not done

Economies outside Macrohistory's 18. The League of Nations' yearbooks (1913–1944, in `.cache/books/`) could check
those, but their text layers are poor OCR; that is transcription work for Codex.

## Exchange rates (2026-12-17, a first look)

The same comparison for exchange rates (Macrohistory's `xrusd`, 15 currencies, 1871–1949, years more than 10
points apart) is not a usable check as it stands. Most differences are a year out of step: Sweden and Norway in
1931–34 (the app's +37–40% falls in 1932, Macrohistory's +44–45% in 1931), which suggests Macrohistory gives
end-of-year rates where the app gives yearly averages (an inference, not checked in its documentation). Others are
Macrohistory's own: sterling up 34% in 1946 and 20% in 1947, when it was fixed at $4.03; the lira up 1,044% in
1942. And some are choices the app made on purpose: Japan 1947–48 at parallel-market rates (Reinhart–Rogoff), where
Macrohistory has the official ones. Australia, Finland and Portugal agree in every year. No change proposed.

## Beyond Macrohistory: the League of Nations' cost-of-living tables (2026-12-17)

Read from the page images (the text layers are scrambled by column): _Statistical Year-Book 1929_, Table 109 (p.
241, July of each year, 1914–1929), and _1938/39_, Table 122 (pp. 234–236, yearly averages, 1928–1938, on 1929 =
100). Each compared with the app's prices on the same base.

- **Clio follows the League's series:** Peru (to the unit, 1914–1938), Colombia (1923–29), Argentina (1928–38,
  except 1933: 88 against 83) and Brazil (1928–37). Egypt from 1920 (its 1921–38 are already the League's).
- **Egypt 1915–1919:** Clio falls 16% in 1915 and stays below Cairo's index until 1920 (1916: 101 against 118, on
  1914 = 100). Cairo's figures are July ones; open.
- **India:** Clio is not Bombay's index: 137 against 167 in 1929 (1914 = 100), and flat in 1935–38 where Bombay
  rises 6%. Bombay is one city; which index Clio follows is not known. Open.
- **China 1934–37:** Clio is 6–7% above Shanghai's index in 1934–36 and jumps to 159 in 1937, against 122 (1929 =
  100); 1938 agrees again (137 against 139). Clio's 1937 looks wrong; open.
- **Turkey:** Clio's and the BIS's figures run 6–10% above Istanbul's index in 1930–38; open.
- **Chile: an error in how the app read the BIS series, now fixed.** BIS prints its index levels to one or two
  digits where they are tiny (Chile's 1928–1932 are all 5E-07, 1933–35 6E-07), so the app's Chilean prices moved in
  steps of up to 20%. BIS's yearly rates are printed in full; rebuilt from them, Chile's 1928–38 match Santiago's
  index within 0.5% (1933: 129.6 against 129.6; before, 120). `bisCpi` now rebuilds every BIS level with fewer than
  four printed digits from the rates; it changes Chile (1811–1956, up to 7.8%) and, by 0.1% at most, Colombia and
  Israel.
- Greece and Romania take their prices from SEEMHN, not Clio, and were not pursued.

### 1929–1944, from the _Statistical Year-Book 1942/44_ (2026-12-17)

Table 95 (pp. 196–198, yearly averages, 1929 = 100 or a later base), read from the page images, against the app on
the same base.

- **Agree within about 3% in every year:** South Africa (BIS), Uruguay, Peru, Brazil, Argentina to 1940, Egypt to
  1939 (2–3% low in 1940–44).
- **Apart by more than 8% in some years** (app / League):
  - **Venezuela** (Caracas, 1933 = 100): the app is nearly flat to 1941 while Caracas's index rises; 1938 84/96,
    1941 87/95, 1944 105/133. The League's series includes coal and soap.
  - **Mexico** (Mexico City, 1934 = 100, food, fuel and clothing only): 1937 123/139, 1943 228/249; the gap opens in
    1935–37 and holds.
  - **India** (Bombay, 1935 = 100): 1938 97/106, then the app rises past Bombay: 1943 284/230, 1944 277/237.
  - **Cuba** (Havana, 1937 = 100): 1939 101/89, 1940 104/96, 1941 113/123.
  - **Argentina 1941–42:** 105/98, 107/104 (the app is BIS's from 1941).
- Each League series is one city's, and some leave out rent, so none of these is settled by it alone. China is not
  in the 1942/44 table.

