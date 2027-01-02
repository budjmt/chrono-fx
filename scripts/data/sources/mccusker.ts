/**
 * The agio of the Bank of Amsterdam (R-054, 2026-12-13): McCusker, _Money and Exchange in Europe
 * and America, 1600–1775_ (1978), table 2.6, pp. 46–51, "Percentage Premium on Bank Money for
 * Current Money". The printed yearly averages, transcribed from a borrowed copy in the browser
 * (the Internet Archive's lending library) by the Chrome worker; they agree with the means of
 * the monthly figures in the years with a quotation every month, except 1726 and 1732.
 */
import type { Currency, Tier } from '../../../src/lib/domain/types.js';
import { book, citeText, read, type Citation } from '../cite.js';
import type { AncientAnchor, AncientSeries } from './ancient.js';

export const MCCUSKER_AGIO_CITE = read(
	'McCusker, J. J. (1978). Money and Exchange in Europe and America, 1600–1775: A Handbook. Chapel Hill: University of North Carolina Press, table 2.6, pp. 46–51',
	'https://archive.org/details/moneyexchangeine0000mccu',
	'TABLE 2.6. Agio on Amsterdam Bank Money, 1638–1775 (Percentage Premium on Bank Money for Current Money)'
);

/** The agio by year, in percent: current guilders = bank guilders × (1 + agio / 100). */
export const AMSTERDAM_AGIO: Record<number, number> = {
	1638: 0.5,
	1648: 2.02,
	1649: 2.53,
	1650: 2.32,
	1651: 3.06,
	1652: 3.38,
	1653: 1.94,
	1654: 2.1,
	1655: 2.42,
	1656: 2.0,
	1657: 3.0,
	1660: 3.25,
	1663: 3.25,
	1664: 3.06,
	1665: 3.06,
	1669: 3.65,
	1671: 3.88,
	1672: 3.8,
	1674: 4.16,
	1675: 3.66,
	1676: 3.78,
	1677: 3.96,
	1678: 3.78,
	1679: 4.16,
	1680: 4.01,
	1681: 3.58,
	1682: 4.01,
	1683: 4.0,
	1684: 4.28,
	1685: 4.25,
	1686: 5.06,
	1688: 5.18,
	1689: 5.47,
	1691: 5.42,
	1692: 5.48,
	1693: 7.38,
	1694: 4.77,
	1695: 4.83,
	1696: 4.76,
	1697: 4.96,
	1698: 4.82,
	1699: 5.17,
	1700: 4.65,
	1701: 4.73,
	1702: 3.0,
	1703: 2.81,
	1704: 2.69,
	1705: 3.27,
	1706: 5.54,
	1707: 5.62,
	1708: 4.84,
	1709: 4.83,
	1710: 4.76,
	1714: 4.5,
	1718: 4.59,
	1722: 5.25,
	1723: 4.94,
	1724: 4.57,
	1725: 4.42,
	1726: 4.88,
	1727: 4.97,
	1728: 4.79,
	1729: 4.77,
	1730: 4.58,
	1731: 4.52,
	1732: 4.02,
	1733: 3.8,
	1734: 4.44,
	1735: 4.0,
	1736: 3.9,
	1737: 4.02,
	1738: 4.45,
	1739: 5.11,
	1740: 5.23,
	1741: 4.64,
	1742: 4.43,
	1743: 4.8,
	1744: 4.86,
	1745: 4.93,
	1746: 4.86,
	1747: 4.65,
	1748: 4.74,
	1749: 4.64,
	1750: 4.53,
	1751: 4.88,
	1752: 4.48,
	1753: 4.63,
	1754: 4.51,
	1755: 4.18,
	1756: 4.22,
	1757: 3.76,
	1758: 3.33,
	1759: 2.27,
	1760: 3.11,
	1761: 4.53,
	1762: 3.02,
	1763: 2.36,
	1764: 3.12,
	1765: 3.76,
	1766: 4.74,
	1767: 4.76,
	1768: 4.58,
	1769: 4.87,
	1770: 4.9,
	1771: 4.88,
	1772: 4.75,
	1773: 4.66,
	1774: 4.73,
	1775: 4.7
};

/**
 * The British West Indies' currencies of account (R-076, 2026-12-15), from McCusker, Money and
 * Exchange in Europe and America, 1600–1775 (1978), chapter 4: each colony's yearly average rate of
 * exchange on London, in pounds of the colony's currency per £100 sterling. Transcribed by the
 * Chrome worker from the user's borrowed Internet Archive copy (Table 4.2, Jamaica, on 2026-12-13;
 * Tables 4.1 and 4.3–4.7 on 2026-12-15). Quoted against sterling, like the pound Scots: C where the
 * average rests on two or more monthly quotations, D on one. The years between are estimated (E).
 * Only the tables are used; the pars McCusker gives in his text (Barbados at £138.89 "from 1740
 * through 1838", Bermuda at £150 "to beyond 1775") are in the notes, not carried on.
 */
const URL = 'https://archive.org/details/moneyexchangeine0000mccu';
const mccusker = (pages: string, quote: string | string[]): Citation =>
	read(
		`McCusker, J. J. (1978). Money and Exchange in Europe and America, 1600–1775: A Handbook. Chapel Hill: University of North Carolina Press, ${pages}`,
		URL,
		quote
	);

