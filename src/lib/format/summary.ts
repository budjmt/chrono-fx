/**
 * Plain-language notes around a conversion result: substitutions (F6), the method comparison
 * (F9), and what a shared link asked for that couldn't be used (U4).
 */
import { inUseAt } from '#lib/domain/lineage.js';
import type { ConversionResult, Currency, CurrencyId, Year } from '#lib/domain/types.js';

type Side = 'from' | 'to';

export interface SubstitutionContext {
	from: Currency;
	to: Currency;
	fromYear?: Year;
	toYear?: Year;
	name: (id: CurrencyId) => string;
}

/** F6: say when a side was taken as a predecessor or successor at a fixed ratio. */
export function substitutionNotes(r: ConversionResult, ctx: SubstitutionContext): string[] {
	if (!r.ok) return [];
	const notes: string[] = [];
	const first = r.steps[0];
	const last = r.steps.at(-1);
	const at = (y?: Year) => (y === undefined ? 'today' : `in ${y}`);
	if (
		first?.operation === 'redenominate' &&
		first.from === ctx.from.id &&
		!inUseAt(ctx.from, ctx.fromYear ?? 'now')
	) {
		notes.push(
			`${ctx.from.name} wasn’t in use ${at(ctx.fromYear)}, so the amount is taken as ${ctx.name(first.to)} at the fixed ratio.`
		);
	}
	if (
		last?.operation === 'redenominate' &&
		last.to === ctx.to.id &&
		!inUseAt(ctx.to, ctx.toYear ?? 'now')
	) {
		notes.push(
			`${ctx.to.name} wasn’t in use ${at(ctx.toYear)}; the result is converted from ${ctx.name(last.from)} at the fixed ratio.`
		);
	}
	return notes;
}

/** Below this relative difference the two methods are treated as giving the same answer. */
const SAME = 0.0005;

/**
 * F9 side by side: the other method's amount and its change relative to this one, or
 * undefined when there's nothing meaningful to compare (same answer, a zero amount, failures).
 */
export function comparisonOf(
	result: ConversionResult,
	alternative: ConversionResult | undefined
): { amount: number; change: number } | undefined {
	if (!result.ok || !alternative?.ok || result.amount === 0) return undefined;
	const change = alternative.amount / result.amount - 1;
	if (!Number.isFinite(change) || Math.abs(change) < SAME) return undefined;
	return { amount: alternative.amount, change };
}

/** What a shared link asked for that couldn't be honoured. */
export type LinkProblem =
	| { kind: 'unknown-currency'; side: Side; code: string }
	| { kind: 'invalid-amount'; text: string }
	| { kind: 'invalid-year'; side: Side; text: string }
	/** An earlier code of a currency, with a year outside its own (TRL in 2010): moved within. */
	| { kind: 'code-year'; side: Side; code: string; asked: number; years: string; used: number };

const sideName = (s: Side) => (s === 'from' ? 'source' : 'target');

/** One sentence per problem, naming what is shown instead. */
export function describeLinkProblem(p: LinkProblem, shown: { from: string; to: string }): string {
	switch (p.kind) {
		case 'unknown-currency':
			return `This link’s ${sideName(p.side)} currency “${p.code}” isn’t in this converter, so ${shown[p.side]} is shown instead.`;
		case 'invalid-amount':
			return `This link’s amount “${p.text}” couldn’t be read, so the default amount is shown.`;
		case 'invalid-year':
			return `This link’s ${sideName(p.side)} year “${p.text}” is outside what this converter covers, so that side shows today.`;
		case 'code-year':
			return `This link’s ${sideName(p.side)} currency ${p.code} was in use in ${p.years}, not ${p.asked}, so that side shows ${p.used}.`;
	}
}

/**
 * "Live rate unavailable for GBP and JPY; using the 2026-11-30 rate." The list is joined in
 * English to match the rest of the (not yet translated) sentence.
 */
export function staleRatesNotice(codes: string[], date: string): string | undefined {
	if (!codes.length) return undefined;
	const list = new Intl.ListFormat('en', { type: 'conjunction' }).format(codes);
	return `Live rate unavailable for ${list}; using the ${date} rate.`;
}
