/**
 * The money of five sultanates of the Malay world (R-175): Malacca's tin cash, the small gold coins of Pasai, Aceh
 * and Makassar, and the Chinese cloth of Sulu. They join the other units in trade-units.ts.
 * The evidence, with what was left out, is in "The Malay sultanates" in docs/research/m0-data-sources.md.
 */
import type { Currency } from '../../../src/lib/domain/types.js';
import { read, type Citation } from '../cite.js';
import type { Point } from './trade-units.js';

export const MALAY_COINS: Currency[] = [
	{
		id: 'X-MYC',
		name: 'Malacca tin cash',
		aliases: ['pitis', 'cash', 'caixa', 'calaim', 'calain', 'tin', 'Melaka', 'Malacca', 'Malaysia'],
		minorUnits: 2,
		issuers: [],
		region: 'asia',
		// From the reign of the sultan whose coins a museum dates to the fall of the city to Portugal
		validFrom: 1456,
		validTo: 1511,
		kind: 'national'
	},
	{
		id: 'X-IDS',
		name: 'Pasai gold drama',
		aliases: [
			'drama',
			'deureuham',
			'dirham',
			'dinar',
			'mas',
			'Samudra Pasai',
			'Samudera Pasai',
			'Pase',
			'Pedir',
			'Sumatra',
			'Indonesia'
		],
		minorUnits: 2,
		issuers: [],
		region: 'asia',
		// From the Chinese account of its gold coins to the end of the sultanate on the map
		validFrom: 1416,
		validTo: 1520,
		kind: 'national'
	},
	{
		id: 'X-IDM',
		name: 'Aceh gold mas',
		aliases: [
			'mas',
			'mace',
			'mess',
			'masse',
			'kupang',
			'deureuham',
			'Achin',
			'Acheen',
			'Acheh',
			'Atjeh',
			'Sumatra',
			'Indonesia'
		],
		minorUnits: 2,
		issuers: [],
		region: 'asia',
		// From the first sultan whose coins were found listed to the last account of the coin’s worth
		validFrom: 1530,
		validTo: 1820,
		kind: 'national'
	},
	{
		id: 'X-IDC',
		name: 'Makassar gold mas',
		aliases: [
			'mas',
			'mace',
			'dinar',
			'Gowa',
			'Goa',
			'Macassar',
			'Makasar',
			'Celebes',
			'Sulawesi',
			'Indonesia'
		],
		minorUnits: 2,
		issuers: [],
		region: 'asia',
		// From the first letter read with prices in it to the end of Gowa on the map
		validFrom: 1615,
		validTo: 1669,
		kind: 'national'
	},
	{
		id: 'X-PHK',
		name: 'Sulu cotton cloth (kangan)',
		aliases: [
			'kangan',
			'cangan',
			'cang-gan',
			'gandang',
			'Sulu',
			'Sooloo',
			'Jolo',
			'Maguindanao',
			'Mindanao',
			'Philippines'
		],
		minorUnits: 2,
		issuers: [],
		region: 'asia',
		// The visits of the two writers who describe it
		validFrom: 1761,
		validTo: 1776,
		kind: 'national'
	}
];

const pires = (volume: 'I' | 'II', page: number, quote: string | string[]): Citation =>
	read(
		`Pires, T. (1512–1515). The Suma Oriental, tr. A. Cortesão (Hakluyt Society, 1944), ${volume}, p. ${page}`,
		`https://archive.org/details/${volume === 'I' ? 'McGillLibrary-136385-182' : 'McGillLibrary-136388-15666'}`,
		quote
	);
export const PASAI_COINS = pires('I', 144, [
	'They are tin coins bearing the name of the reigning king.',
	'There are very small gold coins which they call dramas. Nine of these are worth one cruzado, and I believe that each one of them is worth five hundred cash.'
]);
export const PEDIR_COINS = pires(
	'I',
	140,
	'Pedir uses tin coins like ceitis for small money; it has gold dramas, nine of which are worth one cruzado; it has silver tangos like those of Siam, Pegu and Bengal, and they are current in the country at their value, and for merchandise in great quantities [they use] gold dust.'
);
export const MALACCA_COINS = pires('II', 275, [
	'The small tin coins are cashes. A hundred were worth eleven reis and four ceitis, at the rate of a hundred calains in timas for three cruzados.',
	'And all the merchandise is sold by calains, and they pay in tin or in gold.'
]);
const CRUZADO_AT_MALACCA = pires(
	'II',
	275,
	'Each xerafim is worth twenty-seven calains, which make 320 reis. The cruzado is worth thirty-three and a third'
);
const groeneveldt = (page: number, quote: string | string[]): Citation =>
	read(
		`Ying-yai Sheng-lan (1416), in W. P. Groeneveldt, Notes on the Malay Archipelago and Malacca, Compiled from Chinese Sources (1880), p. ${page}`,
		'https://archive.org/details/notes-on-the-malay-archipelago',
		quote
	);
