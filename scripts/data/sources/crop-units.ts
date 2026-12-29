/**
 * Crops that were money of account: tobacco by the pound in Virginia and Maryland (R-142), and the
 * koku of stipend rice at Edo (R-143). They join the other units in trade-units.ts. The evidence, with
 * what was left out, is in docs/research/investigations/R-142-tobacco-notes/EXCHANGE-RATES.md and
 * R-143-agricultural-accounts/EXCHANGE-RATES.md.
 */
import type { Currency, QuantityPrices, Year } from '../../../src/lib/domain/types.js';
import { doc, read, type Citation } from '../cite.js';
import type { Point } from './trade-units.js';

export const CROP_UNITS: Currency[] = [
	{
		id: 'X-VAT',
		name: 'Virginia tobacco (pound)',
		aliases: [
			'tobacco',
			'tobacco note',
			'transfer note',
			'crop note',
			'Virginia',
			'Chesapeake',
			'Two Penny Act'
		],
		minorUnits: 2,
		issuers: [],
		region: 'americas',
		// The first tax was a pound of tobacco (1619); valued to 1788.
		validFrom: 1619,
		validTo: 1788,
		// “The official unit of account” by 1624 (Goldberg 2015, p. 26), and paid over as well.
		kind: 'account'
	},
	{
		id: 'X-MDT',
		name: 'Maryland tobacco (pound)',
		aliases: ['tobacco', 'tobacco note', 'transfer note', 'Maryland', 'Chesapeake'],
		minorUnits: 2,
		issuers: [],
		region: 'americas',
		validFrom: 1659,
		validTo: 1775,
		kind: 'national'
	},
	{
		id: 'X-JPS',
		name: 'Edo stipend rice (koku)',
		aliases: [
			'koku',
			'石',
			'rice',
			'張紙値段',
			'harigami nedan',
			'蔵米',
			'kuramai',
			'samurai stipend',
			'hatamoto',
			'gokenin',
			'fudasashi'
		],
		minorUnits: 2,
		issuers: [],
		region: 'asia',
		validFrom: 1652,
		validTo: 1866,
		kind: 'national'
	}
];
/** Quotes from page images and files read by hand. */
export const HSUS = (page: number, quote: string | string[]) =>
	read(
		`US Census Bureau (1975). Historical Statistics of the United States, Colonial Times to 1970, part 2, p. ${page}`,
		`https://fraser.stlouisfed.org/files/docs/publications/histstatus/pages/1995-1999/61075_1995-1999.pdf#page=${page - 1151}`,
		quote
	);
const MENARD_1973 = (page: number, quote: string | string[]) =>
	read(
		`Menard, R. R. (1973). Farm Prices of Maryland Tobacco, 1659–1710. Maryland Historical Magazine, 68(1), p. ${page}`,
		`https://msa.maryland.gov/megafile/msa/speccol/sc5800/sc5881/000001/000000/000269/pdf/msa_sc_5881_1_269.pdf#page=${page + 17}`,
		quote
	);
const GOLDBERG = (page: number, quote: string | string[]) =>
	read(
		`Goldberg, D. (2015). Money, Credit, and Banking in Virginia, 1585–1645, p. ${page}`,
		`https://economics.yale.edu/sites/default/files/goldberg-paper.pdf#page=${page}`,
		quote
	);
export const BROCK = (page: number, quote: string | string[]) =>
	read(
		`Brock, R. A., in Report on the Culture and Curing of Tobacco in the United States, Tenth Census (1880), vol. III, p. ${page} (read on the page image)`,
		`https://www2.census.gov/library/publications/decennial/1880/vol-03-agriculture/1880v3-22.pdf#page=${page - 166}`,
		quote
	);
const HENING_1772 = read(
	'Hening, W. W. Statutes at Large, vol. VIII, p. 515 (February 1772, ch. IV)',
	'https://usgenwebsites.org/vagenweb/hening/vol08-25.htm',
	'at the rate of twelve shillings and six pence for every hundred weight of gross tobacco'
);
export const HARIGAMI = read(
	'Heibonsha World Encyclopedia, “張紙値段”, at Kotobank',
	'https://kotobank.jp/word/%E5%BC%B5%E3%82%8A%E7%B4%99%E5%80%A4%E6%AE%B5-2075801',
	[
		'旗本・御家人の俸禄米を金で支給する際の公定換算値段',
		'値段の表示は米100俵（35石）当りの金額で行われた'
	]
);
const IWAHASHI = read(
	'Iwahashi, M. (1981). 近世日本物価史の研究, appendix table 1, pp. 460–465, as entered by the Global Price and Income History Group',
	'https://gpih.ucdavis.edu/files/Japan_rice_P_1620-1867.xls',
	'Price of one Koku of Rice given in Ryo or Monme'
);

