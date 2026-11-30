import { Lineage } from '#lib/domain/lineage.js';
import type {
	AnnualSeries,
	Currency,
	History,
	LineageLink,
	RateSnapshot,
	Tier
} from '#lib/domain/types.js';

export const snapshot: RateSnapshot = {
	date: '2026-11-28',
	generatedAt: '2026-11-28T06:00:00.000Z',
	base: 'USD',
	rates: {
		USD: { perUsd: 1, date: '2026-11-28', source: 'definition', tier: 'A' },
		EUR: { perUsd: 0.9, date: '2026-11-27', source: 'frankfurter', tier: 'A' },
		GBP: { perUsd: 0.75, date: '2026-11-28', source: 'frankfurter', tier: 'A' },
		JPY: { perUsd: 150, date: '2026-11-28', source: 'frankfurter', tier: 'A' },
		KPW: { perUsd: 900, date: '2026-11-20', source: 'fawazahmed0', tier: 'B' }
	},
	sources: [
		{ id: 'definition', name: 'Base', url: '' },
		{ id: 'frankfurter', name: 'Frankfurter', url: 'https://frankfurter.dev/' },
		{ id: 'fawazahmed0', name: 'fawazahmed0/exchange-api', url: '' }
	]
};

// ── Small synthetic history for unit tests (values chosen for easy arithmetic) ──

const C = (
	id: string,
	economy: string,
	validFrom: number,
	validTo?: number,
	extra: Partial<Currency> = {}
): Currency => ({
	id,
	iso: id.startsWith('X-') ? undefined : id,
	name: id,
	aliases: [],
	minorUnits: 2,
	issuers: [economy],
	region: 'europe',
	validFrom,
	...(validTo ? { validTo } : {}),
	kind: 'national',
	economy,
	...extra
});

export const currencies: Currency[] = [
	C('USD', 'US', 1792),
	C('DEM', 'DE', 1948, 2002),
	C('FRF', 'FR', 1960, 2002),
	C('XEU', 'EA', 1979, 1998, { kind: 'account' }),
	C('EUR', 'EA', 1999, undefined, { kind: 'union' }),
	C('ARL', 'AR', 1970, 1983),
	C('ARS', 'AR', 1992),
	C('XOF', 'CI', 1958, undefined, { kind: 'union', economyProxy: true }),
	C('ZWL', 'ZW', 2009, 2024)
];

/** Contiguous annual series through the anchor years, log-linear in between. */
const series = (anchors: Record<number, number>, tier: Tier = 'A', source = 0): AnnualSeries => {
	const years = Object.keys(anchors)
		.map(Number)
		.sort((x, y) => x - y);
	const start = years[0]!;
	const values: number[] = [];
	for (let i = 0; i < years.length - 1; i++) {
		const [y0, y1] = [years[i]!, years[i + 1]!];
		const [v0, v1] = [anchors[y0]!, anchors[y1]!];
		for (let y = y0; y < y1; y++)
			values.push(Math.exp(Math.log(v0) + ((y - y0) / (y1 - y0)) * Math.log(v1 / v0)));
	}
	values.push(anchors[years.at(-1)!]!);
	return { start, values, segments: [[start, start + values.length - 1, source, tier]] };
};

const L = (
	from: string,
	to: string,
	date: string,
	ratio: number,
	extra: Partial<LineageLink> = {}
): LineageLink => ({
	from,
	to,
	date,
	ratio,
	tier: 'A',
	source: 'test-law',
	citation: `Test law ${from}→${to}`,
	...extra
});

export const history: History = {
	version: 'test',
	generatedAt: '2026-11-28T00:00:00Z',
	sources: [
		{ id: 'test-fx', name: 'Test FX', url: '' },
		{ id: 'test-cpi', name: 'Test CPI', url: '' },
		{ id: 'test-law', name: 'Test law', url: '' }
	],
	economies: {
		US: { name: 'United States' },
		DE: { name: 'Germany' },
		FR: { name: 'France' },
		EA: { name: 'Euro area' },
		AR: { name: 'Argentina' },
		CI: { name: 'Côte d’Ivoire' }
	},
	lineage: [
		L('DEM', 'EUR', '1999-01-01', 2),
		L('FRF', 'EUR', '1999-01-01', 6.5),
		L('XEU', 'EUR', '1999-01-01', 1, { primary: true }),
		L('ARL', 'ARS', '1992-01-01', 1e11, { tier: 'B' })
	],
	fx: {
		USD: series({ 1960: 1, 2025: 1 }),
		DEM: series({ 1990: 1.6, 2000: 2.2, 2001: 2.2 }),
		FRF: series({ 1990: 5.5, 2000: 7.15, 2001: 7.15 }),
		XEU: series({ 1979: 0.8, 1998: 0.8 }),
		EUR: series({ 1999: 1.1, 2020: 0.9, 2025: 0.9 }),
		ARL: series({ 1970: 3.6e-11 * 1e11, 1983: 3.6e-11 * 1e11 }),
		ARS: series({ 1992: 1, 2020: 70, 2025: 70 }),
		XOF: series({ 1990: 300, 2025: 600 })
	},
	cpi: {
		US: series({ 1960: 15, 1970: 20, 1990: 50, 2000: 70, 2020: 100, 2025: 110 }, 'A', 1),
		DE: series({ 1960: 30, 1990: 60, 2000: 75, 2020: 90, 2025: 100 }, 'A', 1),
		FR: series({ 1960: 20, 1990: 55, 2000: 70, 2020: 88, 2025: 100 }, 'A', 1),
		EA: series({ 1990: 50, 2000: 70, 2020: 85, 2025: 100 }, 'C', 1),
		AR: series({ 1970: 1e-11, 2020: 100, 2025: 200 }, 'A', 1),
		CI: series({ 1990: 50, 2025: 100 }, 'A', 1)
	},
	deferred: { ZW: 'Deferred to M6.' }
};

const byId = new Map(currencies.map((c) => [c.id, c]));
export const lineage = new Lineage(history.lineage, (id) => byId.get(id));
