import { describe, expect, it } from 'vitest';
import { quoteHash } from './quote-page.js';

describe('quoteHash', () => {
	it('carries the language, every paragraph, the citation and its link', () => {
		const hash = quoteHash(['a & b', '[…] 1両 = 1圓 #x'], 'ja', {
			citation: 'Wikipedia (Japanese), “Koban”',
			url: 'https://ja.wikipedia.org/wiki/小判'
		});
		expect(hash.startsWith('#')).toBe(true);
		const q = new URLSearchParams(hash.slice(1));
		expect(q.get('lang')).toBe('ja');
		expect(q.getAll('p')).toEqual(['a & b', '[…] 1両 = 1圓 #x']);
		expect(q.get('cite')).toBe('Wikipedia (Japanese), “Koban”');
		expect(q.get('url')).toBe('https://ja.wikipedia.org/wiki/小判');
		expect(q.has('context')).toBe(false);
	});

	it('carries the context apart from the citation', () => {
		const source = { citation: 'A work', url: 'https://example.org/' };
		const q = new URLSearchParams(quoteHash(['a'], 'ru', source, 'What it is about.').slice(1));
		expect(q.get('cite')).toBe('A work');
		expect(q.get('context')).toBe('What it is about.');
	});
});
