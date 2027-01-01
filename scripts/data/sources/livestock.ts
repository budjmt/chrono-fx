/**
 * A sheep, a head of cattle and a horse, the goods that the methods "in sheep", "in cattle" and "in horses"
 * keep (R-166; agreed by the user on 2026-12-28): they link moneys that no rate or grain price does. No price
 * held for the whole world, so each keeps to its own place and years, and none is joined to another. The
 * evidence, and the prices left out, are in docs/research/m0-data-sources.md, "Livestock as a measure".
 */
import type { Currency, Tier, Year } from '../../../src/lib/domain/types.js';
import { book, citeText, doc, read, type Citation } from '../cite.js';
import { ATHENS_CATTLE, ATHENS_CATTLE_SOURCE } from './athens-cattle.js';
import { RIPUARIAN_OX, SAME_CATTLE, type SameAnimal } from './cattle-money.js';
import type { AncientAnchor, AncientSeries } from './ancient.js';
import { TROY_OUNCE, type BullionRatio } from './bullion.js';
import { LISTED } from './older-money.js';

export const LIVESTOCK: Currency[] = [
	{
		id: 'X-XOV',
		name: 'Sheep (a head)',
		aliases: ['sheep', 'ewe', 'wether', 'mutton', 'livestock', 'овца', 'баран', '羊'],
		minorUnits: 2,
		issuers: [],
		region: 'international',
		// No sign of its own: a sheep (Noto Emoji; drawn by the app's font).
		symbol: '🐑',
		symbolSource: 'emoji',
		kind: 'other'
	},
	{
		id: 'X-XCT',
		name: 'Cattle (a head)',
		aliases: ['cattle', 'cow', 'ox', 'bull', 'beef', 'livestock', 'корова', 'вол', '牛'],
		minorUnits: 2,
		issuers: [],
		region: 'international',
		// No sign of its own: a cow (Noto Emoji; drawn by the app's font).
		symbol: '🐄',
		symbolSource: 'emoji',
		kind: 'other'
	},
	{
		id: 'X-XHO',
		name: 'Horse (a head)',
		aliases: ['horse', 'mare', 'pony', 'livestock', 'лошадь', 'конь', '馬', '马'],
		minorUnits: 2,
		issuers: [],
		region: 'international',
		// No sign of its own: a horse (Noto Emoji; drawn by the app's font).
		symbol: '🐎',
		symbolSource: 'emoji',
		kind: 'other'
	}
];

interface Price {
	years: [Year, Year];
	/** What one animal cost, in `hub`; in grams of silver without one. */
	each: number;
	low?: number;
	high?: number;
	hub?: string;
	/** Beside another price of the time: read only against its own hub (SeriesAnchor.ownHub). */
	own?: true;
	tier: Tier;
	source: string;
	how: string;
	cites: Citation[];
}

/** Grams in a Roman pound. */
const ROMAN_POUND = 322.8;

const HITTITE = (quote: string | string[]) =>
	read(
		'Hititlerde Gündelik Hayata Dair İktisadi İlişkiler (DergiPark), with the prices of the Hittite laws',
		'https://dergipark.org.tr/en/download/article-file/782107',
		quote
	);
const HITTITE_LAWS = read(
	'The Code of the Nesilim, §§ 178–180, in an older translation, which counts in half-shekels (Fordham)',
	'https://sourcebooks.web.fordham.edu/ancient/1650nesilim.asp',
	'a great cow costs seven half-shekels of silver, a sheep one half-shekel of silver'
);
export const PRAVDA = (quote: string | string[]) =>
	read(
		'Klyuchevsky, Русская Правда (Russian Wikisource)',
		'https://ru.wikisource.org/wiki/Русская_Правда_(Ключевский)',
		quote
	);
const JUYAN = read(
	'An essay on the price of horses under the Han, with the Juyan slips (Jianshu)',
	'https://www.jianshu.com/p/2dffb3a89d20',
	['其中马匹价值4000钱', '一匹驿马赔了7000钱']
);
const HAN_SHEEP = read(
	'An essay on the price of meat under the Han, with the frontier’s slips (Jianshu)',
	'https://www.jianshu.com/p/650e7b9fa3be',
	'羊，有卖250钱的，也有卖900、975、1000钱的，但不是肉价'
);
const DING = read(
	'Ding Juntao, on the silk and horse trade of the Tang and the Uyghurs (Sohu)',
	'https://www.sohu.com/a/618783254_121124715',
	'每马15到20绢，则可以换得铜钱6 900文到9 200文'
);
export const BATTUTA = read(
	'Ibn Battuta, Travels, in Tiesenhausen’s translation of 1884 (Vostlit)',
	'https://www.vostlit.info/Texts/rus5/Battuta_2/text1.phtml?id=12573',
	'отличному коню цена 50 или 60 дирхемов тамошних'
);
export const TREPAVLOV = read(
	'V. V. Trepavlov, on the Nogais’ horse trade with Russia (2000)',
	'https://www.reenactor.ru/ARH/PDF/Trepavlov.pdf',
	'в первой половине XVI в. составляла 1,5-2 руб.'
);