/** [year, average per £100 sterling, months quoted], as printed. */
const TABLES: Record<string, [number, number, number][]> = {
	'4.1': [
		[1687, 110.0, 2],
		[1688, 110.5, 5],
		[1689, 110.0, 2],
		[1690, 110.38, 8],
		[1691, 110.53, 5],
		[1692, 114.75, 5],
		[1693, 114.49, 5],
		[1694, 114.83, 6],
		[1700, 112.1, 6],
		[1702, 124.08, 4],
		[1703, 121.62, 3],
		[1704, 118.74, 6],
		[1705, 141.25, 2],
		[1706, 163.75, 3],
		[1707, 180.0, 4],
		[1708, 135.0, 1],
		[1709, 135.0, 3],
		[1710, 133.75, 3],
		[1711, 125.42, 5],
		[1712, 121.3, 2],
		[1713, 120.5, 2],
		[1714, 123.5, 2],
		[1716, 127.5, 2],
		[1717, 130.0, 1],
		[1718, 128.25, 3],
		[1719, 128.67, 3],
		[1720, 129.33, 4],
		[1721, 130.0, 1],
		[1722, 130.0, 1],
		[1723, 128.0, 1],
		[1724, 128.01, 4],
		[1725, 127.94, 1],
		[1726, 128.0, 1],
		[1727, 130.0, 2],
		[1728, 130.0, 4],
		[1729, 130.0, 3],
		[1730, 128.61, 6],
		[1731, 128.67, 3],
		[1732, 130.0, 5],
		[1733, 132.17, 4],
		[1734, 132.0, 4],
		[1735, 131.71, 5],
		[1736, 130.0, 1],
		[1737, 130.0, 5],
		[1738, 130.03, 5],
		[1739, 130.0, 3],
		[1740, 130.0, 2],
		[1741, 129.35, 6],
		[1742, 128.5, 6],
		[1743, 133.0, 2],
		[1744, 141.5, 2],
		[1745, 150.0, 1],
		[1746, 145.94, 3],
		[1747, 145.0, 4],
		[1748, 136.39, 6],
		[1749, 136.43, 7],
		[1750, 135.0, 1],
		[1756, 139.58, 6],
		[1757, 140.0, 4],
		[1758, 140.0, 3],
		[1760, 135.0, 2],
		[1761, 135.0, 1],
		[1762, 132.5, 4],
		[1763, 135.0, 1],
		[1764, 135.0, 3],
		[1765, 135.0, 3],
		[1767, 135.0, 2],
		[1768, 135.0, 1],
		[1769, 127.5, 2],
		[1770, 130.0, 2],
		[1771, 130.0, 2],
		[1772, 130.0, 2],
		[1773, 130.83, 6],
		[1774, 133.33, 3],
		[1775, 140.0, 2]
	],
	'4.2': [
		[1675, 106.5, 1],
		[1676, 115.0, 1],
		[1679, 109.72, 2],
		[1681, 108.0, 1],
		[1683, 114.04, 4],
		[1684, 120.0, 1],
		[1686, 111.91, 3],
		[1687, 117.65, 1],
		[1688, 110.0, 1],
		[1689, 120.0, 1],
		[1690, 120.0, 3],
		[1691, 125.0, 1],
		[1692, 125.0, 1],
		[1704, 125.0, 1],
		[1705, 127.5, 2],
		[1706, 122.5, 6],
		[1707, 118.0, 2],
		[1708, 120.0, 2],
		[1709, 116.0, 1],
		[1710, 125.0, 1],
		[1711, 135.0, 1],
		[1713, 130.0, 1],
		[1715, 135.0, 1],
		[1716, 135.0, 1],
		[1717, 135.0, 1],
		[1720, 135.0, 2],
		[1722, 130.0, 5],
		[1723, 130.0, 4],
		[1724, 134.17, 5],
		[1725, 135.42, 4],
		[1726, 135.0, 2],
		[1728, 135.0, 1],
		[1729, 135.0, 1],
		[1730, 135.0, 2],
		[1732, 135.0, 1],
		[1733, 137.5, 2],
		[1734, 140.0, 1],
		[1735, 138.75, 2],
		[1736, 140.0, 1],
		[1738, 140.0, 2],
		[1739, 140.0, 2],
		[1740, 135.0, 1],
		[1741, 140.0, 2],
		[1742, 138.75, 3],
		[1743, 140.0, 1],
		[1745, 145.0, 3],
		[1751, 140.0, 1],
		[1752, 140.0, 1],
		[1753, 140.0, 4],
		[1754, 140.0, 2],
		[1755, 140.0, 1],
		[1756, 140.0, 1],
		[1757, 140.0, 4],
		[1758, 140.0, 2],
		[1759, 140.0, 2],
		[1760, 140.0, 3],
		[1761, 140.0, 2],
		[1762, 140.0, 2],
		[1763, 140.0, 2],
		[1766, 140.0, 1],
		[1768, 140.0, 2],
		[1770, 140.0, 3],
		[1771, 140.0, 2],
		[1772, 140.0, 2],
		[1773, 140.21, 4],
		[1774, 140.0, 1],
		[1775, 140.0, 2]
	],
	'4.3': [
		[1704, 130.0, 1],
		[1707, 155.0, 1],
		[1708, 137.21, 1],
		[1710, 142.5, 1],
		[1720, 150.0, 1],
		[1721, 150.0, 1],
		[1722, 150.0, 1],
		[1723, 150.0, 1],
		[1724, 150.0, 1],
		[1727, 150.0, 1],
		[1728, 150.0, 1],
		[1730, 155.0, 1],
		[1731, 154.81, 3],
		[1733, 170.0, 1],
		[1735, 158.12, 4],
		[1736, 160.0, 1],
		[1737, 162.5, 2],
		[1738, 170.83, 4],
		[1739, 172.5, 1],
		[1740, 171.67, 3],
		[1742, 164.58, 4],
		[1743, 165.0, 3],
		[1744, 166.67, 3],
		[1745, 170.0, 3],
		[1746, 165.62, 3],
		[1747, 165.0, 6],
		[1748, 170.0, 3],
		[1749, 171.67, 4],
		[1750, 175.0, 6],
		[1751, 177.82, 2],
		[1752, 171.67, 12],
		[1753, 164.5, 12],
		[1754, 165.55, 12],
		[1755, 165.0, 5],
		[1756, 165.0, 4],
		[1757, 160.0, 4],
		[1758, 159.17, 3],
		[1759, 160.0, 1],
		[1760, 152.5, 2],
		[1761, 165.34, 7],
		[1762, 166.67, 4],
		[1763, 173.75, 4],
		[1764, 174.03, 5],
		[1765, 173.44, 12],
		[1766, 170.42, 8],
		[1769, 165.42, 4],
		[1770, 169.38, 2],
		[1772, 165.0, 3],
		[1773, 165.0, 1],
		[1775, 176.25, 3]
	],
	'4.4': [
		[1710, 150.0, 1],
		[1720, 150.0, 1],
		[1721, 150.0, 2],
		[1724, 150.0, 2],
		[1725, 150.0, 1],
		[1726, 150.0, 1],
		[1727, 150.0, 1],
		[1728, 150.0, 1],
		[1729, 150.0, 1],
		[1730, 150.0, 1],
		[1737, 160.0, 1],
		[1740, 160.0, 1],
		[1747, 160.0, 1],
		[1748, 160.0, 1],
		[1749, 165.0, 1],
		[1750, 165.0, 1],
		[1752, 171.67, 4],
		[1753, 162.5, 5],
		[1756, 160.0, 1],
		[1759, 160.0, 2],
		[1760, 155.0, 1],
		[1761, 170.0, 1],
		[1762, 171.25, 1],
		[1763, 175.0, 1],
		[1764, 160.0, 1],
		[1766, 173.75, 3],
		[1767, 170.0, 1],
		[1768, 175.0, 1],
		[1769, 167.5, 1],
		[1770, 165.0, 2]
	],
	'4.5': [
		[1706, 125.0, 1],
		[1709, 150.0, 1],
		[1715, 135.0, 1],
		[1717, 140.0, 1],
		[1722, 140.0, 1],
		[1724, 150.0, 1],
		[1732, 150.0, 1],
		[1751, 175.0, 1],
		[1754, 160.0, 1],
		[1757, 160.0, 1],
		[1758, 160.0, 1],
		[1765, 172.5, 5],
		[1766, 171.94, 6],
		[1767, 174.91, 7],
		[1768, 173.83, 3],
		[1769, 167.22, 9],
		[1770, 165.21, 12],
		[1771, 165.1, 8],
		[1772, 165.42, 10],
		[1773, 167.36, 6],
		[1774, 169.06, 9],
		[1775, 175.03, 8]
	],
	'4.6': [
		[1767, 168.75, 1],
		[1768, 165.0, 1],
		[1770, 160.0, 1],
		[1772, 160.0, 2]
	],
	'4.7': [
		[1738, 140.0, 1],
		[1739, 141.77, 1],
		[1745, 147.0, 1],
		[1749, 150.0, 1],
		[1764, 150.65, 1],
		[1765, 148.16, 1],
		[1766, 150.0, 1],
		[1770, 147.5, 1]
	]
};

interface Colony {
	id: string;
	table: string;
	colony: string;
	pages: string;
	title: string;
	subtitle: string;
	par: string;
}
const COLONIES: Colony[] = [
	{
		id: 'X-BBC',
		table: '4.1',
		colony: 'Barbados',
		pages: 'pp. 239–245',
		title: 'Rate of Exchange: Barbados on London, 1687–1775',
		subtitle: '(Pounds Barbados Currency per £100 Sterling)',
		par: 'McCusker gives the effective par as £133.33 from 1651 to the mid-1660s, £111.11 from 1666 to 1689, £133.33 from 1689 through 1740, and £138.89 (the piece of eight at 6s 3d) from 1740 through 1838.'
	},
	{
		id: 'X-JMC',
		table: '4.2',
		colony: 'Jamaica',
		pages: 'pp. 250–253',
		title: 'Rate of Exchange: Jamaica on London, 1675–1775',
		subtitle: '(Pounds Jamaica Currency per £100 Sterling)',
		par: 'The rate held at £140 from 1734 to 1775.'
	},
	{
		id: 'X-AGC',
		table: '4.3',
		colony: 'Antigua',
		pages: 'pp. 257–264',
		title: 'Rate of Exchange: Antigua on London, 1704–1775',
		subtitle: '(Pounds Antigua Currency per £100 Sterling)',
		par: 'Antigua raised its par to £175 in 1736 (a law never approved in London), and to £183.33 between 1752 and 1765, with the piece of eight at 8s 3d.'
	},
	{
		id: 'X-KNC',
		table: '4.4',
		colony: 'St Christopher',
		pages: 'pp. 257–259, 265–268',
		title: 'Rate of Exchange: St. Christopher on London, 1710–1775',
		subtitle: '(Pounds St. Christopher Currency per £100 Sterling)',
		par: 'St Christopher was still at £160 at the end of the 1730s; the 8s 3d piece of eight (£183.33) applied there in 1773.'
	},
	{
		id: 'X-KNN',
		table: '4.5',
		colony: 'Nevis',
		pages: 'pp. 257–259, 269–271',
		title: 'Rate of Exchange: Nevis on London, 1706–1775',
		subtitle: '(Pounds Nevis Currency per £100 Sterling)',
		par: 'Nevis was still at £160 at the end of the 1730s.'
	},
	{
		id: 'X-GDC',
		table: '4.6',
		colony: 'Grenada',
		pages: 'pp. 272–274',
		title: 'Rate of Exchange: Grenada on London, 1767–1775',
		subtitle: '(Pounds Grenada Currency per £100 Sterling)',
		par: 'McCusker thinks Grenada’s par before 1775 more likely £166.67 than £183.'
	},
	{
		id: 'X-BMC',
		table: '4.7',
		colony: 'Bermuda',
		pages: 'pp. 276–279',
		title: 'Rate of Exchange: Bermuda on London, 1738–1775',
		subtitle: '(Pounds Bermuda Currency per £100 Sterling)',
		par: 'The piece of eight went from 4s to 5s in 1658 (par £111.11) and 5s 4d by 1669; the commercial rate rose to £150 in the 1740s and stayed there to beyond 1775. The table prints no years 1750–1763.'
	}
];

