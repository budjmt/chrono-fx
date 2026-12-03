import { describe, expect, it } from 'vitest';
import { CurrencyIndex } from '#lib/data/catalog.js';
import { currencies, history, snapshot } from '#lib/test/fixtures.js';
import { ConverterState, METHOD_CHOICES } from './converter.svelte.js';

const make = (link: string) => {
	const s = new ConverterState(new CurrencyIndex(currencies), snapshot, 'en-US');
	s.history = history;
	s.applyLink(new URLSearchParams(link));
	return s;
};

describe('"most reliable" method (F9)', () => {
	it('uses whichever method rests on better-rated data', () => {
		// The euro-area index is rated C, so inflate in the US instead: convert first.
		const eur = make('from=EUR&fromYear=2000&to=USD&toYear=2020&method=best');
		expect(eur.effectiveMethod).toBe('cti');
		expect(eur.result.ok && eur.result.tier).toBe('A');
		expect(eur.alternative?.ok && eur.alternative.tier).toBe('C');

		const usd = make('from=USD&fromYear=2000&to=EUR&toYear=2020&method=best');
		expect(usd.effectiveMethod).toBe('itc');
		expect(usd.result.ok && usd.result.tier).toBe('A');
	});

	it('is the default, and a copied link keeps the method it was copied with', () => {
		const link = 'from=EUR&fromYear=2000&to=USD&toYear=2020&amount=100';
		expect(make(link).method).toBe('best');
		for (const method of METHOD_CHOICES) {
			const s = make(`${link}&method=${method}`);
			const params = s.toSearchParams();
			expect(params.get('method')).toBe(method === 'best' ? null : method);
			const t = make(params.toString());
			expect(t.method).toBe(method);
			expect(t.result).toEqual(s.result);
		}
	});

	it('keeps a chosen method', () => {
		const s = make('from=EUR&fromYear=2000&to=USD&toYear=2020&method=itc');
		expect(s.effectiveMethod).toBe('itc');
		expect(s.result.ok && s.result.tier).toBe('C');
	});

	it('shades the slider by the better method for each year', () => {
		const best = make('from=EUR&fromYear=2000&to=USD&toYear=2020&method=best');
		const itc = make('from=EUR&fromYear=2000&to=USD&toYear=2020&method=itc');
		const y = (s: ConverterState) => s.tiersByYear('from', 2000, 2000)[0];
		expect([y(best), y(itc)]).toEqual(['A', 'C']);
	});
});
