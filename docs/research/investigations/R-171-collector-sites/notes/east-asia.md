# R-171, East Asia: customs gold unit, Northeast yuan, B yen

Written 2026-12-25. Local copies are in `.cache/research/R-171/east-asia/` (not committed), called "W/" below.
"Image" means the page image was read. "Text" means only the text layer or the web text was read.

| Currency | Verdict | Weakest point |
| -------- | ------- | ------------- |
| Customs gold unit, 1930–1948 | Ready to add | 1938–41 are official customs rates only |
| Northeast yuan, 1945–1948 | Ready to add | Yearly rates are tier C; none for 1945 |
| B yen, 1945–1958 | Ready to add | Before 1950, a military rate and one black-market figure |

The codes `X-CNC`, `X-CNE` and `X-JPB` do not occur in `static/data/core/catalog.json`.

---

## 1. China's customs gold unit

### 1.1 Verdict

**Ready to add.** Every year from 1930 to 1948 has a rate. Those for 1938–41 are the customs' own rates, well above what the yuan fetched on the open market.

### 1.2 Entry as proposed

- **Code:** `X-CNC`. **Name:** Chinese customs gold unit. **Aliases:** CGU, C.G.U., gold unit, 關金, 关金, 海關金單位, 關金券.
- **Issuer:** CN. **Years:** 1930–1948. **Sub-unit:** 100 cents (notes of 20 and 10 cents, China Year Book 1935, p. 167, image).
- **Economy:** `CN`, as for `X-CNU`. It was a unit for paying import duty until 1942, and from 1942 a multiple of the yuan. It had no prices of its own.
- **Written:** "G.U." and "C.G.U." before the amount, in the customs' tables and notices of the time (China Year Book 1935, pp. 167 and 531; 1939, p. 30; images). These are English-language writings. A Chinese one, 關金, was not checked on a document of the time.
- **Say in the note:** it was not money in general use before 1942. It was a unit of account for duty from 1930-02-01. Notes were sold from 1931-05-01, and "the issue is so far very small" (1935, p. 531).

### 1.3 Values

Data: `data/east-asia-customs-gold-unit.csv`.

| Year | Value | Tier | Source and page | Quote |
| ---- | ----- | ---- | --------------- | ----- |
| 1930 | US$0.40 per CGU | A | Ministry of Finance order of 1930-01-15, China Year Book 1935, p. 166 (image) | "This unit will be equal to 60.1866 centigrammes of pure gold and will, therefore be equivalent to gold dollar 0.40 or 19.7265 pence sterling, or 0.8025 gold yen." |
| 1931 | US$0.405 | B | Becker thesis, 1938, Table 4, p. 156 (image) | "1931 $.405" |
| 1932 | US$0.388 | B | same | "1932 .388" |
| 1933 | US$0.504 | B | same | "1933 .504" |
| 1934 | US$0.658 | B | same | "1934 .658" |
| 1935 | US$0.67645 | B | China Year Book 1939, p. 30 (image) | "The following were the actual equivalents of the Customs Gold Unit, based on the average exchange value…": "U.S. Dollar .. 0.67645" |
| 1936 | US$0.67149 | B | same | "0.67149" |
| 1937 | US$0.66555 | B | same | "0.66555" |
| 1938 | 2.30 yuan (`X-CNU`) per CGU | C | China Year Book 1939, p. 612 (image) | "the average official rate of Gold Unit 1=$2.30, the dollar valuation of imports as shown above for the year 1938 is not augmented by the rising value on the open market of the foreign exchanges" |
| 1939 | 2.475 yuan per CGU | C | China Handbook 1937–1943, p. 537 (image) | "1939 … C.G.U. 542,595 … NC $ 1,343,018" (imports, thousands) |
| 1940 | 2.707 yuan per CGU | C | same | "1940 … 755,214 … 2,044,365" |
| 1941 | 2.707 yuan per CGU | C | same | "1941 … 799,319 … 2,163,756 (Jan.–Oct.)" |
| 1942–1948 | 20 yuan (`X-CNU`) per CGU | B | China Handbook 1950, pp. 470–471 (image) | "Its rate of exchange with the fapi was pegged at one to 20" |

