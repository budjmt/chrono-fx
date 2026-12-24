import type { DenominationGroup } from '#lib/domain/types.js';

const HEADINGS: Partial<Record<DenominationGroup['use'], string>> = {
	rare: 'Rarely used',
	past: 'Withdrawn',
	commemorative: 'Commemorative'
};

/**
 * What stands before a list of coins or notes: nothing for those in common use. Those of a currency
 * that has `ended` always say they are past, with their years where known: "Used 1959–1970: 5/–".
 */
export function denominationHeading(g: DenominationGroup, ended = false): string | undefined {
	const heading = g.note ?? HEADINGS[g.use];
	if (!ended) return heading;
	if (!heading) return g.years ? `Used ${g.years}` : 'Formerly used';
	if (g.years) return `${heading}, ${g.years}`;
	return g.use === 'rare' && !g.note ? 'Formerly used, but rarely' : heading;
}
