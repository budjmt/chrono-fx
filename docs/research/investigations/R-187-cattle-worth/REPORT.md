# R-187: How a cow's worth changed within each society (research report, 2027-01-01)

For ChronoFX, task R-187 from [BACKLOG.md](../../BACKLOG.md#r-187). Asked for by the user: carry each cattle money's value to its years without one by evidence from its own society, not by England's or America's drift.
Researched by: Claude Code (Claude Opus 5.6), with three research subagents (Ireland, Wales and Scotland; Greece, Rome and Egypt; India). The pages behind every value used in the app were checked again by the main session, as listed under "How it was checked".

**Derived** marks arithmetic of mine. "An animal" is a cow or an ox, as the source has it.

## Findings

1. **Silver misleads over long spans.** An ox at Athens went from 22 g of silver in 594 BCE to about 330 g around 363 BCE, 15 times as much. In wheat it rose about 3 times. An Irish cow went from 21 g in 1106 to 80 g in 1295.
2. **Grain holds better where both are known far apart.** In Babylonia an animal was worth about 1,500 litres of barley around 2050 BCE, 1,580 around 1665 BCE and 1,620 around 547 BCE, while its price in silver nearly doubled.
3. **England is an exception until about 1540.** There silver held an ox's worth better than wheat did, over 100 to 200 years. Then silver lost its value, and grain was the better guide.
4. **Filling between two known values works much better than carrying one.** See the test below.
5. **Two values in the app were wrong**, and are corrected: Ireland's link of 1497, and India's price.
6. **No single drift fits all.** Each society moved at its own pace, as the user expected.

## What an animal was worth

Grain is wheat unless marked. All grams, litres and ratios are derived.

| Place | Date | One animal | Silver | Grain | Source |
| --- | --- | --- | --- | --- | --- |
| Babylonia | c. 2050 BCE | about 5 shekels | 42 g | 1,500 l barley | Englund 2012, p. 458 |
| Babylonia | 1683–1647 BCE | ox 10.23, cow 5.50 shekels | 66 g | 1,580 l barley | Farber 2021, pp. 92–93; Jursa 2010, p. 630, for barley |
| Babylonia | 556–539 BCE | 9 shekels | 75 g | 1,620 l barley | Jursa 2010, p. 574 |
| Athens | 594 BCE | ox, 5 drachmas | 22 g | 2.7 hl | Plutarch, _Solon_ 23 |
| Athens | c. 414 BCE | ox, 50 drachmas, restored | 215 g | 4.1–4.4 hl | Pritchett 1956, p. 257 |
| Athens | 377–350 BCE | 70–90 drachmas | 300–390 g | 6.2–9.5 hl | The app's sources |
| Delos | 190–169 BCE | 70–120 drachmas | 300–520 g | 3.7–10.6 hl | Pritchett 1956, p. 257 |
| Roman Egypt | 124 and 128 CE | cow, 100 and 62 drachmas | 55 g | 4.3 and 2.0 hl | P.Sarap. 10 and 11 |
| Roman Egypt | 225 CE | 300 drachmas | not worked out | 5.8–9.7 hl | SB XII 11152 |
| Roman Egypt | 346 CE | cow, 600 talents | not worked out | 4.7 hl | P.Abinn. 60 |
| Ireland | 7th–8th c. (law) | 1 ounce | 28 g | | Kelly 1997, p. 587 |
| Ireland | 1106 | ¾ ounce | 21 g | | Annals of Ulster |
| Ireland | 1295–1314 | 5 shillings | 80 g | 1–1.8 crannocs | Justiciary rolls |
| Ireland | 1460–1483 | 5 shillings Irish | 43 g in 1460, 35 g in 1475 | | Dublin wills |
| Wales | law, to 1284 | 60 pence | 80 g | | Welsh laws |
| Wales | 1295 | 5 shillings | 80 g | | Ruthin court roll, p. 4 |
| Scotland | law, 1124–1304 | 48 pence | 64 g | | Brets and Scots |
| Scotland | 1264–1266 | 60 pence twice, 36 once | 80 and 48 g | | Exchequer Rolls I, pp. 4, 11, 16 |
| England | 1263–1270 | ox, 123 pence | 166 g | 6.2 hl | Rogers, by the app |
| England | 1571–1582 | ox, 1,030 pence | 494 g | 13.2 hl | Rogers, by the app |

**The kind of animal matters as much as the date.** In Diocletian's edict an ox costs 2.5 times a cow. Single oxen in Babylonia ran from 4.5 to 48 shekels, and three cows sold in Egypt within four years ran from 62 to about 100 drachmas.

## The test

England has an ox price and a wheat price for every decade from 1263 to 1582 ([england-ox.csv](data/england-ox.csv)). So a carried value can be compared with the real one ([england-test.py](data/england-test.py)). "Typical" is the median. 1.20 means 20% too high or too low.

| Method | Years | In silver: typical / nine in ten / worst | In wheat: typical / nine in ten / worst |
| --- | --- | --- | --- |
| Carry one value | 50 | 1.18 / 1.69 / 2.18 | 1.23 / 1.46 / 1.71 |
| | 100 | 1.21 / 1.39 / 3.33 | 1.38 / 1.63 / 1.88 |
| | 200 | 1.16 / 1.94 / 2.41 | 1.81 / 1.95 / 2.65 |
| Fill between two values | 50 | 1.15 / 1.36 / 2.05 | 1.13 / 1.35 / 1.55 |
| | 100 | 1.16 / 1.45 / 2.23 | 1.12 / 1.34 / 1.66 |
| | 200 | 1.22 / 1.72 / 2.52 | 1.14 / 1.35 / 1.57 |

England's series is one kind of animal from one kind of record. Elsewhere a law is set beside a court or a sale, so the real errors will be larger.

## What is proposed (the user decides)

For a cattle money in a year without a value, at tier E:

1. **Fill between two values of the same society, up to 200 years apart.** Only Ireland has such gaps: 1107–1294 and 1315–1459.
2. **Carry its first or last value up to 50 years beyond.** Greece 644–595 BCE, Iran 451–500, India 350–301 BCE and 401–450, Ireland 1484–1500.
3. **Use silver for both.** None of these has a grain price of its own at both ends. Where one is found, use grain.
4. **Give no value beyond that.** "In cattle" still works there, as it counts animals: Greece 750–645 BCE, India 1000–351 BCE and 451–600, Iran 224–450.

Why 50 years and not 100: Athens's ox rose 10 times in silver in the 180 years after 594 BCE. At that pace a value is nearly 2 times out after 50 years and 3.6 times after 100 (derived).

## What was corrected in the app

- **Ireland, 1497.** The app had a cow for a shilling, from Kelly's shortened quotation (p. 598). The annal has "the milch-cow, for two in-calf cows and for a shilling or more", in a "very great, grievous famine" (_Annals of Ulster_ III, p. 423, on the page image). It isn't a rate. The link is now to Irish money in 1471, at 5 shillings a cow.
- **India.** R-181 took 32 paṇas for a cow from a "Kātyāyana" whom Kane quotes, and dated it by the jurist of that name, 301–600. The same words open the _Mūlyādhyāya_, a ritual list of money for priests in place of animals. The _Smārtollāsa_ (p. 56, page image) credits that list to "the great sage Kātyāyana". Kashikar (1994, p. 54, page image) puts it in "the medieval period, from the tenth century A. D. to the sixteenth". That Kane means the same text is an inference, from the same words. The value is withdrawn.
- **India's new value** is an ox at 12 kahāpaṇas: 24 for a pair, in Jātaka 257. It is a story, dated only to 300 BCE – 400 CE, and the metal is disputed. Taken as silver, 40 g, E. C. Rhys Davids thought the common coin was bronze (_JRAS_ 1901, p. 878). Twelve of 9.48 g would be about a gram of silver at 120 to 1 (derived), far below any other price of an ox here.

## What was added

- **Ireland:** 5 shillings in 1295–1314 (C) and 1460–1483 (D). The entries are in [irish-cow-prices.csv](data/irish-cow-prices.csv): 59 from the rolls, median 60 pence, and 44 from the wills, median 58.8.
- **Wales and Scotland:** prices of real cows, as a check on the laws' values. They agree.
- **Cattle, by the head:** Babylonia 1683–1651 BCE and 556–539 BCE, Delos 190–169 BCE and Roman Egypt 124–128 CE, all D. The first ends in 1651, where the Hittite laws' price begins.

## How it was checked

- **On page images:** the annal of 1497; the justiciary rolls I, pp. 8 and 31, II, pp. 20 and 165, and III, p. 301; the Dublin will, p. 94; Ruthin, p. 4; the Exchequer Rolls I, pp. 4, 11 and 16; Kashikar, p. 54; Pran Nath's text of the _Mūlyādhyāya_ (1929, appendix A); the _Smārtollāsa_, p. 56.
- **As text:** Farber, Jursa, Pritchett p. 257, the Jātaka, Rhys Davids, and the papyri in the Heidelberg catalogue.
- **Less certain:** most of the 103 Irish entries were read only in archive.org's search text. Where a fraction of a mark was garbled, half a mark is assumed, and the file says so. Entries with calves, mixed lots or unclear figures were left out.
- **Not checked by the main session:** the prices of Egypt in 153–152 BCE and 115 CE, Cos, Lusitania, and early Rome by Plutarch. None is used.

## Dead ends

- **Iran:** the Talmud's oxen at 100 and 200 zuz are round sums in legal examples. Gariboldi (2017) on the Tabaristan documents and Weber (2020) have no price of cattle. The Encyclopaedia Iranica refused the request.
- **India:** no inscription found gives money for a cow. The _Arthaśāstra_'s 2 paṇas (III.16) is a fee for reclaiming a lost animal. The _Mūlyādhyāya_ also prices a maidservant; that line is not used or quoted.
- **Rome:** no price found between the 5th century BCE and 301 CE.
- **Before 594 BCE in Greece:** no price in metal. Pollux has two drachmas an ox at a Delian festival, without a date.
- **papyri.info** has a bot check. A subagent's script made 18 requests before it was noticed, and then stopped.

## What would settle more

- Ireland, 1107–1294: the Irish Pipe Roll of 14 John; Lucas, _Cattle in Ancient Ireland_; Kelly, pp. 587–598 in full.
- Scotland: Gemmill and Mayhew, _Changing Values in Medieval Scotland_.
- Iran: Sperber, _Roman Palestine 200–400: Money and Prices_; Weber's editions of the Pahlavi documents from Qom.
- Egypt: Drexhage (1991), pp. 303 f.; Johnson (1936), about pp. 230–232.
- Babylonia: Snell (1982), _Ledgers and Prices_; Pirngruber on the Seleucid years.
- India: the Ujjain edition of the _Mūlyādhyāyapariśiṣṭa_; the _Prāyaścittatattva_, pp. 517–518, which Kane cites.
