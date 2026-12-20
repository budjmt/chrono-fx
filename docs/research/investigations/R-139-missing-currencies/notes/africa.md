# R-139 notes: Africa

Research notes by a Claude Code research subagent, 2026-12-20, for the Africa group of
[R-139](../TASK.md): the Moroccan mithqal before 1882, the Liberian dollar before 1943, the Transvaal and
Orange Free State pound, the West African manilla, the Kongo's nzimbu and Ethiopia's salt bars.

Downloads are in `.cache/research/R-139/africa/` (gitignored). Quotations are from the text layers of the
PDFs named, checked by eye against the surrounding text; OCR errors in those layers are corrected only where
marked [sic]. Arithmetic of my own is marked **derived**, with the formula. The proposed codes were checked
free in `static/data/core/catalog.json` on 2026-12-20.

## 2. The Liberian dollar, 1847–1907

### Sources read

- **Gardner 2014.** Leigh Gardner, "The rise and fall of sterling in Liberia, 1847–1943", *Economic History
  Review* 67(4), 2014, pp. 1089–1112. Read in the author's accepted manuscript, LSE Research Online,
  <https://researchonline.lse.ac.uk/id/eprint/88849/1/Gardner_The%20Rise%20and%20Fall%20of%20Sterling_Accepted.pdf>
  (48 pages; page numbers below are the manuscript's printed ones, not the journal's). Open access.
- **Wikipedia, "Liberian dollar"** (raw wikitext, fetched 2026-12-20). Cites Gardner 2014 and Cuhaj's
  *Standard Catalog of World Paper Money*.

### What it was

A dollar of 100 cents, at par with the US dollar in coin; the Treasury's paper fell below par from the
1860s. Sterling took over in practice from the 1870s and in law from 1907; US currency from 1935; the
catalogue's `LRD` from 1943.

- Gardner, ms. p. 4 (introduction): "From that year the Liberian Treasury began to issue one of Africa's
  first national currencies, the Liberian dollar. The Liberian dollar was initially issued at par with the
  American dollar, but repeated fiscal crises during the nineteenth century compelled the Treasury to
  supplement the original coins with a paper currency which quickly depreciated. From as early as the 1870s
  sterling was substituted, first by private actors and then the Liberian government, leading to a system
  which would today be called de facto 'dollarization'."
- Gardner, ms. p. 14, the only figures for the paper: "Data on exchange rates are fragmentary. In 1876, the
  Statesman's Yearbook reported revenue and expenditure in 'paper currency' at an exchange of $7 to the
  pound (while the U.S. dollar was worth just over $5 to the pound)." … "These efforts may have had some
  effect – the 1884 the Statesman's Yearbook estimates an exchange rate of $5 in Liberian paper money to
  the pound sterling. However, they were undermined by a further issue of paper money in 1893 to meet the
  costs of a renewed revolt by the Grebo, as a result of which, according to Brown, the value of the paper
  currency fell 75 per cent below par." (n. 57: Brown, *Economic History of Liberia*, p. 335.)
- Gardner, ms. p. 15, on 1906: "Wallis reported that while Liberian dollars and cents were the 'official
  coinage of the Republic' there was 'greater demand for pounds, shillings and pence, which is legal tender
  anywhere among the Americo-Liberian settlements'." (Wallis, *Report for the Year 1906*, p. 15.)
- Gardner, ms. p. 20, the dollar of account at gold par in 1913–16: "Assigned revenues decreased from
  $486,639 (£100,000) in 1913 to $185,715 (£39,000) in 1916." $486,639 / £100,000 = 4.866 per pound,
  the US gold par (4.8665) (**derived**).
- Gardner, ms. p. 20: "By the outbreak of World War I there were few uses for Liberian currency, which
  could not be used for the payment of customs tariffs or other assigned revenues."

Coins and notes (Wikipedia, "Liberian dollar", unchecked against Krause): "In 1847 and 1862, copper 1 and 2
cents coins were issued and were the only Liberian coins until 1896, when a full coinage consisting of 1, 2,
10, 25 and 50 cents coins were introduced. The last issues were made in 1906." "The Treasury Department
issued notes between 1857 and 1880 in denominations of 10 and 50 cents, 1, 2, 3, 5 and 10 dollars."

### Proposed entry

