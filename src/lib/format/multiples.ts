/**
 * Named amounts of a currency (Currency.multiples): "5 guineas" typed for the pound, read at what
 * a guinea was worth in the year asked about, with that value's source and tier.
 */
import { TIER_INFO } from '../domain/reliability.js';
import type { Currency, MultipleValue, NamedMultiple, Tier, Year } from '../domain/types.js';
import { foldDigits, formatMoney, parseAmount } from './number.js';

/** What `m` was worth in `year` (undefined: now), or undefined when no value covers it. */
export function multipleValue(m: NamedMultiple, year: Year | undefined): MultipleValue | undefined {
	if (year === undefined) return m.values.findLast((v) => v.to === undefined);
	return m.values.find(
		(v) => (v.from === undefined || v.from <= year) && (v.to === undefined || year <= v.to)
	);
}

/** An amount typed as a count of a named multiple, and what it comes to. */
export interface MultipleReading {
	count: number;
	multiple: NamedMultiple;
	at: MultipleValue;
	/** In units of the currency: count × the multiple's value. */
	value: number;
}

/** Lower case, without accents or a trailing full stop, apostrophes made straight. */
const fold = (s: string) =>
	s
		.normalize('NFD')
		.replace(/\p{M}/gu, '')
		.toLowerCase()
		.replace(/[’ʼ]/gu, "'")
		.replace(/\.$/u, '')
		.trim();

const VULGAR: Record<string, number> = { '¼': 0.25, '½': 0.5, '¾': 0.75 };

/**
 * "5 guineas", "5 gns", "2½ guineas", "a guinea", "guinea", in `c` in `year`. Undefined when the
 * input names none of its multiples, or names one with no value that year (`unvalued` says which).
 */
export function readMultiple(
	input: string,
	c: Currency | undefined,
	year: Year | undefined,
	locale?: string
): MultipleReading | undefined {
	const named = nameAtEnd(input, c);
	if (!named) return undefined;
	const { multiple, head } = named;
	const at = multipleValue(multiple, year);
	if (!at) return undefined;
	const frac = /^(\d*)\s*([¼½¾])$/u.exec(head);
	const count =
		!head || /^(a|an|one)$/iu.test(head)
			? 1
			: frac
				? Number(frac[1] || 0) + VULGAR[frac[2]!]!
				: parseAmount(head, locale);
	if (!Number.isFinite(count) || count < 0) return undefined;
	return { count, multiple, at, value: count * at.value };
}

/** The multiple whose name `input` ends with (the longest that fits), and the text before it. */
function nameAtEnd(
	input: string,
	c: Currency | undefined
): { multiple: NamedMultiple; head: string } | undefined {
	if (!c?.multiples) return undefined;
	const t = fold(foldDigits(input));
	let best: { multiple: NamedMultiple; head: string; length: number } | undefined;
	for (const multiple of c.multiples)
		for (const n of [multiple.name, multiple.plural, ...(multiple.also ?? [])].map(fold)) {
			if (!t.endsWith(n) || n.length <= (best?.length ?? 0)) continue;
			const head = t.slice(0, -n.length);
			// A whole word: "5 gns", "5gns", not "5 xgns".
			if (head && !/[\s\d¼½¾]$/u.test(head)) continue;
			best = { multiple, head: head.trim(), length: n.length };
		}
	return best;
}

/** The multiple `input` names that has no value in `year`, for saying why it wasn't read. */
export function unvaluedMultiple(
	input: string,
	c: Currency | undefined,
	year: Year | undefined
): NamedMultiple | undefined {
	const named = nameAtEnd(input, c);
	return named && !multipleValue(named.multiple, year) ? named.multiple : undefined;
}

/** The years a multiple has a value in, as a short list: "1663–1667, 1680–". */
export function multipleYears(m: NamedMultiple): string {
	const spans: [Year | undefined, Year | undefined][] = [];
	for (const v of m.values) {
		const last = spans.at(-1);
		if (last && last[1] !== undefined && v.from === last[1] + 1) last[1] = v.to;
		else spans.push([v.from, v.to]);
	}
	const y = (n: Year | undefined) => (n === undefined ? '' : n < 1 ? `${1 - n} BCE` : `${n}`);
	return spans.map(([a, b]) => (a === b ? y(a) : `${y(a)}–${y(b)}`)).join(', ');
}

/**
 * What a typed multiple was worth, and the sum: "In 1700 a guinea was worth £1 1s 6d (the rate
 * the revenue took it at): 5 guineas = £5 7s 6d. Tier B, Secondary."
 */
export function multipleNote(
	r: MultipleReading,
	money: Parameters<typeof formatMoney>[1],
	year: Year | undefined,
	locale?: string
): { text: string; tier: Tier; citation: string; url: string } {
	const when = year === undefined ? 'Now' : `In ${year < 1 ? `${1 - year} BCE` : year}`;
	const each = formatMoney(r.at.value, money, locale);
	const count = new Intl.NumberFormat(locale, { maximumFractionDigits: 4 }).format(r.count);
	const sum =
		r.count === 1 ? '' : `: ${count} ${r.multiple.plural} = ${formatMoney(r.value, money, locale)}`;
	const a = /^[aeiouéè]/iu.test(r.multiple.name) ? 'an' : 'a';
	const tier = `Tier ${r.at.tier}, ${TIER_INFO[r.at.tier].label}`;
	return {
		text: `${when} ${a} ${r.multiple.name} was worth ${each} (${r.at.basis})${sum}. ${tier}.`,
		tier: r.at.tier,
		citation: r.at.citation,
		url: r.at.url
	};
}
