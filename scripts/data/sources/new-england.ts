/**
 * New England's paper pounds, 1703–1764 (R-136, 2026-12-28), by the price of an ounce of silver in
 * their bills. The ounce is taken as coined silver "of sterling alloy", as the bill of 1737 says (Felt, p. 93):
 * 28.77 g fine. So a pound held 28.77 × 20 ÷ the price in shillings (derived). Where a source gives
 * several prices for a year, the plain mean is used (derived).
 *
 * - Massachusetts, 1703–1738: the book kept by Edward Winslow, sheriff of Suffolk county (Davis, p. 368).
 *   Then Thomas Hutchinson's notes (Davis, p. 370) for 1739 and 1744–47, and Felt (p. 135) for 1740–42 and
 *   1749. 1743 and 1748 are New Hampshire's prices. Felt's 37s to 40s for 1746–48 is not used for 1747–48:
 *   Hutchinson and Belknap both have 50s to 60s in 1747, and the bills were redeemed near that in 1749–50.
 * - New Hampshire, 1709–1764: Belknap's table (vol. 3, p. 168), by the ounce to 1750, then by the dollar.
 * - Connecticut and Rhode Island: Massachusetts's prices to 1748, as the four colonies' bills passed
 *   together. Then Felt's 60s, Connecticut's act of 1755 and Rhode Island's own table of 1763. Governor
 *   Ward of Rhode Island gave rounder and mostly higher prices in 1740 (Potter and Rider, p. 55): they are in the
 *   notes, not the values, as Winslow's book was kept year by year.
 * - Rhode Island, 1786–89: its paper of 1786, by the Assembly's scale (Potter and Rider, p. 130).
 *
 * All read on the page images. The war years' paper is in state-scales.ts.
 */
import { book, read, type Citation } from '../cite.js';
import type { Tier, Year } from '../../../src/lib/domain/types.js';
import type { Standard } from './ancient.js';

/** 20 shillings' worth of coined silver, sterling's 925 parts fine, at one shilling the ounce. */
const OUNCE_SHILLINGS = 31.1034768 * 0.925 * 20;
/** The Spanish dollar at 4s 6d sterling, as for the war years (state-scales.ts), at one shilling the dollar. */
const DOLLAR_SHILLINGS = 111.3581 * 4.5;

const FELT_URL = 'https://archive.org/details/historicalaccoun00feltuoft';
const FELT = read(
	'Felt, J. B. (1839). An Historical Account of Massachusetts Currency. Boston: Perkins & Marvin, p. 135',
	FELT_URL,
	'for one ounce of silver'
);
const DAVIS = (page: string, quote: string) =>
	read(
		`Davis, A. McF. (1901). Currency and Banking in the Province of the Massachusetts-Bay, Part I. New York: Macmillan, p. ${page}`,
		'https://archive.org/details/currencybankingi01davi',
		quote
	);
const WINSLOW = DAVIS(
	'368',
	'copied from a book kept by Edward Winslow, who was sheriff of Suffolk county'
);
const HUTCHINSON = DAVIS(
	'370',
	'he has jotted down the rates of silver for a long series of years'
);
export const BELKNAP = read(
	'Belknap, J. (1813). The History of New-Hampshire, vol. 3. Boston: Bradford and Read, p. 168',
	'https://archive.org/details/historyofnewhamp03belkuoft',
	'TABLE of the VALUE of SILVER in the currency of Newhampshire'
);
export const BRONSON = (page: number, quote: string) =>
	read(
		`Bronson, H. (1865). A Historical Account of Connecticut Currency, Continental Money, and the Finances of the Revolution, in Papers of the New Haven Colony Historical Society, vol. 1, p. ${page}`,
		'https://archive.org/details/historicalaccoun00bron',
		quote
	);
/** Bullock on the four colonies' bills to 1749; Bronson on Felt's table, 1710–52. */
const TOGETHER = book(
	'bullock-1900',
	209,
	'a single currency, subject to a uniform rate of depreciation'
);
const ALIKE = BRONSON(
	74,
	'It answers equally well for Connecticut, and the other New England colonies.'
);
const POTTER = (page: number, quote: string) =>
	read(
		`Potter, E. R., and Rider, S. S. (1880). Some Account of the Bills of Credit or Paper Money of Rhode Island. Providence: S. S. Rider, p. ${page}`,
		'https://archive.org/details/PaperMoneyOfRhodeIslandPotter1880',
		quote
	);
export const RHODE_ISLAND_TABLE = POTTER(
	100,
	'Table fixing the value of old tenor bills at different periods, for the use of the courts, made by the General Assembly, June, 1763'
);
const RHODE_ISLAND_SCALE = POTTER(
	130,
	'The scale of depreciation of this emission was fixed by the General Assembly from July 1st, 1786, to July 1st, 1789'
);