const TREPAVLOV_HORDE = read(
	'V. V. Trepavlov, История Ногайской Орды, 2nd ed. (Kazan, 2016), p. 529',
	'https://iriran.ru/publications/2602',
	['московским товаром семь сот овец платьем и рухлядью', 'того товару куплено на тритцать рублев']
);

const EDICT = (...quote: string[]) =>
	read(
		'Diocletian’s edict on maximum prices, chapters 30 and 32, in translation (University of Bergen)',
		'https://kark.uib.no/antikk/dias/priceedict.pdf',
		[...quote, 'Refined silver of the first quality 1 lb 6.000']
	);
export const CURTLER = (quote: string | string[]) =>
	read(
		'W. H. R. Curtler, A Short History of English Agriculture (1909), chapter I',
		'https://www.gutenberg.org/files/16594/16594-h/16594-h.htm',
		quote
	);
const FITCH = read(
	'R. Fitch, Meat and Status, Table 6, after J. E. Thorold Rogers',
	'https://tudorcook.co.uk/blog/wp-content/uploads/2016/01/Meat-and-Status-R-Fitch-Final-V2.pdf',
	'Medieval and early post medieval decennial average cost of animals purchased live, in pence (d).'
);
// Read on the page: its table and its notes are not in the text that the check of Wikipedia's quotes sees.
const KHALJI = (quote: string | string[]) =>
	read(
		'Wikipedia, “Market reforms of Alauddin Khalji”, after Barani',
		'https://en.wikipedia.org/wiki/Market_reforms_of_Alauddin_Khalji',
		quote
	);
const KIEL = read(
	'M. Kiel (1987), p. 118, after Hans Dernschwam and Tony Greenwood',
	'https://isamveri.org/pdfsbv/D007414K/1987/1987_KIELM.pdf',
	[
		'the price for one sheep in 1555 was 24 to 26',
		'the average price for sheep around 1570, namely 28 akçe'
	]
);
/** The Heidelberg catalogue's Greek text of a papyrus, read 2027-01-01 (R-187). */
const PAPYRUS = (name: string, hgv: number, quote: string) =>
	read(
		`${name}, in the Heidelberger Gesamtverzeichnis der griechischen Papyrusurkunden Ägyptens`,
		`https://aquila.zaw.uni-heidelberg.de/hgv/${hgv}`,
		quote
	);
const DELOS_CATTLE = read(
	'Pritchett, W. K. (1956). The Attic Stelai, Part II. Hesperia, 25, p. 257',
	'https://www.ascsa.edu.gr/uploads/media/hesperia/147037.pdf',
	'Other Delian prices of the period 190-169 vary from 70 to 120 drachmas.'
);
const CAPE = read(
	'Cape Historical Data Repository, version 1.2 (Walters, Schoots and Fourie 2026), prices at estate auctions',
	'https://github.com/leapstellenbosch/cape-historical-data',
	'CC BY 4.0'
);

