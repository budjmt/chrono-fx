# R-171: North Yemen, Algeria, the Mahdist state

Research of 2026-12-25. Nothing here has been integrated. "Image" means the page image was read; "text" means only the text layer or a web text was read.
`D/` stands for `.cache/research/R-171/arabia-north-africa/` (not committed). Figures marked **derived** are arithmetic done here.
The rows are also in `data/arabia-north-africa-*.csv`.

---

## 1. North Yemen's rial, to 1990

### Verdict

**Ready to add, in two parts.**

1. **The paper rial of 1964–90 is YER itself.** Extend YER back to 1964. Do not make a second paper currency.
2. **The silver riyal of 1924–64 is a separate entry**, tied to the Maria Theresa thaler.

Evidence that the paper rial and YER are one currency:

- The IMF's report for 1990 has the northern rial going on through the union. It calls the rial "the currency of the Yemen Arab Republic" and fixes the southern dinar against it. It records no exchange of northern rials for new ones.
- The rate runs on without a break: 9.76 per dollar, then 12.01 from 1990-02-19, before the union of 1990-05-22, and 12.01 after it.
- So "at par in 1990" is not a conversion that a source states. It is an inference: nothing was converted.

### Entry as proposed

| | YER, extended | Silver riyal |
| - | - | - |
| Code | YER | `X-YEM` (unused in the catalogue) |
| Name | Yemeni rial | Yemeni silver riyal |
| Aliases | Yemen Arab Republic rial, North Yemen, YRl | imadi, imadi riyal, ahmadi riyal, Yemen dollar, Mutawakkilite Kingdom of Yemen |
| Issuer | YE | YE |
| Years | from 1964 (now 1990) | 1924–1964 |
| Sub-units | 40 bugsha (buqsha); 100 fils from about 1974 | 40 buqsha |
| Economy | YE, own. South Yemen is already apart as economy YD | YE, no prices found |
| Symbol | none met in the country's own writing | none met |

**In the code today.** `VALIDITY_FIXES` in `scripts/data/lineage.ts` has no entry for YER or YDD. YER starts in 1990 because that is the catalogue's inherited year. A fix to 1964 follows the pattern of SAR (1928) and KMF (1976).
`overrides.ts` treats South Yemen (YD) as an economy that YE succeeds. `map-names.ts` already has "North Yemen" to 1989. `sources/un-ama.ts` reads the UN workbook for South Yemen only.

### Values: rials per US dollar

| Year | Value | Tier | Source |
| - | - | - | - |
| 1964 | 1.40 (**derived**) | D | see below |
| 1965 | 1.4620 (68.4 cents) | B | World Bank 1973, Table 9.2 |
| 1966 | 2.1142 (47.3) | B | same |
| 1967 | 2.0576 (48.6) | B | same |
| 1968 | 3.0769 (32.5) | B | same |
| 1969 | 4.4444 (22.5) | B | same |
| 1970 | 5.6497 (17.7) | B | same |
| 1971 | 5.2083 (19.2) | B | same |
| 1972 | 5.0000 (20.0, up to July) | B | same |
| 1973 | 4.61087 | B | UN workbook, "IMF based exchange rate" |
| 1974–82 | 4.5625 | B | same |
| 1983 | 4.57865 | B | same |
| 1984 | 5.35325 | B | same |
| 1985 | 7.36333 | B | same |
| 1986 | 9.63917 | B | same |
| 1987 | 10.34167 | B | same |
| 1988 | 9.77167 | B | same |
| 1989 | 9.76 | B | same |

**1965–72.** World Bank, *Yemen Arab Republic: economic development*, 1973-06-30, Table 9.2, PDF p. 94, no printed number (image): "FREE MARKET EXCHANGE RATE OF YEMENI RIAL, 1965-72 … Exchange Rate in U.S. cents per Rial … Averages of daily buying rates operative in Sanaa. Sources: Central Bank of Yemen."
Derived: rials per dollar = 100 ÷ cents. These are market rates. Tier B because the Bank repeats the central bank's figures; 1972 covers half the year.
The Bank's 1972 report agrees, p. 7 (image): "17.7 cents in 1970 and 68.4 cents in 1965".

**1973–89.** UN Statistics Division, AMA exchange-rate workbook, row 647, "Yemen Arab Republic (Former)" (data file). It is the IMF's yearly average. Cross-checks:

