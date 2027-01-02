import { expect, it } from 'vitest';
import type { ConverterState } from '#lib/stores/converter.svelte.js';
import { forcedNotes } from './era-notes.js';

const between = (from: string, to: string) =>
	forcedNotes({
		era: (side: string) => (side === 'from' ? from : to)
	} as unknown as ConverterState);

it('says beside a result that the Łódź ghetto’s money was forced on people (R-191)', () => {
	for (const [from, to] of [
		['X-PLE', 'USD'],
		['X-DER', 'X-PLE'],
		['X-PLE', 'X-PLE']
	] as const) {
		const notes = between(from, to);
		expect(notes).toHaveLength(1);
		expect(notes[0]!.text).toContain('were forced to use this money');
		expect(notes[0]!.url).toContain('archive.org');
	}
	expect(between('USD', 'EUR')).toEqual([]);
});