/** Pence, by decade: the mean of an ox and a cow to 1400, then an ox, as cows were too few to average. */
const ENGLAND_SHEEP: [Year, Year, number][] = [
	[1263, 1270, 17],
	[1271, 1280, 17.75],
	[1281, 1290, 23],
	[1291, 1300, 22.5],
	[1301, 1310, 21.75],
	[1311, 1320, 26.25],
	[1321, 1330, 25.25],
	[1331, 1340, 20],
	[1341, 1350, 20.5],
	[1351, 1360, 25.75],
	[1361, 1370, 27],
	[1371, 1380, 26.75],
	[1381, 1390, 21.75],
	[1391, 1400, 24.5],
	[1401, 1410, 26.5],
	[1411, 1420, 25],
	[1421, 1430, 20.5],
	[1431, 1440, 24],
	[1441, 1450, 28.75],
	[1451, 1460, 21.25],
	[1461, 1470, 23.5],
	[1471, 1480, 17.25],
	[1481, 1490, 28],
	[1491, 1500, 22],
	[1501, 1510, 28],
	[1511, 1520, 29.75],
	[1521, 1530, 40],
	[1531, 1540, 39],
	[1541, 1550, 59.5],
	[1551, 1560, 74.5],
	[1561, 1570, 78.25],
	[1571, 1582, 92.25]
];
const ENGLAND_CATTLE: [from: Year, to: Year, cow: number, ox: number][] = [
	[1263, 1270, 74, 123],
	[1271, 1280, 95.5, 146.5],
	[1281, 1290, 82, 120.75],
	[1291, 1300, 97.25, 127],
	[1301, 1310, 103.5, 143.5],
	[1311, 1320, 130.75, 172],
	[1321, 1330, 144.75, 174.75],
	[1331, 1340, 111.75, 153.75],
	[1341, 1350, 108.75, 140.25],
	[1351, 1360, 122, 161.5],
	[1361, 1370, 142.75, 208.75],
	[1371, 1380, 136.5, 190],
	[1381, 1390, 103.25, 160.75],
	[1391, 1400, 128, 177.75],
	[1401, 1410, 234.5, 234.5],
	[1411, 1420, 228, 228],
	[1421, 1430, 210, 210],
	[1431, 1440, 205, 205],
	[1441, 1450, 216.25, 216.25],
	[1451, 1460, 229.25, 229.25],
	[1461, 1470, 247.5, 247.5],
	[1471, 1480, 206.5, 206.5],
	[1481, 1490, 192.25, 192.25],
	[1491, 1500, 191.75, 191.75],
	[1501, 1510, 270.25, 270.25],
	[1511, 1520, 278, 278],
	[1521, 1530, 370.25, 370.25],
	[1531, 1540, 343.5, 343.5],
	[1541, 1550, 507.25, 507.25],
	[1551, 1560, 943.5, 943.5],
	[1561, 1570, 908.25, 908.25],
	[1571, 1582, 1030.25, 1030.25]
];
const england = (years: [Year, Year], low: number, high: number, what: string): Price => ({
	years,
	each: (low + high) / 2 / 240,
	...(low < high ? { low: low / 240, high: high / 240 } : {}),
	hub: 'GBP',
	tier: 'C',
	source: 'fitch-rogers',
	how: `${what} in England in ${years[0]}–${years[1]}, on average, from the accounts of large households.`,
	cites: [FITCH]
});
/** Medians of a year's auctions, in Cape rix-dollars, from when the app has that money. */
const cape = (what: string, list: string): Price[] =>
	list.split('; ').map((row) => {
		const [year, each] = row.split(' ').map(Number) as [Year, number];
		return {
			years: [year, year],
			each,
			own: true,
			hub: 'X-ZAR',
			tier: 'C',
			source: 'cape-auctions',
			how: `${what} at the Cape in ${year}: the median price at that year’s estate auctions, in rix-dollars.`,
			cites: [CAPE]
		};
	});
const CAPE_SHEEP =
	'1782 0.74; 1783 0.645; 1784 1.025; 1785 1.18; 1786 0.9; 1787 1.34; 1788 1.16; 1789 0.71; 1790 0.99; 1791 0.645; 1792 0.93; 1793 0.66; 1794 0.41; 1795 0.665; 1796 0.885; 1797 1.155; 1798 1.16; 1799 0.96; 1800 0.99; 1801 2.005; 1802 2.34; 1803 1.29; 1804 1.54; 1805 1.48; 1806 1.8; 1807 1.64; 1808 1.62; 1809 1.5; 1810 1.445; 1811 0.89; 1812 0.905; 1813 0.59';
const CAPE_CATTLE =
	'1782 6.01; 1783 8.51; 1784 8.55; 1785 7.15; 1786 8.02; 1787 11.01; 1788 8.26; 1789 8.53; 1790 8; 1791 6.785; 1792 6.535; 1793 5.06; 1794 5.55; 1795 5.06; 1796 5.76; 1797 7.59; 1798 12; 1799 12.26; 1800 11; 1801 12.555; 1802 13.645; 1803 15.01; 1804 13.02; 1805 13; 1806 19.5; 1807 22.5; 1808 22.52; 1809 19.5; 1810 13.5; 1811 14.5; 1812 18; 1813 13.065';

