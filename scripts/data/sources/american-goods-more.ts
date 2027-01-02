/**
 * More goods that were money in the Americas (R-136, 2026-12-29): Indian corn in Massachusetts, bucks and
 * shaved deerskins west of the Appalachians, the Klamath River's dentalium shells, Caracas's pearls, and sugar and
 * cotton cloth in Brazil; and, added later that day, the Creek trade's chalk, the State of Franklin's
 * money and Pará's cacao; and South Carolina's trade deerskins and the Chumash shell beads. Each point is a rate that its source states, or simple arithmetic on one
 * (derived). The evidence, with what was left out, is in
 * docs/research/investigations/R-136-silver-pesos/REPORT.md, sections 36 to 39.
 */
import type { Currency, Tier, Year } from '../../../src/lib/domain/types.js';
import { book, read, type Citation } from '../cite.js';
import { good } from './american-goods.js';
import type { Point } from './trade-units.js';

export const MORE_AMERICAN_GOODS: Currency[] = [
	// Legal tender from October 1631; its last rate under the old charter is of 1685.
	good(
		'X-MAI',
		'Massachusetts Indian corn (bushel)',
		[
			'Indian corn',
			'maize',
			'corn',
			'country pay',
			'bushel',
			'Boston',
			'New England',
			'Massachusetts Bay'
		],
		1631,
		1686
	),
	good(
		'X-USK',
		'Ohio country buckskin (buck)',
		[
			'buck',
			'buckskin',
			'deerskin',
			'Ohio country',
			'Fort Pitt',
			'Lenape',
			'Delaware',
			'Shawnee',
			'Kickapoo'
		],
		1748,
		1811
	),
	// From the founding of St. Louis to the last large purchase found in peltry.
	good(
		'X-USL',
		'Upper Louisiana deerskin (pound)',
		[
			'peltry',
			'shaved deerskin',
			'deerskin',
			'pelleterie',
			'St. Louis',
			'Ste. Genevieve',
			'Illinois Country'
		],
		1764,
		1807
	),
	good(
		'X-USY',
		'Klamath River dentalium string',
		[
			'dentalium',
			'allicochick',
			'tusk shell',
			'shell money',
			'Yurok',
			'Karuk',
			'Hupa',
			'Tolowa',
			'Wiyot',
			'Klamath River'
		],
		1850,
		1872,
		{ wiki: 'Dentalium shell' }
	),
	good(
		'X-VER',
		'Caracas pearl (rostrillo)',
		['perla', 'rostrillo', 'pearl money', 'Caracas', 'Margarita', 'Venezuela'],
		1589,
		1605
	),
	good(
		'X-BRA',
		'Brazilian white sugar (arroba)',
		['açúcar', 'açúcar branco', 'arroba', 'Rio de Janeiro', 'Bahia', 'Salvador', 'Brazil'],
		1614,
		1698
	),
	good(
		'X-BRP',
		'Maranhão cotton cloth (vara)',
		[
			'pano de algodão',
			'rolo de pano',
			'dinheiro da terra',
			'São Luís',
			'Maranhão',
			'Pará',
			'Piauí'
		],
		1653,
		1749
	),
	// Deerskins were counted as money before this: these are the years with a price in money.
	good(
		'X-USS',
		'South Carolina trade deerskin (pound)',
		[
			'deerskin',
			'heavy dressed deerskin',
			'leather',
			'skins',
			'Cherokee',
			'Catawba',
			'Winyah',
			'Waccamaw',
			'Keowee',
			'Charleston',
			'Carolina'
		],
		1716,
		1765
	),
	// From the first account of it as money to the year Hill's rate is put at.
	good(
		'X-USM',
		'Chumash shell beads (hand-width)',
		[
			'shell bead',
			'Olivella',
			'ponco',
			'achum',
			'shell money',
			'Chumash',
			'Santa Barbara',
			'Channel Islands',
			'California'
		],
		1792,
		1823,
		{ wiki: 'Chumash people' }
	),
	// The first and last years in which it was found as a unit of account (Swan p. 261; Hawkins).
	good(
		'X-USH',
		'Creek chalk (Muscogee)',
		[
			'chalk',
			'chalks',
			'deerskin',
			'Muscogee',
			'Mvskoke',
			'Creek',
			'Cusseta',
			'Coweta',
			'Tuckabatchee',
			'Georgia',
			'Alabama'
		],
		1790,
		1798
	),
	// From its first tax law to its end.
	good(
		'X-USF',
		'State of Franklin pound',
		[
			'Franklin',
			'Frankland',
			'current money of Franklin',
			'deerskin',
			'specific articles',
			'Washington District',
			'Greeneville',
			'Tennessee'
		],
		1785,
		1788
	),
	// From the first rate found to the arrival of coin in May 1750 (Lima p. 182).
	good(
		'X-BRK',
		'Pará cacao (arroba)',
		[
			'cacau',
			'cacao',
			'cocoa',
			'dinheiro da terra',
			'bom dinheiro',
			'drogas do sertão',
			'Belém',
			'Grão-Pará',
			'Amazon'
		],
		1723,
		1750
	)
];

// ── Indian corn in Massachusetts ──────────────────────────────────────────────
const VOLUMES = {
	I: 'cu31924026109789',
	II: 'cu31924091024582',
	III: 'cu31924082451471',
	'IV.1': 'recordsofgoverno41mass',
	'IV.2': 'recordsofgoverno42mass',
	V: 'recordsofgoverno05mass'
};
const RECORDS = (volume: keyof typeof VOLUMES, page: number, quote: string | string[]) =>
	read(
		`Shurtleff, N. B., ed. (1853–54). Records of the Governor and Company of the Massachusetts Bay in New England, vol. ${volume}, p. ${page}`,
		`https://archive.org/details/${VOLUMES[volume]}`,
		quote
	);
export const CORN_MONEY = RECORDS(
	'I',
	92,
	'corne shall passe for payemt of all debts at the vsuall rate it is solde for'
);
const BOSTON_DOLLAR = read(
	'Felt, J. B. (1839). An Historical Account of Massachusetts Currency. Boston: Perkins & Marvin, p. 26',
	'https://archive.org/details/historicalaccoun00feltuoft',
	'the ryall-of-eight shalbee also currant at 5s.'
);
const HUBS = {
	GBP: ['in sterling, which the colony then reckoned in', 240],
	'X-XSD': ['with the piece of eight at 5 shillings, as the colony set it in 1642', 60],
	'X-MAC': ['in the colony’s own money', 240]
} as const;
/** What the rate was for, and what coin was worth beside it, by the time and the order. */
const KINDS = {
	tax: ' It is a rate set for taxes, and coin was usually worth more.',
	all: ' It is an official rate for payments, and coin was usually worth more.',
	coin: ' It is a rate set for taxes, not a market price.',
	market: ''
};
/** A bushel's rate in pence; `off` is the part let off those who paid the tax in coin. */
const corn = (
	years: [Year, Year],
	pence: number,
	hub: keyof typeof HUBS,
	said: string,
	cites: Citation[],
	more: { off?: number; range?: [number, number]; kind?: keyof typeof KINDS; tier?: Tier } = {}
): Point => {
	const { off = 0, range, kind = off ? 'coin' : 'tax', tier = 'C' } = more;
	const [money, unit] = HUBS[hub];
	return {
		years,
		value: unit / (pence * (1 - off)),
		...(off ? { low: unit / pence, high: unit / (pence * (1 - off)) } : {}),
		...(range ? { low: unit / range[1], high: unit / range[0] } : {}),
		tier,
		source: 'mass-records-1853',
		hub,
		how: `${said}${hub === 'X-MAC' ? '' : `, ${money}`}.${KINDS[kind]}`,
		cites: [
			...cites,
			...(hub === 'X-XSD' ? [BOSTON_DOLLAR] : []),
			// The law was repealed in 1641, so it isn't given for later taxes.
			...(years[1] <= 1640 ? [CORN_MONEY] : [])
		]
	};
};
const lessCoin = (part: string, coin: string) =>
	`Those who paid in coin were let off ${part}, so the bushel counts for ${coin}`;
const FELT = (page: number, quote: string) =>
	read(
		`Felt, J. B. (1839). An Historical Account of Massachusetts Currency. Boston: Perkins & Marvin, p. ${page}`,
		'https://archive.org/details/historicalaccoun00feltuoft',
		quote
	);
const RAWSONS_CORN = RECORDS('III', 417, 'with much discontent');
const SOLD_FOR_LESS =
	'Of corn a colony officer was paid about 1654 at 3 shillings, he sold some at 2s. 6d. and the rest for about 2 shillings, the low end of the range';
