/**
 * Istanbul's prices for the akçe and the kuruş, 1469–1800 (R-041): Pamuk's index of what pious
 * foundations and their kitchens paid, 1469 = 1, in akçe throughout (120 to the kuruş once accounts
 * were kept in kuruş). From his table 1.1; seven years are in his table 1.3 only. Neither table
 * states a licence: figures cited as facts. C, as Pamuk (2004, p. 454) trusts the level over decades
 * more than single years. Gaps of up to four years are filled geometrically (D); longer ones stay empty.
 * From 1801 Turkey keeps Clio Infra's rates, which follow the same index.
 */
import { read } from '../cite.js';

const TABLE_1_1 = {
	1469: 1,
	1471: 1.16,
	1473: 1.48,
	1474: 1.16,
	1489: 1.3,
	1490: 1.09,
	1527: 1.84,
	1528: 1.89,
	1555: 1.5,
	1556: 1.78,
	1569: 1.86,
	1570: 1.94,
	1573: 2.06,
	1574: 1.98,
	1575: 1.99,
	1585: 2.36,
	1586: 3.34,
	1587: 3.53,
	1588: 4.45,
	1589: 3.09,
	1590: 4.32,
	1591: 3.31,
	1592: 3.08,
	1593: 3.39,
	1594: 3.88,
	1595: 4.14,
	1596: 5.23,
	1597: 6.24,
	1598: 6.09,
	1599: 4.85,
	1600: 4.79,
	1601: 4.45,
	1602: 4.44,
	1603: 4.69,
	1604: 6.98,
	1605: 6.35,
	1606: 6.28,
	1610: 4.44,
	1611: 4.1,
	1612: 4.12,
	1613: 4.05,
	1614: 4.16,
	1615: 4.82,
	1616: 5.26,
	1617: 5.06,
	1618: 3.99,
	1619: 4.44,
	1620: 4.63,
	1621: 7.1,
	1622: 7.34,
	1624: 6.88,
	1625: 6.33,
	1626: 4.2,
	1627: 4.71,
	1628: 4.49,
	1629: 4.4,
	1630: 4.47,
	1631: 5.18,
	1632: 5.51,
	1633: 5.32,
	1634: 5.36,
	1635: 5.05,
	1636: 5.31,
	1637: 6.31,
	1638: 6.36,
	1639: 6.05,
	1640: 5.19,
	1641: 4.45,
	1642: 4.29,
	1643: 3.79,
	1644: 4.04,
	1645: 3.95,
	1646: 4.19,
	1647: 4.21,
	1648: 4.78,
	1649: 4.8,
	1650: 4.31,
	1652: 4.41,
	1653: 4.58,
	1654: 4.51,
	1655: 4.54,
	1656: 4.82,
	1657: 6.25,
	1658: 5.69,
	1659: 5.14,
	1660: 6.01,
	1661: 7.23,
	1662: 5.83,
	1663: 5.15,
	1664: 5.05,
	1665: 4.93,
	1666: 5.28,
	1667: 5.94,
	1668: 6.34,
	1669: 6.42,
	1670: 6.25,
	1671: 6.07,
	1672: 6.65,
	1673: 6.18,
	1674: 6.66,
	1675: 7.3,
	1676: 7.79,
	1677: 7.78,
	1678: 7.57,
	1679: 8.39,
	1680: 7.66,
	1681: 7.51,
	1682: 6.8,
	1683: 7.79,
	1684: 7.09,
	1685: 7.44,
	1686: 8.13,
	1687: 7.68,
	1688: 7.18,
	1689: 7.29,
	1690: 7.72,
	1691: 9.55,
	1692: 8.95,
	1693: 7.42,
	1696: 7.98,
	1697: 7.22,
	1698: 7.5,
	1699: 7.37,
	1700: 7.94,
	1701: 6.95,
	1702: 5.06,
	1703: 4.99,
	1704: 5.3,
	1705: 7.46,
	1706: 5.58,
	1707: 5.5,
	1709: 5.69,
	1710: 5.52,
	1711: 7.34,
	1712: 6.89,
	1713: 6.43,
	1714: 7.7,
	1715: 7.44,
	1716: 6.66,
	1717: 7.02,
	1718: 6.75,
	1719: 6.91,
	1720: 7.38,
	1721: 6.95,
	1722: 6.57,
	1723: 6.34,
	1724: 6.67,
	1725: 7.17,
	1726: 6.9,
	1727: 6.23,
	1728: 7.53,
	1729: 8.08,
	1730: 6.2,
	1731: 7.97,
	1734: 6.74,
	1735: 6.72,
	1736: 7.97,
	1737: 8.12,
	1738: 8.92,
	1739: 8.35,
	1740: 10.96,
	1741: 10.91,
	1742: 10.65,
	1743: 8.89,
	1744: 8.01,
	1745: 10.39,
	1746: 7.33,
	1747: 10.09,
	1748: 10.91,
	1749: 11.18,
	1750: 9.89,
	1751: 10.17,
	1752: 9.23,
	1753: 7.7,
	1754: 7.88,
	1755: 10.4,
	1756: 10.47,
	1757: 12.29,
	1758: 12.24,
	1759: 10.78,
	1760: 11.05,
	1761: 10.12,
	1762: 12.35,
	1763: 9.29,
	1764: 9.62,
	1765: 9.8,
	1766: 9.81,
	1767: 10.99,
	1768: 12.09,
	1769: 16.02,
	1770: 19.12,
	1771: 19,
	1772: 18.64,
	1773: 17.18,
	1774: 17.12,
	1775: 11.86,
	1778: 20.69,
	1779: 19.12,
	1780: 18.94,
	1781: 17.43,
	1782: 15.12,
	1783: 15.89,
	1784: 15.2,
	1785: 17.18,
	1786: 19.22,
	1787: 15.49,
	1788: 16.01,
	1789: 21.15,
	1790: 26.85,
	1791: 22.23,
	1792: 22.09,
	1793: 24.85,
	1795: 23.63,
	1796: 24.34,
	1797: 28.71,
	1798: 24.04,
	1799: 23.81,
	1801: 24.83
} as Record<number, number>;
/** In table 1.3 only. */
const TABLE_1_3 = {
	1543: 1.5,
	1558: 1.56,
	1563: 1.68,
	1565: 1.8,
	1579: 2.16,
	1581: 2.22,
	1607: 6.6
} as Record<number, number>;