export const TIN_PIECES = groeneveldt(124, [
	'it is cast into small blocks weighing one catti eight taels or one catti four taels official weight; ten pieces are bound together with rattan and form a small bundle, whilst forty pieces make a large bundle.',
	'In all their trading transactions they use these pieces of tin instead of money.'
]);
export const GOLD_AND_TIN = groeneveldt(87, [
	'the money used are coins of gold and tin.',
	'contain seven tenths of pure gold'
]);

export const DAVIS_MAS = read(
	'Davis, J., letter to the Earl of Essex, 1 August 1600, in The Voyages and Works of John Davis the Navigator (Hakluyt Society, 1880), p. 131',
	'https://archive.org/details/voyagesandworks00wriggoog/page/n255',
	'I have also sent by Master Tomkins of their Coine, which is in usuall payment. That of Gold is named a Mas, and is nine pence halfe penie neerest.'
);
const CROSSE = read(
	'Crosse, R., journal of the Hoseander at Achin, July 1613, in The Voyages of Sir James Lancaster (Hakluyt Society, 1877), pp. 258–259',
	'https://archive.org/details/voyagesofsirjame00markrich/page/n293',
	'Yowe have gould: ther coynes called masses, at 9d. the peece: and 5 goes for a peece of 8'
);
const FOUR_MAS = read(
	'“Revisiting the Mystery of the Missing Gold Coins”, BiblioAsia 19(3), National Library Board, Singapore, 2023',
	'https://biblioasia.nlb.gov.sg/vol-19/issue-3/oct-dec-2023/acehnese-chinese-gold-coins/',
	'During Sultan Iskandar Muda’s reign, four mas were the equivalent of one Spanish dollar'
);
const DAMPIER_PAGE = (quote: string | string[]): Citation =>
	read(
		'Dampier, W. (1705). Voyages and Descriptions, vol. II, part I, p. 132, of Achin in 1688',
		'https://archive.org/details/bim_eighteenth-century_voyages-and-descriptions_dampier-william_1705/page/n143',
		quote
	);
export const DAMPIER_TRAFFIC = DAMPIER_PAGE([
	'They Coin but a small quantity of their Gold; so much as may serve for their ordinary occasions in their Traffick one with another.',
	'But as the Merchant, when he receives large Summs, always takes it by weight, so they usually pay him unwrought Gold, and quantity for quantity'
]);
const DAMPIER_RATE = DAMPIER_PAGE([
	'It is in value 15 pence English',
	'Sometimes a Piece of Eight goes but for 4 Mess, sometimes for 4 and a half, sometimes 5 Mess.'
]);
const MARSDEN_1783 = read(
	'Marsden, W. (1783). The History of Sumatra, pp. 317 and 139',
	'https://archive.org/details/10359716bsb',
	[
		'sixteen mace, which are very small gold pieces, of the value of fifteen pence each',
		'a Spanish dollar; which is always valued on the West coast at five shillings sterling'
	]
);
const ANDERSON = (quote: string | string[]): Citation =>
	read(
		'Anderson, J. (1840). Acheen, and the Ports on the North and East Coasts of Sumatra, p. 212, a record of 9 September 1820',
		'https://archive.org/details/acheenandportso00andegoog/page/n234',
		quote
	);
export const HOUSE_TAX = ANDERSON([
	'For a large house was paid two mace; for a small house, one mace; and one mace each year for each coco-nut tree.',
	'This tribute was paid annually, at the time of the queens'
]);
const ANDERSON_RATE = ANDERSON(
	'The mace of Acheen may be reckoned at four copongs, thirteen of which go to a dollar'
);

const letters = (
	volume: 'III' | 'V' | 'VI',
	page: string,
	what: string,
	quote: string | string[]
): Citation =>
	read(
		`Letters Received by the East India Company from its Servants in the East, ${volume}, p. ${page}, ${what}`,
		`https://archive.org/details/${{ III: 'lettersreceivedb03east', V: 'lettersreceived02danvgoog', VI: 'lettersreceivedb06east' }[volume]}`,
		quote
	);
