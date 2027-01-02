/**
 * Successor links for currencies that had none, and the links that newer currencies
 * made possible (R-199, 2027-01-02). All are shown and none converts (`informational`): each
 * currency converts by its own value. Three kinds:
 * - `regional`: the next money of the place, with no changeover and no rate between the two;
 * - `valued`: one gave way to the other, or went on without it, and both have a value in that year;
 * - `stated`: a source gives the rate.
 * lineage.ts adds them to its list. Their quotes are checked with the others (LINEAGE_CITES).
 */
import type { CurrencyId, Tier } from '../../../src/lib/domain/types.js';
import { book, doc, wiki, type Citation } from '../cite.js';
import { NORTH_FORTY, NORTH_WITHDRAWN } from './civil-war-roubles.js';
import { held } from './held.js';

export interface GapLink {
	from: CurrencyId;
	to: CurrencyId;
	date: string;
	/** Units of `from` to one of `to`. */
	ratio: number;
	tier: Tier;
	regional?: true;
	note: string;
	cites: [Citation, ...Citation[]];
}

/** An astronomical year as the notes write it. */
const yr = (y: number): string => (y <= 0 ? `${1 - y} BCE` : y < 1000 ? `${y} CE` : String(y));
const iso = (y: number): string => (y < 0 ? '-' : '') + String(Math.abs(y)).padStart(4, '0');
const OWN = 'Each converts by its own value, not through this link.';

type Cites = [Citation, ...Citation[]];
const valued = (
	from: CurrencyId,
	to: CurrencyId,
	date: number,
	ratio: number,
	tier: Tier,
	year: number,
	lead: string,
	...cites: Cites
): GapLink => ({
	from,
	to,
	date: iso(date),
	ratio,
	tier,
	note: `${lead} The ratio is the two units’ values in ${yr(year)} (derived). ${OWN}`,
	cites
});
const stated = (
	from: CurrencyId,
	to: CurrencyId,
	date: number,
	ratio: number,
	tier: Tier,
	lead: string,
	...cites: Cites
): GapLink => ({ from, to, date: iso(date), ratio, tier, note: `${lead} ${OWN}`, cites });