const CHESAPEAKE: [Year, number][] = [
	[1619, 27.0],
	[1620, 12.0],
	[1621, 20.0],
	[1622, 18.0],
	[1623, 16.0],
	[1624, 13.0],
	[1631, 4.0],
	[1632, 3.4],
	[1633, 5.0],
	[1635, 5.0],
	[1636, 5.35],
	[1637, 3.0],
	[1638, 3.0],
	[1639, 3.0],
	[1640, 2.5],
	[1642, 4.2],
	[1643, 1.8],
	[1644, 2.55],
	[1645, 1.5],
	[1646, 2.2],
	[1647, 2.0],
	[1648, 1.5],
	[1649, 3.0],
	[1653, 2.6],
	[1654, 2.8],
	[1655, 2.0],
	[1656, 2.25],
	[1657, 2.0],
	[1658, 2.1]
];
/** year, mean, low, high, parenthesised (too few observations) */
const MENARD: [Year, number, number | null, number | null, boolean][] = [
	[1659, 1.65, null, null, true],
	[1660, 1.5, null, null, true],
	[1661, 1.5, null, null, false],
	[1662, 1.6, null, null, true],
	[1663, 1.55, null, null, true],
	[1664, 1.35, null, null, false],
	[1665, 1.1, null, null, false],
	[1666, 0.9, null, null, false],
	[1667, 1.1, null, null, false],
	[1668, 1.25, null, null, false],
	[1669, 1.15, null, null, false],
	[1670, 1.15, null, null, true],
	[1671, 1.05, null, null, false],
	[1672, 1.0, null, null, false],
	[1673, 1.0, null, null, false],
	[1674, 1.0, null, null, false],
	[1675, 1.0, null, null, false],
	[1676, 1.05, null, null, false],
	[1677, 1.15, null, null, false],
	[1678, 1.15, null, null, false],
	[1679, 1.05, null, null, false],
	[1680, 1.0, null, null, false],
	[1681, 0.9, null, null, false],
	[1682, 0.8, null, null, false],
	[1683, 0.8, 0.55, 1.0, true],
	[1684, 0.8, 0.55, 1.0, false],
	[1685, 1.0, 0.7, 1.8, false],
	[1686, 1.0, 0.55, 1.2, false],
	[1687, 0.85, 0.6, 1.0, false],
	[1688, 0.75, 0.5, 1.0, false],
	[1689, 0.7, 0.5, 1.0, false],
	[1690, 0.8, 0.5, 1.0, true],
	[1691, 0.8, 0.6, 1.0, true],
	[1692, 0.8, 0.6, 1.0, true],
	[1693, 0.75, 0.55, 1.0, false],
	[1694, 0.75, 0.35, 1.25, false],
	[1695, 0.75, 0.5, 1.0, false],
	[1696, 0.85, 0.6, 1.0, false],
	[1697, 0.9, 0.6, 1.5, false],
	[1698, 1.0, 0.6, 1.2, false],
	[1699, 1.05, 0.6, 1.5, false],
	[1700, 1.0, 0.6, 1.2, false],
	[1701, 0.95, 0.6, 1.2, false],
	[1702, 1.0, 0.7, 1.3, false],
	[1703, 0.85, 0.3, 1.0, false],
	[1704, 0.9, 0.6, 1.2, false],
	[1705, 0.8, 0.35, 1.2, false],
	[1706, 0.8, 0.25, 1.2, false],
	[1707, 0.9, 0.6, 1.2, false],
	[1708, 0.9, 0.4, 1.2, false],
	[1709, 0.9, 0.5, 1.2, false],
	[1710, 0.85, 0.3, 1.0, false]
];
/** year, observations, mean, low, high; 1772 and 1773 at the 33 1/3 rate, their ranges covering both */
const PROBATE: [Year, number, number, number | null, number][] = [
	[1711, 12, 0.97, 0.6, 1.0],
	[1712, 16, 1.0, 1.0, 1.0],
	[1713, 17, 1.0, 0.95, 1.0],
	[1714, 19, 0.71, 0.29, 0.75],
	[1715, 10, 0.72, 0.45, 0.75],
	[1716, 18, 0.8, 0.63, 1.44],
	[1717, 12, 0.79, 0.75, 1.13],
	[1718, 16, 0.89, 0.75, 1.35],
	[1719, 20, 1.04, 0.75, 1.5],
	[1720, 12, 1.19, 0.75, 1.5],
	[1721, 11, 0.97, 0.45, 1.5],
	[1722, 14, 0.86, 0.75, 1.13],
	[1723, 12, 1.07, 0.75, 1.13],
	[1724, 10, 0.9, 0.72, 1.08],
	[1725, 11, 1.05, 0.54, 1.8],
	[1726, 11, 0.91, 0.26, 1.13],
	[1727, 14, 0.82, 0.75, 1.13],
	[1728, 14, 0.67, 0.26, 0.75],
	[1729, 9, 0.7, 0.38, 0.99],
	[1730, 15, 0.67, 0.27, 1.13],
	[1731, 10, 0.65, 0.23, 0.9],
	[1732, 9, 0.74, 0.36, 0.9],
	[1733, 13, 0.84, 0.54, 1.13],
	[1734, 28, 0.97, 0.54, 1.26],
	[1735, 16, 0.93, 0.45, 1.5],
	[1736, 14, 1.02, 0.36, 2.25],
	[1737, 10, 0.93, 0.45, 1.5],
	[1738, 18, 1.02, 0.45, 1.8],
	[1739, 8, 1.01, 0.45, 1.5],
	[1740, 29, 0.8, 0.3, 1.2],
	[1741, 23, 0.62, 0.24, 1.05],
	[1742, 50, 0.67, 0.3, 1.0],
	[1743, 36, 0.67, 0.19, 1.2],
	[1744, 41, 0.63, 0.15, 1.0],
	[1745, 26, 0.56, 0.15, 1.2],
	[1746, 11, 0.61, 0.3, 1.0],
	[1747, 30, 0.45, null, 1.0],
	[1748, 16, 0.67, 0.24, 1.0],
	[1749, 26, 0.76, null, 1.5],
	[1750, 16, 1.16, 0.6, 1.89],
	[1751, 15, 1.16, 0.31, 1.54],
	[1752, 11, 1.48, 0.8, 1.6],
	[1753, 24, 1.16, 0.6, 1.6],
	[1754, 16, 1.04, 0.6, 1.33],
	[1755, 16, 0.85, 0.4, 1.6],
	[1756, 11, 1.07, 0.91, 1.21],
	[1757, 17, 1.16, 0.63, 1.9],
	[1758, 14, 1.29, 0.73, 2.73],
	[1759, 13, 2.05, 1.28, 3.0],
	[1760, 15, 1.6, 0.8, 2.72],
	[1761, 12, 1.54, 1.0, 2.0],
	[1762, 30, 1.39, null, 3.0],
	[1763, 20, 1.1, 0.88, 1.44],
	[1764, 10, 1.26, 1.04, 1.5],
	[1765, 12, 1.33, 0.9, 1.62],
	[1766, 10, 1.45, 1.17, 1.8],
	[1767, 22, 1.63, 0.72, 2.16],
	[1768, 14, 1.81, 1.13, 3.0],
	[1769, 14, 2.23, 1.35, 3.0],
	[1770, 26, 2.06, 1.13, 2.52],
	[1771, 18, 1.9, 0.9, 2.7],
	[1772, 19, 1.64, 0.86, 2.4],
	[1773, 10, 1.64, 0.86, 2.93],
	[1774, 12, 1.41, 0.9, 2.52],
	[1775, 14, 1.67, 1.2, 2.43]
];
/**
 * Ryō a koku, 1652–1863: column J of the GPIH file, headed "Edo" and "Bakufu gov't". That it is the
 * posted price (harigami nedan) is inferred: it starts in 1652, when the postings do, and has the same
 * figure as a published table of them in all 16 tenth years from 1660 to 1810. From 1820 the two differ.
 */
