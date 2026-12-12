import { describe, expect, it } from 'vitest';
import type { LineageLink } from '../../src/lib/domain/types.js';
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
