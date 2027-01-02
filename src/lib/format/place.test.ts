import { expect, it } from 'vitest';
import { inSentence, shortRegion } from './place.js';

it('gives places the article they take in a sentence', () => {
	expect(
		['United States', 'Netherlands', 'Solomon Islands', 'India', 'Dominica'].map(inSentence)
	).toEqual(['the United States', 'the Netherlands', 'the Solomon Islands', 'India', 'Dominica']);
});

it('shortens compass points for small labels, but not where that names a country', () => {
	expect(
		[
			'Northern America',
			'Western Asia',
			'Southeast Asia',
			'Central America',
			'Southern Africa'
		].map(shortRegion)
	).toEqual(['N America', 'W Asia', 'SE Asia', 'Central America', 'Southern Africa']);
});
