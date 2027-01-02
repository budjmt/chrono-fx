/**
 * A passage already quoted for a currency (histories.ts), cited again for a shorter part of it: the
 * lineage links and the reasons for a beginning or an end mostly rest on the same sources. The part
 * is looked for when the module loads, so a passage that changes there breaks the build here.
 */
import type { CurrencyId } from '../../../src/lib/domain/types.js';
import type { Citation } from '../cite.js';
import { HISTORY_PASSAGES } from './histories.js';

export function held(id: CurrencyId, part: string): Citation {
	const found = HISTORY_PASSAGES.find(
		(p) => p.id === id && [p.cite.quote ?? ''].flat().some((q) => q.includes(part))
	);
	if (!found) throw new Error(`${id}: no passage quoted for it has “${part}”`);
	// Its surrounding text belongs to the whole passage, not to the part.
	return { ...found.cite, context: undefined, quote: part };
}