export const CORN: Point[] = [
	corn(
		[1633, 1634],
		72,
		'GBP',
		'6 shillings a bushel, by the order of November 1633. Governor Winthrop was paid in corn at that rate and wrote in 1634 that it would not bring him above 4, the low end of the range',
		[
			RECORDS('I', 110, 'corne of the country shall passe att 6'),
			RECORDS('I', 131, 'yeild mee above')
		],
		{ range: [48, 72], kind: 'all' }
	),
	corn(
		[1635, 1635],
		60,
		'GBP',
		'5 shillings a bushel for paying taxes, by the order of March 1635',
		[RECORDS('I', 140, 'to pay his rate to the')]
	),
	corn([1636, 1636], 60, 'GBP', '5 shillings a bushel in the tax of September 1636', [
		RECORDS('I', 180, 'shall passe for payment in this rate at 5')
	]),
	corn(
		[1637, 1637],
		60,
		'GBP',
		'5 shillings a bushel in all payments from April 1637, until the price was set free in August; 3½ for taxes in November, the low end of the range',
		[
			RECORDS('I', 192, 'in all payments for any bargaine hearafter to bee made'),
			RECORDS('I', 200, 'the price of corne is set at liberty'),
			RECORDS('I', 206, 'the bushell for the payment of rates, being marchantable')
		],
		{ range: [42, 60], kind: 'all' }
	),
	corn(
		[1640, 1640],
		48,
		'GBP',
		'4 shillings a bushel from October 1640, and 5 in May',
		[
			RECORDS('I', 304, 'Indian corne, marchantable, shalbee so payable at the rate of 4'),
			RECORDS('I', 294, 'good ould Indian corne, growing hear, being clean & marchantable, at 5')
		],
		{ range: [36, 60], kind: 'all' }
	),
	corn(
		[1641, 1641],
		36,
		'GBP',
		'3 shillings a bushel, all that a man could get in 1641 for corn paid to him at 4 shillings',
		[RECORDS('I', 338, 'a bushell, & hee could get but 3')],
		{ range: [36, 48], kind: 'market' }
	),
	corn([1642, 1642], 30, 'X-XSD', '2s. 6d. a bushel in the tax of 1642', [
		RECORDS('II', 27, 'wheate & barley shall passe at')
	]),
	corn([1645, 1646], 32, 'X-XSD', '2s. 8d. a bushel in the tax of 1645, kept in 1646', [
		RECORDS('III', 28, 'for Indian corne, 2s 8d'),
		RECORDS('II', 171, 'same rate in their severall prizes')
	]),
	corn([1647, 1647], 36, 'X-XSD', '3 shillings a bushel in the tax of October 1647', [
		RECORDS('III', 118, 'The prises of corne for')
	]),
	corn([1648, 1651], 36, 'X-XSD', '3 shillings a bushel in each year’s tax from 1648 to 1651', [
		RECORDS('III', 136, 'shalbe payd at these rates & prises following'),
		RECORDS('III', 172, 'Indjan corne at three shillings'),
		RECORDS('III', 212, 'Indjan at three shillings'),
		RECORDS('III', 245, 'Indian at three shilling')
	]),
	corn(
		[1652, 1653],
		36,
		'X-MAC',
		'3 shillings a bushel in taxes, set in October 1652 for the year ahead',
		[RECORDS('IV.1', 106, 'for this yeere ensuing, at theise prizes following')]
	),
	corn(
		[1654, 1654],
		32,
		'X-MAC',
		`2s. 8d. a bushel until 10 March 1655, and 3 shillings after it; the colony’s other record book has 3 shillings alone. ${SOLD_FOR_LESS}`,
		[
			RECORDS('III', 359, 'shalbe accoumpted but at two shillings eyght pence'),
			RECORDS('IV.1', 205, 'Indian at three shillings'),
			RAWSONS_CORN
		],
		{ range: [24, 36] }
	),
	corn(
		[1655, 1655],
		30,
		'X-MAC',
		`2s. 6d. a bushel in the tax of 1655. ${SOLD_FOR_LESS}`,
		[RECORDS('IV.1', 245, 'Indjan at two shillings and sixe pence'), RAWSONS_CORN],
		{ range: [24, 30] }
	),
	corn(
		[1656, 1656],
		28,
		'X-MAC',
		`2s. 4d. a bushel in the tax of 1656. ${SOLD_FOR_LESS}`,
		[RECORDS('IV.1', 279, 'Indjan at two shillings and fower pence'), RAWSONS_CORN],
		{ range: [24, 28] }
	),
	corn(
		[1657, 1657],
		30,
		'X-MAC',
		'2s. 6d. a bushel in 1657, when the tax rate was also made the current price for all payments not agreed otherwise',
		[
			RECORDS('IV.1', 309, [
				'in Indian, at two shillings sixe pence',
				'shall be in all payments as it is stated'
			])
		],
		{ kind: 'all' }
	),
	corn([1658, 1658], 32, 'X-MAC', '2s. 8d. a bushel in the tax of 1658', [
		RECORDS('IV.1', 348, 'Indjan at two shillings eight pence')
	]),
	corn([1660, 1660], 36, 'X-MAC', '3 shillings a bushel in the tax of 1660', [
		RECORDS('IV.1', 434, 'Indjan at three shillings')
	]),
	corn([1662, 1666], 36, 'X-MAC', '3 shillings a bushel in each year’s tax from 1662 to 1666', [
		RECORDS('IV.2', 60, 'Indian at three shillings'),
		RECORDS('IV.2', 88, 'Indian corne at three shillings'),
		RECORDS('IV.2', 135, 'Indian at three shilling'),
		RECORDS('IV.2', 281, 'Indian corne at three shillings'),
		RECORDS('IV.2', 322, 'shall in all respects stand good for this present yeare')
	]),
	corn([1667, 1667], 32, 'X-MAC', '2s. 8d. a bushel in the tax of 1667', [
		RECORDS('IV.2', 346, 'Indian at two shillings & eight penc')
	]),
	corn(
		[1670, 1670],
		36,
		'X-MAC',
		'3 shillings a bushel in the tax of 1670. The colony said that year that corn had once been as good as money “but now is otherwise”',
		[
			RECORDS('IV.2', 464, 'at three shillings'),
			FELT(41, 'was as good as money, but now is otherwise')
		]
	),
	corn([1671, 1671], 32, 'X-MAC', '2s. 8d. a bushel in the tax of 1671', [
		FELT(243, 'is Indian at 2/8')
	]),
	corn(
		[1673, 1673],
		36,
		'X-MAC',
		`3 shillings a bushel in the tax of 1673. ${lessCoin('a quarter', '2s. 3d.')}`,
		[
			RECORDS('IV.2', 567, 'pease and Indjan at three shillings'),
			RECORDS('IV.2', 568, 'they shallbe abated one fourth part of their sajd rates')
		],
		{ off: 1 / 4 }
	),
	corn(
		[1674, 1674],
		36,
		'X-MAC',
		`3 shillings a bushel in the tax of 1674. ${lessCoin('a quarter', '2s. 3d.')}`,
		[
			RECORDS('V', 16, ['Indian corne at three shillings', 'they shall be abated one fowerth part'])
		],
		{ off: 1 / 4 }
	),
	corn(
		[1675, 1675],
		42,
		'X-MAC',
		`3s. 6d. a bushel in 1675, when King Philip’s War (Metacom’s War) began. ${lessCoin('a quarter', '2s. 7½d.')}`,
		[RECORDS('V', 55, 'to be abated one fouerth part')],
		{ off: 1 / 4 }
	),
	corn(
		[1676, 1676],
		36,
		'X-MAC',
		`3 shillings a bushel in the tax of 1676. ${lessCoin('a quarter', '2s. 3d.')}`,
		[RECORDS('V', 121, 'if any pay money, to be abated')],
		{ off: 1 / 4 }
	),
	corn(
		[1677, 1677],
		36,
		'X-MAC',
		`3 shillings a bushel in the tax of 1677, as the year before. ${lessCoin('a third', '2 shillings')}`,
		[
			RECORDS('V', 156, [
				'to be according to the last order of this Court',
				'shall be abated one third'
			]),
			RECORDS('V', 121, 'if any pay money, to be abated')
		],
		{ off: 1 / 3 }
	),
	corn(
		[1678, 1679],
		36,
		'X-MAC',
		`3 shillings a bushel in the taxes of 1678 and 1679. By the order of May 1679, those who paid in coin paid only half, so the bushel counts for 1s. 6d.`,
		[
			RECORDS('V', 195, 'Indian corne at three shillings'),
			RECORDS('V', 220, 'shall pay but halfe the summe'),
			RECORDS('V', 245, 'at price as last yeare')
		],
		{ off: 1 / 2 }
	),
	...(
		[
			[1680, 36, 296, '2 shillings'],
			[1681, 42, 324, '2s. 4d.'],
			[1682, 36, 376, '2 shillings']
		] as const
	).map(([year, pence, page, coin]) =>
		corn(
			[year, year],
			pence,
			'X-MAC',
			`${pence === 42 ? '3s. 6d.' : '3 shillings'} a bushel in the tax of ${year}. That order gives no reduction for coin, so the third given in 1677 and 1683 is assumed: ${coin}. The range runs from the half given in 1679 to the full rate`,
			[
				RECORDS(
					'V',
					page,
					pence === 42 ? 'Indian at three shillings sixe pence' : 'Indian at three'
				),
				RECORDS('V', 417, 'whoeuer payes mony insteed of corne shall be abated one third'),
				RECORDS('V', 220, 'shall pay but halfe the summe')
			],
			{ off: 1 / 3, range: [pence / 2, pence], tier: 'D' }
		)
	),
	corn(
		[1683, 1683],
		36,
		'X-MAC',
		`3 shillings a bushel in the tax of 1683. ${lessCoin('a third', '2 shillings')}`,
		[RECORDS('V', 417, 'whoeuer payes mony insteed of corne shall be abated one third')],
		{ off: 1 / 3 }
	),
	corn(
		[1685, 1685],
		36,
		'X-MAC',
		'3 shillings a bushel in the tax of 1685. Two towns could pay taxes due in coin with corn at a third less, so the bushel counts for 2 shillings',
		[RECORDS('V', 505, 'Indian'), RECORDS('V', 484, 'at one third part lesse price')],
		{ off: 1 / 3 }
	)
];

