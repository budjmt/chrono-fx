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
	});
});