const SHEEP: Price[] = [
	{
		years: [-1649, -1499],
		each: 12.4,
		low: 8.3,
		high: 12.4,
		tier: 'D',
		source: 'hittite-prices',
		how: 'A sheep in the Hittite laws: 1 shekel of silver, 12.4 g by the Hittite shekel, or 8.3 g by Babylon’s. A price set by law.',
		cites: [HITTITE(['UDU “koyun” 1 şekel gümüş', '1 şekel = 12,4 gr (Hitit)'])]
	},
	{
		years: [-593, -593],
		each: 4.31,
		tier: 'E',
		source: 'perrin-solon',
		how: 'A sheep at Athens in 594 BCE: 1 drachma, by Solon’s laws, taken at the later Attic drachma’s 4.31 g of silver. Plutarch wrote it down some 700 years later.',
		cites: [
			doc(
				'perrin-solon',
				'In the valuations of sacrificial offerings, at any rate, a sheep and a bushel of grain are reckoned at a drachma'
			)
		]
	},
	{
		years: [-79, -1],
		each: 250,
		low: 250,
		high: 1000,
		hub: 'X-CNW',
		tier: 'E',
		source: 'juyan-sheep',
		how: 'A sheep on China’s north-western frontier in the 1st century BCE: 250 coins, the lowest of the prices on its wooden slips, whose years aren’t known. Others are 900, 975 and 1,000, taken here as the dear years of Wang Mang after it (inference).',
		cites: [HAN_SHEEP]
	},
	{
		years: [301, 301],
		each: (400 / 6000) * ROMAN_POUND,
		tier: 'E',
		source: 'diocletian-animals',
		how: `The best sheep in the Roman Empire in 301: 400 denarii at the most, by Diocletian’s edict, which put silver at 6,000 a pound: ${((400 / 6000) * ROMAN_POUND).toFixed(1)} g (derived).`,
		cites: [EDICT('Sheep, best quality 400')]
	},
	{
		years: [924, 939],
		each: 5,
		hub: 'X-XEP',
		tier: 'D',
		source: 'curtler-1909',
		how: 'A sheep in England in Athelstan’s time, 924–939: 5 pence.',
		cites: [
			CURTLER(
				'In the time of Athelstan a horse was worth 120d., an ox 30d., a cow 20d., a sheep 5d.'
			)
		]
	},
	{
		years: [1194, 1194],
		each: 8,
		low: 6,
		high: 10,
		hub: 'X-XEP',
		tier: 'D',
		source: 'curtler-1909',
		how: 'A sheep in England in 1194: 6 pence with coarse wool and 10 with fine, taken as 8.',
		cites: [CURTLER('a sheep with fine wool 10d., with coarse wool 6d.')]
	},
	...ENGLAND_SHEEP.map(([from, to, d]) => england([from, to], d, d, 'A sheep')),
	{
		years: [1303, 1316],
		each: 0.22,
		low: 0.2,
		high: 0.24,
		own: true,
		hub: 'X-INT',
		tier: 'E',
		source: 'khalji-prices',
		how: 'A fat sheep or goat at Delhi under Alauddin Khalji, about 1303–1316: 10 to 12 jitals, of 50 to the silver tanka. The sultan fixed the price.',
		cites: [KHALJI(['Fat goat or sheep 10-12 jitals', '1 silver tanka was equal to 50 jitals'])]
	},
	{
		years: [1555, 1555],
		each: 25,
		low: 24,
		high: 26,
		own: true,
		hub: 'X-OTA',
		tier: 'D',
		source: 'kiel-1987',
		how: 'A sheep in the Balkans in 1555: 24 to 26 akçe, by the traveller Hans Dernschwam.',
		cites: [KIEL]
	},
	{
		years: [1570, 1570],
		each: 28,
		own: true,
		hub: 'X-OTA',
		tier: 'D',
		source: 'kiel-1987',
		how: 'A sheep in the Ottoman Empire about 1570: 28 akçe, on average.',
		cites: [KIEL]
	},
	{
		years: [1557, 1557],
		each: 30 / 700,
		own: true,
		hub: 'X-RUM',
		tier: 'E',
		source: 'trepavlov-sheep',
		how: 'A sheep as the Nogais reckoned it in 1557: a Russian envoy had to give goods worth 700 sheep, bought in Moscow for 30 roubles, so a little over 4 kopecks each (derived). The goods were probably dearer on the steppe than in Moscow, so a sheep may have been worth more (inference).',
		cites: [TREPAVLOV_HORDE]
	},
	...cape('A sheep', CAPE_SHEEP),
	{
		years: [1101, 1199],
		each: 0.1,
		own: true,
		hub: 'X-RUK',
		tier: 'E',
		source: 'russkaya-pravda',
		how: 'A sheep in the law of Rus: 5 kuny, of 50 to the grivna. It is what a thief owed the owner, not a price.',
		cites: [PRAVDA(['за вола — гривну (50 кун)', 'за овцу — 5 кун'])]
	},
	{
		years: [1827, 1827],
		each: 31,
		tier: 'E',
		source: 'levshin-1832',
		how: 'A sheep sold by the Kazakhs to Russians in 1827: 6.50 roubles, taken as paper ones, 31 g of silver (derived). Which rouble is meant isn’t said.',
		cites: [LISTED.XKS]
	},
	{
		years: [1856, 1856],
		each: 1,
		low: 5 / 6,
		high: 10 / 6,
		own: true,
		hub: 'X-RUE',
		tier: 'D',
		source: 'valikhanov-1856',
		how: 'A sheep among the Kyrgyz of Issyk-Kul in 1856: 1 silver rouble, as traders took it. At Kashgar one fetched 0.83 to 1.67 roubles, and 1.33 on average (derived).',
		cites: [LISTED.KGK]
	},
	{
		years: [1882, 1882],
		each: 3.5,
		own: true,
		hub: 'X-RUE',
		tier: 'C',
		source: 'russkaya-pravda',
		how: 'A sheep in Russia’s southern provinces in 1882: 3.50 roubles, on average.',
		cites: [PRAVDA('за овцу платили 3 руб. 50 коп.')]
	}
];