// ── Bucks and deerskins ───────────────────────────────────────────────────────
export const ZEISBERGER = (page: number | string, quote: string | string[]) =>
	read(
		`Zeisberger, D. (1910). History of the Northern American Indians, written 1779–80 (A. B. Hulbert and W. N. Schwarze, eds.). Columbus: Ohio State Archaeological and Historical Society, p. ${page}`,
		'https://archive.org/details/zeisbergerhistnaind00zeisrich',
		quote
	);
export const BUCK_MONEY = ZEISBERGER(57, [
	'A large buckskin is valued at a Spanish dollar',
	'two doeskins are regarded as equal in value to one buckskin'
]);
const DOLLAR_AT_7S6D = book('chalmers-1893', 18, [
	'of the Spanish dollar in the several United States at the date of their Independence',
	'All other States'
]);
const JOHNSON = (page: number, quote: string | string[]) =>
	read(
		`Account of losses sustained by David Franks and others, Philadelphia, 19 August 1766, in The Papers of Sir William Johnson, vol. 5 (1927), p. ${page}`,
		'https://archive.org/details/papersofsirwilli05johnuoft',
		quote
	);
const BIGGS = read(
	'Biggs, W. (1922). Narrative of the Captivity of William Biggs among the Kickapoo Indians in Illinois in 1788, p. 33',
	'https://archive.org/details/narrativeofcapti00bigg',
	['which they considered equal to $260 in silver', 'took their thirty dollars of balance']
);
const WASTE_BOOK = (image: string, quote: string | string[]) =>
	read(
		`Allen, G. (1759–60). Pittsburgh Waste Book, image ${image}. University of Pittsburgh, Darlington Collection`,
		`https://digital.library.pitt.edu/islandora/object/pitt%3A31735061278424-${image}`,
		quote
	);
const FORT_WAYNE_HOUSE = (page: number, quote: string | string[]) =>
	read(
		`Griswold, B. J., ed. (1927). Fort Wayne, Gateway of the West, 1802–1813: Garrison Orderly Books, Indian Agency Account Book. Indiana Historical Collections XV, p. ${page}`,
		`https://archive.org/details/fortwaynegateway0000gris/page/${page}`,
		quote
	);
/** Raw deerskins, bucks and does together, in the house's inventories: year, day, skins, cents each, page. */
const FORT_WAYNE_LOTS: [Year, string, number, number, number][] = [
	[1807, '6 July', 50, 44, 499],
	[1808, '30 June', 145, 50, 533],
	[1809, '31 March', 617, 47, 550],
	[1810, '30 June', 43, 50, 618],
	[1811, '31 March', 817, 50, 650]
];
/** Dollars for a buck in such a lot: 403 bucks to 1,649 does (p. 482), a doe at 62½ cents to a buck's dollar (p. 466). */
const buckInLot = (cents: number) => cents / 100 / ((403 + 1649 * 0.625) / (403 + 1649));
export const BUCKS: Point[] = [
	{
		years: [1759, 1760],
		value: 1,
		low: 0.77,
		high: 1.7,
		tier: 'D',
		source: 'pittsburgh-waste-book',
		how: 'One Spanish dollar, as in 1761. Pennsylvania’s agent at Pittsburgh took fall deerskins by weight at 1s 6d a pound, so a skin of five pounds came to 7s 6d, a dollar (derived). The ledger does not say which were bucks. The 319 fall skins read on five of its pages averaged 6s 6d; the lots ran from 4s 6d a skin to 9s 9d, the ends of the range. Summer and shaved skins, which were lighter, are left out.',
		cites: [
			WASTE_BOOK('0005', '3 Fall Skins 13 lb 1/6 19 6'),
			WASTE_BOOK('0060', '1 Fall Skin Wt 3 lb at 1/6 0 4 6'),
			WASTE_BOOK('0090', '6 Fall Skins Wt 39 a 1/6 2 18 6'),
			DOLLAR_AT_7S6D
		]
	},
	{
		years: [1761, 1763],
		value: 1,
		tier: 'C',
		source: 'johnson-papers-5',
		how: 'One Spanish dollar, from the 7s 6d a buck at which Philadelphia merchants entered goods sent to the Ohio country in 1761–63 (derived). The shillings are taken as Pennsylvania’s, which rated the dollar at 7s 6d by the time of Independence. The merchants drew up the account in 1766 to claim their losses in Pontiac’s War, and it survives damaged.',
		cites: [JOHNSON(348, '549 Bucks a 7/6'), JOHNSON(352, 'makes 2023 Bucks a 7/6'), DOLLAR_AT_7S6D]
	},
	{
		years: [1779, 1780],
		value: 1,
		tier: 'C',
		source: 'zeisberger-1910',
		how: 'One Spanish dollar for a large buckskin, as the missionary David Zeisberger wrote on the Muskingum in 1779–80. Two doeskins made one buck. Fort Laurens gave receipts in bucks in 1779, and Fort Pitt redeemed them.',
		cites: [
			BUCK_MONEY,
			read(
				'Hildreth, S. P. (1848). Pioneer History, p. 138',
				'https://archive.org/details/pioneerhistorybe00hild',
				['a buck was valued at one dollar', 'seven bucks and one doe']
			)
		]
	},
	{
		years: [1788, 1788],
		value: 1,
		low: 1 / 2,
		high: 1,
		tier: 'D',
		source: 'biggs-1922',
		how: 'One dollar, as in 1779 and 1806. A settler ransomed from Kickapoo people on the Wabash called a balance of 30 bucks in goods “thirty dollars”. But the traders who had advanced the goods held the 130 bucks he owed them equal to $260 in silver, two dollars each: the end of the range.',
		cites: [BIGGS]
	},
	{
		years: [1806, 1806],
		value: 1,
		tier: 'C',
		source: 'griswold-1927',
		how: 'One US dollar. In February 1806 the United States trading house at Fort Wayne listed what traders there gave for furs, prices that it followed too: 100 cents for a buckskin “always”, and 67 to 75 for a doe’s. On 1 July it held 40 bucks at a dollar each and 440 does at 62½ cents. The dollar is taken as a Spanish one, which was worth about the same.',
		cites: [
			FORT_WAYNE_HOUSE(595, [
				'are also the prices which governs the Factor. Feby. 8. 1806',
				'Buck Skins. always'
			]),
			FORT_WAYNE_HOUSE(466, ['40 Bucks', '440 Does'])
		]
	},
	...FORT_WAYNE_LOTS.map(([year, day, skins, cents, page]): Point => ({
		years: [year, year],
		value: 1 / buckInLot(cents),
		low: 1,
		high: 100 / cents,
		tier: 'D',
		source: 'griswold-1927',
		how: `About ${Math.round(buckInLot(cents) * 100)} US cents (derived). On ${day} ${year} the trading house at Fort Wayne valued ${skins} raw deerskins, ${year === 1810 ? 'not told apart' : year === 1811 ? 'bucks and does in the same lot' : 'bucks and does together'}, at ${cents} cents each. A buck is worked out from two of its other records: a doe was put at five eighths of a buck in 1806, and four in five of the skins it sent off in 1807 were does. The dollar of 1806 is the end of the range.`,
		cites: [
			FORT_WAYNE_HOUSE(page, String(skins)),
			FORT_WAYNE_HOUSE(482, ['1649', '403']),
			FORT_WAYNE_HOUSE(466, '440 Does')
		]
	}))
];

// ── South Carolina's trade deerskins ──────────────────────────────────────────
export const SC_TRADE = (page: number | string, part: string, quote: string | string[]) =>
	read(
		`Journals of the Commissioners of the Indian Trade, 1710–1718 (McDowell, W. L., ed., 1955), p. ${page}`,
		`https://scdah.sc.gov/sites/scdah/files/Documents/Research%20and%20Genealogy/Resources/Order%20of%20the%20Palmetto/Commisioners%20of%20the%20Indian%20Trade_Vol1_Chapter2%20,%20Pages%20${part}.pdf`,
		quote
	);
const SC_RESOURCES =
	'https://scdah.sc.gov/sites/scdah/files/Documents/Research%20and%20Genealogy/Resources/Native%20American%20Resources';
const CHEROKEE_TRADE = (page: number, quote: string | string[]) =>
	read(
		`Documents Relating to Indian Affairs, 1754–1765 (McDowell, W. L., ed., 1970), p. ${page}`,
		`${SC_RESOURCES}/${page < 390 ? 'Ch2_Pgs342_389' : page < 557 ? 'Ch3_Pgs508_556' : 'Ch3_Pgs557_598'}.pdf`,
		quote
	);