const POSTED: number[] = [
	0.63, 0.68, 0.66, 0.69, 0.69, 0.7, 0.84, 0.84, 1.4, 0.71, 0.66, 0.93, 0.93, 0.99, 1.06, 1.17,
	1.17, 1.21, 1.01, 0.89, 0.96, 1.01, 1.17, 1.09, 0.91, 0.79, 0.76, 0.96, 1.34, 1.41, 0.84, 0.7,
	0.71, 0.73, 0.86, 0.86, 0.79, 0.81, 0.76, 0.67, 0.81, 0.74, 0.83, 0.93, 1.11, 1.04, 1.2, 1.39,
	1.24, 1.37, 1.29, 1.19, 1.13, 1.01, 1.1, 1.14, 1.06, 1.01, 0.94, 1.14, 1.51, 1.57, 2.24, 1.74,
	2.09, 2.15, 1.81, 0.91, 1.15, 1.41, 0.86, 0.73, 0.73, 0.87, 0.8, 0.73, 0.71, 0.65, 0.61, 0.82,
	1.04, 0.81, 0.69, 0.73, 0.84, 1.01, 1.56, 1.19, 1.34, 1.16, 1.21, 0.95, 0.87, 1.08, 1.19, 1.16,
	1.18, 1.21, 1.04, 0.99, 0.73, 0.74, 1.03, 1.31, 1.21, 1.23, 1.16, 0.89, 0.84, 0.99, 1.11, 1.11,
	1.0, 1.14, 1.25, 1.14, 1.14, 1.05, 1.11, 1.09, 1.05, 0.83, 0.91, 1.07, 1.12, 1.08, 1.02, 0.93,
	0.91, 1.01, 1.14, 1.35, 1.09, 1.12, 1.43, 1.23, 1.08, 0.96, 0.97, 1.28, 1.21, 1.15, 1.0, 1.11,
	1.04, 1.05, 1.01, 1.09, 1.23, 1.11, 1.08, 0.91, 0.86, 0.89, 0.93, 1.02, 1.23, 0.98, 0.88, 0.86,
	0.87, 0.93, 0.98, 0.96, 1.09, 1.04, 0.89, 0.86, 0.89, 1.09, 1.02, 0.97, 1.01, 1.12, 1.0, 0.88,
	1.16, 1.15, 1.17, 1.14, 1.11, 1.56, 1.43, 1.53, 3.03, 2.0, 2.03, 1.2, 1.17, 1.17, 1.11, 1.11,
	1.49, 1.43, 1.77, 1.26, 1.17, 1.6, 1.66, 1.26, 1.49, 1.86, 2.06, 1.86, 1.91, 1.69, 1.89, 1.77,
	1.4, 2.11, 2.09, 2.23
];

