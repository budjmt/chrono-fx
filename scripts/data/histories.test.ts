import { describe, expect, it } from 'vitest';
import { book, wiki } from './cite.js';
import { merged } from './sources/histories.js';

describe('merged', () => {
	it('gives one reference per work, with a book’s pages together', () => {
		const out = merged([
			book('blet-lemarquand-2010', 177, 'a'),
			book('blet-lemarquand-2010', 179, 'b'),
			book('blet-lemarquand-2010', 177, 'c'),
			wiki('Tremissis', 'd')
		]);
		expect(out).toHaveLength(2);
		expect(out[0]!.citation).toMatch(/Revue numismatique, 166, 175–198, pp\. 177, 179$/);
		expect(out[1]!.citation).toBe('Wikipedia, “Tremissis”');
	});
});
