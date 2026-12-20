# R-138: four more currencies from before 1800 (research report, 2026-12-20)

For ChronoFX, task R-138 from `BACKLOG.md`. Builds on: R-120 (the Piedmontese lira, a lead there), R-130 and R-137.
Researched by: Claude Code (Claude Opus 5.5). Adding any currency is the user's decision.

Tiers are the app's. **Derived** marks arithmetic of mine. Everything was read as text or as a data file, not from page images.

## Headline findings

1. All four can be added. Three have a series or a legal standard; Roman Egypt is best valued by its tie to the denarius.
2. **Spain** gains the most: the real de vellón has a figure for every year from 1501 to 1800, and then a fixed twentieth of the dollar.
3. **Kraków's grosz** has a figure for every year from 1369 to 1600, in Pelc's tables. The app's złoty begins in 1497.
4. **Correction to R-130:** its report says Allen and Unger have a silver series for the Kraków grosz before 1497. Their "Krakow Gold" is the ratio of silver to gold
   ("Gold to Silver conversion rates for this market"), not a coin. The series comes from another file, below.
5. **Roman Egypt's** coin held less silver than the denarius it passed for, and from 164/5 far less. Its silver alone would misstate what it bought.

| Rank | Currency                         | Years       | Silver, grams                        | Tier        |
| ---- | -------------------------------- | ----------- | ------------------------------------ | ----------- |
| 1    | Spanish real (de vellón)         | 1497–1864   | 3.196 falling to 1.20                | C           |
| 2    | Kraków grosz                     | 1369–1496   | 1.70 falling to 0.75                 | C           |
| 3    | Piedmontese lira                 | 1755–1816   | 5.311                                | B           |
| 4    | Drachma of Roman Egypt           | 20–296 CE   | a quarter of the denarius's, by rate | C, weaker from 238 |

## 1. Spanish real (de vellón)

The everyday unit of account, 34 maravedís. Until 1602 it was the silver real. After that the copper-rich maravedí fell against silver, and the two parted.

- **Series, 1501–1800:** "New Castile vellon maravedis" in Allen and Unger's currencies file, already used by the app, from Hamilton, _American Treasure_ (1934); times 34 (derived).
  It is in [data/real-de-vellon.csv](data/real-de-vellon.csv). 3.196 g to 1602, 1.449 in 1642, 0.965 in 1679, 2.130 in 1681–85, 1.698 in 1687–1706, 1.198 in 1787–1800.
- **The unit, and after 1800:** Kelly, _The Universal Cambist_ (1821), vol. 1, p. 316: "The Real Vellon is divided into 8½ Quartos, 17 Ochavos, or 34 Maravedis Vellon", and the real is "the twentieth part of the Hard Dollar
  (Peso Duro)". The app's dollar of 1772–1821, 24.443 g, makes 1.222 g (derived), 2% above the series.
- **1814–1864:** the same file's "Spanish Real" is 1.19 g throughout. Its stated source is a work on the American treasuries, so it was not traced. 1801–1813 is held between the two.
- **Cross-check:** García de Paso, _Revista de Historia Económica_ 18 (2000), table 2, pp. 60–61, prints the premium of silver over vellón. Dividing 3.195 g by his yearly averages for 1620–1680 gives the series
  to within 2.6% in all 61 years (the median difference is 0.05%). He works from Hamilton too, for Castile and Andalusia, so this checks the transcription, not Hamilton.
- **Not checked:** Hamilton's own tables, and whether Spain's paper money around 1800 moved the real of account away from silver.
- **Comparison:** the app has Castile's maravedí to 1496, then only the dollar of eight silver reales (`X-XSD`) to 1864. 1 dollar = 8 reales in 1501–1602, and 20 from 1737. Nothing existing changes.

## 2. Kraków grosz

