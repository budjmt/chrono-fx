/**
 * Money divided into other than hundredths (F10): pounds, shillings and pence, livres of 20 sous,
 * rupees of 16 annas, thalers of 30 silver groschen. Conversions work in decimal units throughout;
 * this writes and reads them the way they were written at the time, when a currency and year had
 * such units. Each currency's units are data, in its catalog entry (`Currency.preDecimal`).
 */
import type { Currency, Subunit, SubunitSystem, Year } from '#lib/domain/types.js';
import { foldDigits, parseAmount } from './number.js';

export type { Subunit, SubunitSystem };

const SHILLING: Subunit = {
	name: 'shilling',
	plural: 'shillings',
	sign: 's',
	also: ['sh'],
	per: 20
};
const POUND_SIGNS = ['£', '₤', 'l.', 'l'];

/** Systems several currencies shared, for the catalog's data (scripts/data/overrides.ts). */
export const SUBUNITS: Record<
	'lsd' | 'piastres' | 'annas' | 'ryo' | 'sous' | 'soldi',
	SubunitSystem
> = {
	lsd: {
		main: 'pounds',
		units: [SHILLING, { name: 'penny', plural: 'pence', sign: 'd', also: ['p'], per: 12 }],
		quarters: true,
		pairIsMinor: true,
		prefixes: POUND_SIGNS
	},
	piastres: {
		main: 'pounds',
		units: [SHILLING, { name: 'piastre', plural: 'piastres', sign: 'p', per: 9 }],
		quarters: true,
		pairIsMinor: true,
		prefixes: POUND_SIGNS
	},
	annas: {
		main: 'rupees',
		units: [
			{ name: 'anna', plural: 'annas', sign: 'a', also: ['as'], per: 16 },
			{ name: 'pie', plural: 'pies', sign: 'p', also: ['ps'], per: 12 }
		],
		prefixes: ['₹', '₨', 'rs.', 'rs']
	},
	// The Tokugawa gold units: 1 ryō = 4 bu = 16 shu (R-038).
	ryo: {
		main: 'ryō',
		units: [
			{ name: 'bu', plural: 'bu', sign: 'bu', per: 4 },
			{ name: 'shu', plural: 'shu', sign: 'shu', per: 4 }
		]
	},
	// The Carolingian pound of 20 shillings of 12 pence, under its French and Italian names.
	sous: {
		main: 'livres',
		units: [
			{ name: 'sou', plural: 'sous', sign: 's', also: ['sol', 'sols'], per: 20 },
			{ name: 'denier', plural: 'deniers', sign: 'd', per: 12 }
		],
		prefixes: ['l.', 'l', 'lt', 'lt.']
	},
	soldi: {
		main: 'lire',
		units: [
			{ name: 'soldo', plural: 'soldi', sign: 's', per: 20 },
			{ name: 'denaro', plural: 'denari', sign: 'd', per: 12 }
		],
		prefixes: ['l.', 'l', '£', '₤']
	}
};

/** The sub-units `c` was divided into in `year` (undefined: today, or its last year). */
export function subunitsOf(
	c: Currency | undefined,
	year: Year | undefined
): SubunitSystem | undefined {
	const y = year ?? c?.validTo ?? Infinity;
	return c?.preDecimal?.find((p) => (p.from ?? -Infinity) <= y && y <= (p.until ?? Infinity));
}

/** How many of the smallest unit make up the main one (240 pence). */
const smallest = (s: SubunitSystem) => s.units.reduce((n, u) => n * u.per, 1);

export interface Split {
	/** Whole main units. */
	whole: number;
	/** Of each sub-unit. */
	parts: number[];
	/** Quarters of the smallest, 0 to 3. */
	quarters: number;
	/** What the parts add up to: `value`, rounded. */
	value: number;
}

/** Beyond this the pence of a double are noise. */
const MAX = 1e12;

/**
 * An amount in sub-units, to the nearest smallest one, or its quarter in an amount under one of
 * the first (a shilling). Undefined for amounts they can't show: huge, or under the smallest unit
 * without being a whole quarter. `farthings` keeps quarters in any amount, as typed ones may have.
 */
