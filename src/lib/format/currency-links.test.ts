import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { CurrencyIndex } from '#lib/data/catalog.js';
import type { Catalog } from '#lib/domain/types.js';
import { CurrencyNames } from './currency-links.js';

const catalog = JSON.parse(readFileSync('static/data/core/catalog.json', 'utf8')) as Catalog;
const names = new CurrencyNames(new CurrencyIndex(catalog.currencies));
const found = (text: string, ...rest: [near?: string[], except?: string]) =>
	names
		.split(text, ...rest)
		.filter((p) => p.id)
		.map((p) => `${p.text}=${p.id}`);

describe('currencies named in text', () => {
	it('finds codes, earlier ones too', () => {
		expect(found('1 GHS = 10,000 GHC, cross rate via USD.')).toEqual([
			'GHS=GHS',
			'GHC=GHC',
			'USD=USD'
		]);
	});

	it('finds names, whatever their case, accents or number', () => {
		expect(found('pegged to the U.S. dollar, then to Swiss francs')).toEqual([
			'U.S. dollar=USD',
			'Swiss francs=CHF'
		]);
		expect(found('the pound sterling, the Polish złoty and forints')).toEqual([
			'pound sterling=GBP',
			'Polish złoty=PLN',
			'forints=HUF'
		]);
	});

	it('takes the whole name, years included', () => {
		expect(found('converted from Brazilian Cruzeiro (1990–1993) at')).toEqual([
			'Brazilian Cruzeiro (1990–1993)=BRE'
		]);
		expect(found('the New Zealand dollar')).toEqual(['New Zealand dollar=NZD']);
	});

	it('takes an earlier code’s name as its currency’s, and leaves a possessive out', () => {
		expect(found('for Indonesian rupiah (1946–1965) yet')).toEqual([
			'Indonesian rupiah (1946–1965)=IDR'
		]);
		expect(found('the Deutsche Mark’s rate')).toEqual(['Deutsche Mark=DEM']);
	});

	it('leaves names that several currencies share', () => {
		for (const text of [
			'the dollar, the franc and the pound',
			'Fr, kr and $',
			'the Argentine peso',
			'the Brazilian cruzeiro',
			'the Yugoslav dinar',
			'they won real gold in Sucre'
		])
			expect(found(text), text).toEqual([]);
	});

	it('settles a shared name by what the text is about', () => {
		expect(found('Argentine Peso wasn’t in use', ['ARS', 'USD'])).toEqual(['Argentine Peso=ARS']);
		expect(found('the Brazilian cruzeiro', ['BRE', 'BRZ'])).toEqual([]);
	});

	it('doesn’t take parts of other terms', () => {
		for (const text of [
			'EUR-Lex',
			'PA.NUS.FCRF',
			'ert_bil_eur_a',
			'at 3 PM',
			'RM 5',
			'to try all',
			'the BSP'
		])
			expect(found(text), text).toEqual([]);
	});

	it('leaves out the currency whose own text it is, by any of its codes', () => {
		expect(found('AFA became AFN, worth one euro', [], 'AFN')).toEqual(['euro=EUR']);
	});

	it('gives the text back whole', () => {
		const text = 'In 1923, 1 US dollar (USD) = 4.2 × 10¹² Papiermarks.';
		expect(
			names
				.split(text)
				.map((p) => p.text)
				.join('')
		).toBe(text);
	});

	it('knows every currency it is told of by hand', () => {
		const index = new CurrencyIndex(catalog.currencies);
		for (const text of ['renminbi', 'DM', 'ECU', 'RMB', 'goldmark', 'D-Mark', 'Reichsmarks'])
			expect(found(text), text).toHaveLength(1);
		for (const c of index.all) expect(found(c.name, [c.id]), c.name).toEqual([`${c.name}=${c.id}`]);
	});
});