export const SKIN_TABLE = SC_TRADE(
	269,
	'218%20thru%20321',
	'Quantity and Quality of Goods for Pounds of heavy drest Deer Skins'
);
export const SKINS_DRESSED = read(
	'The South-Carolina Gazette, issue starting 1764-03-10',
	'https://archive.org/details/per_south-carolina-state-gazette-and-timothys-dail_the-south-carolina-ga_march-10-17-1764_1547/page/n2',
	'Ditto in the Hair, 7 s. 6 to 10 s.'
);
export const SKIN_SLAVES = SC_TRADE(
	162,
	'132%20thru%20217',
	'Account of the Sale of seven Indian Slaves, sold this Day at Vandieu'
);
export const SKIN_MONEY = CHEROKEE_TRADE(
	566,
	'allowing ten Shillings, in lieu of every Pound of heavy drest Deer Skins'
);
const LEATHER_1753 = read(
	'Documents Relating to Indian Affairs, 1750–1754 (McDowell, W. L., ed., 1958), p. 388',
	`${SC_RESOURCES}/Commisioners%20of%20the%20Indian%20Trade_Vol2_Chapter2.3%20pages%20340-413.pdf`,
	['the Price of Leather was 17 s. and 17/6', 'The Price of Leather among the Cherokees']
);
const LEATHER_1757 = CHEROKEE_TRADE(387, '50 Weight of Leather. It comes to at 15 per Lb. £37.10.');
/** Shillings a pound, as pounds of deerskin to the pound of South Carolina's money. */
const perPound = (shillings: number) => 20 / shillings;
/** The prices of 1741–48 that the governor found in a book of entries in 1753 (p. 388). */
const leather = (year: Year, mid: number, least: number, most: number, said: string): Point => ({
	years: [year, year],
	value: perPound(mid),
	...(least < most ? { low: perPound(most), high: perPound(least) } : {}),
	tier: 'C',
	source: 'sc-indian-affairs-1754',
	how: `${said}, as the governor of South Carolina found in a book of entries in 1753 (derived). “Leather” is dressed deerskin. The entry does not say that the price is for a pound: a letter of 1757 does, at 15 shillings.`,
	cites: [LEATHER_1753, LEATHER_1757]
});
/** The public's auctions in Charleston for ready money: what they fetched, over the weight carried down. */
const auction = (
	year: Year,
	mid: number,
	least: number,
	most: number,
	said: string,
	cites: Citation[]
): Point => ({
	years: [year, year],
	value: perPound(mid),
	low: perPound(most),
	high: perPound(least),
	tier: 'C',
	source: 'sc-cherokee-trade-1765',
	how: `${said} (derived: what the skins fetched, over the weight carried down from Keowee). The loads held some light skins and a few beaver.`,
	cites
});
/**
 * The price of skins in the lists that The South-Carolina Gazette printed each week, 1732–57, read on the page
 * images: up to three issues a year. Black letter from 1749 defeats the OCR, so prices between them may be missing.
 */