/** Pounds of tobacco to the pound, from pence a pound of tobacco. */
const lbs = (pence: number) => 240 / pence;
/** The same from shillings a hundredweight, which for tobacco was 100 pounds. */
const cwt = (shillingsEach: number) => 2000 / shillingsEach;

export const MARYLAND_TOBACCO: Point[] = [
	...MENARD.map(([year, d, low, high, few], i): Point => ({
		years: [year, year],
		value: lbs(d),
		...(low && high ? { low: lbs(high), high: lbs(low) } : {}),
		tier: year >= 1683 && !few ? 'C' : 'D',
		source: 'menard-1973',
		how:
			year >= 1683
				? `Tobacco on Maryland plantations averaged ${d.toFixed(2)}d sterling a pound in the estate inventories of ${year}${few ? ', on fewer than eight prices' : ''}. A debt in tobacco was often reckoned at less.`
				: `About ${d.toFixed(2)}d sterling a pound in ${year}. Most Maryland estates were then valued in tobacco itself, so the price is worked out from what goods cost in it, against 1677.`,
		cites:
			i && year !== 1683
				? []
				: [
						MENARD_1973(83, 'Through 1680 most inventories were appraised in tobacco.'),
						MENARD_1973(82, 'Debts due in tobacco were often discounted when evaluated in sterling')
					]
	})),
	...PROBATE.map(([year, n, d, low, high], i): Point => ({
		years: [year, year],
		value: lbs(d),
		...(low ? { low: lbs(high), high: lbs(low) } : {}),
		tier: 'C',
		source: 'hsus-1975-tobacco',
		how: `Tobacco averaged ${d.toFixed(2)}d sterling a pound in ${n} probate prices of ${year} from two Maryland counties.${year >= 1740 && year <= 1751 ? ' They were in Maryland’s paper money, which the study takes at up to twice sterling’s count, so the Maryland pound here, a better one, gives fewer pence.' : ''}${year === 1732 ? ' That year’s law made it legal tender at a penny a pound in Maryland’s money.' : ''}${year === 1772 || year === 1773 ? ' The study prices it at two rates of exchange. This is the one of the years around; the range covers both.' : ''}`,
		cites: i
			? year === 1732
				? [BROCK(221, 'In 1732 tobacco was made a legal tender in Maryland at 1d. a pound')]
				: []
			: [
					HSUS(1198, 'Prices of Maryland Tobacco: 1711 to 1775'),
					BROCK(223, 'Tobacco was the great currency of Maryland until just before the Revolution.')
				]
	}))
];

/** What public tobacco sold for, by the men who had bought it, asked by the Board of Trade in 1716. */
const QUITRENT_1716 = read(
	'Journal of the Commissioners for Trade and Plantations, vol. 3, pp. 189–190 (6 November 1716)',
	'https://www.british-history.ac.uk/jrnl-trade-plantations/vol3/pp186-196',
	[
		'from the year 1705, till the year 1714, exclusive',
		'from two shillings and six pence to six shillings per cent.'
	]
);
const HENING_4 = (page: string, file: string, quote: string) =>
	read(
		`Hening, W. W. Statutes at Large, vol. IV, p. ${page}`,
		`https://usgenwebsites.org/vagenweb/hening/vol04-${file}.htm`,
		quote
	);
/**
 * Virginia's money for £1 sterling in 1711–13 and 1720: McCusker's exchange, as the Virginia pound's series
 * holds it. The two sterling prices are put into Virginia's money with it, because years between are only
 * estimated from prices in the same money.
 */
