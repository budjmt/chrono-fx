# Currency pictures pipeline

Finds freely licensed Wikimedia Commons pictures (one banknote and one coin per denomination) for
currencies missing them, and builds the review page `docs/currency-pictures.html`. Data and the API
response cache live in `.cache/pictures/` (gitignored).

1. **Harvest** (hours; polite: one request every 2 s, retries through outages, resumes where it
   stopped): `node scripts/pictures/harvest.mjs static/data/core/catalog.json 2> .cache/pictures/harvest.log`.
   For large crawls, Wikimedia asks for a contact in the User-Agent: set `CRAWL_CONTACT` in the
   environment for that run (never commit it).
2. **Select** one file per denomination: `node scripts/pictures/select.mjs static/data/core/catalog.json`
   (writes `.cache/pictures/picks.json`).
3. **Review page**:
   `pnpm tsx scripts/pictures/eras.mts .cache/pictures/eras.json`,
   `pnpm tsx scripts/pictures/samples.mts .cache/pictures/picks.json .cache/pictures/eras.json .cache/pictures/samples.json`,
   `node scripts/pictures/review.mjs static/data/core/catalog.json .cache/pictures/picks.json .cache/pictures/eras.json docs/currency-pictures.html .cache/pictures/samples.json`.

4. **Approve**: reviews go in `docs/currency-verdicts.json` (the first run) and
   `docs/currency-verdicts-new.json` (the replacements), each picture judged `ok` or `wrong` with a
   note. `select.mjs` never picks a `wrong` one again, so running it after a review finds the next
   best. Years, values and labels that a file name has wrong, read off the picture, go in
   `fixes.json`. Then `node scripts/pictures/approve.mjs [earlier-picks.json …]` writes the `ok` ones
   to `scripts/data/currency-pictures.json`, which `pnpm data:catalog` reads (see
   `scripts/data/icons.ts`). Commemorative coins and the like are used only where a currency has
   nothing better.

## Curated pictures

**A currency's only picture comes from its own region** (the user, 2026-12-31). A picture from elsewhere is not used as a stand-in, whatever its caption says.
Where no free picture of the money itself is found, show the good, what it was made of, or people making it, from the same place. If that fails too, leave the currency without a picture and record the search.

**Beads from graves may be shown if it is reasonably certain that they are the same as those used as money** (the user, 2027-01-01, for `X-COQ`). The caption says that they are from a grave, or very likely so.
Where that isn't certain, the user may allow them in the gallery, but not as the main picture (the same day).

`CURRENCY_IMAGES` and `GALLERY_IMAGES` in `scripts/data/overrides.ts` hold pictures chosen by hand,
mostly for retired currencies that the harvest found nothing for.

Licensing follows spec D13 (decided 2026-12-12). The photo's own licence must allow non-commercial
use, which the build checks: public domain, CC0, or any CC BY licence, the non-commercial (NC) and
no-derivatives (ND) ones included. The copyright in the note's or coin's design is not a test. An ND
picture is shown whole: the build refuses a crop for one and draws its icon without a circle mask.
A collection's own terms are kept as well. Photos copied from dealers' and catalogue sites are not
used, since their makers gave no licence. A picture is removed on request.