- **Code:** `X-LRL` (free). **Name:** Liberian dollar (1847–1907). Aliases: dollar, cent, Liberia, Monrovia.
- **Years:** 1847 (first issue, Gardner p. 4) to 1907 (sterling adopted; Wikipedia: "circulated alongside the
  US dollar until 1907, when Liberia adopted the British West African pound"; Gardner dates sterling's
  official adoption to the 1906 loan's customs collection in gold). Valued 1847–1906.
- **Hub:** `USD`, units of `X-LRL` per US dollar.
- **Sub-unit:** 100 cents (Wikipedia; Gardner p. 15 quoting Wallis, "Liberian dollars and cents").

| Years     | X-LRL per USD | Basis                                                                                       | Tier |
| --------- | ------------- | ------------------------------------------------------------------------------------------- | ---- |
| 1847–1862 | 1             | "initially issued at par with the American dollar" (Gardner p. 4)                           | C    |
| 1876      | 1.44          | "$7 to the pound" in paper, SYB 1876 via Gardner p. 14; 7 / 4.8665 = 1.438 (**derived**)    | C    |
| 1884      | 1.03          | "$5 in Liberian paper money to the pound sterling", SYB 1884 via Gardner; 5 / 4.8665 = 1.027 (**derived**) | C |
| 1893–1906 | 4             | paper "fell 75 per cent below par" (Brown p. 335 via Gardner); 1 / (1 − 0.75) = 4 (**derived**) | D |

The figures are for the paper. Coin and the dollar of account kept par with the US dollar, which is why
Gardner can write revenue in 1913 at $4.866 to the pound. The app can carry only one rate a year: the
paper's is the one a Liberian price of the period most likely meant, but this is a judgement for the
user. 1863–1875 and 1885–1892 have no figure: leave them without a rate, or interpolate (not recommended).

### Cross-checks

- The 1876 and 1884 figures are the Statesman's Year-Book's, at second hand. I did not read the Year-Book.
  **To do:** read SYB 1876 and 1884 (Liberia section) on HathiTrust or archive.org and quote them directly.
- "75 per cent below par" is Brown (1941), at second hand. Not read.
- Feingold (LSE Economic History Working Paper 323, p. 7) agrees in general: Liberia's dollar "depreciated as
  the Liberian government turned to the printing press during frequent periods of fiscal crisis (Gardner
  2014)". Not an independent source.

### Links

- `X-LRL` → `GBP`, 1907, informational (sterling took over; no conversion).
- `X-LRL` and `LRD` (1943): no link of conversion; `LRD` was a new start at par with USD, 36 years later.

### History quotes (for its page)

1. Gardner p. 4, as above ("The Liberian dollar was initially issued at par with the American dollar…").
2. Wikipedia, "Liberian dollar": "The first Liberian dollar was issued in 1847. It was initially pegged to the US
   dollar at par. Several fiscal crises during the nineteenth century compelled Liberia to supplement the coins
   with a paper currency which lost value against the US dollar."
3. Gardner p. 8: the coins "were minted in England with financial assistance from British philanthropists."

### Picture

Wikimedia Commons, both named in the Wikipedia article; **not looked at**, licence not checked:
`File:LIB-10A-Republic of Liberia-25 cents (1880).jpg` (a 25-cent note of 1880) and
`File:1862_Liberian_One_Dollar.jpg`. Check licence and that each is a period piece.

### Recommendation

**Add later, or add with a D tier.** The dollar's existence and its par start are well sourced; the paper's
value rests on three figures, two from the Statesman's Year-Book at second hand. Reading the Year-Books
(1868–1906, which give "paper currency" rates in several years, Gardner implies) would make it a C series.

## 3. The Transvaal (South African Republic) and Orange Free State pound

### Sources read

- **Becklake.** J. T. Becklake, "Notes on the coinage of the South African Republic", *Numismatic Chronicle*
  (year not on the pages read; after 1927, since it mentions that year), pp. 185ff. PDF on the West Cape
  Numismatic Society's site:
  <https://wcnumsoc.com/_files/ugd/3e597b_d3c6fc58a74e4d5499aeb4d00d11a220.pdf>.
- **Barker 1906.** J. R. Barker, "A review of some of the currency and financial episodes in the history of
  South Africa", reprinted from the *Journal of the Institute of Bankers in South Africa*, November 1906.
  PDF: <https://wcnumsoc.com/_files/ugd/3e597b_ca009c87bedb4bd78d09591c3fcb60fe.pdf>. Page numbers are the
  reprint's printed ones.
- **Bergman.** W. Bergman, *A history of the regular banknote issues of South Africa* (n.d.). PDF:
  <https://www.wcnumsoc.com/_files/ugd/3e597b_a6123ba0eea6495d80c2bec5ee01b392.pdf>.
- **Feingold.** Ellen Feingold, "A tale of paper and gold: the material history of money in South Africa",
  LSE Economic History Working Paper 323: <https://www.lse.ac.uk/asset-library/information/wp-323.pdf>.

### The gold pound, 1874–1902: sterling at par

The Republic's gold coins were struck to the sovereign's standard, and sterling coin circulated with them.

- Becklake p. 185: "The Mint Law for the South African Republic (No. 14 of 1891) states that the gold coins of
  one pound sterling and half of one pound sterling shall weigh respectively 7.98805 grm. and 3.99402 grm. It
  is further stated that these coins shall contain 7·3244 grm. and 3.6622 grm. of pure gold respectively".
- Becklake p. 186: "Thousands of worn Kruger pounds have been melted down and assayed in the present Pretoria
  Mint, and their average difference in fine gold-content, compared with the British sovereign, is so small
  that in practice their gold values are identical."
- Barker p. 20, on 1874: Burgers "caused 215.03 ounces of Transvaal gold, obtained at Pilgrim's Rest, District
  of Lydenburg, to be minted into 837 coins, each equal in value to a British sovereign. These coins … were
  officially known as "Staats Ponden" (otherwise "Burgers' sovereigns"), and were declared legal tender by
  Volksraad Resolution of 23rd September, 1874."
- Barker p. 26: "Kruger Sovereign of 1892 … The issue consisted of the sovereign, half-sovereign, crown,
  shilling, and penny."

**Derived** check: the sovereign holds 7.32238 g of fine gold (123.27447 grains at 11/12); the Kruger pound's
legal 7.3244 g is 0.03% more, which Becklake values at 0.06 pence.

So the pond of 1874–1902 is the pound sterling under another stamp, as the Orange Free State's pound was
(the Free State "never minted its own coins", Feingold p. 7). The catalogue's `X-GBP-ZA` (aliases include
Transvaal) already covers it. **Recommendation: do not add** a separate gold pond or Free State pound; at most
add aliases ("pond", "Kruger pond", "Orange Free State", "Zuid-Afrikaansche Republiek") to `X-GBP-ZA`.