const gazette = (
	year: Year,
	mid: number,
	least: number,
	most: number,
	said: string,
	more: string,
	issues: [date: string, item: string, page: number, quote: string][],
	others: Citation[] = []
): Point => ({
	years: [year, year],
	value: perPound(mid),
	...(least < most ? { low: perPound(most), high: perPound(least) } : {}),
	tier: 'C',
	source: 'sc-gazette-1757',
	how: `A pound’s price in Charles Town’s newspaper: ${said}. Here it is pounds of deerskin to the pound of South Carolina’s money (derived).${more}`,
	cites: [
		...issues.map(([date, item, page, quote]) =>
			read(
				`The South-Carolina Gazette, issue starting ${date}`,
				`https://archive.org/details/per_south-carolina-state-gazette-and-timothys-dail_${item}/page/n${page}`,
				quote
			)
		),
		...others
	]
});
export const TRADE_SKINS: Point[] = [
	{
		years: [1716, 1716],
		value: 4,
		low: 8 / 3,
		high: 4,
		tier: 'C',
		source: 'sc-indian-trade-1718',
		how: 'Four pounds of heavy dressed deerskin to the pound of South Carolina’s money, from the five shillings a pound that the colony’s commissioners set for buying from Native hunters (derived). They sold 190 skins for cash at 7s 6d a pound that July, the end of the range.',
		cites: [
			SC_TRADE(
				72,
				'66%20thru131',
				'White Deer Skins, from a Pound upwards, five Shillings per Pound Weight'
			),
			SC_TRADE(92, '66%20thru131', [
				'at the Rate of five Shillings per Pound',
				'one hundred and ninety Deer Skins (for Cash) at seven Shillings and six Pence per Pound'
			])
		]
	},
	{
		years: [1717, 1717],
		value: 2,
		low: 1,
		high: 4,
		tier: 'D',
		source: 'sc-indian-trade-1718',
		how: 'About two pounds of heavy dressed deerskin to the pound of South Carolina’s money: the middle of a year in which skins rose from five shillings a pound in March to 20 in December, the ends of the range (derived). In March a debt in skins at 2s 6d could be paid in money at double. In December cloth cost 76 pounds of skins or £76.',
		cites: [
			SC_TRADE(171, '132%20thru%20217', 'at double the Rate and Prices'),
			SC_TRADE(
				241,
				'218%20thru%20321',
				'after the Rate of seventy-six Pounds of Skins per Peece, or the same Sum of current Money'
			)
		]
	},
	{
		years: [1718, 1718],
		value: 1,
		low: 0.86,
		high: 1,
		tier: 'D',
		source: 'sc-indian-trade-1718',
		how: 'One pound of heavy dressed deerskin to the pound of South Carolina’s money, as in December 1717. An auction in March 1718 came to about 23 shillings a pound, the end of the range: 77 skins fetched £137 19s, taken at the 1.54 pounds that such skins averaged that summer (derived).',
		cites: [
			SC_TRADE(
				313,
				'218%20thru%20321',
				'four hundred and eighty heavy drest Deer, weighing seven hundred and forty Pounds Weight'
			),
			SC_TRADE(263, '218%20thru%20321', [
				'the Sale of seventy-seven Skins at Vendue',
				'one hundred thirty-seven Pounds, nineteen Shillings'
			]),
			SC_TRADE(
				241,
				'218%20thru%20321',
				'after the Rate of seventy-six Pounds of Skins per Peece, or the same Sum of current Money'
			)
		]
	},
	gazette(
		1732,
		14.75,
		13,
		16,
		'13s to 13s 6d in April; 16s in December; 15s in December; the value is their mean (derived)',
		'',
		[
			[
				'1732-04-01',
				'the-south-carolina-gaze_april-01-08-1732_14',
				2,
				'Skins 13 s. to 13 s. 6 d. per Pound'
			],
			['1732-12-02', 'the-south-carolina-g_december-02-09-1732_47', 3, 'Skins 16 s.'],
			['1732-12-23', 'the-south-carolina-g_december-23-30-1732_50', 2, 'Skins 15 s.']
		]
	),
	gazette(
		1733,
		16.708333,
		15,
		18.75,
		'15s in January; 17s in March; 17s 6d to 18s 9d in July; the value is their mean (derived)',
		'',
		[
			['1733-01-13', 'the-south-carolina-ga_january-13-20-1733_53', 2, 'Skins 15 s.'],
			['1733-03-10', 'the-south-carolina-gaze_march-10-17-1733_61', 2, 'Skins 17 s.'],
			[
				'1733-07-21',
				'the-south-carolina-gazet_july-21-28-1733_80',
				2,
				'Skins 17 s. 6 d. to 18 s. 9 d. per'
			]
		]
	),
	gazette(
		1734,
		18.416667,
		17.5,
		20,
		'19s 6d to 20s in March; 17s 6d in May; 18s in November; the value is their mean (derived)',
		'',
		[
			['1734-03-23', 'the-south-carolina-gazet_march-23-30-1734_9', 4, 'Skins 19 s. 6 d. to 20 s.'],
			['1734-05-25', 'the-south-carolina-g_may-25-june-01-1734_18', 1, 'Skins 17 s. 6 d.'],
			['1734-11-30', 'the-south-c_november-30-december-07-1734_45', 1, 'Skins per Pound 18 s.']
		]
	),
	gazette(
		1735,
		19.375,
		19,
		19.75,
		'19s in March; 19s 9d in November; the value is their mean (derived)',
		'',
		[
			['1735-03-15', 'the-south-carolina-gaze_march-15-22-1735_60', 2, 'Skins per Pound 19 s.'],
			['1735-11-15', 'the-south-carolina-g_november-15-22-1735_95', 2, 'Skins per Pound 19 s. 9 d.']
		]
	),
	gazette(1736, 20, 20, 20, '20s in March and October', '', [
		['1736-03-20', 'the-south-carolina-gaz_march-20-27-1736_113', 4, 'Skins per Pound 20 s.'],
		['1736-10-16', 'the-south-carolina-g_october-16-23-1736_143', 2, 'Skins 20 s.']
	]),
	gazette(
		1737,
		18.5,
		17.5,
		20,
		'20s in February; 17s 6d in June; 18s in July; the value is their mean (derived)',
		'',
		[
			['1737-02-19', 'the-south-carolina-_february-19-26-1737_161', 2, 'Skins 20 s.'],
			['1737-06-04', 'the-south-carolina-gaze_june-04-11-1737_176', 2, 'Skins 17 s. 6 d.'],
			['1737-07-16', 'the-south-carolina-gaze_july-16-23-1737_182', 2, 'Skins 18 s']
		]
	),
	gazette(
		1739,
		17.75,
		17.5,
		18.5,
		'17s 6d in January; 17s 6d to 18s 6d in November; the value is their mean (derived)',
		'',
		[
			['1739-01-25', 'the-south-carolina-gazette_1739-01-25_260', 1, 'Skins 17 s. 6 d.'],
			[
				'1739-11-24',
				'the-south-_november-24-december-01-1739_301',
				2,
				'Skins 17 6 d. to 18 s. 6 d.'
			]
		]
	),
	gazette(
		1740,
		18.166667,
		17,
		19.5,
		'17s 6d to 18s 6d in January; 17s to 18s in May; 18s 6d to 19s 6d in September; the value is their mean (derived)',
		'',
		[
			[
				'1740-01-26',
				'the-south-c_january-26-february-02-1740_310',
				1,
				'Skins 17 6 d. to 18 s. 6 d.'
			],
			['1740-05-10', 'the-south-carolina-gazet_may-10-17-1740_325', 2, 'Skins 17 to 18 s.'],
			[
				'1740-09-13',
				'the-south-carolina_september-13-20-1740_343',
				1,
				'Skins 18 6 d. to 19 s. 6 d.'
			]
		]
	),
	gazette(
		1741,
		16.5,
		16.5,
		17.5,
		'16s 6d in July and September',
		' The governor of South Carolina later found 17s to 17s 6d in the Creek country for that year, which is in the range.',
		[
			['1741-07-23', 'the-south-carolina-gaze_july-23-30-1741_388', 2, 'Skins 16 s. 6 d. per lb.'],
			['1741-09-05', 'the-south-carolina_september-05-12-1741_394', 1, 'Skins 16 s. 6 d. per lb.']
		],
		[LEATHER_1753]
	),
	gazette(
		1742,
		16,
		15,
		17.5,
		'17s in March; 16s in November; 15s in December; the value is their mean (derived)',
		' The governor of South Carolina later found 17s to 17s 6d in the Creek country for that year, which is in the range.',
		[
			['1742-03-20', 'the-south-carolina-gaz_march-20-27-1742_418', 1, 'Skins 17 s. per lb.'],
			['1742-11-15', 'the-south-carolina-gazette_1742-11-15_451', 2, 'Skins per lb. 16 sh.'],
			['1742-12-27', 'the-south-carolina-gazette_1742-12-27_457', 1, 'Skins per lb. 15 sh.']
		],
		[LEATHER_1753]
	),
	gazette(
		1743,
		15.75,
		14,
		16.5,
		'15s in February; 16s 6d in September; the value is their mean (derived)',
		' The governor of South Carolina later found 16s 3d, then 14s, in the Creek country for that year, which is in the range.',
		[
			['1743-02-07', 'the-south-carolina-gazette_1743-02-07_463', 2, 'Skins per lb. 15 sh.'],
			['1743-09-26', 'the-south-carolina-gazette_1743-09-26_496', 1, 'Skins per lb. 16 sh. 6']
		],
		[LEATHER_1753]
	),
	gazette(
		1744,
		16.25,
		14,
		16.5,
		'16s 6d in January; 16s in September; the value is their mean (derived)',
		' The governor of South Carolina later found 14s to 16s in the Creek and Cherokee country for that year, which is in the range.',
		[
			['1744-01-30', 'the-south-carolina-gazette_1744-01-30_514', 1, 'Skins per lb. 16 sh. 6'],
			['1744-09-17', 'the-south-carolina-gazette_1744-09-17_547', 2, 'Skins per lb. 16 sh. 0']
		],
		[LEATHER_1753]
	),
	gazette(
		1745,
		16.5,
		16,
		16.5,
		'16s 6d in March and June',
		' The governor of South Carolina later found 16s to 16s 6d in the Cherokee country for that year, which is in the range.',
		[
			['1745-03-04', 'the-south-carolina-gazette_1745-03-04_571', 1, 'Skins, 16 sh 6 d. per Pound'],
			['1745-06-17', 'the-south-carolina-gazette_1745-06-17_586', 2, 'Skins, 16 sh. 6 d. per Pound']
		],
		[LEATHER_1753]
	),
	gazette(
		1746,
		16.25,
		16,
		16.5,
		'16s in March; 16s 6d in October; the value is their mean (derived)',
		'',
		[
			['1746-03-17', 'the-south-carolina-gazette_1746-03-17_625', 1, 'Skins, 16 sh 0 d. per Pound'],
			['1746-10-13', 'the-south-carolina-gazette_1746-10-13_652', 2, 'Deer Skins, 16 s 6 d per lb.']
		]
	),
	gazette(1747, 16, 16, 16, '16s in February', '', [
		['1747-02-16', 'the-south-carolina-gazette_1747-02-16_670', 1, 'Deer Skins, 16 s. 0 d per lb.']
	]),
	leather(1748, 15.75, 15, 16.5, '15s to 16s 6d in the Cherokee country in August 1748'),
	gazette(
		1749,
		14.5,
		12,
		16,
		'15s to 16s in March; 12s to 15s in August; 14s to 15s in December; the value is their mean (derived)',
		'',
		[
			['1749-03-06', 'the-south-carolina-gaz_march-06-13-1749_775', 1, 'Deer-Skins, 15 to 16 s.'],
			['1749-08-14', 'the-south-carolina-ga_august-14-21-1749_797', 1, 'Deer-Skins, 12 to 15 s.'],
			[
				'1749-12-18',
				'the-south-carolina-_december-18-25-1749_815',
				1,
				'Deer-Skins, per lb. 14 to 15 s.'
			]
		]
	),
	gazette(1750, 14, 14, 14, '14s in September', '', [
		['1750-09-17', 'the-south-carolina_september-17-24-1750_854', 1, 'Deer-Skins, per lb. 14 s.']
	]),
	gazette(
		1751,
		11.875,
		11,
		12.5,
		'12s in January; 11s to 12s 6d in May; 11s 3d to 12s 6d in September; the value is their mean (derived)',
		'',
		[
			['1751-01-21', 'the-south-carolina-g_january-21-28-1751_872', 1, 'Deer-Skins, per lb. 12 s.'],
			[
				'1751-05-06',
				'the-south-carolina-gazet_may-06-13-1751_887',
				2,
				'Deer-Skins, per lb. 11 to 12 s. 6'
			],
			[
				'1751-09-02',
				'the-south-carolina_september-02-13-1751_904',
				1,
				'Deer-Skins, per lb. 11 s. 3 d. to 12 s. & 6 d.'
			]
		]
	),
	gazette(1752, 11.875, 11.25, 12.5, '11s 3d to 12s 6d in August', '', [
		[
			'1752-08-10',
			'the-south-carolina-gazette_1752-08-10_949',
			3,
			'Deer-Skins, per lb. 11 s. 3 d. to 12 s. & 6 d.'
		]
	]),
	gazette(
		1753,
		12.083333,
		11.25,
		12.5,
		'11s 3d to 12s 6d in March and April; 12s 6d in November; the value is their mean (derived)',
		'',
		[
			[
				'1753-03-19',
				'the-south-carolina-gazette_1753-03-19_979',
				0,
				'Deer-Skins, per lb. 11 s. 3 d. to 12 s. & 6 d.'
			],
			[
				'1753-04-30',
				'the-south-carolina-gazette_1753-04-30_985',
				1,
				'Deer-Skins, per lb. 11 3 d. to 12 s. & 6 d.'
			],
			['1753-11-26', 'the-south-carolina-gazette_1753-11-26_1015', 0, 'Skins, per lb. 12 s. 6']
		]
	),
	gazette(1754, 13, 13, 13, '13s in May', '', [
		['1754-05-28', 'the-south-carolina_may-28-june-04-1754_1042', 3, 'Deer-Skins, 13 s.']
	]),
	gazette(1755, 13, 13, 13, '13s in February and August', '', [
		['1755-02-13', 'the-south-carolina_february-13-20-1755_1078', 1, 'Deer-Skins, 13 s.'],
		['1755-08-07', 'the-south-carolina-g_august-07-14-1755_1103', 1, 'Deer-Skins, 13 s.']
	]),
	gazette(
		1756,
		14.833333,
		14.5,
		15,
		'14s 6d in January; 15s in June and December; the value is their mean (derived)',
		'',
		[
			['1756-01-29', 'the-south-carolina-gazette_1756-01-29_1127', 1, 'Deer-Skins, 14 s. 6'],
			['1756-06-24', 'the-south-carolina-gazette_1756-06-24_1148', 2, 'Deer-Skins, 15 s.'],
			['1756-12-09', 'the-south-carolina-gazette_1756-12-09_1173', 0, 'Deer-Skins, 15 s.']
		]
	),
	gazette(
		1757,
		15.375,
		15,
		16,
		'15s 6d to 16s in January; 15s in June; the value is their mean (derived)',
		' At Fort Prince George, Keowee, a messenger’s 50 pounds of leather was put at 15s a pound that June.',
		[
			['1757-01-20', 'the-south-carolina-gazette_1757-01-20_1179', 2, 'Deer-Skins, 15 s. 6 to 16'],
			['1757-06-09', 'the-south-carolina-gazette_1757-06-09_1194', 8, 'Deer-Skins, 15 s.']
		],
		[LEATHER_1757]
	),
	{
		years: [1762, 1762],
		value: 1834 / 1527.4375,
		low: 1834 / 1527.4375,
		high: 2,
		tier: 'C',
		source: 'sc-cherokee-trade-1765',
		how: 'About 16s 8d a pound at the public’s auction in Charleston that November (derived: £1,527 8s 9d for a load of 1,834 pounds). The public store at Keowee allowed only ten shillings a pound to those who paid it in paper money, the end of the range, and called that a loss.',
		cites: [
			CHEROKEE_TRADE(518, 'one thousand eight hundred and thirty-four Weight'),
			CHEROKEE_TRADE(
				519,
				'one thousand five hundred twenty-seven Pounds, eight Shillings and nine Pence'
			),
			SKIN_MONEY
		]
	},
	auction(
		1763,
		14.023,
		13.68,
		14.907,
		'About 14 shillings a pound at three auctions in Charleston, from 14s 11d in February 1763 to 13s 8d in November',
		[
			CHEROKEE_TRADE(521, 'Total—2138 Lb. Wt.'),
			CHEROKEE_TRADE(
				524,
				'one thousand five hundred ninety-three Pounds, ten Shillings and five Pence'
			),
			CHEROKEE_TRADE(526, 'eight thousand and fifty-eight Pounds Weight of drest Deer Skins'),
			CHEROKEE_TRADE(
				529,
				'five thousand six hundred twenty-five Pounds, seventeen Shillings and eleven Pence'
			),
			CHEROKEE_TRADE(533, 'four thousand one hundred and nine Pounds Weight of drest Deer Skins'),
			CHEROKEE_TRADE(
				534,
				'two thousand eight hundred and ten Pounds, thirteen Shillings and two Pence'
			)
		]
	),
	auction(
		1764,
		13.936,
		12.5,
		15.246,
		'About 14 shillings a pound at two auctions in Charleston, 13s 6d in April 1764 and 15s 3d in November. The newspaper’s list had 12s 6d to 13s that March, the end of the range',
		[
			read(
				'The South-Carolina Gazette, issue starting 1764-03-10',
				'https://archive.org/details/per_south-carolina-state-gazette-and-timothys-dail_the-south-carolina-ga_march-10-17-1764_1547/page/n2',
				'Deer-Skins, 12 s. 6 to 13 s.'
			),
			CHEROKEE_TRADE(538, 'three thousand three hundred and eighty-five Pounds Weight'),
			CHEROKEE_TRADE(
				540,
				'two thousand two hundred eighty-two Pounds, fifteen Shillings and three Pence'
			),
			CHEROKEE_TRADE(545, 'one thousand one hundred and fifty-nine and an [half] Pounds'),
			CHEROKEE_TRADE(546, 'eight hundred and eighty-three Pounds, eighteen Shillings and one Penny')
		]
	),
	auction(
		1765,
		15.218,
		13,
		15.624,
		'About 15s 3d a pound at two auctions in Charleston, in June and October 1765. That May a pound was worth at least 13 shillings at Keowee, the end of the range',
		[
			CHEROKEE_TRADE(548, '334 Deer Skins and Beaver weighing 676½ Pounds'),
			CHEROKEE_TRADE(549, 'five hundred and twenty-eight Pounds, nine Shillings and four Pence'),
			CHEROKEE_TRADE(553, 'six hundred ninety-eight of drest Deer Skins'),
			CHEROKEE_TRADE(554, 'five hundred and seventeen Pounds, seven Shillings and nine Pence'),
			CHEROKEE_TRADE(
				597,
				'worth (at least) thirteen Shillings, at Keowee, and fourteen, if not fifteen, in this Town'
			)
		]
	)
];