- **Tiers.** 1930 is the legal definition. 1931–34 are the customs' own figures, taken at second hand from a thesis (its note: "Figures for 1931-1934 from Monthly Returns of Trade, National Government of China, December issues"). 1938 is official only, while the yuan fell on the open market.
- **1938 in dollars.** Use the yuan rate, not the thesis's US$0.682, which is an official figure from early 1938. At the open rate the CGU was worth about US$0.48. Derived: 2.30 × 0.21011 (China Year Book 1939, p. 628: US$21.011 per $100).
- **1939–41** are derived: imports in yuan ÷ the same imports in gold units. The table's 1938 figures give 2.2985, against the printed average of 2.30, so the method holds. Exports give the same 2.707 for 1940 and 1941, but 2.519 for 1939. One day is quoted directly: on 1939-09-01 the Central Bank's rate was 2.565 (FRUS 1939, vol. III, doc. 862, p. 858, text: "the rate notified today by the Central Bank to the Inspectorate General … is Chinese dollars 2.565").
- **What 1938–41 mean in dollars.** Through the app's `X-CNU` rates, 2.707 yuan is US$0.16 in 1940 (derived: 2.707 ÷ 16.6667) and US$0.14 in 1941 (2.707 ÷ 18.8324). The gold content alone would give about US$0.68. The yuan route is the right one for someone paying duty in yuan, and the note should say so.
- **App form.** Units per US dollar are the reciprocals. Derived: 1/0.40 = 2.5; 1/0.405 = 2.469; 1/0.388 = 2.577; 1/0.504 = 1.984; 1/0.658 = 1.520; 1/0.67645 = 1.478; 1/0.67149 = 1.489; 1/0.66555 = 1.503.
- **Cross-check in yuan.** Import duty is given in dollars and in gold units for each year (China Year Book 1939, p. 30, image). Derived, duty in dollars ÷ duty in gold units: 1931 1.8165; 1932 1.8415; 1933 1.9564; 1934 1.9613; 1935 1.8187; 1936 2.2559; 1937 2.2567. The printed averages on p. 628 (image) are 1934 1.967; 1935 1.866; 1936 2.260; 1937 2.271; 1938 2.300. They agree within about 2.5%.
- **1942.** The People's Bank of China's Chongqing chronicle gives the date and the new gold content (web text): "4月1日，财政部将海关金单位含金量由原定的60.1866公毫提高为88.8671公毫，规定关金1元合法币20元。即日起由中央银行发行关金券，与法币混合流通。" (On 1 April the Ministry of Finance raised the gold content of the customs gold unit from 60.1866 to 88.8671 centigrams and set 1 CGU at 20 yuan of legal tender. From that day the Central Bank issued CGU notes, which circulated together with the legal tender.) China Handbook 1937–1943, p. 511 (image), confirms the date and the content: "The present gold content of 88.8671 centigrams in the C.G.U. marks an increase…"; "The C.G.U. at present is at par with the U.S. dollar". The value to use is the 20 yuan, not the gold content: the notes followed the yuan down.

### 1.4 Links

- **Start, 1930-02-01.** It replaced the Haikwan tael as the unit for import duty only. China Year Book 1935, p. 166 (image): "From February 1 to March 15, 1930, inclusive, specific duties … on the basis of Haikwan tael one equal 1.50 of the new unit; and beginning with March 16, 1930, on the basis of Haikwan tael one equal 1.75 of the new unit." These convert old tariff rates. They are not an exchange of money, so no lineage link is proposed. P. 531 (image) explains them: average exchange of late 1929, then of January 1929.
- **End, 1948-08-19: `X-CNC` → `X-CNG`, 150,000 CGU per gold yuan, tier B.** China Handbook 1950, p. 471 (image): "The conversion rate between the Gold Yuan and the fapi notes was fixed at one to 3,000,000; the C.G.U. notes, one to 150,000". It agrees with 3,000,000 ÷ 20 (derived).

