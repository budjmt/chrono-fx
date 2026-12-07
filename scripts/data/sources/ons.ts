/**
 * The UK's consumer prices index from the Office for National Statistics (Open Government
 * Licence v3.0), used for the UK from 1950 in place of the World Bank's series, which runs
 * 0.5–2.5 points a year above it in 1974–2001 (decided 2026-12-07; the Bank of England's
 * long-run data uses the ONS CPI too).
 *
 * - 1988 on: the annual CPI index, series D7BT (MM23), 2015 = 100.
 * - 1950–1987: the ONS's modelled historical CPI, series JFDN (monthly, 1965 = 100; "Consumer
 *   price inflation, historical data, UK 1950 to 1988", Table 6), averaged by year and linked to
 *   D7BT on their 1988 averages. Not National Statistics: "modelled and … provided for indicative
 *   and analytical purposes only", so rated B.
 */
import type { Tier } from '../../../src/lib/domain/types.js';
import { cached } from './fetch.js';
import { readSheets } from './xlsx.js';

const D7BT_URL =
	'https://www.ons.gov.uk/generator?format=csv&uri=/economy/inflationandpriceindices/timeseries/d7bt/mm23';
export const ONS_HISTORICAL_URL =
	'https://www.ons.gov.uk/file?uri=/economy/inflationandpriceindices/datasets/consumerpriceinflationhistoricaldatauk1950to1988/1950to1988/publicationtablesdataset.xlsx';

/** Where the modelled series hands over to the National Statistic one. */
export const ONS_OFFICIAL_FROM = 1988;
export const ONS_FROM = 1950;

/** Annual D7BT: the CSV's plain-year rows ("1988","49.6"). */
async function official(): Promise<Map<number, number>> {
	const text = (await cached('ons-d7bt.csv', D7BT_URL)).toString('utf8');
	const out = new Map<number, number>();
	for (const m of text.matchAll(/^"(\d{4})","([\d.]+)"$/gm)) out.set(Number(m[1]), Number(m[2]));
	if (out.get(ONS_OFFICIAL_FROM) === undefined) throw new Error('ONS D7BT: no 1988 value');
	return out;
}

/** JFDN's monthly values, averaged by calendar year (full years only). */
async function modelled(): Promise<Map<number, number>> {
	const sheets = readSheets(await cached('ons-cpi-1950-1988.xlsx', ONS_HISTORICAL_URL));
	const table = sheets.find((rows) => /^Table 6: CPI: All items index/.test(String(rows[0]?.A)));
	if (!table) throw new Error('ONS historical CPI: Table 6 not found');
	if (!table.some((r) => r.B === 'JFDN')) throw new Error('ONS historical CPI: JFDN not found');
	const months = new Map<number, number[]>();
	for (const r of table) {
		const m = /^[A-Z][a-z]{2} (\d{4})$/.exec(String(r.A));
		const v = Number(r.B);
		if (m && Number.isFinite(v)) months.set(Number(m[1]), [...(months.get(Number(m[1])) ?? []), v]);
	}
	const out = new Map<number, number>();
	for (const [y, v] of months) if (v.length === 12) out.set(y, v.reduce((a, b) => a + b) / 12);
	return out;
}

/** The UK CPI, 1950 on, on D7BT's base (2015 = 100), with each year's tier. */
export async function onsCpi(): Promise<Map<number, { value: number; tier: Tier }>> {
	const [a, b] = [await official(), await modelled()];
	const link = a.get(ONS_OFFICIAL_FROM)! / b.get(ONS_OFFICIAL_FROM)!;
	const out = new Map<number, { value: number; tier: Tier }>();
	for (const [y, v] of b)
		if (y >= ONS_FROM && y < ONS_OFFICIAL_FROM) out.set(y, { value: v * link, tier: 'B' });
	for (const [y, v] of a) if (y >= ONS_OFFICIAL_FROM) out.set(y, { value: v, tier: 'A' });
	for (let y = ONS_FROM; y <= Math.max(...a.keys()); y++)
		if (!out.has(y)) throw new Error(`ONS CPI: no value for ${y}`);
	return out;
}
