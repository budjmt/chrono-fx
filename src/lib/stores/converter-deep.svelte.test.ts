/** Methods for money older than prices (M5), on the built datasets. */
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

describe('which methods give a result before 1500', () => {
	it('a medieval pound: English prices, silver and wheat, no wages', () => {
		const s = make('from=GBP&fromYear=1300&to=USD');
		expect(s.metalSide).toBe('XAG');
		expect(s.gives('metal')).toBe(true);
		expect(s.gives('wheat')).toBe(true);
		expect(s.gives('labour')).toBe(false);
		expect(s.pricesReach).toBe(true);
	});

	it('a denarius of 92 CE: wheat, wages and silver', () => {
		const s = make('from=DENARIUS&fromYear=92&to=USD');
		expect(s.gives('wheat')).toBe(true);
		expect(s.gives('labour')).toBe(true);
		expect(s.gives('metal')).toBe(true);
	});

	it('a denarius of 250 CE: no wages recorded then', () => {
		const s = make('from=DENARIUS&fromYear=250&to=USD');
		expect(s.gives('labour')).toBe(false);
		expect(s.gives('wheat')).toBe(true);
	});

	it('the pound after 1789 is paper again for "by weight of metal"', () => {
		expect(make('from=GBP&fromYear=1900&to=USD').metalSide).toBeUndefined();
	});
});
