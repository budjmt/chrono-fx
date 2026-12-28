/** What a side's year slider marks besides reliability: changeovers, rates reset, high inflation. */
import { displayCode, type CurrencyIndex } from '#lib/data/catalog.js';
import { repegs } from '#lib/domain/pegs.js';
import { formatPeriod, parsePeriod, SLIDER_FIRST_YEAR } from '#lib/domain/period.js';
import type { CurrencyId, Year } from '#lib/domain/types.js';
import { isIsoCode } from '#lib/format/currency.js';
import { formatPercentChange } from '#lib/format/number.js';
import type { ConverterState, Side } from '#lib/stores/converter.svelte.js';
import type { SliderMark, SliderSpan } from './YearPin.svelte';

/**
 * The slider's marks for a side's currency: its changeovers (cited lineage: its own code
 * changes, what it became, and its main predecessor) and the years its fixed rate was reset
 * (read from its exchange-rate series, for each of its codes over that code's years).
 */
export function marksFor(side: Side, conv: ConverterState, index: CurrencyIndex): SliderMark[] {
	const h = conv.history;
	const entry = index.get(conv[side]);
	if (!h || !entry || entry.asset) return [];
	const codes = entry.eras ? entry.eras.map((e) => e.id) : [entry.id];
	const own = new Set(codes);
	const name = (id: CurrencyId) => {
		const c = index.get(id);
		return c && isIsoCode(c) ? displayCode(id) : (c?.name ?? id);
	};
	const num = (n: number) => n.toLocaleString(conv.locale, { maximumSignificantDigits: 6 });
	const short = (n: number) => n.toLocaleString(conv.locale, { maximumSignificantDigits: 4 });
	const marks: SliderMark[] = [];
	const preds = h.lineage.filter((l) => own.has(l.to) && !own.has(l.from) && !l.alongside);
	for (const l of h.lineage) {
		if (l.alongside) continue; // neither replaced the other
		const internal = own.has(l.from) && own.has(l.to);
		const out = own.has(l.from) && !own.has(l.to);
		// Its main predecessor only (the euro's ECU, not every national currency).
		const into = preds.includes(l) && (l.primary || preds.length === 1);
		if (!internal && !out && !into) continue;
		marks.push({
			year: Number(l.date.slice(0, 4)),
			kind: 'changeover',
			text: `${num(l.ratio)} ${name(l.from)} became 1 ${name(l.to)}`
		});
	}
	codes.forEach((id, i) => {
		const first = entry.eras?.[i]?.from ?? SLIDER_FIRST_YEAR;
		const next = entry.eras?.[i + 1]?.from;
		const last = next === undefined ? conv.currentYear : next - 1;
		for (const p of repegs(h, id, Math.max(first, SLIDER_FIRST_YEAR), last))
			marks.push({
				year: p.year,
				kind: 'repeg',
				// Quoted per unit of the stronger currency: "1 GBP = 4.031 USD → 2.801 USD".
				text:
					p.before >= 1
						? `1 ${name(p.anchor)} = ${short(p.before)} ${name(id)} → ${short(p.after)} ${name(id)}`
						: `1 ${name(id)} = ${short(1 / p.before)} ${name(p.anchor)} → ${short(1 / p.after)} ${name(p.anchor)}`
			});
	});
	// Changes of the symbol in daily use (cited: SYMBOLS_BEFORE, SIGNS_SINCE).
	for (const id of codes) {
		const c = index.get(id);
		if (!c) continue;
		const shown = (sym: string | undefined) => sym ?? 'none';
		const before = c.symbolsBefore ?? [];
		before.forEach((e, i) => {
			const next = before[i + 1]?.symbol ?? c.symbol;
			marks.push({
				year: e.until + 1,
				kind: 'symbol',
				text: `${name(id)} written ${shown(next)}, not ${shown(e.symbol)}`
			});
		});
		if (c.sign?.since !== undefined)
			marks.push({
				year: c.sign.since,
				kind: 'symbol',
				text: `${name(id)} written ${c.sign.char}, not ${shown(c.symbol)}`
			});
	}
	return marks.sort((a, b) => a.year - b.year);
}

/**
 * Its periods of high inflation, told: "Prices rose fastest in July 1989: by 197% in a month."
 * Years with months to choose from are apart from those without; those with days come again.
 */
export function spansFor(side: Side, conv: ConverterState): SliderSpan[] {
	const economyNameOf = (id: string) => conv.history?.economies[id]?.name ?? id;
	const past = conv.past;
	if (!past) return [];
	return past.episodesOf(side).flatMap((e) => {
		const text = e.ratesOnly
			? `exchange rates by the month in ${economyNameOf(e.economy)}`
			: e.peak
				? `high inflation in ${economyNameOf(e.economy)}, fastest in ${formatPeriod(parsePeriod(e.peak.month)!)} (${formatPercentChange(e.peak.rate, conv.locale)} in the month)`
				: `high inflation in ${economyNameOf(e.economy)}`;
		const [a, b] = e.months?.map((m) => parsePeriod(m)!.year) ?? [e.to + 1, e.to];
		const [d0, d1] = e.days?.map((m) => parsePeriod(m)!.year) ?? [e.to + 1, e.to];
		// Only the years this side's money was the episode's: the Kyrgyz som's slider shows the
		// rouble's episode up to 1993, not its months after the som took over.
		const own = (y: Year) => past.episodeIn(side, y) === e;
		const runs = (detail: SliderSpan['detail'], from: Year, to: Year, text: string) => {
			const out: SliderSpan[] = [];
			for (let y = from; y <= to; y++) {
				if (!own(y)) continue;
				const last = out.at(-1);
				if (last && last.to === y - 1) last.to = y;
				else out.push({ from: y, to: y, detail, text });
			}
			return out;
		};
		return [
			...runs('year', e.from, Math.min(a! - 1, e.to), text),
			...runs('month', a!, b!, text),
			...runs('year', Math.max(b! + 1, e.from), e.to, text),
			...(e.days
				? runs(
						'day',
						d0!,
						d1!,
						`exchange rates by the day, ${e.days.map((m) => formatPeriod(parsePeriod(m)!)).join(' to ')}`
					)
				: [])
		];
	});
}
