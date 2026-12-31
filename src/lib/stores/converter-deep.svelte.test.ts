/** Methods for money older than prices (M5), on the built datasets. */
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, expect, it } from 'vitest';
import { bestReason } from '#lib/components/YearPin/methods.js';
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

describe('bread, rice and electricity (R-149)', () => {
	it('are offered for dollars against dollars, and never picked by themselves', () => {
		const s = make('from=USD&fromYear=1980&to=USD');
		expect(s.quantityOffered).toBe(true);
		expect(s.gives('bread')).toBe(true);
		expect(s.gives('rice')).toBe(true);
		expect(s.gives('electricity')).toBe(true);
		expect(s.effectiveMethod).toBe('itc');
	});

	it('leave out a product without a price that year', () => {
		const s = make('from=USD&fromYear=2001&to=USD');
		expect(s.gives('bread')).toBe(true);
		expect(s.gives('rice')).toBe(false);
	});

	it('are not offered for other money, or with no year', () => {
		expect(make('from=GBP&fromYear=1980&to=USD').quantityOffered).toBe(false);
		expect(make('from=GBP&fromYear=1980&to=GBP').quantityOffered).toBe(false);
		expect(make('from=USD&to=USD').quantityOffered).toBe(false);
	});

	it('are offered for pounds only in the years of London’s bread, 1545–1914', () => {
		const s = make('from=GBP&fromYear=1750&to=GBP&toYear=1900');
		expect(s.quantityOffered).toBe(true);
		expect(s.gives('bread')).toBe(true);
		expect(s.gives('rice')).toBe(false);
		expect(make('from=GBP&fromYear=1914&to=GBP').quantityOffered).toBe(true);
		expect(make('from=GBP&fromYear=1915&to=GBP').quantityOffered).toBe(false);
		expect(make('from=GBP&fromYear=1544&to=GBP').quantityOffered).toBe(false);
	});

	it('are kept in a link', () => {
		const s = make('from=USD&fromYear=1980&to=USD&method=bread');
		expect(s.effectiveMethod).toBe('bread');
		expect(s.result.ok && s.result.tier).toBe('C');
		expect(s.toSearchParams().get('method')).toBe('bread');
	});
});

describe('which methods give a result before 1500', () => {
	it('a medieval pound: English prices, silver, wheat and wages', () => {
		// 1330: Curtler's labourer, 2d for 1261–1350 (D), before the Statute of Labourers' 1342–50.
		const s = make('from=GBP&fromYear=1330&to=USD');
		expect(s.metalSide).toBe('XAG');
		expect(s.gives('metal')).toBe(true);
		expect(s.gives('wheat')).toBe(true);
		expect(s.gives('labour')).toBe(true);
		expect(s.pricesReach).toBe(true);
	});

	it('a pound of 1450: English wages too (Rogers)', () => {
		expect(make('from=GBP&fromYear=1450&to=USD').gives('labour')).toBe(true);
	});

	it('a denarius of 92 CE: wheat, wages and silver', () => {
		const s = make('from=XRD&fromYear=92&to=USD');
		expect(s.gives('wheat')).toBe(true);
		expect(s.gives('labour')).toBe(true);
		expect(s.gives('metal')).toBe(true);
	});

	it('a denarius of 250 CE: wages (Egypt, West) and wheat', () => {
		const s = make('from=XRD&fromYear=250&to=USD');
		expect(s.gives('labour')).toBe(true);
		expect(s.gives('wheat')).toBe(true);
	});

	it('the pound after 1789 is paper again for "by weight of metal"', () => {
		expect(make('from=GBP&fromYear=1900&to=USD').metalSide).toBeUndefined();
	});
});