const citeOf = (c: Colony) => mccusker(`Table ${c.table}, ${c.pages}`, [c.title, c.subtitle]);

export const WEST_INDIES_CITES: Citation[] = COLONIES.map(citeOf);

/**
 * After 1775 (R-076, 2026-12-15, by the user's decision): coin pars from Chalmers, A History of
 * Currency in the British Colonies (1893). Each island's rating of the Spanish gold doubloon in its
 * currency, divided by the doubloon's 64s sterling (Chalmers p. 55; the rate of the Order in
 * Council of 1838, p. 111), derived. Pars, not exchange rates: in 1775 Jamaica's exchange (1.40)
 * sat about 9% below the doubloon's par. The years between McCusker's last rate and the first par
 * are bridged by the series' reach, at E.
 */
const CHALMERS = (page: number, quote: string | string[]) => book('chalmers-1893', page, quote);
const DOUBLOON_STERLING = CHALMERS(55, 'worth only 64 s. sterling');
const DOUBLOON_1838 = CHALMERS(
	111,
	'the doubloon and dollar were rated (for the West Indies and British Guiana) at 64'
);
interface Par {
	years: [number, number];
	shillings: number;
	/** The sterling worth of the coin rated, where it isn't the doubloon's 64s. */
	sterling?: { shillings: number; text: string };
	tier: Tier;
	how: string;
	cites: Citation[];
}
const PARS: Record<string, Par[]> = {
	'X-JMC': [
		{
			years: [1788, 1802],
			shillings: 105,
			tier: 'D',
			how: 'the doubloon rated at £5 5s currency by custom (Edwardes, writing of 1788, as Chalmers gives him)',
			cites: [
				CHALMERS(107, 'currency price of the Spanish doubloon and Spanish dollar to'),
				CHALMERS(108, 'writing with reference to 1788')
			]
		},
		{
			years: [1803, 1839],
			shillings: 320 / 3,
			tier: 'C',
			how: 'the doubloon rated at £5 6s 8d currency (Dallas, 1803; an anonymous account of 1808), the rate the island’s Act of 1839 used to settle contracts in currency at £166 13s 4d to £100 sterling. From 1822 the island also paid in its own paper, on which coin carried a premium of 2–7% in 1838',
			cites: [
				CHALMERS(
					108,
					'Jamaica raised the local price of its standard coin the doubloon, from five guineas to'
				),
				CHALMERS(108, 'whose "History of the Maroons" is dated 1803'),
				CHALMERS(111, [
					'That existing contracts in local currency should be settled at the rate of 166',
					'Jamaica currency for every 100'
				])
			]
		}
	],
	'X-BBC': [
		{
			years: [1791, 1815],
			shillings: 90,
			tier: 'C',
			how: 'the doubloon rated at 90s currency by the governor’s proclamation of 4 August 1791, with the silver dollar at 6s 3d, which gives about the same',
			cites: [
				CHALMERS(54, 'on the 4th August 1791 issued a Proclamation'),
				CHALMERS(55, 'rated the dollar at 6 s. 3 d. and the doubloon at 90 s.')
			]
		},
		{
			years: [1816, 1838],
			shillings: 100,
			tier: 'D',
			how: 'the doubloon raised to £5 currency by the merchants in 1816, after which silver left the island and gold was the standard',
			cites: [CHALMERS(55, 'decided to raise the doubloon to')]
		},
		{
			years: [1839, 1847],
			shillings: 100,
			tier: 'C',
			how: 'the Governor’s proclamation of 26 October 1838 kept the doubloon at £5 currency as the standard, against its 64s sterling; the Act of 1848 converted at £156 to £100, the same',
			cites: [
				CHALMERS(57, [
					'took the doubloon as the local standard of value',
					'old debts should be payable at the rate of 100'
				])
			]
		}
	]
};
/**
 * The Leeward Islands (R-076, 2026-12-15): by 1799 Antigua, Montserrat, Nevis and St Kitts rated
 * the dollar at 9s and the doubloon at 16 dollars, £7 4s (Chalmers pp. 73, 76), 2.25 to the pound
 * sterling at the doubloon's 64s; their Acts later converted currency to sterling at £225 to £100
 * (p. 78), the same. 1776–1798 are bridged at E.
 */
const LEEWARD_9S = [
	CHALMERS(73, [
		'one uniform rating of the dollar at 9s. throughout the Leeward Islands',
		'the doubloon was uniformly rated at 16 dollars'
	]),
	CHALMERS(
		76,
		'Antigua, Montserrat, Nevis, and St. Kitts agreed in having a common rating of the dollar at 9s., or 12 bits'
	),
	CHALMERS(77, 'As doubloons thus became equivalent to 64 s. sterling (their proper value)')
];
export const LEEWARD_CONVERSION = CHALMERS(78, [
	'assimilate the money of account to sterling',
	'Antigua, 13th January 1847; St. Kitts, 20th August 1849',
	'Nevis, 18th November 1858',
	'The rates per 100',
	'for the four original Leeward Islands'
]);
const leeward = (to: number): Par => ({
	years: [1799, to],
	shillings: 144,
	tier: 'C',
	how: `the dollar rated at 9s and the doubloon at 16 dollars, £7 4s currency, from 1799; the island’s Act converting its currency to sterling (${to + 1}) used £225 to £100, the same`,
	cites: [...LEEWARD_9S, LEEWARD_CONVERSION]
});
PARS['X-AGC'] = [leeward(1846)];
PARS['X-KNC'] = [leeward(1848)];
PARS['X-KNN'] = [leeward(1857)];
/**
 * Grenada and Bermuda (R-076, 2026-12-15), on the same method. Grenada: President Mitchell's
 * proclamation of 31 July 1798 rated the dollar at 9s and the double doubloon at £7 4s, 2.25 as
 * in the Leewards; an Act of 1827 rated the British shilling at 2s 6d currency, 2.5, which the
 * doubloon "current at 8 l." in 1836 agrees with (160s over 64s). The Governor's proclamation of
 * 22 November 1838 kept the shilling at 2s 6d currency, and an Act of 24 August 1840 adopted
 * sterling denominations of account (Chalmers p. 90; the Act's own rate is not given). Bermuda: an Act of 1787 rated foreign gold at 3d currency a
 * grain, which Chalmers works out as £161.55 currency to £100 sterling; after 1825 the shilling
 * passed as a quarter-dollar, £166 13s 4d to £100, the rate of the Act of 1841 that made sterling
 * the currency from 1 January 1842. A committee's "par" of 150 in 1816, which Chalmers calls
 * incorrect, is in the note.
 */
