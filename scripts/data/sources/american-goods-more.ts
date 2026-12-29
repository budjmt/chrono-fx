/**
 * More goods that were money in the Americas (R-136, 2026-12-29): Indian corn in Massachusetts, bucks and
 * shaved deerskins west of the Appalachians, the Klamath River's dentalium shells, Caracas's pearls, and sugar and
 * cotton cloth in Brazil. Each point is a rate that its source states, or simple arithmetic on one
 * (derived). The evidence, with what was left out, is in
 * docs/research/investigations/R-136-silver-pesos/REPORT.md, section 36.
 */
import type { Currency, Tier, Year } from '../../../src/lib/domain/types.js';
import { read, type Citation } from '../cite.js';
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
		1788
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
const ZEISBERGER = (page: number, quote: string | string[]) =>
	read(
		`Zeisberger, D. (1910). History of the Northern American Indians, written 1779–80 (A. B. Hulbert and W. N. Schwarze, eds.). Columbus: Ohio State Archaeological and Historical Society, p. ${page}`,
		'https://archive.org/details/zeisbergerhistnaind00zeisrich',
		quote
	);
export const BUCK_MONEY = ZEISBERGER(57, [
	'A large buckskin is valued at a Spanish dollar',
	'two doeskins are regarded as equal in value to one buckskin'
]);
export const BUCKS: Point[] = [
	{
		years: [1779, 1780],
		value: 1,
		tier: 'C',
		source: 'zeisberger-1910',
		how: 'One Spanish dollar for a large buckskin, as the missionary David Zeisberger wrote on the Muskingum in 1779–80. Two doeskins made one buck.',
		cites: [BUCK_MONEY]
	},
	{
		years: [1788, 1788],
		value: 1 / 2,
		low: 1 / 2,
		high: 1,
		tier: 'D',
		source: 'zeisberger-1910',
		how: 'Two dollars, from 130 bucks that traders on the Wabash reckoned at $260 in silver in 1788 (derived). It was the ransom of a settler held by Kickapoo people, which the traders advanced in goods. He owed it on credit, and another 30 bucks were settled for $30, so a buck may have been worth only one.',
		cites: [
			read(
				'Biggs, W. (1922). Narrative of the Captivity of William Biggs among the Kickapoo Indians in Illinois in 1788, p. 33',
				'https://archive.org/details/narrativeofcapti00bigg',
				['which they considered equal to $260 in silver', 'took their thirty dollars of balance']
			)
		]
	}
];

const HOUCK = (page: number, quote: string | string[]) =>
	read(
		`Houck, L. (1908). A History of Missouri, vol. 2. Chicago: R. R. Donnelley, p. ${page}`,
		'https://archive.org/details/historyofmissour02houc',
		quote
	);
export const PELTRY_MONEY = HOUCK(
	259,
	'a pound of shaved deer skin of good quality represented about twice the value of a livre'
);
const SOLD_FOR_MORE =
	'That was the price at New Orleans, so in St. Louis goods cost more in skins than in coin.';
export const DEERSKINS: Point[] = [
	{
		years: [1776, 1776],
		value: 2.5,
		low: 2.5,
		high: 5,
		tier: 'D',
		source: 'houck-1908',
		how: `2½ pounds to the dollar: 250 pounds paid for a house in St. Louis in 1776, which Billon reckoned as $100 in 1886, at the usual 40 cents. The poorest skins were 20 cents. ${SOLD_FOR_MORE}`,
		cites: [
			read(
				'Billon, F. L. (1886). Annals of St. Louis in its Early Days, p. 251',
				'https://archive.org/details/annalsofstlouisi00inbill',
				'two hundred and fifty pounds of deer skins ($100)'
			),
			PELTRY_MONEY
		],
		alone: true
	},
	{
		years: [1799, 1799],
		value: 2.5,
		low: 2.5,
		high: 5,
		tier: 'C',
		source: 'houck-1908',
		how: `40 cents a pound, 2½ pounds to the dollar, in the account of Upper Louisiana’s exports in 1799. Medium skins were 30 cents and poor ones 20. ${SOLD_FOR_MORE}`,
		cites: [
			HOUCK(238, 'each valued at forty cents per pound'),
			HOUCK(203, 'deer skins at the rate of two and one half lbs. to the dollar'),
			HOUCK(260, 'are taken in barter at the rate of forty cents per pound'),
			PELTRY_MONEY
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
	}
];

// ── Dentalium ─────────────────────────────────────────────────────────────────
export const DENTALIUM_MONEY = read(
	'Powers, S. (1877). Tribes of California. Washington: Government Printing Office, p. 21',
	'https://archive.org/details/tribescaliforni00powegoog',
	'an Indian would give $40 or $50 gold for a string'
);
export const DENTALIUM: Point[] = [
	{
		years: [1850, 1851],
		value: 1 / 45,
		low: 1 / 50,
		high: 1 / 40,
		tier: 'E',
		source: 'powers-1877',
		how: '$40 or $50 in gold for a string when American settlers first arrived, about 1850; $45 is the middle (derived). Powers wrote it down some twenty years later. By then a greater supply had brought the value down: he gives $10 for a string of five of the longest shells usually seen. Strings and shells differed in length, and longer shells were worth far more.',
		cites: [
			DENTALIUM_MONEY,
			read(
				'Powers, S. (1877). Tribes of California. Washington: Government Printing Office, p. 76',
				'https://archive.org/details/tribescaliforni00powegoog',
				'The longest ones usually seen are worth about $2; that is, $10 to the string'
			)
		]
	}
];

// ── Caracas's pearls ──────────────────────────────────────────────────────────
const CHAUNU = (quote: string | string[]) =>
	read(
		'Chaunu, P. (1959). Séville et l’Atlantique, 1504–1650: Structures et conjoncture, vol. 1, ch. 12, notes 86–88, quoting the minutes of the Caracas council',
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
const LIMA_SUGAR = (page: number, quote: string | string[]) =>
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

const LIMA_CLOTH = (page: number, quote: string | string[]) =>
	read(
		`Lima, A. J. da S. (2006). Do “dinheiro da terra” ao “bom dinheiro”: moeda natural e moeda metálica na Amazônia colonial (1706–1750). Dissertation, UFPA, p. ${page}`,
		'https://www.repositorio.ufpa.br/bitstream/2011/4221/1/Dissertacao_DinheiroTerraBom.pdf',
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
