import { describe, expect, it } from 'vitest';
import type { Reference } from '#lib/domain/types.js';
import { inText, reference, refFor, uniqueWorks, workKey } from './citation.js';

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

describe('APA 7 articles and chapters', () => {
	it('formats a journal article: title plain, journal and volume italic, pages', () => {
		const r: Reference = {
			type: 'article',
			author: 'Harper, K.',
			date: '2016',
			title: 'People, plagues, and prices in the Roman world',
			container: 'Journal of Economic History',
			volume: '76(3)',
			pages: '803–839',
			url: 'https://doi.org/10.1017/S0022050716000826'
		};
		expect(text(r)).toBe(
			'Harper, K. (2016). People, plagues, and prices in the Roman world. Journal of Economic History, 76(3), 803–839. https://doi.org/10.1017/S0022050716000826'
		);
		expect(
			reference(r)
				.filter((x) => x.italic)
				.map((x) => x.text)
		).toEqual(['Journal of Economic History', '76']);
		expect(inText(r)).toBe('Harper, 2016');
	});

	it('formats a chapter in an edited book, and names two authors in text', () => {
		const r: Reference = {
			type: 'chapter',
			author: 'Butcher, K., & Ponting, M.',
			date: '2011',
			title: 'The denarius in the first century',
			editor: 'N. Holmes',
			container: 'Proceedings of the XIVth International Numismatic Congress',
			detail: 'Vol. 1',
			pages: '557–568',
			publisher: 'International Numismatic Council'
		};
		expect(text(r)).toBe(
			'Butcher, K., & Ponting, M. (2011). The denarius in the first century. In N. Holmes (Ed.), Proceedings of the XIVth International Numismatic Congress (Vol. 1, pp. 557–568). International Numismatic Council. '
		);
		expect(inText(r)).toBe('Butcher & Ponting, 2011');
		expect(inText({ ...r, author: 'Wood, J. R., Ponting, M., & Butcher, K.' })).toBe(
			'Wood et al., 2011'
		);
		expect(inText({ ...r, author: 'International Monetary Fund' })).toBe(
			'International Monetary Fund, 2011'
		);
	});
});

describe('unique works', () => {
	const wiki = (title: string, url: string) => ({ type: 'encyclopedia' as const, title, url });

	it('takes sections of one article, and repeats, as one', () => {
		const refs = [
			wiki('Zimbabwean dollar', 'https://en.wikipedia.org/wiki/Zimbabwean_dollar'),
			wiki('Zimbabwean dollar', 'https://en.wikipedia.org/wiki/Zimbabwean_dollar#Exchange_rates'),
			wiki('Peruvian sol', 'https://en.wikipedia.org/wiki/Peruvian_sol')
		];
		expect(uniqueWorks(refs)).toEqual([refs[0], refs[2]]);
	});

	it('tells data sets apart that share a site’s front page', () => {
		const set = (title: string) => ({
			type: 'dataset' as const,
			author: 'International Monetary Fund',
			title,
			url: 'https://data.imf.org/'
		});
		expect(workKey(set('Exchange rates'))).not.toBe(workKey(set('World Economic Outlook')));
	});
});