const EXCHANGE_1712 = 1.1;
const EXCHANGE_1720 = 1.116;
/** Colonel Cabell's prices in the war's paper, shillings a hundredweight (Brock, p. 224). */
const CABELL_PAPER: [Year, number][] = [
	[1777, 34],
	[1778, 70],
	[1779, 400],
	[1780, 1000]
];

/**
 * Brock's table of Virginia's prices (p. 224) in Menard's years. 1661 and 1662 are prices in Virginia,
 * known from a pamphlet of 1760, so they only widen the range. 1682 is a rate fixed by law. Left out:
 * 2d in 1704 and in 1729 (the last figure is a worn 9, not a 0). Nothing in his text says where they are
 * from. 1704's is over twice Maryland's price, and about 1732 he gives the planter "not more than one
 * penny half-penny".
 */
const OWN: Record<Year, { high?: number; how: string; cite: Citation }> = {
	1661: {
		high: cwt(12),
		how: 'Virginia’s own price is put at 12s a hundredweight, 1.44d a pound, by a pamphlet of 1760: the range’s cheap end.',
		cite: BROCK(216, 'in 1662 its price in Virginia fell from 12s. to 10s. per hundred weight')
	},
	1662: {
		high: cwt(10),
		how: 'Virginia’s own price is put at 10s a hundredweight, 1.2d a pound, by a pamphlet of 1760: the range’s cheap end.',
		cite: BROCK(216, 'in 1662 its price in Virginia fell from 12s. to 10s. per hundred weight')
	},
	1682: {
		how: 'In November the assembly fixed it at 10s a hundredweight, 1.2d a pound: a rate set by law, not a price.',
		cite: BROCK(
			217,
			'In November, 1682, the price of tobacco was fixed at 10s. per hundred-weight.'
		)
	},
	...Object.fromEntries(
		[1705, 1706, 1707, 1708, 1709, 1710].map((year) => [
			year,
			{
				high: cwt(2.5),
				how: 'Public tobacco, taken for quitrents, sold in Virginia at 2s 6d to 6s a hundredweight in 1705–13: the range’s cheap end.',
				cite: QUITRENT_1716
			}
		])
	)
};

