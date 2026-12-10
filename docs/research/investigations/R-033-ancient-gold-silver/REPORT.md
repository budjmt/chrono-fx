# R-033 verification · Ancient gold–silver ratios

Partial verification on 2026-12-08 at `844ba8c`, history `history-eadc6b0213b9`. See the [Deep Research return](R-033-gold-silver.md), [evidence register](data/ancient-gold-silver-evidence.csv) and [app replay](data/check-ancient-gold-bridge.mts).

## Source checks

**189 BCE treaty.** Polybius 21.32.8–9 gives the option to pay part of the initial Roman–Aetolian indemnity at “a mina of gold to ten minae of silver”. The silver was to be at least Attic quality. This is a legal payment weight ratio. Ten is also the implied fine-metal ratio only if equal weight standards and comparable or pure metals are assumed. It provides no late Attic drachma exchange quote. [Polybius, book 21](https://www.demonax.lucianofsamosata.info/doku.php?id=text%3Apolybius_histories_book_21).

**Ross and Bettenay supplement.** The publisher HTML exposed the public XLSX href. Direct retrieval returned HTTP 200 and 72,862 bytes, SHA-256 `21ec3b2005c46fdc5201383e9a6c3e2cfe639f8be8b9b3a2214b762b30325d5c`. The file contains seven sheets. It supplies model inputs and source locators for ratios that the incoming report could only classify broadly. The article declares CC BY 4.0. The workbook includes values derived from other studies. Use those cells as a concordance and confirm underlying reuse before any bulk extraction. [Article](https://doi.org/10.1017/S0959774323000355), [publisher workbook](https://static.cambridge.org/content/id/urn%3Acambridge.org%3Aid%3Aarticle%3AS0959774323000355/resource/name/S0959774323000355sup001.xlsx).

| Date and locator | Ratio, silver per gold | Scope of evidence |
| --- | ---: | --- |
| Sulla in 84 BCE, `Au&#124;Ag_Table!B108`, long coin-calculation sheet row 12 | 11.06 reported | Coin/tariff reconstruction. The calculation uses 31 denarii per aureus, from a stated range of 28–34, and assumed metrology. Original Harl pp. 51–52 remain a lead. |
| 238 CE, `Au&#124;Ag_Table!B190:B191`, long calculation sheet row 36 | 14.4 tariff; 5.04 fineness-adjusted | One reconstruction from Harl and adjusted Walker. Both estimates use the same assumed 25 coins per aureus. The difference illustrates the effect of applying 35% silver fineness. The 15.6 lead was not traced to a corresponding workbook cell. |
| 294–295 CE, `Au&#124;Ag_Table!B199:B200` | 12.5 tariff; 10 fineness-adjusted | Same Estiot reform assumptions with the 80% silver adjustment. Two transformations of one reconstruction. |
| 300 CE, `Au&#124;Ag_Table!B201` | 12.8, range 12.5–13.1 | Derived from Harl’s treatment of the gold price. Matching contemporary market silver input remains unverified. |

P.Panop. Beatty 2, lines 215–221, gives “τάλαντα τεσσεράκοντα ἑκάστης λίτρας” in a government gold procurement record and separately mentions two talents. Bagnall’s printed pp. 27–28 (PDF pp. 43–44) were read from the original scan. On p. 28, his 12:1 concerns official reckoning. He says “we have no useful contemporary evidence on the market value of silver bullion”. The 300 gold figure alone cannot supply the missing market ratio. [Panopolis text](https://papyri.info/ddbdp/p.panop.beatty;;2), [Bagnall scan](https://mc.dlib.nyu.edu/files/books/isaw_basp000005/isaw_basp000005_hi.pdf#page=44).

## Quantitative impact

The [replay](data/check-ancient-gold-bridge.mts) found zero available explicit-metal outputs for 1 oz Au to silver, Roman denarius or Attic drachma in either requested window. The retained neighbours give around 12 oz silver in 202 BCE, 11.7089 at 46 BCE, 10.2329 in 99 CE, and 12 in 301 CE. Adding a single 189 BCE anchor with no observation span opened **12 annual labels inside the target and one outside** for each tested pair. Of those 13 labels, 12 were interpolated. At 189 BCE the same generic path would derive 84.06 Roman denarii or 72.17 Attic drachmas per oz gold from the treaty, without local authorisation from the evidence. The treaty ratio is −16.67% relative to the 202 BCE benchmark. A same-date percentage difference from the shipped app is undefined. No production value or broad market coverage is proposed.