### The paper pound of the 1860s ("blue-backs"): a candidate

Both republics issued inconvertible notes in pounds in 1865–1871 that fell well below sterling.

- Barker pp. 15–16, the Transvaal issues: "By Volksraad Resolution of 9th of June of that year [1865],
  Government Notes to the value of Rds. 140,000 (or £10,500) were issued." Then "£12,000 in terms of Volksraad
  Resolution of April 5, 1866, in £1, 5s., and 2s. 6d. notes", "£20,000 … 25 May, 1867", "£45,000 … 17 March,
  1868", "£73,826 5s. 4d. in terms of Volksraad Resolution of 21st June, 1870. New notes made in England."
  (Rds. 140,000 = £10,500 gives 1.5 shillings a rixdollar, **derived**: 10,500 × 20 / 140,000.)
- Barker p. 17: "the officials of the Government suffered the most, as they had to receive their salaries in
  depreciated 'Blue-backs, which could only be disposed of at a discount of from 50 to 75 per cent."
- Barker pp. 18–19: a loan of £63,000 from the Cape Commercial Bank (Volksraad 1872–73) "for the redemption of
  the inconvertible "Blue-backs."" … "Volksraad Resolution of 13th November, 1874, decreed that Government
  Notes and Good-fors would cease to be a debt of the country and would not be payable after 1st February,
  1875."
- Barker p. 21, the Free State: "The "Blue-backs" ultimately depreciated from 50 to 75 per cent., inflicting
  great loss upon the trade of the country."
- Bergman p. 7, the Free State: "Owing to the sudden appearance of a considerable number of Government
  banknotes, their value dropped sharply. The Government however acted level-headedly in this regard and
  refused to increase the issue to counter-balance the loss. This, and the finding of diamonds resulted in
  the value of the banknotes soon rising to par again." Feingold p. 7 agrees: the notes "quickly depreciated.
  While they later regained their value".

