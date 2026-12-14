/**
 * Scotland's prices for the pound Scots (`X-GBS`), 1556–1707 (R-040): the Fife fiars for bear (a
 * barley), pounds Scots a boll, from Gibson and Smout's Scottish Economic History Database (University
 * of Exeter, 1994; archived 1997), file "Fife Fiars, 1556 - 1814 (pt. 1)". Its terms: "made freely
 * available, with the condition that its use in any published work is accompanied by a reference to
 * its URL". One grain in one county, so it stands in for Scotland's prices at C; blank years are
 * filled geometrically (D). Britain's index in Scots money, fitted to the fiars, stands in before
 * 1556 and for 1587–1618 (build-history.ts).
 */
import { doc } from '../cite.js';

/** Bear, the boll, in pounds, shillings and pence Scots, by crop year. */
const FIFE_BEAR: Record<number, [number, number, number]> = {
	1556: [0, 26, 8],
	1557: [2, 0, 0],
	1558: [3, 0, 0],
	1559: [1, 7, 0],
	1560: [1, 6, 8],
	1561: [1, 18, 0],
	1562: [2, 16, 8],
	1563: [3, 0, 0],
	1564: [4, 0, 0],
	1565: [2, 2, 0],
	1566: [2, 2, 0],
	1567: [4, 10, 0],
	1568: [2, 13, 4],
	1569: [3, 11, 8],
	1570: [4, 6, 8],
	1571: [3, 0, 0],
	1572: [2, 3, 4],
	1573: [1, 18, 0],
	1574: [3, 6, 8],
	1575: [4, 3, 4],
	1576: [6, 0, 0],
	1577: [4, 0, 0],
	1578: [3, 6, 8],
	1579: [2, 16, 8],
	1580: [3, 10, 0],
	1581: [3, 0, 0],
	1582: [4, 3, 4],
	1583: [5, 6, 8],
	1584: [5, 6, 8],
	1585: [10, 13, 4],
	1586: [10, 0, 0],
	1619: [5, 6, 8],
	1620: [5, 6, 8],
	1621: [9, 0, 0],
	1622: [10, 0, 0],
	1623: [10, 0, 0],
	1624: [5, 6, 8],
	1625: [5, 6, 8],
	1626: [5, 0, 0],
	1627: [5, 6, 8],
	1628: [10, 0, 0],
	1629: [8, 0, 0],
	1630: [9, 6, 8],
	1631: [5, 6, 8],
	1632: [5, 6, 8],
	1633: [8, 0, 0],
	1634: [7, 13, 4],
	1640: [6, 13, 4],
	1641: [8, 0, 0],
	1642: [9, 0, 0],
	1643: [6, 0, 0],
	1644: [6, 0, 0],
	1645: [5, 0, 0],
	1646: [5, 6, 8],
	1647: [5, 0, 0],
	1648: [6, 0, 0],
	1649: [10, 0, 0],
	1650: [10, 13, 4],
	1651: [11, 10, 0],
	1652: [11, 0, 0],
	1653: [4, 10, 0],
	1654: [4, 13, 4],
	1655: [5, 0, 0],
	1656: [4, 6, 8],
	1657: [4, 3, 4],
	1658: [6, 0, 0],
	1659: [6, 0, 0],
	1660: [6, 0, 0],
	1661: [6, 0, 0],
	1662: [5, 13, 4],
	1663: [5, 6, 8],
	1664: [3, 13, 4],
	1665: [3, 0, 0],
	1668: [3, 13, 4],
	1669: [4, 6, 8],
	1672: [4, 6, 8],
	1673: [4, 0, 0],
	1674: [7, 0, 0],
	1675: [10, 0, 0],
	1676: [4, 6, 8],
	1677: [4, 0, 0],
	1678: [3, 13, 4],
	1679: [3, 16, 8],
	1680: [3, 16, 8],
	1681: [3, 16, 8],
	1682: [6, 13, 4],
	1683: [3, 16, 8],
	1684: [4, 0, 0],
	1685: [3, 16, 8],
	1686: [5, 0, 0],
	1687: [4, 0, 0],
	1688: [4, 0, 0],
	1689: [4, 13, 4],
	1690: [6, 13, 4],
	1691: [4, 3, 4],
	1692: [4, 0, 0],
	1693: [4, 3, 4],
	1694: [4, 3, 4],
	1695: [6, 13, 4],
	1696: [8, 13, 4],
	1697: [7, 6, 8],
	1698: [9, 6, 8],
	1699: [9, 13, 4],
	1700: [7, 10, 0],
	1701: [4, 6, 8],
	1702: [4, 10, 0],
	1703: [4, 10, 0],
	1704: [4, 10, 0],
	1705: [4, 6, 8],
	1706: [3, 6, 8],
	1707: [3, 3, 4]
};
const lsd = ([l, s, d]: [number, number, number]) => l + s / 20 + d / 240;

export const FIFE_RUNS: [number, number][] = [
	[1556, 1586],
	[1619, 1707]
];

/** Fife's bear price a year in pounds Scots, gaps inside a run filled geometrically. */
export function fifeBear(): { year: number; value: number; filled: boolean }[] {
	const out: { year: number; value: number; filled: boolean }[] = [];
	for (const [from, to] of FIFE_RUNS)
		for (let y = from; y <= to; y++) {
			const v = FIFE_BEAR[y];
			if (v) {
				out.push({ year: y, value: lsd(v), filled: false });
				continue;
			}
			let a = y - 1;
			while (!FIFE_BEAR[a]) a--;
			let b = y + 1;
			while (!FIFE_BEAR[b]) b++;
			const [pa, pb] = [lsd(FIFE_BEAR[a]!), lsd(FIFE_BEAR[b]!)];
			out.push({ year: y, value: pa * (pb / pa) ** ((y - a) / (b - a)), filled: true });
		}
	return out;
}

const FIFE_NOTE =
	'The Fife fiars for bear, pounds Scots a boll (Gibson and Smout, Scottish Economic History Database, 1994): one grain in one county, standing in for Scotland’s prices.';
export const fifeNote = (filled: boolean) =>
	filled
		? `${FIFE_NOTE} The fiars are blank this year; filled geometrically between their neighbours (derived).`
		: FIFE_NOTE;
export const BRITAIN_FOR_SCOTLAND =
	'Britain’s index stands in for Scotland’s where the Fife fiars have no price: in Scots money (times the pounds Scots to the pound sterling that year), and fitted to the fiars’ level over the five years either side of the gap (derived).';

export const FIFE_CITES = [
	{
		label: 'GB-SCT Fife bear fiars 1556–1707 (Gibson and Smout)',
		cite: doc('gibson-smout-fife', [
			'Fife Fiars, 1556 - 1814',
			'1 - Bear prices; 1556-1586 & 1619-1814',
			'1556 26 8 1',
			'1560 1 6 8 18',
			'1585 10 13 4 10',
			'1586 10 9',
			'1619 5 6 8',
			'1634 7 13 4 7',
			'1640 6 13 4 5 13 4 5 13 4',
			'1650 10 13 4 9 13 4 10 13 4 13 6 8',
			'1665 3 2 13 4 2 13 4 6 4',
			'1668 3 13 4 3 3 4 13 4 5',
			'1672 4 6 8 3 13 4 3 13 4 5 5 6 8',
			'1700 7 10 4 13 4 7 8',
			'1707 3 3 4 2 6 8 5 6 8 3 16 8'
		])
	}
];