export const VIRGINIA_TOBACCO: Point[] = [
	...CHESAPEAKE.map(([year, d], i): Point => ({
		years: [year, year],
		value: lbs(d),
		tier: 'D',
		source: 'hsus-1975-tobacco',
		how: `Chesapeake tobacco averaged ${d.toFixed(2)}d sterling a pound in ${year}, from a handful of prices, often two or three.${year === 1633 ? ' In August 1633 a law had accounts kept in English money, not tobacco; by 1640 they were in tobacco again.' : ''}`,
		cites: i
			? []
			: [
					HSUS(
						1198,
						'Farm Prices of Maryland Tobacco, 1659 to 1710, and Chesapeake Tobacco, 1618 to 1658'
					),
					GOLDBERG(26, ['By 1624, tobacco', 'became the official unit of account'])
				]
	})),
	...MENARD.map(([year, d], i): Point => ({
		years: [year, year],
		value: lbs(d),
		low: lbs(d * 1.5),
		high: OWN[year]?.high ?? lbs(d),
		tier: 'D',
		source: 'menard-1973',
		how: `Maryland’s price in ${year}, ${d.toFixed(2)}d sterling a pound. Its author sees no reason not to use it for Virginia, but says the sweet-scented kind made as much as half as much again: the range.${OWN[year] ? ` ${OWN[year].how}` : ''}`,
		cites: [
			...(i
				? []
				: [
						MENARD_1973(84, ['that it cannot also be applied to Virginia', 'as much as 50% higher'])
					]),
			...(OWN[year] ? [OWN[year].cite] : [])
		]
	})),
	...PROBATE.filter(([year]) => year <= 1713).map(([year, , d]): Point => ({
		years: [year, year],
		value: lbs(d * EXCHANGE_1712),
		low: lbs(d * 1.5 * EXCHANGE_1712),
		high: cwt(2.5 * EXCHANGE_1712),
		hub: 'X-VAC',
		tier: 'D',
		source: 'hsus-1975-tobacco',
		how: `Maryland’s price in ${year}, ${d.toFixed(2)}d sterling a pound, put into Virginia’s money at £110 to £100, McCusker’s exchange (derived). The study that lends Maryland’s price to Virginia stops in 1710, so this carries it on. Sweet-scented tobacco made up to half as much again: the range’s dear end. Public tobacco, taken for quitrents, sold at 2s 6d to 6s a hundredweight in 1705–13: its cheap end.`,
		cites: [QUITRENT_1716]
	})),
	{
		years: [1720, 1720],
		value: lbs(1.5 * EXCHANGE_1720),
		low: lbs(2),
		high: lbs(1),
		hub: 'X-VAC',
		tier: 'D',
		source: 'board-of-trade-journal',
		how: 'In September 1720 Captain Hyde told the Board of Trade that a fair price was about 1½d sterling a pound in Virginia, “though in Virginia they call it 2d.”, and 1d in Maryland. That is 1.67d of Virginia’s money at £111.60 to £100, the exchange here for that year (derived). Another witness that month gave 1¾d with the charges there. By law it paid quitrents at 1d. The range runs from 1d to 2d.',
		cites: [
			read(
				'Journal of the Commissioners for Trade and Plantations, vol. 4, p. 210 (September 1720)',
				'https://www.british-history.ac.uk/jrnl-trade-plantations/vol4/pp204-214',
				'in Virginia about three half pence per pound'
			),
			read(
				'Journal of the Commissioners for Trade and Plantations, vol. 4 (16 September 1720)',
				'https://www.british-history.ac.uk/jrnl-trade-plantations/vol4/pp204-214',
				'the prime cost of tobacco in Virginia, with the charges there'
			),
			HENING_4('79', '04', 'either in current money, or tobacco, at one penny per pound')
		]
	},
	{
		years: [1731, 1731],
		value: cwt(12.5),
		low: cwt(15),
		high: cwt(10),
		hub: 'X-VAC',
		tier: 'D',
		source: 'nelson-letters',
		how: 'William Nelson, a Virginia merchant, wrote in 1770 that tobacco was worth 12s 6d a hundred pounds “about 1731”, 1½d a pound (derived). He was remembering, and doesn’t say whose shillings; Virginia’s are taken. The range takes in the rates set by law in 1732 and 1736.',
		cites: [
			read(
				'Nelson Letter Book, in William and Mary College Quarterly, vol. 7 (1898–99), p. 27 (letter to Samuel Athawes, 1770)',
				'https://archive.org/details/williammarycolle07tyle/page/n39',
				'For about 1731 it was worth 12.6 per 100 lbs.'
			)
		]
	},
	{
		years: [1732, 1732],
		value: cwt(10),
		low: cwt(12.5),
		high: cwt(10),
		hub: 'X-VAC',
		tier: 'D',
		source: 'hening-4',
		how: 'An act of May 1732 let witnesses’ allowances, reckoned in tobacco, be paid in money at 10s a hundred pounds, 1.2d a pound, as the payer chose. A merchant remembered about 12s 6d for 1731: the range’s dear end.',
		cites: [HENING_4('353', '18', 'at the rate of ten shillings for every hundred pounds thereof')]
	},
	{
		years: [1736, 1736],
		value: cwt(15),
		low: lbs(2),
		high: cwt(15),
		hub: 'X-VAC',
		tier: 'D',
		source: 'hening-4',
		how: 'When a public warehouse burnt down, an act of August 1736 paid the owners 15s a hundred pounds, 1.8d a pound, for tobacco held in transfer notes, which passed as money, and for loose tobacco. Whole hogsheads were paid at 2d a pound: the range’s dear end.',
		cites: [
			HENING_4(
				'534',
				'27',
				'two pence per pound for the crop tobacco, and fifteen shillings per hundred for the rest'
			)
		]
	},
	{
		years: [1739, 1739],
		value: cwt(12.5),
		hub: 'X-VAC',
		tier: 'D',
		source: 'brock-1880',
		how: 'Henrico parish’s wardens could sell its tobacco at 12s 6d a hundredweight in 1739, 1½d a pound (derived).',
		cites: [BROCK(222, 'were empowered to sell the parish tobacco at 12s. 6d. per hundred-weight')]
	},
	{
		years: [1745, 1745],
		value: cwt(14),
		hub: 'X-VAC',
		tier: 'D',
		source: 'brock-1880',
		how: 'Tobacco was current in Virginia at 14s a hundredweight in 1745, by the minutes of the Friends of Henrico.',
		cites: [
			BROCK(
				222,
				'in 1745 tobacco appears to have been current in Virginia at 14s. per hundred-weight'
			)
		]
	},
	{
		years: [1746, 1754],
		value: lbs(2),
		hub: 'X-VAC',
		tier: 'C',
		source: 'brock-1880',
		how: 'The price current, by the records of the time: 2d a pound. The table gives it to 1746–54, though its footnote is printed “1746–’64”.',
		cites: [
			BROCK(
				224,
				"Price current, at which estimated according to contemporaneous records, 1746-'64, was 2d. per pound."
			)
		]
	},
	{
		years: [1755, 1755],
		value: lbs(2),
		low: lbs(2),
		high: cwt(10),
		hub: 'X-VAC',
		tier: 'C',
		source: 'va-act-1755',
		how: 'An act of November 1755 let debts in tobacco be paid in money at 16s 8d a hundred pounds, 2d a pound. The market was put at not under 10s.',
		cites: [
			read(
				'An act to enable the inhabitants of this colony to discharge their tobacco debts in money (1755), Encyclopedia Virginia',
				'https://encyclopediavirginia.org/primary-documents/an-act-to-enable-the-inhabitants-of-this-colony-to-discharge-their-tobacco-debts-in-money-for-this-present-year-1755/',
				'or in money, at the rate of sixteen shillings and eight pence, for every hundred pounds of nett tobacco'
			),
			BROCK(222, 'The price in 1755 is stated not to have been under 10s. per hundred-weight.')
		]
	},
	{
		years: [1756, 1756],
		value: cwt(15),
		low: cwt(18),
		high: cwt(12),
		hub: 'X-VAC',
		tier: 'D',
		source: 'brock-1880',
		how: 'In November 1756 the price was 12s to 18s a hundredweight; the middle is taken.',
		cites: [BROCK(222, 'the price from 12s. to 18s. per hundred-weight')]
	},
	{
		years: [1758, 1759],
		value: lbs(2),
		low: cwt(50),
		high: lbs(2),
		hub: 'X-VAC',
		tier: 'D',
		source: 'va-act-1758',
		how: 'The act of October 1758 again let debts in tobacco be paid at 2d a pound, and one of November 1759 did so for fees. The crop of 1758 had failed, and a merchant paid 50s a hundredweight, 6d a pound: the range. So the law’s rate was well below the market’s, and the king disallowed the first act in August 1759.',
		cites: [
			doc('va-act-1758', 'at the option of the payer'),
			BROCK(222, [
				'at 50s. per hundred-weight',
				'fees due in tobacco were made payable in money at 16s. 8d. per hundred-weight'
			])
		]
	},
	{
		years: [1760, 1775],
		value: cwt(22.5),
		low: cwt(25),
		high: cwt(12.5),
		hub: 'X-VAC',
		tier: 'D',
		source: 'brock-1880',
		how: 'Tobacco at 22s 6d a hundredweight, so 2.7d a pound (derived). That is the average of 1761–63, from 18s to 25s, in one account book, Pettus Ragland’s of Hanover county; the source gives it to all of 1760–75. Colonel Cabell’s diary has 20s to 22s for 1760–76. From 1772 officers’ fees in tobacco could be paid at 12s 6d, the range’s cheap end.',
		cites: [
			BROCK(222, [
				"during the years 1761-'63 ranged from 18s. to 25s. per hundred-weight, the average price being 22s. 6d.",
				'the price of tobacco from 1760 to 1776 was from 20s. to 22s. per hundred-weight'
			]),
			BROCK(224, 'of which the average price was 22s. 6d. per hundred-weight'),
			HENING_1772
		]
	},
	{
		years: [1776, 1776],
		value: cwt(21),
		low: cwt(22),
		high: cwt(10),
		hub: 'X-VAC',
		tier: 'D',
		source: 'brock-1880',
		how: 'Colonel Cabell’s diary has tobacco at 20s to 22s a hundredweight in 1760–76; the middle is taken. A letter of early 1776 hoped to buy at 10s to 12s 6d on the Eastern Shore: the range’s cheap end.',
		cites: [
			BROCK(
				223,
				'tobacco on the Eastern Shore if it could be purchased for about 10 or even 12s. 6d. current, per cwt.'
			),
			BROCK(222, 'the price of tobacco from 1760 to 1776 was from 20s. to 22s. per hundred-weight')
		]
	},
	...CABELL_PAPER.map(([year, shillings]): Point => ({
		years: [year, year],
		value: cwt(shillings),
		hub: 'X-VAC',
		tier: 'D',
		source: 'brock-1880',
		how: `Tobacco sold for ${shillings.toLocaleString('en-GB')}s a hundredweight in ${year}, by Colonel Cabell’s diary. That is in Virginia’s falling paper money, as the Virginia pound is here from 1777 to 1781, so the two go together.${year === 1780 ? ' The same page has £30 to £75 a hogshead at Richmond from January to December. That is far less, unless a hundredweight was meant.' : ''}`,
		cites: [
			BROCK(
				224,
				'In 1777 it sold for 34s.; in 1778, for 70s.; in 1779, for 400s.; in 1780, for 1,000s.; in 1781, for 2,000s. per cwt.'
			)
		]
	})),
	{
		// Coin again: not joined to 1780's paper, so 1781 has no value.
		years: [1782, 1785],
		value: cwt(38),
		low: cwt(40),
		high: cwt(36),
		hub: 'X-VAC',
		region: 'after-war',
		tier: 'D',
		source: 'brock-1880',
		how: 'Colonel Cabell’s diary has tobacco at 36s to 40s a hundredweight in 1782–85; the middle is taken. It also has 2,000s in 1781. That one is left out: Virginia’s paper fell from 75 to 1,000 for one within the year, and the diary gives no month.',
		cites: [BROCK(224, 'were doubtless the actual values')]
	},
	{
		years: [1786, 1788],
		value: cwt(25.5),
		low: cwt(30),
		high: cwt(21),
		hub: 'X-VAC',
		region: 'after-war',
		tier: 'D',
		source: 'brock-1880',
		how: 'Colonel Cabell’s diary has tobacco at 21s to 30s a hundredweight in 1786–88; the middle is taken.',
		cites: [BROCK(224, 'as from 21 to 30s.')]
	}
];