const CATTLE: Price[] = [
	{
		years: [-1682, -1650],
		each: 7.9,
		low: 5.5,
		high: 10.23,
		hub: 'X-XBS',
		tier: 'D',
		source: 'farber-cattle',
		how: 'Cattle in northern Babylonia under King Ammi-ditana, 1683–1647 BCE: 10.23 shekels for an ox, on average, in 9 sales, and 5.50 for a cow, in 4. Taken as 7.9 (derived), and used to 1651 BCE. Single oxen cost from 4.5 to 48 shekels in the whole period.',
		cites: [
			book('farber-2021', 92, 'were 10.23 and 7.97 shekels respectively'),
			book('farber-2021', 93, ['10.23', '5.50'])
		]
	},
	{
		years: [-1649, -1499],
		each: 9.5 * 12.4,
		low: 7 * 8.3,
		high: 15 * 12.4,
		tier: 'D',
		source: 'hittite-prices',
		how: 'Cattle in the Hittite laws: 7 shekels of silver for a cow and 12 for a plough ox, or 15 in an older translation, taken as 9½, 118 g by the Hittite shekel (derived). Prices set by law.',
		cites: [HITTITE_LAWS, HITTITE('1 şekel = 12,4 gr (Hitit)')]
	},
	{
		years: [-593, -593],
		each: 5 * 4.31,
		tier: 'E',
		source: 'perrin-solon',
		how: 'An ox at Athens in 594 BCE: 5 drachmas, by Solon’s laws, taken at the later Attic drachma’s 4.31 g of silver. Plutarch wrote it down some 700 years later.',
		cites: [
			doc(
				'perrin-solon',
				'the man who brought in a wolf, was given five drachmas, and for a wolf’s whelp, one; the former sum, according to Demetrius the Phalerian, was the price of an ox, the latter that of a sheep'
			)
		]
	},
	{
		years: [-555, -538],
		each: 9,
		low: 5,
		high: 20,
		hub: 'X-XBS',
		tier: 'D',
		source: 'jursa-2010',
		how: 'Cattle in Babylonia under King Nabonidus, 556–539 BCE: 9 shekels, which Jursa takes as the average for 180 head that a temple bought to fatten. Oxen could cost 20.',
		cites: [book('jursa-2010', 574, 'If one assumes an average price of nine shekels')]
	},
	...ATHENS_CATTLE.map((c): Price => ({
		years: c.years,
		each: c.drachmas * 4.31,
		low: c.low * 4.31,
		high: c.high * 4.31,
		tier: c.tier,
		source: ATHENS_CATTLE_SOURCE,
		how: `${c.how} The drachma is taken at 4.31 g of silver.`,
		cites: c.cites
	})),
	{
		years: [-189, -168],
		each: 95 * 4.31,
		low: 70 * 4.31,
		high: 120 * 4.31,
		tier: 'D',
		source: 'pritchett-1956',
		how: 'Cattle on Delos, 190–169 BCE: 70 to 120 drachmas, taken as 95 (derived). The drachma is taken at 4.31 g of silver.',
		cites: [DELOS_CATTLE]
	},
	{
		years: [124, 128],
		each: 87,
		low: 62,
		high: 100,
		hub: 'X-EGR',
		tier: 'D',
		source: 'egypt-cow-sales',
		how: 'A cow near Hermopolis in Roman Egypt: two sold for 200 drachmas in 124 and one for 62 in 128, 87 on average (derived).',
		cites: [
			PAPYRUS('P.Sarap. 10', 17024, 'βόας δύο'),
			PAPYRUS('P.Sarap. 11', 17025, 'δραχμὰς ἑξήκοντα δύο')
		]
	},
	{
		years: [301, 301],
		each: (3500 / 6000) * ROMAN_POUND,
		low: (2000 / 6000) * ROMAN_POUND,
		high: (5000 / 6000) * ROMAN_POUND,
		tier: 'E',
		source: 'diocletian-animals',
		how: 'Cattle in the Roman Empire in 301: 2,000 denarii at the most for the best cow and 10,000 for a pair of oxen, by Diocletian’s edict, which put silver at 6,000 a pound; taken as 3,500 (derived).',
		cites: [EDICT('Cow, best quality 2.000', 'Best oxen 1 pair 10.000')]
	},
	{
		years: [630, 675],
		each: 2,
		hub: 'X-XMS',
		tier: 'D',
		source: 'lex-ribuaria',
		how: 'An ox among the Ripuarian Franks, about Cologne: 2 gold solidi, in an addition to their law, which is usually put about 630. It is what a sound, horned ox counted for when compensation was paid in goods. The sum itself was reckoned in solidi.',
		cites: [RIPUARIAN_OX]
	},
	{
		years: [924, 939],
		each: 25,
		low: 20,
		high: 30,
		hub: 'X-XEP',
		tier: 'D',
		source: 'curtler-1909',
		how: 'Cattle in England in Athelstan’s time, 924–939: 30 pence for an ox and 20 for a cow, taken as 25.',
		cites: [
			CURTLER(
				'In the time of Athelstan a horse was worth 120d., an ox 30d., a cow 20d., a sheep 5d.'
			)
		]
	},
	{
		years: [1194, 1194],
		each: 48,
		hub: 'X-XEP',
		tier: 'D',
		source: 'curtler-1909',
		how: 'An ox or a cow in England in 1194: 4 shillings.',
		cites: [CURTLER('an ox, a cow, and a plough horse were the same price, 4s.')]
	},
	...ENGLAND_CATTLE.map(([from, to, cow, ox]) =>
		england([from, to], cow, ox, cow < ox ? 'Cattle, between a cow and an ox,' : 'An ox')
	),
	{
		years: [1101, 1199],
		each: 0.9,
		low: 0.8,
		high: 1,
		own: true,
		hub: 'X-RUK',
		tier: 'E',
		source: 'russkaya-pravda',
		how: 'Cattle in the law of Rus: 40 kuny for a cow and 50, a grivna, for an ox. It is what a thief owed the owner, not a price.',
		cites: [PRAVDA(['за вола — гривну (50 кун)', 'за корову — 40 кун'])]
	},
	{
		years: [1303, 1316],
		each: 3.5,
		low: 3,
		high: 4,
		own: true,
		hub: 'X-INT',
		tier: 'E',
		source: 'khalji-prices',
		how: 'A milk cow at Delhi under Alauddin Khalji, about 1303–1316: 3 to 4 silver tankas. The sultan fixed the price.',
		cites: [KHALJI('Cows for milk 3-4 tankas')]
	},
	...cape('A head of cattle', CAPE_CATTLE),
	{
		years: [1882, 1882],
		each: 49,
		low: 43,
		high: 55,
		own: true,
		hub: 'X-RUE',
		tier: 'C',
		source: 'russkaya-pravda',
		how: 'Cattle in Russia’s southern provinces in 1882: 43 roubles for a milk cow and 55 for an ox, on average, taken as 49.',
		cites: [PRAVDA('корова дойная стоила 43 руб.')]
	}
];

