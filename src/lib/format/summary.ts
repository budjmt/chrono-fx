/**
 * Plain-language notes around a conversion result: substitutions (F6), the method comparison
 * (F9), and what a shared link asked for that couldn't be used (U4).
 */
import { formatPeriod, formatYear, type Period, type When } from '#lib/domain/period.js';
import type {
	ConversionResult,
	Currency,
	CurrencyId,
	Month,
	Step,
	Year
} from '#lib/domain/types.js';

type Side = 'from' | 'to';

export interface SubstitutionContext {
	from: Currency;
	to: Currency;
	/** Undefined: today. */
	fromWhen?: Period;
	toWhen?: Period;
	inUse: (id: CurrencyId, when: When) => boolean;
	name: (id: CurrencyId) => string;
}

/** F6: say when a side was taken as a predecessor or successor at a fixed ratio. */
export function substitutionNotes(r: ConversionResult, ctx: SubstitutionContext): string[] {
	if (!r.ok) return [];
	const notes: string[] = [];
	const first = r.steps[0];
	const last = r.steps.at(-1);
	/** Where a run of unit changes ends: at the currency in use then (the peso ley, via the austral). */
	const usedAt = (steps: Step[], end: 'from' | 'to', when: When): CurrencyId => {
		let id: CurrencyId = '';
		for (const s of steps) {
			if (s.operation !== 'redenominate') break;
			id = s[end];
			if (ctx.inUse(id, when)) break;
		}
		return id;
	};
	const at = (p?: Period) => (p ? `in ${formatPeriod(p)}` : 'today');
	if (
		first?.operation === 'redenominate' &&
		first.from === ctx.from.id &&
		!ctx.inUse(ctx.from.id, ctx.fromWhen ?? 'now')
	) {
		notes.push(
			`${ctx.from.name} wasn’t in use ${at(ctx.fromWhen)}, so the amount is taken as ${ctx.name(usedAt(r.steps, 'to', ctx.fromWhen ?? 'now'))} at the fixed ratio.`
		);
	}
	if (
		last?.operation === 'redenominate' &&
		last.to === ctx.to.id &&
		!ctx.inUse(ctx.to.id, ctx.toWhen ?? 'now')
	) {
		notes.push(
			`${ctx.to.name} wasn’t in use ${at(ctx.toWhen)}; the result is converted from ${ctx.name(usedAt(r.steps.toReversed(), 'from', ctx.toWhen ?? 'now'))} at the fixed ratio.`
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
	/** A month that has no monthly data: its year stands. */
	| { kind: 'no-month'; side: Side; year: Year; month: Month }
	/** A day without a quotation: its month stands. */
	| { kind: 'no-day'; side: Side; year: Year; month: Month; day: number }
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
		case 'no-month':
			return `There is no monthly data for ${formatPeriod(p)} here, so that side shows ${formatYear(p.year)} as a whole.`;
		case 'no-day':
			return `There is no exchange rate for ${formatPeriod(p)} here, so that side shows ${formatPeriod({ year: p.year, month: p.month })} as a whole.`;
		case 'code-year':
			return `This link’s ${sideName(p.side)} currency ${p.code} was in use in ${p.years}, not ${formatYear(p.asked)}, so that side shows ${formatYear(p.used)}.`;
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
