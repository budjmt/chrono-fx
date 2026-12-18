# R-119: Currencies still missing, Asia and Africa (research report, 2026-12-18)

For ChronoFX, task [R-119](../../BACKLOG.md#r-119). Researched by Claude Code (Opus 5.5). Nothing in the catalogue has changed: which
currencies to add, and their codes, is the user's decision ([HANDOFF.md](HANDOFF.md)).

Conventions: tiers as the app's. **Derived** marks my arithmetic. "Image" means read from the page image, "Tesseract" means my own
OCR of the page image, "text layer" means the scan's own OCR, not checked against the image. Downloads are in the gitignored
`.cache/research/R-119/`. App values are from `static/data/core/history.json` at commit `8beef1a5`; [derive.mjs](data/derive.mjs)
reproduces every derived rate.

## Headline findings

1. Nine proposals have sources good enough to draft in full: eight new currencies, and the Saudi riyal taken back from 1952 to 1928.
2. The best supported is Hyderabad's rupee. Three dated sources over forty years put it at 115 to 116¾ for 100 Indian rupees, and India's
   price index already in the app can serve it.
3. Korea's yang and won have a detailed source, the Dai-Ichi Bank's report of 1909. It contradicts Wikipedia on when the won replaced the
   yang in practice: 1905, not 1902.
4. Zanzibar and British East Africa used money at par with the Indian rupee, so their values come straight from a series the app has.
   The app already links the Indian rupee to the East African florin only because the East African rupee is missing.
5. Tibet's tangka has a good rate for 1906 and a wide range for the 1920s. Its issuer code needs a decision.
6. Vietnam's cash, the Bukharan tenga, the Travancore rupee and others are not proposed. Their rates are conflicting, undated or unread.

## Ranked list

| Rank | Currency                                 | Years     | Value from                           | Tier | Purchasing power     | Picture |
| ---- | ---------------------------------------- | --------- | ------------------------------------ | ---- | -------------------- | ------- |
| 1    | Hyderabad rupee (Hali sicca, Osmania)    | 1854–1959 | 7 to 6 Indian rupees, 1904–1950      | B, C | India's index        | yes     |
| 2    | Saudi riyal, taken back from 1952        | 1928–1951 | four dated rates                     | B, C | none before 1963     | yes     |
| 3    | Korean yang, then the Empire's won       | to 1910   | the yen                              | B, C | none before 1910     | yes     |
| 4    | Zanzibar ryal, then rupee                | 1882–1935 | the Indian rupee                     | B, C | none before 1965     | yes     |
| 5    | Ethiopian birr (Menelik talari)          | 1894–1936 | its silver                           | C    | none before 1965     | yes     |
| 6    | East African rupee                       | 1906–1920 | par with the Indian rupee            | C    | none before 1947     | yes     |
| 7    | Tibetan tangka                           | to 1941   | 3 to the Indian rupee, to about 1920 | C, D | none                 | yes     |

"None before" is the first year of the app's price index for that economy (KE for East Africa, TZ for Zanzibar).

## Sources found

| Key | Source | Licence or terms | Use | URL |
| --- | ------ | ---------------- | --- | --- |
| IGI | *Imperial Gazetteer of India, Provincial Series: Hyderabad State* (1909), pp. 57–58 | published 1909 | figures, short quotes | <https://archive.org/details/in.ernet.dli.2015.207369> |
| CEN | *Census of India 1931*, Hyderabad State, Part I, Report (1933), title page | government publication | figure, symbol | <https://archive.org/details/in.ernet.dli.2015.56049> |
| HGB | *Hyderabad Government Bulletin on Economic Affairs* (1949) | government publication | figures, symbol | <https://archive.org/details/in.ernet.dli.2015.107261> |
| DIG | Dai-Ichi Ginko, *Report on Currency Adjustment in Korea* (1909) | public-domain mark | figures, quotes | <https://archive.org/details/dai-ichiginkolimited_reportoncurrencyadjustmentinkorea_1909> |
| SYB | *The Statesman's Year-Book*, 1896, 1913, 1921, 1930, 1934 | 1930 and 1934 may be in copyright | figures, short quotes | [1896](https://archive.org/details/statesmansyearbo1896londuoft), [1913](https://archive.org/details/statesmansyearbo1913newy), [1921](https://archive.org/details/statesmansyearbo1921londuoft), [1930](https://archive.org/details/staesmansyearboo0000vari), [1934](https://archive.org/details/in.ernet.dli.2015.532841) |
| ZBB | *Zanzibar Protectorate Blue Book for the Year 1919*, p. R 2 | government publication, 1920 | figures, symbol | <https://archive.org/details/blue-book-zanzibar-1919> |
| FRUS | *Foreign Relations of the United States 1943*, vol. IV, doc. 983 | public domain (US government) | figures, quotes | <https://history.state.gov/historicaldocuments/frus1943v04/d983> |
| ARW | *Aramco World*, January/February 1969 | copyright | figures, short quotes | <https://archive.aramcoworld.com/issue/196901/the.riyal-a.miracle.in.money.htm> |
| PARK | US Department of Commerce, *Ethiopia: a commercial and economic survey* (1927) | US government | check | <https://archive.org/details/ethiopiacommerci00park> |
| WAL | E. H. C. Walsh, "The Coinage of Tibet" (read 2 May 1906), p. 11 | the scan is marked CC BY-NC; the text is of 1906 | figures, short quotes | <https://archive.org/details/dli.pahar.1750> |
| BELL | C. Bell, *The People of Tibet* (1928), p. 117 | may be in copyright | figures, short quotes | <https://archive.org/details/in.ernet.dli.2015.43819> |
| WP | English Wikipedia, articles named below | CC BY-SA 4.0 | dates, units, histories | named in each section |

## Main tables

### 1. Hyderabad rupee

| Period | Value | Unit | Tier (proposed, why) | Source and locator | Quote |
| ------ | ----- | ---- | -------------------- | ------------------ | ----- |
| 1904–1930 | 1.1667 | Hyderabad rupees per Indian rupee | C: one reading of "between 115 and 116", carried either way | IGI p. 58, Tesseract | "The rate now stands at between 115 and 116 to 100 British rupees." |
| 1931 | 1.1667 | same | B: an official double price | CEN title page, Tesseract | "Price B.G. Rs. 6 or O.S. Rs. 7" |
| 1949 | 1.165–1.1675 | same | B: an official bulletin | HGB p. 1082, Tesseract | "The buying and selling exchange rates in July, 1949 stood unchanged at Rs. 116-8-0 and Rs. 116-12-0" |
| 1950 | 1.1667 | same | B | WP "Hyderabadi rupee" | "the relationship of 7 Hyderabadi rupees = 6 Indian rupees being used" |

- **Origin.** IGI p. 57 (image): "The issue of the Hāli sikka began in 1854". *Modern Hyderabad* ch. 17 says 1855 and Wikipedia starts the Osmania
  Sicca in 1918, with the first notes. They are one unit, so one currency from 1854 is proposed.
- **End.** Wikipedia: "In 1951, the Hyderabadi rupee ceased to be issued", and not valid "after 30 June 1959". A press article says legal
  tender ceased on 1 April 1955. Wikipedia itself calls 1955 a stage, so 1959 is proposed.
- **Before 1904: no value.** IGI says the rate fluctuated "violently in 1901 and 1902". *Modern Hyderabad* prints an official rate for 1868 as
  "Rs. 16-14-6", which looks like a misprint for 116-14-6. I have not corrected it and propose no value from it.
- **Units:** 16 annas of 12 pai. **Symbol:** "O.S. Rs.", in CEN (Tesseract) and HGB (text layer).
- **Picture:** silver rupee of Mir Osman Ali Khan, CC BY-SA 4.0. It is held in a hand, so it needs a crop. A 1329 AH rupee on Commons (CC BY 3.0) is the alternative.

### 2. Saudi riyal, 1928–1951

| Period | Value | Unit | Tier (proposed, why) | Source and locator | Quote |
| ------ | ----- | ---- | -------------------- | ------------------ | ----- |
| 1928 | 2.0549 derived | per USD: 10 ÷ 4.8665 | C: a nominal par | SYB 1930 p. 648, Tesseract | "On January 22, 1928, a new silver currency the Riyal, weighing 24.055 grammes, .830 fine, was introduced in place of the Turkish Mejidie currency. Ten Riyals = £1." |
| Dec. 1933 | 23 | per pound sterling | C: one quotation | SYB 1934, Tesseract | "Ten Riyals = £1 (gold) at par, but the Riyal, in December, 1933, was quoted at 23 to the £ sterling." |
| 1943 | 3.3333 derived | per USD: 1 ÷ 0.30 | B: the price governments used | FRUS doc. 983 | "Payment for the riyals would be made at the rate of 30 U.S. cents per riyal" |
| 1952 | 3.6364 derived | per USD: 40 ÷ 11 | check only | ARW | "40 silver riyals (nearly eleven dollars) per sovereign" |

- The app's riyal starts in 1952 at 3.75 (tier A). The 1952 check is 3.0% below that, which supports continuity.
- It is the same currency, so a longer `SAR` is better than a new code. The coin changed in 1935: Wikipedia has it "equivalent, in silver
  content, to the Indian rupee".
- **1928 is a par, not a market rate.** At .830 the coin held 19.97 g of silver, worth about $0.25 in 1930 (derived), half its par.
- **Units:** 11 qirsh miri of 2 qirsh darij each (SYB 1930), so 22 qirsh darij. 20 qirsh from 1960 (Wikipedia).
- **Hejaz riyal, 1916–25:** no rate found. Mentioned in the history only.
- **Picture:** riyal of 1935, both sides, CC0.

### 3. Korean yang and the Empire's won

| Period | Value | Unit | Tier (proposed, why) | Source and locator | Quote |
| ------ | ----- | ---- | -------------------- | ------------------ | ----- |
| 1894–1896 | 5 | yang per yen | C: the legal value, with a second source | DIG p. 6, image | "a piece of old coin was equal to the 2 rin piece, that of nickel to the 5 sen piece, 1 yang to the 20 sen silver piece, and 5 yang to the 1 yen silver" |
| 1896 | 500 cash = 5 | yang per yen | check | SYB 1896 p. 443, image | "About 500 old cash pieces are given for the dollar or yen." |
| Jan. 1905 | 10.175 derived | yang per yen: 203.5 × 5 ÷ 100 | C: nickel coin only | DIG p. 107, image | "100 yen in Japanese currency could purchase no more than 203 or 204 won of the nickel coin" |
| 1905 | 10 | yang per new won | B | DIG p. 40, Tesseract | "ten yang of silver or two won were made equivalent to one whan of the new coin" |
| 1905–1910 | 1 | won per yen | B | WP "Korean Empire won"; DIG p. 15, text layer | WP: "The won was equivalent to the Japanese yen" |

- **Changeover.** Wikipedia dates the won's introduction to 1902, at 10 yang. DIG has a law of February 1901 with gold coins of 20, 10 and 5 whan, which was
  put back "in force" from January 1905 (text layer). Exchange began on 1 July 1905 (p. 107, image). The link is proposed for 1905.
- **Two moneys at once.** Old coins and nickels parted company. Old coins fell to "about 1.4 rin per piece", then were 1.8 to 2 rin in 1904–05
  (p. 111, image): 7.1, then 5 to 5.6 yang per yen (derived). Nickels were about 10. The proposed 1905 value follows the nickel, the exchange basis.
- **1897–1904: no value proposed.** The 1.4 rin is undated.
- The "won" of the nickel quotations is 5 yang, an old unit and not the new won. This is an easy mistake to make.
- **Units:** 1 yang = 100 mun (also called fun). DIG p. 6 gives 1 yang as "100 old coins". DIG p. 3 (image) puts the sang-pyong tong-bo order in 1633. New won: 100 chon.
- **Symbol:** none found in Korean writing of the time for either.
- **Pictures:** 5 yang and half won of 1905, both marked public domain. The half won reads "HALF WON".

### 4. Zanzibar ryal and rupee

| Period | Value | Unit | Tier (proposed, why) | Source and locator | Quote |
| ------ | ----- | ---- | -------------------- | ------------------ | ----- |
| 1882–1907 | 0.47059 derived | ryal per Indian rupee: 1 ÷ 2.125 | C: one dated statement for the period | SYB 1896, Zanzibar, Tesseract | "The dollar has a fixed value of 2 rupees 2 annas" |
| 1908–1935 | 1 | per Indian rupee | B: law and article agree | ZBB p. R 2, image; WP "Zanzibari rupee" | ZBB: "Indian Govt. Rupee … Unlimited legal tender." WP: "remained equal to the Indian rupee" |
| 1 Jan. 1936 | 1.5 | East African shillings per rupee | B | WP "Zanzibari rupee" | "at the rate of 1½ East African shillings = 1 Zanzibari rupee" |

- **Units:** ryal, 136 pysa; rupee, 100 cents (Wikipedia), with copper pice at 64 to the rupee still legal tender in 1919 (ZBB).
- **Symbol:** "Rs." for the rupee, in ZBB. None found for the ryal.
- **Pictures:** 1 rupee note of 1 September 1920, marked public domain; ryal of 1299 AH, CC BY-SA 4.0.

### 5. Ethiopian birr (Menelik talari)

| Period | Value | Unit | Tier (proposed, why) | Source and locator | Quote |
| ------ | ----- | ---- | -------------------- | ------------------ | ----- |
| 1894–1936 | 23.443 derived | g fine silver: 28.075 × 0.835 | C: metal value; the coin passed a little above it | SYB 1913 p. 593, Tesseract | "This new coin, the talari, or dollar, worth about 2s., weighs 28.075 grammes, .835 fine. It has nominally the same value as the Maria Theresa dollar, but in the capital is disliked" |

- SYB 1934 gives the same weight and fineness (Tesseract).
- **Units:** 16 piastres (SYB 1913: "Menelik piastres (16 to the dollar)"), also called gersh; 100 metonnyas from 1931 (Wikipedia).
- **Dates:** Wikipedia: "The first coins were struck the following year", 1894. Italy imposed the lira in 1936, at 3 lire to the thaler.
- **Symbol:** none found in Ethiopian writing of the time.
- **Picture:** Bank of Ethiopia 100 thalers of 1932, both sides, CC BY 3.0 (571×600).

### 6. East African rupee

| Period | Value | Unit | Tier (proposed, why) | Source and locator | Quote |
| ------ | ----- | ---- | -------------------- | ------------------ | ----- |
| 1906–1920 | 1 | per Indian rupee | C: "based on" is not quite a stated par | SYB 1913, Uganda, text layer; WP "East African rupee" | SYB: "based on the Indian rupee, and consists of silver rupees" |
| 1920 | 1 | per East African florin | B | WP "East African rupee" | "the replacement of the rupee with the East African florin at par" |

- **Units:** 100 cents. **Symbol:** Wikipedia uses "Rs."; no local writing of the time read, so none is proposed.
- **Picture:** 1 cent of 1913, CC0.

### 7. Tibetan tangka

| Period | Value | Unit | Tier (proposed, why) | Source and locator | Quote |
| ------ | ----- | ---- | -------------------- | ------------------ | ----- |
| 1906 to about 1920 | 3 | tangka per Indian rupee | C: one contemporary observer | WAL p. 11, Tesseract | "the tang-ka, the value of which is nominally six annas, though three of them exchange for an Indian rupee" |
| 1920s | 3⅓ to 7 | same | D: a range over five years | BELL p. 117, text layer | "During the last five years the Tibetan trang-ka has risen as high as three and a third and fallen as low as seven per rupee" |

- "Nominally six annas" is 2⅔ to the rupee, 11% from the rate in use.
- **Units:** 15 skar. The srang (1909–1959) was 6⅔ tangka. It ended at 50 paper srang per yuan (Wikipedia). No rate was found for it between.
- **Symbol:** none found. **Picture:** Gaden tangka of about 1840, CC BY-SA 3.0.

## Comparison with the app

The app has no value for any of these currencies and years. The nearest it has:

| Currency | App now | Proposed | Note |
| -------- | ------- | -------- | ---- |
| Saudi riyal, 1952 | 3.75 per USD, A | unchanged | The series starts earlier. |
| Maria Theresa thaler in Ethiopia | by its silver, B | unchanged | The talari holds 0.2% more silver (23.443 g against 23.386 g). |
| Indian rupee → East African florin, 1920 | informational link, C | replace with East African rupee → florin | The app's note says the East African rupee "is not in the catalogue". |

## Quantitative impact

Units per US dollar, all derived by [derive.mjs](data/derive.mjs):

| Currency | Year | Units per USD | USD per unit |
| -------- | ---- | ------------- | ------------ |
| Hyderabad rupee | 1909 | 3.5912 | 0.2785 |
| Hyderabad rupee | 1949 | 4.2109 | 0.2375 |
| Saudi riyal | 1943 | 3.3333 | 0.3000 |
| Korean yang | 1895 | 9.8210 | 0.1018 |
| Korean yang (nickel) | 1905 | 20.385 | 0.0491 |
| Empire won | 1907 | 1.9592 | 0.5104 |
| Zanzibar ryal | 1896 | 1.6215 | 0.6167 |
| Zanzibar rupee | 1920 | 2.5987 | 0.3848 |
| Menelik talari | 1913 | 2.1665 | 0.4616 |
| East African rupee | 1913 | 3.0839 | 0.3243 |
| Tibetan tangka | 1906 | 9.2763 | 0.1078 |

The change adds coverage. No existing rate changes. Only Hyderabad gains purchasing power as well, through India's index.

## Cross-checks done

- **Hyderabad:** 115–116 (1909), 116.67 (1931) and 116.5–116.75 (1949) agree within 1.5%.
- **Talari:** by silver $0.4616 in 1913, against "about 2s.", $0.4867 at par: 5% lower. PARK (text layer) has the Maria Theresa thaler at $0.54 in 1924; by silver the
  talari was $0.5058, 6% lower.
- **Zanzibar:** ZBB gives an average rate on London in 1919 of Rs. 10-0 buying and 10-4 selling. The app's Indian rupee that year gives 10.61 to the pound, 5% more than their mean of 10.125 (derived).
- **Korea:** 5 yang to the yen in DIG and 500 cash to the yen in SYB are the same rate.
- **Saudi riyal:** 40 to a sovereign in both 1943 (FRUS) and 1952 (ARW); 30 cents and about 27.5 cents.

## Problems found in sources

- DIG's text layer is poor: it prints 1905 as "1505". Figures were taken from images where the tables above say so.
- The year of the riyal's December quotation matters. The pound's 1933 average is not its December rate, so use a December rate when converting.
- Fineness of the 1928 riyal: SYB .830. Wikipedia gives .917 for the earlier Hejaz riyal and .830 for the Ottoman coin. No proposed value depends on it.
- Wikipedia values old Korean coins at 0.1 chon, later 0.2 chon. DIG has 2 rin in 1894, 1 rin at the 1905 exchange, then 1.5 and 1.8 rin.

## Unverified leads

- Qatar Digital Library files on Saudi currency: the site showed a bot check, so they were not read. A search summary mentioned 89 and 40¾ riyals to the sovereign for 1945–52.
- IMF Staff Papers (1975) on Saudi money: refused (403).
- Codrington (1895) for the Kutch kori; Imperial Gazetteer, Madras, vol. II p. 419, for Travancore.

## Gaps: not proposed

| Currency | Why not |
| -------- | ------- |
| Vietnam's cash | Rates differ by metal and year: 600 to 1,000 to the dollar after 1859, 6 strings a piastre in 1934, 4 in 1941. All from Wikipedia. Next on the list if a colonial source is read. |
| Bukharan tenga | 5d. in SYB 1896, 1913 and 1921, the text repeated unchanged; 20 and 15 kopeks elsewhere, undated. |
| Khivan and Kokand tenga | Khiva: 20 kopeks to 1895, from a search summary only. Kokand: no value found. |
| Travancore rupee | 28 chakram 8 cash to the British rupee, from Wikipedia; the primary was not found. |
| Kutch kori | About 4 to the rupee, unread. |
| Katangese franc, 1960–63 | Par, then 195 to the dollar at the end, from Wikipedia; no picture on Commons. |
| Biafran pound, 1968–70 | No recognised rate. |
| Italian East African lira, 1938–41 | Rates are to the thaler only; it was a form of the Italian lira. |
| Netherlands Indies, Japanese issue | R-095's doubtful figures stand; nothing better found. |
| Mongolian dollar, Danish Indian rupee, South African pond | Found on the way; only the Wikipedia articles were looked at. |

## Searched without result

- Commons, by several words at once: no results, then rate limited. Category listings worked.
- Symbols for the yang, won, talari, tangka and ryal in their own countries' writing.
- *Imperial Gazetteer* volume for Travancore: archive.org item `in.ernet.dli.2015.207000` is a different volume.
- A Korean statistical yearbook on archive.org had no text layer.