The two accounts of the Free State disagree: Barker says it "ultimately depreciated" 50–75%; Bergman and
Feingold say it returned to par. Barker writes as a polemic against inconvertible paper.

What Barker does not give: the rate at which the Transvaal notes were redeemed in 1873 (at par or at a
discount), or dates for the 50–75% discount. Without these there is one range (2 to 4 paper pounds to the
sterling pound, **derived**: 1/(1−0.5) and 1/(1−0.75)), undated within 1866–1872.

**Recommendation: add later.** A Transvaal paper pound (`X-ZAT`, free; 1866–1874; hub `GBP`) would be a D
series of one point at present. Leads not read: Arndt, *Banking and currency development in South Africa
(1652–1927)* (1928), which Feingold cites for the Free State; Engelbrecht (1987). These may date the
discount and give the redemption rate.

### Picture

Not looked for on Commons in this pass. Leads: a Burgers pond of 1874 or a Kruger pond of 1892 (search
Commons for "Burgerspond" and "Kruger pond 1892"), and a Transvaal "blue-back" note of 1867–1870.

## 1. The Moroccan mithqal (of account) before 1882

### Sources read

- **Jackson 1809.** James Grey Jackson, *An account of the empire of Marocco, and the district of Suse* (London,
  1809). archive.org `accountofempireo00jack`, text layer. Public domain.
- **Meakin 1901.** Budgett Meakin, *The land of the Moors* (London, 1901). archive.org
  `landofmoorscompr00meakuoft`, text layer. Public domain.
- **Meakin 1902.** Budgett Meakin, *The Moors* (London, 1902), pp. 183–184 ("Currency"). archive.org
  `moorscomprehensi00meakuoft`.
- **Mathews 1879.** US consul Felix A. Mathews, Tangier, 9 July 1879, answers to the Treasury's interrogatories,
  *Papers relating to the foreign relations of the United States, 1879*, Document 401, pp. 842–843:
  <https://history.state.gov/historicaldocuments/frus1879/d401>. US government work, public domain.
- **SYB 1913.** *The Statesman's Year-Book 1913*, p. 1182 (djvu page), Morocco, "Money, Weights, and Measures".
  Wikisource transcription and the page image on Commons (`File:Statesman's_Year-Book_1913.djvu`, page 1182),
  looked at.
- **Bank Al-Maghrib museum**, "The Cherifian Empires":
  <https://www.bkam.ma/museum/The-history-of-currency/The-cherifian-empires> (history only).

### What it was

A money of account: the mithqal of 10 ounces (ūqiya, okia), the ounce of 4 blanquils (mūzūna), the blanquil of
6 floos (copper). By the 19th century there was little Moroccan silver; Spanish dollars and French 5-franc pieces
passed at rates in ounces that floated with the supply of copper floos, which is how the mithqal "depreciated".

- SYB 1913 p. 1182 (seen on the page image): "The Blankeel or Muzoona = 6 Floos … The Ounce or Okia = 4 Blankeels
  … The Mitkal = 10 Ounces".
- Jackson 1809, p. 162 (footnote): "Forty muzuna make one mitkal." (Agrees: 10 × 4 = 40.)
- Bank Al-Maghrib: "Under the reign of Moulay Ismail (1672-1727), gold, which had no longer been used in coinage
  since the last Saadians, reappeared thanks to the issuing of a new dinar, the Bunduqi. The standard dirham was
  introduced as well as its tenfold equivalent, the Mithqal."

### Values

Expressed as mithqals per unit of the hub. Before 1822 the hub is `X-XSD` (Spanish dollar, catalogue to 1821);
from then `X-FRR` (the 5-franc piece is the coin Mathews quotes).