const mean = (xs: readonly number[]) => xs.reduce((a, b) => a + b, 0) / xs.length;
/** 28.5 as "28s 6d"; a mean is rounded to the penny. */
const money = (shillings: number) => {
	const pence = Math.round(shillings * 12);
	return pence % 12 ? `${Math.floor(pence / 12)}s ${pence % 12}d` : `${pence / 12}s`;
};
const priced = (prices: readonly number[], unit: string) =>
	`${money(mean(prices))} ${unit}${
		prices.length === 1
			? ''
			: ` (the mean of ${prices.slice(0, -1).map(money).join(', ')} and ${money(prices.at(-1)!)}, derived)`
	}`;

type Price = {
	years: [Year, Year];
	prices: number[];
	cite: Citation;
	source: string;
	more?: string;
};
const from =
	(cite: Citation, source: string) =>
	(first: Year, last: Year, prices: number[], more?: string): Price => ({
		years: [first, last],
		prices,
		cite,
		source,
		...(more ? { more } : {})
	});
const winslow = from(WINSLOW, 'davis-1901');
const hutchinson = from(HUTCHINSON, 'davis-1901');
const felt = from(FELT, 'felt-1839');
const belknap = from(BELKNAP, 'belknap-1813');
const LATER = 'From notes he made in his almanac for 1770.';
const NEIGHBOUR = 'New Hampshire’s price, as the colonies’ bills passed together.';

/** Boston's price of silver, 1703–1748. */
const BOSTON: Price[] = [
	winslow(1703, 1704, [7]),
	winslow(1705, 1710, [8]),
	winslow(1711, 1711, [8 + 4 / 12]),
	winslow(1712, 1713, [8.5]),
	winslow(1714, 1715, [9]),
	winslow(1716, 1717, [10]),
	winslow(1718, 1718, [11]),
	winslow(1719, 1719, [12]),
	winslow(1720, 1720, [12 + 4 / 12]),
	winslow(1721, 1721, [12.5, 13, 13.5]),
	winslow(1722, 1722, [14, 14.5]),
	winslow(1723, 1723, [14.5, 15, 15.5]),
	winslow(1724, 1724, [16, 16.5]),
	winslow(1725, 1725, [16, 15]),
	winslow(1726, 1727, [16]),
	winslow(1728, 1728, [16.5, 17, 18]),
	winslow(1729, 1729, [19, 19.5, 20, 21, 22]),
	winslow(1730, 1730, [21, 20, 19]),
	winslow(1731, 1731, [18.5, 19]),
	winslow(1732, 1732, [19.5, 20, 20.5]),
	winslow(1733, 1733, [21, 21.5, 22, 22.5, 23]),
	winslow(1734, 1734, [24, 25, 26, 26.5, 27]),
	winslow(1735, 1735, [27.5]),
	winslow(1736, 1736, [27, 26.5]),
	winslow(1737, 1737, [26.5, 27]),
	winslow(1738, 1738, [27]),
	hutchinson(1739, 1739, [28.5], LATER),
	felt(1740, 1740, [28, 29]),
	felt(1741, 1742, [28]),
	belknap(
		1743,
		1743,
		[30, 32],
		`${NEIGHBOUR} Felt’s table has 28s for 1741–44, but Hutchinson has 30s in 1744.`
	),
	hutchinson(1744, 1744, [30], LATER),
	hutchinson(1745, 1745, [36], LATER),
	hutchinson(1746, 1746, [36, 38, 40, 41], LATER),
	hutchinson(
		1747,
		1747,
		[50, 55, 60],
		`${LATER} Felt’s table has 37s to 40s, too low beside Belknap’s 55s to 60s in New Hampshire.`
	),
	belknap(
		1748,
		1748,
		[58, 56, 55, 54, 55, 56, 58, 56],
		`${NEIGHBOUR} Felt’s table has 37s to 40s, too low beside it.`
	)
];

const byOunce = (
	colony: string,
	p: Price,
	tier: Tier,
	extra?: string,
	also: Citation[] = []
): Standard => {
	const grams = OUNCE_SHILLINGS / mean(p.prices);
	return {
		years: p.years,
		grams,
		tier,
		how: `The ${colony} pound in paper: silver at ${priced(p.prices, 'an ounce, taken as sterling silver')}, ${grams.toFixed(2)} g of silver to the pound (derived).${p.more ? ` ${p.more}` : ''}${extra ? ` ${extra}` : ''}`,
		cites: [p.cite, ...also],
		source: p.source
	};
};
const byDollar = (
	colony: string,
	year: Year,
	last: Year,
	prices: number[],
	tier: Tier,
	cite: Citation,
	source: string,
	extra?: string
): Standard => {
	const grams = DOLLAR_SHILLINGS / mean(prices);
	return {
		years: [year, last],
		grams,
		tier,
		how: `The ${colony} pound in old tenor paper: ${priced(prices, 'to the Spanish dollar')}, ${grams.toFixed(2)} g of silver to the pound (derived).${extra ? ` ${extra}` : ''}`,
		cites: [cite],
		source
	};
};

