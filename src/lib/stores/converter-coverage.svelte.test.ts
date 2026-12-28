/** Which years the year sliders show as having data (U2), on the built datasets. */
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, expect, it } from 'vitest';
import { CurrencyIndex } from '#lib/data/catalog.js';
import type { Catalog, History } from '#lib/domain/types.js';
import { snapshot } from '#lib/test/fixtures.js';
import { ConverterState } from './converter.svelte.js';

const read = <T>(p: string) =>
	JSON.parse(readFileSync(resolve('static/data/core', p), 'utf8')) as T;
const index = new CurrencyIndex(read<Catalog>('catalog.json').currencies);
const history = read<History>('history.json');
const make = (link: string) => {
	const s = new ConverterState(index, snapshot, 'en-US');
	s.applyLink(new URLSearchParams(link));
	s.history = history;
	return s;
};

describe('coverage', () => {
	it('has the years of money converted into money that has ended', () => {
		for (const [from, to, year] of [
			['X-ITO', 'X-ITN', 1800],
			['X-ITR', 'X-ITN', 1800],
			['X-MEP', 'USD', 1913]
		] as const) {
			const s = make(`from=${from}&fromYear=${year}&to=${to}&toYear=${year}`);
			expect(s.result.ok).toBe(true);
			expect(s.past!.coverage('from', year, year).tiers[0]).not.toBeNull();
			expect(s.past!.coverage('to', year, year).tiers[0]).not.toBeNull();
		}
		// Not the years before the money itself.
		const s = make('from=X-ITO&fromYear=1800&to=X-ITN&toYear=1800');
		expect(s.past!.coverage('from', 1500, 1500).tiers).toEqual([null]);
	});

	it('doesn’t depend on either side’s year, nor work it out again', () => {
		const s = make('from=X-ITO&fromYear=1800&to=X-ITN&toYear=1800');
		const before = s.past!.coverage('from', 1750, 1850);
		s.setYear('from', 1790);
		s.setYear('to', 1820);
		expect(s.past!.coverage('from', 1750, 1850)).toBe(before);
	});

	it('is as against today where the other side is still in use', () => {
		const s = make('from=GBP&fromYear=1900&to=USD');
		expect(s.past!.coverage('from', 1500, 2026)).toBe(
			s.past!.sweep('from', 1500, 2026, { otherYear: undefined })
		);
	});
});
