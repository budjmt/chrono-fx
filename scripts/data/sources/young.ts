/**
 * Exchange rates from Young, Central American Currency and Finance (Princeton, 1925), read from the
 * scan in the Internet Archive (bwb_W9-DEE-197): checked against the page image where the text
 * layer is unclear.
 *
 * Guatemala, p. 39, "Value in pesos of one dollar United States gold in Guatemala": the year's
 * average for 1871–1895 ("Data from 1871-1895 furnished by Julio Samayoa of Guatemala City"), then
 * each year's high and low ("from 1896-1922 by Juan María de León, Commission Merchant of Guatemala
 * City"). A year given as a range takes the geometric mean of its high and low (derived), which is
 * the same whether the rate is read as pesos per dollar or cents per peso. From 1921 the League of
 * Nations' yearly averages are used (lon-fx.ts); Young's ranges for 1921–1922 contain them.
 */
import type { CurrencyId, Tier } from '../../../src/lib/domain/types.js';

export interface YoungRate {
	id: CurrencyId;
	year: number;
	/** Units per US dollar. */
	value: number;
	tier: Tier;
	note: string;
}

/** Guatemalan pesos per US gold dollar, the year's average (p. 39). */
const GUATEMALA_AVERAGE: Record<number, number> = {
	1871: 1.0,
	1872: 1.0,
	1873: 1.0,
	1874: 1.0,
	1875: 1.02,
	1876: 1.05,
	1877: 1.05,
	1878: 1.08,
	1879: 1.12,
	1880: 1.16,
	1881: 1.14,
	1882: 1.15,
	1883: 1.18,
	1884: 1.18,
	1885: 1.22,
	1886: 1.3,
	1887: 1.3,
	1888: 1.29,
	1889: 1.34,
	1890: 1.39,
	1891: 1.32,
	1892: 1.53,
	1893: 1.78,
	1894: 1.9,
	1895: 2.0
};

/** Guatemalan pesos per US gold dollar, the year's high and low (p. 39). */
const GUATEMALA_RANGE: Record<number, [high: number, low: number]> = {
	1896: [2.3, 2.07],
	1897: [3.12, 2.32],
	1898: [3.0, 2.49],
	1899: [8.5, 3.0],
	1900: [7.5, 4.5],
	1901: [7.26, 4.95],
	1902: [15.0, 6.8],
	1903: [21.0, 12.15],
	1904: [16.9, 12.25],
	1905: [13.6, 11.6],
	1906: [12.0, 10.8],
	1907: [16.05, 11.0],
	1908: [17.4, 13.8],
	1909: [18.5, 15.6],
	1910: [18.5, 15.5],
	1911: [19.3, 16.1],
	1912: [19.65, 17.6],
	1913: [20.5, 18.45],
	1914: [45.0, 20.2],
	1915: [49.85, 35.0],
	1916: [46.0, 38.7],
	1917: [42.0, 36.45],
	1918: [41.0, 29.7],
	1919: [35.0, 21.0],
	1920: [45.65, 22.25]
};

export function youngFx(): YoungRate[] {
	const out: YoungRate[] = [];
	for (const [y, v] of Object.entries(GUATEMALA_AVERAGE))
		out.push({
			id: 'X-GTP',
			year: +y,
			value: v,
			tier: 'B',
			note: `${v.toFixed(2)} pesos to the US gold dollar, the year’s average, from Julio Samayoa of Guatemala City (Young 1925, p. 39).`
		});
	for (const [y, [high, low]] of Object.entries(GUATEMALA_RANGE))
		out.push({
			id: 'X-GTP',
			year: +y,
			value: Math.sqrt(high * low),
			tier: 'C',
			note: `Between ${low.toFixed(2)} and ${high.toFixed(2)} pesos to the US gold dollar during the year, from Juan María de León, commission merchant of Guatemala City (Young 1925, p. 39); the value is their geometric mean (derived).`
		});
	return out;
}