A dealer's own photographs may be used where the dealer licenses them freely itself, as CNG does on Commons and
"Numismatic Coins & History" on Flickr (the user's decision, 2026-12-19). Where this file says that a dealer's photographs
were rejected before that date, they may be looked at again if the dealer gave the licence.

Commons's "Attribution" licence allows any use with credit (accepted by the user, 2026-12-19). The credit must name the
holder, so a file under it needs an entry in `COMMONS_AUTHORS` (`scripts/data/overrides.ts`), read from the file's page.
Without one the build refuses a curated file and leaves out any other.

Before 2026-12-12 a curated picture also had to pass the currency section of the country's page in
[Commons:Copyright rules by territory](https://commons.wikimedia.org/wiki/Commons:Copyright_rules_by_territory).
The pictures that test kept out are now used: the Bulgarian levs of 1952 and 1962, the Chilean
escudo, the Mozambican metical of 1980–2006, the São Tomé dobra, the Nicaraguan córdoba of 1988–1991
and the Equatorial Guinean ekwele.

Searched for on 2026-12-11 and 2026-12-12, by text in several languages, by category, and through
every language's article on the currency. Still no picture of the currency on Commons: the Western
Samoan pound, Tongan pound, Algerian new franc of 1960–1964, Malawian and Zambian pounds, Portuguese Guinean and
Mozambican escudos, Maldivian rupee, Croatian dinar, both Bosnian dinars,
new zaïre,
Vietnamese đồng of 1978–1985, the Maltese pound (the files are a stamp,
a specimen of 1886 and euro notes) and the Gambian pound (the only coin photo is copied from a
dealer's site). The British West Indies dollar, Latvian ruble of 1992, Guinean franc, Qatar and
Dubai riyal, Macedonian denar, Cuban convertible peso, the three Angolan kwanzas, Uruguayan peso,
Angolan angolar, Bahamian pound, Argentine peso of 1983–1985, Malawian pound and Maltese pound come from outside Commons (below).

Four older currencies added on 2026-12-13 have pictures from Commons: the Chinese cash (a Kaiyuan
Tongbao; a Han Wu Zhu, a string of Northern Song cash and a Qianlong Tongbao in the gallery), the
Qing silver tael (sycee ingots, photographed in museums by Gary Todd, CC0, and a Sichuan ten-tael
ingot), the Siamese tical (Bank of Thailand photos of 1-baht pod duang of Narai's and Rama II's
reigns, Sukhothai's museum display, and an engraving of 1751) and the Hamburg mark banco. The mark
banco was the Hamburger Bank's unit of account, not a coin: its pictures are the Rijksmuseum's
Bank-portugaleser medal of 1665 (Hamburg's harbour, and the arms of the banks of Hamburg, Amsterdam,
Nuremberg and Venice; CC0) and a 32 schilling piece of 1809 in Hamburger Courant, the coin money,
captioned as such. Photos of the 1665 Portugaleser whose licence rests on an e-mail to the uploader,
not a recorded permission, are not used.

Added on 2026-12-13, all from Commons: the Merovingian solidus (a solidus of Dagobert I,
Marseille, and three tremisses; solidus photos copied from dealers' sites are not used), the Byzantine
stavraton (BnF and Dumbarton Oaks scans, public domain), the Canadian pound (Bank of Montreal Museum
photos of notes of 1818–1853 marked in dollars and shillings, CC0), the old Irish pound (a public-domain
scan of the 1805 penny's harp side), the East Caribbean dollar (a BnF scan of the 2015 dollar coin) and
the Vietnamese đồng of 1975–1978 (the National Liberation Front's notes dated 1968, from Art-Hanoi,
public domain). The monme's icon is a one-monme mameitagin; the tael's, a Ruzhou sycee (the Qing boat
ingots of 1879 on Commons are later than the tael's years). Still without a picture: the Western
Samoan and Tongan pounds and the European Unit of Account (searched again 2026-12-13).

Currencies whose only picture was a flag were searched by hand on 2026-12-14, through Commons'
"Banknotes of" and "Coins of" categories for the issuer, two levels deep, keeping only pieces of the
currency's own years. Fifteen gained gallery pictures (the flag stays the icon): the Andorran peseta,
Angolan kwanza, Aruban florin, Bosnian convertible mark, Estonian kroon, Ethiopian birr, Ghanaian
cedi, Cayman Islands dollar, Monégasque franc, Mauritanian ouguiya of 2018, Qatari riyal, Rwandan
franc, St Helena pound, New Taiwan dollar and Uruguayan peso. Not used: files whose licence is the
Bank of Estonia's conditional permission (`{{EEK banknote}}`: scaled reproductions with SPECIMEN
across them, which an icon crop would break); Comorian and Mauritanian coin photos copied from
ucoin.net; an Angolan note whose CC0 rests on a commercial picture library; a fantasy Malian note and
a medal filed under Uganda. Nothing of their own years on Commons for the Algerian dinar, Macedonian
denar, Sudanese pound of 2007, Venezuelan bolívar of 2021, Zimbabwe Gold, Syrian pound of 2026,
Congolese franc, Comorian franc, Malian franc, Mozambican
metical, São Tomé dobra of 2018, Ugandan shilling, Sierra Leonean leone of 2022, Zambian kwacha of
2013 and Botswana pula (no categories at all). Commons deletes photos of banknotes whose designs are
under copyright, which is likely why several of these have none. Commons answers full-size
downloads made in bulk with "Too many requests"; ask for its standard thumbnail widths (such as
330 or 500 px) instead.

On 2026-12-14 the currencies that ran for more than a century were checked for a picture from each
century of their life in which their coins or notes changed, and 119 pictures were added to the
galleries of 51 of them (`GALLERY_IMAGES`, under "One picture or more for each century"), each
captioned with its year or reign. Most came from Commons categories by ruler, dynasty or year, the
BnF's coin photos (Gallica), the Smithsonian's National Numismatic Collection, a numbered CC0 series
of Chinese cash coins, and Classical Numismatic Group photos; the Gibraltar quart of 1842 and crown
of 1982 now stand for the pound there. Not added, for want of a usable file: the 2000s for the Cuban
peso, St Helena pound and Gibraltar pound; and the 1800s for the Algerian franc and the Bahamian
pound. A second pass the same day, by PetScan with a regular expression for the missing century's
years in file names, added 12 more: the pound sterling in the 1700s and 2000s, the Danish krone,
Costa Rican colón, Haitian gourde and Egyptian pound in the 2000s, the Prussian thaler in the 1700s,
the Uruguayan peso in the 1900s, and the Chinese cash of the Later Zhao (300s) and Liu Song (400s);
the smallest candidates (the Han Xing coin of 338 at 213 px) were passed over. A third pass, by
full-text search once it answered again, added the Hamburg mark banco's 8 schilling of 1727, a
Rhenish gold gulden of Trier struck after the mint union's treaty of 1409/10 (Cologne's
Postulatsgulden of about 1458, underweight imitations, were passed over), a fragment of Diocletian's
price edict of 301, which reckons in denarii, for the denarius in the 300s, and Sri Lanka's 20
rupees of 2020. Units reckoned by weight rather than by a struck design (the shekel, the Qing tael)
were left as they were. For searching at this scale, list categories (with PetScan for a whole
category tree) rather than use Commons' full-text search, which was answering "too busy" for much of
the day.

Current currencies were checked on 2026-12-14 for a picture of the coins or notes in use now: 85
showed nothing dated after 2000. The images in each currency's English Wikipedia article, filtered
to free files on Commons, were the best source; Commons' categories by country were mostly noise.
Sixteen pictures were added: the dollar's $100 of series 2013, $1 of series 2009 and quarter of
2021, and recent pieces of the Swiss franc, Indian rupee, Kuwaiti dinar, Lebanese pound,
Tanzanian shilling, Philippine peso and Bolivian boliviano; the first pictures of the Sierra
Leonean leone, Congolese franc and Sudanese pound; and Umayyad dinars and a dirham. Most other
gaps are copyright: Commons keeps current notes and coins only from countries whose currency
designs are free (the United States, for one), and deletes the rest, so the current pound sterling,
Australian, New Zealand, Hong Kong and Singapore notes, and those of most of the Gulf, are not
there. Files claiming a free licence for a current design of such a country were not used. Following
D15 (spec §9), 19 of those gaps were filled with English Wikipedia's non-free copies, used as fair
use or, for the pound sterling, within the Bank of England's conditions: notes of the pound
sterling, Australian, New Zealand, Singapore and Canadian dollars, Swedish krona, rand, Iraqi dinar,
Trinidad and Tobago dollar, Dominican peso, ringgit, Kenyan shilling, Nepalese rupee, pula, Comorian
franc and Ugandan shilling, and coins of the Gibraltar and Falkland Islands pounds and the Zimbabwe
Gold. They are stored at most 500 pixels across, used as icons only where a currency has no freely licensed picture (since 2026-12-15; before, never), and those showing a note flat
and whole carry a SPECIMEN overprint. The Ghana cedi's notes come from English Wikipedia too, as
public domain under Ghana's law. Still without a picture of current designs after the first pass: the Hong Kong dollar,
the Gulf currencies, the yen, New Taiwan dollar, đồng and others whose Wikipedia article holds none.

A second pass the same day added English Wikipedia's fair-use copies for the Aruban florin, Brunei,
Fijian and Guyanese dollars, Chilean peso and Peruvian sol, lempira, Jordanian dinar, rufiyaa, kina,
Central African CFA franc, Algerian dinar, St Helena pound and the Hong Kong dollar's coins, and
found free Commons photos of current pieces of the yen (the 500 yen coin of 2021 and the 1,000 yen
note of 2024), dirham, Bahraini dinar, new shekel, forint and convertible mark. Still without a
picture of current designs: the Hong Kong dollar's notes, the Qatari riyal, the New Taiwan dollar,
the đồng, the yuan and others whose Wikipedia article holds none, among them the Angolan kwanza,
Burundian franc, Eritrean nakfa, Icelandic króna, Libyan dinar, São Tomé dobra, South Sudanese
pound, Samoan tālā, Tongan paʻanga and the Zambian kwacha.

A third pass looked at the remaining issuers' own sites. The National Reserve Bank of Tonga and the
Central Bank of Samoa publish their current notes, with no terms for reproduction: their 10 paʻanga
note of 2023 and 10 tala polymer note of 2023 are used as fair use, the Tongan with a SPECIMEN
overprint. Commons gave the Libyan dinar's 5 and 10 dinars notes and the Angolan kwanza's 50 kwanzas
of 1999. Still without a picture: the Hong Kong dollar's notes, the Qatari riyal, New Taiwan dollar,
đồng, yuan, Burundian franc, Eritrean nakfa, Icelandic króna, São Tomé dobra, South Sudanese pound
and Zambian kwacha. The Hong Kong Monetary Authority's and Iceland's pages were not found, Qatar's
would not open (a certificate error), São Tomé's bank site did not resolve, and Zambia's renders
only with JavaScript (all 2026-12-14).

A fourth pass used the Hong Kong Monetary Authority's 1,000 dollars note of the 2018 series (its
notice requires written consent for reproductions of notes, but not for images viewed on screens)
and the People's Bank of China's 50 yuan of the 2019 edition, both already marked as specimens, as
fair use; and, from Commons' categories, 500,000 đồng polymer notes, the Burundian 100 francs of
2011 and the Eritrean 10 nakfa of 1997. Still without a picture of current designs: the Qatari
riyal, New Taiwan dollar, Icelandic króna, São Tomé dobra, South Sudanese pound and Zambian kwacha.
The State Bank of Vietnam's, the Central Bank of Iceland's and the Banco Central de São Tomé e
Príncipe's pages show no images of notes; Qatar's, Burundi's and South Sudan's central banks' sites
did not answer.

A fifth pass found, for the Qatari riyal, a photo of Obaida Al-Banki's calligraphy for the fifth
issue of 2020, shown as an object. The pages built by JavaScript were then read through a browser:
the Central Bank of the Republic of China (Taiwan)'s currency museum gave the 100 dollars note of
2001, used under the site's terms (works published under the bank's name may be reproduced within
reasonable scope, with the source credited); the Bank of Zambia's site gave the K200 note of the
Heritage series and the Bank of South Sudan's the 1,000 pounds note of 2023, both as fair use. The
Central Bank of Iceland's pages show only close-ups of security features, and the Banco Central de
São Tomé e Príncipe's only notes from before the 2018 reform. The last two came from a second look:
the Central Bank of Iceland's English pages show the whole front of each note (the 10,000 krónur is
used as fair use, without an overprint, as the bank forbids altering the pictures on its notes),
German Wikipedia keeps a free photo of the 1, 10, 50 and 100 krónur coins (CC BY-SA 3.0, by Thorsten
Schmidt) that Commons deleted, and the Banco Central de São Tomé e Príncipe's poster for the 2018
reform shows the new dobra's notes and coins, used as fair use. Four current currencies had had no
picture of coins or notes at all, and were found the same day: the Syrian pound's 100 pounds note of
2025 (Arabic Wikipedia's non-free copy), the Macedonian denar's 5 denari coin (Bosnian Wikipedia's
copy of the National Bank's picture), the Mozambican metical's notes of the 2024 series (the Banco
de Moçambique's chart, its site's terms allowing non-commercial use with credit) and the Venezuelan
bolívar's 1 bolívar coin of 2021 (free on Commons). The National Bank of North Macedonia's site
refuses automated requests and the Banco Central de Venezuela's fails its certificate check, so
neither was used. Every current currency now has a picture of its coins or notes. Greek Wikipedia's
copies of the Icelandic and São Tomé notes were not used: they were taken from a collector's site.

A sixth pass (2026-12-14) turned to withdrawn currencies with one picture or none. Commons gave 43
pictures for 32 of them, among them the first for the Angolan real, the Castilian maravedí, the
Mozambican real and the Muscovite ruble, and others for currencies added the same day: the Fatimid
dinar, wampum, the cowries of Mali and Songhay, and the Hungarian gold florin. D15 was then widened
to withdrawn currencies, and other Wikipedias' non-free copies were used as fair use for ten that
Commons lacks: the Bosnian dinars of 1992 and 1994 and the Croatian dinar (Bosnian Wikipedia), the
Malian franc, the Gulf rupee, the New Hebrides franc and the Angolan and Mozambican escudos' coins
(German Wikipedia), the Mozambican escudo's 1,000 escudos of 1972 (Russian), the đồng of 1976
(Italian) and the Malaya and British Borneo dollar's 5 dollars of 1953 (English). The Gambian pound
still has no picture of its money: Commons's only one, the 4 shillings of 1966, was copied from a
collector's site (since 2026-12-25 it has the Smithsonian's). The Banco Nacional Ultramarino's notes in réis came from the Caixa Geral de
Depósitos, which took over the bank and keeps its archive: its study of the bank's note printers
(`Casa-fabricantes-papel-moeda-BNU.pdf`) shows a Luanda 5,000 réis note stamped payable at the São
Tomé agency (printed 1868), the Bolama agency's 5,000 réis specimen of 1909 (Portuguese Guinea) and
a Lourenço Marques 2,500 réis of 1906. The build takes each out of the PDF (`pdfImage` in
`OUTSIDE_FILES`: the JPEG of that size, stored whole in it). Printed from 1868 to 1909, they are out
of copyright and used as public domain (decided 2026-12-14). The National Reserve Bank of Tonga's
history of the currency gave the Government of Tonga's £1 of 1921–1935 and 4 shillings of 1936–1941,
as fair use. The Cape Verdean real and the Western Samoan pound had no coins of their own, and no
picture of their notes was found (the Caixa's studies show none of Cape Verde's; the Central Bank of
Samoa's site shows only the tālā): their galleries show the coins they used, Portugal's (a 40 réis
of 1847) and New Zealand's from 1934 (a florin of 1933 and a penny of 1940), captioned as such. The
European Unit of Account, a unit of account only, shows the Official Journal's pages that defined it
(Council Decision 75/250/EEC, its icon cropped to the basket of nine currencies) and used it
(77/250/EEC): legislation.gov.uk's scans on Commons, under the Open Government Licence 3.0, which
the build now accepts as an attribution licence. Greek Wikipedia's Gambian pound note was not used at first (the user allowed it on 2026-12-18, as a one-off; replaced on 2026-12-25):
it was taken from a collector's site. The Mamluk ashrafi has gold ashrafis of Barsbay (British
Museum) and of the later 1400s (LACMA). Cacao as money gained the Codex Mendoza's tribute pages for
Xoconochco and Quauhtochco (folios 47r and 48r, about 1541, the Bodleian's photographs, CC BY 4.0)
and a 1923 drawing of the Aztec glyph for 80 bales of cacao. The Babylonian shekel was silver
weighed out until coins came: its gallery now runs from a half-mina weight of Shulgi of Ur and the
Code of Hammurabi through a Kassite duck weight to tetradrachms struck at Seleucia on the Tigris
under Antiochos II and Orodes I. The Maria Theresa thaler's design has not changed since 1780, the
date every later one carries, so only a restrike's reverse was added. What was not found is task
R-086 in the research backlog. A further pass filled missing centuries of 14 medieval and early
modern currencies, from Commons categories (the BnF's coin photos, the Portable Antiquities Scheme,
the Museo Correr's zecchini, the dated florins of Prato's exhibition): the Fatimid dinar (1100s),
English penny (1000s), grivna (1000s, 1200s), hyperpyron (1300s), maravedí (1300s), Delhi tanka
(1300s to 1500s), Florentine lira (1200s, 1400s) and florin (1400s, 1500s), livre tournois (1400s),
Muscovite ruble (1500s), Hungarian ducat (1600s) and Venetian ducat (1500s, 1600s). The grivna's
Kievan type is dated by Ukrainian Wikipedia (from the 1000s to the Mongol invasion). The twelve
colonial pounds have bills of credit from 1709 to 1778, mostly the National Numismatic Collection's
photographs on Commons (public domain), with the Pine Tree shilling (Cleveland Museum of Art, CC0) for
Massachusetts. No Maryland or Georgia bill in pounds was found on Commons: Maryland's of 1770 and
Georgia's of 1778 are in dollars, and are captioned so. The deben of copper and of gold show the
Metropolitan Museum's deben weights (CC0), each under the deben its mass fits, from the Met's records
(2026-12-15): the bronze gazelle and bull's head of the New Kingdom weigh 87 g and 91 g a deben, the
copper deben; the seventy-deben stone of the Middle Kingdom weighs 1 kg, 14 g a deben, the gold deben.
The stone "five deben" of the Old Kingdom (13.5 g, one gold deben's weight) and the six-deben
limestone cube (no mass recorded) were taken out, since neither can be placed. Tomb paintings of gold
rings, such as Huy's (about 1353–1327 BCE), are later than the gold deben's last year. The
Genoese and Milanese lire, the Viennese pfund, the Danish mark and the Catalan, Valencian and
Majorcan lliures have their coins from Sailko's and Francesco Bini's museum photographs, the BnF,
the Bode-Museum, the Wien Museum and the Museo Arqueológico Nacional. The Wallachian leu, a money of
account, shows Ottoman coins of Selim III and Mahmud II. Rejected: the Classical Numismatic
Group's and Schulman's photographs (dealers), files whose names carry what look like a
catalogue site's numbers, and a Danish 2 marks with a "©AD" mark. Found on 2026-12-18: the Majorcan coins
of the 1600s and 1700s, the Catalan of the 1500s and the Milanese of the 1200s are the BnF's, which Commons files
under French titles ("Monnaie - Espagne, Catalogne, …"; search `intitle:"Monnaie"`), and the Viennese
pfennigs of the 1400s are the Kunsthistorisches Museum's (CC BY-NC-SA 4.0), found through Europeana. The Flemish pound has groats and double groats of the counts of Flanders from Louis of
Nevers (1322–1346) to Charles the Bold (1467–1477), from the BnF, the Portable Antiquities Scheme and a
Flickr photographer; Numisantica's photographs (a dealer) were not used. The Brabant groot has the BnF's coins
of Brabant: groats of Joanna (1384–1389) and Philip the Good, Charles V's gold real and Philip II's
half philipsdaalder of 1563. The South German gulden has a Bavarian Konventionstaler of 1778 (2 gulden), a
Kronentaler of 1828 and a Württemberg gulden of 1841; the Two Sicilies ducat has piastre of 120
grana (1834, 1853), 10 tornesi of 1847 and the gold 15 ducati of 1818, with a grano of 1791 since it was extended to
1734. The Swedish daler of account has daler of Eric XIV (1561) and Gustav II Adolf (1618), copper
plate money of 1658 and the 1700s, and the emergency daler of 1719. The Abbasid dinar and dirham and the
Ayyubid and Mamluk dinar have the British Museum's, LACMA's, the David Collection's and the
American Numismatic Society's coins and photographers' own; the Classical Numismatic Group's (a
dealer) and zeno.ru's (a collectors' site), which include every Ayyubid gold dinar on Commons, were
not used, so the Ayyubid 1100s show a silver dirham. Not found: an Abbasid dinar of the 1000s or
1100s, and an Abbasid dirham after 1000. The North Indian coinages have a Gurjara-Pratihara silver coin (National
Museum, New Delhi), a Kabul Shahi bull-and-horseman jital, Prithviraj III's jital and a gadhaiya
paisa; the Coins of India site's and CNG's photographs were not used. The West Indies pounds of
account have nothing on Commons from their years apart from Bermuda's penny of 1793, so their
pictures come from museums: Museums Victoria's "anchor money" of 1822 (CC BY 4.0) for Barbados,
Grenada and the six Leeward Islands, where Chalmers (1893, pp. 21–22, 55, 76, 84) has it sent or
made current; its Jamaican three halfpence of 1834, which Chalmers (p. 110) has imported that year,
and a Kingston penny token; its Barbados penny token of 1792 and the Smithsonian's pineapple penny
of 1788 (NMAAHC, CC0). The Guinea-coast cowrie has the NMAAHC's string of sixty cowries used in West
Africa (CC0). The islands' own cut and stamped money comes from the American Numismatic Society,
whose images of these coins carry the Public Domain Mark: Dominica's moco of 1798, a half dollar
stamped TORTOLA in 1801, the St Kitts and Nevis "dogs" of 1801 (Cayenne sous stamped SK and NEVIS)
and a Montserrat half bitt stamped M; pieces it records as forgeries were not used. The NMAH's
Dominica bitts have no open-access photographs; Te Papa's 1788 Barbados penny is all rights
reserved. The ANS answers slowly and resets connections when asked too fast: one request every 20
to 30 seconds worked.
The Cologne albus has the Berlin Münzkabinett's Weißpfennige of 1386–1414 and 1444 (public domain;
the Berlin catalogue, IKMK, names the denomination, which the Commons descriptions leave out) and,
for 1509 to 1739, the Staatliche Münzsammlung München's albus coins through KENOM (CC BY-NC-SA
4.0; KENOM's many CC0 albus coins from Leipzig are Hessian and Frankfurt issues, not Cologne's).
The Navarrese penny has the BnF's coins of Charles II, Blanche and John II, among them Blanche's
penny; the BnF's "4 cornados of Charles III" was left out, as its CAR VI and octagonal flan look
like Charles II of Spain's (VI of Navarre) of the late 1600s. The Pisan lira has grossi of 1264 to
1312, the BnF's picciolo of 1325–1350 and a florin of about 1370–1380.

Icons recropped on 2026-12-15 to one object, where the whole photo has a label, a scale or a second
piece: the deben gazelle, the grivna (one Kievan grivna of the State Historical Museum's case), the
Muscovite denga, the Wallachian leu's 6 kuruş, the Flemish double patard, the Siamese pod duang
(centred), the Niger-bend cowrie (the shell from Lister's plate) and the wampum (the strands at the
Seneca Iroquois National Museum). The Gujarat dramma's icon is now Jean-Michel Moullec's silver
Chaulukya drachm of about 950–1050 (CC BY 2.0, from his Flickr; his billon one of 1050–1150 is in the
gallery), in place of a photo of a coin in a labelled plastic holder. The Guinea-coast cowrie's icon is a
photo of cowries from Ghana's Volta Region (CC0). The wampum gained the Peabody Museum's peace-treaty
belt of the 1600s (CC0) and a Long Island quahog shell at Pointe-à-Callière (CC BY-SA 4.0). Nothing
more of cowrie money in the Niger bend was found on Commons, nor in the Smithsonian's or the Met's
open collections (their cowries are Chinese, Oceanic or without a place); Commons's 1854 drawing of a
"full-grown cowry" may not show the money cowry, and a modern necklace at the Royal Ontario Museum and
a wampum lot of 1750–1800 (after the wampum's last year) were left out.

The thirteen colonies' pounds show the flags over them: England's cross until 1707, Great Britain's
union flag to 1775, the Continental Union Flag of 1775–1777 and the thirteen-star flag from 1777
(`FLAG_ERAS`, dated by the flags' Wikipedia articles). Great Britain's, the longest, is shared by all
thirteen, so their notes stay the icons. Each colony's own emblems are in its gallery where Commons
has them: the Red Flag of New England (first recorded in 1686) for Massachusetts, New Hampshire,
Connecticut, Rhode Island and the wampum; the Massachusetts Bay Colony's seal, Revere's seal of 1775
and the Pine Tree Flag of 1776; Rhode Island's anchor seal; New York's "George Rex" flag and beaver
ensign of 1775; the Pennsylvania Associators' flag of 1747; Virginia's colonial seal (a wax impression
of 1767–1776 at the Met, CC0, and a drawing of 1714); the Moultrie flag of 1775 for South Carolina;
the Calvert banner and the arms in Maryland's laws of 1765; North Carolina's provincial seals of 1730
and 1767. Several are modern drawings or reconstructions (CC BY-SA), and say so. No seal or flag of
Georgia, New Jersey or Delaware from their pounds' years was found on Commons or in Wikipedia's articles
on them (their state seals are modern drawings), so each has a picture of the colony instead: Kitchin's
map of Maryland with the Delaware counties (1757), the view of Savannah of 1734, and the map of East
and West New Jersey of 1706. Connecticut's first seal (1639–1687) ends before its pound begins.

The cowries of the Niger bend and the Guinea coast came from the Maldives. Both galleries show money
cowries on a Maldivian beach (Frédéric Ducarme, CC BY-SA 4.0) and Maldivian specimens at Naturalis
(CC0).

Frankfurt's gulden of account shows the city's own coins: gold gulden of 1508 and 1618 and a taler of
1638 from the Staatliche Münzsammlung München through KENOM (CC BY-NC-SA 4.0). The Historisches Museum Frankfurt's gold gulden of the 1400s on Commons are GFDL, used since the user accepted that licence (2026-12-15). None of the 1300s was found. The Valencian lliura adds a real of Martin I (1396–1410; Universitätsbibliothek Leipzig
through KENOM, CC0) and a dihuité of Philip III (Museu de Prehistòria de València, CC BY-SA 4.0). No
Valencian coin of the 1400s with a free licence was found: the real of Alfonso V on Commons is a
dealer's photograph (D15), and KENOM's reals of Ferdinand II are Navarre's. The assignat ruble shows a 50-ruble note of
1807 (National Museum of American History) and a 10-ruble note of 1812 (Bank of Russia museum), both
public domain; the other assignats on Commons come from dealers' or collectors' sites (D15).

Current currencies whose infobox pictures left a century out (2026-12-15): Cape Verde's escudo adds the
Banco Nacional Ultramarino's 10 centavos of 1914; the lempira a 10-centavo coin of 1956 (BnF); the
Mauritian rupee its 10-rupee note of 1930 (British Museum, CC BY-SA 4.0) and 10-rupee coin of 1971.
Nothing was found for the Cuban peso in the 2000s or the Gibraltar pound in the 1700s (Gibraltar used
Spanish money then); Cape Verde's 1989 notes on Commons are copied from a collector's site (D15). The Siamese tical
adds pod duang of Rama I, Rama III and Rama IV (Tanakorn Srichaisuphakit, CC BY-SA 4.0), from the same
series as its Rama II, Narai and Maha Chakkraphat pictures.

The five ancient currencies added on 2026-12-15 (R-024) use museum photographs: the Lydian stater a gold
stater of Croesus (Met, CC0) and early electrum (Bode-Museum; the Artemision at Ephesus); the Persian siglos
a Münzkabinett Berlin coin and another (CC BY-SA); the Seleucid drachm two at Yale (CC0) and one at the
BnF; the Parthian drachm three at the Met (CC0); the kārṣāpaṇa a Maurya punch-marked coin at Cleveland
(CC0) and two by Jean-Michel Moullec (CC BY 2.0). Classical Numismatic Group's and NumisBids' photographs
on Commons were left out (D15).

The four pesos added on 2026-12-15 (R-024): Costa Rica's coins of 1875 and 1890 (BnF) and a Banco
Herediano note; El Salvador's Banco Occidental peso of 1910 (NMAH) and gold 20 pesos of 1892 (BnF);
Honduras's Banco Atlántida peso of 1913 (NMAH); Ecuador's Banco del Ecuador peso (CC BY-SA 4.0).
"Costa Rica 1889 10 Pesos.jpg" on Commons is a postage stamp, and the gold pesos of 1873 a photograph
of a screen; neither is used. The Yunnan cowrie (2026-12-15) shows cowries of the Nanzhao and Dali
kingdoms from the Three Pagodas at Dali (Dali Museum, CC BY-SA 4.0), and the Maldivian money cowries its
shells came from. The Western Han bronze cowrie containers on Commons are a thousand years too early.

Six more currencies added on 2026-12-15 (R-089, R-024). Commons has no picture of cowries used in
Bengal in 1669–1860, so the Bengal cowrie shows a Pala-period hoard of 242 cowries from Nalanda
(8th–12th century, CC BY-SA 4.0), the Maldivian beach, a money cowrie in the University of
Chittagong's museum, and a money changer with cowries photographed by Shepherd and Robertson in
northern India before 1876 (public domain). The Irish milch cow shows Kerry cattle, the old Irish
breed (CC BY 2.0 and EB1911), and a cattle raid from Derricke's Image of Irelande (1581). Athens's ox
(added 2026-12-24) has a Geometric bronze bull from the Walters Art Museum (public domain). The
Nepalese mohar has seven mohars of 1696–1847 (CC BY-SA and Jean-Michel Moullec's CC BY 2.0); Scott
Semans's and MA-Shops' photographs were left out (D15). The Burmese rupee has a British Indian
rupee of 1862, an Imperial Bank of India promissory note from Rangoon (1926) and the Military
Administration of Burma's 1 rupee (1945); English Wikipedia's copy of the 1948 rupee note comes
from a collector's site and was not used. The Latvian ruble has the 1 rublis note of 1919; Commons's
other notes of 1919–1920 are the Riga Soviet's or were copied from collectors' sites, and its
"50 LV rubļi" is of 1992. The East African florin (1920) still has no picture: the only coin on
Commons, marked as own work, looks like a screenshot of a grading service's photograph.
The Tunisian rial has the first Tunisian banknote (50 rials, 1847), a silver rial of 1850/51 and gold
50 and 100 rials of 1855–1860 (all by one uploader, public domain and CC BY 3.0). The first North
Korean won has the Central Bank's 1, 5, 10 and 100 won notes of 1947 (CC BY-SA 4.0). The Moroccan
rial (1882–1920) has none: the only coins of its years on Commons, three uploaded by one user as
own work, include a photograph of a coin in a grading service's holder, and the others are named
by grade; the Bibliothèque nationale's Moroccan coins there are of 1859–1873. The Cape Verdean
real's 40 réis, filed on Commons as 1847, is the Prince Regent João's of 1814, as its description
and legend show; its caption now says so, and its icon is cropped to the coin.
The Bolivian sol has the Bibliothèque nationale's 8 soles of 1832, 1844 and 1863 and a sol of 1858
(KENOM, CC0); the 8 soles of 1834 and 2 soles of 1863 on Commons come from dealers (cgb, GoCoins)
and were left out. The Afghan rupee (1891–1922) has no coin: the two on Commons were taken from
collectors' sites, and KENOM has none.
The Mauritian dollar (1820–1876) has the Mauritius Commercial Bank's 50 dollars of 1840 and the
government's 1 dollar of 1842 (HVB Stiftung Geldscheinsammlung through KENOM, CC BY-NC-ND 4.0, shown
whole) and a Museums Victoria anchor-money quarter dollar of 1822, of the type first struck for
Mauritius in 1820; Museums Victoria's search, which might hold the 1820 pieces, is behind a bot check.
The Lithuanian auksinas has the Darlehnskasse Ost's 1 mark and 1000 marks of 1918 (public domain;
the 1000 marks from the National Numismatic Collection); the other Darlehnskasse Ost notes on Commons
were copied from a dealer's site (banknoteworld) and its 50 auksinas from a collectors' site (Colnect).
X-DEF became the Frankfurt pfennig (1160–1689, R-091), so its gold gulden and taler gave way to its
pfennigs: Frederick Barbarossa's bracteate of about 1170 (Münzkabinett Berlin, CC BY-SA 4.0) as the
icon, the Historisches Museum Frankfurt's bracteates of the 1100s and hellers of the 1400s (GFDL), a
bracteate of Rudolf I (Landesmuseum Hannover through KENOM, CC BY-NC 4.0) and a Schüsselpfennig of
the early 1600s (Landesmuseum Halle through KENOM, CC0).
The Madagascar–Comores CFA franc has the bank's 100 francs overprinted for the Comoros (public
domain) and a 5 francs of 1953 (CC BY-SA 4.0); the other Malagasy franc coins on Commons were taken
from Numista, a collectors' site. The Lithuanian auksinas's icon is the front of its 1000 marks.
The Spanish escudo of 1864–1868 has a gold 10 escudos of 1868 (CC BY-SA 4.0) and Ghent University
Library's half céntimo de escudo of 1867 (CC0); Numismática Pliego's and cgb's escudos on Commons
(dealers) and a composite of the series were left out. The Nicaraguan peso has the BnF's 10
centavos of 1880, 20 centavos of 1887 and 5 centavos of 1899. The Greek phoenix adds a 5 phoenixes
note from Paparrigopoulos's history (public domain), a harsh scan that was its icon until 2027-01-02. Its icon is now a
silver phoenix of 1828, which CNG licensed on Commons. The phoenix from its Wikipedia infobox, an altered copy of another
CNG photograph, is left out (EXCLUDED_INFOBOX_FILES in overrides.ts, which drops a file from an infobox's pictures).
The Haitian gourde of 1813–1870 has the BnF's coins of Pétion (1817), Boyer (1829), Faustin I (1850)
and Geffrard (1863, Heaton's bronze) and the National Numismatic Collection's 10 gourdes of 1827. The
gourde of 1870–1872 and the Saidi rial (1970–1972) have no picture: Commons's Haitian notes of those
years were taken from Numista and its Omani baisa notes from banknotes.it (collectors' sites), and its
photograph of Oman's notes shows the Oman Currency Board's of 1973 on.
The eight colonial currencies of R-097: the Danish West Indian daler has the 4 daler of 1905, 10
cents of 1878 and Leipzig University Library's 10 cents of 1859 (KENOM, CC0); the Hawaiian dollar
the National Numismatic Collection's dollar of 1883 and the half dollar used as a consul's seal;
the German East African rupie the 1890 rupie (CC0, the icon), 5 heller of 1908 and the National
Numismatic Collection's emergency rupie of 1915; the Sarawak dollar notes of 1929 (KENOM) and 1935
and a cent of 1930; the Eritrean tallero two of 1891; the Italian Somaliland
rupia the Banca d'Italia's rupia of 1920 (KENOM); the venezolano the Münzkabinett Berlin's of 1876
and 1879. Left out: CNG's talleri and Hawaiian dime, MA-Shops's Hawaiian quarter, Bisco5's
(a dealer's) German East African note of 1917, and the Somali rupias, Sarawak notes and somalo note
on Commons that come from ucoin, banknote.ws and Ron Wise's World Paper Money (collectors' sites).
The somalo has no picture.
The British Guiana dollar (1839–1948) has silver four pence of 1891 (CC BY 4.0, the icon) and
1936; the $20 note of 1942 on Commons comes from an auction catalogue, and the joe notes and the
BnF's coins are from before 1839.
The Puerto Rican peso (1812–1900) has the peso of 1895 (CC BY-SA 4.0, the icon) and the BnF's 5
centavos of 1896; another 1895 peso on Commons comes from the CoinTalk forum and the notes of 1895
from banknotes.com and banknote.ws, and were left out.
The assignat has the National Numismatic Collection's 100 livres of 1790 (the icon) and 5 livres
of 1791 and a 25 sols of 1792; the mandat territorial the Musée Carnavalet's mandat of 5 francs and
promesse of 500 francs (CC0) and the National Numismatic Collection's promesse of 25 francs, all
of 1796. The East African florin and the Moroccan rial still have none (see above). The Soviet roubles of 1922 and 1923 have notes of the Belarusian museums (the
National Bank's museum, Lyuban and Orsha; public domain), the chervonets a 1 chervonets note of
1922; the gold chervonets of 1923 on Commons comes from imperial-mag.ru and gelos.ru (dealers),
and was left out. The Bohemian and Moravian koruna has the National Numismatic Collection's 5,000
korun of 1943 (the icon, its front) and 100 korun of 1940 and a 1 koruna note of 1940. The Omani
rial has a 10 rials note (CC BY-SA 4.0), a 1 rial note (CC BY 4.0) and the polymer 1 rial of 2025
(CC0, from the Oman News Agency); the ouguiya a 100 ouguiya note of 2017 and a 20 ouguiya coin of
2018 (CC BY-SA 4.0); the Maldivian rupee two more photographs of its notes in the National Museum,
Malé. The pod duang of the Siamese tical and the mameitagin and chōgin of the Japanese silver monme
are coins, so they are shown as coins (not masked to a circle). Left out: the somalo's coins and
note (ucoin and Ron Wise's World Paper Money), the Gambian pound's 4 shillings of 1966
(worldcoinsinfo), the Saidi rial coins (180-pixel images that look copied from a catalogue, with no
source), the 2018 dobra (nothing on Commons but the poster), and Commons's other ouguiya coins of
2017–2018 (ucoin). The American Numismatic Society holds the somalo and its centesimi of 1950,
the Saidi rial notes of 1970 and the Gambian coins of 1966, but its records of them have no photographs.
The occupation currencies of R-095: the Federal Reserve Bank of China yuan has a photograph of three
of its notes from the uploader's collection, the Central Reserve Bank of China yuan its 10,000 yuan
of 1944 (the icon, its front), the Mengjiang yuan a Mengchiang Bank 5 fen note, and the Manchukuo
yuan a 5 yuan note, a 10 fen coin of 1938 (CC BY-SA 4.0) and a 5 fen coin of pressed fibre; nearly
all of Commons's other notes of these banks were copied from Banknote.ws, Primal Trek, banknotes.com
or NumisBids and were left out. The Croatian kuna of 1941–1945 has 5,000 kuna of 1943 and 100 kuna of
1941 (CC BY-SA 4.0) and the Auckland Museum's 1 kuna of 1942 (CC BY 4.0). The Serbian dinar of
1941–1944 has the G+D Stiftung (formerly HVB) collection's 100 dinara of 1941 through KENOM (CC
BY-NC-ND 4.0); that collection's records of the 1,000 dinara of 1942 and the 100 dinara of 1943 show
each other's photographs, so they were left out. The East African florin now has Museums Victoria's specimen florin of 1920 (CC BY 4.0), and the
Saidi rial a ½ rial Saidi note of 1970 (Flickr, Vintage Printery, CC BY-NC-SA 2.0), both found
through Openverse. Still none for the somalo (Flickr's 1950 centesimi are a
jeweller's pendants), the Gambian pound, or the dobra of 2018: the Banco Central de São Tomé e
Príncipe's "current family" page shows the old dobra's notes and coins, and the Smithsonian's
open-access records and the Internet Archive have nothing for them.
The Japanese occupation dollar of Malaya and peso of the Philippines have the National Numismatic
Collection's notes of 1942, 1944 and 1945 (the icons the 1 dollar and 1 peso of 1942, their fronts).
The Saint-Domingue livre has the BnF's 4 escalins
and 1 escalin of Le Cap (1781) and Toussaint Louverture's 1 escalin of 1802.

The Moroccan rial has Hassan I's dirham of 1299 AH and half dirham of 1310 AH, both struck in Paris
(KENOM, CC BY-NC 4.0); no photograph of the rial itself with an open licence was found. Other
currencies added in December 2026:

- **KENOM**: the Gold Coast half ackey of 1818 (Landesmuseum Hannover, CC BY-NC 4.0; its ackey of 1796
  is earlier than the entry), the Danish West Indian 24 skilling of 1766, 2 skilling of 1816 and 20
  skilling of 1840 (Universitätsbibliothek Leipzig, CC0), the French Indian 1 roupie of 1919 and 5
  roupies of about 1937 (CC BY-NC-ND 4.0), and a pagoda with Vishnu (Göttingen, CC BY-NC 4.0), a type
  the record says the Dutch struck first and the British copied at Madras. Search it by a single
  place name in German, as `https://www.kenom.de/search/-/Marokko/1/`. Its record of the 3 gulden of
  Demerara of 1809 has no photograph.
- **American Numismatic Society** (public domain mark): Demerary and Essequibo's 3 guilder of 1816 and
  1 guilder of 1809.
- **Commons**: the 20 Neu-Guinea mark of 1895, the Burma notes of 1942–1944 (both National Numismatic
  Collection), Ceylon's stivers of 1803 and 1815, the Philippine gold 4 pesos of 1865 and peso of 1862,
  the Canadian Bank of Commerce's 5 dollars of Port of Spain of 1939, Prinsep's engraving of a Madras
  double pagoda (1834), the Omsk government's 25 rouble bond of 1919 (Belarusian museums), and
  Massachusetts's 2 dollars of 1780 (Harvard), a new emission bill: its back carries the United States'
  guarantee under the resolution of 18 March 1780.
- **Left out**: the Madras star pagoda and Danish West Indian daler of Classical Numismatic Group, the
  French Indian notes copied from Banknote.ws, and a Spanish coin with a French Indian cock that
  Commons files under fake countermarks.
- **Not found**: the Cape rix-dollar.

The Ukrainian karbovanets of 1942–1944 has the backs of the Zentralnotenbank Ukraine's 1, 5 and 100
karbovanets (KENOM, CC BY-NC-ND 4.0), because the fronts carry a seal with the Nazi emblem. The
karbovanets of 1992–1996 has the National Bank's coupons of 1992 and 1995 (Commons, {{PD-UA-exempt}}),
and the Algerian franc notes of 1880 and 1884 (KENOM, CC BY-NC-ND 4.0). Left out from KENOM: an 8 reales
and a gold scudo found under Barcelona, which are lead casts of Mexican and Aragonese coins.

The Azorean real (2026-12-18) has the National Numismatic Collection's 10,000 réis note of 1905,
overprinted "Moeda insulana" and "Açôres" (public domain), a 20 réis of Luís I, 1865 (CC0), and a
Spanish 5 pesetas of 1871 with the crowned G.P. countermark (CC BY-SA 3.0). Commons's 8 reales of 1786
has the same later countermark, so it isn't a picture of the 1700s. The São Tomé dobra of 2018 now has its
200 dobras note, taken out of the central bank's poster in PDF, beside the poster itself. Left out: the
Cory Library's scans of Cape rix-dollar notes (Rhodes University: a licence must be asked for); Commons's
Haitian notes "of the Bank of the Republic of Haiti", which come from Numista; and its croat of
Ferdinand II (CNG). The Banco Central de Cuba shows a 1 peso note of 2006, but its terms forbid copying
without authorisation. The Fitzwilliam Museum (a Cape note, Azorean coins) and Museum Wales (Azorean coins)
could not be read: the first's certificate doesn't cover its data site, the second refuses automated visits.

The West Indian pounds added on 2026-12-18 have pieces of the Spanish dollar stamped for each island, from the
American Numismatic Society (public domain mark): St Vincent's six bits of 1811–1814 and half dollar of 1797, St
Lucia's segment of 1813, and Trinidad's shilling of 1811. The Society marks several others of these as counterfeits
or forgeries (1985.134.9, 1985.134.21, 1985.134.25, 1969.118.105, 1969.222.3394); they weren't used. The Bahamas
pound has its own copper penny of 1806 from Museums Victoria (item 82759, CC BY 4.0) and two Spanish dollars,
which its Act of 1788 rated at 8 shillings. The museum's site is behind a bot check, so the user opened the page
and saved both sides by hand, 500 pixels wide; they are kept in `scripts/pictures/originals`, which an
`OUTSIDE_FILES` entry's `image` may name in place of an address. The Bahamian pound has the Bank of Nassau's 5 shillings specimen of the 1800s, also from the Society.

The Dominican paper peso of 1865–1870 has a 2 pesos note of 1867 and a 5 centavos note of 1866 (2026-12-20), from
_Billetes y monedas del siglo XIX e inicios de la reforma monetaria_ (Banco Central de la República Dominicana, 2011),
p. 32, in the bank's online repository. The book forbids reproducing it without permission; only the two notes were cut
from the page, and they are out of copyright by age. The cuttings are in `scripts/pictures/originals`. Commons's 25 pesos
of 1864 was not used: it is the Spanish province's, and comes from a forum.

The somalo has the 10 somali note of 1950 of the Cassa per la Circolazione Monetaria della Somalia (2026-12-20), from
the British Museum (1984,0605.1699, CC BY-NC-SA 4.0), whose collection a browser opened. The museum's one photograph
shows both sides, one above the other; each side is cut from its 925 × 1300 copy and kept in `scripts/pictures/originals`,
since the museum's image server leaves out its intermediate certificate and the build can't fetch from it. The back is
dated "1950 ROMA". The museum's other notes of the Cassa (5, 20 and 100 somali) and its coins of 1950 have no photograph,
nor do the American Numismatic Society's coins of 1950 (1950.143.14–18). For the gourde of 1870–1872, the British Museum
has a 20 gourdes of 1871 (1984,0605.1302) without a photograph; the Society's Haitian notes are of 1827 and 1868, and the
Rijksmuseum has none.

The somalo's other money came on 2026-12-24 from the issuer's own book, _La Cassa per la circolazione monetaria della
Somalia_ (Rome, 1966; photographed in the Johns Hopkins Digital Archive on Currency Boards), whose plates 8–10 and 12–15
are facsimiles: the notes of 1, 5 (types of 1950 and 1951), 20 and 100 somali, and both sides of the coins of 1 somalo
and 50, 10, 5 and 1 centesimi. The book's title page gives no terms for reuse, and its copyright wasn't settled, so they
are used as fair use (D15), at most 500 pixels, the notes overprinted "SPECIMEN". D15 allows that only without a free
picture; the user allowed the exception. Plate 11, the 10 somali, isn't used, as the British Museum's is free. The
captions follow the ordinances the book reprints (a leopard on the silver coins, an elephant on the bronze). On
2026-12-25 the user had the coins' plates, a rough scan, replaced by the Rome Mint museum's photographs of proofs of the same
five coins, under its terms (D15); the notes' plates stay.

The Haitian gourde (from 1872) had one note, of 2004. Four came on 2026-12-24 from Albert Pick's collection, now the
Giesecke+Devrient Stiftung's (formerly the HVB Stiftung's): 25 centimes of September 1875, 1 gourde of 1892, 2 gourdes
of 1914 and 2 gourdes of about 1925–1932. They are CC BY-NC-ND 4.0, so shown whole. The licence and dates were read on
bavarikon's record pages. The images are from the Deutsche Digitale Bibliothek's image server, as bavarikon's refuses
scripts; the Bibliothek's own record pages were down, so its licence line was not read.

The gourde of 1870–1872 has its two notes, 20 and 10 gourdes under the law of 22 July 1871 (2026-12-20), cut from p. 33 of
Bernard Schaaf, _Paper Money of Haïti: A Pictorial History for the Non-Numismatist_ (Dartos Enterprises, 2011), which the
Internet Archive and the Newman Numismatic Portal hold (`haitipapermoney`). The book forbids reproducing it without
permission and doesn't say where its pictures of notes come from; Schaaf was a collector. The user allowed using them
because no other picture was found, and the notes are out of copyright by age. The 10 gourdes is a poor copy. Searched
without result first: Te Papa, Auckland Museum, Powerhouse, Museums Victoria, DigitaltMuseum, Finna, Yale, Harvard, the
Library of Congress, Gallica, the National Museum of Denmark, the American Numismatic Society, the Rijksmuseum and the
Newman Numismatic Portal's image records; NYPL (checked by the user), the Fitzwilliam and Penn could not be searched by
script or browser. A free photograph should replace them.

Twelve currencies added on 2026-12-19 and 2026-12-20 had no picture of their money; on 2026-12-21 they got
these. From the American Numismatic Society: Tobago's moco of 1798, Trinidad's holed dollar and shilling of 1811, Costa
Rica's countermarked 8 reales of 1846, Colombia's 2 reales of 1823 and 8 reales of 1821 (public domain mark), and
Honduras's 1 real of 1832 (CC BY-NC 4.0). The Society marks its Trinidad 9 shillings 1969.222.3430 and Bogotá 8 reales
1985.51.79 as forgeries; they weren't used. From Commons: grivna ingots for the grivna of kuna, the BnF's deniers parisis
for the livre parisis, the National Numismatic Collection's 1 pound for the Japanese Oceanian pound and 1,000 mark for
the Papiermark, New Guinea's penny of 1936, British Honduras's cent of 1889 and a Spanish dollar countermarked for the
Hejaz. Commons's "Silver Rupee Madras Presidency.JPG" has no source or description; the Arcot rupee has a Madras half
rupee from the Society instead (its 1940.160.1236 is a French rupee of Pondicherry). Then: the Society's Mexican dollars
stamped GR for British Honduras; a bronze plate for printing huizi (National Museum of China); Morse's diagram of the
Haikwan tael (1918), a unit of account; the Nejd countermark for the Hejaz and Nejd riyal; and, for currencies that used
another country's money, an Australian penny (Solomon Islands), an Italian 20 centesimi (Italian Somaliland), a French
note (Saint Pierre and Miquelon) and a Canadian 5 cents (British Columbia). Rejected: Commons's ½ qirsh of 1925 (from
uCoin) and the same uploader's ¼ qirsh, a 27 francs of Saint Pierre (from cgb) and a 20 francs (from a collector's
blog). The West Indian dollar of account has none: it was never a coin or note.

On 2026-12-25 the Solomon Islands pound got its own note, the Government's 5 shillings of 1926, from Clive Moore's
_Solomon Islands Historical Encyclopaedia 1893–1978_. It is the site's 150-pixel copy, the smallest picture in the app;
the links to larger files are broken and the Internet Archive has none. It turned out to match the picture on a
collector's site, Numismondo (the same serial number, A/1 04707, and the same stain; nearly the same file name), whose
pages ask people to request permission. So the encyclopaedia's CC licence is not relied on: the user allowed the picture
the same day as a one-off, as fair use, until Numismondo answers or another picture is found, like the Gambian £5 before
it. It carries "SPECIMEN", and the Australian penny, being free, is the icon again.
The same day two more currencies got their own money, under their holders' terms (D15). The Gambian pound has both sides of
the Currency Board's £1 and of the six coins of 1966, from the Smithsonian (the user's decision); they replace the £5 from
Greek Wikipedia, whose copy came from a collector's site. The Italian Somaliland lira has both sides of its 10 and 5 lire of
1925 from the museum of the Rome Mint, which struck them; the Italian 20 centesimi stays as the icon, being free.

Later on 2026-12-21, two of those got their own money, from the British Museum (CC BY-NC-SA 4.0), whose image server
leaves out its intermediate certificate; the files were fetched with the certificate its issuer publishes added, and
kept in `scripts/pictures/originals`. Saint Pierre and Miquelon has the 5, 10 and 20 francs of the Caisse Centrale de
la France d'Outre-Mer for the islands (2005,1212.1–.3), which the museum dates 1950–1960; each photograph shows both
sides, and each side is cut from it. Its 2005,1212.4 and .5 (1 franc 50 of 1947 and 2 francs 100 of 1963, countermarked)
have only a Canadian note's photograph, filed with them by mistake, as are Canadian notes among .1–.3's images. British
Columbia has the crown side of the Government's gold 10 dollars of 1862, a trial issue (1864,1203.2); the museum has no
photograph of its other side, only of the coin's ticket, and its 20 dollars (1864,1203.1) is "not available for
download". The Bank of Canada Museum photographs both sides of notes issued at Victoria by Macdonald & Co. (1863) and
the Bank of British North America (1859–1860); its pages state no licence, but each image is stamped "© Bank of Canada /
Banque du Canada" across the note, and the user decided (2026-12-21) not to use them. The Royal BC Museum's three
Macdonald notes are licensed only on application. Neither was used.

The francs of Guadeloupe, Martinique and Réunion (2026-12-18) have their own coins of 1903, 1897 and 1922, and
1955, from the BnF, the American Numismatic Society and a Commons photographer; the Guadeloupe Colonial Treasury's
1 franc note of 1863 (National Numismatic Collection); and a 25 centimes token of 1920 (Musée Carnavalet, CC0).
Rejected: Commons's 25 francs of the Banque de la Guadeloupe, 1942 (a collector's blog) and 2 francs of the
Banque de la Réunion, 1943 (the dealer cgb). The BnF's coins also went to the Ecuadorian sucre and the Honduran peso.

Also from the American Numismatic Society on 2026-12-18 (public domain): Grenada's cut bitt of 1787 and four bitts of
1814, a dollar of 1777 stamped for Montserrat and an Antiguan merchants' farthing of 1836. Its Montserrat quarter
1969.118.115 is recorded as a counterfeit and was not used. Newfoundland's cent of 1865 is the BnF's.

Second pictures were added the same day for the Belgian Congo franc (ANS, CC BY-NC), the Paraguayan peso, the
Pakistani rupee and the Icelandic króna. Commons's Icelandic 5 aurar of 1946 is the dealer cgb's and was not used.

The Portuguese Indian rupia (ANS 1881 rupia, a half tanga of 1903), the Angolan real (a Luanda note of 1909, ANS) and
the Syrian pound (a coin of 1994) also gained pictures. The ANS's Goan 300 réis of 1834 is listed as a pattern and
was not used.

The French Indian rupee and the Danish West Indian rigsdaler no longer show the flags of British India
and the U.S. Virgin Islands (`NO_FLAG`): their icons are their own note and coin.

The Muscovite ruble's icon is now a wire kopeck of Mikhail Fyodorovich (1613–1645; Portable
Antiquities Scheme, CC BY-SA 2.0), whose legend reads clearly, in place of a worn denga of Ivan IV.
The Swedish riksdaler of 1777–1873 has a 1 riksdaler specie of 1845 (CC BY-SA 3.0) as its icon. The
Genoese lira's icon is cropped to the obverse of its 3 scudi of 1713.

