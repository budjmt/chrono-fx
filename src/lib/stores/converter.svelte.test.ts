import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { CurrencyIndex } from '#lib/data/catalog.js';
import type { Catalog, Currency } from '#lib/domain/types.js';
import { snapshot } from '#lib/test/fixtures.js';
import { ConverterState } from './converter.svelte.js';

const currency = (id: string, minorUnits = 2): Currency => ({
	id,
	iso: id,
	name: id,
	aliases: [],
	minorUnits,
	issuers: [],
	region: 'international',
	kind: 'national'
});
const index = new CurrencyIndex(
	['USD', 'EUR', 'GBP'].map((c) => currency(c)).concat(currency('JPY', 0))
);
const make = () => new ConverterState(index, snapshot, 'en-US');

describe('ConverterState', () => {
	it('derives the target amount from the source (F1)', () => {
		const s = make();
		expect(s.display('from')).toBe('100');
		expect(s.display('to')).toBe('90.00');
	});

	it('supports editing the target side (F3)', () => {
		const s = make();
		s.input('to', '45');
		expect(s.display('from')).toBe('50.00');
		expect(s.display('to')).toBe('45');
	});

	it('swaps the direction, keeping the amount typed (F4)', () => {
		const s = make();
		s.swap();
		expect([s.from, s.to]).toEqual(['EUR', 'USD']);
		expect(s.display('from')).toBe('100');
		expect(s.display('to')).toBe('111.11');
		s.swap();
		expect([s.from, s.display('from'), s.display('to')]).toEqual(['USD', '100', '90.00']);
	});

	it('keeps an amount typed on the target side there in a swap', () => {
		const s = make();
		s.input('to', '45');
		s.swap();
		expect([s.to, s.display('to'), s.display('from')]).toEqual(['USD', '45', '40.50']);
	});

	it('knows the more reliable method whichever is chosen', () => {
		const s = make();
		const best = s.effectiveMethod;
		s.method = 'cti';
		expect([s.effectiveMethod, s.bestMethod]).toEqual(['cti', best]);
	});

	it('uses currency minor units', () => {
		const s = make();
		s.setCurrency('to', 'JPY');
		expect(s.display('to')).toBe('15,000');
	});

	it('round-trips through URL params (U4)', () => {
		const s = make();
		s.setCurrency('from', 'GBP');
		s.input('to', '12.5');
		const params = s.toSearchParams();
		expect(params.toString()).toBe('from=GBP&to=EUR&toAmount=12.5');

		const t = make();
		expect(t.applyLink(params)).toEqual([]);
		expect([t.from, t.to, t.edited, t.text]).toEqual(['GBP', 'EUR', 'to', '12.5']);
	});

	it('writes a canonical amount, so a link reads the same in every locale', () => {
		const de = new ConverterState(index, snapshot, 'de-DE');
		de.input('from', '1.000,5');
		expect(de.toSearchParams().get('amount')).toBe('1000.5');

		const en = make();
		en.applyLink(de.toSearchParams());
		expect(en.text).toBe('1,000.5');
		expect(en.parsed).toBe(1000.5);
	});

	it('omits an invalid amount from the URL', () => {
		const s = make();
		s.input('from', 'abc');
		expect(s.toSearchParams().has('amount')).toBe(false);
	});

	it('reports what a link asked for that it could not use', () => {
		const s = make();
		const problems = s.applyLink(new URLSearchParams('from=ZZZ&to=gbp&amount=1,000&fromYear=19x0'));
		expect([s.from, s.to, s.text]).toEqual(['USD', 'GBP', '100']);
		expect(problems).toEqual([
			{ kind: 'invalid-amount', text: '1,000' },
			{ kind: 'invalid-year', side: 'from', text: '19x0' },
			{ kind: 'unknown-currency', side: 'from', code: 'ZZZ' }
		]);
	});

	it('reads and writes years before 1 CE as BCE in links', () => {
		const s = make();
		expect(s.applyLink(new URLSearchParams('from=GBP&fromYear=44BCE&toYear=79'))).toEqual([]);
		expect([s.pin('from'), s.pin('to')]).toEqual([{ year: -43 }, { year: 79 }]);
		const params = s.toSearchParams();
		expect([params.get('fromYear'), params.get('toYear')]).toEqual(['44BCE', '79']);
		// Before the earliest year a pin may take (3000 BCE): today, with a note.
		expect(make().applyLink(new URLSearchParams('fromYear=5000BCE'))).toEqual([
			{ kind: 'invalid-year', side: 'from', text: '5000BCE' }
		]);
	});

	it('resolves pre-ISO codes as shown ("DER" → X-DER)', () => {
		const withRm = new CurrencyIndex([...index.all, { ...currency('X-DER'), iso: undefined }]);
		const s = new ConverterState(withRm, snapshot, 'en-US');
		expect(s.applyLink(new URLSearchParams('from=DER'))).toEqual([]);
		expect(s.from).toBe('X-DER');
	});

	it('only computes the other method when it matters', () => {
		const s = make();
		expect(s.methodMatters).toBe(false);
		expect(s.alternative).toBeUndefined();
	});
});