### 1.5 Prices

None of its own.

### 1.6 Sources

| Source | Terms | URL | Local file |
| ------ | ----- | --- | ---------- |
| China Year Book 1935 | Public domain mark on archive.org | https://archive.org/details/china-year-book-1935 | W/cyb1935.pdf; images cyb35-187, 188a, 557 |
| China Year Book 1939 | Public domain mark on archive.org | https://archive.org/details/china-year-book-1939 | W/cyb1939.pdf; images cyb39-53, 637, 653 |
| Becker, *A Critical Study of China's Monetary Problems, with Suggested Proposals for Reform*, University of Cincinnati thesis, 1938 | Copyright notice on each page; cite the figures only | https://scholar.uc.edu/downloads/4b29b599p?locale=es | W/uc-diss.pdf; image uc-164 |
| China Handbook 1950 | archive.org: "Public domain according to HathiTrust rights database" | https://archive.org/details/chinahandbook19500chin | W/china-handbook-1950.pdf; images ch50-492, 493 |
| China Handbook 1937–1943 | archive.org: "Public domain according to HathiTrust rights database" | https://archive.org/details/chinahandbook19300chin | W/ch1943.pdf; images ch43-fx (p. 537), ch43-cgu (p. 511) |
| FRUS 1939, vol. III | US government work | https://history.state.gov/historicaldocuments/frus1939v03/d862 | W/frus39-862.html |
| People's Bank of China, Chongqing chronicle for 1942 | Terms not checked | http://chongqing.pbc.gov.cn/chongqing/107674/3260646/index.html | W/pbc-cq-1942.html |

### 1.7 Disagreements, leads and failed searches

- **Misprint.** China Year Book 1939, p. 628, prints 1.052 for 1933. The duty figures give 1.956 and the thesis's dollar value gives 1.91 (0.504 ÷ 0.26347, derived). Do not use 1.052.
- **Two rates in 1939.** In the same telegram Shanghai's customs, under Japanese control, charged 3.925 yuan: "The collection rate set by the Superintendent today is 1 customs gold unit equals Chinese dollars 3.925".
- **No printed yearly average for 1939–41 was found**, only the trade totals used above.
- **Not read:** a University of Nevada thesis on the CGU notes (bot check); China Handbook 1951 and Chang Kia-ngau's *The Inflationary Spiral* (lending only); Hsiao Liang-lin's trade statistics, 1974 (no open copy found). Hsiao may print the averages for 1939–41.

---

## 2. Northeastern Provinces yuan

### 2.1 Verdict

**Ready to add.** The end rate is official. The yearly rates are tier C, because the official and market rates differ by up to 30%.

### 2.2 Entry as proposed

- **Code:** `X-CNE`. **Name:** Chinese Northeast yuan. **Aliases:** Northeastern Provinces circulation notes, Northeast Circulation Notes, NEC, 東北九省流通券, 東北流通券, 東北券.
- **Issuer:** CN. **Years:** 1945–1948. **Sub-unit:** none found in the sources read.
- **Economy:** Manchuria's own, `CN-MC`, as for `X-CNM`. The notes were for that region only, and prices there moved separately. China Handbook 1950, p. 473 (text): "For exclusive circulation in the nine Northeastern Provinces (Manchuria), the government issued the Northeast Circulation Notes late in 1945."
- **Written:** amounts in 圓 and 元 in the government's own orders of August 1948 (images). No separate sign was seen.

### 2.3 Values

Data: `data/east-asia-northeast-yuan.csv`. The hub is `X-CNU`: yuan of legal tender per Northeast yuan.

