/**
 * Why a value has its reliability rating, in words: the inputs that set a step's tier (the
 * weakest ones), for the flyouts on reliability badges and on the slider legend.
 */
import { displayCode } from '#lib/data/catalog.js';
import { sourceNotes } from '#lib/data/source-notes.svelte.js';
import { latestNote } from './summary.js';
import { formatPeriod, formatYear, formatYears, parsePeriod } from '#lib/domain/period.js';
import type { ConversionResult, Step, StepBasis, Tier, Year } from '#lib/domain/types.js';

export interface WhyContext {
	sourceName: (id: string) => string;
	economyName: (id: string) => string;
}

export interface Reason {
	/** What the input is and where it comes from: "DEM exchange rate, 1948: Clio Infra". */
	text: string;
	/** Why that source's values get this rating there, when the source says. */
	detail?: string;
}

const span = (from?: Year, to?: Year) =>
	from === undefined ? '' : to === undefined ? formatYear(from) : formatYears(from, to);

/** Short source name: "BIS, Long series on consumer prices (WS_LONG_CPI)" → before " (". */
const short = (name: string) => name.split(' (')[0]!;

function basisReason(b: StepBasis, ctx: WhyContext, years: boolean): Reason {
	const what =
		b.series === 'fx'
			? `${displayCode(b.key)} exchange rate`
			: `${ctx.economyName(b.key)} consumer prices`;
	const when = years ? (b.month ? formatPeriod(parsePeriod(b.month)!) : span(b.from, b.to)) : '';
	const c = sourceNotes.of(b.source);
	// A source's note on where its rating differs explains a rating other than its usual one.
	const detail = [b.note, c && c.tier !== b.tier ? clauseFor(c.tierNote, b.tier) : undefined]
		.filter(Boolean)
		.join(' ');
	return {
		text: `${what}${when ? `, ${when}` : ''}: ${short(ctx.sourceName(b.source))}`,
		...(detail ? { detail } : {})
	};
}

/**
 * The clause of a source's note about `tier`: from "B before 1960 (back data). C for official
 * rates under exchange controls; D in years when prices more than doubled.", for B, "B before
 * 1960 (back data).".
 */
export function clauseFor(note: string | undefined, tier: Tier): string | undefined {
	if (!note) return undefined;
	const clauses = note.split(/(?<=\.)\s+|;\s+/);
	const hit = clauses.filter((c) => new RegExp(`^${tier}\\b`).test(c));
	if (!hit.length) return note;
	return hit.map((c) => (/[.]$/.test(c) ? c : `${c}.`)).join(' ');
}

/** The inputs of `step` rated `tier` (by default the step's own), as reasons. */
export function stepReasons(
	step: Step,
	ctx: WhyContext,
	opts: { years?: boolean; tier?: Tier } = {}
): Reason[] {
	const years = opts.years ?? true;
	const tier = opts.tier ?? step.tier;
	const out: Reason[] = [];
	if (step.operation === 'fx' || step.operation === 'inflate') {
		for (const b of step.basis ?? []) if (b.tier === tier) out.push(basisReason(b, ctx, years));
	}
	if (step.operation === 'inflate') {
		if (step.proxy && tier === 'C')
			out.push({
				text: `${ctx.economyName(step.economy)} consumer prices stand in for the whole currency union.`
			});
		if (step.reference && tier === 'C')
			out.push({
				text: `${ctx.economyName(step.economy)} consumer prices stand in for both currencies’ own.`
			});
		if (step.stale && tier === 'D')
			out.push({
				text: `No consumer prices for ${ctx.economyName(step.economy)} in the last ${step.stale} years.`,
				detail: 'Price changes since then are left out.'
			});
		if (step.interpolated.length && tier === 'D')
			out.push({
				text: `Price index interpolated for ${step.interpolated.join(', ')}, across a gap in the data.`
			});
	}
	if (step.operation === 'hold' && step.handover && tier === step.tier)
		out.push({
			text: `${step.good === 'X-XBL' ? 'Barley' : 'Wheat'} stands in for all prices, and England’s for other countries’.`
		});
	if (step.operation === 'reprice' && tier === step.tier)
		out.push({
			text: `Average price of ${step.product}, ${span(step.fromYear, step.toYear)}: ${step.sources.map((id) => short(ctx.sourceName(id))).join(', ')}`,
			detail: step.basis
		});
	if (step.operation === 'household') {
		for (const b of step.basis)
			if (b.tier === tier)
				out.push({
					text: `Household purchasing power, ${b.place}${years ? `, ${formatYear(step.year)}` : ''}: ${step.sources.map((id) => short(ctx.sourceName(id))).join(', ')}`,
					detail: `${b.text[0]!.toUpperCase()}${b.text.slice(1)}.`
				});
		if (step.acrossYears && tier === 'C')
			out.push({
				text: 'The two sides are in different years: consumer prices carry the amount between them.'
			});
	}
	if (step.operation === 'redenominate' && step.link.tier === tier)
		out.push({
			text: `${displayCode(step.link.from)} → ${displayCode(step.link.to)} changeover: ${step.link.citation}`,
			...(step.link.note ? { detail: step.link.note } : {})
		});
	// Nothing more specific: the inputs of a step always explain its tier, but say so plainly.
	if (!out.length && step.operation !== 'identity' && tier === step.tier)
		out.push({ text: 'The rating of the data this step uses.' });
	return dedupe(out);
}