describe('a currency known by several codes', () => {
	const afa = { ...currency('AFA'), validFrom: 1927, validTo: 2002, familyOf: 'AFN' };
	const afn: Currency = {
		...currency('AFN'),
		validFrom: 2002,
		eras: [
			{ id: 'AFA', from: 1927 },
			{ id: 'AFN', from: 2003 }
		]
	};
	const withAfn = new CurrencyIndex([currency('USD'), afa, afn]);
	const state = () => new ConverterState(withAfn, snapshot, 'en-US');

	it('converts with the code of each side’s year', () => {
		const s = state();
		s.setCurrency('from', 'AFN');
		expect(s.era('from')).toBe('AFN');
		s.setYear('from', 1990);
		expect(s.era('from')).toBe('AFA');
		expect(s.from).toBe('AFN');
	});

	it('takes an earlier code as its currency, at that code’s last year', () => {
		const s = state();
		s.applyLink(new URLSearchParams('from=AFA&to=USD&amount=5'));
		expect(s.from).toBe('AFN');
		expect(s.fromYear).toBe(2002);
		expect(s.era('from')).toBe('AFA');
		// A pinned year in the link is kept.
		s.applyLink(new URLSearchParams('from=AFA&fromYear=1980&to=USD'));
		expect(s.fromYear).toBe(1980);
		// Choosing the earlier code picks its currency.
		s.setCurrency('to', 'AFA');
		expect(s.to).toBe('AFN');
		expect(s.toSearchParams().get('to')).toBe('AFN');
	});
});

describe('links naming an earlier code, across the catalog', () => {
	const catalog = JSON.parse(
		readFileSync(new URL('../../../static/data/core/catalog.json', import.meta.url), 'utf8')
	) as Catalog;
	const real = new CurrencyIndex(catalog.currencies);
	const members = catalog.currencies.filter((c) => c.familyOf);

	it.each(members.map((c) => c.id))('%s converts with its own code and units', (id) => {
		const s = new ConverterState(real, snapshot, 'en-US');
		s.applyLink(new URLSearchParams(`from=${id}&to=USD`));
		expect(s.from).toBe(real.get(id)!.familyOf);
		expect(s.era('from')).toBe(id);
	});

	it('moves a year outside the code’s own into them, and says so', () => {
		const s = new ConverterState(real, snapshot, 'en-US');
		const problems = s.applyLink(new URLSearchParams('from=TRL&fromYear=2010&to=USD'));
		expect(s.fromYear).toBe(2004);
		expect(s.era('from')).toBe('TRL');
		expect(problems).toEqual([
			{ kind: 'code-year', side: 'from', code: 'TRL', asked: 2010, years: '1922–2004', used: 2004 }
		]);
	});
});

describe('old sub-units in the fields', () => {
	const catalog = JSON.parse(readFileSync('static/data/core/catalog.json', 'utf8')) as Catalog;
	const full = new CurrencyIndex(catalog.currencies);
	const open = (link: string, locale = 'en-GB') => {
		const s = new ConverterState(full, snapshot, locale);
		expect(s.applyLink(new URLSearchParams(link))).toEqual([]);
		return s;
	};

	it('are read in years that had them, whatever the style', () => {
		const s = open('from=GBP&fromYear=1950&to=USD');
		for (const style of ['currency', 'standard'] as const) {
			s.amountStyle = style;
			s.input('from', '£2 7s 6d');
			expect(s.parsed).toBeCloseTo(2.375, 12);
			s.input('from', '2.375');
			expect(s.parsed).toBe(2.375);
		}
		s.setYear('from', 1980);
		s.input('from', '7/6');
		expect(s.parsed).toBeNaN();
	});

	it('come back from a link as they were typed', () => {
		const s = open('from=GBP&fromYear=1950&to=USD');
		for (const text of ['2 7s 6d', '7s 6d', '1,234 17s 4½d', '6½d', '1d', '3', '¼d']) {
			s.input('from', text);
			expect(open(s.toSearchParams().toString()).text, text).toBe(text);
		}
		// An amount that isn't a whole number of farthings stays a decimal.
		expect(open('from=GBP&fromYear=1950&to=USD&amount=2.3333').text).toBe('2.3333');
		expect(open('from=GBP&fromYear=1980&to=USD&amount=2.375').text).toBe('2.375');
	});

	it('are rewritten in decimals when the currency or year no longer has them', () => {
		const s = open('from=GBP&fromYear=1950&to=USD');
		s.input('from', '7/6');
		s.setYear('from', 1980);
		expect(s.text).toBe('0.375');
		const t = open('from=GBP&fromYear=1950&to=USD');
		t.input('from', '7/6');
		t.setCurrency('from', 'USD');
		expect(t.text).toBe('0.375');
	});

	it('are rewritten in decimals when a swap puts them in other money', () => {
		const s = open('from=GBP&fromYear=1950&to=USD');
		s.input('from', '7/6');
		s.swap();
		expect([s.edited, s.text]).toEqual(['from', '0.375']);
	});
});
