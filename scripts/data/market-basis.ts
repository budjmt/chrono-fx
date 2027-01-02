/**
 * Which yearly rates are what people paid for a dollar, and which are official (R-008). A market rate
 * takes no exchange-control note; a currency whose current rate is a market one should have one in its
 * last year too (market-basis.test.ts).
 */
import type { CurrencyId, Year } from '../../src/lib/domain/types.js';
import { MARKET_YEAR_SOURCES } from './sources/market-years.js';

/** Sources that give what people paid, not the official rate. */
const MARKET_SOURCES = new Set([
	'zw-parallel',
	'pwt-xr',
	'nielsen-2004',
	'imf-cr-05-359',
	'guimaraes-1992',
	'wb-gnb-1992',
	'cesa-64-2002',
	'shindo-1954',
	'droppers-1898',
	'growthlab-2016',
	'shanghai-prices-1958',
	'xjp-ve',
	'sakharet-1957',
	'imes-2018-e-17',
	'time-1945-franc',
	'ziemke-1975',
	'southard-1946',
	'bis-ar-notes-1944',
	'oenb-ws13-2007',
	'km-nickel-coin',
	'nch-retrospect-1868',
	'cia-factbook-1991',
	'cia-factbook-1995',
	'imf-kabul-bazaar',
	'maletta-2002',
	'cbn-afem',
	'us-treasury-rates',
	'banguat-tc',
	'martner-1962',
	'irwin-korea-2025',
	'frus-china-1944',
	'sl-fews-fx',
	...MARKET_YEAR_SOURCES
]);

/**
 * The years for which the World Bank's alternative factor follows the market. Elsewhere it stands in
 * for an official average not published yet, and is close to the official rate (Burma's 2,100 in
 * 2024–25, when a dollar cost about 4,300; Malawi's 1,751 in 2025, when it cost 4,058).
 */
const FACTOR_FOLLOWS_MARKET: Record<CurrencyId, [Year, Year][]> = {
	BUK: [[1960, 1989]],
	IRR: [
		[1987, 2001],
		[2018, 2023]
	],
	LBP: [[2020, 2023]],
	MMK: [[1989, 2012]],
	SDG: [[2012, 2020]],
	SOS: [[2018, 2025]],
	VEF: [[2012, 2018]],
	VES: [[2021, 2021]],
	'X-SYL': [
		[1987, 2010],
		[2020, 2022]
	],
	'X-VEL': [[2018, 2021]],
	// Aden's market averaged 1,816 in 2024 and 2,103 in 2025 (World Food Programme); the factor has 1,820 and 2,091.
	YER: [
		[2017, 2019],
		[2024, 2025]
	]
};

export const isMarketRate = (id: CurrencyId, year: Year, source: string) =>
	source === 'wb-dec-fx'
		? (FACTOR_FOLLOWS_MARKET[id] ?? []).some(([from, to]) => year >= from && year <= to)
		: MARKET_SOURCES.has(source);