/**
 * Higo rice at Osaka's Dōjima market, 1701–1867, in silver monme a koku, for "In rice" (R-143):
 * column B of the GPIH file, a market price in every year. The koku is a measure of volume, left as it is.
 */
export const DOJIMA_RICE: QuantityPrices = {
	measure: 'rice',
	currency: 'X-JPM',
	place: 'Osaka',
	product: 'Higo rice',
	unit: 'koku',
	start: 1701,
	values: [
		83.2, 105.0, 88.9, 45.7, 39.4, 47.5, 101.0, 72.1, 62.5, 74.5, 68.1, 80.6, 149.0, 149.2, 111.0,
		125.0, 138.9, 127.9, 40.6, 65.6, 72.1, 42.8, 39.9, 44.8, 52.4, 47.1, 38.3, 38.3, 38.0, 31.0,
		44.3, 79.2, 46.9, 35.2, 43.2, 47.4, 51.9, 89.9, 68.8, 81.4, 68.8, 62.5, 70.7, 57.1, 74.5, 70.3,
		68.8, 64.9, 62.5, 60.1, 55.0, 44.9, 42.0, 55.3, 89.9, 72.3, 62.2, 65.9, 53.4, 50.0, 51.4, 68.9,
		60.7, 57.5, 62.4, 59.4, 68.6, 73.3, 68.8, 66.3, 62.7, 54.0, 49.4, 50.4, 53.1, 61.7, 54.3, 55.3,
		46.0, 44.6, 52.9, 72.2, 94.2, 68.3, 58.7, 97.6, 76.9, 63.5, 54.3, 52.4, 73.6, 84.1, 60.6, 59.1,
		73.6, 70.7, 60.1, 56.7, 65.4, 71.6, 65.9, 62.3, 54.3, 56.7, 53.3, 56.7, 68.3, 75.5, 59.8, 56.3,
		59.1, 59.7, 71.3, 68.4, 57.6, 68.4, 58.6, 52.4, 48.7, 60.3, 57.2, 58.3, 63.3, 59.7, 72.8, 57.0,
		55.1, 84.0, 69.8, 84.9, 71.8, 73.9, 114.2, 70.8, 84.2, 147.0, 93.4, 116.3, 63.0, 60.6, 77.9,
		72.5, 75.5, 77.5, 91.4, 83.6, 82.3, 87.1, 100.0, 138.5, 77.6, 86.0, 107.5, 80.9, 74.8, 77.1,
		102.8, 126.0, 113.3, 135.4, 136.3, 177.8, 165.0, 223.8, 422.3, 1326.9, 638.1
	],
	source: 'iwahashi-1981',
	basis:
		'The year’s price of rice from Higo at Osaka’s Dōjima market, by the koku, a measure of volume. It says nothing of rice stipends or of land assessed in koku.',
	digits: 1
};