- World Bank 1986, p. 49 (image): 4.5625 for the years before 1983, then 4.5785 (1983) and 5.3533 (1984).
- World Bank report 7777-YAR vol. II (1989), p. 22 (image): the same to 1984; for 1985–88 it prints 6.414, 8.800, 8.990, 8.990 as the IFS rate, and 7.268, 9.416, 10.206, 9.760 as another.
- World Bank report 9172-YEM (1992), Table 5.1, p. 48 (image): "Ave Official Exch Rate (IFS)" 7.3633, 9.6392, 10.3417, 9.7717, 9.7600 for 1985–89.

The figures for 1985–87 lie above the central bank's own rate. The IMF gives that as 6.485 at the end of 1985 and 8.99 at the end of 1986 (AREAER 1986, p. 545; 1987, p. 531; text). It puts the commercial bank rate then "around YRls 8" and "around YRls 12". So the yearly averages used here are nearer to what trade paid. Year-end 1986 was well above its year's average.

**1964.** Two figures:

- Official, from 1964-05-08: 3 rials to the pound. Schuler, Asia tables (text): "3 Yemeni rials = UK£1, or 1 Yemeni rial = approx. US$0.93 = 0.892427g gold". Derived: 1 ÷ 0.93 = 1.075 rials per dollar. Tier C.
- Market. World Bank report EMA-25a (1970-10-16), p. 35 (image): "By the beginning of 1970 the price of foreign exchange had increased to four times its level in 1964". Derived: (100 ÷ 17.8) ÷ 4 = 1.40, with 17.8 cents for the first quarter of 1970 from Table 9.2. Tier D.

The market figure is recommended, with the official one in the note. The same report, p. 41 (image), says the price rose 70 per cent in "the previous four years" and doubled in 1968–70, which gives 3.4 times, or about 1.65. Hence tier D.

**1990.** The app has 12.01. The Bank's Table 5.1 has an average of 11.815 for 1990, since the first seven weeks were at 9.76. A small correction to consider. The Bank also reports a parallel rate of 15 in 1990 (p. 25, text).

### The silver riyal

- Schuler, Asia tables, North Yemen, "1924 -7 May 1964" (text): "fixed; 1 Yemeni imadi = 23.389g silver = 1 Maria Theresa thaler (which was also legal tender)"; "The Yemeni imadi, also known as the Yemen dollar, was minted only in small amounts." Tier C: a secondary table that names no law.
- Naval Intelligence Division, *Western Arabia and the Red Sea* (1946), p. 528 (image): "The basis of the currency is the riyal or Maria-Theresa dollar. … Their value fluctuates considerably from day to day. The small currency is minted locally, and consists of the buqsha, 40 of which equal one riyal." Tier B.
- World Bank EMA-25a, p. 33 (image): "The problem of modern monetary management only arose after the introduction of paper money in 1964, Prior to that date, the only currency in use was the Maria Theresa thaler which had a fixed silver content."
- World Bank 2057a-YAR vol. II (1978-12-14), p. 23 (text): the thaler is "four-fifths silver and one-fifth copper; its value in the immediate post-World War II period varied between US$0.75 and US$0.95 depending on the market price for silver."
- Weight of one coin: Khalili Collections, item 5811, imadi riyal, San'a, AH 1344: "Weight (g): 28.06g". No independent fineness was found.

**Value to use:** 23.389 g of fine silver, hub XAG, tier C. This is the app's own figure for the thaler (`X-ATT`). Do not hub it to `X-ATT`: that entry ends in 1945 and this one runs to 1964.
**Before 1924** Yemen used the thaler itself (Schuler, 1918-10-30 to 1924: "used silver Maria Theresa thalers and other foreign currencies"). No entry is needed for 1918–24.

### Links

| Link | Date | Ratio | Tier | Evidence |
| - | - | - | - | - |
| X-ATT → X-YEM | 1924 | 1 | C | Schuler, as above |
| X-YEM → YER | 1964 | 1 | D | **No source states it.** An inference |
| YDD → YER | 1990-05-04 | 1/26 | A | IMF, as below |