PARS['X-GDC'] = [
	{
		years: [1798, 1826],
		shillings: 144,
		tier: 'C',
		how: 'the dollar rated at 9s and the double doubloon at £7 4s currency, 16 dollars, by President Mitchell’s proclamation of 31 July 1798',
		cites: [
			CHALMERS(83, [
				'President Mitchell issued a Proclamation',
				'Spanish quadruple, or double doubloon'
			])
		]
	},
	{
		years: [1827, 1840],
		shillings: 160,
		tier: 'C',
		how: 'the British shilling rated at 2s 6d currency by an Act of 1827, 2.5 currency to the pound sterling; the Governor wrote in 1836 that the doubloon was current at £8, the same',
		cites: [
			CHALMERS(89, [
				'the British shilling at 2 s. 6 d. currency',
				'usage arising from premium has rendered the doubloon current at 8'
			])
		]
	}
];
const BERMUDA_1841 = CHALMERS(159, [
	'on and after 1st January 1842 the currency of the United Kingdom',
	'should be the equivalent of 100'
]);
PARS['X-BMC'] = [
	{
		years: [1787, 1824],
		shillings: 64 * 1.6155,
		tier: 'C',
		how: 'foreign gold rated at 3d currency a grain by the Act of 1787, which Chalmers works out as £161.55 currency to £100 sterling (a committee called the par £150 in 1816, which he calls incorrect)',
		cites: [
			CHALMERS(
				157,
				'each and every Grain contained in any Piece of Foreign Gold Coin current in these Islands may be estimated at, and pass current in Payment for, 3 d. current Money of these Islands'
			),
			CHALMERS(157, 'currency was equal to 100'),
			CHALMERS(158, 'the par of exchange being 150')
		]
	},
	{
		years: [1825, 1841],
		shillings: 320 / 3,
		tier: 'C',
		how: 'the shilling passing as a quarter-dollar, £166 13s 4d currency to £100 sterling, the rate of the Act of 1841 that made sterling the currency from 1 January 1842',
		cites: [
			CHALMERS(159, 'as a quarter-dollar (or 1-1 2th of a pound currency), making 100'),
			BERMUDA_1841
		]
	}
];
/**
 * Montserrat, Dominica and the Virgin Islands (R-076, 2026-12-15), which McCusker has no table for,
 * from Chalmers alone, on the same method; each from the first rating he dates (1798–1799) to the
 * Act that made sterling its money of account (p. 78). Montserrat shared the Leewards' 9s dollar
 * and £7 4s doubloon, 2.25, and converted at £225 to £100. Dominica took the 9s dollar in 1798
 * (2.25), later the Windward rating, and the proclamation of 1840 rated its doubloon at £8 (2.5),
 * its conversion rate of £250 to £100; when the rating rose is not dated. Kelly still has 9s in 1821
 * (R-174), so 1822–1824 are bridged at E. The Virgin Islands kept the old 8s 3d dollar; the proclamation of 29 July
 * 1839 rated the doubloon at £6 8s (2.0), its conversion rate of £200 to £100; no earlier gold
 * rating is given, so values start in 1839.
 * Dominica's pound is older than that: it runs from 1778, the first sum found in its "current money"
 * (Atwood pp. 114 and 156, R-207).
 */
const LEEWARD_1839 = CHALMERS(78, [
	'local proclamations prescribed the',
	'Virgin Islands Antigua Monteerrat',
	'29 July 1839'
]);
const ISLANDS = [
	{ id: 'X-MSC', colony: 'Montserrat' },
	{ id: 'X-DMC', colony: 'Dominica' },
	{ id: 'X-VGC', colony: 'the Virgin Islands' },
	{ id: 'X-VCC', colony: 'St Vincent' },
	{ id: 'X-LCC', colony: 'St Lucia' },
	{ id: 'X-TTC', colony: 'Trinidad' },
	{ id: 'X-BSC', colony: 'the Bahamas' }
];
PARS['X-MSC'] = [leeward(1863)];
PARS['X-DMC'] = [
	{
		years: [1799, 1799],
		shillings: 144,
		tier: 'C',
		how: 'the dollar rated at 9s by Dominica’s Currency Act of autumn 1798, following Martinique, and the doubloon at 16 dollars, £7 4s currency',
		cites: [
			CHALMERS(73, [
				'In the autumn of 1798 Dominica likewise passed a Currency Act',
				'the doubloon was uniformly rated at 16 dollars'
			])
		]
	},
	{
		// Kelly names Dominica among the islands where "the Dollar here is reckoned at 9s." (R-174).
		years: [1800, 1821],
		shillings: 144,
		tier: 'D',
		how: 'the dollar still at the 9s of the act of 1798, and the doubloon at 16 of them, £7 4s currency. Kelly’s handbook of 1821 names Dominica among the Leeward Islands that reckoned it so, and has their exchange with London at “generally about 200 per cent”, undated. It later rose to 10s, in a year that isn’t known',
		cites: [
			CHALMERS(73, 'In the autumn of 1798 Dominica likewise passed a Currency Act'),
			book('kelly-cambist-1821', 362, 'The exchange with London is generally about 200 per cent')
		]
	},
	{
		// 2s 3 9/13d a shilling x 4 1/3 = 10s a dollar; the same sum gives the other islands' 9s and 8s 3d.
		years: [1825, 1839],
		shillings: 160,
		tier: 'D',
		how: 'the doubloon at £8 currency. The proclamations of 1840 kept “its existing currency ratings”, so £8 was already in use. It goes back to 1825 by the British shilling, rated then at 2s 3⁹⁄₁₃d with the dollar at 4s 4d: so 10s to the dollar, and £8 to 16 of them (derived). By that shilling alone, a pound sterling was 2.31 of currency, because the Order overrated the silver dollar. Chalmers elsewhere gives the uncut dollar 10s 6d. When the rating rose from 9s isn’t known',
		cites: [
			CHALMERS(77, 'currency ratings of the British shilling at'),
			CHALMERS(78, 'retaining its existing currency ratings'),
			CHALMERS(76, 'Dominica, following the lead of the Windward Islands, adopted')
		]
	},
	{
		years: [1840, 1841],
		shillings: 160,
		tier: 'C',
		how: 'the doubloon rated at £8 currency by the proclamations of 7 February and 25 July 1840, after Dominica had followed the Windward Islands’ higher rating of the dollar; the Act of 1842 converted currency to sterling at £250 to £100, the same',
		cites: [
			CHALMERS(76, 'Dominica, following the lead of the Windward Islands, adopted'),
			LEEWARD_1839,
			LEEWARD_CONVERSION
		]
	}
];
PARS['X-VGC'] = [
	{
		years: [1799, 1838],
		shillings: 132,
		tier: 'D',
		how: 'the dollar kept at 8s 3d (11 bits) when the other Leeward Islands raised it to 9s in 1798–99, and the doubloon counted as 16 dollars, so £6 12s currency; the coins in use were cut and light',
		cites: [
			CHALMERS(
				73,
				'where the old 8 s. 3 d. rating was retained, and where the dollar was still subdivided into 11 bits'
			),
			CHALMERS(
				76,
				'the doubloon, as 16 dollars, came to be the standard coin of the Leeward Islands'
			)
		]
	},
	{
		years: [1839, 1851],
		shillings: 128,
		tier: 'C',
		how: 'the doubloon rated at £6 8s currency by the proclamation of 29 July 1839, the Virgin Islands having kept the old 8s 3d dollar; the Act of 1852 converted currency to sterling at £200 to £100, the same',
		cites: [
			CHALMERS(
				76,
				'Whilst the Virgin Islands retained the old rating of the dollar at 11 bits, or 8 s. 3d.'
			),
			LEEWARD_1839,
			LEEWARD_CONVERSION
		]
	}
];
/**
 * St Vincent, St Lucia, Trinidad and the Bahamas (R-076, the user's choice 2026-12-18), from Chalmers
 * on the same method. St Lucia kept accounts in livres, a livre being a shilling currency. Tobago
 * has no series: its one dated rating is a committee's proposal of 1798 (FIVE-ISLANDS.md).
 * St Vincent's pound runs from 1767, the first sum found in it (R-207; EIGHT_PARS below).
 */
