import { describe, expect, it } from 'vitest';
import type { Source, Step } from '#lib/domain/types.js';
import { usedSources } from './used-sources.js';

const sources: Source[] = [
	{ id: 'frankfurter', name: 'Frankfurter (blended rates)', url: '' },
	{ id: 'wb-fx', name: 'World Bank, Official exchange rate (PA.NUS.FCRF)', url: '' },
	{ id: 'wb-cpi', name: 'World Bank, Consumer price index (FP.CPI.TOTL)', url: '' },
	{ id: 'bis-cpi', name: 'BIS, Long series on consumer prices (WS_LONG_CPI)', url: '' },
	{ id: 'eu', name: 'Council Regulation (EC) No 1103/97, Art. 2 (ECU → euro at 1:1)', url: '' }
];
const fx = (over: object) =>
	({ operation: 'fx', from: 'GBP', to: 'USD', rate: 1, tier: 'A', ...over }) as unknown as Step;

describe('usedSources', () => {
	it('dates a current rate by its day, and a past one by its period', () => {
		const now = fx({ period: 'current', date: '2026-12-04', sources: ['frankfurter'] });
		const past = fx({ period: { year: 1975 }, sources: ['wb-fx', 'definition'] });
		expect(usedSources([now], sources)).toEqual([
			{
				label: 'Rates',
				parts: [{ names: [{ name: 'Frankfurter', id: 'frankfurter' }], date: '2026-12-04' }]
			}
		]);
		expect(usedSources([past], sources)).toEqual([
			{ label: 'Rates', parts: [{ names: [{ name: 'World Bank', id: 'wb-fx' }], when: '1975' }] }
		]);
	});

	it('names each publisher once, and leaves out what the result doesn’t use', () => {
		const inflate = {
			operation: 'inflate',
			sources: ['bis-cpi', 'wb-cpi', 'bis-cpi']
		} as unknown as Step;
		const change = { operation: 'redenominate', link: { source: 'eu' } } as unknown as Step;
		expect(
			usedSources([inflate, change], sources).map((u) => [
				u.label,
				u.parts.flatMap((p) => p.names.map((n) => n.name))
			])
		).toEqual([
			['Prices', ['BIS', 'World Bank']],
			['Currency changes', ['Council Regulation (EC) No 1103/97']]
		]);
		expect(
			usedSources([{ operation: 'identity', currency: 'USD', tier: 'A' } as Step], sources)
		).toEqual([]);
	});
});