**1964.** World Bank EMA-25a, p. 33 (image): "In the initial stages the currency issue was against silver coins withdrawn from circulation". It gives no rate. The inference rests on metal. Derived: 23.389 ÷ 31.1035 ÷ 0.769231 (the app's XAG for 1964) = $0.978 of silver, against $0.93 for the paper rial.
World Bank 2057a-YAR vol. II, p. 23 (text): "In February 1964, a law established the Yemen Currency Board … defined its value as equalling 0.829 g. of pure gold."

**1990.** IMF, *Annual Report on Exchange Arrangements and Exchange Restrictions 1991*, p. 547 (image): "May 4. In anticipation of the merger of the Yemen Arab Republic and the People's Democratic Republic of Yemen, a fixed exchange rate relationship was established between the Yemen rial (YRls), the currency of the Yemen Arab Republic, and the Yemeni dinar (YD), the currency of the People's Democratic Republic of Yemen, at YRls 26 = YD 1. Both currencies became legal tender in the newly formed Republic of Yemen."
The link in `lineage.ts` (about line 5379) still cites Wikipedia at tier C, "marked citation needed". The IMF page is already registered (`imf-areaer-1991`) and used for an event, so the link can cite it. The rate began on 4 May; the link's date of 22 May is the union's.

### Prices

The World Bank's own indicator series for Yemen begin in 1990. Its country reports have older indices.

- Sana'a consumer prices, 1972 = 100: 143 (1973), 181, 224, 261 (1976). Report 2057a-YAR vol. II, p. 121 (image).
- Sana'a, 1977/78 = 100: 44 (1973/74), 59, 68, 86, 100, 122, 135, 144 (1980/81); then calendar years 147 (1981), 151, 159, 179, 228, 295, 359, 418 (1988). Report 7777-YAR vol. II, Table 10.1, p. 60 (image).
- Sana'a: 220.8 (1985), 294.8, 359.0, 418.0, 502.0 (1989). Report 9172-YEM, p. 49 (image). The app already uses this table for city prices.
- Northern towns, 1985 = 100: 130.7 (1986), 157.9, 179.6, 214.5, 287.9 (1990). Same report, Table 5.5, p. 50 (image). It overlaps the app's index in 1990, so it can join the two.

Tier B for the city, C if used for the whole country. There is no index before 1972: World Bank 1972, p. 6 (text): "There are no general price indexes in Yemen."

### Disagreements

- 1970–72: the Bank's market rates (5.65, 5.21, 5.00) against the UN's (5.456, 5.466, 4.69). The Bank's are preferred: market rates, daily averages.
- Gold content: Schuler 0.892427 g, World Bank 0.829 g. Schuler's looks like transposed digits. Derived: 2.48828 g ÷ 3 = 0.82943.
- Unification of the two rates: IMF 1988-02-01 (AREAER 1988, p. 520, text), Schuler 1987-02-01. The IMF is preferred.
- Prices, 1976/77 on 1972 = 100: 329 in the 1978 report, revised to 293 in the 1980 one. 1985: 228 against 220.8.

---

## 2. Algeria's budju, to 1851

### Verdict

**Ready to add**, by its silver and its value in francs. No yearly series exists; it needs a few dated points.

**The atlas's claim is quoted correctly but names the wrong coin.** Shaler does write "the budjo of forty-eight messoons" and 60 to the Spanish dollar. Other sources make the budju 24 mazuna; the 48-mazuna coin is the double budju (zoudj-boudjou). Shaler calls the 24-mazuna coin a "pataka".

### Entry as proposed

- **Code:** `X-DZB` (unused). **Name:** Algerian budju. **Aliases:** boudjou, budjo, rial boudjou, ryâl-boudjou, piastre-boudjou, pataque-gourde, Regency of Algiers.
- **Issuer:** DZ. **Years:** 1822–1851 for the lighter coin (AH 1237 on). An earlier start, in the 18th century, is possible at a heavier standard and tier C.
- **Sub-units:** 3 patacas chicas; 24 mazuna; 48 kharub; 696 aspers.
- **Economy:** DZ, no prices found for the period.
- **Symbol:** none met. Marcel writes ريال بوجو.

### Values

| Year | Value of one budju | Tier | Source |
| - | - | - | - |
| c. 1789 | 0.61 Spanish dollar (**derived**, 24 ÷ 39.5) | C | Venture de Paradis, p. 65 |
| c. 1808 | 2.505 francs | C | *Aperçu*, 1830, p. 165 |
| before 1821 | 0.62 Spanish dollar (**derived**, 3 ÷ 4.8125) | C | Kelly, p. 5 |
| c. 1820–26 | 0.40 Spanish dollar (**derived**, 24 ÷ 60) | B | Shaler, p. 246 |
| 1820s | 1.85 francs; 8.5 g fine silver (**derived**, 10 × 0.85) | B | Pamuk, p. 183 |
| 1830, 1837 | 1.86 francs, tariff | B | Scotti; Marcel, p. 454 |
| 1830–48 | 1.80 francs, in trade | C | Quintessences web page |

**Recommended:** hub X-FRR, 1.85 francs for the 1820s (B) and 1.80 francs from 1830 (C), with the tariff in the note. The silver agrees. Derived: 8.5 g ÷ 4.5 g per franc = 1.89 francs.

Quotations:

- Shaler, *Sketches of Algiers* (1826), p. 246 (image): "The basis of the Algerine Metallic Currency is the messoon, a small silver coin, sixty of which are equal to a Spanish dollar. … the pataka of twenty-four messoons; and the budjo of forty-eight messoons. … Spanish doubloons and dollars are always current in Algiers, but at a variable agio."
- Pamuk, *A Monetary History of the Ottoman Empire* (2000), p. 183 (text): "One budju equaled three silver batlakas or twenty-four billon mazunas. … In the 1820s, the budju weighed close to ten grams and contained 85 percent fine silver. … one budju exchanged for 1.85 French francs."
- Marcel, *Vocabulaire français-arabe* (1837), p. 454 (image): "Piastre-Boudjou (valant à Alger 1 fr. 86 cent.)"; "Piastre de double-boudjou (val. 3 fr. 72 c.)". (Piastre-boudjou, worth 1 fr. 86 at Algiers; double-boudjou, 3 fr. 72.)
- Scotti, *Le commerce et le crédit dans la régence d'Alger avant 1830* (web text, after Ernest-Picard 1930): "le boudjou valait 3 pataques-chiques ou 24 mouzounes soit 1,86 F", from the tariff of 1830-05-07. (The boudjou was worth 3 pataques-chiques or 24 mouzounes, that is 1.86 F.) The tariff's own text was not seen.
- Quintessences, 2016-12-25 (web text): "pèse, terme moyen, 10 grammes, et vaut légalement 1 franc 86 centimes; mais dans les transactions particulières il n'est compté qu'à 1 franc 80 centimes". (Weighs 10 grams on average, legally worth 1 fr. 86, but counted at only 1 fr. 80 in private dealings.) The page names no source. Its wording looks like Marcel's, but no Marcel text with it was found.
- Kelly, *The Universal Cambist* (1821), vol. 1, p. 5 (image): "A Piastre or Pataca Gourda contains 3 Patacas Chicas … A Spanish Dollar is worth from 4¾ to 4⅞ Patacas Chicas".
- Venture de Paradis, *Alger au XVIIIe siècle* (ed. Fagnan, 1898), p. 65 (image): "Une piastre d'Espagne vaut 39 ou 40 mezounes; en la fondant on en fait 43 ou 44 mezounes". (A Spanish piastre is worth 39 or 40 mezounes; melted down it makes 43 or 44.) P. 164 (image) says 36 and 42.
- *Aperçu historique, statistique et topographique sur l'état d'Alger* (1830), p. 165 (image): "La piastre courante d'Alger ou pataque-gourde vaut trois pataques-chiques ou 24 mouzzonnés … 2 50 5". The values follow Boutin, whose prices nearby are dated 1808. The table classes this piastre as money of account.

The drop from about 2.50 to 1.86 francs fits a lighter coin. Schuler, Africa tables (text): "1 Algiers budju = about 11?g silver (the gross weight of the coin was about 13.5g)" to 1821, then "about 8?g silver (the gross weight of the coin was about 10g)", "Devalued". The question marks are Schuler's.

### Links

**Replaced by:** the French franc, then X-DZR. Ratio: 1 ÷ 1.86 = 0.5376 budju per franc (**derived**), tier B, at the tariff of 1830-05-07.

- Governor-General's circular no. 3, 1849-05-19, *Bulletin officiel des actes du gouvernement*, no. 320, pp. 203–204 (p. 203 image, p. 204 text): "Les anciennes monnaies algériennes seront retirées de la circulation, à mesure qu'elles arriveront entre les mains des agens de perception." (The old Algerian coins shall be withdrawn from circulation as they reach the collectors.) Collectors were credited "d'après les bases du tarif du 7 mai 1830" (at the tariff of 7 May 1830). Tier A for the withdrawal and for the rate still being the 1830 tariff.
- The same circular, p. 203 (image), says the coins had no legal currency by then, and notes "la différence sensible qui existe entre la valeur intrinsèque et même la valeur de circulation des pièces et les taux du tarif du 7 mai" (the marked gap between the metal value, and even the circulating value, and the tariff). So the trade value lay below 1.86. This supports a figure such as 1.80 but does not state it.
- Schuler and Scotti (text): an arrêté of 1851-08-11 admitted only French money at public offices. Use 1851 as the last year, tier B. The arrêté itself was not seen.

**Replaced:** no ratio found for the start.

### Disagreements and leads

- 60 mazuna to the dollar (Shaler) against 69.7 at the 1830 tariff (**derived**, 5.40 ÷ 1.86 × 24). Shaler's rate would make the budju about 2.16 francs. It may be older than the lighter coin, or rounded.
- French Wikipedia gives 1.883 francs, citing p. 197 of the *Aperçu*. A search of that book's text did not find it.
- Unread: Merouche; Ernest-Picard, *La monnaie et le crédit en Algérie depuis 1830* (1930); Eudel; Marcel's table of Algerian coins. No open copies were found.

---

## 3. The Mahdist dollar, 1885–98

### Verdict

**Ready to add, at low tiers.** One market rate (about 1895) and two silver contents (1885 and 1887) can be supported. The years between are an interpolation.

**Both of the atlas's claims are Slatin's**, and correct: seven parts silver in eight for the first dollar; two in seven for the last; five of the last to a Maria Theresa dollar.

### Entry as proposed

- **Code:** `X-SDM` (unused). **Name:** Mahdist dollar. **Aliases:** riyal, Dervish dollar, Makbul dollar, Omla Gedida (umla jadida), Khalifa's dollar, Omdurman dollar.
- **Issuer:** SD. **Years:** 1885–1898. **Sub-units:** 20 piastres.
- **Economy:** Sudan's own, with no index. Do not use Egypt's prices: Slatin says goods from Egypt rose while local produce fell.
- **Symbol:** none met. The coins carry the numeral 20.
- The end year, 1898, is the end of the state. No text on the coins' withdrawal was found.

### Values

| Year | Value of one dollar | Tier | Basis |
| - | - | - | - |
| 1885 | 20.5 g fine silver; 0.88 thaler (**derived**) | C | 23.475 g × 7/8 |
| 1887 | about 17.6 g fine silver (**derived**) | D | 23.475 g × 6/8, weight assumed unchanged |
| c. 1895 | 0.2 thaler, a market rate; 4.68 g silver (**derived**) | B | Slatin, p. 542 |

**Recommended:** hub XAG or X-ATT, with 1885 (C), 1887 (D) and 1895 (B). For 1896–98 hold the last figure at tier D or lower.

- Slatin, *Fire and Sword in the Sudan* (1896), p. 541 (image): "the first dollar coined by the Mahdi was made up of seven parts silver and one part copper, whereas, the last dollar, coined by the Khalifa about a year ago, is composed of two parts silver and five parts copper".
- Same page, table, "Weight in Dirhems", silver and copper:

| Dollar | Silver | Copper |
| - | - | - |
| 1. Mahdi | 7 | 1 |
| 2. Ibrahim Adlan, first | 6 | 2 |
| 3. Ibrahim Adlan, second | 5 | 3 |
| 4. Nur el Gereifawi, first (Makbul) | 4 | 4 |
| 5. Nur el Gereifawi, second (Abu Sidr or Makbul) | 3 | 4 |
| 6. Suleiman Abdulla (Abu Kibs, "crossed-spear") | 2½ | 4½ |
| 7. Abdel Mejid, first (Makbul) | 2½ | 4½ |
| 8. Weki Alla | 2½ | 4½ |
| 9. Omla Gedida (new money) | 2 | 5 |

- Slatin gives no dates for types 3 to 8, so they are not in the CSV.
- Slatin, p. 542 (image): "the present rate of exchange is:— One Maria Theresa dollar = five Omla Gedida dollars. One Medjidi dollar = eight Omla Gedida dollars." The date is taken as about 1895, from the book's year and "about a year ago".
- Slatin, p. 407 (image), on Ibrahim Adlan's coin: "the new dollar, which weighed eight drachms, should consist of six drachms of silver and two of copper, but should have the same value as the Medjidi dollar. The merchants, however, refused to accept these; and, as a punishment, the Khalifa confiscated their goods".
- Wingate, *Mahdiism and the Egyptian Sudan* (1891), p. 595 (image), on the Mahdi's coins of AH 1302: "The first of these pieces weighs 23 g. 55 … The second weighs 23 g. 40"; "The alloy appears to be the same as that of the Mejidieh."
- Central Bank of Sudan museum book, pp. 25–26 (text): 20 piastres of AH 1310, "Silver - Weight:20.4 gm"; of AH 1312, "Copper", 17.8 to 20.6 g. Derived: 2/7 of that is 5.1 to 5.9 g of silver, near the 4.68 g of the trade rate.

### Links

- **Beside and before it:** the Maria Theresa and Medjidie dollars (Slatin, p. 542: "the principal currency when the Egyptian Government occupied the Sudan"). At issue the coin was meant to equal the Medjidie dollar. That was the official value, and merchants refused it.
- **After it:** Egyptian and British money. **No source gives a ratio.** Add the link without one.

### Disagreements

- Neufeld, *A Prisoner of the Khaleefa* (1899), p. 211 (image): silver dollars "in the end … were valued at fifty to sixty of the Beit-el-Mal coins". These are plain copper dollars. No date is given. It is not comparable with Slatin's five, but it shows the coins could be worth far less.
- Slatin's two rates do not fit each other by metal: they make the Medjidie dollar worth 1.6 thalers (**derived**, 8 ÷ 5), though it was the smaller coin. The thaler rate is used because it matches the silver content.
- Ohrwalder, *Ten Years' Captivity* (1892), p. 212 (image): "the Mint began coining bad dollars, made of two parts silver to three parts copper; consequently the value of the old dollar has now gone up to 25 piastres." This mix is not in Slatin's table.

### Prices

Slatin, p. 542 (image), lists a few prices in "Dervish Dollars": an ardeb of dhurra 6 to 8, of wheat 30 to 40, a sheep 5 to 20. Not an index.

---

## Sources and terms

| Source | Terms | Read | Local copy |
| - | - | - | - |
| World Bank reports 1970–92 | disclosed by the Bank; its terms not checked | images | `D/wb-yar-*.pdf`, `D/wb92.pdf` |
| IMF AREAER 1981–91 | IMF copyright, "Not for Redistribution"; quote only | 1991 image, others text | `.cache/sources/areaer*.pdf` |
| UN AMA workbook | UN data terms, as already used | data file | `.cache/sources/un-ama-rates.xlsx` |
| Schuler 2005 | as already used | text | `.cache/sources/texts/schuler-*-2005.txt` |
| *Western Arabia*, 1946 | British official publication; terms not checked | image | `D/western-arabia-1946.pdf` |
| Pamuk 2000 | copyright; quote only | text | `.cache/books/pamuk-2000.json` |
| Kelly, Shaler, Marcel, *Aperçu*, Slatin, Wingate, Ohrwalder, Neufeld, Bulletin officiel | published before 1900 | images | `D/img/`, `D/*.pdf`, `.cache/books/kelly-cambist-1821.pdf` |
| Venture de Paradis, 1898 | scan from Gallica: free for non-commercial reuse with the source named, commercial reuse needs a licence | image | `D/venture-1898.pdf` |
| Scotti; Quintessences | copyright; quote only | text | `D/web/cercle.txt`, `D/web/quint.txt` |
| Central Bank of Sudan museum book | terms not checked | text | `.cache/books/sd-cbos-museum.pdf` |

URLs are in the CSV files.

## Searches without result

- A stated 1964 exchange of silver riyals for paper; a law on Mahdist coins after 1898. The last web searches on these two were not run: the search tool had reached its usage limit.
- The full texts of the 1830 tariff and the 1851 arrêté; Ernest-Picard 1930.
- archive.org's full-text search returned errors. Titles were searched instead, and the text files of the books found.
- Inaccessible: Nakash, *International Journal of Middle East Studies* 20 (1988), pp. 365–385 (paywall); Holt (lending only); a SOAS thesis (eprints.soas.ac.uk/33659, host did not resolve).
- Not found online: Job, *Sudan Notes and Records* 3 (1920), and Arkell in the same journal (1945). Job's article is the best lead for dating the Mahdist types.
- Numista, uCoin, Colnect and onlinecoin.club were not used. One web search listed a Numista address; it was not opened.
