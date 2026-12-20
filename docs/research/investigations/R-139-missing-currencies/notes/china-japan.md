# R-139 notes: China and Japan

Research notes for task R-139, group China and Japan, 2026-12-20. Research mode: nothing in the app was changed.
Researched by a Claude Code research subagent (Claude Opus 5.5).

**Derived** marks my own arithmetic. Page numbers are the printed pages. The two books were read from the
repository's cached text layers (`.cache/books/peng-1994.json`, `.cache/books/von-glahn-1996.json`, made by
`pdf_text.py`), with the PDFs at the paths `cite.ts` gives (`peng-1994`, offset 52; `von-glahn-1996`, offset 15).
Peng's Ming table (p. 578) was read from the page image, rendered with PyMuPDF; its text layer jumbles the columns.

Both books are already registered in `cite.ts`, so every quotation below can be cited with `book('peng-1994', p, …)`
or `book('von-glahn-1996', p, …)` and checked by `pnpm data:citations`. Peng's translation is by Kaplan, who renders
the Song notes as "Exchange Notes" (jiaozi), "Coin Vouchers" (qianyin), "Account Notes" (huizi) and "Communicating
Medium" (guanzi), and the Ming baochao as "Great Ming Treasure Certificate". Quotations keep his words.

## How the app counts Song and Ming cash (read before using the figures)

- `X-CNW` (Chinese cash) is valued in silver. For Song it uses Peng's half-century silver prices "in cash as Song prices
  were written, in strings of 'reduced hundreds', probably 77 coins to the 100" (`ancient.ts`, `SONG_HALVES`). So a
  written string of 1,000 cash in the app's Song series is 770 coins.
- The huizi's face value was a string at that short count: "Officially valued at the short-string rate of 770 cash"
  (von Glahn, p. 53). Its market quotations (750, 620, 300 cash) are coins against those 770.
- So, at par, 1 guan of huizi = 1,000 written cash = 770 coins; at a market price of N coins it is 1,000 × N / 770
  written cash (**derived**). Using the quotations unadjusted against `X-CNW` would overstate the note's fall by 23%.
  Which convention a quotation uses is not always stated: Peng's 1173 figure is "600 cash full" (full count, 足錢), the
  others are not marked. This is an inference to be settled at integration, and a reason for tier D.
- Ming: `X-CNW` from 1368 is 1 tael to the string of 1,000 standard coins (`MING_STRINGS`), and the Ming tael (liang)
  is 37.3 g in Peng: "During the Ming Dynasty, a picul was 1.0737 hectoliters. An ounce was 37.3 grams" (p. 597, note).
  The app's own Yuan notes use the same 37.3 g (`before-1800.ts`, `LIANG`).

---

## 1. Southern Song huizi (會子), 1160–1276

### Recommendation: add (tier D), valued as a rate to `X-CNW`

The data are a handful of dated market quotations in two standard books that agree with each other. That is enough for
a coarse series at D, like the app's Yuan notes. The term-by-term redenominations after 1210 make it hard to say what
"one huizi" was; the proposal follows the note then current.

- **Proposed id:** `X-CNH` (free in `catalog.json`; checked 2026-12-20). Name: "Song huizi (paper money)". Aliases:
  huizi, 會子, hui-tzu, Account Notes, guanzi, 關子, Southern Song paper money.
- **Issuer:** CN. **Years:** 1160–1276. 1160: "The new paper monies created in 1160, known as huizi" (von Glahn, p. 51).
  1276: the Mongols redeemed the last Song paper money with their Zhongtong notes (Peng, p. 425, below).
- **Sub-units:** 1 guan (string) = 1,000 cash (wen) at the short count of 770; notes of 1 guan and smaller. Peng, p. 371,
  on the official Exchange Notes: "the Song used 770 cash to make one string". Denominations of the huizi itself were
  not read; leave sub-units to the guan of 1,000 wen unless a source is found.
- **Valued in:** cash, `hub: 'X-CNW'`, as written cash per guan of notes (see the convention above).

### Value series (market price of a 1-guan note, in coins)

In [data/china-japan-huizi.csv](../data/china-japan-huizi.csv).