| Date      | Mithqal per hub unit | Hub     | Source and quote                                                                                                                         | Tier |
| --------- | -------------------- | ------- | ---------------------------------------------------------------------------------------------------------------------------------------- | ---- |
| c. 1800–1808 | 1.25              | `X-XSD` | Jackson 1809, p. 247 (footnote): "The mitkal, called by Europeans ducat, is worth eighth-tenths [sic] of a Mexico dollar, or 3s. 8d. sterling." 1 / 0.8 = 1.25 (**derived**). The text layer reads "Ss. 8d."; 0.8 × 4s. 6d. = 3s. 7.2d. supports 3s. | C |
| c. 1817   | 1.25                 | `X-XSD` | Meakin 1901, p. 193 (Saffi): "At that period the dollar was worth only 12½ okiat, and the peseta passed for 2½." 12.5 / 10 = 1.25 (**derived**). | C |
| 1879-01   | 1.0                  | `X-FRR` | Mathews 1879, p. 843: "In January last the Spanish dollar circulated for 51 copper ounces of 4 blankils, and the 5-franc piece for 50." 50 / 10 / 5 = 1.0 (**derived**). | B |
| 1879-07   | 1.1                  | `X-FRR` | Mathews 1879: "During last month the accumulation of floos increased the exchange of the silver dollar to 60 ounces, and brought the Spanish and French dollar to an equal value. The exchange of these coins now are 55 ounces." 55 / 50 = 1.1 (**derived**). | B |

Not used:

- Mathews 1879, the customs rate: "The custom-house rates of exchange are as follows, namely: 34½ ounces (silver)
  to the Spanish dollar: 32½ ounces (silver) to the 5-franc piece." These are "silver ounces", a different unit
  from the market's copper ounces; the SYB 1913 says "the market values are sometimes only one-third of those
  adopted by the Government for custom-house purposes".
- Jackson 1809, p. 46: wool's price "(wahud drahim) one ounce, or five-pence English". With 10 ounces to the
  mithqal that makes the mithqal 4s. 2d., against 3s. 8d. on p. 247: the two agree within 15%.
- SYB 1913: "The Mitkal = 10 Ounces … Approximate English value … = 3·84 … at par". The page does not name the
  unit (pence, most likely); I have not used it.

### Cross-checks