export function split(value: number, s: SubunitSystem, farthings = false): Split | undefined {
	if (!(value >= 0) || value >= MAX) return undefined;
	const n = smallest(s);
	const step = s.quarters && (farthings || value * s.units[0]!.per < 1) ? 4 : 1;
	const count = Math.round(value * n * step);
	if (value * n < 1 && Math.abs(value * n * step - count) > 1e-6) return undefined;
	let rest = Math.floor(count / step);
	const parts = s.units
		.toReversed()
		.map((u) => {
			const left = rest % u.per;
			rest = Math.floor(rest / u.per);
			return left;
		})
		.toReversed();
	return { whole: rest, parts, quarters: step === 4 ? count % 4 : 0, value: count / (n * step) };
}

/** Whether `value` is a whole number of the smallest unit (or its quarter), give or take noise. */
export function isExact(value: number, s: SubunitSystem): boolean {
	const x = value * smallest(s) * (s.quarters ? 4 : 1);
	return Math.abs(x - Math.round(x)) < 1e-5 * smallest(s);
}

const FRACTIONS = ['', '¼', '½', '¾'];

/**
 * "2 7s 6d", "7s 6d", "6½d", "0": the main unit first, without its sign, and `hasMain` saying
 * whether there is one to put it on. Undefined where decimals have to do (see `split`).
 */
export function formatSubunits(
	value: number,
	s: SubunitSystem,
	locale?: string,
	farthings = false
): { text: string; hasMain: boolean } | undefined {
	const x = split(value, s, farthings);
	if (!x) return undefined;
	const number = new Intl.NumberFormat(locale, { maximumFractionDigits: 0 });
	const last = s.units.length - 1;
	const minor = s.units.flatMap((u, i) => {
		const f = i === last ? FRACTIONS[x.quarters]! : '';
		const n = x.parts[i]!;
		// "1 0¼d": "1 ¼d" would read as 1¼d.
		const before = x.whole > 0 || x.parts.slice(0, i).some((p) => p > 0);
		return n || f ? [`${n || !f || before ? number.format(n) : ''}${f}${u.sign}`] : [];
	});
	const hasMain = x.whole > 0 || !minor.length;
	return { text: [...(hasMain ? [number.format(x.whole)] : []), ...minor].join(' '), hasMain };
}

/** "2 + 7/20 + 6/240": how an amount's parts add up to its decimal. */
export function arithmetic(x: Split, s: SubunitSystem, locale?: string): string {
	const number = new Intl.NumberFormat(locale, { maximumFractionDigits: 0 });
	let per = 1;
	const terms = s.units.flatMap((u, i) => {
		per *= u.per;
		const n = x.parts[i]!;
		return n ? [`${number.format(n)}/${number.format(per)}`] : [];
	});
	if (x.quarters) terms.push(`${number.format(x.quarters)}/${number.format(per * 4)}`);
	return [...(x.whole || !terms.length ? [number.format(x.whole)] : []), ...terms].join(' + ');
}

// ── Reading ───────────────────────────────────────────────────────────────────

const VULGAR: Record<string, number> = { '¼': 0.25, '½': 0.5, '¾': 0.75 };

const prefixCache = new WeakMap<SubunitSystem, RegExp>();
/** A currency sign, or one of the system's own prefixes, at the start ("£", "l.", "rs"). */
function prefixPattern(s: SubunitSystem): RegExp {
	let re = prefixCache.get(s);
	if (!re) {
		// Longest first, so that "rs." goes before "rs" and "lt" before "l".
		const own = (s.prefixes ?? [])
			.toSorted((a, b) => b.length - a.length)
			.map((p) => p.replace(/[.*+?^${}()|[\]\\]/gu, '\\$&'));
		re = new RegExp(`^(?:${[...own, '\\p{Sc}'].join('|')})\\s*`, 'u');
		prefixCache.set(s, re);
	}
	return re;
}

/** "6", "6½", "½", "-" (none): a count of one sub-unit. */
function count(text: string, fraction: boolean): number {
	if (/^[-–—]$/.test(text)) return 0;
	const m = /^(\d*)([¼½¾]?)$/.exec(text);
	if (!m || !text || (m[2] && !fraction)) return NaN;
	return Number(m[1] || 0) + (m[2] ? VULGAR[m[2]]! : 0);
}