The European Currency Unit (1979–1998) had no notes or circulating coins. Its gallery shows the
pieces made in it, each captioned with what it is:

- Commemorative coins issued in ECU: France's 100 francs / 15 écus of 1990, Luxembourg's
  25 ECU of 1998 (the icon, cropped to the reverse; Commons, CC0), Gibraltar's 35 ecus / 25 pounds of 1992, a Dutch 10 ecu
  proof of 1995, and an Irish 10 ECU proof of 1990 (photographed in the National Museum of
  Ireland). Whether the Dutch, Irish and Luxembourg pieces were legal tender has not been checked.
- Private pieces: the Rijksmuseum's "Ecu der Nederlanden", a medal of 1992 for the Royal Dutch
  Numismatic Society's centenary (Commons, CC0); two brass tokens, "ECU 1993" and "Europa III",
  which the photographs alone identify as private (their Flickr pages carry no description); and a
  10 ECU specimen note of 1992 sponsored by Euroserv.

Nothing was found for the European Unit of Account (1975–1978), on Openverse or Commons. The
"Europa" pieces of 1928 on Commons (Category:Europa (coinage)) are an interwar private issue,
unrelated to either unit. Gibraltar's Eurotunnel ECUs are in the Science Museum Group's collection,
whose site refuses automated requests, so that picture's licence could not be checked.