export const STIPEND_RICE: Point[] = [
	...POSTED.map((ryo, i): Point => ({
		years: [1652 + i, 1652 + i],
		value: 1 / ryo,
		tier: 'C',
		source: 'iwahashi-1981',
		how: `A koku of rice was ${ryo.toFixed(2)} ryō in ${1652 + i} at the shogunate’s posted price, a mean of the year’s postings. It turned the rice of its retainers’ stipends into gold. The market’s price could differ. The table heads this column only “Edo” and “Bakufu gov’t”: that it is the posted price is inferred. It isn’t the worth of a fief’s koku, an estimate of harvest.`,
		cites: i ? [] : [HARIGAMI, IWAHASHI]
	})),
	{
		years: [1866, 1866],
		value: 35 / 80,
		tier: 'D',
		source: 'tankyuclub-kuramai',
		how: 'The posted price of spring 1866: 80 ryō for 100 bales, which were 35 koku. Two-thirds of the stipend was paid in gold at it and a third in rice.',
		cites: [
			read(
				'探究クラブ, “札旦那としての旗本・御家人”, from Kōda Shigetomo, 日本経済史研究, p. 128',
				'https://web.archive.org/web/20250621143451/http://tankyuclub.com/hudasashi/pg144.html',
				'米35石（100俵）につき80両の割合で換算する'
			)
		]
	}
];