| Year(s) | Coins per guan | Written cash per guan (derived, ×1000/770) | Source | Tier |
| --- | --- | --- | --- | --- |
| 1160–1165 | below face, not quantified | — | von Glahn p. 51 | — |
| 1168–1172 | about 770 (par) | 1,000 | von Glahn p. 51 | D |
| 1173 | 600 "full" | 779 | Peng p. 411 | D |
| 1185–1186 | 750 | 974 | Peng p. 411 (1185); von Glahn p. 53 (1186) | D |
| 1195 | 620 | 805 | Peng p. 411; von Glahn p. 53 | D |
| 1210 | 300–400 | 390–519 | Peng p. 411 ("300-400"); von Glahn p. 53 ("300") | D |
| 1233 | 500 (old notes, "in some localities") | 649 | Peng p. 423 | E |
| 1234 | old 330; new 429 | 429 (old); 557 (new) | Peng p. 423 | E |
| 1230s | "a mere 50" (nadir, unstated term) | 65 | von Glahn p. 53 | E |
| 1240 | 18th term = 5 strings of the 17th | — | Peng p. 423 | — |
| 1264–1276 | 18th term 257, 17th term 51 (Peng's reckoning) | 334 / 66 | Peng pp. 424–425 | E |
| 1276 | 50 strings of the last notes = 1 string of Zhongtong notes | see link | Peng p. 425 | D |

Quotations (all verbatim from the text layers):

- von Glahn, p. 51: "Initially, the Ministry of Revenue issued huizi notes, which were specie convert- ible, in relatively
  modest quantities (4.66 million guan per year), but even so they were received coolly by the public and failed to
  circulate at their face value." … "Over the next several decades, down to 1190, the huizi enjoyed the confidence of the
  market and circulated at very close to their face value." (The hyphen in "convert- ible" is a line break in the
  scan; quote around it.)
- von Glahn, p. 53: "Officially valued at the short-string rate of 770 cash, the market rate of huizi declined from 750
  cash in 1186 to 620 cash in 1195, and then to 300 cash by 1210. At their nadir in the 1230s, huizi traded at a mere 50
  cash."
- Peng, p. 411: "In qiandao 9, a 1-string Account Note was only worth 600 cash full of copper coins."
- Peng, p. 411: "By chunxi 12, a 1 string Lin’an Account Note was … only worth 750 cash." (The sentence breaks across
  footnotes in the text layer; cite the two halves separately: "By chunxi 12, a 1 string Lin’an Account Note was" and
  "only worth 750 cash.")
- Peng, p. 411: "A 1-string note fell to 620 cash. Though the authorities wanted to maintain the price of 1 string at
  770, they were not very success­ ful." (Soft hyphen in the scan.)
- Peng, p. 411: "In jiading 3 (1210), a 1-string Account Note was only worth 300-400 cash."
- Peng, p. 423: "During the year before that, a 1 string old Account Note was still worth 500 cash in some localities.
  After the new Account Notes had been issued, a string of the old was only worth 330 cash, and at the same time 1
  string 300 of the old notes could be exchanged for a 1 string new Ac­ count Note, which means that a 1 string new
  Account Note was only worth 429 cash."
- Peng, p. 423: "In the Spring of jiaxi 4 (1240), there was a regulation that 5 strings of the 17th term of Account
  Notes would be the equivalent of 1 string of the 18th term".
- Peng, p. 425: "Communicating Medium was equal to 770 cash, an 18th term Account Note was equal to 257 cash and a 17th
  term Account Note was worth 51 cash." (Peng's own reckoning from the 1264 rate of 1 guanzi to 3 of the 18th term,
  p. 424: "1 string of this was equated with 3 strings worth of 18th term Account Notes".)
- Peng, p. 425: "The exchange price then was 1 string of zhongtong notes for 50 strings of the old vouchers. That is to
  say, 100 strings of ready cash Commun­ icating Medium was only worth 1 ounce of silver."

**Cross-check.** The two books agree on 1186/1185 (750), 1195 (620) and 1210 (300, or 300–400). They are not fully
independent: von Glahn cites Song sources and secondary literature (note 12, not read), Peng the Song sources directly
(Three Pens of the Leisure Studio for 1185 and 1195; Song Collected Statutes for 1173 and 1210). The 1230s nadir of 50
(von Glahn) and Peng's 429 for the new notes of 1234 are for different terms and do not contradict each other.

