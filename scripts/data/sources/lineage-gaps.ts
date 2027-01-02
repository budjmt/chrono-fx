/**
 * Successor links for currencies that had none, and the links that newer entries in the catalogue
 * made possible (R-199, 2027-01-02). All are shown and none converts (`informational`): each
 * currency converts by its own value. Three kinds:
 * - `regional`: the next money of the place, with no changeover and no rate between the two;
 * - `valued`: one gave way to the other, or went on without it, and both have a value in that year;
 * - `stated`: a source gives the rate.
 * lineage.ts adds them to its list. Their quotes are checked with the others (LINEAGE_CITES).
 */
import type { CurrencyId, Tier } from '../../../src/lib/domain/types.js';
import { book, wiki, type Citation } from '../cite.js';
import { NORTH_FORTY, NORTH_WITHDRAWN } from './civil-war-roubles.js';
import { cyb1935 } from './collector-currencies.js';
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
/** `years`: the years of the two values compared, the older currency's first. */
const regional = (
	from: CurrencyId,
	to: CurrencyId,
	date: number,
	ratio: number,
	tier: Tier,
	years: number | [number, number],
	lead: string,
	...cites: Cites
): GapLink => ({
	from,
	to,
	date: iso(date),
	ratio,
	tier,
	regional: true,
	note: `${lead} A regional successor shown for the lineage, not a changeover: no source gives a rate between the two. The ratio compares their values in the app’s data, ${typeof years === 'number' ? `both in ${yr(years)}` : `the older one’s in ${yr(years[0])} and the newer one’s in ${yr(years[1])}`} (derived).`,
	cites
});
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
	note: `${lead} The ratio is the two units’ values in the app’s data for ${yr(year)} (derived). ${OWN}`,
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
	stated(
		'X-XOX',
		'X-XAR',
		-593,
		1 / 5,
		'D',
		'Homer and Draco’s laws count in oxen. Solon’s laws already have prices in drachmas: five “was the price of an ox”, says Plutarch, after Demetrius of Phalerum. The app’s Athenian coins begin later, about 545 BCE.',
		held('X-XOX', 'was the price of an ox')
	),
	regional(
		'X-XMK',
		'X-XAL',
		-334,
		0.3035,
		'D',
		[-335, -334],
		'Philip II’s silver staters gave way under his son to coins of Athens’ weight: “Alexander the Great also minted on the Attic standard during his reign.”',
		held('X-XAL', 'Alexander the Great also minted on the Attic standard during his reign.')
	),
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
	regional(
		'X-XRB',
		'X-XRD',
		-210,
		0.01673,
		'E',
		[-429, -210],
		'Rome turned its fines in oxen and sheep into bronze: by the Aternian law a sheep was ten pieces of brass and cattle “a hundred apiece”. The app has no entry for the bronze, so the line goes on with the silver denarius.',
		held('X-XRB', 'of the cattle at a hundred apiece')
	),
	regional(
		'X-XNB',
		'X-XRD',
		106,
		1.6,
		'D',
		[70, 106],
		'The Nabataean kingdom “remained an independent political entity” until “it was annexed in AD 106 by the Roman Empire”.',
		wiki('Nabataean Kingdom', 'it was annexed in AD 106 by the Roman Empire')
	),
	regional(
		'X-CNO',
		'X-CNW',
		-117,
		1.093,
		'E',
		[-185, -79],
		'The ban liang went on “under the Western Han dynasty until they were finally replaced by the Wu Zhu cash coins in 118 BC”. The app’s Chinese cash begins with the Wu Zhu.',
		wiki('Banliang', 'until they were finally replaced by the Wu Zhu cash coins in 118 BC')
	),
	regional(
		'X-YES',
		'X-YEH',
		1,
		0.4012,
		'E',
		[-66, 1],
		'South Arabia’s silver passed from Saba and Qataban to the kings of Himyar, whose early coins bear “a crude image of Emperor Augustus”.',
		held('X-YEH', 'an extensive issue of coins bearing a crude image of Emperor Augustus')
	),
	regional(
		'X-YEH',
		'X-ETA',
		270,
		13.41,
		'E',
		[199, 270],
		'Aksum, across the Red Sea, began to strike gold about 270. It is the next coin in the app for Yemen.',
		wiki('Aksumite currency', 'from the reign of King Endybis around AD 270')
	),
	regional(
		'X-XBR',
		'X-ETA',
		270,
		5.362,
		'E',
		[269, 270],
		'Aksum used brass “in cut pieces instead of coin” in the first century. It began to strike its own coins about 270.',
		held('X-XBR', 'in cut pieces instead of coin'),
		wiki('Aksumite currency', 'from the reign of King Endybis around AD 270')
	),
	regional(
		'X-AFB',
		'X-XIG',
		-125,
		0.6076,
		'D',
		[-199, -125],
		'The Greek kings of Bactria were followed south of the Hindu Kush by “their successors the Indo-Greeks”.',
		held('X-AFB', 'their successors the Indo-Greeks')
	),
	regional(
		'X-AFB',
		'X-XYU',
		-126,
		3.199,
		'D',
		[-199, 1],
		'The Yuezhi, who took Bactria from its Greek kings, went on copying the kings’ coins.',
		held('X-XYU', 'As they had done in Bactria with their copying of Greco-Bactrian coinage')
	),
	regional(
		'X-XYU',
		'X-INK',
		95,
		6.237,
		'D',
		[29, 95],
		'The Yuezhi’s copied coins ran on “up to around 40 AD, when the design blends into the coinage of the Kushan king Kujula Kadphises”. The gold dinara came under a later Kushan king.',
		held('X-XYU', 'the design blends into the coinage of the Kushan king Kujula Kadphises')
	),
	regional(
		'X-XIG',
		'X-XIS',
		-57,
		3.918,
		'D',
		[-77, -50],
		'The Indo-Scythians spread “over the north-western subcontinent, conquering the Indo-Greeks and other local peoples”.',
		wiki('Indo-Scythians', 'conquering the Indo-Greeks and other local peoples')
	),
	regional(
		'X-XIS',
		'X-INK',
		95,
		8.381,
		'D',
		[-34, 95],
		'The Indo-Scythians of the north-west were “apparently subjugated by the Kushan Empire”.',
		wiki('Indo-Scythians', 'apparently subjugated by the Kushan Empire')
	),
	regional(
		'X-INA',
		'X-XIG',
		-125,
		0.7424,
		'D',
		-125,
		'In the north-west the Indo-Greek king Apollodotus I struck square coins “reflecting the shape of the Mauryan karshapanas”.',
		held('X-XIG', 'a square format coin reflecting the shape of the Mauryan karshapanas')
	),
	regional(
		'X-INA',
		'X-XWS',
		43,
		0.58,
		'D',
		[0, 43],
		'In western India the Satraps’ lighter silver coins took over the old name: they too were “called ‘kārṣāpaṇas’”.',
		held('X-XWS', 'these silver coins, though called ‘kārṣāpaṇas,’ only weigh from 34 to 36 grains')
	),
	regional(
		'X-XWS',
		'X-ING',
		409,
		53.84,
		'E',
		409,
		'The last of the Western Satraps “was defeated by the Gupta emperor Chandragupta II”, who took their lands.',
		wiki('Indo-Scythians', 'was defeated by the Gupta emperor Chandragupta II')
	),
	regional(
		'X-XWS',
		'X-INZ',
		550,
		0.9818,
		'E',
		[409, 550],
		'The silver coin of the Kalachuri king Krishnaraja, found “from Rajasthan in north to Satara district in the south”, is the next silver coin in the app for western India.',
		held('X-INZ', 'from Rajasthan in north to Satara district in the south')
	),
	regional(
		'X-INZ',
		'X-INV',
		750,
		0.9738,
		'E',
		[711, 750],
		'Krishnaraja’s coins were still used in 711. The Pratiharas’ dramma is the next silver coin in the app for western India.',
		held(
			'X-INZ',
			'These coins seem to have remained in circulation for nearly 150 years after his death'
		)
	),
	regional(
		'X-XRD',
		'X-XRN',
		395,
		5721,
		'D',
		[388, 395],
		'After the denarius was no longer struck “it continued to be used as a unit of account”. The app goes on with the nummus, “the lowest denomination of Byzantine coinage”.',
		wiki('Denarius', 'it continued to be used as a unit of account'),
		held('X-XRN', 'forming the lowest denomination of Byzantine coinage')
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
		'The sceat was probably called a penny too, “much like their successor silver coins”. The ratio compares the sceat of 760 CE with the penny of 765 CE, by their values in the app’s data (derived).',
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
	regional(
		'X-XFD',
		'X-DEO',
		962,
		0.8586,
		'D',
		[877, 983],
		'In Germany the mints’ own pfennigs followed the single penny of Charlemagne’s empire: they “began to appear in the 10th century after the period of the supra-regional pfennigs”.',
		wiki(
			'Regional pfennig',
			'began to appear in the 10th century after the period of the supra-regional pfennigs'
		)
	),
	regional(
		'X-DEO',
		'X-DEF',
		1400,
		0.1571,
		'D',
		[1050, 1349],
		'The medieval pfennig “basically remained a state coin of only regional significance”. The app follows one of these on, Frankfurt’s.',
		wiki('Regional pfennig', 'which basically remained a state coin of only regional')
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
	regional(
		'X-HUA',
		'X-HUD',
		1325,
		135.6,
		'D',
		[1116, 1325],
		'Hungary’s gold florin “was used from 1325 under Charles Robert”.',
		held('X-HUD', 'was used from 1325 under Charles Robert')
	),
	regional(
		'X-NOP',
		'X-DKM',
		1387,
		112.6,
		'D',
		[1066, 1424],
		'“Margaret became regent of Denmark and Norway when Olaf died in 1387”. The two later shared a coinage, “dansk-norsk mynt”.',
		wiki('Kalmar Union', 'Margaret became regent of Denmark and Norway when Olaf died in 1387'),
		held('X-DKM', 'Forholdet mellom lybsk og dansk-norsk mynt')
	),
	regional(
		'X-RSM',
		'X-OTA',
		1459,
		0.8925,
		'D',
		[1345, 1459],
		'Serbia’s rulers struck dinars until the fall of 1459. “Following the Ottoman conquest, different foreign currencies were used up to the mid-19th century.”',
		wiki(
			'Serbian dinar',
			'Following the Ottoman conquest, different foreign currencies were used up to the mid-19th century.'
		)
	),
	regional(
		'X-XRP',
		'X-AHG',
		1808,
		2.712,
		'D',
		1808,
		'The perpera was struck until 1803. The republic was “formally annexed by the Napoleonic Kingdom of Italy in 1808”. The Austrian gulden is the nearest later money in the app; the French years between are left out.',
		wiki('Republic of Ragusa', 'formally annexed by the Napoleonic Kingdom of Italy in 1808'),
		held('X-XRP', 'It was minted between 1683 and 1803')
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
	regional(
		'X-XGH',
		'X-UAC',
		1441,
		0.4314,
		'D',
		[1410, 1480],
		'The Crimean khanate struck its own money from early on: “The first known silver coin minted by the Crimean khans goes back to 1441–42.”',
		held('X-UAC', 'The first known silver coin minted by the Crimean khans goes back to 1441–42.')
	),
	regional(
		'X-UAC',
		'X-RUE',
		1774,
		251.5,
		'E',
		[1570, 1774],
		'“In 1783, the khanate was annexed by the Russian Empire.” The app’s akçe stops in 1774.',
		wiki('Crimean Khanate', 'In 1783, the khanate was annexed by the Russian Empire.'),
		held('X-UAC', 'until 1774, issuing coins with the names of the Crimean khans')
	),
	valued(
		'X-XKS',
		'X-RUE',
		1847,
		0.5806,
		'E',
		1827,
		'The Kazakhs counted prices in sheep, “вместо денег” (instead of money). They traded at Russia’s border markets, and the app goes on with the rouble.',
		held('X-XKS', 'Овца служит ему для определения цены вещам вместо денег')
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
	regional(
		'X-XEK',
		'X-XMD',
		1271,
		1.462,
		'E',
		[1068, 1271],
		'In 1271 Mas‘ūd Beg “led a currency reform in Central Asia, minting coins with a high percentage of silver”.',
		held(
			'X-XMD',
			'led a currency reform in Central Asia, minting coins with a high percentage of silver'
		)
	),
	stated(
		'X-XMD',
		'X-XKB',
		1318,
		4.762,
		'D',
		'The Chagatai khan Kebek reformed the coinage again, with a dinar “equivalent to six smaller silver coins (dirhams) with a new weight”. The ratio compares the older dirham of 1317 with the dinar of 1318, by their values in the app’s data (derived).',
		held('X-XKB', 'equivalent to six smaller silver coins (dirhams) with a new weight')
	),
	regional(
		'X-XKB',
		'X-XTT',
		1392,
		0.775,
		'D',
		[1326, 1392],
		'“In 1392–94, Timur introduced a silver denomination called the tanga across most of his growing realm”. “From 1363, the Chagatais progressively lost Transoxiana to the Timurids.”',
		wiki('Chagatai Khanate', 'the Chagatais progressively lost Transoxiana to the Timurids'),
		held('X-XTT', 'In 1392–94, Timur introduced a silver denomination called the tanga')
	),
	regional(
		'X-XAD',
		'X-XIK',
		1297,
		0.2977,
		'D',
		[1258, 1297],
		'The Mongol Il-khans kept the dinar’s name for something else: “the dinar, formerly a gold coin of 4.25 grams, was defined as six silver dirhams”.',
		held(
			'X-XIK',
			'the dinar, formerly a gold coin of 4.25 grams, was defined as six silver dirhams'
		)
	),
	regional(
		'X-XIK',
		'X-XTT',
		1392,
		1.513,
		'D',
		[1346, 1392],
		'Timur’s tanga followed in Iran: he “introduced a silver denomination called the tanga across most of his growing realm”.',
		held('X-XTT', 'In 1392–94, Timur introduced a silver denomination called the tanga')
	),
	regional(
		'X-XTT',
		'X-IRT',
		1501,
		416.1,
		'D',
		[1507, 1552],
		'In Iran the Safavids followed: the country “was ruled by the Safavid dynasty from 1501”. Large sums were counted in tūmāns.',
		wiki('Safavid Iran', 'It was ruled by the Safavid dynasty from 1501 to 1736'),
		held('X-IRT', 'worth fifty Abassis')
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
	regional(
		'X-XSH',
		'X-UZB',
		1785,
		3.395,
		'D',
		[1758, 1785],
		'In Bukhara the coin was reformed in 1785: “No subsequent ruler managed to repeat this achievement until 1785”.',
		held('X-XSH', 'No subsequent ruler managed to repeat this achievement until 1785')
	),
	regional(
		'X-XSH',
		'X-UZQ',
		1813,
		0.504,
		'D',
		[1758, 1813],
		'The khanate of Kokand, founded in 1709, had its own tenga: “The tenga was the currency of Kokand until 1876.”',
		wiki('Kokand tenga', 'The tenga was the currency of Kokand until 1876.'),
		wiki('Khanate of Kokand', 'thus starting the Khanate of Kokand')
	),
	regional(
		'X-XSH',
		'X-UZV',
		1819,
		2.706,
		'D',
		[1758, 1819],
		'In Khiva too “the standard of money” was the silver tenga.',
		held('X-UZV', 'The standard of money in Khiva is the silver kokan, or tenga')
	),
	// India, Ceylon and Burma.
	regional(
		'X-AFS',
		'X-PKJ',
		1031,
		0.2969,
		'E',
		[1001, 1031],
		'The Ghaznavids, who conquered the Shahis, kept their coin: “the Bull and Horseman types were continued by the Ghaznivide conquerors”.',
		held('X-PKJ', 'the Bull and Horseman types were continued by the Ghaznivide conquerors')
	),
	regional(
		'X-PKJ',
		'X-IND',
		1186,
		5.729,
		'E',
		1186,
		'The same coin type was “simultaneously issued by Ghaznavids, Tomaras and Chauhans from different mints”. The app follows Delhi’s on.',
		held('X-PKJ', 'simultaneously issued by Ghaznavids, Tomaras and Chauhans from different mints')
	),
	regional(
		'X-INU',
		'X-INY',
		1351,
		0.9214,
		'D',
		[1351, 1510],
		'Vijayanagara’s gold coin kept the name: “The Varaha was also called the Honnu, Gadyana or a Ponnu”.',
		wiki('Vijayanagara coinage', 'The Varaha was also called the Honnu, Gadyana or a Ponnu')
	),
	valued(
		'X-INQ',
		'X-INM',
		1818,
		0.9949,
		'D',
		1818,
		'In 1818 Madras struck a new standard rupee in place of the pagoda and the Arcot rupee. The app counts it with the rupees struck in the Mughal emperors’ names until 1835.',
		held(
			'X-INQ',
			'proclamation was issued in Madras giving currency to the new standard coin, in lieu of the gold pagoda'
		)
	),
	regional(
		'X-XKH',
		'X-LKR',
		1785,
		0.6914,
		'E',
		[1017, 1785],
		'Coins like the kahavanu were struck for Vijayabahu, who reigned until 1110. The app has no money of Sri Lanka between them and the rix-dollar, which “derived from the Dutch rijksdaalder and stuiver”.',
		wiki('Ceylonese rixdollar', 'The currency derived from the Dutch rijksdaalder and stuiver')
	),
	regional(
		'X-MMP',
		'X-XGZ',
		1512,
		1.481,
		'E',
		[832, 1512],
		'The app has no money of Burma between the Pyu cities’ silver coins and the ganza, lumps of copper, tin and lead, the current money of Pegu about 1512.',
		held('X-XGZ', 'is called Gansa or Ganza, which is made of Copper and Lead')
	),
	regional(
		'X-XGZ',
		'X-MMS',
		1752,
		0.664,
		'E',
		[1569, 1752],
		'Ganza still passed “all over the Pegu Dominions for Money” in 1727. Silver by weight is the next money in the app there, from 1752; it was “the medium of their transactions” a century later.',
		held('X-XGZ', 'plenty of ganse lead, which passeth all over the Pegu Dominions for Money'),
		held('X-MMS', 'the medium of their transactions')
	),
	regional(
		'X-MMA',
		'X-MMS',
		1784,
		1.438,
		'D',
		1784,
		'Arakan had its own coins until “it was conquered by the Konbaung dynasty of Burma” in 1785.',
		wiki('Kingdom of Mrauk U', 'it was conquered by the Konbaung dynasty of Burma')
	),
	// China, Mongolia, Korea and Japan.
	regional(
		'X-XSK',
		'X-CNW',
		1149,
		0.0004229,
		'E',
		[838, 1149],
		'Coins took the place of silk and other cloth: in eastern Japan, “until the twelfth and thirteenth centuries silk and cloth had circulated as currency”.',
		held(
			'X-XSK',
			'until the twelfth and thirteenth centuries silk and cloth had circulated as currency'
		)
	),
	regional(
		'X-CNQ',
		'X-CNH',
		1256,
		2.674,
		'E',
		1210,
		'In 1256 a reform “replaced the leftover Jiaozi banknotes and remaining iron cash coins with the Huizi”.',
		wiki(
			'Jiaozi (currency)',
			'a currency reform replaced the leftover Jiaozi banknotes and remaining iron cash coins with the Huizi'
		)
	),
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
	regional(
		'X-XBD',
		'X-CNL',
		1699,
		0.13,
		'D',
		[1571, 1699],
		'Mongols counted wealth in head of livestock. The app’s last value is of 1699, and the silver tael of the Qing is the next money there.',
		held('X-XBD', 'Bodo is both an economic and financial term acting as universal equivalent')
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
	regional(
		'X-KRC',
		'X-KRJ',
		1633,
		0.9942,
		'D',
		[1391, 1894],
		'Cloth was “the most widely used currency for everyday transactions” in the Goryeo period. Lasting coins came in 1633, with an order “to manufacture a copper coin, circular in form”.',
		held('X-KRJ', 'to manufacture a copper coin, circular in form'),
		held('X-KRC', 'the most widely used currency for everyday transactions')
	),
	regional(
		'X-JPK',
		'X-JPC',
		1336,
		0.3823,
		'E',
		[722, 1336],
		'By the end of the 10th century Japan had given up its own coins, “with the return to rice as a currency medium”. Coins became a common means of exchange “when the Japanese started importing Chinese coins”. The app’s mon begins in 1336.',
		wiki('Japanese mon (currency)', 'when the Japanese started importing Chinese coins'),
		held('X-JPK', 'with the return to rice as a currency medium')
	),
	valued(
		'X-JPS',
		'X-JPR',
		1866,
		0.4375,
		'D',
		1866,
		'The shogun’s retainers had their stipends set in rice and partly paid in gold, at a posted price. The app’s rice stipends end in 1866; gold ryō went on until 1871.',
		held('X-JPS', '旗本・御家人の俸禄米を金で支給する際の公定換算値段')
	),
	stated(
		'X-CNK',
		'X-CNC',
		1930,
		1 / 1.5,
		'B',
		'“In 1930 the Customs gold unit was adopted for the payment of duties”. Old duties were turned into the new unit at 1.50 to a Haikwan tael from 1 February, and at 1.75 from 16 March. That converted the tariff; the two were not exchanged as money. The app’s tael ends in 1933.',
		cyb1935(166, 'on the basis of Haikwan tael one equal 1.50 of the new unit'),
		held('X-CNK', 'In 1930 the Customs gold unit was adopted for the payment of duties')
	),
	// South-east Asia.
	regional(
		'X-KHM',
		'X-KHT',
		1847,
		7.306,
		'D',
		[1720, 1847],
		'Ang Duong’s coins were the last that the Cambodians struck before the French protectorate. The app has no value for the small silver mas after 1720.',
		held(
			'X-KHT',
			'la dernière exécutée par les Cambodgiens avant l’établissement du Protectorat français'
		)
	),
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
	{
		from: 'X-IDS',
		to: 'X-IDM',
		date: '1530',
		ratio: 1,
		tier: 'E',
		regional: true,
		note: 'The mas of Aceh, Pasai’s neighbour, was a small gold coin too, and is the next one in the app for the north of Sumatra. A regional successor shown for the lineage, not a changeover: no source gives a rate between the two, and the app has no year with a value for both. The ratio is nominal.',
		cites: [held('X-IDM', 'That of Gold is named a Mas')]
	},
	regional(
		'X-XMA',
		'X-IDG',
		1602,
		4.462,
		'D',
		[899, 1608],
		'Java’s silver coins “lasted from the early 9th until the 14th century”. The Dutch company’s guilder is the next money in the app there.',
		held('X-XMA', 'The silver coins lasted from the early 9th until the 14th century.')
	),
	stated(
		'X-IDC',
		'X-IDG',
		1669,
		1,
		'C',
		'The app’s mas of Makassar ends in 1669. The Dutch took it “for a Florin of our Money”.',
		held('X-IDC', 'the Hollanders take it for a Florin of our Money')
	),
	// Africa and Arabia.
	regional(
		'X-XDH',
		'X-XCO',
		772,
		0.899,
		'D',
		[750, 772],
		'In Spain the Umayyads of Córdoba went on striking dirhams.',
		held('X-XCO', 'The economy of al-Andalus had been monetized by the end of the 8th century')
	),
	regional(
		'X-XCO',
		'X-XAM',
		1058,
		22.64,
		'E',
		[1013, 1058],
		'The app’s dirham of Córdoba ends in 1031. The Almoravids, whose rule reached Spain from the Maghreb, struck gold dinars.',
		wiki(
			'Almoravid dinar',
			'a gold dinar coin minted under the Almoravid dynasty in the Maghreb and Iberia'
		)
	),
	regional(
		'X-XAK',
		'X-XHF',
		1269,
		2.099,
		'D',
		1249,
		'In the Maghreb the Marinids and the Hafsids followed the Almohads. At Fez the Marinids struck “full-fledged dinars” “like Almohad Dobla”.',
		held('X-XHF', 'like Almohad Dobla, full-fledged dinars')
	),
	regional(
		'X-XHF',
		'X-MAM',
		1672,
		0.6595,
		'D',
		[1488, 1690],
		'In Morocco the next unit in the app is the mithqal of the Alawi sultans, ten of their dirhams.',
		held(
			'X-MAM',
			'The standard dirham was introduced as well as its tenfold equivalent, the Mithqal.'
		)
	),
	regional(
		'X-XHF',
		'X-TNR',
		1847,
		0.05641,
		'D',
		[1488, 1855],
		'The dinar was the Hafsids’ coin at Tunis. The Tunisian rial is the next money in the app there.',
		wiki('Tunisian rial', 'was the currency of Tunisia until 1891')
	),
	regional(
		'X-XHF',
		'X-DZB',
		1822,
		0.1677,
		'D',
		[1488, 1822],
		'The app has no money of Algiers between the Hafsid and Marinid dinar and the budju.',
		wiki('Algerian budju', 'was the currency of Algeria until 1848')
	),
	regional(
		'X-XAH',
		'X-YER',
		1236,
		0.6219,
		'D',
		[999, 1236],
		'The Rasulid sultans of Yemen struck dirhams like the caliphs’, at “4 or 5 mints simultaneously”.',
		held('X-YER', 'The Rasulids normally operated 4 or 5 mints simultaneously.')
	),
	regional(
		'X-YER',
		'X-YEM',
		1924,
		12.64,
		'D',
		[1458, 1924],
		'The Rasulids “ruled Yemen from 1229 to 1454”. The next money of Yemen’s own in the app is the riyal of its 20th-century kingdom; the Maria Theresa thaler was used there before it.',
		wiki('Rasulid dynasty', 'who ruled Yemen from 1229 to 1454'),
		wiki('Maria Theresa thaler', 'was also formerly the currency of the Hejaz, Yemen')
	),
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
	regional(
		'X-NGK',
		'X-XWP',
		1912,
		2818,
		'D',
		[1852, 1912],
		'Cotton strips were still asked for in Bornu in the 1850s. The coins of the West African Currency Board are the next money in the app there.',
		held('X-NGK', 'wanted gábagá, or cotton stripes')
	),
	regional(
		'X-TDT',
		'X-FRR',
		1885,
		1.254,
		'D',
		1874,
		'Cloth strips were Wadai’s money in the 1870s. The franc is the next money in the app there.',
		held('X-TDT', '4 Teqäqi oder den Werth derselben')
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
		'X-AOZ',
		'X-AOM',
		1782,
		20,
		'C',
		1782,
		'The Portuguese counted the shells in réis. The app’s Angolan real begins in 1750 and went on after them.',
		held('X-AOZ', 'for use as currency in the Kingdom of Kongo')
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
	regional(
		'X-UGC',
		'X-KER',
		1906,
		901.6,
		'C',
		[1905, 1906],
		'The British ruled that “cowries would cease to be accepted for the payment of taxes”. Rupees took their place.',
		held('X-UGC', 'cowries would cease to be accepted for the payment of taxes')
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
	regional(
		'X-XDF',
		'X-EGQ',
		1876,
		0.2227,
		'D',
		[1811, 1876],
		'The app’s last year for the cloth is under Egyptian rule, and Egypt’s piastre is the next money.',
		held('X-XDF', 'Quatre toukkiyéh de chykéh valent un talari')
	),
	valued(
		'X-SDM',
		'EGP',
		1898,
		56.19,
		'D',
		1898,
		'The Mahdist dollar ends in 1898 with the state that struck it. Egypt’s pound is the next money in the app there.',
		held('X-SDM', 'the last dollar, coined by the Khalifa about a year ago')
	),
	valued(
		'X-LRL',
		'GBP',
		1907,
		8.833,
		'D',
		1907,
		'The dollar circulated “until 1907, when Liberia adopted the British West African pound, which was pegged to sterling”. The app has that pound from 1912, so the link goes to sterling.',
		wiki(
			'Liberian dollar',
			'until 1907, when Liberia adopted the British West African pound, which was pegged to sterling'
		)
	),
	stated(
		'X-SOL',
		'X-EAS',
		1941,
		24,
		'B',
		'“In 1941, as a result of World War II, Britain regained control and introduced the shilling, at a rate of 1 shilling to 24 Lire.” That was the occupiers’ rate; before the war the lira was worth about six times as much.',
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
		'X-MXQ',
		'X-XSD',
		1554,
		6.325,
		'E',
		1554,
		'Cloaks were counted in cacao beans, and the beans passed at a rate to the Spanish real after the conquest. The app’s last value for a cloak is of 1554.',
		held('X-MXQ', 'The value of one small cape was one hundred cacao beans')
	),
	valued(
		'X-COT',
		'X-XSD',
		1603,
		0.4187,
		'D',
		1603,
		'Cotton cloths did the work of money “en un espacio de escasez de metálico” (where coin was scarce). The app’s last year for them is 1603.',
		held('X-COT', 'en un espacio de escasez de metálico')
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
	valued(
		'X-BOC',
		'X-XSD',
		1649,
		0.1815,
		'D',
		1649,
		'Coca served as money beside silver at Potosí, a silver town. 1649 is the last price the app has for it.',
		held('X-BOC', 'En el Perú sirve de lo mismo la coca')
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
	regional(
		'X-BRP',
		'X-BRS',
		1749,
		0.01033,
		'D',
		[1741, 1747],
		'Cloth was called the only money of Maranhão, “única moeda instituída no Estado”. The réis of Brazil are the next money in the app there.',
		held('X-BRP', 'única moeda instituída no Estado')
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
		'X-VAT',
		'X-VAC',
		1788,
		78.43,
		'D',
		1788,
		'Tobacco could be used “as legal tender” beside Virginia’s pound. The app’s last price for it is of 1788; the pound went on to 1793.',
		held('X-VAT', 'intended for export or for use as legal tender')
	),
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
		'X-MBV',
		'CAD',
		1908,
		3.001,
		'D',
		1908,
		'The Hudson’s Bay Company counted in beaver skins. The app’s last value for one is of 1908, in Canadian dollars.',
		wiki('Made beaver', "The made beaver was a unit of account used in the Hudson's Bay Company")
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
		'X-USL',
		'USD',
		1807,
		3.18,
		'C',
		1805,
		'Upper Louisiana used skins for want of coin. The app’s last rate is of 1805, under the United States, and the dollar went on.',
		held(
			'X-USL',
			'consider peltry as the medium of trade, and as a legal tender in the payment of debts'
		)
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
	regional(
		'X-TTB',
		'X-TTC',
		1814,
		1.732,
		'D',
		1814,
		'Tobago’s dollar, of 11 bits of nine pence, ended in 1814. The app has no pound of Tobago; Trinidad’s is the nearest.',
		wiki('Tobagonian dollar', 'The dollar was subdivided into 11 bits, each of nine pence.')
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