const PRINTED: Record<number, number> = { ...TABLE_1_1, ...TABLE_1_3 };
/** The year that joins it to Clio Infra's Turkey. */
export const ISTANBUL_JOIN = 1801;
const LONGEST_GAP = 4;

/** The index a year before the join, `level` being the app's own value in the join's year. */
export function istanbulPrices(level: number): { year: number; value: number; filled: boolean }[] {
	const scale = level / PRINTED[ISTANBUL_JOIN]!;
	const years = Object.keys(PRINTED)
		.map(Number)
		.sort((a, b) => a - b);
	return years.slice(0, -1).flatMap((a, i) => {
		const b = years[i + 1]!;
		const [pa, pb] = [PRINTED[a]!, PRINTED[b]!];
		const gap = b - a - 1 <= LONGEST_GAP ? b - a - 1 : 0;
		return [
			{ year: a, value: pa * scale, filled: false },
			...Array.from({ length: gap }, (_, k) => ({
				year: a + k + 1,
				value: pa * (pb / pa) ** ((k + 1) / (b - a)) * scale,
				filled: true
			}))
		];
	});
}

const NOTE =
	'Prices in Istanbul, from the accounts of pious foundations and their kitchens (Pamuk). Their level over decades is firmer than their changes from year to year. Joined to Clio Infra’s Turkey in 1801.';
export const istanbulNote = (filled: boolean) =>
	filled
		? `${NOTE} No figure for this year; filled geometrically between its neighbours (derived).`
		: NOTE;

export const ISTANBUL_CITES = [
	{
		label: 'TR Istanbul prices 1469–1801 (Pamuk, table 1.1)',
		cite: read(
			'Pamuk, Ş. İstanbul tüketici fiyatları endeksi, 1469-1918 (consumer price index for Istanbul), table 1.1, pp. 1–5, on the author’s page at Boğaziçi University, archived by the Internet Archive',
			'https://web.archive.org/web/20261003210758/https://ata.bogazici.edu.tr/sites/ata.boun.edu.tr/files/faculty/sevket.pamuk/database/1.1._tablo_istanbulda_tuketici_fiyatlari.pdf',
			[
				'Endekslerin hesaplanmasında esas olarak vakıfların ve imaretlerinin ödedikleri fiyatlar kullanılmıştır',
				'1469 1,00 0,86 1,00',
				'1700 7,94 0,132 1,21',
				'1801 24,83 0,0492 1,41'
			]
		)
	},
	{
		label: 'TR Istanbul prices, seven years 1543–1607 (Pamuk, table 1.3)',
		cite: read(
			'Pamuk, Ş. Geçmiş yıllara ait parasal büyüklüklerin 1998 yılı sonunda Türk Lirası ve ABD doları olarak eşdeğerleri (past sums in lira and dollars of the end of 1998), table 1.3, on the author’s page at Boğaziçi University, archived by the Internet Archive',
			'https://web.archive.org/web/20240514010716/https://ata.bogazici.edu.tr/sites/ata.boun.edu.tr/files/faculty/sevket.pamuk/database/1.3._tablo_gecmis_yillara_ait_parasal_buyukluklerin_esdegerleri.pdf',
			['1543 1,50 304.111', '1579 2,16 211.188']
		)
	}
];