PARS['X-VCC'] = [
	{
		years: [1799, 1817],
		shillings: 144,
		tier: 'C',
		how: 'the dollar rated at 9s by the Act of 27 July 1798, and the doubloon at £7 4s currency as the colony’s Agent stated in 1815',
		cites: [
			CHALMERS(85, [
				'The Spanish round dollar was to pass at 9',
				'Reviewing in 1815 the currency of St. Vincent'
			]),
			CHALMERS(86, 'the Agent mentioned')
		]
	},
	{
		years: [1818, 1839],
		shillings: 160,
		tier: 'C',
		how: 'the dollar raised to 10s and the doubloon to £8 currency by the proclamation of 5 March 1818; the doubloon was still 16 dollars of 10s in 1831',
		cites: [
			CHALMERS(86, 'dollar was raised to a currency rating of 10'),
			CHALMERS(89, 'the dollar which passes for 10')
		]
	}
];
PARS['X-LCC'] = [
	{
		years: [1817, 1822],
		shillings: 146.25,
		tier: 'C',
		how: 'the doubloon rated at 15 dollars, or 146 livres 5 sous, by the Ordonnance of 26 April 1817, a livre being the same as a shilling currency',
		cites: [
			CHALMERS(87, 'The Spanish doubloon was rated at 15 dollars, or 146 livres 5 sous'),
			CHALMERS(88, 'as a livre was identical')
		]
	},
	{
		years: [1823, 1840],
		shillings: 160,
		tier: 'C',
		how: 'the dollar at 10 livres, or 10s currency, by 1823, and the doubloon at £8, or 160 livres, the rating proclaimed on 12 December 1838',
		cites: [
			CHALMERS(88, 'had established by 1823 the final Windward Islands rating of the dollar at 10'),
			CHALMERS(90, '160 livres for the doubloon')
		]
	}
];
PARS['X-TTC'] = [
	{
		years: [1804, 1810],
		shillings: 144,
		tier: 'C',
		how: 'the dollar proclaimed at 9s currency on 9 February 1804, and the doubloon current at 16 dollars, £7 4s, as the Currency Committee of 1838 found',
		cites: [CHALMERS(116, 'The current value of the doubloon at this time was 16')]
	},
	{
		years: [1811, 1839],
		shillings: 160,
		tier: 'C',
		how: 'the dollar at 10s and the doubloon at £8 currency, by popular agreement from August 1811, by proclamation for the dollar in 1814, and kept in the ratings of 20 November 1838',
		cites: [
			CHALMERS(118, 'the un mutilated dollar continued to pass at 10'),
			CHALMERS(
				121,
				'properly retained as the basis for revised currency values the rating of the standard doubloon at 8'
			)
		]
	}
];
const BAHAMAS_GOLD = {
	shillings: (18 * 24 * 77.875) / 480,
	text: 'the coin’s 70s 1d sterling, 18 dwt of standard gold at the Mint’s £3 17s 10½d an ounce'
};
PARS['X-BSC'] = [
	{
		years: [1745, 1749],
		shillings: 121.5,
		sterling: BAHAMAS_GOLD,
		tier: 'D',
		how: 'the Act of 1750’s rating of the johannes, £6 1s 6d currency, carried back to the lost Act it replaced, passed at an Assembly begun on 21 February 1744 (1745 in the new style, inferred). Chalmers presumes that the later Act “merely re-enacted” it',
		cites: [CHALMERS(162, ['the 21st day of February 1744', 'which presumably merely re-enacted'])]
	},
	{
		years: [1750, 1787],
		shillings: 121.5,
		sterling: BAHAMAS_GOLD,
		tier: 'C',
		how: 'the johannes of 18 dwt rated at £6 1s 6d currency by the Act of 1750, which rated every gold coin at the same price by weight',
		cites: [
			CHALMERS(162, 'commonly called Jo'),
			CHALMERS(163, 'As all these gold coins are rated alike, irrespective of fineness')
		]
	},
	{
		years: [1788, 1838],
		shillings: 124,
		tier: 'C',
		how: 'the doubloon rated at £6 4s currency, and the dollar at 8s, by the Act of 1788',
		cites: [CHALMERS(164, 'the doubloon ought to have been rated, not at 124')]
	}
];
export const WEST_INDIES_PAR_CITES: Citation[] = [
	DOUBLOON_STERLING,
	DOUBLOON_1838,
	...Object.values(PARS).flatMap((ps) => ps.flatMap((p) => p.cites))
];
/**
 * The islands' quoted exchange on London (R-076, the user's choices 2026-12-18), in currency to £100
 * sterling; each replaces the coin par in its year.
 */
interface Quoted {
	year: number;
	/** Opens the note, where the source gives no exchange on London. */
	lead?: string;
	/** The last year, where one statement is carried over several. */
	to?: number;
	per100: number;
	/** The range a source gives, where `per100` is its middle. */
	range?: [low: number, high: number];
	tier: Tier;
	source: string;
	how: string;
	cite: Citation;
	/** Further passages that say the same. */
	also?: Citation[];
}
/** The abridged evidence to the House of Commons on the slave trade (R-076), read on its page images. */
const EVIDENCE = (number: string, date: number, page: number, leaf: string, quote: string) =>
	read(
		`Abridgment of the Minutes of the Evidence, taken before a Committee of the Whole House, to whom it was referred to consider of the Slave-Trade, Number ${number} (London, ${date}), p. ${page}`,
		`https://archive.org/details/${leaf}`,
		quote
	);
const KNOX = EVIDENCE(
	'I',
	1789,
	26,
	'abridgmentofminu01grea/page/n32',
	'Believes Antigua currency 175, at Jamaica and Barbadoes always 140.'
);
const TOBIN = EVIDENCE(
	'II',
	1790,
	102,
	'abridgementofmin02grea/page/n106',
	'Currency varies from 160 to 187½ per cent.'
);
const JAMAICA_140: Citation[] = [
	EVIDENCE(
		'III',
		1790,
		79,
		'abridgementofmin34grea/page/n85',
		'140l. Jamaica currency respectively equal to 100l. sterling.'
	),
	read(
		'Beckford, W. (1790). A Descriptive Account of the Island of Jamaica. London, vol. 1, note before the title',
		'https://archive.org/details/bim_eighteenth-century_a-descriptive-account-of_beckford-william_1790_1',
		'that sum is supposed to be of the currency of Jamaica, of which £.140 make £.100 sterling.'
	)
];
const OLIVER =
	'Oliver, V. L. (1894). The History of the Island of Antigua. London: Mitchell and Hughes, vol. 1, p. cxxxix';
const OLIVER_URL = 'https://archive.org/details/historyofislando01oliv/page/n165';
const NEVIS_1790 = {
	year: 1790,
	per100: 173.75,
	range: [160, 187.5] as [number, number],
	tier: 'D' as Tier,
	source: 'slave-trade-evidence-1790',
	how: 'the middle (derived) of the range given to the House of Commons by a planter of Nevis who was often in St Christopher, from 160 to 187½',
	cite: TOBIN
};
/** Governor Phenney's reports from Nassau, in the Calendar of State Papers. */
const PHENNEY = (volume: number, pages: string, item: string, quote: string | string[]) =>
	read(
		`Calendar of State Papers Colonial, America and West Indies, vol. ${volume}, ${item}`,
		`https://www.british-history.ac.uk/cal-state-papers/colonial/america-west-indies/vol${volume}/${pages}`,
		quote
	);
