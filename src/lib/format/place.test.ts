import { expect, it } from 'vitest';
import { inSentence } from './place.js';

it('gives places the article they take in a sentence', () => {
	expect(
		['United States', 'Netherlands', 'Solomon Islands', 'India', 'Dominica'].map(inSentence)
	).toEqual(['the United States', 'the Netherlands', 'the Solomon Islands', 'India', 'Dominica']);
});