const DUTCH_1602 = letters('III', '314', 'the editor’s note', [
	'A Dutch account of 1602 (I. O. Records, Hague Transcripts, S. i., vol ii., No. 37) says 600 “caixas” went to a “coupan,” and four “coupans” to a “mas;” and that the last was equivalent to a sixth of a rial'
]);
const ACHIN_1617 = letters(
	'VI',
	'20',
	'a consultation at Achin, 28 July 1617',
	'10 talle per baharre, being 32 rials of eight, maketh 2,240 rials of eight.'
);
const SIXTEEN = DAMPIER_PAGE('16 Mess, make a Tale');
export const MAKASSAR_KING = letters('V', '226–227', 'from Makassar, 12 May 1617', [
	'We have given the King of Gooa a writing for to deliver us 80 quoynes of rice in five months, and agreed with him to pay 17 mas for every quoyne',
	'For the King’s duties for weighing, at 2 mas upon the baharr.'
]);
export const MAKASSAR_RICE = letters('VI', '61', 'William Withers, Makassar, 10 August 1617', [
	'rice is now at the price of 13 and 14 mas a qoynne and at the time that shipping comes it will hardly be bought for 18.'
]);
export const MAKASSAR_CLOTH = letters('III', '151', 'George Cokayne, Makassar, 17 August 1615', [
	'16 corge Dragons (4 corge at 43 mas the corge, 6 corge at 40 and 6 corge at 25 per corge); 22 corge of Pettas Vermillia at 40 mas the corge'
]);
export const TAVERNIER_COIN = read(
	'Tavernier, J.-B. (1684). Collections of Travels through Turky into Persia, and the East-Indies, part II, An Account of the Money of Asia, p. 7',
	'https://archive.org/details/collectionsoftra15tave/page/n310',
	'is the Money in Gold of the King of Macassar, or the Celebes. This piece weighs twelve Grains, and the Hollanders take it for a Florin of our Money; which comes to 23 Sous and eight Deneers.'
);
export const DALRYMPLE_CLOTH = read(
	'Dalrymple, A. (1793). Essay towards an Account of Sulu, in Oriental Repertory, I, pp. 569–570',
	'https://archive.org/details/orientalrepertor01dalr/page/n609',
	[
		'a Coarse China Cotton Cloth, which goes in payment of Goods, and are reckoned equal to a Dollar.',
		'In small Payments they make use of Paddy, or Rice in the husk; which rises and falls according to the plenty or scarcity of Grain.'
	]
);
const forrest = (page: string, n: number, quote: string | string[]): Citation =>
	read(
		`Forrest, T. (1779). A Voyage to New Guinea and the Moluccas, p. ${page}`,
		`https://archive.org/details/voyagetonewguine00forr/page/n${n}`,
		quote
	);
export const FORREST_CLOTH = forrest('295', 332, [
	'The currency in most parts of the country, is the Chinese kangan, a piece of coarse cloth, thinly woven, nineteen inches broad, and six yards long; the value at Sooloo is ten dollars for a bundle of twenty-five sealed up; and at Magindano much the same: but, at Magindano dollars are scarce.'
]);
export const FORREST_CASH = forrest('296', 333, [
	'They also specify in their bargains, whether is meant matto (eye) kangan, real kangan, or nominal kangan.',
	'At Sooloo, is coined a cash of base copper, called petis, of which two hundred, down to one hundred and seventy, go for a kangan.'
]);

/** Six ceitis to the real. */
const HUNDRED_CASH = 11 + 4 / 6;
/** 33⅓ calains, where 27 make 320 réis: about 395 réis, near the 390 and 400 of Portugal. */
const CRUZADO = ((100 / 3) * 320) / 27;

