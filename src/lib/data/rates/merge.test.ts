import { describe, expect, it } from 'vitest';
import type { RateSnapshot } from '#lib/domain/types.js';
import { mergeRates, type ProviderRates } from './merge.js';

const provider = (
	id: string,
	tier: 'A' | 'B',
	rates: Record<string, [number, string]>
): ProviderRates => ({
	source: { id, name: id, url: '' },
	tier,
	rates: new Map(Object.entries(rates).map(([k, [perUsd, date]]) => [k, { perUsd, date }]))
});

const base = {
	today: '2026-11-28',
	now: '2026-11-28T06:00:00Z'
};

describe('mergeRates', () => {
	it('prefers earlier providers and gap-fills from later ones', () => {
		const { snapshot, missing } = mergeRates({
			...base,
			wanted: new Set(['USD', 'EUR', 'KPW', 'ZZZ']),
			providers: [
				provider('frankfurter', 'A', { EUR: [0.9, '2026-11-27'] }),
				provider('fawaz', 'B', { EUR: [0.91, '2026-11-28'], KPW: [900, '2026-11-28'] })
			]
		});
		expect(snapshot.rates.USD).toMatchObject({ perUsd: 1, source: 'definition' });
		expect(snapshot.rates.EUR).toMatchObject({ perUsd: 0.9, source: 'frankfurter', tier: 'A' });
		expect(snapshot.rates.KPW).toMatchObject({ perUsd: 900, source: 'fawaz', tier: 'D' });
		expect(snapshot.rates.KPW!.note).toContain('official rate');
		expect(missing).toEqual(['ZZZ']);
		expect(snapshot.sources.map((s) => s.id)).toEqual(['definition', 'frankfurter', 'fawaz']);
	});

	it('skips invalid values', () => {
		const { snapshot } = mergeRates({
			...base,
			wanted: new Set(['EUR']),
			providers: [
				provider('a', 'A', { EUR: [0, '2026-11-28'] }),
				provider('b', 'B', { EUR: [0.9, '2026-11-28'] })
			]
		});
		expect(snapshot.rates.EUR?.source).toBe('b');
	});

	it('warns on stale observations and large jumps', () => {
		const previous = {
			date: '2026-11-27',
			rates: { EUR: { perUsd: 0.9 } }
		} as unknown as RateSnapshot;
		const { warnings } = mergeRates({
			...base,
			previous,
			wanted: new Set(['EUR', 'GBP']),
			providers: [provider('a', 'A', { EUR: [1.5, '2026-11-28'], GBP: [0.75, '2026-10-01'] })]
		});
		expect(warnings).toHaveLength(2);
		expect(warnings[0]).toMatch(/^EUR: changed 66\.7%/);
		expect(warnings[1]).toMatch(/^GBP: observation is 58 days old/);
	});
});
