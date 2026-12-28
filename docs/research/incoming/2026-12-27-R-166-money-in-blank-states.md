---
task: R-166
source: Claude (chat research session)
received: 2026-12-27
prompt: none (the user's request in chat)
status: verifying
---

# Money in the map's blank states: candidates

Baseline: revision `5a424d7`. "Blank" means a Cliopatria state with no currency on it in `static/data/map/use.json`. Entry years follow the map's numbering, in which 118 BCE is -117.

**How it was read.** Each item is marked:

- **[P]** page opened through a page-fetching tool, which returns extracts.
- **[S]** search extract only. The page itself was not opened.

No page images were read, so check every quotation and figure before it goes into a `cite`. Wikipedia is used where its own sources (Hartill, Thierry, Gabel) were not opened. No conversion values are proposed, but for rough ones for Aksum's brass (section 13) and the Kazakhs' sheep (section 14).

**Applied on 2026-12-27:** the areas marked `reuse` in the table, but for Bengal's cowries, and notes on fourteen states without coins ([what and why](../m0-data-sources.md#known-money-third-round-and-states-without-coins-2026-12-27-r-166)). No new currency is in the app yet. **Corrected on 2026-12-28:** the Bahmani tanka was filed under `X-IND`, which is Delhi's billon; it is `X-INT`, Delhi's silver tanka. The two areas of section 8, the four of section 9 and the eight areas and one remaining note (the Kazakhs) of section 10 are proposed, not applied. Balhae's silk and rice (section 11) are on the map. Sections 12 to 14, 17 to 20 and 22 to 29 are proposed only; section 21 is a sensitivity review. **What is left to do is listed in section 15.**

**Settled in the app since (commit `0aeff13`):** the Bukharan tanga is in as `X-XSH`, with values from Davidovich's own UNESCO chapter; Armenia and Makuria are in with that commit's years, which replace the ones proposed here. Novgorod's denga (`X-NVD`, with a fineness) and silver by weight in Lan Xang are in too, by `9835b8e` and `e7b0b77`. Those rows are gone from the table.

## Summary

**Every proposed area is in one table:** [2026-12-27-R-166-proposed-areas.csv](2026-12-27-R-166-proposed-areas.csv), 210 rows for 183 states, each with its years, whether it is dotted, a confidence and the section below that gives the evidence. The years were checked against Cliopatria's: 29 rows still take in years when the map lacks the state (section 15, part 5). The ids beginning `X-NEW-` are placeholders.

- **32 currencies already in the app** would cover more states. These are the cheapest to add.
- **62 currencies would be new.** Those that can carry a value from what was read: Georgia's _sirma_ abazi and Wallachia's silver ducat (section 28), the Indo-Parthian tetradrachm (section 27), Sri Lanka's gold _kahavanu_ and the Yuezhi tetradrachm (section 25), the Mongols' _bodo_ of livestock (section 24), Masud Beg's dirham (section 23), the dirham of Córdoba and the Nabataean drachm, whose fineness was found in the sixth pass (section 9), the Macedonian stater (section 10), and the ban liang, in goods (section 8). The Bactrian and Cappadocian drachms have weights but no fineness. So have the Idrisid dirham, the mainland South-East Asian coin, and section 26's Rum dirham, Saadi dinar and Yemeni dinar.

**How much of the map is blank** (area × years, worked out on 2026-12-28, after the ninth pass, from `use.json`):

| Years | Money on the map | A note | Proposed here, not yet on it | Still blank |
| --- | --- | --- | --- | --- |
| 500 BCE–499 | 59% | 2% | 7% | 32% |
| 500–999 | 53% | 7% | 6% | 34% |
| 1000–1499 | 61% | 7% | 5% | 27% |
| 1500–1799 | 73% | 8% | 3% | 16% |
| All four | 62% | 6% | 5% | 27% |

Most of what is still blank is steppe: the Xiongnu, the Kimek-Kipchaks, the Xianbei, Scythia, the Yuezhi, the Uyghurs and the Yenisei Kyrgyz. Little there will be filled by adding coins.

These shares count only money tied to a state by name. States covered through today's borders, such as the Maya, count as blank here, so the true figures are somewhat lower.

## 1. Warring States China

All of these states are blank on the map. So are the Qin Dynasty and the first 88 years of the Han, because `X-CNW` starts at -117.

### Ban liang (new currency)

- The Qin state's first official coinage is dated to 336 BCE, from the _Records of the Grand Historian_ ([ancientwarhistory.com](https://ancientwarhistory.com/?p=18345) [S]).
- **Sources differ:** Wikipedia has it cast possibly from 378 BCE ([Ancient Chinese coinage](https://en.wikipedia.org/wiki/Ancient_Chinese_coinage) [P]). 336 is the safer start.
- Notional weight: 12 zhu, about 8 g (same page [P]).
- Qin also paid in standard lengths of cloth, one to eleven coins ([Metropolitan Museum 717364](https://metmuseum.org/art/collection/search/717364) [S]). This is a real exchange ratio, though the date it applied is not given in the extract.
- It was replaced by the san zhu in 119 BCE and the wu zhu in 118 BCE ([Han dynasty coinage](https://www.Wikipedia.com/wiki/Han_dynasty_coinage) [S]).

_Proposal:_

```ts
// Ban liang
['h:Qin', -335, -218, true],
['h:Qin Dynasty', -217, -203],
['h:Han Dynasty', -205, -118],
```

This closes the gap up to `X-CNW` and fills the largest blank area in this group (Qin 2.3 million km², Han up to 4.9 million km² by the map's own shapes).

### Spade money (new currency)

| Type         | States                         | Years                                                                                                   | Unit                          |
| ------------ | ------------------------------ | ------------------------------------------------------------------------------------------------------- | ----------------------------- |
| Arched foot  | Wei (Liang), Han               | Wei 425–344 BCE, Han 403–230 BCE [P]; these are spans given for the states, not dated coins             | half, one or two jin          |
| Pointed foot | Zhao                           | 350–250 BCE ([Fitzwilliam 246781](https://data.fitzmuseum.cam.ac.uk/id/object/246781?format=txt) [S])   | one jin, or half              |
| Square foot  | Han, Zhao, Wei, Zhou, Yan      | Warring States                                                                                          | about half a jin              |

The jin standard is about 14 g ([Spade money](https://wikipedia.com/wiki/Spade_coin) [S]). Hollow-handled spades are older (inscribed ones about 700 BCE [P]) and not tied to a state in what was read.

_Proposal:_ dotted for `h:Wei` -403 to -343 (the map has no Wei before -403), `h:Han` -402 to -230, `h:Zhao` -349 to -249. Leave `h:Eastern Zhou` and Yan's spades until dated examples are found.

### Knife money (new currency)

- States: Qi, Yan and Zhao ([Knife money](https://wikipedia.com/wiki/Knife_coin) [S]). Zhongshan had its own, with 1,501 found at its capital ([ancientwarhistory.com](https://ancientwarhistory.com/?p=18402) [S]).
- Weights: Yan's pointed-tip knives 11–16 g and its Ming knives about 16 g [P]; Qi's 45.5–50.9 g [S]. **They need at least two currencies, or no value**, since a Qi knife holds about three times the bronze of a Yan one.
- Start: Qi's is argued as 685 or 386 BCE [P].

_Proposal:_ dotted, `h:Qi` -385 to -218, `h:Yan` -359 to -220 (360 BCE is when the page has the Yan mint city become its capital; that is a proxy), `h:Zhongshan` -365 to -291.

### Chu (new currency)

- Bronze pieces modelled on cowries, and stamped gold plate, 3–5 mm thick [P]. One hoard had about 16,000 bronze pieces ([Chinese coin](https://en.Wikipedia.com/wiki/Chinese_coin) [S]).
- **Sources differ on the years:** 6th–5th centuries BCE [P]; the Warring States ([Google Arts & Culture record](https://artsandculture.google.com/asset/two-“ant-nose”-yibi-coins-unknown-creator/nAFrn_kxx94Fhw) [S]; museum not named in the extract); 8th–3rd centuries BCE (a dealer's caption [S]).

_Proposal:_ dotted, `h:Chu` -474 to -223, the span the museum records support. Weights vary too much for a value.

**A second search for dates** found nothing better than Hartill at second hand: a dealer-collector forum gives his range for the commonest spades as 400–220 BCE ([Numis Forums](https://www.numisforums.com/topic/9739-chinese-spade-knife-and-other-non-round-coins-of-the-warring-states-period/) [S]). That would carry Wei's spades past 343. Settle it from the book.

**Still blank after this:** Lu, Song, Wu, Yue, Jin, and everything before the Warring States. Cowries under the Shang and Western Zhou are the lead. A [Cambridge Element on shell money](https://www.cambridge.org/core/elements/shell-money/59F5D361C6CA7C596A8C168C84A960D0) [S] cites bronze inscriptions that price exchanges in cowries.

## 2. Metal by weight

### Pagan: silver by the klyap (reuse `XAG`)

- In 13th-century inscriptions the klyap of silver is a measure of value, a medium of exchange and a means of payment for debts and taxes: Wicks, _Money, Markets, and Trade in Early Southeast Asia_ ([copy](https://dokumen.pub/money-markets-and-trade-in-early-southeast-asia-the-development-of-indigenous-monetary-systems-to-ad-1400-9781501719479.html) [S]).
- Prices: land at 15 klyap a pay in 1244 (Wicks, p. 141 as numbered in the extract); a bonded worker's price of 30 ticals ([Explorations in Early Southeast Asian History](https://muse.jhu.edu/pub/166/oa_edited_volume/chapter/2701498) [S]).
- Cheaper land is reported too, at about one tical a pay. Land varied, so neither is a general price.

- Wicks's introduction makes Pagan the one polity of its kind that issued no coin of precious metal, and has silver, copper and paddy serving as its currencies [P].

- **First use (third pass):** a royal dedication of 1196 is the first to value things in silver klyap (p. 132), and the first transactions in money come at the very end of the 12th century (p. 153) [P].
- Silver stood to copper at 1:50 (p. 137), and gold to silver at 1:10 to 1:12 (p. 154) [P]. The klyap's weight in grams was not found.

_Proposal:_ `['h:Pagan Kingdom', 1196, 1293, true]`. Before 1196 it is blank for a reason: in 1164 slaves were exchanged for an elephant (p. 125).

### Burma after Pagan (reuse `XAG`)

- Royal orders of 1649–1750 state debts and dues in ticals of silver ([Than Tun, part 2](https://www.scribd.com/document/119866098/The-Royal-Orders-of-Burma-A-D-1598-1885-Part-Two-A-D-1649-1750) [S]).
- A study of the Konbaung period says silver was the medium of exchange and there was no coinage ([scribd copy](https://www.scribd.com/document/1007878339/10731211) [S]).
- Everyday coins came to Burma less than 200 years before 1977 ([Oriental Numismatic Society, sheet 17](https://esnible.github.io/jons/IS_017.html) [S]).

_Proposal:_ `['h:Toungoo Dynasty', 1649, 1750, true]`. An earlier start (1598) rests only on the title of the series. **Blank for want of evidence:** Ava, Hanthawaddy, the Shan States.

### Lan Xang and its successors (new currency)

- Silver bars (hoi) served larger payments, copper or bronze ones (lat) the smallest; the standard mass was 1.23 g or 12.3 g into the 19th century ([Lat money](https://en.wikipedia.org/wiki/Lat_money) [P]).
- **Sources differ on the start.** Wikipedia and [MoneyMuseum](https://moneymuseum.com/en/coins?&id=2327) [S] say the 14th century. Howard Daniel calls that a common mistake, and dates the Lao issues from 1560 ([E-Sylum](https://coinbooks.org/esylum_v16n33a30.html) [S]).
- Daniel also says that only kings and the elite used ingots and coins until the 19th century. That argues for dots throughout.
- No source read mentions cowries in Laos. **I said so in chat without a source; treat it as unsupported.**

_Proposal:_ dotted, `h:Lan Xang` 1560–1708, then `h:Kingdom of Vientiane` 1709–1827, `h:Kingdom of Luang Phrabang` and `h:Kingdom of Champasak` 1709–1885.

## 3. Commodity money

### Dali and Nanzhao: cowries (reuse `X-CNB`, which starts in 1271)

- **For:** many texts describe cowries in market exchange in the Dali Kingdom, 937–1253 ([Shell Money](https://www.cambridge.org/core/elements/shell-money/59F5D361C6CA7C596A8C168C84A960D0) [S]).
- **Against:** Yang has the Song sources silent on it for the Dali period, which Vogel puts down to Dali's independence, and gives no firm first date (ch. 6, para. 24 [P]). Wicks (pp. 28–65 [P]) has Dali trading horses for salt, silk and silver (p. 51) and doesn't mention cowries for it. What he does have is Muslim administrators after the conquest finding that people used "cowries [bei] instead of cash [qian]" (p. 51). That shows them in use by the 1270s, not since 937. **Hold until the Cambridge Element's sources are checked.**
- **Nanzhao is disputed too.** The _Man Shu_, about 864, has cowries only as ornaments, and the first Chinese text to record them as money there is the _Xin Tang Shu_ (Yang, [ch. 6](http://www.gutenberg-e.org/yang/chapter6.html) [S]). Vogel puts them in the early 9th century ([Yang 2004](https://www.academia.edu/1089327/_Horses_Silver_Cowries_Yunnan_in_a_Global_Perspective_Journal_of_World_History_15_3_September_2004_pp_281_322) [S]).
- Under Nanzhao, larger prices were reckoned in lengths of silk (p. 48) and small dealings used lumps of salt (p. 47), by the _Man Shu_ (Wicks [P]).

_Proposal, once that is settled:_ `['h:Kingdom of Dali', 947, 1259, true]`, and the currency's `validFrom` moved to 947 with no value before 1271. For Nanzhao, silk instead: `X-XSK` on `['h:Nanzhao', 850, 864, true]`, the years about the book, as was done for Zhou Daguan's Angkor.

### Pala Bengal and Orissa: cowries (reuse `X-INW`, which starts in 1669)

- By the 9th century Maldive cowries were money in Bengal and Orissa ([Yang](https://www.academia.edu/27259994/The_Rise_and_fall_of_cowie_money_in_Asia) [S]).
- **Sena: settled (fourth pass).** They used the cowrie as a standard of value, and a Persian writer on Lakshmanasena's time has cowries as the current money in place of struck coin. After 1206 the grants use the _purana_ alone (Wicks, pp. 99–101 [P]).
- Sena inscriptions use a unit called the _kapardaka-purana_, read as a silver purana's worth paid in cowries ([Wikipedia, archived](https://webcf.waybackmachine.org/web/20220119113710/https://en.wikipedia.org/wiki/Sen_dynasty) [S]).
- In the Bengal Sultanate, 1205–1576, cowries and silver tankas formed one system, with silver dominant by the 16th century (Deyell 2010, [abstract](https://econpapers.repec.org/RePEc:sae:indeco:v:47:y:2010:i:1:p:63-106) [S]).

_Proposal:_ dotted, `h:Pala Empire` 850–1168, `h:Sena Dynasty` 1072–1235, `h:Eastern Ganga Kingdom` 1056–1439. The last rests on "Orissa" alone. Deyell and Mukherjee's _From Mountain Fastness to Coastal Kingdoms_ (2020) is the book to open first.

### Novgorod after 1399: **corrects my chat answer**

I listed this as commodity money. The evidence doesn't support that. Squirrel fur, silver and leather tokens are the means of payment of the "coinless" period, 12th–14th centuries ([Gippius](https://publications.hse.ru/en/view/1103713061) [S]), which `X-RUG` already covers to 1399. The same abstract says the kuna was abolished in 1410. Section 5 has what replaced it.

### Ghana Empire: gold by weight, not proven beyond Awdaghust

- Al-Bakri, 11th century: at Awdaghust "their transactions are in gold", with no silver ([extract](https://www.cliffsnotes.com/study-notes/26596146) [S]). The town was under Ghana until the Almoravids took it in 1054.
- The king's dues on loads of copper, salt and other goods were set in dinars or mithqals of gold (same).
- **Not supported in what was read:** salt, copper or cloth as money in Ghana, which I named in chat. They are attested for Mali, later.

_Proposal:_ hold. If wanted, a dotted gold-by-weight entry for about 1000–1054.

### Copper crosses, Katanga (new currency)

- In Upemba graves, the older HIH crosses (9th–14th centuries) look like status goods. The later HX and HH types (HX 13th–17th) suggest a "more monetary use" (Nikis 2017, p. 198, [PDF](https://dipot.ulb.ac.be/dspace/bitstream/2013/251324/3/Nikis_2017_Copper_ingots_FMA_ENG_HR.pdf) [P]).
- Another paper calls the crosses of the 14th–19th centuries currency ([Rademakers 2018](https://dipot.ulb.ac.be/dspace/bitstream/2013/281002/4/Rademakers_2018.pdf) [S]).
- **Sources differ on weight:** de Maret found them standardised (Nikis, p. 197); [MoneyMuseum](https://moneymuseum.com/en/coins?&id=2306) [S] says no standard can be determined. A 19th-century one weighs 973 g ([Fitzwilliam 250700](https://data.fitzmuseum.cam.ac.uk/id/object/250700?format=txt) [S]).

_Proposal:_ dotted from 1300, over a composed region (Haut-Katanga, Lualaba, Haut-Lomami) as was done for the Niger valley. Cliopatria has no Luba state, and its Lunda (1709–1885) lies too far west and south to stand in for the Upemba (inference; check the shape).

### The steppe: livestock and silk

- Silk passed to nomad rulers in bulk for horses ([University of Washington](https://depts.washington.edu/silkroad/exhibit/trade/horcamae.html) [S]). That is trade at the border between states, not money inside the Xiongnu or Uyghur lands.
- Mongol and Turkic herders counted stock in the _bodo_, one large animal or its worth in small ones, which one study likens to a universal equivalent ([Oriental Studies 2018](https://doaj.org/article/6e465a5e2faa47eea3dd4248a5daa793) [S]).
- Barter was still found at a fair of Kazakh and Kyrgyz herders in the early 20th century ([Cambridge](https://www.cambridge.org/core/product/E8AB807083BA94E9873E1FE9DC0F5CB2/core-reader) [S]).

_Proposal:_ no currency. Treat as group B below.

## 4. No general money: a closer look

The label hid four different situations. Two of the four cases I named in chat were wrong or too simple.

| Case                    | What the evidence says                                                                                                                                                                                                                                                                                                                                                                                                                             | Verdict                                                       |
| ----------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------- |
| **Inca core**           | Tax was paid in labour, and there was no common currency ([Michigan Journal of Economics](https://sites.lsa.umich.edu/mje/2022/12/19/labor-and-power-in-the-incan-economy/) [S]). Marketplaces appear more at the edges than in the core ([La Lone 1982](https://www.academia.edu/885136) [S]). Specialised trade survived in some outlying regions ([Covey and Dalton 2025](https://www.cambridge.org/core/product/identifier/9781009552080/type/ELEMENT) [S]) | **No general money**, well supported                          |
| **Coastal Ecuador**     | Axe-monies, 500–1532: "counted rather than weighed", in two sizes (Montalvo and others 2026, pp. 1, 8, [PDF](https://cris.unibo.it/retrieve/handle/11585/1030593/3112feeb-b553-42eb-8abf-6b814ed0a850/Montalvo_etal_2026.pdf) [P]). The same team had argued in 2023 that they were ingots (p. 2)                                                                                                                                                       | **Probably money**, contested. Outside the Inca core          |
| **Northern Peru**       | Naipes, sheet-copper pieces of Middle Sicán, 900–1100, thought to be "primitive money" ([Merkel and Velarde](https://journals.uclpress.co.uk/ai/article/395/galley/12747/view) [S]). That ends before the map's Chimu Empire (1188)                                                                                                                                                                                                                    | **Possible money**, for a state the map lacks                 |
| **Kush (Meroë)**        | It never developed a coinage, unlike Axum ([Burstein, _Hellenistic History and Culture_](https://publishing.cdlib.org/ucpressebooks/view?docId=ft0000035f&doc.view=content&chunk.id=ch2&toc.depth=1&anchor.id=0&brand=eschol) [S]). A popular article has trade by barter under royal control ([nofi.media](https://www.nofi.media/en/2026/01/the-kingdom-of-meroe-ancient-sudan/98871) [S]); others report markets, inscribed weights and Roman coins, on weak sites [S] | **No coinage** is solid. **How people paid is unknown**       |
| **Indus**               | Accurate standard weights, but no currency "as we understand it" ([Harappa.com](https://www.harappa.com/answers/how-did-harappans-measure-value) [S]). Whether the seals were coins has no consensus ([Reserve Bank of India](https://rbi.org.in/scriptS/mc_ancient.aspx) [S])                                                                                                                                                                        | **Unknown.** "Barter" is an inference from absence            |
| **Scythia**             | Arrowhead money of the 6th–5th centuries BCE circulated widely among Scythians, Thracians and Greeks of the northern Black Sea ([American Numismatic Society](https://numismatics.org/pocketchange/scythians/) [S]; the page itself refused the tool). Olbia's dolphins reached the middle Dnieper and the Dniester estuary ([Acta Archaeologica Lodziensia](https://journals.ltn.lodz.pl/Acta-Archaeologica-Lodziensia/article/download/1892/1708/3442) [S]) | **Had money, near the coast.** The steppe interior is unknown |
| **Lands with no state drawn** (Australia, Amazonia, California) | Not researched, but for one find: Californian shell beads were probably money from about 2,000 years ago ([Shell Money](https://www.cambridge.org/core/elements/shell-money/59F5D361C6CA7C596A8C168C84A960D0) [P]) | **Out of scope** until the map has non-state areas. "No state" isn't "no money" |

### Proposal: tell the kinds of blank apart

- **A. No general money** (evidence that the economy ran without it): the Inca Empire, 1440–1532, except coastal Ecuador.
- **B. No coins, or none for general use; means of payment mixed or uncertain:** Kush; the Indus; the Xiongnu, Uyghurs, Kazakhs, Kimek-Kipchaks and Mongolia; the Khmer Empire; Sibir; and, from section 7, Tibet to 1259, the Vakatakas, Kamarupa and the Funj to 1698.
- **C. Not researched:** every other blank. This should stay the default, so that the map never claims an absence nobody has checked.

A and B could be a note on the selected state ("No general money is known here", with its source), using the same shape as `MapNote`. A fill or pattern for them would read as one more currency.

## 5. Second pass (2026-12-27): coins the catalogue lacks, and two leads settled

### Novgorod, 1400–1481

Gippius, [article on the 1422 entry](https://publications.hse.ru/pubs/share/direct/896369021.pdf) [P], quoting the chronicles:

- **1410:** the kuna was set aside for Lithuanian groats, Livonian artugs ("артуги нѣмечкыми") and lobtsy. He takes the lobtsy for small change of the old system, probably bits of pelt, and not Lübeck pfennigs (pp. 38–39).
- **1420:** silver dengas began, and the artugs were sold to the Germans (pp. 39, 41). One grivna was 14 dengas (p. 43).
- **1422:** quarter-dengas replaced the lobtsy and vekshi (p. 42).
- Weight: 0.71 g ([Numista 420004](https://en.numista.com/420004) [S]), 0.80 and 0.82 g ([Baldwin's](https://www.baldwin.co.uk/product/russia-novgorod-silver-denga) [S]). Fineness not found.

_Proposal:_ extend `X-RUG` on `h:Novgorod Republic` to 1409; a new denga, `['h:Novgorod Republic', 1420, 1481]`. Leave 1410–1419 blank, or dot it with a note on the foreign coin. This also shows that fur did serve as small change up to 1422, beside silver.

### Wampum and the Haudenosaunee: **leave blank**

I called this a possible quick win. It isn't.

- Within Haudenosaunee society it was a record and an instrument of diplomacy, not money; the monetary use came from colonists ([EBSCO](https://www.ebsco.com/research-starters/social-sciences-and-humanities/wampum), [History.com](https://www.history.com/articles/what-is-wampum-and-how-was-it-used) [S]).
- It did pass in the fur trade with them. In January 1635 Iroquois negotiators asked for four handfuls of wampum and four hand-breadths of cloth a beaver ([Notre Dame](https://coins.nd.edu/colcoin/colcoinintros/NNWampum.html) [P]).
- Van der Donck, a colonist, wrote in 1653 that it was the "only article of moneyed medium among the natives" (same). That is an outsider's reading.

_Proposal:_ no area. A note on the state, sent past the cultural-sensitivity reviewer: wampum was used in trade with colonists, and had other, larger roles.

### Coins

| Coin | Evidence | Proposal |
| --- | --- | --- |
| **Bahmani tanka** | Silver, 10.5–11 g, from the first sultan ([Mintage World](https://www.mintageworld.com/media/detail/6896-silver-coins-of-ala-al-din-bahman-Shah/) [S]); 10.46 g in AH 823 ([Khalili 6304](https://www.khalilicollections.org/?p=27105) [S]). Close to the Delhi tanka's 11.2 g already in the app | `X-INT` on `h:Bahmani Sultanate`, 1352–1491, dotted. Vijayanagara's gold may have passed there too: see Wagoner, below |
| **Aghlabid dinar** | Gold: 4.23 g in AH 213, 4.21 in 238, 4.10 in 250 ([Khalili](https://www.khalilicollections.org/islamic-coins/70-aghlabid-gold-dinar-nm-250-ah) [S]); 3.93 g in 234. Earliest read: AH 211 (826) | `X-XAD` on `h:Aghlabid Dynasty`, 826–909 |
| **Córdoba** | The emirate's money was almost only the silver dirham ([Taylor & Francis chapter](https://www.taylorfrancis.com/books/9781315239620/chapters/10.4324/9781315239620-20) [S]): 2.76 g in AH 155 ([Khalili 93](https://www.khalilicollections.org/islamic-coins/93-umayyad-silver-dirham-al-andalus-155-ah) [S]). New gold only from 929 ([Muslim Heritage](https://muslimheritage.com/andalusian-coins/) [S]): dinar 4.25 g, dirham 2.9 g (Numista [S]) | New dirham: `h:Emirate of Córdoba` 772–935, `h:Caliphate of Córdoba` 936–1033. A dinar beside it from 936 |
| **Idrisid dirham** | Struck from AH 172 (788–789) ([Fenwick 2022](https://discovery.ucl.ac.uk/id/eprint/10162288/1/9789004525245-BP000005.pdf) [S]). In AH 197–246 about 2.3 g, falling to 2.1 ([Album's _Checklist_](https://www.stevealbum.com/pdfs/ChecklistOfIslamicCoins3rdEdition2011Free.pdf) [S]) | New: `h:Idrisids` 793–861. Album has a third period, not read |
| **Nabataean drachm** | From Obodas I, 96–86 BCE, 3.47 g ([CoinWeek](https://coinweek.com/coinweek-ancient-coin-series-coins-of-the-nabataeans/) [S]); from 9 BCE to 106 CE almost 3 to 4.5 g, silver falling from about 80 to 50% ([Kaplun and Friedman](https://www.uni-muenster.de/Ejournals/index.php/ozean/article/download/4673/4760?inline=1) [S]) | New: `h:Nabataeans` -95 to 105. **Can carry a value** |
| **Bactrian drachm** | Attic standard. Tetradrachms of Diodotus II, 235–220 BCE; those of Euthydemus I have a median of 16.15 g ([SILVER, KBR](https://silver.kbr.be/Bactria_(uncertain_mint_A)_(Euthydemus),_silver,_tetradrachms_(230-200_BCE)) [S]) | New: `h:Greco-Bactrian Kingdom` -234 to -126. **Can carry a value** |
| **Cistophorus** | 12.75 g, passing as four drachms but weighing three Attic ones ([Wikipedia](https://en.wikipedia.com/wiki/Cistophorus) [S]). Meadows starts it in 167/6 BCE ([review](https://bmcr.brynmawr.edu/?p=30789) [S]). **Sources differ** on whether foreign coin was kept out; [Kaye](https://www.cambridge.org/core/product/835F194E42D43D8EBA3565F2F083D543/core-reader) [S] says it was not | New: `h:Kingdom of Pergamon` -166 to -132, dotted |
| **Chola kasu** | Rajaraja's temple accounts reckon in gold kasu, lent at 12.5% ([Storytrails](https://storytrails.in/history/banking-with-the-gods/) [S]; [the inscriptions](https://www.whatisindia.com/inscriptions/south_indian_inscriptions/tanjavur_temple/no.4_6_south_walls_2nd_tier.html) [S]). A kasu was half a kalanju of gold ([textbook, after Sastri](https://tnou.ac.in/NAAC/SSR/C1/1.1.5/B.A.HISTORYANDHERITAGEMANAGEMENT/BHM-IIIRD-ENG/BHM-35-ENG.pdf) [S]) or 3/4 to 15/16 of one ([blog](http://muthusamyphotostream.blogspot.com/2015/08/rajaraja-chola-i-inscription-in-big.html) [S]) | New: `h:Chola Empire` 985–1070, dotted; no value until the weight is settled. Later the kasu was copper, from a year not found |
| **Western Chalukya pagoda** | Gold: 3.66 g under Jayasimha II, 1015 on ([Mintage World](https://www.mintageworld.com/media/detail/2109-chalukyan-gold-piece/) [S]); others about 3.5 and 3.97 g; one of 1138–1151 | See the Deccan gadyana in section 6, which takes this in |
| **South Arabia** | Saba's silver on a unit of about 5.5 g, late 4th to mid-2nd century BCE; Qataban's from the 4th century; Himyar's from the 2nd, mostly 2–3 g; Hadhramaut's crude bronze from the 3rd ([CoinWeek](https://coinweek.com/coinweek-ancient-coin-series-ancient-coinage-of-yemen/) [P]). A metal study has Himyar's coins from the 1st to the 4th century CE ([Chiarantini and Benvenuti 2014](https://katalog.lib.cas.cz/KNAV/EdsRecord/edb,97163109) [S]) | Two new currencies: Saba's unit on `h:Sabaeans` -324 to -149 and `h:Qataban` -324 to -100; Himyar's on `h:Himyarite Kingdom` -109 to 300. All dotted |
| **Pyu coins** | Silver, mostly 6th to 8th century, ending when Nanzhao sacked the capital in 832 (Wicks, pp. 110–121 [P]). Full units about 9.4–10.6 g | New: `h:Pyu City-States` 500–832, dotted; one currency with Funan's (section 7) |

**No coin found that would do for general use:** the Rustamids. Only a copper fals turned up ([Numista](https://en.numista.com/catalogue/rustamid_dynasty-1.html) [S]); whose silver and gold passed at Tahert is open.

**Thin:** Pontus. A die study knows of fewer than 100 surviving royal coins from about a century ([Callataÿ](https://antikmuseet.au.dk/fileadmin/www.antikmuseet.au.dk/Pontosfiler/BSS_9/BSS9_04_callatay.pdf) [S]), so its royal silver was probably not the everyday money (inference). Cappadocia, Bithynia and Armenia: not researched enough to propose.

## 6. Third pass (2026-12-27): the largest blanks, and the last coin-issuing states

**What is blank now.** Ranked by area times years, and leaving out the states above, the largest blanks are the steppe and Tibet, not small states that struck coins: the Kimek-Kipchaks, the Northern Yuan, Tibet (three entries), the Xianbei, Sibir, the Rouran and the Khmer. Coins won't fill those.

### Large blanks

| State | Evidence | Verdict |
| --- | --- | --- |
| **Mongolia:** Northern Yuan, Tümed, Khalkha, Four Oirats, Dzungars | No currency of its own from the mid-14th century to 1925. Under the Qing, Chinese silver by weight served. When coin was short, brick tea, sheep, silk and animal products did ([_Religions_ 2017](https://mdpi.com/2077-1444/8/11/240) [S]). **The Dzungars are a partial exception:** they minted copper pul at Yarkand for the oases of the Tarim ([Hongqian](https://www.wikipedia.org/wiki/Hongqian) [S]) | **Kind B** (no coins, means of payment mixed), now with a source. The tea and sheep are attested for later than most of these states |
| **Khmer Empire** | In the 10th and 11th centuries it "did not possess a common currency"; land and slaves were paid for in cloth, cattle, paddy and silver (Wicks, pp. 198–199 [P]). No coin has come from an Angkorian site; silver or gold ingots settled some large payments ([Epinal, publisher's page](https://angkordatabase.asia/books/cambodia-from-funan-to-chenla-a-thousand-years-of-monetary-history) [P]) | **Kind B**, 900–1099. This agrees with the gap already noted round 1296–97 |
| **Sibir** | Its northern subjects paid tribute in sable, and furs were an "exchange equivalent" that Russian money replaced only gradually ([Naumenko and Bortnikova](https://www.sociostudies.org/journal/articles/2091073/) [S]) | **Kind B.** Fur is the best candidate for a currency, but nothing read prices goods in it |
| **Khazaria** | Struck dirhams in 837/8, among them the "Moses" coins ([Art of the Middle Ages](https://artofthemiddleages.com/s/main/item/653) [S]) | **Already dotted with the dirham** (`X-XAH`, 800–965), which this report missed. What people used day to day is still open. One dated issue doesn't show what people used. Kovalev 2004, on Khazaria's "monetary economy", asks this very question |

### Money the catalogue already has

| Currency | Evidence | Proposal |
| --- | --- | --- |
| **Fatimid dinar `X-EGF`, Makuria** | Documents from Qasr Ibrim show a monetised economy, with rates tied to the wider world ([Ruffini 2012](https://digitalcommons.fairfield.edu/history-books/28), publisher's text [S]). Arabic ones specify dinars of al-Mustansir and al-Amir. Some may be money of account only ([Khan 2024](https://books.openbookpublishers.com/10.11647/obp.0391.06.pdf), pp. 186–187 [S]) | `h:Makuria` 1101–1171, dotted: al-Amir's accession to the dynasty's end |
| **Fatimid dinar `X-EGF`, Zirids** | They struck in the Fatimids' name before and after a coinage of their own in AH 441–449 ([Noble](https://www.noble.com.au/auctions/lot?id=127110) [S]). Those weigh 3.57–4.13 g (Baldwin's [S]) | `h:Zirid Dynasty` 1056–1148 |
| **Abbasid dirham `X-XAH`, Karakhanids** | Silver and copper from many mints, 991–1209 ([Kochnev 2006](https://library.britishmuseum.org/bib/106069), title; [dealer](https://www.ma-shops.com/fishman/item.php?id=45967) [S]) | See section 7 |
| **Seleucid, Parthian and Roman coin, Armenia** | Four coinages circulated to the end of the 1st century BCE: Seleucid, Parthian, Roman and Armenia's own. Roman denarii were widespread in the 1st and 2nd centuries CE ([Mousheghian](https://journals.ur.edu.pl/anabasis/article/view/10379), abstract [S]) | `h:Kingdom of Armenia`, all dotted: `X-XSE` -189 to -62, `X-XPA` -189 to 0, `X-XRD` 1 to 199. The first year is the kingdom's independence, 190 BCE |
| **Roman denarius `X-XRD`, Mauretania** | Juba II struck denarii on the Roman standard, median 2.90 g, 20 BCE–24 CE ([SILVER, KBR](https://silver.kbr.be/Iol_(Caesarea)_(Juba_II)_,_silver,_denarii_(various_types/various_types)_(20_BCE-24_CE)) [S]) | `h:Mauretania` -19 to 42, dotted; his son went on striking to 40 |
| **Kārṣāpaṇa `X-INA`, Sri Lanka** | In use from the 3rd century BCE. **Sources differ on the end:** the 1st century CE ([Central Bank](https://www.cbsl.gov.lk/en/node/235) [S]), or "at least to the seventh century" from excavated finds ([German Archaeological Institute](https://publications.dainst.org/books/dai/catalog/view/2049/2587/5090) [P]) | `h:Anurādhapura` -249 to 0, dotted. The later span would mean extending the currency. The Institute also finds no coinage from the 8th or 9th century to the later 10th, and holds that "Lakshmi plaques" are not money |

### New coins

| Coin | Evidence | Proposal |
| --- | --- | --- |
| **Deccan gadyana (padmatanka)** | One type of gold coin in neighbouring states. Yadava, 3.8 g, with kings named from 1185 to 1311 ([Numisquare](https://www.numisquare.com/1-gadyana-padmatanka-singhana-deva-ii-1200-1247-4040103570.html) [S]); Hoysala from the late 11th century, and Hangal's 4.28 g ([CoinIndia](https://coinindia.com/fifty-coins4.html) [S]). Kakatiya gold is given to Ganapati and Rudramadevi, which was long disputed ([catalogue note](https://exoticindiaart.com/book/details/gold-coins-of-kakatiyas-treasure-trove-from-padmakshigutta-warangal-district-andhra-pradesh-hat722) [S]) | One currency, not four: `h:Western Chalukya Empire` 1015–1187, `h:Yadava Dynasty` 1188–1311, `h:Hoysala Kingdom` 1111–1351 dotted, `h:Kakatiya Dynasty` 1199–1289 dotted. About 3.5–4.3 g |
| **Cappadocian drachm** | Attic weight, slowly reduced: 4.10 g in 100–97 BCE, about 3.93 under Ariobarzanes I, 3.90 in 56–54 ([ANU](https://slll.cass.anu.edu.au/classics-museum/catalogue/objects/drachma-ariobarzanes-kappadokia-cappadocia-198508), [KBR](https://silver.kbr.be/Eusebeia%3F_(Ariobarzanes_II),_silver,_drachms_(Ariobarzanes_II/standing_Athena)_(56-54_BCE)) [S]) | New: `h:Kingdom of Cappadocia` -99 to -35. **Can carry a value.** Unlike Pontus's, struck in quantity |
| **Rasulid dirham** | 1.88 g in AH 653, 1.87 in 678; a later one 1.81 ([Khalili](https://www.khalilicollections.org/islamic-coins/4283-rasulid-silver-yamani-dirham-zabid-653-ah/), Numista [S]) | New: `h:Rasulid Dynasty` 1236–1454 |
| **Türgesh cash** | Bronze with a square hole and Sogdian legends, from 716, about 4.2–4.3 g ([Numista](https://en.numista.com/183407) [S]) | New: `h:Türgesh` 716–749, dotted, as the finds are from Semirechye |
| **Satavahana coins** | Mostly lead, with copper and potin; silver was scarce ([IAS Point](https://iaspoint.com/satavahana-coinage/) [S], a study site). A thesis dates the dynasty about 50 BCE–225 CE ([Washington](https://digital.lib.washington.edu/server/api/core/bitstreams/05bb1486-378e-4b3a-a7fd-dd471340f59b/content) [S]) | New, no value: `h:Satavahana Dynasty` 1–223, after the kārṣāpaṇa ends there. Needs a better source |
| **Taifa coins** | After about 1009 every state struck its own, and gold and silver quality fell considerably ([_Al-Qanṭara_](https://al-qantara.revistas.csic.es/index.php/al-qantara/article/download/339/331/0), abstract [S]). Fractional dinars of about 1 g; dirhams of 2.5–5 g, some of copper ([Tonegawa collection](https://feluses.ucm.es/?p=10610) [S]) | New, no value: one currency over the taifas, 1013–1094, dotted. The fineness changes too much for a single figure |
| **Numidian bronze** | Punic coin first; the kingdom's own from the end of the 3rd century BCE ([Bank Al-Maghrib](https://www.bkam.ma/museum/content/view/full/299896) [S]). Masinissa's was bronze; Juba I struck silver, 60–46 BCE ([CoinWeek](https://coinweek.com/the-coinage-of-ancient-numidia/) [S]) | New, no value: `h:Kingdom of Numidia` -196 to -46, dotted |

**Tigranes the Great's silver** (tetradrachms of about 15.9 g, 80–68 BCE, [KBR](https://silver.kbr.be/Tigranocerta_(Tigranes_II),_silver,_tetradrachms_(Tigranes/seated_Tyche)_(80-68_BCE)_Nercessian_2006) [S]) is on the Attic standard. It needn't be a currency of its own; a note under the Seleucid drachm would do.

**No coinage found:** the Hammadids. The search turned up none; that isn't evidence that none existed.

## 7. Fourth pass (2026-12-27): Central Asia, Tibet, Korea and South-East Asia

### Central Asia

The UNESCO chapters have been taken off their old addresses, which now lead to a landing page. What follows is from extracts of copies.

- **The silver crisis** lasted some 200 years: dirhams were debased with copper, and gold came into use where it had played no great part ([vol. IV, copy](https://www.scribd.com/document/764549773/silk-road-coinage-and-the-monetary-system) [S]). By the end of the 12th century the money of central Transoxania was gold dinars beside copper dirhams coated in silver ([same volume](https://www.scribd.com/document/695827084/History-of-Civilization-of-Central-Asia-Vol-IV) [S]).
- **It ended in 1271–72,** when Masʿud Beg banned the coated dirhams, stopped the gold and restored silver (same).
- **The Kara-Khitans:** whether they struck coins of their own was disputed until lately ([Belyaev and others](https://www.openstarts.units.it/server/api/core/bitstreams/3803ca53-4e21-4f77-8804-b38acb80b5f4/content) [S]).

| Proposal | Evidence |
| --- | --- |
| `X-XAH` on `h:Kara-Khanids` 991–1045, dotted | The Karakhanids took over the Samanid dirham. Its silver fell through the century, so the currency's value would be too high towards the end: say so in the note |
| `X-XAD` on `h:Khwarezmid Dynasty` 1094–1201, `h:Khwarezmid Empire` 1202–1220 and `h:Kara-Khitans` 1126–1219, dotted | Gold dinars, as above. That the Abbasid dinar stands for them is an inference, as it was for the Seljuks |
| New **jital**, `h:Ghurid Dynasty` 1163–1206, dotted | The everyday coin of Afghanistan and north-west India: billon or copper, about 2.4–3.5 g ([British Museum](https://www.britishmuseum.org/collection/object/C_IOLC-6791), after Tye 1995 [S]) |
| New **Bukharan tanga**, `h:Shaybanids` 1501–1511, `h:Khanate of Bukhara` 1516–1784, up to `X-UZB` | Reform of 1501–07 to one misqal, 4.8 g ([Sindex](https://www.sindex.uz/article/38654) [S]). Coins: 4.92 g (1510–31), 4.6–4.7 (1556–83), 4.55–4.70 (1599–1601), 4.37 (1640s) ([Numista](https://en.numista.com/catalogue/shaybanid_dynasty-1.html), [Bactria](https://bactrianumis.com/product/janid-ar-tanka-nadr-muhammad-khan-bukhara/) [S]). Later fineness not found |
| New **Crimean akçe**, `h:Crimean Khanate` 1450–1782 | Silver, 0.5–0.69 g in the 1490s ([Fitzwilliam 107130](https://data.fitzmuseum.cam.ac.uk/id/object/107130) [S]), 0.26 by 1610–23, 0.21 by 1704–07 (Numista [S]) |

### The first spade coins

A mint at Guanzhuang, in the state of Zheng, was casting standard spade coins about 640–550 BCE by radiocarbon, the oldest securely dated mint known ([Zhao and others 2021](https://www.cambridge.org/core/product/178ECC2B245A017BF684BE1EFC732BD1), abstract [S]). **This is the best-dated evidence for any of the Chinese entries.** _Proposal:_ `h:Zheng` -639 to -549, dotted.

### Funan and the mainland's silver coins

- Funan and Chenla used coins of silver, tin and gold (Epinal [P]). "Rising Sun" silver coins come from both of Funan's main sites, Angkor Borei and Oc Eo ([arXiv 2312.13790](https://arxiv.org/pdf/2312.13790) [S]).
- The mainland's silver coinages run from about 450 to 1000 and share one model, but weights varied so much that each state seems to have had its own money ([Gutman](https://resolve.cambridge.org/core/journals/journal-of-southeast-asian-studies/article/abs/ancient-coinage-of-mainland-southeast-asia/27207AB04618C8067CDA1EB9619F667D), abstract [S]).

_Proposal:_ one currency for the map, `h:Pyu City-States` 500–832 and `h:Funan` 450–627, dotted, with a note that the standards were local.

### Korea

- Grain and cloth were the main money, with hemp the first and commonest cloth ([Korean currency](https://en.wikipedia.org/wiki/Korean_currency) [S]). In Goryeo hemp was the most widely used for everyday dealings, until its use as money was banned in 997 ([Goryeo coinage](https://en.wikipedia.com/wiki/Goryeo_coinage) [S]).
- Chinese wuzhu are said to have been used in Goguryeo and Silla to the 10th century ([World History Encyclopedia](https://www.worldhistory.org/Korean_Coinage/) [S]). One general work, and the finds it names are from the Chinese commandery at Lelang. Not proposed.

_Proposal:_ a new currency, Korean hemp cloth, dotted: `h:Goguryeo` -35 to 681, `h:Baekje` 347–660, `h:Silla` 378–681, `h:Unified Silla` 682–935. It would go on into Goryeo beside the rice there. No value read.

### No general money, or none found

| State | Evidence | Verdict |
| --- | --- | --- |
| **Tibet to 1259** | Mostly barter, with barley and wool much used, until Mongol gifts brought silver in quantity in the 13th century ([Sanders](https://home.hccnet.nl/jwm.sanders/early_history.htm) [S]) | **Kind B** |
| **Tibet, 1363–1649** | Gold dust, and small stamped gold ingots of nine regional weights (19 to 32 _sewa_), taken in tax ([Historical money of Tibet](https://en.wikipedia.org/wiki/Historical_money_of_Tibet) [P]). Not dated beyond "before 1650" | **Gold by weight is the candidate.** Hold for dates: Bertsch or Gabrisch. That page makes a 50-tael ingot "c. 185 g"; at 37.5 g to the tael it is about 1,875 g (derived), so don't copy it |
| **Kimek-Kipchaks** | The Cumans sold furs and slaves at Sudak for cloth ([Lyublyanovics](https://czasopisma.pan.pl//Content/108976/PDF/259_AAC%202017.pdf) [S]) | **Kind B**, inferred from their trade |
| **Vakatakas** | Three or four copper coins have been given to them; a specialist calls that a myth ([Myth of the Vākāṭaka Coins](https://bvbvf1.bib-bvb.de/vufind/PrimoRecord/cdi_proquest_journals_2442850568), abstract [S]) | **Kind B** |
| **Kamarupa (Assam)** | Land was valued in paddy. "No developed money consciousness prior to the fifteenth century" (Wicks, p. 108 [P]). A 9th-century fine was set in cowries (p. 93) | **Kind B** |
| **Funj to 1698** | Coins were rare in the markets; Poncet saw Spanish reals in 1699 ([Funj Sultanate](https://EN.wikipedia.com/wiki/Funj) [S]) | **Kind B.** Agrees with `X-XSD` starting in 1699 |
| **Elam** | About 600 legal texts from Susa, loans and sales among them ([Old Elamite contracts](https://jhr.usb.ac.ir/article_1971.html?lang=en) [S]). What they were paid in isn't in the extracts | **Open.** Silver by weight is likely (inference from Mesopotamia) |
| **Champa** | It "did not adopt a monetary system until late in its history" (Wicks, introduction [P]) | **Corrected in the seventh pass:** the map has it, as `Chámpa`. See section 10 |

## 8. Fifth pass (2026-12-28): values for the new currencies, and the Silk Road

### Bukharan tanga: it can carry a value

Purity by reign, after Davidovich's _Istoriia monetnogo dela Srednei Azii XVII–XVIII vv._ (p. 101, chart 37; pp. 117, 139–140, 160), as Levi gives it in [_The Bukharan Crisis_](https://dokumen.pub/the-bukharan-crisis-a-connected-history-of-18th-century-central-asia-0822945975-9780822945970.html), ch. 4 [P]. The last column is derived, at the nominal weight of one misqal, 4.8 g.

| Year | Purity | Fine silver (derived) |
| --- | --- | --- |
| 1605–1611 | 90% | 4.3 g |
| c. 1615 | 80% | 3.8 g |
| c. 1618 | 70% | 3.4 g |
| c. 1623 | 65% | 3.1 g |
| c. 1642 | 60% | 2.9 g |
| c. 1656 | 35% | 1.7 g |
| c. 1699 | 30% at most; one issue 12.18% | 1.4 g |
| 1708 | 9% | 0.4 g |
| 1711–1741 | 17.45% | 0.8 g |
| after 1741 | 45.62% | 2.2 g |

- **A second source agrees for 1642:** documents of AH 1052 and 1067 give six-tenths, about 2.8 g of silver, the same as the Mughal quarter-rupee ([study of Shah Jahan's Balkh campaign](https://ora.ox.ac.uk/objects/uuid:ce0814a9-36f8-4312-ace1-1d744f1e649f/files/meebf19da0410cc6e54b846cccc9ab5da), pp. 12–14 [P]).
- Real coins weigh less than 4.8 g (section 7: 4.55–4.70 in 1599–1601, 4.37 in the 1640s), so the last column is a ceiling.
- **Not found:** purity under the Shaybanids, 1501–1599, and from 1747 to the reform of 1785, where `X-UZB` starts.
- Levi's notes give the book as Dushanbe 1964 in one place and 1969 in another. Check which.

### Ban liang: official prices, so a value in goods

Qin law fixed these. They need no metal content:

- **Grain:** 30 cash a _shi_. **Labour:** 8 cash a day, or 6 if fed, for working off a debt to the state ([Yates, "Slavery in Early China"](https://www.researchgate.net/profile/Robin-Yates/publication/233521004_Slavery_in_Early_China_A_Socio-Cultural_Approach/links/5f59b1c592851c078958655e/Slavery-in-Early-China-A-Socio-Cultural-Approach.pdf), from the Shuihudi texts [S]).
- **Cloth:** a _bu_ of 8 by 2.5 _chi_, 188 by 58.5 cm, was 11 cash ([Scheidel, "The Monetary Systems of the Han and Roman Empires"](https://www.academia.edu/19124171/The_Monetary_Systems_of_the_Han_and_Roman_Empires) [S]). This is the source for the cloth rate in section 1.
- So a _shi_ of grain was 3.75 days' labour, and a cloth 1.4 days' (derived).
- Early Han, for comparison: a problem in the _Suàn shù shū_ has hulled millet at 3 cash for 2 _dou_, 15 a _shi_ ([Cullen](https://people.math.harvard.edu/~knill/teaching/math22a2018/exhibits/ninechapters/Cullen_NineChapters.pdf) [S]). It is a sum in a textbook, not a price record.

The tomb at Shuihudi was closed in 217 BCE (from general knowledge, not read here), so the figures suit the late state and the empire, not 336 BCE. The coins lost weight under the Han, so one value can't serve to 118 BCE.

### Kazan: Moscow's coins (reuse `X-RUM`)

- The khanate had no mint of its own in its hundred years ([Milliard.Tatar](https://milliard.tatar/news/istoriya-monetnogo-dela-v-kazanskom-xanstve-tatarskaya-denga-i-russkaya-cesuya-2391) [S]).
- By the end of the 15th century it mostly used coins struck in Moscow and its lands. Every coin in one hoard is Russian, the youngest of 1530–1540 ([Khuzin and Sitdikov](https://kpfu.ru/portal/docs/F2033860633/08.pdf) [S]).

_Proposal:_ `['h:Khanate of Kazan', 1440, 1551, true]`. For its first decades the hoards are thinner evidence, and older Horde coins may still have passed (inference).

### Turfan: silk earlier than the map has it

[Hansen and Rong 2013](https://history.yale.edu/sites/default/files/files/VALERIE%20HANSEN%20and%20XINJIANG%20RONG.pdf) [P], from the contracts:

| Years | What paid |
| --- | --- |
| 273 | 20 bolts of silk for a coffin (p. 283) |
| 360s | Rugs: a fine of ten in 367 (p. 284) |
| 423 | One bolt of plain silk for a worker (p. 284) |
| 477 | 137 bolts of cotton for a slave (p. 285) |
| 506–514 | Brocade, in loans and sales (p. 287) |
| 584–640 | Grain or silver coins, never cloth, in rents (p. 289). The map has the Sasanian drachm here already |
| 692 | 1 bolt of silk = 10 silver coins = 320 bronze (p. 293) |

_Proposal:_ widen `X-XSK` on `h:Rouran Khaganate` from 460–488 to 423–514, still dotted. The map's Rouran borders take in Turfan from 402. Before that it lies in the Xianbei's, then in no state.

**The rate of 692 is worth having whatever happens to the map:** it ties silk, the Sasanian drachm and Chinese cash to each other in one year.

### Smaller findings

- **Angkor:** its inscriptions, 6th–14th century, record no payments in money, nor any unit of account after the late 8th ([abstract](https://www.econbiz.de/Record/money-doesn-t-make-the-world-go-round-angkor-s-non-monetisation/10015382731) [S]). This backs the note now on the Khmer Empire.
- **Former Liang:** wu zhu are said to have been revived in 313, when split bolts of silk had been serving ([Grokipedia](https://grokipedia.com/page/wu_zhu) [S]). That site is not a source to cite. Hold `X-CNW` on `h:Former Liang` until the _Jin shu_ is read.
- **Western Türks:** a bronze coin found near Tashkent, late 6th or early 7th century, names a "Turk-Kagan" ([Archaeology](https://archaeology.org/?p=50434) [S]). They did strike coins, if only in the oases.
- **Cappadocia:** the drachm fell from about 4.05 g to 3.73 and 3.67 under the last kings ([CoinWeek](https://coinweek.com/kings-of-cappadocia-coinage-roman-province/) [S]). KBR's median for 44–42 BCE is higher, 3.80 g ([KBR](https://silver.kbr.be/Eusebeia?_%28Ariobarzanes_III%29%2C_silver%2C_drachms_%28Ariobarzanes_III%2Fstanding_Athena%29_%2844-42_BCE%29=) [S]). Use KBR's.

**Searched for and not found:** the fineness of the Bactrian and Cappadocian drachms, of Córdoba's and the Idrisids' dirhams; what sales at Susa were paid in; anything on money among the Xianbei or in the Rouran's own lands.

## 9. Sixth pass (2026-12-28): purity, the first Chinese money, and Central Asia

### Dirham of Córdoba: it can carry a value

| Period | Fineness | Source |
| --- | --- | --- |
| ʿAbd al-Raḥmān I | 0.990 | Miles 1950, p. 92, in [Tonegawa collection, note 5](https://feluses.ucm.es/tone_nota5) [P] |
| Hishām I to Muḥammad I | 0.958 | same |
| al-Ḥakam II | 0.778 | same |
| Hishām II | 0.728 | same |
| Sulaymān | 0.730 | same |
| Two emiral coins | about 98% in one, the other a little higher | [Universidad Autónoma de Madrid](https://repositorio.uam.es/server/api/core/bitstreams/f511f337-5761-4022-80bf-21c1e24d3ca4/content), by microscope [S] |
| Taifas, first half of the 11th century | 14% down to 7% | Canto García and Ibrahim, in [a study of the mints](https://www.researchgate.net/publication/281211771_Acunaciones_monetarias_de_al-Andalus_en_la_primera_mitad_del_siglo_VXI_fin_de_un_modelo_consolidacion_de_las_emisiones_regionales) [S]; which mints isn't in the extract |

- Weight about 2.7 g ([Canto](https://dialnet.unirioja.es/descarga/articulo/108433.pdf) [S]); 2.69–2.72 g in AH 316 (Tonegawa note [P]).
- Fine silver, derived: about **2.6 g** under the emirs to Muḥammad I, **2.0–2.1 g** under the caliphs from al-Ḥakam II.
- **Weak point:** Miles's figures rest on analyses of 1859 (Vázquez Queipo), and the note calls their basis very limited. Canto has the emirate nearer 90%, also from old analyses. The Madrid paper cites a longer modern series, from the Casa de la Moneda: it is the one to read, and it wouldn't open here.
- **The taifas shouldn't share Córdoba's currency.** Their dirhams held a tenth of the silver or less.

### Nabataean drachm: it can carry a value

| Coins | Weight | Fineness |
| --- | --- | --- |
| Malichus I | not read | 95% or better ([CoinWeek](https://coinweek.com/ancient-coins/coinweek-ancient-coin-series-coins-of-the-nabataeans/) [S]) |
| 9/8 BCE | about 4.4 g for the unit | about 90% ([Sulla Coins](https://www.sullacoins.com/post/a-nabataean-quarter-sela-of-9-bc) [S], a dealer) |
| Aretas IV, one bust on the reverse | 4.01 g, all his coins | about 75% ([Forum](https://www.forumancientcoins.com/catalog/roman-and-greek-coins.asp?vpar=976&pos=102&iop=10&sold=1), after Schmitt-Korte and Price [S]) |
| Aretas IV, two busts | same | about 50% (same) |
| Malichus II | 3.58 g | 47% at the lowest |

- The weights, and the last row, are [Barkay](https://www.academia.edu/11133189/The_Coinage_of_the_Nabataean_King_Malichus_II_40_70_AD_), _Israel Numismatic Journal_ 18, p. 111 [P]. She says the 20% reported by Schmitt-Korte and Cowell in 1989 doesn't exist.
- So the fall came **within Aretas IV's reign**: about 3.0 g of silver, then 2.0, then 1.7 under Malichus II (derived). The change of type isn't dated in what was read.
- Schmitt-Korte and Cowell, _Numismatic Chronicle_ 149 (1989), pp. 33–58, is the X-ray study behind all of these.

### China before the ban liang

**Spades and knives by state** ([Kakinuma 2014](https://yohey.w.waseda.jp/wp-content/uploads/2024/04/shizhao201406.pdf), in Bernholz and Vaubel, _Explaining Monetary and Financial Innovation_ [P]). This is a scholar's account to put in place of the web pages in section 1.

- Hollow-handled spades went round **the region about Luoyang from the middle of the Spring and Autumn period**. That is the royal Zhou, which section 1 left blank.
- Later spades were cast in cities of Yan, Han, Wei and Zhao. The bronze-rich bridge-foot ones mostly bear the Wei capital's name.
- Small knives were in southern Yan and northern Zhao, and never on the Central Plain. Yan cast the Ming knives.
- **Qi cast its large knives only after the middle of the Warring States period.** That is against the start in 386 BCE proposed in section 1. Hold `h:Qi`, or start it about 350.
- Qin cast ban liang in 336 or 335 BCE, with very few coins there before. This agrees with section 1.
- **Hemp cloth, not coin, was Qin's money between regions.** Coins, gold and cloth had no fixed rate, he says, which is hard to square with the official 11 cash to a cloth (section 8). Perhaps the rate held only for the state's own dues (inference).
- Page numbers from the tool don't fit the chapter's own (79–113), so take them from the PDF.

_Proposal:_ `['h:Eastern Zhou', -639, -451, true]` for spade money. The start is Guanzhuang's date (section 7), as a stand-in for "the middle" of the period; the end is the map's last year for that state.

**Cowries under the Western Zhou.** Two land deals of Qiu Wei, in King Gong's reign, are priced in strings (_peng_) of cowries: jades worth 80 for ten fields, and jade and leather worth 20 for three ([ChinaKnowledge](http://www.chinaknowledge.de/History/Zhou/zhou-econ-agriculture.html) [S]; [Eno](https://scholarworks.iu.edu/iuswrrest/api/core/bitstreams/0b73023a-bc00-4e10-8656-753292abf2e2/content) agrees on the 80 [S]). That is 8 and 6⅔ strings a field (derived).

- **Goods changed hands, not shells.** Wikipedia's article on King Gong has 80 strings of cowries paid, which the two others contradict.
- So they were a measure of value. Whether they were ever paid as money is not settled ([Scheidel](https://www.academia.edu/19124171/The_Monetary_Systems_of_the_Han_and_Roman_Empires) [S]). The size of a string is disputed too: 2, 10 or 200 shells ([ChinaKnowledge](http://www.chinaknowledge.de/History/Zhou/zhou-econ-currency.html) [S]).

_Proposal:_ `['h:Zhou Dynasty', -1000, -751, true]`, as money of account and with no value. **Leave the Shang blank:** cowries there are known as gifts and grave goods.

### Yarkand: a copper pul

- Named coins start with ʿAbd Allāh (1635–1667), and further types run to about 1695. All are copper, mostly 4.3–6.7 g ([Schuster](https://www.orientalnumismaticsociety.org/archive/ONS_241.pdf), _JONS_ 241, pp. 17–20 [P]).
- About 20–32 pul went to a silver tanga, which he says can't be stated with confidence.
- Janid tangas "possibly circulated" there as the silver (p. 18). Not enough to draw `X-XSH`.
- **Sources differ on earlier silver:** Numista has one tanga of Saʿid Khan, 1516, 4.51 g, the only silver coin known of the khanate ([Numista](https://en.numista.com/catalogue/pieces388778.html) [S]). Schuster has his coins struck only in Kashmir.
- Moghulistan has a tanga of Esen Buqa, Kashgar, 1450, 5.11 g ([Numista](https://en.numista.com/catalogue/moghulistan-1.html) [S]). One coin is no proof of general use.

_Proposal:_ `['h:Eastern Moghulistan', 1635, 1686, true]`, the state in which the map puts Yarkand. The Qing's copper from 1760 is in the UNESCO chapter (pp. 448–449): 2 _jian_ of copper, 3.73 g, for 1 _fen_, 0.37 g, of silver.

### The Oghuz: they did strike coins

- Drachms name ʿAbdallāh b. Ṭāhir (828–845) with a local ruler, about 1.1–1.7 g. They are called very rare ([Morton & Eden 82](https://www.mortonandeden.com/wp-content/uploads/2019/02/82.pdf) [S]; [Numista](https://en.numista.com/catalogue/choresmia_section-1.html) [S]). The study is Goncharov and Nastich, _Tyurkologicheskiĭ Sbornik_ 2011–2012, pp. 80–91.
- A hoard from Jankent, their capital, is also put down to them ([Turkic Academy](https://www.turkicacademy.org/en/smi/turkic-academy-presented-results-archaeological-research-jankent) [S]).

_Proposal:_ `['h:Oghuz Turks', 828, 845, true]`. **Lowest priority:** a small coinage of the Syr Darya towns, in a state mostly of herders. No note saying "no coins" should be put on the Oghuz.

### Smaller findings

- **Silk against cash:** 300 coins to a bolt of degummed silk in 731–732 ([Hansen and Wang 2013](https://history.yale.edu/sites/default/files/files/VALERIE%20HANSEN%20and%20HELEN%20WANG%20intro.pdf), p. 160 [P]). With 320 in 692 (section 8), the rate was close to the same 40 years apart.
- **Dunhuang after the Tang:** nearly everything was paid in grain in the 9th century, and coins had gone out of use; in the 10th, silk came back, less often, beside cotton and wool (same, p. 163). This supports the map's dotted silk on the Tibetan Empire to 848 only weakly: grain was the main money there.
- **Khotan:** one tax system there was payable in coin and the other in grain, then textiles (same, p. 163). Those are the Tang and Tibetan years. Nothing was found for the kingdom of 888–1009.
- **Crimea:** its akçe held up better than the Ottoman one in the 17th century (Pamuk, _A Monetary History of the Ottoman Empire_ [S]). From 1654 there was a beshlik of 5 akçe, about 1.1–1.4 g, first of low silver ([dema-coins](https://www.dema-coins.com/2024/08/beshlik-coin-Crimean-Khanate.html), Numista [S]). No fineness.

**Searched for and not found:** money among the Yenisei Kyrgyz; the fineness of the Idrisid dirham and the Crimean akçe.

## 10. Seventh pass (2026-12-28): the largest gaps left

### Champa: gold and silver by weight (reuse `XAG`) — **corrects section 7**

The _History of the Song_ (_Songshi_, Waiguo 5, on Zhancheng) says that Champa's trade used no strings of cash. Gold and silver were weighed to the smallest units, or values were set in cotton brocade ([Le Minh Khai's translation, with the Chinese](https://leminhkhaiblog.com/chinese-sources-on-southeast-asian-history/) [P]). The passage is undated.

- The same chapter says as much of **Srivijaya** (goods for gold and silver, no copper cash) and of Danmeiliu, perhaps near Ratchaburi. The map has cash in Srivijaya from 750, dotted, which this doesn't support for the Song period.
- It has cut silver leaf as money in **Java**.

_Proposal:_ `['h:Chámpa', 960, 1279, true]`, the Song's own years, as the passage has none.

### Kings of Macedon: a new currency that can carry a value

The map's `Macedonian Empire` starts in 676 BCE and has no money before Alexander. Mean weights and metal from an [Oxford thesis](https://ora.ox.ac.uk/objects/uuid:b07e4257-ccd4-4e82-9d11-0eb4e67824e2/files/dwh246s12d), pp. 146–168 [P]:

| King | Coin | Mean weight | Silver |
| --- | --- | --- | --- |
| Alexander I, 498–454 BCE | octadrachm | 28.02 g | not given |
| | tetradrachm | 12.73 g | not given |
| | light tetrobol | 2.16 g | 85–95% |
| Perdiccas II, 454–413 BCE | heavy tetrobol | 2.22 g | not given |
| | light tetrobol | 1.90 g | 76–94%; some plated |
| Archelaus, 413–399 BCE | stater | 10.34 g | about 70–83% |
| Philip II, from 356 BCE | tetradrachm | 14.52 g by the standard | over 97.5% (section 12) |

- Archelaus's stater held about 7.2–8.6 g of silver (derived).
- Small coins stayed inside the kingdom. The large ones of Alexander I were probably for export or tribute, so everyday use before about 413 is less sure.
- From Alexander the Great the coinage is on Athens's standard, so `X-XAR`'s weight would do.

_Proposal:_ `['h:Macedonian Empire', -497, -335]`, solid: the kings' own coins.

### Kashmir: the dinnara

- Kalhaṇa's chronicle prices everything in dinnaras. Rice, by the _khari_ of about 80 kg: 1,050 in famine; 200 as usual before, and 36 after, the drainage works of Avantivarman (from 855) ([study](https://www.researchgate.net/publication/287541024_Kashmir_and_Its_Economy_under_Hindu_Rule_Ancient_Period), [Indica Today](https://www.indica.today/long-reads/kashmir-history-rajatarangini-kalhana-iii/) [S]). About 500 in a later dearth ([book VII](https://www.jatland.com/home/Rajatarangini_of_Kalhana:Kings_of_Kashmira/Book_VII) [S]).
- So a **value in rice** is possible: at 36, 2.2 kg to a dinnara; at 200, 0.4 kg (derived).
- The coins of the Utpala and Lohara kings are copper, 5.6–6.7 g ([Numista](https://en.numista.com/catalogue/kashmir_post_hunnic-1.html), [Sulla Coins](https://www.sullacoins.com/post/coins-of-medieval-kashmir) [S]). **How many dinnaras a coin was worth wasn't read.** A dinnara is probably far less than one coin, so don't pair the prices with the coins' weight.
- The source for that is Stein, [_Notes on the Monetary System of Ancient Kaśmīr_](https://pahar.in/pahar/Books%20and%20Articles/Indian%20Subcontinent/1899%20Notes%20on%20Monetary%20System%20of%20Ancient%20Kashmir%20by%20Stein%20s.pdf) (1899), and Note H of his _Rajatarangini_. The page would not open here.

_Proposal:_ `['h:Kashmir', 855, 1343]`, solid. Before 855 the Karkotas' coins are of base gold, and their copper is disputed.

### Kanem and Bornu: cloth

- Al-ʿUmarī, in the 1330s–40s, says that the currency is a cloth they weave, called _dandi_, in pieces of ten cubits, spent from a quarter of a cubit up. Cowries, beads, copper and coined silver pass too, but **all are valued in the cloth** ([African History Extra](https://www.africanhistoryextra.com/p/a-forgotten-african-empire-the-history), from Levtzion and Spaulding, p. 52 [P]).
- Bornu still paid in cotton strips in 1851: 8 cowries to a _gábagá_ (Barth, already in [m0-data-sources](../m0-data-sources.md)). That 500 years lie between is the weak point.

_Proposal:_ one new currency, dotted: `h:Empire of Kanem` 1337–1384, `h:Bornu Empire` 1385–1848. No value for the early years.

- **Mali:** the same author has cowries as money there in 1337–38 ([Historum](https://historum.com/t/how-did-cowrie-shell-currency-work-in-african-kingdoms.192545/) [S], a forum), 14 years before `X-MLC` starts. Its first year could be moved from 1352 once al-ʿUmarī's text is read.

### Nubia: not a barter economy

- Nubians paid each other in Egyptian coin, at Egypt's own rates, about 40 silver dirhams to a dinar (Ruffini, in [Khan 2024](https://books.openbookpublishers.com/10.11647/obp.0391.06.pdf), p. 191 [P]; [review](https://scholarworks.iu.edu/journals/index.php/tmr/article/view/17848/0) [S]). Most of the documents are of the 12th–15th centuries.
- **Older works say the opposite:** no money in Makuria itself, and coins only in Nobatia in the north ([Penn Museum](https://www.penn.museum/sites/expedition/medieval-nubia/) [S]). The evidence for coin is from Qasr Ibrim, which is in that north.
- So **no note should say that Makuria had no money.** Alodia, further south, stays blank: nothing was found on it.

_Proposal:_ carry the dotted Egyptian dinar on from `X-EGF` with `X-EGM`: `['h:Makuria', 1172, 1414, true]`.

### Cambodia after Angkor

- **Sources differ on the first coins.** The National Bank has a king strike them at the start of the 16th century ([Khou](https://www.nbc.gov.kh/download_files/research_papers/english/50367-The-Functionality-of-Monetary-Plurality-in-Cambodia.pdf) [S]). Groslier has them from 1595, and constant use of silver and copper coin from then on ([Le May](https://thesiamsociety.org/wp-content/uploads/2020/02/JSS_018_3b_LeMay_CoinageOfSiam.pdf) [S]).
- Before 1595, silver came from China in known weights, by the tael (_damleng_) (Le May [S]).
- The _fuang_ weighs about 1.33 g ([CoinCoin](https://coincoin.com/oldsite/soCB.htm) [S]), a _sleng_ 2.34 g (Moura 1873, in Khou). The small ones are billon. No fineness.

_Proposal:_ `XAG` on `h:Cambodia` 1440–1594 and a new Cambodian fuang 1595–1799, both dotted.

### Three states for a note

| State | Years | What to say | Source |
| --- | --- | --- | --- |
| Balhae (**now silk and rice instead: section 11**) | 705–925 | Barter prevailed, with grain, cloth and furs for money. Chinese coins were known but little used | [Ivliev 2024](https://ildtistu.elpub.ru/jour/article/download/226/223), pp. 48, 60 [P] |
| Kazakh Khanate | 1700–1847 | On the steppe a sheep was the measure of price | Better as a currency: section 14. Its southern towns did have coins, so say "on the steppe" ([e-history.kz](https://e-history.kz/en/history-of-kazakhstan/show/9568) [S]) |
| Rashtrakutas | 755–939 | **Withdrawn: they did strike coins** (section 13) | IGNOU's course text is out of date on this |

- **The Rashtrakutas** need no note either: section 13.
- **The Chalukyas of Badami** need no note: boar coins are given to them, and one inscription names a _gadyana_ ([Wikipedia](https://en.m.wikipedia.org/wiki/Chalukya) [S]), though others say that they struck none.

### The Göktürks before 584: leave blank

They sold horses for silk: 50,000 in 553 alone, for several hundred thousand bolts ([Stark 2016](https://hunnic-turkic.blogspot.com/2021/08/turk-khaganate-encyclopedia-of-empire.html) [S], a copy). That is trade across the border and tribute. Nothing found says that they paid each other in silk.

## 11. Eighth pass (2026-12-28): commodity money for Balhae

**Applied:** silk `X-XSK` and rice `X-XRI`, dotted, 705–925 ([evidence](../m0-data-sources.md#silk-and-rice-in-balhae-2026-12-28-r-166)). They take the place of the note proposed for Balhae in section 10, as the map shows a note only where no currency is drawn.

Two more would be new currencies. Both need a catalogue build, which needs Wikimedia, and that is blocked here.

### Hemp cloth: the better of the two

- Cloth was among Balhae's money (Ivliev, p. 60 [P]), and the cloth of Xianzhou among its prized goods.
- **It would serve far more than Balhae:** Korea before the Goryeo (section 7), Goryeo to the ban of 997, Japan, and the Tang beside silk. One currency, "Hemp cloth (bolt)", could take in the Korean one proposed in section 7.
- **Unit:** a _duan_ of 6 _zhang_, about 18.7 m, against silk's bolt of 4 _zhang_, about 12 m ([Sheng 2013](https://hmcwordpress.humanities.mcmaster.ca/humpages/wp-content/uploads/2022/11/Determining-the-value-of-textiles.pdf), p. 183 [P]).
- **Value, by the Tang's tax only:** those who paid in hemp gave a fifth more than in silk (Sheng, p. 184 [P]). A second source has 5 feet of cloth for 4 of silk ([Sina, on the Kaiyuan rules](https://k.sina.cn/article_6418249748_17e8eb814001004ivz.html?from=history) [S]). So a foot of hemp was 0.8 of a foot of silk, and a duan of 60 feet 1.2 bolts of silk (derived).
- **Against that:** in 484, in the south, silk was worth more than twice as much as hemp (Sheng, p. 184, n. 36 [P]). A tax rate isn't a market price. No price in coins for hemp under the Tang was found, so tier E at best.

### Furs: no value found

- Furs of wild and domestic animals served as money (Ivliev, p. 60 [P]). The source names no animal and gives no rate.
- Sable is the one with numbers, but as gifts: 300 skins to Japan in 727, and 1,000 to the Tang in 738 ([CASS](http://hrc.cssn.cn/xsdt/qycg/202207/t20220727_5420546.shtml) [S], which corrects "leopard" in the text to "sable").
- In 872, by one account, the Japanese court paid 400,000 coins in trade with an embassy ([Heilongjiang gazetteer](https://www.hljszw.org.cn/home/book/info/get_id/110414.html) [S]). What it bought, and how many skins, isn't said, so no price follows.
- A 2026 article on Balhae's sable trade may have one: Liu Yan, _Lantai World_ 641, pp. 137–141 ([abstract](https://shij.cbpt.cnki.net/portal/journal/portal/client/paper/df78db1df5fa32acd2d63cacc1dbc663) [S]). Not read.

_Proposal:_ add hemp cloth, for the places above, and leave furs in the notes until a price turns up.

## 12. Ninth pass (2026-12-28): two values settled, and seven more states

### Kashmir: what a dinnara was

The units, by Stein's _Rajatarangini_, vol. 2, p. 312, in [a history of the sultanate](https://arcjournals.org/pdfs/ijhcs/v1-i3/5.pdf), p. 43 [P]: 12 dinnaras to a _bahagani_, 2 of those to a _puntshu_, 4 to a _hath_, 10 to a _sasun_, 100 to a lakh. The names are of round numbers, 25, 100 and 1,000, so the 12 is 12½ (derived).

- **The puntshu, 25 dinnaras, was the common copper coin** of the sultans, who kept the Hindu kings' system (same).
- If the kings' copper coin of about 6 g was the puntshu, a dinnara was about 0.24 g of copper (derived). That it was hasn't been read for the Hindu period. Stein 1899 should say.
- Avantivarman's 36 dinnaras for 80 kg of rice is then under a coin and a half, and the usual 200 is eight coins (derived). That is very cheap. Kalhaṇa tells it as a marvel, so **use 200, not 36**.
- **In silver, later:** the sultans' silver _sasnu_ weighed about 6.2 g ([Stevens](https://www.worldofcoins.eu/forum/upload/Stevens%20GG,%20Kashmir.pdf) [S]). At 1,000 dinnaras, that is 6.2 mg each (derived). Under Akbar a _hath_ was a dam and ten were a quarter-rupee ([Free Press Kashmir](https://freepresskashmir.news/2025/03/24/kashmirs-lost-coins-the-hidden-history-minted-in-metal/?noamp=mobile) [S]).

So the dinnara can carry a value in silver from the 15th century, and in rice before.

### Philip II's silver

The tetradrachms of Philip II and Alexander are over 97.5% silver ([X-ray study](https://www.sciencedirect.com/science/article/abs/pii/S0584854711001686), citing Kallithrakas-Kontos and others 2000 [S]). At 14.52 g that is at least 14.2 g of silver (derived). The Macedonian stater now has a value at both ends: 7.2–8.6 g under Archelaus, and this from 356 BCE.

### Coins the catalogue lacks

| Money | State and years | Evidence |
| --- | --- | --- |
| **Sind damma**, a small silver coin | `h:Sind-Habbari Dynasty` 860–1011, solid | The amirs of Mansura struck it from about 854, at 0.46–0.62 g ([Numista](https://en.numista.com/catalogue/habbari_dynasty-1.html), dealers after Fishman and Todd 2018 [S]). Cruder copper served the bazaar ([Rohri Heritage](https://www.rohri.net/2026/11/coins-of-sindh-numismatic-history-indus.html?m=1) [S]). No fineness |
| **Jital** (section 7) | `h:Ghaznavid Empire` 1041–1186, solid | Lahore's, 3.1–3.5 g, in leaded copper or billon ([Numista](https://en.numista.com/catalogue/ghaznavid_dynasty-1.html) [S]). About 18% silver for a time, then almost none ([a collector](https://ancient-indian-coins.blogspot.com/2018/05/bull-horseman-jitals.html) [S]) |
| **Japan's twelve coins** | `h:Nara Japan` 710–792, solid; `h:Heian Japan` 793–1000, dotted | From 708: three types in the 8th century and nine in the Heian ([Bank of Japan](https://www.imes.boj.or.jp/cm/english/history/content/) [S]). **It can carry a value in rice:** one mon bought six _shō_ in the mid-8th century ([on the Shōsōin documents](https://cyberleninka.ru/article/n/the-documents-of-the-sho-so-in-treasury-and-the-history-of-their-study) [S]; the page failed to load), 3.6 kg at its 600 g to the shō (derived) |
| **Mainland silver coin** (section 7) | `h:Lavo Kingdom` 638–900, dotted | Tu You, in the late 8th century, has everyone in Dvaravati's six markets using small silver coins ([Gutman 1978](https://thesiamsociety.org/wp-content/uploads/1978/03/JSS_066_1c_Gutman_AncientCoinageOfSoutheastAsia.pdf), pp. 9, 11 [P]). Found from a few hundredths of a gram to 7.5 g. The map has no Dvaravati, and gives its land to Lavo |
| **Hadramawt bronze** | `h:Hadhramaut` -324 to 299, dotted | Silver copies of Athens's coins first, from the 4th century BCE, then bronze of its own to the 3rd CE ([metal study of Sumhuram's coins](https://www.researchgate.net/publication/264124981_The_Evolution_of_Pre-Islamic_South_Arabian_Coinage_A_Metallurgical_Analysis_of_Coins_Excavated_In_Sumhuram_Khor-Rori_Sultanate_of_Oman) [S]; [al-Mukallā museum](https://www.academia.edu/90294483/The_coinage_of_ancient_Hadramawt_The_Pre_Islamic_coins_in_the_al_Mukall_Museum) [S]) |

### Money the catalogue already has

- **Ghaznavids:** gold dinars of Mawdud, 1041–1048, 3.48 g ([Numista](https://en.numista.com/catalogue/islamic-caliphates-9.html) [S]). _Proposal:_ `X-XAD` 1041–1048, dotted, beside the 1059–1099 there now.
- **Lakhmids of al-Hira:** Arabia used the Persian dirham and the Byzantine dinar before Islam ([a history of Islamic money](http://iaif.ir/images/khareji/articles/other/21.pdf) [S]). They were Persia's clients (from general knowledge), but nothing was read on al-Hira itself. _Proposal:_ `X-XSN` 500–633, dotted.

### Aksum before its coins: a note

The _Periplus_, a merchant's guide of the 1st century, has brass brought to these ports "used for ornament and in cut pieces instead of coin", and a little Roman money for the foreigners living there ([Aksumite currency](https://en.wikipedia.org/wiki/Aksumite_currency); [Schoff's translation, in Kingdom of Aksum](https://zims-en.kiwix.campusafrica.gos.orange.com/wikipedia_en_all_nopic/A/Kingdom_of_Aksum) [S]). **Better as a currency than a note:** see section 13.

### Leave blank

- **Scythia:** arrowhead money is well attested in the Greek towns: 641 pieces from Berezan alone. One thesis calls its reading as coin "speculative", resting on graffiti ([University of Arizona](https://repository.arizona.edu/server/api/core/bitstreams/5c1e5b0e-8909-4413-8c38-e93f746f1f13/content) [S]). Nothing read puts it in the steppe's interior.
- **The Tuyuhun:** Sasanian coins are found on their road through Qinghai ([Silk Road rare books](https://dsr.nii.ac.jp/rarebook/07/index.html.en) [S]), but nothing read says that they paid each other in them.

## 13. Tenth pass (2026-12-28): Aksum's brass, and a correction

### Aksum's brass can be a currency

The user asked. Yes: by weight, as the ganza `X-XGZ` already is.

- **It was money.** The _Periplus_, § 6, lists among the goods brought to Adulis brass that people used for ornaments and cut up in place of coin. [De Romanis 2025, p. 131](https://www.ancientportsantiques.com/wp-content/uploads/Documents/PLACES/IndOc-Gulf/Barygaza-Romanis2025.pdf), at note 54, reads it so: Roman coins there paid the foreign middlemen, and the local people used pieces of brass as currency (ἀντὶ νομίσματος) [P]. [CoinsWeekly](https://new.coinsweekly.com/coins-medals-more/an-introduction-to-axumite-coinage/) is more careful: "supposedly", and as small change [P].
- **One text is all there is.** No find of cut pieces was read of. A chapter on imports reused within Aksum may have some ([MOM Éditions](https://books.openedition.org/momeditions/16506?lang=en)): the site's bot check stopped the tool, so read it by hand.
- **It is about Adulis, a port,** and the places the same goods went to. Brass itself did reach Aksum, in the highlands (section 14), but as ornaments.
- **Years:** the _Periplus_ is mostly put in the mid-1st century, but Hahn and Keck have it "probably" in the 2nd, and debated from the 1st to the 3rd ([2020](https://www.vincentwest.org.uk/aksum/hk2020.pdf), pp. 6, 23 [P]). They date the first coins to about 295, not the 270 of `X-ETA`.

**A value, by the price of brass at Rome.** No source gives one for Adulis.

| Basis | Silver for a Roman pound of brass, 327.45 g | From |
| --- | --- | --- |
| Price of the metal, 301 CE | 5.5 g | Diocletian's edict, XV.63a: brass at 100 denarii a pound; XXX.9: silver at 6,000 ([Kropff's translation](https://kark.uib.no/antikk/dias/priceedict.pdf) [P]). 1 to 60 (derived) |
| Face value of brass coin, after 64 CE | about 10 g | 4 sestertii to the denarius, and a denarius of about 3.4 g ([Roman coin reforms](https://www.valocchi.it/monete-romane/roman_coins/reforms.html) [P]); 12 sestertii to the pound of brass came from a search extract, **and still needs a source**. 3 denarii (derived), taken as all silver |

The metal's price is the fairer one, as a coin's face value holds more than its brass. It is some 250 years later than a 1st-century _Periplus_, and from Rome's side of the trade, so **tier E**, with the second figure as the upper bound.

_Proposal:_ a new currency, "Brass by weight (Aksum)", by the Roman pound; `['h:Kingdom of Axum', 1, 269, true]`. The pound is the app's choice, as the source gives no unit.

### The Rashtrakutas struck coins: **corrects section 10**

A note was proposed that they aren't known to have struck any. That is out of date. Their coins were first identified in 1996, many types have been found since, and a catalogue came out in 2019 (Jantakal and Kapadia, [_History and Coinage of the Rashtrakutas_](https://www.academia.edu/49340708/History_and_Coinage_of_the_Rashtrakutas), abstract [P]). It had not been put on the map.

- **Weights, not yet confirmed.** Search extracts had silver drammas of 0.28–0.51 g given to Amoghavarsha I (about 800–878), and a copper piece of 0.56 g given to Krishna I ([auction 26](https://www.classicalnumismaticgallery.com/document/auction/catalouge/AUC26.pdf), [auction 38](https://www.scribd.com/document/523865570/AUC38) [S]). The first third of auction 26 was opened and has no Rashtrakuta lots; the rest was not read. Don't use these figures until the lots are seen.
- How widely they passed isn't known from what was read.

_Proposal:_ a new currency, the Rashtrakuta dramma, `['h:Rashtrakuta Dynasty', 756, 939, true]`, up to `X-INC`. Low weight on it until the book is read.

**The lesson for the other notes:** "struck no coins" rests on the sources' dates. Check the ones on the map against work since 2000: Kush, the Vakatakas, Kamarupa, the Khmer.

### Eastern Kushans (reuse `X-INK`)

The gold dinara went on in the Punjab: 7.85 g under Kanishka II (about 230–247), 7.89 g under Vasudeva II (about 267–300), 7.74 g under Mahi (about 300), mostly from Taxila, with less and less gold in it ([Bracey, _Iranica_](https://www.iranicaonline.org/articles/kushan-dynasty-04/) [P]). The map has a separate state for them from 238, and the dinara only on the earlier borders, dotted.

_Proposal:_ `['h:Eastern Kushans', 238, 346]`, solid. The dotted row on `h:Kushan Empire` from 238 can then go. `X-INK`'s values already follow the falling gold: 96% for 190–229, 88% for 230–246, and on from there.

### Smaller findings

- **Nubia's sorghum:** one account has measures of sorghum as the usual means of exchange, in place of coin ([medievalnubia.info](http://www.medievalnubia.info/dev/index.php/Economy) [S]; the page would not load). Ruffini reads the same documents as coin (section 10). It keeps "no money" off the map for Makuria, and is the best lead for Alodia, where nothing better was found.
- **Indo-Scythians after 20 CE:** Rajuvula of Mathura struck drachms of 1.85–2.42 g that grew steadily baser, and lead units ([CoinIndia](https://coinindia.com/galleries-rajuvula.html) [P]). Late coins in Azes's name hold only 3–6% silver ([on Kharahostes and Mujatria](https://www.academia.edu/15209723/DATING_AND_LOCATING_MUJATRIA_AND_THE_TWO_KHARAHOSTES) [P]). So `X-XIS` should not be carried on past 20.
- **Idrisid dirham:** 2.46–2.70 g ([Numista](https://en.numista.com/catalogue/idrisid_dynasty-1.html) [S]). Still no fineness.

## 14. Eleventh pass (2026-12-28): the Kazakhs' sheep, and more on Aksum's brass

The user asked for more on the two states that had only a note.

### The sheep was the Kazakhs' unit of account: propose a currency, not a note

- **Levshin, 1832,** the main early account, says it outright. Sheep took the place of coins (p. 359), and a sheep set the price of things instead of money (p. 376) ([part 17](https://vostlit.narod.ru/Texts/Dokumenty/M.Asien/XIX/1820-1840/Levschin/text17.htm), [part 18](https://vostlit.narod.ru/Texts/Dokumenty/M.Asien/XIX/1820-1840/Levschin/text18.htm) [P]). The Russian: «Монеты заменяются у них баранами».
- **The law counted in them.** In the laws given to Tauke Khan (about 1680–1718), as written down in the early 19th century, a man's blood-price was 1,000 sheep, a woman's 500, a thumb 100 and a little finger 20 (Levshin, p. 367).
- **It had fixed rates to other animals:** 100 camels = 300 horses = 1,000 sheep (p. 369). So a camel was 10 sheep and a horse 3⅓ (derived).
- **It was a set kind of sheep,** a yearling ram, called _sek_ ([megamozg.kz](http://megamozg.kz/index.php?page=theory&theme=ekonomicheskoe_razvitie_kazahstana_v_xviii_veke) [S]). On the Orenburg line it stood for 5 puds of wheat (Koreeva, p. 223, citing Glukhovsky 2006 [P], [Kazan University](https://libweb.kpfu.ru/publication/papers/conf2012/muscovy12_218-228.pdf)).
- **Trade with the Kazakhs stayed barter** after the rest of the Orenburg trade had gone over to money, in the second quarter of the 19th century (the same page).

**What a sheep was worth:**

| When | Price | Silver (derived, by the app's assignat rates) | From |
| --- | --- | --- | --- |
| About 1800 | 1.70 assignat roubles | 20 g (1.70 × 11.76) | A peasant's memoir, on his father's word; the family dealt in stock and bought at Orenburg ([statehistory.ru](https://statehistory.ru/books/9/Vospominaniya-russkikh-krestyan-XVIII---pervoy-poloviny-XIX-veka/31) [S]) |
| Soon after 1812 | 3.50 assignat roubles | 16 g (3.50 × 4.53, the rate of 1813) | The same |
| 1827 | 6.50 roubles, on 400,000 sheep | 31 g (6.50 × 4.83), **if assignat** | Levshin, p. 396, for the Inner Horde [P]; Koreeva gives the same price from a journal of 1828 |
| 1860s | 1 silver rouble, by custom | 18 g | Golubev 1867 ([reprint](https://silkadv.com/ru/node/12869) [P]). After the map's khanate ends |

- **The 1827 price doesn't say which rouble.** Assignat is an inference: in silver roubles a sheep would be 117 g, some four to seven times the others.
- **A check from the Chinese side:** in 1779 officials in southern Xinjiang put sheep at 0.65, 0.5 and 0.3 of a tael by grade, so at about 24, 19 and 11 g of silver at 37.3 g to the tael (derived) ([_Transporting Jade_](https://www.researchgate.net/publication/356684864_6_Transporting_Jade_Objects_Ecology_and_Local_Bureaucracy_in_Qing_Xinjiang), table 6.1 [S]). Not Kazakh sheep, but the same size of figure, and the only one found for the 18th century.

_Proposal:_ a new currency, "Sheep (Kazakh steppe)", valued in silver: 20 g at 1800, 16 g at 1813, 31 g at 1827; tier D, as the prices are Russian ones at the border. `['h:Kazakh Khanate', 1700, 1847, true]`: dotted, as the khanate's southern towns used coins. For 1700–1799 there is a unit but no price, so leave the value out, or carry 1800's back at tier E.

- **Against it:** [Qalam](https://qalam.global/ru/articles/loshadi-chai-i-slovo-kochevnika-ru) says coin stayed the main means of payment in the khanate, citing finds of two khans' coins and the names of coins in epics [S]. That fits the towns. A history of money there has Russian copper about from the mid-17th century ([Exclusive.kz](https://exclusive.kz/expertiza-antresoli-11156/) [S]).
- **Names:** the sources of the time call the Kazakhs "Kirghiz" or "Kirghiz-Kaisaks". Write Kazakh, and explain the old name wherever a quotation has it.
- Before 1700: not looked for. The map has the khanate from 1468.

### Aksum: the text is sound, and there is still only one

- **The translations agree.** [Casson](https://dokumen.pub/the-periplus-maris-erythraei-text-with-introduction-translation-and-commentary-course-booknbsped-9781400843206.html) (1989), [Huntingford](https://www.scribd.com/document/769631280/G-W-B-Huntingford-The-Periplus-of-the-Erythraean-Sea-By-an-Unknown-Author-Hakluyt-Society-Second-Series-Book-151-Retail) and the older English version at [Fordham](https://sourcebooks.fordham.edu/ancient/periplus.asp) all have brass being cut up to serve as money [S]. In the same list, soft copper is cut up only for bracelets and anklets, so the writer kept the two uses apart (inference).
- **Brass did reach Aksum itself.** Almost all the copper-alloy pieces tested from the Tomb of the Brick Arches are brass ([MOM Éditions](https://books.openedition.org/momeditions/16506?lang=en), from Feuerbach [S]). They are goods, not money. The kingdom's later base-metal coins were copper or bronze, not brass (the same).
- **Still not found:** any cut piece named as money, a weight for one, or a price at Adulis. Weights found in the kingdom are Byzantine, so later ([Hahn, _Ityopis_ 1](http://www.ityopis.org/Issues-1_files/ITYOPIS-I-Hahn.pdf) [S]).

The proposal in section 13 stands, at tier E. The sheep is the stronger of the two.

## 15. To do: what is ready, and what is pending

Left for another session, at the user's word (2026-12-28). **Parts 1, 2 and the label are done, and 11 currencies of part 3** ([what was added, and what was left out](../m0-data-sources.md#the-to-do-list-of-the-blank-states-2026-12-28-r-166)); a ticked box is on the map. The evidence is in the section named; the table has every row.

### 1. Correct four notes that are live now

Wording in section 17.

- [x] **Khmer Empire:** it says no coins have been found at Angkor's sites. That is wrong, so do this first.
- [x] **Sibir:** add the coins found at its capital.
- [x] **Kamarupa:** add the copper coins given to two 9th-century kings.
- [x] **Tibetans:** end the note at 999, together with the gold below.

### 2. Draw 80 areas for currencies the app has

- [x] Add these to `ALSO` in `scripts/data/map-regions.ts`. "Low" ones need another look first. **Not drawn:** the low ones and the Lakhmids.

```ts
'X-INW': [
	['h:Pala Empire', 850, 1168, true], // section 3, medium
	['h:Eastern Ganga Kingdom', 1056, 1439, true], // section 3, low
	['h:Sena Dynasty', 1072, 1235, true], // section 7, high
],
'X-XAD': [
	['h:Tulunids', 875, 910], // section 29, high
	['h:Ghaznavid Empire', 1041, 1048, true], // section 12, medium
	['h:Great Seljuk Empire', 1158, 1194, true], // section 20, low
	['h:Zengid Dynasty', 1139, 1259, true], // section 26, medium
],
'X-RUM': [
	['h:Khanate of Kazan', 1440, 1551, true], // section 8, high
],
'X-XSK': [
	['h:Rouran Khaganate', 423, 514, true], // section 8, medium
	['h:Uyghur Khaganate', 758, 839, true], // section 22, medium
],
'X-XSH': [
	['h:Kazakh Khanate', 1600, 1699, true], // section 22, medium
	['h:Khanate of Khiva', 1512, 1784, true], // section 27, medium
],
'X-EGM': [
	['h:Makuria', 1172, 1414, true], // section 10, medium
	['h:Ifat Sultanate', 1285, 1414, true], // section 18, medium
],
XAG: [
	['h:Chámpa', 960, 1279, true], // section 10, high
	['h:Cambodia', 1440, 1594, true], // section 10, medium
	['h:Kingdom of Sweden', 980, 1152, true], // section 27, high
	['h:Kingdom of Poland', 962, 1138, true], // section 27, medium
],
'X-XSN': [
	['h:Lakhmid Kingdom', 500, 633, true], // section 12, medium
	['h:Kidarites', 358, 450, true], // section 26, high
	['h:Hephthalites', 410, 473, true], // section 26, medium
	['h:Turk Shahis', 561, 651, true], // section 28, medium
],
'X-INK': [
	['h:Eastern Kushans', 238, 346], // section 13, high
	['h:Indo-Sasanian Empire', 260, 357, true], // section 20, medium
],
XAU: [
	['h:Tibetans', 1000, 1259, true], // section 17, medium
	['h:Funj Sultanate', 1507, 1698, true], // section 23, low
	['h:Tibet', 1363, 1649, true], // section 17, medium
	['h:Scandinavian minor kingdoms', 500, 550, true], // section 20, medium
	['h:Hunnic Empire', 430, 468, true], // section 30, medium
],
'X-INC': [
	['h:Paramara Dynasty', 980, 1235, true], // section 27, high
],
'X-OTA': [
	['h:Principality of Moldavia', 1527, 1687, true], // section 27, high
	['h:Principality of Wallachia', 1457, 1599, true], // section 28, medium
	['h:Principality of Wallachia', 1602, 1687, true], // section 28, medium
	['h:Kingdom of Imereti', 1612, 1687, true], // section 28, medium
],
'X-INY': [
	['h:Bijapur Sultanate', 1492, 1646, true], // section 28, high
	['h:Golconda Sultanate', 1519, 1646, true], // section 28, high
	['h:Ahmadnagar Sultanate', 1492, 1646, true], // section 28, high
	['h:Berar Sultanate', 1492, 1578, true], // section 28, medium
	['h:Bidar Sultanate', 1492, 1618, true], // section 28, medium
],
'X-IRT': [
	['h:Hotaki Dynasty', 1709, 1737, true], // section 29, high
	['h:Kingdom of Kartli', 1612, 1737, true], // section 28, high
	['h:Kingdom of Kartli', 1744, 1761, true], // section 28, high
	['h:Kingdom of Kakheti', 1706, 1737, true], // section 28, high
	['h:Kingdom of Kakheti', 1744, 1761, true], // section 28, high
	['h:Kingdom of Imereti', 1612, 1774, true], // section 28, medium
],
'X-NLL': [
	['h:Principality of Moldavia', 1590, 1713, true], // section 27, medium
	['h:Principality of Wallachia', 1602, 1713, true], // section 28, medium
],
'X-XIK': [
	['h:Kingdom of Georgia', 1333, 1346, true], // section 27, high
],
'X-CNW': [
	['h:Western Wei', 540, 560], // section 29, medium
	['h:Northern Qi', 555, 576], // section 29, high
	['h:Northern Zhou', 561, 586], // section 29, high
	['h:Later Jin Dynasty', 1619, 1644, true], // section 29, medium
	['h:Southern Ming', 1645, 1658], // section 29, high
	['h:Southern Ming', 1662, 1682], // section 29, high
	['h:Lê Dynasty', 1429, 1528, true], // section 29, medium
	['h:Lê Dynasty', 1534, 1571, true], // section 29, medium
	['h:Mạc Dynasty', 1529, 1676, true], // section 29, medium
	['h:Trịnh lords', 1572, 1787, true], // section 29, medium
	['h:Nguyễn lords', 1572, 1775, true], // section 29, medium
	['h:Protectorate of the Western Regions', 117, 601, true], // section 19, medium
	['h:Eastern Wu', 222, 235, true], // section 23, medium
	['h:Yenisei Kyrgyz', 840, 999, true], // section 30, low
],
'X-ETA': [
	['h:Himyarite Kingdom', 400, 533, true], // section 20, medium
],
'X-XAH': [
	['h:Hamdanid Emirates', 936, 1009, true], // section 29, high
	['h:Saffarid Dynasty', 860, 899], // section 20, high
],
'X-XGH': [
	['h:White Horde', 1367, 1377, true], // section 20, medium
	['h:Blue Horde', 1363, 1384], // section 26, high
],
'X-XHF': [
	['h:Zayyanid Dynasty', 1236, 1555], // section 26, high
],
'X-IND': [
	['h:Chauhan Dynasty', 1154, 1192, true], // section 26, medium
],
'X-XTT': [
	['h:Aq Qoyunlu', 1453, 1497, true], // section 20, medium
	['h:Qara Qoyunlu', 1440, 1467, true], // section 20, medium
],
'X-XRS': [
	['h:Ostrogothic Kingdom', 500, 560], // section 29, high
	['h:Vandal Kingdom', 439, 533, true], // section 29, medium
],
'X-JPC': [
	['h:Trịnh lords', 1661, 1677, true], // section 29, medium
	['h:Nguyễn lords', 1633, 1677, true], // section 29, medium
],
'X-XRD': [
	['h:Caucasian Iberia', 1, 193, true], // section 29, high
	['h:Caucasian Albania', -49, 193, true], // section 29, medium
],
'X-XPA': [
	['h:Caucasian Iberia', 41, 224, true], // section 29, medium
	['h:Caucasian Albania', -63, 224, true], // section 29, high
],
'X-XAR': [
	['h:Thirtieth Dynasty of Egypt', -383, -338, true], // section 29, high
],
```

- [x] `XAU` is in the catalogue but not on the map yet: check how it shows.
- [x] `X-INK`: drop its dotted row on `h:Kushan Empire` from 238.
- [x] `X-XGH`: with the Blue Horde drawn, drop the borrowed borders the map uses for 1363–1384.
- [ ] First or last years to move, with no new currency: `X-SEM` back to 1153 (section 27), `X-XFD` on to 922 and `X-INY` on to 1686 (section 28).
- [ ] `X-MLC`: Mali's cowries could start in 1337, not 1352, if the currency's first year is moved back (section 22).
- [x] `X-INW`: Bengal's cowries were held back on 2026-12-27, as the years start before the currency's first value.

### 3. Build the new currencies

There are 62 in the table. They need the catalogue build, and so Wikimedia. **With a value to start from what was read:**

- [ ] The _sirma_ abazi, Kartli-Kakheti, 1762–1801: 2.75 g of silver (section 28, tier C or D)
- [ ] The Wallachian silver ducat, 1365–1456: at first 0.98 g of silver (section 28, tier D)
- [ ] The Indo-Parthian tetradrachm, 1–90: about 3.9 g of silver (section 27, tier D)
- [x] The gold _kahavanu_, Sri Lanka, 853–1017: up to 3.3 g of gold (section 25, tier D)
- [x] The Yuezhi tetradrachm, 127 BCE – 29 CE: 12–14 g of silver from about 1 CE (section 25, tier D)
- [x] The _bodo_, a head of large livestock, Mongol states, 1571–1756: 5 sheep, and about 190–290 g of silver (section 24, tier D). Section 31 has values for 1405, 1453 and the 1740s, tier E
- [ ] Sheep of the Nogai Horde, 1500–1634: about 3 g of silver (section 31, tier E)
- [x] Masud Beg's dirham, Chagatai Khanate, 1294–1317: about 1.7 g of silver (section 23, tier D)
- [x] Sheep on the Kazakh steppe, 1700–1847 (section 14, tier D), with 11–12 g of silver for the later 18th century (section 31)
- [x] Yarkand _pul_, Yarkand Khanate and Dzungars, 1635–1686 and 1700–1756: 50 to a tael in 1759 (sections 9 and 18, tier D)
- [x] Darfur's cloth, 1793–1876: 4 to the Spanish dollar, 1803–11 (section 20, tier D)
- [x] Brass at Aksum, 1–269 (sections 13 and 14, tier E)
- [x] Córdoba's dirham, the Nabataean drachm and the Macedonian stater
- [ ] The ban liang: its value is in goods, not silver (section 8)
- [x] **Conversion through livestock** (agreed by the user, 2026-12-28; built as “in sheep”, “in cattle” and “in horses”, see m0-data-sources.md, “Livestock as a measure”): a method beside grain and the metals, from the prices in [their own table](2026-12-28-R-166-livestock-prices.csv). Section 32 sets out how it would work, and sections 33 to 37 test it. The United States' yearly values are in [a second table](2026-12-28-R-166-us-livestock-values.csv), and the Cape Colony's in [a third](2026-12-28-R-166-cape-livestock-prices.csv). It needs a change to spec §4.2, a decision in §9, a data file with a source and tier for each price, and tests. Each place keeps its own rates, as a horse was worth from 2 to 16 sheep.
- [ ] Then the rest of the table, which have no value yet. Official cotton cloth at Qocho (section 19) is the best attested of the later ones.

### 4. New notes: ask the user first

The user agreed to these on 2026-12-28. A note must go when its currency is drawn.

- [x] **Aksum, 1–269** (not needed: its brass is drawn)**:** "No coins of its own yet. A merchant’s guide of about the 1st century says brass was cut up to serve as money." Source: _Periplus of the Erythraean Sea_, § 6.
- [x] **Kazakh Khanate, 1700–1847** (not needed: its sheep are drawn)**:** "On the steppe, prices and fines were reckoned in sheep. Towns in the south used coins." Source: Levshin 1832, pp. 359, 367 and 376.
- [x] **Ethiopian Empire, 1272–1519,** and **the Xiongnu, 208 BCE – 153 CE:** wording in section 18.
- [x] **The Nogai Horde, 1450–1737** (reworded to what could be read)**:** wording in section 22, which replaces section 19's. For 1500–1634, only if the sheep of section 31 isn't built. The Uyghur Khaganate no longer needs a note: silk is proposed for it instead.
- [x] **First Bulgarian Empire, 682–899** (reworded likewise)**:** wording in section 20.
- [ ] **Kimek-Kipchaks, 750–1235** (done, without the traveller)**, and the Tibetan Empire, 623–786** (not done: the source would not open)**:** wording in section 30. The second replaces a live note, as does the Mongol one for the Northern Yuan.
- [ ] **Scythia:** no wording yet (sections 12 and 19).
- [ ] **The Mongol states before 1571:** wording in section 30, which can replace section 23's. The _bodo_ is proposed instead from 1571 (section 24) or, less surely, 1405 (section 31).

### 5. Before anything is drawn

- [x] Sensitivity review of the names and wording: done on 2026-12-28 (section 21), with six rows in [docs/sensitivities.md](../../sensitivities.md).
- [x] The six rows: **settled by the user on 2026-12-28, as proposed.**
- [x] **Change the live label** "Protectorate of the Western Regions" on the Tarim to "Tarim Basin (Western Regions)". It goes in `POLITY_NAMES` in `scripts/data/map-names.ts`, and the `h:` references change with it, as for Balhae.
- [ ] Trim the years: 29 of the table's rows run across or a year past years in which the map doesn't have the state (checked against Cliopatria on 2026-12-28). The widest gaps are the Tarim (82 years, 224–305), Kashmir (58, 1236–1293), Rum (45, 1260–1304) and the smaller taifas.
- [ ] Follow the settled wording in section 21 for whatever is drawn.
- [ ] Open the pages behind the [S] marks for whatever is drawn. Most were read as search extracts only.
- [ ] Record what was added in `docs/research/m0-data-sources.md`, and add tests for the new areas.

### 6. Still to research

- [ ] Section 16, with what could not be opened by a tool and has to be read by hand.

## 16. Open

1. Dated finds for spade and knife money by state. Kakinuma (section 9) gives periods, not years. Hartill, _Cast Chinese Coins_ (2005), and Thierry (1997) are the sources behind the web pages.
2. Wicks's book: read in extracts for pp. 28–65, 96–168 and 198–199 (the earlier note that the copy was cut off was wrong). Bengal and Arakan (pp. 66–110) followed in the fourth pass. Still unread: Lan Na, Funan and Champa (pp. 204–218, past the end of the open copy). Page numbers come from running headers, so check them.
3. By hand, as the American Numismatic Society's site blocks tools: its article on arrowhead money, and Wang Yü-ch'üan, [_Early Chinese Coinage_](http://numismatics.org/digitallibrary/ark:/53695/nnan92048), free to read there, on every spade and knife type.
4. de Maret, "Histoires de croisettes" (1995): sizes, weights and dates by type.
5. Wagoner, "Non-elite Coin Use … in Peninsular India, 1347–1687" ([Toyo Bunko](https://toyo-bunko.repo.nii.ac.jp/record/3638/files/TBRL16_12_Phillip%20B.%20WAGONER.pdf)): the download would not open. By its title and first page, it is the source for which coins ordinary people used in the Deccan.
6. The fineness of the Idrisid dirham, and the modern series for Córdoba (section 9). Jonson's Oxford thesis, already used for the Umayyad dinar, analyses North Africa and Spain.
7. Dali: which texts the Cambridge Element relies on, against Yang and Wicks.
8. The UNESCO _History of Civilizations of Central Asia_, vol. IV part 1, on the silver crisis. Vol. V [opens](https://en.unesco.org/silkroad/sites/default/files/knowledge-bank-article/vol_V%20silk%20road_monetary%20systems%20and%20prices.pdf); a sister address may work for vol. IV. Vol. V has nothing on the Kazakhs or the Dzungars.
9. The Cambridge Element _Shell Money_, section 4.2, for its evidence on Dali. The open page runs past what was read.
10. Searched, with no money of their own found: the Xianbei, the Kimek-Kipchaks and the Göktürks (only their trade with China). The Yenisei Kyrgyz are now in section 30. The Uyghur Khaganate, the Nogai, Astrakhan and the Kazakhs before 1700 are now in section 22. The Yuezhi are in section 25. The Crimean Khanate has a proposed akçe (section 7). Not yet looked at: the Qasim Khanate, and Sri Lanka's states after 1017.
11. Duan and Wang, "Were Textiles used as Money in Khotan", _Journal of the Royal Asiatic Society_ 23 (2013), and Wang, _Money on the Silk Road_ (2004): for Khotan and Kucha, and so for the Tarim protectorate.
12. Stein 1899 on Kashmir, by hand: whether the Hindu kings' copper coin was the 25-dinnara puntshu, as the sultans' was (section 12).
13. Jantakal and Kapadia 2019 on the Rashtrakutas' coins: metals, weights and finds.
14. Alodia: looked at in section 23, without a result. The Indo-Scythians before 57 BCE.
15. By hand, behind a bot check: the chapter on Aksum's imports (section 13), for finds of cut brass.
16. The price of a sheep at Orenburg or Troitsk before 1800, and which rouble the 1827 price is in: the _Journal of Manufactures and Trade_ 1828, no. 4, p. 150, and Rychkov's _Topography of Orenburg_ (1762), scanned at the [Presidential Library](https://www.prlib.ru/item/457672). Millward's paper of 1992 on the Qing silk and horse trade may price Kazakh sheep.
17. A value in silver for Qocho's official cloth (section 19): Moriyasu, "From Silk, Cotton and Copper Coin to Silver", in _Turfan Revisited_ (Berlin 2004), pp. 228–239. Not found open; Trombert 2013 sums it up, but is behind a paywall. Both have to be read by hand.
18. By hand, as the site refuses tools: the paper on BD09637, for what a _srang_ was worth in grain at Tibetan Dunhuang (section 17), and [The Sultanates of Medieval Ethiopia](https://shs.hal.science/halshs-02505420/document), for the iron needles (section 18).
19. Who used the old Roman denarii among the Goths, and as what (section 20).
20. Which khans of Astrakhan struck coins after 1468, and in what metal: later chapters of Zaitsev's book (section 22).
21. What cloth passed as money in the Liao capital, and how much of it to a coin: Wittfogel and Feng 1949, section VI (section 22).
22. Gold as money among the Funj, by hand: O'Fahey and Spaulding, _Kingdoms of the Sudan_ (1974), not looked at (section 23).
23. What Eastern Wu used after the big coins were withdrawn in 246 (section 23).
24. By hand: the table for valuing one kind of livestock in another in the _Khalkha Jirum_ (Zhamtsarano's translation, 1965; note 48 of the web edition points to it), and Serruys, _The Horse Fairs_ (1975), for oxen and sheep at the Ming markets (section 24).
25. By hand, as the site gave an error: the article on counting livestock in the [_Bulletin of the Kalmyk Institute_](https://kigiran.elpub.ru/jour/issue/viewFile/36/12#page=4), for the _bodo_ by period, the Kalmyks' of the 17th century among them (section 24).
26. States of middling size that struck coins and were never checked. Section 26 took nine and section 27 seven, section 28 fourteen, and section 29 seventeen. Next: the Pallavas, Sukhothai, Harsha's empire, Bithynia, the West Franks 923–989, the Polish duchies of 1139–1304, the Georgian kingdoms of 1468–1578, Moldavia and Wallachia between 1714 and 1774, the Lombards, the Wattasids, the Jalayirids, the Uqaylids, the early Pandyas, Castile and León before 1236, Mrauk U, the Qasimids, Palembang and the British colonies outside the thirteen (1706–1799).
27. Fineness of the Rum Seljuk dirham: a [study by PIXE](https://www.researchgate.net/publication/279770069) (_Mediterranean Archaeology and Archaeometry_ 13.2, pp. 181–187) has it, but would not open. Fineness of the Saadi and Yemeni dinars too (section 26).
28. The steppe and Tibet (section 30), to be read by page: Miller, _Xiongnu_ (2024), on silk as currency; the Cambridge chapter on money and bullion among the Avars; the rest of Dotson's chapter and _The Old Tibetan Annals_, for the date and metal of the fines in _srang_; Serruys, _The Tribute System_ (1967), for what the Ming paid per horse; and Maenchen-Helfen, _The World of the Huns_, against Guest.
29. Livestock prices (section 31), to be read by page: the fx361 article on the Kazakh trade, which gave an error, for the years of the Ili and Tarbagatai rates; the page of Trepavlov that sets a sheep at 4 kopecks, for its year; Ding 2018 for every Tang horse price; and Millward's paper of 1992 (point 16).
30. Livestock as a way to convert between two moneys, beside grain and the metals: **agreed by the user on 2026-12-28.** Sections 31 and 32 have the prices. Building it is in section 15, part 3.
31. For that: the years still missing from the United States' series (section 34); more of England between 1582 and 1867; Janssen, Farmer and Thorold Rogers by page; Farber on Babylonia; Morrisson and Cheynet's table 11 on Byzantium, on the printed page (section 36); d'Avenel on France, volume IV, pp. 75–130, on the printed page (section 39); the Cape's data (found in section 37); the Icelandic thesis by hand; and prices of sheep and cattle in Mughal India, the Mamluk lands, Italy and Japan, where little or nothing was found.

## 17. Twelfth pass (2026-12-28): the live notes checked, and gold in Tibet

Written after sections 15 and 16, whose numbers are kept because the backlog points to them.

### The notes on the map, checked against newer work

Section 13 asked for this, after the Rashtrakutas. The Indus, the Inca, the Haudenosaunee, the Funj and the Mongol states were not checked.

| Note | Still right? | Evidence |
| --- | --- | --- |
| **Vakatakas** | Yes | It says the coins are disputed. They are: a copper coin of 0.63 g from Paunar was published in 1990 ([ONS 126](https://www.orientalnumismaticsociety.org/archive/ONS_126.pdf) [S]), others followed, and a paper of 2007 doubts them all ([_Journal of Indian History and Culture_ 14](https://journalcpriir.com/wp-content/uploads/2019/06/2007-journal-14th-issue.pdf) [S]) |
| **Kush** | Yes | No coinage of its own was found. More than a hundred Roman coins, Augustus to Arcadius, come from one site in Lower Nubia ([Borders and Frontiers](https://www.researchgate.net/publication/398574971_Borders_and_Frontiers_of_Ptolemaic_and_Roman_Egypt_The_Case_of_Lower_Nubia) [S]), a border land |
| **Kamarupa** | **Leaves out coins** | Copper coins with one letter, _va_ or _ha_, and a blank back are given to the kings Vanamala and Harjara, of the 9th century. 33 from Dhulapadung, near Tezpur, can be studied ([Early Assam](https://www.scribd.com/document/825528439/Sources-of-Early-Assam) [S]). Ten sold in August 2026 weighed 3.69–15.66 g ([CoinArchives](https://www.coinarchives.com/w/results.php?results=100&search=assam) [P]). The kings are an inference from the letters |
| **Khmer Empire** | **No** | It says no coins have been found at Angkor's sites. [Hendrickson and others 2025](https://link.springer.com/article/10.1007/s41826-025-00108-z) [P] count 56 coins or pieces from Angkor, six of them of the Angkor period, and four Chinese coins of 621–1085 in houses at Preah Khan of Kompong Svay. They don't settle whether these were money. Lustig still has Angkor without money, though with a unit of account ([thesis](https://ses.library.usyd.edu.au/handle/2123/5356) [S]) |
| **Sibir** | **Leaves out coins** | Adamov 2015 finds a developed use of money there: eastern silver and copper and Russian kopeks, many found at Isker, the capital ([abstract](http://www.gramota.net/materials/3/2015/12-1/1.html) [P]). Another count for Isker is 3 silver and at least 17 copper ([pomnirod.ru](https://pomnirod.ru/materialy-k-statyam/administrativno-territorialnoe-delenie-rossijskoj-imperii/gubernii-rossii/tobolskaya-guberniya/%D0%BA%D0%BD%D0%B8%D0%B3%D0%B8-%D0%BE%D1%87%D0%B5%D1%80%D0%BA%D0%B8-%D1%81%D1%82%D0%B0%D1%82%D1%8C%D0%B8-%D0%BF%D1%83%D0%B1%D0%BB%D0%B8%D0%BA%D0%B0%D1%86%D0%B8%D0%B8.-%D0%BA%D0%BE%D0%BF%D0%B8%D1%8F5/tyumenskoe-i-sibirskoe-hanstva.html) [S]). Others think the coins may be Cossack loot ([Maslyuzhenko](https://zaimka.ru/maslyuzhenko-isker/) [S]) |
| **Tibetans, 850–1259** | **No, from about 1000** | Gold by weight: below |

_Proposed wording:_

- Kamarupa: "Land was valued in rice, and money was little used in Assam before the 15th century. A few copper coins are thought to be of two kings of the 9th."
- Khmer Empire: "Few coins have been found at Angkor’s sites, and it isn’t known that they were money there. Most was paid for in kind, and some large sums in silver or gold ingots."
- Sibir: "Eastern coins and Russian kopeks have been found at its capital. Its northern subjects paid their tribute in sable and other furs."
- Tibetans: unchanged, but ending at 999.

### Gold was Tibet's money by weight, 11th to 17th century

This gives the dates that section 7 lacked.

- **The units:** the _srang_, a tael of about 37.5 g; the _zho_, a tenth of it, so about 3.75 g (derived); and the _se ba_.
- **The source:** the _Blue Annals_, written in the 1470s, from older lives of teachers. One reader finds gold _srang_ paid for goods and services in it from the 11th century to the 15th ([tibetancoins.com](http://www.tibetancoins.com/Background.html) [S]; the page would not load).
- **Set prices in gold:** Rwa Lotsawa charged one _srang_ for one teaching and one _zho_ each for seven others ([ch. 4](https://www.wisdomlib.org/buddhism/book/blue-annals/d/doc424983.html) [P]). Another teacher asked ten _srang_ for a rite ([book 8](https://www.wisdomlib.org/buddhism/book/blue-annals/d/doc424987.html) [S]).
- **Goods too:** a man bought about a hundred sheep on their way to slaughter at one gold _zho_ each ([ch. 2](https://www.himalayanart.org/search/set.cfm?setID=2070) [S]). He had met Atiśa at Nyethang, so this is the mid-11th century (inference). It is a saint's life, so not a safe price.
- **Silver as well,** at times: one and a half silver _srang_ to a diviner, about 1200 ([book 15](https://www.wisdomlib.org/buddhism/book/blue-annals/d/doc425210.html) [S]; the date is an inference).
- **To 1650:** stamped gold pieces of 19–32 _se ba_, by region, were taken in tax (section 7).

_Proposal:_ gold by weight, `XAU`, dotted: `['h:Tibetans', 1000, 1259, true]` and `['h:Tibet', 1363, 1649, true]`. It needs no value and no new currency. Dotted, as grain and barter did most of the daily work. The years 1260–1362 are the Yuan's on the map.

- **What it rests on:** religious lives, so gifts and fees more than markets. A price or a land sale in gold from a document would settle it.

### Leads, not proposals

- **Tibetan Dunhuang, 786–848, counted in _srang_ of copper** (_dmar_). A monastery's register sets one _srang_ at 3.2–3.52 _khal_ of barley, and Takeuchi guesses it was worth about 1,000 copper cash ([BD09637](https://www.jstage.jst.go.jp/article/ilcaajaas/2025/109/2025_89/_pdf/-char/en) [S]; the site refuses tools, so read it by hand). Coins themselves had nearly gone, and payment was in grain or cloth ([Hansen](https://history.yale.edu/sites/default/files/files/VH%20BAI%20paper%2009.pdf) [S]). It is one oasis of a very large empire, so nothing was proposed here; **section 25 changes that.**
- **Kimek-Kipchaks,** the largest blank but for the Xiongnu: silver coins turn up on the Irtysh ([Kazinform](https://www.inform.kz/ru/uchenye-priveli-dokazatel-stva-o-suschestvovanii-kimakskoy-gosudarstvennosti-u-berega-irtysha-v-pavlodarskoy-oblasti_a3867502) [S]), but no source read says what they were used for.
- **Yenisei Kyrgyz:** Chinese coins there are counted in section 18, and proposed in section 30.

## 18. Thirteenth pass (2026-12-28): the Dzungars, Takrur, the Tarim and Ethiopia

### The Dzungars had money in their southern towns

Section 6 has the Dzungars under Mongolia, with no currency of their own. That is right for the steppe, not for the Tarim towns they ruled.

- **The coin:** a thick red copper piece without a hole, the _pul_, struck at Yarkand in the names of Tsewang Rabtan and Galdan Tseren. Two in catalogues weigh 7.37 and 6.98 g ([Numista](https://en.numista.com/catalogue/dzungar_khanate-1.html) [S]), one at auction 8.35 g ([CNG](https://auctions.cngcoins.com/lots/view/4-C0RDQV/khans-of-dzungar-galdan-tseren-galdan-cheren-1727-1745-cu-pul-17mm-835-g-12h-yarkand-mint-undated-issue-vf) [S]). The rule was 2 _qian_, about 7.5 g (derived).
- **Its value:** 50 _pul_ made a _tenge_, and a _tenge_ was worth a tael of silver. A Qing encyclopedia says so of the old coins of Yarkand, Kashgar and Khotan ([quoted at Sohu](https://www.sohu.com/a/591262051_121124789) [S]), and General Zhaohui reported the same rate to the throne in 1759 ([Xinjiang library](https://librarydata.cn/metainfo?metaID=320020020210000074) [S]). A Qing history journal repeats it from a Manchu dictionary ([_Qing History_ 2021, no. 1](http://iqh.ruc.edu.cn/old/docs/2021-10/c03afce874d64622a6f57b24cc27fa7d.pdf) [S]; the page would not load).
- **In silver:** about 37.3 g to the _tenge_, so 0.75 g to the _pul_ (derived).
- **Weak point:** the rate is from the year of the Qing conquest, and it soon fell: 70 to the tael in 1760, 100 in 1761 ([Shaanxi library](https://www.sxlib.org.cn/dfzy/sczl/wwgjp/qt_5799/201808/t20180806_929563.html) [S]), for the new coins. Nothing was read for earlier years.

_Proposal:_ carry the Yarkand _pul_ of section 9 on: it is the same coin under new rulers, struck at the same mint. `['h:Dzungar Khanate', 1700, 1756, true]`, valued in silver at 1759, 50 to the tael, tier D. For the khanate before, Schuster's 20–32 to a silver _tanga_ is all there is. Dotted, as the coin was the southern towns', and the map has no border for them. Sources differ on the first year: 1697 (Numista) or after Yarkand was taken in 1700.

- **Names:** the land is in today's Xinjiang, so the name and place need the cultural-sensitivity review before it is built.

### Takrur: cloth, copper rings, salt and sorghum

- Al-Bakri, 1068, on Silla, a town on the Senegal: its people used sorghum, salt, copper rings and lengths of fine cotton called _shakkiyyat_ for money ([Oxford Research Encyclopedia](https://res.cloudinary.com/g9axjoes/image/upload/v1790797019/ORE_Benjamin_Textiles_article.pdf) [S]).
- **Which state:** he makes Silla a kingdom of its own. Modern scholars see a city-state that depended on its neighbours, and Takrur later eclipsed it ([Silla](<https://en.wikipedia.org/wiki/Silla_(Senegal_River_Valley)>) [S]). A coin dealer's page puts it "in Takrur". The map has no Silla.
- **It corrects section 3 a little:** I had said that cloth and copper as money were attested only later, for Mali. They are attested in 1068, but not for Ghana itself.

_Proposal:_ a new currency, cotton cloth (_shakkiyya_), `['h:Takrur', 1040, 1138, true]`. No size or price was read, so no value. Kanem's cloth (section 10) is a different cloth, three centuries later and far to the east.

### The Tarim: the _muli_ of Kroraina

Kroraina (Shanshan) lay on the south-east side of the Taklamakan desert, from Niya to Loulan near Lop Nur, in today's Xinjiang.

- **A true unit of account.** Documents of the 3rd and 4th centuries from Niya price things in _muli_: a camel at 42, a girl at 45, land at 10, a three-year-old horse at 30 ([Burrow's translations](https://depts.washington.edu/silkroad/texts/niyadocts.html) [S]), a rug at 10 (no. 222).
- **Its worth in grain:** one _muli_ was one _milima_ of grain, that is 20 _khi_ (Burrow, 1940, writes "corn" in the old British sense; it is not maize). Burrow works this out from the sums in no. 210 ([IDP](https://idp.bl.uk/references/Burrow_1940/?page=7) [P]).
- **Beside it:** bolts of silk (41 paid for a woman, no. 3), and 8,000 _maṣa_ for a camel at Khotan, perhaps about 320, which were probably Chinese copper coins ([Høisæter 2023](https://www.cambridge.org/core/journals/journal-of-global-history/article/islands-in-a-sea-of-sand-the-role-of-tarim-basin-polities-in-global-trade-during-late-antiquity/CE661739139C242B9E18D432AC519236) [P]).

_Proposal, low:_ a new currency, the _muli_, `['h:Protectorate of the Western Regions', 306, 350, true]`. It is one kingdom of several in a wide area, the map leaves the state out for 224–305, and a value needs the price of grain. The stronger case may be Chinese coin (`X-CNW`) across the Tarim from 117: see Wang 2004 (section 16, no. 11).

### Ethiopia, 1272–1519, and Ifat

- **Ethiopia was mostly barter.** Al-Umari, in the 1340s: most people traded sheep, cows and grain for goods ([National Museum guide](https://www.soleb.com/pdf/addis-ababa/addis-ababa-english.pdf), p. 56 [P]). This is the time before the salt bars of `X-ETS`, 1520.
- **Iron needles as money.** In four Muslim lands on the border, Dawaro, Arababni, Sharkha and Hadya, people paid in _hakuna_, iron pieces like long needles (the same). A good cow was 5,000 and a good sheep 3,000 (the same guide [S]). Some of the 14th century may have been dug up at Nora ([The Sultanates of Medieval Ethiopia](https://shs.hal.science/halshs-02505420/document) [S]; the site stopped the tool, so read it by hand). None of the four is on the map by name.
- **Ifat used gold and silver coin** (al-Umari). The sultanates struck none and used Egyptian silver dirhams (the same chapter [S]). A Yemeni manual of the late 13th century also has merchants there with Egyptian dirhams and iron needles (guide, p. 56).

_Proposal:_ the Mamluk dinar, `['h:Ifat Sultanate', 1285, 1414, true]`. The gold being Egyptian is an inference from the silver. The Egyptian dirham would fit better, but isn't in the app.

_Note, for `h:Ethiopian Empire`, 1272–1519:_ "Most trade was by barter, in sheep, cattle and grain. In some Muslim lands on its border, iron needles served as money."

### The Xiongnu: a note is now possible

Chinese _wuzhu_ coins turn up in Xiongnu graves in Tuva sewn on belts, with cowries, bells and pendants ([_The Silk Road_ 16](https://edspace.american.edu/silkroadjournal/v16_2018_kulinovskaya_leus/) [S]). So they had the coins, and wore them. It is the largest blank on the map.

_Note, for `h:Xiongnu`, 208 BCE – 153 CE:_ "No money of its own is known. Chinese coins are found in graves, worn on belts as ornaments."

### Yenisei Kyrgyz: the coins are real, their use isn't known

Counts by Kiselev and Lubo-Lesnichenko: 64 Chinese coins from before 840 in the Minusinsk Basin, and 237 from after ([1978 volume](http://kronk.spb.ru/library/1978-m-ppko-06.htm), pp. 139–140 [S]; the page would not load). The author takes them as a sign of contact with China, not as money. Hold.

### Looked at and left

- **Khazaria before 800:** gold solidi and silver drachms are found there ([Mukhamadiev](http://s155239215.onlinehome.us/turkic/btn_Coins/Mukhamadiev/MukhamadievKhazarCoinsEn.htm) [S]), but as with the Avars, finds don't show that they were spent.

## 19. Fourteenth pass (2026-12-28): Qocho's cotton, the Tarim's coins, the Karakhanids

### Qocho: official cotton cloth was money (new currency)

The strongest find of this pass. The map has silk there to 1000 and nothing for 1001–1138.

- **Two kinds of cotton cloth passed as money** among the Uyghurs of Turfan: _böz_, plain cotton, and _kuanpu_, "official cloth", from the Chinese _guanbu_.
- **Prices in it:** a jar (_küp_) of new wine at 390 _kuanpu_, and two jars of another wine at 320. A Manichaean decree sets aside 4,124 _kuanpu_ for tax. These are of the West Uyghur kingdom, 9th–12th century ([Vér 2021](https://real.mtak.hu/153338/1/1588-2667-article-p109.pdf), pp. 114–115, 129 [P]). A vineyard at 100 _böz_ is of the Mongol period (pp. 115–116).
- **Taxes were paid in it** ([Matsui 2005](https://www.scribd.com/document/148686846/Matsui-2005-TransactionsICES-50-67) [S]).
- **No rate to silver was found.** Vér gives none, and says that comparing prices needs all the sources (p. 115).

_Proposal:_ a new currency, official cotton cloth, `['h:Qocho Kingdom', 1001, 1138, true]`, with no value yet. It should overlap the silk before 1000 too, but the documents are seldom dated closely. Moriyasu's work on the _quanpu_ is the place to look for a value.

### The Tarim, 117–601: Chinese coins (reuse `X-CNW`)

- Chinese copper coins went far beyond China and reached kingdoms such as Khotan. Hoards and moulds found at Kucha and Khotan show that both cast coins of their own ([International Dunhuang Programme](https://idp.bl.uk/discover/learning/the-eastern-silk-roads/articles/economy-and-trade-forms-of-payment/) [S]; the page would not load).
- Kucha's coins copied the Chinese _wu zhu_, and were probably first made to keep a Chinese-style coinage going after the Han left ([Wang 2004](https://www.academia.edu/4808803/Money_on_the_Silk_Road), abstract [P]). Khotan's own, with Chinese and Kharosthi writing, are of the 1st and early 2nd centuries, so mostly before the map has the state.
- **Coin was one money of three:** from the fall of the Han to the Tang, people along the road used grain, cloth and coin side by side, now one and now another in front ([Trombert 2013](https://cambridge.org/core/journals/journal-of-the-royal-asiatic-society/article/demise-of-silk-on-the-silk-road-textiles-as-money-at-dunhuang-from-the-late-eighth-century-to-the-thirteenth-century/2E0346B41D33084EC677CB0127E20EC8) [S]).

_Proposal:_ `['h:Protectorate of the Western Regions', 117, 601, true]`, dotted for that reason. It is a better use of the area than the _muli_ of section 18, which can wait: that was one kingdom, for a few decades.

### Eastern Karakhanids, 1046–1138: copper dirhams (new currency)

- The Artux hoard, near Kashgar, had 18,000 of their coins ([Biran, _Cahiers d'Asie centrale_](https://journals.openedition.org/asiecentrale/619?lang=en) [S]). So coin was plentiful.
- By then the dirham was silver in name only. Four of 1044–1080 weigh 4.96–6.45 g: one is billon and three are copper ([Numista](https://en.numista.com/catalogue/eastern_qarakhanid_khaganate-1.html) [S]). Kashgar's early dirhams were good silver and their copper grew ([UNESCO](https://www.scribd.com/document/764549773/silk-road-coinage-and-the-monetary-system) [S]).

_Proposal:_ a new currency, the Karakhanid copper dirham, `['h:Eastern Kara-Khanids', 1046, 1138, true]`. **Don't carry `X-XAH` on:** its silver value would be far too high. No value for the copper coin was found.

### Smaller findings

- **Chalukyas of Badami, 546–756:** gold coins are attributed to them, and a record at Pattadakal names a gold coin, the _gadyana_ ([overview](https://www.indianetzone.com/the_chalukyas_badami) [S]). The sources read are study notes, so the row in the table is **low**. It would extend the Deccan _gadyana_ of section 6.
- **Uyghur Khaganate, 750–849** (**replaced by section 22**): the Tang bought its horses at a set 40 bolts of silk each, up from 25 ([summary](https://cartographer.substack.com/p/the-collapse-of-the-uyghur-khaganate) [S]). That is a price between two states. What people paid each other in at home isn't known. _Possible note:_ "Its horses were sold to Tang China at a set price in silk, 40 bolts each. What people paid with at home isn’t known."
- **Nogai Horde, 1450–1580** (**replaced by section 22**): barter prevailed even at Saraichik, its one town, though coins are found there ([Wikipedia](https://en.wikipedia.org/wiki/Saray-J%C3%BCk) [S]). It sold horses and sheep to Moscow by the tens of thousands. _Possible note:_ "Most trade was by barter, in horses and sheep."
- **Scythia:** they took coin in trade with the Greeks but didn't use it among themselves ([Wikipedia](https://en.m.wikipedia.org/wiki/Scythian_descent_claims) [S]). It agrees with section 12: no currency, and a note is possible.
- **The Liao before 983:** in the Khitan capital's market people traded with cloth ([Lu](https://www.atlantis-press.com/article/25861150.pdf) [S]). Cloth is a candidate, but the paper gives no date in what was read.

### Names in Xinjiang

Kashgar, Khotan, Kucha, Turfan and Yarkand are all in today's Xinjiang, and the history of the Uyghurs and of Chinese rule there is contested. The review is in section 21.

## 20. Fifteenth pass (2026-12-28): known coins for middle-sized gaps, and Darfur's cloth

### Coins the app has already

| State | Evidence | Proposal |
| --- | --- | --- |
| **Saffarids** | Silver dirhams from the Panjshir mines: 3.07 and 3.11 g under Yaʿqub, 874–875 ([Baldwin's](https://www.numisbids.com/n.php?cid=21369&p=sale&sid=795) [S]); others of 2.66–3.82 g ([Numista](https://en.numista.com/catalogue/saffarid_dynasty_section-1.html) [S]) | `X-XAH`, 860–899, solid |
| **Kushano-Sasanians** | Gold dinars struck at Balkh on the later Kushans' model, in shape, weight and falling purity ([_Iranica_](https://www.iranicaonline.org/articles/kushanshahs-02-coinage/) [S]) | `X-INK`, 260–357, dotted: the purity need not have fallen at the same pace |
| **Aq Qoyunlu** | Silver tankas of 4.91–5.10 g under Uzun Hasan and Yaʿqub ([Album 16](https://numisbids.com/n.php?cid=13718&p=sale&pg=0&sid=472&so=2) [S]), and 2/5 pieces of about 2 g by the 1490s ([Numista](https://en.numista.com/catalogue/aq_qoyunlu-1.html) [S]). `X-XTT` is 4.78 g by then | `X-XTT`, 1453–1497, dotted. Not before: a "tanka" of 1436 weighs 1.63 g |
| **Qara Qoyunlu** | A double tanka of 10.09 g, 1467–1468 ([Album 51](https://www.coinarchives.com/w/results.php?results=100&search=tabriz) [S]) | `X-XTT`, 1440–1467, dotted. One coin, so look for more |
| **White Horde** | Silver from Sighnaq in the khans' own names: 1.61 g in 1367–8 and 1.29 g in 1373–4 ([auction 53](https://rarecoins.ru/aukciony/internet-aukcion-n53/dopetrovskaya_rys.html) [S]). `X-XGH` is about 1.4 g | `X-XGH`, 1367–1377, dotted: a mint on the Syr Darya, in a state of herders |
| **Himyar after its own coins** | Yemen used mostly foreign coins, Roman and Aksumite ([Bates](https://www.academia.edu/84439376/The_Coinage_of_Yemen_under_the_Caliphs) [S]). One hoard there held 538 gold coins of a single Aksumite king of the 5th century ([Ebana](https://en.wikipedia.org/wiki/Ebana) [S]) | `X-ETA`, 400–533, dotted. The app gives it Yemen already |
| **Seljuks after Sanjar** | Dinars went on under Tughril III, 3.28 g ([Numista](https://en.numista.com/catalogue/seljuq_dynasty_section-1.html) [S]). In the east they were by then very pale gold, some nearly all silver ([CoinArchives](https://www.coinarchives.com/w/results.php?search=GREAT+SELJUQ&s=0) [S]) | `X-XAD`, 1158–1194, dotted, **low**: the value would be far too high in Khurasan |

### Scandinavia, about 500–550: gold by weight

The Migration Period is the north's age of gold. Two finds of gold "payment rings" in south-west Norway are sets of weights, made to the _eyrir_, which was the Roman ounce of 27.29 g ([_Antiquaries Journal_](https://www.cambridge.org/core/journals/antiquaries-journal/article/abs/two-aurar-of-gold-contributions-to-the-weight-history-of-the-migration-period/359D2D4F4797E5E8C293E5675FC1DB72) [S]). Gold coin stopped coming in the mid-6th century ([Kilger](https://www.diva-portal.org/smash/get/diva2:550772/FULLTEXT01.pdf) [S]).

- **Limit:** it paid compensation and bride-price more than trade ([_Medieval Archaeology_ 61](https://www.tandfonline.com/doi/full/10.1080/00766097.2017.1374096) [S]).

_Proposal:_ `XAU`, `['h:Scandinavian minor kingdoms', 500, 550, true]`. Silver by weight is drawn there from 960.

### Darfur: cotton cloth, with tin rings for small change (new currency)

m0 lists it among money the catalogue lacks. There is now enough for a proposal.

- **Cloth:** strips of cotton (_toukkiyéh_, _takiya_) were the money of the Fur sultanate ([Darfur in the Age of Stone Architecture](https://dokumen.pub/darfur-sudan-in-the-age-of-stone-architecture-c-ad-1000-1750-problems-in-historical-reconstruction-9781841712857-9781407323879.html) [S]).
- **Tin rings** (_tarneih_) bought daily needs at El Fasher ([al-Tunisi](https://dokumen.pub/in-darfur-an-account-of-the-sultanate-and-its-people-9781479804450.html), there 1803–11; Browne, there 1793–96, on their size [S]).
- **Value:** four _toukkiyéh_ to the Spanish dollar, from al-Tunisi, already quoted in m0 for `X-XSD`. So a quarter of a dollar, about 6 g of silver (derived).

_Proposal:_ `['h:Sultanate of Darfur', 1793, 1876, true]`, valued at 1803–1811, tier D. The years before Browne have no witness.

### First Bulgarian Empire, 682–899: a note is possible

- It struck no coins of its own, and Byzantine ones are few there before the mid-10th century ([Browning](https://macedonia.kroraina.com/en/rbbb/rbbb_1_6.htm) [S]). Coins of the 8th and early 9th centuries came mostly through war ([congress paper](https://www.academia.edu/854239/_Byzantine_coin_circulation_in_early_medieval_Bulgaria_mid_8th_early_9th_c_PROCEEDINGS_OF_THE_22ND_INTERNATIONAL_CONGRESS_OF_BYZANTINE_STUDIES_SOFIA_22_27_AUGUST_2011_30_31) [S]).
- **Newer work goes further:** exchange was a mix of coin and kind, and how much of each is argued over ([review, 2024](https://www.uni-muenster.de/Ejournals/index.php/byzrev/article/download/5887/5999/15690) [S]). So don't write "no money".

_Possible note:_ "It struck no coins of its own. Byzantine coins are found, but few before the 10th century."

### Looked at and left

- **The Goths, 207–382:** they used Roman denarii, mostly old ones of the 1st and 2nd centuries, and made thousands of copies ([_Cherniakhiv Culture Perspective_](https://www.researchgate.net/publication/387139088_Roman_Coins_in_the_Northern_Black_Sea_Littoral_Region_the_Cherniakhiv_Culture_Perspective) [S]). `X-XRD` can't stand for them: it follows Rome's own coin, which was nearly worthless by then.
- **Cholas:** still two readings of the _kasu_, half a _kalanju_ of gold or a copper coin. Section 5 stands.

## 21. Sensitivity review (2026-12-28)

Asked for by the user. Done by the brief of the project's cultural-sensitivity reviewer, in this session and not by that agent. The rows and evidence are in [docs/sensitivities.md](../../sensitivities.md). **The user accepted the six proposed wordings on 2026-12-28.** The label is not changed on the map yet.

| Subject | Severity | Finding | Proposed |
| --- | --- | --- | --- |
| **"Protectorate of the Western Regions", 117–601** | Medium, **live now** | The label says that the Tarim was a Chinese protectorate for five centuries. The office lapsed for long spells and had ended by 439. It is China's own reading of the period, and an error of fact for the 6th century | "Tarim Basin (Western Regions)" |
| **Money in today's Xinjiang** | High if worded badly | "Xinjiang" and "East Turkestan" are each refused by one side | States and towns of the time, and "Tarim Basin". "Xinjiang" only to say where a place is today. Name the pul after its mint, Yarkand, not "Altishahr" |
| **Chinese coins in the Tarim** | Medium | A reader could take the coins as proof of rule, as China's white paper does with the Karakhanids' | "Chinese coins were used beside grain and cloth." Say nothing of rule |
| **The end of the Dzungars' coin, 1756** | Medium | "Withdrawn after the conquest" hides who acted and that most of the people died | "It ended with the Qing conquest of 1755–59, in which most of the Dzungars were killed or died of smallpox." |
| **Gold in Tibet, 1363–1649** | Low | China claims jurisdiction for these years, and the exiled administration denies it | Dotted, no word on status, as was settled for Tibet's later money |
| **Moscow's rouble in Kazan, 1440–1551** | Low | It could read as Russian rule before 1552 | Dotted, with a line that coins crossed the border |
| **Kazakh sheep** | Low | The sources say "Kirghiz"; the law's blood-prices rate a woman at half a man | "Kazakh"; prices of goods only |
| **Prices of people** (sections 9, 18) | Medium | The Niya and Turfan prices include a girl and slaves | Use camels, horses, land and rugs as the examples in the app |

**Checked, nothing to change:**

- **Qocho and the Karakhanids** as state names: both are the usual ones in English. The Chinese name for Qocho is Gaochang, which search should find.
- **Uyghur Khaganate:** the usual name. Don't say that it is, or isn't, the origin of today's Uyghurs: that is argued over too.
- **Aksum, Takrur, Ifat, Darfur, the Khmer Empire, Kamarupa, the Rashtrakutas, Qoyunlu:** no dispute found over these names or their money in what was read. They were not searched one by one.
- **Words to avoid** in notes on goods used as money: "primitive", "backward", "moneyless" as a judgement. Several of the sources use them.

**Limits:** the positions of the Mongolian, Kalmyk and Tatar public bodies were not looked for, and no law was checked for these rows.

## 22. Sixteenth pass (2026-12-28): better sources for two weak notes

### Uyghur Khaganate, 758–839: silk (reuse `X-XSK`)

**This corrects section 19,** which said that what people paid with at home isn't known.

- **Silk was money inside the khaganate too:** "Both the silk and horses became a kind of currency within Uighur society" ([Mackerras 2000](https://dergipark.org.tr/en/download/article-file/3797515), p. 104 of the reprint [P]). Either could be traded for other goods.
- **Dates:** the yearly trade began after the Qianyuan period (758–760), and the state fell in 840 (pp. 94, 102). The price was 40 pieces a horse, by the _Old History of the Tang_ (p. 102).
- **Coin:** Uyghur lenders in Chang'an reckoned debts in strings of cash (p. 104). That was in China, so it is no reason to draw Chinese coins on the steppe.

_Proposal:_ `['h:Uyghur Khaganate', 758, 839, true]`, medium. Dotted, as horses did the same work and one author says so. The app's silk has values for 773–838, but they are prices in China.

### Nogai Horde: a better note, still no currency

- **Livestock was the usual measure.** Trepavlov finds that money was well known there, but that sums were more often put in livestock. One sheep was reckoned at a little over 4 kopecks ([_Istoriya Nogaiskoi Ordy_](https://coollib.cc/b/568918-vadim-vintserovich-trepavlov-istoriya-nogayskoy-ordyi/read) [S]).
- **Coin was scarce,** most of all among ordinary people, and taxes were taken wholly in kind ([the same book](https://fb2.top/istoriya-nogayskoy-ordy-662897/read/part-5) [S]). Nearly all the travellers said there was no money at all.
- **"Barter" is too strong.** An English merchant of 1557 wrote that they used no money. Trepavlov takes him to mean only that they wanted goods for their goods, and in 1557–58 their ruler asked Moscow for money as well as wares ([Trepavlov 2000](https://www.reenactor.ru/ARH/PDF/Trepavlov.pdf) [P]).
- **Horses:** at least 1.5–2 roubles each in the first half of the 16th century (the same [P]).

_Possible note:_ "Money was scarce here. Sums were more often reckoned in livestock." It replaces section 19's. The rouble (`X-RUM`) isn't proposed: what was read is about trade with Moscow. The year of the 4-kopeck sheep has to be read in the book.

### Kazakh Khanate, 1600–1699: Bukharan silver in the towns (reuse `X-XSH`)

- Burnasheva, the main authority, has the silver tangas of Bukhara's Janid khans in circulation in the southern towns in the last quarter of the 17th century ([thesis at Kazneb](https://kazneb.kz/FileStore/dataFiles/2c/83/1562280/content/full.pdf) [S]).
- Hoards of them are known from Otrar and Turkestan. Coins of Imamquli Khan are in almost all the Janid hoards ([Kazakhstanskaya Pravda 2024](https://kazpravda.kz/n/malenkie-kusochki-medi-i-serebra-hranyat-tayny/) [P]). He reigned 1611–1642 (from general knowledge: check).
- **Copper was the everyday money.** Over 2,000 copper coins have been found at Otrar (the same [P]), and Turkestan's own mint struck mostly copper ([Kazakhstanskaya Pravda](https://kazpravda.kz/n/monety-rasskazhut/) [S]). Silver was dear and kept for large purchases ([exk.kz](https://exk.kz/news/468/uchienyi-moniety-s-kultobie-prolivaiut-sviet-na-spietsifiku-torghovli-v-kazakhskoi-stiepi) [S]).

_Proposal:_ `['h:Kazakh Khanate', 1600, 1699, true]`, medium. Dotted, for the towns only. The start is an inference, from the Janids' coming to power in 1599. The towns' own copper would be a new currency, and no rate to silver was found. Before 1600: Turkestan's copper of the 16th century is known, but which years the khans held the town was not looked for.

### Found, but not ready to draw

- **Mali, 1337–1351:** al-Umari, writing in 1337–38, says all business inside Mali was done in cowries, which merchants brought in at a good profit (quoted at [Historum](https://historum.com/t/how-did-cowrie-shell-currency-work-in-african-kingdoms.192545/) [S]; read it in Levtzion and Hopkins's _Corpus_). The app starts `X-MLC` in 1352, with Ibn Battuta. An earlier start means changing the currency's first year, and there is no value before 1352.
- **Astrakhan Khanate, 1468–1555:** its town had the only mint in the region in the mid to late 15th century, and tamga coins of Sayyid-Ibrahim are dated after 1481. But money had largely stopped circulating on the lower Volga by the second quarter of the century, and most of the mint's coins went to the middle Volga ([Zaitsev, ch. 1](https://history.wikireading.ru/hAB7DTHnk1) [P]). The Golden Horde's `X-XGH` ends in 1410 in the app, so it can't be drawn here as it stands.
- **The Liao, 911–982:** the date missing in section 19 is found. Hu Qiao saw cloth used instead of coin in the Supreme Capital's markets between 947 and 949 ([Wittfogel and Feng 1949](http://www.charm.ru/coins/china/liao-history.shtml), p. 181 [S]). The kind of cloth isn't given in what was read, so don't use `X-XSK`, which is silk.
- **Qocho's official cloth:** a damaged contract sells about 7 _şığ_ of land for some 3,250 _kuanpu_ ([Aizizi 2022](https://cdn.istanbul.edu.tr/file/JTA6CLJ8T5/223D0D9C82A447ACA6E10E128B955F7D), pp. 34–35 [P]). It confirms the cloth as money, but gives no rate to silver.
- **The Göktürks:** only their sale of horses to China for silk was found. That is trade between states, so nothing is proposed.

**Would not open:** charm.ru (it redirects in a loop) and Trombert's article (paywall).

## 23. Seventeenth pass (2026-12-28): the largest gaps again

Ranked by area times years from 500 BCE to 1799, 29.2% of the map's states still have neither a currency nor a proposed one after section 22 (derived; some have a note). The steppe and Tibet lead. These were the gaps where a coin seemed likeliest.

### Chagatai Khanate, 1294–1317: Masud Beg's dirham (new currency, with a value)

- **A reform in 670 AH (1271–72):** the governor Masud Beg banned the old silvered copper dirhams, ended gold dinars and had good silver struck in many cities ([UNESCO, _History of Civilizations of Central Asia_ IV](https://www.scribd.com/document/695827084/History-of-Civilization-of-Central-Asia-Vol-IV) [S]).
- **One standard for all the mints:** 2.1 g, about 80% silver (the same [S]). That is about 1.7 g of silver (derived: 2.1 × 0.80 = 1.68). Single coins of the time weigh 1.93 g and 2.21 g ([Numista](https://en.numista.com/catalogue/mongol-empire-1.html) [S]).
- **Where:** first Otrar, Talas and Khujand, and from 1281–82 Transoxania, Ferghana, Almaliq and Kashgar ([_Chronica_, Szeged](https://acta.bibl.u-szeged.hu/37430/1/chronica_007_008.pdf) [S]).
- **The end:** Kebek's new silver, already in the app as `X-XKB` from 1318.

_Proposal:_ a new currency, Masud Beg's dirham, `['h:Chagatai Khanate', 1294, 1317, true]`, tier D, high. Dotted like `X-XKB`, as most of the land was steppe. The map has the khanate only from 1294; the coin itself starts in 1271. This is the volume that point 8 of section 16 was looking for, but read as extracts only: the copies would not open.

### Eastern Wu, 222–235: Chinese coins (reuse `X-CNW`)

- Tax registers from Changsha of 235–236 put a tenant's dues at 1.2 _hu_ of rice, 2 _chi_ of cloth and 70 coins a _mu_ ([Orient Ink](https://orientink.substack.com/p/how-harsh-was-life-for-ordinary-people) [S]; [Chen and others 2024](https://pdf.hanspub.org/ojhs2024124_63020548.pdf) also lists rice, coin and cloth [S]). So coin was in use before Wu cast its own in 236.

_Proposal:_ `['h:Eastern Wu', 222, 235, true]`, medium: one row, 222–246, with what the app has. The start is an inference, from the Han coins still about. The years after 246 stay blank.

### Funj Sultanate, 1507–1698: gold by weight (reuse `XAU`)

- The king held the gold supply, and gold was the state's main currency ([Wikipedia](https://en.wikipedia.org/wiki/Funj_Sultanate), from Lapidus, no page [P]). Coins were rare in the markets until the 18th century (the same).
- Set amounts of gold, grain, iron, cloth and salt had known values, mostly in local trade (the same, with no clear source). Ruffini also has grain, iron and salt as local currencies ([_Medieval Nubia_](https://www.scribd.com/document/755148503/Medieval-Nubia-A-Social-and-Economic-History-Giovanni-R-Ruffini-1-2012-Oxford-University-Press-97) [S]).

_Proposal:_ `['h:Funj Sultanate', 1507, 1698, true]`, **low** until a historian of Sinnar is read. It meets the Spanish dollar the app has from 1699. This changes section 7's reading, "no coins, or none for general use", only by adding the gold.

### Mongol states before the Qing: a possible note

Northern Yuan, Tümed, Khalkha and Four Oirats, 1375–1699.

- The Mongol-Oirat code of 1640 sets its fines in livestock, often by nines ([translation](https://orca.cardiff.ac.uk/id/eprint/118203/1/Taupier.pdf) [S]).
- Chinese silver by weight served as money only from the later 17th century, under the Qing. When it was short, brick tea, sheep and silk took its place ([_Religions_ 8 (2017)](https://www.mdpi.com/2077-1444/8/11/240) [S]).

_Possible note:_ "It struck no coins. Fines were set in livestock, often by nines." A fine is not a price, so this alone is no ground for a currency. **Section 24 has since found prices.** The code covers the Khalkha and Oirats of 1640, not the Northern Yuan of 1375.

### Looked at and left

- **Khazaria, 630–799 and 966–979:** nothing new. Its own dirhams, with "Land of the Khazars" or "Moses" on them, are of 837/8 only ([Green](https://www.caitlingreen.org/2015/03/some-imitation-islamic-coins.html) [S]), inside the years the app already dots.
- **Alodia:** nothing on what its people paid with. A 10th-century envoy says that beyond the second cataract dinars and dirhams were of no use, but that is in Makuria ([Ruffini](https://www.scribd.com/document/755148503/Medieval-Nubia-A-Social-and-Economic-History-Giovanni-R-Ruffini-1-2012-Oxford-University-Press-97) [S]). A glass weight was found at Soba ([Open Book Publishers](https://books.openbookpublishers.com/10.11647/obp.0391.06.pdf) [S]). Both too thin for a currency or a note.
- **Türgesh:** the proposal of section 6 stands (716–749). Before 716 no coin of theirs was found.
- **Chagatai Khanate after 1370:** not looked into. In those years the map's state is the eastern half.

## 24. Eighteenth pass (2026-12-28): what livestock was worth among the Mongols

Asked for by the user. **There was a standard unit, and it can be given a value in silver.**

### Animal against animal: the _bodo_

The _bodo_ is one head of large livestock, used to add up herds of mixed animals. A Russian ethnologist calls it an economic and financial term, a universal equivalent, whose size changed over the centuries ([abstract](https://iea-ras.academia.edu/Departments/Center_of_Asia_and_Pacific_Researches/Documents) [S]).

| Source | 1 _bodo_ is | Camel |
| --- | --- | --- |
| Notes to the _Khalkha Jirum_, the Khalkha laws from 1709 ([vostlit](https://www.vostlit.info/Texts/Dokumenty/Mongol/Chalcha_Girum/primtext1.phtml), note 25 [P]) | 1 horse, 1 cow or 5 sheep | 2 |
| Notes to the Mongol-Oirat code of 1640 ([vostlit](https://www.vostlit.info/Texts/Dokumenty/Mongol/Ojrat_ulozenie_1640/primtext.phtml), note 72 [S]) | the same | 2 |
| Murzaev 1952 ([quoted here](https://imtw.ru/topic/24625-imperiya-chingis-hana/) [S]) | 1 horse, 1 cow, 7 sheep or 14 goats | 2 |
| [Great Russian Encyclopedia](https://bigenc.ru/c/bod-104a08) [S] | 1 horse, 1 cow, 5–7 sheep or 7–10 goats | 1.5–2 |
| 20th-century Mongolia ([FAO](https://www.fao.org/4/y8344e/y8344e0e.htm) [S]) | 1 horse, 1 cow, 7 sheep or 10 goats | 1.5 |

- **The older figure is 5 sheep, the modern one 7.** Use 5 before 1800.
- **A caution:** the 5 is the modern editors' explanation, not a line of the laws. The _Jirum_ has a table of its own for swapping one kind for another (note 48), which the page leaves out.
- **Fines:** a "nine" was usually 4 _bodo_ and 5 sheep, and a "five" 2 _bodo_ and 3 sheep (notes 24 and 27). So a nine was worth 5 _bodo_ (derived: 4 + 5/5).

### A horse in silver

A tael is taken as 37.3 g, as in section 14. Averages and grams are derived.

| Year | Where | Silver a horse | Source |
| --- | --- | --- | --- |
| 1571 | Deshengpu, the Tümed's market | 7.7 taels, 287 g (1,370 horses for 10,545 taels) | [_The Precious Summary_](https://dokumen.pub/the-precious-summary-a-history-of-the-mongols-from-chinggis-khan-to-the-qing-dynasty-9780231556736.html), from Serruys [S] |
| 1571 | Xinping | 5.9 taels, 219 g (726 for 4,253) | [article on Datong](https://blog.sina.com.cn/s/blog_5e317b050102yvko.html) [S] |
| 1575 | Xuanfu, Datong and Shanxi, set rates | 6.7, 7.0 and 6.7 taels | [article on the markets](https://www.sohu.com/a/333749535_488127) [S] |
| 1612 | the same three | 5.1, 6.5 and 6.7 taels, 192–249 g | the same [S] |
| 1763 | Mongolia, bought by the state | 6 taels, against a price of 8; a camel 15 | [Bawden 1968](http://www.battle-of-qurman.com.cn/literature/Bawden-AH-1968.pdf), a note citing Nasanbaljir [S] |
| 1805 | Urga, rates for paying debts | 6 taels, 224 g | [Lai 2014](https://www.mh.sinica.edu.tw/MHDocument/PublicationDetail/PublicationDetail_1581.pdf), p. 35 [P] |
| 1821 | a merchant's book | 8 taels, 298 g (a gelding) | the same, p. 45 [P] |

- **The Ming prices were partly nominal.** The best horses were rated at 12 taels, the middling at 10 and the poor at 8, but paid in goods really worth a little over 8, 7 and 6 (from a [page no longer up](http://www.qinghistory.cn/wszl/xlxh/2005-10-18/28506.shtml) [S]). So treat the figures as prices in goods, reckoned in silver.
- **Not used:** the 3 taels a horse at which the Qing let fines be paid from 1738 ([Renmin University](http://iqh.ruc.edu.cn/old/qdbjmzyj/bj_wxkb/1746119068314d86afce4e0249e04e9c.htm) [S]). That is a commuted fine, about half of any price.

### A sheep in silver, and a check on the 5

- **1805:** a wether 1.2 taels, a ewe 0.6, a goat 0.4 (Lai, p. 35 [P]). A horse was then **exactly 5 wethers** (derived: 6 / 1.2), or 10 ewes.
- **1821:** a large sheep 1.5 taels, so a horse was 5.3 (derived). In 1763 a sheep was also about 1.5 taels (Lai, pp. 44–45 [P]).
- So the 5 of the notes is borne out by two real accounts, though later ones. No price of a sheep was found for the 16th or 17th century. At a fifth of a horse it would be about 1.5 taels in 1571 (derived).
- **Tea and cloth, 1805:** a brick of tea 0.3 tael, a bolt of woollen cloth 1 tael (Lai, p. 35 [P]). So a wether was 4 bricks (derived). Other sources say a brick was worth a sheep ([_Asian Ethnology_](https://asianethnology.org/article/149747-tea-practices-in-mongolia-a-field-of-female-power-and-gendered-meanings.pdf) [S]), with no year. Bricks came in several sizes, so don't use tea as the measure.

### The Kalmyks differ

A son of Khan Ayuka got 450 roubles for 900 sheep, 39 for 39 cows, 23 for 23 horses and 15 for 5 camels ([_Stepnye Vesti_](https://tegrk.ru/archives/235040) [P], from the National Archive of Kalmykia, no year; the other letters are of 1714–17). So a horse was only 2 sheep, and a camel 3 horses (derived). These are sales to Russian buyers. Don't carry the Mongol ratio to the Volga.

### Proposal

A new currency, **"Bodo (head of large livestock)"**, tier D, dotted:

```ts
'X-NEW-BODO': [
	['h:Northern Yuan', 1571, 1635, true], // medium
	['h:Tümed', 1571, 1699, true], // medium
	['h:Khalkha Mongols', 1636, 1695, true], // medium
	['h:Dzungar Khanate', 1640, 1699, true], // low
],
```

- **Value:** silver, by the horse: 287 g at 1571, 249 g at 1575 (Xuanfu and Shanxi), 192–249 g at 1612, then 224 g at 1805 and 298 g at 1821 as a guide for the years after. Sub-unit: 5 sheep.
- **For it:** a named unit, in the laws, that people used to reckon unlike animals, with prices at the Mongols' own markets.
- **Against it:** the prices are at the Chinese border, mostly for horses sold to the state; the ratio is confirmed only for 1805 and 1821; and the laws use it for fines. The user should decide if a unit of reckoning like this belongs beside money. The Kazakh sheep (section 14) raises the same question.
- **Before 1571:** no price or ratio was found, so section 23's note stands for 1375–1570. The Dzungar row is low: no price was found there. **Section 31 has since found both.**
- **Leave out** what the laws set for killing or injuring people, as was settled for the Kazakhs.

## 25. Nineteenth pass (2026-12-28): Sri Lanka's gold, the Yuezhi and Tibetan Dunhuang

### Anurādhapura, 853–1017: the gold _kahavanu_ (new currency, with a value)

- **The coin:** the _kahavanu_ weighed one _kalanda_, about 4.45 g ([study of its symbols](https://www.academia.edu/171242524/Symbols_in_Medieval_Gold_Coins_of_Sri_Lanka) [S]; Stephens has [4.4–4.5 g](https://lakdiva.com/coins/stephens/GraemeStephens_LankaCoins.pdf) [P]). There were halves, quarters and eighths.
- **Fineness:** from 75% gold down to 33%. Type I is generally the finest and type III the basest ([Lakdiva](https://coins.lakdiva.org.lk/medievalgold/kahavanu_omrs.html) [P], by X-ray; one coin of each variety, so not yet a sample). That is about 3.3 g of gold down to 1.5 g (derived: 4.45 × 0.75 and × 0.33).
- **Use:** inscriptions from Sena II (853–887) on give sums in _kalandas_ of gold. Under Kassapa V (914–923), 8 _kalandas_ bought a field that took one _paya_ of seed ([list of inscriptions](https://sirimunasiha.wordpress.com/about/content-of-pages-ancient-coins-of-sri-lanka/recorded-expenditure-in-gold-coins-7-10-cent-ad/) [S]).
- **Two cautions.** Codrington says money was scarce, that fines were paid in gold bullion, and that the coin's gold soon fell in fineness ([_Ceylon Coins and Currency_, ch. 3](https://lakdiva.org.lk/codrington/chap03.html) [S]). The German excavators found no coinage at Anuradhapura from the 8th or 9th century to the later 10th (section 6). So before about 950 the _kalanda_ may have been mostly a weight of gold.

_Proposal:_ `['h:Anurādhapura', 853, 1017, true]`, medium, tier D: 3.3 g of gold, and say that later coins held less. Sources start the coin in the late 7th or the 8th century; 853 is where the inscriptions read begin.

- **1–852:** copper filled the middle. Roman coppers and local copies of them passed from the 3rd century to the mid-7th (Stephens [P]). No weight or rate was found, so nothing is proposed.
- **After 1017:** the Cholas and Polonnaruwa carried the design on in base gold and copper. Not looked into.

### Yuezhi, 127 BCE – 29 CE: tetradrachms after the Greek ones (new currency, with a value for the end)

- After taking Bactria they struck silver tetradrachms of about 16 g and obols of 0.6 g, copying Eucratides and Heliocles ([dissertation, University of Washington](https://digital.lib.washington.edu/server/api/core/bitstreams/770b09a1-5715-4530-aa5c-7351e219bedc/content) [P], from Jongeward and Cribb 2015).
- **Heraus, early 1st century CE:** tetradrachms of 15–16 g, 80–87% silver, found mainly in Bactria ([MacDowall, _Encyclopaedia Iranica_](https://www.iranicaonline.org/articles/heraus/) [P]). That is 12.0–13.9 g of silver (derived).
- **Copper followed:** copies of Heliocles in copper are of the first half of the 1st century CE ([Vienna's coins](https://www.academia.edu/39013301/International_Journal_of_Eurasian_Studies) [S]).

_Proposal:_ `['h:Yuezhi', -126, 29, true]`, medium, tier D. Value: about 13 g of silver at 1–29 CE; none before, as no fineness was found for the copies. Dotted, as finds cluster in a few valleys. It follows on from the Bactrian drachm of section 5.

- **Before 127 BCE** the map's Yuezhi are still on the steppe, and nothing was found on what they paid with. That leaves 278 of their 434 years blank (derived).

### Tibetan Empire, 787–848: the _srang_ of _dmar_ (new currency, low)

**This changes section 17,** which proposed nothing because the evidence is from one oasis. More sales turned up, and the app already draws silk over the whole empire on the same oasis's papers.

- **Prices in contracts from Dunhuang:** an ox for 3 _srang_ (PT 1094, in a [translation](https://tianmu.org/good-work-library/bon/law-contracts-and-administration) [S]), another for 3 (P. 1088A, by [Takeuchi 1995, pp. 148–150](https://book.douban.com/annotation/95905673/) [S]), and a third contract, probably for livestock, has 4 ([Takeuchi 1998](https://idp.bl.uk/references/Takeuchi_1998/?page=24) [S]).
- **Worth:** 3.2–3.52 _khal_ of barley, or by Takeuchi's guess about 1,000 copper coins (section 17).
- **The metal is disputed.** _Dmar_ means "red", and is taken as copper. The Chinese translation of the same ox contract has "pure silver".

_Proposal:_ `['h:Tibetan Empire', 787, 848, true]`, **low,** tier E. A value would rest on Takeuchi's guess: 1,000 Chinese cash. If it is drawn, reconsider `X-XSK` there: grain and _srang_ were commoner than silk under Tibetan rule (section 9). Leave out the contracts that sell people.

### Kush: still nothing

The _deben_ of Egypt was a weight used to reckon prices, but only a forum post was found saying that Kush used it so. The live note stands.

### Would not open

The Kalmyk institute's journal and the paper on BD09637 (both already in section 16). Takeuchi's book was seen only as quoted by others.

## 26. Twentieth pass (2026-12-28): middle-sized states that struck known coins

The earlier passes went from the largest blank down, so they kept meeting the steppe. Ranking what had never been looked at turned up a run of ordinary coin-issuing states. These are the cheapest areas still to be had.

### Currencies the app has

| State | Evidence | Proposal |
| --- | --- | --- |
| **Zayyanids** of Tlemcen | Gold dinars kept to the Almohad 4.6 g: 4.68 g in 1308–18, 4.62 g in 1359–89, then 4.46 g by 1412–24 and 4.28 g in 1542 ([Numista](https://en.numista.com/catalogue/zayyanid_dynasty-1.html), [Zayyanid dinar](https://en.wikipedia.org/wiki/Zayyanid_dinar) [S]). The Hafsids and Marinids on either side struck the same coin | `X-XHF`, 1236–1555, solid. Its name should then take in Tlemcen |
| **Blue Horde** | On the map this is the western half of the Golden Horde, from the Dnieper to the Urals, in 1363–1384. So the dang is its own coin | `X-XGH`, 1363–1384, solid. After 1384 the shape is a scrap by the Crimea: leave it |
| **Kidarites** | Drachms of the Sasanian kind in silver, from four or five mints in Gandhara and Swat, passing from Kabul to Taxila ([Vienna](https://data1.geo.univie.ac.at/projects/dasantlitzdesfremden/showcases/showcase4%3Flanguage=en.html); [_Iranica_](https://www.iranicaonline.org/articles/hunnic-coinage/?generate_pdf=1) [S]). 3.2–3.9 g (Numista [S]) | `X-XSN`, 358–450, dotted, as the coins are copies, and north of the Hindu Kush they also struck gold |
| **Hephthalites** before 474 | They used the drachms of the Persian kings, and copied Peroz's after about 476 ([Kurbanov](https://ibn.idsi.md/sites/default/files/imag_file/The%20hephthalite%20numismatics.pdf) [S]). The app starts them at 474 | `X-XSN`, 410–473, dotted. The earlier years are an inference |
| **Chauhans** | They took Delhi about 1154, and struck its billon bull-and-horseman coin, about 3.4 g, in their own names to 1192 ([a collector's notes](https://ancient-indian-coins.blogspot.com/2018/05/), [Numista](https://en.numista.com/catalogue/chauhan_dynasty-1.html) [S]) | `X-IND`, 1154–1192, dotted |
| **Zengids** | A new gold coin, the _dinar amiri_, was struck at Mosul by 1145–46 ([Heidemann 2009](https://www.aai.uni-hamburg.de/voror/personen/heidemann/medien/heidemann-jerusalem-2009-economic-growth.pdf), p. 279 [P]). One of 1194 weighs 4.51 g ([Numista](https://en.numista.com/catalogue/mosul_zengids-1.html) [S]) | `X-XAD`, 1139–1259, dotted. That the Abbasid dinar stands for it is an inference |

**Zengid small money** was copper in the north, and debased "black dirhams". Good silver of 2.80 g came back at Aleppo in 1175 (Heidemann, pp. 282–285 [P]). In southern Syria gold was mostly the _dinar suri_ of two-thirds to four-fifths gold (p. 279), so `X-XAD` is too high there in 1154–1174.

### A slip put right: Kashmir

Section 10 proposed the dinnara on `h:Kashmir`, 855–1343. For 1003–1259 the map also has the valley as **`h:Lohara Dynasty`,** and from 1344 as **`h:Kashmiri Sultanate`,** and both would have stayed blank. The Loharas are Kalhaṇa's own kings, and the sultans kept the system (section 12). So add both: 1003–1259 (high) and 1344–1587 (medium).

### New currencies

- **Rum Seljuk dirham, 1177–1313.** Silver was struck in quantity from Kilij Arslan II, at Konya from 1177–78 ([Wikipedia](https://en.wikipedia.org/wiki/Seljuk_Sultanate_of_R%C3%BBm) [S]). The coin was about 2.9–3.0 g ([Numista](https://en.numista.com/catalogue/rum_sultanate_section-2.html) [S]), until the Mongol ruler Ghazan cut it to 2.16 g in 1297 ([Bendall and Broome 1985](https://www.orientalnumismaticsociety.org/archive/OP_020.pdf), p. 2 [P]). `['h:Sultanate of Rum', 1177, 1313]`, solid, high. Before 1177 there was copper, and Byzantine coin (not looked into).
- **Saadi dinar, 1556–1659.** Gold of 4.5 g throughout ([Numista](https://en.numista.com/catalogue/morocco_section-1.html) [S]), with silver dirhams of about 1.2–1.3 g. `['h:Saadi Sultanate', 1556, 1659]`, solid, high. It ends where `X-MAM` (1672) nearly begins.
- **Yemeni light dinar, 957–1138.** The Ziyadids put their name on dinars from 346 AH (957–58), to a standard of two-thirds of a mithqal, 2.83 g ([Oriental Numismatic Society on the Ashmolean's sylloge](http://www.onsnumis.org/news/SICA.shtml) [S]). Coins of 346–349 AH weigh 2.75–2.78 g, and those of the 1030s to 1090s about 2.35–2.5 g (auctions [23](https://www.numisbids.com/n.php?cid=10805&p=sale&sid=384) and [26](https://numisbids.com/n.php?cid=21366&p=sale&sid=795) [S]). `['h:Ziyadid Dynasty', 957, 1138]`, solid, high. The map keeps the name after the dynasty fell; the Najahids and Sulayhids struck the same light coin at Zabid. Before 957 the caliphs' dinars of Sanʿa were about 3.5 g ([_The Coinage of Yemen under the Caliphs_](https://www.academia.edu/84439376/The_Coinage_of_Yemen_under_the_Caliphs) [S]), another standard.

**None of the three has a fineness yet,** so they carry weights but no value.

## 27. Twenty-first pass (2026-12-28): Poland, Sweden, Georgia, Moldavia and three more

### Currencies the app has

- **Paramaras of Malwa, 980–1235: Gujarat's dramma (`X-INC`).** Malwa had little coinage of its own before the 13th century and used Gujarat's _gadhaiya_ coins. Its records give taxes in _parutha drammas_, the same coin. Its own billon began shortly before 1218, on the same pattern ([Coins of the Malwa plateau](https://www.indianetzone.com/coins_malwa_plateau) [P]; it names no sources). Gold of about 4.05 g was struck, but is rare. Dotted, high.
- **Moldavia, 1527–1687: Ottoman akçe (`X-OTA`).** Moldavia's own coins stopped under Ștefăniță (1517–27) ([History of coins in Romania](https://en.wikipedia.org/wiki/History_of_coins_in_Romania) [S]). Accounts and hoards of the 15th and 16th centuries reckon in _aspri_, with the gold coin at 40 in 1462 and 57–59 in 1579 ([Stancu 1996](https://biblioteca-digitala.ro/reviste/cercetari-numismatice/Cercetari-Numismatice-VII-1996-24-Stancu-circulatia-monetara-Moldova-XV-XVI.pdf) [S]). Dotted, high.
- **Moldavia, 1590–1713: lion dollar (`X-NLL`).** It came in towards the end of the 16th century, and gave the _leu_ its name ([journal article](https://ibn.idsi.md/sites/default/files/imag_file/91-96_22.pdf) [S]). Dotted, medium. From 1774 the app has Wallachia's money but nothing for Moldavia: check whether `X-ROW` holds there too.
- **Georgia, 1333–1346: Ilkhanid coin (`X-XIK`).** From 1241 to 1332 the map has the country inside the Mongol states, so only the end is blank. Tbilisi struck the Mongols' dirhams, and Ghazan's reform of 1296 set their weight there too ([Tbilisi University's catalogue](http://geonumismatics.tsu.ge/public/en/catalogue/types?type=92) [S]). The currency already lists Georgia among its countries. Dotted, high.
- **Khiva, 1512–1784: the Uzbek tanga (`X-XSH`).** Old coins stayed in use long after the khanate broke away. Its own mint worked in 1612, 1645–63 and 1675, then from 1801 ([Legacy](https://legacy.uz/en/the-khiva-khanate-mint/) [S]). A tanga of Hajji Muhammad (1558–1602) weighs 4.44 g, near Bukhara's ([Numista](https://en.numista.com/catalogue/khiva_section-1.html) [S]). Dotted, medium.
- **Sweden, 980–1152: silver by weight (`XAG`).** Sigtuna struck pennies from about 995 to the 1030s, then nothing was struck for over a century. Pennies were weighed out as bullion ([Edvinsson, Franzén and Söderberg](https://www.riksbank.se/globalassets/media/forskning/monetar-statistik/volym1/3.pdf), pp. 68–72 [P]). Dotted, high.
- **Poland, 962–1138: silver by weight (`XAG`).** Silver was cut up and weighed, coins and jewellery alike ([Sachsenpfennig](https://en.wikipedia.org/wiki/Sachsenpfennig) [S]), and ingots served as money ([Grzywna](https://en.wikipedia.org/wiki/Grzywna_(unit)) [S]). Dotted, medium. It overlaps the denar below.

### Sweden, 1153–1276: carry the mark back

Coinage came back in Götaland in about 1153 and in Svealand in about 1180. A Svealand penny weighed about 0.30 g and a Götaland one 0.15 g ([Re-coinage in medieval Sweden](https://www.researchgate.net/publication/342404197_Re-Coinage_in_Medieval_Sweden) [S]). The mark was 192 of the first or 384 of the second (Edvinsson and others, p. 70 [P]), so **57.6 g of coin either way** (derived).

_Proposal:_ no new currency. Start `X-SEM` in 1153 instead of 1277. Fineness fell by 15–20% in the 13th century (p. 79), and the authors' table A3.1, not read, should give a value.

### New currencies

- **Moldavian groat, 1377–1526.** Silver from Petru Mușat, at first about 0.97 g ([Romanian Coins](https://www.romaniancoins.org/petrumusat2.html) [S]). `['h:Principality of Moldavia', 1377, 1526]`, solid, high. No fineness read.
- **Indo-Parthian tetradrachm, 1–90.** Billon of about 9.9 g and 38.9% silver under Gondophares ([Numista](https://en.numista.com/71367) [S]), so **about 3.9 g of silver** (derived). `['h:Indo-Parthians', 1, 90]`, solid, medium, tier D: it is one collectors' catalogue, and Sistan struck better silver of 3.7 g.
- **Georgian _drama_, 1230–1240.** Rusudan's silver of 1230 weighs 2.4–2.6 g ([Numista](https://en.numista.com/catalogue/georgia_kingdom-1.html) [S]), and David Narin's of 1247 2.4–2.7 g ([catalogue](https://geonumismatics.tsu.ge/public/en/catalogue/types?type=60) [S]). `['h:Kingdom of Georgia', 1230, 1240]`, solid, medium: the map has no kingdom from 1241 to 1332.
- **Polish denar, 995–1138 and 1305–1368.** Boleslaw I and Mieszko II struck denars high in silver ([_Archaeometry_ 2021](https://www.researchgate.net/publication/344609653_Multi-technical_study_of_silver_denars_from_medieval_Poland_for_improved_understanding_of_their_archaeological_context_and_provenance) [S]). Later "light" ones held half as much, coins were called in and struck again lighter for profit, and one-sided bracteates followed from 1133–38 ([Wójtowicz 2006](https://bankandcredit.nbp.pl/content/2006/2006_11_12/wojtowicz.pdf) [S]; the page would not open). `['h:Kingdom of Poland', 995, 1138]` and `['h:Kingdom of Poland', 1305, 1368]`, solid, medium. Between them the map has the duchies, not looked into. No single value will do for so long a run.

### Georgia before 1230

The 12th century was a "copper period": coins were struck on lumps of any weight, from about 5 g to 38 g, for want of silver ([catalogue](http://geonumismatics.tsu.ge/en/catalogue/types?type=68) [S]). They seem to have passed by weight (inference). With no rate to silver, nothing is proposed.

## 28. Twenty-second pass (2026-12-28): the Deccan, Georgia, Wallachia and five more

### The Deccan sultanates: Vijayanagara's gold (reuse `X-INY`)

- More of Vijayanagara's gold _hun_ (its pagoda) passed in the Deccan than of the Bahmani sultans' own coin, all through the 15th and 16th centuries. After Vijayanagara's defeat in 1565 it went on circulating, and the sultanates assessed taxes in it. From the 1580s it is the only coin named in their revenue inscriptions ([Eaton 2021](https://www.theindiaforum.in/sites/default/files/article_pdf/2021/03/19/824-1616136876.pdf) [P], from Wagoner 2014).
- People trusted the old coin more than the sultans' copies of it. In 1654 those of Sholapur would not take Bijapur's, and in 1674 a mosque's staff were still to be paid in "genuine" ones (the same).

_Proposal:_ `X-INY`, dotted, on Bijapur, Golconda and Ahmadnagar (high) and on Berar and Bidar (medium: the essay doesn't name them). To 1646, where the currency stops in the app. **It should run to 1686,** by the cases of 1654 and 1674. The Bahmani sultanate has its tanka already, and could have the _hun_ beside it.

### Kartli, Kakheti and Imereti: Persian silver (reuse `X-IRT`)

- Tbilisi struck Safavid silver, on the Persian system, all through the 17th and 18th centuries. The commonest coin was the abbasi: 7.76 g by standard, 5.40 g from 1717, then 4.63 g ([Coins of Muslim rulers struck at Tbilisi](https://www.researchgate.net/publication/324796004_Coins_of_Muslim_Rulers_Struck_at_Tbilisi_Mint_General_Overview) [S]). The king of Kartli, not the shah, ran the mint and took its profit ([National Museum, Prague](https://publikace.nm.cz/en/file/a65d188772438f94253f88dfbf337ca4/18007/analy_2013_2_41-82.pdf) [S]).
- **Imereti,** in the west, had both Persian and Ottoman coin, by its hoards ([study](https://www.researchgate.net/publication/394086839_Abkhazia_as_a_Part_of_Georgia_Historical_and_Numismatic_Tale) [S]). Tavernier says its king struck Persian money to help trade ([_Journal of the ONS_ 194](https://www.orientalnumismaticsociety.org/archive/ONS_194.pdf) [S]). So `X-IRT` and `X-OTA`, both dotted, medium.

The app's `X-IRT` is the tūmān, a unit of 50 abbasis. Say so in the note.

**New: the _sirma_ abazi of Kartli-Kakheti, 1762–1801.** Erekle II's own silver weighed about 2.93 g at 94% ([Tbilisi University's catalogue](https://geonumismatics.tsu.ge/public/en/catalogue/types?type=115) [S]), so **2.75 g of silver** (derived). Solid, high. The site would not open, so check the figures there.

### Wallachia

- **New: the silver ducat, 1365–1456.** Vladislav I's weighed 1.05 g on average ([Romania's National Heritage Institute](https://www.patrimoniu.ro/ro/articles/monede-medievale-si-moderne) [S]). A collectors' page gives 93% silver, then 90% from Radu I ([Numista forum](https://en.numista.com/forum/topic60748.html) [S]), so about 0.98 g of silver at first (derived). Solid, high for the coin and tier D for the value.
- **Ottoman akçe, 1457–1687 (`X-OTA`).** Wallachia's own coins ended under Vladislav II (1447–56), as coins came in by trade ([History of coins in Romania](https://en.wikipedia.org/wiki/History_of_coins_in_Romania) [S]). That the akçe took their place at once is an inference, so medium.
- **Lion dollar, 1602–1713 (`X-NLL`).** With the Turkish asper it ruled the money of both principalities ([Ban, a Romanian currency](https://www.genealogy.ro/banat/ban_leu.html) [S]). Dotted, medium.

### Turk Shahis, 561–749

They copied the drachms of the Nezak kings before them, which were of the Sasanian kind, but in better silver, from the mid-7th century ([Wikipedia](https://en.wikipedia.org/wiki/Turk_shahi) [S]). Weights: 2.6–3.7 g ([Numista](https://en.numista.com/catalogue/western_turkic_khaganate-1.html), [Coinage of the Nezak](https://www.academia.edu/880242/Coinage_of_the_Nezak) [S]).

_Proposal:_ `X-XSN` to 651, dotted, medium. Then a new currency, the Turk Shahi drachm, 652–749, dotted, medium, until the app's bull-and-horseman coin begins in 750. No fineness read.

### Three more new currencies, with weights but no value

- **Early Kushan copper, 30–94.** Tetradrachms of about 8.3–8.6 g in the south and 12.6 g in Bactria under Vima Takto ([_Encyclopaedia Iranica_](https://www.iranicaonline.org/articles/kushan-dynasty-04/), [Numista](https://en.numista.com/catalogue/india-ancient-7.html) [S]). Gold came later, where `X-INK` begins. Solid, medium.
- **Pontic tetradrachm, 185–63 BCE.** Attic weight, 16.7–16.9 g, from Pharnakes to Mithridates VI ([de Callataÿ](https://antikmuseet.au.dk/fileadmin/www.antikmuseet.au.dk/Pontosfiler/BSS_9/BSS9_04_callatay.pdf), [Numista](https://en.numista.com/catalogue/pontos_kings-1.html) [S]). Dotted, medium, as Pontus was less used to money and struck mostly bronze ([Bithynian coinage](https://en.wikipedia.org/wiki/Bithynian_coinage) [S]).
- **Maitraka drachm, 476–731.** About 1.9 g of silver, in one fixed design that grew baser with time ([Numista](https://en.numista.com/catalogue/maitraka_dynasty-1.html), [Cointalk](https://www.cointalk.com/threads/maitrakas-of-valabhi-475-700-ad-the-last-hurrah-of-the-indo-greek-drachm.378934/) [S]). Solid, high.

### West Franks, 878–922: carry the denier on

Charles the Bald's denier went on being struck under Charles the Simple (898–922), at about 1.45 g against 1.55 g before ([Numista](https://en.numista.com/194147) [S]). So `X-XFD` could run to 922 instead of 877. After that each count's coin went its own way. Not a row in the table, as the currency has to be extended first.

## 29. Twenty-third pass (2026-12-28): successors and neighbours of states already covered

No new currency is needed for any of these. Every row's years fall inside the currency's own.

### Islamic states

- **Tulunids, 875–910: Abbasid dinar (`X-XAD`), solid.** Struck in Egypt with the caliph's name beside theirs, at 3.94–4.23 g ([Numista](https://en.numista.com/catalogue/tulunid_dynasty-1.html), [Khalili 347](https://www.khalilicollections.org/islamic-coins/347-tulunid-gold-dinar-misr-278-ah/) [S]). High.
- **Hamdanids, 936–1009: Abbasid dirham (`X-XAH`), dotted.** Silver from Mosul and Aleppo, 2.65–4.12 g, so no longer struck to a fixed weight, and billon by 1001 ([Numista](https://en.numista.com/catalogue/aleppo_hamadanids-1.html), [Khalili 3269](https://www.khalilicollections.org/islamic-coins/3269-hamdanid-silver-dirham-al-mawsil-341-ah/) [S]). High; the currency's value is too good for the last years.
- **Hotakis in Iran and Kandahar, 1709–1737: Iranian money (`X-IRT`), dotted.** Mahmud and Ashraf struck abbasis of 4.4–4.6 g at Isfahan, on the last Safavid standard ([Numista](https://en.numista.com/catalogue/hotak_dynasty-1.html) [S]). High for 1722–29; before and after, in Kandahar alone, an inference.

### Rome's successors in the West

- **Ostrogoths, 500–560: solidus (`X-XRS`), solid.** They struck solidi and thirds in the emperor's name ([Jarrett](https://eprints.whiterose.ac.uk/id/eprint/178497/2/BGCS%2002%20Jarrett_Jonathan%203rd%20responded.pdf) [S]), about 3% less pure than his by the time of Justinian ([the same author](https://eprints.whiterose.ac.uk/id/eprint/90089/3/change0.pdf) [S]). High.
- **Vandals, 439–533: solidus, dotted, medium.** They struck silver and copper but no gold (the first of those papers [S]). That gold still passed there is an inference. Their silver, marked 100, 50 and 25 denarii, would be a new currency.

### China

- **Northern Qi 555–576, Northern Zhou 561–586: cash (`X-CNW`), solid, high.** Qi cast its _Changping wuzhu_ from 553 ([overview](https://www.cgaa.org/article/ancient-china-currency) [S]). Zhou cast the _Bu Quan_, set at five _wuzhu_, in 561, a coin of ten of those in 574 and another in 579 ([Ancient Chinese coinage](https://en.wikipedia.org/wiki/Qin_Dynasty_coinage) [S]). So Zhou's coins were tokens, and "cash" means the _wuzhu_ there.
- **Western Wei, 540–560: cash, solid, medium.** Its own _wuzhu_ is put at 540 (the same [S]). Eastern Wei was not found in what was read.
- **Later Jin, 1619–1644: cash, dotted, medium.** The Manchus cast coins before they took China ([ChinaKnowledge](http://www.chinaknowledge.de/History/Terms/zhiqian.html) [S]).
- **Southern Ming, 1645–1658 and 1662–1682: cash, solid, high.** Its courts and the Zheng family cast their own ([Numista](https://en.numista.com/catalogue/southern_ming_regimes-1.html) [S]).

### Vietnam, 1429–1787: Chinese and Japanese cash

The app dots `X-CNW` on Đại Việt from 1010 to 1406 and then stops. The same reasoning holds after it.

- The Lý and Trần cast coins now and then, but the country leaned heavily on copper coin from China ([Hoang 2007](https://ebin.pub/silk-for-silver-dutch-vietnamese-relations-tonkin-1637-1700-9004156011-9789004156012.html), citing Whitmore [S]). The Lê and Mạc cast more, and large hoards of Chinese coin are found ([list of hoards](https://en.wikipedia.org/wiki/List_of_coin_hoards_in_Vietnam) [S]).
- Dutch ships brought Japanese coins to the Nguyễn lords in 1633–37 ([Vietnamese cash](https://en.wikipedia.org/wiki/Vietnamese_cash) [P]) and to the north in 1661–77 ([Dong A University](https://js.donga.edu.vn/index.php/daujs/article/download/397/156/2338) [S]).
- **The unit:** 60 coins to a _tiền_ and 600 to a _quan_ under the Lê (the second of those [P]).

_Proposal:_ `X-CNW`, dotted, medium, on the Lê, the Mạc, the Trịnh and the Nguyễn lords, and `X-JPC` on the last two for the years of the shipments. **A better answer later:** take the _quan_ (`X-VNQ`, from 1812) back to 1429, as the unit was already there. That needs its value in silver by date.

### The Caucasus, 64 BCE – 224 CE

- **Iberia, today's eastern Georgia:** aurei and Augustus's denarii were most of its money, and it ignored Rome's later, baser denarii ([study](https://www.researchgate.net/publication/357117002_Imitations_of_the_Roman_Coins_in_Transcaucasian_States_Ivane_Javakhishvili_Tbilisi_State_University_Faculty_of_Humanities_Institute_of_Georgian_History_Proceedings_XVII_Tb_2021) [S]). Parthian drachms of Gotarzes (from about 40 CE) came next ([catalogue](http://geonumismatics.tsu.ge/en/catalogue/types?type=27) [S]). So `X-XRD` 1–193, dotted, high: it stops where Rome's own coin was cut hard. `X-XPA` 41–224, dotted, medium.
- **Caucasian Albania, today's northern Azerbaijan:** Parthian coins from the 2nd century BCE, which spread further than Roman silver. Roman denarii were common from the later 1st century BCE ([National Museum of History of Azerbaijan](https://en.wikipedia.org/wiki/Numismatic_Fund_of_the_National_Museum_of_History_of_Azerbaijan) [S]). So `X-XPA` 64 BCE – 224 CE, high, and `X-XRD` 50 BCE – 193 CE, medium, both dotted.
- **Sensitive names:** both states' histories are argued over between Armenia, Azerbaijan and Georgia. Use the map's names and say nothing about descent. Have it reviewed before it is drawn.
- After 224, Sasanian silver is likely, but nothing on it was read.

### Egypt's last native kings, 384–339 BCE: Athenian silver (`X-XAR`)

Athens's owls circulated in quantity, with Egyptian copies of lower silver ([_From owls to eagles_](https://hal.science/hal-02510034/document) [S]). Egyptian papers fit them into the native weights: one stater was 2 _kite_, and 5 staters a _deben_ ([Meadows](https://ora.ox.ac.uk/objects/uuid:f494000d-aff1-45c2-861a-d720f97301b1/files/m394c4dd38be04439a7eb62ecfea8af32) [S]). Dotted, high. The kings' own gold staters were few.

### Looked at and left

- **Uqaylids, 1010–1071:** the "black dirham" had no set weight or fineness by then (Heidemann, section 26), so `X-XAH` would be far too high.
- **Former Qin and the other Sixteen Kingdoms:** nothing on what people paid with was read. **Wattasids:** the search found no coin of theirs. **Lombards:** gold thirds are known, but no weight or fineness was read.

## 30. Twenty-fourth pass (2026-12-28): the steppe and Tibet

The user asked for these two, as they hold most of what is still blank. Two areas can be drawn with currencies the app has. For the rest, the sources mostly say why there is nothing to draw.

### Yenisei Kyrgyz, 840–999: Chinese cash (`X-CNW`), dotted, low

- A history of Khakassia says Far Eastern coins were in circulation across the whole state, which cast none of its own ([_История Хакасии_](https://nbdrx.ru/pdf/Kyzlasov/ax0000014.pdf), Moscow 1993, chapter 3, credited to L. R. Kyzlasov, p. 84 [P]). It puts most of the coins in the 6th–10th centuries. Four have Yenisei runes cut into them.
- Khwarezmian and Türgesh coins turn up in graves of the 9th–10th centuries in the west of the state (same page [P]).
- **Sources differ.** Lubo-Lesnichenko takes the coins as a sign of contact, not money (section 18). A later [survey](https://textarchive.ru/c-1535767-pall.html) says the rulers tried to bring in money based on Chinese coin [S].
- Tribute was paid in sable and squirrel skins (pp. 77–78, from the Tang history [P]).
- 840 is where the finds jump from 64 to 237 (section 18), and 999 ends the period named. This replaces "hold" in section 18.

_Proposal:_ `['h:Yenisei Kyrgyz', 840, 999, true]`.

### Hunnic Empire, 430–468: gold by weight (`XAU`), dotted, medium

- Guest: inside Hun lands solidi were bullion rather than units of currency, and went on being used by weight, though single coins passed too ([Guest 2008](https://www.academia.edu/370211/Roman_Gold_and_Hun_Kings_the_use_and_hoarding_of_solidi_in_the_late_fourth_and_fifth_centuries), pp. 302 and 304 [P]). A solidus was 1/72 of a Roman pound.
- The tribute was set in pounds of gold, 2,100 a year in 447, and the ransom of an escaped prisoner at 12 solidi (p. 297 [P]). The Szikáncs hoard has 1,439 solidi (p. 301 [P]).
- **Sources differ.** Another account, on a site that reprints it, has gold coins as a medium of exchange, to a modest extent ([Hun income in gold](http://s155239215.onlinehome.us/turkic/29Huns/WHunsIncomeInGoldEn.htm) [S]).
- So gold by weight fits better than the solidus as a coin. The start is the first tribute of the 430s; the map's state shrinks to almost nothing in 469.

_Proposal:_ `['h:Hunnic Empire', 430, 468, true]`.

### The Kipchak steppe: a historian says there was hardly any money

This is the second largest blank on the map. Fedorov-Davydov counted the coins in nomad graves ([_Кочевники Восточной Европы_](https://historylib.org/historybooks/German-Alekseevich-Fedorov-Davydov_Kochevniki-Vostochnoy-Evropy-pod-vlastyu-zolotoordynskikh-khanov/18) [P], no page numbers in the web edition):

- From the 11th century to the Mongols, about 4% of graves hold coins, all of them rich ones. He calls it a coinless time in Eastern Europe.
- On the Kazakh steppe there was in effect no money even in the 14th century: one nomad's grave with coins is known.
- Under the Golden Horde, 20% of graves have coins, on the Volga, the Dniester and the lower Dnieper. The Don steppe has none.

William of Rubruck, crossing the steppe in 1253, could buy nothing with gold or silver, only with linen or other cloth ([translation](https://resources.saylor.org/wwwresources/archived/site/wp-content/uploads/2011/01/William-of-Rubruck.pdf) [S]).

_Note, for `h:Kimek-Kipchak confederation`, 750–1235:_ "Hardly any money was used on the steppe. Few graves hold coins, and in 1253 a traveller could buy food only with cloth."

**The Golden Horde's `X-XGH`** is drawn solid over the same steppe. By these counts it should be dotted, or the notes should say that the coins belonged to the towns.

### Mongolia under the Ming, 1375–1570: horses for silk at the border

The Ming statutes set what each horse brought was worth ([_Da Ming huidian_, chapter 111](https://ctext.org/wiki.pl?if=en&chapter=232497) [S]):

| When | Grade of horse | Paid |
| --- | --- | --- |
| 1426–1435, Oirats | Middling | 2 sets of patterned silk, 2 bolts of plain silk |
| | Low | 1 bolt of satin, 9 bolts of plain silk |
| | Lowest | 7 bolts of plain silk |
| 1443, Oirats | The Oirat _taishi_'s western horses | 6 sets of patterned silk |

One or two of the plain bolts stood in for paper money. In 1450 the Oirats' 329 horses, nearly all of the lowest grade, were paid for as low ([blog on the Ming records](https://blog.sina.com.cn/s/blog_1808be2520102zv4h.html) [S]).

At the Liaodong market in 1405 the best horse was 8 bolts of silk and 12 of cotton ([_forum copy_](https://tieba.baidu.com/p/1040620872) [S]). The post turns these into silver at 12.5, 6.2, 3.7 and 2.7 taels by grade. From its own cloth prices (silk 50, cotton 30, silver 80 strings) they come to 9.5, 4.75, 3.75 and 2.75 (**derived**), so its two highest are wrong. Another figure there, about 6 taels a horse in 1453, agrees with the 6–8 taels of section 24.

This is payment by China at the border. Nothing read shows silk passing among the Mongols, so no area is proposed. It gives a note, which can stand in for section 23's. On the Northern Yuan it would replace the live one, which speaks of later times only:

_Note, for `h:Northern Yuan` 1375–1570 and `h:Four Oirats` 1402–1474:_ "No money of their own is known. China paid for their horses in silk, at so many bolts for each grade."

### The Xiongnu: silk between rulers

- A history of 2024 calls silk a currency of interregional exchange for the steppe's rulers and those under them, and suggests wool cloth served too ([Miller, _Xiongnu_](https://www.scribd.com/document/743702354/Miller-B-K-Xiongnu-The-World-s-First-Nomadic-Empire-2024) [S]).
- China's yearly gift is said to have grown from about 8,000 rolls in 51 BCE to 30,000 in 1 BCE, after Yü Ying-shih ([lesson](https://en.libre.university/lesson/the-silk-road/silk-as-money) [S]).
- A bolt found at the Dunhuang frontier is marked 618 cash ([study](http://www.zhaojunwenhua.net/m/wx/info/1137.html) [S]).

**A candidate, not yet proposed:** silk (`X-XSK`), dotted, from 51 BCE. It would need the currency taken back from 221, and Miller's page read, to see whether he means trade between states or money within one. The app already dots silk on the Rouran on like evidence. Until then, the note of section 18 holds.

### Tibet before 1000: fines in _srang_, barley for goods

- **The Empire's laws set fines in _srang_** for theft and injury, and its Chronicle credits Songtsen Gampo with fixing the measure ([Dotson](https://www.tsemrinpoche.com/download/Buddhism-General/en/Matthew%20T.%20Kapstein%20and%20Brandon%20Dotson%20-%20Contributions%20to%20the%20Cultural%20History%20of%20Early%20Tibet.pdf), pp. 6, 10 and 14 [P], the first part of the file only). The part read doesn't say of which metal, or date the laws.
- **Gold went abroad as gifts:** 2,000 ounces and 1,000 horses with a marriage embassy in 702 ([_JIABR_ 1](https://d1i1jdw69xsqx0.cloudfront.net/digitalhimalaya/collections/journals/jiabr/pdf/JIABR_01_13.pdf) [S]).
- **At home, barley** bought things from clothes to horses "in early times", undated (Shakabpa, [_Tibet: A Political History_](https://ia601600.us.archive.org/1/items/in.ernet.dli.2015.117771/2015.117771.Tibet-A-Political-History_text.pdf) [S]). Loans were mostly in barley until modern times ([_Revue d'Études Tibétaines_ 57](https://d1i1jdw69xsqx0.cloudfront.net/digitalhimalaya/collections/journals/ret/pdf/ret_57.pdf) [S]).

The _dmar srang_ of section 25 could go back before 787 if the laws are dated and the metal is shown to be the same. Until then, a wording to replace the live note, which says only that most trade was by barter:

_Note, for `h:Tibetan Empire`, 623–786:_ "No coins of its own. Laws set fines in srang, a unit of weight, and barley was used to buy goods."

Nothing new was found for the Tibetans of 850–999. The live note stays.

### Looked at and left

- **Avars, 561–805:** Byzantium paid them 80,000 solidi a year from 574 ([Bollók](https://real.mtak.hu/138885/1/A%20Century%20of%20Gold.pdf) [S]), but the coins come mostly from graves ([study](https://www.researchgate.net/publication/335265544) [S]). One economic history has them used in trade, with grain; it would not open. As with the Huns, gold by weight is the likely answer. It needs the chapter "Money, Bullion, and Prestige" in _Cultural Encounters on Byzantium's Northern Frontier_ (Cambridge).
- **Sibir:** one sable was taken as 50 good squirrel skins, 3 martens or 2 wolverines ([Diletant](https://diletant.media/articles/42030859/) [S]), but that is Russia's tribute scale. Khan Kuchum paid Moscow 1,000 sables a year ([history.ru](https://history.ru/read/articles/myagkoe-zoloto-rossii-kak-pushnina-stala-povodom-dlya-osvoeniya-sibiri) [S]). Neither shows furs as money inside the khanate.
- **Tuyuhun, 287–665:** a jar of more than 76 Sasanian coins was found at Xining ([_Silk Roads of the Northern Tibetan Plateau_](https://dokumen.pub/the-silk-roads-of-the-northern-tibetan-plateau-during-the-early-middle-ages-from-the-han-to-tang-dynasty-as-reconstructed-from-archaeological-and-written-sources-9781407311395-9781407341095.html) [S]). That shows the trade route. It doesn't show who spent them.
- **Göktürks:** the tomb at Shoroon Bumbagar held 16 imitation solidi and 7 imitation drachms ([study](https://www.brepolsonline.net/doi/abs/10.1484/M.WSA-EB.5.145265) [S]). They are grave goods.
- **Not searched this time:** the Xianbei, Scythia, the Oghuz before 921, the Wusun, Moghulistan and the Kalmyks.

## 31. Twenty-fifth pass (2026-12-28): what a horse, an ox and a sheep were worth

Asked for by the user: could the livestock, silk and cloth of sections 24 and 30 give conversion rates? **Yes, and there are more prices than expected.** They can be used in two ways:

1. **As a currency,** where a source says people reckoned in livestock: the Mongol states, the Kazakhs and the Nogai.
2. **As goods,** everywhere else: a horse or a sheep links two moneys that have no exchange rate between them, as grain does in the app now. That is a change to the calculation (spec §4.2). **The user agreed to it on 2026-12-28.** It is not built yet.

Grams are derived with the app's own rates for the year nearest, and 37.3 g to the tael.

### A horse

| When and where | Price | Silver, derived | Source |
| --- | --- | --- | --- |
| Han frontier, 1st century BCE | 4,000 cash | 98 g | [Juyan slips](https://www.jianshu.com/p/2dffb3a89d20) [S] |
| Turfan, about 707 and in 733 | 15 and 18 bolts of silk | 19 and 32 g | [Ding Juntao](https://www.sohu.com/a/618783254_121124715) [P] |
| Türks to the Tang, 736 | 500,000 bolts for 14,000 horses offered, of which some 12,000 were kept: 36–42 bolts each | 45–52 g | the same [P] |
| Uyghurs to the Tang, from 758 | 40 bolts, set for reasons of state | not worked out | the same [P]; section 22 |
| Dunhuang under Tibet, 9th century | 5 and 8 _srang_ | see below | [Ding 2018](https://m.fx361.com/news/2018/0808/21260558.html) [S] |
| Golden Horde, near Azov, about 1333 | 50–60 dirhams for a fine one | 71–85 g | Ibn Battuta ([1884 translation](https://www.vostlit.info/Texts/rus5/Battuta_2/text1.phtml?id=12573) [P]) |
| Golden Horde, 1350–1400 | 60–200 dirhams | not worked out | [Vlast](https://vlast.kz/avtory/16561-dengi-v-zolotoj-orde.html) [S] |
| Liaodong market, 1405 | 8 silk and 12 cotton down to 2 and 4, by grade | 103–354 g | [_Xu wenxian tongkao_ 165](https://www.shidianguji.com/book/NA04913/chapter/1m81i4xyjpxd4) [S], which confirms the forum copy of section 30 |
| Liaodong market, 1417 | 5 _shi_ of rice, 5 silk and 5 cotton down to 2, 2 and 2 | not worked out | the same [S] |
| Nogai at Moscow, 1500–1550 | 1.5–2 roubles at the least | 98–160 g | Nazarov, in a [Kursk volume](https://kursksu.ru/documents/conf/merchconf.pdf) [S] |
| Mongols to the Ming and Qing, 1571–1821 | 5.1–8 taels | 192–298 g | section 24 |
| Kazakhs at Ili, 1760s | 3.6 taels, the state's cost | 134 g | [study](http://historychina.net/bjmz/430757.shtml) [S] |
| Kazakhs at Tarbagatai, undated, Qianlong's reign | 3–5 bolts of Tarim cotton at 0.4 tael | 45–75 g | [article on the trade](https://m.fx361.com/news/2019/0119/15224333.html) [S] |

- **Ibn Battuta's "one dinar"** is his own Moroccan gold one. At Saraichik he sold his tired horses for 4 silver dinars each (the same [P]).
- **The Ming statutes and the Tang figures are what a state paid.** They run above the market: at Turfan a horse cost less than half the Türks' price.

### A sheep and an ox

| When and where | Sheep | Ox or cow | Source |
| --- | --- | --- | --- |
| Han frontier | 250 cash, 6 g | 2,500–3,000 cash, 61–74 g | [slip EPT51.223](http://economy.guoxue.com/?p=1427) and [ox prices](https://k.sina.cn/article_6398882923_17d67346b00100gtis.html) [S] |
| Rus law, 11th–12th centuries | 5 kunas | ox 50, cow 40, mare 60 | [Klyuchevsky](<https://ru.wikisource.org/wiki/Русская_Правда_(Ключевский)>) [S]. Sums owed for theft |
| Golden Horde, before 1349 | mutton at 3 _ratl_ a dirham | | al-Umari, in [Kazakhstanskaya Pravda](https://kazpravda.kz/n/biografiya-starinnoy-monety/) [S] |
| Nogai Horde, year not seen | a little over 4 kopecks, about 3 g | | Trepavlov ([copy](https://fb2.top/istoriya-nogayskoy-ordy-662897/read/part-5) [S]) |
| Dzungars at Suzhou (Gansu), 1740s | 1 tael, and 1.1 in 1744: 37 and 41 g | | [Renmin University](http://iqh.ruc.edu.cn/old/qdbjmzyj/bj_ztyj/xbbj/3a0030d4580a484d8fe872f9d36b2bfb.htm) [S] |
| Kazakhs at Tarbagatai | 75–80 bolts of cotton a hundred: 11–12 g each | 2–4 bolts, 30–60 g | the article above [S] |

### How many sheep to a horse

All derived. **There was no single rate for the steppe,** so each place needs its own.

| Place | Sheep to a horse |
| --- | --- |
| Han frontier | 16 |
| Rus law (a mare) | 12 |
| Kazakhs at Ili: a satin robe was 4 horses or 32 sheep | 8 |
| Kazakhs at Tarbagatai | 4–7 |
| Mongols, 1805 and in the notes to the laws | 5 |
| Kazakhs, 1832 | 3⅓ |
| Kalmyks, about 1715 | 2 |

By Trepavlov's 4 kopecks a Nogai horse at Moscow would be 37 or more. His sheep must be a sum of account, or the horse price is mostly the journey's. Don't join the two.

### Silk and cloth

- **Han frontier:** plain silk 300–400 cash a bolt ([price notes](https://www.jianshu.com/p/275bce2b629a) [S]), so a horse was 10–13 bolts and a sheep about two-thirds of one (derived). This gives the Xiongnu's silk (section 30) a value of 7–10 g of silver, if the dates are kept to the 1st century BCE and after.
- **Tarim cotton** (_huibu_): 0.4 tael a bolt, 15 g (derived). It paid for most small trade with the Kazakhs, with some 90,000 bolts a year to 10,000 of satin ([the same journal](https://www.fx361.com/page/2019/0119/15224333.shtml) [S]). A steadier measure than satin, whose quality fell.
- **Ming:** at 50 strings a bolt of silk and 30 of cotton, the horse of 1405 was 4–15 bolts of silk (derived), and the Oirats' lowest was 7.

### Dunhuang under Tibet: the _srang_ again

- **More prices:** a cow 3, like an ox, and a yak 1½ ([Gonpo Tsering 2021](https://www.tibetcul.com/zhuanti/whzt/43462.html) [P]). So an ox was two yaks (derived).
- **The two horses are disputed.** Ding has 5 and 8 as prices. Gonpo Tsering has them as penalties, for backing out of a sale and for losing a horse.
- **The metal now has three readings:** gold (Gonpo Tsering), silver (the Chinese version of the ox contract) and copper ([Taenzer 2012](https://uplopen.com/books/13720/files/dcb98fbd-ebe4-4d6d-b02c-b5c0732e1ed6.pdf) [S]).
- **Goods give a value that needs no metal.** One study puts an ox there at about a bolt of silk or 5 _shi_ of grain ([Chen Jihong](https://history.lzu.edu.cn/portal/article/index/id/540/cid/17.html), after Yang Jiping [S]). Then a _srang_ was a third of a bolt, or 270–530 coins at the app's silk rates for 794 and 820 (derived), against Takeuchi's guess of 1,000. But the same study has one ox at 19 _shi_, so this is an order of magnitude.
- **A check on silver:** 3 taels would be some 24,000 coins at the app's rate for 847, many times a bolt of silk (derived). Silver by weight looks too dear, and gold much more so.

### Proposals

| Currency | Change | Confidence |
| --- | --- | --- |
| _Bodo_, Dzungars | On to 1756, not 1699. Value about 5 taels, 187 g, for the 1740s: 5 sheep at 1 tael (derived) | low |
| _Bodo_, Northern Yuan and Four Oirats | Back to 1405, with 140 g for a middling horse of that year (3.75 taels, derived), and about 6 taels for 1453 | low, tier E |
| Sheep, Kazakhs | A value for the 18th century at last: 11–12 g, against 20 g at 1800 and 11–24 g in southern Xinjiang in 1779 (section 14) | medium, tier D |
| Sheep, Nogai Horde (**new**) | 1500–1634, dotted. A little over 4 kopecks, about 3 g | low, tier E |
| _Srang_, Tibetan Empire | Value it through goods, not metal: a third of a bolt of silk, or 3.2–3.5 _khal_ of barley | low, tier E |

- **The case against taking the _bodo_ back to 1405:** the word is attested in laws only from the 17th century. What is attested earlier is counting in livestock. Ibn Battuta has a stolen horse made good with nine others in the 1330s ([Fordham](https://sourcebooks.fordham.edu/source/ibnbattuta-centralasianturks14C.asp) and other copies [S]).
- **Nogai:** Trepavlov finds money well known there but sums more often put in livestock (section 22). That is why a unit is proposed and not only a price.
- **The Türks of 682–744 are not on the map,** so the price of 736 can't be drawn. It can still serve as a rate.
- **The Kimek-Kipchaks** get no currency: the nearest prices are Rus law before them and Ibn Battuta a century after. Their note in section 30 stands.
- **Leave out** prices of people, which some of these sources give beside the animals.

## 32. Twenty-sixth pass (2026-12-28): livestock prices from the Hittites to the United States

The user agreed to conversion through livestock (section 31). This pass looked for prices beyond the steppe, so that an old herd can be joined to money the app already has. **The prices are in a table of their own,** [2026-12-28-R-166-livestock-prices.csv](2026-12-28-R-166-livestock-prices.csv): 139 rows at the end of this pass, each with animal, place, years, money, low and high, unit, whether the page was opened, and the source.

### The best anchors

| Where and when | Sheep | Ox or cow | Horse | Source |
| --- | --- | --- | --- | --- |
| Hatti, about 1650–1500 BCE, by law | 1 shekel | plough ox 12, cow 7 | 14–20 | [Hittite laws, §§178–180](https://e-edu.nbu.bg/pluginfile.php/743607/mod_resource/content/1/Hittite%20Laws.pdf) [P] |
| Thebes in Egypt, about 1290–1070 BCE | 2–3 copper _deben_ | 20–50 and 100–120 | | after [Janssen 1975](https://www.tapatalk.com/groups/bronze_age_center/prices-in-egypt-t681.html) [S] |
| Athens, 4th century BCE | 10–15 drachmas | cow about 50 | cavalry, most about 500 | [Gaebel 2002](https://www.kavehfarrokh.com/wp-content/uploads/2010/02/Gaebel_202_Cavalry_Operations_in_the_Ancient_Greek_World.pdf) [S] |
| Roman Empire, 301 CE, highest legal price | 400 denarii, 22 g of silver | cow 2,000, ox 5,000 | war horse 36,000 | [Diocletian's edict, ch. 32](https://kark.uib.no/antikk/dias/priceedict.pdf) [P]; silver at 6,000 a pound in the edict, so derived |
| England, 1263–1582, by decade | 17d to 92d | ox 121d to 1,030d | | after Thorold Rogers ([Fitch, table 6](https://tudorcook.co.uk/blog/wp-content/uploads/2016/01/Meat-and-Status-R-Fitch-Final-V2.pdf) [P]) |
| England, mean of 1330–1347 | wether 1.37s | ox 12.42s, cow 9.48s | work horse 9.99s | after [Farmer](https://www.cambridge.org/core/services/aop-cambridge-core/content/view/AADD1AFA8081A101317AE2BCF9ADDA4E/S0268416019000316a.pdf/a-reappraisal-of-the-freehold-property-market-in-late-medieval-england.pdf) [S] |
| Delhi, about 1595 | | cow 10 rupees at most | | [_Ain-i-Akbari_](https://persian.packhum.org/text/000702051/4) [S] |
| Ili and Tarbagatai, 1851, by treaty | 1 bolt of cloth | | | [Sino-Russian treaty of 1851](https://zh.wikisource.org/wiki/中俄伊犁塔爾巴哈台通商章程) [S] |
| United States, about 1890 | $2.27 | milk cow $22.14, other cattle $15.21 | $68.84 | [Department of Agriculture's figures](https://www.ncbi.nlm.nih.gov/pmc/articles/PMC9312687/) [S] |

- **The two English series agree:** a sheep at 20d in Rogers for 1331–40 and 1.37s, or 16d, in Farmer for 1330–47; an ox at 154d and 149d (derived).
- **The treaty of 1851** sets a sheep at one bolt, near the 0.75–0.8 of the older rate at Tarbagatai (section 31). It is the best single source for the Kazakh sheep: a dated text, open to read.
- **Fayyum, about 1245:** a sheep owed in alms-tax was commuted at half a dinar or at one, by two studies ([Queen Mary](https://projects.history.qmul.ac.uk/ruralsocietyislam/database/taxes-and-fees/), [British Academy](https://www.thebritishacademy.ac.uk/documents/3883/96p287.pdf) [S]). To be settled on the page.
- **Awdaghust, 11th century:** al-Bakri has cattle and sheep priced in _mithqals_ of gold ([abstract](https://www.cambridge.org/core/journals/comparative-studies-in-society-and-history/article/abs/social-relations-in-the-transsaharan-and-western-sudanese-trade-an-overview/06B102D8B26DA066D331E7C38EC7652E) [S]). The price itself was not seen.

### Livestock that is money in the app already

- **`X-IEB`, the milch cow of Ireland:** an ounce of silver, then ¾ in 1106.
- **`X-ISV`, Icelandic cloth:** one cow was 120 ells and 6 ewes in the 13th and 14th centuries ([Sigurdson 2011](https://etheses.whiterose.ac.uk/id/eprint/2610/1/Erika_Sigurdson_Thesis_2011.pdf) [S]; [_Grágás_](https://www.scribd.com/document/558190944/Laws-of-Early-Iceland-Gragas-II-Trans-and-Ed-Andrew-Dennis-Peter-Foote-Richard-Perkins) [S]). The _kúgildi_, a cow's worth, was a unit of account of its own. It could be a sub-unit of the cloth, or a currency.

### Sheep to a cow or an ox

| Place | Sheep |
| --- | --- |
| Hatti | 7 to a cow, 12 to a plough ox |
| Athens | 3–5 to a cow |
| Rome, 301 | 5 to a cow, 12½ to an ox |
| Han frontier | 10–12 to an ox |
| Rus | 8 to a cow, 10 to an ox |
| England, 1331–40 | 5½ to a cow, 7½ to an ox |
| Iceland | 6 ewes to a cow |
| Kazakhs, 18th century | 2½–5 |
| United States, about 1890 | 10 to a milk cow |

All derived but Iceland's. A cow at 5–8 sheep is common to most of them. Horses vary far more, from a plough beast to a war horse, so **sheep and cows are the better measures, and horses only within the steppe.**

### How the method would work

The app's "in bread" and "in rice" use yearly prices in `History.quantities`, for one money in one place, and never cross to another (spec §4.2). Livestock needs three differences:

1. **Two places and two moneys.** _Amount ÷ price of a sheep there and then × price of a sheep here and now._ This is what makes it useful where no exchange rate exists.
2. **Periods, not years.** Most prices are single dates or broad ranges. Each would need years within which it may be used, as the sparse exchange rates have.
3. **A choice of animal,** sheep or cow, with the ratio of each place left as it is.

- **What it would answer:** "how many sheep was this worth, and what do that many cost elsewhere?" It is not an exchange rate, and shouldn't be used in place of one without the user choosing it.
- **Tier:** D at best, E for legal prices, ranges and disputed units.
- **Its weak point:** sheep were not the same animal. Breed, weight and age differ by place and century, and nothing read here measures that. The app should say so.
- **Before 1867 and after 1582 England has a gap,** and there is no price for today yet. The United States has yearly values a head from 1867 (_Historical Statistics of the United States, 1789–1945_, series E 118–126, p. 84 [P], the text only), and the Department of Agriculture still collects them each January ([its training notes](https://www.nasda.org/wp-content/uploads/2025/12/2026-January-Sheep-and-Goat-Report-Training-Materials.pdf) [S]). It is a work of the United States government, so its licence is no obstacle. **Get this series first:** without it, old livestock can't reach today's money. Section 33 has a price for today.

### Would not open

The Birmingham thesis on Icelandic farming, which values every animal in cows, is behind a bot check, and has to be read by hand. Farber's Chicago thesis on Babylonian prices came through as unreadable data. Its extract has an ox at 12.6 shekels on average, over 21 sales ([thesis](https://knowledge.uchicago.edu/records/nzeh6-a4a58/files/Farber_uchicago_0330D_15759.pdf?download=1) [S]).

## 33. Twenty-seventh pass (2026-12-28): a sheep today, and does the route hold up?

Section 32 lacked a price for today. **There is one now,** so an old herd can be turned into modern money. The table has 170 rows.

### Today's prices

| Where | Sheep | Cattle | Source |
| --- | --- | --- | --- |
| England and Wales, late October 2026 | figures left out: under licence | | [AHDB market wrap](https://ahdb.org.uk/news/weekly-cattle-and-sheep-market-wrap) [S] |
| England and Wales, early July 2025 | figures left out: under licence | | [AHDB](https://ahdb.org.uk/news/england-s-cattle-and-sheep-populations-hit-record-lows-beef-and-lamb-market-update) [S] |
| United States, 1 January 2004 and 2005 | $119 and $130 | $818 and $916 | [Department of Agriculture, April 2005](https://esmis.nal.usda.gov/sites/default/release-files/02870v85d/bz60cz79r/2r36v1431/MeatAnimPr-04-28-2005.pdf), pp. 5, 9, 21 and 25 [P] |

- **The American series is still published.** Values a head for sheep and for cattle, by state and for the country, are in the February issue of _Agricultural Prices_ ([2025](https://esmis.nal.usda.gov/sites/default/release-files/c821gj76b/4742c537w/1831fg27k/agpr0225.pdf), [2024](https://esmis.nal.usda.gov/sites/default/release-files/c821gj76b/pn89ft785/mk61t561f/agpr0224.pdf) [S]). The figures were not read.
- **Its whole run,** 1866–2000, is table Da968–982 of the Millennial Edition of _Historical Statistics_, which is not free. The same figures to 1957 are in the free Census edition, series K 195–212, p. 290 ([PDF](https://www2.census.gov/library/publications/1960/compendia/hist_stats_colonial-1957/hist_stats_colonial-1957-chK.pdf) [P]). Its text layer is poor: only 1880 and 1908 could be read with any trust. **Section 34 has since read it from the page images.**
- AHDB's figures can't be published by the app (section 34). The United States' are free to use.

### Filling England's gap, and West Africa

- **England, 10th century:** a horse 120d, an ox 30d, a cow 20d, a sheep 5d ([Curtler](https://www.gutenberg.org/files/16594/16594-h/16594-h.htm), chapter I [P]). **1194:** an ox, a cow and a plough horse 4s each, a sheep 6d or 10d by its wool (the same [P]).
- **England and Wales, 1730s–1800s:** a stolen sheep was worth 4s in the 1730s and 40s, 5s by the 1770s and 10s in the 1800s ([_Agricultural History Review_ 56](https://www.bahs.org.uk/AGHR/VOLUMES/AGHR56.pdf) [S]). (Curtler’s 10s 6d, given here at first for the 18th century, is for the 17th: section 39.) At Chirk in 1788 breeds ran from 5s to 16s (the first [S]). So the breed alone can treble the price.
- **Zinder, 1851:** a sheep of the best kind 1,500 cowries, a cow 8,000, a riding ox 10,000 and the best horse 100,000 ([Richardson](https://www.gutenberg.org/files/18544/18544-h/18544-h.htm), vol. 2 [S]). The dollar was 2,500 at Kano. This gives cowrie money a second route to modern prices.

### A test: do sheep and the price index agree?

The app has price indices for England from 1209 and the United States from 1700. All derived:

| From | To | Sheep rose | The app's index rose |
| --- | --- | --- | --- |
| England, 1331–40 (20d) | 2026 (cull ewe, AHDB) | 1,540 times | 970 times (to 2025) |
| England, 1571–82 (92¼d) | 2026 | 335 times | 340 times |
| England, 1730s–40s (4s) | 2026 | 640 times | 160 times |
| United States, 1880 ($2.18) | 2005 ($130) | 60 times | 19 times |
| United States, 1908 ($3.87) | 2005 | 34 times | 21 times |

- **It is the right size,** within a factor of four over seven centuries. For places with no index or rate at all, that is worth having.
- **It is not a price index.** Sheep have become dearer against other goods since the 18th century, so the result comes out higher than the index does.
- **The animal grew.** A sheep of 1220–1300 weighed about 27.5 kg ([_Agricultural History Review_ 65](https://www.bahs.org.uk/AGHR/VOLUMES/AGHR65.pdf) [S]). Ewes of today's breeds are given as 55 to 90 kg ([one](https://en.wikipedia.org/wiki/Llanwenog_sheep), [another](https://en.wikipedia.org/wiki/Cotswold_sheep) [S]). By weight, then, the rise from 1331–40 would be half as great or less, so about 470–770 times (derived). That is below the index's 970, so the animal's size matters as much as its price.

**What the app should do with this:**

1. Offer it only when chosen, never as the automatic method.
2. Rate it D, and E where either end is a legal price, a range or a single sale.
3. Say in the explanation that a sheep then was often half the size.
4. Leave out horses, and prices of the best animals, at either end.
5. Take today's price from the Department of Agriculture, in dollars. **Any other modern money would go through it by the exchange rate,** which is a further step to show.

### An example

A Mongol's sheep at Urga in 1805 cost 1.2 taels. By this route a tael was worth about £100 of 2026 (derived, rounded), and by the ewe's price of 0.6 taels, twice that. The gap between those two is a fair picture of how rough the method is.

### Would not open

The Department of Agriculture's Bulletin 64, with every year from 1867 to 1907 ([record](https://ageconsearch.umn.edu/record/369110)), and the Paris copy of Richardson. Allen's paper on English farming, which has weights and prices of animals from 1300 to 1850, sits on a page that redirects without end. All three are to be read by hand.

## 34. Twenty-eighth pass (2026-12-28): the American series, read from the page

The user asked whether the American tables could be read from the scan. They could. **The yearly values a head are in a file of their own,** [2026-12-28-R-166-us-livestock-values.csv](2026-12-28-R-166-us-livestock-values.csv).

| Column | Years | Values |
| --- | --- | --- |
| Sheep | 1867–1970, then 1984, 1989, 1990, 1999, 2000, 2004–08 and 2021–26 | 120 |
| All cattle | 1867–1970, 1985–2018 and 2021–26 | 144 |
| Milk cows | 1867–1957 | 91 |

### Sources, as named in the file

- **HS1957:** [_Historical Statistics … to 1957_](https://www2.census.gov/library/publications/1960/compendia/hist_stats_colonial-1957/hist_stats_colonial-1957-chK.pdf), series K 195–212 (pp. 289–290) and K 226–227 (pp. 292–293) [P, from the page images].
- **HS1970:** [_Historical Statistics … to 1970_](https://www2.census.gov/library/publications/1975/compendia/hist_stats_colonial-1970/hist_stats_colonial-1970p1-chK.pdf), series K 564–582, page 71 of the PDF [P, from the page images].
- **NASS:** the Department of Agriculture: [_Agricultural Prices_, February 2026](https://esmis.nal.usda.gov/sites/default/release-files/795793/agpr0226.pdf), pp. 29 and 31, [February 2025](https://esmis.nal.usda.gov/sites/default/release-files/c821gj76b/4742c537w/1831fg27k/agpr0225.pdf) for 2024, and the report of April 2005 in section 33 [P].
- **TAMU:** [Texas A&M's table](https://agecoext.tamu.edu/wp-content/uploads/2016/06/USLivestock.pdf), credited to the Department [P]. **UNL:** [a University of Nebraska paper](https://digitalcommons.unl.edu/cgi/viewcontent.cgi?httpsredir=1&article=1008&context=ewdcc5) [S].

All values are for 1 January, at farm prices. The first three are works of the United States government.

### How it was checked

- Each figure to 1957 was read by eye from an enlarged image, then the images were read again by a program (Tesseract). They differ only where heavy print in the 1957 volume makes a 3 look like an 8.
- Those were settled against [the 1949 edition](https://www2.census.gov/library/publications/1949/compendia/hist_stats_1789-1945/hist_stats_1789-1945-chE.pdf) (series E 117–126, p. 101) for 1909–45, and the 1970 one for 1936–57.
- **A misprint in the 1957 volume:** it has cattle at $96.20 in 1946. That broke the usual ratio to milk cows, and the 1970 edition has **$76.20**, which is used. It also has 1956 as $88.10, not $88.00.
- **1951:** the 1970 edition's print is damaged and looks like $100.00. The 1957 volume's $160.00 is used.
- Milk cows had one printing only.

**Still to find** (section 35 has since filled some): sheep for 1971–83, 1985–88, 1991–2003 and 2006–23, and cattle for 1971–84 and 2017–23. The Department's _Final Estimates_ bulletins and each February's _Agricultural Prices_ should have them.

### The latest prices

On 1 January 2026 a sheep was worth **$257** and cattle **$2,409** a head.

**Use these for today, not the British figure.** The auction prices AHDB prints are the Livestock Auctioneers' Association's, shown [under licence](https://ahdb.org.uk/dairy-cattle-rearing-calf-prices), and the Association sells them [S]. So they are left out of the price table and of section 33.

### The test again, year by year

Rise to 1 January 2025, against the app's American price index (derived):

| From | Sheep | Cattle | Index |
| --- | --- | --- | --- |
| 1867 | 104 times | 97 times | 22 times |
| 1900 | 84 | 70 | 38 |
| 1925 | 26 | 58 | 18 |
| 1933 | 86 | 94 | 25 |
| 1950 | 14 | 15 | 13 |
| 1970 | 10 | 10 | 8 |

- **A single year can mislead by three times either way.** Against the index, sheep between 1867 and 1970 ran from 0.3 to 2.6 of their usual level, and cattle from 0.5 to 2.6. So one old price should be given as a range, not a figure.
- **Cattle are no better a measure than sheep.** Their rises differ by up to twice from the same year.
- **A head of cattle was worth 3 to 13 sheep,** 8 in the usual year, and a milk cow 5 to 18, usually 10. In 2026 it was 9.

### How much the animal grew

Allen's estimates for England ([Oxford copy](https://ora.ox.ac.uk/objects/uuid:3212cb9a-35d9-43aa-b5c0-02e4d1e58bd0/files/ma6dba41a0121516585b3797b76025a09), table 6, p. 34 [P]):

| | 1300 | 1500 | 1700 | 1750 | 1800 | 1850 |
| --- | --- | --- | --- | --- | --- | --- |
| Mutton from a sheep, lb | 20 | 25 | 30 | 52 | 60 | 70 |
| Wool from a sheep, lb | 1.4 | 2.0 | 3.3 | 3.5 | 3.5 | 4.5 |
| Beef from a cow or ox, lb | 208 | 225 | 260 | 400 | 500 | 700 |

**This allows a correction.** A sheep of 1850 was 3½ of 1300's by its meat and 3 by its wool (derived), and cattle grew as much. The app could offer "by the animal" and "by its weight". It would hold for England only.

### England in the 17th century

A full-grown sheep averaged 3s in the inventories of [Roath, by Cardiff](https://roathlocalhistorysociety.org/local-history/project-newsletters/vol-3-no-1-roath-probate-inventories-1600-1700-roath-keynsham-an-undated-rental-plasnewydd-presbyterian-church-early-history-notes-on-llanedeyrn/). At [Bicester](https://oxoniensia.org/volumes/1961-2/dannatt.pdf) in 1608–9 it was about 4s 2d, at [Up Nately](https://www.history.ac.uk/sites/default/files/hampshire-003_Up_Nately_and_Andwell_economic_history_11-03-13.pdf) in Hampshire about 3s 11d (both derived), and in the [Lake counties](https://www.bahs.org.uk/RuralHistory2010/Papers/Holt.pdf) 5s for a ewe and 6s for a wether, about 1623 [all S]. These are below Rogers's 7s 8d for 1571–82: he has sheep bought for the table, and an inventory has a whole flock, valued low. **Don't mix the two.**

## 35. Twenty-ninth pass (2026-12-28): a sheep in silver over four thousand years

The regions that still had no price: Babylonia, Byzantium, the Ottomans, Delhi, Song China and Spanish America. Each links livestock to a currency the app has. The table of prices now has 201 rows.

### What a sheep cost, in grams of silver

Derived with the app's own values for the year nearest, unless marked. Read the last column before relying on a row.

| When and where | Price | Silver | Kind of price |
| --- | --- | --- | --- |
| Third Dynasty of Ur, about 2100–2000 BCE | 1–1½ shekels | 8–13 g | accounts |
| Old Babylonian, about 1890–1590 BCE | 1.30 shekels | 11 g | average of sales |
| Thebes in Egypt, about 1290–1070 BCE | 2–3 copper _deben_ | 2–3 g | sheep or goat |
| Babylonia, 6th century BCE | 3.36 shekels | 28 g | mean of sales |
| Athens, 4th century BCE | 10–15 drachmas | 43–65 g | |
| Han frontier, 1st century BCE | 250 coins | 6 g | one sale |
| Roman Empire, 301 CE | 400 denarii | 22 g | highest legal price |
| Song border, 1025 | 500 coins | 21 g | a fine, commuted |
| Kaifeng, 1068–77 | 5,000 coins | 190 g | bought by the state |
| Hangzhou, 1156 | 13,800 coins | 160 g | for the palace |
| Delhi, 1303–16 | 10–12 _jitals_ | 2–3 g | highest legal price |
| England, 1331–40 | 20 pence | 25 g | average |
| Balkans, 1555 | 24–26 _akçe_ | 16–18 g | a traveller |
| Ottoman lands, 1570 | 28 _akçe_ | 19 g | average |
| Río de la Plata, 1626 | 4 reales | 13 g | |
| Dzungars, 1740s | 1–1.1 taels | 37–41 g | border trade |
| Kazakhs, later 18th century | ¾–⅘ bolt of cloth | 11–12 g | official rate |
| Urga, 1805 | 1.2 and 0.6 taels | 45 and 22 g | wether and ewe |

- **Twelve of the eighteen rows lie between 8 and 45 g**, from Sumer to Mongolia. That supports the method for a rough answer. It is not proof: the rows are the prices that turned up, not a sample.
- **Six fall outside.** Athens (43–65 g) and the Song cities are above; Egypt, the Han frontier (6 g) and Delhi are below. Likely reasons, all inferences: the sultan held Delhi's price down (section 39 doubts it), and the Song state was buying far from the pastures.
- **Within one country the place matters more than the century.** On the Song border a sheep cost a ninth of what it did in the capital (derived), and in the Tangut lands it could be had for a few _jin_ of tea in 1044 ([summary of Song prices](https://zhidao.baidu.com/question/1831050748416071980.html) [S]).

### Sources, region by region

- **Ur and Babylon:** [Ur III prices](https://www.researchgate.net/publication/338728671_The_structure_of_prices_in_the_neo-Sumerian_economy_II_the_woolsilver_price_ratio) [S], with cattle at about 25 shekels; [Farber's thesis](https://knowledge.uchicago.edu/records/nzeh6-a4a58/files/Farber_uchicago_0330D_15759.pdf?download=1) [S]; a [note on a Yale tablet](https://cairn.info/revue-d-assyriologie-2017-1-page-133.htm) [S]. As the state of Ur fell, sheep went from 14 to 30 shekels ([preprint](https://cdli.earth/articles/cdlp/9.0.pdf) [S]): **leave out the reign of Ibbi-Sin.** Under Cambyses a sheep was 7 shekels and an ox only 10 ([Sayce](https://www.gutenberg.org/files/25080/25080-tei/25080-tei.tei) [S]).
- **Byzantium, in gold:** a ewe ½–⅓ _nomisma_ in the 7th–8th centuries, a sheep ⅙ in the 11th, and ½ _hyperpyron_ in 1278; in 1155–56 a sheep was a thirteenth of a cow (Morrisson and Cheynet 2002, table 11 [S]). **Checked in section 36**, which corrects 1278 to ⅖–½. A draught horse was 12 _nomismata_ in the 10th century ([Cambridge abstract](https://www.cambridge.org/core/journals/byzantine-and-modern-greek-studies/article/abs/the-corps-of-overseers-of-the-equestrian-trade-market-of-constantinople-tenthtwelfth-centuries/59BA99AD1A536454AF40E998EC04D2FE) [S]).
- **Ottomans:** [Kiel 1987](https://isamveri.org/pdfsbv/D007414K/1987/1987_KIELM.pdf), pp. 117–118 [P]. His 18 _akçe_ for 1506 and 24 for 1540 are his own assumptions, so they are left out.
- **Delhi:** prices of Alauddin Khalji's market, from Barani, by Saksena ([Wikipedia](https://en.wikipedia.org/wiki/Market_reforms_of_Alauddin_Khalji) [P]), with 50 _jitals_ to the _tanka_. A milk cow was then about 14–19 sheep (derived).
- **Spanish lands:** a ewe 12 reales and a grown ram 26 in a [Castilian price list of 1627](http://www.historiadevillapalacios.es/04.10.arancelde1627.htm) [S], when the coinage was inflated; a ewe 4 reales and a cow 2 pesos in the [Río de la Plata](http://www.estudioshistoricos.org/edicion7/eh0706.pdf) [S]. In New Granada a sheep was half a gold peso, a cow 1–2 and a horse 5–10 ([yearbook](https://bffrepositorio.unal.edu.co/server/api/core/bitstreams/56134c7b-cd4f-4d9a-a30a-ff3b86942915/content) [S], no year seen).

### The American series, filled further

From February's _Agricultural Prices_ ([2024](https://esmis.nal.usda.gov/sites/default/release-files/c821gj76b/pn89ft785/mk61t561f/agpr0224.pdf), pp. 28 and 30; [2022](https://esmis.nal.usda.gov/sites/default/release-files/c821gj76b/6m312r739/kk91gp592/agpr0222.pdf), pp. 28 and 30) and the [report of April 2000](https://esmis.nal.usda.gov/sites/default/release-files/02870v85d/bv73c2952/bv73c296b/MeatAnimPr-04-27-2000.pdf), pp. 21 and 25 [P]:

- **Sheep:** 1999 $88, 2000 $95, 2021 $207, 2022 $220, 2023 $235.
- **Cattle:** 2021 $1,039, 2022 $1,112, 2023 $1,235. For 1999 and 2000 the report agrees with Texas A&M's table.
- **Still missing then** (section 36 fills a few): sheep for 1971–83, 1985–88, 1991–98, 2001–03 and 2006–20; cattle for 1971–84 and 2017–20. The Department says they are in [_Meat Animals, PDI – Final Estimates_](https://esmis.nal.usda.gov/publication/livestock-operations-final-estimates).

### For the design

The usual range, 8–45 g, is about five or six times from low to high. The six rows outside it stretch the whole table from 2 to 190 g. So the app could give the answer as a band, from the place's own price at one end and that usual range at the other. Where a place has no price of its own, **the band alone, 8–45 g of silver a sheep, is a fair stand-in at tier E.**

## 36. Thirtieth pass (2026-12-28): Byzantium checked, and France and Egypt added

### The Byzantine table, from its publisher

[Dumbarton Oaks' copy](http://www.doaks.org/resources/publications/doaks-online-publications/economic-history-of-byzantium/ehb39-prices-and-wages) of Morrisson and Cheynet, table 11 (pp. 839–841) [P], read as extracted text. **The columns run together there too, so rows are still matched by order.** It confirms three of the four sheep prices in section 35. The fourth, ½ _hyperpyron_ in 1278, may belong with ⅖ on the next line, so use ⅖–½ for 1278–81. Someone should look at the printed page.

| When | Animal | Price | Silver (derived) |
| --- | --- | --- | --- |
| 7th–8th centuries (Egypt) | ewe | ⅓–½ _nomisma_ | 12–18 g |
| 10th century | ox or cow | 3 _nomismata_ | |
| 11th century | sheep; lamb | ⅙; ⅒ _nomisma_ | 8 g; 5 g |
| 1278–81 | sheep | ⅖–½ _hyperpyron_ | 11–14 g |
| 1300 and 1302 | ewe | ⅓ and ⅖ _hyperpyron_ | 9–11 g |
| 1321 | ox | 4 _hyperpyra_ | |

- Silver uses the app's gold content and its ratio of gold to silver for the nearest year. That ratio moves between 8½ and 13½ to one, so the last column is good to about a third.
- **Leave out the cattle of 1271–1300**, from 9 to 55 _hyperpyra_: pairs, plough oxen and single beasts are mixed. The sources named Marcello, Pizolo and Brixano are, I think, notaries of Venetian Crete. If so, their _hyperpyron_ was a local unit, worth less than the coin (inference, to be checked).

### France

| When | Sheep | Ox or cow | Source |
| --- | --- | --- | --- |
| 13th century | 3.60 francs, 16 g | 37 francs, 167 g | d'Avenel |
| Early 17th century | about 7 francs (the extract stops there) | 56 francs, 252 g | d'Avenel |
| Paris, about the 1630s | 4 _livres_, 39–44 g | 24 _livres_ | d'Avenel's _Richelieu_, year to be checked |
| Pyrenees, 18th century | about 5½ _livres_, 24 g | 5 or 6 times a sheep | [Une société marchande](https://books.openedition.org/pumi/11115?lang=en) |

- All [S]. D'Avenel's francs here are silver, 4.5 g each (inference from his word _intrinsèquement_). [His book](https://fr.wikisource.org/wiki/Paysans_et_Ouvriers_depuis_sept_si%C3%A8cles/03) refused the tool. It is long out of copyright and gives averages by period, so **it could supply a French series on its own.** Historians have found faults in his averages: tier C at best.

### Egypt

- **A sheep at 1¼ dinars** in an 11th-century list from the [Cairo Geniza](https://dpul.princeton.edu/coins_geniza/feature/1-nizari-dinar-and-ahiri-dirham-11th-century-ce) [S]: about 64 g of silver (derived).
- **About one dinar a head** when the alms-tax on sheep in the Fayyum was taken in cash, about 1245 ([Rural Society in Medieval Islam](https://projects.history.qmul.ac.uk/ruralsocietyislam/database/taxes-and-fees/) [P]; the page does not give the year): about 45 g (derived). These link sheep to the app's Fatimid and Ayyubid dinars.

### The usual range still holds

With these eight, the table in section 35 has 26 prices, and **19 of them lie at 8–45 g of silver** (derived). The Geniza sheep is outside it, above. The two Egyptian prices in dinars are at or over the top, so Egypt may simply have been dear.

### The American series

- **Added:** sheep for 2006 ($141), 2007 ($134) and 2008 ($138); cattle for 2017 ($1,109) and 2018 ($1,146). It now has 120 values for sheep and 144 for cattle.
- **A trap in the bulletins.** Their summary tables give each year's value for 1 January of the _following_ year. The [2003–07 bulletin](https://esmis.nal.usda.gov/sites/default/release-files/k930bx04x/n296x262m/hh63t017w/meatanimalprod_Meat_Animals_Production__Disposition__and_Income_-_Final_Estimates__2003-07.pdf), p. 4 [P], prints $119 beside 2003, which is January 2004. Moved by one year, all five cattle values match Texas A&M's, and both sheep values we already had. The [2013–17 bulletin](https://esmis.nal.usda.gov/sites/default/release-files/k930bx04x/q237j272j/f4752s627/meatsb19.pdf), pp. 8–25 [P], works the same way.
- **Still missing:** sheep for 1971–83, 1985–88, 1991–98, 2001–03 and 2009–20; cattle for 1971–84, 2019 and 2020.
- **Where they are:** Statistical Bulletins 598 (1970–74), 660 (1975–78), 724 (1979–82), 805 (1983–87), 907 (1988–92), 959 (1993–97) and 995 (1998–2002). No copy turned up online. The Department's [review of 2011](https://esmis.nal.usda.gov/sites/default/release-files/sx61dm30x/st74ct34d/xs55mg16m/ShpGtInd-08-09-2011.pdf) has sheep from 1987 to 2011, but only as a chart (graph 11), so nothing is taken from it.

### Leads, not used

- **The Cape, 1718–1812:** a [price index from more than 200,000 auction sales](https://link.springer.com/article/10.1007/s11698-026-00339-9) [S]. [A related paper](https://www.researchgate.net/publication/399731881_Colonial_Elites_in_The_Eighteenth-Century_Cape_Colony) [S] uses yearly medians for cattle and sheep. **Found, and open: see section 37.**
- **The Slave Coast, 18th century:** a sheep at 1,600–2,000 cowries ([Cgb](https://blog.cgb.fr/cauris-et-traite-negriere-au-xviiie-siecle,7227.html) [S]). At Zinder in 1851 it was 1,500 (section 33).
- **Foggia, 1835:** old ewes at 3.40–4 ducats ([Manganofoggia](https://manganofoggia.it/lantica-fiera-di-foggia/) [S]). It may be the price of a pair.
- **Nothing usable** for Mughal India, medieval Italy or Japan. Japan kept hardly any sheep, so it would need cattle.

## 37. Thirty-first pass (2026-12-28): a century of prices at the Cape

### The Cape Colony, 1718–1813

**The best livestock series found so far, and it can be published.** Stellenbosch University's [Cape Historical Data Repository](https://github.com/leapstellenbosch/cape-historical-data) (version 1.2, 4 November 2026) gives the median and mean price of each kind of animal sold at estate auctions, by year, in rixdollars [P]. The licence is CC BY 4.0. The livestock is copied, unchanged, to `2026-12-28-R-166-cape-livestock-prices.csv`: 86 years of sheep, 88 of cattle and 86 of horses.

| Years | Sheep, rixdollars | Cattle, rixdollars | A sheep in silver |
| --- | --- | --- | --- |
| 1720s | 1.86 | 15.0 | 43 g |
| 1730s | 0.79 | 9.7 | 18 g |
| 1740s | 0.46 | 5.0 | 11 g |
| 1750s | 0.36 | 3.8 | 8 g |
| 1760s | 0.47 | 6.3 | 11 g |
| 1770s | 0.34 | 4.3 | 8 g |
| 1780s | 0.91 | 8.1 | 21 g |
| 1790s | 0.91 | 6.7 | 18 g |
| 1800s | 1.58 | 14.3 | 29 g |
| 1810–13 | 0.90 | 14.0 | 14 g |

- Each figure is the median of the decade's yearly medians (derived).
- **The usual range holds:** the sheep is within 8–45 g of silver in 71 years of 86, with a lowest year of 4 g and a highest of 60 g (derived). This is the first test on a full run of years, not on prices that happened to turn up.
- **Cattle to sheep:** about 11 to one, and between 5 and 22 in single years (derived). "Cattle" lumps calves, cows, oxen and bulls.
- **Silver, before 1782:** 48 stuivers at 9.61 g to the guilder of 20, so 23.1 g a rixdollar (derived). [A study of the Cape's money](https://econrsa.org/wp-content/uploads/2022/06/working_paper_511.pdf), pp. 7 and 20 [P], has it at 5 shillings until 1770, which would be about a fifth more. From 1782 it was paper, and the app's own rate to the pound is used.
- **For the app:** `X-ZAR`, the Cape rix-dollar, starts in 1782. These prices would let it reach back to 1718 as a unit of account, if the owner wants that.
- **To cite:** Walters, Schoots and Fourie 2026, _Cliometrica_, [doi:10.1007/s11698-026-00339-9](https://doi.org/10.1007/s11698-026-00339-9), and the release, [doi:10.5281/zenodo.23935169](https://doi.org/10.5281/zenodo.23935169). Check on Zenodo that this DOI is version 1.2's.

### Virginia, 1738–1788

Colonial Williamsburg's report on provisioning the Chesapeake's towns has a table of yearly prices in Virginia currency, the app's `X-VAC` ([appendix 5](https://research.colonialwilliamsburg.org/DigitalLibrary/view/index.cfm?doc=ResearchReports%5CRR0404.xml&highlight=), pp. 362–386 [P]).

- **Sheep, in pounds:** 1743 0.250, 1744 0.347, 1752 0.350, 1762 1.025, 1764 1.000, 1772 0.556, 1777 0.676. In silver 23–32 g in the first three years, then 50–75 g (derived). The later ones may be fat town sheep.
- **Cattle, in pounds:** a cow 1.275 in 1742; a cow and calf 1.800, 2.917 and 4.334 in 1744, 1767 and 1772; a beef animal 3.000 in 1774–76.
- It also has lambs, hogs, steers and mutton by the pound. An appraisal of [1757](https://research.colonialwilliamsburg.org/DigitalLibrary/view/index.cfm?doc=Probates%5CPB01573.xml&highlight=) [S] agrees with it: sheep at 7 shillings (0.350), cows at 26.
- **Terms of use not checked.**

### France, more of d'Avenel

From the extracts of his articles of 1896 ([part 3](https://fr.wikisource.org/wiki/Paysans_et_Ouvriers_depuis_sept_si%C3%A8cles/03), [part 4](https://fr.wikisource.org/wiki/Paysans_et_Ouvriers_depuis_sept_si%C3%A8cles/04)) [S], average price of an ox, cow or bull in francs of silver: 24–53 in 1301–1400; 56 under Henri IV; 84 under Louis XIV, falling to 69 at the end of his reign; 105 at the end of Louis XV's; 140 at the Revolution. A sheep was worth 20 litres of wheat in the mid-15th century. The [scan of volume IV](https://archive.org/stream/histoireconomi04avenuoft/histoireconomi04avenuoft_djvu.txt) opens, but it is long and its first part holds only salaries.

### Korea

An ox cost about 20 _yang_ in ordinary times. The royal secretariat's diary for 1775 says it used to be no more than 10 and was then about 30, with rice at 4–6 _yang_ a _seok_ in 1794 ([a book on old Seoul](https://bm.bookzip.co.kr/00.asp?app=&b=585&c=184) [S]; the page refused the tool). The app has the _yang_ as `X-KRJ`. No sheep were kept, so Korea and Japan need cattle.

### A check on the American series

A [note of April 1890](https://www.ncbi.nlm.nih.gov/pmc/articles/PMC9312687/) [S] on the Department's own report puts a milk cow at $22.14. Our table, from the later volume, has $22.30. The small gap is what one would expect from revised estimates (inference).

### Nothing found

Mughal India (the _Ain-i Akbari_ lists prices of animals, but only modern pages came up), medieval Italy, and Japan apart from one breeding cow at 2,750 _monme_ of silver, which was famous for its price.

## 38. Thirty-second pass (2026-12-28): Poland and Russia, and where the long series are

| When and where | Animal | Price | Silver (derived) |
| --- | --- | --- | --- |
| Kraków, 1369–72 | ox | [48–73 _grosze_](https://wielkahistoria.pl/ceny-w-czasach-kazimierza-wielkiego-sredniowiecze-xiv-wiek/) [S] | 71–108 g |
| Kraków, 1412 | ram; ox | [5; 44 _grosze_](https://genealogia.okiem.pl/artykul/35041/sila-nabywcza-wartosc-pieniadza-polskiego) [S] | 7 g; 61 g |
| Poland, 1505–50 | ox | [1.7–5.95 _złote_](https://histmag.org/Ile-to-kosztowalo-w-Polsce-Jagiellonow-29569) [P], after Rybarski | 39–137 g |
| A Russian monastery, 16th–17th centuries | sheep | [20–60 _dengi_](http://moscowstate.ru/osobennosti-fiksatsii-prodazhi-i-pokupki-skota-i-loshadej-v-prihodnyh-i-rashodnyh-knigah-kirillo-novoezerskogo-monastyrya-xvi-xvii-vv/) [S], eight cases | 5–14 g |

- **Cheap sheep in the east:** the Kraków ram and the lower Russian prices are just under the usual 8–45 g.
- The full series for Poland are in Pelc (Kraków, 1369–1600) and Hoszowski (Lwów); for Russia, in Mankov (16th century) and Hellie (17th).

**England, 1582–1867: nothing by the head in this pass** (section 39 has some). [Clark's price history](https://faculty.econ.ucdavis.edu/faculty/gclark/papers/Agprice.pdf) [P] has beef and mutton by the pound from 1550, and warns that the animals grew, which is why he leaves prices of whole animals out. That is the same limit this method has.

**Spreadsheets to open by hand.** The tool can't read them, and none says whether it has livestock:

- [Davis's list](https://gpih.ucdavis.edu/Datafilelist.htm) [P]: Maryland 1675–1776, Massachusetts 1630–1883, Moscow 1553–1851, Istanbul 1469–1914, Spain 1351–1800, Peru 1627–1822 and India 1595–1930 are the likeliest. No terms of use are stated on its front page.
- Allen and Unger's database: an [extract of 109,049 prices](https://whatitcostbackthen.com/price-database) [P] says it is CC BY-SA 4.0.

## 39. Thirty-third pass (2026-12-28): five and a half centuries of France, and England's gap

### France, 1251–1800

**The longest series yet.** D'Avenel's own table of averages, by quarter-century, in his [_Histoire économique_, volume IV](https://archive.org/stream/histoireconomi04avenuoft/histoireconomi04avenuoft_djvu.txt) (Paris, 1898) [P]. The prices behind it are on pp. 75–130. The book is out of copyright.

| Years | Ox or cow, francs | Sheep, francs | A sheep in silver (derived) |
| --- | --- | --- | --- |
| 1251–1300 | 46.50 | 4.50 | 20 g |
| 1301–1325 | 52.70 | 3.50 | 16 g |
| 1326–1350 | 37.00 | 5.50 | 25 g |
| 1351–1375 | 49.60 | 4.20 | 19 g |
| 1376–1400 | 23.70 | 4.30 | 19 g |
| 1401–1425 | 30.00 | 3.40 | 15 g |
| 1426–1450 | 38.20 | 3.80 | 17 g |
| 1451–1475 | 20.00 | 2.00 | 9 g |
| 1476–1500 | 22.00 | 1.50 | 7 g |
| 1501–1525 | 31.00 | 4.00 | 18 g |
| 1526–1550 | 43.00 | 5.00 | 22 g |
| 1551–1575 | 46.50 | 4.00 | 18 g |
| 1576–1600 | 56.30 | 7.50 | 34 g |
| 1601–1625 | 56.00 | 6.30 | 28 g |
| 1626–1650 | 64.00 | 6.30 | 28 g |
| 1651–1675 | 85.00 | 7.50 | 34 g |
| 1676–1700 | 83.00 | 7.70 | 35 g |
| 1701–1725 | 69.00 | 7.00 | 32 g |
| 1726–1750 | 67.00 | 6.20 | 28 g |
| 1751–1775 | 105.00 | 6.50 | 29 g |
| 1776–1800 | 140.00 | 11.00 | 50 g |

- **19 of the 21 sheep prices lie at 8–45 g of silver.** The two outside are only just so: 7 g in 1476–1500 and 50 g at the Revolution.
- **An ox or cow was worth about 10 sheep,** and between 5½ and 16 (derived).
- **The scanned text is noisy.** The cattle agree with seven averages he gives in his articles of 1896 (sections 36 and 37). The sheep have fewer checks. Read the printed table before using any of it.
- **The unit is inferred.** The table says only francs. In the articles he turns 3 _livres_ of the 1540s into 10 francs "intrinsèquement", which fits francs of 4.5 g of silver (derived).
- Later historians have faulted how he averaged prices from different places: tier C at best.

### England, 1541–1776

From [Curtler](https://www.gutenberg.org/files/16594/16594-h/16594-h.htm), appendix I, after Thorold Rogers, and chapters XI and XIV [P]:

| Years | Sheep | Cow | Ox |
| --- | --- | --- | --- |
| 1541–82 | 3s to 4s 6d | 32s | 55s |
| 1583–1700 | 10s 7d | 60s | 100s |
| 1712, Hampshire | 8s | 65s | |

- **A correction.** Section 33 and the price table had Curtler's sheep at 10s 6d and his horses at £5–15 as prices of the 18th century. **They are for the 17th.** Both are now right.
- Arthur Young, about 1776: sheep at [7–10s in Shropshire](https://www.visionofbritain.org.uk/travellers/Young/3) and [3s 6d to 5s 6d on the Welsh mountains](https://www.visionofbritain.org.uk/travellers/Young/1) [S].
- An English sheep of 8–10s was 45–59 g of silver (derived): over the usual range. English sheep were large, and dear, by then.
- **Still missing:** about 1800 to 1867, but for stolen sheep (section 33). Section 40 has a few.

### India was cheaper, so the usual range should not be used there

- **Bengal, 1346:** a fat ram for 2 _dirhams_, a quarter of a silver _dinar_, and a milk cow for 3 _dinars_ ([Ibn Battuta](https://collectivestudioltd.com/research/bangladesh/bengal-sultanate), Gibb and Beckingham's translation, vol. 4, pp. 867–868 [P], as cited there). That is 3 g and 34 g of silver, taking his _dinar_ as the _tanka_ (derived).
- That matches Delhi's 2–3 g a sheep in 1303–16 (section 35), which I had put down to the sultan's price controls. Bengal had none that I know of. **So Indian sheep were simply cheap in silver.**
- Linschoten has a cow or ox at about a third of a rupee in 1583–90 ([a study of wages](https://ebrary.net/138280/sociology/basic_food_clothing_housing) [S]).
- **For the app:** where India has no price of its own, use 2–3 g a sheep, not 8–45 g.

### A warning from Australia

In New South Wales a sheep fetched 35 shillings in 1839 and sixpence in 1843 ([Shann](https://gutenberg.net.au/ebooks13/1300861h.html), chapter VII [S]): seventy times less in four years, in one place. New colonies with more sheep than buyers need their own yearly prices, or none.

### Leads

- New Zealand's statistics for 1860 have average prices of livestock by province ([table 31](https://www3.stats.govt.nz/historic_publications/1860-statistics-nz/1860-statistics-nz.html)), not reached.
- Roman Egypt: a sheep at 120 drachmas in 110 CE ([table of prices](https://rsc.byu.edu/new-testament-history-culture-society/cares-world) [P], after Drexhage, p. 303). The same papyrus is cited for a cow at the same price, so one of them is probably wrong: left out.

## 40. Thirty-fourth pass (2026-12-28): Florence, and where the silver range stops working

### Florence, 1294–1302

From notaries' registers ([Panella](https://www.e-theca.net/emiliopanella/remigio/8254.htm) [P]), in the app's Florentine lira, `X-XFL`:

- a sheep about 1 lira in 1302: 19 g of silver (derived), in the middle of the usual range;
- an ox 15 lire in 1294 and 15¼ in 1298, and a cow 15¼ in 1295 and 13 in 1302: 250–310 g (derived), or 13 to 15 sheep.

### Britain and Ireland after 1780: sheep leave the range

| When and where | Sheep | Silver (derived) |
| --- | --- | --- |
| Suffolk, 1788 | ewes 8–9s, wethers 10–11s ([Fussell](https://suffolkinstitute.pdfsrv.co.uk/customers/Suffolk%20Institute/2014/01/10/Volume%20XXVI%20Part%202%20%281953%29_Some%20land%20and%20produce%20prices%20in%20late%2018th%20century%20Suffolk%20G%20E%20Fussell_137%20to%20143.pdf), p. 139 [P]) | 45–61 g |
| Ipswich, 1802 | 12–27s (the same; perhaps lambs) | not derived: paper pound |
| Weyhill, probably 1821 | ewes 32–36s ([Cobbett](https://www.oldhampshiremapped.org.uk/hantsgaz/hantsgaz/s0007634.htm) [P]) | 178–201 g |
| Weyhill, probably 1822 | ewes 16–20s asked (the same) | 89–111 g |
| Ireland, 1845 | 20–42s ([Goodspeed](https://ora.ox.ac.uk/objects/uuid:461a1012-5432-4bbe-b4a7-8d69b1c9cff3/files/ma2d647fcfe945b42cff8a3a5d2c9f1e3) [S]) | 111–234 g |

- **So the range of 8–45 g holds up to about 1780, and not after it in Britain and Ireland.** Sheep were bigger by then, and demand for meat was greater (inference). England was already a little over it in the 17th century, at 59 g (section 39).
- **For the app:** use the range as a stand-in only before about 1780, and never for India (section 39). After that, a place needs its own prices.
- Cobbett's farmers saw the price of a ewe halve in a year. One year's price is a poor guide.
- The silver is at the pound's coin value of 111.4 g.

### Smaller finds

- **New South Wales, 1851:** 2s for a sheep, 3s 10d to 5s for a wether ([a manuscript survey](https://transcripts.sl.nsw.gov.au/page/volume-01-production-and-resources-northern-and-western-districts-new-south-wales-1854-ca-539) [S]). **New Zealand, about 1892:** sheep 10s, cattle £4 10s, horses £9 10s ([yearbook](https://www3.stats.govt.nz/new_zealand_official_yearbooks/1893/nzoyb_1893.html) [S]).
- **Mexico, 1718–19:** a sheep on the hoof fell from 2 pesos to 15 reales ([a thesis on Zacatecas](http://ricaxcan.uaz.edu.mx/jspui/bitstream/20.500.11845/1499/1/Ana%20%20Guillermina%20G%C3%B3mez%20Murillo.pdf) [S]): 46–49 g (derived).
- **Japan, 1883:** a horse averaged 7.96 yen in Okayama, the price of 1.3 _koku_ of rice ([prefectural history](https://okayama.lin.gr.jp/tosyo/history/2-5-1-52.htm) [P]).

### Leads and dead ends

- **The United States before 1867.** [Towne and Rasmussen](https://www.nber.org/system/files/chapters/c2480/c2480.pdf) [P] have prices by the hundredweight for 1800–60 (sheep $1.83 in 1800, $4.20 in 1860), pp. 283–285, and say that they worked out values by the head. Those were not in the text the tool could read.
- **An ox in Edo Japan** at 8 _kanmon_ of coin, in a study of Okayama ([_Journal of the Agricultural History Society of Japan_ 49](https://www.jstage.jst.go.jp/article/joah/49/0/49_KJ00009962022/_pdf/-char/en) [S]). The site does not allow tools: read it by hand for the year.
- **Whetham's _Livestock Prices in Britain, 1851–93_** gives index numbers, not prices, by its extract [S]. Barrington's review of Irish prices from 1840 does the same.
- Nothing usable for Persia.