// ── The Chumash shell beads ───────────────────────────────────────────────────
const FAUVELLE = (quote: string | string[]) =>
	read(
		'Fauvelle, M. (2025). The Trade Theory of Money. Journal of Archaeological Method and Theory 32:23, p. 6',
		'https://doi.org/10.1007/s10816-025-09694-9',
		quote
	);
export const CHUMASH_AGE = FAUVELLE('as money for over a thousand years prior to European contact');
export const CHUMASH_MONEY = FAUVELLE('In their trading they use beads for money');
export const CHUMASH_TRADE = FAUVELLE([
	'The scale of production on Santa Cruz Island in particular was so intense that many archaeologists have described the island as the “mint” for the region’s political-economic system',
	'Writing about the Chumash in 1792, for example, José Longinos Martínez wrote that “these Indians are fond of trafficking and commerce... In their trading they use beads for money. The beads are strung on long threads, arranged according to their value. The unit of exchange is a ponco of beads, which is two turns of the strings about the wrist and the extended third finger”',
	'In the early nineteenth century, Anglo-American sailor Daniel Hill also reported that shell beads circulated alongside Spanish coinage at the rate of two and a half hand-widths of beads per Spanish real'
]);
export const FAUVELLE_PONCO = FAUVELLE([
	'The unit of exchange is a ponco of beads',
	'two turns of the strings about the wrist and the extended third finger'
]);
export const CHUMASH_BEADS: Point[] = [
	{
		years: [1823, 1823],
		value: 20,
		tier: 'E',
		source: 'fauvelle-2025',
		how: 'Twenty hand-widths of beads to the Spanish dollar, from the two and a half to the real that the sailor Daniel Hill reported (derived). It is put at 1823, when he first came to the coast: the report may be from as late as about 1840. His own words were not read, only a modern account of them. Whether he meant the breadth of a hand or a turn round it is not known, which could double the length.',
		cites: [
			FAUVELLE('at the rate of two and a half hand-widths of beads per Spanish real'),
			read(
				'Goleta History. The Man Who Named Goleta',
				'https://goletahistory.com/the-man-who-named-goleta/',
				'He first set foot in our neck of the woods at Refugio Bay in 1823'
			)
		]
	}
];

// ── The Creek trade's chalk ───────────────────────────────────────────────────
export const SWAN = (page: number | string, quote: string | string[]) =>
	read(
		`Swan, C. (1795). Position and State of Manners and Arts in the Creek, or Muscogee Nation, in 1791, in Schoolcraft, H. R. (1855), Information Respecting the … Indian Tribes, vol. 5, p. ${page}`,
		'https://archive.org/details/historicalstatis05scho',
		quote
	);
const HAWKINS = (page: number, quote: string | string[]) =>
	read(
		`Letters of Benjamin Hawkins, 1796–1806 (1916). Collections of the Georgia Historical Society IX, p. ${page}`,
		'https://archive.org/details/lettersofbenjami00hawk',
		quote
	);
export const CHALK_MONEY = SWAN(263, 'command the price of 100 chalks, or $50');
export const CHALK_SKINS = HAWKINS(229, ['Valued in chalks, 4 to the dollar', '10 Deer skins 20']);
export const CHALK_TROUBLE = SWAN(261, 'when Lang owed him 170 chalks');
export const CHALKS: Point[] = [
	{
		years: [1791, 1791],
		value: 2,
		tier: 'C',
		source: 'swan-1855',
		how: 'Two chalks to the dollar, from a rifle’s price of 100 chalks, or $50, and a fine of 30 chalks, or $15 (derived). Caleb Swan, a United States deputy agent, reported both of the Creek country in 1791.',
		cites: [CHALK_MONEY, SWAN(281, 'thirty chalks, or fifteen dollars')]
	},
	{
		years: [1796, 1797],
		value: 4,
		low: 3,
		high: 4,
		tier: 'C',
		source: 'hawkins-1916',
		how: 'Four chalks to the dollar, in the papers of the agent Benjamin Hawkins. Claims by Cusseta hunters whom five white men had robbed by August 1796 went by it, and so did debts sworn to in December 1797: five dollars were 20 chalks. One clerk’s account of July to November 1796 went by three.',
		cites: [
			CHALK_SKINS,
			HAWKINS(262, ['for a gun, 12 dollars, or a set of', 'five dollars paid Joseph 20']),
			HAWKINS(270, '140 chalks, 3 equal to 1 dollar')
		]
	},
	{
		years: [1798, 1798],
		value: 4,
		tier: 'D',
		source: 'hawkins-1916',
		how: 'An estimate: four chalks to the dollar, the rate of 1796–97, carried on a year.',
		cites: [CHALK_SKINS]
	}
];

// ── The State of Franklin's money ─────────────────────────────────────────────
const HAYWOOD = (page: number, quote: string | string[]) =>
	read(
		`Haywood, J. (1823). The Civil and Political History of the State of Tennessee (1891 ed.), p. ${page}`,
		'https://archive.org/details/civilpoliticalhi00hayw',
		quote
	);
export const FRANKLIN_MONEY = read(
	'Ramsey, J. G. M. (1853). The Annals of Tennessee, p. 297',
	'https://archive.org/details/annalsoftennesse00rams',
	['deer skins, the pattern, six', 'in current money of the State of Franklin']
);
export const FRANKLIN: Point[] = [
	{
		years: [1785, 1785],
		value: 0.3,
		tier: 'C',
		source: 'haywood-1823',
		how: 'Six shillings to the dollar: the state’s law put 2½ dollars at 15 shillings of its money (derived). This is a legal rate. Ramsey wrote in 1853 that many of the goods that paid taxes could then be sold for coin at the law’s prices.',
		cites: [
			HAYWOOD(163, 'They by law estimated two dollars and a half to be'),
			FRANKLIN_MONEY,
			read(
				'Ramsey, J. G. M. (1853). The Annals of Tennessee, p. 297',
				'https://archive.org/details/annalsoftennesse00rams',
				'convertible into specie, at the prices designated by the law'
			)
		]
	}
];

export const HOUCK = (page: number | string, quote: string | string[]) =>
	read(
		`Houck, L. (1908). A History of Missouri, vol. 2. Chicago: R. R. Donnelley, p. ${page}`,
		'https://archive.org/details/historyofmissour02houc',
		quote
	);
export const PELTRY_MONEY = HOUCK(
	259,
	'a pound of shaved deer skin of good quality represented about twice the value of a livre'
);
/** What a silver dollar was worth in dollars of skins (Stoddard, who took over Upper Louisiana in 1804). */
const SILVER_IN_PELTRY = 1.25;
const STODDARD_PELTRY = read(
	'Stoddard, A. (1812). Sketches, Historical and Descriptive, of Louisiana. Philadelphia: Mathew Carey, p. 282',
	'https://archive.org/details/sketcheshistoric00stod',
	'one silver dollar was always deemed equal to one dollar and twenty five cents in peltry'
);
const SOLD_FOR_MORE =
	'That was a price in barter: a silver dollar counted as $1.25 in skins, so a pound was worth 32 cents in silver (derived). Skins brought the full 40 cents only at New Orleans.';