**Tiers.** D for 1168–1210: market quotations, single places (Lin'an), short-count convention inferred. E after 1210:
one figure per term, and Peng's 1264 figures are his reckoning, not quotations.

**Links.**
- `X-CNW` → `X-CNH`, 1160: 1,000 written cash per guan (the face value; **derived** from the 770 short count). Display only;
  the app values the note by its own series.
- `X-CNH` → `X-CNZ`, 1276: 50 guan of the last Song notes per guan of Zhongtong notes (Peng, p. 425). Tier D. Peng
  says the old notes "must have been Jia Sidao’s ready cash Communicating Medium" (guanzi), not huizi; record that in
  the link's note. Cross-check against the app: the app's `X-CNZ` for 1260–1278 is 2 guan to the liang (18.65 g), so 50
  guan of Song notes = 18.65 g, 0.37 g a guan (**derived**). Peng's "100 strings … 1 ounce" gives the same, 37.3/100 =
  0.373 g (**derived**). They agree.

### Northern Song jiaozi (交子) and qianyin (錢引), Sichuan, 1024–1160s

**Recommendation: add later, or fold into the huizi entry as its predecessor; too thin on its own.** The notes were
redeemable in Sichuan iron cash, which the app does not have (the app's cash is bronze). A value series would need the
iron-to-bronze rate as well as the note's discount.

- Official issue from 1024: "in tiansheng 1 [1023], established the Yizhou Exchange Note Authority. From the 2nd month
  of the following year, it began to issue offi­ cial Exchange Notes." (Peng, p. 370.)
- Fixed denominations and backing: "At first they ran from 1 to 10 strings." (p. 371); "For every issue, 360,000 strings
  of such coins were employed, which amounted to 28 percent of the note issue limit." (p. 371).
- Iron to bronze: "It took 13 iron coins to equal 1 bronze cash." (p. 368, quoting Wang Yong, early Song); the 1014
  reminting fixed "1 copper coin to equal 10 iron ones" (p. 368); in 1091 "the people must exchange 1,700 iron coins
  before they can get 1,000 bronze coins" (p. 373, note).
- Renamed qianyin: "In chongning 4 (1105), the circuits outside Sichuan printed new style Cash Vouchers" … "It was not
  until daguan 1 [1107] that its Exchange Note Authority was formally renamed Cash Voucher Au­ thority" (p. 372).
- Discount data for the qianyin (Peng): 1147, "For counterfeiting 10 Coin Vouchers, there is to be a fine of 10
  Strings, with a market value of 8 strings, or if of copper coins, only 4 strings." (p. 409, note 35); "By the
  beginning of jiading a string was worth less than 400 cash, and later fell to 100 cash." (p. 412); recovery "to 500
  iron cash" (p. 422). These are in iron cash.
- No market discount for the jiaozi before 1107 was found beyond the private notes' redemption "for only 700 or 800
  cash" (p. 370), before 1023.
- Proposed id if added: `X-CNJ` is taken (Mengjiang yuan); use `X-CNQ` (free).

### Jin dynasty jiaochao (交鈔), 1154–1234

**Recommendation: not now (add later at E at best).** The Jin redenominated its notes at least five times in 1214–1223
and Peng's figures are mostly his reckonings of multiples. Useful only for a page with a rough path.

- Peng, p. 499: "At first the Exchange Certificates retained their credibility since the quantity of them in circulation
  was about the same as the quantity of ready cash." (late 1180s–1193).
- Peng, p. 500: "the value of money had fallen to one- thousandth of its former level, so that each string of Exchange
  Certificates was worth less than one cash." (1214).
- Peng, p. 501: "Zhenyou Circulating Treasure paper notes were issued, with 1-string of them equated with 1,000-strings
  of Treasure Deeds." … "they fixed its value at 4-strings to one ounce of silver" … "Before xingding 5 (which ended in
  1222), an ounce of silver could buy over 800 strings worth of Circulating Treasure." … "In yuanguang 1 (1222), a shift
  to issue of Xing­ ding Treasure Spring occurred, each string’s worth of which was equal to 400 strings of Circulating
  Treasure notes. Two-strings of it was worth 1 ounce of silver".
- von Glahn, p. 53: "As severe as the depreciation of Song huizi was, the value of paper money sank even lower in the
  Jin realm."
- Start year 1154 is from general knowledge and was **not verified** in either book in this pass (Peng pp. 465–468 cover
  the Jin notes' issue; not read).

---

## 2. Ming baochao (大明通行寶鈔), 1375–about 1500

### Recommendation: add (tier C to 1436, D after), valued in silver (XAG)

Peng prints a table of the note's official and market price, in cash and in ounces of silver, for 36 years from 1376 to
1618 (p. 578). von Glahn gives independent market quotations for 1390, 1394, 1425 and 1436 that agree with it.

- **Proposed id:** `X-CNP` (free). Name: "Ming baochao (paper money)". Aliases: baochao, 寶鈔, Da Ming tongxing baochao,
  大明通行寶鈔, Great Ming Treasure Certificate, Ming paper money, chao, 鈔.
- **Issuer:** CN. **Years:** 1375–1500. Start: "in 1375 the court com- mitted itself to reviving paper currency. The new
  paper notes, known as the Da Ming tongxing baochao (or simply baochao)" (von Glahn, p. 71). End: "after the hongzhi
  period [1488-1506], Treasure Certificates no longer had any significance in the monetary economy" (Peng, p. 577). The
  state kept paying salaries in notes to 1618 (table), so the end could be 1505 (end of Hongzhi) or later; I recommend
  1505, with the later points as notes only.
- **Sub-units:** 1 guan (string) = 1,000 wen; notes of 100 to 500 cash. Peng, p. 537: "It came in six denominations:
  l(X)-cash, 200-cash, 300-cash, 400-cash, 500-cash and 1-string" (the text layer reads "100" as "l(X)"; check the page
  image before quoting).
- **Valued in:** silver, `hub: 'XAG'`: grams = 37.3 × ounces of silver per string (**derived**).

### Issue parity

Peng, p. 537: "Each string was equated with 1,000 copper cash or 1 ounce of silver. Four strings were equal to 1 ounce
of gold." Peng, p. 574, note: "The Board of Revenue memorialized that 1 ounce of silver, 1,000 cash, a 1- string
Certificate would be discounted for 1 picul of rice." (1376.) von Glahn, p. 76, quoting Huang Fu (1436): "In the Hongwu
period [1368-98] a liang of silver was equivalent to three to five guan of paper money, yet today one liang of silver is
worth more than a thousand guan."

### Value series: Peng's table (p. 578), read from the page image

In [data/china-japan-baochao.csv](../data/china-japan-baochao.csv), with every column as printed. Figures in brackets
are Peng's own extrapolations ("The figures for silver and coins in the following table which are in parentheses are all
extrapolations", p. 577, note). Peng's columns: official price per string in coin (cash) and silver (oz); market price
per string in coin (cash) and silver (oz).

Proposed anchors (silver per string; grams **derived** at 37.3 g):

| Years | Silver per string (oz) | Grams | Basis | Tier |
| --- | --- | --- | --- | --- |
| 1375–1385 | 1.0 | 37.3 | official parity, 1375–76 | C |
| 1386–1390 | 0.20 | 7.46 | official, 1386 and 1391 | C |
| 1390 | market 250 cash (von Glahn) | 9.3 | 250 cash at 1,000 cash/oz (**derived**) | C |
| 1392–1394 | market 160 cash | 5.97 | market (Peng; von Glahn 1394) | C |
| 1395–1396 | (0.10) | 3.73 | official, Peng's extrapolation | D |
| 1397–1406 | 0.07153 | 2.67 | official, 1397 | C |
| 1407–1412 | 0.0125 | 0.466 | official, 1407 | C |
| 1413–1424 | 0.0476 official; 0.012 market (Yongle "during") | 0.448 (market) | prefer market | D |
| 1425–1428 | below 0.02 face (von Glahn); 0.0025 official 1426 | 0.093 | official 1426 | C |
| 1429–1435 | 0.01 | 0.373 | official 1429, 1432 | C |
| 1436–1447 | 0.0009 market (1436); "more than a thousand guan" to the liang (von Glahn) | 0.034 | market | C |
| 1448–1451 | 1–10 cash market | — | Peng; at 1,000 cash/oz, 0.001–0.01 oz (**derived**) | D |
| 1452–1455 | 0.002 official | 0.075 | official (500 strings = 1 oz) | D |
| 1456–1464 | 0.00142 official | 0.053 | | D |
| 1465–1486 | market 0.9 cash 1465 and 1487; 0.00045 oz 1477 | 0.017 | market 1477 | D |
| 1487–1505 | Qiu Jun: "one tael silver equals 1,000 cash in coin equals 100 guan" was ten times the market | 0.037 | von Glahn p. 81–82; market ≈ 1,000 guan/tael (**derived**) | D |

The official prices were the rates at which the state paid salaries or took taxes, set above the market. Where Peng
has a market figure it should win. The official figures 1397–1435 are the only figures for many years; they are D or C
depending on how close they came to the market (the 1407 and 1429 official prices are close to von Glahn's "less than 2
percent of their face value" in 1425).

Key quotations for the entry:

- von Glahn, p. 72: "In 1390, officials reported that in the markets of Jiangnan the one-guan note had an exchange value
  of only 250 cash, a mere one-fourth of its nominal value."
- von Glahn, p. 72: "By 1394, the market value of the on e-guan baochao had fallen to 160 bronze coins in Jiang- nan."
  (Scan breaks; quote "the market value of the" and "had fallen to 160 bronze coins".)
- von Glahn, p. 72: "Between 1378 and 1397, the value of silver, measured against paper currency, had risen ten-fold".
- von Glahn, p. 74: "At the time of Yongle's death in 1425 the baochao circulated at less than 2 percent of their face
  value."
- von Glahn, pp. 81–82: "He proposed the following formula: one tael silver equals 1,000 cash in coin equals 100 guan of
  paper money." … "his proposed devaluation of paper currency, to i percent of its nominal value, still would have cried
  up paper notes to ten times their current market value." (Text layer reads "1 percent" as "i percent"; check image.)
- Peng, p. 574: "In hongwu 27 [1394], in the Liangzhe, Jiangxi, Min and Guang region, a 1-string Treasure Certifi- cate
  was only worth 160 copper cash."
- Peng, p. 576: "In zhengtong 13, the price of Treasure Certificates in copper cash, for both new and old certificates,
  ranged from 1 or 2 to 10 cash per string of Certifi- cates."
- Peng, p. 576: "500 strings of Certificates yielded 1 ounce of sil- ver." (1452.)

**Cross-check.** von Glahn and Peng agree on 1390–1394 (250 then 160 cash; Peng's table puts 160 at 1392 from the Ming
History and at 1394 from the Investigation of Literary Remains Continued). Both put the note below 2% of face by the
mid-1420s and at about a thousandth of face by 1436 (von Glahn: "more than a thousand guan" to the liang; Peng 0.0009
oz). They draw on the same Ming sources (Veritable Records, Ming History), so they confirm the reading rather than the
underlying record.

**Links.**
- `X-CNZ` → `X-CNP`: none. The Yuan notes ended by 1356 or so and the Ming did not convert them. No link.
- `X-CNP` → `X-CNW`: display only, 1375, 1,000 cash per string (the issue parity, Peng p. 537). Tier C.
- Nothing succeeded the baochao; silver (`X-CNL` only from 1644) and cash took its place.

---

## 3. Japan's twelve imperial coinages (kōchō jūnisen 皇朝十二銭), 708–958

### Recommendation: not as a converted currency now; add later as display-only (like a page with no rate), or with a rice-based value if the app gains one

Only rice and cloth prices exist. No silver or gold value of the copper mon was found in any source read. The silver
coin (Taihei genpō, 760) and gold coin (Kaiki shōhō) had legal ratios to the copper coin, but no weight or fineness
that could be cited (the museum says their circulation "is not clear"). A silver series would have to go through
Chinese silver prices for rice or copper, which no source does for Japan. So only a rice-based value is possible.

- **Proposed id:** `X-JPK` (free; `X-JPC`, `X-JPM`, `X-JPR` are taken). Name: "Japanese imperial mon (kōchō jūnisen)".
  Aliases: kōchō jūnisen, 皇朝十二銭, 本朝十二銭, Wadō kaichin, 和同開珎, wadōkaichin, wadōkaihō, Mannen tsūhō, 萬年通寳,
  Jingū kaihō, 神功開寳, Ryūhei eihō, 隆平永寳, Kengen taihō, 乾元大寳, mon, 文, kan, 貫.
- **Issuer:** JP. **Years:** 708–987 recommended (first issue to the last recorded attempts to keep coin in use). The
  museum's chronology: "708 和銅1 和同開珎（銀銭、銅銭）発行" … "958 天徳2 乾元大宝 発行" … "987 銭貨を用いないことを制止する
  15大寺に銭の流通を祈祷させる" (catalogue p. 28). Its history page: "958年発行の乾元大宝を最後に新たな銭貨は発行されなかった。"
  ja.wikipedia (皇朝十二銭) says records of coin use stop in the early eleventh century: "日本では11世紀初頭をもって貨幣使用の
  記録は途絶え". 708–958 (the issues alone) is the alternative.
- **Sub-units:** 1 kan (貫) = 1,000 mon. The catalogue uses kan for sums (the 711 rank rule: 郡司 had to have saved "６貫以上
  の銭貨", p. 11), and ja.wikipedia states the rule: "十貫（1万枚）以上蓄銭した場合" (和同開珎). 
- **Successor:** none directly; after a gap with no coin (rice, silk and cloth as money, 11th to mid-12th century) came
  Chinese coins counted one to the mon, which the app's `X-JPC` covers from 1336. No lineage link; a display-only note
  on `X-JPC`'s page could say the mon of account continued from Song coins in the twelfth century.
- **Predecessor:** Fuhonsen (富本銭), late 7th century; no value data. Not proposed.

### Sources

The main source is the Bank of Japan's Currency Museum (Institute for Monetary and Economic Studies): the exhibition
catalogue 『和同開珎の時代とくらし』 for the 1,300th anniversary of the coin ("２００８年は、和同開珎が発行された７０８（和銅元）年から
１３００年にあたります", p. 2 of the PDF), published as PDFs at
https://www.imes.boj.or.jp/cm/research/zuroku/ (files `mod/07kikaku_wadocatalogue01-05.pdf` … `26-48.pdf`). Read
2026-12-20 from their text layers (copies in `.cache/research/R-139/china-japan/`). Printed page numbers are the
catalogue's own (pp. 2–28). Its history page https://www.imes.boj.or.jp/cm/history/content/ was also read.
Tier: the museum is the central bank's; it summarises the chronicles (続日本紀, 日本後紀 and others), which are not
read here. Treat as B for dates and legal ratios, D for prices (a chart with rounded figures).

### What the sources give

Legal ratios:

- 711, grain: "711（和銅4)年5 月には、穀6 升を銭1 文と高い価値に定め" (catalogue p. 5); chronology "711 穀6升＝銭1文と定める"
  (p. 28). 穀 is grain, probably unhusked rice (an inference).
- 712, cloth and wages: "布１常＝銭5 文という交換率を定め" (p. 11); "712（和銅5）年冬から労働者への賃金は、和同開珎で支払われ
  ました。動員された成人男子１人につき、１日１文でした。" (p. 11).
- 721–722, devaluation: "721（養老5）年、722（養老6）年、国家の定めた価値（法定価値）と民間で使用される価値（実勢価値）を合わせ
  るため、それまでの法定価値を切り下げました。" (p. 5). The catalogue gives no figure; the chronicle (続日本紀, 養老5–6) would.
  **Not read**; lead for a later pass.
- 760, Mannen tsūhō: "万年通宝は、和同開珎の10 倍の価値を与えられ、また金・銀・銅銭の換算率は1：10：100 と定められました。" (p. 5).
- 772 and 779: "772（宝亀3）年、和同開珎の使用を禁止し、神功開宝と万年通宝を同じ価値としましたが、結局、779（宝亀10）年に、
  和同開珎を含めた3 種類をすべて同じ価値にしました。" (p. 5). So Jingū kaihō (765) was not ten times the Mannen coin.
- 796, Ryūhei eihō: "下落した銭貨価値をもとの水準に戻すため、価値は旧銭の10 倍とされ" (p. 15).
- The rule for later issues: "新銭を発行する際に新銭１枚＝旧銭10枚とする政策をとったこと" (history page). ja.wikipedia
  (皇朝十二銭): "この時、和同開珎10枚と万年通宝1枚との価値が等しいと定められた。この定めはその後の改鋳にも踏襲された。"
  The catalogue's notes on each Heian issue (p. 15) give dates but state the 1:10 rule only for 796.

Dates of issue (catalogue pp. 5, 15, 28): Wadō kaichin 708-05-11 (lunar; ja.wikipedia converts to 708-06-03 and the
copper issue to 708-08-29); Mannen tsūhō 760; Jingū kaihō 765; Ryūhei eihō 796; Fuju shinpō 818; Jōwa shōhō 835;
Chōnen taihō 848; Jōeki shinpō 859; Jōgan eihō 870; Kanpyō taihō 890; Engi tsūhō 907; Kengen taihō 958. Table in
[data/china-japan-kocho.csv](../data/china-japan-kocho.csv).

Prices (the chart "《米1 升を買うために必要な金額の変化》", p. 13): rice, 1 shō ("現在の約4合分"), "約5 文 約11 文 約30 文" for
"（751-760 年） （762 年） （764 年）". The page explains that Wadō kaichin stayed the unit of price until 772: "772（宝亀3 ）年に通用が
停止される頃まで、和同開珎が基本的な価格の表示単位でした。" The Nagaya-ō wooden tablet on the same page prices cooked rice at
"別笥一文" and sake at "酒五斗直五十文" (early 8th century).

Cross-check: ja.wikipedia (皇朝十二銭) says a mon first bought about 2 kg of rice and, by the mid-ninth century, a
hundredth to a two-hundredth of that: "和同開珎が発行されて間もないころには、銭1文で米2kgが買えたが、9世紀中ごろには、買える米の量は100分の1
から200分の1にまで激減してしまった。" Unsourced in the article. 6 shō of grain at about 0.72 litre each (4 modern gō of
0.18 l, **derived**) is about 4.3 litres of grain, a little over 2 kg if unhusked rice is about half husked by volume
(**derived**, rough; an inference). The museum's 5 mon a shō in the 750s is about 30 times dearer than the 711 legal
rate (**derived**: 6 shō grain ≈ 3 shō rice per mon in 711, against 0.2 shō in the 750s), so the coin had fallen far
before the first 1:10 reissue. The KAKENHI report of a study of Shōsōin prices (Ichikawa Rie, project 09J40143) found
rice dear in 762 and all prices dear in 764, which fits the museum's 11 and 30 mon. Report not read beyond its summary
in a search result: **unverified**.

### If a rice-based value is wanted later

A series would be: 711, 6 shō of grain a mon (legal, B for the law, not a market price); 751–760, 1/5 shō of rice;
762, 1/11; 764, 1/30 (D). After 779 the mon of account is the newest coin, at ten old ones a reissue; nothing was found
to price rice in it in the ninth or tenth century beyond ja.wikipedia's unsourced "100分の1から200分の1". The app's
"goods" conversions use wheat and similar prices; this would need a rice price in another currency for the same years,
which no source here gives.

### History quotations (Japan)

- BoJ history page: "律令国家は、富本銭を含め13種類の銅銭を発行した。新銭を発行する際に新銭１枚＝旧銭10枚とする政策をとったこと、銅銭の
  軽小化や質の粗悪化（原材料の銅不足による鉛の含有率の増加）により、銅銭の価値は急速に低下し、銅銭に対する人々の信用は失われた。"
- BoJ history page: "10世紀の銭貨発行を最後として銭貨流通が途絶えると、価値が安定した米や絹・布（麻布）が銭貨の代わりに貨幣として使われた。"
- en.wikipedia, Wadōkaichin: "Wadōkaichin (和同開珎), also romanized as Wadō-kaichin or called Wadō-kaihō, is the oldest official
  Japanese coinage, first mentioned for 29 August 708 on order of Empress Genmei." and "This coinage was inspired by the
  Chinese Tang dynasty coinage (唐銭) named Kaigen Tsūhō".
- en.wikipedia has no article "Kōchō jūnisen" (the API returned "missing" on 2026-12-20).

### Symbol

文 (mon). It is written so in Japan's own documents of the time: the Nagaya-ō tablets as reproduced in the catalogue,
"酒五斗直五十文" and "右銭一百四十九文" (p. 13, early 8th century). The coins themselves carry no unit. Recommended: 文.

### Picture

`File:Wadokaichin coin 8th century Japan.jpg`, CC BY-SA 3.0, by PHGCOM, "photographed at Tokyo Currency Museum" (an
original coin in the museum's case). Looked at: a clear obverse, 和同開珎, slight dark background edges. Alternative:
`File:Wadokaichin copper coin.jpg` (same photographer and licence; not looked at).

---

## Pictures, symbols and history quotations (China)

### Huizi

- Picture: `File:Hui zi.jpg`, "Public domain" on Commons, with no author, date or description. Looked at: an impression
  from the surviving bronze printing plate of the Hangzhou huizi office (the title strip reads 行在會子庫). It is a print,
  probably modern, from an original plate; the file page gives no source. Use only if nothing better is found; a photo
  of the plate itself (National Museum of China) was not found on Commons in this pass.
- Avoid `File:Jiao zi.jpg` and `File:Hue-tzu (Song Dynasty government issue), 1023 - John E. Sandrock.jpg`: both show a
  note "1023" that is a later reconstruction or catalogue drawing (an inference from the descriptions: "scan from
  《社会历史博物馆》" and "An illustration of a Chinese banknote from a paper … by John E. Sandrock").
- Symbol: none proposed. The plate's text may read 大壹貫文省 ("one guan, short count"); read from a low-resolution image,
  **unverified**.
- Sub-units, second source: en.wikipedia, Huizi (currency): "The first Huizi note had a nominal value of 1 guàn, but
  subsequently notes of 200 wén, 300 wén, and 500 wén were introduced in 1163."
- History quotations: en.wikipedia, Huizi (currency): "The Huizi (simplified Chinese: 会子; traditional Chinese: 會子;
  pinyin: huì zi), issued in the year 1160, was the official paper money of the Chinese Southern Song dynasty." and
  "The value of the Huizi had lowered so much that a guàn was only accepted at between 300 and 400 cash coins". von
  Glahn, p. 248: "The new paper currency (huizi) instituted in 1160 linked the monetary system to silver, which provided
  the bulk of the reserve funds backing the huizi notes."

### Baochao

- Picture (first choice): `File:Printing plate for the Ming one string banknote.jpg`, CC BY-SA 3.0, by BabelStone, "Copperplate
  for printing the Great Ming one string banknote. Ming Dynasty (1368-1644)." An original object. Not looked at.
- Picture (a note): `File:大明通行寳鈔 銭一貫文紙幣.jpg`, CC BY-SA 4.0, by KKPCW: a Hongwu-period 1-guan note in the MUFG Bank
  currency museum, photographed in its case. Looked at: the note is clear but the case glass, label and a modern banknote
  sheet are in the frame; it would need cropping. `File:1 Guàn (1000 wén) - Treasury of the Ming Dynasty (1368-1399) 01.jpg`
  ("Public domain", credit "China – Empire. (Banknote.ws)") was not looked at; its provenance is a dealer site.
- Symbol: none proposed. The note prints its value as 壹貫 (one guan) according to descriptions; not read from an image here.
- History quotations: en.wikipedia, Great Ming Treasure Note: "They were first issued in 1375 under the Hongwu Emperor."
  and "the fact that it was a fiat currency and that the government largely stopped accepting these notes caused the
  people to lose faith in them as a valid currency causing the price of silver relative to paper money to increase."
  von Glahn, p. 71: "from the first the Ming baochao were nonconvertible."

---

## Failed searches and inaccessible sources

- The Shoku Nihongi entries for 711 (穀六升) and for 721–722 (the devaluation's figures): not found online in this pass.
  Web searches and Wikisource searches (ja, zh) for "穀六升" with "錢一文" found nothing relevant. The National Diet
  Library's digital collection (国史大系) was not tried.
- Commons search API: requests returned errors (a rate limit) after the first few; Commons files were then taken from
  the images used on the Wikipedia articles and checked one by one.
- en.wikipedia "Kōchō jūnisen": no such article (the API said "missing").
- Not read (leads, **unverified**): von Glahn's chapter "The origins of paper money in China" (Goetzmann and Rouwenhorst,
  eds., The Origins of Value, 2005) and his Economic History of China (2016), which may tabulate huizi values; Miyazawa
  Tomoyuki, 宋代中国の国家と経済 (1998); Kusano Yasushi on huizi; Sakaehara Towao, 奈良時代流通経済史の研究 (1992), and 日本古代銭貨流通史の研究,
  for Nara prices; Ichikawa Rie's Shōsōin price study (KAKENHI 09J40143); von Verschuer, Across the Perilous Sea and Rice,
  Agriculture, and the Food Supply in Premodern Japan; Farris. Lui/Tsien and Kuroda were not looked at.
- Peng's Jin chapter, pp. 465–468 (the issue of the jiaochao and its start year), not read.
- The task brief mentions a von Glahn table of the baochao's silver value by year; no such table is in Fountain of
  Fortune (its tables 1–2 are Huizhou land contracts). The table is Peng's (p. 578).

## Summary of recommendations

| Currency | Id | Years | Valued in | Key figure | Recommendation |
| --- | --- | --- | --- | --- | --- |
| Song huizi | `X-CNH` | 1160–1276 | `X-CNW` (written cash per guan) | 770 coins at par; 750 (1186), 620 (1195), 300 (1210), 50 (1230s) | Add, D (E after 1210) |
| Jiaozi / qianyin | `X-CNQ` | 1024–1160s | iron cash | 10 qianyin worth 8 strings (1147) | Add later |
| Jin jiaochao | — | 1154–1234 | — | below 1 cash a string by 1214 | Not now |
| Ming baochao | `X-CNP` | 1375–1505 | XAG (37.3 g × oz per string) | 1 oz (1375); 0.0125 (1407); 0.0009 (1436) | Add, C to 1436, D after |
| Kōchō jūnisen | `X-JPK` | 708–987 | rice only | 6 shō grain a mon (711); 5, 11, 30 mon a shō of rice (750s, 762, 764); new coin = 10 old | Not as converted; display-only or later |