| Year | Value | Tier | Source and page | Quote |
| ---- | ----- | ---- | --------------- | ----- |
| 1945 | none | – | issued only from December | – |
| 1946 | 11 | C | US Central Intelligence Group report, distributed 1947-01-30, ¶7, p. 3 (image) | "The NEC exchanges officially with CNC at the rate of 1 NEC to 13 CNC. However, blackmarket prices put the NEC at the ratio of 1:10 or 1:12 with CNC." |
| 1947 | 11.5 | C | US Consul General at Mukden, 1948-05-27, FRUS 1948, vol. VII, doc. 204, p. 263 (text) | "the rate of exchange remain at the level prevailing during the past two years (CNC 11.5 equals about NE 1)" |
| 1948, to 22 August | 11.5 | B | Ministry of Finance to the Central Bank, 1948-08-31, National Archives (Taiwan) 0037/000308/1 (image) | "前頒折合率每東北流通券折合法幣十一元五角之規定自應即同時廢止停兌" (the rate issued before, of 11.5 yuan of legal tender per Northeast note, is to be abolished at the same time and exchange at it stopped) |

- **1946** is derived: (10 + 12) ÷ 2, the middle of the black-market range. The report describes autumn 1946. The official 13 goes in the note.
- **Direct dollar rates, for checking (tier C).**
  - Changchun, autumn 1946, same report ¶6, p. 2 (image): 450 on 1946-10-22, 430 on 1946-10-27, 365 on 1946-11-12. Mean 415 (derived). The report does not know whether they were official.
  - Mukden, 1947, FRUS 1947, vol. VII, doc. 178, p. 211 (text): "Black market value US dollar at Mukden now TP dollars 3,300 against TP dollars 1,000 March 1." The telegram is dated 1947-06-23.
- **Cross-check.** The app's 1947 rate for `X-CNU`, 49,667 per dollar, ÷ 11.5 = 4,319 Northeast yuan per dollar (derived). That is the right order beside 1,000 in March and 3,300 in June.
- **App consequence.** `X-CNU` has no dollar rate for 1946 or 1948, so a hub on `X-CNU` gives a dollar value only for 1947. For 1946 the mean of 415 per dollar could be used directly, at tier D: three days in one city.

### 2.4 Links

- **`X-CNM` → `X-CNE`, 1945-12, ratio 1, tier B.** US report, ¶1, p. 1 (image): "the Manchukuo currency is exchangeable for it at the rate of 1:1 in Nationalist-controlled areas". This link would replace the informational `X-CNM` → `X-CNU` link in `scripts/data/lineage.ts`. The first day of issue, 1945-12-21, is known only from Chinese Wikipedia, which cites the Jilin provincial gazetteer; the China Handbook says "late in 1945".
- **`X-CNE` → `X-CNG`, 1948-08-19, 300,000 Northeast yuan per gold yuan, tier A.** Regulations for the issue of gold yuan notes, art. 5, Presidential Gazette no. 80, 1948-08-20 (image): "所有以前發行之法幣，以叁佰萬圓折合金圓壹圓，東北流通券以叁拾萬圓折合金圓壹圓，限於中華民國三十七年十一月二十日以前無限制兌換金圓券" (all legal tender issued before is converted at 3,000,000 yuan to one gold yuan, and Northeast notes at 300,000 to one gold yuan, exchangeable without limit until 20 November 1948).
- The law therefore put one Northeast yuan at 10 yuan of legal tender (derived: 3,000,000 ÷ 300,000), not 11.5.
- **Soviet notes, for the note text.** Same report, ¶1: from August 1946 Soviet occupation yen were exchanged "at a rate of 2 Soviet yen to 1 NEC".

### 2.5 Prices

Only a fragment: Mukden's cost of living in May 1947 was "160 percent compared 100 percent April" (FRUS 1947, vol. VII, doc. 178, p. 211). No index was found.

### 2.6 Sources

