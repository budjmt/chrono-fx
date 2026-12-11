# Alternatives to the Kobe Early Modern Database (2026-12-10)

Searched by Claude Code for openly usable sources of what the Kobe database would give: Edo-period prices, the
market rate between the gold ryō and the silver monme, and a rate for the copper mon. The Kobe request itself is
[OUTREACH.md](../../OUTREACH.md) item 5.

## What the Kobe workbook holds

Re-downloaded `data_180301-en.xlsx` (2018-03-01 edition) to check its headings. Sheet `data`, row 2: "Year", "Date",
"Silver-Gold Exchange Rate Min", "… Max", "Note", "Silver-Bronze Coin Exchange Rate Min", "… Max", "Note", "Rice
Price". Daily, Osaka, 1787–1871 with gaps: about 21,600 days of the gold rate (65 years), 22,100 of the copper rate
(67) and 15,200 of rice (67). The first full day of 1787 reads 57.7–57.9 monme to the ryō and 9.55–9.58 monme to the
kanmon. **Correction:** OUTREACH item 5 said on 2026-12-10 that the workbook had no copper rate. It has one, so
permission would also let the mon convert. Item 5 and its draft are corrected.

## Prices: usable now

- **Allen–Unger (DANS edition, CC0, already a ChronoFX source)** carries the Mitsui Bunko tables of _Trends of Major
  Prices in Early Modern Japan_ (University of Tokyo Press, 1989), by way of Bassino's GPIH file. All prices are in
  silver monme, the year's mean of spring and autumn quotations:
  - **Kyoto (table 6):** miso, sake, salt, soy sauce and vinegar in 1713 and most years 1741–1871; candles,
    firewood, lamp oil and tobacco from 1741; tea 1741–1831. About 104 years each. No rice: Allen–Unger leaves out
    the table's white rice.
  - **Osaka (table 8)** and **Edo (table 7):** 1818–1871, about 54 years each, with Osaka white rice (55 years,
    1713 and 1818–1871).
  - **Osaka 1600–1650:** 41 rows from Kimura, _La revolución de los precios en la cuenca del Pacífico_.
  - Allen–Unger's currencies table converts the monme at a fixed silver content and the ryō at a fixed 4.3 monme ×
    3 g (R-038 VERIFICATION.md), so it gives no market rate.
- **Bassino's GPIH workbook** (`Japan_1710-1871.xls`) is the same Mitsui Bunko tables, with Kyoto white rice for
  1741–1762 and 1791–1871. GPIH states no licence, so Kyoto rice is check-only; the other goods come through
  Allen–Unger.

A basket of the Kyoto goods would give the monme a price index for 1741–1762 and 1791–1871, and Osaka and Edo
would add a check from 1818. Proposed as R-067, and done the same day (see the task).

## Exchange rates: no open source found

- **『読史備要』 (Tokyo Imperial University Historiographical Institute, 1933), pp. 743–773, 「金銀米銭相場一覧」:**
  rice, gold, silver and copper rates for 758–1825. NDL Digital Collections holds it
  (https://dl.ndl.go.jp/pid/3430740), but its manifest answers `"checkResult": "NG"` to an unregistered client, as
  a 1962 book in copyright does. Its permission rule is "ooc", which there means out of commerce (the registered
  readers' service), not out of copyright. Not retried. The text was published by an institution in 1933, so its
  Japanese copyright has probably expired; the restriction is NDL's. A registered reader could read the pages.
- **NDL's research guide** on pre-modern prices
  (https://ndlsearch.ndl.go.jp/rnavi/humanities/post_101127) lists the reference tables: 『日本史資料総覧』 (1986)
  pp. 165–179, 『日本史総覧 4』 (1984) pp. 546–575, 『岩波日本史辞典』 (1999) pp. 1616–1617 (silver per ryō,
  Edo and Osaka, 1652–1867), 『日本歴史大事典 4』 (2001) pp. 308–310. All in copyright: check-only at best.
- **Shinbo Hiroshi's Osaka gold-rate series**, used in a Kobe University paper
  (https://da.lib.kobe-u.ac.jp/da/kernel/81008452/81008452.pdf), appears there only as a chart. Not read further.
- **Japanese Wikipedia** (三貨制度, 両替商) gives only ranges: 1 ryō = 50–64 monme, 3,700–4,800 mon; 1 kanmon = 12–20
  monme.
- **Suzuki, Osaka University discussion paper 22-04-Rev.2**
  (https://www2.econ.osaka-u.ac.jp/econ_society/dp/2204R2.pdf): about the market and official rates; not checked
  for a table. In copyright.

## Conclusion

Prices have an open alternative (Allen–Unger, CC0), so the Kobe request matters chiefly for the two exchange rates.
For those, the candidates are Kobe's permission (item 5) or a registered reader's copy of 『読史備要』's table to
1825. The metal route stays the app's ryō–monme conversion meanwhile.