export const MASSACHUSETTS_PAPER: Standard[] = [
	...BOSTON.map((p) => byOunce('Massachusetts', p, p.source === 'belknap-1813' ? 'D' : 'C')),
	byOunce('Massachusetts', felt(1749, 1749, [60]), 'C')
];

/** Governor Ward's prices for Rhode Island, in his letter of January 1740: shillings an ounce. */
const WARD: Record<Year, number> = {
	1715: 12,
	1721: 16,
	1728: 18,
	1731: 22,
	1733: 25,
	1738: 27,
	1740: 27
};
/** Massachusetts's prices taken for a neighbour, from the year of its first bills. */
const follow = (
	colony: string,
	first: Year,
	until: Year,
	ward: Record<Year, number> = {}
): Standard[] => [
	...BOSTON.filter((p) => p.years[1] >= first).map((p) => {
		const own = Object.entries(ward).find(([y]) => +y >= p.years[0] && +y <= p.years[1]);
		const extra = [
			p.more?.startsWith(NEIGHBOUR)
				? ''
				: 'Massachusetts’s price, as the colonies’ bills passed together.',
			own
				? `Governor Ward of Rhode Island, writing in 1740, put ${own[0]} at ${own[1]}s, a rounder figure.`
				: ''
		].filter(Boolean);
		return byOunce(
			colony,
			{ ...p, years: [Math.max(p.years[0], first), p.years[1]] },
			'D',
			extra.join(' ') || undefined,
			[TOGETHER]
		);
	}),
	byOunce(colony, felt(1749, until, [60]), 'D', 'Felt’s price for Massachusetts’s old bills.', [
		ALIKE
	])
];

export const CONNECTICUT_PAPER: Standard[] = [
	...follow('Connecticut', 1709, 1752),
	byOunce(
		'Connecticut',
		{
			years: [1753, 1754],
			prices: [58 + 8 / 12],
			cite: BRONSON(
				73,
				'for every fifty-eight shillings and eight pence, old tenor, one ounce of coined silver'
			),
			source: 'bronson-1865'
		},
		'D',
		'The colony’s own value for its old bills, in its act of March 1755, taken for these two years. They were probably worth less: in 1755 accounts took eleven of old tenor for one of lawful money (p. 74).'
	)
];

export const RHODE_ISLAND_PAPER: Standard[] = [
	...follow('Rhode Island', 1710, 1750, WARD),
	...(
		[
			[1751, 1751, 56],
			[1752, 1752, 60],
			[1753, 1753, 70],
			[1754, 1754, 75],
			[1755, 1755, 85],
			[1756, 1756, 105],
			[1757, 1757, 115],
			[1758, 1760, 120],
			[1761, 1761, 130],
			[1762, 1762, 140]
		] as const
	).map(([a, b, s]) =>
		byDollar(
			'Rhode Island',
			a,
			b,
			[s],
			'C',
			RHODE_ISLAND_TABLE,
			'potter-rider-1880',
			'The colony’s own table of 1763 for its courts.'
		)
	)
];

/** The paper of 1786 for six shillings in coin, on the first of the month (months counted from July 1786). */
const SCALE_1786: [number, number][] = [
	[0, 9],
	[3, 18],
	[6, 24],
	[9, 34],
	[21, 38],
	[24, 45],
	[30, 60],
	[36, 90]
];
const paperAt = (month: number) => {
	const i = Math.max(
		1,
		SCALE_1786.findIndex(([m]) => m >= month)
	);
	const [[m0, v0], [m1, v1]] = [SCALE_1786[i - 1]!, SCALE_1786[i]!];
	return v0 + ((v1 - v0) * (month - m0)) / (m1 - m0);
};
const HARD = DOLLAR_SHILLINGS / 6;
/** Rhode Island's paper of 1786, the year's mean of its months, straight lines between the scale's dates (derived). */
export const RHODE_ISLAND_1786: Standard[] = (
	[
		[1786, 0, 5, 'July to December'],
		[1787, 6, 17, 'the year'],
		[1788, 18, 29, 'the year'],
		[1789, 30, 36, 'January to July']
	] as const
).map(([year, a, b, when]) => {
	const months = Array.from({ length: b - a + 1 }, (_, k) => paperAt(a + k) / 6);
	const paper = mean(months);
	return {
		years: [year, year],
		grams: HARD / paper,
		tier: 'D',
		how: `The Rhode Island pound in the state’s last paper money, ${year}: ${Number(paper.toFixed(2))} for one in coin, the mean of ${when} by the Assembly’s scale, with straight lines between its dates (derived). In coin the pound was ${HARD.toFixed(2)} g of silver, at 6s to the Spanish dollar; in paper, ${(HARD / paper).toFixed(2)} g (derived). The paper was legal tender until September 1789. Coin kept its old value beside it.`,
		cites: [RHODE_ISLAND_SCALE],
		source: 'potter-rider-1880'
	};
});