const QUOTED: Record<string, Quoted[]> = {
	'X-BSC': [
		{
			year: 1722,
			to: 1728,
			per100: 100,
			tier: 'D',
			source: 'csp-bahamas',
			lead: 'The Bahamas pound in 1722–1728 is taken as a pound sterling',
			how: 'inferred from the public accounts. Governor Phenney put the revenue of 1728 at 367 pieces of eight, and the treasurer’s receipts for the year, without the balance brought forward, are £73 8s: 4s each (derived). That was the piece’s price in sterling: in September 1722 he turned 2,758 pieces into £551 12s sterling, “the exchange by which we all receive and pay”, and in January 1726 he had it at 4s sterling. So those pounds look like sterling, though other accounts of the time are kept in pieces of eight. How many shillings of local money a piece passed for isn’t recorded; it was about five in 1700',
			cite: PHENNEY(33, 'pp138-152', 'no. 284, 14 September 1722', [
				'2758 ps. of 8/8 or £551 12',
				'which is the exchange by which we all receive and pay'
			]),
			also: [
				PHENNEY(
					35,
					'pp1-19',
					'no. 19, 26 January 1726',
					'ps. of 8/8 at 4s. sterl. p. piece of 8/8'
				),
				PHENNEY(36, 'pp322-327', 'no. 623, 10 March 1729', [
					'The Revenue amounted to 367 pieces of 8/8',
					'Public duties, £65 4s. 6d. Recd, for the Church, £8 3s. 6d.'
				])
			]
		}
	],
	'X-JMC': [
		{
			year: 1776,
			to: 1787,
			per100: 140,
			tier: 'D',
			source: 'slave-trade-evidence-1790',
			how: 'a standing rate, carried over the years between McCusker’s last quotation and 1788. A ship’s captain in the African trade from 1782 told the House of Commons in 1789 that it was “always 140”, and a merchant who was in Jamaica from about December 1778 to February or March 1779 gave the same. No dated quotation is known for the war years',
			cite: KNOX,
			also: JAMAICA_140
		},
		{
			year: 1788,
			to: 1793,
			per100: 140,
			tier: 'C',
			source: 'slave-trade-evidence-1790',
			how: 'as several who knew the island stated it in 1789 and 1790, as a joint committee of its Council and Assembly reckoned (£2,700,000 currency as £1,928,500 sterling) and as Edwards still did in his History of 1793. The doubloon’s par, 1.64, was higher',
			cite: KNOX,
			also: [
				...JAMAICA_140,
				EVIDENCE(
					'II',
					1790,
					201,
					'abridgementofmin02grea/page/n205',
					'is worth 2,700,000l. currency, equal to 1,928,500l. sterling.'
				),
				read(
					'Edwards, B. (1793). The History, Civil and Commercial, of the British Colonies in the West Indies. London: Stockdale, vol. 2, p. 242',
					'https://archive.org/details/bim_eighteenth-century_the-history-civil-and-c_edwards-bryan_1793_2/page/n249',
					'fourteen pounds currency, or ten pounds sterling per acre.'
				)
			]
		},
		{
			year: 1810,
			per100: 154,
			tier: 'C',
			source: 'bullion-report-1810',
			how: '10 per cent above the legal £140, by the latest advices of a West India merchant examined on 27 February 1810; within the two years before, it had been as high as £168',
			cite: book(
				'bullion-report-1810',
				64,
				'the exchange has since declined, and, by my last advices, it was at ten per cent. or £. 154. currency for £. 100. sterling'
			)
		},
		{
			year: 1823,
			per100: 168,
			tier: 'C',
			source: 'stewart-1823',
			how: '20 per cent above the legal £140, for bills on Britain at ninety days’ sight, as Stewart gives them in his book of 1823; the premium had risen from 10 per cent since the peace',
			cite: book('stewart-1823', 129, 'mous premium of 20 per cent')
		},
		{
			year: 1836,
			// Premium on £140, January to December, ranges at their middle:
			// 16, 15½, 14½, 14, 13½, 13½, 12½, 12½, 16, 16½, 16¾, 19.
			per100: 140 * (1 + 180.25 / 1200),
			tier: 'C',
			source: 'martin-1839',
			how: 'the mean of the year’s twelve months (derived), from 12–13 per cent above the legal £140 in July to 19 in December, for merchants’ drafts on London at 90 days',
			cite: book(
				'martin-1839',
				20,
				'Course of Exchange paid on Merchants drafts on London, at 90 days, during the year 1836'
			)
		}
	],
	'X-BBC': [
		{
			year: 1776,
			to: 1790,
			per100: 140,
			tier: 'D',
			source: 'slave-trade-evidence-1790',
			how: 'a standing rate, carried over the years between McCusker’s last quotation and the par of 1791. A ship’s captain in the African trade from 1782 told the House of Commons in 1789 that it was “always 140”. No dated quotation is known',
			cite: KNOX
		}
	],
	'X-AGC': [
		{
			year: 1786,
			per100: 170,
			tier: 'D',
			source: 'luffman-1789',
			how: 'from a house’s rent, £85 currency a year “equal to about fifty pounds sterling”, in a letter of 31 May 1786 (85 / 50, derived)',
			cite: read(
				'Luffman, J. (1789). A Brief Account of the Island of Antigua. London, p. 9',
				'https://archive.org/details/bim_eighteenth-century_a-brief-account-of-the-i_luffman-j-john_1789',
				'eighty-five pounds per year, this currency, equal to about fifty pounds sterling'
			)
		},
		{
			year: 1789,
			per100: 175,
			tier: 'C',
			source: 'slave-trade-evidence-1790',
			how: 'as a ship’s captain in the African trade gave it to the House of Commons in 1789',
			cite: KNOX
		},
		{
			year: 1790,
			per100: (15068 / 8610) * 100,
			tier: 'C',
			source: 'oliver-1894',
			how: 'from what the legislature spent on Dow’s Hill that year, £15,068 currency or £8,610 sterling (derived)',
			cite: read(
				OLIVER,
				OLIVER_URL,
				'£8610 sterling or £15,068 currency was this year spent by the Legislature in fortifying Dow’s Hill'
			)
		},
		{
			year: 1791,
			per100: (5824 / 3328) * 100,
			tier: 'C',
			source: 'oliver-1894',
			how: 'from a valuation of the hill in January 1791, £5,824 currency or £3,328 sterling (derived)',
			cite: read(OLIVER, OLIVER_URL, 'It has been valued at £5824 currency or £3328 sterling.')
		}
	],
	'X-KNC': [NEVIS_1790],
	'X-KNN': [NEVIS_1790],
	'X-GDC': [
		{
			year: 1787,
			per100: 172.5,
			range: [165, 180],
			tier: 'D',
			source: 'grenada-almanac-1787',
			how: 'the middle (derived) of the exchanges for which the island’s almanac prints its ready reckoner, 65 to 80 per cent above sterling: the range in use, not the rate of a day',
			cite: read(
				'An Almanac, Calculated for the Island of Grenada, for the Year 1787, table',
				'https://archive.org/details/bim_eighteenth-century_an-almanac-calculated-f_1787',
				'English Money reduced into Currency, at the different Exchanges of 65, 70, 75, 80 Per Cent.'
			)
		}
	],
	'X-DMC': [
		{
			year: 1778,
			to: 1783,
			per100: 185,
			tier: 'D',
			source: 'atwood-1791',
			how: 'the “current money of the island” stood “at eighty-five per cent.” for “the greatest part of the time of the French government”, which began in September 1778. Atwood wrote some years later and doesn’t name sterling here; that it is 85 above sterling is an inference from their rate for 1791',
			cite: read(
				'Atwood, T. (1791). The History of the Island of Dominica. London: J. Johnson, p. 156',
				'https://archive.org/details/historyofislando06037atwo',
				[
					'the greatest part of the time of the French government of it',
					'Of the current money of the island, which was at eighty-five per cent.'
				]
			),
			also: [
				read(
					'Atwood, T. (1791). The History of the Island of Dominica. London: J. Johnson, p. 114',
					'https://archive.org/details/historyofislando06037atwo',
					'of four thousand four hundred pounds current money'
				)
			]
		},
		{
			year: 1791,
			per100: 180,
			tier: 'C',
			source: 'atwood-1791',
			how: 'the “present rate” in Atwood’s book of that year',
			cite: read(
				'Atwood, T. (1791). The History of the Island of Dominica. London: J. Johnson, p. 184',
				'https://archive.org/details/historyofislando06037atwo',
				'at eighty per cent. the present rate of exchange of money in that island'
			)
		}
	],
	'X-VCC': [
		{
			year: 1836,
			per100: 235,
			tier: 'C',
			source: 'martin-1839',
			how: 'the exchange “generally”, 470 dollars at 10s currency',
			cite: book('martin-1839', 58, 'The exchange in 1836 was generally 235')
		}
	],
	'X-LCC': [
		{
			year: 1836,
			per100: 227,
			tier: 'C',
			source: 'martin-1839',
			how: 'private bills on London at 90 days’ sight',
			cite: book('martin-1839', 73, 'Private bills, at 90 days sight, on London')
		}
	],
	'X-TTC': [
		{
			year: 1805,
			per100: 197.5,
			tier: 'D',
			source: 'chalmers-1893',
			how: 'the middle (derived) of the range in which the exchange “fluctuated violently”, 185 to 210, in wartime and with heavy sales of government bills; Chalmers dates it only by the passage it annotates',
			cite: CHALMERS(115, [
				'the exchanges on London in Trinidad, which fluctuated violently',
				'the exchanges were highly favourable to the buyers of such bills'
			])
		}
	]
};
export const QUOTED_CITES = Object.entries(QUOTED).flatMap(([id, qs]) =>
	qs.flatMap((q) =>
		[q.cite, ...(q.also ?? [])].map((cite) => ({ label: `WEST INDIES ${id} ${q.year}`, cite }))
	)
);
const quotedAnchors = (id: string, colony: string): AncientAnchor[] =>
	(QUOTED[id] ?? []).map((q) => ({
		year: (q.year + (q.to ?? q.year)) / 2,
		span: ((q.to ?? q.year) - q.year) / 2,
		value: q.per100 / 100,
		...(q.range ? { low: q.range[0] / 100, high: q.range[1] / 100 } : {}),
		tier: q.tier,
		source: q.source,
		note: `${q.lead ?? `${colony}’s exchange on London in ${q.year}${q.to ? `–${q.to}` : ''}, £${+q.per100.toFixed(q.range ? 2 : 1)} currency to £100 sterling`}: ${q.how}. ${[q.cite, ...(q.also ?? [])].map(citeText).join(' ')}`
	}));