const HORSE: Price[] = [
	{
		years: [-1649, -1499],
		each: 14 * 12.4,
		low: 14 * 8.3,
		high: 14 * 12.4,
		tier: 'D',
		source: 'hittite-prices',
		how: 'A horse in the Hittite laws: 14 shekels of silver, 174 g by the Hittite shekel (derived). A draught horse is 20 in an older translation. A price set by law.',
		cites: [HITTITE(['ANŠE.GUR4.RA “at” 14 şekel gümüş', '1 şekel = 12,4 gr (Hitit)'])]
	},
	{
		years: [-79, -1],
		each: 4000,
		low: 4000,
		high: 7000,
		hub: 'X-CNW',
		tier: 'E',
		source: 'juyan-horses',
		how: 'A horse on China’s north-western frontier in the 1st century BCE: 4,000 coins, in a list of one man’s goods on a wooden slip from Juyan, whose year isn’t known. A post horse was made good at 7,000.',
		cites: [JUYAN]
	},
	{
		years: [742, 755],
		each: 8050,
		low: 6900,
		high: 9200,
		hub: 'X-CNW',
		tier: 'D',
		source: 'ding-horses',
		how: 'A horse at Dunhuang and Turfan in 742–755: 15 to 20 bolts of silk, 6,900 to 9,200 coins, taken as 8,050.',
		cites: [DING]
	},
	{
		years: [1101, 1199],
		each: 1.2,
		hub: 'X-RUK',
		tier: 'E',
		source: 'russkaya-pravda',
		how: 'A mare in the law of Rus: 60 kuny, of 50 to the grivna. It is what a thief owed the owner, not a price.',
		cites: [PRAVDA(['за вола — гривну (50 кун)', 'За кобылу — 60 кун'])]
	},
	{
		years: [1332, 1334],
		each: 55,
		low: 50,
		high: 60,
		hub: 'X-XGH',
		tier: 'D',
		source: 'battuta-horses',
		how: 'A fine horse near Azov, in the Golden Horde, about 1333: 50 or 60 of the local dirhams, taken as 55. The traveller Ibn Battuta thought it very cheap.',
		cites: [BATTUTA]
	},
	{
		years: [1501, 1550],
		each: 1.75,
		low: 1.5,
		high: 2,
		hub: 'X-RUM',
		tier: 'D',
		source: 'trepavlov-horses',
		how: 'A Nogai horse sold in Russia in the first half of the 16th century: 1.5 to 2 roubles at the least, taken as 1.75.',
		cites: [TREPAVLOV]
	},
	{
		years: [1571, 1571],
		each: 287,
		tier: 'D',
		source: 'ming-horse-fair',
		how: 'A horse at the Tümed Mongols’ fair with the Ming in 1571: 10,545 taels for 1,370, 7.7 each, 287 g of silver (derived). The price was partly paid in goods.',
		cites: [LISTED.XBD]
	},
	{
		years: [1882, 1882],
		each: 55,
		hub: 'X-RUE',
		tier: 'C',
		source: 'russkaya-pravda',
		how: 'A working horse in Russia’s southern provinces in 1882: 55 roubles, on average.',
		cites: [PRAVDA('Средняя цена рабочей лошади в этом году — 55 руб.')]
	}
];

