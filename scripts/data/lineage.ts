/**
 * Currency lineage: redenominations, replacements and fixed conversions (docs/spec.md §4.2, §6.1).
 *
 * Every link cites where its ratio and date come from, and its tier reflects that citation
 * (docs/spec.md §6.3, "Lineage is cited per link"):
 *   A: ratio stated in the governing instrument or an official notice (EU regulation, ECB,
 *      central bank, ISO 4217 amendment). A central bank's own later account counts, and so does
 *      an IMF report of the time, where it gives both the day and the ratio (R-006).
 *   B: ratio stated in a reputable secondary reference (Wikipedia, checked against the article
 *      text on 2026-11-29).
 *   C: several ratios applied at the time (the one used is noted), or the reference is
 *      ambiguous / marked "citation needed".
 *   D: ratio not found in any source checked.
 *
 * `ratio` is units of `from` per 1 unit of `to` (e.g. DEM→EUR = 1.95583). `date` is the
 * changeover day where the source gives one, otherwise just the year.
 * Verification notes: docs/research/m0-data-sources.md §"Lineage and redenominations".
 */
import type { Currency, LineageLink, Reference, Source } from '../../src/lib/domain/types.js';
import {
	ARMENIA_1922,
	CAUCASUS_1923,
	B_YEN_END,
	B_YEN_SOLE,
	BUDJU_WITHDRAWN,
	CGU_TWENTY,
	cigManchuria,
	COLONIAL_LIVRE,
	DONG_PAR,
	DONG_TEN,
	gelora,
	IRIAN_1971,
	RIAU_PAR,
	TUVA_END,
	YEMEN_RIYAL_SILVER
} from './sources/collector-currencies.js';
import {
	armas2001,
	dargent2021,
	schoenrich1918,
	book,
	BOOKS,
	doc,
	DOCS,
	lemkin,
	LEMKIN_1944,
	wiki,
	type BookId,
	type Citation,
	gouge1852,
	mccullough1983,
	wolbers1861,
	simons1868,
	read
} from './cite.js';
import { SYMES_PAR } from './sources/biafra.js';
import { NORTH_OLD } from './sources/civil-war-roubles.js';
import { CHITA_LAW, FER_EXCHANGE, FER_SOVIET } from './sources/far-east-roubles.js';
import { OLDER, OLDER_CURRENCIES } from './older-currencies.js';
import { held } from './sources/held.js';
import { GAP_LINKS, type GapLink } from './sources/lineage-gaps.js';
import { PRB_CHRONOLOGY_1994, PRB_CHRONOLOGY_2001 } from './sources/transnistria.js';
import { SOMALILAND_INTRODUCED } from './sources/somaliland.js';

/** The quotes behind the older money's links (in their notes), for the citation check. */
export const ANCIENT_LINK_QUOTES: [article: string, quote: string][] = [
	// R-130
	[
		'Conventionsthaler',
		'as the successor to the Reichsthaler on 7 November 1750 in the Austrian crown lands'
	],
	['Vijayanagara coinage', 'even after they ceased to exist'],
	[
		'Jiaochao',
		'It was the first paper currency to be used as the predominant circulating medium in the history of China.'
	],
	[
		'Mughal currency',
		'The company would continue to issue coins in the name of the Mughal emperors until 1835.'
	],
	[
		'Pound Scots',
		'With the Acts of Union 1707, the pound Scots was replaced by sterling coin at the rate of 12:1 (£1 Scots = twenty pence sterling)'
	],
	[
		'Irish pound',
		'This effectively pegged the Irish pound to the English at a ratio of 13:12 in both gold and silver'
	],
	['Irish pound', 'in 1826 the Irish pound was merged with the pound sterling.'],
	[
		'Seychellois rupee',
		'In 1914, the government produced emergency issues of notes for 50c, R1, R5 and R10.'
	],
	[
		'History of Chinese currency',
		'The FRB yuan was replaced by Kuomintang fabi in 1945 at 5 FRB yuan = 1 fabi.'
	],
	[
		'History of Chinese currency',
		"In 1945, the collaborationist regime's currency was also replaced by the Nationalist fabi at 200 CRB yuan = 1 fabi."
	],
	[
		'Penny (English coin)',
		'Pennies of the same nominal value, 1⁄240 of a pound sterling, were in circulation continuously until the creation of the Kingdom of Great Britain in 1707.'
	],
	[
		'Spanish dollar',
		'Following independence in 1821, Mexican coinage of silver reales and gold escudos followed that of Spanish lines'
	],
	['Spanish dollar', 'it remained legal tender in the United States until the Coinage Act of 1857'],
	['Coinage Act of 1792', 'the value of a Spanish milled dollar as the same is now current'],
	[
		'Japanese mon (currency)',
		'Official exchange for coins from 1871.6.27: 4 copper mon = 2 rin, 1 bronze mon = 1 rin (1 rin = 1/10 of a sen).'
	],
	['Japanese mon (currency)', '4000 mon = 16 shu = 4 bu = 1 ryō'],
	[
		'Ryō (Japanese coin)',
		'On June 27, 1871, with the introduction of currency reforms after the Meiji Restoration, the ryō was abolished, and replaced one-for-one with the Yen.'
	],
	['Solidus (coin)', 'the solidus was worth 275,000 increasingly debased denarii'],
	['Akçe', 'One-Hundred and twenty akçes equalled one kuruş.'],
	['Akçe', 'Later after 1687 the kuruş became the main unit of account, replacing the akçe.'],
	['Hyperpyron', 'introduced a new gold coin, the hyperpyron'],
	['Venetian lira', 'Gold Zecchino (or sequin, ducat; also in multiples): 22 lire'],
	['Venetian lira', 'with the latter valued at 0.5116 Italian lira'],
	['Florin', 'A variant of the florin was the Rhenish gulden'],
	['Tuscan fiorino', 'The fiorino replaced the Tuscan lira at a rate of 1+2⁄3 lire = 1 fiorino.'],
	['Tuscan fiorino', 'with 1 fiorino = 1.4 Italian lire'],
	[
		'Venetian lira',
		'Issued in 1284 in imitation of the Florentine florin and containing around 3.5 g fine gold'
	],
	[
		'Ancient drachma',
		"a silver drachma (or denarius), which constituted a day's wage for a manual laborer"
	],
	[
		'Penny (English coin)',
		'These coins were similar in size and weight to the continental deniers of the period'
	],
	[
		'South African pound',
		'The pound sterling became the standard currency of the Cape of Good Hope colony in 1825'
	],
	[
		'South African pound',
		'In 1825, an imperial order-in-council made sterling coinage legal tender in all the British colonies.'
	],
	[
		'New Zealand pound',
		'New Zealand used the pound sterling since the Treaty of Waitangi in 1840.'
	],
	['Bahamian pound', 'It was equivalent to the pound sterling'],
	[
		'Fijian pound',
		'From its earliest days as a British colony, sterling coinage circulated in Fiji'
	],
	[
		'Falkland Islands pound',
		'The Falkland Islands pound has always been pegged to sterling (GBP) at par'
	],
	[
		'British West African pound',
		'It was equal to one pound sterling and was similarly subdivided into 20 shillings, each of 12 pence.'
	],
	['Cypriot pound', 'It had the same value as the pound sterling'],
	['Maltese lira', 'Although the Maltese pound was initially equal to its sterling counterpart'],
	[
		'Western Samoan pound',
		'the pound sterling replaced the German mark as the currency of the territory.'
	],
	['Saint Helena pound', 'It is fixed at parity with sterling'],
	[
		'Tongan pound',
		'This was supplemented from 1921 by sterling banknotes issued by the Tongan government which became the Tongan Pound.'
	],
	[
		'Southern Rhodesian pound',
		'From 1896, private banks issued notes denominated in £sd equal to sterling.'
	],
	['Cape Verdean real', 'It was equal to the Portuguese real.'],
	['Portuguese Guinean real', 'It was equal to the Portuguese real.'],
	['Algerian franc', 'It was equivalent to the French franc'],
	[
		'Monégasque franc',
		'Like the French franc, the Monégasque franc was revalued in 1960 at a rate of 100 old francs = 1 new franc.'
	],
	[
		'Spanish peseta',
		'The Andorran peseta (ADP) (pesseta in Catalan) was pegged at 1:1 to the Spanish peseta.'
	],
	[
		'Luxembourg franc',
		'The Luxembourg franc was reestablished in 1944, once more tied to the Belgian franc at par.'
	],
	[
		'Gulf rupee',
		'in 1959 the Indian government created the Gulf rupee, initially at par with the Indian rupee.'
	],
	[
		'Maldivian rufiyaa',
		'This was supplemented in 1947 by issues of banknotes denominated in rufiyaa, equal in value to the rupee.'
	],
	[
		'Ethiopian birr',
		'The birr was reintroduced on 23 July 1945 at a rate of 1 birr per 2 shillings.'
	],
	[
		'Palestine pound',
		'The Egyptian pound (at the fixed rate of £P1 = £E0.975) and the British gold sovereign remained legal tender until 1 March 1928.'
	],
	['Surinamese guilder', 'The Surinamese guilder was initially at par with the Dutch guilder.'],
	['Dominican peso', 'The peso oro was introduced in 1937 at par with the U.S.'],
	[
		'Solidus (coin)',
		'the Franks continued to strike imitative solidi, with the portrait and title of the emperor in Constantinople.'
	],
	['Gold dinar', 'Arabic copies of solidi'],
	[
		'Hungarian forint',
		'In Hungary, the florentinus (later forint), also a gold-based currency, was used from 1325 under Charles Robert'
	],
	['Gibraltar pound', 'In 1898, sterling coin was made sole legal tender'],
	[
		'Chilean peso (1817–1960)',
		'the Spanish currency system continued to be used, in which 8 reales were equal to 1 peso and 16 reales to 1 escudo.'
	],
	['Paraguayan peso', 'It replaced the real at a rate of 8 reales = 1 peso.'],
	[
		'Haitian gourde',
		'The first gourde was introduced in 1813 and replaced the livre at a rate of G 1 = 8 livres and 5 sous.'
	],
	[
		'Swiss franc',
		'It contained 6+2⁄3 grams of fine silver and was initially worth 1+1⁄2 livres tournois or 1.48 French francs.'
	],
	[
		'Swiss franc',
		'foreign coins like French francs and kronenthalers were more recognized as currency all over Switzerland'
	],
	[
		'Serbian dinar',
		'establishing exchange rates based on the groat (Serbian groš, French and English piastre, Turkish kuruş, قروش) as money of account'
	],
	[
		'Serbian dinar',
		'In 1941, the Yugoslav dinar was replaced, at par, by a second Serbian dinar for use in the German occupied Serbia.'
	],
	[
		'Bulgarian lev',
		"The lev was introduced as Bulgaria's currency in 1881 with a value equal to the French franc."
	],
	['Brazilian real (old)', 'Until 1747 the Brazilian real was the same as the Portuguese real'],
	[
		'Brazilian real (old)',
		'the value of the peça was raised by 10% in Brazil (but not in Portugal) to 7,040 réis'
	],
	['Mauritian dollar', 'The dollar unit in question was equivalent to the Spanish dollar'],
	[
		'Lithuanian auksinas',
		'paper German ostmark banknotes that circulated in Lithuania in the aftermath of World War I'
	],
	[
		'Cologne',
		'In 1815, at the Congress of Vienna, Cologne was made part of the Kingdom of Prussia'
	],
	[
		'Cologne',
		'Prior to World War II, the city had undergone occupations by the French (1794–1815)'
	],
	[
		'Ptolemaic coinage',
		'The Ptolemaic dynasty introduced standard coinage to Egypt, where pre-existing native dynasties made only very limited use of coins.'
	],
	[
		'Iran',
		'The Parthians gradually challenged Seleucid rule over Iran, eventually securing control through the 142 BC conquest of Babylonia.'
	],
	[
		'Coinage of India',
		'According to some scholars Punch marked coins were replaced at the fall of the Maurya Empire by cast, die-struck coins.'
	],
	[
		'Coinage of India',
		'The seated bull and horseman were almost invariable devices on the Rajput jital coin of copper or billon (silver/copper alloy).'
	],
	[
		'Mamluk Sultanate',
		'the Mongols under Hulagu Khan had sacked Baghdad, the intellectual and spiritual center of the Islamic world, in 1258'
	],
	[
		'Mamluk Sultanate',
		'Baybars also reestablished the Abbasid dynasty of caliphs in Cairo, though their role was ceremonial.'
	],
	['Denier (coin)', 'The appearance of the penny represents the end of gold coinage'],
	['Spanish escudo', 'The later silver escudo was worth one quarter of the earlier, gold escudo.'],
	[
		'Estonian mark',
		'It was initially equivalent to the German ostmark, which had been circulating alongside the Imperial rouble since the German occupation.'
	],
	[
		'Hong Kong dollar',
		'for the purpose of minting Hong Kong silver dollar and half dollar coins of the same value and similar likeness to their Spanish/Mexican counterparts'
	],
	[
		'Philippine peso',
		'The Spanish-Filipino peso remained in circulation and were legal tender in the islands until 1904, when the American authorities demonetized them in favor of the new US-Philippine peso.'
	],
	['Philippine peso', 'which should be of the value of 50 cents gold'],
	[
		'Irish pound',
		'In 1701, a proclamation stated one English shilling was equal to 1s. 1d. in Irish'
	],
	['Irish pound', 'Parity with sterling was established by King John around 1210'],
	['Canadian pound', 'which set the value of one Spanish dollar equal to five shillings'],
	[
		'Syrian pound',
		'the Egyptian pound was used in the territories under French and British mandates, including Lebanon, Transjordan and Palestine'
	],
	[
		'Syrian pound',
		'The pound (or livre in French) was introduced in 1919 and was set at a value of 20 francs.'
	],
	[
		'Latvian ruble',
		'On 27 March 1919 the exchange rates for the Latvian ruble were fixed at 1 ostmark, 2 papiermarks and 1.5 imperial rubles.'
	],
	[
		'Netherlands Antillean guilder',
		'In 1940, following the German occupation of the Netherlands, the link to the Dutch currency was broken'
	],
	['Italian Somaliland lira', 'was a special version of the Italian lira'],
	[
		'Italian Somaliland lira',
		'replaced the Italian Somaliland rupia at a rate of 8 lire = 1 rupia'
	],
	[
		'German East African rupie',
		'issued rupies which were equivalent to the Indian and Zanzibar rupee'
	],
	[
		'Italian Somaliland rupia',
		'The rupia replaced several currencies, including the Maria Theresa thaler and the Indian rupee, to which it was equal.'
	],
	[
		'Somali somalo',
		'The somalo replaced the East African shilling at par and remained equal to it.'
	],
	[
		'Somali somalo',
		'It replaced the small amount of Italian lire in circulation at 1 Somalo = L. 87.49.'
	],
	['Norwegian speciedaler', 'renamed as the speciedaler in 1816'],
	[
		'Norwegian speciedaler',
		'and the lower-valued Rigsdaler courant worth 4⁄5th of specie or 96 skillings'
	],
	[
		'Costa Rican peso',
		'It was initially subdivided into 8 reales and circulated alongside the earlier currency, the real'
	],
	['North Korean won', 'North Korea continued using the Korean yen for two years'],
	['Korean yen', 'was replaced by the South Korean won and the North Korean won at par'],
	['Malagasy franc', 'was pegged at par to the French franc'],
	[
		'Malagasy franc',
		'The Madagascar-Comores CFA franc (XMCF) replaced the franc of Madagascar on 26 December 1945'
	],
	['Malagasy franc', 'The CFA franc was worth 1.7 French francs until 1948'],
	['CFP franc', 'The CFP franc was created in December 1945, together with the CFA franc'],
	[
		'Daric',
		"Their use ended with Alexander the Great's invasion in 330 BC, after which they were mostly melted down and recoined as coins of Alexander."
	],
	[
		'Carthaginian currency',
		'After the Punic Wars, Carthaginian coinage was replaced by Roman currency.'
	],
	[
		'Ptolemaic coinage',
		'After Egypt was annexed into the Roman Empire and the Ptolemaic dynasty ceased to exist, its currency still remained in circulation.'
	],
	[
		'Roman currency',
		'Although the value of these tetradrachms can be reckoned as being equivalent to that of the denarius'
	],
	[
		'Parthian coinage',
		'Design-wise, Parthian coinage was based on Seleucid and Achaemenid satrapal coinage.'
	],
	['Parthian coinage', 'was only minted in Seleucia, first conquered by the Parthians in 141 BC'],
	[
		'Sasanian coinage',
		'Following the Arab conquest of Iran, the Umayyad Caliphate copied Sasanian coinage'
	],
	[
		'Coinage of India',
		'The extensive coinage of the Kushan Empire (1st–3rd centuries CE) continued to influence the coinage of the Guptas (320 to 550 CE)'
	],
	[
		'Aksumite currency',
		'until it began its decline in the first half of the 7th century where they started using Dinar'
	],
	['Stavraton', 'was a type of silver coin used during the last century of the Byzantine Empire'],
	['Mamluk Sultanate', 'was conquered by the Ottoman Empire in 1517'],
	['Rupee', 'issued a coin of silver, weighing 178 grains, which was also termed the Rupiya'],
	[
		'Shell money',
		'Cowries or kaudi were used as means of exchange in India since ancient times up to around 1830.'
	],
	[
		'Shell money',
		'the use of the kaudi was abolished by the British East India Company in 1805 in favour of silver'
	],
	['Republic of Pisa', 'It lost its independence to Florence in 1406.'],
	['Dutch guilder', 'equal to 2 Flemish grote or 3 Brabant grote'],
	['Dutch guilder', 'The gulden, equal to 20 stuiver or 32.6 g fine silver'],
	['Goldgulden', 'The Gulden was now set at 75 Kreuzer'],
	['South German gulden', 'It was divided into 60 kreuzer'],
	['Ducat', 'The still-pure gold coins of Hungary were henceforth called ducats.'],
	['South German gulden', 'when the gold-silver price ratio dropped from 15 to 14.5'],
	[
		'Romanian leu',
		'On 22 April 1867, a bimetallic currency was adopted, with the leu equal to 5 grams of 83.5% silver or 0.29032 grams of gold.'
	],
	['Yuan (currency)', 'The Chinese yuan was subdivided into 1,000 cash'],
	['Yuan (currency)', 'It replaced copper cash and various silver ingots called sycees.'],
	['Yuan (currency)', 'The sycees were denominated in tael.'],
	['Yuan (currency)', 'The yuan was valued at 0.72 tael'],
	['Cash (Chinese coin)', 'The last Chinese cash coins were cast in 1912'],
	['Albanian lek', 'worth 5 Lek'],
	[
		'Albanian lek',
		'In 1947, the franga-ari was discontinued and the lek was adopted as the main currency unit'
	],
	['Russian ruble', 'it was replaced by the ruble as the primary accounting unit'],
	['Russian ruble', 'The weight of one ruble was equal to the weight of one grivna.'],
	[
		'Italian lira',
		'at the rate of 270 Milanese lire = 45 Milanese scudi = 405 Venetian lire = 855 Parman lire = 207.23 Italian lire'
	],
	['Italian lira', 'the Genoese lira after 1800, by the Italian lira'],
	[
		'Portuguese Timorese escudo',
		'The escudo was the currency of Portuguese Timor between 1959 and 1976.'
	],
	[
		'Portuguese Timorese escudo',
		"It was replaced by the Indonesian rupiah at an unknown exchange rate following East Timor's occupation by Indonesia."
	],
	['Austro-Hungarian gulden', 'The Gulden was defined as half of a Conventionsthaler'],
	['Maria Theresa thaler', 'on 31 October 1858, it lost its status as a currency in Austria'],
	['Ethiopian birr', 'The thaler was known locally as the birr'],
	[
		'Ethiopian birr',
		'Maria Theresa thalers were allowed to circulate with a value of 1 shilling and 10+1⁄2 pence'
	],
	[
		'Maria Theresa thaler',
		'This coin was therefore the predecessor to, among others, the Saudi riyal and the Ethiopian birr.'
	],
	['Saudi riyal', 'debased to a coin equivalent, in silver content, to the Indian rupee in 1935'],
	['Omani rial', 'Maria Theresa thaler were valued at 230 paisa, with 64 paisa = 1 rupee.'],
	[
		'Cambodian riel',
		"Between 1975 and 1980, the country had no monetary system due to the Khmer Rouge regime's radical policies to abolish currency."
	],
	['Cambodian riel', 'A second currency, also named riel, has been issued since 20 March 1980.'],
	['Ghanaian cedi', 'cowries were used alongside coins and gold as currency until 1901'],
	['Wampum', 'setting the rate at six white or three black to one penny'],
	['Wampum', 'Wampum was legal tender in New England from 1637 to 1661.'],
	['Haitian gourde', 'In 1870 the gourde was revalued at a rate of ten to one.'],
	[
		'Haitian gourde',
		'In 1872, the gourde was again revalued, this time at a rate of three hundred to one.'
	],
	['Omani rial', 'The Omani rial replaced the Saidi rial at par on 11 November 1972.'],
	['Omani rial', 'It was equal to the British pound sterling and 1 Saidi rial = 21 Gulf rupees.'],
	['Congolese franc', 'it was restored to parity with the Belgian franc in 1919'],
	[
		'Luxembourg franc',
		'In 1854, Luxembourg began issuing its own franc, at par with the Belgian franc'
	],
	[
		'Mongolian tögrög',
		'The tögrög was introduced on December 9, 1925, at a value equal to one Soviet ruble'
	],
	[
		'Nicaraguan córdoba',
		'It replaced the peso moneda corriente, the Nicaraguan currency between 1878 and 1912.'
	],
	['Spanish peseta', '5 pesetas = 1 peso duro = 2 silver escudos = 20 reales de vellón'],
	['Spanish peseta', 'was the currency of Spain between 1868 and 2002'],
	['Spanish escudo', 'It was itself replaced by the peseta, at a rate of 2+1⁄2 pesetas = 1 escudo'],
	[
		'Nicaraguan peso',
		'it was replaced by the córdoba at a rate of 12+1⁄2 pesos = 1 peso fuerte = 1 córdoba'
	],
	[
		'Nicaraguan peso',
		'It was subdivided into 100 centavos and when it was introduced, it was worth 8 reales'
	],
	[
		'Phoenix (currency)',
		'The phoenix replaced the Ottoman kuruş (called grosi γρόσι, plural γρόσια grosia by the Greeks) at a rate of 6 phoenixes = 1 kuruş'
	],
	[
		'Phoenix (currency)',
		'the Drachma was introduced to replace the Phoenix at par - 1 Drachma = 1 Phoenix'
	],
	[
		'Newfoundland pound',
		'In 1865, the dollar was introduced at a rate of 1 dollar = 4s.2d., or 1 dollar = 50d'
	],
	['Newfoundland pound', 'The Newfoundland pound was equal to sterling'],

	['Honduran peso', 'The peso replaced the real at a rate of 1 peso = 8 reales.'],
	[
		'Salvadoran peso',
		'The peso replaced the Salvadoran and Central American Republic reales, at a rate of 8 reales = 1 peso.'
	],
	['Ecuadorian peso', 'replacing the real at a rate of 1 peso = 8 reales'],
	['Straits dollar', 'with the dollar equal to the Spanish dollar or its regional successors'],
	['Angolan real', 'It was equal to the Portuguese real.'],
	['São Tomé and Príncipe real', 'It was equivalent to the Portuguese real'],
	['Malagasy franc', 'The CFA franc was replaced by the Malagasy franc on 1 July 1963.'],
	[
		'Malagasy franc',
		'It was pegged to the French franc with the same value as the CFA franc (1 FRF = 50 MGF)'
	],
	[
		'Colombian peso',
		'In 1837, the Colombian real was replaced by the current peso at a rate of 1 peso = 8 reales'
	],
	['Bolivian sol', 'The sol replaced the real at par'],
	['Guatemalan peso', 'The peso replaced the real, with 1 peso = 8 reales.'],
	['Peruvian sol (1863–1985)', 'replacing the real at a rate of 1 sol = 10 reales.'],
	[
		'Argentine peso moneda nacional',
		'The peso moneda nacional replaced the Argentine real at a rate of one to eight.'
	],
	['Croeseid', '20 silver coins of 5.35 grams (weight of the future Achaemenid Siglos)'],
	[
		'Croeseid',
		'Under Darius I, the minting of Croeseid in Sardis was then replaced by the minting of Darics and Sigloi, probably around 515 BC.'
	],
	['Daric', "Their use ended with Alexander the Great's invasion in 330 BC"],
	[
		'Tetradrachm',
		'His successors initially continued to use his types before substituting their own'
	],
	['Sasanian coinage', 'inherited from the Parthians, was the silver drachm'],
	['Taiwanese yen', 'It was on a par with and circulated alongside the Japanese yen.'],
	['Korean yen', 'It was pegged to the Japanese yen at par'],
	[
		'British West Indies dollar',
		'at the already existing conversion rate of $4.80 per pound sterling'
	],
	['Macanese pataca', 'at a rate of 1 pataca = 450 réis'],
	[
		'Cambodian riel',
		'The piastre was introduced in French Indochina in 1885 at par with the Spanish-American silver dollar'
	],
	['Egyptian pound', 'Egypt and Turkey shared a common currency, the Ottoman piastre'],
	['Seychellois rupee', 'were equal to their face value in Indian rupees'],
	['East African florin', 'It replaced the East African rupee at par'],
	[
		'Irish pound',
		'having the effect of making the new currency pegged at 1:1 with sterling de facto rather than de jure'
	],
	[
		'Iraqi dinar',
		'replacing the Indian rupee, which had been the official currency since the British occupation of the country in World War I, at a rate of 1 dinar = 11 rupees'
	],
	['Indian rupee', '(or £1:₹13.33)'],
	[
		'Icelandic króna',
		'The Icelandic krona separated from the Danish krone after the dissolution of the Scandinavian Monetary Union at the start of World War I and Icelandic sovereignty from Denmark in 1918.'
	],
	[
		'Pakistani rupee',
		'Initially, the Indian and Pakistani rupees were at parity until sterling was devalued in 1949'
	],
	['CFP franc', 'From F.CFP 1 = FF 2.40 (FF = French franc) in December 1945'],
	['Mauritian dollar', 'It replaced the dollar at a rate of 2 rupees = 1 dollar.'],
	[
		'Comorian franc',
		'Until 1994, the Comorian franc was pegged to the French franc at the rate of 50 Comorian francs to 1 French franc.'
	],
	[
		'Belgian franc',
		'From 1816 to 1832: the Dutch guilder of 9.613 g silver of the United Kingdom of the Netherlands.'
	],
	['Belgian franc', 'The French franc of 4.5 g silver arrived in Belgium'],
	[
		'Belgian franc',
		'the new Kingdom of Belgium abolished the gulden in 1832 in favor of the Belgian franc, which was equivalent to the French franc.'
	],
	[
		'Afghan afghani',
		'The rate of conversion from the rupee is sometimes quoted as 1 afghani = 1 rupee 6 paisas'
	],
	['Bolivian sol', 'was replaced by the boliviano at a rate of 8 soles = 1 boliviano'],
	[
		'Bermudian pound',
		'replacing the pound with the Bermudian dollar at a rate of $1 = 8s.4d. (i.e., $1 = 100d), equal to the US dollar'
	],
	[
		'Burmese rupee',
		'When Burma became a separate colony in 1937, a separate issue of paper money was made for use only in Burma'
	],
	[
		'East African shilling',
		'When it reached the value of two shillings, the authorities decided to replace it with the florin.'
	],
	[
		'East African shilling',
		'replacing the short-lived East African florin at a rate of 2 shillings to 1 florin'
	],
	// R-139
	[
		'Myanmar kyat',
		'The silver kyat was equivalent to the Indian rupee, which replaced the kyat after Burma was conquered by the British.'
	]
];

/** When the lineage citations were checked. */
const CHECKED = '2026-11-29';

const LIGANDA_BA = 'https://liganda.ch/ligmohi/BA_ccyunit.html';
const LIGANDA_GN = 'https://liganda.ch/ligmohi/GN_ccyunit.html';

const POLGEONOW =
	'https://polgeonow.com/2015/11/death-of-zimbabwe-dollar-currency-demonetized.html';

// Read from the page image (a scan with no text layer), 2026-12-15 (R-024).
const PA_LEY_84 = 'https://docs.panama.justia.com/federales/leyes/84-de-1904-jul-5-1904.pdf';

/** The governors' stater and the siglos, and what followed it at Tarsus (R-182). */
const TARSUS_DOUBLE = read(
	'SILVER (KBR, Brussels), “Tarsus (Tarkumuwa), silver, double sigloi (Baaltars/Datames)”',
	'https://silver.kbr.be/Tarsus_(Tarkumuwa),_silver,_double_sigloi_(Baaltars/Datames)_(369/8-361/0_BCE)',
	['double siglos', 'Persian']
);
const TARSUS_DOUBLE_REF: Reference = {
	type: 'webpage',
	author: 'KBR (Royal Library of Belgium)',
	title: 'Tarsus (Tarkumuwa), silver, double sigloi (Baaltars/Datames) (369/8-361/0 BCE)',
	container: 'SILVER',
	url: TARSUS_DOUBLE.url!,
	retrieved: '2027-01-01'
};
/** Read in a search engine's copy, as its page is behind a check for robots. */
const TARSUS_TAKEN = read(
	'Sheedy, K. A. (2022). Following the Persians: Alexander the Great, his Mints at Tarsus and Babylon. In G. B. Mikkelsen & K. Parry (Eds.), Byzantium to China. Leiden: Brill, p. 465',
	'https://www.academia.edu/83853003/Following_the_Persians_Alexander_the_Great_his_mints_at_Tarsus_and_Babylon_and_the_Minting_Practices_of_Persian_and_Greek_Satraps',
	'He took over the mint at Tarsus and used its die engravers and facilities to produce first silver tetradrachms'
);
const TARSUS_TAKEN_REF: Reference = {
	type: 'chapter',
	author: 'Sheedy, K. A.',
	date: '2022',
	title:
		'Following the Persians: Alexander the Great, his Mints at Tarsus and Babylon, and the Minting Practices of Persian and Greek Satraps',
	container: 'Byzantium to China: Religion, History and Culture on the Silk Roads',
	pages: '461–482',
	url: TARSUS_TAKEN.url!,
	retrieved: '2027-01-01'
};

/** What followed the coins of Tyre and Sidon (R-184). */
const TYRE_TAKEN = read(
	'American Numismatic Association (September 2021). Tyre’s “Holy” Shekels. Ancient & Medieval Coins',
	'https://digitaleditions.walsworth.com/publication/?i=723275&article_id=4090723&view=articleBrowser',
	'After Alexander’s conquest, the Tyrian mint was repurposed to strike gold and silver coins of his design on the Attic weight standard.'
);
const TYRE_TAKEN_REF: Reference = {
	type: 'webpage',
	author: 'American Numismatic Association',
	date: '2021-09',
	title: 'Tyre’s “Holy” Shekels',
	container: 'Ancient & Medieval Coins',
	url: TYRE_TAKEN.url!,
	retrieved: '2027-01-01'
};
const SIDON_TAKEN = read(
	'Le Rider, G. (2007). Alexander the Great: Coinage, Finances, and Policy, contents, p. 113',
	'https://www.degruyterbrill.com/document/doi/10.70249/9798893983036-toc/pdf',
	'The Sidon Mint Began Striking Alexander Tetradrachms in 333/332'
);
const SIDON_TAKEN_REF: Reference = {
	type: 'book',
	author: 'Le Rider, G.',
	date: '2007',
	title: 'Alexander the Great: Coinage, Finances, and Policy',
	detail: 'p. 113, as its contents have it',
	url: SIDON_TAKEN.url!,
	retrieved: '2027-01-01'
};

/** Mausolus of Caria took Lycia, and its dynasts' coins ended (R-182). */
const LYCIA_TAKEN = doc(
	'head-1911-lycia',
	'The coinage doubtless ended with the acquisition of Lycia by Mausolus in 362 B.C.'
);
const LYCIA_TAKEN_REF: Reference = {
	type: 'book',
	author: 'Head, B. V.',
	date: '1911',
	title: 'Historia Numorum: A Manual of Greek Numismatics',
	detail: '2nd ed., pp. 688–693',
	url: LYCIA_TAKEN.url!,
	retrieved: '2027-01-01'
};
/** The coins of Caria's governors ended when Alexander took Halicarnassus (R-182). */
const CARIA_TAKEN = doc('head-1911-caria', [
	'this city rose to fame under the dynasts of Caria, Mausolus and his successors, from B.C. 367 until its destruction by Alexander, B.C. 334',
	'was the place of mintage of the splendid series of coins struck by Mausolus, Hidrieus, Pixodarus, and Orontobates, dynasts of Caria'
]);
const CARIA_TAKEN_REF: Reference = {
	type: 'book',
	author: 'Head, B. V.',
	date: '1911',
	title: 'Historia Numorum: A Manual of Greek Numismatics',
	detail: '2nd ed., pp. 617 and 628–630',
	url: CARIA_TAKEN.url!,
	retrieved: '2027-01-01'
};
/** Arwad's and Byblos's coins gave way to Alexander's (R-184). */
const PHOENICIA_TAKEN = doc('head-1911-phoenicia', [
	'On the Macedonian conquest all the old coinages, both Persian and Phoenician, were abolished, except at Tyre',
	'On the Macedonian conquest Aradus abandoned its ancient standard of weight for the Attic, and struck gold staters and silver tetradrachms with Alexandrine types'
]);
const PHOENICIA_TAKEN_REF: Reference = {
	type: 'book',
	author: 'Head, B. V.',
	date: '1911',
	title: 'Historia Numorum: A Manual of Greek Numismatics',
	detail: '2nd ed., pp. 773 and 788–791',
	url: PHOENICIA_TAKEN.url!,
	retrieved: '2027-01-01'
};

export const LINEAGE_SOURCES: Source[] = [
	{
		id: 'head-1911-lycia',
		name: 'Head, Historia Numorum (1911) — Lycia',
		url: LYCIA_TAKEN.url!,
		license: 'Public domain',
		ref: LYCIA_TAKEN_REF
	},
	{
		id: 'head-1911-caria',
		name: 'Head, Historia Numorum (1911) — Caria',
		url: CARIA_TAKEN.url!,
		license: 'Public domain',
		ref: CARIA_TAKEN_REF
	},
	{
		id: 'head-1911-phoenicia',
		name: 'Head, Historia Numorum (1911) — Phoenicia',
		url: PHOENICIA_TAKEN.url!,
		license: 'Public domain',
		ref: PHOENICIA_TAKEN_REF
	},
	{
		id: 'ana-tyre-2021',
		name: 'American Numismatic Association (2021) — Tyre’s “holy” shekels',
		url: TYRE_TAKEN.url!,
		license: 'Copyright; facts cited, with short quotes',
		ref: TYRE_TAKEN_REF
	},
	{
		id: 'le-rider-2007',
		name: 'Le Rider, Alexander the Great: Coinage, Finances, and Policy',
		url: SIDON_TAKEN.url!,
		license: 'Copyright; facts cited, with short quotes',
		ref: SIDON_TAKEN_REF
	},
	{
		id: 'silver-kbr',
		name: 'SILVER, the KBR’s database of ancient silver coins — Tarsus under Datames',
		url: TARSUS_DOUBLE.url!,
		license: 'Figures cited as facts, with short quotes',
		ref: TARSUS_DOUBLE_REF
	},
	{
		id: 'sheedy-2022',
		name: 'Sheedy (2022) — Alexander’s mints at Tarsus and Babylon',
		url: TARSUS_TAKEN.url!,
		license: 'Copyright; figures cited as facts, with short quotes',
		ref: TARSUS_TAKEN_REF
	},
	{
		id: 'polgeonow-2015',
		name: 'Political Geography Now — The death of the Zimbabwe dollar',
		url: POLGEONOW,
		ref: {
			type: 'webpage',
			title: 'The death of the Zimbabwe dollar',
			container: 'Political Geography Now',
			date: '2015-11',
			url: POLGEONOW,
			retrieved: '2026-12-03'
		}
	},
	{
		id: 'liganda',
		name: 'Liganda — Monetary History (Bosnia-Herzegovina)',
		url: LIGANDA_BA,
		ref: {
			type: 'webpage',
			title: 'Monetary history: Bosnia-Herzegovina',
			container: 'Liganda',
			url: LIGANDA_BA,
			retrieved: '2026-12-03'
		}
	},
	{
		id: 'liganda-gn',
		name: 'Liganda — Monetary History (Guinea)',
		url: LIGANDA_GN,
		ref: {
			type: 'webpage',
			title: 'Monetary history: Guinea',
			container: 'Liganda',
			url: LIGANDA_GN,
			retrieved: '2026-12-05'
		}
	},
	{
		id: 'pa-ley-84-1904',
		name: 'Ley 84 de 1904, sobre moneda (Panama, 28 June 1904), Gaceta Oficial no. 33, 5 July 1904',
		url: PA_LEY_84,
		ref: {
			type: 'legislation',
			title: 'Ley 84 de 1904, sobre moneda',
			date: '1904-06-28',
			legal: 'Ley 84 de 28 de junio de 1904, art. 6, Gaceta Oficial no. 33 (5 July 1904) (Panama)',
			url: PA_LEY_84
		}
	},
	{
		id: 'bcca-1964',
		name: 'British Caribbean Currency Agreement, 1964 (British Guiana Currency Ordinance No. 8 of 1965)',
		url: 'https://parliament.gov.gy/documents/acts/15907-act_8_of_1965.pdf',
		ref: {
			type: 'legislation',
			title: 'British Caribbean Currency Agreement, 1964',
			date: '1965-05-05',
			legal:
				'Currency Ordinance, 1965 (No. 8 of 1965), sch. (British Caribbean Currency Agreement, 1964) (British Guiana)',
			url: 'https://parliament.gov.gy/documents/acts/15907-act_8_of_1965.pdf'
		}
	},
	{
		id: 'ecb-euro',
		name: 'European Central Bank — euro conversion rates',
		url: 'https://www.ecb.europa.eu/euro/intro/html/index.en.html',
		ref: {
			type: 'webpage',
			author: 'European Central Bank',
			title: 'Euro conversion rates',
			container: 'European Central Bank',
			url: 'https://www.ecb.europa.eu/euro/intro/html/index.en.html',
			retrieved: CHECKED
		}
	},
	{
		id: 'eu-2866-98',
		name: 'Council Regulation (EC) No 2866/98 and its amendments (euro conversion rates)',
		url: 'https://eur-lex.europa.eu/eli/reg/1998/2866/oj',
		ref: {
			type: 'legislation',
			title: 'Council Regulation (EC) No 2866/98',
			date: '1998-12-31',
			legal:
				'Council Regulation (EC) No 2866/98 of 31 December 1998 on the conversion rates between the euro and the currencies of the Member States adopting the euro, art. 1, 1998 O.J. (L 359) 1',
			url: 'https://eur-lex.europa.eu/eli/reg/1998/2866/oj'
		}
	},
	{
		id: 'eu-3180-78',
		name: 'Council Regulation (EEC) No 3180/78, Art. 1 (the ECU basket)',
		url: 'https://eur-lex.europa.eu/eli/reg/1978/3180/oj',
		ref: {
			type: 'legislation',
			title: 'Council Regulation (EEC) No 3180/78',
			date: '1978-12-18',
			legal:
				'Council Regulation (EEC) No 3180/78 of 18 December 1978 changing the value of the unit of account used by the European Monetary Cooperation Fund, art. 1, 1978 O.J. (L 379) 1',
			url: 'https://eur-lex.europa.eu/eli/reg/1978/3180/oj'
		}
	},
	{
		id: 'eu-1103-97',
		name: 'Council Regulation (EC) No 1103/97, Art. 2 (ECU → euro at 1:1)',
		url: 'https://eur-lex.europa.eu/eli/reg/1997/1103/oj',
		ref: {
			type: 'legislation',
			title: 'Council Regulation (EC) No 1103/97',
			date: '1997-06-17',
			legal:
				'Council Regulation (EC) No 1103/97 of 17 June 1997 on certain provisions relating to the introduction of the euro, 1997 O.J. (L 162) 1',
			url: 'https://eur-lex.europa.eu/eli/reg/1997/1103/oj'
		}
	},
	{
		id: 'cbn',
		name: 'Central Bank of Nigeria — history of Nigerian currency',
		url: 'https://www.cbn.gov.ng/Currency/historycur.html',
		ref: {
			type: 'webpage',
			author: 'Central Bank of Nigeria',
			title: 'History of Nigerian currency',
			container: 'Central Bank of Nigeria',
			url: 'https://www.cbn.gov.ng/Currency/historycur.html',
			retrieved: '2026-11-30'
		}
	},
	{
		id: 'iso4217',
		name: 'ISO 4217 Maintenance Agency (SIX) amendment notices',
		url: 'https://www.six-group.com/en/products-services/financial-information/data-standards.html',
		ref: {
			type: 'webpage',
			author: 'ISO 4217 Maintenance Agency',
			title: 'Currency codes: amendments',
			container: 'SIX Financial Information',
			url: 'https://www.six-group.com/en/products-services/financial-information/data-standards.html',
			retrieved: CHECKED
		}
	},
	{
		id: 'loc-nicaragua',
		name: 'Library of Congress, Nicaragua: A Country Study (1994)',
		url: 'https://countrystudies.us/nicaragua/35.htm',
		license: 'US government work (public domain)',
		ref: {
			type: 'book',
			author: 'Merrill, T. L. (Ed.)',
			date: '1994',
			title: 'Nicaragua: A country study',
			detail: '3rd ed.',
			publisher: 'Federal Research Division, Library of Congress',
			url: 'https://countrystudies.us/nicaragua/35.htm'
		}
	},
	{
		id: 'wikipedia',
		name: 'Wikipedia (currency articles, checked 2026-11-29)',
		url: 'https://en.wikipedia.org/',
		license: 'CC BY-SA 4.0 (facts cited, no text reused)',
		ref: {
			type: 'webpage',
			author: 'Wikipedia contributors',
			title: 'Wikipedia: The free encyclopedia',
			container: 'Wikimedia Foundation',
			url: 'https://en.wikipedia.org/',
			retrieved: CHECKED
		}
	},
	{
		id: 'eurostat-ecu',
		name: 'Eurostat — ECU/EUR exchange rates (ert_bil_eur_a)',
		url: 'https://ec.europa.eu/eurostat/databrowser/view/ert_bil_eur_a/default/table',
		license: 'CC BY 4.0',
		ref: {
			type: 'dataset',
			author: 'Eurostat',
			title: 'Euro/ECU exchange rates: annual data',
			detail: 'ert_bil_eur_a',
			url: 'https://ec.europa.eu/eurostat/databrowser/view/ert_bil_eur_a/default/table',
			retrieved: CHECKED,
			date: '2026'
		}
	}
];

const ISO = (n: number, date: string) => {
	const url = `https://www.six-group.com/dam/download/financial-information/data-center/iso-currrency/amendments/${n === 176 ? 'dl-currency-iso-amendment-' : 'dl_currency_iso_amendment_'}${n}.pdf`;
	return {
		source: 'iso4217',
		citation: `ISO 4217 Amendment No. ${n} (${date})`,
		url,
		ref: {
			type: 'report',
			author: 'ISO 4217 Maintenance Agency',
			date,
			title: `ISO 4217 amendment number ${n}`,
			publisher: 'SIX Financial Information',
			url
		} satisfies Reference
	};
};

/** ISO 4217 List Three: historic codes with their withdrawal dates. */
const ISO_LIST3 = (entry: string) => {
	const url =
		'https://www.six-group.com/dam/download/financial-information/data-center/iso-currrency/lists/list-three.xml';
	return {
		source: 'iso4217',
		citation: `ISO 4217 List Three (historic denominations): ${entry}`,
		url,
		ref: {
			type: 'dataset',
			author: 'ISO 4217 Maintenance Agency',
			title: 'Current currency & funds code list: List three (historic denominations)',
			publisher: 'SIX Financial Information',
			url,
			retrieved: '2026-11-30'
		} satisfies Reference
	};
};

/** Central Bank of Nigeria, history of the currency. */
const CBN = {
	source: 'cbn',
	citation: 'Central Bank of Nigeria, history of Nigerian currency',
	url: 'https://www.cbn.gov.ng/Currency/historycur.html',
	ref: {
		type: 'webpage',
		author: 'Central Bank of Nigeria',
		title: 'History of Nigerian currency',
		container: 'Central Bank of Nigeria',
		url: 'https://www.cbn.gov.ng/Currency/historycur.html',
		retrieved: '2026-11-30'
	} satisfies Reference
};

/**
 * The instruments and central banks' records behind changeovers, with the quotes that date them
 * (R-005). Each is checked against the document (LINEAGE_CITES, citations.ts).
 */
export const LINEAGE_CITES: { label: string; cite: Citation }[] = [
	// R-094: the mandats' withdrawal, for the display-only X-FRM → X-FRR link.
	{
		label: 'X-FRM → X-FRR (withdrawal)',
		cite: doc(
			'frwiki-assignat',
			'Le 16 pluviôse an V (4 février 1797), le mandat territorial est retiré de la circulation.'
		)
	},
	// R-079: the end of the Athenian drachm, for the display-only X-XAR → X-XRD link.
	{
		label: 'X-XAR → X-XRD',
		cite: book('kroll-1993-agora26', 15, [
			'enables us to place the formal end of the New Style silver in that year',
			'the decision was taken to abandon the drachm for the denarius'
		])
	},
	// R-050: the stavraton's value in hyperpyra.
	{
		label: 'X-XBH → X-XBT',
		cite: book(
			'grierson-doc5-1999',
			42,
			'with a value of half the debased hyperpyron of the mid-century'
		)
	},
	{
		label: 'X-XBH → X-XBT (Morrisson and Cheynet)',
		cite: book(
			'morrisson-cheynet-2002',
			817,
			'2 stavrata of ca. 8.5 g silver represented the value of a gold hyperpyron of 1353'
		)
	},
	// The day Decree-Law 2,283 was published, and so took effect (art. 44).
	{
		label: 'BRB → BRC (publication)',
		cite: doc('br-dl-2283-1986-record', '28/02/1986] (p. 3085, col. 1)')
	},
	// R-005: ISO's notice of the new zaïre (Wikipedia gives the 3,000,000:1 ratio).
	{
		label: 'ZRZ → ZRN (date)',
		cite: book('iso-4217-67', 1, 'The New Zaire is effective from October 22, 1993')
	},
	// R-005: the day and the ratio of Equatorial Guinea's entry into the franc zone.
	{
		label: 'GQE → XAF',
		cite: wiki(
			'Equatorial Guinean peseta',
			'Equatorial Guinea entered the Franc Zone on 2 January 1985. The ekwele was replaced by the Central African franc (written Franco on these notes) at a rate of 1 franc = 4 bipkwele.'
		)
	},
	// Quoted in the X-GHD → GHC note.
	{
		label: 'X-GHD → GHC (note)',
		cite: doc(
			'bog-evolution',
			'was introduced on 17th February, 1967 to replace the 1965 cedi at a rate of ¢ 1.20=N¢ 1.00'
		)
	},
	// The end of the silver monme, May 1868 (R-038; X-JPM's last year in the catalog).
	{
		label: 'X-JPM end (1868)',
		cite: doc(
			'jawiki-chogin',
			'明治維新政府は銀目廃止令の布令を出し、丁銀は豆板銀と共に流通停止となった'
		)
	},
	// Quoted in the X-JPR → JPY note (R-038).
	{
		label: 'X-JPR → JPY (note)',
		cite: doc(
			'jawiki-koban',
			'それぞれの含有金銀量に基づいて定められた交換比率で新貨幣と交換された'
		)
	}
];
const OFFICIAL = (label: string, cite: Citation, page?: number, retrieved = '2026-12-10') => {
	LINEAGE_CITES.push({ label, cite });
	// A book read by hand (cite.ts, `read`) is in neither list: its own citation and address serve.
	const byHand = !cite.book && !cite.doc;
	const src = byHand
		? { citation: cite.citation.replace(/, p\. \d+$/, ''), url: cite.url! }
		: cite.book
			? BOOKS[cite.book as BookId]
			: DOCS[cite.doc!]!;
	const url =
		page && cite.book
			? `${src.url}#page=${page + ((BOOKS[cite.book as BookId] as { offset?: number }).offset ?? 0)}`
			: src.url;
	// Each document is a source of its own, so that its listing links to it.
	const id = `lineage-${cite.book ?? cite.doc ?? src.url.split('/').filter(Boolean).at(-1)}`;
	if (!LINEAGE_SOURCES.some((s) => s.id === id))
		LINEAGE_SOURCES.push({
			id,
			name: src.citation,
			url: src.url,
			ref: { type: 'webpage', title: src.citation, url: src.url, retrieved }
		});
	return {
		source: id,
		citation: byHand ? cite.citation : `${src.citation}${page ? `, p. ${page}` : ''}`,
		url,
		ref: { type: 'webpage', title: src.citation, url, retrieved } satisfies Reference
	};
};

/** The BIS on the three Baltic currencies beside the rouble (p. 36). */
const BALTIC_ROUBLE = ['as from 25th November 1940 the rouble', 'to abolish the'];

/** Further documents behind a link (R-006), listed beside its source and checked like it. */
const ALSO = (label: string, ...cites: Citation[]): Reference[] =>
	cites.map((c) => OFFICIAL(label, c, c.page, '2026-12-17').ref);

/** A link on one or more documents: the first is its source, the rest are listed with it (R-006). */
const OFFICIALS = (label: string, first: Citation, ...more: Citation[]) => ({
	...OFFICIAL(label, first, first.page, '2026-12-17'),
	...(more.length ? { seeAlso: ALSO(label, ...more) } : {})
});

/** A link of R-199 (sources/lineage-gaps.ts): a Wikipedia article is listed as one, not as a web page. */
const gapLink = ({ cites, ...l }: GapLink): LineageLink => {
	const label = `${l.from} → ${l.to}`;
	const at = (c: Citation) => {
		if (!c.article) return OFFICIAL(label, c, c.page, '2027-01-02');
		LINEAGE_CITES.push({ label, cite: c });
		return WIKI(c.article, '2027-01-02');
	};
	const [first, ...more] = cites;
	return {
		...l,
		...at(first),
		informational: true,
		...(more.length ? { seeAlso: more.map((c) => at(c).ref) } : {})
	};
};

/** `retrieved`: when the article was read, if not with the first batch. */
const WIKI = (article: string, retrieved = CHECKED) => {
	const url = `https://en.wikipedia.org/wiki/${encodeURIComponent(article.replaceAll(' ', '_'))}`;
	return {
		source: 'wikipedia',
		citation: `Wikipedia, “${article}”`,
		url,
		ref: {
			type: 'encyclopedia',
			title: article,
			container: 'Wikipedia',
			url,
			retrieved
		} satisfies Reference
	};
};

/** A link cited to Lemkin (1944), read by hand (cite.ts); its quote is listed with the others. */
const LEMKIN = (label: string, page: number, quote: string | string[]) => {
	LINEAGE_CITES.push({ label, cite: lemkin(page, quote) });
	const id = 'lineage-lemkin-1944';
	if (!LINEAGE_SOURCES.some((s) => s.id === id))
		LINEAGE_SOURCES.push({
			id,
			name: LEMKIN_1944.citation,
			url: LEMKIN_1944.url,
			ref: {
				type: 'book',
				author: 'Lemkin, R.',
				date: '1944',
				title: 'Axis Rule in Occupied Europe',
				publisher: 'Carnegie Endowment for International Peace',
				url: LEMKIN_1944.url
			}
		});
	return {
		source: id,
		citation: `${LEMKIN_1944.citation}, p. ${page}`,
		url: LEMKIN_1944.url,
		ref: {
			type: 'book',
			author: 'Lemkin, R.',
			date: '1944',
			title: 'Axis Rule in Occupied Europe',
			detail: `p. ${page}`,
			publisher: 'Carnegie Endowment for International Peace',
			url: LEMKIN_1944.url
		} satisfies Reference
	};
};

const ECB = {
	source: 'ecb-euro',
	citation: 'ECB, irrevocable euro conversion rates',
	url: 'https://www.ecb.europa.eu/euro/intro/html/index.en.html',
	ref: {
		type: 'webpage',
		author: 'European Central Bank',
		title: 'Euro conversion rates',
		container: 'European Central Bank',
		url: 'https://www.ecb.europa.eu/euro/intro/html/index.en.html',
		retrieved: CHECKED
	} satisfies Reference
};

type L = Omit<LineageLink, 'from' | 'to' | 'date' | 'ratio' | 'tier'>;
/** Robert Morris's ratings of the dollar in each state, 1782 (Chalmers 1893, p. 18, note). */
const MORRIS_1782 = OFFICIAL(
	'colonial pounds → USD',
	book('chalmers-1893', 18, [
		'of the Spanish dollar in the several United States at the date of their Independence',
		'New York and Carolina',
		'Virgina and the four Eastern States',
		'South Carolina (paper)',
		'All other States'
	]),
	18
);

const link = (
	from: string,
	to: string,
	date: string,
	ratio: number,
	tier: LineageLink['tier'],
	cite: L
): LineageLink => ({ from, to, date, ratio, tier, ...cite });

/**
 * The legal instrument fixing each conversion rate: Council Regulation (EC) No 2866/98, art. 1,
 * for the founding members, and the regulation amending it for each later member (all checked
 * against the text, 2026-11-30). The ECB's table is cited alongside.
 */
const EURO_REGS: Record<string, [eli: string, date: string, oj: string, name: string]> = {
	'2866/98': [
		'1998/2866',
		'1998-12-31',
		'1998 O.J. (L 359) 1',
		'Council Regulation (EC) No 2866/98'
	],
	'1478/2000': [
		'2000/1478',
		'2000-06-19',
		'2000 O.J. (L 167) 1',
		'Council Regulation (EC) No 1478/2000'
	],
	'1086/2006': [
		'2006/1086',
		'2006-07-11',
		'2006 O.J. (L 195) 1',
		'Council Regulation (EC) No 1086/2006'
	],
	'1134/2007': [
		'2007/1134',
		'2007-07-10',
		'2007 O.J. (L 256) 1',
		'Council Regulation (EC) No 1134/2007'
	],
	'1135/2007': [
		'2007/1135',
		'2007-07-10',
		'2007 O.J. (L 256) 2',
		'Council Regulation (EC) No 1135/2007'
	],
	'694/2008': [
		'2008/694',
		'2008-07-08',
		'2008 O.J. (L 195) 3',
		'Council Regulation (EC) No 694/2008'
	],
	'671/2010': [
		'2010/671',
		'2010-07-13',
		'2010 O.J. (L 196) 4',
		'Council Regulation (EU) No 671/2010'
	],
	'870/2013': [
		'2013/870',
		'2013-07-09',
		'2013 O.J. (L 243) 1',
		'Council Regulation (EU) No 870/2013'
	],
	'851/2014': [
		'2014/851',
		'2014-07-23',
		'2014 O.J. (L 233) 21',
		'Council Regulation (EU) No 851/2014'
	],
	'2022/1208': [
		'2022/1208',
		'2022-07-12',
		'2022 O.J. (L 187) 18',
		'Council Regulation (EU) 2022/1208'
	],
	'2025/1409': [
		'2025/1409',
		'2025-07-08',
		'O.J. (L series) 2025/1409',
		'Council Regulation (EU) 2025/1409'
	]
};

const MONTHS =
	'January February March April May June July August September October November December'.split(
		' '
	);
/** "31 December 1998", as the Official Journal titles its acts. */
const legalDate = (iso: string) => {
	const [y, m, d] = iso.split('-').map(Number);
	return `${d} ${MONTHS[m! - 1]} ${y}`;
};

const euro = (
	from: string,
	date: string,
	ratio: number,
	reg: keyof typeof EURO_REGS = '2866/98'
) => {
	const [eli, adopted, oj, name] = EURO_REGS[reg]!;
	const url = `https://eur-lex.europa.eu/eli/reg/${eli}/oj`;
	// The main successor, for the peseta and the lira, which also have links to currencies that
	// split from them earlier (ESP → X-GQP, ITL → X-LYP). The euro's main predecessor is the ECU.
	return {
		...link(from, 'EUR', date, ratio, 'A', {
			source: 'eu-2866-98',
			citation:
				reg === '2866/98' ? `${name}, art. 1` : `${name}, amending Regulation (EC) No 2866/98`,
			url,
			ref: {
				type: 'legislation',
				title: name,
				date: adopted,
				legal: `${name} of ${legalDate(adopted)}${reg === '2866/98' ? ', art. 1' : ''}, ${oj}`,
				url
			},
			seeAlso: [ECB.ref]
		}),
		primarySuccessor: true as const
	};
};

export const LINEAGE: LineageLink[] = [
	// ── Euro (fixed conversion rates) ────────────────────────────────────────────
	euro('ATS', '1999-01-01', 13.7603),
	euro('BEF', '1999-01-01', 40.3399),
	euro('DEM', '1999-01-01', 1.95583),
	euro('ESP', '1999-01-01', 166.386),
	euro('FIM', '1999-01-01', 5.94573),
	euro('FRF', '1999-01-01', 6.55957),
	euro('IEP', '1999-01-01', 0.787564),
	euro('ITL', '1999-01-01', 1936.27),
	euro('LUF', '1999-01-01', 40.3399),
	euro('NLG', '1999-01-01', 2.20371),
	euro('PTE', '1999-01-01', 200.482),
	euro('GRD', '2001-01-01', 340.75, '1478/2000'),
	euro('SIT', '2007-01-01', 239.64, '1086/2006'),
	euro('CYP', '2008-01-01', 0.585274, '1135/2007'),
	euro('MTL', '2008-01-01', 0.4293, '1134/2007'),
	euro('SKK', '2009-01-01', 30.126, '694/2008'),
	euro('EEK', '2011-01-01', 15.6466, '671/2010'),
	euro('LVL', '2014-01-01', 0.702804, '870/2013'),
	euro('LTL', '2015-01-01', 3.4528, '851/2014'),
	euro('HRK', '2023-01-01', 7.5345, '2022/1208'),
	euro('BGN', '2026-01-01', 1.95583, '2025/1409'),
	// Pegged at par to a euro-legacy currency, so they share its euro rate.
	link('ADP', 'EUR', '1999-01-01', 166.386, 'B', {
		...WIKI('Andorran peseta'),
		note: 'At par with the Spanish peseta'
	}),
	link('MCF', 'EUR', '1999-01-01', 6.55957, 'A', {
		...OFFICIALS(
			'MCF → EUR',
			book(
				'mc-journal-7369',
				1857,
				'janvier 1999, l’euro est substitué au franc par application du taux de conversion visé à l’article 3'
			),
			book('mc-journal-7371', 54, 'est de un euro pour 6,55957 francs')
		),
		note: 'At par with the French franc'
	}),
	// The euro's primary predecessor (D9): ECU, and before it the EUA.
	{
		...link('XEU', 'EUR', '1999-01-01', 1, 'A', {
			source: 'eu-1103-97',
			citation: 'Council Regulation (EC) No 1103/97, Art. 2(1)',
			url: 'https://eur-lex.europa.eu/eli/reg/1997/1103/oj',
			ref: {
				type: 'legislation',
				title: 'Council Regulation (EC) No 1103/97',
				date: '1997-06-17',
				legal:
					'Council Regulation (EC) No 1103/97 of 17 June 1997 on certain provisions relating to the introduction of the euro, art. 2(1), 1997 O.J. (L 162) 1',
				url: 'https://eur-lex.europa.eu/eli/reg/1997/1103/oj'
			}
		}),
		primary: true
	},
	// 3180/78 defines the ECU as the same nine currency amounts that Decision 75/250/EEC set for
	// the European unit of account (0.828 DM, 0.0885 £, 1.15 FF, 109 Lit, 0.286 HFL, 3.66 BF,
	// 0.14 LF, 0.217 DKr, 0.00759 IR£; both checked against the texts, 2026-11-30), so one ECU
	// equals one EUA by definition. Regulation 3308/80 later replaced "European unit of account"
	// with "ECU" throughout Community law.
	link('X-EUA', 'XEU', '1979-01-01', 1, 'A', {
		source: 'eu-3180-78',
		citation: 'Council Regulation (EEC) No 3180/78, art. 1',
		url: 'https://eur-lex.europa.eu/eli/reg/1978/3180/oj',
		ref: {
			type: 'legislation',
			title: 'Council Regulation (EEC) No 3180/78',
			date: '1978-12-18',
			legal:
				'Council Regulation (EEC) No 3180/78 of 18 December 1978 changing the value of the unit of account used by the European Monetary Cooperation Fund, art. 1, 1978 O.J. (L 379) 1',
			url: 'https://eur-lex.europa.eu/eli/reg/1978/3180/oj'
		},
		note: 'From 1 January 1979 the ECU, defined by the same basket of currencies as the European unit of account (Council Decision 75/250/EEC), so at par',
		seeAlso: [
			{
				type: 'legislation',
				title: 'Council Decision 75/250/EEC',
				date: '1975-04-21',
				legal:
					'Council Decision 75/250/EEC of 21 April 1975 on the definition and conversion of the European unit of account used for expressing the amounts of aid mentioned in Article 42 of the ACP-EEC Convention of Lomé, art. 1, 1975 O.J. (L 104) 35',
				url: 'https://eur-lex.europa.eu/eli/dec/1975/250/oj'
			}
		]
	}),

	// ── ISO 4217 amendments that state the ratio ─────────────────────────────────
	// Primary: the 1993 som, tenge and dram also descend from RUR, but Russia's own successor is the
	// one a withdrawn RUR amount follows to today.
	{ ...link('RUR', 'RUB', '1998-01-01', 1000, 'A', ISO(97, '1997-12-19')), primarySuccessor: true },
	link('BGL', 'BGN', '1999-07-05', 1000, 'A', ISO(103, '1999-06-24')),
	link('BYB', 'BYR', '2000-01-01', 1000, 'A', ISO(106, '1999-12-10')),
	// Amendment 107: "The effective date is 13th December 1999."
	link('AOR', 'AOA', '1999-12-13', 1_000_000, 'A', ISO(107, '2000-02-17')),
	link('TJR', 'TJS', '2000-10-30', 1000, 'A', ISO(110, '2000-11-02')),
	link('AFA', 'AFN', '2002-10-07', 1000, 'A', ISO(117, '2002-11-27')),
	link('AZM', 'AZN', '2006-01-01', 5000, 'A', ISO(127, '2005-06-01')),
	link('MZM', 'MZN', '2006-07-01', 1000, 'A', ISO(130, '2006-01-13')),
	link('TMM', 'TMT', '2009-01-01', 5000, 'A', ISO(142, '2008-10-27')),
	link('ZMK', 'ZMW', '2013-01-01', 1000, 'A', ISO(154, '2012')),
	link('BYR', 'BYN', '2016-07-01', 10_000, 'A', ISO(161, '2015')),
	link('STD', 'STN', '2018-01-01', 1000, 'A', ISO(164, '2017')),
	link('MRO', 'MRU', '2018-01-01', 10, 'A', ISO(165, '2017')),
	// Amendment 171: "Effective from 1 April 2022" for the code; the new notes circulated from
	// 1 July (CLDR currencyData: SLE from 2022-07-01), so amounts for 2022 are in old leones.
	link('SLL', 'SLE', '2022-07-01', 1000, 'A', ISO(171, '2022')),
	{ ...link('ANG', 'XCG', '2025-03-31', 1, 'A', ISO(176, '2023-12-06')), primarySuccessor: true },

	// ── Ratios checked against Wikipedia article text ────────────────────────────
	link(
		'ARM',
		'ARL',
		'1970-01-01',
		100,
		'A',
		OFFICIALS(
			'ARM → ARL',
			doc(
				'bcra-emisiones',
				'vigente a partir del 1 ° de enero de 1970. La relación entre esta línea y su predecesora, la línea PESO Moneda Nacional, fue de 1 $Ley = 100 m$n.'
			)
		)
	),
	link(
		'ARL',
		'ARP',
		'1983-06-01',
		10_000,
		'A',
		OFFICIALS(
			'ARL → ARP',
			doc(
				'ar-22707-1983',
				"sobre la paridad de un (1) 'peso argentino' equivalente a diez mil (10.000) pesos (ley 18.188)."
			),
			doc('bcra-emisiones', 'PESO ARGENTINO ($a), vigente a partir del 1° de junio de 1983.')
		)
	),
	link(
		'ARP',
		'ARA',
		'1985-06-15',
		1000,
		'A',
		OFFICIALS(
			'ARP → ARA',
			doc(
				'bcra-emisiones',
				'vigente a partir del 15 de junio de 1985. La relación entre esta línea y su predecesora, la línea PESO Ley, fue de 1 A = 1000 $a.'
			)
		)
	),
	link(
		'ARA',
		'ARS',
		'1992-01-01',
		10_000,
		'A',
		OFFICIALS(
			'ARA → ARS',
			doc('ar-2128-1991', [
				'Establécese la paridad de UN PESO ($1) equivalente a DIEZ MIL AUSTRALES (A 10.000).',
				'Cambio de denominación y valor de los billetes y monedas de curso legal, a partir del 1° de enero de 1992.'
			])
		)
	),
	// Venezuela. The bolívar of 2018 and that of 2021 share the code VES (X-VEL in PRE_ISO).
	link('VEB', 'VEF', '2008-01-01', 1000, 'A', {
		...OFFICIALS(
			'VEB → VEF',
			book('ve-bcv-aviso-2007', 1, [
				'El 1º de enero de 2008',
				'1.000 bolívares de los actuales equivaldrán a 1'
			]),
			book(
				've-5229-redalyc',
				3,
				'a partir del 1ro. de enero de 2008, se re-expresa la unidad del sistema monetario de la República Bolivariana de Venezuela, en el equivalente a un mil bolívares actuales'
			)
		),
		note: 'The hard bolívar replaced the original at Bs.F 1 to Bs. 1,000'
	}),
	link('VEF', 'X-VEL', '2018-08-20', 100_000, 'A', {
		...OFFICIALS(
			'VEF → X-VEL',
			doc(
				've-3548-2018',
				'A partir del 20 de agosto de 2018, se reexpresa la unidad del sistema monetario de la República Bolivariana de Venezuela, en el equivalente a cien mil bolívares (Bs. 100.000) actuales'
			)
		),
		note: 'The sovereign bolívar replaced the hard bolívar at Bs.S 1 to Bs.F 100,000'
	}),
	link('X-VEL', 'VES', '2021-10-01', 1_000_000, 'A', {
		...OFFICIALS(
			'X-VEL → VES',
			doc(
				've-4553-2021',
				'A partir del 1° de octubre de 2021, se expresará la unidad del sistema monetario de la República Bolivariana de Venezuela, en el equivalente a un millón de bolívares (Bs. 1.000.000) actuales'
			)
		),
		note: 'The “digital bolívar”, worth Bs.S 1,000,000; the code VES was kept'
	}),
	// Syria. The new pound kept the code SYP (X-SYL in PRE_ISO).
	link('X-SYL', 'SYP', '2026-01-01', 100, 'A', {
		...OFFICIALS(
			'X-SYL → SYP',
			doc('sy-293-2025', [
				'وتسحب من التداول ابتداءً من تاريخ 01/01/2026',
				'كل 100 ليرة سورية من العملة القديمة الخاضعة للسحب من التداول تعادل 1 ليرة سورية من العملة الجديدة'
			])
		),
		note: 'The new pound is worth 100 old ones; the code SYP was kept'
	}),
	// North Korea. The won of 2009 kept the code KPW (X-KPL in PRE_ISO).
	link('X-KPL', 'KPW', '2009-11-30', 100, 'B', {
		...WIKI('North Korean won', '2026-12-25'),
		note: 'The new won was worth 100 old ones: 1,000-won notes were exchanged for 10-won notes, up to a limit for each person; the code KPW was kept'
	}),
	// Zimbabwe. The central bank never adopted the code ZWN for the second dollar, and ZWL was used
	// for two dollars, in 2009 and from 2019 (X-ZWN and X-ZWF in PRE_ISO). In between, amounts
	// were in US dollars, which the catalog has as X-USD-ZW so that they follow Zimbabwe's prices.
	link('RHD', 'ZWD', '1980-04-18', 1, 'B', WIKI('Zimbabwean dollar (1980–2009)', '2026-12-03')),
	link(
		'ZWD',
		'X-ZWN',
		'2006-08-01',
		1000,
		'A',
		OFFICIALS(
			'ZWD → X-ZWN',
			doc(
				'zw-si-199-2006',
				'with effect from the 1st August, 2006, to the 21st August, 2006, every financial institution shall exchange old bearer cheques for revalued currency or new bearer cheques at the rate of one thousand dollars of the old bearer cheque for one dollar of the revalued currency or new bearer cheque'
			)
		)
	),
	link(
		'X-ZWN',
		'ZWR',
		'2008-08-01',
		1e10,
		'A',
		OFFICIALS(
			'X-ZWN → ZWR',
			doc(
				'zw-si-109-2008',
				'With effect from the 1st August, 2008, to the 31st January, 2009, every financial institution shall accept old bearer cheques at the rate of ten billion dollars of the old bearer cheque for one dollar of the new currency system'
			)
		)
	),
	link(
		'ZWR',
		'X-ZWF',
		'2009-02-02',
		1e12,
		'B',
		WIKI('Zimbabwean dollar (1980–2009)', '2026-12-03')
	),
	link('X-ZWF', 'X-USD-ZW', '2009-04-12', 250, 'C', {
		source: 'polgeonow-2015',
		citation:
			'Political Geography Now (2015): “Z$250 trillion to $1 USD for 2008-issued notes … and Z$250 to $1 USD for 2009-issued notes”',
		url: POLGEONOW,
		ref: {
			type: 'webpage',
			title: 'The death of the Zimbabwe dollar',
			container: 'Political Geography Now',
			date: '2015-11',
			url: POLGEONOW,
			retrieved: '2026-12-03'
		},
		note: 'What banks paid for old notes in 2015. The dollar had gone out of use in April 2009, at about the same rate'
	}),
	link('X-USD-ZW', 'ZWL', '2019-02-22', 1, 'A', {
		...OFFICIALS(
			'X-USD-ZW → ZWL',
			book(
				'zw-si-33-2019',
				375,
				'shall on and after the effective date be deemed to be values in RTGS dollars at a rate of one-to-one to the United States dollar'
			),
			book(
				'zw-finance-2-2019',
				460,
				'means the 22nd February, 2019, being the date from which Statutory Instrument 33 of 2019 (that introduced the RTGS dollar) took effect'
			)
		),
		note: 'Bank balances in US dollars became Zimbabwean dollars at 1:1, and were soon worth far less. Dollars in cash and in foreign-currency accounts kept their value'
	}),
	link('ZWL', 'ZWG', '2024-04-05', 2498.7242, 'A', {
		...OFFICIALS(
			'ZWL → ZWG',
			book('rbz-review-2024-q2', 5, [
				'On the 5th of April 2024, Reserve Bank of Zimbabwe launched the Zimbabwe Gold (ZiG) currency',
				'conversion factor of 2498.7242 ZW$ to 1 ZiG'
			]),
			book(
				'zw-minister-2024-04-10',
				1,
				'The new currency known as the Zimbabwe Gold (ZiG) became effective on 5th April, 2024'
			)
		),
		note: 'The factor applied to notes and coins from 8 April'
	}),
	// “In 1990, the novo kwanza was introduced … it replaced the kwanza at par”.
	link('AOK', 'AON', '1990-09-25', 1, 'A', {
		...OFFICIALS(
			'AOK → AON',
			book('imf-areaer-1991', 11, 'which replaced the Kwanza at par on September 25, 1990')
		),
		note: 'At par, but only 5% of old notes could be exchanged; the rest went into government securities (Wikipedia, “Angolan kwanza”)'
	}),
	// R-005: the law took effect on publication, 1 July 1995 (art. 10).
	link('AON', 'AOR', '1995-07-01', 1000, 'A', {
		...OFFICIAL(
			'AON → AOR',
			book('angola-lei-4-95', 1, [
				'O Kwanza Reajustado equivale a 1 000 Novos',
				'entra em vigor na data da sua'
			]),
			1
		),
		note: 'The adjusted kwanza became the unit of account when the law was published; old notes circulated while they were exchanged.'
	}),
	// R-020: the prices' ratio, as for X-PLB → PLZ (the user's decision, 2026-12-17). Table 1, p. 249 (read
	// from the page image), converts prices, wages and rents at 4 new leva to 100 old.
	link('BGO', 'BGM', '1952-05-12', 25, 'C', {
		...OFFICIAL(
			'BGO → BGM',
			book('csii-2023', 241, [
				'were converted at 25:1',
				'For individuals’ cash, the ratio of 100:1 was used'
			]),
			241
		),
		note: 'Prices, wages and rents were converted at 25 old leva to 1 new (used here, so prices run on); people’s cash was exchanged at 100 to 1, and savings at 25 to 100'
	}),
	link('BGM', 'BGL', '1962-01-01', 10, 'A', {
		...OFFICIALS(
			'BGM → BGL',
			doc(
				'bnb-dates',
				'От 1 януари 1962 г. намиращите се в обращение пари са заменени с нови в съотношение 10:1.'
			)
		)
	}),
	link(
		'BOL',
		'BOP',
		'1963-01-01',
		1000,
		'A',
		OFFICIALS(
			'BOL → BOP',
			doc('bo-6161-1962', [
				'Un “Peso Boliviano” equivale a un mil bolivianos',
				'A partir del primero de enero de 1963, los actos y datos relativos a moneda boliviana o que hagan referencia a ella, se expresarán en la nueva unidad monetaria.'
			])
		)
	),
	link(
		'BOP',
		'BOB',
		'1987-01-01',
		1_000_000,
		'A',
		OFFICIALS(
			'BOP → BOB',
			doc(
				'bo-901-1986',
				'a partir del primero de enero de 1987. Un BOLIVIANO tendrá una paridad equivalente a un millón de pesos bolivianos'
			)
		)
	),
	link('BRZ', 'BRB', '1967-02-13', 1000, 'A', {
		...OFFICIALS('BRZ → BRB', doc('bcb-reforms', 'Cr$1000 = NCr$1 (with "centavos") - 02.13.1967')),
		note: 'Resolution 47 of 8 February 1967'
	}),
	// R-005: in force on publication in the Diário Oficial of 28 February 1986 (the Senate's record).
	link('BRB', 'BRC', '1986-02-28', 1000, 'A', {
		...OFFICIAL(
			'BRB → BRC',
			doc('br-dl-2283-1986', [
				'O cruzeiro corresponde a um milésimo do cruzado',
				'Este decreto-lei entra em vigor na data de sua publicação'
			])
		),
		note: 'Decree-Law 2,283 of 27 February 1986, in force on its publication in the Diário Oficial of 28 February'
	}),
	link('BRC', 'BRN', '1989-01-15', 1000, 'A', {
		...OFFICIALS(
			'BRC → BRN',
			doc('bcb-reforms', [
				'Cz$ 1000 = NCz$1 (with "centavos") - 01.16.1989',
				'dated 01.15.1989 (D.O.U. , 01.16.89)'
			])
		),
		note: 'Provisional Measure 32 of 15 January 1989, published on 16 January'
	}),
	link('BRN', 'BRE', '1990-03-16', 1, 'A', {
		...OFFICIALS(
			'BRN → BRE',
			doc('bcb-reforms', [
				'(with "centavos") - 03.16.1990',
				're-established the denomination "CRUZEIRO" for the currency, with one "cruzeiro" corresponding to one "cruzado novo".'
			])
		),
		note: 'Renamed at par'
	}),
	link(
		'BRE',
		'BRR',
		'1993-08-01',
		1000,
		'A',
		OFFICIALS(
			'BRE → BRR',
			doc(
				'bcb-reforms',
				'effective as of 08.01.93, substituting the "Cruzeiro" with equivalence of one "cruzeiro real" to one thousand "cruzeiros"'
			)
		)
	),
	link(
		'BRR',
		'BRL',
		'1994-07-01',
		2750,
		'A',
		OFFICIALS(
			'BRR → BRL',
			doc(
				'bcb-reforms',
				'instituted the "REAL" as the monetary system unit, effective as of 07.01.1994, with equivalence of CR$ 2.750,00'
			),
			doc(
				'br-9069-1995',
				'A paridade entre o REAL e o Cruzeiro Real, a partir de 1º de julho de 1994, será igual à paridade entre a Unidade Real de Valor - URV e o Cruzeiro Real fixada pelo Banco Central do Brasil para o dia 30 de junho de 1994.'
			)
		)
	),
	link(
		'CLE',
		'CLP',
		'1975-09-29',
		1000,
		'A',
		OFFICIALS(
			'CLE → CLP',
			doc(
				'cl-1123-1975',
				'A partir del 29 de septiembre de 1975, la unidad monetaria de Chile será el "peso" cuyo valor y poder liberatorio será igual a un mil escudos de la moneda en actual circulación.'
			)
		)
	),
	link(
		'ECS',
		'USD',
		'2000-03-13',
		25_000,
		'A',
		OFFICIALS(
			'ECS → USD',
			book(
				'ec-2000-4',
				2,
				'a una relación fija e inalterable de veinticinco mil sucres por cada dólar'
			),
			book(
				'ec-2000-4',
				55,
				'La presente Ley entrará en vigencia a partir de la fecha de su publicación en el Registro Oficial.'
			)
		)
	),
	link('GEK', 'GEL', '1995-10-02', 1_000_000, 'A', {
		...OFFICIALS(
			'GEK → GEL',
			book('svobodnaya-gruzia-1995-100', 3, [
				'Со 2 октября 1995 года объявить единственным законным платежным средством на всей территории республики и ввести в обращение новую национальную валюту',
				'Курс обмена купонов на лари определить соотношением 1.000.000 (один миллион) купонов: 1 (один) лари'
			]),
			doc(
				'ge-nbg-lari-30',
				'October 2, 1995, when the Lari was declared the sole legal tender across the entire territory of Georgia'
			)
		),
		note: 'Coupons were exchanged from 25 September; the lari was the only legal tender from 2 October'
	}),
	// R-005: the Annual Report gives 1 July and the ratio (p. 70) and the cash issue on 3 July (p. 33).
	link('GHC', 'GHS', '2007-07-01', 10_000, 'A', {
		...OFFICIAL(
			'GHC → GHS',
			book(
				'bog-ar-2007',
				70,
				'denominated the currency with effect from 1 July 2007 by exchanging ¢10,000.00 (Ten Thousand Cedis) for GH¢1.00 (One Ghana Cedi)'
			),
			70
		),
		note: 'The new notes and coins were issued on 3 July (Annual Report, p. 33); the old ones stayed in use to the end of 2007.'
	}),
	// Wikipedia says the franc returned "in 1985"; ISO withdrew the syli in February 1986.
	// Liganda: "Presidential decree [No. 4] on the currency reform" of 3 January 1986, new notes from
	// 6 January, the syli demonetised on 28 January; "Transition 1 : 1". ISO List Three withdraws GNS
	// in February 1986. Wikipedia ("Guinean franc") dates the franc's return to 1985, which neither has.
	link('GNS', 'GNF', '1986-01-06', 1, 'A', {
		...OFFICIALS(
			'GNS → GNF',
			book(
				'imf-areaer-1987',
				243,
				'January 6. The official exchange rate (first window) was changed from GS 24.6853 = SDR 1 to GF 300 = US$1, with the Guinean franc (GF) replacing the Guinean Syli (GS) at par.'
			)
		),
		note: 'At par, by the decree of 3 January 1986; the syli was demonetised on 28 January',
		seeAlso: [
			{
				type: 'webpage',
				title: 'Monetary history: Guinea',
				container: 'Liganda',
				url: LIGANDA_GN,
				retrieved: '2026-12-05'
			},
			ISO_LIST3('GNS, Syli, withdrawn 1986-02').ref
		]
	}),
	link('GQE', 'XAF', '1985-01-01', 4, 'A', {
		...OFFICIALS(
			'GQE → XAF',
			book(
				'imf-areaer-1986',
				10,
				'the ekwele was withdrawn from circulation on January 1, 1985, and was replaced by the CFA franc issued by the Bank of Central African States, at the rate of Bipk. 4 for one CFA franc'
			)
		),
		note: 'Wikipedia has the country enter the franc zone on 2 January 1985; three IMF reports give the 1st'
	}),
	link(
		'GWP',
		'XOF',
		'1997-05-02',
		65,
		'A',
		OFFICIALS(
			'GWP → XOF',
			book(
				'imf-areaer-1998',
				388,
				'The CFA franc, issued by the BCEAO, replaced the Guinea-Bissau peso beginning May 2, 1997. The Guinea-Bissau peso was converted into the CFA franc at the rate of PG 65 per CFAF 1 during May 2-July 31, 1997.'
			)
		)
	),
	link('GWE', 'GWP', '1976-02-28', 1, 'A', {
		...OFFICIALS(
			'GWE → GWP',
			book(
				'bceao-wamu-2',
				554,
				'On 28 February 1976 it brought the national currency of Guinea-Bissau into circulation, the "Peso" (PG) whose parity was 1 Peso= 1 Portuguese Escudo.'
			)
		),
		note: 'At par with the Portuguese escudo'
	}),
	link(
		'HRD',
		'HRK',
		'1994-05-30',
		1000,
		'A',
		OFFICIALS(
			'HRD → HRK',
			doc('hr-nn-37-1994-685', 'obavljat će se u omjeru 1000 hrvatskih dinara za jednu kunu.'),
			book(
				'imf-areaer-1995',
				135,
				'May 30. The kuna replaced the Croatian dinar as the national currency at the ratio of 1 kuna for 1,000 Croatian dinars.'
			)
		)
	),
	link('ILP', 'ILR', '1980-02-24', 10, 'A', {
		...OFFICIALS(
			'ILP → ILR',
			doc('il-boi-currency-system', [
				'From February 24, 1980:',
				'One Sheqel (IS) = 10 Israeli pounds'
			]),
			book(
				'imf-areaer-1981',
				11,
				'In February 1980 Israel introduced a new national currency, the shekel, equivalent to ten times the Israel pound'
			)
		)
	}),
	link(
		'ILR',
		'ILS',
		'1985-09-04',
		1000,
		'A',
		OFFICIALS(
			'ILR → ILS',
			doc(
				'boi-new-sheqel',
				'On September 4, 1985 the new sheqel, equal to 1,000 old sheqalim, became the currency of Israel.'
			)
		)
	),
	link(
		'ISJ',
		'ISK',
		'1981-01-01',
		100,
		'A',
		OFFICIALS(
			'ISJ → ISK',
			book('imf-areaer-1982', 221, [
				'On January 1, 1981 a new monetary unit',
				'equivalent to 100 old kronur'
			])
		)
	),
	link(
		'KRO',
		'KRH',
		'1953-02-15',
		100,
		'A',
		OFFICIALS(
			'KRO → KRH',
			doc(
				'bok-1953',
				'the Currency Reform was carried out on February 15, 1953, on a 100-won to one hwan basis.'
			)
		)
	),
	link(
		'KRH',
		'KRW',
		'1962-06-10',
		10,
		'A',
		OFFICIALS(
			'KRH → KRW',
			doc('bok-1962', [
				'Another Currency Reform was carried out on June 10, 1962',
				'New won-denominated currency, which had a face value ten times higher than that of the hwan-denominated currency'
			])
		)
	),
	link(
		'LTT',
		'LTL',
		'1993-06-25',
		100,
		'A',
		OFFICIALS(
			'LTT → LTL',
			book('imf-areaer-1994', 297, [
				'On June 25, 1993, the litas was introduced',
				'The talonas was converted into litas at the rate of 100:1.'
			])
		)
	),
	link(
		'LVR',
		'LVL',
		'1993-03-05',
		200,
		'A',
		OFFICIALS(
			'LVR → LVL',
			doc(
				'lv-transition',
				'with the conversion of 1 lats for 200 Latvian rubles. The first 5 lats notes were put into circulation on March 5, 1993.'
			)
		)
	),
	// R-100: the IMF's report dates the dirham a year before Wikipedia (16 October 1960), on the same
	// day and month; the user chose the IMF's year (2026-12-16).
	link('MAF', 'MAD', '1959-10-16', 100, 'A', {
		...OFFICIAL(
			'MAF → MAD',
			book('imf-ar-1960', 124, [
				'On October 16, 1959, a par value of 5.06049 dirhams per U.S. dollar was agreed for the currency of Morocco.',
				'The dirham is a new currency unit, equal to 100 Moroccan francs'
			]),
			124
		),
		note: 'Wikipedia dates the dirham’s introduction 16 October 1960; its coins came in 1960.'
	}),
	link(
		'MDC',
		'MDL',
		'1993-11-29',
		1000,
		'A',
		OFFICIALS(
			'MDC → MDL',
			book(
				'imf-areaer-1994',
				333,
				'the Moldovan leu, was introduced on November 29, 1993 at the conversion rate of 1,000 Moldovan rubles to 1 leu.'
			)
		)
	),
	link('MGF', 'MGA', '2005-01-01', 5, 'A', {
		...OFFICIALS(
			'MGF → MGA',
			doc('aacb-madagascar', [
				'Depuis le 31 juillet 2003, l’unité monétaire malgache est devenue l’ARIARY (Ariary = 5 Francs malgaches)',
				'le basculement définitif vers l’Ariary fut opéré le 1er Janvier 2005'
			]),
			book(
				'mg-circ-2005-001',
				20,
				'Aux termes du Décret n° 2003-781 du 08 juillet 2003, le passage à l’Ariary scriptural est fixé au 01 janvier 2005.'
			)
		),
		note: 'The ariary was the unit from 31 July 2003; accounts changed on 1 January 2005'
	}),
	link('MKN', 'MKD', '1993-05-10', 100, 'A', {
		...OFFICIALS(
			'MKN → MKD',
			book(
				'mk-nbrm-1993',
				15,
				'When definite banknotes and coins were put in circulation on May 10,1993, the reduction of denar value in ratio 100:1 was realized'
			)
		),
		note: 'The larger value coupons stayed legal tender until August and November 1993, at a hundredth of their face value'
	}),
	link('MLF', 'XOF', '1984-06-01', 2, 'A', {
		...OFFICIAL(
			'MLF → XOF',
			book('bceao-wamu-2', 549, [
				'as from 1 June 1984, the Malian Franc issued by the Central Bank of Mali stands demonetized',
				'= 2 Malian Francs was maintained'
			]),
			549
		),
		note: 'Malian francs could still be changed at banks for a time after 1 June.'
	}),
	// R-113: the act fixes the new division and leaves the day to a notice in the Gazette, which wasn't found.
	link('MTP', 'MTL', '1972-05-16', 1, 'B', {
		...OFFICIALS(
			'MTP → MTL',
			book('mt-act-20-1971', 6, [
				'The unit of currency in Malta shall be the Malta pound',
				'pound shall be divided into one hundred cents, each cent being divided into ten mils'
			]),
			doc('um-muniti-1972', "ta' Mejju 1972 saret l-ewwel bidla ufficjali")
		),
		// R-069: the catalog's MTP ends and MTL starts in 1968, where the World Bank's rates under MTL
		// begin (the Central Bank of Malta opened on 17 April 1968); this link is the decimalisation.
		note: 'The same currency at par. Malta decimalised on 16 May 1972: the pound, until then 20 shillings of 12 pence, became 100 cents of 10 mils. In Maltese the act already calls it the lira. The catalog starts the lira in 1968, where the World Bank’s rates for it begin, so the rates for 1968–1971 are the pound’s, under the lira’s code; nothing converts differently.'
	}),
	// R-113: a change of name on 1 July 1981 (IMF); ISO listed the rupee's code until December 1989.
	link('MVP', 'MVR', '1981-07-01', 1, 'A', {
		...OFFICIALS(
			'MVP → MVR',
			book('imf-areaer-1982', 292, 'which replaced the Maldivian rupee on July 1, 1981'),
			book(
				'imf-areaer-1982',
				14,
				'On July 1 Maldives notified the Fund that the official name of its currency was changed from the rupee to the rufiyaa'
			)
		),
		note: 'A change of name: the same unit. ISO 4217 kept the rupee’s code, MVQ, until December 1989'
	}),
	link(
		'MXP',
		'MXN',
		'1993-01-01',
		1000,
		'A',
		OFFICIALS(
			'MXP → MXN',
			book('banxico-monedas', 10, 'equivalente a 1,000 pesos de la unidad anterior'),
			book('banxico-monedas', 40, 'El presente Decreto entrará en vigor el 1º de enero de 1993')
		)
	),
	link(
		'MZE',
		'MZM',
		'1980-06-16',
		1,
		'A',
		OFFICIALS(
			'MZE → MZM',
			book('mz-lei-3-1980', 14, [
				'partir do dia 16 de',
				'Assim, por cada Escudo',
				'pago um Metical'
			])
		)
	),
	link(
		'PES',
		'PEI',
		'1985-02-01',
		1000,
		'A',
		OFFICIALS(
			'PES → PEI',
			book('imf-areaer-1986', 415, [
				'equivalent to 1,000 soles (i.e., I/. 1 = S/. 1,000)',
				'February 1. In replacement of the sol, a new monetary unit'
			])
		)
	),
	link(
		'PEI',
		'PEN',
		'1991-07-01',
		1_000_000,
		'A',
		OFFICIALS(
			'PEI → PEN',
			book('pe-25295-1990', 1, 'millón de intis por'),
			book(
				'imf-areaer-1992',
				381,
				'replaced the Peruvian inti effective July 1, 1991 at a conversion rate of S/. 1 per I/. 1 million.'
			)
		)
	),
	link(
		'PLZ',
		'PLN',
		'1995-01-01',
		10_000,
		'A',
		OFFICIALS(
			'PLZ → PLN',
			book('pl-du-1994-386', 1, [
				'będzie miała wartość równą 10000 starych złotych',
				'Poczynając od dnia 1 stycznia 1995 r.'
			])
		)
	),
	link(
		'ROL',
		'RON',
		'2005-07-01',
		10_000,
		'A',
		OFFICIALS(
			'ROL → RON',
			doc('ro-348-2004', [
				'La data de 1 iulie 2005, moneda naţională a României, leul, va fi denominată astfel încât 10.000 lei vechi',
				'vor fi preschimbaţi pentru 1 leu nou'
			])
		)
	),
	link('SUR', 'RUR', '1992-01-01', 1, 'B', { ...WIKI('Russian ruble'), note: 'At par' }),
	link('SDP', 'SDD', '1992-03', 10, 'B', {
		...WIKI('Sudanese dinar'),
		seeAlso: ALSO(
			'SDP → SDD',
			book(
				'sd-cbos-museum',
				6,
				'In March, 1992, the dinar currency was issued, at that time, one dinar equal to 10 pounds, and it circulated alongside the pound until 1998.'
			),
			book('sd-cbos-2007', 3, 'one Sudanese dinar (i.e. ten old Sudanese pounds)')
		),
		note: 'The central bank gives the month, March 1992, and no day; Wikipedia has 8 June'
	}),
	link('SDD', 'SDG', '2007-01-10', 100, 'A', {
		...OFFICIALS(
			'SDD → SDG',
			book('sd-cbos-2007', 5, 'The pound will be introduced on 10/01/2007 AD'),
			book('sd-cbos-2007', 3, 'One Sudanese pound equals one hundred Sudanese dinars')
		),
		note: 'The dinar stayed legal tender beside the pound until 30 June 2007'
	}),
	link('SRG', 'SRD', '2004-01-01', 1000, 'A', {
		...OFFICIALS(
			'SRG → SRD',
			book('sr-sb-2003-89', 1, [
				'vastgesteld op: 1 dollar = 1000 gulden',
				'munt geacht op 1 januari 2004 van rechtswege te zijn vernoemd tot de dollar'
			])
		),
		note: 'Coins and the currency notes of 1 and 2½ guilders kept their face value, and so became dollars'
	}),
	link(
		'SVC',
		'USD',
		'2001-01-01',
		8.75,
		'A',
		OFFICIALS(
			'SVC → USD',
			book(
				'sv-201-2000',
				2,
				'a razón de ocho colones setenta y cinco centavos por dólar de los Estados Unidos de América'
			),
			book(
				'sv-201-2000',
				8,
				'El presente Decreto entrará en vigencia el día primero de enero del año dos mil uno'
			)
		)
	),
	link(
		'TRL',
		'TRY',
		'2005-01-01',
		1_000_000,
		'A',
		OFFICIALS(
			'TRL → TRY',
			book('tr-5083-2004', 1, 'birmilyon Türk Lirası (1.000.000 TL) eşittir bir Yeni Türk Lirası')
		)
	),
	link(
		'UAK',
		'UAH',
		'1996-09-02',
		100_000,
		'A',
		OFFICIALS(
			'UAK → UAH',
			doc('ua-762-1996', [
				'за курсом 100000 карбованців на 1 гривню',
				'Національному банку України з 2 вересня 1996 року випустити в обіг банкноти'
			])
		)
	),
	link('UGS', 'UGX', '1987-05-15', 100, 'A', {
		...OFFICIALS(
			'UGS → UGX',
			book(
				'imf-areaer-1988',
				493,
				'On May 15, 1987 a new Uganda shilling was introduced, with one new shilling replacing 100 old shillings.'
			),
			book(
				'wb-uganda-1987',
				10,
				'the May 15th announcement included: (a) a currency reform under which one new Uganda shilling would be equivalent to 100 old Uganda shillings'
			)
		),
		note: 'The reform of 15 May 1987'
	}),
	link(
		'UYP',
		'UYU',
		'1993-03-01',
		1000,
		'A',
		OFFICIALS(
			'UYP → UYU',
			doc(
				'uy-636-1992',
				'A partir del 1º de marzo de 1993 la unidad monetaria nacional será el "peso uruguayo", equivalente a N$ 1.000 (mil nuevos pesos).'
			)
		)
	),
	link(
		'VNN',
		'VND',
		'1985-09-14',
		10,
		'A',
		OFFICIALS(
			'VNN → VND',
			book(
				'imf-areaer-1986',
				15,
				'with effect from September 14, to issue new dong and to withdraw old dong from circulation. The new dong has a value equal to ten of the old dong.'
			)
		)
	),
	link('ZRZ', 'ZRN', '1993-10-22', 3_000_000, 'A', {
		...OFFICIALS(
			'ZRZ → ZRN',
			book(
				'imf-areaer-1994',
				563,
				'October 22. A new monetary unit, the new zaire, was introduced. It is divided into 100 parts, called new likuta (singular) or new makuta (plural). Its value is equal to 3 million old zaires.'
			)
		),
		note: 'ISO 4217 Amendment 67: "The New Zaire is effective from October 22, 1993; the old Zaire will run in parallel for a month."'
	}),
	link(
		'ZRN',
		'CDF',
		'1998-06-30',
		100_000,
		'A',
		OFFICIALS(
			'ZRN → CDF',
			book(
				'imf-areaer-1999',
				229,
				'On June 30, 1998, the Democratic Republic of the Congo introduced a new currency, the Congo franc. The Congo franc was introduced at a rate of CGF 1 to NZ 100,000'
			)
		)
	),
	// R-024: Poland's chain through two wars. Each exchange was limited, so these are shown but not
	// used to convert (as the Deep Research report of 2026-12-09 advised for restricted exchanges);
	// conversions go through each currency's own rates.
	link('X-LKR', 'INR', '1836-09-26', 4 / 3, 'C', {
		...WIKI('Ceylonese rixdollar', '2026-12-17'),
		informational: true,
		note: 'From the Governor’s Minute of 26 September 1836 the Company’s rupee, rated at 2s, was Ceylon’s standard coin, with “a few silver rix-dollars rated at 1 s. 6 d.” still circulating (Chalmers 1893, p. 356): 1⅓ rix-dollars to the rupee (derived).'
	}),
	link('X-DEG', 'X-PGM', '1884', 1, 'B', {
		...WIKI('New Guinean mark', '2026-12-17'),
		informational: true,
		alongside: true,
		note: 'The colony used German money, its own coins from 1894 at par: “It was equal to the German Mark, which was also legal tender in the colony.”'
	}),
	link('X-PGM', 'X-PGP', '1915', 20.43, 'D', {
		...WIKI('New Guinean mark', '2026-12-17'),
		informational: true,
		note: '“In 1915, the Mark was replaced by the Australian pound”, at a rate no source read gives. 20.43 marks to the pound is the gold par of the mark and sterling, the Australian pound being at par with sterling (derived).'
	}),
	link('X-VIR', 'X-VID', '1849', 1.5625, 'C', {
		...WIKI('Danish West Indian daler', '2026-12-17'),
		note: '“The daler replaced the rigsdaler in 1849”, at 100 rigsdaler to 64 daler: Sømod, Mønter fra Dansk Vestindien (danskmoent.dk), “100 rigsdaler vestindisk kurant = 64 dalere (dollars)”; 1.5625 to one (derived).'
	}),
	link('X-DEP', 'X-PLM', '1917', 1, 'B', {
		...WIKI('Polish marka', '2026-11-30'),
		informational: true,
		note: 'The Polish marka was created “equivalent to the German mark” in December 1916 and from 1917 replaced the four currencies used in occupied Poland: the rouble, the Papiermark, the ostrubel and the krone. The Papiermark went on in Germany. The ostrubel, worth 2 marks, gave way to the marka on 14 April 1917 (Wikipedia, “German ostruble”, as archived in July 2022); the rouble’s and the krone’s rates are not known.'
	}),
	// Soviet roubles circulated in Poland in 1944–45 at par with the złoty, the pre-war parity.
	link('X-SUB', 'X-PLB', '1945', 1, 'B', {
		...OFFICIALS(
			'X-SUB → X-PLB',
			book('fed-rfd-37-1946', 15, ['and was again withdrawn from circulation']),
			read(
				'Institute of National Remembrance (2022), “The meaning of the term ‘liberation’ in Soviet and Russian narratives on the Second World War”',
				'https://eng.ipn.gov.pl/en/news/9575,The-meaning-of-the-term-liberation-in-Soviet-and-Russian-narratives-on-the-Secon.html',
				'after expelling the Germans, the Red Army'
			)
		),
		informational: true,
		note: 'Both stood at 5.30 to the dollar before the war. Soviet roubles “introduced at par with the zloty” after the Red Army drove out the Germans were withdrawn at that rate in 1945 (Federal Reserve, Review of Foreign Developments no. 37).'
	}),
	link('X-PLL', 'X-PLG', '1940-04-08', 1, 'B', {
		...WIKI('Polish złoty', '2026-11-30'),
		informational: true,
		note: 'Under the occupation the Emissary Bank in Kraków overstamped the 1924–39 notes from May 1940 and issued its own, at 2 złoty to the Reichsmark; how much each person could exchange was limited.'
	}),
	link('X-PLG', 'X-PLB', '1945-01-10', 1, 'A', {
		...OFFICIAL(
			'X-PLG → X-PLB',
			book('pl-du-1945-2', 2, ['po kursie jeden', 'do jednego na rzecz']),
			2
		),
		informational: true,
		note: 'The occupation notes stopped being legal tender on 10 January 1945 and were exchanged one to one for National Bank of Poland notes, but only up to set amounts (500 złoty for most individuals); the rest stayed on deposit.'
	}),
	// R-095: the Croatian kuna, between Yugoslavia's dinars.
	link('X-YUA', 'X-HRN', '1941-07-26', 1, 'B', {
		...WIKI('Independent State of Croatia kuna', '2026-12-16'),
		informational: true,
		note: 'The kuna replaced the Yugoslav dinar at par in the Independent State of Croatia, and was pegged at 20 to the Reichsmark.'
	}),
	link('X-HRN', 'X-YUF', '1945-06-30', 40, 'B', {
		...OFFICIAL(
			'X-HRN → X-YUF',
			book('lon-yearbook-1942-44', 202, ['Neditch', 'Kuna 40', 'Leva 10']),
			202
		),
		informational: true,
		note: 'The new Yugoslavia’s dinar was set in April 1945 at 40 kunas (and 20 Serbian dinars, 10 leva, 3.33 lire, 1 pengő); the kunas were withdrawn from 30 June to 9 July 1945 (Wikipedia, “Independent State of Croatia kuna”). Each converts by its own value, not through this link.'
	}),
	// R-095: the Serbian dinar of the occupation, between Yugoslavia's dinars, and what the dinar
	// became in the parts of Yugoslavia annexed or occupied by Italy, Hungary and Germany (Lemkin).
	link('X-YUA', 'X-RSO', '1941-05-29', 1, 'B', {
		...WIKI('Serbian dinar', '2026-12-16'),
		informational: true,
		note: 'The Serbian National Bank, set up by the German military commander on 29 May 1941, exchanged the Yugoslav dinar notes (and the German Reich Credit Institutes’ notes; Lemkin 1944, p. 250) for its own Serbian dinars, at par, pegged at 20 to the Reichsmark.'
	}),
	link('X-RSO', 'X-YUF', '1944', 20, 'B', {
		...OFFICIAL('X-RSO → X-YUF', book('lon-yearbook-1942-44', 202, ['Neditch', 'Kuna 40']), 202),
		informational: true,
		note: 'Replaced from late 1944 by the Yugoslav dinar of the Partisans, set in April 1945 at 20 Serbian (“Neditch”) dinars to the dinar. Each converts by its own value, not through this link.'
	}),
	// R-095: the karbovanets replaced the Soviet rouble at par in the Reichskommissariat Ukraine.
	link('X-SUB', 'X-UAO', '1942-07-06', 1, 'C', {
		...WIKI('Karbovanets', '2026-12-17'),
		informational: true,
		note: 'The Central Bank of Ukraine at Rivne exchanged Soviet roubles for karbovanets at par from 6 to 25 July 1942 (Bronnert, Geldscheine-Online); Soviet notes above 5 roubles had to be surrendered, against receipts never paid (German Wikipedia, “Karbowanez”). After retaking Ukraine in 1944 the Soviet authorities annulled the karbovanets, and its holders were prosecuted as collaborators. Each converts by its own value, not through this link.'
	}),
	link('X-YUA', 'ITL', '1941-04-16', 100 / 30, 'B', {
		...LEMKIN('X-YUA → ITL', 577, [
			'Proclamation of the Duce on Regulations concerning Payments to be Made in the Occupied Yugoslav Territory',
			'100 dinari are equivalent to 30 Italian lire.'
		]),
		informational: true,
		note: 'In the parts of Yugoslavia occupied by Italy, Mussolini’s proclamations of 16 and 24 April 1941 fixed 30 lire to 100 dinars; in Montenegro, from 6 October 1941, dinars were exchanged at 38 lire to 100 (Lemkin, p. 248). Shown for those regions only; each converts by its own value, not through this link.'
	}),
	link('X-YUA', 'BGO', '1941-04', 1 / 1.6, 'B', {
		...OFFICIAL('X-YUA → BGO', book('lon-yearbook-1941-42', 186, 'Lev 1.60 (1.94)'), 186),
		informational: true,
		note: 'In the parts of Yugoslavia annexed by Bulgaria, the dinar was fixed at 1.60 leva in April 1941 (the last official rate had been 1.94), and replaced by the lev; Lemkin (1944, p. 264) did not know the rate. Shown for those regions only; each converts by its own value, not through this link.'
	}),
	// R-079: the occupation yuans' redemption into the fabi after Japan's surrender.
	link('X-CNF', 'X-CNU', '1945', 5, 'C', {
		...WIKI('History of Chinese currency', '2026-12-16'),
		informational: true,
		note: 'After Japan’s surrender the Federal Reserve Bank of China’s yuan, issued in Peking from 1938, was exchanged for the Nationalist fabi: “The FRB yuan was replaced by Kuomintang fabi in 1945 at 5 FRB yuan = 1 fabi.” Each converts by its own value, not through this link.'
	}),
	link('X-CNN', 'X-CNU', '1945', 200, 'C', {
		...WIKI('History of Chinese currency', '2026-12-16'),
		informational: true,
		note: 'The Central Reserve Bank’s yuan of the Wang Jingwei regime was exchanged for the Nationalist fabi after the war: “the collaborationist regime’s currency was also replaced by the Nationalist fabi at 200 CRB yuan = 1 fabi.” Each converts by its own value, not through this link.'
	}),
	// R-095: the Central Reserve Bank's yuan, at par with the Chinese yuan it was issued beside.
	link('X-CNU', 'X-CNN', '1941-01-06', 1, 'B', {
		...OFFICIAL(
			'X-CNU → X-CNN',
			book('lon-yearbook-1941-42', 186, ['Nanking yuan = Yen 0.25', 'Chungking yuan 1']),
			186
		),
		informational: true,
		note: 'The Central Reserve Bank opened in Nanking on 6 January 1941, in Japanese-occupied China, and its yuan stood at one Chinese (Chungking) yuan, 0.25 yen, in December 1941. Shown for the occupied regions only; each converts by its own value, not through this link.'
	}),
	link('X-YUA', 'X-HUP', '1941-07-12', 10, 'B', {
		...LEMKIN('X-YUA → X-HUP', 263, [
			'Serbian dinar notes and coins ceased to be legal tender on July 12, 1941',
			'The exchange rate was established of 1 pengő to 10 dinars.'
		]),
		informational: true,
		note: 'In the parts of Yugoslavia annexed by Hungary, dinars stopped being legal tender on 12 July 1941 and were exchanged at 10 to the pengő. Shown for those regions only; each converts by its own value, not through this link.'
	}),
	link('X-YUA', 'X-DER', '1941-06-01', 20, 'B', {
		...LEMKIN('X-YUA → X-DER', 584, [
			'The rate of conversion shall be as follows: 1 dinar equals 0.05 Reichsmark.'
		]),
		informational: true,
		note: 'In the parts of Slovenia annexed by Germany (Carinthia and Carniola), the Reichsmark became legal tender on 1 June 1941, at 0.05 Reichsmark to the dinar; dinars stopped being legal tender after 15 June. Shown for those regions only; each converts by its own value, not through this link.'
	}),
	// R-095: the occupation's official rate in Hong Kong; the yen converts by the 1948 ordinance's scale
	// (sources/hongkong-occupation.ts), far below it.
	link('HKD', 'X-HKJ', '1941-12-26', 2, 'C', {
		...WIKI('Japanese military currency (1937–1945)', '2026-12-17'),
		informational: true,
		note: 'The military yen became Hong Kong’s legal tender on 26 December 1941, at 2 Hong Kong dollars to the yen; the rate was changed to 4 to 1 in 1942, and the yen became the only legal tender in June 1943. Hong Kong’s own law of 1948 valued it far lower for settling debts, and the app converts by that; not through this link.'
	}),
	// R-095: the korunas of the Protectorate and of Slovakia, between Czechoslovakia's two. The
	// pre-war koruna's own link to the post-war one (older-currencies.ts) is the one that converts.
	link('X-CSO', 'X-CZB', '1939-03-15', 1, 'B', {
		...WIKI('Bohemian and Moravian koruna', '2026-12-16'),
		informational: true,
		note: 'The Protectorate’s koruna replaced the Czechoslovak koruna at par, and was pegged at 10 to the Reichsmark.'
	}),
	link('X-CSO', 'X-SKS', '1939-03-14', 1, 'B', {
		...WIKI('Slovak koruna (1939–1945)', '2026-12-16'),
		informational: true,
		note: 'The Slovak koruna replaced the Czechoslovak koruna at par, and kept its parity of 11.62 to the Reichsmark. The Protectorate’s koruna, set at 10, was worth 1.162 Slovak ones from 1 October 1940.'
	}),
	link('X-CZB', 'X-CSR', '1945-11-01', 1, 'A', {
		...OFFICIALS(
			'X-CZB → X-CSR',
			doc('cs-91-1945', [
				'Měnovou jednotkou na celém území Československé republiky je počínajíc dnem 1. listopadu 1945 československá koruna',
				'Československá koruna nahrazuje v poměru 1 : 1 dosavadní korunové měnové jednotky (Kč, K, Ks) ve všech právních poměrech'
			])
		),
		informational: true,
		note: 'The decree has the new koruna replace “the existing koruna units (Kč, K, Ks)” at 1:1 in all legal relations. Notes and deposits were blocked and released only in part.'
	}),
	link('X-SKS', 'X-CSR', '1945-11-01', 1, 'A', {
		...OFFICIALS(
			'X-SKS → X-CSR',
			doc('cs-91-1945', [
				'Měnovou jednotkou na celém území Československé republiky je počínajíc dnem 1. listopadu 1945 československá koruna',
				'Československá koruna nahrazuje v poměru 1 : 1 dosavadní korunové měnové jednotky (Kč, K, Ks) ve všech právních poměrech'
			])
		),
		informational: true,
		note: 'The decree has the new koruna replace “the existing koruna units (Kč, K, Ks)” at 1:1 in all legal relations. Notes and deposits were blocked and released only in part.'
	}),
	// R-024: the act's art. 5 exchanged notes at 100:1, art. 9 converted sums in laws at 100:3, and the
	// Council of Ministers' instructions of 28 October 1950 (Monitor Polski A-117, items 1451–1452)
	// wages and prices at 100:3. As with X-DER → DEM, the prices' ratio is used.
	link('X-PLB', 'PLZ', '1950-10-30', 100 / 3, 'C', {
		...OFFICIAL(
			'X-PLB → PLZ',
			doc('pl-du-1950-459', [
				'według stosunku 100 złotych dotychczasowych równe 1 złotemu',
				'ulegają przeliczeniu z mocy prawa według stosunku 100 złotych dotychczasowych równe 3 złotym'
			])
		),
		note: 'Prices, wages and sums in laws were converted at 100 old złoty to 3 new (used here, so prices run on); banknotes were exchanged at 100 to 1'
	}),
	// R-005: prices, wages and accounts in new lek from 16 August.
	link('ALK', 'ALL', '1965-08-16', 10, 'A', {
		...OFFICIAL(
			'ALK → ALL',
			book('bank-of-albania-history', 89, [
				'u realizua nga data 16 gusht',
				'në përpjesëtim 10 lekë të vjetra me 1 lek të ri, pa asnjë kufizim'
			]),
			89
		),
		note: 'Prices, wages, pensions and accounts were reckoned in the new lek from 16 August 1965.'
	}),
	link('CSK', 'CZK', '1993-02-08', 1, 'A', {
		...OFFICIALS(
			'CSK → CZK',
			doc(
				'cz-60-1993',
				'Nominální hodnota závazků a pohledávek vyjádřená v korunách československých se ke dni oddělení měny přepočte na koruny české v poměru jedna ku jedné.'
			),
			doc(
				'cz-61-1993',
				'Měna České republiky se dnem 8. února 1993 odděluje od československé měny.'
			)
		),
		primarySuccessor: true
	}),
	// The Yugoslav dinar's redenominations, the currencies that replaced it as the federation broke
	// up, and Bosnia's dinars. The line to Serbia's dinar is the one
	// used to convert; the others from YUN are shown only.
	link(
		'X-YUF',
		'YUD',
		'1966-01-01',
		100,
		'A',
		OFFICIALS(
			'X-YUF → YUD',
			book(
				'imf-ar-1966',
				123,
				'with effect from January 1, 1966, a new monetary unit, also called the dinar, would be introduced to become the legal unit of currency and proposed a par value for the new dinar equivalent to 100 former dinars.'
			)
		)
	),
	link(
		'YUD',
		'YUN',
		'1990-01-01',
		10_000,
		'A',
		OFFICIALS(
			'YUD → YUN',
			book(
				'imf-areaer-1990',
				548,
				'Effective January 1, 1990, the dinar was replaced by the new dinar at the rate of Din 10,000 (old)'
			)
		)
	),
	link('YUN', 'SIT', '1991-10-08', 1, 'B', {
		...OFFICIALS(
			'YUN → SIT',
			doc('si-gov-1991', [
				'Nova slovenska denarna enota je postal tolar',
				'zamenjati dinarje s tolarji v razmerju 1 : 1'
			])
		),
		informational: true,
		note: 'At par, in Slovenia, for notes exchanged from 9 to 11 October 1991; later that month the rate varied'
	}),
	link('YUN', 'HRD', '1991-12-23', 1, 'A', {
		...OFFICIALS(
			'YUN → HRD',
			doc('hr-odluka-71-1991', [
				'obavIjat će se u omjeru 1: 1 u razdoblju od dana stavljanja u opticaj hrvatskog dinara do 31. prosinca 1991',
				'stupa na snagu danom objave',
				'Datum tiskanog izdanja: 23.12.1991'
			])
		),
		informational: true,
		note: 'At par, in Croatia. The decision took effect when it was published, on 23 December 1991, and Yugoslav notes ceased to be means of payment on 25 December.'
	}),
	link('YUN', 'MKN', '1992-04-26', 1, 'B', {
		...WIKI('Macedonian denar', '2026-12-03'),
		informational: true,
		note: 'At par, in Macedonia'
	}),
	link('YUN', 'YUR', '1992-07-01', 10, 'B', {
		...WIKI('Yugoslav dinar in Serbia and Montenegro', '2026-12-03'),
		note: 'In Serbia and Montenegro'
	}),
	link('YUN', 'BAD', '1992-07', 10, 'B', {
		...WIKI('Bosnia and Herzegovina dinar', '2026-12-03'),
		informational: true,
		note: 'In Bosnia and Herzegovina'
	}),
	// The dinars of October 1993 (X-YUO) and January 1994 (X-YUG): see PRE_ISO below.
	link('YUR', 'X-YUO', '1993-10-01', 1_000_000, 'B', {
		...WIKI('Yugoslav dinar in Serbia and Montenegro', '2026-12-03')
	}),
	link('X-YUO', 'X-YUG', '1994-01-01', 1_000_000_000, 'B', {
		...WIKI('Yugoslav dinar in Serbia and Montenegro', '2026-12-03')
	}),
	// B: Bogetić, Dragutinović and Petrović ("fixed to 12 million old dinars to 1 new dinar") and
	// Dušanić agree, and Wikipedia has the old dinar "remaining at about 12 million". The 13 million
	// also quoted is the Deutsche Mark's rate on the day (13,373,454 on the National Bank's list).
	link('X-YUG', 'YUM', '1994-01-24', 12_000_000, 'B', {
		...WIKI('Yugoslav dinar in Serbia and Montenegro', '2026-12-03'),
		note: 'The rate old dinars were fixed at; they circulated beside the new one until July 1994. The National Bank first set 13 million, near the Deutsche Mark’s rate just before, and very soon changed it to 12 million, the rate at which old dinars were at last converted',
		seeAlso: [
			...ALSO(
				'X-YUG → YUM',
				book('mpra-123160', 5, [
					'Initially, it was 1:13 000 000, but very',
					'it was changed to 1:12 000 000, and this rate was applicable',
					'in the decision of 21 July abolishing the old dinar'
				])
			),
			{
				type: 'report',
				author: 'Bogetić, Ž., Dragutinović, D., & Petrović, P.',
				date: '2022',
				title: 'Hyperinflation and stabilization in FR Yugoslavia: 1992–1994',
				container: 'Panoeconomicus',
				detail: '69(2), 173–204',
				url: 'https://doi.org/10.2298/PAN2202173B'
			},
			{
				type: 'webpage',
				author: 'Dušanić, J. B.',
				title: 'Summary: Hyperinflation',
				url: 'http://www.dusanic.rs/summary2.pdf',
				retrieved: '2026-12-03'
			}
		]
	}),
	// The decree itself, as the Constitutional Court quotes it. Wikipedia's August is when the notes came out.
	link('BAD', 'BAN', '1994-07-15', 10_000, 'A', {
		...OFFICIAL(
			'BAD → BAN',
			doc('ba-ap-991-14', [
				'žiralni novac vrijedi 10.000 postojećih dinara',
				'a primjenjivat će se od 15. jula 1994. godine'
			]),
			undefined,
			'2026-12-24'
		),
		seeAlso: [
			OFFICIAL(
				'BAD → BAN',
				doc('liganda-ba', '15.08.1994: Start of issuance of the new banknotes'),
				undefined,
				'2026-12-24'
			).ref
		],
		note: 'The decree applied from 15 July 1994. The new notes came out in August.'
	}),
	// Liganda states the ratio ("Transition 1 : 100") and the dinar's peg (100 to the Deutsche Mark
	// from 15 July 1994). The Office of the High Representative describes "a straight exchange" of
	// dinars "fully backed by DM reserves"; the central bank dates the first notes 22 June 1998.
	// B, not A: no official text checked prints the ratio itself.
	link('BAN', 'BAM', '1998-06-22', 100, 'B', {
		source: 'liganda',
		citation: 'Liganda, “Monetary History: Bosnia-Herzegovina”',
		url: LIGANDA_BA,
		ref: {
			type: 'webpage',
			title: 'Monetary history: Bosnia-Herzegovina',
			container: 'Liganda',
			url: LIGANDA_BA,
			retrieved: '2026-12-03'
		},
		note: 'Matches the two pegs: 100 dinars, and 1 convertible mark, to the Deutsche Mark',
		seeAlso: [
			{
				type: 'report',
				author: 'Office of the High Representative',
				date: '1998-05',
				title: 'OHR economic newsletter',
				detail: 'Vol. 1, No. 3',
				url: 'https://www.ohr.int/ohr_archive/ohr-economic-newsletter-vol-1-no-3-may-1998-3/'
			},
			{
				type: 'webpage',
				author: 'Central Bank of Bosnia and Herzegovina',
				date: '2018-06-22',
				title: '20 years anniversary since putting the convertible mark in circulation',
				url: 'https://www.cbbh.ba/press/ShowNews/1177',
				retrieved: '2026-12-03'
			}
		]
	}),
	// ISO 4217 Amendment 119 replaces Yugoslavia's entry with Serbia and Montenegro's Serbian dinar
	// (CSD), effective February 2003, and moves YUM to the historic list. Both carry numeric code
	// 891: a new name for the same dinar, not a redenomination. The ratio is inferred, not stated,
	// so the link is rated B.
	link('YUM', 'CSD', '2003-02', 1, 'B', {
		...ISO(119, '2003-07-29'),
		note: 'Same dinar under a new name: ISO keeps the numeric code 891 for both'
	}),
	link('CSD', 'RSD', '2006-10-25', 1, 'B', {
		...WIKI('Serbian dinar'),
		seeAlso: ALSO(
			'CSD → RSD',
			doc('rs-bsi-rsd', 'alpha code for the dinar is RSD, and applies as of 25 October 2006')
		),
		note: 'Same dinar'
	}),
	// The country was renamed Myanmar on 20 June 1989 (Wikipedia, "Myanmar kyat"); ISO withdrew
	// BUK in February 1990.
	link('BUK', 'MMK', '1989-06-20', 1, 'B', {
		...ISO_LIST3('BUK, Kyat, withdrawn 1990-02'),
		note: 'Code change only'
	}),

	// Pre-ISO predecessors added to the catalog (see PRE_ISO below).
	// The livre tournois became the franc germinal at 1 franc = 1 livre 3 deniers (1.0125 livres):
	// "In August 1795, the Monetary Law replaced the livre" (Wikipedia, "French franc").
	link('X-XLT', 'X-FRR', '1795', 1.0125, 'B', {
		...WIKI('French franc'),
		// Not Guadeloupe's or Martinique's franc, which joined France's in 1944 (R-104).
		primary: true
	}),
	// Older money (M5). Each note's quote is checked (ANCIENT_LINK_QUOTES, citations.ts). Only
	// where the value carried over; a name passed on (denarius → denier) is not a link.
	link('X-XEP', 'GBP', '1209', 240, 'B', {
		...WIKI('Penny (English coin)', '2026-12-07'),
		// The pound's own line, not the Irish pound that joined it in 1826.
		primary: true,
		note: 'The pound was 240 pennies throughout: “Pennies of the same nominal value, 1⁄240 of a pound sterling, were in circulation continuously until the creation of the Kingdom of Great Britain in 1707.” The app’s pound starts in 1209, where its figures do.'
	}),
	link('X-XSD', 'MXP', '1822', 1, 'B', {
		...WIKI('Spanish dollar', '2026-12-07'),
		// Its heir: the US dollar it defined (below) carries prices back, not the coin forward.
		primarySuccessor: true,
		note: 'Mexico’s peso carried the Spanish dollar on at par: “Following independence in 1821, Mexican coinage of silver reales and gold escudos followed that of Spanish lines”.'
	}),
	link('X-JPR', 'JPY', '1871-06-27', 1, 'B', {
		...WIKI('Ryō (Japanese coin)', '2026-12-10'),
		informational: true,
		note: 'The yen replaced the ryō by name, for accounts: “On June 27, 1871, with the introduction of currency reforms after the Meiji Restoration, the ryō was abolished, and replaced one-for-one with the Yen.” Old coins were exchanged for the new by the gold and silver in each (Japanese Wikipedia, “Koban” (小判): “それぞれの含有金銀量に基づいて定められた交換比率で新貨幣と交換された”), so the app converts the ryō by the gold in its koban, not through this link.'
	}),
	link('X-THS', 'THB', '1902-11-27', 1, 'B', {
		...WIKI('Thai baht', '2026-12-13'),
		note: 'The same baht, which left pure silver: “Until 27 November 1902, the baht was fixed on a purely silver basis, with 15 grams of silver to the baht.” From then the government raised the baht with silver but not when silver fell, and put it on gold in 1908.'
	}),
	link('X-DEH', 'X-DEG', '1875', 1 / 1.5, 'B', {
		...WIKI('Hamburg mark', '2026-12-13'),
		note: 'The Hamburger Bank closed in 1875 and its accounts passed into the imperial currency: “The bank was closed in 1875 with the Reichsthaler Banco or 3 Marks Banco converted to 4.5 gold marks”, so 1½ gold marks to the mark banco.'
	}),
	link('X-INM', 'INR', '1835-09-01', 1, 'C', {
		...WIKI('Mughal currency', '2026-12-11'),
		informational: true,
		note: 'The Company’s rupee took the name from 1 September 1835 at 180 grains troy, 165 of them silver (Act XVII of 1835, as quoted in Thurston 1890, p. 66: “the weight of the said rupee shall be 180 grains troy”), a little lighter in silver than the Mughal rupee of 178 grains at about 99% (Haider 2024). “The company would continue to issue coins in the name of the Mughal emperors until 1835.” The app converts the Mughal rupee by its silver, not through this link (R-042).'
	}),
	link('X-ESM', 'X-XSD', '1497', 272, 'C', {
		source: 'shaw-1895',
		citation: 'Shaw, W. A. (1895). The History of Currency, 1252 to 1894, p. 328',
		url: 'https://archive.org/details/cu31924032520243',
		ref: {
			type: 'book',
			author: 'Shaw, W. A.',
			date: '1895',
			title: 'The History of Currency, 1252 to 1894',
			detail: 'p. 328',
			publisher: 'Wilsons & Milne, London',
			url: 'https://archive.org/details/cu31924032520243'
		} satisfies Reference,
		informational: true,
		alongside: true,
		note: 'The ordinance of Medina del Campo (1497) set the silver real at 34 maravedís (“it was issued at an equivalence of 34 maravedis, at which it ever after remained”), and the dollar was eight reales: 272 maravedís (derived). The maravedí stayed Castile’s money of account; the app converts both by their silver, not through this link (R-024).'
	}),
	link('X-RUM', 'X-RUE', '1704', 1, 'C', {
		source: 'ruwiki-kopek',
		citation: 'Wikipedia (Русский), “Копейка”',
		url: 'https://ru.wikipedia.org/wiki/%D0%9A%D0%BE%D0%BF%D0%B5%D0%B9%D0%BA%D0%B0',
		ref: {
			type: 'encyclopedia',
			title: 'Копейка',
			container: 'Wikipedia (Russian)',
			url: 'https://ru.wikipedia.org/wiki/%D0%9A%D0%BE%D0%BF%D0%B5%D0%B9%D0%BA%D0%B0',
			retrieved: '2026-12-14'
		} satisfies Reference,
		informational: true,
		note: 'Peter’s reform kept the ruble of 100 kopeks and struck it as a coin of about 28 g (“То есть вес счётного рубля (28 г) был уравнен с весом европейского талера”); wire kopeks went on circulating beside the new coins until 1717. The app converts the Muscovite ruble by its silver, not through this link (R-024).'
	}),
	// R-024: the thirteen colonies' pounds, by the shillings each rated the Spanish dollar at
	// Independence (Robert Morris, 15 January 1782, quoted by Chalmers). Shown, not used to convert:
	// each pound converts by its own silver, and the ratings are of 1782, not 1793.
	...(
		[
			['X-MAC', 6, '6s'],
			['X-CTC', 6, '6s'],
			['X-RIC', 6, '6s'],
			['X-NHC', 6, '6s'],
			['X-VAC', 6, '6s'],
			['X-NYC', 8, '8s'],
			['X-NCC', 8, '8s'],
			['X-PAC', 7.5, '7s 6d'],
			['X-NJC', 7.5, '7s 6d'],
			['X-DEC', 7.5, '7s 6d'],
			['X-MDC', 7.5, '7s 6d'],
			['X-GAC', 5, '5s'],
			['X-SCC', 32.5, '32s 6d in South Carolina’s paper']
		] as const
	).map(([id, shillings, rating]) =>
		link(id, 'USD', '1793', shillings / 20, 'C', {
			...MORRIS_1782,
			informational: true,
			note: `The Spanish dollar passed for ${rating} at Independence (Robert Morris, 15 January 1782, quoted by Chalmers); the US dollar replaced the states’ pounds in the 1790s.${id === 'X-SCC' ? ' By then the old paper was gone and the dollar stood at 4s 8d.' : ''} The pound converts by its own silver, not through this link.`
		})
	),
	// R-024: Delhi's billon into the Sultanate's tanka: Pheru valued Muhammad bin Sam's billon at 21
	// to the silver tanka (Deyell p. 215). Shown only.
	link('X-IND', 'X-INT', '1210', 21, 'C', {
		source: 'deyell-1990',
		citation:
			'Deyell, J. S. (1990). Living Without Silver: The Monetary History of Early Medieval North India, p. 215',
		url: 'https://archive.org/details/livingwithoutsil0000deye',
		ref: {
			type: 'book',
			author: 'Deyell, J. S.',
			date: '1990',
			title: 'Living Without Silver: The Monetary History of Early Medieval North India',
			detail: 'Oxford University Press, p. 215',
			url: 'https://archive.org/details/livingwithoutsil0000deye'
		} satisfies Reference,
		informational: true,
		note: 'Thakkura Pheru (1318) valued Muhammad bin Sam’s billon at 21 to the silver tanka, and the Tomaras’ at 19.'
	}),
	// R-024: the Umayyad dinar and dirham into the Abbasid, at par (the same standards). Shown only.
	link('X-XUD', 'X-XAD', '0750', 1, 'C', {
		...OFFICIAL(
			'Encyclopædia Iranica, “Dinar”',
			book(
				'iranica-dinar',
				1,
				'In 132/750, when the Omayyad caliphate was overthrown by the ʿAbbasids, the caliphal mint for gold was removed to Iraq'
			)
		),
		informational: true,
		note: 'The Abbasids kept the Umayyad dinar of 4.25 g.'
	}),
	link('X-XDH', 'X-XAH', '0750', 1, 'C', {
		...OFFICIAL(
			'Encyclopædia Iranica, “Dirham”',
			book(
				'iranica-dirham',
				1,
				'Commencing with the ʿAbbasid caliphate (132/750), a series of changes in the appearance and weight standard of the dirham were made'
			)
		),
		informational: true,
		note: 'The dirham kept its standard of 7/10 of the mithqal.'
	}),
	// R-024: Egypt's gold, the Fatimid dinar to the mithqal of the Ayyubids and Mamluks (1171), and
	// the mithqal to Barsbay's ashrafi (1425), traded at 105% of the mithqal (Bacharach, Table II).
	// Shown, not used to convert: both are valued by their own gold.
	link('X-EGF', 'X-EGM', '1171', 1, 'C', {
		...OFFICIAL(
			'Bacharach (1973), p. 84',
			book(
				'bacharach-1973',
				84,
				'this traditional weight standard for individual dinars was dropped and stamped pieces of coined gold of varying weight were issued.'
			)
		),
		informational: true,
		note: 'From Saladin’s rule in Egypt (1171) dinars were struck at any weight and traded as if each weighed a mithqal: the Fatimid standard kept as a unit of account.'
	}),
	link('X-EGM', 'X-EGA', '1425', 1.05, 'C', {
		...OFFICIAL(
			'Bacharach (1973), Table II',
			book('bacharach-1973', 91, 'Circulating coins, post 829/1427')
		),
		informational: true,
		note: 'Barsbay’s ashrafi of about 3.41 g was traded at about 105% of the mithqal (Bacharach, Table II).'
	}),
	// R-024: the daler kopparmynt into the riksdaler of 1777, at 72 marks (18 daler) to the riksdaler
	// (Edvinsson, Table A4.7, "According to the mint reform of 1776"). Shown, not used to convert: the
	// riksdaler's later units (banco, riksgälds) were not the riksdaler specie.
	link('X-SED', 'X-SER', '1777', 18, 'B', {
		...OFFICIAL(
			'Edvinsson (2010), Table A4.7',
			book('edvinsson-2010', 217, 'According to the mint reform of 1776')
		),
		informational: true,
		note: 'The mint reform of 1776 set the riksdaler at 72 marks kopparmynt, 18 daler (Edvinsson, Table A4.7).'
	}),
	// R-024: the South German gulden into the mark, at 35 kreuzer to the mark.
	link('X-DES', 'X-DEG', '1873', 7 / 12, 'B', {
		...OFFICIALS(
			'X-DES → X-DEG',
			doc('de-muenzgesetz-1873', 'der Gulden süddeutscher Währung zum Werthe von 1'),
			doc(
				'de-reichswaehrung-1875',
				'Die Reichswährung tritt im gesammten Reichsgebiete am 1. Januar 1876 in Kraft'
			)
		),
		note: 'The coinage act of 9 July 1873 counts the gulden at 1 5/7 marks, so 7/12 gulden to the mark. States could change over earlier; the mark was in force everywhere from 1 January 1876.'
	}),
	// R-024: the Two Sicilies ducat into the lira, at 5.1 lire to the piastra of 1.2 ducats (4.25 lire
	// a ducat, derived). Shown, not used to convert: the lira's yearly values begin in 1862.
	link('X-ITN', 'ITL', '1861', 1 / 4.25, 'B', {
		...WIKI('Two Sicilies ducat', '2026-12-14'),
		informational: true,
		note: '“When the Italian lira replaced the coinage of the House of Bourbon in 1861, a rate of 1 piastra = 5.1 lire was established.” The piastra was 120 grana, 1.2 ducats: 4.25 lire a ducat (derived).'
	}),
	// R-122: the Sicilian onza and the Montenegrin perper, shown and not used to convert: the first has its
	// own silver, and the perper had two rates to the dinar.
	link('X-ITO', 'X-ITN', '1839-12-31', 1 / 3, 'B', {
		...OFFICIALS(
			'X-ITO → X-ITN',
			doc(
				'liganda-itsz',
				'abolition of previous Neapolitan and Sicilian (insular) currency names (other than Ducato, Grana and Carlino)'
			),
			book(
				'bianchini-sicilia-v2',
				220,
				'venne ingiunto non è guari mandarsi ad effetto dal 1 gennaro 1840'
			),
			doc('carboneri-sicilia', 'di 30 tari o di 3 ducati')
		),
		informational: true,
		note: 'A decree of 6 March 1820 ended Sicily’s own names for money from 31 December, leaving the ducat, but was not carried out until 1 January 1840. An onza was 3 ducats by law. Each converts by its own value, not through this link.'
	}),
	link('X-MEP', 'X-YUA', '1921-09-08', 1, 'C', {
		...OFFICIALS(
			'X-MEP → X-YUA',
			doc(
				'novakovic-perper',
				'po relaciji 1 dinar za dva perpera za imaoca preko 5000 perpera; a za imaoca do 5000 perpera, po relaciji 1 dinar za 1 perper'
			),
			book('fabris-2015', 13, 'banknotes were excluded from circulation from the middle of 1919')
		),
		informational: true,
		note: 'Paper was first taken at 5 perpera to the dinar, and refused from the middle of 1919. In September 1921 registered holders got one dinar a perper up to 5,000 perpera, and one for two above that. Not used to convert.'
	}),
	// R-120: the Papal, Sardinian, Lombardo-Venetian and Maltese money, and Danzig's. All shown, not used
	// to convert: the lira's yearly values begin in 1862, and Danzig's annexation rate wasn't the market's.
	link('X-ITR', 'X-ITH', '1866', 1 / 5.375, 'C', {
		...WIKI('Roman scudo', '2026-12-18'),
		informational: true,
		note: 'Pius IX replaced the scudo with a lira equal to the franc: “The exchange rate used was 5.375 lire = 1 scudo.” By their silver it is 5.380 (derived). Each converts by its own value, not through this link.'
	}),
	link('X-ITH', 'ITL', '1870', 1, 'B', {
		...WIKI('Papal lira', '2026-12-18'),
		informational: true,
		note: '“With the annexation of the Papal States to Italy in 1870, the Papal lira was replaced by the Italian lira at par.” Each converts by its own value, not through this link.'
	}),
	link('X-ITS', 'ITL', '1861-03-17', 1, 'B', {
		...WIKI('Sardinian lira', '2026-12-18'),
		informational: true,
		note: '“The Sardinian lira was replaced at par by the Italian lira in 1861, as a consequence of the process of Italian unification.” The Italian lira here starts in 1862. Each converts by its own value, not through this link.'
	}),
	link('X-ITV', 'X-AHG', '1858-11-01', 2.85, 'C', {
		...WIKI('Lombardo-Venetian lira', '2026-12-18'),
		informational: true,
		note: 'Austria’s new florin of 100 soldi was extended to Lombardy–Venetia on 1 November 1858 (Italian Wikipedia, “Lira austriaca”). By silver it was 2.85 lire: 11.11 g (a thaler of 16⅔ g was 1½ florins) against 3.898 g (derived). The lira had been a third of the old convention gulden, a heavier coin, which is not the gulden shown here for 1797–1857: that is Vienna’s paper money. Each converts by its own value, not through this link.'
	}),
	link('X-MTS', 'GBP', '1825-12-25', 12, 'B', {
		...WIKI('Maltese scudo', '2026-12-18'),
		informational: true,
		note: 'Sterling replaced the scudo in Malta “at a rate of £1 to 12 scudi (or 1 scudo = 1s. 8d.)”; some scudi stayed in use until 1886. Each converts by its own value, not through this link.'
	}),
	link('X-PLD', 'X-DER', '1939-09-01', 1 / 0.7, 'B', {
		...WIKI('Danzig gulden', '2026-12-18'),
		informational: true,
		note: 'On the day Germany annexed Danzig the reichsmark became legal tender at 0.70 to the gulden, “a favourable exchange rate for inhabitants of Danzig, since the actual exchange rate was around 47 reichspfennig per gulden”. Bank assets were converted at 0.47. Each converts by its own value, not through this link.'
	}),
	// R-024: Vienna's pound of 240 pfennigs was the gulden of 60 kreuzer (Pribram's series, in
	// Allen–Unger, is the same in every year); shown, not used to convert.
	link('X-ATP', 'X-AHG', '1754', 1, 'C', {
		...WIKI('Austro-Hungarian gulden', '2026-12-14'),
		informational: true,
		note: 'Vienna’s pound of 240 pfennigs equals 60 kreuzer, the gulden, in every year of Pribram’s series (Allen–Unger), and holds 11.7 g of silver in 1754, the convention gulden’s. The pound converts by its own silver, not through this link.'
	}),
	link('X-RUA', 'X-RUE', '1839', 3.5, 'B', {
		...WIKI('Assignation ruble', '2026-12-15'),
		informational: true,
		note: 'The reform of 1839–1843 fixed the assignat at 3½ to the silver ruble and replaced it with credit notes: “finally settling at 3.50 Assignation rubles per silver ruble in the 1840s”. Each converts by its own value, not through this link.'
	}),
	link('X-DEF', 'X-DES', '1690', 240, 'C', {
		...WIKI('South German gulden', '2026-12-15'),
		note: 'Frankfurt reckoned on in the South German gulden of 60 kreuzer of 4 pfennigs, on the Leipzig standard: “As of 1690 the Gulden used in Southern Germany and the Austrian Empire adhered to the Leipzig standard”, 12.992 g of silver. 240 of Frankfurt’s pfennigs gave 12.96 g (derived). Until then each keeps its own value; money carried on into later years passes at this rate (R-192).'
	}),
	link('X-DKM', 'X-DKC', '1713', 6, 'C', {
		...WIKI('Danish rigsdaler', '2026-12-14'),
		informational: true,
		note: 'The rigsdaler was “worth 11⁄2 krone (or schlecht daler), 6 marks, or 96 skilling”. The mark converts by its own silver, not through this link.'
	}),
	link('X-PLO', 'X-RUE', '1842', 1 / 0.15, 'B', {
		...WIKI('Polish złoty', '2026-11-30'),
		note: 'The rouble became Congress Poland’s only legal tender in 1842, at the złoty’s value since 1815: “pegged the złoty at 15 kopecks (0.15 Imperial roubles, or almost 2.7 g fine silver)”. Złoty coins stayed legal until 1890.'
	}),
	link('X-GBS', 'GBP', '1707', 12, 'B', {
		...WIKI('Pound Scots', '2026-12-11'),
		note: 'Replaced by sterling coin at the Union: “With the Acts of Union 1707, the pound Scots was replaced by sterling coin at the rate of 12:1 (£1 Scots = twenty pence sterling)”. The 12 was the reckoning of 1603 carried on, not a ratio the Act itself sets (Murray 2002, BNJ 72 p. 116; R-040), and rents and wages went on being written in pounds Scots for decades.'
	}),
	link('X-IEO', 'GBP', '1826', 13 / 12, 'B', {
		...WIKI('Irish pound', '2026-12-11'),
		note: 'Merged with sterling at its par: “This effectively pegged the Irish pound to the English at a ratio of 13:12 in both gold and silver” and “in 1826 the Irish pound was merged with the pound sterling.”'
	}),
	link('X-OTA', 'X-OTK', '1688', 120, 'C', {
		...WIKI('Akçe', '2026-12-11'),
		informational: true,
		note: 'The kuruş took over as the unit of account: “Later after 1687 the kuruş became the main unit of account, replacing the akçe.” and “One-Hundred and twenty akçes equalled one kuruş.” The 120 was a reckoning, fixed by the grand vizier Kara Mustafa Pasha after the kuruş had passed at 80 akçe (Turkish Wikipedia, “Akçe”: “Sadrâzam Merzifonlu Kara Mustafa Paşa, kuruşu 120 akçe, esedîyi 110, parayı 3 akçe değerlerinde sabit tutup”), so the app converts both by their silver, not through this link (R-041).'
	}),
	link('X-JPC', 'JPY', '1871-06-27', 10_000, 'C', {
		...OFFICIAL(
			'X-JPC → JPY',
			book('fujimoto-2022', 72, [
				'従来価位とは、1869年、1 両を10貫文とする公定相場',
				'新貨条例は1 両を1 円としたから、1 円＝鉄銭10貫文となり'
			]),
			72
		),
		informational: true,
		note: 'An order of 1869 set the mon at 10,000 to the ryō, and the New Currency Act of 1871 made one ryō one yen, so 100 mon became one sen. That is the unit of account. The old coins were valued by their metal from 28 January 1872: a copper coin of 1 mon at 1 rin (a thousandth of a yen), a brass one of 4 mon at 2 rin, and one of 100 mon at 8 rin. Each currency converts by its own value, not through this link.'
	}),
	// R-093: a US dollar before 1792 is the Spanish dollar it was defined by, valued with US
	// prices; the coin keeps its silver after 1792 (LineageLink.pricesForward).
	link('X-XSD', 'USD', '1792', 1, 'B', {
		...WIKI('Coinage Act of 1792', '2026-12-07'),
		primary: true,
		pricesForward: true,
		note: 'The US dollar was defined by it: the Act gave the dollar “the value of a Spanish milled dollar as the same is now current”. The Spanish dollar stayed in use, and legal tender in the United States until 1857.'
	}),
	// R-094: the law's ratio, shown, not used to convert: the Seine's table has the market's ratio at
	// about 89 in the first days of Germinal an IV (sources/seine.ts).
	link('X-FRA', 'X-FRM', '1796-03-18', 30, 'B', {
		...OFFICIAL('X-FRA → X-FRM', doc('harris-1930', 'of the Assignats at 30 to 1'), 227),
		informational: true,
		note: 'The law of 28 ventôse an IV (18 March 1796) had assignats exchanged for mandats territoriaux at 30 to 1. The market priced them further apart: in the first five days of Germinal, 100 livres in assignats were worth 7 s 9 d in coin and 100 in mandats 34 l 9 s, about 89 to 1 (the Seine’s table, derived). Each converts by its own value, not through this link.'
	}),
	// R-094: shown, not used to convert. No law exchanged the mandats for coin or francs: their forced
	// circulation ended with the law of 29 messidor an IV (published 18 July 1796), and they were
	// withdrawn on 4 February 1797. The ratio is their market value then, by the Seine's table: 100
	// livres in mandats = 5 l 10 s 10 d in coin, so 18.05 mandat livres to the coin livre, and 18.27 to
	// the franc at 1.0125 livres (derived).
	link('X-FRM', 'X-FRR', '1796-07-18', 18.27, 'D', {
		...OFFICIAL(
			'X-FRM → X-FRR',
			book('seine-1797', 6, [
				'Arrête le Tableau de dépréciation du papier-monnaie dans le Département de la Seine',
				'depuis le premier Janvier 1791'
			]),
			6
		),
		informational: true,
		note: 'No law exchanged the mandats territoriaux for coin or francs. Their forced circulation ended with the law of 29 messidor an IV (18 July 1796), when the Seine’s table of depreciation gave 100 livres in mandats as worth 5 l 10 s 10 d in coin: about 18.05 mandat livres to the coin livre, and 18.27 to the franc of 1795 at 1.0125 livres (derived). They were withdrawn on 4 February 1797 (Wikipedia (Français), “Assignat”). Each converts by its own value, not through this link.'
	}),
	// R-093: shown, not used to convert: the old bills were taken in for the new at forty to one, but
	// each kept passing at its own value (sources/phillips.ts).
	link('X-USC', 'X-USN', '1780-03-18', 40, 'B', {
		...OFFICIAL(
			'X-USC → X-USN',
			doc('bullock-1895', [
				'silver and gold were made receivable at a ratio of one dollar in specie to forty in currency',
				'replaced by bills of a new emission'
			]),
			137
		),
		informational: true,
		leftEarly: true,
		note: 'Congress’s resolution of 18 March 1780 took the old bills in taxes at forty to one dollar in specie and replaced them with bills of a new emission, which the states issued under the guarantee of the United States (Bullock 1895, p. 137). Both went on passing at their own, falling values; each converts by its own, not through this link.'
	}),
	// R-093: shown, not used to convert: 100 for 1 was what holders got in 1790 for bills that had
	// stopped passing in 1781, not their value while in use (the scale, sources/phillips.ts).
	link('X-USC', 'USD', '1790-08-04', 100, 'B', {
		...OFFICIAL(
			'X-USC → USD',
			doc('bullock-1895', [
				'Under the funding act of August 4, 1790,',
				'was funded at the rate of one cent on the dollar'
			]),
			138
		),
		informational: true,
		note: 'The Funding Act of 4 August 1790 took the Continental bills still held into the national debt “at the rate of one cent on the dollar” (Bullock 1895, p. 138). The bills had stopped passing in 1781; the app values them by Pennsylvania’s scale of depreciation, not through this link.'
	}),
	link('X-XRD', 'X-XRS', '0312', 275_000, 'D', {
		...WIKI('Solidus (coin)', '2026-12-07'),
		informational: true,
		note: 'Constantine’s gold solidus (c. 312) took over as the coin the empire counted in; the denarius, by then a unit of account, kept falling: “the solidus was worth 275,000 increasingly debased denarii”.'
	}),
	// By the user's decision (2026-12-16): when Athens gave up the drachm, after Philippi, not when
	// Greece came under Rome (146 BCE).
	link('X-XAR', 'X-XRD', '-0041', 1, 'C', {
		source: 'kroll-1993-agora26',
		citation:
			'Kroll, J. H. (1993). The Athenian Agora, vol. XXVI: The Greek Coins. Princeton: American School of Classical Studies at Athens, p. 15',
		url: 'https://www.ascsa.edu.gr/uploads/media/oa_ebooks/oa_agora/Agora_XXVI.pdf',
		informational: true,
		note: 'After the Battle of Philippi in 42/1 BCE Athens ended its New Style silver: “the decision was taken to abandon the drachm for the denarius”. Each about 4 g of silver; one to one is how they were reckoned, not a legal rate.'
	}),
	link('X-XRS', 'X-XBH', '1092', 8, 'D', {
		...WIKI('Hyperpyron', '2026-12-07'),
		informational: true,
		note: 'Alexios I replaced the debased solidus (nomisma) with the hyperpyron in 1092: “in 1092, Emperor Alexios I Komnenos … introduced a new gold coin, the hyperpyron”. About 8 to one is worked out from their gold (3.80 g against 0.48 g), not a legal rate.'
	}),
	// R-050 (2026-12-13): the silver stavraton, half the debased hyperpyron, from about 1367. Shown,
	// not converted through: the gold hyperpyron had ended in 1352.
	link('X-XBH', 'X-XBT', '1367', 0.5, 'C', {
		source: 'grierson-doc5-1999',
		citation:
			'Grierson, P. (1999). Catalogue of the Byzantine Coins in the Dumbarton Oaks Collection and in the Whittemore Collection, vol. 5: Michael VIII to Constantine XI, 1258–1453, part 1. Washington: Dumbarton Oaks, p. 42',
		url: 'https://archive.org/details/docoins-5',
		informational: true,
		note: 'The stavraton, a silver coin of about 8.5 g, was struck from about 1367 “with a value of half the debased hyperpyron of the mid-century”; the last gold hyperpyra had been struck under John VI.'
	}),
	link('X-XFF', 'X-XVD', '1284', 1, 'B', {
		...WIKI('Venetian lira', '2026-12-07'),
		informational: true,
		alongside: true,
		note: 'Venice’s ducat copied Florence’s florin, about 3.5 g of gold each: “Issued in 1284 in imitation of the Florentine florin and containing around 3.5 g fine gold”. The florin went on until 1533.'
	}),
	link('X-XFF', 'X-XRG', '1354', 1, 'B', {
		...WIKI('Florin', '2026-12-07'),
		informational: true,
		alongside: true,
		note: 'The Rhine mints copied the florin: “A variant of the florin was the Rhenish gulden … initially at a standard practically identical to the Florentine florin”. It was debased after; the florin went on unchanged.'
	}),
	link('X-XFL', 'X-XTF', '1826', 5 / 3, 'B', {
		...WIKI('Tuscan fiorino', '2026-12-07'),
		informational: true,
		note: 'Leopold II replaced the Tuscan lira with the fiorino: “The fiorino replaced the Tuscan lira at a rate of 1+2⁄3 lire = 1 fiorino.”'
	}),
	link('X-XTF', 'X-ITT', '1859', 1 / 1.4, 'B', {
		...WIKI('Tuscan fiorino', '2026-12-07'),
		informational: true,
		note: 'Tuscany moved to a lira: the fiorino “was replaced in 1859 by a provisional currency denominated in "Italian lira", equal to the Sardinian lira, with 1 fiorino = 1.4 Italian lire”.'
	}),
	link('X-ITT', 'X-ITS', '1860-03', 1, 'C', {
		...WIKI('United Provinces of Central Italy', '2026-12-20'),
		informational: true,
		note: '“Following a plebiscite in March 1860 … the United Provinces of Central Italy were formally annexed by Sardinia”, Tuscany with them; its lira was already equal to the Sardinian. No source gives the change of money a date of its own: it is taken as the annexation’s. Each converts by its own value, not through this link.'
	}),
	link('X-XVD', 'X-XVL', '1750', 1 / 22, 'B', {
		...WIKI('Venetian lira', '2026-12-07'),
		informational: true,
		alongside: true,
		note: 'Venice counted in lire; after 1750 the gold ducat (zecchino) passed for 22 lire: “Gold Zecchino (or sequin, ducat; also in multiples): 22 lire”. The lira outlived the ducat (1797).'
	}),
	link('X-XVL', 'X-ITE', '1848', 1 / 0.5116, 'B', {
		...WIKI('Venetian lira', '2026-12-07'),
		informational: true,
		note: 'The Republic of San Marco’s Italian lira replaced it in 1848, “with the latter valued at 0.5116 Italian lira”. Austria returned in 1849 and demonetised the republic’s coins without compensation (Liganda); Venice joined Italy, and its lira, in 1866.'
	}),
	link('X-XFD', 'X-XEP', '0765', 1, 'D', {
		...WIKI('Penny (English coin)', '2026-12-07'),
		informational: true,
		alongside: true,
		note: 'The English penny followed the Frankish denier: “These coins were similar in size and weight to the continental deniers of the period”.'
	}),
	{
		...link('X-FRR', 'FRF', '1960-01-01', 100, 'A', {
			...OFFICIALS(
				'X-FRR → FRF',
				book(
					'imf-ar-1960',
					127,
					'A "new franc," equivalent to 100 old francs, was made legal tender on January 1 in France'
				)
			),
			// Not Réunion's franc, which joined it in 1975 (R-104).
			primary: true
		}),
		primarySuccessor: true
	},
	link(
		'X-FIR',
		'FIM',
		'1963-01-01',
		100,
		'A',
		OFFICIALS(
			'X-FIR → FIM',
			book(
				'fi-sp-vuosikirja-1963',
				41,
				'annettu uusi rahalaki astui voimaan tammikuun 1 päivänä 1963, ja sen nojalla tapahtui rahanuudistus vuodenvaihteessa. Tämä toimenpide merkitsi siirtymistä uuteen rahayksikköön, joka on sata kertaa niin suuri kuin entinen'
			)
		)
	),
	link(
		'X-AUP',
		'AUD',
		'1966-02-14',
		0.5,
		'A',
		OFFICIALS(
			'X-AUP → AUD',
			doc('au-currency-act-1965', [
				'One sovereign or pound in the currency provided for by the repealed Acts is Two dollars',
				'shall come into operation on the fourteenth day of February, One thousand nine hundred and sixty-six.'
			])
		)
	),
	link('X-NZP', 'NZD', '1967-07-10', 0.5, 'A', {
		...OFFICIALS(
			'X-NZP → NZD',
			book(
				'imf-ar-1968',
				95,
				'the New Zealand dollar—to replace the New Zealand pound, on July 10, 1967'
			),
			book('imf-ar-1968', 96, [
				'0.359596',
				'0.719194',
				'Par value of the New Zealand pound, former currency unit. The par value of the new currency unit did not involve any appreciation or depreciation of the currency'
			])
		),
		note: 'The ratio is derived from the two par values, 0.359596 pounds and 0.719194 dollars to the US dollar'
	}),
	link(
		'X-ZAP',
		'ZAR',
		'1961-02-14',
		0.5,
		'A',
		OFFICIALS(
			'X-ZAP → ZAR',
			doc('sarb-banknotes', 'resulting in the one pound becoming a two rand coin'),
			doc('sarb-history', 'South Africa introduced the rand on 14 February 1961')
		)
	),

	// Mid-century currencies, so the IMF's 1950s data has somewhere to go (docs/spec.md M2 gaps).
	// Each successor's own article states the date and the par ratio ("replaced the East African
	// shilling at par"); Uganda's gives only the year.
	{
		...link('X-EAS', 'KES', '1966-09-14', 1, 'B', {
			...WIKI('Kenyan shilling'),
			seeAlso: ALSO(
				'X-EAS → KES',
				book('imf-ar-1966', 166, 'Kenya, EA shilling 7.14286'),
				book('imf-ar-1967', 130, ['Kenya', 'Shilling', '7.14286'])
			)
		}),
		primarySuccessor: true
	},
	link('X-EAS', 'UGS', '1966-08-15', 1, 'B', {
		...WIKI('Ugandan shilling'),
		seeAlso: ALSO(
			'X-EAS → UGS',
			book('imf-ar-1966', 166, 'Uganda, EA shilling 7.14286'),
			book('imf-ar-1967', 130, ['Uganda', 'August 15, 1966', '7.14286'])
		),
		note: 'The day is the one from which the Fund agreed the Uganda shilling’s par value, the same as the East African shilling’s'
	}),
	link('X-EAS', 'TZS', '1966-06-14', 1, 'A', {
		...OFFICIALS(
			'X-EAS → TZS',
			book('bot-60-2026', 37, 'first issued on 14 June 1966 in both banknotes and coins'),
			book('imf-ar-1967', 130, ['Tanzania', 'August 4, 1966', '7.14286']),
			book('imf-ar-1966', 165, 'Tanzania, EA shilling')
		),
		note: 'At par, derived: the East African shilling and the Tanzanian were each 7.14286 to the US dollar'
	}),
	{
		// "Notes were issued on 1 July 1959" (Central Bank of Nigeria); Wikipedia's British West
		// African pound article only says "beginning in 1958".
		...link('X-XWP', 'X-NGP', '1959-07-01', 1, 'A', CBN),
		primarySuccessor: true
	},
	link('X-XWP', 'SLL', '1964-08-04', 0.5, 'B', WIKI('Sierra Leonean leone')),
	link('X-XWP', 'X-GMP', '1964-10-01', 1, 'B', {
		...WIKI('British West African pound'),
		seeAlso: ALSO('X-XWP → X-GMP', doc('gm-cbg-currency', 'came into force 1st. October 1964'))
	}),
	link(
		'X-NGP',
		'NGN',
		'1973-01-01',
		0.5,
		'A',
		OFFICIALS(
			'X-NGP → NGN',
			book(
				'imf-ar-1973',
				75,
				'the naira, was introduced on January 1, 1973 on the basis of 1 Nigerian pound equals 2 naira'
			)
		)
	),
	link(
		'X-GMP',
		'GMD',
		'1971-07-01',
		0.2,
		'A',
		OFFICIALS(
			'X-GMP → GMD',
			book(
				'imf-ar-1972',
				57,
				'introduced by The Gambia to replace the Gambian pound effective July 1, 1971. The par value of the new currency is dalasis 2.08333 = US$1'
			)
		)
	),
	{
		...link('X-XWD', 'XCD', '1965-10-06', 1, 'A', {
			...OFFICIALS(
				'X-XWD → XCD',
				book(
					'imf-ar-1966',
					123,
					'introduced on October 6, 1965 by the Governments of Antigua, Barbados, Dominica, Montserrat, St. Christopher-Nevis-Anguilla, St. Lucia, and St. Vincent to replace the West Indian dollar'
				),
				book('imf-ar-1962', 231, 'West Indian Dollar (4.80 per pound sterling)'),
				book('imf-ar-1968', 96, ['Montserrat', '1.71429', '2.00000', 'Nov. 18, 1967'])
			),
			note: 'At par, derived: the West Indian dollar was 4.80 to the pound, or 1.71429 to the US dollar, which was the new dollar’s par value until November 1967'
		}),
		primarySuccessor: true
	},
	link('X-JMC', 'X-JMP', '1840', 5 / 3, 'A', {
		...OFFICIAL(
			'X-JMC → X-JMP',
			book('chalmers-1893', 111, [
				'That existing contracts in local currency should be settled at the rate of 166',
				'Jamaica currency for every 100'
			]),
			111
		),
		note: 'The Act of 1839 (3 Vic. cap. 39) made the currency of the United Kingdom Jamaica’s from 31 December 1840, settling contracts in currency at £166 13s 4d to £100 sterling'
	}),
	...(
		[
			['X-AGC', '1847-01-13', 'Antigua', 2.25],
			['X-KNC', '1849-08-20', 'St Kitts', 2.25],
			['X-KNN', '1858-11-18', 'Nevis', 2.25],
			['X-MSC', '1864-12-01', 'Montserrat', 2.25],
			['X-DMC', '1842-06-13', 'Dominica', 2.5],
			['X-VGC', '1852-10-25', 'The Virgin Islands', 2]
		] as const
	).map(([id, date, island, ratio]) =>
		link(id, 'GBP', date, ratio, 'A', {
			...OFFICIAL(
				`${id} → GBP`,
				book('chalmers-1893', 78, [
					'assimilate the money of account to sterling',
					'Antigua, 13th January 1847; St. Kitts, 20th August 1849',
					'Nevis, 18th November 1858',
					'The rates per 100',
					'for the four original Leeward Islands'
				]),
				78
			),
			note: `${island}’s Act of ${date.slice(0, 4)} made sterling its money of account, converting currency at £${ratio * 100} to £100 sterling`
		})
	),
	// Successors read in the user's borrowed copies (Chrome worker, 2026-12-16), shown only.
	// The Annals of Ulster's cow of 1497 isn't used: it went for "two in-calf cows and for a shilling or more" in a
	// famine (vol. III, p. 423), not for a shilling, as Kelly's shortened quotation (p. 598) has it (R-187).
	link('X-IEB', 'X-IEO', '1471', 4, 'D', {
		source: 'dublin-wills-1898',
		citation:
			'Berry, H. F. (Ed.) (1898). Register of Wills and Inventories of the Diocese of Dublin, 1457–1483, p. 94',
		url: 'https://archive.org/details/registerofwillsi00royarich',
		ref: {
			type: 'book',
			author: 'Berry, H. F. (Ed.)',
			date: '1898',
			title: 'Register of Wills and Inventories of the Diocese of Dublin, 1457–1483',
			publisher: 'University Press for the Royal Society of Antiquaries of Ireland',
			url: 'https://archive.org/details/registerofwillsi00royarich'
		},
		informational: true,
		note: 'An inventory made near Dublin in February 1471 has “11 cows, each cow worth 5s; sum total 55s.” That is 4 cows to the Irish pound (derived). Each converts by its own value, not through this link.'
	}),
	link('X-MLC', 'X-FRR', '1900', 1000, 'C', {
		source: 'hogendorn-1986',
		citation:
			'Hogendorn, J. and Johnson, M. (1986). The Shell Money of the Slave Trade, pp. 142, 148',
		url: 'https://archive.org/details/shellmoneyofslav0000hoge',
		ref: {
			type: 'book',
			author: 'Hogendorn, J. and Johnson, M.',
			date: '1986',
			title: 'The Shell Money of the Slave Trade',
			publisher: 'Cambridge University Press',
			url: 'https://archive.org/details/shellmoneyofslav0000hoge'
		},
		informational: true,
		note: 'After the French conquest the rate of 5,000 shells to the 5-franc piece “became the official French rate, and continued to be the ruling rate at Timbuktu, on the upper Niger, and in the inland Niger delta” (p. 142); colonial officials fixed the cowrie against the franc, “the rate being typically 1,000 to the franc” (p. 148). A law of 18 January 1907 barred French treasuries from accepting cowries (p. 79). Each converts by its own value, not through this link.'
	}),
	link('MXP', 'HKD', '1895', 1, 'C', {
		...WIKI('Hong Kong dollar', '2026-12-16'),
		informational: true,
		note: 'Hong Kong counted in Spanish and Mexican dollars; its mint struck dollars in 1866 “of the same value and similar likeness to their Spanish/Mexican counterparts”, and from 1895 British trade dollars were coined for Hong Kong and the Straits. At par (inferred from the same value). Each converts by its own value, not through this link.'
	}),
	link('X-DEP', 'X-EEM', '1918-11-30', 1, 'C', {
		...OFFICIAL(
			'X-DEP → X-EEM',
			doc(
				'etwiki-eesti-mark',
				'100 Saksa riigimarka = 235 Eesti marka 100 Ülem-Ida marka = 235 Eesti marka'
			)
		),
		informational: true,
		note: 'The Estonian mark “was initially equivalent to the German ostmark, which had been circulating alongside the Imperial rouble since the German occupation” (English Wikipedia, “Estonian mark”); Tallinn’s banks bought the German mark and the Ober Ost mark alike, “100 Saksa riigimarka = 235 Eesti marka 100 Ülem-Ida marka = 235 Eesti marka” (Estonian Wikipedia, undated). At par at the start. Each converts by its own value, not through this link.'
	}),
	link('X-XMS', 'X-XFD', '0675', 0.06112, 'D', {
		...WIKI('Denier (coin)', '2026-12-16'),
		informational: true,
		note: 'The Frankish denier, “first issued in the late seventh century”: “The appearance of the penny represents the end of gold coinage”. The ratio is the two coins’ metal in the app’s data for 675, about 16 deniers to the debased solidus (derived). Each converts by its own value, not through this link.'
	}),
	// R-024 (2026-12-16): predecessors found for four more currencies.
	link('X-PTR', 'X-BRS', '1747', 6400 / 7040, 'B', {
		...WIKI('Brazilian real (old)', '2026-12-16'),
		informational: true,
		note: '“Until 1747 the Brazilian real was the same as the Portuguese real”; then “the value of the peça was raised by 10% in Brazil (but not in Portugal) to 7,040 réis”: 6,400 Portuguese réis to 7,040 Brazilian (derived). Each converts by its own value, not through this link.'
	}),
	link('X-XSD', 'X-MUD', '1820', 1, 'B', {
		...WIKI('Mauritian dollar', '2026-12-16'),
		informational: true,
		note: 'The coins struck for Mauritius in 1820 were fractions of a dollar that “was equivalent to the Spanish dollar”. Each converts by its own value, not through this link.'
	}),
	link('X-DEP', 'X-LTA', '1919', 1, 'C', {
		...WIKI('Lithuanian auksinas', '2026-12-16'),
		informational: true,
		note: 'The auksinas was the name in Lithuania for the “paper German ostmark banknotes that circulated in Lithuania in the aftermath of World War I”; the ostmark stood at par with the mark (Tallinn’s banks bought both at 235 Estonian marks to the hundred). Each converts by its own value, not through this link.'
	}),
	link('X-RUE', 'X-RUA', '1769', 1, 'B', {
		...OFFICIAL(
			'X-RUE → X-RUA',
			doc('ruwiki-assignat', 'ассигнации имеют хождение наравне с монетой')
		),
		informational: true,
		alongside: true,
		note: 'The manifesto of 1769 issued the assignats to circulate “on a par with coin” and to be exchanged for it on demand; the assignat stayed at par with the silver ruble until 1785. Each converts by its own value, not through this link.'
	}),
	// R-024 (2026-12-16): Switzerland's franc and the Balkan currencies that followed Ottoman money.
	link('X-XLT', 'CHF', '1799', 1.5, 'C', {
		...WIKI('Swiss franc', '2026-12-16'),
		informational: true,
		note: 'The Helvetic Republic’s franc of 1798, “modelled on the Bern livre worth 1⁄4 the écu”, “was initially worth 1+1⁄2 livres tournois or 1.48 French francs”. Before it some 75 Swiss mints struck coin, and “foreign coins like French francs and kronenthalers were more recognized as currency all over Switzerland”; none of the cantonal units is in the catalogue. Each converts by its own value, not through this link.'
	}),
	link('X-OTL', 'X-RSN', '1868', 0.043908, 'D', {
		...WIKI('Serbian dinar', '2026-12-16'),
		informational: true,
		regional: true,
		note: 'Before the dinar Serbia reckoned in the groš, the Turkish kuruş: Prince Miloš set “exchange rates based on the groat (Serbian groš, French and English piastre, Turkish kuruş, قروش) as money of account”. The Ottoman lira (100 kuruş) stands for it here. A regional successor shown for the lineage, not a changeover: no source gives a rate. The ratio is the two currencies’ values in the app’s data for 1875 (derived).'
	}),
	link('X-OTL', 'BGO', '1880', 0.043281, 'D', {
		...WIKI('Bulgarian lev', '2026-12-16'),
		informational: true,
		regional: true,
		note: 'Bulgaria’s first currency of its own; before it the principality, Ottoman until 1878, used Ottoman and other foreign money. The lev “was introduced as Bulgaria’s currency in 1881 with a value equal to the French franc”. A regional successor shown for the lineage, not a changeover: no source gives a rate. The ratio is the two currencies’ values in the app’s data for 1890, the lev’s first (derived).'
	}),
	link('X-OTK', 'X-ROW', '1774', 1.2434, 'D', {
		...OFFICIAL(
			'X-OTK → X-ROW',
			doc(
				'rowiki-leu',
				'Pe teritoriul românesc pătrund foarte multe monede, de-a lungul secolelor circulând: taleri turcești'
			)
		),
		informational: true,
		regional: true,
		note: 'Wallachia, under Ottoman suzerainty, used Ottoman and other foreign coin (“taleri turcești”, Romanian Wikipedia); its leu of account, of 40 para like the kuruş, is the catalogue’s next unit for the region. A regional successor shown for the lineage, not a changeover: no source gives a rate. The ratio is the two units’ values in the app’s data for 1774 (derived), about 1¼ kuruş to the leu.'
	}),
	link('X-HTL', 'X-HTA', '1813', 8.25, 'C', {
		...WIKI('Haitian gourde', '2026-12-16'),
		note: 'The first gourde “replaced the livre at a rate of G 1 = 8 livres and 5 sous”: the island’s old rating of the piastre gourde, the Spanish dollar, which a price list of 1786 gives as 8 livres 5 sous of Saint-Domingue (McCusker, Money and Exchange in Europe and America, p. 286, n. 90).'
	}),
	// R-024 (2026-12-16): regional successors for currencies that end with no named heir.
	link('X-EGB', 'X-EGD', '-0322', 2.3407, 'D', {
		...WIKI('Ptolemaic coinage', '2026-12-16'),
		informational: true,
		regional: true,
		note: 'Egypt’s next money of its own in the catalogue. “The Ptolemaic dynasty introduced standard coinage to Egypt, where pre-existing native dynasties made only very limited use of coins.” A regional successor shown for the lineage, not a changeover: no source gives a rate between the two. The ratio compares the copper deben’s silver value at its last point (c. 1085 BCE) with the drachm’s at its first (c. 230 BCE) (derived).'
	}),
	link('X-EGG', 'X-EGD', '-0322', 0.10115, 'D', {
		...WIKI('Ptolemaic coinage', '2026-12-16'),
		informational: true,
		regional: true,
		note: 'Egypt’s next money of its own in the catalogue, after the Ptolemies “introduced standard coinage to Egypt”. A regional successor shown for the lineage, not a changeover: no source gives a rate between the two. The ratio compares the gold deben’s silver value (c. 2125 BCE, its only point) with the drachm’s first (c. 230 BCE) (derived).'
	}),
	link('X-XBS', 'X-XPA', '-0060', 0.35595, 'D', {
		...WIKI('Iran', '2026-12-16'),
		informational: true,
		regional: true,
		note: 'Babylonia’s money after its last price records: “The Parthians gradually challenged Seleucid rule over Iran, eventually securing control through the 142 BC conquest of Babylonia.” A regional successor shown for the lineage, not a changeover: no source gives a rate between the two. The ratio is the two coins’ silver in the app’s data for 60 BCE (derived).'
	}),
	link('X-ING', 'X-INV', '0750', 0.03038, 'D', {
		...WIKI('Coinage of India', '2026-12-16'),
		informational: true,
		regional: true,
		note: 'North India’s next currency in the catalogue. A regional successor shown for the lineage, not a changeover: no source gives a rate between the two. The ratio compares the Gupta dinar’s gold (461) with the dramma’s silver (c. 790), at the app’s gold–silver ratio of about 8.45 to 1 around 750 (derived).'
	}),
	link('X-INV', 'X-IND', '1100', 0.625, 'D', {
		...WIKI('Coinage of India', '2026-12-16'),
		informational: true,
		regional: true,
		note: 'North India’s next currency in the catalogue. A regional successor shown for the lineage, not a changeover: no source gives a rate between the two. The ratio compares the two coins’ silver at the dramma’s last point (c. 956) and the Delhi coin’s first (c. 1145) (derived).'
	}),
	link('X-INC', 'X-INT', '1299', 8.1159, 'D', {
		...WIKI('Coinage of India', '2026-12-16'),
		informational: true,
		regional: true,
		note: 'Gujarat’s next currency in the catalogue, the Delhi Sultanate’s tanka. A regional successor shown for the lineage, not a changeover: no source gives a rate between the two. The ratio is the two coins’ silver in the app’s data for 1299 (derived).'
	}),
	link('X-XAD', 'X-EGM', '1258', 1.0811, 'D', {
		...WIKI('Mamluk Sultanate', '2026-12-16'),
		informational: true,
		regional: true,
		note: '“the Mongols under Hulagu Khan had sacked Baghdad, the intellectual and spiritual center of the Islamic world, in 1258”; “Baybars also reestablished the Abbasid dynasty of caliphs in Cairo, though their role was ceremonial.” The Mamluk dinar is the catalogue’s next caliphal gold. A regional successor shown for the lineage, not a changeover: no source gives a rate between the two. The ratio is the two dinars’ gold in the app’s data for 1258 (derived).'
	}),
	link('X-XAH', 'X-EGM', '1258', 15.29, 'D', {
		...WIKI('Mamluk Sultanate', '2026-12-16'),
		informational: true,
		regional: true,
		note: 'Baghdad fell to the Mongols in 1258, and the Abbasid caliphs were restored in Mamluk Cairo; the Mamluk dinar is the catalogue’s next currency for the region (the Mamluk dirham is not in it). A regional successor shown for the lineage, not a changeover: no source gives a rate between the two. The ratio compares the dirham’s silver (c. 875) with the Mamluk dinar’s gold, at the app’s gold–silver ratio of about 10.7 to 1 for 1258 (derived).'
	}),
	// 2026-12-20: regional successors for the ended currencies whose cards had no “Became”, at the user's word.
	link('X-XGA', 'X-XAR', '-0430', 0.35714, 'D', {
		...OFFICIAL(
			'X-XGA → X-XAR',
			doc(
				'head-1911-aegina',
				'in B.C. 431 the inhabitants were expelled en masse, and the island was occupied by Athenian kleruchs'
			)
		),
		informational: true,
		regional: true,
		note: 'Athens took Aegina in 431 BCE: “the inhabitants were expelled en masse, and the island was occupied by Athenian kleruchs”. A regional successor shown for the lineage, not a changeover: no source gives a rate between the two. The ratio is the two coins’ silver in the app’s data for 430 BCE (derived).'
	}),
	link('X-XGK', 'X-XAR', '-0242', 0.53942, 'D', {
		...OFFICIAL(
			'X-XGK → X-XAR',
			doc('head-1911-corinth', 'until it became a member of the Achaean League')
		),
		informational: true,
		regional: true,
		note: 'Corinth struck its staters “until it became a member of the Achaean League”, in 243 BCE. Athens’s drachma is the catalogue’s next currency for Greece; the League’s own coins are not in it. A regional successor shown for the lineage, not a changeover: no source gives a rate between the two. The ratio is the two coins’ silver in the app’s data for 243 BCE (derived).'
	}),
	link('X-XTY', 'X-XRD', '0066', 0.20703, 'D', {
		...WIKI('Tyrian shekel', '2026-12-20'),
		informational: true,
		regional: true,
		note: 'The shekels “were replaced by the First Jewish Revolt coinage in 66 AD”, which is not in the catalogue; the denarius, the money of Roman Syria and Judaea, is its next currency for the region. A regional successor shown for the lineage, not a changeover: no source gives a rate between the two. The ratio is the two coins’ silver in the app’s data for 66 CE (derived).'
	}),
	link('X-XVT', 'X-XUD', '0711', 3.9248, 'D', {
		...WIKI('Visigothic coinage', '2026-12-20'),
		informational: true,
		regional: true,
		note: 'The kings’ coinage went on until “Visigothic rule was ended by the Islamic conquest of Iberia”, then ruled from Damascus. A regional successor shown for the lineage, not a changeover: no source gives a rate between the two. The ratio compares the tremissis’s gold (c. 710) with the Umayyad dinar’s (from 697) (derived).'
	}),
	link('X-XFD', 'X-XLT', '1203', 50.156, 'D', {
		...WIKI('Livre tournois', '2026-12-20'),
		informational: true,
		regional: true,
		note: 'France’s next currency in the catalogue, whose pound of 240 deniers followed the Frankish one: “The livre tournois was, in common with the original livre of Charlemagne, divided into 20 sols”. The deniers of the years between are not in it. A regional successor shown for the lineage, not a changeover: no source gives a rate between the two. The ratio compares the denier’s silver (c. 870) with the livre’s (1258) (derived).'
	}),
	link('X-XAK', 'X-ESM', '1269', 0.0687, 'D', {
		...WIKI('Almohad dinar', '2026-12-20'),
		informational: true,
		regional: true,
		note: 'Spain’s next currency in the catalogue. In the Maghreb the Hafsid and Marinid dinar followed. A regional successor shown for the lineage, not a changeover: no source gives a rate between the two. The ratio compares the dinar’s gold with the maravedí’s silver at its first point (1312), at the app’s gold–silver ratio of about 10.7 to 1 for 1269 (derived).'
	}),
	link('X-XCB', 'X-EGM', '1291', 1.8222, 'D', {
		...WIKI('Bezant', '2026-12-20'),
		informational: true,
		regional: true,
		note: 'The Mamluks of Egypt took Acre, the kingdom’s last city, in 1291. The crusaders’ bezants “were modelled on the Fatimid dinar”, and the Mamluk dinar is the catalogue’s next currency for the region. A regional successor shown for the lineage, not a changeover: no source gives a rate between the two. The ratio is the two coins’ gold in the app’s data for 1270 (derived).'
	}),
	link('X-XFF', 'X-XFL', '1533', 0.1321, 'D', {
		...WIKI('Florentine florin', '2026-12-20'),
		informational: true,
		regional: true,
		note: 'Florence reckoned in both: “the lira was used for smaller transactions (wages, food purchases), the florin was for larger transactions”. The lira went on after the florin’s last coins in 1533. A regional successor shown for the lineage, not a changeover. The ratio is the two units’ values in the app’s data for 1533, about 7½ lire to the florin (derived).'
	}),
	link('X-CNZ', 'X-CNW', '1368', 0.030001, 'D', {
		...WIKI('Jiaochao', '2026-12-20'),
		informational: true,
		regional: true,
		note: 'The Yuan dynasty fell in 1368. Copper cash, which the notes had been counted in, is what people went back to; the Ming’s own notes, from 1375, are in the catalogue beside it. A regional successor shown for the lineage, not a changeover: no source gives a rate between the two. The ratio compares the silver a guan of notes was worth at its last point (1346) with the cash’s in 1368 (derived), about 33 cash to the guan.'
	}),
	link('X-XVD', 'X-XVL', '1797', 0.044167, 'D', {
		...WIKI('Ducat', '2026-12-20'),
		informational: true,
		regional: true,
		note: 'The Republic of Venice ended in 1797; the lira, which Venice had long counted in, went on until 1848. A regional successor shown for the lineage, not a changeover. The ratio is the two units’ values in the app’s data for 1797, about 22.6 lire to the ducat (derived).'
	}),
	link('X-BEG', 'NLG', '1484', 0.16799, 'D', {
		...WIKI('Dutch guilder', '2026-12-20'),
		informational: true,
		regional: true,
		note: 'The guilder was made the Low Countries’ unit in 1434, at 6 to the Flemish pound, and is the catalogue’s next currency for Flanders. A regional successor shown for the lineage, not a changeover. The ratio is the two units’ silver in the app’s data for 1484 (derived).'
	}),
	link('X-BEB', 'NLG', '1601', 63.444, 'D', {
		...WIKI('Dutch guilder', '2026-12-20'),
		informational: true,
		regional: true,
		note: 'The guilder was made the Low Countries’ unit in 1434, at 60 Brabant groats, and is the catalogue’s next currency for Brabant. A regional successor shown for the lineage, not a changeover. The ratio is the two units’ silver in the app’s data for 1601 (derived).'
	}),
	link('X-CZG', 'X-DEI', '1566', 20.622, 'D', {
		...WIKI('Prague groschen', '2026-12-20'),
		informational: true,
		regional: true,
		note: 'Ferdinand I “abruptly ended the minting of Prague groschen” in 1547. Bohemia’s own tolar “replaced the Prague groschen both internally and abroad”; the Reichsthaler, the Empire’s standard thaler from 1566, stands for it here. A regional successor shown for the lineage, not a changeover: no source gives a rate between the two. The ratio compares the groschen’s silver at its last point (1485–1526) with the Reichsthaler’s (derived).'
	}),
	link('X-XRG', 'X-DEI', '1626', 0.73559, 'D', {
		...WIKI('Reichsthaler', '2026-12-20'),
		informational: true,
		regional: true,
		note: 'The Empire’s standard silver coin, introduced “in 1566 for use in all German states”, went on after the gold gulden. A regional successor shown for the lineage, not a changeover. The ratio compares the gulden’s gold with the thaler’s silver in the app’s data for 1626 (derived).'
	}),
	link('X-NLL', 'NLG', '1713', 0.46716, 'D', {
		...WIKI('Dutch guilder', '2026-12-20'),
		informational: true,
		regional: true,
		note: 'The lion dollar was a coin rated in guilders, which went on as the Republic’s unit. A regional successor shown for the lineage, not a changeover. The ratio is the two units’ silver in the app’s data for 1713, about 2.14 guilders to the dollar (derived).'
	}),
	link('X-USW', 'X-NJC', '1710', 1440, 'D', {
		...WIKI('Wampum', '2026-12-20'),
		informational: true,
		regional: true,
		note: 'The colonies’ pounds took wampum’s place; New Jersey’s stands for them, as its proclamation set “the rate at six white or three black to one penny”. A regional successor shown for the lineage, not a changeover. The ratio is that rate, 1,440 white beads to the pound (derived), not one of 1710.'
	}),
	link('X-XTB', 'X-XTS', '1909', 20 / 3, 'B', {
		...WIKI('Tibetan srang', '2026-12-25'),
		informational: true,
		leftEarly: true,
		note: 'The srang was struck from 1909 and passed beside the tangka, 6⅔ tangkas of 15 skar to the srang of 100. Each converts by its own value, not through this link.'
	}),
	link('X-XTS', 'CNY', '1959', 50, 'B', {
		...WIKI('Tibetan srang', '2026-12-25'),
		seeAlso: ALSO(
			'X-XTS → CNY',
			read(
				'An unsigned article on China’s monetary unification, lsqn.cn, July 2009',
				'https://www.lsqn.cn/teach/LUNWEN/200907/132501_8.html',
				'西藏自治区筹备委员会又颁布了在全区废除和收兑藏币的布告'
			)
		),
		informational: true,
		note: 'On 10 August 1959 China’s authorities in Tibet abolished its own money, and called in the notes at 50 srang to the yuan. Each converts by its own value, not through this link.'
	}),
	link('X-UZB', 'X-SUB', '1924', 91.799, 'D', {
		...WIKI('Soviet ruble', '2026-12-20'),
		informational: true,
		regional: true,
		note: 'Bukhara’s lands became part of the Soviet Union in 1924, whose rouble of that year is the catalogue’s next currency for the region. A regional successor shown for the lineage, not a changeover: no source gives a rate between the two. The ratio compares the tenga’s value in US dollars in 1918, the last it has, with the rouble’s in 1924 (derived).'
	}),
	link('X-UZV', 'X-SUB', '1924', 1544.2, 'D', {
		...WIKI('Soviet ruble', '2026-12-20'),
		informational: true,
		regional: true,
		note: 'Khiva’s lands became part of the Soviet Union in 1924, whose rouble of that year is the catalogue’s next currency for the region. A regional successor shown for the lineage, not a changeover: no source gives a rate between the two. The ratio compares the tenga’s value in US dollars in 1919, the last it has and far below that of 1918, with the rouble’s in 1924 (derived).'
	}),
	link('X-VNQ', 'X-ICP', '1945', 4.5, 'D', {
		...WIKI('Vietnamese cash', '2026-12-20'),
		informational: true,
		regional: true,
		note: 'Cash was official “until the Nguyễn dynasty in 1945, and remained in circulation in North Vietnam until 1948”. The French piastre, used beside it from 1885, is the catalogue’s currency for Vietnam after it. A regional successor shown for the lineage, not a changeover. The ratio is the two units’ values in the app’s data for 1939, the quan’s last (derived).'
	}),
	link('X-DOR', 'X-DOT', '1865', 404.6, 'D', {
		...WIKI('Dominican peso', '2026-12-20'),
		informational: true,
		regional: true,
		note: 'Spain ruled again from 1861 to 1865; the restored republic’s paper is the catalogue’s next currency for the country. A regional successor shown for the lineage, not a changeover: no source gives a rate between the two. The ratio compares the two papers’ values in US dollars in 1861 and 1865 (derived).'
	}),
	link('X-DOT', 'X-DOS', '1877', 400, 'D', {
		...WIKI('Dominican peso', '2026-12-20'),
		informational: true,
		regional: true,
		note: 'The paper had left circulation by the time “The Dominican Republic decimalized in 1877”. A regional successor shown for the lineage, not a changeover. The ratio is the paper’s last legal rate, 400 to the hard peso (García, Compendio, vol. 4); the silver peso of 1877 stands for that coin.'
	}),
	link('X-RUS', 'X-SUA', '1922', 1.8236, 'D', {
		...OFFICIAL(
			'X-RUS → X-SUA',
			doc('pogrebetsky-1924', 'аннулированы, без какой-либо компенсации держателей')
		),
		informational: true,
		regional: true,
		note: 'The Soviet government annulled the Siberian notes in February 1920, “without any compensation to the holders” (Pogrebetsky, translated). The Soviet rouble of 1922 is the catalogue’s next currency for the region. A regional successor shown for the lineage, not a changeover: no source gives a rate between the two. The ratio compares their values in US dollars in 1920 and 1922 (derived).'
	}),
	// R-171. The first Northeast notes replaced Manchukuo's one for one.
	link('X-CNM', 'X-CNE', '1945-12', 1, 'B', {
		...OFFICIALS(
			'X-CNM → X-CNE',
			cigManchuria(
				1,
				'the Manchukuo currency is exchangeable for it at the rate of 1:1 in Nationalist-controlled areas'
			)
		),
		note: 'Exchanged one for one where the Nationalist government held the north-east. The notes are said to have come out on 21 December 1945, by a provincial gazetteer seen only at second hand. The Soviet army’s notes, which passed beside them, went at two to one from August 1946. In Communist-held areas the notes of the Tung Pei Bank and of provincial banks were legal tender instead'
	}),
	link('X-CNE', 'X-CNG', '1948-08-19', 300_000, 'A', {
		...OFFICIALS(
			'X-CNE → X-CNG',
			read(
				'金圓券發行辦法 (regulations for the issue of gold yuan notes), article 5, Presidential Gazette no. 80, 20 August 1948, as shown by the National Archives Administration (Taiwan)',
				'https://www.archives.gov.tw/tw/arctw/69-2018.html',
				'東北流通券以叁拾萬圓折合金圓壹圓'
			)
		),
		note: '300,000 Northeast yuan to the gold yuan, against 3,000,000 of the ordinary yuan'
	}),
	link('X-CNC', 'X-CNG', '1948-08-19', 150_000, 'B', {
		...OFFICIALS(
			'X-CNC → X-CNG',
			CGU_TWENTY,
			doc('tw-court-39-364', '依金圓券發行辦法第五條第一項所定，法幣三百萬元折合金圓券一元之比率')
		),
		note: 'The unit was fixed at 20 yuan, and the gold yuan took 3,000,000 of them: 150,000 units (derived)'
	}),
	link('X-CNJ', 'X-CNU', '1945', 0.22654, 'D', {
		...WIKI('Mengjiang Bank', '2026-12-20'),
		informational: true,
		regional: true,
		note: 'The bank’s notes ended with the Japanese occupation; the Nationalist yuan is the catalogue’s next currency for the region. A regional successor shown for the lineage. The ratio is the two units’ values in the app’s data for 1941 (derived); both fell far before November 1945, when the Mengjiang notes were called in at 2½ to the yuan.'
	}),
	link('X-PEB', 'PES', '1887', 26.13, 'D', {
		...OFFICIALS(
			'X-PEB → PES',
			dargent2021(180, 'el cambio libre era de un sol metálico por 33.33 de papel')
		),
		informational: true,
		regional: true,
		note: 'The silver sol, which the paper had parted from in 1875, went on as Peru’s money. A regional successor shown for the lineage, not a changeover. The ratio is the two units’ values in the app’s data for 1886 (derived). Dargent gives two other rates for the paper’s last days: 33.33 to the silver sol in the market and 25.50 officially.'
	}),
	link('X-MYJ', 'X-MYD', '1945', 52.725, 'D', {
		...WIKI('Japanese government–issued dollar in Malaya and Borneo', '2026-12-20'),
		informational: true,
		regional: true,
		note: 'The occupation’s notes were not exchanged: “After the surrender of Japan, the currency became entirely worthless”. The Malayan dollar, which they had displaced, came back. A regional successor shown for the lineage, not a changeover. The ratio is the two units’ values in the app’s data for 1945 (derived), not a rate at which anyone could change them.'
	}),
	link('X-ESN', 'X-XSD', '1524', 1088, 'C', {
		...OFFICIAL(
			'X-ESN → X-XSD',
			doc('eswiki-tarja', [
				'Carlos V dio varias Ordenanzas en 1524 acerca de la uniformidad del valor de las monedas',
				'los reales de plata de Castilla por 11 sueldos y 4 dineros de Navarra',
				'la libra de Navarra por 10 groses, cada gros por 2 sueldos, y cada sueldo por seis cornados'
			])
		),
		informational: true,
		note: 'Navarre, conquered by Castile in 1512, kept its own money of account, which Charles V’s ordinances of 1524 tied to Castile’s: the silver real at 11 sueldos 4 dineros of Navarre (Heiss, 1869, as Spanish Wikipedia’s “Tarja” quotes him). At 12 dineros to the sueldo that is 136 pennies to the real, and 1,088 to the dollar of 8 reales (derived). The Real Provisión of 30 March 1524 agrees: a libra of 120 cornados (240 pennies) to 60 Castilian maravedís (Spanish Wikipedia, “Moneda en Navarra”). The app’s penny of 1446 held about 0.038 g of silver, the 1524 rate implies about 0.023 g: the coinage was debased between. Each converts by its own value, not through this link.'
	}),
	link('X-DEA', 'X-DET', '1815', 16.704 / ((0.176 * 154) / 147), 'D', {
		...WIKI('Cologne', '2026-12-16'),
		informational: true,
		regional: true,
		note: 'Cologne reckoned in albus through the French years (1794–1814): Metz’s yearly rate of the thaler in albus runs to 1815 (154 from 1790 to 1814, 147 in 1815). “In 1815, at the Congress of Vienna, Cologne was made part of the Kingdom of Prussia”, whose thaler is the albus’s regional successor. A regional successor shown for the lineage, not a changeover: no source found names a rate between the albus and the Prussian thaler. The ratio is the two units’ silver in 1815 (derived): the thaler’s 16.704 g over the albus’s 0.184 g, about 91 albus.'
	}),
	// R-097 (2026-12-16): Puerto Rico's peso into the dollar, by statute.
	link('X-PRP', 'USD', '1900-04-12', 1 / 0.6, 'A', {
		...OFFICIAL('X-PRP → USD', doc('usc-48-755', 'at rate of 60 cents per peso')),
		note: 'The Act of 12 April 1900 (31 Stat. 80, § 11) redeemed the Puerto Rican peso “at rate of 60 cents per peso” and made United States coins the sole legal tender.'
	}),
	// R-104 (2026-12-18): what came before, from sources that state the rate; shown only.
	link('X-XSD', 'X-UYN', '1862', 1, 'B', {
		...OFFICIAL(
			'X-XSD → X-UYN',
			book('el-sitio-54', 4, [
				'reemplazará en la contabilidad al peso nominal de 800',
				'Desde el 1 de enero de 1863 se declara'
			])
		),
		...OFFICIAL(
			'X-XSD → X-UYN (the dollar)',
			book('el-sitio-54', 6, ['El peso de plata español', 'el patacón brasilero de 960 reis'])
		),
		informational: true,
		note: 'Uruguay’s law no. 723 of June 1862 (article 8) kept the Spanish and Mexican dollars and the Brazilian patacón current at one new peso each until coins were struck. The same law’s peso of 100 centésimos replaced in accounts the nominal peso of 800 centésimos, in which the dollar was 1,000: 1.25 old pesos of account to the new one. Each converts by its own value, not through this link.'
	}),
	link('X-OTL', 'X-ALF', '1926', 1 / 22, 'B', {
		...OFFICIAL(
			'X-OTL → X-ALF',
			book('bank-of-albania-history', 15, 'me 22 franga ar, napoloni me 20 franga ar')
		),
		informational: true,
		note: 'Albania, Ottoman until 1912, had no money of its own before 1926; foreign coins passed. From 25 June 1921 the state reckoned its revenue in gold francs, the Turkish lira at 22, the pound sterling at 25 and the napoleon at 20 (Bank of Albania). Each converts by its own value, not through this link.'
	}),
	link('X-FRR', 'X-NHF', '1941', 1, 'D', {
		...WIKI('New Hebrides franc', '2026-12-18'),
		informational: true,
		note: '“Until World War II, the New Hebrides used the French franc and the British and Australian pounds”; the Free French notes of 1941 were New Caledonian franc notes, overprinted. One for one is inferred: both francs were kept at about 43.80 to the US dollar in 1941 (Bank for International Settlements, annual reports for 1941 and 1944). They parted later: 176.625 to the pound was kept in the Pacific until February 1944.'
	}),
	// Currencies named in other currencies' articles (2026-12-20).
	link('X-NIG', 'X-IDJ', '1942-03-11', 1, 'B', {
		...WIKI('Japanese government–issued currency in the Dutch East Indies', '2026-12-20'),
		informational: true,
		note: 'From 11 March 1942 “the only valid currency in the region were military banknotes and existing colonial guilder”; the occupiers “had begun replacing the pre-war currency at par”. The guilder went on in Dutch hands and came back in 1946.'
	}),
	link('X-AUP', 'X-XOP', '1942', 1, 'B', {
		...OFFICIAL(
			'X-AUP → X-XOP',
			doc(
				'schuler-australia-2005',
				'Oceanic shillings were substituted for Australian pounds at 20 Oceanic shillings = 20 Australian shillings'
			)
		),
		informational: true,
		note: 'In Nauru and the Gilbert Islands, the Japanese occupation authorities put their own notes in the Australian pound’s place, shilling for shilling (Schuler 2005). They also issued them in the parts of New Guinea and the Solomon Islands they held. The Australian pound went on in the rest of New Guinea. It was used in the Gilberts from November 1943, and in New Guinea, Nauru and the Solomons from 1945. Each converts by its own value, not through this link.'
	}),
	link('X-SAN', 'SAR', '1928-01-22', 1, 'D', {
		...WIKI('Saudi riyal', '2026-12-21'),
		informational: true,
		note: 'The riyal of 22 January 1928, 24.055 g at .830, “was introduced in place of the Turkish Mejidie currency” (Statesman’s Year-Book 1930); no source gives its rate to the riyal of 1925–27, which was finer. One for one, as the one riyal; by silver about 1.1 (derived).'
	}),
	link('X-RUE', 'X-XTR', '1918', 1, 'C', {
		...WIKI('Transcaucasian ruble', '2026-12-20'),
		informational: true,
		note: 'The Transcaucasian Commissariat’s notes of 1918 were “equivalent to the Russian ruble”.'
	}),
	// R-096: the roubles of 1918–1923.
	link('X-RUE', 'X-UAN', '1918', 1, 'C', {
		...WIKI('Karbovanets', '2026-12-24'),
		informational: true,
		note: 'The law of 19 December 1917 gave the karbovanets the Russian rouble’s gold, “17.424 parts of pure gold”; the first notes came out on 5 January 1918. One for one by that gold (derived). Each converts by its own value, not through this link.'
	}),
	link('X-RUE', 'X-RUN', '1918', 1.2, 'B', {
		...OFFICIAL('X-RUE → X-RUN', NORTH_OLD),
		informational: true,
		note: 'The British plan behind the notes held 40 new roubles, the fixed equivalent of a pound, to be worth 48 old ones, as reported on 30 December 1918. The provisional government at Archangel wanted 45, the State Bank’s own rate. Each converts by its own value, not through this link.'
	}),
	link('X-RUS', 'X-RUP', '1920-06-05', 200, 'B', {
		...OFFICIAL(
			'X-RUS → X-RUP',
			doc('pogrebetsky-1924', 'менивались за 200 рублей—1 рубль новыми знаками')
		),
		informational: true,
		note: 'The law of 5 June 1920 exchanged Siberian notes at 200 to the new rouble. Each converts by its own value, not through this link.'
	}),
	// R-097.
	link('X-NGP', 'X-NGB', '1968-01-29', 1, 'B', {
		...OFFICIAL('X-NGP → X-NGB', SYMES_PAR),
		informational: true,
		note: 'The Bank of Biafra was founded in 1967 to “maintain existing parity of the Nigerian pound”. It issued notes of its own from 29 January 1968, and Nigerian notes stopped being legal tender in Biafra. Each converts by its own value, not through this link.'
	}),
	link('X-RUS', 'X-RUC', '1920-02-18', 1, 'B', {
		...OFFICIAL('X-RUS → X-RUC', CHITA_LAW),
		informational: true,
		note: 'Ataman Semenov’s order made the Chita notes pass equally with the Siberian ones. It “remained only on paper”: the market took them at half the value from the start. Each converts by its own value, not through this link.'
	}),
	link('X-RUS', 'X-RUF', '1920-07-01', 100, 'B', {
		...OFFICIAL('X-RUS → X-RUF', FER_EXCHANGE),
		informational: true,
		note: 'The Far Eastern Republic exchanged Siberian notes at 100 to its rouble from 1 July 1920 at Verkhneudinsk, for ten days. In the Amur region, from 20 September, Siberian and local notes were exchanged at 1,000 to one. Each converts by its own value, not through this link.'
	}),
	link('X-RUE', 'X-RUF', '1920-09-04', 1, 'B', {
		...OFFICIAL('X-RUE → X-RUF', FER_SOVIET),
		informational: true,
		note: 'Under an agreement of 4 September 1920 Soviet Russia’s notes passed equally with the republic’s. The market at Chita paid more for the Soviet notes in 1921, in May nearly six times as much. Each converts by its own value, not through this link.'
	}),
	link('X-XTR', 'X-GEA', '1919', 1, 'C', {
		...WIKI('Georgian maneti', '2026-12-24'),
		informational: true,
		note: 'It “replaced the first Transcaucasian rouble at par”. Each converts by its own value, not through this link.'
	}),
	link('X-GEA', 'X-XTR', '1923-01-10', 1, 'A', {
		...OFFICIAL('X-GEA → X-XTR', CAUCASUS_1923),
		informational: true,
		note: 'The Transcaucasian rouble decreed on 10 January 1923 was one Georgian rouble, 100 Azerbaijani or 150 Armenian ones. Each converts by its own value, not through this link.'
	}),
	link('X-AZR', 'X-XTR', '1923-01-10', 100, 'A', {
		...OFFICIAL('X-AZR → X-XTR', CAUCASUS_1923),
		informational: true,
		note: 'The Transcaucasian rouble decreed on 10 January 1923 took in Azerbaijan’s notes at 100 to one. Each converts by its own value, not through this link.'
	}),
	link('X-AMS', 'X-XTR', '1923-01-10', 150, 'A', {
		...OFFICIAL('X-AMS → X-XTR', CAUCASUS_1923),
		informational: true,
		note: 'The Transcaucasian rouble decreed on 10 January 1923 took in Armenia’s notes of 1922 at 150 to one. Each converts by its own value, not through this link.'
	}),
	link('X-AMR', 'X-AMS', '1922-01-01', 15, 'B', {
		...OFFICIAL('X-AMR → X-AMS', ARMENIA_1922),
		informational: true,
		note: 'The decree of 31 December 1921 exchanged the older notes at 15 to the new rouble from 1 to 20 January 1922. Only about 9 of the 42 thousand million roubles outstanding were brought in, and the rest were cancelled. Each converts by its own value, not through this link.'
	}),
	link('X-XCA', 'X-CRR', '1842', 1 / 8, 'C', {
		...WIKI('Costa Rican real', '2026-12-20'),
		informational: true,
		note: 'Costa Rica used the Central American Republic’s real from 1824; its own coins began in 1842. One real for one, 8 to the peso (derived).'
	}),
	link('X-XCA', 'X-HNR', '1832', 1 / 8, 'C', {
		...WIKI('Honduran real', '2026-12-20'),
		informational: true,
		note: 'Honduras used the Central American Republic’s real until “Honduras’s own real was introduced in 1832”. One real for one, 8 to the peso (derived); the Honduran real was soon debased.'
	}),
	link('X-ITB', 'X-FRR', '1800', 1.303, 'D', {
		...WIKI('Luccan lira', '2026-12-24'),
		informational: true,
		note: 'The lira circulated “until 1800, when the French franc was introduced”. No source gives the rate; the ratio is the two moneys’ silver in the app’s data, 4.5 g to 3.45 g (derived).'
	}),
	link('X-XCA', 'X-SVR', '1828', 1 / 8, 'C', {
		...WIKI('Salvadoran real', '2026-12-24'),
		informational: true,
		note: 'The Central American Republic’s reales circulated in El Salvador, whose own coins began in 1828. One real for one, 8 to the peso (derived).'
	}),
	link('X-DEI', 'X-DEN', '1690', 0.75, 'B', {
		...WIKI('North German thaler', '2026-12-24'),
		informational: true,
		note: 'The Leipzig standard of 1690 set the thaler of account at three quarters of the Reichsthaler coin, which went on. Each converts by its own silver, not through this link.'
	}),
	link('X-ITN', 'X-ITQ', '1812', 1 / 4.4, 'B', {
		...WIKI('Neapolitan lira', '2026-12-20'),
		informational: true,
		seeAlso: ALSO('X-ITN → X-ITQ', held('X-ITQ', 'o di lire 440000')),
		note: 'Murat’s lira “replaced the piastra, which circulated again following the restoration of Bourbon rule”. A decree of the time puts 100,000 ducats at 440,000 lire (“o di lire 440000”), so 4.4 lire to the ducat (R-199). Each converts by its own silver, not through this link.'
	}),
	link('X-XLP', 'X-XLT', '1667', 0.8, 'C', {
		...WIKI('Livre parisis', '2026-12-20'),
		informational: true,
		note: 'The livre parisis, worth 1¼ livres tournois, “was finally abolished as a unit of account by Louis XIV in 1667”.'
	}),
	link('NLG', 'X-IDG', '1602', 1, 'C', {
		...WIKI('Netherlands Indies guilder', '2026-12-25'),
		informational: true,
		note: 'The VOC, founded in 1602, counted in “a notional guilder, divided into 20 notional stuivers”, as at home. It kept to the silver of 1608 while the Dutch guilder went on losing a little. Each converts by its own value, not through this link.'
	}),
	link('X-IDG', 'X-NIG', '1817-01-14', 1.5, 'C', {
		...OFFICIAL(
			'X-IDG → X-NIG',
			doc(
				'wmp-nederlandsch-indie',
				'Bij publicatie van 14 januari 1817 (Indisch Staatsblad no. 4) werd de Nederlandse zilveren gulden tot standpenning verklaard'
			)
		),
		informational: true,
		note: 'The publication of 14 January 1817 rated the new guilder at 120 duits, as it did the Java rupee, which had passed for 30 stuivers. The Company’s unit was 20 stuivers, or 80 duits: one and a half to the new guilder (derived). Each converts by its own value, not through this link.'
	}),
	// R-104: the Java rupee, struck on the pattern of the Mughal rupee, into the Indies guilder.
	link('X-INM', 'X-IDV', '1747', 1, 'D', {
		...WIKI('Netherlands Indies guilder', '2026-12-25'),
		informational: true,
		leftEarly: true,
		note: 'In Java only: the rupee struck at Batavia from 1747 was “identical in weight to the Surat rupee of the Mughal Empire”, whose coins had passed there since the 1690s. One for one, by weight. Each converts by its own value, not through this link.'
	}),
	link('X-IDV', 'X-NIG', '1817-01-14', 1, 'B', {
		...OFFICIAL(
			'X-IDV → X-NIG',
			doc('wmp-nederlandsch-indie', [
				'Bij publicatie van 14 januari 1817 (Indisch Staatsblad no. 4) werd de Nederlandse zilveren gulden tot standpenning verklaard',
				'Javase, Surat en Arcot ropij'
			])
		),
		informational: true,
		note: 'The publication of 14 January 1817 made the guilder the standard coin of the Indies and rated the guilder and the rupees of Java, Surat and Arcot at 120 duits each, so one for one. That overrated the guilder against the silver coins. Each converts by its own value, not through this link.'
	}),
	link('X-GHA', 'GBP', '1889-04-12', 40 / 9, 'B', {
		...OFFICIAL('X-GHA → GBP', book('chalmers-1893', 215, 'to demonetise gold dust and nuggets')),
		informational: true,
		note: 'Ordinance No. 9 of 12 April 1889 demonetised gold dust and nuggets, leaving British coin. The ratio is the ackie’s legal rating of 1880, 4s 6d (£3 12s the ounce of 16 ackies). Each converts by its own value, not through this link.'
	}),
	link('X-PHF', 'PHP', '1903', 1.1957, 'D', {
		...WIKI('Philippine peso', '2026-12-16'),
		informational: true,
		note: 'The Spanish-Filipino peso, by then worth little more than its silver, stayed legal tender “until 1904, when the American authorities demonetized them in favor of the new US-Philippine peso”, a peso of 50 US cents in gold. The ratio is the app’s own rates for 1903 (derived).'
	}),
	// R-097 (2026-12-16): predecessors from the cached articles, shown only.
	link('GBP', 'X-IEO', '1460', 0.8, 'C', {
		...WIKI('Irish pound', '2026-12-16'),
		informational: true,
		note: 'Irish coins had been at par with sterling since King John’s time, about 1210. In 1460 the Irish parliament at Drogheda made the English penny pass for a penny farthing, so an Irish pound was four fifths of a pound sterling. Each converts by its own value, not through this link.'
	}),
	link('X-XSD', 'X-CAP', '1760', 4, 'C', {
		...WIKI('Canadian pound', '2026-12-16'),
		informational: true,
		alongside: true,
		note: 'The pound was a unit of account; the coins were mostly Spanish dollars, rated by the Halifax rating, “which set the value of one Spanish dollar equal to five shillings”: four dollars to the pound.'
	}),
	link('EGP', 'X-LSP', '1919', 0.3844, 'D', {
		...WIKI('Syrian pound', '2026-12-16'),
		informational: true,
		note: '“The Egyptian pound was used in the territories under French and British mandates, including Lebanon”, until the Lebanese–Syrian pound, “introduced in 1919 and was set at a value of 20 francs”. The ratio is the app’s own rates for 1920, the first year both have (derived).'
	}),
	link('X-DEP', 'X-LVU', '1919-03-27', 2, 'B', {
		...WIKI('Latvian ruble', '2026-12-16'),
		informational: true,
		alongside: true,
		note: 'Ostmarks, papiermarks and rubles circulated in Latvia; “On 27 March 1919 the exchange rates for the Latvian ruble were fixed at 1 ostmark, 2 papiermarks and 1.5 imperial rubles.”'
	}),
	link('X-RUE', 'X-LVU', '1919-03-27', 1.5, 'B', {
		...WIKI('Latvian ruble', '2026-12-16'),
		informational: true,
		alongside: true,
		note: '“On 27 March 1919 the exchange rates for the Latvian ruble were fixed at 1 ostmark, 2 papiermarks and 1.5 imperial rubles.”'
	}),
	// R-097 (2026-12-16): predecessors of the colonial currencies, shown only.
	link('NLG', 'ANG', '1940', 1, 'B', {
		...WIKI('Netherlands Antillean guilder', '2026-12-16'),
		informational: true,
		note: 'The Dutch guilder circulated in the islands, with notes and coins issued in the name of Curaçao from 1892 and 1900; “In 1940, following the German occupation of the Netherlands, the link to the Dutch currency was broken”. At par at the separation (inferred).'
	}),
	link('INR', 'X-TZR', '1890', 1, 'B', {
		...WIKI('German East African rupie', '2026-12-16'),
		informational: true,
		note: 'The German East Africa Company “issued rupies which were equivalent to the Indian and Zanzibar rupee”, the coast’s dominant currency.'
	}),
	link('INR', 'X-SOR', '1910', 1, 'B', {
		...WIKI('Italian Somaliland rupia', '2026-12-16'),
		informational: true,
		note: 'The rupia “replaced several currencies, including the Maria Theresa thaler and the Indian rupee, to which it was equal”.'
	}),
	link('X-EAS', 'X-SOM', '1950-05-16', 1, 'B', {
		...WIKI('Somali somalo', '2026-12-16'),
		informational: true,
		note: '“The somalo replaced the East African shilling at par and remained equal to it.”'
	}),
	link('ITL', 'X-SOM', '1950-05-16', 87.49, 'B', {
		...WIKI('Somali somalo', '2026-12-16'),
		informational: true,
		note: 'The somalo “replaced the small amount of Italian lire in circulation at 1 Somalo = L. 87.49”.'
	}),
	// R-024 (2026-12-16): predecessors for currencies that had none, shown only.
	link('X-DKC', 'X-NOR', '1816', 1.25, 'B', {
		...WIKI('Norwegian speciedaler', '2026-12-16'),
		informational: true,
		note: 'The rigsdaler specie, “renamed as the speciedaler in 1816”, was worth 120 skilling, “and the lower-valued Rigsdaler courant worth 4⁄5th of specie or 96 skillings”: 1.25 rigsdaler courant to the speciedaler.'
	}),
	link('X-XCA', 'X-CRP', '1850', 1, 'C', {
		...WIKI('Costa Rican peso', '2026-12-16'),
		informational: true,
		note: 'The Costa Rican peso of 1850 “was initially subdivided into 8 reales and circulated alongside the earlier currency, the real”: the Central American peso of 8 reales, at par.'
	}),
	link('X-KRY', 'X-KPA', '1947-12-06', 1, 'B', {
		...WIKI('Korean yen', '2026-12-16'),
		informational: true,
		note: 'North Korea “continued using the Korean yen for two years”, until the first North Korean won was issued on 6 December 1947; the yen “was replaced by the South Korean won and the North Korean won at par”.'
	}),
	link('X-FRR', 'X-MGC', '1945-12-26', 1.7, 'B', {
		...WIKI('Malagasy franc', '2026-12-16'),
		informational: true,
		note: 'Madagascar’s franc “was pegged at par to the French franc”; the Madagascar-Comores CFA franc “replaced the franc of Madagascar on 26 December 1945”, and “The CFA franc was worth 1.7 French francs until 1948”.'
	}),
	link('X-FRR', 'XPF', '1945-12-25', 2.4, 'A', {
		...OFFICIALS(
			'X-FRR → XPF',
			book('fr-ieom-cfp-2014', 16, [
				'le franc des Colonies françaises du Pacifique (franc CFP)',
				'à compter du 25 décembre 1945, 100 francs CFP s’échangeaient contre 240 francs métropolitains'
			])
		),
		informational: true,
		note: 'Created to spare the colonies the French franc’s devaluation. It was pegged to the dollar, not the franc, until September 1949; each converts by its own value, not through this link.'
	}),
	// R-024 (2026-12-16): successors for the currencies that had none, shown only. Where no source
	// gives a rate, the ratio is the two currencies' metal in the app's own data (derived).
	link('X-XPD', 'X-XAR', '-0329', 0.040887, 'D', {
		...WIKI('Daric', '2026-12-16'),
		informational: true,
		note: 'The daric’s “use ended with Alexander the Great’s invasion in 330 BC, after which they were mostly melted down and recoined as coins of Alexander”, on the Attic standard. By the two coins’ metal in 330 BCE, about 24.5 Attic drachmae to the daric (derived).'
	}),
	link('X-TNC', 'X-XRD', '-0145', 0.1101, 'D', {
		...WIKI('Carthaginian currency', '2026-12-16'),
		informational: true,
		note: '“After the Punic Wars, Carthaginian coinage was replaced by Roman currency.” By metal, the Carthaginian gold shekel’s 3.24 g at the app’s gold–silver ratio of about 10.4 in 146 BCE against a denarius of 3.70 g, about 9.1 denarii to the shekel (derived).'
	}),
	link('X-EGD', 'X-XRD', '-0029', 3.1268, 'D', {
		...WIKI('Ptolemaic coinage', '2026-12-16'),
		informational: true,
		note: '“After Egypt was annexed into the Roman Empire and the Ptolemaic dynasty ceased to exist, its currency still remained in circulation”; Roman Egypt kept a closed system of tetradrachms reckoned equal to the denarius. By the app’s values in 30 BCE, about 3.1 Ptolemaic drachms to the denarius (derived).'
	}),
	link('X-XSE', 'X-XPA', '-0140', 0.86543, 'D', {
		...WIKI('Parthian coinage', '2026-12-16'),
		informational: true,
		note: 'The Parthians took Seleucia in 141 BCE, and “Parthian coinage was based on Seleucid and Achaemenid satrapal coinage”. By silver in 141 BCE, about 0.87 Seleucid drachm to the Parthian (derived). Syria went to Rome in 63 BCE.'
	}),
	link('X-XSN', 'X-XDH', '0698', 0.764, 'D', {
		...WIKI('Sasanian coinage', '2026-12-16'),
		informational: true,
		note: '“Following the Arab conquest of Iran, the Umayyad Caliphate copied Sasanian coinage”, and Abd al-Malik’s dirham of 698 kept its silver fabric. By silver, the last Sasanian drachm’s 3.65 g against the dirham’s 2.79 g, about 0.76 drachm to the dirham (derived).'
	}),
	link('X-INK', 'X-ING', '0320', 1.2, 'D', {
		...WIKI('Coinage of India', '2026-12-16'),
		informational: true,
		note: '“The extensive coinage of the Kushan Empire (1st–3rd centuries CE) continued to influence the coinage of the Guptas (320 to 550 CE)”. By gold, 1.2 to the Gupta dinar: Shaka’s dinara of about 320 held about 6.0 g, the Gupta dinar 7.2 g (derived).'
	}),
	link('X-ETA', 'X-XUD', '0697', 3.085, 'D', {
		...WIKI('Aksumite currency', '2026-12-16'),
		informational: true,
		note: 'Aksumite coinage ran from about 270 “until it began its decline in the first half of the 7th century where they started using Dinar”. By gold, the last Aksumite coins’ 1.35 g against the Umayyad dinar’s 4.165 g, about 3.1 to the dinar (derived).'
	}),
	link('X-XBT', 'X-OTA', '1453', 0.16538, 'D', {
		...WIKI('Stavraton', '2026-12-16'),
		informational: true,
		note: 'The stavraton was “a type of silver coin used during the last century of the Byzantine Empire”, which fell to the Ottomans in 1453; their money was the akçe. By silver in 1448, about 6.0 akçe to the stavraton (derived).'
	}),
	link('X-EGA', 'X-OTA', '1517', 0.02015, 'D', {
		...WIKI('Mamluk Sultanate', '2026-12-16'),
		informational: true,
		note: 'The Mamluk Sultanate “was conquered by the Ottoman Empire in 1517”. By the two coins’ metal that year, about 50 akçe to the ashrafi (derived).'
	}),
	link('X-INT', 'X-INM', '1540', 1.018, 'D', {
		...WIKI('Rupee', '2026-12-16'),
		informational: true,
		note: 'Sher Shah Suri “issued a coin of silver, weighing 178 grains, which was also termed the Rupiya”, in place of the sultanate’s tanka. By silver, about 1.02 tanka to the rupee (derived).'
	}),
	link('X-INW', 'INR', '1860', 6685.8, 'D', {
		...WIKI('Shell money', '2026-12-16'),
		informational: true,
		note: '“Cowries or kaudi were used as means of exchange in India since ancient times up to around 1830”; in Orissa the East India Company abolished them “in favour of silver” in 1805. By the app’s values for 1845 (Elliot’s 6,600 to the rupee), about 6,700 cowries to the rupee (derived).'
	}),
	link('X-ITP', 'X-XFL', '1406', 0.98925, 'D', {
		...WIKI('Republic of Pisa', '2026-12-16'),
		informational: true,
		note: 'Pisa “lost its independence to Florence in 1406”. By silver that year, the Pisan and Florentine lire were about equal: 0.99 Pisan lira to the Florentine (derived).'
	}),
	link('X-BEG', 'NLG', '1434', 1 / 6, 'B', {
		...WIKI('Dutch guilder', '2026-12-16'),
		informational: true,
		alongside: true,
		note: 'Philip the Good’s reform of 1434 made the stuiver “equal to 2 Flemish grote or 3 Brabant grote” and the gulden “equal to 20 stuiver”: the Flemish pound of 240 groats was 6 gulden.'
	}),
	link('X-BEB', 'NLG', '1434', 60, 'B', {
		...WIKI('Dutch guilder', '2026-12-16'),
		informational: true,
		alongside: true,
		note: 'Philip the Good’s reform of 1434 made the stuiver “equal to 2 Flemish grote or 3 Brabant grote” and the gulden “equal to 20 stuiver”: 60 Brabant groats to the gulden.'
	}),
	// R-138: display only.
	link('X-ESM', 'X-ESR', '1497', 34, 'B', {
		...WIKI('Spanish real', '2026-12-20'),
		informational: true,
		regional: true,
		note: 'The ordinance of 1497 kept the silver real, “subdivided into 34 maravedíes”. The maravedí stayed the small unit of account; the app’s own figures for it stop in 1496, and from then it is a 34th of the real. A regional successor shown for the lineage, not a changeover. Each converts by its own value, not through this link.'
	}),
	link('X-XSD', 'X-ESR', '1737', 1 / 20, 'B', {
		...WIKI('Spanish real', '2026-12-20'),
		informational: true,
		alongside: true,
		note: 'Two units side by side, not one replacing the other. The dollar was a coin of eight silver reales; the real de vellón, the money of account, parted from silver after 1600 and “was finally fixed in 1737 at 1⁄20 dollar”. Before then, by the app’s silver values, the dollar was worth 8 reales in 1550, about 12 in 1640 and 26 in 1679 (derived). Each converts by its own value, not through this link.'
	}),
	link('X-ESR', 'X-ESE', '1864', 10, 'B', {
		...WIKI('Spanish escudo', '2026-12-20'),
		informational: true,
		note: '“The escudo replaced the real at a rate of 10 reales = 1 escudo.” Each converts by its own value, not through this link.'
	}),
	link('X-PLK', 'X-PLO', '1497', 30, 'C', {
		...WIKI('Polish złoty', '2026-12-20'),
		informational: true,
		note: 'The złoty was 30 grosz: “An exchange rate of 30 grosz was imposed for one gold piece, which remained the traditional subdivision until the 19th century.” Each converts by its own value, not through this link.'
	}),
	link('X-ITD', 'X-ITS', '1816-08-06', 0.842, 'B', {
		...OFFICIALS('X-ITD → X-ITS', doc('liganda-itsa', '0.842 Piedmontese Lira')),
		informational: true,
		note: 'The new lira, equal to the French franc, was rated at 0.842 of the old. By silver it was 0.847 (4.5 g against 5.311 g, derived). Each converts by its own value, not through this link.'
	}),
	link('X-EGD', 'X-EGR', '0020', 0.782, 'D', {
		...OFFICIALS(
			'X-EGD → X-EGR',
			book(
				'butcher-ponting-2005',
				104,
				'replacing each Ptolemaic tetradrachm with a debased Neronian one'
			)
		),
		informational: true,
		note: 'Rome’s tetradrachms of Alexandria, from 20 CE, replaced the Ptolemies’ slowly: their coins leave the hoards only under Nero. No rate is known; by the app’s values half a century apart, about 0.78 Ptolemaic drachm to the Roman Egyptian (derived). Each converts by its own value, not through this link.'
	}),
	link('X-EGR', 'X-XRD', '0296', 4, 'C', {
		...OFFICIALS(
			'X-EGR → X-XRD',
			book('harper-2016', 814, ['4 drachmai = 1 tetradrachm', '1 tetradrachm = 1 denarius'])
		),
		informational: true,
		note: 'Four drachmas, a tetradrachm, were a denarius. Egypt’s own coinage ended about 296 CE, and the empire’s took its place; accounts went on counting in drachmas at the same rate.'
	}),
	// R-137: display only.
	link('X-XAM', 'X-XAK', '1147', 2.277 / 3.687, 'D', {
		...OFFICIALS(
			'X-XAM → X-XAK',
			book(
				'locatelli-2025',
				42,
				'when the Almohads succeeded in conquering the Almoravid territories and introduced their own gold dinars.'
			)
		),
		informational: true,
		note: 'The Almohads “introduced their own gold dinars” as they took the Almoravids’ lands, between 1147 and 1172. By gold, 2.28 g against 3.69 g: 0.62 of an Almoravid dinar (derived); no official rate is known. Each converts by its own value, not through this link.'
	}),
	// R-130: currencies from before 1800. All display only.
	link('X-CNW', 'X-CNZ', '1260', 1000, 'D', {
		...WIKI('Jiaochao', '2026-12-19'),
		informational: true,
		note: 'The notes were counted in guan (strings), nominally 1,000 cash, but were set against silver and not paid out in coin, so the ratio is nominal. Each converts by its own value, not through this link.'
	}),
	link('X-XRG', 'X-DEI', '1566', 68 / 75, 'C', {
		...OFFICIALS(
			'X-XRG → X-DEI',
			book('shaw-1895', 367, 'the gold gulden was put at 75 kreutzers'),
			doc('dewiki-reichstaler', 'im Wert von 68 Kreuzer als offizielles Geld des Reiches')
		),
		informational: true,
		alongside: true,
		note: 'The Reichsthaler was set at 68 kreuzer in 1566, against 75 for the gold gulden in the ordinance of 1559: 0.91 gold gulden to the thaler (derived, from two ordinances seven years apart). Each converts by its own value, not through this link.'
	}),
	link('X-DEI', 'X-ATT', '1750', 23.39 / 25.746, 'C', {
		...WIKI('Conventionsthaler', '2026-12-19'),
		informational: true,
		note: 'The Conventionsthaler was introduced “as the successor to the Reichsthaler on 7 November 1750 in the Austrian crown lands”. By silver, 23.39 g against 25.75 g: 0.91 of the old thaler (derived). Each converts by its own value, not through this link.'
	}),
	link('X-DEI', 'X-DET', '1750', 16.704 / 25.746, 'C', {
		...OFFICIALS(
			'X-DEI → X-DET',
			doc(
				'dewiki-reichstaler',
				'Ab 1750 prägte Preußen eine mit der Beschriftung „Reichsthaler“ versehene Münze im Graumannschen 14-Taler-Fuß, die nur etwa zwei Drittel des eigentlich erforderlichen Feinsilbers enthielt.'
			)
		),
		primarySuccessor: true,
		note: 'Prussia kept the name Reichsthaler for a lighter coin, with about two-thirds of the silver: 16.704 g against 25.75 g (derived). Until then each keeps its own value; money carried on into later years passes at this rate (R-192).'
	}),
	// R-139: the rate is the statute's, not derived.
	link('X-DEL', 'X-DEG', '1875', 1 / 1.2, 'A', {
		...OFFICIALS(
			'X-DEL → X-DEG',
			doc(
				'de-reichsgoldmuenzen-1871',
				'8 Mark 5⅓ Schilling lübischer und hamburgischer Kurant-Währung'
			),
			doc(
				'de-muenzgesetz-1873',
				'die Mark lübischer oder hamburgischer Kurantwährung zum Werthe von 1'
			)
		),
		note: 'The Coinage Act of 4 December 1871 rated the ten-mark piece at 8 marks 5⅓ schillings in Lübeck and Hamburg courant, and the Coinage Act of 9 July 1873 the courant mark at 1⅕ marks: 0.833 mark courant to the new mark (derived). Hamburg’s and Lübeck’s courant coins were withdrawn in 1875. Until then each keeps its own value; money carried on into later years passes at this rate (R-192).'
	}),
	link('NLG', 'X-NLL', '1606', 1.9, 'B', {
		...OFFICIALS(
			'NLG → X-NLL',
			doc(
				'nlwiki-leeuwendaalder',
				"Bij de munthervorming van 1606 werd de leeuwendaalder geaccepteerd als een van de 'generaliteitsmunten'. De waarde steeg naar 38 stuivers, en in 1659 werd de koers op 42 stuivers gebracht."
			)
		),
		informational: true,
		alongside: true,
		note: 'The tariff of 1606 set the lion dollar at 38 stuivers, 1.9 guilders of 20 stuivers; Shaw (p. 356) has the same. It passed at 32 stuivers in 1575 and 42 from 1659. The two went on side by side, so each converts by its own value, not through this link.'
	}),
	link('X-INY', 'X-INH', '1643', 1, 'D', {
		...WIKI('Vijayanagara coinage', '2026-12-19'),
		informational: true,
		note: 'Vijayanagara’s coins were used “even after they ceased to exist”, and the Madras pagoda was the same kind of coin, struck by a later mint. Nothing was exchanged between the two, so the ratio is nominal. Each converts by its own value, not through this link.'
	}),
	link('X-PLT', 'X-PLO', '1528', 1.5, 'B', {
		...OFFICIALS(
			'X-PLT → X-PLO',
			doc('foltz-1912', [
				'Die Mark wurde von nun an auch in Polen gleich 20 Groschen zu 3 Schillingen gerechnet, während 30 Groschen einen polnischen Gulden ausmachten'
			])
		),
		informational: true,
		note: 'The mint laws of 1528 and 1529 put Prussia’s coins on Poland’s standard. The mark was 20 groschen and the złoty (“Polish gulden”) 30: 1½ marks to the złoty. Danzig still paid in marks in the 1550s. Each converts by its own value, not through this link.'
	}),
	link('X-XRG', 'X-DES', '1559', 0.8, 'C', {
		...WIKI('Goldgulden', '2026-12-16'),
		informational: true,
		alongside: true,
		note: 'The imperial ordinance of 1559 set the gold gulden “at 75 Kreuzer”, against a gulden of account of 60 kreuzer, the South German gulden’s division: 0.8 gold gulden to the gulden of account. The South German gulden here starts in 1690.'
	}),
	link('X-HUD', 'X-AHG', '1754', 0.2319, 'D', {
		...WIKI('Ducat', '2026-12-16'),
		informational: true,
		note: '“The still-pure gold coins of Hungary were henceforth called ducats”; from 1754 Hungary counted in the convention gulden (forint). By metal, the ducat’s 3.4819 g of gold at a gold–silver ratio of about 14.5 against the gulden’s 11.6928 g of silver, about 4.3 gulden to the ducat (derived).'
	}),
	link('X-ROW', 'X-ROE', '1867', 2.656, 'D', {
		...WIKI('Romanian leu', '2026-12-16'),
		informational: true,
		note: '“On 22 April 1867, a bimetallic currency was adopted, with the leu equal to 5 grams of 83.5% silver or 0.29032 grams of gold”; the law moved accounts from old lei and parale to new lei, with a table for old debts. By gold, about 2.66 old lei to the new (derived).'
	}),
	link('X-CNL', 'X-CNU', '1914', 0.72, 'B', {
		...WIKI('Yuan (currency)', '2026-12-16'),
		informational: true,
		note: 'The silver yuan “replaced copper cash and various silver ingots called sycees”, which “were denominated in tael”; “The yuan was valued at 0.72 tael”.'
	}),
	link('X-CNW', 'X-CNU', '1914', 1000, 'D', {
		...WIKI('Yuan (currency)', '2026-12-16'),
		informational: true,
		note: '“The Chinese yuan was subdivided into 1,000 cash”, and “The last Chinese cash coins were cast in 1912”. The ratio is nominal: copper cash traded at well over 1,000 to the silver dollar.'
	}),
	link('X-ESB', 'ESP', '1868', 1 / 2.67, 'C', {
		...OFFICIAL(
			'X-ESB → ESP',
			doc(
				'cawiki-lliura-barcelonina',
				'era equivalent 10 rals, 20 sous, 240 diners i 2,67 pessetes'
			)
		),
		informational: true,
		note: 'The Catalan (Barcelona) lliura of the 18th century “was equivalent to 10 reals, 20 sous, 240 diners and 2.67 pesetas” (Catalan Wikipedia). By silver it was nearer 3.1 pesetas (derived).'
	}),
	link('X-ESV', 'ESP', '1868', 1 / 3.75, 'C', {
		...OFFICIAL(
			'X-ESV → ESP',
			doc('cawiki-lliura-valenciana', 'la lliura, equivalent a 3,75 pessetes')
		),
		informational: true,
		note: 'The Valencian lliura, still used by Valencia’s Tribunal de les Aigües for its fines, is “equivalent to 3.75 pesetas” (Catalan Wikipedia). By silver it was nearer 4.3 pesetas (derived).'
	}),
	link('X-ESY', 'ESP', '1868', 0.2572, 'D', {
		...OFFICIAL(
			'X-ESY → ESP',
			doc(
				'cawiki-lliura-mallorquina',
				'per fixar el valor de les coses entre els segles xiii al xix'
			)
		),
		informational: true,
		note: 'The Majorcan lliura of account was used “to fix the value of things between the 13th and 19th centuries” (Catalan Wikipedia), with no rate to the peseta. By silver, its 16.23 g in 1785 against the peseta’s 4.175 g, about 3.9 pesetas to the lliura (derived).'
	}),
	// R-024 (2026-12-16): successors for currencies that had none.
	link('X-ALF', 'ALK', '1947', 5, 'B', {
		...WIKI('Albanian lek', '2026-12-16'),
		note: 'The gold franc (franga ari) was “worth 5 Lek”; “In 1947, the franga-ari was discontinued and the lek was adopted as the main currency unit”.'
	}),
	link('X-JPM', 'X-JPR', '1868-10', 60, 'D', {
		...OFFICIAL(
			'X-JPM → X-JPR',
			doc('jawiki-chogin', '純銀の含有量に応じて金貨単位（両・分・朱）で交換比率が定められ')
		),
		informational: true,
		note: 'Silver money of account was abolished in May 1868, and in October chōgin and mameitagin were exchanged into gold units (ryō, bu, shu) by their pure silver, with no single rate. The ratio is the official rating of 60 monme to the ryō, which the app’s own metal values also give in 1863–65 (derived).'
	}),
	link('X-RUG', 'X-RUM', '1400', 1, 'D', {
		...WIKI('Russian ruble', '2026-12-16'),
		informational: true,
		note: 'The grivna “was replaced by the ruble as the primary accounting unit” in the 14th and 15th centuries. A Novgorod birch-bark letter of the 13th century gives both as 204 g of silver, “The weight of one ruble was equal to the weight of one grivna”; another account has the ruble as a quarter of the grivna.'
	}),
	link('X-ITM', 'X-ITK', '1806-03-21', 27 / 20.723, 'B', {
		...OFFICIALS('X-ITM → X-ITK', doc('liganda-itlv', '20.723 Italian Lire : 27 Milan Lire')),
		informational: true,
		note: 'The Napoleonic Kingdom of Italy adopted the French currency by the decree of 21 March 1806; the Milanese lira was replaced “at the rate of 270 Milanese lire = 45 Milanese scudi = 405 Venetian lire = 855 Parman lire = 207.23 Italian lire” (Wikipedia, “Italian lira”), 1.303 Milanese lire to the lira. Each converts by its own value, not through this link.'
	}),
	link('X-ITK', 'X-ITV', '1823-11-01', 0.87, 'B', {
		...OFFICIALS('X-ITK → X-ITV', doc('liganda-itlv', '100 : 87 Italian Lire')),
		informational: true,
		note: 'Austria’s lira of 1 November 1823 was rated at 87 Italian lire to 100; the 5 lire piece passed for 4.35 Austrian lire. The Italian coins were demonetised on 30 April 1829. Each converts by its own value, not through this link.'
	}),
	link('X-ITG', 'ITL', '1800', 1.233, 'D', {
		...WIKI('Italian lira', '2026-12-16'),
		informational: true,
		note: 'Wikipedia lists the Genoese lira among the currencies the lira of 4.5 g of silver replaced “after 1800” (Genoa was French from 1805, Sardinian from 1815), with no rate. By silver, 3.650 g in the Genoese lira of 1794 against 4.5 g, about 1.233 Genoese lire to the lira (derived). The Italian lira here starts in 1862.'
	}),
	link('TPE', 'IDR', '1976', 0.07284, 'D', {
		...WIKI('Portuguese Timorese escudo', '2026-12-16'),
		informational: true,
		note: 'The escudo “was replaced by the Indonesian rupiah at an unknown exchange rate following East Timor’s occupation by Indonesia”. The ratio is the escudo’s par with Portugal’s, 30.23 to the dollar in 1976, against the rupiah’s 415 (derived).'
	}),
	link('X-BBC', 'GBP', '1848-08-21', 1.56, 'A', {
		...OFFICIAL(
			'X-BBC → GBP',
			book('chalmers-1893', 57, [
				'for the assimilation of the Colonial currency and moneys of account to sterling',
				'old debts should be payable at the rate of 100'
			]),
			57
		),
		note: 'Barbados’s Act of 21 August 1848 (No. 195) assimilated its currency and money of account to sterling, old debts payable at £100 sterling for every £156 currency'
	}),
	link('X-GDC', 'GBP', '1840-08-24', 2.5, 'B', {
		...OFFICIAL(
			'X-GDC → GBP',
			book('chalmers-1893', 90, [
				'Doubloon, 8 /. ; dollar, 10 s. 5 d. ; British shilling, 2 s. 6 d.',
				'22nd November 1838 in Grenada',
				'and on 24th August 1840 by Grenada'
			]),
			90
		),
		note: 'Grenada’s Act of 24 August 1840 adopted sterling as its money of account. Chalmers gives no rate in the Act; the ratio is the Governor’s proclamation of 22 November 1838, which rated the British shilling at 2s 6d currency (and the doubloon at £8 against its 64s sterling)'
	}),
	link('X-VCC', 'GBP', '1839-12-16', 2.5, 'B', {
		...OFFICIAL(
			'X-VCC → GBP',
			book('chalmers-1893', 90, [
				'Doubloon, 8 /. ; dollar, 10 s. 5 d. ; British shilling, 2 s. 6 d.',
				'16th November 1838 in St. Vincent',
				'on 16th December 1839 by St. Vincent'
			]),
			90
		),
		note: 'St Vincent’s Act of 16 December 1839 adopted sterling as its money of account. Chalmers gives no rate in the Act; the ratio is the Governor’s proclamation of 16 November 1838, which rated the British shilling at 2s 6d currency'
	}),
	link('X-LCC', 'GBP', '1841-04-01', 2.5, 'B', {
		...OFFICIAL(
			'X-LCC → GBP',
			book('chalmers-1893', 91, [
				'passed an Order in Council on 1st April 1841, which abolished the French denominations of account',
				'should be the sole and exclusive currency and money of account'
			]),
			91
		),
		note: 'The Order in Council of 1 April 1841 made sterling St Lucia’s sole money of account. The ratio is the Governor’s proclamation of 12 December 1838 (Chalmers p. 90), which rated the sovereign at 50 livres, or 50s currency'
	}),
	link('X-TTC', 'GBP', '1839-05-03', 2.5, 'C', {
		...OFFICIAL(
			'X-TTC → GBP',
			book('chalmers-1893', 121, [
				'for the dollar and 2 s. 6 d. for the British shilling',
				'on 3rd May 1839, confirmed the Governor'
			]),
			121
		),
		note: 'No ordinance ever prescribed sterling accounts in Trinidad (Chalmers p. 123). The date is the confirmation of the Governor’s proclamation of 20 November 1838, which rated the British shilling at 2s 6d currency and the doubloon at £8'
	}),
	link('X-BSC', 'X-BSP', '1838-11', 1.92, 'A', {
		...OFFICIAL(
			'X-BSC → X-BSP',
			book('chalmers-1893', 165, [
				'that sterling should thenceforth be the local money of account',
				'sterling for every 8 s. ($1) of the old currency'
			]),
			165
		),
		note: 'The Bahamas’ Act of November 1838 made sterling the money of account, old debts payable at 4s 2d sterling for every 8s of the old currency: 1.92 to the pound'
	}),
	link('X-BMC', 'X-BMP', '1842-01-01', 5 / 3, 'A', {
		...OFFICIAL(
			'X-BMC → X-BMP',
			book('chalmers-1893', 159, [
				'on and after 1st January 1842 the currency of the United Kingdom',
				'should be the equivalent of 100'
			]),
			159
		),
		note: 'Bermuda’s Act of 1841 made sterling its currency from 1 January 1842, at £166 13s 4d currency to £100 sterling'
	}),
	link('X-JMP', 'JMD', '1969-09-08', 0.5, 'A', {
		...OFFICIALS(
			'X-JMP → JMD',
			book(
				'imf-ar-1970',
				135,
				'was introduced by the Government of Jamaica to replace the Jamaica pound, effective September 8, 1969. On the proposal of the Government of Jamaica, in which the Fund concurred, the par value of the Jamaica dollar was established at J$0.833333 = US$1. No appreciation or depreciation of the Jamaican currency was involved.'
			),
			book('imf-ar-1968', 96, 'Jamaica Pound 0.357143 0.416667')
		),
		note: 'The dollar was worth 10 shillings, half a pound: J$0.833333 and £0.416667 were both a US dollar at par (derived)'
	}),
	link('X-GRC', 'GRD', '1954-05-01', 1000, 'B', {
		...OFFICIALS(
			'X-GRC → GRD',
			book(
				'imf-ar-1955',
				105,
				'the rate established in May 1954 when all Greek prices and claims were simultaneously reduced in the proportion of 1,000 to 1.'
			)
		),
		seeAlso: [WIKI('Modern drachma').ref]
	}),
	link('X-XWD', 'TTD', '1964-12-14', 1, 'A', {
		source: 'bcca-1964',
		citation:
			'British Caribbean Currency Agreement, 1964, art. 11(6)(b); IMF Annual Report 1965, table 46',
		url: 'https://parliament.gov.gy/documents/acts/15907-act_8_of_1965.pdf',
		note: 'The agreement redeems Board dollars at 4s 2d each when a territory issues its own currency; the IMF registered the TT dollar’s initial par value at 1.71429 per US dollar (the same 4s 2d) from Feb. 10, 1965. Both sides are worth 4s 2d, so the switch was at par',
		ref: {
			type: 'legislation',
			title: 'British Caribbean Currency Agreement, 1964',
			date: '1965-05-05',
			legal:
				'Currency Ordinance, 1965 (No. 8 of 1965), sch. (British Caribbean Currency Agreement, 1964, art. 11(6)(b)) (British Guiana)',
			url: 'https://parliament.gov.gy/documents/acts/15907-act_8_of_1965.pdf'
		},
		seeAlso: [
			{
				type: 'report',
				author: 'International Monetary Fund',
				date: '1965',
				title: 'Annual report of the Executive Directors for the fiscal year ended April 30, 1965',
				detail: 'Table 46, Initial par values established, p. 107',
				url: 'https://www.imf.org/external/pubs/ft/ar/archive/pdf/ar1965.pdf'
			}
		]
	}),
	// Central Africa (Wikipedia: Southern Rhodesian, Rhodesia and Nyasaland, Rhodesian, Zambian,
	// Malawian pounds; Belgian Congo franc; zaire).
	// R-005: the article's text gives only the year (its note table dates the first notes 3 April 1956).
	link('X-SRP', 'X-RNP', '1956', 1, 'B', WIKI('Rhodesia and Nyasaland pound')),
	{ ...link('X-RNP', 'X-RHP', '1964', 1, 'B', WIKI('Rhodesian pound')), primarySuccessor: true },
	link('X-RNP', 'X-ZMP', '1964-10-24', 1, 'B', WIKI('Zambian pound')),
	link('X-RNP', 'X-MWP', '1964-07-06', 1, 'B', WIKI('Malawian pound')),
	link('X-RHP', 'RHD', '1970-02-17', 0.5, 'B', WIKI('Rhodesian pound')),
	link('X-ZMP', 'ZMK', '1968-01-16', 0.5, 'A', {
		...OFFICIALS(
			'X-ZMP → ZMK',
			book('imf-ar-1968', 96, [
				'to replace the Zambian pound',
				'Par value of the Zambian pound, former currency unit',
				'The par value of the new currency did not involve any appreciation'
			])
		),
		note: 'The IMF’s table gives £0.357143 and K0.714286 as a US dollar: two kwacha to the pound (derived)'
	}),
	link(
		'X-MWP',
		'MWK',
		'1971-02-15',
		0.5,
		'A',
		OFFICIALS(
			'X-MWP → MWK',
			book(
				'imf-ar-1971',
				156,
				'to replace the Malawi pound, effective February 15, 1971. A par value for the Malawi kwacha of MK 0.833333 = US$1 was established'
			)
		)
	),
	{
		...link('X-BCF', 'ZRZ', '1967-06-23', 1000, 'B', {
			...WIKI('Zaire (currency)'),
			seeAlso: ALSO(
				'X-BCF → ZRZ',
				book('imf-ar-1968', 96, ['effective June 23,', 'introduced to replace the Congo franc'])
			)
		}),
		primarySuccessor: true
	},
	// Germany (Wikipedia): the mark left gold in August 1914 (the same unit, now the Papiermark);
	// the Reichsmark (1924) replaced it at 10¹² by way of the Rentenmark of 15 November 1923.
	link('X-DEG', 'X-DEP', '1914-08', 1, 'B', {
		...WIKI('Papiermark'),
		note: 'The same mark, off the gold standard from August 1914'
	}),
	link('X-DEP', 'X-DER', '1924-10-11', 1e12, 'A', {
		...OFFICIALS(
			'X-DEP → X-DER',
			doc('bundesbank-historical-amounts', [
				'The exchange rate of the Mark against the Reichsmark was set at 1 Reichsmark = 1 trillion Mark',
				'until the Reichsmark was introduced on 11 October 1924'
			]),
			book(
				'bundesbank-papiergeld',
				47,
				'die Währung im Verhältnis 1 Billion Mark gleich 1 Rentenmark stabilisiert worden war'
			)
		),
		note: '10¹² marks per Reichsmark, by way of the Rentenmark (15 November 1923), which the Reichsmark replaced at par'
	}),
	// Portugal and Austria-Hungary (Wikipedia): "1 escudo = 1000 réis"; "1 gulden = 2 kronen"; the krone
	// split in 1919, Austria's and Hungary's replacing it at par (Austria's is the main successor: the bank was in
	// Vienna); "one schilling to 10,000 paper kronen"; "12,500 korona = 1 pengő". The schilling of 1925
	// ended in the Reichsmark, “at a rate of 1.50 schilling for one Reichsmark”, and that of 1945
	// replaced the Reichsmark: “The exchange rate to the Reichsmark was 1:1, limited to 150 schilling
	// per person”. Linked directly, because prices in between are Austria's own.
	{
		...link(
			'X-PTR',
			'PTE',
			'1911-05-22',
			1000,
			'A',
			OFFICIALS(
				'X-PTR → PTE',
				book('pt-dg-122-1911', 2185, [
					'a unidade monetaria é o escudo de ouro',
					'de 1$000 réis, ouro, por um escudo'
				])
			)
		),
		// Not the Azorean real, which joined the escudo in 1931 (R-104).
		primary: true,
		primarySuccessor: true
	},
	link('X-AHG', 'X-AHK', '1892-08-11', 0.5, 'A', {
		...OFFICIALS(
			'X-AHG → X-AHK',
			doc(
				'at-krone-1892',
				'je ein Gulden österreichischer Währung des Nennwertes der betreffenden Papiergeldzeichen gleich zwei Kronen gerechnet wird'
			),
			doc('at-krone-1892-ris', 'Inkrafttretensdatum 11.08.1892'),
			doc('hu-1892-xvii', 'névértékük minden forintja két koronával számittassék')
		),
		note: 'The Austrian act took effect on 11 August 1892. Gulden and kronen then circulated side by side; the act left compulsory accounts in kronen to a later law.'
	}),
	link('X-IRT', 'X-IRQ', '1825', 0.1, 'B', {
		...WIKI('Iranian toman'),
		note: 'The tūmān was 10,000 dinars; the qiran of 1825 was 1,000 dinars (“In 1825, the qiran was introduced, worth 1,000 dinars or one-tenth of a toman”). As a check, Fragner gives the ašrafī of 1830–34 at 3.498 g of gold, “identical with the tūmān” (Encyclopædia Iranica, “Ašrafī”).'
	}),
	{
		...link('X-AHK', 'X-ATK', '1919-03-12', 1, 'B', {
			...WIKI('Austro-Hungarian krone'),
			note: 'The same notes, stamped by the new republic'
		}),
		primarySuccessor: true
	},
	link('X-AHK', 'X-HUK', '1919', 1, 'B', WIKI('Hungarian korona')),
	link('X-ATK', 'X-ATC', '1925-01-01', 10_000, 'A', {
		...OFFICIALS(
			'X-ATK → X-ATC',
			doc('at-schilling-1924', [
				'An Stelle der geltenden Rechnung in Kronen tritt die Schillingrechnung',
				'10.000 K gleich 1 Schilling',
				'Alle in Kronen erfüllbaren Verbindlichkeiten können vom 1. Jänner 1925 an nach dem im § 2 festgesetzten Umrechnungsverhältnis in Schillingen erfüllt werden'
			]),
			doc(
				'at-bka-1925',
				'Ab dem 1. März 1925 konnte die alte Krone in den Schilling umgewechselt werden'
			)
		),
		note: 'The act counts in schillings from 1 January 1925. Krone notes could be changed for schillings from 1 March.'
	}),
	link('X-ATC', 'ATS', '1945-12-21', 1.5, 'C', {
		...WIKI('Austrian schilling'),
		seeAlso: ALSO(
			'X-ATC → ATS',
			book('at-schillinggesetz-3', 1, [
				'Vom 21. Dezember 1945 an ist in der Republik Österreich der Schilling die einzige Rechnungseinheit',
				'im Verhältnis eine Reichsmark gleich ein Schilling'
			])
		),
		note: 'Through the Reichsmark: 1.50 old schillings to one in 1938, and one to a new schilling from 21 December 1945, under an act of 30 November. Only the first 150 each person had were paid out in cash.'
	}),
	link('X-HUK', 'X-HUP', '1927-01-01', 12_500, 'A', {
		...OFFICIALS(
			'X-HUK → X-HUP',
			doc(
				'hu-1925-xxxv',
				'A koronában való kötelező számítás helyébe a 1927. évi január hó 1-től a pengőértékben való kötelező számítás lép. Koronának pengőre való átszámításánál 12,500 koronát egy pengőnek kell számítani.'
			)
		)
	}),
	// Asian predecessors (Wikipedia): "40,000 old dollars per one new dollar" (15 June 1949);
	// "1 new yuan = 10,000 old yuan" (1955); "one new rupiah to 1,000 old rupiah" (13 December
	// 1965); the Malaysian, Singapore and Brunei dollars replaced the Malaya and British Borneo
	// dollar at par on 12 June 1967 (Malaysia's is the main successor: the union's price proxy is Malaysia).
	link('X-TWL', 'TWD', '1949-06-15', 40000, 'A', {
		...OFFICIALS(
			'X-TWL → TWD',
			doc('tw-cbc-1949', ['民國三十八年六月十五日，台灣實施幣制改革', '每四萬舊台幣兌換新臺幣一元'])
		)
	}),
	link('X-CNR', 'CNY', '1955-03-01', 10000, 'A', {
		...OFFICIALS(
			'X-CNR → CNY',
			doc('cn-order-1955-02-21', [
				'自一九五五年三月一日起发行新的人民币',
				'新旧币的折合比率，定为新币一元等于旧币一万元'
			]),
			book('pbc-guiyang', 2, '1955 年3 月1 日起发行第')
		),
		note: 'The old notes ceased on 10 May 1955'
	}),
	// R-024: more changeovers from the Bundesbank's metadata. Links from a currency still in use mark
	// the changeover; Lineage.fixedPath ignores them.
	{
		...link('X-ICP', 'X-SVP', '1955-09-30', 1, 'B', {
			...OFFICIAL(
				'X-ICP → X-SVP',
				book('bundesbank-metadata', 264, '1 Indochinese piastre = 1 Vietnamese piastre'),
				264
			),
			note: 'South Vietnam’s own notes from 30 September 1955. Vietnam was the piastre’s main economy, so this is the line a piastre follows.'
		}),
		primarySuccessor: true
	},
	link('X-ICP', 'X-KHL', '1955-01-01', 1, 'B', {
		...OFFICIAL(
			'X-ICP → X-KHL',
			book(
				'bundesbank-metadata',
				44,
				'1 Indochinese piastre = 1 riel; with effect from 1 January 1955'
			),
			44
		)
	}),
	link('X-ICP', 'X-LRK', '1955-05-05', 1, 'B', {
		...OFFICIAL(
			'X-ICP → X-LRK',
			book('bundesbank-metadata', 140, '1 Indochinese piastre = 1 kip'),
			140
		)
	}),
	link('X-BCF', 'X-XRU', '1960-09-02', 1, 'B', {
		...OFFICIAL(
			'X-BCF → X-XRU',
			book('bundesbank-metadata', 203, '1 Congo franc = 1 Rwanda and Burundi franc'),
			203
		),
		leftEarly: true,
		note: 'In Ruanda-Urundi only; the Congo kept its franc'
	}),
	{
		...link('X-XRU', 'RWF', '1964-04-24', 1, 'B', {
			...OFFICIAL(
				'X-XRU → RWF',
				book('bundesbank-metadata', 203, '1 Rwanda and Burundi franc = 1 Rwanda franc'),
				203
			),
			note: 'In Rwanda; Burundi’s own franc followed on 19 May'
		}),
		// The first of the two changeovers.
		primarySuccessor: true
	},
	link('X-XRU', 'BIF', '1964-05-19', 1, 'B', {
		...OFFICIAL(
			'X-XRU → BIF',
			book('bundesbank-metadata', 41, '1 Rwanda and Burundi franc = 1 Burundi franc'),
			41
		),
		note: 'In Burundi; Rwanda’s own franc had come on 24 April'
	}),
	link('X-EAS', 'SOS', '1961-03-06', 1, 'B', {
		...OFFICIAL(
			'X-EAS → SOS',
			book('bundesbank-metadata', 223, '1 East African shilling or 1 somalo = 1 Somali shilling'),
			223
		),
		note: 'The Somali shilling replaced the East African shilling in the north and the somalo in the south, both at par'
	}),
	link('EGP', 'SDP', '1957-04-08', 1, 'B', {
		...OFFICIAL(
			'EGP → SDP',
			book('bundesbank-metadata', 229, '1 Egyptian pound = 1 Sudanese pound'),
			229
		)
	}),
	link('ESP', 'X-GQP', '1969-10-12', 1, 'B', {
		...OFFICIAL(
			'ESP → X-GQP',
			book('bundesbank-metadata', 79, '1 (Spanish) peseta = 1 Equatorial Guinean peseta'),
			79
		),
		note: 'In Equatorial Guinea only; Spain kept its peseta'
	}),
	link('X-GQP', 'GQE', '1975-09-29', 1, 'B', {
		...OFFICIAL(
			'X-GQP → GQE',
			book('bundesbank-metadata', 79, '1 Equatorial Guinean peseta = 1 ekuele'),
			79
		)
	}),
	link('ANG', 'AWG', '1986-01-01', 1, 'B', {
		...OFFICIAL(
			'ANG → AWG',
			book('bundesbank-metadata', 15, '1 Netherlands Antillean guilder = 1 Aruban florin'),
			15
		)
	}),
	link('AUD', 'PGK', '1975-04-19', 1, 'A', {
		...OFFICIALS(
			'AUD → PGK',
			doc(
				'rba-ar-1975-png',
				'From 19 April 1975 the Bank of Papua New Guinea began issuing a new currency unit, the kina, exchanging on a one for one basis with the Australian dollar'
			),
			book('bundesbank-metadata', 189, '1 Australian dollar = 1 kina')
		)
	}),
	link('AUD', 'SBD', '1977-10-24', 1, 'B', {
		...OFFICIAL(
			'AUD → SBD',
			book('bundesbank-metadata', 222, '1 Australian dollar = 1 Solomon Islands dollar'),
			222
		)
	}),
	link('INR', 'BTN', '1974-06-01', 1, 'B', {
		...OFFICIAL('INR → BTN', book('bundesbank-metadata', 31, '1 Indian rupee = 1 ngultrum'), 31)
	}),
	link('JMD', 'KYD', '1972-05-01', 1, 'B', {
		...OFFICIAL(
			'JMD → KYD',
			book('bundesbank-metadata', 47, '1 Jamaican dollar = 1 Cayman Islands dollar'),
			47
		)
	}),
	// Mali left the CFA franc in 1962 and returned in 1984 (MLF → XOF, below): a loop the build
	// stops at (chainFactors).
	link('XOF', 'MLF', '1962-07-01', 1, 'A', {
		...OFFICIALS(
			'XOF → MLF',
			book('bceao-umoa-2', 189, [
				'juillet 1962 sa monnaie nationale',
				'Le franc malien défini à l’article 2 ci-dessus sera échangé contre le franc C.F.A. sur la base de 1 franc malien égal 1 franc C.F.A.'
			]),
			book('bundesbank-metadata', 157, '1 CFA franc = 1 Malian franc')
		),
		note: 'Law no. 62-54, arts. 1 and 5'
	}),
	link('XOF', 'MRO', '1973-06-29', 5, 'B', {
		...OFFICIAL('XOF → MRO', book('bundesbank-metadata', 160, '5 CFA francs = 1 ouguiya'), 160)
	}),
	// R-024: the end of the tael. The yuan was fixed at 0.715 Shanghai taels on 8 March 1933 and
	// the tael abolished everywhere from 6 April.
	link('X-CNT', 'X-CNU', '1933-04-06', 0.715, 'A', {
		...OFFICIALS(
			'X-CNT → X-CNU',
			doc(
				'cn-tael-motion-1933',
				'茲擬自四月六日起，所有公私款項之收付及一切交易。須一律實用銀幣，不得再用銀兩。'
			),
			doc('cn-tael-notice-1933', [
				'以規元七錢一分五釐合銀幣一元。爲一定之換算率。',
				'自本年三月十日起施行'
			])
		),
		note: 'The yuan was fixed at 0.715 Shanghai taels from 10 March 1933, in Shanghai first, and from 6 April sums in taels were paid in yuan at that rate everywhere (elsewhere, first into Shanghai taels at the day’s rate)'
	}),
	// R-024: changeovers the Bundesbank's metadata on its exchange-rate statistics records.
	link('X-CNU', 'X-CNG', '1948-08-19', 3e6, 'A', {
		...OFFICIALS(
			'X-CNU → X-CNG',
			doc('cn-order-1948-08-20', '限期收兌已發行之法幣及東北流通券'),
			doc('cn-order-1948-08-26', '對於民國三十七年八月十九日財政經濟緊急處分令之實施'),
			doc('tw-court-39-364', '依金圓券發行辦法第五條第一項所定，法幣三百萬元折合金圓券一元之比率'),
			book('bundesbank-metadata', 53, '3 million Chinese dollar / yuan = 1 gold yuan')
		),
		note: 'The gold yuan replaced the fabi at 3 million to one, by an order of 19 August 1948; notes were exchanged from the 23rd. It was itself worthless within a year'
	}),
	link('X-CNG', 'X-CNR', '1949-06-05', 100_000, 'B', {
		...OFFICIAL(
			'X-CNG → X-CNR',
			book(
				'bundesbank-metadata',
				53,
				'5 June 1949: Introduction of the jen min pi; conversion rate: 100,000 gold yuan = 1 jen min pi'
			),
			53
		),
		note: 'The People’s Government redeemed gold yuan at 100,000 to the renminbi'
	}),
	link('X-NIG', 'X-IDP', '1951-10-03', 1, 'B', {
		...OFFICIAL(
			'X-NIG → X-IDP',
			book(
				'bundesbank-metadata',
				115,
				'3 October 1951: Introduction of the Indonesian rupiah; conversion rate: 1 Indonesian guilder = 1 Indonesian rupiah'
			),
			115
		),
		note: 'By way of the Indonesian guilder of 1949–1951, which carried on the Netherlands Indies guilder'
	}),
	link('X-SVP', 'X-VNL', '1975-09-22', 500, 'B', {
		...OFFICIAL(
			'X-SVP → X-VNL',
			book('bundesbank-metadata', 264, '500 Vietnamese piastre = 1 South Vietnamese dong'),
			264
		),
		note: 'The liberation đồng replaced South Vietnam’s piastre at 500 to one'
	}),
	// R-024: North Vietnam's đồng.
	link('X-VNO', 'X-VNH', '1959-03-01', 1000, 'B', {
		...OFFICIAL(
			'X-VNO → X-VNH',
			book('bundesbank-metadata', 264, 'conversion rate: 1,000 dong (old) = 1 dong (new)'),
			264
		),
		note: 'Wikipedia gives the day as 28 February 1959'
	}),
	link('X-VNH', 'VNN', '1978-05-03', 1, 'B', {
		...OFFICIAL(
			'X-VNH → VNN',
			book('bundesbank-metadata', 264, 'conversion rate: 1 North Vietnamese'),
			264
		),
		note: 'The unified đồng took over from the North’s at par, and from the South’s liberation đồng at 0.80'
	}),
	link('X-VNL', 'VNN', '1978-05-03', 0.8, 'B', {
		...OFFICIAL(
			'X-VNL → VNN',
			book('bundesbank-metadata', 264, '0.80 South Vietnamese dong = 1 dong (new)'),
			264
		),
		note: 'The unified đồng took 0.80 liberation đồng, or one North Vietnamese đồng'
	}),
	link('X-LRK', 'X-LAL', '1976-06-15', 20, 'B', {
		...OFFICIAL(
			'X-LRK → X-LAL',
			book('bundesbank-metadata', 140, '20 kip = 1 kip de libération'),
			140
		),
		informational: true,
		note: 'Each person could exchange at most 100,000 royal kip and each business a million; the rest went on deposit in state banks (Wikipedia, “Lao kip”)'
	}),
	link('X-LAL', 'LAK', '1979-12-10', 100, 'A', {
		...OFFICIALS(
			'X-LAL → LAK',
			book(
				'imf-areaer-1981',
				256,
				'which was introduced by decree on December 10, 1979 to replace the Kip of Liberation at KN 1 = KL 100'
			),
			book('bundesbank-metadata', 140, '100 kip de libération = 1 kip')
		)
	}),
	link('X-ROU', 'ROL', '1952-01-28', 20, 'C', {
		...OFFICIAL(
			'X-ROU → ROL',
			book(
				'bundesbank-metadata',
				199,
				'conversion rate for debt relationships: generally 20 lei (old) = 1 leu (new)'
			),
			199
		),
		note: 'Debts were converted at 20 old lei to 1 new (used here); cash and deposits on a graduated scale from 20 to 400 old lei to 1 new'
	}),
	// R-188: Wikipedia has 20 January; the BIS and the Nuremberg record have the 29th.
	link('X-LUR', 'X-DER', '1941-01-29', 10, 'B', {
		...OFFICIALS(
			'X-LUR → X-DER',
			book('bis-ar-1941', 34, [
				'by a decree of 26th August 1940, which fixed the rate of Lux.fcs 10 = RM1.',
				'From 29th January 1941 the Reichsmark alone was made legal tender'
			]),
			book(
				'bis-ar-1941',
				30,
				'Altered to this rate on 22nd July 1940 in accordance with new Belgian rate.'
			),
			wiki(
				'Luxembourg franc',
				'The Luxembourg franc was reestablished in 1944, once more tied to the Belgian franc at par.'
			)
		),
		informational: true,
		note: 'Germany invaded on 10 May 1940 and set the franc at 8 to the Reichsmark, then at 10 on 22 July. From 29 January 1941 the Reichsmark was the only legal tender. The franc returned in 1944 at par with the Belgian franc.'
	}),
	link(
		'X-IDP',
		'IDR',
		'1965-12-13',
		1000,
		'A',
		OFFICIALS(
			'X-IDP → IDR',
			doc(
				'bi-museum',
				'berdasarkan Penetapan Presiden No. 27/1965 tanggal 13 Desember 1965 diterbitkan uang rupiah baru sebagai alat pembayaran yang sah di seluruh wilayah Republik Indonesia. Dengan perbandingan Rp 1 Baru = 1000 Lama'
			)
		)
	),
	{
		...link('X-XMB', 'MYR', '1967-06-12', 1, 'A', {
			...OFFICIALS(
				'X-XMB → MYR',
				book('imf-ar-1968', 96, [
					'effective June 12, 1967, the name of its',
					'currency unit would be changed from Malayan',
					'none of the last three territories was there a change'
				])
			),
			note: 'The IMF records a change of name, with the par value unchanged'
		}),
		primarySuccessor: true
	},
	link('X-XMB', 'SGD', '1967-06-12', 1, 'A', {
		...OFFICIALS(
			'X-XMB → SGD',
			book('imf-ar-1968', 96, [
				'the Singapore Government put into circu',
				'to replace the Malayan dollar',
				'none of the last three territories was there a change'
			])
		),
		note: 'The par value was unchanged'
	}),
	link('X-XMB', 'BND', '1967-06-12', 1, 'A', {
		...OFFICIALS(
			'X-XMB → BND',
			book('imf-ar-1968', 96, [
				'of Brunei had introduced',
				'none of the last three territories was there a change'
			])
		),
		note: 'The par value was unchanged'
	}),
	// Post-Soviet currencies that replaced the rouble in 1993 (Wikipedia: "1 som = RUR 200",
	// "₸ 1 = Rbls 500", "Rbls 200 = 1 dram"). From a currency Russia kept until 1998, so, like
	// the links below, they mark the changeover without joining the series.
	link('RUR', 'KGS', '1993-05-10', 200, 'B', {
		...OFFICIALS(
			'RUR → KGS',
			doc('nbkr-som-20', [
				'10 мая 1993 года Кыргызстан ввел собственную национальную валюту — кыргызский сом. В результате проведенного исследования был выбран курс обмена 1 сом к 200 рублям',
				'В 6 часов вечера 14 мая 1993 года сом стал единственным законным платежным средством на территории республики'
			])
		),
		seeAlso: [
			...ALSO('RUR → KGS', book('nbkr-press-som', 1, 'была равна 200 рублям')),
			WIKI('Kyrgyz som').ref
		],
		note: '200 roubles per som'
	}),
	link('RUR', 'KZT', '1993-11-15', 500, 'A', {
		...OFFICIALS(
			'RUR → KZT',
			doc('kz-komissiya-1993', [
				'15 ноября 1993 г. с 08.00 часов (время местное) на территории Республики Казахстан вводится в обращение национальная валюта',
				'по обменному курсу 1 тенге за 500 рублей'
			])
		),
		note: '500 roubles per tenge. A resident over 16 could exchange up to 100,000 roubles in cash, once, between 15 and 20 November 1993.'
	}),
	link('RUR', 'AMD', '1993-11-22', 200, 'A', {
		...OFFICIALS(
			'RUR → AMD',
			book(
				'imf-areaer-1994',
				23,
				'November 22. The national currency, the dram, was issued at the conversion rate of dram 1 to (pre-1993) Rub 200.'
			)
		)
	}),
	// The other republics' first currencies (Wikipedia, each article). Most were temporary notes at
	// par with the rouble; Estonia's and Azerbaijan's took 10 roubles, Belarus's too.
	link('RUR', 'UAK', '1992-01-10', 1, 'A', {
		...OFFICIALS(
			'RUR → UAK',
			doc('ua-378-1991', [
				'Запровадити з 10 січня 1992 р. купони багаторазового використання',
				'виконують функції готівки і еквівалентні відповідним купюрам грошей'
			]),
			doc(
				'ua-nbu-uah-history',
				'As early as 10 January 1992, the NBU put reusable coupons into circulation'
			)
		),
		note: 'The coupons were notes equal to the rouble’s from 10 January 1992. Accounts, and rouble cash, went over one for one that November'
	}),
	link('RUR', 'LVR', '1992', 1, 'A', {
		...OFFICIALS(
			'RUR → LVR',
			book('lv-bank-ar-1992', 6, [
				'From May 7, 1992, Latvian rubles (LVR) were put into circulation in Latvia as a legal tender parallel to the existing ruble notes',
				'It was declared equal in value with the Russian ruble.'
			]),
			book(
				'imf-areaer-1993',
				291,
				'Effective July 20, 1992, the Latvian ruble replaced the Russian ruble as legal tender in Latvia'
			)
		),
		note: 'In circulation from 7 May 1992 beside rouble notes, at par; the only legal tender from 20 July. The link keeps the year, so that the months of roubles before are not lost'
	}),
	link('RUR', 'EEK', '1992-06', 10, 'A', {
		...OFFICIALS(
			'RUR → EEK',
			book('ee-valuutakomitee-2014', 26, [
				'Eesti rahareform toimus 20. juunil 1992',
				'10 rubla võrdsustati 1 krooniga'
			])
		),
		note: 'On 20 June 1992, at 10 roubles to the kroon, by the Bank of Estonia’s own history; each person could change at most 1,500 roubles (Wikipedia, “Estonian kroon”)'
	}),
	link('RUR', 'AZM', '1992-08-15', 10, 'A', {
		...OFFICIALS(
			'RUR → AZM',
			doc('az-48-1992', [
				'to issue to circulation the national currency of the Republic of Azerbaijan — the manat from 15 August 1992 onward',
				'to determine the ratio of 1 manat: 10 rubles in all settlements'
			])
		),
		note: 'Introduced on 15 August 1992 at 10 roubles to the manat, beside the rouble, which stayed legal tender'
	}),
	link('RUR', 'LTT', '1992-10-01', 1, 'A', {
		// The Bank of Lithuania's museum; read in a browser on 2026-12-24, as the site refuses scripts.
		...OFFICIALS(
			'RUR → LTT',
			read(
				'Money Museum of the Bank of Lithuania (2021). Creation of the national monetary system',
				'https://www.pinigumuziejus.lt/en/news/creation-of-the-national-monetary-system',
				[
					'Roubles are removed from circulation and from 1 October 1992 they are no longer used in the Republic of Lithuania as legal tender.',
					'The exchange rate of the rouble to temporary money talonas was set as 1 to 1 until the end of 30 September 1992.'
				]
			),
			book(
				'imf-areaer-1993',
				302,
				'On October 1, 1992, the Russian ruble was declared a foreign currency, and the talonas became the sole legal tender'
			)
		),
		note: 'Exchanged one for one until 30 September 1992; from 1 October the rouble was no longer legal tender'
	}),
	link('RUR', 'MDC', '1992', 1, 'B', {
		...WIKI('Moldovan cupon'),
		note: '“It replaced the Soviet rouble at par”'
	}),
	link('RUR', 'GEK', '1993-04-05', 1, 'A', {
		...OFFICIALS(
			'RUR → GEK',
			book('svobodnaya-gruzia-1993-58', 1, [
				'будут находиться в обращении параллельно с действующим рублем',
				'Определить соотношение купона и рубля 1:1',
				'вступает в силу с 5 апреля 1993 года'
			])
		),
		note: 'The coupon circulated beside the rouble at first, at 1:1'
	}),
	link('RUR', 'TMM', '1993-11-01', 500, 'A', {
		...OFFICIALS(
			'RUR → TMM',
			book(
				'imf-areaer-1994',
				522,
				'national currency, the manat, was introduced on November 1, 1993, at the conversion rate of manat 1 to Russian ruble 500'
			)
		)
	}),
	link('RUR', 'BYB', '1994', 10, 'B', {
		...WIKI('Belarusian ruble'),
		seeAlso: ALSO(
			'RUR → BYB',
			book(
				'imf-areaer-1996',
				47,
				'which was formally recognized as the sole legal tender on May 18,1994'
			)
		),
		note: 'Issued from May 1992 at 10 roubles to the Belarusian ruble; the only legal tender from 18 May 1994'
	}),
	link('RUR', 'UZS', '1994-07-01', 1000, 'A', {
		...OFFICIALS(
			'RUR → UZS',
			doc('uz-up-870-1994', [
				'в соотношении 1000 сум-купонов к одному суму',
				'с 1 июля 1994 года законным платежным средством на территории Республики Узбекистан является «Сум»'
			]),
			doc('uz-550-1993', [
				'Ввести в обращение с 15 ноября 1993 года на территории Республики Узбекистан «Сум-купоны»',
				'в соотношении 1 «сум-купон» к 1 рублю образца 1961—1992 годов'
			])
		),
		note: 'By way of the sum-coupon, which came in beside the rouble at par on 15 November 1993; the sum of 1 July 1994 was 1,000 of those'
	}),
	link('RUR', 'TJR', '1995-05-10', 100, 'B', {
		seeAlso: ALSO(
			'RUR → TJR',
			book(
				'imf-areaer-1996',
				467,
				'which was introduced on May 10, 1995, replacing the post-1993 Russian rubles'
			)
		),
		...WIKI('Tajikistani ruble', '2026-12-11'),
		note: '“On 10 May 1995, the Russian ruble was replaced by the Tajikistani ruble at a rate of 100:1”'
	}),
	// R-024: the imperial rouble's end, and Finland's markka. From a currency still in use, so
	// these mark the changeover, as above.
	link('X-RUE', 'X-FIR', '1860', 0.25, 'B', {
		...WIKI('Finnish markka'),
		informational: true,
		note: '“replacing the Russian ruble at a rate of four markkaa to one ruble”'
	}),
	// R-096: the redenominations of 1922 and 1923 and the reform of 1924, which convert; the
	// chervonets became 10 of the new roubles. Listed from the last, so that each derives its 1924
	// rate from the one after it (build-history.ts).
	link('X-SUC', 'X-SUB', '1924-03-10', 50_000, 'A', {
		...OFFICIALS(
			'X-SUC → X-SUB',
			book(
				'zarya-vostoka-1924-525',
				1,
				'Твердый курс упомянутых советских денежных знаков установить, начиная с 10 сего марта 1924 г., в один рубль золотом за 50.000 руб. в дензнаках образца 1923 г.'
			)
		),
		note: 'The decree of 7 March 1924 fixed the rate from the 10th: a gold rouble, a tenth of a chervonets, for 50,000 roubles of the 1923 pattern. The old notes were taken in payment to 10 April and exchanged to the 30th',
		seeAlso: [WIKI('Soviet ruble', '2026-12-16').ref]
	}),
	link('X-SUD', 'X-SUB', '1924-03-10', 0.1, 'B', {
		...WIKI('Soviet ruble', '2026-12-16'),
		note: 'The new rouble “began at par with the gold ruble (1⁄10 chervonets)”; chervonets notes went on circulating as 10 roubles.'
	}),
	link('X-SUA', 'X-SUC', '1923-01-01', 100, 'B', {
		...OFFICIAL(
			'X-SUA → X-SUC',
			doc(
				'yurovsky-1925',
				'to a hundred roubles of the 1922 pattern, or to one million roubles of all previous issues'
			),
			48
		),
		note: 'By the decree of 24 October 1922, the 1923 rouble was equal to 100 roubles of the 1922 pattern, or 1,000,000 of earlier issues (Yurovsky); the older notes stayed in use until 1924.'
	}),
	link('X-RUE', 'X-SUA', '1922-01-01', 10_000, 'B', {
		...OFFICIAL(
			'X-RUE → X-SUA',
			doc('yurovsky-1925', 'which was made equal to 10,000 roubles of all previous issues'),
			47
		),
		note: 'By the decree of 3 November 1921, the notes of the 1922 pattern were each worth 10,000 roubles of all earlier issues, imperial, Provisional Government and Soviet (Yurovsky); the older notes stayed in use until 1924.'
	}),
	// Shown, not used: the same change as the three links above, in one step.
	link('X-RUE', 'X-SUB', '1924-03-07', 5e10, 'B', {
		...WIKI('Soviet ruble', '2026-12-11'),
		informational: true,
		note: 'Through the Soviet paper roubles of 1917–22, which carried on the imperial ones, and two redenominations: the rouble of 1923 was 1,000,000 paper roubles, and that of 7 March 1924 “equal to 50,000 rubles of the third issue, or 50 billion paper rubles of the first issue”'
	}),
	// The Baltic currencies' legal rates to the Soviet rouble, 1940–41, far from their value: shown,
	// not used to convert.
	link('X-LVT', 'X-SUB', '1940-11-25', 1, 'B', {
		...OFFICIALS(
			'X-LVT → X-SUB',
			book('bis-ar-1941', 36, BALTIC_ROUBLE),
			wiki(
				'Occupation of the Baltic states',
				'were occupied and annexed by the Soviet Union in 1940'
			),
			book('lon-yearbook-1942-44', 201, '= Rouble 1 (0.98)'),
			wiki('Latvian lats', 'the real monetary value of the ruble was about a third of the lats'),
			wiki(
				'Latvian lats',
				'it was taken out of circulation without prior warning at 13:05 on 25 March 1941'
			)
		),
		informational: true,
		note: 'One lats was set at one rouble, though the rouble was worth about a third of it (Wikipedia). The Soviet government, which had occupied and annexed the country in 1940, put the rouble into circulation beside it from that day, and took the lats out of circulation on 25 March 1941 (Wikipedia).'
	}),
	link('X-LTS', 'X-SUB', '1940-11-25', 1 / 0.9, 'B', {
		...OFFICIALS(
			'X-LTS → X-SUB',
			book('bis-ar-1941', 36, BALTIC_ROUBLE),
			wiki(
				'Occupation of the Baltic states',
				'were occupied and annexed by the Soviet Union in 1940'
			),
			book('lon-yearbook-1942-44', 201, 'Rouble 0.90 (0.89)'),
			wiki('Lithuanian litas', 'the actual value of the litas was about 3 to 5 rubles')
		),
		informational: true,
		note: 'One litas was set at 0.90 rouble, though it was worth about 3 to 5 (Wikipedia). The Soviet government, which had occupied and annexed the country in 1940, put the rouble into circulation beside it from that day, and announced its abolition at the beginning of April 1941.'
	}),
	link('X-EER', 'X-SUB', '1940-11-25', 0.8, 'B', {
		...OFFICIALS(
			'X-EER → X-SUB',
			book('bis-ar-1941', 36, BALTIC_ROUBLE),
			wiki(
				'Occupation of the Baltic states',
				'were occupied and annexed by the Soviet Union in 1940'
			),
			book('lon-yearbook-1942-44', 201, 'Rouble 1.25')
		),
		informational: true,
		note: 'One rouble was set at 0.80 kroon. The Soviet government, which had occupied and annexed the country in 1940, put the rouble into circulation beside it from that day, and announced its abolition at the beginning of April 1941.'
	}),
	// New national currencies introduced at par with the one they replaced, which stayed in use
	// elsewhere (Wikipedia: Eritrean nakfa, South Sudanese pound, Bangladeshi taka, Namibian
	// dollar, Swazi lilangeni, Botswana pula).
	link('ETB', 'ERN', '1997-11-08', 1, 'A', {
		...OFFICIALS(
			'ETB → ERN',
			book(
				'imf-areaer-1998',
				318,
				'the nakfa, was introduced between November 8 and 22, 1997; during this conversion period, the nakfa was exchanged at par with the Ethiopian birr. The birr ceased to be legal tender as of November 22, 1997'
			)
		),
		note: 'Exchanged at par from 8 to 22 November 1997; the link is dated to the first day'
	}),
	link('SDG', 'SSP', '2011-07-18', 1, 'B', {
		...WIKI('South Sudanese pound'),
		seeAlso: ALSO(
			'SDG → SSP',
			doc(
				'ss-boss-notes',
				'introduced the South Sudanese Pound (SSP) on 18 July 2011, replacing the Sudanese Pound'
			)
		)
	}),
	link('PKR', 'BDT', '1972-03-04', 1, 'B', WIKI('Bangladeshi taka')),
	link('ZAR', 'NAD', '1993-09-15', 1, 'A', {
		...OFFICIALS(
			'ZAR → NAD',
			book(
				'imf-areaer-1994',
				350,
				'September 15. The Namibia dollar, pegged to the South African rand at par, was introduced as the national currency.'
			)
		),
		note: 'The rand stays legal tender in Namibia'
	}),
	link('ZAR', 'SZL', '1974-09-06', 1, 'A', {
		...OFFICIALS(
			'ZAR → SZL',
			doc('cbe-about', [
				'September 1974, coinciding with the nation',
				'This new currency was pegged at par with the South African Rand'
			])
		),
		note: 'The rand stays legal tender in Eswatini',
		seeAlso: ALSO(
			'ZAR → SZL',
			doc('sz-cbe-50', [
				'September 1974 when the national currency',
				'issued to Emaswati as legal tender'
			])
		)
	}),
	link('ZAR', 'LSL', '1980-01-22', 1, 'A', {
		...OFFICIALS(
			'ZAR → LSL',
			book('imf-areaer-1981', 260, [
				'January 22. A national currency, the maloti, equal in',
				'value to the South African rand was introduced, but the latter remained legal tender'
			])
		),
		note: 'The rand stays legal tender in Lesotho'
	}),
	link('ZAR', 'BWP', '1976-08-23', 1, 'A', {
		...OFFICIALS(
			'ZAR → BWP',
			doc('bw-bob-currency', [
				'The new national currency was launched on 23 August 1976',
				'An initial period of 100 days was allowed for the exchange of rand for pula, during which time the parity between the two currencies was guaranteed'
			]),
			doc('bw-bob-rate-policy', 'yielding initial parity with the rand')
		),
		note: 'At par'
	}),
	// Guyana and Barbados left the EC dollar for their own at par. These links start from a
	// currency still in use, so Lineage.fixedPath ignores them (the pairs float later).
	link('X-XWD', 'GYD', '1965-11-15', 1, 'A', {
		...OFFICIALS(
			'X-XWD → GYD',
			book(
				'imf-ar-1966',
				123,
				'the Guyana dollar, introduced on November 15, 1965 by the Government of British Guiana to replace the West Indian dollar'
			),
			book('imf-ar-1962', 231, 'West Indian Dollar (4.80 per pound sterling)'),
			book('imf-ar-1967', 130, 'Guyana Dollar February 13, 1967 1.71429')
		),
		note: 'At par, derived: the West Indian dollar was 4.80 to the pound, or 1.71429 to the US dollar, and so was the Guyana dollar'
	}),
	link('XCD', 'BBD', '1973-12-03', 1, 'A', {
		...OFFICIALS(
			'XCD → BBD',
			doc(
				'bb-cbb-book-42',
				'The conversion rate between the ECCA and Barbados currencies was fixed at one Barbados dollar to one East Caribbean dollar.'
			),
			doc(
				'bb-cbb-book-43',
				'On December 3, 1973, the Bank issued the $1, $5, and $20 denominations'
			),
			doc('bb-cbb-notes', '03 Dec 1973 Currency issued The first national currency was issued')
		),
		note: 'EC notes stopped being legal tender in Barbados on 28 February 1974'
	}),
	link('X-XWP', 'X-GHN', '1958-07-14', 1, 'A', {
		...OFFICIALS(
			'X-XWP → X-GHN',
			doc(
				'bog-evolution',
				'issued its own currency in the form of Ghana pounds, shillings and pence on 14th July, 1958'
			),
			book('imf-ar-1959', 134, 'which also had a par value of $2.80 per pound')
		),
		note: 'At par, derived: the Ghana pound and the West African pound were each 2.80 US dollars'
	}),
	link('X-GHN', 'X-GHD', '1965-07-19', 1 / 2.4, 'A', {
		...OFFICIALS(
			'X-GHN → X-GHD',
			doc('bog-evolution', [
				'Cedi notes and Pesewa coins were introduced on the 19th July, 1965 to replace the Ghana pounds, shillings and pence',
				'The cedi was equivalent to eight shillings and four pence (8s 4d)'
			]),
			book('imf-ar-1966', 123, [
				'with effect from July 19, 1965, it proposed to introduce a new monetary unit',
				'0.857143 = US$1'
			])
		),
		note: '8s 4d is 100 pence of the pound’s 240, so 2.4 cedis to the pound (derived)'
	}),
	link('X-GHD', 'GHC', '1967-02-23', 1.2, 'A', {
		...OFFICIALS(
			'X-GHD → GHC',
			book('imf-ar-1967', 130, [
				'to replace the cedi as the legal unit of value',
				'0.714286 per U.S. dol',
				'effective February 23, 1967'
			]),
			book(
				'imf-ar-1966',
				123,
				'The Fund concurred in the proposal to establish a par value for the cedi at'
			)
		),
		note: 'The IMF agreed ₵0.857143 to the US dollar for the cedi of 1965 and N₵0.714286 for the new cedi, from 23 February 1967: 1.2 old to one new (derived). The Bank of Ghana states the same ratio but dates it to 17 February 1967: “introduced on 17th February, 1967 to replace the 1965 cedi at a rate of ¢ 1.20=N¢ 1.00”.'
	}),
	link('X-DZR', 'X-DZF', '1960-01-01', 100, 'A', {
		...OFFICIALS(
			'X-DZR → X-DZF',
			book('imf-ar-1960', 127, [
				'equivalent to 100 old francs, was made legal tender on January 1 in France and the French franc area, except in French Guiana'
			])
		),
		note: 'Algeria was in the French franc area, and not among the exceptions the IMF names'
	}),
	// R-005: Law 64-111 of 10 April 1964, art. 3; notes were exchanged from 11 April.
	link('X-DZF', 'DZD', '1964-04-10', 1, 'A', {
		...OFFICIAL(
			'X-DZF → DZD',
			book('jora-1964-30', 443, [
				'Loi n° 64-111 du 10 avril 1964 instituant',
				'de plein droit au taux de un dinar pour un nouveau'
			]),
			443
		),
		note: 'The law instituting the dinar converted earlier obligations at one dinar to one new franc.'
	}),
	link('X-BSP', 'BSD', '1966-05-25', 7 / 20, 'A', {
		...OFFICIALS(
			'X-BSP → BSD',
			book(
				'bundesbank-metadata',
				20,
				'7 shillings = 1 Bahamian dollar; with effect from 25 May 1966'
			),
			book('imf-ar-1967', 129, '1.02041 Bahamian dollars per U.S. dollar, effective May 25, 1966')
		),
		note: '7 shillings = $1, so £1 = $2.857'
	}),

	// ── Several ratios applied, or the reference is weak ─────────────────────────
	link('DDM', 'DEM', '1990-07-01', 1, 'C', {
		...OFFICIALS(
			'DDM → DEM',
			doc('de-staatsvertrag-1990', [
				'Mit Wirkung vom 1. Juli 1990 wird die Deutsche Mark als Währung in der Deutschen Demokratischen Republik eingeführt',
				'sowie weitere wiederkehrende Zahlungen werden im Verhältnis 1 zu 1 umgestellt',
				'werden grundsätzlich im Verhältnis 2 zu 1 auf Deutsche Mark umgestellt'
			])
		),
		seeAlso: [WIKI('East German mark').ref],
		note: '1:1 for wages, pensions, rents and other regular payments (used here) and for savings up to a limit set by age; 2:1 for other claims and debts; 3:1 for speculative money (Wikipedia, “East German mark”)'
	}),
	// Across the 1945–46 hyperinflation: the price index has the same 4 × 10²⁹ in it (marton-2012).
	{
		...link('X-HUP', 'HUF', '1946-08-01', 4e29, 'A', {
			...OFFICIALS(
				'X-HUP → HUF',
				doc(
					'hu-9000-1946',
					'A pengőben való kötelező számitás helyébe az 1946. évi augusztus 1. napjától a forintértékben való kötelező számitás lép.'
				),
				book(
					'hu-mnb-forint-70',
					22,
					'400,000 quadrillion ordinary pengős equalled 200 million tax pengős, which then became equivalent to 1 new forint'
				)
			),
			note: '4×10²⁹ pengő per forint (a quadrillion here is the long-scale one, 10²⁴), ending the 1945–46 hyperinflation'
		}),
		primary: true
	},
	// R-141: no link between the two pengős, whose rate was set anew every day.
	{
		...link('X-HUT', 'HUF', '1946-08-01', 2e8, 'A', {
			...OFFICIALS(
				'X-HUT → HUF',
				book(
					'hu-mnb-forint-70',
					22,
					'200 million tax pengős, which then became equivalent to 1 new forint'
				)
			),
			seeAlso: [WIKI('Hungarian pengő', '2026-12-23').ref],
			note: 'The rate of the last day only. Until then the tax pengő was set in ordinary pengő every day.'
		}),
		lastDayOnly: true
	},
	// West Germany's mark is the Reichsmark's main successor (East Germany's took it a few days
	// later), and the Reichsmark the Deutsche Mark's main predecessor (East Germany's joined it in 1990).
	{
		...link('X-DER', 'DEM', '1948-06-21', 1, 'C', {
			...WIKI('German reichsmark'),
			note: 'Prices, wages and current accounts converted 1:1 (used here, so price indices stay continuous); most other money balances 10:1'
		}),
		primary: true,
		primarySuccessor: true
	},
	link('X-DER', 'DDM', '1948-06-24', 1, 'C', {
		...WIKI('East German mark'),
		note: 'In the Soviet zone “prices, wages, salaries, pensions, and taxes were converted at 1:1” (used here); each person received up to 70 Reichsmarks in couponed notes at par, and further cash went into accounts at 10:1'
	}),
	// R-024: more changeovers from Wikipedia, each currency's article.
	link('X-AHK', 'X-CSO', '1919-04-12', 1, 'A', {
		...OFFICIALS(
			'X-AHK → X-CSO',
			doc('cs-187-1919', [
				'Měnová jednotka pro oblast Československého státu označuje se jako koruna československá',
				'počítá jedna koruna československá za jednu korunu rakousko-uherskou'
			])
		),
		note: 'The act is dated 10 April 1919 and took effect when it was published, on 12 April (§ 11). Austro-Hungarian notes had been stamped for use in Czechoslovakia that March.'
	}),
	link('X-GUR', 'KWD', '1961-04-01', 40 / 3, 'B', {
		...WIKI('Kuwaiti dinar'),
		seeAlso: ALSO(
			'X-GUR → KWD',
			doc(
				'kw-cbk-first-issue',
				'on the first day of April 1961, the first issue was put into circulation, replacing the then circulating'
			)
		),
		leftEarly: true,
		note: 'The dinar was equal to £1 and the Gulf rupee to 1s 6d, “a conversion rate of Rs. 13⅓ to KD 1”'
	}),
	link('X-EAS', 'YDD', '1965-04-01', 20, 'B', {
		...WIKI('Yemeni dinar'),
		seeAlso: ALSO(
			'X-EAS → YDD',
			book(
				'imf-ar-1966',
				123,
				'the South Arabian dinar, introduced on April 1, 1965 by the Federation of South Arabia to replace the East African shilling'
			)
		),
		note: 'The South Arabian dinar replaced the East African shilling at 20 shillings to the dinar, equal to £1'
	}),
	// From currencies still in use, so they mark the changeover only.
	link('GBP', 'LKR', '1872-01-01', 0.1125, 'B', {
		...WIKI('Sri Lankan rupee'),
		note: 'The rupee became Ceylon’s sole legal tender on 1 January 1872, “replacing sterling at a rate of Re. 1/- equalling two shillings and three pence sterling”'
	}),
	link('ITL', 'X-LYP', '1952-03-24', 480, 'C', {
		...WIKI('Libyan pound'),
		seeAlso: ALSO(
			'ITL → X-LYP',
			doc('ly-law-4-1951', 'ويكون سعر المبادلة جنيها واحدا لكل 480 ليرة عسكرية'),
			doc('ly-circular-15-1952', 'يجب أن يبتدئ الاستبدال من يوم 24 مارس 1952')
		),
		informational: true,
		note: 'The rate of 480 was for the lira of the British Military Authority in Tripolitania, not Italy’s: Law no. 4 of 1951 exchanged “480 ليرة عسكرية” (military lire) for the pound, from 24 March 1952. That lira is an entry of its own. Italy’s stood at 625 to the US dollar, some 1,750 to the pound. The Fezzan’s francs, at 980 to the pound, were Algerian. Each converts by its own value, not through this link.'
	}),
	link('MOP', 'TPE', '1960-01-02', 1 / 6.25, 'A', {
		...OFFICIALS(
			'MOP → TPE',
			book(
				'pt-dg-277-1957',
				1278,
				'e a actual pataca será feita à base do câmbio de 6$25 por pataca'
			),
			book(
				'pt-dg-287-1959',
				1943,
				'com início em 2 de Janeiro próximo futuro, o novo regime monetário aprovado pelo Decreto n.º 41 428.'
			)
		),
		informational: true,
		note: 'The escudo replaced Timor’s pataca at 6.25 escudos. Macau’s pataca, which went on, was 5 escudos. Each converts by its own value, not through this link.'
	}),
	link('USD', 'LRD', '1943', 1, 'B', {
		...WIKI('Liberian dollar'),
		note: 'The Liberian dollar of 1943 was pegged to the US dollar at par, which had been Liberia’s money since 1935'
	}),
	link('CSK', 'SKK', '1993-02-08', 1, 'A', {
		...OFFICIALS(
			'CSK → SKK',
			book(
				'sk-26-1993',
				1,
				'Nominálna hodnota záväzkov a pohľadávok vyjadrená v česko-slovenských korunách sa ku dňu prechodu česko-slovenskej meny na slovenskú menu prepočíta na slovenské koruny v pomere jedna k jednej.'
			),
			book('sk-27-1993', 1, 'Dňom prechodu na slovenskú menu je 8. február 1993.')
		),
		note: 'Split at par with the Czech koruna'
	}),
	link('YDD', 'YER', '1990-05-22', 1 / 26, 'A', {
		...OFFICIALS('YDD → YER', book('imf-areaer-1991', 547, 'at YRls 26 = YD 1')),
		note: '26 rials per dinar, a rate fixed on 4 May 1990, before the two states joined on 22 May'
	}),
	// R-171: display only, as no source says what the paper rial gave for the coin.
	link('X-ATT', 'X-YEM', '1924', 1, 'C', {
		...OFFICIALS('X-ATT → X-YEM', YEMEN_RIYAL_SILVER),
		informational: true,
		note: 'The imam’s riyal had the thaler’s silver and passed beside it, one for one. The thaler stayed the usual coin. Each converts by its own value, not through this link.'
	}),
	link('X-YEM', 'YER', '1964', 1, 'D', {
		...OFFICIALS(
			'X-YEM → YER',
			read(
				'World Bank, report EMA-25a (16 October 1970), p. 33',
				'https://documents.worldbank.org/curated/en/463271468170362225/pdf/multi0page.pdf',
				'In the initial stages the currency issue was against silver coins withdrawn from circulation'
			)
		),
		informational: true,
		note: 'The first paper rials were issued against silver coins taken in. One for one is an inference from the two’s near value: 98 US cents of silver, and a rial defined at 93 cents (derived). No source seen states the rate. Each converts by its own value, not through this link.'
	}),
	link('X-DZB', 'X-DZR', '1851', 1 / 1.86, 'B', {
		...OFFICIALS(
			'X-DZB → X-DZR',
			read(
				'Marcel, J.-J. (1837). Vocabulaire français-arabe des dialectes vulgaires africains. Paris: Hingray, p. 454',
				'https://archive.org/details/vocabulairefrana00marc',
				'Piastre-Boudjou (valant à Alger 1 fr. 86 cent.)'
			),
			BUDJU_WITHDRAWN
		),
		note: '1.86 francs to the budju, by the French tariff of 1830, an official rate; in trade it passed for about 1.80. Tax offices took the coins in at the tariff from 1849. The Bank of Algeria’s francs date from 1851'
	}),
	link('JPY', 'X-JPB', '1948-07-21', 1, 'B', {
		...OFFICIALS('JPY → X-JPB', B_YEN_SOLE),
		informational: true,
		note: 'In the Ryukyu Islands only. Japanese yen were handed in there on 16–20 July 1948 and paid out as B yen, one for one. The two had passed at par since 1945, by law. Japan kept its own yen. Each converts by its own value, not through this link.'
	}),
	link('X-JPB', 'USD', '1958-09-16', 120, 'A', {
		...OFFICIALS('X-JPB → USD', B_YEN_END),
		lastDayOnly: true,
		note: 'Dollars became legal tender in the Ryukyu Islands on 16 September 1958, and the only one after the 20th. Okinawa took the Japanese yen in May 1972, when the United States handed its administration back to Japan'
	}),
	link('X-MUL', 'X-MUD', '1810-12-06', 10, 'B', {
		...OFFICIALS('X-MUL → X-MUD', COLONIAL_LIVRE),
		informational: true,
		note: 'On Mauritius, after the British took it, accounts were kept in dollars, and still in livres at ten to the dollar. Each converts by its own value, not through this link.'
	}),
	link('X-MUL', 'X-REF', '1839-07-16', 2, 'C', {
		...OFFICIALS(
			'X-MUL → X-REF',
			book('kelly-cambist-1821', 110, '2 of which equal 1 French Franc')
		),
		primary: true,
		note: 'On Bourbon (Réunion). Two livres to the franc is a London handbook’s round figure of 1821; the ordinance that ended the livre was not seen'
	}),
	link('X-XTU', 'X-SUB', '1945-01-01', 1 / 3.5, 'B', {
		...OFFICIALS('X-XTU → X-SUB', TUVA_END),
		note: '3.5 Soviet roubles to the akşa, exchanged in the first months of 1945, after Tuva became part of the Soviet Union'
	}),
	link('X-XMB', 'X-IDK', '1963-10-15', 1, 'A', {
		...OFFICIALS('X-XMB → X-IDK', RIAU_PAR),
		informational: true,
		note: 'In the Riau Islands only, where the Malayan dollar had been the usual money: exchanged at face value until 30 November 1963. Each converts by its own value, not through this link.'
	}),
	link('X-ICP', 'X-VNT', '1946-01-31', 1, 'B', {
		...OFFICIALS('X-ICP → X-VNT', DONG_PAR),
		informational: true,
		note: 'The Democratic Republic of Vietnam issued it at par with the piastre, which stayed in use, and was the only legal money where the French ruled. Each converts by its own value, not through this link.'
	}),
	link('X-VNT', 'X-VNO', '1951-05-12', 10, 'A', {
		...OFFICIALS('X-VNT → X-VNO', DONG_TEN),
		note: 'Ten of the Finance Ministry’s đồng to one of the new National Bank’s, by decree 20/SL. English Wikipedia says a hundred, and adds that some sources have ten twice. The old notes still passed in December, at 12 to 12.5'
	}),
	link('X-IDB', 'IDR', '1971-02-18', 1 / 18.9, 'A', {
		...OFFICIALS('X-IDB → IDR', IRIAN_1971),
		note: '18.90 national rupiah to one of West Irian’s, the rate since April 1970. The two passed together from 18 February 1971, and West Irian’s notes until 31 March 1973'
	}),
	link('X-IDK', 'X-IDP', '1964-07-01', 1 / 164.17, 'C', {
		...OFFICIALS(
			'X-IDK → X-IDP',
			read(
				'Liganda, “Riau Archipelago (Indonesia): currency units”',
				'https://www.liganda.ch/ligmohi/IDRU_ccyunit.html',
				'introduction of the Indonesian currency at a rate of 1 Riau Rupiah = 164.17 Indonesian Rupiah'
			),
			gelora(228, 'K.R. Rp. 1,— sama dengan Rp. 14,70')
		),
		lastDayOnly: true,
		note: '164.17 rupiah to the Riau rupiah, with the premium paid on transfers. The basic rate of the decree was 14.70'
	}),
	link('CUC', 'CUP', '2021-01-01', 1 / 24, 'A', {
		...OFFICIALS(
			'CUC → CUP',
			book(
				'cu-goc-2020-ex73',
				1398,
				'aplican la tasa de cambio de veinticuatro (24) pesos cubanos por un (1) peso convertible'
			),
			book(
				'cu-goc-2020-ex68',
				512,
				'A partir del día primero de enero del año 2021 se dispone la unificación monetaria y cambiaria'
			)
		),
		note: '24 pesos to the convertible peso for the public, as in the exchange bureaux before. The balances of state bodies, state companies and foreign-owned companies were converted at 1 to 1.'
	}),

	// Nicaragua's córdoba oro: the Library of Congress country study gives the ratio; Decree 13-91
	// gives the dollar parity, which with the old córdoba's rate (about 25 million per dollar in
	// March 1991) implies the same 5,000,000:1. No Gazette text stating the ratio was found online.
	link('NIC', 'NIO', '1991-04-30', 5_000_000, 'B', {
		source: 'loc-nicaragua',
		citation: 'Merrill (Ed.), Nicaragua: A Country Study (Library of Congress, 1994), “Currency”',
		url: 'https://countrystudies.us/nicaragua/35.htm',
		note: 'The study gives “a conversion rate of 5 million new córdobas to one gold córdoba”, both legal tender until April 30, 1991. Decree 13-91 (March 3, 1991) set the gold córdoba at 5 per US dollar. Not checked against the official Gazette',
		ref: {
			type: 'book',
			author: 'Merrill, T. L. (Ed.)',
			date: '1994',
			title: 'Nicaragua: A country study',
			detail: '3rd ed., “Currency”',
			publisher: 'Federal Research Division, Library of Congress',
			url: 'https://countrystudies.us/nicaragua/35.htm'
		},
		seeAlso: [
			{
				type: 'legislation',
				title: 'Ley de Corrección Monetaria',
				date: '1991-03-03',
				legal:
					'Decreto No. 13-91, Ley de Corrección Monetaria, art. 1(a) (Nicaragua, Mar. 3, 1991)',
				url: 'https://nicaragua.justia.com/nacionales/decretos-ejecutivos/ley-de-correccion-monetaria-mar-3-1991/gdoc'
			}
		]
	}),
	// Currencies that had no predecessor (2026-12-15): each split from the currency it was at par
	// with, or replaced, as the cited article says. Quotes are checked (ANCIENT_LINK_QUOTES).
	link('GBP', 'X-GBP-ZA', '1825', 1, 'B', WIKI('South African pound', '2026-12-15')),
	link('GBP', 'X-GBP-AU', '1825', 1, 'B', {
		...WIKI('South African pound', '2026-12-15'),
		note: 'The order covered every British colony, New South Wales among them.'
	}),
	link('GBP', 'X-GBP-NZ', '1840', 1, 'B', WIKI('New Zealand pound', '2026-12-15')),
	link('GBP', 'X-BSP', '1838', 1, 'B', WIKI('Bahamian pound', '2026-12-15')),
	link('GBP', 'X-FJP', '1873', 1, 'C', {
		...WIKI('Fijian pound', '2026-12-15'),
		note: 'Fiji became a colony in 1874; the catalogue starts its pound in 1873.'
	}),
	link('GBP', 'FKP', '1901', 1, 'B', {
		...WIKI('Falkland Islands pound', '2026-12-15'),
		seeAlso: ALSO(
			'GBP → FKP',
			doc(
				'fk-archives-treasury',
				'The Falkland Islands Currency Note Order, 1899 came into operation 16 October 1899'
			)
		),
		note: 'The Currency Note Order came into operation on 16 October 1899. The link stays at 1901, where the app’s years for the pound begin, because no Falkland prices reach the years before'
	}),
	link('GBP', 'X-XWP', '1912', 1, 'B', WIKI('British West African pound', '2026-12-15')),
	link('GBP', 'CYP', '1879', 1, 'B', WIKI('Cypriot pound', '2026-12-25')),
	link('GBP', 'MTP', '1914', 1, 'B', WIKI('Maltese lira', '2026-12-15')),
	link('GBP', 'X-WSP', '1914', 1, 'B', WIKI('Western Samoan pound', '2026-12-15')),
	link('GBP', 'SHP', '1917', 1, 'B', WIKI('Saint Helena pound', '2026-12-15')),
	link('GBP', 'X-TON', '1921', 1, 'B', WIKI('Tongan pound', '2026-12-15')),
	link('GBP', 'X-SRP', '1940', 1, 'C', WIKI('Southern Rhodesian pound', '2026-12-15')),
	link('X-PTR', 'X-CVR', '1801', 1, 'B', WIKI('Cape Verdean real', '2026-12-15')),
	link('X-PTR', 'X-GWR', '1801', 1, 'B', WIKI('Portuguese Guinean real', '2026-12-15')),
	link('X-PTR', 'X-AOM', '1750', 1, 'B', WIKI('Angolan real', '2026-12-15')),
	link('X-PTR', 'X-STR', '1801', 1, 'B', WIKI('São Tomé and Príncipe real', '2026-12-15')),
	link('X-FRR', 'X-GPF', '1826-10-27', 1, 'B', {
		...OFFICIAL('X-FRR → X-GPF', doc('liganda-gp', 'French Franc (1795) at 1 : 1')),
		informational: true,
		note: 'A royal ordinance of 30 August 1826, in force from 27 October, made the franc the unit of account of Guadeloupe and Martinique in place of the colonial livre, 185 to 100 francs in 1817. The island’s franc had the same metal by law but its own exchange. Each converts by its own value, not through this link.'
	}),
	link('X-GPF', 'X-FRR', '1944-07-01', 1, 'B', {
		...OFFICIAL(
			'X-GPF → X-FRR',
			book('buffon-2002', 59, 'dans les colonies de la Réunion, la Martinique et la Guadeloupe')
		),
		...OFFICIAL(
			'X-GPF → X-FRR (the rate)',
			book(
				'buffon-2002',
				62,
				'Trésor permet désormais, sans frais, les transferts de fonds entre les'
			)
		),
		note: 'An ordinance of 27 June 1944 passed the note issue of the Guadeloupe bank to the Caisse centrale de la France d’Outre-mer from 1 July, whose account at the Treasury moved money to and from France free of charge: one for one. The departments’ own notes ended in 1975.'
	}),
	link('X-FRR', 'X-REF', '1839-07-16', 1, 'B', {
		...OFFICIAL(
			'X-FRR → X-REF',
			doc('liganda-re', 'French Franc (1795) at 1 : 1'),
			undefined,
			'2026-12-18'
		),
		informational: true,
		note: 'A local ordinance of 16 July 1839 put Réunion’s accounts into francs. The island’s franc was the French one by law but had its own exchange on Paris, and from 26 December 1945 the CFA franc’s rate; each converts by its own value, not through this link.'
	}),
	link('X-REF', 'FRF', '1975-01-01', 50, 'A', {
		...OFFICIALS(
			'X-REF → FRF',
			book('iedom-reunion-70', 5, [
				'Le 1er janvier 1975, La Réunion intègre le régime monétaire national et le franc français devient sa nouvelle monnaie.',
				'Ce changement va entrainer une division par cinquante des avoirs et des prix'
			]),
			doc('liganda-re', [
				'Fixed French Franc (1958) at 1 : 50',
				'Start of issuance of French banknotes and coins'
			])
		),
		note: 'French notes and coins replaced Réunion’s own from 1 January 1975, at 50 to the French franc; the exchange closed on 31 March 1975.'
	}),
	link('X-FRR', 'X-MQF', '1826-10-27', 1, 'B', {
		...OFFICIAL('X-FRR → X-MQF', doc('liganda-mq', 'French Franc (1795) at 1 : 1')),
		informational: true,
		note: 'A royal ordinance of 30 August 1826, in force from 27 October, made the franc the unit of account of Guadeloupe and Martinique in place of the colonial livre, 185 to 100 francs in 1817. The island’s franc had the same metal by law but its own exchange. Each converts by its own value, not through this link.'
	}),
	link('X-MQF', 'X-FRR', '1944-07-01', 1, 'B', {
		...OFFICIAL(
			'X-MQF → X-FRR',
			book('buffon-2002', 59, 'dans les colonies de la Réunion, la Martinique et la Guadeloupe')
		),
		...OFFICIAL(
			'X-MQF → X-FRR (the rate)',
			book(
				'buffon-2002',
				62,
				'Trésor permet désormais, sans frais, les transferts de fonds entre les'
			)
		),
		note: 'An ordinance of 27 June 1944 passed the note issue of the Martinique bank to the Caisse centrale de la France d’Outre-mer from 1 July, whose account at the Treasury moved money to and from France free of charge: one for one. The departments’ own notes ended in 1975.'
	}),
	link('X-PTR', 'X-PTI', '1794', 0.8, 'C', {
		...OFFICIAL(
			'X-PTR → X-PTI',
			doc('acoriano-oriental-2023', [
				'moedas de prata e de cobre com 20% menos do peso do metal.',
				'uma moeda de prata girava por 240 reis, aqui, a mesma moeda, girava por 300.'
			])
		),
		informational: true,
		note: 'The islands’ coins were struck “com 20% menos do peso do metal”, with more vigour from 1794: 240 réis of the mainland were 300 in the Azores, 0.8 of a Portuguese real to the island one. The first coins for the islands, copper of 1750, were as heavy as the mainland’s. Each converts by its own value, not through this link.'
	}),
	link('X-PTI', 'PTE', '1932-07-01', 1250, 'A', {
		...OFFICIALS(
			'X-PTI → PTE',
			book('pt-dg-103-1932', 1, [
				'trato estejam referidos à moeda insulana, nos termos da',
				'lei de 3 de Agosto de 1887, consideram-se desde 1 de',
				'Julho de 1932 referidos ao escudo, segundo o decreto',
				'fazendo-se a dedução de 20 por cento'
			])
		),
		note: 'Decree no. 21189 of 2 May 1932, art. 4: from 1 July 1932 debts and rights in the island money counted in escudos, less 20%. An island real was so 0.8 of Portugal’s, and 1,250 made the escudo of 1,000 réis (derived). It carried out decree no. 19869 of 9 June 1931, which fixed the escudo for the mainland and the islands, and repealed the law of 1887 on the island money.'
	}),
	// R-104 (2026-12-17): English Wikipedia has dropped the article; an archived copy.
	link('X-PTR', 'X-MZR', '1801', 1, 'B', {
		...OFFICIAL(
			'X-PTR → X-MZR',
			doc('enwiki-mz-real', 'It was equivalent to and circulated alongside the Portuguese real')
		),
		note: 'The Mozambican real “was equivalent to and circulated alongside the Portuguese real”; the app starts it, as the other colonies’ réis, with the Portuguese real’s rates in 1801.'
	}),
	link('X-FRR', 'X-DZR', '1848', 1, 'B', WIKI('Algerian franc', '2026-12-15')),
	link('X-FRR', 'MCF', '1960-01-01', 100, 'B', {
		...WIKI('Monégasque franc', '2026-12-15'),
		note: 'Before 1960 the Monégasque franc “circulated alongside the French franc with the same value”.'
	}),
	link('ESP', 'ADP', '1936', 1, 'B', WIKI('Spanish peseta', '2026-12-15')),
	link('X-LUR', 'LUF', '1944-10-14', 0.8, 'A', {
		...OFFICIALS(
			'X-LUR → LUF',
			book('lu-memorial-1944-7', 62, [
				'1 franc luxembourgeois ancien — 1.25 fr.',
				'1 franc luxembourgeois ancien = 1,25 francs'
			])
		),
		informational: true,
		note: 'An old franc was 1.25 new ones, which were at par with the Belgian franc. The Reichsmark, used from 1941 to 1944, was exchanged at 5 francs, or 10 for the first 100 marks a person. Each franc converts by its own value, not through this link.'
	}),
	link('INR', 'X-GUR', '1959', 1, 'B', WIKI('Gulf rupee', '2026-12-15')),
	link('LKR', 'MVP', '1947', 1, 'B', {
		...WIKI('Maldivian rufiyaa', '2026-12-15'),
		note: 'The Maldives had used the Ceylonese rupee: “the Sultanate came to use the Ceylonese rupee.”'
	}),
	link(
		'X-EAS',
		'ETB',
		'1945-07-23',
		2,
		'A',
		OFFICIALS(
			'X-EAS → ETB',
			book(
				'fed-bulletin-1945-ethiopia',
				4,
				'shall be converted into Ethiopian dollars at the rate of one Ethiopian dollar equals two East African shillings'
			),
			book(
				'fed-bulletin-1945-ethiopia',
				1,
				'By Proclamation of the Emperor on May 29, 1945, effective on July 23, 1945'
			),
			book(
				'mauri-ethiopia-2008',
				6,
				'denominated in East African shillings at 23 July 1945 was to be converted into Ethiopian dollars. That rate was two shillings per Ethiopian dollar'
			)
		)
	),
	link('EGP', 'X-PAP', '1927-11-01', 0.975, 'B', {
		...WIKI('Palestine pound', '2026-12-15'),
		seeAlso: ALSO(
			'EGP → X-PAP',
			book(
				'ps-currency-order-1927',
				1184,
				'one Palestine pound for every nine hundred and seventy-five thousandths of an Egyptian pound'
			)
		)
	}),
	link('NLG', 'SRG', '1940', 1, 'C', WIKI('Surinamese guilder', '2026-12-15')),
	link('USD', 'DOP', '1947-10-13', 1, 'A', {
		...OFFICIALS(
			'USD → DOP',
			book('do-ley-monetaria-1528', 7, [
				'con la publicación de esta',
				'ilimitado, a la par, de billetes de d'
			])
		),
		note: 'From the law’s publication the dollar and the peso oro were both legal tender, and the central bank exchanged one for the other without limit, at par'
	}),
	link('X-XRS', 'X-XMS', '0575', 1, 'C', {
		...WIKI('Solidus (coin)', '2026-12-15'),
		informational: true,
		alongside: true,
		note: 'The Frankish solidus copied the Roman one. Each converts by its own gold, not through this link.'
	}),
	link('X-XRS', 'X-XUD', '0697', 1, 'C', {
		...WIKI('Gold dinar', '2026-12-15'),
		informational: true,
		note: 'The dinar copied the solidus but weighed less (“20 carats (4.0 g) rather than the 24 carats of a recently minted solidus”). Each converts by its own gold, not through this link.'
	}),
	link('X-XFF', 'X-HUD', '1325', 1, 'B', {
		...WIKI('Hungarian forint', '2026-12-15'),
		informational: true,
		alongside: true,
		note: 'Hungary’s florin copied Florence’s. Each converts by its own gold, not through this link.'
	}),
	link('GBP', 'GIP', '1898', 1, 'B', {
		...WIKI('Gibraltar pound', '2026-12-15'),
		informational: true,
		note: 'Gibraltar’s pound “is pegged to – and exchangeable with – British pound sterling at par value”. Before 1898 the Spanish peseta circulated. The pound converts by its own value, not through this link.'
	}),
	// The Spanish dollar of 8 reales to the pesos that replaced the reales (2026-12-15). Display only:
	// the reales were each country’s own by then, and each peso converts by its own value.
	link('X-XSD', 'X-CLS', '1817', 1, 'C', {
		...WIKI('Chilean peso (1817–1960)', '2026-12-15'),
		informational: true,
		note: 'The new unit replaced the reales of the Spanish system, 8 to the dollar: “the Spanish currency system continued to be used, in which 8 reales were equal to 1 peso and 16 reales to 1 escudo.” So one dollar of 8 reales to the peso. The catalogue ends the Spanish dollar in 1821; the reales went on as the local reckoning.'
	}),
	link('X-XSD', 'COP', '1819', 1, 'C', {
		...WIKI('Colombian peso', '2026-12-15'),
		informational: true,
		note: 'The new unit replaced the reales of the Spanish system, 8 to the dollar: “In 1837, the Colombian real was replaced by the current peso at a rate of 1 peso = 8 reales.” So one dollar of 8 reales to the peso. The peso of 8 reales was counted before 1837 too: the republic’s own were struck from 1819.'
	}),
	link('X-XSD', 'X-BOS', '1827', 1 / 8, 'C', {
		...WIKI('Bolivian sol', '2026-12-15'),
		informational: true,
		note: 'The sol “replaced the real at par”: one real, an eighth of the dollar of 8 reales (derived). The catalogue ends the Spanish dollar in 1821; the reales went on as the local reckoning.'
	}),
	link('X-XCA', 'X-HNP', '1862', 1, 'C', {
		...WIKI('Honduran peso', '2026-12-15'),
		informational: true,
		note: '“The peso replaced the real at a rate of 1 peso = 8 reales.” The reales were the Central American Republic’s, then each state’s own, often of worse silver, so each converts by its own value, not through this link. Honduras’s first peso was of copper, at about 64 to one in silver.'
	}),
	link('X-XCA', 'X-SVO', '1877', 1, 'C', {
		...WIKI('Salvadoran peso', '2026-12-15'),
		informational: true,
		note: '“The peso replaced the Salvadoran and Central American Republic reales, at a rate of 8 reales = 1 peso.” The reales were the Central American Republic’s, then each state’s own, often of worse silver, so each converts by its own value, not through this link.'
	}),
	link('X-XSD', 'X-ECP', '1856', 1, 'C', {
		...WIKI('Ecuadorian peso', '2026-12-15'),
		informational: true,
		note: '“The peso was the name of the eight real coins that have been circulating in Ecuador since the Spanish colonial period”, and it was “formally adopted as the currency of Ecuador in 1871, replacing the real at a rate of 1 peso = 8 reales.” So one dollar of 8 reales to the peso. The catalogue ends the Spanish dollar in 1821.'
	}),
	link('X-XSD', 'X-SSD', '1898', 1, 'C', {
		...WIKI('Straits dollar', '2026-12-15'),
		informational: true,
		note: 'The Straits Settlements counted in dollars of 100 cents “with the dollar equal to the Spanish dollar or its regional successors” from 1844, before the board’s own Straits dollar of 1903. The catalogue ends the Spanish dollar in 1821; its successors went on circulating.'
	}),
	link('X-XSD', 'X-ESE', '1864', 1 / 2, 'C', {
		...WIKI('Spanish peseta', '2026-12-15'),
		informational: true,
		note: 'The peseta of 1868 replaced the silver escudos and reales “at a rate of 5 pesetas = 1 peso duro = 2 silver escudos = 20 reales de vellón”, so two escudos to the dollar (derived). The catalogue ends the Spanish dollar in 1821; in Spain the peso duro went on as the reckoning. This silver escudo is not the gold escudo of 1537–1833, a coin of 16 reales: “The later silver escudo was worth one quarter of the earlier, gold escudo.” The app counts that coin among the Spanish dollar’s, as the escudo and the doubloon (two escudos).'
	}),
	link('X-XCA', 'X-NIP', '1878', 1, 'C', {
		...WIKI('Nicaraguan peso', '2026-12-15'),
		informational: true,
		note: '“It was subdivided into 100 centavos and when it was introduced, it was worth 8 reales”: the Central American peso of 8 reales. That money had long been mixed with foreign coin, so each converts by its own value, not through this link.'
	}),
	link('X-OTK', 'X-GRP', '1828', 12.2892 / 6, 'C', {
		...OFFICIAL(
			'X-OTK → X-GRP',
			read(
				'Athens Voice, “Φοίνικας: Η ιστορία του πρώτου νομίσματος του ελληνικού κράτους” (in Greek)',
				'https://www.athensvoice.gr/greece/703404_foinikas-i-istoria-toy-protoy-nomismatos-toy-ellinikoy-kratoys',
				'Ο φοίνικας ισοδυναμούσε με το 1/6 του ισπανικού δίστηλου'
			),
			undefined,
			'2026-12-28'
		),
		note: 'Derived: the phoenix was set at a sixth of the Spanish dollar, and a dollar was about 12.29 kuruş in 1828 (this app’s rate for that year), so about 2 kuruş to the phoenix. Wikipedia gives “6 phoenixes = 1 kuruş”, but the coin’s 3.75 g of fine silver was about a sixth of a dollar’s. Few were minted, and most trade went on in foreign coin.'
	}),
	link('PES', 'X-PEB', '1875-08-01', 1, 'B', {
		...OFFICIALS('PES → X-PEB', dargent2021(159, 'un decreto del 1 de agosto de 1875')),
		informational: true,
		note: 'The banks’ notes for soles could no longer be changed for silver. They started at the same face value, and fell to 26 for a silver sol by 1886.'
	}),
	link('GBP', 'X-BCD', '1865', 1 / 4.866, 'B', {
		...WIKI('British Columbia dollar', '2026-12-20'),
		informational: true,
		note: 'The dollar “replaced the British pound at a rate of 1 pound per 4.866 dollars”, the gold par of the Canadian dollar.'
	}),
	link('X-BZH', 'BZD', '1894', 1.9, 'D', {
		...WIKI('Belize dollar', '2026-12-20'),
		informational: true,
		note: 'In 1894 the colony went “from the silver Guatemalan peso to the gold U.S. dollar”. No rate for the change was read; 1.9 is the Guatemalan peso’s to the US dollar in 1894 (derived).'
	}),
	link('X-XWA', 'X-TTD', '1935', 1, 'B', {
		...WIKI('Trinidad and Tobago dollar', '2026-12-20'),
		informational: true,
		note: 'Trinidad’s government notes of 1935 were in the same dollar of 4s 2d.'
	}),
	link('X-XWA', 'X-XWD', '1951-08-01', 1, 'B', {
		...WIKI('Grenadian dollar', '2026-12-20'),
		informational: true,
		note: '“From 1949, with the introduction of the British West Indies dollar, the currency of Grenada became officially” dollars: the same 4s 2d. The new dollar’s notes were legal tender from 1 August 1951.'
	}),
	link('X-COA', 'COU', '2000-01-01', 16611.85 / 103.3396, 'B', {
		...OFFICIAL(
			'X-COA → COU',
			read(
				'Banco de la República, series 90 and 850: the UPAC on 31 December 1999 and the UVR on 1 January 2000',
				'https://suameca.banrep.gov.co/descarga-multiple-de-datos/',
				'Unidad de poder adquisitivo constante (UPAC)'
			)
		),
		informational: true,
		note: 'Housing loans in UPAC were restated in UVR from 2000. The UPAC’s last value, 16,611.85 pesos, over the UVR’s first, 103.3396, is 160.75 (derived).'
	}),
	link('ECS', 'ECV', '1993-05-28', 10000, 'B', {
		...WIKI('Unidad de Valor Constante', '2026-12-20'),
		informational: true,
		note: 'The UVC “was specified at its introduction (May 28, 1993) to equal 10,000 sucres”.'
	}),
	link('BRR', 'X-BRU', '1994-06-30', 2750, 'A', {
		...WIKI('Unidade real de valor', '2026-12-20'),
		informational: true,
		note: 'The URV was quoted daily in cruzeiros reais; its last value was CR$2,750.'
	}),
	link('X-BRU', 'BRL', '1994-07-01', 1, 'A', {
		...WIKI('Unidade real de valor', '2026-12-20'),
		informational: true,
		note: 'The URV “was converted to a new currency, the real, at parity (i.e., 1 real = 1 URV = CR$2,750)”.'
	}),
	link('X-PMF', 'FRF', '1973-01-01', 50, 'B', {
		...WIKI('Saint Pierre and Miquelon franc', '2026-12-20'),
		seeAlso: ALSO(
			'X-PMF → FRF',
			book(
				'ieom-franc-pacifique-2014',
				83,
				'À partir du 1er janvier 1973 et jusqu’au 31 décembre 1977, l’IEOM a mis en circulation, en qualité de correspondant de la Banque de France, des billets en francs métropolitains.'
			),
			book('fr-senat-207-1972', 29, 'Or ce décret n’est pas encore intervenu')
		),
		note: 'The islands “adopted the new franc, with 50 old francs = 1 new franc”. The law was of 1959, but its decree had still not been made in May 1972 (Senate report no. 207); French notes came in on 1 January 1973, and the CFA francs were withdrawn that year.'
	}),
	link('X-BZC', 'X-BZH', '1855-02-21', 1 / 3, 'B', {
		...OFFICIAL(
			'X-BZC → X-BZH',
			book('chalmers-1893', 142, 'A further provision of the Act abolished the old Jamaica')
		),
		note: 'The act of 1855 kept accounts in dollars and rials and abolished the old Jamaica currency, in which the dollar was 6s 8d: three dollars to its pound.'
	}),
	link('COP', 'X-COB', '1886', 1, 'B', {
		...OFFICIALS(
			'COP → X-COB',
			book('mejia-parra-2022', 138, 'the end of the convertibility of Banco Nacional’s bills')
		),
		informational: true,
		note: 'The Banco Nacional’s notes could no longer be changed for coin, and became the official money. They started at the same face value, and fell to a hundredth of a gold peso by 1903.'
	}),
	link('X-COB', 'COP', '1905', 100, 'B', {
		...OFFICIALS(
			'X-COB → COP',
			book('sanchez-1994', 32, 'En 1905 se fijó una tasa de $100 por peso oro')
		),
		informational: true,
		note: '100 paper pesos to the new gold peso, the rate fixed in 1905. The old notes were changed at it into the 1920s.'
	}),
	link('X-PEB', 'X-PEI', '1880-11-13', 8, 'B', {
		...OFFICIALS(
			'X-PEB → X-PEI',
			armas2001(81, 'El 13 se estableció su cambio a 8 billetes soles por inca billete')
		),
		informational: true,
		note: 'The paper soles were to be replaced by the inca at 8 to one. By the end of December the market took 15.'
	}),
	link('X-PEI', 'X-PEB', '1881', 0.1, 'C', {
		...OFFICIALS(
			'X-PEI → X-PEB',
			dargent2021(
				171,
				'se dispuso que los Incas fueran convertidos en soles a razón de 10 soles por Inca'
			)
		),
		informational: true,
		note: 'The incas were turned back into paper soles at 10 to one, and withdrawn by 1883.'
	}),
	link('X-PEL', 'PES', '1931', 0.1, 'C', {
		...WIKI('Peruvian libra', '2026-12-20'),
		informational: true,
		note: 'The libra was “fixed in value to 10 soles de plata”, and went out of use when Peru left the gold standard. The sol had gone on beside it.'
	}),
	link('X-XSD', 'X-PYP', '1856', 1, 'C', {
		...WIKI('Paraguayan peso', '2026-12-15'),
		informational: true,
		note: 'The new unit replaced the reales of the Spanish system, 8 to the dollar: “It replaced the real at a rate of 8 reales = 1 peso.” So one dollar of 8 reales to the peso. The catalogue ends the Spanish dollar in 1821; the reales went on as the local reckoning.'
	}),
	link('X-XSD', 'ARM', '1881', 1, 'C', {
		...WIKI('Argentine peso moneda nacional', '2026-12-15'),
		informational: true,
		note: 'The new unit replaced the reales of the Spanish system, 8 to the dollar: “The peso moneda nacional replaced the Argentine real at a rate of one to eight.” So one dollar of 8 reales to the peso. The catalogue ends the Spanish dollar in 1821; the reales went on as the local reckoning.'
	}),
	// Ancient coins added for the lineage timeline (2026-12-15). Display only.
	link('X-XLY', 'X-XPD', '-0499', 1, 'D', {
		...WIKI('Croeseid', '2026-12-15'),
		informational: true,
		note: 'The daric replaced the light gold stater of 8.1 g with about 8.05 g of gold, so about one for one (derived). The catalogue starts the daric in 500 BCE. Each converts by its own gold, not through this link.'
	}),
	link('X-XLS', 'X-XPS', '-0499', 0.501, 'D', {
		...WIKI('Croeseid', '2027-01-01'),
		informational: true,
		note: 'Darius’s siglos kept the weight of the Lydian half-stater: “20 silver coins of 5.35 grams (weight of the future Achaemenid Siglos)”. By silver, 10.7 g against about 5.36 g, half a stater to the siglos (derived). The catalogue starts the Persian siglos in 500 BCE. Each converts by its own silver, not through this link.'
	}),
	link('X-XPS', 'X-XCI', '-0385', 2, 'C', {
		source: 'silver-kbr',
		citation: TARSUS_DOUBLE.citation,
		url: TARSUS_DOUBLE.url,
		ref: TARSUS_DOUBLE_REF,
		informational: true,
		alongside: true,
		note: 'The Persian governors struck their stater at Tarsus as a “double siglos”, on the “Persian” standard: two sigloi. By silver it was a little less, about 1.9 (derived). Each converts by its own silver, not through this link.'
	}),
	link('X-XCI', 'X-XAL', '-0332', 0.43, 'D', {
		source: 'sheedy-2022',
		citation: TARSUS_TAKEN.citation,
		url: TARSUS_TAKEN.url,
		ref: TARSUS_TAKEN_REF,
		informational: true,
		note: 'Alexander took Tarsus in 333 BCE: “He took over the mint at Tarsus and used its die engravers and facilities to produce first silver tetradrachms”. By silver, 4.31 g against about 10.1 g, 0.43 of a stater to his drachma (derived). His governor Balacrus went on striking staters of the Persian kind until about 323 BCE. Each converts by its own silver, not through this link.'
	}),
	link('X-XKN', 'X-XHE', '-0388', 1.21, 'D', {
		...WIKI('Kaunos', '2027-01-01'),
		informational: true,
		note: 'Caunus’s own staters end about 390 BCE. “After the Peace of Antalcidas in 387 BC, Kaunos again came under Persian rule”, as part of Caria, whose governors struck this coin. By silver, 13.9 g against 11.5 g, 1.21 staters to a tetradrachm (derived). Each converts by its own silver, not through this link.'
	}),
	link('X-XLC', 'X-XHE', '-0360', 1.53, 'D', {
		source: 'head-1911-lycia',
		citation: LYCIA_TAKEN.citation,
		url: LYCIA_TAKEN.url,
		ref: LYCIA_TAKEN_REF,
		informational: true,
		note: '“The coinage doubtless ended with the acquisition of Lycia by Mausolus in 362 B.C.”, whose own coin this was. By silver, about 14.6 g against 9.6 g, 1.53 staters to a tetradrachm (derived). Each converts by its own silver, not through this link.'
	}),
	link('X-XHE', 'X-XAL', '-0332', 0.299, 'D', {
		source: 'head-1911-caria',
		citation: CARIA_TAKEN.citation,
		url: CARIA_TAKEN.url,
		ref: CARIA_TAKEN_REF,
		informational: true,
		note: 'Alexander took Halicarnassus, where the coin was struck, in 334 BCE. By silver, 4.31 g against about 14.4 g, 0.30 of a tetradrachm to his drachma (derived). Each converts by its own silver, not through this link.'
	}),
	link('X-XTP', 'X-XAL', '-0331', 0.506, 'D', {
		source: 'ana-tyre-2021',
		citation: TYRE_TAKEN.citation,
		url: TYRE_TAKEN.url,
		ref: TYRE_TAKEN_REF,
		informational: true,
		note: 'Alexander took Tyre in 332 BCE, and “the Tyrian mint was repurposed to strike gold and silver coins of his design on the Attic weight standard”. By silver, 4.31 g against about 8.5 g, 0.51 of a shekel to his drachma (derived). Each converts by its own silver, not through this link.'
	}),
	link('X-XSI', 'X-XAL', '-0331', 0.169, 'D', {
		source: 'le-rider-2007',
		citation: SIDON_TAKEN.citation,
		url: SIDON_TAKEN.url,
		ref: SIDON_TAKEN_REF,
		informational: true,
		note: '“The Sidon Mint Began Striking Alexander Tetradrachms in 333/332”. By silver, 4.31 g against about 25.4 g, 0.17 of a double shekel to his drachma (derived). Each converts by its own silver, not through this link.'
	}),
	link('X-XBY', 'X-XAL', '-0331', 0.33, 'D', {
		source: 'head-1911-phoenicia',
		citation: PHOENICIA_TAKEN.citation,
		url: PHOENICIA_TAKEN.url,
		ref: PHOENICIA_TAKEN_REF,
		informational: true,
		note: 'Alexander came to Phoenicia in 333/332 BCE. “On the Macedonian conquest all the old coinages, both Persian and Phoenician, were abolished, except at Tyre”. By silver, 4.31 g against about 13.0 g, 0.33 of a shekel to his drachma (derived). Each converts by its own silver, not through this link.'
	}),
	link('X-XAW', 'X-XAL', '-0331', 0.433, 'D', {
		source: 'head-1911-phoenicia',
		citation: PHOENICIA_TAKEN.citation,
		url: PHOENICIA_TAKEN.url,
		ref: PHOENICIA_TAKEN_REF,
		informational: true,
		note: '“On the Macedonian conquest Aradus abandoned its ancient standard of weight for the Attic, and struck gold staters and silver tetradrachms with Alexandrine types”. By silver, 4.31 g against about 10.0 g, 0.43 of a shekel to his drachma (derived). Each converts by its own silver, not through this link.'
	}),
	link('X-XPS', 'X-XAR', '-0329', 1.18, 'D', {
		...WIKI('Daric', '2026-12-15'),
		informational: true,
		note: 'Alexander’s coinage, on the Attic standard, took over from the Persian. By silver a siglos of about 5.1 g was 1.18 Attic drachmas of 4.31 g (derived). Each converts by its own silver, not through this link.'
	}),
	link('X-XAR', 'X-XSE', '-0311', 1, 'C', {
		...WIKI('Tetradrachm', '2026-12-15'),
		informational: true,
		alongside: true,
		note: 'The Seleucid drachm kept the Attic standard of Alexander’s coinage. Each converts by its own silver, not through this link.'
	}),
	link('X-XPA', 'X-XSN', '0224', 1.4275, 'D', {
		...WIKI('Sasanian coinage', '2026-12-15'),
		informational: true,
		note: 'The Sasanian drachm went on from the Parthian, of better silver. By silver in 224, 3.3 g against about 2.3 g, 1.4 Parthian drachms to the Sasanian (derived). Each converts by its own silver, not through this link.'
	}),
	// More predecessors (2026-12-15), each from its article; quotes checked (ANCIENT_LINK_QUOTES).
	link('INR', 'X-MMR', '1937', 1, 'B', {
		...WIKI('Burmese rupee', '2026-12-15'),
		informational: true,
		note: 'Burma used the Indian rupee from 1852 and had its own notes, at par, from 1937.'
	}),
	link('JPY', 'X-TWY', '1895', 1, 'B', WIKI('Taiwanese yen', '2026-12-15')),
	link('JPY', 'X-KRY', '1910', 1, 'B', {
		...WIKI('Korean yen', '2026-12-15'),
		informational: true,
		note: 'Korea’s yen was the Japanese yen’s equal, under Japanese rule. It took the place of the Korean won. Each converts by its own value, not through this link.'
	}),
	link('GBP', 'X-XWD', '1951-08-01', 1 / 4.8, 'A', {
		...OFFICIALS(
			'GBP → X-XWD',
			book('bccb-1961', 4, [
				'The legislation insofar as it relates to currency notes was brought into effect on 1st August, 1951',
				'at the rate of 100 cents for each dollar of the value equivalent to four shillings and two pence of sterling in London'
			])
		),
		note: '4s 2d is 50 pence of the pound’s 240 (derived). The Board’s first notes came out on 15 August 1951. The dollar of 4s 2d was older: Trinidad, British Guiana and Barbados had their own.'
	}),
	link('X-PTR', 'MOP', '1901', 450, 'B', {
		...WIKI('Macanese pataca', '2026-12-15'),
		informational: true,
		note: 'The pataca was introduced as a unit of account in 1894; the catalogue starts it in 1901. Each converts by its own value, not through this link.'
	}),
	link('MXP', 'X-ICP', '1885', 1, 'C', {
		...WIKI('Cambodian riel', '2026-12-15'),
		informational: true,
		note: 'The Mexican peso was the Spanish-American silver dollar of the time. Each converts by its own value, not through this link.'
	}),
	link('X-OTK', 'X-EGQ', '1834', 1, 'C', {
		...WIKI('Egyptian pound', '2026-12-15'),
		informational: true,
		note: 'Egypt’s own piastre went on from the Ottoman one in 1834. Each converts by its own value, not through this link.'
	}),
	link('INR', 'SCR', '1914', 1, 'B', {
		...WIKI('Seychellois rupee', '2026-12-15'),
		informational: true,
		note: 'The Seychelles’ own notes date from the Paper Currency Ordinance of 1914: “In 1914, the government produced emergency issues of notes for 50c, R1, R5 and R10.” Before then the islands used Indian and Mauritian rupees. Each converts by its own value, not through this link.'
	}),
	// R-129
	link('X-XSD', 'X-NSC', '1750', 4, 'C', {
		...WIKI('Nova Scotian pound', '2026-12-19'),
		informational: true,
		alongside: true,
		note: 'The pound was a unit of account; the coins were mostly Spanish dollars, rated at five shillings: four dollars to the pound. Each converts by its own value, not through this link.'
	}),
	link('X-XLT', 'X-CAL', '1662', 0.75, 'B', {
		...WIKI('New France livre', '2026-12-19'),
		informational: true,
		note: 'French coins were rated a third higher in Canada: “hereafter the silver écu shall be rated at four francs” (20 March 1662; Shortt 1925, p. 5), where France had it at three. The declaration of 5 July 1717 abolished the difference. Each converts by its own value, not through this link.'
	}),
	link('X-CAL', 'X-CAP', '1840', 24, 'B', {
		...OFFICIALS(
			'X-CAL → X-CAP',
			mccullough1983(
				86,
				'Six livres, money of account, was equal to one dollar in both Halifax currency and Quebec currency; hence 24 livres was equal to £1 Halifax currency'
			)
		),
		informational: true,
		note: 'The livre had no day on which it ended. The ordinance of 14 September 1764 set it at a shilling of Quebec’s currency, six to the dollar, and some accounts were still kept in livres “into the 1840s” beside the Canadian pound. Each converts by its own value, not through this link.'
	}),
	link('X-XSD', 'X-PEP', '1822', 1, 'C', {
		...WIKI('Peruvian real', '2026-12-20'),
		informational: true,
		note: 'Peru’s own coins replaced the Spanish ones at the same weight and fineness from 1822: the peso of 8 reales was the Spanish dollar.'
	}),
	link('X-XSD', 'X-XCA', '1824', 1, 'C', {
		...WIKI('Central American Republic real', '2026-12-20'),
		informational: true,
		note: '“The Central American Republic’s real replaced the Spanish colonial real at par”: the peso of 8 reales was the Spanish dollar.'
	}),
	link('X-DOS', 'USD', '1905-06-19', 5, 'B', {
		...OFFICIALS(
			'X-DOS → USD',
			schoenrich1918(
				384,
				'five pesos for one dollar gold and this is the rate legalized by the law of June 19, 1905'
			)
		),
		note: 'The law of 19 June 1905 made the US gold dollar the standard of the Dominican Republic, at 5 pesos. The old silver stayed as small change, worth 20 US cents to the peso.'
	}),
	link('X-HTA', 'X-DOR', '1844', 1, 'C', {
		...WIKI('Dominican peso', '2026-12-20'),
		informational: true,
		note: 'The first Dominican peso “replaced the Haitian gourde at par” when the country left Haiti in 1844. The gourde went on in Haiti, and the two papers then fell separately.'
	}),
	link('X-CWP', 'X-CWG', '1827-01-01', 0.75, 'C', {
		...OFFICIALS(
			'X-CWP → X-CWG',
			simons1868(125, [
				'Met den 1 sten Januari 1827 werd daarop het Nederl. muntstelsel',
				'De vijfde deelen van den ronden Spaanschen daalder = f 0.50.'
			])
		),
		informational: true,
		note: 'The decree of 1826 took the fifth of a Spanish dollar, which had passed for 3 reaal, at half a guilder: 6 reaal to the guilder, so 1⅓ guilders to the peso (derived). By the Curaçao stuiver, at 2½ cents, it would be 1.20. Wikipedia’s 3⅓ reaal to the guilder counts the Curaçao stuiver as a Dutch one. The Dutch guilder is much older, so each converts by its own value, not through this link.'
	}),
	link('X-SRC', 'NLG', '1827-01-01', 3.1, 'B', {
		...OFFICIALS(
			'X-SRC → NLG',
			wolbers1861(626, 'drie honderd tien Surinaamsch tot honderd gulden Nederlandsch Courant-geld')
		),
		informational: true,
		note: 'The Dutch guilder became the colony’s money on 1 January 1827, at 310 guilders of card money to 100. The Dutch guilder is much older, so each converts by its own value, not through this link.'
	}),
	link('X-TXD', 'USD', '1846-05-13', 1, 'B', {
		...OFFICIALS(
			'X-TXD → USD',
			gouge1852(
				286,
				'All coins made current by the laws of the United States, and the exchequer bills of the Republic of Texas, declared to be receivable in payment of all taxes and revenues.'
			)
		),
		informational: true,
		note: 'Texas joined the United States at the end of 1845. On 13 May 1846 the new state took the Republic’s exchequer bills for taxes beside US coin, a dollar for a dollar. The older treasury notes were settled for less from 1848: the first printed ones at par, the engraved ones at 50 cents in the dollar and the “red backs” at 25 (Gouge, pp. 191–192). The US dollar is older, so each converts by its own value, not through this link.'
	}),
	link('X-UZQ', 'X-RUE', '1876', 5, 'C', {
		...WIKI('Kokand tenga', '2026-12-19'),
		informational: true,
		note: 'Russia annexed Kokand in 1876, and “The Russian ruble replaced the Pul, Tenga and Tilla”. Its Ministry of Finance had fixed the tenga at 20 kopeks in 1869. Each converts by its own value, not through this link.'
	}),
	link('X-INO', 'INR', '1959', 7 / 6, 'B', {
		...WIKI('Hyderabadi rupee', '2026-12-19'),
		informational: true,
		note: '“7 Hyderabadi rupees = 6 Indian rupees” from 1950. No more were issued from 1951, and they stopped being valid after 30 June 1959. The Indian rupee is much older, so each converts by its own value, not through this link.'
	}),
	link('INR', 'X-KER', '1906', 1, 'C', {
		...WIKI('East African rupee', '2026-12-19'),
		informational: true,
		note: '“The rupee replaced the Indian rupee, which had previously circulated.” Each converts by its own value, not through this link.'
	}),
	link('X-ATT', 'X-ETM', '1894', 1, 'C', {
		...WIKI('Ethiopian birr', '2026-12-19'),
		informational: true,
		alongside: true,
		note: 'The thaler was known in Ethiopia as the birr. Menelik’s coin had “nominally the same value” (Statesman’s Year-Book 1913, p. 593), and the thaler went on beside it. Each converts by its own value, not through this link.'
	}),
	link('X-ETM', 'ITL', '1936', 1 / 3, 'C', {
		...WIKI('Italian East African lira', '2026-12-19'),
		informational: true,
		note: 'Italy “decided upon a rate of 3 lire = 1 thaler”, raised to 4.5 in 1938 and 5 in 1939; few people gave up their silver. Each converts by its own value, not through this link.'
	}),
	link('GBP', 'BMD', '1970-02-06', 100 / 240, 'A', {
		...OFFICIALS(
			'GBP → BMD',
			book(
				'imf-ar-1970',
				135,
				'for the Bermuda dollar, which replaced the Bermuda pound, at BER$1 = US$1, effective February 6, 1970; neither change involved any appreciation or depreciation of the respective currencies'
			),
			book('imf-ar-1968', 96, ['Bermuda Pound', '(parity with 0.357143 0.416667'])
		),
		note: 'The Bermuda pound was at par with sterling, £0.416667 to the US dollar, and the new dollar was one US dollar: $2.40 to the pound (derived)'
	}),
	link('GBP', 'IEP', '1928', 1, 'B', {
		...WIKI('Irish pound', '2026-12-15'),
		informational: true,
		note: 'The Free State used sterling from 1922 and issued its own pound from 1928, pegged 1:1 with sterling. Each converts by its own value, not through this link.'
	}),
	link('INR', 'IQD', '1932-04-01', 40 / 3, 'B', {
		...OFFICIALS('INR → IQD', doc('iq-cbi-history', 'دينار = 13.33 روبية')),
		seeAlso: [WIKI('Iraqi dinar', '2026-12-15').ref],
		informational: true,
		note: 'The central bank gives 13.33 rupees to the dinar; at par with sterling and £1 = 13⅓ rupees, 13⅓ (derived). Wikipedia, which gives the day, has 11. Each converts by its own value, not through this link.'
	}),
	// Display only (R-024, 2026-12-16): the Maria Theresa thaler, the two riels and the commodity monies.
	link('X-ATT', 'X-AHG', '1754', 0.5, 'B', {
		...WIKI('Austro-Hungarian gulden', '2026-12-16'),
		informational: true,
		alongside: true,
		note: 'The thaler is a Conventionsthaler, and from the convention of 1754 “The Gulden was defined as half of a Conventionsthaler”: 2 gulden to the thaler. The thaler is older (1741) and outlived the gulden as a trade coin; it “lost its status as a currency in Austria” on 31 October 1858.'
	}),
	link('X-ATT', 'ETB', '1945-07-23', 24 / 22.5, 'D', {
		...WIKI('Ethiopian birr', '2026-12-16'),
		informational: true,
		note: 'The thaler was Ethiopia’s money, “known locally as the birr”. Under British occupation thalers “were allowed to circulate with a value of 1 shilling and 10+1⁄2 pence”, and the birr of 1945 was 2 shillings: about 1.07 thalers to the birr (derived). The thaler went on in rural use.'
	}),
	link('X-ATT', 'SAR', '1928', (24.055 * 0.83) / 23.39, 'D', {
		...WIKI('Maria Theresa thaler', '2026-12-16'),
		informational: true,
		note: 'The thaler “was therefore the predecessor to, among others, the Saudi riyal and the Ethiopian birr”. The riyal had no fixed rate to it; by silver (the riyal of 1928 weighed 24.055 g, .830 fine, says the Statesman’s Year-Book 1930: 19.97 g, against the thaler’s 23.39 g) about 0.85 thaler to the riyal (derived). The lighter riyal of 1935 was about 0.46.'
	}),
	link('X-ATT', 'X-OMS', '1970-05-07', 3.7101, 'D', {
		...WIKI('Omani rial', '2026-12-16'),
		informational: true,
		note: 'Before 1940 thalers in Oman “were valued at 230 paisa, with 64 paisa = 1 rupee”; the Saidi rial of 1970 was 13⅓ Gulf rupees. At those rates about 3.71 thalers to the rial (derived), though the thaler’s own value had long changed.'
	}),
	link('X-KHL', 'KHR', '1980-03-20', 1, 'D', {
		...WIKI('Cambodian riel', '2026-12-16'),
		informational: true,
		note: '“Between 1975 and 1980, the country had no monetary system due to the Khmer Rouge regime’s radical policies to abolish currency.” The second riel was issued from 20 March 1980; nothing was exchanged between the two, and the ratio is nominal.'
	}),
	link('X-NGC', 'GBP', '1901', 80000, 'D', {
		...WIKI('Ghanaian cedi', '2026-12-16'),
		informational: true,
		note: 'On the Gold Coast “cowries were used alongside coins and gold as currency until 1901”, giving way to sterling coin. At Lagos’s last price, 6 pence for a head of 2,000 cowries in 1895 (Hogendorn and Johnson, as for its values), 80,000 cowries to the pound (derived).'
	}),
	link('X-USW', 'X-NJC', '1681', 6 * 240, 'D', {
		...WIKI('Wampum', '2026-12-16'),
		informational: true,
		alongside: true,
		note: 'New Jersey’s proclamation set “the rate at six white or three black to one penny”, which also applied in Delaware: 1,440 white beads to the New Jersey pound (derived). Wampum was legal tender in New England to 1661 and in New York to 1673.'
	}),
	link('X-MXC', 'MXP', '1822', 1152, 'D', {
		...OFFICIAL(
			'X-MXC → MXP',
			book('seeger-1978', 172, 'Cacao continued to use as money to the end of the colonial period'),
			172
		),
		informational: true,
		note: 'Cacao “continued to use as money to the end of the colonial period” (Seeger), even into the first years of the nineteenth century. At Humboldt’s 144 beans to the real (1803–04), 1,152 beans to the peso of 8 reales (derived).'
	}),
	link('X-CNB', 'X-CNW', '1660', 46, 'D', {
		...OFFICIAL(
			'X-CNB → X-CNW',
			book('peng-1994', 556, [
				'he prohibited use of the bazi cowry by the people',
				'Thereafter, haiba sea-cowry reverted to'
			]),
			556
		),
		informational: true,
		note: 'Sun Kewang, in Yunnan from 1647, “prohibited use of the bazi cowry by the people”; after Wu Sangui’s request to mint coins in 1660 the cowry “reverted to serving as an article of adornment” (Peng). At Peng’s late-Ming 0.0025 ounce of silver a string of 80 and about 700 cash to the ounce (the app’s figure for 1644), about 46 cowries to the cash (derived).'
	}),
	link('BEF', 'X-LUR', '1854', 1, 'B', {
		...WIKI('Luxembourg franc', '2026-12-16'),
		informational: true,
		note: '“In 1854, Luxembourg began issuing its own franc, at par with the Belgian franc.” Each converts by its own value, not through this link.'
	}),
	link('X-SUB', 'MNT', '1925-12-09', 1, 'C', {
		...WIKI('Mongolian tögrög', '2026-12-16'),
		informational: true,
		note: 'The tögrög was introduced “at a value equal to one Soviet ruble”. It replaced the Mongolian dollar and other currencies, and was Mongolia’s only legal currency from 1 April 1928. Each converts by its own value, not through this link.'
	}),
	link('BEF', 'X-BCF', '1887', 1, 'C', {
		...WIKI('Congolese franc', '2026-12-16'),
		informational: true,
		note: 'The Congo’s francs and centimes were introduced in 1887 on the Belgian model; “Although the Congolese franc had appreciated during the conflict, it was restored to parity with the Belgian franc in 1919.” At par is inferred from that. Each converts by its own value, not through this link.'
	}),
	link('XOF', 'X-GNR', '1960-03-01', 1, 'A', {
		...OFFICIALS(
			'XOF → X-GNR',
			book(
				'gn-bcrg-revue-2022',
				5,
				'avec effet et à compter du 1er mars 1960, toutes les créances et tous les engagements'
			)
		),
		note: 'The Guinean franc replaced the CFA franc one for one'
	}),
	link('X-LTA', 'X-LTS', '1922-10-02', 175, 'A', {
		// Read in a browser on 2026-12-24, as the talonas's page above.
		...OFFICIALS(
			'X-LTA → X-LTS',
			read(
				'Money Museum of the Bank of Lithuania. Lithuania’s national currency in the interwar period',
				'https://www.pinigumuziejus.lt/en/lithuanias-national-currency-in-the-interwar-period',
				'the official date of the adoption of the national currency is considered to be 2 October 1922 when the exchange of Ostmarks into litas officially began (at the fixed rate of 1 litas to 175 auksinas)'
			),
			doc('ltwiki-litas', 'Ostmarkių keitimo kursas spalio pradžioje buvo 1 litas = 175 ostmarkės')
		),
		note: 'The litas replaced the auksinas (the ostmark) from 2 October 1922 at 175 to the litas; by the end of December the rate was 850.'
	}),
	link('X-FRR', 'DJF', '1909', 1, 'C', {
		...OFFICIAL(
			'X-FRR → DJF',
			doc('liganda-dj', 'The Djiboutian Franc was on par with the French Franc')
		),
		informational: true,
		note: 'The Bank of Indochina issued Djibouti’s own notes from 1909, at par with the French franc. They parted at the end of 1945, when French Somaliland’s franc was put at 1.70 French francs with the CFA franc. Each converts by its own value, not through this link.'
	}),
	// Art. 6: Colombian silver of 835 fine "se cambiarán por las nuevas monedas nacionales á razón de
	// $212.50 por cada cien (100) Balboas" (read from the scan; not machine-checked).
	link('COP', 'PAB', '1904-07-05', 2.125, 'A', {
		source: 'pa-ley-84-1904',
		citation: 'Ley 84 de 1904 (Panama), art. 6',
		url: PA_LEY_84,
		ref: {
			type: 'legislation',
			title: 'Ley 84 de 1904, sobre moneda',
			date: '1904-06-28',
			legal: 'Ley 84 de 28 de junio de 1904, art. 6, Gaceta Oficial no. 33 (5 July 1904) (Panama)',
			url: PA_LEY_84
		},
		informational: true,
		note: 'Colombian silver of 835 fine was exchanged for the new coins at $212.50 to 100 balboas, 2.125 pesos to the balboa (the law, art. 6). Each converts by its own value, not through this link.'
	}),
	link('INR', 'PKR', '1948', 1, 'B', {
		...WIKI('Pakistani rupee', '2026-12-15'),
		informational: true,
		note: 'Pakistan used Indian notes until 1948; its rupee was at parity with the Indian until 1949. Each converts by its own value, not through this link.'
	}),
	link('NLG', 'BEF', '1832', 4.5 / 9.613, 'C', {
		...WIKI('Belgian franc', '2026-12-15'),
		informational: true,
		note: 'Belgium abolished the guilder for a franc equal to the French franc: 4.5 g of silver against the guilder’s 9.613 g, about 0.468 guilders to the franc (derived). Each converts by its own value, not through this link.'
	}),
	link('DKK', 'ISJ', '1918', 1, 'C', {
		...WIKI('Icelandic króna', '2026-12-15'),
		informational: true,
		note: 'Iceland used the Danish krone from 1874; its króna separated from it in 1918. At par at the separation (inferred: the same unit until then). Each converts by its own value, not through this link.'
	}),
	// Older currencies (older-currencies.ts), checked against the articles on 2026-12-04.
	...OLDER.flatMap((o) =>
		(o.successors ?? []).map((x) => ({
			...link(o.id, x.to, x.date, x.ratio, x.tier ?? 'B', {
				...(x.official
					? x.official.dayOnly
						? {
								...WIKI(x.article, '2026-12-04'),
								seeAlso: ALSO(`${o.id} → ${x.to}`, ...x.official.cites)
							}
						: OFFICIALS(`${o.id} → ${x.to}`, ...x.official.cites)
					: WIKI(x.article, '2026-12-04')),
				...(x.official?.ratioPartly ? { seeAlso: [WIKI(x.article, '2026-12-04').ref] } : {}),
				...(x.note ? { note: x.note } : {})
			}),
			...(x.primarySuccessor ? { primarySuccessor: true } : {}),
			...(x.leftEarly ? { leftEarly: true } : {}),
			...(x.primary ? { primary: true } : {})
		}))
	),
	// R-139: display only.
	link('X-CNW', 'X-CNH', '1160', 1000, 'D', {
		...OFFICIALS(
			'X-CNW → X-CNH',
			book('von-glahn-1996', 53, 'Officially valued at the short-string rate of 770 cash'),
			book('von-glahn-1996', 51, 'The new paper monies created in 1160, known as huizi')
		),
		informational: true,
		note: 'The notes of 1160 were counted in guan, strings of a thousand cash as prices were written, at the short count of 770 coins. They were not paid out in coin after the first years, so the ratio is nominal. Each converts by its own value, not through this link.'
	}),
	link('X-CNH', 'X-CNZ', '1276', 50, 'D', {
		...OFFICIALS(
			'X-CNH → X-CNZ',
			book('peng-1994', 425, [
				'When the Mongols occupied the south in 1276, they used their zhongtong era notes to redeem the old vouchers.',
				'The exchange price then was 1 string of zhongtong notes for 50 strings of the old vouchers.'
			])
		),
		informational: true,
		note: 'The Mongols redeemed the last Song paper money at fifty to a guan of Zhongtong notes. Peng takes the old notes to be Jia Sidao’s guanzi of 1264, each worth three huizi of the 18th term, so 150 huizi to the guan (derived). Each converts by its own value, not through this link.'
	}),
	link('X-CNZ', 'X-CNP', '1375', 30, 'D', {
		...WIKI('Great Ming Treasure Note', '2026-12-20'),
		informational: true,
		regional: true,
		note: 'The Ming issued its own notes from 1375; the Yuan’s were not exchanged for them. A regional successor shown for the lineage, not a changeover: no source gives a rate between the two. The ratio compares the silver a guan of Yuan notes was worth at its last point (1346, 1.243 g) with a string of Ming notes at issue (37.3 g) (derived), thirty to one.'
	}),
	link('X-CNP', 'X-CNW', '1505', 1.0717, 'D', {
		...OFFICIALS(
			'X-CNP → X-CNW',
			book('peng-1994', 577, [
				'Therefore a 1-string Certificate was equal to 1 copper cash.',
				'after the hongzhi period [1488-1506], Treasure Certificates no longer had any significance in the monetary economy'
			])
		),
		informational: true,
		regional: true,
		note: 'After the Hongzhi reign the notes no longer counted in trade; silver and copper cash took their place, and cash is the catalogue’s next currency for China. A regional successor shown for the lineage, not a changeover. The ratio is the two currencies’ values in the app’s data for 1505, about one string to the cash (derived); Peng has a string worth one cash in 1488.'
	}),
	// R-139; converts since R-192.
	link('X-DEB', 'X-DEG', '1872-07-01', (3 + 1 / 93) / 10, 'A', {
		...OFFICIALS(
			'X-DEB → X-DEG',
			doc('de-reichsgoldmuenzen-1871', '3 1/93 Thaler Gold bremer Rechnung')
		),
		note: 'The Coinage Act of 4 December 1871 rated the ten-mark piece at 3 1/93 thalers gold, 0.301 thaler to the mark (derived); Wikipedia gives the same as “1 Thaler = 3+9⁄28 mark”. Bremen’s thaler stopped being legal tender on 1 July 1872. Until then each keeps its own value; money carried on into later years passes at this rate (R-192).'
	}),
	link('X-CHG', 'X-CHR', '1839-01-01', 2.1, 'B', {
		...OFFICIALS(
			'X-CHG → X-CHR',
			doc('liganda-chge', [
				'Law on the adoption of a decimal currency in the French silver standard; effective 01.01.1839',
				'10 : 21'
			])
		),
		informational: true,
		note: 'Geneva went over to a franc equal to the French one, of 4.5 g of silver, on 1 January 1839: 10 francs for 21 florins. Each converts by its own value, not through this link.'
	}),
	link('X-CHR', 'CHF', '1851-09', 1, 'B', {
		...OFFICIALS(
			'X-CHR → CHF',
			doc(
				'liganda-chge-history',
				'The Genevan Franc was replaced by the (identical) Swiss Franc in September 1851'
			)
		),
		informational: true,
		note: 'The new Swiss franc was the same 4.5 g of silver, so one for one. Geneva never took the Swiss franc of 1804, which held more. Each converts by its own value, not through this link.'
	}),
	// R-155: the military lira, exchanged at its fixed rate.
	link('X-LYM', 'X-LYP', '1952-03-24', 480, 'A', {
		...OFFICIALS(
			'X-LYM → X-LYP',
			doc('ly-law-4-1951', 'ويكون سعر المبادلة جنيها واحدا لكل 480 ليرة عسكرية'),
			doc('ly-circular-15-1952', 'يجب أن يبتدئ الاستبدال من يوم 24 مارس 1952')
		),
		primary: true,
		note: 'Libya’s Law no. 4 of 1951 exchanged 480 military lire for the pound, their fixed rate to sterling since 1943'
	}),
	link('ITL', 'X-LYM', '1943-09-16', 1, 'B', {
		...OFFICIALS(
			'ITL → X-LYM',
			read(
				'Rennell of Rodd, Lord (1948). British Military Administration of Occupied Territories in Africa during the Years 1941–1947. London: HMSO, p. 375',
				'https://archive.org/details/brit-mil-admin-africa',
				'at 480 lire = £1, or = 480 lire M.A.L.'
			)
		),
		informational: true,
		note: 'Proclamation no. 46 brought in the Military Authority’s lire on 16 September 1943. Italian lire were taken in for them at par until 30 November, as were the British Military Authority’s sterling notes at 480 to the pound. In Italy the Allies’ rate was 400. Each converts by its own value, not through this link.'
	}),
	// R-024: display only, but for the Yugoslav krone.
	link('X-BCF', 'X-CDK', '1960-08-15', 1, 'C', {
		...OFFICIALS('X-BCF → X-CDK', doc('liganda-cdkg', '15.08.1960 Start of currency exchange')),
		informational: true,
		note: 'Katanga put its own notes in place of the Congo’s at par from 15 August 1960; the Congo’s stopped being legal tender there on 26 January 1961. Each converts by its own value, not through this link.'
	}),
	link('X-CDK', 'X-BCF', '1963-01-09', 1, 'B', {
		...OFFICIALS(
			'X-CDK → X-BCF',
			doc('liganda-cdkg', '1 Katangese Franc = 1 Congolese Franc (1960)')
		),
		informational: true,
		note: 'The Congo’s ordinance of 9 January 1963 took Katanga’s francs as its own, one for one, though Katanga’s official rate had been 50 to the dollar and the Congo’s 64. Each converts by its own value, not through this link.'
	}),
	// R-165. Display only: the Somali shilling went on elsewhere, and each has rates of its own.
	link('SOS', 'X-SOH', '1994-10-18', 100, 'B', {
		...OFFICIALS('SOS → X-SOH', SOMALILAND_INTRODUCED),
		informational: true,
		note: 'Somali shillings were exchanged in Somaliland at 100 for one. Another account has the notes put into circulation in November 1994. Somali shillings stopped being legal tender there after 31 January 1995. Each converts by its own value, not through this link.'
	}),
	// R-162. The first is display only.
	link('RUR', 'X-MDK', '1994-08-22', 100, 'A', {
		...OFFICIALS('RUR → X-MDK', PRB_CHRONOLOGY_1994),
		informational: true,
		note: 'Soviet notes bearing a stamp, used in Transnistria from July 1993, were exchanged at 100 for one from 22 August 1994. Each converts by its own value, not through this link.'
	}),
	link('X-MDK', 'X-MDR', '2001-01-01', 1_000_000, 'A', {
		...OFFICIALS('X-MDK → X-MDR', PRB_CHRONOLOGY_2001),
		note: 'New notes and coins were put out from October 2000'
	}),
	link('X-INB', 'INR', '1949-04-26', 3, 'B', {
		...OFFICIALS(
			'X-INB → INR',
			read(
				'Gujarat State Gazetteers: Kutch District (1971). Ahmedabad: Government of Gujarat, p. 288',
				'https://archive.org/details/dli.ministry.13697',
				'the exchange rate fixed by the Government was three koris for a rupee.'
			)
		),
		informational: true,
		note: 'India withdrew the kori from 26 April 1949, at three to the rupee. Each converts by its own value, not through this link.'
	}),
	link('X-INL', 'INR', '1949', 28.5 / 28, 'C', {
		...WIKI('Travancore rupee', '2026-12-24'),
		informational: true,
		note: 'The Travancore rupee stayed in use until 1949 and “was replaced by the Indian rupee” after the state joined India. The ratio is the state’s own fixed rate, last seen in its report for 1943–44; no rate for the exchange was read. Each converts by its own value, not through this link.'
	}),
	link('X-INS', 'INR', '1901-02-13', 1.3, 'B', {
		...OFFICIALS(
			'X-INS → INR',
			read(
				'Desai, G. H. and Clarke, A. B. (1923). Gazetteer of the Baroda State, vol. I. Bombay: Times Press, p. 360',
				'https://archive.org/details/in.ernet.dli.2015.94277',
				'at the rate of 100 British rupees for every 130 Babashahi rupees'
			)
		),
		informational: true,
		note: 'Baroda called its rupees in from 13 August 1900, at 130 for 100 British, and they stopped being legal tender on 13 February 1901. Each converts by its own value, not through this link.'
	}),
	link('X-INJ', 'INR', '1898-03-31', 100 / 59, 'C', {
		...OFFICIALS(
			'X-INJ → INR',
			read(
				'Khajuria, A., “Demonetisation of Jammu & Kashmir Currency: 1898”, Daily Excelsior, 1 December 2024',
				'https://www.dailyexcelsior.com/demonetisation-of-jammu-kashmir-currency-1898/',
				'100 chilkis = 59 British rupees'
			)
		),
		informational: true,
		note: 'Kashmir called its rupees in at 59 British rupees for 100, and they stopped being legal tender on 31 March 1898. Each converts by its own value, not through this link.'
	}),
	link('ITL', 'X-YUL', '1945-10', 1, 'C', {
		...OFFICIALS(
			'ITL → X-YUL',
			read(
				'“Trieste”, The World Today, vol. 8, no. 10 (October 1952). London: Royal Institute of International Affairs, p. 432',
				'https://archive.org/details/sim_world-today_1952-10_8_10',
				'originally of similar value to the Italian lira'
			)
		),
		informational: true,
		note: 'Yugoslavia’s army brought in its own lira in the zone it held, at about the value of Italy’s; a year later it was worth two. In July 1949 the dinar replaced it, at a rate not read here. Each converts by its own value, not through this link.'
	}),
	link('X-ITA', 'ITL', '1860', 1, 'C', {
		...WIKI('Parman lira', '2026-12-24'),
		informational: true,
		note: '“Since 1860, Parma has used the equivalent Italian lira”; both were equal to the French franc. The Italian lira here starts in 1862. Each converts by its own value, not through this link.'
	}),
	link('X-ITC', 'X-ITS', '1860', 1, 'C', {
		...OFFICIALS(
			'X-ITC → X-ITS',
			read(
				'Noback, C. and Noback, F. (1858). Münz-, Maass- und Gewichtsbuch. Leipzig: Brockhaus, p. 489, “Modena”',
				'https://archive.org/details/10291470bsb',
				'Das Werthverhältniss dieser Lira ist also das des französischen Franken'
			)
		),
		informational: true,
		note: 'Modena joined the Kingdom of Sardinia in 1860. Both liras were equal to the French franc, so the rate is par (derived); no decree was read. Each converts by its own value, not through this link.'
	}),
	link('X-AHK', 'X-YUK', '1919', 1, 'B', {
		...WIKI('Yugoslav krone', '2026-12-24'),
		informational: true,
		note: 'The same notes, stamped in the new kingdom from January 1919. A fifth of what was handed in for the second marking was kept as a forced loan. Each converts by its own value, not through this link.'
	}),
	link('X-YUK', 'X-YUA', '1923-01-01', 4, 'B', {
		...OFFICIALS(
			'X-YUK → X-YUA',
			book(
				'hnb-money-croatia',
				155,
				'the official exchange rate of the dinar against the krone as of 1 January 1920 was to be 1:4'
			)
		),
		note: 'The krone was four to the dinar from 1 January 1920 and stayed in use until January 1923'
	}),
	link('X-AHK', 'X-ITJ', '1919-04-18', 1, 'C', {
		...WIKI('Fiume krone', '2026-12-24'),
		informational: true,
		note: 'Fiume’s council stamped the Austro-Hungarian notes in the city from 18 April 1919. Each converts by its own value, not through this link.'
	}),
	link('X-ITJ', 'ITL', '1924-03-02', 2.5, 'A', {
		...OFFICIALS(
			'X-ITJ → ITL',
			read(
				'Italy, Regio decreto-legge 24 February 1924, no. 235, art. 2, Gazzetta Ufficiale no. 52, 1 March 1924, p. 1007',
				'https://www.gazzettaufficiale.it/eli/gu/1924/03/01/52/sg/pdf#rdl-235-1924',
				'sono convertite in lire in ragione di L. 0,40 per ogni corona'
			)
		),
		informational: true,
		note: 'Italian money became legal tender in Fiume on 2 March 1924, and the “Città di Fiume” krone was bought in at 0.40 lire until 30 April. Each converts by its own value, not through this link.'
	}),
	// R-140: display only.
	link('X-MAM', 'X-MAR', '1882', 10, 'C', {
		...OFFICIALS(
			'X-MAM → X-MAR',
			read(
				'Erckmann, J. (1885). Le Maroc moderne. Paris, p. 160',
				'https://archive.org/details/lemarocmoderne00erckuoft',
				'En 1882, le réal valait 10 mettquall'
			)
		),
		informational: true,
		note: 'The rial, a coin like the French five-franc piece, took over from the old coins in 1882. Ten mithqals to the rial is what a French officer gives for that year, by the price of silver in copper money. It wasn’t a fixed rate: the five-franc piece had been worth about 5¼ in 1879. Each converts by its own value, not through this link.'
	}),
	link('X-ZAT', 'X-GBP-ZA', '1873', 1, 'C', {
		...OFFICIALS(
			'X-ZAT → X-GBP-ZA',
			read(
				'Pelzer, A. N. (1966), “Die ingebruikstelling van papiergeld in die Suid-Afrikaanse Republiek”, part II, Historia, 11(1), 1966, p. 17',
				'https://upjournals.up.ac.za/index.php/historia/article/view/3276',
				'die goewermentsnote vir "goeie" geld ingewissel sou word'
			)
		),
		informational: true,
		note: 'A law of 1873 had the notes exchanged for good money, out of a loan of £60,000 from a Cape bank. The rate is the notes’ face, as the law made them; the market had taken them at a quarter of it in 1871. Each converts by its own value, not through this link.'
	}),
	link('X-CHZ', 'CHF', '1851', 3 / 7, 'A', {
		...OFFICIALS(
			'X-CHZ → CHF',
			read(
				'Canton of Zurich, decree of 28 January 1851 on the five-franc piece, Offizielle Sammlung vol. 8, pp. 232–233 (Staatsarchiv Zürich)',
				'https://suche.staatsarchiv.djiktzh.ch/Dateien/107/D538802.pdf',
				'im Verhältniß von einem Gulden zu 2 1/3 Franken neuer Schweizerwährung'
			)
		),
		informational: true,
		note: 'Zurich’s decree of 28 January 1851 rated the gulden at 2⅓ new Swiss francs, three gulden to seven francs: 0.429 gulden to the franc (derived). Each converts by its own value, not through this link.'
	}),
	// R-139: display only.
	link('X-MMS', 'X-MMR', '1886', 1, 'C', {
		...WIKI('Myanmar kyat', '2026-12-20'),
		informational: true,
		note: 'Mindon’s silver kyat “was equivalent to the Indian rupee, which replaced the kyat after Burma was conquered by the British” in 1885. Each converts by its own value, not through this link.'
	}),
	// R-139: display only.
	link('X-SEM', 'X-SED', '1534', 4, 'C', {
		...OFFICIALS(
			'X-SEM → X-SED',
			book(
				'edvinsson-2010',
				142,
				'The minted daler or riksdaler must be distinguished from the daler as the unit of account, which was set equal to 4 marks from the 1570s onwards.'
			),
			book('edvinsson-2010', 142, 'In the 1530s, one silver daler was worth between 3 and 4 marks')
		),
		informational: true,
		note: 'The daler of account was 4 marks. Edvinsson dates the fixed count to the 1570s; in the 1530s the silver daler went for 3 to 4 marks. The app counts the daler as 4 marks from 1534. Each converts by its own value, not through this link.'
	}),
	link('X-PTL', 'X-PTR', '1435', 35, 'C', {
		...OFFICIALS(
			'X-PTL → X-PTR',
			book(
				'henriques-2008',
				185,
				'From 1435 onwards, the real (or real branco) replaced the libra as the money of account.'
			),
			book('henriques-2008', 186, 'Branco or de dez reais 1415 35 0.796 0.254'),
			book(
				'coimbra-1958',
				245,
				'riais pretos também em cobre, com o valor computado em 3 1/2 libras.'
			)
		),
		informational: true,
		note: 'From 1435 the real branco replaced the libra as the money of account. It was struck at 35 libras, as ten reais of three and a half; the copper real preto, a tenth of it, was 3½ libras. Each converts by its own value, not through this link.'
	}),
	// R-139: display only.
	link('X-AMT', 'X-OTA', '1375', 1.335, 'D', {
		...WIKI('Armenian Kingdom of Cilicia', '2026-12-20'),
		informational: true,
		regional: true,
		note: 'The kingdom’s silver, “called dram and tagvorin”, ended with the fall of Sis to the Mamluks in 1375. Cilicia passed to the Mamluks and the Ramazanids, and to the Ottomans in the 16th century; the akçe is the catalogue’s next silver unit for the land. A regional successor shown for the lineage, not a changeover: no source gives a rate. The ratio is the two units’ silver in the app’s data for 1375 (derived; the takvorin’s figure is a rough bound).'
	}),
	link('X-XTA', 'X-OTA', '1461', 2.746, 'D', {
		...OFFICIALS(
			'X-XTA → X-OTA',
			book('grierson-doc5-1999', 38, [
				'they were reckoned between 30 and 40 to the hyperpyron',
				'they were reckoned 14 to the hyperpyron instead of 16'
			])
		),
		informational: true,
		regional: true,
		note: 'The Ottomans took Trebizond in 1461. In the 1430s its aspers went 30 to 40 to the hyperpyron, and the Ottoman akçe 14, so an akçe was worth 2 to 3 of them (derived). A regional successor shown for the lineage, not a changeover: no source gives a rate at the conquest. The ratio is the two units’ silver in the app’s data for 1461 (derived).'
	}),
	link('X-INT', 'X-BDT', '1338', 0.95, 'D', {
		...OFFICIALS(
			'X-INT → X-BDT',
			doc(
				'thomas-1866',
				'The standard of the Bengal coinage was necessarily, like the pieces themselves, a mere imitation of imperial mint quantities'
			)
		),
		informational: true,
		note: 'Bengal’s governors struck the Delhi Sultanate’s tanka until Fakhruddin Mubarak Shah made himself independent in 1338; the sultans kept its form, at 166 grains. No source gives a rate between the two. By silver, about 0.95 Delhi tanka to Bengal’s (derived).'
	}),
	link('X-BDT', 'X-INM', '1576', 1.0772, 'D', {
		...OFFICIALS(
			'X-BDT → X-INM',
			doc('wright-1907', [
				'Bengal was subdued by Munim',
				'and was absorbed into the Mughal Empire.'
			])
		),
		informational: true,
		regional: true,
		note: 'In 1576 Bengal was conquered by Akbar’s general and absorbed into the Mughal Empire. A regional successor shown for the lineage, not a changeover: no source gives a rate. The ratio is the two coins’ silver in the app’s data for 1576 (derived).'
	}),
	// R-199: successors for the currencies that had none.
	...GAP_LINKS.map(gapLink)
];

/**
 * Pre-ISO currencies needed for 1900+ coverage of major economies. Namespaced ids per the
 * spec (docs/spec.md §6.1). Validity years from the cited articles.
 */
export const PRE_ISO: Currency[] = [
	...OLDER_CURRENCIES,
	// Germany's mark before the Reichsmark: on gold until August 1914, then the Papiermark until
	// the 1923 hyperinflation (docs/spec.md §6.4). Linked below; 1923 itself awaits monthly data (M6).
	{
		id: 'X-DEG',
		name: 'German gold mark',
		aliases: ['Goldmark', 'Mark', 'German Empire', 'Germany'],
		minorUnits: 2,
		issuers: ['DE'],
		region: 'europe',
		validFrom: 1873,
		validTo: 1914,
		kind: 'national',
		economy: 'DE'
	},
	{
		id: 'X-DEP',
		name: 'German Papiermark',
		aliases: ['Papiermark', 'paper mark', 'Mark', 'Weimar Republic', 'Germany'],
		minorUnits: 2,
		issuers: ['DE'],
		region: 'europe',
		validFrom: 1914,
		validTo: 1923,
		kind: 'national',
		economy: 'DE'
	},
	// Before 1914 and between the wars: rates from Clio Infra (CLIO_POUND, clio-fx).
	{
		id: 'X-PTR',
		name: 'Portuguese real',
		aliases: ['réis', 'reis', 'milréis', 'mil-réis', 'Portugal'],
		minorUnits: 0,
		issuers: ['PT'],
		region: 'europe',
		validFrom: 1430,
		validTo: 1911,
		kind: 'national',
		economy: 'PT'
	},
	{
		id: 'X-AHG',
		name: 'Austro-Hungarian gulden',
		aliases: ['florin', 'forint', 'Gulden', 'Austrian Empire', 'Austria', 'Hungary', 'Bohemia'],
		minorUnits: 2,
		issuers: ['AT', 'HU'],
		region: 'europe',
		validFrom: 1754,
		validTo: 1892,
		kind: 'national',
		economy: 'AT'
	},
	{
		id: 'X-AHK',
		name: 'Austro-Hungarian krone',
		aliases: [
			'crown',
			'Krone',
			'korona',
			'koruna',
			'Austria-Hungary',
			'Austria',
			'Hungary',
			'Bohemia'
		],
		minorUnits: 2,
		issuers: ['AT', 'HU'],
		region: 'europe',
		validFrom: 1892,
		validTo: 1918,
		kind: 'national',
		economy: 'AT'
	},
	{
		id: 'X-ATK',
		name: 'Austrian krone',
		aliases: ['crown', 'Krone', 'Austria', 'German-Austria'],
		minorUnits: 2,
		issuers: ['AT'],
		region: 'europe',
		validFrom: 1919,
		validTo: 1925,
		kind: 'national',
		economy: 'AT'
	},
	{
		id: 'X-ATC',
		name: 'Austrian schilling (1925–1938)',
		aliases: ['first schilling', 'Austria'],
		symbol: 'S',
		minorUnits: 2,
		issuers: ['AT'],
		region: 'europe',
		validFrom: 1925,
		validTo: 1938,
		kind: 'national',
		economy: 'AT'
	},
	{
		id: 'X-HUK',
		name: 'Hungarian korona',
		aliases: ['crown', 'korona', 'Hungary'],
		minorUnits: 2,
		issuers: ['HU'],
		region: 'europe',
		validFrom: 1919,
		validTo: 1926,
		kind: 'national',
		economy: 'HU'
	},
	{
		id: 'X-RUE',
		name: 'Imperial Russian ruble',
		aliases: ['rouble', 'tsarist ruble', 'Russian Empire', 'Russia'],
		minorUnits: 2,
		// Also Finland's money until the markka of 1860, and Congress Poland's from 1842 (links below).
		issuers: ['RU', 'FI', 'PL'],
		region: 'europe',
		validFrom: 1704,
		// The paper rouble carried it on, in notes of all issues, to the reform of March 1924 (R-096).
		validTo: 1924,
		kind: 'national',
		economy: 'RU'
	},
	// Predecessors of four Asian currencies, from the 1940s (each linked below with its ratio).
	{
		id: 'X-TWL',
		name: 'Old Taiwan dollar',
		aliases: ['Taiwan dollar', 'Taiwan Nationalist yuan', 'TWN', 'Taiwan'],
		minorUnits: 2,
		issuers: ['TW'],
		region: 'asia',
		validFrom: 1946,
		validTo: 1949,
		kind: 'national',
		economy: 'TW'
	},
	{
		id: 'X-CNR',
		name: 'Renminbi (1948–1955)',
		aliases: ['old renminbi', 'first series renminbi', 'old yuan', 'China'],
		minorUnits: 2,
		issuers: ['CN'],
		region: 'asia',
		validFrom: 1948,
		validTo: 1955,
		kind: 'national',
		economy: 'CN'
	},
	{
		id: 'X-IDP',
		name: 'Indonesian rupiah (1946–1965)',
		aliases: ['old rupiah', 'Oeang Republik Indonesia', 'ORI', 'Indonesia'],
		minorUnits: 2,
		issuers: ['ID'],
		region: 'asia',
		validFrom: 1946,
		validTo: 1965,
		kind: 'national',
		economy: 'ID'
	},
	{
		id: 'X-XMB',
		name: 'Malaya and British Borneo dollar',
		aliases: [
			'Malayan dollar',
			'ringgit',
			'Malaya',
			'Singapore',
			'Brunei',
			'Sarawak',
			'North Borneo'
		],
		minorUnits: 2,
		issuers: ['MY', 'SG', 'BN'],
		region: 'asia',
		validFrom: 1953,
		validTo: 1967,
		kind: 'union',
		economy: 'MY',
		economyProxy: true
	},
	{
		id: 'X-FRR',
		name: 'French franc (1795–1959)',
		aliases: [
			'old franc',
			'ancien franc',
			'France',
			'French Antilles franc',
			'franc des Antilles',
			'Guadeloupe',
			'Martinique',
			'French Guiana',
			'Saint Pierre and Miquelon'
		],
		symbol: 'F',
		minorUnits: 2,
		issuers: ['FR', 'GP', 'MQ', 'GF', 'PM'], // R-136: the Antilles and Guiana, at par from July 1944 (R-104); Saint Pierre before 1890
		region: 'europe',
		validFrom: 1795,
		validTo: 1959,
		kind: 'national',
		economy: 'FR'
	},
	{
		id: 'X-DER',
		name: 'German Reichsmark',
		aliases: ['Reichsmark', 'RM', 'Germany'],
		symbol: 'ℛℳ',
		minorUnits: 2,
		issuers: ['DE'],
		region: 'europe',
		validFrom: 1924,
		validTo: 1948,
		kind: 'national',
		economy: 'DE'
	},
	{
		id: 'X-HUP',
		name: 'Hungarian pengő',
		aliases: ['pengő', 'pengo', 'Hungary'],
		symbol: 'P',
		minorUnits: 2,
		issuers: ['HU'],
		region: 'europe',
		validFrom: 1927,
		validTo: 1946,
		kind: 'national',
		economy: 'HU'
	},
	{
		id: 'X-FIR',
		name: 'Finnish markka (1860–1962)',
		aliases: ['old markka', 'Finland'],
		minorUnits: 2,
		issuers: ['FI'],
		region: 'europe',
		validFrom: 1860,
		validTo: 1962,
		kind: 'national',
		economy: 'FI'
	},
	{
		id: 'X-AUP',
		name: 'Australian pound',
		aliases: ['Australia'],
		symbol: '£',
		minorUnits: 2,
		issuers: ['AU'],
		region: 'oceania',
		validFrom: 1910,
		validTo: 1966,
		kind: 'national',
		economy: 'AU'
	},
	{
		id: 'X-NZP',
		name: 'New Zealand pound',
		aliases: ['New Zealand'],
		symbol: '£',
		minorUnits: 2,
		issuers: ['NZ'],
		region: 'oceania',
		validFrom: 1933,
		validTo: 1967,
		kind: 'national',
		economy: 'NZ'
	},
	{
		id: 'X-ZAP',
		name: 'South African pound',
		aliases: ['South Africa'],
		symbol: '£',
		minorUnits: 2,
		issuers: ['ZA'],
		region: 'africa',
		validFrom: 1910,
		validTo: 1961,
		kind: 'national',
		economy: 'ZA'
	},
	{
		id: 'X-EAS',
		name: 'East African shilling',
		aliases: ['Kenya', 'Uganda', 'Tanganyika', 'Tanzania', 'East Africa'],
		symbol: 'Sh',
		minorUnits: 2,
		issuers: ['KE', 'UG', 'TZ'],
		region: 'africa',
		validFrom: 1921,
		validTo: 1969,
		kind: 'union',
		economy: 'KE',
		economyProxy: true
	},
	{
		id: 'X-XWP',
		name: 'British West African pound',
		aliases: ['Nigeria', 'Gold Coast', 'Ghana', 'Sierra Leone', 'Gambia', 'West Africa'],
		symbol: '£',
		minorUnits: 2,
		issuers: ['NG', 'GH', 'SL', 'GM'],
		region: 'africa',
		validFrom: 1912,
		validTo: 1965,
		kind: 'union',
		economy: 'NG',
		economyProxy: true
	},
	{
		id: 'X-NGP',
		name: 'Nigerian pound',
		aliases: ['Nigeria'],
		symbol: '£',
		minorUnits: 2,
		issuers: ['NG'],
		region: 'africa',
		validFrom: 1959,
		validTo: 1973,
		kind: 'national',
		economy: 'NG'
	},
	{
		id: 'X-GMP',
		name: 'Gambian pound',
		aliases: ['Gambia'],
		symbol: '£',
		minorUnits: 2,
		issuers: ['GM'],
		region: 'africa',
		validFrom: 1964,
		validTo: 1971,
		kind: 'national',
		economy: 'GM'
	},
	{
		id: 'X-XWD',
		name: 'British West Indies dollar',
		aliases: [
			'BWI$',
			'Trinidad',
			'Barbados',
			'British Guiana',
			'Eastern Caribbean',
			'Grenada',
			'Saint Lucia'
		],
		symbol: '$',
		minorUnits: 2,
		issuers: ['TT', 'BB', 'GY', 'GD', 'LC', 'VC', 'DM', 'KN', 'AG', 'MS'],
		region: 'americas',
		// From 1 August 1951, by the currency board's report (R-113); before it, each colony's own dollar.
		validFrom: 1951,
		validTo: 1965,
		kind: 'union',
		economy: 'TT',
		economyProxy: true
	},
	{
		id: 'X-JMP',
		name: 'Jamaican pound',
		aliases: ['Jamaica'],
		symbol: '£',
		minorUnits: 2,
		issuers: ['JM'],
		region: 'americas',
		validFrom: 1840,
		validTo: 1969,
		kind: 'national',
		economy: 'JM'
	},
	{
		id: 'X-GRC',
		name: 'Greek drachma (1944–1953)',
		aliases: ['Greece', 'old drachma'],
		symbol: '₯',
		minorUnits: 2,
		issuers: ['GR'],
		region: 'europe',
		validFrom: 1944,
		validTo: 1953,
		kind: 'national',
		economy: 'GR'
	},
	{
		id: 'X-GHN',
		name: 'Ghanaian pound',
		aliases: ['Ghana'],
		symbol: '£',
		minorUnits: 2,
		issuers: ['GH'],
		region: 'africa',
		validFrom: 1958,
		validTo: 1965,
		kind: 'national',
		economy: 'GH'
	},
	{
		id: 'X-GHD',
		name: 'Ghanaian cedi (1965–1967)',
		aliases: ['Ghana', 'first cedi'],
		symbol: '₵',
		minorUnits: 2,
		issuers: ['GH'],
		region: 'africa',
		validFrom: 1965,
		validTo: 1967,
		kind: 'national',
		economy: 'GH'
	},
	{
		id: 'X-DZR',
		name: 'Algerian franc (1848–1959)',
		aliases: ['Algeria', 'old franc'],
		symbol: 'F',
		minorUnits: 2,
		issuers: ['DZ'],
		region: 'africa',
		validFrom: 1848,
		validTo: 1959,
		kind: 'national',
		economy: 'DZ'
	},
	{
		id: 'X-DZF',
		name: 'Algerian new franc (1960–1964)',
		aliases: ['Algeria', 'new franc'],
		symbol: 'NF',
		minorUnits: 2,
		issuers: ['DZ'],
		region: 'africa',
		validFrom: 1960,
		validTo: 1964,
		kind: 'national',
		economy: 'DZ'
	},
	{
		id: 'X-BSP',
		name: 'Bahamian pound',
		aliases: ['Bahamas'],
		symbol: '£',
		minorUnits: 2,
		issuers: ['BS'],
		region: 'americas',
		// The Bahamas legislature made sterling "the local money of account" in November 1838,
		// replacing Bahama currency (8s. currency = $1 = 4s. 2d. sterling). Chalmers, A History
		// of Currency in the British Colonies (1893), p. 165:
		// https://archive.org/details/historyofcurrenc00chaluoft
		validFrom: 1838,
		validTo: 1966,
		kind: 'national',
		economy: 'BS'
	},
	{
		id: 'X-SRP',
		name: 'Southern Rhodesian pound',
		aliases: ['Southern Rhodesia', 'Rhodesia', 'Northern Rhodesia', 'Nyasaland'],
		symbol: '£',
		minorUnits: 2,
		issuers: ['ZW', 'ZM', 'MW'],
		region: 'africa',
		validFrom: 1940,
		validTo: 1956,
		kind: 'national',
		economy: 'ZW'
	},
	{
		id: 'X-RNP',
		name: 'Rhodesia and Nyasaland pound',
		aliases: ['Rhodesia', 'Nyasaland', 'Federation', 'Zambia', 'Malawi', 'Zimbabwe'],
		symbol: '£',
		minorUnits: 2,
		issuers: ['ZW', 'ZM', 'MW'],
		region: 'africa',
		validFrom: 1956,
		validTo: 1964,
		kind: 'union',
		economy: 'ZW',
		economyProxy: true
	},
	{
		id: 'X-RHP',
		name: 'Rhodesian pound',
		aliases: ['Rhodesia', 'Southern Rhodesia'],
		symbol: '£',
		minorUnits: 2,
		issuers: ['ZW'],
		region: 'africa',
		validFrom: 1964,
		validTo: 1970,
		kind: 'national',
		economy: 'ZW'
	},
	{
		id: 'X-ZMP',
		name: 'Zambian pound',
		aliases: ['Zambia'],
		symbol: '£',
		minorUnits: 2,
		issuers: ['ZM'],
		region: 'africa',
		validFrom: 1964,
		validTo: 1968,
		kind: 'national',
		economy: 'ZM'
	},
	{
		id: 'X-MWP',
		name: 'Malawian pound',
		aliases: ['Malawi'],
		symbol: '£',
		minorUnits: 2,
		issuers: ['MW'],
		region: 'africa',
		validFrom: 1964,
		validTo: 1971,
		kind: 'national',
		economy: 'MW'
	},
	{
		id: 'X-BCF',
		name: 'Belgian Congo franc',
		aliases: ['Belgian Congo', 'Congo', 'Ruanda-Urundi', 'Congolese franc'],
		symbol: 'F',
		minorUnits: 2,
		issuers: ['CD'],
		region: 'africa',
		validFrom: 1887,
		validTo: 1967,
		kind: 'national',
		economy: 'CD'
	},
	// The dinar before the 1966 redenomination: too old for CLDR. Wikipedia labels it YUF.
	{
		id: 'X-YUF',
		name: 'Yugoslavian Federation Dinar',
		aliases: ['Yugoslavia', 'old dinar', 'YUF'],
		minorUnits: 2,
		issuers: ['YU'],
		region: 'europe',
		validFrom: 1945,
		validTo: 1965,
		kind: 'national',
		economy: 'YU'
	},
	// Yugoslavia's two shortest-lived dinars, missing from CLDR and from ISO 4217's list of historic
	// codes. Wikipedia labels them YUO and YUG ("Yugoslav dinar in Serbia and Montenegro").
	{
		id: 'X-YUO',
		name: 'Yugoslavian 1993 Dinar',
		aliases: [
			'Yugoslavia',
			'Serbia and Montenegro',
			'October dinar',
			'YUO',
			'Republika Srpska dinar',
			'dinar Republike Srpske',
			'Krajina dinar'
		],
		minorUnits: 2,
		issuers: ['YU'],
		region: 'europe',
		validFrom: 1993,
		validTo: 1993,
		kind: 'national',
		economy: 'YU'
	},
	{
		id: 'X-YUG',
		name: 'Yugoslavian 1994 Dinar',
		aliases: ['Yugoslavia', 'Serbia and Montenegro', 'January dinar', 'YUG'],
		minorUnits: 2,
		issuers: ['YU'],
		region: 'europe',
		validFrom: 1994,
		validTo: 1994,
		kind: 'national',
		economy: 'YU'
	},
	// The bolívar of 2018: the one of 2021, a million times larger, kept its code.
	{
		id: 'X-VEL',
		name: 'Venezuelan Bolívar (2018–2021)',
		aliases: ['Venezuela', 'bolívar soberano', 'VES'],
		symbol: 'Bs.S',
		minorUnits: 2,
		issuers: ['VE'],
		region: 'americas',
		validFrom: 2018,
		validTo: 2021,
		kind: 'national',
		economy: 'VE'
	},
	// The Syrian pound until 2025: the one of 2026, 100 times larger, kept its code.
	{
		id: 'X-SYL',
		name: 'Syrian Pound (1948–2025)',
		aliases: ['Syria', 'ليرة سورية', 'lira', 'old pound', 'SYP'],
		symbol: '£',
		minorUnits: 0,
		issuers: ['SY'],
		region: 'asia',
		validFrom: 1948,
		validTo: 2025,
		kind: 'national',
		economy: 'SY'
	},
	// The North Korean won until November 2009: the one that replaced it, 100 times larger, kept its code.
	{
		id: 'X-KPL',
		name: 'North Korean won (1959–2009)',
		aliases: ['North Korea', 'DPRK', 'won', 'chon', '원', 'old won', 'KPW'],
		symbol: '₩',
		minorUnits: 2,
		issuers: ['KP'],
		region: 'asia',
		validFrom: 1959,
		validTo: 2009,
		kind: 'national',
		economy: 'KP'
	},
	// ISO 4217 assigned ZWN to the second dollar, but the central bank never used it and CLDR omits it.
	{
		id: 'X-ZWN',
		name: 'Zimbabwean Dollar (2006–2008)',
		aliases: ['Zimbabwe', 'second dollar', 'ZWN'],
		symbol: 'Z$',
		minorUnits: 2,
		issuers: ['ZW'],
		region: 'africa',
		validFrom: 2006,
		validTo: 2008,
		kind: 'national',
		economy: 'ZW'
	},
	// The fourth dollar, of February to April 2009: the dollar of 2019 reused its code.
	{
		id: 'X-ZWF',
		name: 'Zimbabwean Dollar (2009–2009)',
		aliases: ['Zimbabwe', 'fourth dollar', 'ZWL'],
		symbol: 'Z$',
		minorUnits: 2,
		issuers: ['ZW'],
		region: 'africa',
		validFrom: 2009,
		validTo: 2009,
		kind: 'national',
		economy: 'ZW'
	},
	// What Zimbabwe used between its own dollars. The US dollar's own entry follows American prices.
	{
		id: 'X-USD-ZW',
		name: 'US Dollar in Zimbabwe (2009–2019)',
		aliases: ['Zimbabwe', 'bond notes', 'multi-currency system'],
		symbol: 'US$',
		minorUnits: 2,
		issuers: ['ZW'],
		region: 'africa',
		validFrom: 2009,
		validTo: 2018,
		kind: 'national',
		economy: 'ZW'
	},
	{
		id: 'X-EUA',
		name: 'European Unit of Account',
		aliases: ['EUA', 'unit of account', 'European Communities'],
		minorUnits: 2,
		issuers: ['EU'],
		region: 'europe',
		validFrom: 1975,
		validTo: 1978,
		kind: 'account',
		economy: 'EA'
	},
	// R-136: index units of account, which ISO lists as fund codes and CLDR as not legal tender.,
	{
		id: 'CLF',
		iso: 'CLF',
		name: 'Chilean Unidad de Fomento (UF)',
		aliases: ['UF', 'unidad de fomento', 'Chilean Unit of Account (UF)', 'Chile'],
		minorUnits: 4,
		issuers: ['CL'],
		region: 'americas',
		validFrom: 1977,
		kind: 'account',
		economy: 'CL'
	},
	{
		id: 'MXV',
		iso: 'MXV',
		name: 'Mexican Investment Unit (UDI)',
		aliases: ['UDI', 'UDIS', 'unidades de inversión', 'Mexico'],
		minorUnits: 2,
		issuers: ['MX'],
		region: 'americas',
		validFrom: 1995,
		kind: 'account',
		economy: 'MX'
	},
	{
		id: 'UYI',
		iso: 'UYI',
		name: 'Uruguayan Indexed Unit (UI)',
		aliases: ['UI', 'unidad indexada', 'Uruguayan Peso (Indexed Units)', 'Uruguay'],
		minorUnits: 0,
		issuers: ['UY'],
		region: 'americas',
		validFrom: 2002,
		kind: 'account',
		economy: 'UY'
	},
	{
		id: 'UYW',
		iso: 'UYW',
		name: 'Uruguayan Pension Unit (UP)',
		aliases: ['UP', 'unidad previsional', 'Uruguayan Nominal Wage Index Unit', 'Uruguay'],
		minorUnits: 4,
		issuers: ['UY'],
		region: 'americas',
		validFrom: 2018,
		kind: 'account',
		economy: 'UY'
	},
	{
		id: 'XDR',
		iso: 'XDR',
		name: 'Special Drawing Right (SDR)',
		aliases: ['SDR', 'special drawing rights', 'IMF', 'International Monetary Fund', 'basket'],
		minorUnits: 2,
		issuers: [],
		region: 'international',
		validFrom: 1970,
		kind: 'account',
		economy: 'US',
		economyProxy: true
	},
	{
		id: 'COU',
		iso: 'COU',
		name: 'Colombian Real Value Unit (UVR)',
		aliases: ['UVR', 'unidad de valor real', 'Colombia'],
		minorUnits: 4,
		issuers: ['CO'],
		region: 'americas',
		validFrom: 2000,
		kind: 'account',
		economy: 'CO'
	},
	{
		id: 'X-COA',
		name: 'Colombian Constant Purchasing Power Unit (UPAC)',
		aliases: ['UPAC', 'unidad de poder adquisitivo constante', 'Colombia'],
		minorUnits: 2,
		issuers: ['CO'],
		region: 'americas',
		validFrom: 1972,
		validTo: 1999,
		kind: 'account',
		economy: 'CO'
	},
	{
		id: 'ECV',
		iso: 'ECV',
		name: 'Ecuadorian Unit of Constant Value (UVC)',
		aliases: ['UVC', 'unidad de valor constante', 'Ecuador'],
		minorUnits: 2,
		issuers: ['EC'],
		region: 'americas',
		validFrom: 1993,
		validTo: 1999,
		kind: 'account',
		economy: 'EC'
	},
	{
		id: 'X-BRU',
		name: 'Brazilian Real Value Unit (URV)',
		aliases: ['URV', 'unidade real de valor', 'Plano Real', 'Brazil'],
		minorUnits: 2,
		issuers: ['BR'],
		region: 'americas',
		validFrom: 1994,
		validTo: 1994,
		kind: 'account',
		economy: 'BR'
	}
];

/**
 * Territory periods CLDR lacks. The CFA franc dates from 26 December 1945 (Wikipedia, “CFA
 * franc”), but CLDR only lists it from when each country's current ISO code began (Benin
 * 1975, Burkina Faso 1984, Central Africa 1993). `to` undefined = still in use.
 */
export const EXTRA_PERIODS: { area: string; id: string; from: number; to?: number }[] = [
	// R-136: the islands' sterling, from the acts making it their money of account to the BWI dollar.
	...(
		[
			['VC', 1840],
			['LC', 1841],
			['DM', 1842],
			['AG', 1847],
			['KN', 1849],
			['MS', 1864]
		] as const
	).map(([area, from]) => ({ area, id: 'GBP', from, to: 1950 })),
	{ area: 'MS', id: 'X-XWD', from: 1951, to: 1965 },
	...['SN', 'CI', 'BJ', 'BF', 'NE', 'TG'].map((area) => ({ area, id: 'XOF', from: 1945 })),
	{ area: 'ML', id: 'XOF', from: 1945, to: 1962 },
	{ area: 'MR', id: 'XOF', from: 1945, to: 1973 },
	{ area: 'GN', id: 'XOF', from: 1945, to: 1960 },
	...['CM', 'CF', 'TD', 'CG', 'GA'].map((area) => ({ area, id: 'XAF', from: 1945 })),
	// British Guiana replaced the West Indian dollar with its own on 15 November 1965 (IMF, Annual
	// Report 1966, p. 123); CLDR starts it in 1966.
	{ area: 'GY', id: 'GYD', from: 1965 },
	// Ghana's second (“new”) cedi of 1967 is ISO GHC; CLDR starts it in 1979.
	{ area: 'GH', id: 'GHC', from: 1967, to: 2007 },
	// The birr was called the Ethiopian dollar in English from 1945 to 1976: same currency.
	{ area: 'ET', id: 'ETB', from: 1945 },
	// The zaire dates from 1967 (Wikipedia, “Zaire (currency)”); CLDR starts it in 1971.
	{ area: 'CD', id: 'ZRZ', from: 1967, to: 1993 },
	// Republika Srpska “used the Yugoslav dinar … until 1998, when the Bosnia and Herzegovina
	// convertible mark was introduced” (Wikipedia, “Republika Srpska dinar”). Bosnia's own money comes first.
	{ area: 'BA', id: 'YUM', from: 1994, to: 1998 },
	// The Croat-held areas: Croatia's dinar from July 1992 (Mostar: ICTY, Prlić et al., trial judgement,
	// vol. 2, para. 721), then the kuna, from its first year here; the convertible mark came in 1998.
	{ area: 'BA', id: 'HRD', from: 1992, to: 1994 },
	{ area: 'BA', id: 'HRK', from: 1994, to: 1998 }
];

/** Catalog validity CLDR gets wrong for the reason above. */
export const VALIDITY_FIXES: Record<string, { validFrom?: number; validTo?: number }> = {
	// R-113 (2026-12-24): “A partir de 1976 1 KMF = 0,02 FRF” (Banque de France, from the Comoros' central bank); CLDR has 1975,
	// independence, when the Madagascar–Comores franc still ran. B.
	KMF: { validFrom: 1976 },
	// “On January 22, 1928, a new silver currency the Riyal … was introduced in place of the Turkish
	// Mejidie currency” (Statesman's Year-Book 1930, p. 648); CLDR has 1952 (R-119, the user's decision).
	SAR: { validFrom: 1928 },
	// The Currency Board's first notes, 1964 (R-171); CLDR has 1990, the union of the two Yemens.
	YER: { validFrom: 1964 },
	// R-079 (2026-12-16), by the user's decision: CLDR's years are when a code was used in a place.
	// Law 84 “sobre moneda” of 28 June 1904 (Panama, Gaceta Oficial 33); “The balboa replaced the
	// Colombian peso in 1904” (“Panamanian balboa”). CLDR has 1903, independence.
	PAB: { validFrom: 1904 },
	// The Seychelles' own rupee from the Paper Currency Ordinance, “enacted … on 10 August 1914”, and
	// its emergency notes of that year (Wikipedia, “Seychellois rupee”); 1903, when the islands became
	// a colony apart from Mauritius, was when Indian and Mauritian rupees still served. By the user's
	// decision (2026-12-16) that a currency's years are its life. B.
	SCR: { validFrom: 1914 },
	// The US dollar “the only legal tender in the country” from 31 December 1943 (Liberia Past and
	// Present, “President Edwin Barclay”); “the currency of Liberia since 1943” (“Liberian dollar”).
	// CLDR has 1944.
	LRD: { validFrom: 1943 },
	// “pound sterling from 1 October 1898” (Hanke 2023, p. 16); “Gibraltar adopted sterling currency as
	// the only legal tender in Gibraltar in 1898” (Garcia's publisher). CLDR has 1713, the cession.
	GIP: { validFrom: 1898 },
	// “The peseta … was the currency of Spain between 1868 and 2002” (“Spanish peseta”); CLDR has 1800.
	ESP: { validFrom: 1868 },
	// The mohar was the currency “until 1932” (“Nepalese mohar”); the Mint Department, set up on 2 December
	// 1932, struck the first rupees (Liganda, “Nepal”). CLDR has 1933 (R-107).
	NPR: { validFrom: 1932 },
	// “The tögrög was introduced on December 9, 1925” (“Mongolian tögrög”); CLDR has 1915.
	MNT: { validFrom: 1925 },
	// From 2 January 1960 (Portaria 17 464); until 1976 (“Portuguese Timorese escudo”); CLDR has 2 January 1959 to 2002.
	TPE: { validFrom: 1960, validTo: 1976 },
	// “effective 1 January 1872” (Wikipedia, “Sri Lankan rupee”); CLDR has 1978.
	LKR: { validFrom: 1872 },
	// The republic's first pesos of 8 reales are dated 1819 (Eckfeldt and Du Bois 1842, p. 48). Accounts were kept in
	// them rather than in reales from 1837 (“Colombian peso”), the same money (R-136, the user's decision).
	COP: { validFrom: 1819 },
	// “The schilling was reintroduced after World War II on 30 November 1945” (“Austrian schilling”).
	ATS: { validFrom: 1945 },
	// “In 1894, the government introduced notes” (“Belize dollar”), the British Honduras dollar then.
	BZD: { validFrom: 1894 },
	// “the Philippine Coinage Act of 1903” (“Philippine peso”); CLDR has 1946, independence.
	PHP: { validFrom: 1903 },
	// “from 1914 until 1980” (“Mozambican escudo”); CLDR has 1975, independence.
	MZE: { validFrom: 1914 },
	// “In 1877, coins for 1, 2, 5, 10 and 20 cents were introduced” (“Mauritian rupee”).
	MUR: { validFrom: 1877 },
	// The unit is older: “The pound was a unit of account in Anglo-Saxon England. By the ninth
	// century it was equal to 240 silver pence.” (“Pound sterling”). It starts here where its data
	// does, its silver year by year from 1209 (sources/allen-unger.ts); the first pound coin came
	// “in 1489”. CLDR has 1694, the Bank of England.
	GBP: { validFrom: 1209 },
	// “In 1902, the government began to increase the value of the baht” (“Thai baht”), which left silver;
	// CLDR has 1928.
	THB: { validFrom: 1902 },
	// “from 1434 until 2002” (“Dutch guilder”); CLDR has 1813, the kingdom.
	NLG: { validFrom: 1434 },
	XOF: { validFrom: 1945 },
	XAF: { validFrom: 1945 },
	GHC: { validFrom: 1967 },
	ETB: { validFrom: 1945 },
	ZRZ: { validFrom: 1967 },
	// R-014: the Bank of Albania's history (p. 88) has the frang as the unit of 1946 and the lek from the
	// reform of July 1947; CLDR has 1946.
	ALK: { validFrom: 1947 },
	// Introduced 1 January 1998 (ISO 4217 Amendment 97, the RUR → RUB link); CLDR says 1999.
	RUB: { validFrom: 1998 },
	// “In 1908, the Bank of Indochina began operations and issued paper money in the following year”
	// (Liganda, “Monetary History - Djibouti”); CLDR has 1977, independence. Tied to the dollar in 1949.
	DJF: { validFrom: 1909 },
	// “The Cypriot pound was introduced in 1879” (Wikipedia, “Cypriot pound”); CLDR has 1914.
	CYP: { validFrom: 1879 },
	// “The krone was introduced in 1875” (Wikipedia, “Norwegian krone”); CLDR has 1905, independence.
	NOK: { validFrom: 1875 },
	// In use until 16 September 1996, when the hryvnia replaced it (Wikipedia, "Karbovanets"; the
	// UAK → UAH link). CLDR ends it in 1993.
	UAK: { validTo: 1996 },
	// CLDR's dates are the territories' (PRC 1949/1953, Malaysia 1963); the currencies came later:
	// the 1955 renminbi revaluation and the Malaysian dollar of 12 June 1967 (Wikipedia).
	CNY: { validFrom: 1955 },
	MYR: { validFrom: 1967 },
	// Notes from 22 June 1998, when the dinar was exchanged (Liganda; the central bank). CLDR starts
	// the mark in 1995 (Dayton) and ends the dinar in 1997.
	BAM: { validFrom: 1998 },
	BAN: { validTo: 1998 },
	// CLDR dates a code, not the units it stood for (X-VEL, X-SYL, X-KPL, X-ZWN and X-ZWF above).
	VES: { validFrom: 2021 },
	SYP: { validFrom: 2026 },
	KPW: { validFrom: 2009 },
	ZWD: { validTo: 2006 },
	ZWL: { validFrom: 2019 },
	// R-091: the years these older moneys came into use, where their data begin later (they were in
	// data-starts.ts). Quotations checked 2026-12-15; the report is investigations/R-091-currency-start-years.
	// “La monetazione genovese denota le monete coniate dalla zecca di Genova in vari tagli dal 1139”
	// (it.wikipedia, “Monetazione genovese”); Malanima's series from 1252. B.
	'X-ITG': { validFrom: 1139 },
	// “quanto a lire veneziane nessun documento ne fa parola prima del trattato di Berengario” (953):
	// Papadopoli, Le monete di Venezia, vol. 1 (1893), “Origini della zecca”. B.
	'X-XVL': { validFrom: 953 },
	// Philip II “seized the counties of Anjou and Touraine in 1203 and standardized the use of the livre
	// tournois there” (Wikipedia, “Livre tournois”); the livre of Tours's own pennies is older. C.
	'X-XLT': { validFrom: 1203 },
	// The Court of Assizes, October 1672: “a good piece of Eight Spanish Coine … shall be valued and go
	// for six shillings in any payment” (Crosby, The Early Coins of America, 1875, p. 289). C.
	'X-NYC': { validFrom: 1672 },
	// “The legislature of Virginia [in 1645] … established the Spanish piece of eight at six shillings, as
	// the standard of currency for that colony” (Crosby 1875, p. 22). C.
	'X-VAC': { validFrom: 1645 },
	// Lord Baltimore's coins, “he despatched on the 12th of October, 1659” (Crosby 1875, p. 124), lighter
	// than sterling: “equivalent to a 6 s. rating of the Piece of Eight” (Chalmers 1893, p. 6). C.
	'X-MDC': { validFrom: 1659 },
	// West Jersey, November 1681: “an old England shilling, at eighteen pence, this Province pay”, void
	// from May 1682; East Jersey, 1686: “an English crown, which is sterling money, shall pass at seven
	// shillings and one penny” (Leaming and Spicer, Grants, Concessions, and Original Constitutions,
	// 1758; 1881 edn, pp. 434, 286). C, by the user's choice of 1681.
	'X-NJC': { validFrom: 1681 },
	// “colonial currency denominated in pounds, shillings and pence in 1712” (Wikipedia, “North Carolina
	// pound”): its first paper money, as for the New England pounds. C.
	'X-NCC': { validFrom: 1712 },
	// “Finalment, el 1247, el rei va crear el ral de València” (ca.wikipedia, “Sistema monetari
	// mallorquí”). B.
	'X-ESV': { validFrom: 1247 },
	// In 1300 James II “creà el sistema monetari mallorquí … basat en la lliura mallorquina com a unitat
	// de compte” (ca.wikipedia, “Seca de Mallorca”). B.
	// …until “definitivament abolit el 1858” (ca.wikipedia, “Sistema monetari mallorquí”), not the
	// end of Feliu's series (1800). By the user's decision (2026-12-16) that a currency's years are its
	// life, not its data's. B.
	'X-ESY': { validFrom: 1300, validTo: 1858 },
	// The Catalan (Barcelona) lliura of account, its life rather than Feliu's series (1491–1808), by the
	// user's decision (2026-12-16): Barcelona's diners began under the Carolingians (ca.wikipedia,
	// “Diner (moneda)”), who took the city in 801 (Wikipedia, “County of Barcelona”); Catalonia's own
	// money lasted “until 1850, when the whole of Spain decimalized” (Wikipedia, “Catalan peseta”). C.
	'X-ESB': { validFrom: 801, validTo: 1849 },
	// The Pisan lira from Pisa's mint, “opened first in Pisa in 1155” (Locatelli, The Florin, p. 57),
	// not from Malanima's series (1252), by the user's decision (2026-12-16). B.
	'X-ITP': { validFrom: 1155 },
	// The Milanese lira from the Frankish conquest of the Lombards: Charlemagne's system of 20 soldi and
	// 240 denari, “che la conquista sui Longobardi introdusse dalla Francia in Italia … se nacque dopo il
	// 773” (Mulazzani 1888, p. 56), not Malanima's series (1252), by the user's decision (2026-12-16).
	// C: “after 773”, so 774.
	'X-ITM': { validFrom: 774 },
	// The Vienna mint: “Die Geschichte der Münze Österreich geht bis in das Jahr 1194 zurück”
	// (de.wikipedia, “Münze Österreich”). C.
	'X-ATP': { validFrom: 1194 },
	// Navarre's own coinage began after its union with Aragon “(1076-1134)” (es.wikipedia, “Sanchete
	// (moneda)”), with “las primeras … emisiones de García Ramírez el Restaurador” (“Moneda en Navarra”). C.
	'X-ESN': { validFrom: 1134 },
	// The albus “is first documented in the coinage treaty between Cologne and Trier in 1372” (Wikipedia,
	// “Albus (coin)”). C.
	'X-DEA': { validFrom: 1372 },
	// “In 1252 he coined his maravedis blancos, or Burgaleses, to replace the sueldos pepiones” (Shaw,
	// The History of Currency, 1895, p. 322): the maravedí of account his table values. C.
	'X-ESM': { validFrom: 1252 },
	// R-024 (2026-12-17), by the user's decision. The bolívar was “introduced … via the monetary reform
	// of 1879, before which the venezolano was circulating” (Wikipedia, “Venezuelan bolívar”); the
	// venezolano (X-VEV) covers 1872–1879. B.
	VEB: { validFrom: 1879 },
	// “The franc (Arabic: فرنك) was the currency of French Morocco from 1921”, replacing the rial at 10
	// (Wikipedia, “Moroccan franc”); the State Bank's notes of 1910–1917 were rials. B.
	MAF: { validFrom: 1921 }
};

/**
 * Years the databases' exchange rates can't be used for, inclusive: they mix units, or are for
 * another dollar. Zimbabwe's months of 2007–08 are in sources/hyperinflations.ts; from 2009 until
 * 2019 it used the US dollar (X-USD-ZW).
 */
// Oman's figures before its own rial (7 May 1970) are the Gulf rupee's restated in rials. Read through
// the Gulf rupee → Saidi rial link they displaced the rupee's own rates (and India's), so they are left out.
export const LEFT_OUT: Record<string, [from: number, to: number]> = {
	ZW: [2008, 2018],
	OM: [1940, 1969]
};

/**
 * The same for prices. Zimbabwe's from 2009 are in US dollars, and usable. Clio Infra's 1944 for Greece is
 * November's alone (R-029).
 */
export const NO_PRICES: Record<string, [from: number, to: number]> = {
	GR: [1944, 1944],
	ZW: [2008, 2008]
};