/** The Halifax rating, 5s currency to the Spanish dollar: £111.11 to £100 sterling. */
const HALIFAX_PAR = 10 / 9;
/**
 * From 1797 to 1821 the pound sterling was inconvertible paper, so the doubloon's 64s of sterling in
 * gold overstates island currency to the (paper) pound. Canada's money was rated on the same
 * Spanish dollar and was quoted on London every year: its rate over its par is the paper's
 * discount (R-076, the user's choice 2026-12-18). Used in the years it shows one, 1799–1815.
 */
const PAPER_YEARS: [number, number] = [1799, 1815];
export function paperDiscounts(canadian: AncientAnchor[]): Map<number, number> {
	const out = new Map<number, number>();
	for (const a of canadian) {
		const factor = a.value / HALIFAX_PAR;
		if (a.year >= PAPER_YEARS[0] && a.year <= PAPER_YEARS[1] && factor < 0.995)
			out.set(a.year, factor);
	}
	return out;
}
/** A par's points: its span, less the paper pound's years (one point each) and the quoted years. */
const parAnchors = (
	colony: string,
	pars: Par[],
	paper: Map<number, number>,
	quoted: number[] = []
): AncientAnchor[] =>
	pars.flatMap((p) => {
		const par = p.shillings / (p.sterling?.shillings ?? 64);
		const basis = p.sterling?.text ?? 'the doubloon’s 64s sterling';
		const [from, to] = p.years;
		const cites = [...p.cites, ...(p.sterling ? [] : [DOUBLOON_STERLING])].map(citeText).join(' ');
		const out: AncientAnchor[] = [];
		const gold = (a: number, b: number) =>
			out.push({
				year: (a + b) / 2,
				span: (b - a) / 2,
				value: par,
				tier: p.tier,
				source: 'chalmers-1893',
				note: `${colony} currency, ${from}–${to}: a coin par, not an exchange rate: ${p.how}. At ${basis}, ${par.toFixed(4)} currency to the pound sterling (derived). ${cites}`
			});
		let start = from;
		for (let year = from; year <= to + 1; year++) {
			const factor = paper.get(year);
			const apart = year > to || factor !== undefined || quoted.includes(year);
			if (!apart) continue;
			if (year > start) gold(start, year - 1);
			start = year + 1;
			if (year > to || factor === undefined || quoted.includes(year)) continue;
			out.push({
				year,
				span: 0,
				value: par * factor,
				tier: 'D',
				source: 'chalmers-1893',
				note: `${colony} currency in ${year}: a coin par, ${par.toFixed(4)} currency to the pound sterling in gold (derived), less the ${((1 - factor) * 100).toFixed(1)}% by which the pound, inconvertible paper from 1797, stood below its gold in the Canadian pound’s exchange on London, rated on the same Spanish dollar (Clio Infra’s rates; derived): ${(par * factor).toFixed(4)}. The par: ${p.how}. ${cites}`
			});
		}
		return out;
	});
/**
 * Before the exchange tables (R-024, 2026-12-17): the islands' 17th-century ratings of the Spanish
 * piece of eight in shillings of currency, from the Acts Chalmers quotes, divided by its 4s 6d
 * sterling. Coin pars, derived.
 */
