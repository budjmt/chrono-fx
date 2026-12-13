/**
 * Notes on a currency's data that no single rate carries, such as why its first years have no
 * rate, shown in its details (Details.notes).
 */
import type { CurrencyId, CurrencyNote } from '../../../src/lib/domain/types.js';
import { book, type Citation } from '../cite.js';

interface Note {
	id: CurrencyId;
	text: string;
	cites: Citation[];
}

export const NOTES: Note[] = [
	{
		// R-039 (2026-12-13): the user chose to keep the tael's start in 1843, with this note.
		id: 'X-CNT',
		text: 'Shanghai’s foreign banks and merchants kept their accounts and quoted exchange in Carolus (Spanish) dollars until February 1857. In March 1857 the banks moved the accounts to Shanghai taels, unit for unit, so there is no rate for the tael before 1857: amounts of 1843–56 were Spanish dollars.',
		cites: [
			book(
				'morse-1910-1',
				471,
				'on a given day the banks transferred the accounts kept with them, unit for unit, from a currency of which the unit contained'
			)
		]
	}
];

export const NOTE_CITES = NOTES.map((n) =>
	n.cites.map((cite) => ({ label: `NOTES.${n.id}`, cite }))
).flat();

/** For the details file. */
export function notesByCurrency(): Record<CurrencyId, CurrencyNote[]> {
	const out: Record<CurrencyId, CurrencyNote[]> = {};
	for (const n of NOTES)
		(out[n.id] ??= []).push({
			text: n.text,
			sources: n.cites.map((c) => ({ citation: c.citation, url: c.url }))
		});
	return out;
}