export const MALACCA_CASH: Point[] = [
	{
		years: [1511, 1511],
		value: 100 / HUNDRED_CASH,
		tier: 'C',
		source: 'pires-suma',
		hub: 'X-PTR',
		how: 'A hundred cash were worth 11 réis and 4 ceitis, six ceitis to the real, by a Portuguese account of 1512–1515 that looks back on the sultanate’s coins: 8.57 to the real (derived). The sultanate fell in 1511, so the rate is given for that year.',
		cites: [MALACCA_COINS]
	}
];
export const PASAI_GOLD: Point[] = [
	{
		years: [1512, 1515],
		value: 9 / CRUZADO,
		tier: 'C',
		source: 'pires-suma',
		hub: 'X-PTR',
		how: 'Nine to the Portuguese cruzado, at Pasai and at Pedir. The same writer makes the cruzado about 395 réis at Malacca (derived), so one drama was about 44 réis.',
		cites: [PASAI_COINS, CRUZADO_AT_MALACCA]
	}
];
/** To the Spanish dollar. */
export const ACEH_MAS: Point[] = [
	{
		years: [1599, 1599],
		value: 45 / 9.5,
		low: 4.5,
		high: 54 / 9.5,
		tier: 'D',
		source: 'davis-1600',
		hub: 'X-XSD',
		how: 'Nine pence halfpenny, by John Davis, who was there in 1599. The dollar is taken at 45 pence, as an English purser reckoned it there in 1613: 4.74 to the dollar (derived). At the 54 pence it was worth in England it would be 5.7.',
		cites: [DAVIS_MAS, CROSSE]
	},
	{
		years: [1602, 1602],
		value: 6,
		tier: 'C',
		source: 'eic-letters',
		hub: 'X-XSD',
		how: 'A sixth of a real of eight, by a Dutch account of 1602.',
		cites: [DUTCH_1602]
	},
	{
		years: [1613, 1613],
		value: 5,
		low: 4,
		high: 5,
		tier: 'C',
		source: 'crosse-1613',
		hub: 'X-XSD',
		how: 'Five to the piece of eight, in July 1613. A modern account gives four for the reign of Iskandar Muda (1607–1636).',
		cites: [CROSSE, FOUR_MAS]
	},
	{
		years: [1617, 1617],
		value: 160 / 32,
		tier: 'C',
		source: 'eic-letters',
		hub: 'X-XSD',
		how: 'English merchants there sold pepper at ten tael, “being 32 rials of eight”. At sixteen mas to the tael that is five to the dollar (derived).',
		cites: [ACHIN_1617, SIXTEEN]
	},
	{
		years: [1688, 1688],
		value: 4.5,
		low: 4,
		high: 5,
		tier: 'C',
		source: 'dampier-1705',
		hub: 'X-XSD',
		how: 'Four, four and a half or five to the piece of eight, as dollars were plentiful or scarce: the middle one is used.',
		cites: [DAMPIER_RATE]
	},
	{
		years: [1783, 1783],
		value: 4,
		tier: 'D',
		source: 'marsden-1783',
		hub: 'X-XSD',
		how: 'Fifteen pence, where the Spanish dollar was valued at five shillings: four to the dollar (derived). The dollar’s price is that of the west coast of Sumatra.',
		cites: [MARSDEN_1783]
	},
	{
		years: [1800, 1819],
		value: Math.sqrt(4 * 3.25),
		low: 3.25,
		high: 4,
		tier: 'D',
		source: 'anderson-acheen',
		hub: 'X-XSD',
		how: 'An estimate, 3.61 to the Spanish dollar: midway between the four of 1783 and the 3.25 of 1820 (derived).',
		cites: [MARSDEN_1783, ANDERSON_RATE]
	},
	{
		years: [1820, 1820],
		value: 13 / 4,
		tier: 'D',
		source: 'anderson-acheen',
		hub: 'X-XSD',
		how: 'Four copongs, with thirteen copongs to the dollar: 3.25 to the dollar (derived). It is the editor’s note to a record of 1820.',
		cites: [ANDERSON_RATE]
	}
];
/** To the Dutch guilder. */
export const MAKASSAR_MAS: Point[] = [
	{
		years: [1648, 1648],
		value: 1,
		tier: 'C',
		source: 'tavernier-money',
		hub: 'NLG',
		how: 'The Dutch took it for a guilder. Tavernier, who reports it, sailed to Batavia in 1648, and the rate is given for that year. He printed it in the 1670s.',
		cites: [TAVERNIER_COIN]
	}
];
/** To the Spanish dollar. */
export const SULU_CLOTH: Point[] = [
	{
		years: [1761, 1764],
		value: 1,
		tier: 'D',
		source: 'dalrymple-sulu',
		hub: 'X-XSD',
		how: 'Reckoned equal to a dollar when Dalrymple was there, from 1761 to 1764. It was then meant to be six fathoms long, twice the length of 1775. People also bargained in a nominal cloth, so the price of a real one may have been lower.',
		cites: [DALRYMPLE_CLOTH]
	},
	{
		years: [1775, 1776],
		value: 25 / 10,
		tier: 'C',
		source: 'forrest-1779',
		hub: 'X-XSD',
		how: 'Ten dollars for a sealed bundle of 25, at Sulu: two and a half to the dollar. A cloth was six yards long.',
		cites: [FORREST_CLOTH]
	}
];