const EIGHT_STERLING = CHALMERS(
	48,
	'As the recognised sterling equivalent of the piece of eight in the 17th century was'
);
interface EightPar {
	years: [number, number];
	/** The piece of eight's rating, in shillings of currency. */
	shillings: number;
	tier: Tier;
	how: string;
	cites: Citation[];
}
const EIGHT_PARS: Record<string, EightPar[]> = {
	'X-BBC': [
		{
			years: [1651, 1655],
			shillings: 6,
			tier: 'D',
			how: 'the piece of eight at 6s by the Act of 12 September 1651, which Chalmers says “does not appear” to have lasted long; McCusker’s par of £133.33 for these years is the same rating',
			cites: [
				CHALMERS(48, [
					'in sylver a peice of eight at 6',
					'But it does not appear that this Act continued long in operation'
				])
			]
		},
		{
			years: [1656, 1668],
			shillings: 4 + 8 / 12,
			tier: 'D',
			how: 'the piece of eight at 4s 8d by an Act Chalmers dates “probably in 1656” (McCusker has a par of £111.11, the 5s rating, from 1666)',
			cites: [
				CHALMERS(48, [
					'all peices of eight of Ciuel Mexico & ye Pillar peices shall passe currant at ye rate of',
					'Probably in 1656.'
				])
			]
		},
		{
			years: [1669, 1686],
			shillings: 5,
			tier: 'C',
			how: 'the piece of eight at 5s by the Act of 14 November 1668, still so in 1691 (Codrington)',
			cites: [
				CHALMERS(49, [
					'Barbados proceeded on 14 November 1668 to raise the piece of eight to',
					'at the rate of five shillings per peese current money of England'
				])
			]
		}
	],
	'X-GDC': [
		{
			years: [1763, 1766],
			shillings: 8.25,
			tier: 'D',
			how: 'the Windward Islands’ dollar of 11 bits at 9d, 8s 3d currency, from the cession of 1763, their currency “derived from, and identical with, that of the Leewards”; McCusker thinks Grenada’s par before 1775 more likely £166.67 than this £183.33',
			cites: [
				CHALMERS(82, [
					'was derived from, and identical with, that of the Leewards',
					'rated at 8 s. 3 d. currency'
				])
			]
		}
	],
	'X-VCC': [
		{
			years: [1767, 1797],
			shillings: 8.25,
			tier: 'D',
			how: 'the Windward Islands’ dollar of 8s 3d currency, which Chalmers has in St Vincent “until the closing years” of the century. A paper of 11 April 1767 by the island’s land commissioner agrees: four johannes, each a “thirty six shilling” piece in sterling, were £13 4s currency, so £183.33 to £100 (derived). That was a price proposed for land, not one paid',
			cites: [
				CHALMERS(82, [
					'was derived from, and identical with, that of the Leewards',
					'rated at 8 s. 3 d. currency'
				]),
				read(
					'Authentic Papers relative to the Expedition against the Charibbs, and the Sale of Lands in the Island of St. Vincent (1773). London: J. Almon, pp. 10 and 38',
					'https://archive.org/details/authenticpapersr00unse',
					[
						'at the rate of four Johannes, or 13l. 4s. currency per acre',
						'one thousand Johannesses, or thirty six shilling pieces'
					]
				)
			]
		}
	],
	'X-BSC': [
		{
			years: [1700, 1700],
			shillings: 5,
			tier: 'D',
			how: 'the piece of eight “about five shillings”, in a memorial of 1700',
			cites: [CHALMERS(161, 'about five shillings')]
		}
	],
	'X-BMC': [
		{
			years: [1658, 1667],
			shillings: 5,
			tier: 'C',
			how: 'the piece of eight raised from 4s to 5s at the Assizes of June 1658, re-enacted in January 1663',
			cites: [
				CHALMERS(153, [
					'at the Assizes of June 15-17, 1658',
					'shall bee of the full value of ffiue shillings sterling per peece'
				])
			]
		},
		{
			years: [1668, 1685],
			shillings: 5 + 4 / 12,
			tier: 'C',
			how: 'the piece of eight at 5s 4d by the Company’s Law of 10 February 1668',
			cites: [
				CHALMERS(154, 'the foregoing Law of 1668 gave a rating of 5 s. 4 d. to the piece of eight')
			]
		},
		{
			years: [1686, 1706],
			shillings: 6 + 8 / 12,
			tier: 'D',
			how: 'the piece of eight at 6s 8d from Spain’s new plate of 1686 to the gold standard of 1707, in what Chalmers calls a “conjectural history”, by analogy with Jamaica',
			cites: [
				CHALMERS(154, [
					'conjectural history',
					'And the new currency value of the piece of eight at 6 s. 8 d.'
				])
			]
		},
		{
			years: [1707, 1737],
			shillings: 6,
			tier: 'D',
			how: 'the gold standard of the Act of 9 May 1707, which rated the pistole at 24s on the Proclamation rate of 6s for a full piece of eight; Governor Popple reported in 1739 that it still held, with the crown at 6s 8d and the guinea at 28s 8d (both four-thirds of sterling’s old rating). Chalmers reads the light pistole as meaning about 6s 8d for a full piece (1.48), and McCusker’s first exchange rate, in 1738, is 1.40',
			cites: [
				CHALMERS(155, [
					'the Act takes as its basis the Proclamation rate of 6 s. per (heavy) piece of eight',
					'which tallies with a rating of 6 s. 8 d. for a piece of eight'
				])
			]
		}
	]
};
const eightAnchors = (colony: string, pars: EightPar[]): AncientAnchor[] =>
	pars.map((p) => {
		const value = p.shillings / 4.5;
		const [from, to] = p.years;
		return {
			year: (from + to) / 2,
			span: (to - from) / 2,
			value,
			tier: p.tier,
			source: 'chalmers-1893',
			note: `${colony} currency, ${from}–${to}: a coin par, not an exchange rate: ${p.how}. At the piece of eight’s 4s 6d sterling, ${value.toFixed(4)} currency to the pound sterling (derived). ${[...p.cites, EIGHT_STERLING].map(citeText).join(' ')}`
		};
	});
/** An island's pars with its quoted years in their place, by year. */
const parsAndQuoted = (id: string, colony: string, paper: Map<number, number>): AncientAnchor[] =>
	[
		...parAnchors(
			colony,
			PARS[id] ?? [],
			paper,
			(QUOTED[id] ?? []).flatMap((q) =>
				Array.from({ length: (q.to ?? q.year) - q.year + 1 }, (_, i) => q.year + i)
			)
		),
		...quotedAnchors(id, colony)
	].sort((a, b) => a.year - b.year);
export const westIndiesSeries = (reach: number, paper: Map<number, number>): AncientSeries[] => [
	...COLONIES.map((c): AncientSeries => ({
		id: c.id,
		hub: 'GBP',
		reach,
		anchors: [
			...eightAnchors(c.colony, EIGHT_PARS[c.id] ?? []),
			...mcCuskerAnchors(c),
			...parsAndQuoted(c.id, c.colony, paper)
		]
	})),
	...ISLANDS.map((c): AncientSeries => ({
		id: c.id,
		hub: 'GBP',
		reach,
		anchors: [
			...eightAnchors(c.colony, EIGHT_PARS[c.id] ?? []),
			...parsAndQuoted(c.id, c.colony, paper)
		]
	}))
];
const mcCuskerAnchors = (c: (typeof COLONIES)[number]): AncientAnchor[] =>
	TABLES[c.table]!.map(([year, avg, months]): AncientAnchor => {
		const tier: Tier = months > 1 ? 'C' : 'D';
		return {
			year,
			span: 0,
			value: avg / 100,
			tier,
			source: 'mccusker-1978',
			note: `${c.colony} currency, ${year}: £${avg.toFixed(2)} to £100 sterling, the average of ${months === 1 ? 'one quotation' : `${months} monthly quotations`} of the rate of exchange on London (McCusker, Table ${c.table}). ${c.par} ${citeText(citeOf(c))}`
		};
	});

const pound = (
	id: string,
	name: string,
	colony: string,
	aliases: string[],
	validFrom: number,
	validTo: number
): Currency => ({
	id,
	name,
	aliases: [
		...aliases,
		`${colony} currency`,
		'pound',
		'colonial pound',
		'British West Indies',
		colony
	],
	symbol: '£',
	minorUnits: 2,
	issuers: [],
	region: 'americas',
	validFrom,
	validTo,
	kind: 'national'
});

// From the first par McCusker dates (Barbados 1651, Bermuda 1658) or the first rate in his table;
// to 1847 and 1839 for Barbados and Jamaica (sterling from 1848; Jamaica's own pound from 1840), and
// to the end of his tables, 1775, elsewhere.
// Each is named "<colony> pound". The period's own name, "<colony> currency" (the colony's money of
// account, as against sterling), is an alias.
export const WEST_INDIES: Currency[] = [
	pound('X-BBC', 'Barbados pound', 'Barbados', ['Barbados money'], 1651, 1847),
	pound('X-JMC', 'Jamaica pound', 'Jamaica', ['Jamaica money'], 1675, 1839),
	pound('X-AGC', 'Antigua pound', 'Antigua', ['Leeward Islands', 'Leeward money'], 1704, 1846),
	pound(
		'X-KNC',
		'St Christopher pound',
		'St Christopher',
		['St Kitts', 'Saint Kitts', 'Leeward Islands'],
		1710,
		1848
	),
	pound('X-KNN', 'Nevis pound', 'Nevis', ['Leeward Islands'], 1706, 1857),
	pound('X-GDC', 'Grenada pound', 'Grenada', ['Windward Islands'], 1763, 1840),
	pound('X-BMC', 'Bermuda pound', 'Bermuda', ['Somers Isles', 'Bermuda money'], 1658, 1841),
	pound('X-MSC', 'Montserrat pound', 'Montserrat', ['Leeward Islands'], 1799, 1863),
	pound('X-DMC', 'Dominica pound', 'Dominica', ['Leeward Islands'], 1778, 1841),
	pound(
		'X-VGC',
		'Virgin Islands pound',
		'Virgin Islands',
		['Tortola', 'British Virgin Islands', 'Leeward Islands'],
		1799,
		1851
	),
	pound(
		'X-VCC',
		'St Vincent pound',
		'St Vincent',
		['Saint Vincent', 'Windward Islands'],
		1767,
		1839
	),
	pound(
		'X-LCC',
		'St Lucia pound',
		'St Lucia',
		['Saint Lucia', 'Windward Islands', 'livre'],
		1817,
		1840
	),
	pound('X-TTC', 'Trinidad pound', 'Trinidad', ['Leeward Islands currency'], 1804, 1839),
	pound(
		'X-BSC',
		'Bahamas pound',
		'Bahamas',
		['Bahama currency', 'old currency', 'Nassau'],
		1700,
		1838
	)
];
