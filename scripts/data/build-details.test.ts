import { describe, expect, it } from 'vitest';
import { leadParagraphs } from './build-details.js';

describe('leadParagraphs', () => {
	it('rejoins lines broken mid-sentence and keeps whole paragraphs', () => {
		const text =
			'The mark (pronounced ) was the currency of\nGermany.\nIt had 100 pfennigs.\n== History ==\nMore.';
		expect(leadParagraphs(text)).toEqual([
			'The mark (pronounced ) was the currency of Germany.',
			'It had 100 pfennigs.',
			'More.'
		]);
		expect(leadParagraphs('A.\nB.', 1)).toEqual(['A.']);
	});
});
