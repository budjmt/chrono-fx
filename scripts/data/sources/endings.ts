/**
 * Why a currency that ended has no successor: it was not exchanged for, or turned into, any other
 * money. Cited, and shown in its details where a successor would be (Details.endings). The doc
 * grade counts one as "what it became" (scripts/data/doc-score.ts).
 */
import type { CurrencyId, CurrencyNote } from '../../../src/lib/domain/types.js';
import { book, doc, type Citation } from '../cite.js';

interface Ending {
	id: CurrencyId;
	text: string;
	cites: Citation[];
}

export const ENDINGS: Ending[] = [
	{
		// R-079 (2026-12-16): the user asked for a cited reason where a currency has no successor.
		id: 'X-XCD',
		text: 'Nothing replaced it. Its notes became worthless when the Confederate armies surrendered in April 1865, and the Fourteenth Amendment (1868) made the Confederacy’s debts, its notes among them, void: neither the United States nor any state would pay them.',
		cites: [
			book(
				'burdekin-weidenmier-2002',
				10,
				'continued until Confederate currency was rendered essentially worthless with the surrenders of General Lee and General Johnston in April 1865'
			),
			doc('nara-amendments-11-27', [
				'Ratified July 9, 1868.',
				'But neither the United States nor any State shall assume or pay any debt or obligation incurred in aid of insurrection or rebellion against the United States'
			])
		]
	}
];

export const ENDING_CITES = ENDINGS.map((e) =>
	e.cites.map((cite) => ({ label: `ENDINGS.${e.id}`, cite }))
).flat();

/** For the details file. */
export function endingsByCurrency(): Record<CurrencyId, CurrencyNote> {
	return Object.fromEntries(
		ENDINGS.map((e) => [
			e.id,
			{ text: e.text, sources: e.cites.map((c) => ({ citation: c.citation, url: c.url })) }
		])
	);
}