Jackson (c. 1800) and Meakin (c. 1817, at second hand from a Saffi tradition) agree on 1.25 mithqal to the dollar.
The 1879 figure is a consul's report at first hand. Between 1817 and 1879 the mithqal fell to about a fifth of its
value in silver (1.25 mithqal to a dollar of about 5.4 francs is 0.23 per franc, against 1.0–1.1 in 1879;
**derived**, and the dollar's franc value is my assumption, not from a source read here).

### Failed searches and inaccessible sources

- Schroeter, *Merchants of Essaouira* (1988), with the series of the mithqal against the dollar for 1844–1886:
  not available openly; not read.
- Miège, *Le Maroc et l'Europe* (1961–63): not available openly; not read.
- OpenEdition (IREMAM, "Crises de subsistances … Le cas du Maroc au xixe siècle"): the site served an Anubis bot
  check; stopped there.
- HathiTrust full-text search: Cloudflare challenge; stopped there.
- digitum.um.es PDF on Spanish money in North Africa: 403.

### Proposed entry

- **Code:** `X-MAM` (free). **Name:** Moroccan mithqal. Aliases: mithqal, mitkal, metical, ducat, ounce, okia,
  ūqiya, blanquil, mūzūna, floos, Morocco.
- **Years:** 1672 (Moulay Ismail's mithqal, Bank Al-Maghrib) to 1881; valued c. 1800 to 1879.
- **Sub-units:** 10 ounces, 40 blanquils, 240 floos (SYB 1913; Jackson 1809).
- **Successor:** `X-MAR`, 1882. No sourced ratio between the mithqal of account and the hassani rial. The 1879
  report's "silver ounce" of the customs, "equal in value to the twentieth and tenth part of a French 5-franc piece
  or Spanish dollar", is ambiguous. Leave the link informational.

### History quotes

1. Bank Al-Maghrib (above): "The standard dirham was introduced as well as its tenfold equivalent, the Mithqal."
2. Mathews 1879: "The value of the French and Spanish silver is not fixed, but subject to variations according to
   the amount of copper floos in market."
3. Meakin 1902, p. 183: "Commerce in Morocco, as is so often the case in the East, is also sadly hampered by the
   lack of a satisfactory currency, though things are now much better than they were."

### Picture

Not checked (the Commons API rate-limited me). Lead: a silver mithqal of Sidi Muhammad III (1757–1790), several
of which are sold as "1 mithqal 1773/1781"; search Commons "Mohammed III mithqal".

### Recommendation

**Add later.** Two points agree for c. 1800–1817 and one good point for 1879; the 60 years between are empty. One
reading of Schroeter's table would make it a C series for the 19th century. If the user wants it now, the four
rows above are enough for a D/C entry; see [africa-mithqal.csv](../data/africa-mithqal.csv).

## 4. The West African manilla

### Sources read

- **Einzig 1949.** Paul Einzig, *Primitive money* (London, 1949), pp. 150–157; read in the Digital Library of
  India copy on archive.org (`in.ernet.dli.2015.190322`). In copyright: quotations here are short, for research.
- **Wikipedia, "Manilla (money)"** (fetched 2026-12-20), which cites Einzig and Coin News (Rees 2000).
- **Hansard**, HC Deb 27 April 1949 vol 464 cc13–14W:
  <https://api.parliament.uk/historic-hansard/written-answers/1949/apr/27/nigeria-manilla-withdrawal>.

### Values found

| Date      | Value                                         | Source                                                                                                  |
| --------- | --------------------------------------------- | ------------------------------------------------------------------------------------------------------- |
| 1505      | a slave 8–10 manillas; a manilla "a big elephant tooth" (Calabar) | Einzig pp. 150–151: "Reference is made to their use as a medium of exchange in 1505 at Calabar. One copper manilla was worth a big elephant tooth, and a slave cost between eight and ten manillas." |
| 1522      | a female slave 50 manillas (Benin); the king of Portugal set a limit of 40 | Wikipedia (no page cited for this sentence)                                                             |
| c. 1902   | 20 manillas for 4 francs (Ivory Coast)        | Einzig p. 156–157 (page not pinned), from Clozel and Villamur 1902: "In various parts of the country manillas were used in packets of twenty for four francs." 0.2 franc a manilla (**derived**). |
| 1949-04-01 | bought in at 3d. (okpoho), 1d. (okombo), ½d. (abi) | Wikipedia: "Only Okpoho, Okombo and abi were officially recognised and they were 'bought in' at 3d., 1d. and a halfpenny respectively." Cited to Rees 2000 (not read); flagged "clarify" in the article. |

Hansard 1949 confirms the withdrawal and its reason, not the rates: "The manilla is being withdrawn because of
its inconvenience and fluctuation in value. £335,000 was allocated for this purpose by the Government last July."
Einzig p. 151: "The value of manillas is by no means stable. Its fluctuations are relatively narrow over short
periods, but its value is apt to undergo considerable changes over long periods." The Native Currency
Proclamation of 1902 "prohibited the import of manillas except with the High Commissioner's permit" (same page).

The manilla was many currencies: types of different weights, each valued differently by place (Hutchinson's
consular report of 1856, Einzig p. 151: the 'Finniman Fawfinna' "is only half the worth of the 'Antony'").

### Not read (the sources for a series)

- Naanen, "Economy within an economy: the manilla currency, exchange rate instability and social conditions in
  south-eastern Nigeria, 1900–48", *Journal of African History* 34 (1993): the manilla's exchange rate against
  sterling for 1900–1948. Paywalled.
- Ofonagoro, "From traditional to British currency in Southern Nigeria", *Journal of Economic History* 39 (1979).
  Paywalled.
- The Nigeria Gazette notice of the 1948 redemption (rates for each type): not found online.

### Recommendation

**Not now; add later only with Naanen.** What is open gives slave prices in the 16th century (not a money value)
and a buy-in rate in 1949 with no primary source. A manilla entry would need one type (the okpoho) valued in
pence by year from Naanen's table, hub `X-NGP`/`GBP`, years 1900–1949. Proposed code if it comes: `X-NGM` (free).
Picture candidates (from the Wikipedia article; not looked at, licence not checked):
`File:COLLECTIE TROPENMUSEUM Geld in de vorm van een koperen band TMnr 3369-1a.jpg` (Tropenmuseum collection,
usually CC BY-SA) and `File:Manillen Konvolut aus verschiedenen Epochen in Westafrika.jpg`.

## 5. The Kongo's nzimbu

### Sources read

- **Angelo and Carli.** Michael Angelo of Gattina and Denis de Carli of Piacenza, "A curious and exact account
  of a voyage to Congo in the years 1666 and 1667", in Pinkerton, *A general collection of … voyages and
  travels*, vol. 16 (London, 1814), pp. 157–158. archive.org `generalcollectio16pink`, text layer (long s).
  Public domain. Einzig 1949, p. 167, quotes the same passage.
- **African History Extra** (Isaac Samuel), "A history of currencies and monetary systems in the southern half
  of Africa" (substack): a secondary summary citing Thornton and *Garcia de Orta, Série de geografia* vols 10–13,
  p. 29. Not a scholarly source; used only for leads.
- **Wikipedia, "Shell money"**, Africa section.

### Values found

| Date    | Value                                     | Source                                                                                     | nzimbu per real (**derived**) |
| ------- | ----------------------------------------- | ------------------------------------------------------------------------------------------ | ----------------------------- |
| 1540    | 150 kofu of nzimbu for 5,000 cruzados     | African History Extra, citing Thornton, *Afonso I … correspondence*, p. 110 n. 48 (not read) | 150 × 20,000 / (5,000 × 400) = 1.5, if a kofu is 20,000 shells |
| 1575    | "1 funda was worth 100 réis, 1 lufuku corresponded to around 1000 réis, and 1 kofu to 2000 réis" | African History Extra, citing *Garcia de Orta* (not read) | funda of 1,000: 10 |
| 1666–67 | 2,000 zimbi to a maccute of 10 réis (Luanda) | Angelo and Carli pp. 157–158: "The Maccutes are pieces of cloth made of straw a yard long, ten of which are worth one hundred Reys." … "Besides these there are shells they call Zimbi which come from Congo, for which all things are to be bought as if they were money; two thousand of them are worth a Maccute." | 2,000 / 10 = 200 |

The 1666–67 figure is first-hand and checked in the original. The 1540 and 1575 figures are at third hand, and
the blog's own sizes of the kofu (20,000) and lufuku (10,000) come from a book on cowries (Zaslavsky), and
conflict with its 1575 rates (a lufuku 1,000 réis and a kofu 2,000 would make the kofu 20,000 only if the lufuku
is 10,000; they agree, but the 1540 credit then gives a rate 7 times the 1575 one). The fall from 10 to 200
shells a real between 1575 and 1667 fits the story of Portuguese imports of shells that historians tell, but I have
not read Heywood, Thornton or Hilton for figures.

### Proposed entry, if added

- **Code:** `X-AOZ` (free; Angola, where the shells were fished, and Kongo's heartland lies in today's Angola;
  issuers `AO`, `CD`, `CG`). **Name:** Nzimbu (Kongo shell money). Aliases: nzimbu, zimbo, zimbi, Olivella,
  Kongo, Congo, Luanda, funda, lufuku, kofu.
- **Hub:** `X-PTR`, nzimbu per real. Years 1491 (the first Portuguese visitors were given nzimbu, per Thornton
  via the blog) to the 18th century.

### History quotes

1. Angelo and Carli, p. 158: "The people of Congo value these shells, though they are of no use to them, but only
   to trade with other Africans who adore the sea, and call these shells which their country does not afford,
   God's children; for which reason they look upon them as a treasure".
2. Wikipedia, "Shell money": "The shells of Olivella nana, the sparkling dwarf olive sea snail were harvested on
   Luanda Island for use as currency in the Kingdom of Kongo. … In the Kongo they were called nzimbu or zimbo."

### Recommendation

**Add later.** One first-hand figure (1667) and two unverified earlier ones. Reading Hilton, *The Kingdom of
Kongo* (1985), and Heywood and Thornton, *Central Africans, Atlantic Creoles* (2007), for the 16th–17th-century
rates would make a C/D series of perhaps five points. Picture: not looked for.

## 6. Ethiopia's salt bars (amole)

### Sources read

- **Einzig 1949**, pp. 123–125, "Salt money of Ethiopia", a survey of travellers' rates.
- **Harris 1844.** W. Cornwallis Harris, *The highlands of Ethiopia*, 2nd ed. (London, 1844). Project Gutenberg
  #35369 (no page numbers; archive.org `thehighlandsofet35369gut`). Public domain. Harris was in Shoa in 1841–42.

### Values found

Bars per Maria Theresa thaler (`X-ATT`):

| Date (of the observation) | Bars per thaler | Place              | Source                                                                                                               |
| ------------------------- | --------------- | ------------------ | -------------------------------------------------------------------------------------------------------------------- |
| 1841–42                   | 25              | Wollo frontier (bought there; dearer in Shoa) | Harris 1844: the amoles, "being bought on the frontier at the rate of twenty-five for a German crown, are retailed in Alio Amba at a profitable exchange." |
| before 1901               | 48              | Adwa               | Einzig p. 124, from Sievers and Hahn, *Afrika* (1901), p. 133: "in Adowa forty-eight bars were equal to one dollar" |
| before 1925               | 8               | Simien             | Einzig p. 124, from Maydon, *Simen* (1925), pp. 236–7                                                                 |
| before 1927               | 5–6             | (Rey)              | Einzig p. 124, from Rey, *In the country of the Blue Nile* (1927)                                                     |
| before 1928               | 10–40           | (Budge)            | Einzig p. 124, from Budge, *A history of Ethiopia* (1928), vol. 1, p. 136                                             |
| before 1936               | 3–5             | Lake Tana          | Einzig p. 124, from Cheeseman, *Lake Tana and the Blue Nile* (1936), p. 184                                           |

Einzig's own verdict, p. 124–125: "More recent authors quote widely different parities. … There may have been
discrepancies in the size of the bars as there is no standard size for the whole country even at any given
moment, and the size in use is liable to change over a period of time. Above all, the value of salt differs widely
even at a given moment, according to the distance from the salt-producing district."

Harris also gives sterling: a slave "sold … for thirty amoles (about six shillings and three-pence sterling)" and
"one hundred amoles, being one pound sterling" (Galla markets south of Shoa): 2.4–2.5 pence a bar
(**derived**: 75d / 30; 240d / 100).

### Failed searches and inaccessible sources

- Pankhurst, *Economic history of Ethiopia 1800–1935* (1968) and his articles on salt-bar currency: not available
  openly; not read.
- The German Archaeological Institute's open publication on amole (publications.dainst.org): bot check; stopped.

### Recommendation

**Not as a currency with one value a year.** The rates differ tenfold at one time between places, as Einzig says;
any single series would mislead. If the user wants it, a D or E entry with the Shoa rate of 1841–42 (25 a thaler,
Harris) and a note on the spread is the most that is defensible. Proposed code: `X-ETS` (free). Hub `X-ATT`.
History quote: Einzig p. 123: "It was first introduced into Ethiopia by the Amole tribe and a bar of salt serving as
currency is known as amole to this day." and Harris's market cry, "amole alliche bir," "salt to sell for silver."
Picture: not checked; Bank of Canada Museum has an "Ethiopia 1 amoli" (artefact 1981.0050.00001.000), not on
Commons as far as I know (not searched; Commons rate-limited me).

## Pictures: what was not done

The Commons API answered "You are making too many requests" after a few searches, so no file's licence or
period was checked in this pass. Every picture named above is **unchecked**.

## Summary

| Currency                         | Code    | Recommendation         | Key figure                                                                 |
| -------------------------------- | ------- | ---------------------- | -------------------------------------------------------------------------- |
| Moroccan mithqal                 | `X-MAM` | add later (or D/C now) | 1.25 per Spanish dollar c. 1800–1817 (Jackson; Meakin); 1.0–1.1 per franc in 1879 (Mathews) |
| Liberian dollar 1847–1907        | `X-LRL` | add later, or now at D | par with USD 1847; paper $7/£ 1876, $5/£ 1884 (SYB via Gardner); 75% below par after 1893 (Brown via Gardner) |
| Transvaal / Free State gold pound | —      | do not add             | Kruger pound 7.3244 g fine gold, "in practice their gold values are identical" to the sovereign (Becklake) |
| Transvaal paper pound 1866–1874  | `X-ZAT` | add later              | "a discount of from 50 to 75 per cent" (Barker 1906)                       |
| Manilla                          | `X-NGM` | not now                | bought in 1949 at 3d./1d./½d. by type (Wikipedia, unsourced primary)       |
| Nzimbu                           | `X-AOZ` | add later              | 2,000 shells = 10 réis at Luanda, 1666–67 (Angelo and Carli)               |
| Salt bars (amole)                | `X-ETS` | not (or E with note)   | 25 a thaler on the Wollo frontier, 1841–42 (Harris); 3 to 48 elsewhere     |

Series files: [africa-mithqal.csv](../data/africa-mithqal.csv),
[africa-liberian-dollar.csv](../data/africa-liberian-dollar.csv), [africa-nzimbu.csv](../data/africa-nzimbu.csv),
[africa-amole.csv](../data/africa-amole.csv).