| Source | Terms | URL | Local file |
| ------ | ----- | --- | ---------- |
| National Archives Administration, Taiwan, article with images of both orders | Terms not checked; the orders are official documents | https://www.archives.gov.tw/tw/arctw/69-2018.html | W/archtw-fig1.jpg, archtw-fig2.jpg, archtw-fig2z.png, archives-tw.html |
| US Central Intelligence Group, *Currency in Use in Manchuria*, CIA-RDP82-00457R000300220006-2 | US government work | https://archive.org/details/CIA-RDP82-00457R000300220006-2 | W/cia-manchuria-currency.pdf; images cia-mc-1 to 3 |
| FRUS 1948, vol. VII, doc. 204; FRUS 1947, vol. VII, doc. 178 | US government work | https://history.state.gov/historicaldocuments/frus1948v07/d204 and frus1947v07/d178 | W/frus48v7-204.html, frus47v7-178.html |
| China Handbook 1950 | As in 1.6 | As in 1.6 | image ch50-497 (p. 475) |

### 2.7 Disagreements, leads and failed searches

- **The reported "30 to 1" is wrong.** The law says 300,000 (叁拾萬). FRUS 1948, vol. VIII, doc. 333, p. 388 (text) agrees: "rate 300,000 to 1 gold yuan".
- **The archives' own article is wrong on one point.** It multiplies 300,000 by 11.5 and says 3.45 million yuan of legal tender were needed for a gold yuan. The law it reproduces says 3,000,000.
- **10 as a book rate.** China Handbook 1950, p. 475 (image), on loans in 1947: "Northeast Circulation Notes $30,300-million (equivalent to CNC$303-billion)".
- **A tear** hides a few characters in the letter of 1948-08-31. The 11.5 is clear.
- **The order that first set 13, or 11.5, was not found.** The date of the change is unknown.
- **Leads not read:** an article on the notes at fx361.com (bot check) and pages at fs7000.com and hljszw.org.cn (timed out). Search summaries of these speak of 1:13 at first and 1:10 from March 1948. Neither is verified.

---

## 3. Okinawa's B yen

### 3.1 Verdict

**Ready to add.** The rate from 1950-04-12 and the end in 1958 rest on the ordinances themselves. The years 1947–49 rest on a report of the occupation headquarters, December 1949.

### 3.2 Entry as proposed

- **Code:** `X-JPB`. **Name:** Okinawan B yen. **Aliases:** Type B military yen, B-yen, Ryukyuan yen, B円, B型軍票, 琉球円.
- **Issuer:** JP, as the islands' country today; the issuer in fact was the US military government. The wording needs a check against `docs/sensitivities.md`.
- **Years:** 1945–1958. **Sub-unit:** 100 sen (Ordinance 14 counts fractions in sen, and takes 60 sen as half a cent at 120 yen to the dollar).
- **Economy:** its own, the Ryukyu Islands. Trade and money were separated from Japan's, and from 1950 it was worth three Japanese yen. If no price series is added, it should show no purchasing power, not Japan's.
- **Written:** "¥" before the amount: "a fine of not more than ¥10,000", Special Proclamation no. 30, 1948-07-21, art. II (image).

### 3.3 Values

Data: `data/east-asia-b-yen.csv`.

