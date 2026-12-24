/** The words of household purchasing power (R-063), loaded once that is chosen. */
import { formatYear } from '#lib/domain/period.js';
import type { ConverterState, Side } from '#lib/stores/converter.svelte.js';
import type { FailureContext, HouseholdFailure } from './failure.js';
import { inSentence } from './place.js';

/** Why two places can't be compared by household purchasing power (R-063). */
export function describeHousehold(f: HouseholdFailure, ctx: FailureContext): string {
	const money = ctx.currencyName(f.currency);
	const side = f.side === 'from' ? 'source' : 'target';
	const year = f.year === undefined ? 'that year' : formatYear(f.year);
	const place = f.place === undefined ? '' : inSentence(f.place);
	switch (f.why) {
		case 'place':
			return `Choose where the ${side} money is spent: more than one place used ${money} in ${year}, and prices differ between them.`;
		case 'unknown-place':
			return `The place “${f.place}” isn’t one with household purchasing power here. Choose another for the ${side} money.`;
		case 'no-place':
			return `There is no household purchasing power for any place that used ${money} in ${year}.`;
		case 'month':
			return `Household purchasing power is for whole years. Choose the whole of ${year}.`;
		case 'money':
			return `Prices in ${place} in ${year} weren’t in ${money}${f.used ? ` but in ${ctx.currencyName(f.used)}` : ''}. Choose another place, year or currency.`;
		case 'factor':
			return `There is no household purchasing power for ${place} in ${year}: ${f.detail}.`;
		case 'path':
			return f.detail === 'prices'
				? `There is no consumer price index of its own for ${place}, so its ${year} can’t be compared with another year. Put both sides in the same year.`
				: `The money of ${place} in ${year} can’t be followed to the other side’s year.`;
	}
}

/**
 * "in India at 2021 prices": each side's place and year are said, as "now" is the latest year with
 * figures.
 */
export function whenIn(conv: ConverterState, side: Side): string {
	const code = conv.place(side);
	const name = (code && conv.household?.data.places[code]?.name) || code || '';
	const year = conv.householdYear(side);
	return `in ${inSentence(name)}${year === undefined ? '' : ` at ${formatYear(year)} prices`}`;
}