/**
 * A money that is itself the animal: one of it is one head, in every year it was used, whatever its
 * price. Read only between the two, so other money's prices are untouched (SeriesAnchor.ownHub).
 *
 * It counts animals and doesn't say what one was worth, so it is E: a cow was 14 days' work in Ireland
 * in 1000 and about 60 in England in 1275, and today buys many times the wheat (R-181).
 */
const same = (list: SameAnimal[], heavier = ''): Price[] =>
	list.map(({ id, years, each = 1, source, how, cites }) => ({
		years,
		each,
		own: true,
		hub: id,
		tier: 'E',
		source,
		how: `${how} This counts animals, not worth: what one was worth differed between societies, and from today.${heavier}`,
		cites
	}));
/** The beef of one, in pounds: 878, federally inspected, 2025; 3 cwt 3 qrs 20½ lb, the navy's 483 oxen, 1548. */
const HEAVIER =
	' Today’s are also heavier: an American one gave about 398 kg of meat in 2025 (Department of Agriculture), English oxen of 1548 about 200 kg (Rogers 1882).';
const SAME_SHEEP: SameAnimal[] = [
	{
		id: 'X-XKS',
		years: [1700, 1847],
		source: 'levshin-1832',
		how: 'A sheep of the Kazakh steppe, the measure of worth there, taken as a sheep.',
		cites: [LISTED.XKS]
	},
	{
		id: 'X-KGK',
		years: [1856, 1857],
		source: 'valikhanov-1856',
		how: 'A sheep of the Kyrgyz, the unit of trade there, taken as a sheep.',
		cites: [LISTED.KGK]
	}
];

const CITES: { label: string; cite: Citation }[] = [];
/** Heads to the hub's unit, from the units one costs, so the bounds change places. */
const points = (id: string, list: Price[]): AncientAnchor[] =>
	list.map(({ years: [from, to], each, low, high, hub, own, tier, source, how, cites }) => {
		for (const cite of cites) CITES.push({ label: `LIVESTOCK ${id} ${from}–${to}`, cite });
		const per = hub ? 1 : TROY_OUNCE;
		return {
			year: (from + to) / 2,
			span: (to - from) / 2,
			value: per / each,
			...(low && high ? { low: per / high, high: per / low } : {}),
			...(hub ? { hub } : {}),
			...(own ? { ownHub: own } : {}),
			tier,
			source,
			alone: true,
			note: `${how} ${cites.map(citeText).join(' ')}`
		};
	});

export const LIVESTOCK_SERIES: AncientSeries[] = [
	{
		id: 'X-XCT',
		hub: 'XAG',
		reach: 0,
		anchors: points('X-XCT', [...CATTLE, ...same(SAME_CATTLE, HEAVIER)])
	},
	{ id: 'X-XOV', hub: 'XAG', reach: 0, anchors: points('X-XOV', [...SHEEP, ...same(SAME_SHEEP)]) },
	{ id: 'X-XHO', hub: 'XAG', reach: 0, anchors: points('X-XHO', HORSE) }
];

/**
 * Dollars a head on 1 January, 1867–1970: Historical Statistics of the United States (1975), series K 565
 * (cattle) and K 569 (stock sheep), pp. 519–520. Read twice from the page images, apart from each other, by
 * the two rounds of research, which agree on every sheep.
 */
const US_SHEEP =
	'2.40 1.83 1.65 1.87 2.10 2.51 2.60 2.33 2.39 2.20 2.03 2.12 2.01 2.18 2.35 2.35 2.53 2.40 2.19 1.95 2.05 2.06 2.14 2.29 2.51 2.60 2.64 1.97 1.57 1.71 1.84 2.51 2.80 2.97 2.96 2.62 2.62 2.55 2.77 3.51 3.81 3.87 3.42 4.06 3.83 3.42 3.87 3.91 4.39 5.10 7.06 11.76 11.49 10.59 6.34 4.79 7.50 7.94 9.63 10.53 9.79 10.36 10.71 9.00 5.40 3.44 2.91 3.77 4.33 6.35 6.02 6.13 5.74 6.35 6.77 8.66 9.68 8.68 8.45 9.57 12.20 15.00 17.00 17.80 26.50 28.00 15.70 13.80 14.90 14.30 14.90 19.40 20.30 16.50 14.60 12.90 14.40 14.00 15.80 19.70 19.70 19.20 22.00 24.70';