export const DEERSKINS: Point[] = [
	{
		years: [1776, 1776],
		value: 2.5 * SILVER_IN_PELTRY,
		low: 2.5,
		high: 5 * SILVER_IN_PELTRY,
		tier: 'D',
		source: 'houck-1908',
		how: `3⅛ pounds to the silver dollar, from 250 pounds paid for a house in St. Louis in 1776, which Billon reckoned as $100 in 1886, at the usual 40 cents. The poorest skins were 20 cents. ${SOLD_FOR_MORE}`,
		cites: [
			read(
				'Billon, F. L. (1886). Annals of St. Louis in its Early Days, p. 251',
				'https://archive.org/details/annalsofstlouisi00inbill',
				'two hundred and fifty pounds of deer skins ($100)'
			),
			PELTRY_MONEY,
			STODDARD_PELTRY
		],
		alone: true
	},
	{
		years: [1799, 1799],
		value: 2.5 * SILVER_IN_PELTRY,
		low: 2.5,
		high: 5 * SILVER_IN_PELTRY,
		tier: 'C',
		source: 'houck-1908',
		how: `3⅛ pounds to the silver dollar, from 40 cents a pound in the account of Upper Louisiana’s exports in 1799. Medium skins were 30 cents and poor ones 20. ${SOLD_FOR_MORE}`,
		cites: [
			HOUCK(238, 'each valued at forty cents per pound'),
			HOUCK(203, 'deer skins at the rate of two and one half lbs. to the dollar'),
			HOUCK(260, 'are taken in barter at the rate of forty cents per pound'),
			PELTRY_MONEY,
			STODDARD_PELTRY
		]
	},
	{
		years: [1805, 1805],
		value: 3,
		low: 2.5,
		high: 3,
		tier: 'C',
		source: 'houck-1908',
		how: 'Three pounds to the dollar: the St. Louis court made shaved deerskins legal tender at that rate from October to April, in 1805. For the rest of the year debts had to be paid in cash.',
		cites: [
			HOUCK(
				383,
				'shaved deer skins at the rate of three pounds to the dollar in the winter months, from October to April, should be a legal tender'
			)
		]
	},
	{
		years: [1806, 1807],
		value: 3,
		tier: 'D',
		source: 'houck-1908',
		how: 'The St. Louis court’s rate of 1805, three pounds of shaved deerskin to the dollar, carried forward.',
		cites: [
			HOUCK(
				383,
				'shaved deer skins at the rate of three pounds to the dollar in the winter months, from October to April, should be a legal tender'
			)
		]
	}
];

// ── Dentalium ─────────────────────────────────────────────────────────────────
export const DENTALIUM_MONEY = read(
	'Powers, S. (1877). Tribes of California. Washington: Government Printing Office, p. 21',
	'https://archive.org/details/tribescaliforni00powegoog',
	'an Indian would give $40 or $50 gold for a string'
);
export const DENTALIUM_STRINGS = read(
	'Kroeber, A. L. (1925). Handbook of the Indians of California. Washington: Bureau of American Ethnology, Bulletin 78, pp. 24 and 27',
	'https://archive.org/details/handbookofindian00kroe_0',
	[
		'Dentalia of the largest size were exceedingly scarce.',
		'Possession of a pair of such strings was sufficient to make a man well known. Shells are often but not always incised with fine lines or angles, and frequently slipped into the skin of a minute black and red snake, or wound spirally with strips of this skin. The ends of the cord are usually knotted into a minute tuft of scarlet woodpecker down. All these little devices evince the loving attention with which this money was handled but do not in the least enhance its value',
		'A house, 3 strings. A well-conditioned house of redwood planks, 5 strings. A fishing place, 1 to 3 strings.'
	]
);
export const DENTALIUM: Point[] = [
	{
		years: [1850, 1851],
		value: 1 / 45,
		low: 1 / 50,
		high: 1 / 2.5,
		tier: 'E',
		source: 'powers-1877',
		how: '$40 or $50 in gold for a string when American settlers first arrived, about 1850; $45 is the middle (derived). Powers wrote it down some twenty years later. By then a greater supply had brought the value down: he gives $10 for a string of five of the longest shells usually seen. The value is for a string of the longest and rarest shells. Kroeber’s “early ratings” run from $50 for one of eleven shells down to $2.50 for one of fifteen, the end of the range.',
		cites: [
			DENTALIUM_MONEY,
			read(
				'Powers, S. (1877). Tribes of California. Washington: Government Printing Office, p. 76',
				'https://archive.org/details/tribescaliforni00powegoog',
				'The longest ones usually seen are worth about $2; that is, $10 to the string'
			),
			read(
				'Kroeber, A. L. (1925). Handbook of the Indians of California. Washington: Bureau of American Ethnology, Bulletin 78, p. 24',
				'https://archive.org/details/handbookofindian00kroe_0',
				'the following appear to have been the approximate early ratings, which in recent years have become reduced about one-half'
			)
		]
	}
];

// ── Caracas's pearls ──────────────────────────────────────────────────────────
export const CHAUNU = (quote: string | string[]) =>
	read(
		'Chaunu, P. (1959). Séville et l’Atlantique, 1504–1650: Structures et conjoncture, vol. 1, ch. 12, notes 86–90, quoting the minutes of the Caracas council',
		'https://books.openedition.org/iheal/5745',
		quote
	);
export const PEARL_FISHERY = read(
	'Chaunu, P. (1959). Séville et l’Atlantique, 1504–1650: Structures et conjoncture, vol. 1, ch. 12, para. 30',
	'https://books.openedition.org/iheal/5745',
	'une large participation aux pêcheries de la Marguerite'
);
export const PEARL_MONEY = CHAUNU(
	'mandasen corriessen perlas por moneda y que se diessen onze granos de rrostrillo por un real'
);
export const PEARLS: Point[] = [
	{
		years: [1595, 1595],
		value: 88,
		tier: 'D',
		source: 'chaunu-1959',
		how: 'Eleven small pearls to the real, so 88 to the dollar (derived): the rate the town’s attorney asked the Caracas council to set in 1595. Some merchants refused pearls at the legal rate.',
		cites: [
			PEARL_MONEY,
			CHAUNU('un certain nombre de commerçants se refusent à accepter les perles au cours légal')
		]
	}
];

// ── Brazil's sugar and cloth ──────────────────────────────────────────────────
export const LIMA_SUGAR = (page: number, quote: string | string[]) =>
	read(
		`Lima, F. C. G. C. (2012). Sugar and metals as commodity money in colonial Brazil. IE-UFRJ Discussion Paper 008, p. ${page}`,
		'https://www.ie.ufrj.br/images/IE/TDS/2012/008_2012_IE_TD_008.pdf',
		quote
	);
const PATACA = read(
	'Coimbra, Á. da V. (1959). Noções de numismática brasileira (II). Revista de História 38, p. 449',
	'https://revistas.usp.br/revhistoria/article/download/107505/105910/190698',
	'as denominadas patacas espanholas que valiam 320 réis'
);
export const SUGAR_SLAVERY = LIMA_SUGAR(
	6,
	'Production in general was based on slavery, first using the local Indians, who were gradually substituted by African manpower'
);
export const SUGAR_AS_MONEY = LIMA_SUGAR(
	17,
	'for such a price the creditors will be forced to accept it in payment of debts as if it was current money'
);
const BRAZIL_COIN = read(
	'Coimbra, Á. da V. (1959). Noções de numismática brasileira (II). Revista de História 38, p. 459',
	'https://revistas.usp.br/revhistoria/article/download/107505/105910/190698',
	'se levantasse dez por cento'
);
const sugar = (
	year: Year,
	reis: number,
	hub: 'X-XSD' | 'X-PTR',
	how: string,
	cites: Citation[],
	range?: [number, number]
): Point => {
	const unit = hub === 'X-XSD' ? 320 : 1;
	return {
		years: [year, year],
		value: unit / reis,
		...(range ? { low: unit / range[1], high: unit / range[0] } : {}),
		tier: 'D',
		source: 'lima-2012-sugar',
		hub,
		how: `${how} ${
			hub === 'X-XSD'
				? year < 1640
					? 'The Spanish dollar is taken at 320 réis, its rate in Brazil by 1641.'
					: 'The Spanish dollar then passed at 320 réis.'
				: 'It is read in Portugal’s réis; Brazil’s own coin, struck from 1695, held less gold and silver.'
		} Such rates were usually above the price in coin.`,
		cites: [...cites, ...(hub === 'X-XSD' ? [PATACA] : [BRAZIL_COIN]), SUGAR_AS_MONEY]
	};
};
export const BRAZIL_SUGAR: Point[] = [
	sugar(
		1614,
		1000,
		'X-XSD',
		'1,000 réis an arroba in Rio de Janeiro, where the governor made sugar legal money.',
		[LIMA_SUGAR(5, 'having fixed the value of the arroba of white sugar at 1$000')]
	),
	sugar(
		1625,
		800,
		'X-XSD',
		'800 réis an arroba, set in Rio de Janeiro. Growers in Bahia got 675, the end of the range.',
		[LIMA_SUGAR(16, 'the price of sugar in Rio was set at 800 réis')],
		[675, 800]
	),
	sugar(
		1641,
		1280,
		'X-XSD',
		'Four pesos, 1,280 réis, an arroba, set by Rio de Janeiro’s council in February 1641. Merchants had offered 1,000, the end of the range.',
		[LIMA_SUGAR(16, 'at the price of four pesos [1280 réis]')],
		[1000, 1280]
	),
	sugar(
		1642,
		800,
		'X-XSD',
		'800 réis an arroba in Rio de Janeiro and 1,000 in Bahia. Merchants in Rio offered only 400. The range covers both.',
		[
			LIMA_SUGAR(17, [
				'the price of sugar should be officially set at 800 réis',
				'white sugar was set at one thousand réis an arroba'
			])
		],
		[400, 1000]
	),
	sugar(1697, 1500, 'X-PTR', '1,500 réis an arroba, set for Bahia in 1697.', [
		LIMA_SUGAR(17, '1,500 réis an arroba of white sugar')
	]),
	sugar(1698, 1200, 'X-PTR', '1,200 réis an arroba, set for Bahia in May 1698.', [
		LIMA_SUGAR(17, 'set the price of white sugar at 1.200 réis')
	])
];