/** The weakest steps of a result, numbered as the explanation numbers them. */
export function resultReasons(
	r: ConversionResult,
	ctx: WhyContext,
	opts: { years?: boolean } = {}
): { step: number; reasons: Reason[] }[] {
	if (!r.ok) return [];
	return r.steps
		.map((s, i) => ({ step: i + 1, s }))
		.filter(({ s }) => s.tier === r.tier && s.operation !== 'identity')
		.map(({ step, s }) => ({ step, reasons: stepReasons(s, ctx, opts) }));
}

/**
 * Why a result has its rating, briefly: its weakest steps' reasons, with a run of changeovers
 * (Brazil's six) as one line.
 */
export function resultSummary(
	r: ConversionResult,
	ctx: WhyContext,
	opts: { years?: boolean } = {}
): Reason[] {
	if (!r.ok) return [];
	const weakest = r.steps.filter((s) => s.tier === r.tier && s.operation !== 'identity');
	const changes = weakest.filter((s) => s.operation === 'redenominate');
	if (changes.length < 2) return dedupe(weakest.flatMap((s) => stepReasons(s, ctx, opts)));
	const sources = [...new Set(changes.map((s) => short(ctx.sourceName(s.link.source))))];
	// In the order the conversion takes them.
	const codes = [...new Set(changes.flatMap((s) => [s.from, s.to]))].map(displayCode);
	const grouped: Reason = {
		text: `${changes.length} changeover ratios (${codes.join(' → ')}): ${sources.join(', ')}`
	};
	const others = weakest.filter((s) => s.operation !== 'redenominate');
	return dedupe([grouped, ...others.flatMap((s) => stepReasons(s, ctx, opts))]);
}

/** One line per distinct reason for a result's rating, without years (for grouping by range). */
export function ratingKey(r: ConversionResult, ctx: WhyContext): Reason[] {
	const reasons = resultSummary(r, ctx, { years: false });
	const latest = latestNote(r);
	return latest ? [...reasons, { text: latest }] : reasons;
}

function dedupe(rs: Reason[]): Reason[] {
	const seen = new Set<string>();
	return rs.filter((r) => !seen.has(r.text) && seen.add(r.text));
}

export interface TierRange {
	from: Year;
	to: Year;
	reasons: Reason[];
}

/**
 * The year ranges a track shows at `tier`, each with why: consecutive years at that tier with
 * the same reasons form one range.
 */
export function rangesAt<T extends string | null>(
	tier: T,
	first: Year,
	tiers: readonly T[],
	reasons: readonly (Reason[] | undefined)[]
): TierRange[] {
	const out: TierRange[] = [];
	const key = (rs: Reason[] | undefined) => (rs ?? []).map((r) => r.text).join('\n');
	for (let i = 0; i < tiers.length; i++) {
		if (tiers[i] !== tier) continue;
		const y = first + i;
		const last = out.at(-1);
		if (last && last.to === y - 1 && key(last.reasons) === key(reasons[i])) last.to = y;
		else out.push({ from: y, to: y, reasons: reasons[i] ?? [] });
	}
	return out;
}