- **Series, 1369–1600:** J. Pelc, _Ceny w Krakowie w latach 1369–1600_ (Lwów, 1935), as transcribed by David Jacks and Peter Lindert for the Global Price and Income History Group, file
  [Krakow_prices,\_1369-1600.xls](https://gpih.ucdavis.edu/Datafilelist.htm), sheet "Currencies", column 'Value of "grosz" in grams of silver'. In [data/krakow-grosz.csv](data/krakow-grosz.csv).
- **Cross-check:** the sheet carries a second estimate, from Pelc's wine prices, for 122 years. It agrees within 3.2% except in 1390 (8.5%), 1397 and 1409 (both plainly slips in one wine price). It is from the same book.
- **Join:** 0.754 g in 1496 and 0.77 from 1507; the app's złoty of 30 grosz uses 0.77 from 1497 (Jacks, "Poznan Grosz"). The step is 2%.
- **Before 1369:** the grosz coin of 1367 was heavier than the grosz of account. B. Paszkiewicz, _Roczniki Historyczne_ 74 (2008), gives 60 to the Kraków mark, "co dawało ciężar 3,27 g", and fineness
  "ok. 0,750, 0,775, 0,845 i ok. 0,930": 2.45 to 3.04 g (derived). About 40 are known. Pelc's 1.479 g is for the money in use, the lighter kwartniki counted two to the grosz. So start in 1369.
- **Prices:** the same workbook has Kraków's prices for grain, drink, dairy, meat and fish, 1369–1600, in grams of silver. The app uses few of them (19 Kraków grain prices before 1500 are in Allen and Unger). A further task, if wanted.
- **Licence:** the group's home page and file list state no terms that were found. The app already ships one series from it (`gpih-clark-wheat`).

## 3. Piedmontese lira

- **Standard:** Liganda, "Monetary History: Sardinia-Piedmont (Italy)": the edict of 15 February 1755 set the scudo of 6 lire at "Lira = 5'311.21mg AG fine". That of 8 January 1786 changed the gold and kept the silver.
- **Second source:** Kelly (1821), vol. 1, p. 340: the scudo "contains 492 troy Grains of fine silver". A sixth of that is 5.3135 g (derived), 0.04% more.
- **Subdivision:** Kelly, p. 339: "12 Denari make 1 Soldo, and 20 Soldi 1 Lira".
- **End:** Liganda has the new lira at 0.842 old lire in 1816, and an edict of 26 October 1826 at 118¾ new lire to 100 old (0.8421, derived). By silver it would be 0.847.
- **French rule, 1801–1814:** the franc circulated beside it, rated at 100 francs to 84⅜ lire (1802). The lira stayed in use: Kelly still has it in accounts.
- **Not found:** the silver of the lira before 1755; whether the base coin and paper of the 1790s traded below silver. Wikipedia has base coins of 10, 15 and 20 soldi added in that decade, so C from 1794 is a precaution (an inference).
- **Comparison:** the app has nothing for Piedmont before the new lira of 1816.

## 4. Drachma of Roman Egypt

- **By rate:** Howgego, Butcher, Ponting and Heuchert, "Coinage and the Roman Economy in the Antonine Period: the view from Egypt" (Oxford Roman Economy Project, 2010), p. 3: "base silver tetradrachms, equivalent in value to
  one denarius each". Harper (2016), p. 814, already cited by the app: "4 drachmai = 1 tetradrachm", "1 tetradrachm = 1 denarius", and the tetradrachm's era lasts "from AD 1—296".
- **By silver, a tetradrachm:**

| Years              | Fineness | Weight, g | Silver, g | Denarius's silver, g | Source                                        |
| ------------------ | -------- | --------- | --------- | -------------------- | --------------------------------------------- |
| Tiberius, 20–37    | 25.3%    | 13.3      | 3.3       |                      | Ponting and Butcher's data, 9 coins           |
| Claudius, 41–54    | 21.3%    | not given | about 2.7 |                      | the same, 18 coins; weight taken as 12.9      |
| Nero, 54–68        | 17.2%    | not given | about 2.2 |                      | the same, 39 coins; weight taken as 12.9      |
| Vespasian, 69–79   | 18.7%    | not given | about 2.4 |                      | the same, 12 coins; weight taken as 12.9      |
| to 155             | 18%      | 12.9      | 2.3       | 2.7                  | Howgego and others, p. 11, tables 2 and 3     |
| 155–167            | 18%      | 12.9      | 2.3       | 2.4                  | the same                                      |
| 164/5, 167/8–168/9 | 5%       | 12.9      | 0.6       | 2.4                  | the same                                      |
| 169/70–            | 10%      | 12.5      | 1.3       | 2.4                  | the same                                      |
| 180/1              | 10%      | 11.9      | 1.2       | 2.1                  | the same                                      |
| 185/6–192          | to 5%    | 11.9      | 0.6       | 1.9                  | the same                                      |

  Ponting and Butcher's data: Archaeology Data Service, doi:10.5284/1035238, the Provincial spreadsheet; averages are derived.
- **Recommendation: use the rate.** Egypt's coinage was closed, and the state set what it passed for. The app's Egyptian wheat and wages are already turned into silver at one tetradrachm to the denarius, so the rate keeps a
  drachma price and its silver consistent. By its own silver, the drachma would lose three quarters of its value in 167 and double in 169, while it went on passing for a quarter of a denarius.
- **Show the gap:** say in the note that the coin held less silver than the denarius, from slightly less in 155–167 to a quarter in 167–169 and a half to a third afterwards.
- **After 192** no analysed series was found, which the rate doesn't need. After 215 the tie rests on the app's own denarius, C at 238 and D by 268, with rougher estimates between. After 296 Egypt used the empire's coin.
- **29 BCE – 19 CE is left blank.** Alexandria struck no tetradrachms then. Prices may have been in old Ptolemaic coin, whose rate to the denarius in those years was not found.
- **Comparison:** the app's Ptolemaic drachma (`X-EGD`) ends in 30 BCE. Roman Egypt's prices are shown only as wheat and wages.

## Sources that could not be read

- Butcher and Ponting, "The Egyptian billon tetradrachm under the Julio-Claudian emperors: fiduciary or intrinsic?", _Schweizerische Numismatische Rundschau_ 84 (2005), doi:10.5169/seals-175929. Free, but E-Periodica
  checks for a bot before the PDF. A person can open it. It should give the weights missing from the table above.
- Wójtowicz, "The Origin and History of the Polish Money" (National Bank of Poland, 2006): refused automated access. An article on the half-grosz's fineness at journals.ub.uni-heidelberg.de and one at yadda.icm.edu.pl: the same.
- Howgego and others: the address at Oxford returned "not found" to a script; read from the Internet Archive's copy.