export const GAP_LINKS: GapLink[] = [
	// The ancient world.

	valued(
		'X-XAL',
		'X-XSE',
		-311,
		1,
		'D',
		-311,
		'Alexander’s successors kept his drachma’s weight: “In the Hellenistic period, most kingdoms minted on the standard”.',
		held('X-XAL', 'In the Hellenistic period, most kingdoms minted on the standard')
	),
	valued(
		'X-XAL',
		'X-EGD',
		-322,
		0.8237,
		'D',
		-322,
		'In Egypt the Ptolemies went over to a lighter drachm of their own, “smaller than the dominant Attic weight”.',
		wiki('Ptolemaic coinage', 'was smaller than the dominant Attic weight')
	),
	stated(
		'X-XRN',
		'X-XRS',
		641,
		7200,
		'C',
		'Nummi “were valued officially at 1⁄7,200 of the gold solidus”, and more often at a 6,000th or a 12,000th. The solidus went on after them.',
		held('X-XRN', 'They were valued officially at 1⁄7,200 of the gold solidus')
	),
	// Europe in the Middle Ages.
	valued(
		'X-XEE',
		'X-XSC',
		675,
		0.3923,
		'E',
		675,
		'“Gold coins ceased to be minted completely by about 675, after which the silver sceat was minted instead.”',
		held('X-XEE', 'after which the silver sceat was minted instead')
	),
	stated(
		'X-XSC',
		'X-XEP',
		765,
		1.88,
		'D',
		'The sceat was probably called a penny too, “much like their successor silver coins”. The ratio compares the sceat of 760 CE with the penny of 765 CE, by their values (derived).',
		held('X-XSC', 'much like their successor silver coins')
	),
	stated(
		'X-DEY',
		'X-XFD',
		803,
		1 / 12,
		'C',
		'The Saxons’ law of 797 set a yearling ox at one solidus, and the solidus at twelve pennies: “In silver let them make twelve pence the solidus.”',
		held('X-DEY', 'In silver let them make twelve pence the solidus.')
	),
	stated(
		'X-GBK',
		'X-GBS',
		1304,
		5,
		'D',
		'The Scottish laws made a thousand cows three thousand ores of sixteen pennies, so a cow was 4 shillings, and five were a pound (derived).',
		held('X-GBK', 'each of which was equal to sixteen pennies')
	),
	stated(
		'X-GBB',
		'GBP',
		1284,
		4,
		'D',
		'The Welsh laws put a grown cow at “three score pence in value”, a quarter of a pound (derived).',
		held('X-GBB', 'three score pence in value')
	),
	stated(
		'X-ISG',
		'X-ISV',
		1500,
		1 / 120,
		'C',
		'The cow-value and the hundred, “120 ells of vaðmál”, were equal in the 14th century. Iceland went on counting in ells.',
		held('X-ISG', 'in the fourteenth century these two units were equal')
	),
	// Russia and the steppe.
	valued(
		'X-RUK',
		'X-RUG',
		1199,
		4.08,
		'E',
		1199,
		'The two grivnas were counted side by side. That of silver, a bar, “held out until the middle of the 14th century”, longer than the one counted in kunas.',
		wiki("Money of Kievan Rus'", 'held out until the middle of the 14th century')
	),
	stated(
		'X-NVD',
		'X-RUM',
		1478,
		100,
		'C',
		'Novgorod’s dengi were “twice the amount of the dengi minted in Moscow”, so “one accounting ruble consisted of 100 Novgorod or 200 Moscow dengi”.',
		held('X-NVD', 'one accounting ruble consisted of 100 Novgorod or 200 Moscow dengi'),
		held('X-NVD', 'their weight and value were twice the amount of the dengi minted in Moscow')
	),
	valued(
		'X-XSB',
		'X-RUM',
		1587,
		4.005,
		'E',
		1587,
		'Siberia’s people paid Moscow’s tribute in furs counted as sables, and went on doing so under Russian rule. Trade with Russians was priced in roubles.',
		held('X-XSB', 'При сборе ясаков слово соболь')
	),
	stated(
		'X-KGK',
		'X-RUE',
		1857,
		1,
		'C',
		'In trade “баран принимается за 1 р.”: a sheep was taken as one silver rouble.',
		held('X-KGK', 'В торговле баран принимается за 1 р.')
	),
	// Kashmir.
	stated(
		'X-INR',
		'X-INM',
		1586,
		4000,
		'D',
		'The Mughals took Kashmir in 1586. Abu’l-Fazl gives the rate a few years later: a lakh of dinnāras was a thousand dams, and forty dams were a rupee.',
		held('X-INR', 'is equal to one thousand dāms'),
		wiki(
			'Kashmir Sultanate',
			'The Chaks continued to rule the sultanate until the Mughal conquest in 1586'
		)
	),
	// Central Asia and Iran.

	stated(
		'X-XMD',
		'X-XKB',
		1318,
		4.762,
		'D',
		'The Chagatai khan Kebek reformed the coinage again, with a dinar “equivalent to six smaller silver coins (dirhams) with a new weight”. The ratio compares the older dirham of 1317 with the dinar of 1318, by their values (derived).',
		held('X-XKB', 'equivalent to six smaller silver coins (dirhams) with a new weight')
	),
	valued(
		'X-XTT',
		'X-XSH',
		1507,
		1.077,
		'D',
		1507,
		'In Central Asia the Uzbek ruler Shaybānī Khān kept the tanga and reformed it: “Shaybānī Khān’s reforms, which were begun in 1507”.',
		held('X-XSH', 'Shaybānī Khān’s reforms, which were begun in 1507')
	),
	// India, Ceylon and Burma.

	valued(
		'X-INQ',
		'X-INM',
		1818,
		0.9949,
		'D',
		1818,
		'In 1818 Madras struck a new standard rupee in place of the pagoda and the Arcot rupee. It belonged with the rupees struck in the Mughal emperors’ names until 1835.',
		held(
			'X-INQ',
			'proclamation was issued in Madras giving currency to the new standard coin, in lieu of the gold pagoda'
		)
	),
	// China, Mongolia, Korea and Japan.

	valued(
		'X-XBA',
		'X-CNZ',
		1312,
		0.0008776,
		'D',
		1312,
		'The balish was a silver ingot and “the monetary standard of the Mongol fiscal system”. Persian writers used the word of China’s paper money too.',
		held('X-XBA', 'became the monetary standard of the Mongol fiscal system'),
		held('X-XBA', 'the balish cháo, or of paper money')
	),
	stated(
		'X-XYP',
		'X-CNL',
		1756,
		50,
		'C',
		'After the Qing conquest the official rate was fifty pul to a tael of silver: “以钱五十文合银一两”. On the market it was 100 to 110.',
		held('X-XYP', '以钱五十文合银一两'),
		held('X-XYP', 'a tael of silver fetched a market price of 100–110 pul')
	),
	valued(
		'X-XZD',
		'X-CNL',
		1756,
		18.02,
		'D',
		1756,
		'The Dzungars priced goods in pieces of cotton cloth, for want of coin. Cloth still counted “in den Chinesischen Tributkassen” (the Chinese tribute offices) afterwards.',
		held('X-XZD', 'in den Chinesischen Tributkassen')
	),
	// South-east Asia.

	stated(
		'X-THC',
		'X-THS',
		1768,
		1600,
		'D',
		'After the fall of Ayutthaya “the value of ‘Bia’ rose to 200 to the Fuang”, an eighth of a tical, so 1,600 to the tical (derived). It was later 800 to 1,300 to the fuang.',
		held('X-THC', 'the value of ‘Bia’ rose to 200 to the Fuang')
	),
	stated(
		'X-MYC',
		'X-PTR',
		1511,
		8.571,
		'C',
		'A Portuguese account rates Malacca’s tin coins in the money of Portugal: “A hundred were worth eleven reis and four ceitis”, so 8.57 to the real (derived, with six ceitis to the real).',
		held('X-MYC', 'A hundred were worth eleven reis and four ceitis')
	),
	// Africa and Arabia.

	valued(
		'X-MAF',
		'X-MAR',
		1902,
		3360,
		'C',
		1902,
		'The rial “replaced a system consisting of copper falus, silver dirham and gold benduqi”; its own bronze coins came in 1902.',
		wiki(
			'Moroccan rial',
			'It replaced a system consisting of copper falus, silver dirham and gold benduqi.'
		),
		wiki('Moroccan rial', 'in 1902, bronze 1, 2, 5 and 10 mazunas were introduced')
	),
	valued(
		'X-ETS',
		'X-ETM',
		1929,
		6.014,
		'C',
		1929,
		'Blocks of salt were “the most widely used medium of exchange”; the birr was struck from 1894.',
		held('X-ETS', 'The most widely used medium of exchange was blocks of salt called amole tchew')
	),
	valued(
		'X-SNG',
		'X-FRR',
		1907,
		0.1333,
		'D',
		1895,
		'“In 1907, the use of commodity currency for tax payments was prohibited”, and the franc took its place.',
		held('X-SNG', 'In 1907, the use of commodity currency for tax payments was prohibited')
	),
	valued(
		'X-NGM',
		'X-XWP',
		1949,
		79.76,
		'B',
		1949,
		'“In 1948, a major recall operation was launched and nearly 32 million manillas were bought against money issued by the West African Currency Board.”',
		held(
			'X-NGM',
			'nearly 32 million manillas were bought against money issued by the West African Currency Board'
		)
	),
	valued(
		'X-LRL',
		'GBP',
		1907,
		8.833,
		'D',
		1907,
		'British silver was already wanted more than the country’s own dollars in 1906, when customs began to be collected in gold. By 1919 the money in use was “almost entirely British Gold and Silver Coin”. This was sterling itself: the separate West African coins came after 1912, and Liberians at first objected to them.',
		book('gardner-liberia-2014', 15, 'greater demand for pounds, shillings'),
		book('gardner-liberia-2014', 19, 'almost entirely British Gold and Silver Coin'),
		book('gardner-liberia-2014', 23, 'strongly objected to the Colonial coins'),
		wiki('Liberian dollar', 'until 1907, when Liberia adopted the British West African pound')
	),
	stated(
		'X-SOL',
		'X-EAS',
		1941,
		24,
		'B',
		'The British fixed 24 lire to the East African shilling (480 to the pound) in March 1941, for all Italy’s African territories. They chose one lira to a halfpenny because it was easy to reckon in every currency their troops used, and because the official rate of 71.25 to the pound was, they held, fictitious: bazaars had been giving over 300.',
		doc('rennell-1948-africa', [
			'1 shilling East African = 1/- = 24 lire',
			'which made it readily calculable in terms of all the',
			'that the Italian official rate was fictitious'
		]),
		wiki('East African shilling', 'introduced the shilling, at a rate of 1 shilling to 24 Lire')
	),
	// Spanish and Portuguese America.
	stated(
		'X-MXH',
		'X-XSD',
		1548,
		6.4,
		'D',
		'In 1548 four copper axes “were worth 5 reales”, so 6.4 to the dollar of eight (derived).',
		held('X-MXH', '4 of these were worth 5 reales')
	),
	valued(
		'X-COQ',
		'X-XSD',
		1616,
		2.205,
		'E',
		1616,
		'In 1616 a Spanish judge “abolished payment in cháquira, a change that suggests that cash had taken over as the means of exchange”.',
		held(
			'X-COQ',
			'He abolished payment in cháquira, a change that suggests that cash had taken over as the means of exchange.'
		)
	),
	stated(
		'X-ECQ',
		'X-XSD',
		1604,
		8,
		'D',
		'A string of these beads was worth “un tomín (= un real)”, so eight to the dollar (derived).',
		held('X-ECQ', 'correspondía al valor de un tomín (= un real)')
	),
	stated(
		'X-VER',
		'X-XSD',
		1605,
		88,
		'C',
		'Caracas had pearls pass as money for want of gold, at “onze granos de rrostrillo por un real”, so 88 grains to the dollar (derived).',
		held('X-VER', 'onze granos de rrostrillo por un real')
	),
	valued(
		'X-PYH',
		'X-XSD',
		1799,
		4,
		'D',
		1799,
		'The hollow peso was goods counted at six silver reales by law. By the end of the 18th century two reales was the usual rate, a quarter of the dollar.',
		held('X-PYH', 'un valor en pesos huecos, equivalentes a seis reales de plata')
	),
	valued(
		'X-CRM',
		'X-XSD',
		1817,
		1.5,
		'C',
		1817,
		'Costa Rica used cacao “por carecerse en ella de toda entrada de plata” (since no silver came in). By the end old debts in cacao were settled at three pesos for two.',
		held('X-CRM', 'por carecerse en ella de toda entrada de plata')
	),
	stated(
		'X-CLT',
		'X-CLS',
		1849,
		32,
		'C',
		'In Chiloé “las tablas de alerce” passed as money, in 1842 at four to the real, so 32 to the peso (derived).',
		held('X-CLT', 'El alerce llegó a ser la moneda de la provincia')
	),
	valued(
		'X-BRA',
		'X-PTR',
		1698,
		1 / 1200,
		'C',
		1698,
		'Sugar at a set price could be given for debts “as if it was current money”. The price was set in réis, which went on.',
		held(
			'X-BRA',
			'the creditors will be forced to accept it in payment of debts as if it was current money'
		)
	),
	valued(
		'X-BRK',
		'X-BRS',
		1750,
		1 / 1100,
		'C',
		1750,
		'In Pará cacao was “a moeda corrente do país” (the country’s current money) in 1743. The réis of Brazil went on.',
		held('X-BRK', 'o cacau, que é a moeda corrente do país')
	),
	// British America and the United States.

	valued(
		'X-MDT',
		'X-MDC',
		1775,
		91.67,
		'C',
		1775,
		'“Tobacco was the great currency of Maryland until just before the Revolution.” The pound went on.',
		held('X-MDT', 'Tobacco was the great currency of Maryland until just before the Revolution.')
	),
	valued(
		'X-MAI',
		'X-MAC',
		1686,
		10,
		'C',
		1685,
		'By law corn passed for all debts in Massachusetts unless money or beaver was named. The rule held for over half a century. The pound went on.',
		held('X-MAI', 'corne shall passe for payment of all debts')
	),
	valued(
		'X-BBS',
		'X-BBC',
		1715,
		1.6,
		'C',
		1700,
		'Before the end of the 17th century “coin would appear to have displaced commodities to a considerable extent” in Barbados.',
		held('X-BBS', 'coin would appear to have displaced commodities to a considerable extent')
	),
	valued(
		'X-AGS',
		'X-AGC',
		1746,
		1.015,
		'E',
		1746,
		'Sugar passed “in lieu of Money Sterling” in the Leeward Islands. The islands’ pounds went on; Antigua’s stands for them here.',
		held('X-AGS', 'in lieu of Money Sterling')
	),
	valued(
		'X-NFC',
		'X-NFD',
		1901,
		0.238,
		'C',
		1901,
		'Newfoundland’s fishing people were paid in cod, or in goods against it, long after the island had a dollar. Payment in kind was forbidden in 1944.',
		held('X-NFC', 'the Newfoundland government passed legislation prohibiting payment in kind')
	),
	valued(
		'X-USS',
		'X-SCC',
		1765,
		1.314,
		'C',
		1765,
		'South Carolina’s trading posts took skins by weight “or the same Sum of current Money”, the colony’s pound.',
		held('X-USS', 'or the same Sum of current Money')
	),
	stated(
		'X-USK',
		'USD',
		1811,
		1,
		'C',
		'In the Ohio country “the value of property was estimated in bucks, instead of dollars, or pounds — a buck was valued at one dollar”.',
		held('X-USK', 'a buck was valued at one dollar')
	),
	valued(
		'X-USF',
		'X-NCC',
		1788,
		0.7688,
		'D',
		1785,
		'Franklin lasted “only about four and a half years, ostensibly as a republic, after which North Carolina reassumed full control of the area”.',
		wiki('State of Franklin', 'after which North Carolina reassumed full control of the area')
	),
	stated(
		'X-USH',
		'USD',
		1798,
		2,
		'C',
		'The Creeks’ traders counted in chalks: “100 chalks, or $50”, so two to the dollar (derived).',
		held('X-USH', '100 chalks, or $50')
	),
	stated(
		'X-USM',
		'X-XSD',
		1823,
		20,
		'D',
		'Shell beads passed beside Spanish coin “at the rate of two and a half hand-widths of beads per Spanish real”, so 20 to the dollar (derived).',
		held('X-USM', 'at the rate of two and a half hand-widths of beads per Spanish real')
	),
	stated(
		'X-USY',
		'USD',
		1872,
		1 / 45,
		'D',
		'In 1877 Powers wrote that people on the Klamath would give “$40 or $50 gold for a string”; the middle is taken (derived).',
		held('X-USY', '$40 or $50 gold for a string')
	),
	valued(
		'X-USB',
		'USD',
		1897,
		120,
		'D',
		1897,
		'The Pomo supplied central California with bead money, which passed beside dollars.',
		held('X-USB', 'The Pomo were the principal purveyors of money to central California')
	),
	valued(
		'X-UST',
		'USD',
		1934,
		1.25,
		'D',
		1934,
		'Miners sold company scrip for dollars “at a loss of from 15 to 25 percent and sometimes more”. “Payment in scrip became illegal in 1938”.',
		held('X-UST', 'at a loss of from 15 to 25 percent and sometimes more'),
		wiki('Company scrip', 'payment in scrip became illegal in 1938')
	),
	stated(
		'X-TTS',
		'X-TTC',
		1814,
		20 / 9,
		'C',
		'The dollar here was a cut or whole Spanish dollar counted in Trinidad’s currency: “After 1811, it was worth 9 shillings.” So 2.22 to the pound (derived).',
		wiki('Trinidadian dollar', 'After 1811, it was worth 9 shillings.')
	),
	stated(
		'X-PHK',
		'X-XSD',
		1776,
		2.5,
		'C',
		'Sulu’s Chinese cloths were worth “ten dollars for a bundle of twenty-five”, so 2.5 to the Spanish dollar (derived).',
		held('X-PHK', 'the value at Sooloo is ten dollars for a bundle of twenty-five sealed up')
	),
	stated(
		'X-IDM',
		'X-XSD',
		1820,
		3.25,
		'C',
		'Aceh’s mas were reckoned at four copongs in 1820, “thirteen of which go to a dollar”, so 3.25 to the Spanish dollar (derived).',
		held('X-IDM', 'For a large house was paid two mace')
	),
	// Europe since 1800.
	stated(
		'X-ITQ',
		'X-ITN',
		1813,
		4.4,
		'B',
		'The lira’s coins bear only 1812 and 1813, and the older money “circulated again following the restoration of Bourbon rule”. A decree of the time puts 100,000 ducats at 440,000 lire.',
		held('X-ITQ', 'o di lire 440000')
	),
	valued(
		'X-LBN',
		'GBP',
		1834,
		40,
		'C',
		1834,
		'Robert Owen’s exchange in London counted an hour’s labour at sixpence and called its notes in during 1834.',
		wiki('Labour voucher', 'Labour vouchers (also known as labour cheques, labour notes')
	),
	stated(
		'X-RUN',
		'GBP',
		1919,
		40,
		'B',
		'The northern rouble was issued at 40 to the pound sterling, against pounds held in London, and could be changed for them until 1 November 1919.',
		NORTH_FORTY,
		NORTH_WITHDRAWN
	),
	valued(
		'X-YUL',
		'X-YUF',
		1949,
		0.9111,
		'D',
		1949,
		'“Nel 1949 vennero ritirate le jugolire e nella Zona B entrò in vigore il dinaro”: the lira B was withdrawn and the dinar came in. No rate for the exchange was found in a source that was read.',
		held('X-YUL', 'Nel 1949 vennero ritirate le jugolire e nella Zona B entrò in vigore il dinaro')
	),
	stated(
		'X-XTR',
		'X-AZR',
		1919,
		1,
		'C',
		'The three countries’ own roubles “replaced the Transcaucasian rubles at par”. In trade Azerbaijan’s soon stood 5% lower.',
		wiki('Transcaucasian ruble', 'which replaced the Transcaucasian rubles at par')
	),
	stated(
		'X-XTR',
		'X-AMR',
		1919,
		1,
		'C',
		'Armenia’s rouble “replaced the first Transcaucasian ruble at par”.',
		wiki('Armenian ruble', 'It replaced the first Transcaucasian ruble at par')
	),
	valued(
		'X-ISV',
		'X-DKC',
		1785,
		22.49,
		'C',
		1785,
		'Iceland, under the Danish crown, reckoned homespun in Danish money: in 1785 “1 ríkisdalur spesíe og krónu er 30 álnir”, 30 ells to the dollar coin. The dollar of account was worth less than the coin.',
		book('mal-og-vog', 28, '1 ríkisdalur spesíe og krónu er 30 álnir')
	),
	stated(
		'X-ITK',
		'X-ITC',
		1814,
		1,
		'B',
		'When Napoleon’s kingdom of Italy fell, the duke of Modena left its money system in force (“lasciato in vigore il sistema monetario”). A decree of 1819 “confirmed the prevailing standard”.',
		held('X-ITC', 'ma lasciato in vigore il sistema monetario'),
		held('X-ITC', 'The 1819 coinage decree confirmed the prevailing standard.')
	),
	// Predecessors that the articles on the newer currency name.
	stated(
		'X-XSD',
		'X-ARE',
		1813,
		1 / 8,
		'B',
		'“Spanish colonial reales circulated alone until 1813, when Argentina began issuing its own coins.” Eight reales made the Spanish dollar.',
		wiki(
			'Argentine real',
			'Spanish colonial reales circulated alone until 1813, when Argentina began issuing its own coins.'
		)
	),
	stated(
		'X-XSD',
		'X-COR',
		1820,
		1 / 8,
		'B',
		'“Until 1820, Colombia used the Spanish colonial real”. Eight reales made the Spanish dollar.',
		wiki('Colombian real', 'Until 1820, Colombia used the Spanish colonial real')
	),
	stated(
		'X-XSD',
		'X-PRP',
		1812,
		1,
		'B',
		'The peso’s eight reales “equivalían a ocho reales españoles” (equalled eight Spanish reales), the Spanish dollar. That was its face value; it was issued as paper until 1819.',
		held('X-PRP', 'equivalían a ocho reales españoles')
	),
	stated(
		'X-FRR',
		'X-PMF',
		1890,
		1,
		'C',
		'“Before 1890, the French franc and Canadian dollar both circulated on the islands.” The local franc is taken at par with the French one.',
		wiki(
			'Saint Pierre and Miquelon franc',
			'Before 1890, the French franc and Canadian dollar both circulated on the islands.'
		)
	),
	stated(
		'GBP',
		'X-SBP',
		1899,
		1,
		'B',
		'“Initially, sterling coin circulated, supplemented by local banknotes from 1916.”',
		wiki(
			'Solomon Islands pound',
			'Initially, sterling coin circulated, supplemented by local banknotes from 1916.'
		)
	),
	stated(
		'X-SUB',
		'X-XTU',
		1936,
		1,
		'B',
		'Tuva first “issued overprinted Russian and Soviet banknotes”. The akşa “was equal to the Soviet ruble upon introduction”.',
		wiki('Tuvan akşa', [
			'issued overprinted Russian and Soviet banknotes',
			'was equal to the Soviet ruble upon introduction'
		])
	),
	stated(
		'X-DEG',
		'X-PLF',
		1914,
		1,
		'B',
		'“From 1914 to 1923, Danzig used the German Papiermark and issued several local ‘emergency notes’.” The paper mark followed the gold mark at par.',
		held('X-PLF', 'From 1914 to 1923, Danzig used the German Papiermark')
	),
	stated(
		'X-FRR',
		'X-ITF',
		1805,
		1,
		'B',
		'Lucca took the French franc in 1800. Its own franc had the same value and passed beside it: “Aveva lo stesso valore del franco francese, accanto al quale circolava”.',
		held('X-ITF', 'Aveva lo stesso valore del franco francese, accanto al quale circolava')
	)
];
