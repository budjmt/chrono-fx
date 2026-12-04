import { describe, expect, it } from 'vitest';
import { splitTerms, TERMS } from './glossary.js';

const found = (text: string) =>
	splitTerms(text).flatMap((p) => (p.term ? [[p.text, p.term.id]] : []));

describe('glossary', () => {
	it('is in alphabetical order, with an id each', () => {
		const names = TERMS.map((t) => t.term);
		expect(names).toEqual(names.toSorted((a, b) => a.localeCompare(b, 'en')));
		expect(new Set(TERMS.map((t) => t.id)).size).toBe(TERMS.length);
	});

	it('finds terms in running text, each once, and keeps the text', () => {
		const text =
			'The official rate was nominal; the black market’s differed. Chained to another price index. The official rate again.';
		expect(found(text)).toEqual([
			['official rate', 'official-rate'],
			['black market', 'parallel-market'],
			['Chained', 'chained'],
			['price index', 'price-index']
		]);
		expect(
			splitTerms(text)
				.map((p) => p.text)
				.join('')
		).toBe(text);
	});

	it('leaves parts of other words alone', () => {
		expect(found('Unpegged, and unchained.')).toEqual([]);
	});
});
