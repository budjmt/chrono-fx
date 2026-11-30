import { describe, expect, it } from 'vitest';
import { inText, reference, refFor } from './citation.js';

const text = (r: Parameters<typeof reference>[0]) =>
	reference(r)
		.map((x) => x.text)
		.join('');

describe('APA 7 references', () => {
	it('formats a data set with version, retrieval date and linked title', () => {
		const r = {
			type: 'dataset' as const,
			author: 'World Bank',
			date: '2026',
			title: 'Official exchange rate',
			detail: 'PA.NUS.FCRF',
			url: 'https://data.worldbank.org/indicator/PA.NUS.FCRF',
			retrieved: '2026-11-29'
		};
		expect(text(r)).toBe(
			'World Bank. (2026). Official exchange rate (PA.NUS.FCRF) [Data set]. Retrieved November 29, 2026, from https://data.worldbank.org/indicator/PA.NUS.FCRF'
		);
		const title = reference(r).find((x) => x.text === 'Official exchange rate');
		expect(title).toMatchObject({ italic: true, url: r.url });
		expect(inText(r)).toBe('World Bank, 2026');
	});

	it('puts an unsigned encyclopedia entry title first, linked', () => {
		const r = {
			type: 'encyclopedia' as const,
			title: 'Ghanaian cedi',
			container: 'Wikipedia',
			url: 'https://en.wikipedia.org/wiki/Ghanaian_cedi'
		};
		expect(text(r)).toBe(
			'Ghanaian cedi. (n.d.). In Wikipedia. https://en.wikipedia.org/wiki/Ghanaian_cedi'
		);
		expect(reference(r)[0]).toMatchObject({ url: r.url });
		expect(inText(r)).toBe('“Ghanaian cedi,” n.d.');
	});

	it('links legislation text and gives the URL', () => {
		const runs = reference({
			type: 'legislation',
			title: 'Council Regulation (EC) No 1103/97',
			date: '1997-06-17',
			legal: 'Council Regulation (EC) No 1103/97, 1997 O.J. (L 162) 1',
			url: 'https://eur-lex.europa.eu/eli/reg/1997/1103/oj'
		});
		expect(runs[0]).toMatchObject({ url: 'https://eur-lex.europa.eu/eli/reg/1997/1103/oj' });
	});

	it('synthesises a linked reference for a source without one', () => {
		const r = refFor({ name: 'Some page', url: 'https://example.org/' });
		expect(r && reference(r)[0]).toMatchObject({ text: 'Some page', url: 'https://example.org/' });
		expect(refFor({ name: 'Derived', url: '' })).toBeUndefined();
	});
});
