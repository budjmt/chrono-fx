import { describe, expect, it } from 'vitest';
import { CurrencyIndex } from '#lib/data/catalog.js';
import type { AnnualSeries } from '#lib/domain/types.js';
import { currencies, history, snapshot } from '#lib/test/fixtures.js';
import { ConverterState, METHOD_CHOICES } from './converter.svelte.js';

const make = (link: string) => {
	const s = new ConverterState(new CurrencyIndex(currencies), snapshot, 'en-US');
	s.history = history;
	s.applyLink(new URLSearchParams(link));
	return s;
};

describe('methods picked for each conversion (F9)', () => {
	it('uses whichever method rests on better-rated data', () => {
		// The euro-area index is rated C, so inflate in the US instead: convert first.
		const eur = make('from=EUR&fromYear=2000&to=USD&toYear=2020&method=supported');
		expect(eur.effectiveMethod).toBe('cti');
		expect(eur.result.ok && eur.result.tier).toBe('A');
		expect(eur.alternative?.ok && eur.alternative.tier).toBe('C');

		const usd = make('from=USD&fromYear=2000&to=EUR&toYear=2020&method=supported');
		expect(usd.effectiveMethod).toBe('itc');
		expect(usd.result.ok && usd.result.tier).toBe('A');
	});

	it('keeps to the payer’s prices under "most accurate", unless they are missing', () => {
		const eur = make('from=EUR&fromYear=2000&to=USD&toYear=2020&method=accurate');
		expect(eur.effectiveMethod).toBe('itc');
		expect([eur.result.ok && eur.result.tier, eur.bestMethod]).toEqual(['C', 'cti']);
		expect(eur.past!.tiersByYear('from', 2000, 2000)).toEqual(['C']);

		const cpi = { ...history.cpi };
		delete cpi.EA;
		eur.history = { ...history, cpi, version: 'no-euro-prices' };
		expect(eur.effectiveMethod).toBe('cti');
		expect(eur.result.ok && eur.result.tier).toBe('A');
		expect(eur.past!.tiersByYear('from', 2000, 2000)).toEqual(['A']);
	});

	it('leaves the payer’s prices under "most accurate" when they give only an order of magnitude', () => {
		const s = make('from=EUR&fromYear=2000&to=USD&toYear=2020');
		const EA = history.cpi.EA!;
		const segments = EA.segments.map(([a, b, src]) => [a, b, src, 'D'] as (typeof EA.segments)[0]);
		s.history = { ...history, cpi: { ...history.cpi, EA: { ...EA, segments } }, version: 'd' };
		expect(s.effectiveMethod).toBe('cti');
		expect(s.past!.tiersByYear('from', 2000, 2000)).toEqual(['A']);
		expect(s.result.ok && s.result.tier).toBe('A');
	});

	it('reads the older name for "most supported"', () => {
		expect(make('from=EUR&to=USD&method=best').method).toBe('supported');
	});

	it('has a default, and a copied link keeps the method it was copied with', () => {
		const link = 'from=EUR&fromYear=2000&to=USD&toYear=2020&amount=100';
		expect(make(link).method).toBe('accurate');
		for (const method of METHOD_CHOICES) {
			const s = make(`${link}&method=${method}`);
			const params = s.toSearchParams();
			expect(params.get('method')).toBe(method === 'accurate' ? null : method);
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
		const best = make('from=EUR&fromYear=2000&to=USD&toYear=2020&method=supported');
		const itc = make('from=EUR&fromYear=2000&to=USD&toYear=2020&method=itc');
		const y = (s: ConverterState) => s.past!.tiersByYear('from', 2000, 2000)[0];
		expect([y(best), y(itc)]).toEqual(['A', 'C']);
	});

	describe('through US prices', () => {
		// Neither currency has prices here, so neither can be followed through time.
		const link = 'from=XOF&fromYear=1990&to=ZWL&toYear=2015&amount=100';
		const bare = (l: string) => {
			const s = make(l);
			const cpi = { ...history.cpi };
			delete cpi.CI;
			const ZWL: AnnualSeries = {
				start: 2009,
				values: Array.from({ length: 10 }, () => 300),
				segments: [[2009, 2018, 0, 'A']]
			};
			s.history = { ...history, cpi, fx: { ...history.fx, ZWL } };
			return s;
		};

		it('is used when both methods fail, without a comparison', () => {
			const s = bare(link);
			expect(s.effectiveMethod).toBe('ref');
			expect(s.result.ok && s.result.tier).toBe('C');
			expect(s.alternative).toBeUndefined();
			expect(s.past!.tiersByYear('from', 1990, 1990)).toEqual(['C']);
			expect(s.toSearchParams().get('method')).toBeNull();
		});

		it('solves for the source amount too', () => {
			const s = bare(link);
			const to = s.amounts!.to;
			s.input('to', String(to));
			expect(s.amounts!.from).toBeCloseTo(100, 6);
		});

		it('is not used for a method chosen outright, but pointed out', () => {
			const s = bare(`${link}&method=itc`);
			expect(s.result.ok).toBe(false);
			expect([s.effectiveMethod, s.bestMethod, s.bestResult.ok]).toEqual(['itc', 'ref', true]);
			expect(s.past!.tiersByYear('from', 1990, 1990)).toEqual([null]);
		});

		it('is not used while another method works, or for one currency', () => {
			expect(make('from=EUR&fromYear=2000&to=USD&toYear=2020').bestMethod).not.toBe('ref');
			const same = bare('from=XOF&fromYear=1990&to=XOF&toYear=2015');
			expect(same.result.ok).toBe(false);
			expect(same.past!.tiersByYear('from', 1990, 1990)).toEqual([null]);
		});

		it('can’t be asked for in a link', () => {
			expect(make(`${link}&method=ref`).method).toBe('accurate');
		});
	});
});