/**
 * An amount typed in sub-units: "£2 7s 6d", "2/7/6", "2-7-6", "7/6", "7/-", "6½d", "2 7 6".
 * Counts may run over ("25s" is £1 5s). Undefined when `input` isn't written in them, so that it
 * can be read as a decimal; NaN when it is, but wrongly.
 */
export function readSubunits(input: string, s: SubunitSystem, locale?: string): number | undefined {
	const last = s.units.length - 1;
	let t = foldDigits(input)
		.trim()
		.toLowerCase()
		.replace(prefixPattern(s), '')
		.replace(/(\d)\s+([¼½¾])/gu, '$1$2')
		.replace(/\s+/gu, ' ');
	// "6 1/2d" and "1/2d", but not the "7 1/2" of 7s 1/2d.
	t = t.replace(
		/(^|\d )?([13])\/([24])(?= ?\p{L})/gu,
		(all, before: string | undefined, a: string, b: string) => {
			const f = FRACTIONS[(Number(a) * 4) / Number(b)];
			return f ? `${(before ?? '').trimEnd()}${f}` : all;
		}
	);
	const total = (whole: number, counts: readonly number[]) => {
		let per = 1;
		return counts.reduce((sum, n, i) => sum + n / (per *= s.units[i]!.per), whole);
	};
	const main = (text: string) => parseAmount(text, locale);
	const wholeNumber = (n: number) => (Number.isInteger(n) ? n : NaN);

	// With signs: each sub-unit at most once, in order.
	if (/\p{L}/u.test(t) && !/^[\d.,]+\s*e/u.test(t)) {
		const counts = s.units.map(() => 0);
		let whole = 0;
		let next = -1;
		const bits = /(\d[\d.,' ’]*?[¼½¾]?|[¼½¾]|[-–—]) ?(\p{L}+)\.?(?= |\d|$)/gu;
		const first = bits.exec(t);
		if (!first) return NaN;
		// Before the first sign, "2 7s": the main unit, then that count.
		let head = t.slice(0, first.index).trim();
		let firstCount = first[1]!.trim();
		const gap = firstCount.lastIndexOf(' ');
		if (gap > 0) {
			head = `${head} ${firstCount.slice(0, gap)}`.trim();
			firstCount = firstCount.slice(gap + 1);
		}
		if (head) whole = wholeNumber(main(head));
		let at = first.index;
		for (let m: RegExpExecArray | null = first; m; m = bits.exec(t)) {
			if (t.slice(at, m.index).trim()) return NaN;
			at = m.index + m[0].length;
			const i = s.units.findIndex((u) =>
				[u.sign, u.name, u.plural, ...(u.also ?? [])].includes(m![2]!)
			);
			if (i <= next) return NaN;
			next = i;
			counts[i] = count(m === first ? firstCount : m[1]!.trim(), !!s.quarters && i === last);
		}
		if (t.slice(at).trim()) return NaN;
		return total(whole, counts);
	}

	// Without: "2/7/6", "2-7-6", "7/6", "7/-", "2 7 6".
	const by = t.includes('/') ? '/' : /^\d[\d,.]*-/.test(t) ? '-' : undefined;
	const spaced = !by && / /.test(t) && Number.isNaN(main(t));
	if (!by && !spaced) return /[¼½¾]/u.test(t) ? NaN : undefined;
	const bits = t.split(by ?? ' ').map((x) => x.trim());
	if (by === '-') while (bits.length > 1 && bits.at(-1) === '') bits.pop();
	if (bits.length < 2 || bits.length > s.units.length + 1) return NaN;
	const minorOnly = bits.length === 2 && s.pairIsMinor && by === '/';
	if (bits.length === 2 && !minorOnly && s.pairIsMinor && spaced) return NaN;
	const whole = minorOnly ? 0 : wholeNumber(/^[-–—]$/.test(bits[0]!) ? 0 : main(bits[0]!));
	const rest = minorOnly ? bits : bits.slice(1);
	return total(
		whole,
		s.units.map((_, i) => (i < rest.length ? count(rest[i]!, !!s.quarters && i === last) : 0))
	);
}