Added on 2026-12-16 (R-092, R-093), all public domain from Commons: the Confederate States dollar (a 10
dollars of 25 July 1861 as the icon and a 500 dollars of the 1864 issue, both the National Numismatic
Collection's) and Continental currency (a 20 dollars of 10 May 1775, the University of Notre Dame's, as the
icon, and a 1 dollar of 9 May 1776, Harvard Business School's Baker Library). The Massachusetts-Bay 20 dollars of
1780 on Commons, a note of the "new emission", is credited to a dealer's site and is not used.

Added on 2026-12-18 (R-121): a second picture for 73 currencies that had one, 50 of them from Commons. Each file, its licence and
what it shows are in the [report](../../docs/research/investigations/R-121-second-pictures/REPORT.md), with the 15 currencies
left with one picture and what was searched.

On 2026-12-24, 26 currencies without a picture of their money got one (R-086). From Commons: the Liberian dollar of 1847–1907,
both North Vietnamese đồngs, the lira and franc of Lucca (BnF and Berlin), the medieval Serbian dinar, the Ilkhanid
dinar (dirhams, its sixths, since the dinar itself was a sum of account), the Golden Horde dang, the Zurich gulden (the
Winterthur Münzkabinett's thalers and its half), the Moroccan mithqal (copper falus and a coin of Essaouira), the South
Russian and Primorye roubles, the Argentine real, the Ukrainian karbovanets of 1918–1920, and a labour note of 1833 (National Library of Wales, CC0). From outside Commons (table below): the
nzimbu shells, the North German thaler and vaðmál. Units that were goods show the good: the salt bar, the manilla, the
beaver token and skin, rice bales, and hogsheads of tobacco in two later book illustrations (one since replaced; see 2026-12-25 below).

Four of these were stand-ins: X-CNQ had the print of a Song note plate whose own text reads
除四川外, "except in Sichuan" (replaced on 2026-12-31, below); X-ISV had Swedish vadmal and X-MDT Virginia's tobacco (both replaced on 2026-12-25, below); and X-MNZ has a scan of a reprint of the 1921 loan note as its icon (original notes are in its gallery since 2026-12-25, below).
Not used: Commons's Moroccan dirhams of 1777 and 1858 (copied from Numiscorner, a dealer), its "Marocco, fels" (a Persian
coin), the Mongolian 10 dollars of 1924 (looks like a frame of a video), the Mongolian bond of 1921 (from a collectors'
site), a Zurich schilling of 1640 (from eBay), the Ilkhanid 6 dirhams "own work" (looks like a dealer's photograph), and
"Martin's Best Virginia" (the British Museum's photograph, uploaded as public domain). The Weltmuseum Wien's salt bar is CC BY-NC-SA on
Europeana, but the museum's own page allows private use only.

Searched for these without result: Commons (its search was often too busy, so by category as well), the Berlin Münzkabinett, Europeana, the
Smithsonian and Openverse (one query, then its limit). Not readable: the American Numismatic Society's and the Banco de
la República's repository (bot checks, not got round), KENOM (no connection), the London Museum and Colonial Williamsburg (403).

On 2026-12-25 the units of account were looked at again (R-086). The West Indian dollar (`X-XWA`) had notes, and has two from Commons,
both CC BY-SA 4.0: the Royal Bank of Canada's $20 of Bridgetown, 1938 (Mhryan7's scan, whose file name wrongly says Trinidad, 1920), and the
Colonial Bank's $5 of Bridgetown, 1902 (photographed at the British Museum by Osama Shukir Muhammed Amin). Ten units that were
never money in the hand are shown by an extract of an official text. They are cut from the scans, in `originals/`, with nothing changed:

| Unit    | Shown                                                                   | Source                                                         | Why it may be used                                                            |
| ------- | ----------------------------------------------------------------------- | -------------------------------------------------------------- | ----------------------------------------------------------------------------- |
| `X-COA` | Decreto 1229 of 1972, creating the UPAC                                 | _Revista del Banco de la República_, July 1972, p. 1190         | Ley 23 of 1982, art. 41: "Es permitido a todos reproducir la Constitución, leyes, decretos" and other administrative acts |
| `COU`   | Resolución Externa 13 of 2000, with five days' values                   | the same review, August 2000, p. 141                           | the same                                                                      |
| `X-BRU` | The URV's table in Medida Provisória 434, worked out back to January 1993 | Diário Oficial da União, 28 February 1994, section 1, p. 2773   | Lei 9.610 of 1998, art. 8, IV: laws and other official acts are not protected |
| `MXV`   | The Bank of Mexico's values for 11 to 25 April 1995                     | Diario Oficial de la Federación, 10 April 1995, p. 86           | Ley Federal del Derecho de Autor, art. 14, VIII: administrative texts are not protected |
| `UYI`   | Ley 17.761                                                              | Diario Oficial, 19 May 2004, p. 9 of the scan                  | Ley 9.739, art. 45, 5: "La reproducción fiel de las leyes" is lawful           |
| `UYW`   | Ley 19.608                                                              | Diario Oficial, 19 April 2018, p. 66; its advertisement cut off | the same                                                                      |
| `CLF`   | The central bank's values of the UF, 10 September to 9 October 2026 | Diario Oficial de la República de Chile, 9 September 2026, no. 44.546 | The history of Ley 17.336, p. 211: published State documents "pueden ser libremente utilizados por cualquiera" |
| `ECV`   | Ley 2000-4, articles 12 and 13, fixing the UVC at 2.6289 dollars | The finance ministry's later copy of the law, p. 7, without its letterhead | Código Ingenios (2016), art. 107: "No son objeto de protección las disposiciones legales" |
| `XDR`   | The Special Drawing Rights Act                                          | United States Statutes at Large 82, p. 188                     | 17 U.S.C. § 105: a work of the US government                                  |
| `X-TRR` | The agreement of 1963 on settlements in transferable roubles            | Dziennik Ustaw, 31 October 1966, no. 44, item 259, p. 411       | the Polish copyright act of 1994, art. 4: official texts are not protected    |

In Colombia and Uruguay the law allows anyone to reproduce such a text faithfully, rather than saying that it has no copyright; the
credit names the article. The Mexican page carries the gazette site's "COPIA" mark, left as it is. In Chile
the ground is the lawmakers' stated intent, not an article of the law (R-086).

On 2026-12-25 the British Museum's collection, searched through a browser, filled most of what was left (R-086). Each image was
read as CC BY-NC-SA 4.0 on its "Use this image" page, and is dated by the museum:

- **North Russian rouble:** the 10 roubles of 1918 (CIB.17566, "Issuer: Government of Northern Region"), both sides. The front reads
  "Сѣверная Россія" and promises pounds sterling "по курсу 40 руб. = 1 фунту стерлинговъ", the rate the app uses.
- **Salvadoran real:** 2 reales of 1828, "Moneda provisional" (1866,0324.173), and of 1835 (1865,0612.48).
- **Colombian paper peso:** the Banco Nacional's 1 peso of 4 March 1895 (PM.371) and a proof of its 50 centavos of 1 September 1886 (1984,0605.1266).
- **Azorean real before 1865:** 80 réis of Maria II, 1829, "Utilitati publicæ Ilha Terceira" (C.181). The museum's photo caption says "Mozambique",
  but its record and the coin say Terceira.
- **Qing tael, 1600s:** a silver ingot of 211.38 g (1993,0638.2: "17thC", "Chinese ingot made from American silver"). The museum doesn't say whether it is
  of before or after 1644, so the caption gives only the century.
- **Babylonian shekel before 2100 BCE:** a silver ring of 4.87 g (141616), "which passed as currency by weight", Akkadian, 2250 BCE, from Tell Taya in
  northern Iraq, not Babylon itself.
- **Afghan rupee:** a paisa of Habibullah Khan, AH 1332 (2005,1111.349), and from Commons a Kabul rupee of the Durrani shahs photographed in the museum
  (Uploadalt, CC BY-SA 3.0; the uploader dates it to the 1700s).

Not used that day: the museum's Transvaal £1 of 1866 (CIB.17435), both of whose photographs are "not available for download"; its ingot
1987,0652.1 ("Imitation ingot", 1700s), a copy of a large one rather than money; its ingots of 1746 from the Prince de Conty, which are gold; Commons's
North Russian notes, taken from fox-notes.ru, a forum and Ron Wise's site or without a source; its photographs filed under the South African
Republic, which are of modern rand; Durrani coins from CNG, not needed; the "Moneda macaco" filed under El Salvador, a Spanish colonial coin; and a panel of
Mongolian notes in a museum, too small and full of reflections. Searched without result: the museum for Mongolia (1981 on), Iceland, Gambian and
Moroccan money; Europeana, the Smithsonian and the Met for each currency still wanted; bavarikon for the Transvaal, Mongolia and Morocco. KENOM and Finna did not
answer scripts.

On 2026-12-25 the circulating currencies that still had no picture were searched for again (R-086). Eight of the ten have one:

- **Katangese franc:** both sides of the 1 franc of 1961, photographed by the uploader (Codex, CC BY-SA 4.0).
- **Transnistrian roubles:** the 50 roubles coupon note dated 1993, both sides, for 1994–2000; the 50 and 100 roubles of 2007 for the later
  rouble. Commons treats the bank's notes as outside copyright by the law there and Moldova's (`PD-PMR-exempt`, `PD-MD-exempt`).
- **Somaliland shilling:** the 500 (2008) and 5,000 shillings (2011) from the Bank of Somaliland's own site, whose release Commons has recorded
  (`PD-Somaliland`), and a stack of 500s photographed by the uploader (CC0).
- **Baroda rupee:** the rupee of VS 1949 (1892), both sides (Museums Victoria 73547).
- **Yugolira:** five notes of the issue of 1945 on one scan (`PD-Yugoslavia`); the icon shows the 50 lire.
- **Kashmir chilki rupee:** the rupee of VS 1919 (1862), 10.93 g, both sides (American Numismatic Society 1980.99.103, catalogued as KM Y.13). Rhodes and
  Wiggins ([ONS Information Sheet 11](https://archive.orientalnumismaticsociety.org/IS_011.pdf), 1975, p. 3) say that the type with the sword above the leaf, new in VS 1907 (1850),
  was "known as the 'Chilki' rupee", worth 8 to 10 annas. It replaced two stand-ins the same day: a copper half paisa of 1882 (Museums Victoria 61705) and a rupee of 1849 (CNG).
- **Modenese lira** (second in its gallery since 2026-12-31, below): a 1 lira of the Napoleonic Kingdom of Italy, 1812 (CNG, CC BY-SA 2.5). The duchy struck none: Crespellani
  ([_La zecca di Modena_](https://archive.org/details/lazeccadimodena0cres), 1884, p. 175) says that Francesco IV did not open the mint but left in force "il sistema monetario introdotto
  nel regno italico", and prints (pp. 176–177) Francesco V's decree of 19 February 1859 for a _lira estense_, which the war stopped before any was struck. It replaced a French 5 francs of 1826 the same day.
- **Transvaal pound:** the front of a £1 of 1872, a collector's photograph of his own note ([tokencoins.com](http://www.tokencoins.com/zar01.htm)). His
  [terms](http://www.tokencoins.com/) allow "non-profit purposes", but ask to be written to before use in "a numismatic reference book or article". The user decided the same day
  to use it, the app being non-profit and neither of those. "Copyright: Scott Balson" across the top stays, with no crop and no overprint. The back is blank and is not shown.

For Ruanda-Urundi, Commons's 100 francs of 1960 was first left out, and is used since 2026-12-28 as fair use, an exception the user decided on. It is copied from Ron Wise's site (a collector's) and marked "Belgian franc banknote", a notice of
the National Bank of Belgium, which did not issue it. Wise's [own terms](https://web.archive.org/web/20110121221029/http://aes.iupui.edu/rwise/) (copy of 2011) free his
scans but say "I do not give permission for any donated images to be used", and the file's name marks it as donated. His pages for Rwanda and Burundi are not archived where his index links them. The note is to be replaced
when a museum's photograph can be had (OUTREACH 29 and 31).

Not used: for Baroda, Commons's rupee of VS 1955, which the uploader licenses as their own
but credits to coinindia.com; for Katanga, English Wikipedia's 50 francs, from a dealer's site, and Flickr's cufflinks and replica notes; for the Yugolira, Flickr's
photograph of notes in Ljubljana, which are dinars; for the Transvaal, Auckland Museum's notes, which are of 1901, and _Historia_'s two articles by
A. N. Pelzer on the republic's paper money (CC BY 4.0), which have no pictures; for Kashmir, the British Museum's
rupees of 1846 and 1849, earlier than the chilki, its coins of Ranbir Singh, which have no photographs, and Herrli's _The Coins of the Sikhs_, in copyright.

Searched: Commons by category and article (its search was too busy), Openverse, Flickr (Kashmir and Burundi, among one dealer's photographs; Rwanda-Burundi, all), the Smithsonian (records without
photographs), the British Museum and Museums Victoria (in a browser), and Europeana's API. The American Numismatic Society's feed answered later that day. Not
reached: the Fitzwilliam, whose certificate is for the wrong name (its objects 102221, of Ranbir Singh, and 99993, of Pertab Singh, are Kashmir rupees, CC BY-NC-ND by archived copies of their pages, whose pictures are not archived); the National Bank of Rwanda (403).

## Pictures from outside Commons

`OUTSIDE_FILES` in `scripts/data/overrides.ts` holds museums' own photos, for
currencies that Commons has nothing usable for. A curated entry names one by its key. The build
checks the licence as it checks a Commons file's, renders the icon from the collection's image, and
writes a copy at most 2000 pixels on its longer side to `static/pictures/` (removing copies
no longer used), which the gallery shows in place of a Commons thumbnail. The credit names the
photographer, the collection and the licence. Note in the table below when a licence is for
non-commercial use only (NC). Record where the licence
was read, since a collection's own site may refuse automated requests.

| Currency | Picture | Licence | Licence read at |
| --- | --- | --- | --- |
| British West Indies dollar | Museums Victoria 74391, a 1 cent proof coin of 1955 (photo: Jennifer McNair) | CC BY 4.0 | Openverse's record; the museum's site refuses automated requests. Crown copyright in the design (50 years) has expired. |
| Latvian ruble of 1992 | Võrumaa Muuseum VK 5328:8 N 68:2, a 20 rubļu note | CC BY 4.0 | The object's page in MuIS (CC BY 4.0), found through Europeana. Latvia's rule on Commons allows its currency. |
| Cuban convertible peso | 3 pesos convertibles, 1994 (Flickr: mike, mlcastle) | CC BY-SA 2.0 | The photo's page on Flickr, as for every Flickr picture here. |
| Guinean franc of 1960–1971 | 500 francs, 1960 (Flickr: Vintage Printery) | CC BY-NC-SA 2.0 (**NC**) | Flickr. |
| Qatar and Dubai riyal | 50 dirhems, 1966, both sides (Flickr: Icarus Kuwait) | CC BY-NC-ND 2.0 (**NC**, ND: shown whole) | Flickr. |
| Macedonian denar of 1992 | 5,000 denari, 1992 (Flickr: kradeki) | CC BY-NC 2.0 (**NC**) | Flickr. |
| Angolan kwanza of 1977–1991 | 500 kwanzas, 1979 (Flickr: Vintage Printery) | CC BY-NC-SA 2.0 (**NC**) | Flickr. |
| Angolan new kwanza | 500 novos kwanzas, issued 1991 (Flickr: Vintage Printery) | CC BY-NC-SA 2.0 (**NC**) | Flickr. |
| Angolan readjusted kwanza | 50,000 kwanzas reajustados, 1995 (Flickr: Vintage Printery) | CC BY-NC-SA 2.0 (**NC**) | Flickr. |
| Uruguayan peso of 1975–1993 | 500 nuevos pesos, 1991 (Flickr: Vintage Printery) | CC BY-NC-SA 2.0 (**NC**) | Flickr. |
| Angolan angolar | 10 and 5 angolares, 1947 (ANS 1992.117.31 and .30) | CC BY-NC 4.0 (**NC**) | The record's NUDS/XML (`<license for="images">`), as for every ANS picture here. |
| Bahamian pound | £1 and 10 shillings of the Bahamas Government (ANS 1992.117.460 and .457) | CC BY-NC 4.0 (**NC**) | ANS. |
| Somalo | 10 somali, 1950, front and back (British Museum 1984,0605.1699) | CC BY-NC-SA 4.0 (**NC**) | The image's "Use this image" page (asset 1614645831), read through a browser. |
| Somalo | Notes of 1, 5 (two types), 20 and 100 somali, 1950–1951 (La Cassa 1966, plates 8–10, 12 and 13) | Fair use (D15; exception of 2026-12-24) | None stated on the book's title page. |
| Somalo | Coins of 1 somalo and 50, 10, 5 and 1 centesimi, 1950, proofs, both sides (Museo della Zecca di Roma, moneta 743, 746, 748, 749 and 751) | Rome Mint's terms (D15): scientific and educational use, not for profit (**NC**) | The site's [legal notes](https://www.museozecca.ipzs.it/notelegali.html). |
| Haitian gourde | 25 centimes, 1875; 1 gourde, 1892; 2 gourdes, 1914; 2 gourdes, about 1925–1932 (Giesecke+Devrient Stiftung, HTI-68, -101a, -132 and -161a) | CC BY-NC-ND 4.0 (**NC**, ND: shown whole) | "Rights Statement Digital Object" on each bavarikon record, read through a browser. |
| Ruanda-Urundi franc | 100 francs of the Banque d'Émission du Rwanda et du Burundi, 15 September 1960, front (Commons, `RwandaBurundiP5-100Francs-600915-donatedth f.jpg`) | Fair use (D15; the user's exception, 2026-12-28) | From Ron Wise's World Paper Money, a collector's site, whose terms give no permission for donated images such as this one. Commons's notice is the National Bank of Belgium's, which did not issue the note. |
| Solomon Islands pound | 5 shillings of the Government of the British Solomon Islands, 1926 (Solomon Islands Historical Encyclopaedia, D00000114) | Fair use (the user's one-off exception, 2026-12-25) | The site's footer gives CC BY-NC-ND 3.0 Australia, but the picture appears to come from Numismondo, a collector's site that asks for permission. |
| Gambian pound | £1 of about 1965, front and back (NU.79.112); 4, 2 and 1 shillings, 6 and 3 pence and 1 penny, 1966 (National Museum of American History) | Smithsonian's terms (D15): non-commercial use, with credit (**NC**) | "Usage Conditions Apply" on each record; [terms](https://www.si.edu/termsofuse), 2b. |
| Italian Somaliland lira | 10 and 5 lire, 1925, both sides (Museo della Zecca di Roma, moneta 735 and 738) | Rome Mint's terms (D15): scientific and educational use, not for profit (**NC**) | The site's [legal notes](https://www.museozecca.ipzs.it/notelegali.html): "Il relativo utilizzo è consentito esclusivamente per uso scientifico e didattico, non finalizzato a scopo di lucro." |
| Saint Pierre and Miquelon franc | 5, 10 and 20 francs of the Caisse Centrale de la France d'Outre-Mer, 1950–1960, front and back (British Museum 2005,1212.1–.3) | CC BY-NC-SA 4.0 (**NC**) | Each image's "Use this image" page (assets 1614486221, 1614632569, 1614632570), read through a browser. |
| British Columbia dollar | Government of British Columbia gold 10 dollars, 1862, crown side (British Museum 1864,1203.2) | CC BY-NC-SA 4.0 (**NC**) | The image's "Use this image" page (asset 1614599737), read through a browser. |
| Argentine peso of 1983–1985 | 1,000 and 500 pesos argentinos, 1984 (ANS 1992.117.261 and .260) | CC BY-NC 4.0 (**NC**) | ANS. |
| Chinese gold yuan | (Commons) 100,000 gold yuan, 1949, both sides | CC BY-SA 4.0 | Commons, Desmaraijes's own photos (since 2027-01-02). |
| Zambian pound | 1 shilling, 1964 (Museums Victoria 79479, photo: Heath Warwick) | CC BY 4.0 | Openverse's record. |
| Lao kip of 1976–1979 | 1 kip, 1976 (Flickr: Vintage Printery) | CC BY-NC-SA 2.0 (**NC**) | Flickr. |
| Portuguese Guinea escudo | 1 escudo, 1946 (Flickr: Numismatic Coins & History) | CC BY-NC-ND 2.0 (**NC**, ND: shown whole) | Flickr. |
| New zaïre | 100 nouveaux zaïres, 1993, and 50, 1994 (Flickr: Vintage Printery) | CC BY-NC-SA 2.0 (**NC**) | Flickr. |
| Current currencies, gallery only | Egypt 5 piastres (Andersannipal, public domain mark); Iceland 1,000 krónur (James Cridland); Poland 50 and 100 złotych (Olgierd Pstrykotwórca); China 1 yuan (nayukim); Iraq 25 dinars (D-Stanley); Nigeria 5 naira (Shardayyy), all CC BY 2.0; Vanuatu 1,000 vatu (meccanohig) and Pakistan 2 rupees (rchughtai), CC BY-NC-SA 2.0 (**NC**) | as listed | Flickr. Belarus 10 rubles, Chile 20,000 pesos and Myanmar 1,000 kyats are Commons files. |
| Estonian kroon of 1928–1941 | 100 krooni, 1935, and 5 krooni, 1929 (Flickr: tm-tm) | CC BY-SA 2.0 | Flickr. |
| Malawian pound | Florin, 1964, both sides (Internet Archive: Valley of Coins, a collector's own photos) | CC BY-NC 4.0 (**NC**) | The item's page on the Internet Archive. |
| Rhodesia and Nyasaland pound | Half crown, 1955, and penny, 1956 (Internet Archive: Valley of Coins) | CC BY-NC 4.0 (**NC**) | The item's page on the Internet Archive. |
| Maltese pound | 1 shilling note of the Government of Malta, Second World War (Auckland Museum 2019.62.497); only the 400 px copy is served openly, larger sizes are refused | CC BY 4.0 | The record's rights field on DigitalNZ ("© Auckland Museum CC BY 4.0"). |
| European Currency Unit | France 100 francs / 15 écus, 1990; Gibraltar 35 ecus, 1992; Netherlands 10 ecu, 1995 (Flickr: Numismatic Coins & History, a dealer that licenses its own photos) | CC BY-NC-ND 2.0 (**NC**, ND: shown whole) | Flickr. |
| European Currency Unit | Ireland 10 ECU, 1990 (Flickr: arseni.mourzenko) | CC BY-NC 2.0 (**NC**) | Flickr. |
| European Currency Unit | Private tokens "ECU 1993" and "Europa III" (Flickr: Leo Reynolds); 10 ECU specimen note, 1992 (Flickr: Vintage Printery) | CC BY-NC-SA 2.0 (**NC**) | Flickr. |
| Andorran Peseta | Spain 100 pesetas note, 1970 (Flickr, FaceMePLS) | CC BY 2.0 | Openverse's record. |
| Maltese Pound | Malta 10 shillings note, 1949 (HVB Stiftung MLT-21) | CC BY-NC-ND 4.0 (**NC**, ND: shown whole) | The photo's line on the object's KENOM page. |
| Cambodian riel (1953–1975) | Cambodia 10 sen, 1959 (Moritzburg MOMK62348) | CC BY-NC-SA 3.0 DE (**NC**) | The photo's line on the object's KENOM page. |
| Angolan escudo (1914–1928) | Angola 50 centavos note, 1921 (HVB Stiftung AGO-62) | CC BY-NC-ND 4.0 (**NC**, ND: shown whole) | The photo's line on the object's KENOM page. |
| Cape Verdean real | Cape Verde 10,000 réis note, 1909 (HVB Stiftung CPV-7a) | CC BY-NC-ND 4.0 (**NC**, ND: shown whole) | The photo's line on the object's KENOM page. |
| British pound in New Zealand (1840–1933) | New Zealand penny token, 1881 (Landesmuseum Hannover 2014:000:0982) | CC BY-NC 4.0 (**NC**) | The photo's line on the object's KENOM page. |
| British pound in South Africa (1825–1910) | South African Republic 2 shillings, 1897 (Landesmuseum Hannover 06:083:031) | CC BY-NC 4.0 (**NC**) | The photo's line on the object's KENOM page. |
| Egyptian piastre (1834–1885) | Egypt 20 para, 1867–1868 (ANS 1940.160.160) | Public domain | The record's XML (MANTIS). |
| Japanese ryō | Genbun koban, 1736–1740, both sides (ANS 1937.179.5417) | Public domain | The record's XML (MANTIS). |
| Comorian Franc | Comoros 100 francs, 1977 (ANS 1978.223.1) | CC BY-NC 4.0 (**NC**) | The record's XML (MANTIS). |
| Macedonian Denar | Macedonia 1 denar, 1997 (ANS 2001.18.21) | CC BY-NC 4.0 (**NC**) | The record's XML (MANTIS). |
| Cuban Convertible Peso | Cuba 25 centavos convertibles, 2000 (ANS 2004.33.6) | CC BY-NC 4.0 (**NC**) | The record's XML (MANTIS). |
| Angolan Kwanza (1977–1991) | Angola 100 kwanzas, 1976 (ANS 1980.70.1) | CC BY-NC 4.0 (**NC**) | The record's XML (MANTIS). |
| Uruguayan Peso (1975–1993) | Uruguay 5 nuevos pesos, 1976 (ANS 1987.81.232) | CC BY-NC 4.0 (**NC**) | The record's XML (MANTIS). |
| Botswanan Pula | Botswana 100 pula note (Flickr, eric2b01.ec) | CC BY 2.0 | Openverse's record. |
| Vanuatu Vatu | Vanuatu notes and coins (Flickr, Samenargentine) | CC BY-NC-SA 2.0 (**NC**) | Openverse's record. |
| Mexican Peso | Mexico 10 pesos, 2015 (Flickr, THE Holy Hand Grenade!) | CC BY-ND 2.0 (ND: shown whole) | Openverse's record. |
| Polish Zloty | Polish grosz and złoty coins (Flickr, zakwitnij) | CC BY-SA 2.0 | Openverse's record. |
| Chilean Escudo | Chile 5 escudos, 1971 (Flickr, gotencool) | CC BY-NC-SA 2.0 (**NC**) | Openverse's record. |
| Ugandan Shilling | Uganda 1 to 500 shillings, 1987–2008 (Flickr, Vintage Printery) | CC BY-NC-SA 2.0 (**NC**) | Openverse's record. |
| British West Indies dollar | Proof coin, 10 cents, British Caribbean Territories, 1955 (Museums Victoria 74389) | CC BY 4.0 | Openverse's record. |
| German New Guinean mark | German New Guinea 5 marks, 1894 (Museums Victoria 64418) | CC BY 4.0 | Openverse's record. |
| Guinean franc (1960–1972) | Guinea 25 francs, 1962 (Šiauliai Aušros Museum) | CC BY-NC-ND 4.0 (**NC**, ND: shown whole) | Europeana's record. |
| Equatorial Guinean ekwele | 1,000 ekuele, 1975 (Flickr: Vintage Printery) | CC BY-NC-SA 2.0 (**NC**) | Openverse's record. |
| Nzimbu | Shells of _Olivella nana_, Benguela, Angola (Natural History Museum Rotterdam, NMR 62163; photo: Joop Trausel and Frans Slieker) | CC BY 4.0 | GBIF's record, 2570136332. |
| Nzimbu | An olive shell of Angola (iNaturalist 201810624: jf_26) | CC BY-NC 4.0 (**NC**) | The observation's record on iNaturalist. |
| North Russian rouble | 10 roubles, 1918, front and back (British Museum CIB.17566) | CC BY-NC-SA 4.0 (**NC**) | Each image's "Use this image" page (asset 1614470101), read through a browser. |
| Salvadoran real | 2 reales, 1828 (British Museum 1866,0324.173) and 1835 (1865,0612.48) | CC BY-NC-SA 4.0 (**NC**) | Each image's "Use this image" page (asset 1614697374, 1614697379), read through a browser. |
| Colombian paper peso | 1 peso, 1895, front and back (British Museum PM.371); 50 centavos, 1886, proof (1984,0605.1266) | CC BY-NC-SA 4.0 (**NC**) | Each image's "Use this image" page (asset 1614409298, 1614409297), read through a browser. |
| Azorean real | 80 réis for Terceira, 1829 (British Museum C.181) | CC BY-NC-SA 4.0 (**NC**) | Each image's "Use this image" page (asset 1614678990), read through a browser. |
| Chinese silver tael (Qing) | Silver ingot, 1600s (British Museum 1993,0638.2) | CC BY-NC-SA 4.0 (**NC**) | Each image's "Use this image" page (asset 1614361911), read through a browser. |
| Afghan rupee | 1 paisa, 1913–14 (British Museum 2005,1111.349) | CC BY-NC-SA 4.0 (**NC**) | Each image's "Use this image" page (asset 435481001), read through a browser. |
| Babylonian shekel | Silver ring used as currency, 2250 BCE (British Museum 141616) | CC BY-NC-SA 4.0 (**NC**) | Each image's "Use this image" page (asset 1183219001), read through a browser. |
| Baroda rupee | 1 rupee, 1892, both sides (Museums Victoria 73547) | CC BY 4.0 | The images' records in the museum's API: "Copyright Museums Victoria / CC BY". |
| Transvaal pound | £1, 1872 (Scott Balson, tokencoins.com) | Scott Balson's terms (D15): non-profit use (**NC**) | The home page: "Images and text may be used freely in school projects, for display or presentation at numismatic meetings and for other non-profit purposes." |
| Kashmir chilki rupee | Rupee, Srinagar, VS 1919 (1862), both sides (ANS 1980.99.103) | CC BY-NC 4.0 (**NC**) | The object's page: "Attribution-NonCommercial 4.0 International (CC BY-NC 4.0) (images)". |
| Azorean real | 20 réis and 10 réis of Maria I, 1795, both sides (ANS 1983.156.8, 1977.135.648) | Public domain | The records' XML and pages (MANTIS): Public Domain Mark for the images. |
| Milch cow, cattle, sheep | Fair days at Cahirciveen and Glenties, about 1900 (National Library of Ireland, L_CAB_03872 and L_ROY_09763) | No known copyright restrictions | The photographs' pages on Flickr. |
| Horse | Rosa Bonheur, The Horse Fair, 1852–55 (Met 87.25) | CC0 | The Met's API: public domain. |
| Ganza of Pegu | Plate IV of Phayre, Coins of Arakan, of Pegu, and of Burma, 1882 (Internet Archive, `internationalnu01marsgoog`) | Public domain | Printed in 1882. The Archive marks it "not in copyright". |
| Ganza of Pegu | Piece of lump lead money (R. C. Temple, Notes on Currency and Coinage among the Burmese, plate I, fig. 14; the scan is of the Indian Antiquary 57, 1928, Internet Archive, `in.gov.ignca.16359`) | Public domain | The same plate was printed in the Indian Antiquary 26, 1897. Temple died in 1931. |
| Livre of the Isles of France and Bourbon | Piastre Decaen, 10 livres, 1810 (Zay, Histoire monétaire des colonies françaises, 1892, p. 261; Internet Archive, `histoiremontai00zayeuoft`) | Public domain | Printed in 1892. |
| Darfur's cloth | Cotton _farda_ of Wadai, early 1900s (Musée du quai Branly, 71.1930.42.101) | Fair use (D15; the user's exception, 2026-12-28) | The photograph is marked "© Musée du quai Branly - Jacques Chirac". Its page on reuse (https://www.quaibranly.fr/fr/node/7060) asks for a request, not yet sent (OUTREACH 35). |
| Wadai's cotton strip | Roll of _gabag_ cloth from Abéché, early 1900s (Musée du quai Branly, 71.1930.42.98.2) | Fair use (D15; the user's exception, 2026-12-31) | As the row above; the request is not yet sent (OUTREACH 36). |
| Quijos bone-bead string | String of small bone beads, with a few of glass, from Loreto and Ávila, by 1930 (Musée du quai Branly, 71.1930.39.43) | Fair use (D15; the user's exception, 2027-01-01) | As Darfur's cloth; the request is not yet sent (OUTREACH 37). |
| Pasto bone-bead fathom | String of red and white shell beads, attributed to highland Nariño, 600–1700 (Museo del Oro, Bogotá, K01110) | CC BY-NC-ND 4.0 (**NC**, ND: shown whole), in the gallery only | The photo's line on the object's page in the Banco de la República's collections. |
| Dzungar cotton cloth | Plain and printed cotton cloths from Xinjiang, by 1907 (Etnografiska museet, Stockholm, 1907.57.0091 and 0113) | CC BY 4.0 | The licence is in the museum's record at K-samsök (kulturarvsdata.se) |
| Darfur's cloth | Dammur cloth of Sennar, 1920s (Textile Research Centre, Leiden, TRC 2016.0034) | The Centre's terms (D13, D15): free use, with credit | Its collection page: the photographs "can be used free of charge by anyone who is interested, but please add the reference: 'Courtesy Textile Research Centre, Leiden'", and the number. Read 2026-12-28 in a search engine's extract, as the site asks for a browser check. Europeana's record says "In Copyright", rights "TRC Leiden". |
| Ganza of Pegu | Burmese bronze weight, 1500–1600 (ANS 1957.187.923) | Public domain | The record's XML (MANTIS): Public Domain Mark for the images. |
| Moroccan mithqal | Silver mithqals of Rabat, AH 1191 (the photograph at ANS 1917.216.2713), and Marrakesh, AH 1190 (ANS 1917.215.2632), both sides | Public domain | The records' XML (MANTIS): Public Domain Mark for the images. |
| Chinese silver tael (Qing) | Silver ingot of Nanhai county, 1798 (National Museum of History, Taipei, 83-02755) | CC BY 3.0 TW | Each image's line on the Taiwan Cultural Memory Bank's page: "CC BY 3.0 TW +". |
| Vaðmál | Icelandic piece from Laufásbær (National Museum of Iceland 2000-32-13), whole and a detail of its weave | CC BY 4.0 | The article's licence (_Heritage_ 9(8), 332, figure 11), which sets no other terms for the photograph. |
| Maryland tobacco; Virginia tobacco | Title scene of Fry and Jefferson's map, printed 1775 (NYPL 434595) | CC0 | The file's page on Commons. |
| Vaðmál | Two samples of vadmal, Sweden (Upplandsmuseet UM32776) | CC BY-NC-ND 4.0 (**NC**, ND: shown whole) | The object's page on DigitaltMuseum. |
| North German thaler | ⅔ thaler of Hanover, 1801, both sides, and of Calenberg, 1679 (Münzkabinett Berlin 18213937, 18264692) | Public Domain Mark 1.0 | The objects' pages in the Münzkabinett's catalogue. |

Searched on 2026-12-12, outside Commons, for the currencies still without a picture:

- **Openverse** (anonymous: 100 requests a minute, 1,000 a day): the Museums Victoria photos, and on
  Flickr the Cuban, Guinean, Qatar and Dubai, Macedonian, Angolan and Uruguayan pictures, most of
  them NC. Search NC and ND licences as well (`license=by-nc,by-nc-sa,by-nc-nd,by-nd`); the first
  sweep left them out. A registered client (`scripts/pictures/openverse-auth.py`, credentials in the file `OPENVERSE_CREDENTIALS` names) gets 100 a minute and 10,000 a day once its e-mail is verified, though `/v1/rate_limit/` goes on reporting `"verified": false` (Openverse issue #5603); the `x-ratelimit-limit-oauth2_client_credentials_*` headers on a search show the real limits.
  Flickr serves a larger size of a photo than Openverse's link with `_b` before `.jpg`.
- **American Numismatic Society** (MANTIS, no key; its Atom feed takes Solr queries such as
  `angola AND year_num:[1926 TO 1958] AND imagesavailable:true`, and answers in 10 to 100
  seconds): the angolar, Bahamian pound and Argentine peso. Images of objects made after 1925 are
  CC BY-NC 4.0; the record's NUDS/XML states it. It also holds Western Samoan tala notes of 1967 and
  later, Tongan items and Gambian, Maltese, Chilean and Bulgarian money of these years, without
  images.
- **Openverse, wider sweep** (registered, 2026-12-12; several terms and languages a currency): the
  gold yuan, Zambian pound, Lao kip, Portuguese Guinea escudo and new zaïre, and pictures for
  current currencies that showed only a flag. Openverse's index of Commons is out of date: many of
  the Commons files it lists for current notes (Algeria, Iraq, Nigeria, Pakistan, Sudan, Taiwan,
  Uganda, Uruguay, Zambia, Zaïre 1993) have been deleted; look each up by page id first. Nothing
  for the Samoan, Tongan, Maltese, Malawian and Gambian pounds, the Algerian new franc, the
  Maldivian rupee, the Croatian and Bosnian dinars, the đồngs of 1975–1985, or the Malian and
  Monégasque francs.
- **Europeana** (demonstration key): the Latvian ruble.
- **Second outside sweep** (2026-12-13), for the Samoan, Tongan, Maltese, Malawian and Gambian
  pounds, the Algerian new franc, the Maldivian rupee, the Croatian and Bosnian dinars, the đồngs
  of 1975–1985, and the Malian and Monégasque francs, the Andorran peseta and the Mozambican escudo:
  - **Internet Archive** (advanced search, no key; `licenseurl` gives the licence): the Malawi
    florin of 1964 and Rhodesia and Nyasaland coins, from Valley of Coins (collection
    `valley-of-coins`, about 2,260 coins, CC BY-NC 4.0). It has nothing else for these currencies.
    Its Vietnamese notes of 1985 are of the new đồng and carry no licence. "The Endlos Museum" is a
    mass re-upload of other people's pictures under one licence, so not used.
  - **Openverse by source** (Museums Victoria, Europeana, DigitaltMuseum, the Finnish Heritage
    Agency): nothing for these years. Openverse holds only part of Museums Victoria.
  - **Europeana API**: mostly stamps. Technoseum (Mannheim) has CC0 banknotes and coins, but only
    Vietnamese notes of 1964 and 1971 and Algerian coins of before 1960 or after 1964.
  - **Commons**, the Berlin Münzkabinett upload: only coins of 2009 and later for these countries.
  - **DigitalNZ** (2026-12-13; no key, which its terms allow, from a pool of 10,000 calls a day
    shared by all keyless users, so searched sparingly; its website, terms included, answers
    automated requests with an empty page, so the terms were read as quoted in search results):
    it aggregates New Zealand collections, Auckland Museum's among them, whose own API is blocked.
    Filter with `and[category][]=Images` and `and[usage][]=Share`; the record's `rights` field
    names the licence. Found the Malta 1 shilling note. Auckland's Western Samoa £1 treasury note,
    MOTAT's Gambian coins of 1966 and Te Papa's Tongan and Samoan decimal coins are "All rights
    reserved"; Canterbury Museum's coins have unknown rights. Auckland also holds wartime Croatian
    kuna notes and Algerian francs of 1933 and 1942 (open licence), which no catalogue entry here
    lacks.
  - **Not reachable**: the British Museum's collection (CC BY-NC-SA images), Museums Victoria's API
    and Auckland Museum's API sit behind bot checks, which were not got round. DigitaltMuseum's
    "demo" key no longer works; a key of its own would be needed.
- **Smithsonian Open Access** (api.data.gov key): the National Numismatic Collection has records for
  most of these (a Gambian pound note of about 1965, Gambian coins of 1966, Tongan pa'anga), but none
  has a picture in its open-access data. (On 2026-12-25 the National Museum of American History's own
  site showed photographs of the Gambian money, marked "Usage Conditions Apply", not CC0: R-086.) Filter with `online_visual_material:true`; `online_media_type:Images` does
  not exclude records without one.
- **Te Papa** (API key; numismatic records have identifiers starting `NU`, as in
  `identifier:NU* AND Samoa`): nothing for these currencies in their years. Its Samoan coins of
  1967 (sene) have no images; its CC BY-NC-ND money is mostly of the 19th century. Its terms allow
  CC BY-NC-ND images to be stored but not cropped, and "All Rights Reserved" ones only through its
  link, at most 1,000 pixels.
- **Not used**: the Rijksmuseum (almost nothing in these years); Auckland Museum, Museums Victoria's
  own site and Finna (bot checks, not got round).

## Other sides

A note or coin is one picture in the gallery, its two sides side by side (the user, 2026-12-31).
`scripts/data/other-sides.json` names the other side by the picture's file name: `file`, and `alt`, a sentence added to the caption
where there is something to say about it. The key is the side that can be the icon. To add one, put it there, not in
`GALLERY_IMAGES`; a file listed there as an other side is never a picture of its own. Files from outside Commons need their entry in
`OUTSIDE_FILES` as before. A blank back is not added; its caption says so (next section).

- 2026-12-31: 244 pairs. 48 were in the galleries as two pictures. 13 backs are new, for the notes whose captions they settled (the
  colonies' bills, the Continental 20 dollars, Khiva's 500 tenga and the Ming note). 183 were matched by file name on Commons
  ("obverse" and "reverse", "01" and "02"), and each was looked at beside its front.
- Matched by name but not a back: `10 Centavos - Banco Nacional Ultramarine (1914) Bisco5 02.jpg` (CVE; the front again, larger) and
  `10.000 Yuan - Central Bank of China (1947) 02.jpg` (X-CNU; the front of another note).
- Not used: the back of X-LVT 10 lati, 1933. Its Commons licence is "Latvian banknote", which the build doesn't take.
- The back of KHR 2,000 riel is dated 2007, so its caption's year is 2007, not the 2001 of its Commons category.
- The Cape notes' backs (X-ZAR) need the Cory Library's licence. Commons has no back of X-MAC 8 pence 1778.

## Blank backs

`scripts/data/blank-backs.json` lists the pictured notes and coins whose back is blank, by file name, each with
the source's words. `pnpm data:catalog` adds "The back is blank." to their captions. Checked on 2026-12-25:

- A picture is listed only where a source says so of that issue: "uniface", "blank" or "plain". A missing picture
  of the back is not evidence. Many of the sources are collectors' catalogues, used for the fact only.
- A back is not called blank if it has handwriting (the Russian assignats of 1807 and 1812, some colonial bills),
  part of an older coin's design (cut Spanish dollars), a punch, or the front's design in reverse (bracteates).
- Weakest entry: the Banco Mauá's 20 pesos of 1871, called uniface only in its file name.
- Checked again the same day, with Numista and the British Museum read in a browser; nine more were confirmed.
- Not blank: X-SUA 25 and 50 roubles 1922, X-COB 50 centavos 1886 (the issued note), X-DZR 50 francs of the 1873
  type and the X-SED 1 daler of 1719. The red X-ITR 100 scudi bond is listed with a red seal on its back. X-BCD 10
  dollars 1862 is probably not blank: the 20 dollars of the same issue has its value in a wreath there.
- Not settled, so left out. Close: X-NCC 10 shillings 1754 (Notre Dame says it of the 30 and 40 shillings of the
  issue), X-GBP-NZ proof 1889 (said of the Melbourne proof), X-GBP-AU £1 1886 (said of the 1893 note). Types vary:
  X-JPM's small silver pieces, X-ZAR rix-dollars, and the Kaiyuan Tongbao and Han Wu Zhu, shown only from the front.
  No description found: X-DZR 20 francs 1884 (KENOM did not answer), X-DOR 1 peso 1849, X-DOT
  2 pesos 1867, X-LRL 2 dollars 1880, X-PEP 100 pesos 1867, X-STR 5,000 réis 1868, X-UZV 500
  tenga 1918 and the X-LBN labour note.
- A third pass looked up the likelier of the notes not checked before, on Numista. Two more are blank: X-TZZ 1 rupee
  1920 and MTP 1 shilling 1943. Numista describes a printed back for X-LTS 1, 20 and 50 centų 1922, X-PLF 100 mark
  1922, X-ROE 10 bani 1917, ADP 10 pessetes 1936, X-GRR 50 lepta 1920, X-HUT 500,000 1946, X-AOP 50 centavos 1921, ARM
  10 centavos 1884, X-PEI 100 incas, X-CNJ 5 fen, X-RUV 100, 500, 1,000 and 10,000 roubles, X-FRR 1,000 francs 1875,
  X-HKJ 100 yen, and MXP 1, 10 and 20 pesos 1914.
- That pass did not settle X-TZR 1 rupie 1915 or X-RUS 25 roubles 1919: the catalogues read do
  not describe their backs. For the X-CNZ note Numista gives words under "Reverse", but only in translation.
- A fourth pass, on 2026-12-28. Blank: X-SBP 5 shillings 1926; Spink says it of the same type (Pick 1) dated 1916. Not
  blank: the X-CNP Ming note, whose back has a seal
  ([bavarikon](https://www.bavarikon.de/object/HVB-SGW-0000000000193333?lang=en)), and, by
  RealBanknotes, X-MEP 20 perpera 1914, X-UAN 1,000 karbovantsi, X-INF 1 roupie 1919, X-PTI 10,000 réis 1905, X-TWY
  1 yen 1904 and X-SOR 1 rupia 1920. Numista and irishpapermoney.com then showed bot checks that do not clear, so they were left.
- GBP £2 1866 is not a banknote: it reads "Belfast Banking Company, pay to the order of", signed Montgomery Brothers,
  New York. Its caption now calls it a draft.
- A fifth pass, on 2026-12-28, used Numista's API (its data is not kept, only the answers) for 293 pictured notes of
  1897–1949. Matched by country, value and year, 222 have a described back and none of ours is called blank. For 24 the
  search found no match, and for the rest it found several notes or a record without a description. The matches were
  made by script and not read one by one.
- The same pass asked about the unsettled ones. X-TNR 50 rials 1847 is not blank: Numista describes printing on the back
  ([N# 288237](https://en.numista.com/288237)). Of the Cape's 1 rix-dollar it says that some backs are blank and others
  have a pattern ([N# 361279](https://en.numista.com/361279)). The others have no record there, or one without a back.
- Settled by the user from Numista's photographs, on 2026-12-28: X-MUD 50 dollars 1840 is blank
  ([N# 271993](https://en.numista.com/271993)). X-MEP 1 perper 1912 is not: its two sides look the same, in other
  listings too ([N# 212515](https://en.numista.com/212515)).
- A sixth pass, on 2026-12-28, settled more of the ones listed above as unsettled. Blank: X-DOR 1 peso 1849, X-DOT 2 pesos
  1867 and X-GBP-AU £1 1886 (the Banknote Museum, banknote.ws, says "uniface"); X-LRL 2 dollars 1880 and the X-GBP-NZ
  Dunedin £1 proof 1889 (photographs of the back). Not blank: X-DZR 20 francs 1884
  ([bavarikon](https://www.bavarikon.de/object/bav:HVB-PAE-0000000000380764) describes figures on the back); X-UZV 500
  tenga 1918 (Commons has a photograph of its back); X-CNZ 2 guan (a red seal on the back of
  [Spink's example](https://www.spink.com/lot/CSS112A000002)); X-TZR 1 rupie 1915 (the user says it has a back); and X-RUS 25
  roubles 1919 (the user, from [Katz's example](https://katzauction.com/lot/558482): no words on the back, but a printed
  pattern different from the front's).
- A seventh pass, on 2026-12-28. X-BCD 10 dollars 1862 is a gold coin and not blank: the dies have
  the engraver's name "below the wreath on the reverse" ([CNA E-Bulletin 23](https://rcna.ca/ebulletin/EBulletin23_October20_2005.pdf)).
- X-NCC 10 shillings 1754 is marked blank by inference, as the user decided on 2026-12-28: no source describes its back, but others of the issue's twelve denominations are blank. UNC's
  collection photographs the backs of the [30 shillings](https://dcr.lib.unc.edu/record/e26f25f9-be9d-4385-86d1-34e22d757342) and
  the [4 pence](https://dcr.lib.unc.edu/record/67c7231b-8777-4d9f-9e67-a7c8388d1345), with owners' handwriting and no printing (the
  lower part of the 4 pence was not seen), and Notre Dame says it of the 30 and 40 shillings. [Newman](https://archive.org/details/earlypapermoneyo1997newm) lists the issue without a printed back, and says that he generally pictures the backs that are printed. UNC has no 10 shillings of 1754 and no bill of 1729.
  Its [collection](https://dcr.lib.unc.edu/record/8ca0236d-361d-40fe-a87a-488a9e559220/) of 252 records is all North Carolina's
  money; the records read are marked "Public Domain". It opens in a browser after a check that a person must tick, and its robots
  file closes the search and the images to scripts.
- UNC's other collections, searched in the browser on 2026-12-28 for "banknote", "paper money", "currency", "coin" and "Confederate
  note dollar". They settle no more backs. What they hold:
  - [Paper Currency & Banknotes in the André Savine Collection](https://dcr.lib.unc.edu/record/3e48e3a0-9d24-45a3-8fdb-ab26a4c2c020/):
    59 notes, bonds and coupons, mostly Russian, 1898 on. The two records read (CK.1124.610 and 618) have a front and a back, describe
    both in words and say "Public Domain"; the full-size files are only by request to the Wilson Library. Besides the Tsarist, South Russian
    and Soviet notes: Transcaucasia's 50 roubles (CK.1124.585), Ukraine's 10 hryven of 1918 (586), Poland's 1,000 złotych (597) and
    a Swiss 100 francs (601).
  - Its Omsk bond for 50 roubles, 1 May 1919 ([CK.1124.618](https://dcr.lib.unc.edu/record/64d6fbd4-92b8-486c-8893-eade603273eb)), is
    described as "[reverse blank]". The user saw a printed pattern on the back of Katz's 25 roubles, so X-RUS keeps no line.
  - The Cooleemee Mill Town Collection has six scans of foreign notes; the three opened are a Japanese-occupation 1 peso, a note's back
    numbered 50, and Algeria's 5 francs of 16 November 1942. Their terms were not read.
  - The Preston Davie Collection's folder 23 shows only North Carolina's bills of 1780.
- The thirteen colonies' bills, the Continental notes and Texas, on 2026-12-31. No new blank backs.
  - [Newman](https://archive.org/details/earlypapermoneyo1997newm) describes printing on the backs of X-DEC 4 shillings 1776, X-GAC 40
    dollars 1778, X-MAC 8 pence 1778, X-NJC 12 shillings 1776, X-NYC 2 shillings 1775 and X-PAC 20 shillings 1771. X-MDC 1 dollar 1770
    is printed too, by the photograph of its back on Commons.
  - Commons has photographs of the backs of five more. X-CTC 40 shillings 1775 and X-USC 20 dollars 1775 are printed. X-MAC 2 shillings
    1741, X-NCC £3 1729 and X-VAC £3 1773 have only handwriting, so by the rule above they are not called blank.
  - X-TXD: both notes are "redbacks" of 1839 and 1840, printed on the back.
  - X-USC 1 dollar 1776 is printed: "Back – ragweed and two willows" ([a facsimile seller's list](https://www.ajlambert.com/revolt/pap_mon.pdf)).
  - Two captions were wrong and are corrected. X-MAC 2 shillings 1741 was issued by a private bank at Ipswich, not by the Province (Newman, and
    the bill's own words). GBP £5 1697 is an Exchequer bill that paid interest, not a banknote.
- A ninth pass, on 2026-12-31. Blank: the X-CNW Wu Zhu coin of the Han, by Commons' photograph of the back of the same coin.
  - Not blank: both X-ZAR notes. The Cory Library, which holds the notes that Cory pictured, has photographs of their
    [fronts](https://digitalarchives.ru.ac.za/s/cory/item/13062) (the 1 rix-dollar has the same number, 126197) and
    [backs](https://digitalarchives.ru.ac.za/s/cory/item/6367), which have a printed pattern. Its images need a licence from the library.
    [Nortje's catalogue](https://www.wcnumsoc.com/_files/ugd/3e597b_e3c2a9c02bcf47a380eb47b4a616c9d7.pdf) (June 2026), p. 27, shows
    the same pattern on another 1 rix-dollar of 8 June 1822.
- Still unsettled, with what was tried:
  - X-PEP 100 pesos 1867: banknote.ws (S353) shows only the front and does not mention the back.
  - X-STR 5,000 réis 1868: banknote.ws lists it (Angola P-10 stamped "S. Thomé") without a word on the back; so does the
    Caixa Geral de Depósitos' study.
  - X-LBN labour note, two hours: probably printed. The one hour of the same branch and date has an engraved back with the Exchange's
    name, and a shop's bill of the 1910s printed over it ([Co-operative Heritage Trust](https://www.co-operativeheritage.coop/blog/the-national-equitable-labour-exchange)).
    No back of a two hours was seen. Commons has two photographs of Manchester Museum's, both of the front.
  - X-JPM's small silver: [a dealer](https://buysell-kaitori.com/column/coin-keichomameitagin_kaitori/) says that Keichō pieces are as a
    rule stamped on one side only, with rare ones stamped on both. That does not settle the pieces pictured.
  - The Kaiyuan Tongbao: some have marks on the back, and ours is shown only from the front.
- Notes from 1950 on were taken to be printed on both sides and not looked up.

## The digital assets' logos (2026-12-28)

No coin or note of any of the eight exists, so each is shown by its logo. Souvenir "coins" are not used: they hold no money.

| Asset | Picture | License |
| --- | --- | --- |
| BTC | Commons, `Bitcoin.svg` | Public domain |
| ETH | Commons, `Ethereum-icon-purple.svg`; in the gallery, `Eth-diamond-(color).svg`, by the Ethereum Foundation | Public domain; CC BY 4.0 |
| DOGE | [Dogecoin Core](https://github.com/dogecoin/dogecoin), its own icon | MIT |
| LTC | [Litecoin Core](https://github.com/litecoin-project/litecoin), its own icon | MIT |
| XRP | [XRP Ledger Dev Portal](https://github.com/XRPLF/xrpl-dev-portal) | MIT |
| SOL | [Solana Explorer](https://github.com/solana-foundation/explorer) | MIT |
| USDC, USDT | None: the badge alone | See below |

- **Trademarks:** these licenses cover copyright. Most of the logos are also trademarks. The app uses them only to say which asset is meant.
- **XRP:** Ripple proposed the symbol in 2018 and says that "no one entity or business holds legal rights to this new symbol"
  ([Ripple](https://ripple.com/insights/growing-support-xrp-symbol/)). It is black on nothing, so the build puts it on white (`ground`).
- **USDC:** [Circle's policy](https://6778953.fs1.hubspotusercontent-na1.net/hubfs/6778953/CircleBrandUsePolicy.pdf) (read 2026-12-28) allows non-commercial use, unaltered, with nothing laid
  over the logo. The app's icons carry a badge in the corner, so it could only be in the gallery. Using it also means agreeing to the policy, which is for the user to do.
- **USDT:** [Tether's terms](https://tether.to/en/legal/) (read 2026-12-28) say not to "copy, display" its marks without its written permission.
- **Decided by the user on 2026-12-28:** USDC and USDT stay without a logo.

## The digital assets in use (2026-12-28)

Asked for by the user: pictures other than logos. The logos stay the icons. USDC and USDT keep the badge alone.

- **BTC:** a Casascius piece of 2011, front and back. It held a real bitcoin: the key is under the hologram ([its maker's words](https://commons.wikimedia.org/wiki/File:Physical_Bitcoin_by_Mike_Cauldwell_\(Casascius\).jpg)).
  The black bar over the address is the photographer's. Also a café board in Delft (2013, "Betalen met bitcoins mogelijk") and a mining hall in Quebec (2018).
- **ETH:** a plaque at 61 Rivington Street, London. Its date, 30 July 2015, is the one the app gives. Who put it up wasn't found. Also a home mining computer (2017); ether hasn't been mined since 2022.
- **DOGE:** the no. 98 car at Sonoma, 2014.
- **LTC:** the wallet program (2012), and two home computers mining (2013, [Flickr](https://www.flickr.com/photos/84292292@N00/14186328028)). Also a machine in Los Angeles (2022) marked "Litecoin Bitcoin Ether ATM".
- **XRP:** page 1 of a US district court's order of 13 July 2023, in the public domain as a work of the US government. It granted each side's request in part. The caption says what the question was, not who won.
  Also our own screenshot of ledger 32570 (1 January 2013) in the XRPL Explorer, whose code is under the MIT license. It is the oldest ledger left: [the network's documentation](https://github.com/XRPLF/xrpl-dev-portal/blob/master/docs/infrastructure/configuration/data-retention/configure-full-history.md)
  says the first two weeks were lost to a server bug. Its own server gives the same date and hash. It replaced a drink in Osaka with Ripple's company logo.
- **SOL:** no free photograph was found on Commons, Openverse or by web search. The picture is our own screenshot of the first block in Solana Explorer, whose code is under the MIT license, cut to
  the block's details. Solana's own network gives the same date and hash (`getBlock 0`, 2026-12-28).
  Also the head of a notice in the Federal Register of 19 March 2025 (p. 12824). It says a plan was filed, not that it was approved.
- **USDC, USDT:** one photograph of a shop in Hong Kong. The address is on the plate between its shutters (皇后大道中85號). The two logos are part of its sign.
- **USDT:** a board in Yerevan (24 November 2021): "bitcoin, tether, WebMoney: buy, sell, exchange".
- **USDC:** the part of a letter from the US bank regulator (OCC) that says what USDC is and who issues it. The letter gave conditional approval to a trust bank; the lines naming the person it was sent to are cut off.
- **Searched again on 2026-12-28** for these four: Flickr's tag pages, Commons' categories and search, and the web. No free photograph of Solana or XRP in use was found. Commons refused two searches ("Ripple XRP", "Token2049"), so they are worth another try. Flickr's `robots.txt` bars scripts it doesn't name, so don't fetch its pages with ours.
- **Not used:** souvenir coins, stock pictures, price charts, portraits, the US regulator's order against Tether of 2021 (settled, and the shop shows USDT in use), and files marked "Copyrighted free use" (not a license D13 names).

## Older gaps filled on 2026-12-25

- **Azorean real, 1700s (X-PTI):** the ANS's 20 and 10 réis of Maria I, both dated 1795.
- **Qing tael, 1700s (X-CNL):** a silver ingot of 357.9 g, about 10 taels, stamped 南海 (Nanhai) and 嘉慶三年 (Jiaqing 3, 1798), cast for the
  county's taxes. The faint red seal over it is the Memory Bank's. The site signs its picture addresses, so the image is kept in `originals`.
- **Babylonian shekel before 2300 BCE (X-XBS):** Urukagina's clay cone, Louvre AO 3278 (Commons, CC BY-SA 3.0), about 2350 BCE. It shows no
  silver money: its text does. "He abolished the obligation that silver tax is to be payed on the fleece of the (ritually) pure sheep"
  ([ETCSRI Q001124](https://oracc.museum.upenn.edu/etcsri/Q001124/html), viii 28, the edition made from all the copies).
- **Moroccan mithqal (X-MAM):** silver mithqals of about 28 g, now the icon too. The ANS's photographs of 1937.1.24 and 1917.216.2713 look
  exchanged: the first's record says AH 1191 and its coin reads 1188, and the second's the other way round. The caption follows the coin.
  Not used: 0000.999.16389, which its record calls counterfeit.
- **Vaðmál (X-ISV):** a piece the National Museum of Iceland catalogues as a "vaðmálspjatla", undated. The numbered discs on it are the
  study's; the icon is a detail of the weave without them. The Swedish samples stay in the gallery.
- **Maryland tobacco (X-MDT):** the title scene of a map "containing the whole Province of Maryland", drawn in 1751 and printed in 1775, in
  place of a school book's picture of 1910. It is in Virginia's gallery too. It is cut from the whole map, at 3,840 pixels wide.
- **Tobacco notes (X-VAT, X-MDT):** two notes for Virginia since 2026-12-28, and the laws behind them, as printed at the time. No free picture of a Maryland note was found, so a bond stands in for one.
  - A warehouse note, Dixon's Warehouse, Rappahannock River, 8 August 1795: one hogshead, 1,104 pounds gross, 110 tare and 994 net, for Joseph Smith "or his order". It is seven years later than the end of `X-VAT` in the app (1788), and the caption calls it later. It is cut from
    _The Colonial Newsletter_ 72 (1986), p. 943, which prints a photocopy supplied by the State Archivist. The original is in the Library of Virginia (Auditor of Public Accounts, Record
    Group 48, "Inspectors of Flour & Tobacco"). The [library's policy](https://www.lva.virginia.gov/use/policies/photography) (read 2026-12-28): "Public state and local records
    in the custody of the Library of Virginia are in the public domain and may be cited and published without permission", with the credit "Courtesy of the Library of Virginia". Only the note is
    taken: the journal itself is © 1986, and free to read with no reuse licence stated. The library's old website asks for permission for pictures taken from that site; this one isn't.
  - The Virginia Treasurer's note for 1,000 pounds of "nett inspected tobacco", no. 1221, 25 July 1780: a bounty to a soldier, not a warehouse receipt.
    It is cut from p. 95 of _Studies on Money in Early America_ (American Numismatic Society, 1976), "Courtesy of the Eric P. Newman Numismatic
    Education Society". [HathiTrust](https://hdl.handle.net/2027/mdp.39015005336733) gives the book's licence as CC BY-NC-SA 4.0 (seen 2026-12-28).
    The Newman Numismatic Portal has a colour photograph of the same note, but it is Heritage Auctions' (2015), so it isn't used.
  - Virginia: the act of 1764, § XXXV, in _The Acts of Assembly, Now in Force_ (Williamsburg, 1769), p. 433. It prints the receipt's wording with its
    blanks: "River Number Warehouse, the Day of 17 Received of Pounds of Transfer Tobacco, to be delivered on Demand to him or his Order", and says
    such receipts are "current in all Tobacco Payments".
  - A Maryland bond of 19 December 1744: Thomas Gittings, planter, of Prince George's County, owes John Hepburn 1,213 pounds of tobacco. It is a private debt in tobacco, not a note that passed
    as money. [Colonial Williamsburg](https://emuseum.colonialwilliamsburg.org/objects/107443/1744-maryland-tobacco-bond) (2020-1) allows its pictures on a "personal website" with no
    advertisements, sponsors, fees or sales, unaltered and with its credit ([terms](https://www.colonialwilliamsburg.org/terms/), read 2026-12-28). The user judged that ChronoFX fits and saved the picture by hand on
    2026-12-28, as the terms forbid automated access. Only the viewer's empty strips beside the photograph were removed. Like every picture used under terms, the app's copy is scaled to 500 pixels
    (from 545).
  - Maryland: the act of 1763, ch. 18, § XXX, in _Bacon's Laws_ (Annapolis, 1765; Archives of Maryland 75, p. 592). Levies, parish charges and
    fees payable in tobacco are to be paid to the sheriffs "by Inspector or Inspectors Notes".
- **Mongolian dollar (X-MNZ):** the six "Danzan dollars", from the [Bank of Mongolia's history of its money](https://www.mongolbank.mn/en/p/1392). They are
  original notes, printed in Soviet Russia (ordered on 24 November 1921), but the bank says they "weren't put into the circulation", and the captions say so. The money in use was the
  state loan of 1921 (_baga bolzoot_), so its reprint stays as the icon. Mongolia's copyright law leaves out
  "currency and other payment instrument" ([art. 7.1.5](https://www.wipo.int/wipolex/en/text/590421)). The 3 dollars and 50 cents were added first. The 1, 5, 10 and
  25 dollars have a swastika, the Mongolian _khas_, at the centre of their backs; the user had them added on 2026-12-28 with a note saying what it means
  ([sensitivities](../../docs/sensitivities.md)). The front is the side with the signatures; the two sides of
  the 3 dollars and 50 cents were labelled the other way round until 2026-12-28.

## Ten currencies without a picture, 2026-12-28

Currencies catalogued since the last pass, found while searching auction records (R-086). None of these pictures comes from an auction site.

- **American Numismatic Society**, images under the Public Domain Mark: the Nabataean drachm (X-XNB, 2017.38.172), a Shaybanid and a Janid tanga (X-XSH, 2000.7.266 and 2000.7.290), two dirhams of Córdoba
  (X-XCO, 1971.316.258 and 1917.215.1604), the Yarkand pul (X-XYP, 1920.153.98; the catalogue dates it 1727–45, under the Dzungars), a stater of Perdiccas III (X-XMK, 1963.268.54, which it calls a didrachm)
  and the gold kahavanu (X-XKH, 1970.7.1, dated 980–1070). Its North Korean 10 and 5 chon of 1959 (X-KPL, 2001.23.3 and 1974.118.5) are CC BY-NC 4.0.
  The kahavanu and the chon lie on their sides beside a ruler in the museum's photographs, so the app's copies are cropped and turned, and their credits say so.
- **Commons:** a stater of Archelaus (X-XMK, CNG's own photograph, CC BY-SA 2.5), Heraus's tetradrachm (X-XYU, one photographed in the National Museum of Antiquities of Tajikistan, public domain,
  and one of CNG's, CC BY-SA 3.0) and four dengas of Novgorod (X-NVD, CC0).
- **Flickr:** the imadi riyal of 1344 AH (X-YEM), a dealer's own photographs, which it licenses there as CC BY-NC 2.0.
- **Not used:** the ANS's tetradrachm of Kujula Kadphises (1995.51.328), which it dates 50–90 CE, after X-XYU's end; Commons's `Anonymous Gold Kahavanu.jpg`, about 1056–1236, after X-XKH's end; and
  Numista's 100 yuan of the north-east (X-CNE, N# 214349), CC BY-SA, as Numista is a collectors' site.

## Goods and livestock, 2026-12-28

Asked for by the user: a clearer picture of the Irish milch cow, some of them of trade, and pictures for the goods that had none.
Eleven gained an icon; Darfur's cloth has a picture in its gallery only.

- **Milch cow (X-IEB):** the icon is now a drawing of a Kerry cow and calf seen from the side (Maison rustique, 1911), in place of a
  photograph of two black animals from the front. Added: fair days at Cahirciveen and Glenties, about 1900, and a Kerry cow on a halter.
  They are eight centuries later than the law texts. No free picture of Irish cattle being sold before the 1800s was found.
- **The fair days** are "No restrictions" on Commons, a label the build doesn't take. The National Library of Ireland says "No known copyright
  restrictions" on both (Flickr, read 2026-12-28). It names Robert French as the photographer of the Glenties one, and he died in 1917.
  It names nobody for Cahirciveen, which it dates to about 1900–1910.
- **Cattle, horse, sheep, rice, silk and barley (X-XCT, X-XHO, X-XOV, X-XRI, X-XSK, X-XBL):** the good, and people buying or making it where a
  picture was found.
- **States that struck their own coins (X-CNO, X-AFB, X-PKJ, X-INU):** all from Commons: a ban liang of the Western Han, a tetradrachm of Euthydemus I (the
  drachm was a quarter of it) and a gold coin of Someshvara I, all CC BY-SA 3.0, and a jital of Khusrau Malik, CC0. No free picture was found of a Crimean akçe (X-UAC).
- **Coins of the Deccan, the Indo-Greeks and late Rome (X-INZ, X-XIG, X-XRN):** all from Commons: Krishnaraja's rupaka (CC BY-SA 3.0), a drachm of Menander I
  (CC BY-SA 4.0), and a small bronze of Theodosius II (public domain).
- **Newfoundland cod (X-NFC):** from Commons, the one-cent stamp of 1932 captioned 'Codfish, "Newfoundland Currency"', and an engraving of 1887 of cod drying at St John's (both public domain).
- **Gold shilling (X-XEE):** from Commons, a coin of the Witmen type from the Crondall hoard, about 620–645 (CC BY-SA 2.5).
- **Early penny (X-XSC):** from Commons, a penny of Series A, about 685–690, recorded by the Portable Antiquities Scheme (CC BY-SA 4.0).
- **Sable (X-XSB):** replaced on 2026-12-31, below.
- **Bodo (X-XBD):** horses and sheep in today's Mongolia. **Kazakh sheep (X-XKS):** fat-tailed sheep at a market in Uzbekistan.
- **Uganda's cowries (X-UGC):** shells shown as money at the Igongo Cultural Centre. It is in Ankole, not Buganda, whose rates the app uses.
- **Guinée cloth (X-SNG):** the cloth itself, as worn. The abbé Boilat says of plates 11 to 16 of his Esquisses sénégalaises (1853) that all but the
  prince of plate 11 are in blue: "les Maures ne connaissent point d'autres vêtements que la guinée bleue de l'Inde qu'ils achètent à nos escales
  pour de la gomme" (Explication des planches, p. 24). Plates 12 and 16 are used, with the gum trade at Bakel.
- **Stand-ins, and their captions say so:**
  - Pegu's ganza (X-XGZ): pieces of tin and lead from Tenasserim, plate IV of Phayre's book of 1882. He quotes San Germano: "In Tavai and
    Merghi pieces of tin with the impression of a cock are used for money", and refers this to the piece with a bird, no. 3 (p. 38). He also
    thinks that some were weights or offerings. Ganza was an alloy of copper and lead. The gallery has a Burmese bronze weight of 1500–1600, which its record calls
    "not an official Burmese weight". It also has two tin coins of Tenasserim (below).
  - Darfur's cloth (X-XDF): a Sudanese jibba of 1885, a draper's shop in Darfur in 2005, and William Browne before the sultan, from a book by Jules Verne.
  - Aksum's brass (X-XBR): ingots of orichalcum from Gela, about 550–500 BCE. The gallery also has the page of the _Periplus_ that describes the brass (below).
- **Not used:** Commons's `Kauri chain.jpg` (a photograph of a plate in a printed book) and `Oricalco.jpg` (its page gives a wreck and a
  museum that don't match).
- **Searched without a find, 2026-12-28** (the British Museum's tin coins of Tenasserim were found later that day, below)**:** the Met, the V&A, Europeana, Openverse and Commons's categories for ganza, Aksum's brass and Darfur's cloth;
  the plates of El-Tounsy's Voyage au Darfour (1845), which show huts, a plan and instruments. The Met has a Mahdist jibba (1993.370, public domain),
  not used because the Met refused further requests that day. The Smithsonian now asks for a browser check. Commons's text search was too busy to finish.

## The last currencies without a picture, 2026-12-28

- **Livre of the Isles of France and Bourbon (X-MUL):** three notes and a 3 sols coin of the Musée Carnavalet, from Commons (CC0). The museum dates the coin to Louis XV (1715–1774);
  the caption gives no date, as none can be read on it.
- **Chinese Northeast yuan (X-CNE):** the 100 yuan of 1945, both sides (National Museum of History, Taipei, 33671, CC BY 3.0 TW), from the Taiwan Cultural Memory Bank. The app's copies are cropped to the note.
- **Masud Beg's dirham (X-XMD):** two dirhams of the American Numismatic Society (1917.216.1326, dated 1272–91, and 1959.165.193, of 677 AH), images under the Public Domain Mark. Its records say
  "temp. Tuqa Timur" and do not name Masud Beg.
- **Ganza (X-XGZ):** two tin coins of Tenasserim (British Museum CH.319 and CH.320, CC BY-NC-SA 4.0, read on the "Use this image" page of CH.319). They are tin, where ganza was copper and lead, and the first caption says so.
- **Aksum's brass (X-XBR):** the page of the _Periplus_ that describes it (Heidelberg, Cod. Pal. graec. 398, f. 41v, Public Domain Mark; dated by the library to the end of the 9th century).
  Its first two lines read "ὠρόχαλκος, ᾧ χρῶνται πρὸς κόσμον καὶ εἰς συγκοπὴν ἀντὶ νομίσματος".
- **Uganda's cowries (X-UGC):** figures 81 and 38 of John Roscoe's _The Baganda_ (1911), Buganda's own cowries.
- **Kazakh sheep (X-XKS):** Prokudin-Gorskii's photograph of fat-tailed sheep in the Golodnaya Steppe, 1905–15 (Library of Congress, "No known restrictions on publication").
- **Kyrgyz sheep (X-KGK, 2027-01-01):** sheep driven home on the southern shore of Issyk-Kul, 2009 (Commons, CC BY-SA 2.0), where Valikhanov saw them counted as money.
- **Nearer still, later that day:**
  - Ganza's icon is now a piece of lump lead money (Temple's fig. 14, full size), in place of Phayre's plate, which stays in the gallery. Temple bought it in Mandalay in 1888
    from a woman who said she had kept it for forty years, and believed it was "genuine currency" (Indian Antiquary 48, 1919, p. 109). He writes: "It was under the name of
    Ganza that the lump lead or lump spelter currency of Pegu was known to travellers" (p. 149). His piece is lead from Upper Burma, so the caption doesn't call it ganza.
  - Darfur's cloth had dammur as its icon until the _farda_ below was found: undyed cotton, hand spun and woven, labelled "Dammur woven from 'tree' cotton at Hillet Mahmud, Sennar" (Grace Crowfoot's collection). Burckhardt
    calls dammour at Berber "another substitute for currency", and says its quarter pieces "serve for nothing else than a currency" (Travels in Nubia, p. 234). It is Sennar's cloth, not Darfur's.
  - The Isles' piastre Decaen of 1810 is added from Zay's engraving.
  - Searched without a find: Aksum's brass in the reports on Adulis by Peacock and Blue (2007) and by Zazzaro and Manzo; the British Museum's records for "ganza", "dammur" and Darfur
    cloth; and photographs of the 10 livres of 1810 and the Rwanda and Burundi franc of 1961 there (1857,1221.20 and 1993,1101.94 have none). The Fitzwilliam and the Centre's own site couldn't be read.
- **A third search, 2026-12-28, for the goods themselves:**
  - **Darfur's cloth: found, but not free.** The Musée du quai Branly has two plain-woven cotton skirt cloths called _farda_ from Wadai, early 1900s: 71.1930.42.100 ("En général importé de Darfour") and
    71.1930.42.101 ("Tissage généralement importé de Darfour"); and a man's belt and cap "Provenant du Darfour" (71.1930.42.8 and 9). Nachtigal, in Wadai in the 1870s, calls the Ferda "Hälfte der Toqqija", half
    the cloth used as money there (Saharâ und Sûdân III, p. 269). The photographs are marked "© Musée du quai Branly - Jacques Chirac", are not among its "Images libres de droit", and need the
    museum's permission (OUTREACH 35). The user decided the same day to use 101 before it is given, as an exception to D15: it is the icon, whole and with the museum's credit
    on it. It is a blue cloth of 548 × 137.5 cm, a woman's dress, so not a piece cut as money. The Wereldmuseum's photograph of a man with a roll of woven cotton at Golol, Darfur, 1962 (TM-20017425) is marked "COPYRIGHT" and not shown.
  - **Ganza: no surviving piece is known to the specialists read.** Bob Reis writes that it "traded as ingots and hacked up bits, but we don't see any examples of either anywhere"
    ([Coinage survey for Myanmar](https://anythinganywhere.com/info/a2z/azmyanmar.htm)). The author of _The Large Tin and Lead Coins of Lower Burma_ (2023) applies Caesar Frederick's words on ganza to octagonal
    pieces with Chinese characters: "It is not the money of the King, but every man may stampe it that will"
    ([Journal of East Asian Numismatics](https://jeandigital.asia/article-data-en?id=403)). Spink (18005, lot 655) and Noble (135, lot 2861) sell such cast pieces as "ganza". Robinson's book of 1986 was not read.
  - **Aksum's brass:** still only the _Periplus_; no find of cut brass was met with in the reports searched.
  - **Sichuan's notes (X-CNQ):** no surviving note was found, only printing plates. An iron coin of Sichuan has been shown since 2026-12-31, below, with a list of the notes' designs.
  - Searched for Darfur's cloth without a find: Berlin's Ethnological Museum (Nachtigal's cottons there are from Bornu and Hausaland), the Pitt Rivers, and the 1,462 photographs of the Dutch
    expedition of 1961–62 on Commons. Harvard's Peabody Museum asks for a browser check. The Horniman's and the Weltmuseum's searches were not reached.
- **Real notes and prints of early Chinese paper money, looked for on 2027-01-01:**
  - **Yuan and Ming:** real notes survive, and two more of each are shown (X-CNZ, X-CNP), from photographs taken in museums.
  - **Song huizi (X-CNH):** no note is confirmed. A sheet found in a Song book at Chengdu has paper that the National Museum of China dated to the Song by carbon-14, but nobody could say that it is a huizi ([Tianfu Morning Post, 17 September 2006](https://news.sina.com.cn/o/2006-09-17/080010037101s.shtml)). At the user's decision, the page shows a print beside the plate (`Hui zi.jpg`, tagged public domain, scanned from the book 《社会历史博物馆》, ISBN 7-5347-1397-8; its date isn't given on Commons). It matches the plate line for line when the plate's photograph is mirrored. Its caption says that it isn't a note that circulated, and it is never the icon. [Wu Gou](https://www.rujiazg.com/article/25143) doubts the plate itself, for its size, its crude cutting and its difference from the notes in Song records; the plate's caption and the symbol's note say so.
  - **The "except in Sichuan" print:** the National Museum labels its copy 北宋纸币（印样复印）, a photocopy of a print (`Chinese Money 11 - Northern Song Paper Currency.jpg`, CC0). Not used: the plate is lost and disputed, and it isn't Sichuan's.
  - **The Tang and Song notes in Davis (1915) and in the study of 1918:** reproduced from drawings in a Chinese work on coins, the _Quan bu tong zhi_, or from notes in Davis's own collection, with nothing found to confirm them. Not used.
- **Not used:** a photograph of yaks in Tibet (Library of Congress), as Tibet is outside the bodo's area here; Cleveland's Egyptian cattle relief and _Three Horses and Four Grooms_ (CC0) and Hokusai's
  _Rats and rice bales_ (Freer F1904.132, CC0), as those units had pictures by then.

## The last 21 currencies without a picture, 2026-12-31

Asked for under R-128. Most are goods, so most pictures are of the good itself, and the caption gives its place and date. None is shared with another currency.

- **American Numismatic Society**, Public Domain Mark: both sides of a Sabaean imitation of Athens (X-YES, 1944.100.69451, dated 350–250 BCE).
- **Books, public domain, cut from the Internet Archive's scans into `originals/`:** plate 18 of Goddard's _Life and Culture of the Hupa_ (1903), an elk-horn money box and a string of dentalium (X-USY); plate IX and
  figure 17 of Stearns's _Ethno-Conchology_ (1889), clam-shell money (X-USB) and olive shells cut for beads (X-USM).
- **iNaturalist:**

| Currency | Picture                                  | Observation | Licence      | Photographer            |
| -------- | ---------------------------------------- | ----------- | ------------ | ----------------------- |
| X-USM    | purple olive shell, San Diego            | 217779191   | CC BY 4.0    | Roberto Daniel Avila    |
| X-BRK    | cacao beans drying, Medicilândia, Pará   | 35833214    | CC BY-NC 4.0 | Eric Fischer Rempe      |
| X-MAI    | ear of maize, Plympton, Massachusetts    | 315633082   | CC BY-NC 4.0 | Melissa Greenstein      |
| X-USK    | white-tailed buck, Ohio                  | 416213179   | CC BY-SA 4.0 | ewransky                |
| X-USH    | white-tailed buck, St Catherines, Georgia | 403723583  | CC BY 4.0    | Dan Vickers             |
| X-BRP    | cotton, São Vicente Ferrer, Maranhão     | 297962674   | CC BY-NC 4.0 | Ana Luiza Santos Castro |
| X-COT    | cotton, Villanueva, Santander            | 254984546   | CC BY-NC 4.0 | DanielRomero            |

- **Commons:** two Pyu coins (X-MMP), Korean hemp cloth (X-KRC), William Clark's _Shipping Sugar_ (X-AGS),
  Franklin's rebuilt capitol (X-USF), and Chesnut's photograph of two Pomo men with a bead drill (X-USB, gallery only).
- **Stand-ins, and their captions say so:** the cotton for Maranhão's cloth and the Muisca manta. The Creek chalk was a unit of account, so it shows the animal whose skin it counted.
- **X-AGS:** Commons dates the print to 1823, when Clark's _Ten Views_ came out. Its imprint is the "Infant School Society Depository, 19 Cheapside", so it is from the reissue of about 1833, whose text calls the same people
  emancipated ([Race and Regency](https://www.raceandregency.org/clarksviews)). They were drawn as enslaved, and the caption says so.
- **Icons without faces:** X-AGS is cut to one hogshead. The gallery shows it whole.

## Six more currencies without a picture, 2026-12-31

Currencies catalogued since the last pass (R-128).

- **American Numismatic Society**, Public Domain Mark: Alexander's drachm (X-XAL, 1944.100.80994, struck at Babylon, dated 325–323 BCE), two silver coins of Arakan (X-MMA, 1925.11.7 and 1920.146.27, which it calls tikals), and three of Japan's
  imperial coins (X-JPK, 2004.7.2, 2004.7.4 and 2004.7.13). It says that the backs of the first two Japanese coins are blank.
- **Commons:** both sides of the Khalili Collections' Rasulid dirham (X-YER, arc.mx 0061, CC BY-SA 3.0 IGO). Its page says "It has been suggested" that the coin was struck at Mina for al-Mansur Umar, and the caption keeps the doubt.
- **iNaturalist:** a money cowrie from Thailand, both sides (X-THC, observation 379658619, CC0, Al Kordesch).
- **Musée du quai Branly:** a string of small bone beads (rays' tails) with a few of glass, from Loreto and Ávila in the Quijos' country, given in 1930 (X-ECQ, 71.1930.39.43). **Like the money, but not the money, and its caption says so.** The user
  allowed it on 2027-01-01 as fair use, before permission is asked. The picture is the one in the museum's own viewer, 305 × 450 pixels, taken in two halves and joined; the credit printed over its foot is left off, and the app gives it instead.
  A second string, 71.1930.39.44, is less clear.
  - **Shown before:** the Ethnologisches Museum's necklace of glass beads and monkeys' teeth from the Napo, given by Wilh. Schroeter in 1907 (Berlin, V A 61299, CC BY-NC-SA 4.0).
  - **Not used:** Harvard's Peabody Museum, 38-60-30/1736, a fringe of bone tubes from the Payamino river; not freely licensed, and not beads. Sweden's National Museums of World Culture have necklaces from eastern Ecuador (CC BY), but none from the Quijos'
    country, and those with bone mix it with teeth, seeds or glass.
- **Not used:** Commons's `Bia value cowry shell.png`, a spotted shell that isn't the money cowrie.

**The Pastos' beads (`X-COQ`), added the same day (R-136): one picture in the gallery since 2027-01-01, and none as the main picture.**

- **Museo del Oro, Bogotá:** a string of red and white shell beads, K01110, attributed to highland Nariño, 600–1700. The user allowed it on 2027-01-01, but not as the main picture unless it is shown to be the money. That isn't known
  ([axe-money.md](../../docs/research/investigations/R-136-silver-pesos/axe-money.md#pictures-of-the-beads)), and its caption says so. The picture is the one on the record's page, 414 × 606 pixels. K00401, shell beads with gold ones, is not used.

- **Found, and not used (2027-01-01):** Verneau and Rivet, _Ethnographie ancienne de l'Équateur_ (1912), on the Internet Archive. Plate XVII, fig. 30 (`n444`), is a string of shell beads, and plate XVI, fig. 11 (`n440`), a bone bead.
  Both were found at El Ángel, Carchi, in Pasto country, very likely in graves. It isn't reasonably certain that either is the money, so the rule above leaves them out. The evidence on both sides is in
  [axe-money.md](../../docs/research/investigations/R-136-silver-pesos/axe-money.md#pictures-of-the-beads).
- **Searched again the same day, without a find:** the Musée du quai Branly, which has a shell string (71.1908.22.852, probably that same one) and a tin of seed beads (71.1908.22.1492), both from El Ángel, and no bone beads from Carchi or Nariño;
  the Banco de la República (bone necklaces, Nariño); Sweden's museums (Carchi, Nariño; its shell strings are from Chimborazo); Uhle's report on the graves of Cuasmal (_Anales de la Universidad Central_ 40, 1928), which has no bone beads;
  a survey of Pupiales (1974); and the National Museum of the American Indian, whose 27 lots from El Ángel have none of bone, and whose pictures of them are "withheld, pending review".
  Not seen: the plates of González Suárez's _Los aborígenes de Imbabura y del Carchi_ (1910), of which no open copy was found, and Madrid's CER.es, which answered "Too Many Requests".
- **And on 2027-01-02, without a find:** the Museo del Oro's whole online catalogue, Europeana and the Digital Public Library of America. A Spanish report of 1582 says that the beads were of bone, in a district that took in Pasto towns, so a shell string is the less likely to be the money.
- **And again, for bone beads, without a find:** the Royal Museums of Art and History in Brussels (Carchi, Ecuador; its one American necklace with bone beads is Chimú, from Peru); the museums of Cleveland and Chicago and the Victoria and Albert;
  and excavation reports from Nariño (listed in axe-money.md). The Hearst Museum's necklace from a grave in Carchi, Berkeley, 16-13951, is of shell, and its record has no photograph of it (OUTREACH 38). CER.es refused again. Yale's
  catalogue gave no answer to a script.
- **Searched without a find:** Commons's categories for the Nariño and Tuza cultures and for the Nariño and Carchi artefacts in the Museo de América, and ten text searches there; the Metropolitan Museum's seven open pictures from Nariño;
  Berlin's museums (Carchi); the British Museum (beads from Carchi, Nariño and Ecuador); and the National Museum of the American Indian (Pasto beads).
- **Baltimore Museum of Art:** necklaces from Carchi of carnelian (1984.361) and rock crystal (1984.360), and clay beads (1984.353). It shows no photographs of them.
- **Not used:** painted bowls of the Tuza culture on Commons, from the Los Angeles County Museum of Art. They come from the same country but aren't money.

## Pictures from the wrong region replaced, 2026-12-31

All 155 currencies with one picture were checked. Twelve pictures came from somewhere else, or from a place not known, and were replaced.

| Currency | Was                           | Now                                                       | Source                                                                       | Licence         |
| -------- | ----------------------------- | --------------------------------------------------------- | ---------------------------------------------------------------------------- | --------------- |
| X-BBS    | muscovado, place not given    | sugar cane, Barbados; and Ligon's plan of a works, 1657   | iNaturalist 37630515, wintehr17; John Carter Brown copy, Internet Archive    | CC BY-NC 4.0; public domain |
| X-BOC    | coca, Peru                    | gathering coca in Bolivia, about 1867                     | Wellcome Collection V0043210                                                 | Public domain   |
| X-BRA    | sugar loaf, Iran              | a sugar house in Brazil, 1648                             | Piso, _De medicina Brasiliensi_, p. 51, Internet Archive                     | Public domain   |
| X-CNQ    | a note barred from Sichuan    | iron coin of Sichuan, 1234–1237, both sides               | ANS 1937.179.8979                                                            | Public domain   |
| X-ITC    | a coin of the Kingdom of Italy | Modena's 5 centesimi stamp, 1852; the coin comes second  | Commons, `StampModena1852Michel1.jpg`                                        | Public domain   |
| X-NGK    | weavers, Cameroon             | a cotton shirt from Bornu, 19th century                   | Ethnologisches Museum, Berlin, III C 15330, Martin Franken                   | CC BY-NC-SA 4.0 |
| X-PYH    | yerba mate, place not given   | yerba mate, Itapúa, Paraguay                              | iNaturalist 187723254, E. Goossen                                            | CC BY 4.0       |
| X-TDT | weaver, Cameroon | the home of Sabun, later sultan of Wadai, 1851 | El-Tounsy, _Voyage au Ouadây_, plate III, Internet Archive | Public domain |
| X-USL    | fur store, Ontario            | white-tailed deer, St Louis County, Missouri              | iNaturalist 171871490, Luka S.                                               | CC0             |
| X-USS    | deer hides, Texas             | white-tailed deer, Horry County, South Carolina           | iNaturalist 64387866, whatiseebydawne                                        | CC BY 4.0       |
| X-VER    | oyster shell, Bermuda         | Atlantic pearl oyster, Punta de Piedras, Margarita        | iNaturalist 49806116, Pedro D. Vernet P.                                     | CC BY-NC 4.0    |
| X-XSB    | skins from a school, Germany  | sable, near Khanty-Mansiysk                               | iNaturalist 37848592, Nina Filippova                                         | CC BY 4.0       |

- **X-BRA:** the woodcut is cut from the scan. The same page calls the workers _mancipia_, slaves ("Hæ fæces mancipiis victum sufficiunt"). The icon is cut to three sugar loaves, without faces.
- **X-TDT:** Sabun sent El-Tounsy a load of the strips as money. Not used: cotton at Abtouyour, Chad (iNaturalist 341373827), as the Guéra may have been Wadai's neighbour and not part of it; and the Dutch expedition's market scenes at Abéché, 1962 (Commons), which show no cloth.
- **X-NGK:** the shirt shows Bornu's cotton, but most of it is embroidered. Berlin gives Gustav Nachtigal, 1876, as its collector.
- **X-CNQ:** the museum's record places the coin in Sichuan and reads "Szechuan - characters" on its back.

## The goods themselves, and Sichuan's notes, 2026-12-31

The user asked for a further search for the cloth and for Sichuan's notes, and for pictures of the goods as they passed as money.

| Currency | Added | Place in the gallery | Source | Licence |
| --- | --- | --- | --- | --- |
| X-NGK | three narrow cotton strips sewn side by side, Bornu Province, about 1926 | first; the shirt is second | British Museum Af1926,0705.6 | CC BY-NC-SA 4.0 (its "Use this image" page, asset 724391001) |
| X-XSB | raw skins of Barguzin sable, 2008 | second, as Barguzin is by Lake Baikal, far from the khanate | Commons, `Zobel Bargusinski roh.jpg` | Public domain |
| X-BOC | a sack of coca leaves, Bolivia, 2004 | first; the harvest of about 1867 is second | Commons, `Boliviancocaleaves.jpg` | CC BY 2.0 |
| X-CNQ | a list of the designs on Sichuan's notes, 1167–1179 | second | _Quan Shu yiwen zhi_, ch. 57, printing of 1889, National Library of China, Internet Archive `nlc-892-312002086817-386283`, leaf n33 | Public domain |
| X-USS | an English copy of a map painted on a deerskin, about 1721–1724 | second | Library of Congress 2005625337 | Public domain |
| X-PYH | cut yerba mate leaves, Paraguay, 2003 | first; the growing plant is second | Commons, `Harvesting rainforest grown yerba mate in Paraguay.jpg`, cut to the leaves: the rest shows a worker's face | CC BY-SA 2.5 |
| X-VER | Black divers fishing for pearls off Margarita, about 1586 | second | Commons, `Pearl Fishing, Margarita Island, Venezuela, 1560s-1570s.jpg` (Morgan Library MA 3900, fol. 57) | Public domain |

- **X-NGK:** the museum gives 165.5 × 15.5 cm for three strips, so about 5 cm each (derived). Nachtigal gives Bornu's money as strips of "fünf bis sechs" centimetres by three to four metres (_Saharâ und Sûdân_ I, pp. 690–691).
  The two outer strips are plain white; the middle one is indigo and embroidered. The museum's register says "Bura tribe, Bornu province".
  The Bura lived beside the state of Bornu, and it isn't settled how far it ruled them. The Pitt Rivers rolls (1932.73) were passed over earlier for being Bura-Pabir; this cloth is used because it is from the same region, shows the
  width of the money, and has a free licence, and the caption names its makers.
- **X-USS:** the map's maker is disputed. The [Library of Congress](https://blogs.loc.gov/maps/2016/11/celebrating-native-american-cartography-the-catawba-deerskin-map/) says Catawba; Ian Chambers (_Imago Mundi_, 2013) says Cherokee (from summaries; the article itself was not read).
- **Wadai's cloth (X-TDT): found, not free.** All at the Musée du quai Branly, "© Musée du quai Branly - Jacques Chirac" (OUTREACH 36): 71.1930.42.98.2, a girl's garment of the strip cloth itself ("Tissu 'gabag' fabriqué dans tout le
  Ouaddaï"; "Longue bande d'étoffe de coton du pays"), from Abéché, 268 × 11 cm. **The user decided the same day to show it before permission is given**, as for Darfur's cloth (D15): fair use, with the museum's credit on it. It is narrower than the _toqqija_. The house of Sabun is second.
  Also there: 71.1893.56.49, a blue cloth of 292 × 64.5 cm catalogued as "Monnaie", from Wadai, given by Jean Dybowski. It is as wide as the imported cotton Nachtigal describes (about 65 cm), not the local _toqqija_ (4 m by a third of a metre, III, p. 473).
- **Sichuan's notes (X-CNQ):** no note of the Song is known to survive ([Wu Gou](https://www.rujiazg.com/article/25143)), so no picture under any licence was found. The well-known print from a plate says 除四川外, "except in Sichuan". A piece found at Chengdu in 2006 is a _huizi_, not Sichuan's note, and is unproven.
  Fei Zhu's _Chubi pu_ describes the notes, printed from six blocks in black, blue and red; its table is what is shown.
- **Modena (X-ITC):** nothing new; both captions now say plainly why a stamp and another state's coin are shown.
- **Not used:** a painted deer hide of the Illinois (Commons, from Quai Branly 71.1878.32.133), a work of art and not a trade skin; loose sable skins at a fair in Milan; and `Coca leaves.jpg`, bought in Peru.

## More pictures for the thinnest galleries, 2027-01-01

On this day 228 currencies had one picture of their own, flags aside (R-086). This pass adds to those, mostly coins of other rulers, values and centuries, each with
both sides where the collection shows both.

- **American Numismatic Society:** 103 coins and notes for 59 currencies, by accession number. The images are under the Public Domain Mark, or CC BY-NC 4.0 where marked with an asterisk.
  Each record's own rights statement was read, and each picture looked at beside its title. Dates and mints in the captions are the record's.
  ARA 1992.117.266*, 1992.117.270*, 1992.117.271*; BYB 0000.999.53008*, 2001.18.5*; KRH 1962.96.4*, 1981.30.292*, 1962.96.2*; X-AFB 1995.51.50, 1967.152.593, 1995.51.83; X-AMT 1984.152.1, 1917.215.911; X-AMS 1943.147.94; X-ARC 1992.117.273, 1992.117.275; X-ARF 1960.166.341; X-BDT 1981.39.1, 1977.242.4; X-CNO 1982.132.1; X-CRR 1939.74.11, 1996.28.167; X-CWP 1969.222.3435, 1934.1.789; X-CZG 1986.72.159; X-DEI 1933.14.7, 1992.51.2; X-DEO 0000.999.18058, 1954.203.154; X-EGR 1974.26.2116; X-ESR 1947.134.1, 2015.30.904, 1919.257.13; X-GRP 1940.113.159; X-HNR 1934.1.141*; X-HUA 2008.51.15; X-IDV 1977.135.202, 1977.135.199, 1986.40.767; X-IDG 1924.48.5, 1940.160.581; X-INB 1982.138.244*; X-INY 1917.215.4241; X-ITE 1924.70.5; X-ITA 1920.147.521, 1901.97.59, 1920.147.522; X-ITD 1937.146.4; X-ITK 1926.137.1; X-ITQ 1937.146.2770, 1911.105.1171; X-ITT 1937.146.3082; X-ITU 1941.148.44, 1940.113.327; X-MMS 1980.109.1002; X-NLL 1959.207.32, 1959.207.33; X-MYN 1981.110.8, 1994.32.16*; X-NOP 1948.79.188, 1959.131.14; X-NSC 1966.176.607*, 1967.159.496; X-SEM 1929.103.2101, 1929.103.2091; X-TTB 1965.267.12, 1971.123.16; X-UZB 2016.21.1, 1959.165.400, 2015.8.3; X-UZQ 1940.33.1; X-XAK 1909.78.25, 1937.179.31007; X-XAL 1972.158.1; X-XCB 1952.115.4; X-XGA 2008.39.54, 1968.34.126; X-XGK 1968.57.41, 1974.188.2; X-XCA 1960.166.243, 1956.167.6; X-XIG 1995.51.291, 1973.56.1382, 1973.56.1394; X-XMA 1940.160.577; X-XLS 1955.54.397; X-XKB 1975.246.19, 1976.262.10; X-XIS 1981.40.61, 1978.64.617; X-XRP 1986.66.77, 1931.73.7; X-XTA 1947.3.100, 1971.256.1; X-XTT 1968.212.42, 1974.26.266; X-YEM 1972.238.1*; X-XTY 1964.133.8; X-XVT 2016.29.9, 2016.29.98; X-XRN 1997.31.1; X-XWS 1944.100.55905, 1978.51.5.
- Sixteen of them are photographed beside a ruler, some on their sides. The app's copies, in `originals/`, are cropped and turned where needed, and their credits say "cropped".
- **Not used, from the same collection:** 1943.147.92, catalogued as 10,000 Armenian roubles, which reads 5,000, a note the app already has; 1973.56.1187, catalogued as Diocletian, whose legend names Maximian;
  1948.123.6, a "Great Yuan" silver ingot whose age nothing supports; 1974.26.20, a "porcupine" sceat dated
  before X-XSC begins; and pieces too worn or badly lit to read (1942.57.28, 1948.30.105, 1944.100.14762, 1963.198.1, 1917.215.3706, 1981.110.210).
- **Commons:** 55 more pictures, for 21 currencies: X-HUK, TJR, ILR, X-DEL, X-DEB, MDC, X-PLB, YUN, X-YUO, X-YUG, BRN, BRR, X-RSO, X-XTS, X-XTB, X-TZZ, X-GEA, NIC, X-ETM, X-FJP and LTT. Also the other side of six notes and coins shown from one side only (X-DEB thaler of 1865, BRN 200, MDC 1,000, X-PLB 1 złoty, LTT 500 and the X-XTS srang of 1909). Most are described as the uploaders' own photographs or scans. The others are a museum's (Toplica's, for X-RSO), a central bank's (BRN), and the Gabinet Numizmatyczny Damian Marciniak's, a coin house whose own account put them on Commons under CC BY-SA 4.0 (X-PLB).
  - **No source stated:** the 500,000,000,000 dinara of 1993, and the 1,000, the back of the 5,000 and the 10,000,000 dinara of 1994. They came from the Serbian Wikipedia, tagged as public-domain notes, and no page names a dealer.
  - **Left out, though tagged as free:** files whose source is eBay, an auction house, a dealer's or collector's site, or Numista: most of Mengjiang's and the old Taiwan dollar's, several of Yugoslavia's, and the cruzado novo's 50, 100 and 500. So are the backs of the X-YUO 5,000 dinara (eBay) and the X-GEA 1 maneti (a collector's database), whose fronts the app already shows from the same two places.
  - **Polish marka (X-PLM), left out:** the scans of 1919–1923 are the same coin house's, but another person copied them from its site, and the pages show no permission.
  - **Left out on a second look at Commons:** the Georgian kupon of 1993 and the Soviet Latvian roubles of 1919 (collectors' and dealers' sites), Israel's shekel coins marked “Use permitted by the BOI” (the bank's permission, not a free licence), the Bremen thaler of 1863 (a website's) and Geneva's centime of 1846 (no source stated).
  - **Wrong period:** a Nicaraguan 20,000 córdobas overprint of 1987, before NIC begins, and a 500 córdobas of the later currency.
- **Smithsonian:** the National Museum of American History's coins are in its open data, but without image files; the metadata is CC0, the images are not in it.

## The phoenix, stand-ins and single pictures, 2027-01-02

The user asked for the Greek phoenix's scan to be replaced, then the stand-ins, the poorly sourced pictures, and the currencies with one picture (R-086).

- **Greek phoenix (X-GRP):** Commons's `Phoenix Greek coin 1828-1833.jpg` (CNG coin 154586, CC BY-SA 3.0), both sides, each cut from it. The 5 phoenixes note stays, second.
  The American Numismatic Society's two silver phoenixes (1925.5.4, 1911.105.563) have no photograph, and it lists a back for its 20 lepta (1940.113.159) but doesn't serve it.
  The notes of 1831 on Commons come from greekbanknotes.com, a collector's site.
- **American Numismatic Society:** 30 coins, notes and axes for 18 currencies, Public Domain Mark or, with an asterisk, CC BY-NC 4.0: YUR 2001.18.17*; X-GHA 1920.15.10*; X-IDM 1987.75.3, 1987.75.7, 1987.75.9, 1987.75.11; X-INQ 1988.84.144; X-MMP 1973.56.114, 2017.18.33; X-PEC 1926.49.1; X-XEE 1971.283.10*; X-XSC 1967.182.8*; X-XHE 1957.172.1730, 2002.18.22; X-XHF 1985.79.2, 1944.100.39725; X-XKN 1944.100.47625; X-XLC 1996.63.3, 1989.14.2; X-XNB 2017.38.187, 2017.38.182; X-XYP 1921.54.277; X-YEH 1944.100.72244, 1991.3.130*; X-YES 1963.198.2; X-PLE 2004.9.7524*, 2004.9.7523*, 1958.132.1*; X-MXH 1966.28.1, 1975.22.3*.
  Prince Edward Island's holey dollar (1926.49.1) was passed over the day before for want of a mark. Enlarged, it has one: a sun, cut into the king's forehead, and the record gives it as the countermark.
- **Flickr:** AOR's 1,000 kwanzas, X-RHP's 1 and 2½ shillings of 1964 ("Numismatic Coins & History"), X-LBN's note for ten hours, and X-ZWN's bearer cheques old and new.
- **Commons:** X-CNR's 1, 5, 10, 100 and 200 yuan of 1948–1949 (scans by the contributor Hawyih) and 20 yuan of 1949 (the uploader's own note); X-PEC's token of 1857; X-ITH's silver lira of 1866 (Ghent University Library);
  YUR's 50,000 dinara; and the other side of X-INL's half rupee.
- **Taken out, for their source:** the 1 maneti of 1919 (X-GEA, a collectors' database), and three notes credited to eBay: YUN's 100 dinara, YUR's 500 and X-YUO's 5,000. Each currency has better-sourced pictures in their place.
- **Not used:** a Gold Coast ackey of the society (1974.26.5282), whose photographs show a Greek coin; a sceat (1975.1.41) whose photographs don't match its record; Madras's gold eighth rupee (2000.2.120), dated after X-INQ ends;
  a broken stater of Caunus (2008.39.65); a "5 chervonets of 1923" on Commons, which has the Lenin portrait of 1937; the Federal Reserve Bank of China's notes (Banknote.ws); the People's Bank's notes of 1951 (kknews.cc, NumisBids and a
  printed catalogue); and a florin of 1920 marked "own work" that looks like a dealer's photograph.
- **Stand-ins replaced** (the user allowed the downloads, 2027-01-02; both sites refuse scripts, so they were saved in the user's browser):
  - **X-IRO:** a 4th-century Sasanian seal with a humped bull, British Museum 120227 (1878,1214.9), asset 1533188001, CC BY-NC-SA 4.0 on its "Use this image" page. The museum calls it a "Christian seal judging by the addition of the cross motif". The older ploughing scene is second.
  - **X-XBR:** fragments of an inlaid plaque from Aksum (B/226), `bieaaks016273.jpg`, Archaeology Data Service 1004223, CC BY 4.0. The archive calls it bronze; the analysis found "c. 15% zinc, indicating brass" (Phillipson, _Archaeology at Aksum_, vol. 2, pp. 497–498).
    It is from the Tomb of the Brick Arches, which the caption says. The rondel (`bieaaks016009.jpg`) is left out, as its analysis only suggests brass. The Sicilian ingots are second, since a main picture shouldn't come from another region.
  - **X-COT, not replaced:** the painted Muisca cloth, British Museum Am1842,1112.3, was "Found in a cave, September 1842, with 27 other [sic] mummies". Cloths from burials aren't shown, so the cotton stays.
- **Korea's sealed cloth (X-KRC):** no cloth with the government's seal is known. The seal itself, 朝鮮通幣之印, was found at Wongaksa temple in Goyang. It is Joseon's, cast in the 15th century, so later than this entry
  ([study of 2019](https://koreascience.kr/article/JAKO201964750650613.page)). No photograph of it under a free licence was found.
- **Commons files from sources this file excludes:** all 2,809 Commons files in use were read for their stated source. 227 name a dealer, an auction, eBay or a collector's site: Banknote.ws 57, uCoin 31, Numista 20, eBay 19, greekbanknotes.com 16,
  banknoteworld 16, banknotes.it 11, others fewer. They are on 89 currencies' pages. Most predate the rule at the top of this file being applied. What to do with them is the user's decision.
- **Free pictures beside the excluded ones, 2027-01-02:** of the 15 currencies that had nothing but such files, 13 now have a free picture as well; `GEK` and `X-DZF` don't.
  - **`GEK` and `X-DZF` searched again, 2027-01-02, without result:** Commons's notes of Georgia's second to fourth series of 1993 and of 1994 all come from Ron Wise's site or oldcoffer.narod.ru (the category of the first series couldn't be read: too many requests). Its two files of 10 new francs come from banknote.ws; its other Algerian photos that looked possible are of dinars. Openverse and the American Numismatic Society have neither money.
  - **Removed** (the user, 2027-01-02: "remove the dealer and ebay photos on those 13 if they are now redundant"): all such photos on 12 of the 13 pages. `X-CNT` keeps its two notes, as its only free picture is a pattern, not money that was used.
  - **American Numismatic Society:** coins for `DJF`, `MRO`, `X-DZB`, `X-IDB` and `X-IDK` (the last two cropped and turned), Sydney sovereigns for `X-GBP-AU`, notes for `X-AMR`, and for `X-CNT` a coin of 1867 that its record calls a pattern.
  - **Commons, own work:** `X-CNG` (Desmaraijes), a bond coin for `ZWL` (Hayko), a 40-franc note for `DJF` (Flosegura, CC0). **Flickr:** a bond note for `ZWL`.
  - **Added at the user's word, 2027-01-02:** Transnistria's 1,000 roubles of 1994 (`X-MDK`), with a portrait of Suvorov, scanned by its uploader ([sensitivities](../../docs/sensitivities.md)).
  - **Not used:** 1974.26.486, catalogued as a budju, whose photo is of a Greek coin; 1997.65.3009, a third of a budju whose date doesn't seem to match its record; 1943.147.89, whose front has the number of 1943.147.90; the Algerian scans "فئه العمله 78–102", which are dinars;
    the Central Reserve Bank's two files (one in use, one uncertain).

## The ten currencies without a picture, 2027-01-02

Ten currencies added on 1 and 2 January 2027 had none. The user asked for the six historical ones and the four of prisons.

- **Coins, from the American Numismatic Society (public domain):** `X-IDC` 0000.999.21064 (cropped into `originals`, to leave out the ruler); `X-IDS` 1987.75.2; `X-KHM` 1975.187.9 and 1975.187.81; `X-KHT` 1928.2.9, 1940.125.393 and 1936.27.7; `X-XEK` 1971.316.320.
  - `X-IDS`: the record gives the region as "Atjih". Abdallah is a sultan of Samudra-Pasai who died in 1513 in J. Leyten, _Gold coins of Samudra-Pasai and Acheh_ ([Jaarboek voor Munt- en Penningkunde 91, 2004](https://jaarboekvoormuntenpenningkunde.nl/jaarboek/2004/2004a.pdf)), which dates his coins about 1475–1513; the caption has the society's 1501–1513. Its 1987.75.1 ("dubious identification; not legible on coin") is not used.
  - `X-XEK`: a coin of the undivided khanate, 43 years before the currency begins, from a mint in the same country; the caption says so. The society has none of Kashgar or Yarkand.
- **`X-PHK`, a stand-in:** stockings of plain Chinese cotton, 19th century (Cooper Hewitt, CC0). No kangan was found.
- **Prisons:** the real goods are the icons too, one of each, **as the user decided, 2027-01-02**, although for `X-GBV` and `X-USP` a restricted picture is then the icon beside a free one (an exception to D15). The diagram and the shop lists stay in the gallery.
  - `X-GBV`: the two packs of capsules in the prison service's [factsheet of November 2017](https://assets.publishing.service.gov.uk/media/60a3868fe90e0735727c81d5/Factsheet.pdf), p. 1, cut into `originals`. It is used as fair use, **as the user decided, 2027-01-02** ("Yes, show it"): GOV.UK's Open Government Licence may not cover the maker's packs. Beside it, E-Cigarette Direct's diagram (Flickr, CC BY 2.0).
  - `X-USG`: four packs in a gift box that American Brands gave its shareholders in 1969 (France1978 on Flickr, CC BY-SA 2.0), cropped to the packs in `originals`, which leaves out a signed letter. It replaces a CDC photograph of 2012 (image 14542, public domain), chosen the same day.
  - `X-USP`: Forever stamps of 2014, photographed by Joe Shlabotnik (Flickr, CC BY-NC-SA 2.0). The designs are the Postal Service's, which [says](https://about.usps.com/what/business-services/rights-permissions/welcome.htm) that "no prior permission is required" for "Noncommercial, educational uses", with a credit and the image unaltered: so the photograph is straightened and cropped (in `originals`) to four whole stamps, and the icon is one whole stamp, under D15.
  - `X-USP`, real stamps from a prison: two photographs of contraband at Harnett Correctional Institution, [2017](https://www.flickr.com/photos/ncdps/36074553870/) and [2020](https://www.flickr.com/photos/ncdps/49435883392/), by North Carolina's Department of Public Safety (Flickr, CC BY-NC-ND 2.0), so shown whole and never the icon. It is a state prison, not a federal one, and the department doesn't say that the stamps passed as money, so the captions don't either. Not used: the drawing of stamps on a mackerel pouch in the [account of 2022](https://prisonjournalismproject.org/2022/01/21/prison-currency/), as that site allows no illustration to be republished without permission (the user likes it: request 42 in [OUTREACH.md](../../docs/research/OUTREACH.md)); and the photograph in the [account of 2024](https://morethanourcrimes.org/?p=2328), which has no licence and shows new stamps.
  - `X-USP`, `X-USR`: two parts of the Florence camp's shop list, about 2013 (Commons, public domain as a work of the US government), cut from the PDF into `originals`.
- **The real goods, looked for at the user's request, 2027-01-02:**
  - **Vape capsules, also found, not used:** [Open Products Facts](https://world.openproductsfacts.org/product/4033100076138) has the same capsules in a French pack (CC BY-SA); a paper on [e-cigarettes seized in Scottish prisons](https://discovery.dundee.ac.uk/ws/files/118630448/1-s2.0-S037907382400046X-main.pdf) has five used ones (CC BY-NC-ND), but they held drugs, and `X-GBV` is of England and Wales.
  - **A mackerel pouch, for `X-USR`:** [Open Food Facts 0071140302200](https://world.openfoodfacts.org/product/0071140302200), 3.53 oz (100 g), added in June 2026 (its photographs are CC BY-SA 3.0; the pack's design is the maker's). No source was found that prisons sell this make. Not used: the maker's picture of Chicken of the Sea's packet, whose terms forbid copying. Flickr, Openverse, Commons, DVIDS and the Internet Archive had none.
- **Searched without result:** Openverse, the Smithsonian, the V&A, museum-digital, Berlin's coin cabinet and DigitaltMuseum (in a browser). Not reached: the Fitzwilliam's dirham of Kashghar (object 106385), as its certificate is for another name. National Museums Scotland's Chinese cottons are printed, of the 1850s.

## Three private monies, 2027-01-02

The user asked for pictures of the three monies that R-191 added that day. All are in the gallery only, never the icon.

- **`X-GBT`:** two tickets for wages of New Lanark, 5 shillings and half a crown, blank, photographed by P. B. Abery (National Library of Wales, CC0; [on Commons](https://commons.wikimedia.org/wiki/File:Truck_system_of_payment,_the_New_Lanark_ticket_for_wages,_RO_%26_Co._(1294600).jpg)). One photograph, cut in two in `originals`.
  - The library's title calls them "Truck system of payment". S. A. H. Whetmore isn't sure: such a ticket could "perhaps" be exchanged for goods at the company's store, or for cash at its cashier, as torn ones were ([_British Numismatic Journal_ 28, 1955](https://www.britnumsoc.org/publications/Digital%20BNJ/pdfs/1955_BNJ_28_46.pdf), p. 634). The caption says so. The date is from him too: a book in use in 1821 has pieces of them, and Owen left in 1827.
- **`X-BRC`:** a pack photographed in 2006 (clurichaun on Flickr, CC BY-SA 2.0). The page names no place. The side has Brazil's warning in Portuguese ("Este produto contém mais de 4…") and the years of laws of 1990 and 2003, so it is later than the price. No free picture of a Brazilian pack of the 1990s was found.
  - Not used: two packs of 2007 on Flickr, one with a joke about impotence and one with a sick man's photograph; the displays of the Museu Penitenciário Paulista on Commons, which show prisoners' crafts.
- **`X-PTT`:** a 50 g pouch with Portuguese text ([Open Products Facts 5600868342028](https://world.openproductsfacts.org/product/5600868342028), added in January 2026, CC BY-SA 3.0), cut in `originals` to leave out a hand and the warning's photograph of a man and child. No source was found that prisons sell this make, and the study gives no weight for the ounce.
- **Searched:** Commons, Flickr, the British Museum (for tommy-shop tokens), Open Products Facts and iNaturalist. Openverse's daily limit was reached. People's Collection Wales was opened but not searched through.

## Three captions checked on 2026-12-25

- **Genbun koban (X-JPR):** Commons's `Genbun Inari Koban Kin.jpg` was taken out. It shows two foxes facing a jewel,
  which no Genbun koban has, and no source was found for what it is (perhaps a charm). An ANS koban replaces it, with
  the 文 mark of the coinage on its back.
- **Hongwu Tongbao (X-CNW, X-JPC):** the picture was a 5 cash piece of 41 mm by its own page. An ordinary 1 cash
  replaces it.
- **Banco Herediano 100 pesos (X-CRP):** the note is dated by hand 2 May 1881. Its Commons title says 1871.