const NH = (first: Year, last: Year, prices: number[], tier: Tier = 'C', extra?: string) =>
	byOunce('New Hampshire', belknap(first, last, prices), tier, extra);
const NH_DOLLAR = (
	first: Year,
	last: Year,
	prices: number[],
	tier: Tier = 'C',
	extra?: string,
	also: Citation[] = []
): Standard => {
	const s = byDollar('New Hampshire', first, last, prices, tier, BELKNAP, 'belknap-1813', extra);
	return { ...s, cites: [...s.cites, ...also] };
};

export const NEW_HAMPSHIRE_PAPER: Standard[] = [
	byOunce(
		'New Hampshire',
		{ ...winslow(1709, 1709, [8]) },
		'D',
		'Massachusetts’s price, as Belknap’s table has none for the year.'
	),
	NH(1710, 1710, [8]),
	NH(1711, 1711, [8 + 4 / 12]),
	NH(1712, 1713, [8.5]),
	NH(1714, 1715, [9]),
	NH(1716, 1717, [10]),
	NH(1718, 1718, [11]),
	NH(1719, 1719, [12]),
	NH(1720, 1720, [12 + 4 / 12]),
	NH(1721, 1721, [12.5, 13.5]),
	NH(1722, 1722, [14, 14.5]),
	NH(1723, 1723, [14.5, 15.5]),
	NH(1724, 1724, [16, 16.5]),
	NH(1725, 1725, [16, 15]),
	NH(1726, 1726, [16]),
	byOunce(
		'New Hampshire',
		{ ...winslow(1727, 1727, [16]) },
		'D',
		'Massachusetts’s price, as Belknap’s table leaves the year blank.'
	),
	NH(1728, 1728, [16.5, 17]),
	NH(1729, 1729, [19, 19.5]),
	NH(1730, 1730, [20, 21]),
	NH(1731, 1731, [18.5, 19]),
	NH(1732, 1732, [19.5, 20.5]),
	NH(1733, 1733, [21, 25, 26, 27]),
	NH(1734, 1734, [24, 25, 26, 27]),
	NH(1735, 1735, [27.5]),
	NH(1736, 1736, [27.5, 26.5]),
	NH(1737, 1737, [26.5, 27]),
	NH(1738, 1738, [27.5, 28]),
	NH(1739, 1739, [29, 29.5, 29]),
	NH(1740, 1740, [28.5, 29, 28, 29]),
	NH(1741, 1741, [28.5, 28]),
	NH(1742, 1742, [28, 27.5, 28, 29]),
	NH(1743, 1743, [30, 32]),
	NH(1744, 1744, [32, 33, 34]),
	NH(1745, 1745, [35, 36, 37]),
	NH(1746, 1746, [37, 38, 40, 45, 48, 50]),
	NH(1747, 1747, [58, 55, 58, 60, 58]),
	NH(1748, 1748, [58, 56, 55, 54, 55, 56, 58, 56]),
	NH(1749, 1749, [56, 58, 60, 58]),
	NH(1750, 1750, [51.5, 50, 54]),
	NH_DOLLAR(1751, 1751, [51.5]),
	NH_DOLLAR(1752, 1752, [55]),
	NH_DOLLAR(1753, 1753, [57]),
	NH_DOLLAR(1754, 1754, [60]),
	NH_DOLLAR(1755, 1755, [70]),
	NH_DOLLAR(1756, 1756, [80, 90, 100]),
	NH_DOLLAR(1757, 1757, [100, 110]),
	NH_DOLLAR(1758, 1760, [120]),
	NH_DOLLAR(
		1761,
		1763,
		[120, 130, 140],
		'D',
		'Belknap gives the three years together. An assembly grant of 1763 took £25 for £1 sterling (Bullock, p. 254), about 112s 6d a dollar.',
		[book('bullock-1900', 254, 'new tenor money, which was declared to be equivalent to')]
	),
	NH_DOLLAR(1764, 1764, [120])
];