| Year | Value | Tier | Source and page | Quote |
| ---- | ----- | ---- | --------------- | ----- |
| 1945 | 10 per US$ | D | Tenth Army Operational Directive no. 7, 1945-01-06, in Fisch, p. 242 (image) | "The provisional rate of exchange will be ten Supplemental Military Yen Series B to one U.S dollar. This rate will be used exclusively for pay of military and naval personnel and for accounting purposes." |
| 1946 | 1 Japanese yen | C | Special Proclamation no. 7, art. 1, effective 1946-04-15, p. 1 (image) | Bank of Japan notes "shall be exchanged for legal tender currency … at the rate of one for one." |
| 1947 | 50 per US$ | C | SCAP, *Economic Mission to the Ryukyus*, December 1949, p. 34 (image) | "A ¥50 per $1 military conversion rate was established for Japan, Korea, and the Ryukyus by the Far East Command in March 1947. There have been subsequent changes of this rate in both Japan and Korea, but the Ryukyuan rate has not been disturbed." |
| 1948 | 50 per US$ | C | same | same |
| 1949 | 140 per US$ | C | same, p. 34 (image) | "There existed a sizeable black market for MPC's which was paying around ¥140 for each $1 military certificate." |
| 1950 | 120 per US$ | B | Ordinance no. 6, 1950-04-12, art. I, p. 1 (image) | "the Military Conversion Rate of 50 Type "B" yen equal one U. S. dollar is changed to 120 Type "B" yen equal one U. S. dollar." |
| 1951–1957 | 120 per US$ | A | same | same |
| 1958 | 120 per US$ | A | High Commissioner Ordinance no. 14, 1958-09-15, sec. 2, p. 1 (image) | "shall be reduced to U. S. Dollars at the rate of 120 Type "B" Yen to One Dollar." |

- **1947 and 1948.** The 50 was a military rate, first meant only for soldiers' exchange, and later used to pay local workers. The report says that in March 1947 "in the Ryukyus the new rate seems to have been less out of line" than in Japan. No market rate was found for these two years.
- **1949.** The official rate was still 50. The market figure of 140 is for November and was paid for military payment certificates, dollar notes for the forces. The same report (p. 4, image) gives other rates of late 1949: imports sold on the free market "average about ¥250 to the dollar", exports "around ¥200 to the dollar". It calls the 50 "unrealistic".
- **1950.** 50 was the legal rate until 11 April. As the market was already near 140, the new 120 stands for the year better than an average with 50 would (100.63, derived: (101 days × 50 + 264 days × 120) ÷ 365).
- **Par with the Japanese yen held in law** until 1950, though the report says "For purposes of exchange with the Japanese yen 1-to-1, it is most inequitable" (p. 4). In 1945 Fisch, p. 147 (image): "declared legal tender on a one-to-one exchange basis with the other yen notes in circulation".
- **Three Japanese yen.** Ordinance 6, art. I: "The appropriate cross ratio between the Japanese yen (360/1 dollar) and the Ryukyuan yen (120/1 dollar) through the U. S. dollar is authorized for use." Derived: 360 ÷ 120 = 3. The Japan Times of 1950-04-13, p. 3 (image) says "three Japanese yen to one Ryukyuan yen". US House hearings of June 1952 (text; printed page not found) give 120 to the dollar and 3 Japanese yen as the rates then in use.
- **Black market against the Japanese yen.** Kabira 1991, p. 90 (text), at the second exchange of August 1946: "Ｂ軍票100円＝日本円120～130円の闇交換相場（法令上は１対１のパー交換)" (black-market rate of 100 B yen to 120–130 Japanese yen; by law an exchange at par). One could use 1.25 for 1946 (derived, the midpoint). One dated episode does not support a yearly rate, so par is kept and this goes in the note.
- **On the new rate** the Japan Times said it "generally reflects the prevalent wage and price levels throughout the islands."

### 3.4 Links

- **Start.** No single changeover. It circulated beside the Japanese yen at par from 1945, and was legal tender with it from 1946-04-15.
- **JPY → `X-JPB`, 1948-07-21, ratio 1, tier B, in the Ryukyus only.** All Japanese yen and B yen were handed in on 16–20 July 1948 (Special Proclamation no. 29, image) and new B yen paid out one for one: "正当と認定された額に対して1対1の比率で新通貨を受領します" (new currency is received one for one for the amount recognised as rightful; Okinawa Prefectural Archives, text). Special Proclamation no. 30, 1948-07-21 (image): "Type "B" Military Yen is hereby established as the sole legal tender in the Ryukyus."
- **`X-JPB` → USD, 1958-09-16, 120 B yen per dollar, tier A.** Ordinance 14, sec. 1 (image): "From and after 0001, 16 September 1958, the U. S. Dollar … shall be legal tender in the Ryukyu Islands. From and after 2400, 20 September 1958, the U. S. Dollar shall be the only legal tender in the Ryukyu Islands."
- **Amami.** The islands used B yen until they returned to Japan in December 1953 (Okinawa Prefectural Archives, text). The exchange there was not researched.

