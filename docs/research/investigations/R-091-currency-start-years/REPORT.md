# R-091: Years older currencies came into use, not their data's first year (research report, 2026-12-15)

For ChronoFX, task R-091 from `BACKLOG.md`. Builds on R-024 (the series these currencies come from), R-077 (the
MEMDB copy of Spufford's quotations) and the entries' own comments in `scripts/data/sources/ancient.ts`.
Researched by: Claude Code research subagent (Claude Opus 5.5).

Conventions: tiers as the app's (A Official, B Secondary, C Uncertain, D Rough, E Order of magnitude). **Derived**
marks arithmetic or inference of mine. "Image-checked" means read from the page image, not the text layer.
Downloads: `.cache/research/R-091/` (gitignored). Every source, with its licence and revision, is in
[SOURCES.md](SOURCES.md); every currency's row, with its quotation, is in [data/findings.csv](data/findings.csv)
(and `.json`).

Baseline: `main` at `eb00241` with the uncommitted working tree described in the backlog (data-starts.ts new,
lineage timeline changes); `history-ded75224c920`, catalog `cldr-49.0.0-ce1b5ec9d82d`. The colonial codes are the
C codes of commit 58b1662 (X-NYC, X-PAC, X-VAC, X-NJC, X-MDC, X-NCC, X-SCC).

## Headline findings

1. **The 1252 cluster is an artefact.** Malanima's Italian series all begin in 1252; the florin was first struck
   that year, but the Genoese, Milanese, Pisan and Florentine lire were reckoned earlier. Genoa struck its own
   denari from 1139, and Venice's lira is named in a document of 953.
2. **15 of the 24 currencies are resolved:** 14 with a sourced earlier year, and one (the Flemish pound) where
   the series start of 1300 is in fact the start. **9 remain open:** the Milanese, Pisan and Florentine lire, the
   Catalan lliura, the Brabant groot, the Wallachian leu, the Frankfurt gulden of account, and the Pennsylvania
   and South Carolina pounds.
3. **Best sources:** Papadopoli (1893) for Venice; Shaw (1895) for the maravedí; Crosby (1875) and Chalmers
   (1893), all public domain, for the colonial pounds, and Crosby's pages were checked against the images;
   Catalan, Spanish and German Wikipedia (quoted) for Valencia, Majorca, Navarre, Vienna and the albus.
4. **Spufford's quotations (MEMDB, check only under the R-077 ruling) corroborate** Valencia 1247 and Majorca
   1300 to the year. They disagree twice: a Cologne weisspfennig in 1357 (against 1372) and a Castilian
   sueldo burgalensis in 1244 (against Shaw's 1252). Both are noted and left for review.
5. **The colonial pounds of account began before their paper money.** They began when a colony rated the piece of eight
   above its 4s 6d sterling value: Virginia in 1645, New York in 1672, and Maryland through Lord Baltimore's
   light shillings of 1659. North Carolina is the exception: the only date found is its first paper money (1712).
6. **Other series starts in the catalog:** the four West Indian pounds that begin at McCusker's first rate
   (X-JMC 1675, X-AGC 1704, X-KNN 1706, X-KNC 1710); the Portuguese colonial reals (X-CVR, X-GWR, X-MZR,
   X-STR), started with Portugal's rates in 1801; the Neapolitan ducat (X-ITN 1734, "earlier ducats not yet
   sourced"); and the pound sterling (GBP 1209), which is deliberate because the English penny (X-ENP) comes
   before it. The Muscovite ruble's comment says 1535 but its `validFrom` is 1400 (see §4).

## 1. Resolved: a sourced earlier year

| Code | Now | Proposed | Tier | Source, locator | Same money as the series? |
| --- | --- | --- | --- | --- | --- |
| X-ITG Genoese lira | 1252 | **1139** | B | it.wikipedia "Monetazione genovese" (rev 153309844): "dal 1139 fino al 1814"; Conrad III's privilege of 1138 | Yes: the lira of Genoese denari, later the _lira moneta buona_ (en.wikipedia: "The lira in existence from the 12th century was later called the lira moneta buona") |
| X-XVL Venetian lira | 1200 | **953** | B | Papadopoli (1893), vol. 1, "Origini della zecca": "quanto a lire veneziane nessun documento ne fa parola prima del trattato di Berengario" (953) | Yes: the lira di piccoli is the original lira of Venetian denari |
| X-XLT livre tournois | 1258 | **1203** | C | en.wikipedia "Livre tournois" (rev 1383407980): Philip II took Touraine "in 1203 and standardized the use of the livre tournois there" | Yes, Wailly's unit; C because the livre of Tours deniers is older (abbey of Saint-Martin), and 1203 is its royal adoption |
| X-NYC New York pound | 1683 | **1672** | C | Crosby (1875), p. 289 (image-checked): Court of Assizes, 2–7 October 1672, the piece of eight to "go for six shillings"; Chalmers (1893), p. 12 note | Yes: New York currency, the coin rated above sterling |
| X-VAC Virginia pound | 1691 | **1645** | C | Crosby (1875), p. 22 (image-checked): "The legislature of Virginia [in 1645] … established the Spanish piece of eight at six shillings, as the standard of currency"; Chalmers, p. 6 note § | Partly: 6s from 1645, 5s from 1655; Chalmers reports Virginia perhaps at the sterling rating to 1700 |
| X-MDC Maryland pound | 1702 | **1659** | C | Crosby (1875), p. 124 (image-checked): coins "he despatched on the 12th of October, 1659"; Chalmers, p. 6 note ‡: "equivalent to a 6 s. rating of the Piece of Eight" | Partly: the same reckoning below sterling; Chalmers cites a 6s act of 1680 but also a 4s 6d rating in 1700 |
| X-NJC New Jersey pound | 1703 | **1681** | C | Leaming and Spicer (1758; 1881 edn), p. 434 (image-checked): West Jersey's assembly of November 1681, "an old England shilling, at eighteen pence, this Province pay"; p. 286 (image-checked): East Jersey's act of April 1686, "an English crown, which is sterling money, shall pass at seven shillings and one penny" | Yes: shillings and pence "of this Province", above sterling. See §6 |
| X-NCC North Carolina pound | 1715 | **1712** | C | en.wikipedia "North Carolina pound" (rev 1371402210): "colonial currency denominated in pounds, shillings and pence in 1712" | Yes; the same rule as the Connecticut, Rhode Island and New Hampshire pounds (first paper money) |
| X-ESV Valencian lliura | 1351 | **1247** | B | ca.wikipedia "Sistema monetari mallorquí" (rev 39263483): "el 1247, el rei va crear el ral de València"; MEMDB (check only): "Valencia, libra of dineros reales", 1247, official | Yes: the lliura of 240 diners reals whose diner Hamilton values. ca.wikipedia "Ral" says 1246 |
| X-ESY Majorcan lliura | 1500 | **1300** | B | ca.wikipedia "Seca de Mallorca" (rev 36296577): in 1300 James II "creà el sistema monetari mallorquí … basat en la lliura mallorquina com a unitat de compte"; MEMDB (check only): sueldo reale, 1300 | Yes. Before 1300 Majorca used the Valencian real |
| X-ATP Viennese pfund | 1354 | **1194** | C | de.wikipedia "Münze Österreich" (rev 265840613): "geht bis in das Jahr 1194 zurück" | Yes: 240 Vienna pfennigs. C: the article hedges ("soll") and pfennigs were struck at Krems earlier |
| X-ESN Navarrese penny | 1351 | **1134** | C | es.wikipedia "Sanchete (moneda)" (rev 176461616): the Jaca money was in use during the union "(1076-1134)"; "Moneda en Navarra" (rev 176462447): the first Navarrese coinage, "las primeras … emisiones de García Ramírez el Restaurador" | Partly: the same denomination, but Hamilton's pennies (1351–1451) are Charles II's carlines (c. 1355), and no Navarrese coin was struck c. 1305–1349. 1134 is **derived**: the end of the union, when García Ramírez's reign began |
| X-DEA Cologne albus | 1386 | **1372** | C | en.wikipedia "Albus (coin)" (rev 1388187399): "first documented in the coinage treaty between Cologne and Trier in 1372"; de.wikipedia: 8 March 1372 | Yes. MEMDB (check only) quotes a "Cologne, weisspfennig pagament" in 1357, which conflicts (see §5) |
| X-ESM Castilian maravedí | 1312 | **1252** | C | Shaw (1895), p. 322: "In 1252 he coined his maravedis blancos, or Burgaleses, to replace the sueldos pepiones." | Yes: Shaw ties the later maravedí of account to the burgalés ("10 novenes = 1 maravedi de los Burgaleses"), and his p. 321 table is the app's series. The gold maravedí of Alfonso VIII (12th century) is a different money |

## 2. Resolved: the series start stays

**X-BEG, the Flemish pound (1300).** Spufford's introduction (as MEMDB reproduces it, "Money of account"):
"This occurred in Flanders early in the fourteenth century when the new groot penning supplanted both the
Flemish version of the French denier parisis and the Flemish version of the English sterling". The pound groot,
the unit Munro values, began as a reckoning in groten early in the fourteenth century. Munro's 1300 is therefore
the start, to within the source's precision. The older "Flanders, livre of" (MEMDB 1187) is the parisis-based
livre, a different money. Take X-BEG off `DATA_STARTS`. A `VALIDITY_FIXES` entry is not needed, but the
quotation could go into the entry's comment. Tier C.

## 3. Not resolved

| Code | Now | What was found | What would settle it |
| --- | --- | --- | --- |
| X-ITM Milanese lira | 1252 | Milan's mint restarted under Desiderio (756–774); MEMDB (check only) has a "lira imperiale" in 1160. No source read dates the lira of account, and which Milanese lira Malanima values (imperiale or terzola) isn't stated | Cipolla; Spufford's book; Malanima's own definition |
| X-ITP Pisan lira | 1252 | Catalogue lead: Pisan denari of Frederick I, 1155–1181 (Numista, not cited). MEMDB (check only): Pisan soldo in 1185 | CNI XI, MIR Toscana, MEC 14 |
| X-XFL Florentine lira | 1252 | Shaw, p. 302: in 1252 the gold florin stood for 20 soldi, "represented by 20 silver florins, already known". Leads put Florence's first silver fiorino c. 1232–1237; before that Florence reckoned in Pisan and Lucchese lire (a different money) | Locatelli (2025, open access) once downloaded by hand; MEC 14 |
| X-ESB Catalan lliura | 1491 | Barcelona diners from the Carolingians (ca.wikipedia "Diner"); MEMDB (check only): Barcelona sueldo 1202, libra 1213 | Crusafont; any dated first record. A conventional year (the earliest record) would be a user decision |
| X-BEB Brabant groot | 1363 | Spufford's introduction: Brabant "also had its groot", undated. Catalogue lead: John I's castle groot, 1282–1294. MEMDB (check only): groot 1394 | De Witte (1894–99), not found online |
| X-ROW Wallachian leu | 1774 | ro.wikipedia "Taler-leu": the Dutch lion thaler, first issued 1575, in the Romanian lands from the late sixteenth century. That is a coin; Popa's leu of account (40 para, valued in gold) is a later money, undated | Popa's introduction; a Romanian monetary history |
| X-DEF Frankfurt gulden of account | 1349 | Frankfurt was a royal mint from about 1160 (Schneider 2010, p. 103). Its 15th-century gulden of account was 216 heller, not 240 pfennigs; the 60-kreuzer gulden dates from 1551 (see §6) | The user's choice of unit (§6); Metz's Table A10 for what his series measures |
| X-PAC Pennsylvania pound | 1683 | Chalmers, p. 12: Pennsylvania rated the piece of eight at 7s by 1700. The colony was founded in 1681–82 (not sourced here), so McCusker's 1683 is close to the start in any case | Penn's first law rating coin; McCusker's Pennsylvania introduction |
| X-SCC South Carolina pound | 1699 | Chalmers, p. 12: the piece of eight "about five shillings the same in Carolina" in 1700; first paper money 1703. Both are later than 1699 | McCusker's introduction; Carolina's acts |

## 4. Other catalog currencies whose `validFrom` is only a series start

Found by searching the source files' comments for a validity taken from a table's first year or a series
start, and by reading the entries near them:

- **West Indian pounds, from McCusker's first rate** (`sources/mccusker.ts`, `WEST_INDIES`, comment: "or the
  first rate in his table"): X-JMC Jamaica 1675, X-AGC Antigua 1704, X-KNN Nevis 1706, X-KNC St Christopher
  1710. Chalmers has earlier evidence: "Jamaica in 1671 raised the local rating to 5 s." (p. 9), and Antigua
  "passed the quaint local Act of 26th March 1699" (p. 66). X-GDC 1763, X-DMC 1798 and X-MSC 1799 weren't
  checked.
- **Portuguese colonial reals:** X-CVR, X-GWR, X-MZR and X-STR start in 1801 "with the Portuguese real's rates"
  (`older-currencies.ts`, R-082): series starts.
- **X-ITN, Neapolitan ducat (1734):** "earlier ducats not yet sourced".
- **GBP (1209):** `VALIDITY_FIXES` says "It starts here where its data does". This is deliberate: the English
  penny (X-ENP, 765–1208) comes before it.
- **Inconsistent, not a series start:** X-RUM, the Muscovite ruble, has the comment "From Elena Glinskaya's
  reform (1535)" but `validFrom: 1400`. One of the two is wrong.
- **Checked and sourced, not series starts:** X-MLC (a first record, 1352), X-DEC and X-GAD (first paper money),
  X-DKC (first notes, 1713), by their entries' comments. Other catalog currencies were not checked one by one;
  the search was for comments naming a table's first year or a series start.

## 5. Disagreements and caveats

- **Cologne albus:** Wikipedia says the albus was introduced by Kuno II of Trier and is first documented in 1372.
  Spufford (MEMDB, check only) quotes a "Cologne, weisspfennig pagament" in 1357. Either Spufford's money of
  that name is an earlier Cologne coin, or the Wikipedia date is too late. 1372 is proposed (C) because it is
  quotable; a handbook should settle it.
- **Maravedí:** MEMDB (check only) has a "Castile, sueldo burgalensis" in 1244, before Shaw's 1252 for Alfonso X's
  burgaleses. Shaw gives no source for his year. 1252 is proposed at C.
- **Valencia:** 1247 (two Catalan articles, and Spufford's official rate) against 1246 (ca.wikipedia "Ral").
  1247 is proposed.
- **Genoa:** 1138 (en.wikipedia's "around 1138"; the privilege) against 1139 (it.wikipedia; the coins; Pesce and
  Felloni's title). 1139 is proposed as the year of the first coin.
- **Virginia and Maryland:** Chalmers (p. 6) reports the 1700 memorial putting both at the sterling rating of 4s
  6d until 1700, and calls Maryland's case "dubious". The colonies' own legislation (1645, 1659, 1680) shows
  pounds below sterling earlier, but perhaps not without a break. C reflects that.
- **Livre tournois:** 1203 is the royal adoption; the unit is older (MEMDB, check only, has a tournois livre in
  1120). If the user prefers the unit's first record to its royal adoption, the year is still open.
- Wikipedia quotations were fetched as plain-text extracts at the revisions given. The app's citation check
  reads the live article, so quotations should be rechecked with `pnpm data:citations` when they are
  integrated.

## Quantitative impact

No conversion value changes. These are catalog `validFrom` years only. The lineage timeline would draw 14
currencies from an earlier, sourced year and no longer show the dotted lead-in for them (and for the Flemish
pound). Years before each series still have no rate. If the app treats `validFrom` as the earliest year a user
can pick, those years show "no rate available" until the series begins; that should be checked.

## 6. Follow-up, 2026-12-15: New Jersey and Frankfurt

The user decided two points: Spufford's introduction may be cited, as a short quotation, for X-BEG, and the livre
tournois takes 1203 (C). They asked for two more checks.

### New Jersey (X-NJC): 1681, C

Leaming and Spicer's collection of the proprietary laws (1758; 2nd edition 1881, Internet Archive
`grantsconcession00newj`, public domain) has three acts rating coin in the provinces' own money before 1703. The
1881 edition's pages are given below. The first two were checked against the page images.

1. **West Jersey, November 1681.** The assembly's session of 25–28 November 1681 ("ratifyed the 15th day of the
   eleven month called January, Anno 1681", Old Style), ch. XXVI, "Money advanced", p. 434: "that old England
   money shall advance in country pay, (viz.) an old England shilling, at eighteen pence, this Province pay, and
   so all coins of current money of old England proportionably; and a New England shilling to advance to
   fourteen-pence, of this Province pay". The margin adds "This Act afterwards made void". The May 1682 session
   declared "the former act, for the enhancing, or raising coines of money to greater rates" void from 18 May
   1682 (p. 445), in the same session as the Newby halfpence act Crosby quotes.
2. **East Jersey, April 1686.** "An Act to regulate the passing of Silver", ch. IV, pp. 285–286, of the
   assembly at Perth Amboy: pieces of eight to "pass as current coin in this Province, at six shillings each
   piece", and "That an English crown, which is sterling money, shall pass at seven shillings and one penny each
   crown, an half-crown for three shillings and six-pence half-penny, a shilling for seventeen-pence". It was
   repealed in October 1686 as an act "for the raising of silver money, above the then current value in this
   Province" (p. 295).
3. **West Jersey, October 1693.** "An Act for the rates of Foreign Coin", ch. V, pp. 516–517, because money "in
   this Province hath differed in value from the same coin current of our neighbouring Province of Pennsylvania":
   pieces of eight of 12 pennyweight "shall pass current for six shillings".

These show the Jerseys reckoning in their own shillings and pence, above sterling, from 1681. The 1686 act is the
clearest case: it names sterling as a different money and rates the English shilling at 17 pence of the
province. **Proposed: 1681, C.** C because the ratings were repealed and changed within months, and "country pay"
in 1681 may mean payment in produce. If the user prefers the clearest case, use 1686, tier B. Crosby's 1682 act
(the earlier proposal) is superseded.

### Frankfurt (X-DEF): the unit is the question, not the year

- **Fuchs (1971) could not be read.** The PDF that de.wikipedia "Gulden" links to
  (`gig-geldgeschichte.de/s/uploads/articles/gn23_frankfurt.pdf`) returns 404. The Wayback Machine has no copy,
  and its index search was offline. A web search found no other copy.
- **Schneider (2010)** covers the same ground: "Turnosen, Englische und Heller – Frankfurts Währung im 15. und
  frühen 16. Jahrhundert", _Zeitschrift des Vereins für hessische Geschichte_ 115, pp. 101–125. It is published
  online by the society and is copyright. It says:
  - p. 103: "Frankfurt war ab etwa 1160 königliche Münzstätte, die gleichermaßen Wetterauer Brakteaten sowie
    Pfennige und halbe Pfennige (Hälblinge) im Stil der Kölner Pfennige herstellte." Frankfurt struck pfennigs
    from about 1160. **(b) answered, C.**
  - p. 104: in 1404 King Ruprecht planned to strike in Frankfurt "Pfennige zu zwei Hellern und Heller", so a
    pfennig was 2 heller.
  - p. 106, n. 26, citing Bothe (1906): "In Frankfurt galten folgende Währungsverhältnisse: 1 Pfund = 20
    Schilling zu je 9 Hellern, 1 Gulden zu 24 Schilling zu je 9 Hellern als Rechenwährung sowie 1 Turnos zu 20
    Hellern, 1 Englisch zu 7 Hellern als Spezieswährung." This is 15th-century usage, in the context of the
    city's coinage privilege of 1428.
- **Derived:** the 15th-century Frankfurt gulden of account was 24 × 9 = 216 heller, which is 108 pfennigs of 2
  heller. That is not 240 pfennigs. The pound of account was 20 × 9 = 180 heller.
- **A Deutsche Bundesbank leaflet** ("Zur Zeit der Goldenen Bulle und die Krönungsstadt Frankfurt", p. 2): "In
  der zweiten Hälfte des14. Jahrhundert entsprachen 240 dieser kleinen Münzen einem Goldgulden", meaning 240
  Frankfurt heller to the gold gulden, the coin, not the gulden of account.
- **de.wikipedia "Gulden"** (rev 272558744): "Als Rechnungsmünze tritt der Gulden erstmals im Reichsabschied von
  1551 in Erscheinung". This gulden of account was 60 kreuzer, and 240 pfennigs at 4 pfennigs to the kreuzer, as
  the app's existing citation says. The number of pfennigs varied by place: "Im Hochstift Würzburg wurde dieser
  Gulden in 168 Pfennig unterteilt, in Bamberg in 252, ebenso in Ansbach und Bayreuth, dort seit Mitte des 17.
  Jahrhunderts jedoch in 240 Pfennigen". Metz (1991, p. 74) has Würzburg's "252 den = fl".

**(a) answered:** before 1551 Frankfurt reckoned in a pound of 180 heller and a gulden of 216 heller, not a
gulden of 240 pfennigs. The app's factor of 240 fits the 60-kreuzer gulden of account from 1551. Whether the
app's 1349–1550 values are off depends on what Metz's "Frankfurt pfennig" measures: his Table A10 covers "the
Frankfurt heller and pfennig". If his unit is the heller, the 15th-century gulden of account would be 216
times it, not 240 (10% less, derived). If it is the 2-heller pfennig, the factor would be 108 (55% less,
derived). Settling this needs Metz's book (1990), Table A10, which wasn't read.

**For the user's question** whether the unit could be simplified: the money of account wasn't a fixed 240
pfennigs before 1551. The simplest option backed by sources is to make X-DEF the **Frankfurt pfennig** (the coin
Metz measures, factor 1 instead of 240), with its start at the mint, about 1160 (Schneider p. 103, C). The
alternative is to keep the gulden and add a correct factor for 1349–1550 once Metz's unit is known. Fuchs would
add little now: Schneider gives the reckoning and its source (Bothe 1906).
