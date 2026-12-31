import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import type { LineageLink, Summary } from '../../src/lib/domain/types.js';
import { byRelevance, spans } from './build-summary.js';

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
		for (const [id, s] of Object.entries(currencies))
			expect(!!(s.prices.length || s.fx.length || Object.keys(s.goods ?? {}).length), id).toBe(
				!unvalued.includes(id)
			);
	});
	it('values by goods only the years that prices and rates leave empty', () => {
		expect(currencies['X-XBS']!.goods?.metal?.[0]).toEqual([-2599, -60, 'C']);
		expect(currencies['X-XRD']!.goods?.wheat).toBeDefined();
		// The florin's gold before its one year of prices, 1532; nothing for a currency of today.
		expect(currencies['X-XFF']!.goods?.metal).toEqual([[1252, 1531, 'B']]);
		expect(currencies['X-XFF']!.prices[0]![0]).toBe(1532);
		expect(currencies['EUR']!.goods).toBeUndefined();
		const gbp = currencies['GBP']!;
		const firstPrice = gbp.prices[0]![0];
		for (const spans of Object.values(gbp.goods ?? {}))
			for (const [, to] of spans) expect(to).toBeLessThan(firstPrice);
	});
});