### 3.5 Prices

Fisch, Table 3, p. 148 (text) gives five retail prices as indices, June 1946 = 100, at half-yearly dates to June 1948. Rice: 100, 150, 257, 252, 300. Its source is Bank of the Ryukyus, *Finance and Economics* (Naha, 1956), p. 128, which was not read and is the lead for a longer index.

The SCAP report, p. 45 (image), has free-market retail prices at Naha for nine goods on six dates, 1948-06-30 to 1949-11-16. Local rice per shō: 120, 135, 96, 80, 65, 61 yen.

### 3.6 Sources

| Source | Terms | URL | Local file |
| ------ | ----- | --- | ---------- |
| Ordinance no. 6, 1950 | US military government document; site terms not checked | https://www3.archives.pref.okinawa.jp/RDA/data01/RDAP000027/index.html?page=110 | W/ord6-p110.png |
| High Commissioner Ordinance no. 14, 1958 | same | https://www3.archives.pref.okinawa.jp/RDA/data01/RDAP000030/index.html?page=151 | W/hcord14-p151.png |
| Special Proclamations nos. 7, 29 and 30 | same | https://www3.archives.pref.okinawa.jp/RDA/data01/RDAP000032/index.html?page=23 (also page=316 and page=333) | W/procl-p23.png, procl-p316.png, procl-p333.png |
| Okinawa Prefectural Archives, article on the unification of the currency | Terms not checked | in the CSV, row 1948 | W/opa-tsuka6.html |
| SCAP, Economic and Scientific Section, *Economic Mission to the Ryukyus*, December 1949 (Michigan State University Archives, UA 17.348, box 5384, folder 23) | US government report; site terms not read (its record page refused the request) | https://onthebanks.msu.edu/recordFiles/162-565-7221/UA17-348_Box5384_folder23.pdf | W/msu-f23.pdf; images msu-2, 7 (p. 4), 37 (p. 34), 48 (p. 45) |
| Fisch, *Military Government in the Ryukyu Islands, 1945–1950* (US Army Center of Military History) | US government work; archive.org: no known copyright restrictions | https://archive.org/details/militarygovernme00arno | W/fisch.pdf; images fisch-165, 167, 260 |
| Kabira, 戦後沖縄通貨変遷の検討, 琉球大学経済研究 42 (1991) | In copyright; short quotation | https://doi.org/10.24564/0002004362 | W/ryudai-no42p87.pdf |
| Japan Times, 1950-04-13 | In copyright; short quotation | – | W/jt-1950-04-13.pdf, jt-ryukyu.png |
| US House hearings, June 1952 | US government work | https://archive.org/details/sim_united-states-congress-hearings-prints-and-reports_1952-06-02_6 | W/hear52.txt |

### 3.7 Disagreements, leads and failed searches

- **The day in March 1947** when the 50 rate began was not found. A US paper, SWNCC 343/1 of 1947-02-26, "Revision of Yen-Dollar Military Conversion Rate", is known by title only (its catalogue page has a bot check).
- **Dates.** Proclamation 30 dates no. 29 to 26 June 1948; the archives and Kabira say 28 June. Ordinance 14 is dated 15 September 1958 on the document; Kabira says 12 September.
- **On Okinawa's main island** the B yen was withdrawn in August 1946 and restored as legal tender in 1947: from 1 August by the prefectural archives' chronology, while Kabira (p. 87, text) dates the proclamation to 7 October. A value for that year is for the islands as a whole.
- **No black-market dollar rate was found for 1946–48.**