describe('through British prices, for money older than its prices (R-179)', () => {
	it('is picked for a denarius, against its silver, and not in the link', () => {
		const s = make('from=XRD&fromYear=40&to=USD&toYear=2020');
		expect([s.effectiveMethod, s.bestMethod]).toEqual(['gb', 'gb']);
		expect(s.result.ok && s.result.tier).toBe('D');
		expect(s.alternative?.ok && s.alternative.steps).toContainEqual(
			expect.objectContaining({ operation: 'hold', good: 'XAG' })
		);
		expect(s.toSearchParams().get('method')).toBeNull();
		expect(s.past!.tiersByYear('from', 40, 40)).toEqual(['D']);
	});

	it('is picked to today, for metal and wheat, and under "Most supported"', () => {
		for (const link of [
			'from=XRD&fromYear=40&to=USD',
			'from=XAG&fromYear=40&to=USD',
			'from=XWT&fromYear=40&to=USD',
			'from=USD&to=XRD&toYear=40',
			'from=XRD&fromYear=40&to=USD&method=supported'
		])
			expect([link, make(link).effectiveMethod]).toEqual([link, 'gb']);
	});

	it('leaves chosen methods, prices of one’s own, and two ancient years as they were', () => {
		expect(make('from=XRD&fromYear=40&to=USD&method=wheat').effectiveMethod).toBe('wheat');
		expect(make('from=XRD&fromYear=40&to=USD&method=metal').effectiveMethod).toBe('metal');
		expect(make('from=GBP&fromYear=1330&to=USD').effectiveMethod).toBe('itc');
		expect(make('from=XRD&fromYear=40&to=XRD&toYear=100').effectiveMethod).toBe('wheat');
	});

	it('is picked after 1500 too, and shades the slider as the result is rated', () => {
		const s = make('from=XAG&fromYear=1600&to=USD&toYear=2020');
		expect(s.effectiveMethod).toBe('gb');
		expect(s.result.ok && s.past!.tiersByYear('from', 1600, 1600)[0] === s.result.tier).toBe(true);
	});

	it('rates a dollar of 1650 on the slider as in the result, whatever year is pinned', () => {
		const s = make('from=USD&fromYear=1650&to=EUR');
		expect(s.effectiveMethod).toBe('gb');
		const tier = s.result.ok ? s.result.tier : null;
		expect(tier).not.toBeNull();
		for (const t of [s, make('from=USD&fromYear=1950&to=EUR')])
			expect(t.past!.tiersByYear('from', 1650, 1650)).toEqual([tier]);
	});

	it('can’t be asked for in a link', () => {
		expect(make('from=XRD&fromYear=40&to=USD&method=gb').method).toBe('accurate');
	});

	it('says why', () => {
		expect(bestReason(make('from=XRD&fromYear=40&to=USD'))).toMatch(/in wheat to England/);
		expect(bestReason(make('from=XAG&fromYear=1300&to=USD'))).toMatch(/through British prices/);
	});
});

describe('"In days of work" after 1500, for years before 1915 (R-034, R-083)', () => {
	it('is offered for a pound of 1650, with a result', () => {
		const s = make('from=GBP&fromYear=1650&to=USD');
		expect(s.deep).toBe(false);
		expect(s.labourEra).toBe(true);
		expect(s.gives('labour')).toBe(true);
		expect(s.effectiveMethod).not.toBe('labour'); // never picked by itself
	});

	it('reaches a guilder of 1650 through its rate to the pound', () => {
		expect(make('from=NLG&fromYear=1650&to=USD').gives('labour')).toBe(true);
	});

	it('is offered for a pound of 1750 (Rogers vol. VII)', () => {
		expect(make('from=GBP&fromYear=1750&to=USD').gives('labour')).toBe(true);
	});

	it('is offered for a pound of 1850 (Bowley)', () => {
		expect(make('from=GBP&fromYear=1850&to=USD').gives('labour')).toBe(true);
	});

	it('is offered for a pound of 1910 (Board of Trade)', () => {
		expect(make('from=GBP&fromYear=1910&to=USD').gives('labour')).toBe(true);
	});

	it('is not offered from 1915, as "In wheat" is not, to keep four method buttons', () => {
		expect(make('from=GBP&fromYear=1915&to=USD').labourEra).toBe(false);
		expect(make('from=USD&fromYear=1950&to=BRL&toYear=1990').labourEra).toBe(false);
	});

	it('still gives a result for a pound of 1950 or 1990 when a link names it (Hansard)', () => {
		expect(make('from=GBP&fromYear=1950&to=USD&method=labour').result.ok).toBe(true);
		expect(make('from=GBP&fromYear=1990&to=USD&method=labour').result.ok).toBe(true);
	});
});

describe('"In wheat" after 1500, for years before 1915', () => {
	it('is offered for 1900, but not picked over prices', () => {
		const s = make('from=USD&fromYear=1900&to=USD');
		expect(s.wheatEra).toBe(true);
		expect(s.deep).toBe(false);
		expect(s.gives('wheat')).toBe(true);
		expect(s.effectiveMethod).not.toBe('wheat');
		// Days of work too, since English wages reach 1913 (R-034); never picked by itself.
		expect(s.labourEra).toBe(true);
		expect(s.gives('labour')).toBe(true);
		expect(s.effectiveMethod).not.toBe('labour');
		// Nor sheep and horses (R-166): offered where they give a result, and a horse has no price now.
		expect(s.gives('sheep')).toBe(true);
		expect(s.gives('horses')).toBe(false);
		expect(s.effectiveMethod).toBe('itc');
	});

	it('is not offered from 1915, though wheat is priced then (US farm prices)', () => {
		expect(make('from=USD&fromYear=1930&to=USD').wheatEra).toBe(false);
		// Chosen through a link, it still gives a result.
		expect(make('from=USD&fromYear=1930&to=USD&method=wheat').result.ok).toBe(true);
	});

	it('gives a result in wheat for 1900 when chosen', () => {
		const s = make('from=USD&fromYear=1900&to=USD&method=wheat');
		expect(s.result.ok).toBe(true);
	});
});
