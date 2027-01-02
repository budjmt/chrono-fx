import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import type {
	Catalog,
	History,
	LineageLink,
	RateSnapshot,
	Summary
} from '../../src/lib/domain/types.js';
import { buildSummary, byRelevance, spans } from './build-summary.js';

describe('spans', () => {
	it('merges runs of a tier and skips missing years', () => {
		expect(spans([null, 'C', 'C', 'B', null, 'B', 'A'], 1900)).toEqual([
			[1901, 1902, 'C'],
			[1903, 1903, 'B'],
			[1905, 1905, 'B'],
			[1906, 1906, 'A']
		]);
		expect(spans([null, null], 1900)).toEqual([]);
	});
});

describe('byRelevance', () => {
	const l = (from: string, date: string, primary?: boolean) =>
		({
			from,
			to: 'EUR',
			date,
			ratio: 1,
			tier: 'A',
			source: 's',
			citation: 'c',
			...(primary ? { primary } : {})
		}) as LineageLink;
	it('puts the primary link first, then the earliest, then by code', () => {
		const links = [
			l('DEM', '1999-01-01'),
			l('GRD', '2001-01-01'),
			l('XEU', '1999-01-01', true),
			l('ATS', '1999-01-01')
		];
		expect(links.sort(byRelevance()).map((x) => x.from)).toEqual(['XEU', 'ATS', 'DEM', 'GRD']);
	});
	it('ranks successors by their own flag, apart from the predecessor one', () => {
		const s = (to: string, date: string, flags: Partial<LineageLink> = {}) =>
			({ ...l('ESP', date), to, ...flags }) as LineageLink;
		const links = [
			s('GQE', '1975-09-29', { primary: true }),
			s('EUR', '1999-01-01', { primarySuccessor: true })
		];
		expect(links.sort(byRelevance('primarySuccessor')).map((x) => x.to)).toEqual(['EUR', 'GQE']);
	});
});

describe('prices in a currency’s last years', () => {
	const ended = (id: string, economy?: string) => ({
		id,
		name: id,
		validFrom: 1900,
		validTo: 1910,
		...(economy ? { economy } : {})
	});
	const index = (values: (number | null)[], tier: string) => ({
		start: 1906,
		values,
		segments: [[1906, 1905 + values.length, 0, tier]]
	});
	const { currencies } = buildSummary(
		{
			currencies: [
				ended('NONE'),
				ended('UNKNOWN', 'XX'),
				ended('WHOLE', 'WW'),
				ended('EARLY', 'EE'),
				ended('GAP', 'GG'),
				ended('UNION', 'WW')
			].map((c) => (c.id === 'UNION' ? { ...c, economyProxy: true } : c))
		} as unknown as Catalog,
		{
			lineage: [],
			sources: [{ id: 'source' }],
			fx: {},
			cpi: {
				WW: index([1, 2, 3, 4, 5], 'B'),
				EE: index([1, 2, 3], 'B'),
				GG: index([1, 2, 3, 4, null], 'C')
			}
		} as unknown as History,
		{ date: '1950-01-01', rates: {} } as unknown as RateSnapshot
	);
	it('has none without a price index: a year is worth itself with or without one', () => {
		expect(currencies.NONE!.prices).toEqual([]);
		expect(currencies.UNKNOWN!.prices).toEqual([]);
	});
	it('keeps those an index reaches, the last by its own tier', () => {
		expect(currencies.WHOLE!.prices).toEqual([[1906, 1910, 'B']]);
		expect(currencies.UNION!.prices).toEqual([[1906, 1910, 'C']]);
	});
	it('stops where the index does', () => {
		expect(currencies.EARLY!.prices).toEqual([[1906, 1908, 'B']]);
		expect(currencies.GAP!.prices).toEqual([[1906, 1909, 'C']]);
	});
});

describe('the committed summary', () => {
	const { currencies } = JSON.parse(
		readFileSync(new URL('../../static/data/core/summary.json', import.meta.url), 'utf8')
	) as Summary;
	it('gives every currency something it can be valued by', () => {
		const { currencies: catalog } = JSON.parse(
			readFileSync(new URL('../../static/data/core/catalog.json', import.meta.url), 'utf8')
		) as { currencies: { id: string; unvalued?: true }[] };
		const unvalued = catalog.filter((c) => c.unvalued).map((c) => c.id);
		// Known as money, with no rate found (R-178). Adding to this list needs the user's decision.
		expect(unvalued).toEqual(['X-CNS']);
		// Siam's cowrie has a rate to the tical (1690), whose own silver is known only from 1801: it
		// converts between the two, and no line of its coverage can show it. So too Malacca's cash and
		// Pasai's drama to the Portuguese real (1511–1515), whose gold is known only from 1688 (R-195).
		const unshown = [...unvalued, 'X-THC', 'X-MYC', 'X-IDS'];
		for (const [id, s] of Object.entries(currencies))
			expect(!!(s.prices.length || s.fx.length || Object.keys(s.goods ?? {}).length), id).toBe(
				!unshown.includes(id)
			);
	});
	it('claims no prices for money without a price index', () => {
		// Coal scrip, the vape capsule, Biafra's pound, the Primorye rouble; the index of Timor's
		// prices begins after the Portuguese escudo's end.
		for (const id of ['X-UST', 'X-GBV', 'X-NGB', 'X-RUP', 'TPE'])
			expect(currencies[id]!.prices, id).toEqual([]);
	});
	it('rates the last year of prices by its own figure', () => {
		expect(currencies['X-INO']!.prices).toEqual([[1854, 1959, 'C']]);
		expect(currencies['X-PLG']!.prices).toEqual([
			[1940, 1944, 'E'],
			[1945, 1945, 'D']
		]);
		expect(currencies.GBP!.prices.at(-1)![2]).toBe('A');
	});
	it('values by goods only the years that prices and rates leave empty', () => {
		expect(currencies['X-XBS']!.goods?.metal?.[0]).toEqual([-2599, -60, 'C']);
		expect(currencies['X-XRD']!.goods?.wheat).toBeDefined();
		// The florin's gold to its end, as it has no prices; nothing for a currency of today.
		expect(currencies['X-XFF']!.goods?.metal).toEqual([[1252, 1533, 'B']]);
		expect(currencies['X-XFF']!.prices).toEqual([]);
		expect(currencies['EUR']!.goods).toBeUndefined();
		const gbp = currencies['GBP']!;
		const firstPrice = gbp.prices[0]![0];
		for (const spans of Object.values(gbp.goods ?? {}))
			for (const [, to] of spans) expect(to).toBeLessThan(firstPrice);
	});
});