export const LIMA_CLOTH = (page: number | string, quote: string | string[]) =>
	read(
		`Lima, A. J. da S. (2006). Do “dinheiro da terra” ao “bom dinheiro”: moeda natural e moeda metálica na Amazônia colonial (1706–1750). Dissertation, UFPA, p. ${page}`,
		'https://www.repositorio.ufpa.br/bitstream/2011/4221/1/Dissertacao_DinheiroTerraBom.pdf',
		quote
	);
const MATOS = (page: number, quote: string) =>
	read(
		`Matos, F. L. A. de (2019). O comércio das “drogas do sertão” sob o monopólio da Companhia Geral do Grão-Pará e Maranhão (1755–1778). Doctoral thesis, UFPA, p. ${page}`,
		'https://pphist.propesp.ufpa.br/ARQUIVOS/teses/2019/Frederik%20-%20Tese%20completa%20-%20Vers%C3%A3o%20final.pdf',
		quote
	);
export const MARANHAO_MONEY = LIMA_CLOTH(106, 'única moeda instituída no Estado');
export const VIEIRA = read(
	'António Vieira, 1653, in Galante, L. A. V. (2009). Uma história da circulação monetária no Brasil do século XVII. Dissertation, UnB, p. 122',
	'https://repositorio.unb.br/bitstream/10482/4247/1/2009_LuisAugustoVicenteGalante_reduzida.pdf',
	[
		'O dinheiro desta terra é pano de algodão',
		'são duas varas deste pano, que valem dois tostões',
		'que chamamos meio cativos ou meio livres',
		'indigna de se dizer'
	]
);
const cloth = (
	years: [Year, Year],
	value: number,
	tier: Tier,
	how: string,
	cites: Citation[],
	more: Partial<Point> = {}
): Point => ({ years, value, tier, source: 'lima-2006-cloth', hub: 'X-PTR', how, cites, ...more });
export const MARANHAO_CLOTH: Point[] = [
	cloth(
		[1653, 1653],
		480 / 100,
		'D',
		'100 réis a vara: two varas, an Indigenous worker’s ordinary pay for a month, were worth two tostões, as António Vieira wrote in 1653. The Spanish dollar had passed at 480 réis in the neighbouring State of Brazil since 1643.',
		[
			VIEIRA,
			read(
				'Coimbra, Á. da V. (1959). Noções de numismática brasileira (II). Revista de História 38, p. 448',
				'https://revistas.usp.br/revhistoria/article/download/107505/105910/190698',
				'contramarcadas ao valor de 480 réis'
			)
		],
		{ hub: 'X-XSD' }
	),
	cloth(
		[1688, 1688],
		1 / 200,
		'D',
		'200 réis a vara, from 20,000 réis for a roll of 100 in the law of 22 March 1688 (derived). The law said it should pass as if it were silver. It came some months before Portugal raised its coin by a fifth, so the cloth may have been worth up to a fifth more in the new coin, the end of the range.',
		[
			LIMA_CLOTH(106, 'o rolo de pano de algodão de cem varas deveria correr por 20$000 réis'),
			MARANHAO_MONEY
		],
		{ low: 1 / 240, high: 1 / 200 }
	),
	cloth(
		[1724, 1724],
		1 / 200,
		'D',
		'200 réis a vara in 1724. Portugal’s Overseas Council said that people sold it to Piauí for metal coin at that price or a higher one.',
		[
			LIMA_CLOTH(103, [
				'que tinha valor de 200 réis a vara',
				'vendido por moeda metálica pelo mesmo preço ou mais caro'
			]),
			MARANHAO_MONEY
		]
	),
	cloth(
		[1730, 1730],
		1 / 120,
		'D',
		'120 réis a vara in coin, for cloth that passed at 200: lists drawn up soon after 1729 for bringing in metal coin cut the roll of 100 varas from 20,000 réis to 12,000. Another kept 14,400, and cloth was selling at 80 or 90 a vara. The range covers these.',
		[
			LIMA_CLOTH(
				89,
				'reduzindo-se o valor do rolo de pano de algodão de 20$000 réis para 12$000 réis'
			),
			LIMA_CLOTH(84, 'Teria preço de 3 moedas em 14$400 réis'),
			LIMA_CLOTH(87, 'ser vendido por 80 e 90 réis a vara'),
			MARANHAO_MONEY
		],
		{ low: 1 / 144, high: 1 / 80 }
	),
	cloth(
		[1740, 1741],
		1 / 90,
		'D',
		'80 to 100 réis a vara, from the 8,000 or 10,000 that the bishop of Maranhão said a roll of 100 was worth in 1740, no longer 20,000; 90 is the middle (derived). In Piauí in 1741 a roll brought only 5,000 or 6,000 in gold, the end of the range.',
		[
			LIMA_CLOTH(105, 'somente valiam 10$000 ou 8$000 réis'),
			LIMA_CLOTH(49, 'correra o rolo de pano por somente 5$000 ou 6$000 réis em ouro'),
			MARANHAO_MONEY
		],
		{ low: 1 / 100, high: 1 / 50 }
	)
];

// ── Pará's cacao ──────────────────────────────────────────────────────────────
export const PARA_LABOUR = [
	LIMA_CLOTH(75, 'para a extração e cultivo dos gêneros'),
	LIMA_CLOTH(62, 'os vendiam para os moradores, por preços estipulados, pagos com a moeda natural')
];
export const PARA_COIN_ARRIVES = LIMA_CLOTH(182, 'em maio de 1750');
const ALDEN = (page: number, quote: string) =>
	read(
		`Alden, D. (1976). The Significance of Cacao Production in the Amazon Region during the Late Colonial Period. Proceedings of the American Philosophical Society 120(2), p. ${page}`,
		'https://www.jstor.org/stable/986517',
		quote
	);
/** Réis an arroba, free on board at Belém (Alden, appendix 1). No ship came in 1748. */
const BELEM_CACAO: Record<number, number> = {
	1730: 4000,
	1731: 4800,
	1732: 4800,
	1733: 4800,
	1734: 4800,
	1735: 4200,
	1736: 3600,
	1737: 3600,
	1738: 3600,
	1739: 3600,
	1740: 3000,
	1741: 2800,
	1742: 2400,
	1743: 1500,
	1744: 1500,
	1745: 1200,
	1746: 1200,
	1747: 800,
	1749: 1200,
	1750: 1000
};
const CACAO_REMARKS: Record<number, string> = {
	1730: ' A royal judge wrote soon after 1729 that it had passed the set rate of 3,600, to about 4,500. Before the rise, a craftsman’s pay in cacao had been worth only 1,200 an arroba in coin.',
	1733: ' About September 1733 a meeting called by the governor raised the set rate, at which cacao paid debts, from 3,600 to the same 4,800.',
	1744: ' A roll of cotton cloth, worth 5,000 to 10,000 réis in coin in 1740–41, was bought for four arrobas in 1744: 1,250 to 2,500 an arroba (derived).',
	1750: ' The governor put it at ten tostões, the same 1,000, in 1752.'
};
const CACAO_CITES: Record<number, Citation[]> = {
	1730: [
		LIMA_CLOTH(85, [
			'em um cruzado (400 réis)',
			'com valor de 3$600 réis por arroba',
			'naquele momento valia 15 tostões (1$500 réis)'
		])
	],
	1733: [LIMA_CLOTH(42, 'que foi de 3$600 para 4$800 réis por arroba')],
	1744: [
		LIMA_CLOTH(39, 'comprados por sua vez a quatro arrobas de cacau por cada rolo'),
		LIMA_CLOTH(105, 'somente valiam 10$000 ou 8$000 réis'),
		LIMA_CLOTH(49, 'correra o rolo de pano por somente 5$000 ou 6$000 réis em ouro')
	],
	1750: [MATOS(145, 'no ano da escrita da carta (1752) valia 10 tostões')]
};
export const PARA_CACAO: Point[] = [
	cloth(
		[1723, 1724],
		1 / 1550,
		'D',
		'1,550 réis an arroba in coin, the middle of the 1,500 to 1,600 that it fetched in Portugal in 1724 (derived); in Pará it may have been worth less. There it paid debts at a set rate of 3,600 réis, or about 4,000 once cleared for export, the end of the range. The bishop, owed 800,000 réis, said that he really got 280,000.',
		[
			LIMA_CLOTH(103, [
				'a arroba do cacau valia naquele tempo entre 1$500 e 1$600 réis',
				'ficava reduzido a 280$000 réis'
			]),
			LIMA_CLOTH(86, '3$600 réis para se despachar e depois de despachado por 4$010 réis'),
			LIMA_CLOTH(154, 'a arroba de cacau 3$600 réis')
		],
		{ low: 1 / 4000, high: 1 / 1400 }
	),
	...Object.entries(BELEM_CACAO).map(([y, reis]): Point => {
		const year = Number(y) as Year;
		return {
			years: [year, year],
			value: 1 / reis,
			...(year === 1730 ? { low: 1 / 4500, high: 1 / 1200 } : {}),
			tier: 'C',
			source: 'alden-1976',
			hub: 'X-PTR',
			how: `${reis.toLocaleString('en-GB')} réis an arroba, the price of cacao loaded for export at Belém, from its customs registers.${CACAO_REMARKS[year] ?? ''}`,
			cites: [
				ALDEN(133, 'Cacao Exports from Belém do Pará, 1730–1822'),
				...(CACAO_CITES[year] ?? [])
			]
		};
	})
];
