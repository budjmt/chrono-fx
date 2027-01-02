import { expect, it } from 'vitest';
import { inSentence, shortRegion } from './place.js';

it('gives places the article they take in a sentence', () => {
	expect(
		['United States', 'Netherlands', 'Solomon Islands', 'India', 'Dominica'].map(inSentence)
	).toEqual(['the United States', 'the Netherlands', 'the Solomon Islands', 'India', 'Dominica']);
});

it('shortens a region’s direction for small labels', () => {
	expect(
		[
			'Northern America',
			'Western Asia',
			'Southeast Asia',
			'Central America',
			'Southern Africa',
			'International'
		].map(shortRegion)
	).toEqual(['N America', 'W Asia', 'SE Asia', 'C America', 'S Africa', 'Intl']);
});