const US_CATTLE =
	'19.13 18.30 20.74 22.84 24.71 21.64 20.50 19.51 18.96 18.76 18.38 19.05 16.96 17.80 18.67 20.93 23.87 25.26 24.40 22.20 21.18 19.39 18.77 16.95 16.49 16.81 17.00 16.84 16.56 17.86 18.62 22.79 24.53 26.50 22.68 21.48 21.55 19.69 18.39 19.65 20.91 20.92 21.99 24.54 27.22 27.68 33.07 38.97 40.67 40.10 43.34 50.01 54.65 52.64 39.07 30.39 31.66 32.11 31.72 36.80 39.98 50.63 58.47 56.36 38.99 26.39 19.74 17.78 20.20 34.06 34.06 36.58 38.44 40.60 43.20 55.00 69.30 68.40 66.90 76.20 97.50 117.00 135.00 124.00 160.00 179.00 128.00 92.00 88.20 88.10 91.60 120.00 153.00 137.00 134.00 140.00 142.00 127.00 113.00 133.00 149.00 149.00 158.00 180.00';
/** 1985–2016, by the Department of Agriculture, in Texas A&M's table. */
const US_CATTLE_LATER =
	'402.00 391.00 407.00 523.00 581.00 616.00 655.00 630.00 649.00 659.00 615.00 503.00 525.00 603.00 594.00 683.00 725.00 747.00 728.00 818.00 916.00 1009.00 922.00 990.00 872.00 832.00 947.00 1111.00 1139.00 1223.00 1584.00 1410.00';
const FROM: Year = 1867;

const HSUS = read(
	'Historical Statistics of the United States, Colonial Times to 1970 (1975), series K 564–582, pp. 519–520',
	'https://www2.census.gov/library/publications/1975/compendia/hist_stats_colonial-1970/hist_stats_colonial-1970p1-chK.pdf',
	'Livestock—Number, Value Per Head, Production, and Price: 1867 to 1970'
);
const NASS = (quote: string) =>
	read(
		'USDA, Agricultural Prices, February 2026: value per head on 1 January 2025 and 2026',
		'https://esmis.nal.usda.gov/sites/default/release-files/795793/agpr0226.txt',
		quote
	);
const NASS_SHEEP = NASS('United States ......: 250 257');
const NASS_CATTLE = NASS('United States .: 1,847 2,409');
const NASS_2005 = read(
	'USDA, Meat Animals Production, Disposition, and Income, 2004 Summary (April 2005), pp. 5–25',
	'https://esmis.nal.usda.gov/sites/default/release-files/02870v85d/bz60cz79r/2r36v1431/MeatAnimPr-04-28-2005.pdf',
	'Value per Head January 1, 2004'
);
const TAMU = read(
	'Texas A&M AgriLife Extension, U.S. Livestock, after the Department of Agriculture',
	'https://agecoext.tamu.edu/wp-content/uploads/2016/06/USLivestock.pdf',
	'1985 109,582 402.00 44,006,068'
);
CITES.push(
	{ label: 'LIVESTOCK US 1867–1970', cite: HSUS },
	{ label: 'LIVESTOCK US 1985–2016', cite: TAMU },
	{ label: 'LIVESTOCK US 2004–2005', cite: NASS_2005 },
	{ label: 'LIVESTOCK US 2025', cite: NASS_SHEEP },
	{ label: 'LIVESTOCK US 2025, cattle', cite: NASS_CATTLE },
	{
		label: 'LIVESTOCK weight of cattle, US 2025',
		cite: read(
			'USDA, Livestock Slaughter, 2025 Summary (April 2026): average dressed weight, federally inspected',
			'https://esmis.nal.usda.gov/sites/default/release-files/795870/lsan0426.txt',
			'Cattle .............   :  869      880      889      894      896      878      852'
		)
	},
	{
		label: 'LIVESTOCK weight of oxen, England 1548',
		cite: book(
			'rogers-1882',
			332,
			'In the next year 483 oxen are bought in London, the beef of which is valued at'
		)
	}
);

const inDollars = (
	id: string,
	from: Year,
	list: string,
	source: string,
	cite: Citation
): BullionRatio[] =>
	list.split(' ').map((v, i) => ({
		id,
		to: 'USD',
		year: from + i,
		ratio: 1 / Number(v),
		source,
		tier: 'B',
		note: `${id === 'X-XOV' ? 'A sheep' : 'A head of cattle'} in the United States: the average value of one on 1 January. ${citeText(cite)}`
	}));

/** Years without a value are left empty. Horses have none here: they link old moneys to each other only. */
export const livestockRatios = (): BullionRatio[] => [
	...inDollars('X-XOV', FROM, US_SHEEP, 'hsus-livestock', HSUS),
	...inDollars('X-XOV', 2004, '119 130', 'nass-livestock', NASS_2005),
	...inDollars('X-XOV', 2025, '250', 'nass-livestock', NASS_SHEEP),
	...inDollars('X-XCT', FROM, US_CATTLE, 'hsus-livestock', HSUS),
	...inDollars('X-XCT', 1985, US_CATTLE_LATER, 'tamu-cattle', TAMU),
	...inDollars('X-XCT', 2025, '1847', 'nass-livestock', NASS_CATTLE)
];

export const LIVESTOCK_CITES = CITES;
