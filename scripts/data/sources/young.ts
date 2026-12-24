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
 *
 * Salvador, pp. 69 and 79: the high and low rates for sight drafts on New York, pesos per 100
 * dollars, 1906–1923 ("Rates from 1905-1917 taken from Government reports; 1918-1923 supplied by
 * Banco Occidental"), taken as for Guatemala. The silver pesos before 1906 are in ancient.ts.
 * Honduras, p. 108: the yearly average rates at which the New York and Honduras Rosario Mining
 * Company sold its gold drafts in Tegucigalpa, US cents a peso, 1912–1920; then the decree of
 * 8 August 1918, which made American money legal tender "at the rate of 200%".
 * Nicaragua, p. 125: the paper peso's yearly average selling rate for American gold, pesos per $100,
 * 1895–1911 (Harrison and Conant's figures; 1911 "approximate"). The text (p. 124) puts 1902 at
 * "about 370", the table's 1901; the table is used.
 * Nicaragua, p. 180: the Banco Nacional's selling rates for sight drafts on New York, córdobas
 * per 100 dollars, for June and December of each year; a year takes the mean of the two.
 * Costa Rica, pp. 209, 221: round figures only: the gold par of 2.15 colones from 1900, "around
 * 260" in 1915–1916, "about 450" in 1918. For 1914, 1917, 1919 and 1920 the chart on p. 223, "high
 * and low for six months periods, of monthly averages of daily rates", read off by eye to about 5
 * colones: each half-year's geometric mean, then the mean of the two (derived, R-136).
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

/** Salvadoran pesos (colones from 1919) per 100 US dollars, the year's high and low (pp. 69, 79). */
const SALVADOR_RANGE: Record<number, [high: number, low: number]> = {
	1906: [237, 224],
	1907: [262, 224],
	1908: [269, 240],
	1909: [285, 254],
	1910: [303, 260],
	1911: [258, 244],
	1912: [255, 229],
	1913: [255, 231],
	1914: [350, 228],
	1915: [311, 229],
	1916: [293, 289],
	1917: [275, 252],
	1918: [264, 210],
	1919: [215, 183]
};

/** US cents a Honduran peso, the Rosario company's yearly average (p. 108). */
const HONDURAS_CENTS: Record<number, number> = {
	1912: 40.9,
	1913: 42.2,
	1914: 41.0,
	1915: 33.7,
	1916: 38.6,
	1917: 45.6,
	1918: 49.8,
	1919: 50.0,
	1920: 50.0
};

/** Nicaraguan pesos per 100 US dollars, the year's average selling rate (p. 125). */
const NICARAGUA_PESO: Record<number, number> = {
	1895: 197,
	1896: 191,
	1897: 207,
	1898: 219,
	1899: 215,
	1900: 208,
	1901: 372,
	1902: 528,
	1903: 720,
	1904: 684,
	1905: 616,
	1906: 540,
	1907: 630,
	1908: 797,
	1909: 913,
	1910: 1150,
	1911: 1800
};

/** Córdobas per 100 US dollars, June and December (p. 180); 1914 has June only. */
const NICARAGUA_HALVES: Record<number, number[]> = {
	1913: [101, 101],
	1914: [101],
	1915: [112.5, 105.5],
	1916: [101, 101],
	1917: [101, 101],
	1918: [102, 101.5],
	1919: [101.5, 101.5],
	1920: [101.5, 102]
};

/** Colones per 100 US dollars, each half-year's high and low, read off the chart (p. 223, R-136). */
const COSTA_RICA_CHART: Record<number, [high: number, low: number][]> = {
	1914: [
		[215, 210],
		[258, 215]
	],
	1917: [
		[300, 240],
		[445, 215]
	],
	1919: [
		[465, 405],
		[455, 275]
	],
	1920: [
		[305, 278],
		[445, 292]
	]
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
	for (const [y, [high, low]] of Object.entries(SALVADOR_RANGE))
		out.push({
			id: +y < 1919 ? 'X-SVO' : 'SVC',
			year: +y,
			value: Math.sqrt(high * low) / 100,
			tier: 'C',
			note: `Between ${low} and ${high} ${+y < 1919 ? 'pesos' : 'colones'} for 100 US dollars in sight drafts on New York during the year (Young 1925, ${+y < 1919 ? 'p. 69' : 'p. 79'}); the value is their geometric mean (derived).`
		});
	for (const [y, c] of Object.entries(HONDURAS_CENTS))
		out.push({
			id: 'X-HNP',
			year: +y,
			value: 100 / c,
			tier: 'B',
			note: `${c.toFixed(1)} US cents a peso, the year’s average rate at which the New York and Honduras Rosario Mining Company sold its gold drafts in Tegucigalpa (Young 1925, p. 108).`
		});
	for (let y = 1921; y <= 1930; y++)
		out.push({
			id: 'X-HNP',
			year: y,
			value: 2,
			tier: 'C',
			note: 'Derived from a fixed rate. The decree of 8 August 1918 made American money legal tender at 2 pesos to the dollar (“computing the rate of exchange at 200%”), approved by Congress on 23 January 1919; silver pesos, still current away from the coast and Tegucigalpa, traded at 2.05 to 2.35 (Young 1925, pp. 108, 116).'
		});
	for (const [y, v] of Object.entries(NICARAGUA_PESO))
		out.push({
			id: 'X-NIP',
			year: +y,
			value: v / 100,
			tier: +y === 1911 ? 'C' : 'B',
			note: `${v.toLocaleString('en')} pesos for 100 US dollars in gold, the year’s average selling rate${+y === 1911 ? ' (“approximate”)' : ''} (Young 1925, p. 125, from Harrison and Conant’s plan of monetary reform of 1912${+y <= 1900 ? ' and the Collector-General of Customs' : ''}).${+y === 1901 || +y === 1902 ? ' Young’s text puts 1902 at “about 370”, which is the table’s 1901.' : ''}`
		});
	for (const [y, halves] of Object.entries(NICARAGUA_HALVES)) {
		const v = halves.reduce((s, x) => s + x, 0) / halves.length;
		out.push({
			id: 'X-NIR',
			year: +y,
			value: v / 100,
			tier: 'B',
			note: `${halves.join(' and ')} córdobas for 100 US dollars, the Banco Nacional’s selling rate for sight drafts on New York in ${halves.length === 2 ? 'June and December' : 'June'} (Young 1925, p. 180)${+y === 1915 ? ', the Anglo Central American Commercial Bank’s average selling rate' : ''}${halves.length === 2 ? '; the value is their mean (derived)' : ''}.`
		});
	}
	for (let y = 1900; y <= 1913; y++)
		out.push({
			id: 'CRC',
			year: y,
			value: 2.15,
			tier: 'C',
			note: 'Derived from a fixed rate. The colón’s gold par, 2.15 to the dollar; “After the gold standard was inaugurated in 1900 fluctuations in exchange rates were not very great” (Young 1925, p. 221).'
		});
	for (const y of [1915, 1916])
		out.push({
			id: 'CRC',
			year: y,
			value: 2.6,
			tier: 'D',
			note: '“From the first of 1915 until about April 1917 exchange rates were fluctuating in a general way around 260” colones for 100 dollars, “although for the first month or two in 1916 they were down around 225” (Young 1925, p. 209).'
		});
	for (const [y, halves] of Object.entries(COSTA_RICA_CHART)) {
		const v = halves.reduce((s, [h, l]) => s + Math.sqrt(h * l), 0) / halves.length;
		out.push({
			id: 'CRC',
			year: +y,
			value: v / 100,
			tier: 'D',
			note: `Read off a chart: monthly averages between ${halves[0]![1]} and ${halves[0]![0]} colones for 100 US dollars in the first half of the year and between ${halves[1]![1]} and ${halves[1]![0]} in the second (Young 1925, p. 223); the value is the mean of the halves’ geometric means (derived).`
		});
	}
	out.push({
		id: 'CRC',
		year: 1918,
		value: 4.5,
		tier: 'D',
		note: 'Colones for the dollar “for 1918 they averaged about 450” for 100 dollars (Young 1925, p. 209).'
	});
	return out;
}
