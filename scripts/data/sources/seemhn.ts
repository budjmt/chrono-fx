/**
 * Exchange rates and prices of south-eastern Europe from the central banks' own records:
 * "South-Eastern European Monetary and Economic Statistics from the Nineteenth Century to World War
 * II" (2014), the South-East European Monetary History Network's data volume. The yearly tables'
 * columns are in seemhn.json, made by derive/seemhn.py; the names are the volume's series codes.
 */
import { readFileSync } from 'node:fs';
import type { CurrencyId, Tier } from '../../../src/lib/domain/types.js';

const DATA = JSON.parse(readFileSync(new URL('./seemhn.json', import.meta.url), 'utf8')) as Record<
	string,
	Record<string, number>
>;

/** One column, for some of its years. */
export function seemhn(code: string, years?: readonly [number, number]): Record<number, number> {
	const column = DATA[code];
	if (!column) throw new Error(`SEEMHN: no series ${code}`);
	return Object.fromEntries(
		Object.entries(column)
			.map(([y, v]) => [Number(y), v] as const)
			.filter(([y]) => !years || (y >= years[0] && y <= years[1]))
	);
}

interface Row {
	id: CurrencyId;
	code: string;
	years: [number, number];
	/** What the figures are per unit of. */
	to: 'GBP' | 'USD';
	/** From the printed figure to units of `id` per unit of `to`; the figure itself if not given. */
	rate?: (v: number) => number;
	tier?: Tier;
	what: string;
}

/** French francs, and units of every currency with their gold, per pound sterling at par. */
const FRANCS_PER_POUND = 25.2215;
/** Gold francs per US dollar at its old parity. */
const FRANCS_PER_DOLLAR = 5.18262;

const ROWS: Row[] = [
	{
		id: 'X-GRR',
		code: 'GR3A_A',
		years: [1877, 1914],
		to: 'GBP',
		what: 'the National Bank of Greece’s rate for the pound'
	},
	{
		id: 'X-GRR',
		code: 'GR3C_A',
		years: [1941, 1941],
		to: 'USD',
		tier: 'C',
		what: 'the Bank of Greece’s rate, mostly from before the occupation began in April'
	},
	{
		id: 'X-ROE',
		code: 'RO3C_A',
		years: [1882, 1914],
		to: 'GBP',
		what: 'the rate for the pound in Bucharest'
	},
	{
		id: 'X-ROE',
		code: 'RO3G_A',
		years: [1941, 1941],
		to: 'USD',
		tier: 'C',
		what: 'the official rate with the premium paid on top, as in the years before. Without it the dollar was 103 lei'
	},
	{
		id: 'X-ROE',
		code: 'RO3G_A',
		years: [1945, 1946],
		to: 'USD',
		tier: 'D',
		what: 'the official rate with the premium paid on top, which rose many times over within the year'
	},
	{
		id: 'BGO',
		code: 'BG3A_A',
		years: [1890, 1914],
		to: 'GBP',
		what: 'the rate for the pound in Sofia'
	},
	{
		id: 'BGO',
		code: 'BG3D_A',
		years: [1915, 1918],
		to: 'USD',
		tier: 'C',
		what: 'the wartime rate for the dollar'
	},
	{
		id: 'BGO',
		code: 'BG3D_A',
		years: [1945, 1945],
		to: 'USD',
		tier: 'D',
		what: 'the official rate, unchanged since 1941 while prices rose several times over. From 14 December the central bank paid a premium of 250% on top, about 286.50 leva to the dollar'
	},
	{
		id: 'X-OTL',
		code: 'OE3B_A',
		years: [1880, 1913],
		to: 'GBP',
		what: 'the rate for three-month bills on London in Istanbul'
	},
	{
		// The price of a 20-dinar gold coin, as heavy as 20 gold francs, in silver and paper dinars.
		id: 'X-RSN',
		code: 'SE3A_A',
		years: [1892, 1913],
		to: 'GBP',
		rate: (v) => (v / 20) * FRANCS_PER_POUND,
		what: 'worked out from the price of 20-dinar gold coins in Belgrade'
	},
	{
		id: 'X-YUA',
		code: 'YU3A_A',
		years: [1920, 1920],
		to: 'USD',
		what: 'the rate for the dollar in Belgrade'
	},
	{
		// The dollar's value in Albania as a percentage of its parity in 1929.
		id: 'X-ALF',
		code: 'AL3C_A',
		years: [1927, 1939],
		to: 'USD',
		rate: (v) => (v / 100) * FRANCS_PER_DOLLAR,
		what: 'worked out from the dollar’s value in Albania as a percentage of its gold parity'
	}
];

/** Yearly averages, per pound or per dollar. They only fill gaps. */
export const SEEMHN_FX = ROWS.flatMap((r) =>
	Object.entries(seemhn(r.code, r.years)).map(([year, v]) => ({
		id: r.id,
		to: r.to,
		year: Number(year),
		ratio: r.rate ? r.rate(v) : v,
		source: 'seemhn' as const,
		tier: r.tier ?? ('B' as Tier),
		note: `Yearly average from the central banks’ data volume (table ${r.code.slice(0, 2)} 3_A): ${r.what}${r.to === 'GBP' ? ', and the pound’s to the dollar' : ''}.`
	}))
);
