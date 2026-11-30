import { existsSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { WIKI_CACHE } from './cite.js';
import { allCitations } from './citations.js';
import { checkCitations, quotes } from './cite.js';

describe('curated data citations', () => {
	it('every entry cites a source with a quote', () => {
		for (const { label, cite } of allCitations()) {
			expect(cite.url, label).toMatch(/^https:\/\//);
			for (const q of quotes(cite)) expect(q.trim(), label).not.toBe('');
		}
	});

	// The source texts are cached locally by `pnpm data:citations` (not committed), so CI skips this.
	it.skipIf(!existsSync(WIKI_CACHE))('every quote appears in its cited source', () => {
		expect(checkCitations(allCitations())).toEqual([]);
	});
});
