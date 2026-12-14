/**
 * The year a gallery picture stands for, so that each gallery can be shown newest first.
 *
 * A coin, note or object is dated by the first year its caption gives, else the first in its file
 * name (but not a full date there, which is the photograph's): the year it was struck or printed,
 * or the first of a range ("1515–1547", "194–190 BCE"). Only years within half a century of the
 * currency's own count. A number with a word after it ("1000 Franc Note") is more likely a face
 * value, and is taken only when nothing else is; one under 1000 counts only for a currency that
 * began before 1000, or with "BCE" or "CE" after it. A flag stands for the last year it flew in the
 * currency's life: the currency's last year for a current flag or one flown "since" some year. A
 * picture with no year is taken to be of the currency's last years (PICTURE_YEARS dates those it
 * would misplace). Years are astronomical: 1 BCE is 0.
 */

export interface Dated {
	kind: string;
	alt: string;
	file?: string;
}

/** The currency's first and last years (the last is this year for a current currency). */
export interface Span {
	from: number;
	to: number;
}

const SLACK = 50;
const YEAR =
	/(?<!\d|\d[.,]|\/)(\d{1,4})(?:\s*[–-]\s*(\d{1,4}))?(?!\d|[.,]\d)(?:\s*(BCE|BC|CE|AD)\b)?/g;

/**
 * The years named in a text, each range as its first and last, in the order they appear: first
 * those that can only be years, then the rest.
 */
export function yearsIn(text: string, span: Span): [number, number][] {
	const out: [number, number][] = [];
	const later: [number, number][] = [];
	for (const m of text.matchAll(YEAR)) {
		const era = m[3]?.toUpperCase();
		const bce = era === 'BCE' || era === 'BC';
		const marked = !!era;
		const conv = (n: string) => (bce ? 1 - Number(n) : Number(n));
		let a = conv(m[1]!);
		let b = m[2] ? conv(m[2]) : a;
		// "1806-37": the second year's century is the first's.
		if (!bce && m[2] && m[2].length < m[1]!.length && m[1]!.length === 4)
			b = Number(m[1]!.slice(0, 4 - m[2].length) + m[2]);
		if (a > b && !bce) [a, b] = [b, a];
		// A number with a word after it is more likely a face value ("2000 rupees", "1 cash
		// coin"): one of four digits is taken only when nothing else is, a shorter one never. A
		// short number without an era is a year only for a currency that began before 1000.
		const worded = !marked && /^\s+\p{L}/u.test(text.slice(m.index! + m[0].length));
		const short = m[1]!.length < 4 && !marked;
		if (short && (worded || span.from >= 1000)) continue;
		if (a < span.from - SLACK || a > span.to + SLACK) continue;
		(short || worded ? later : out).push([a, b]);
	}
	return [...out, ...later];
}

/** The year the picture stands for (see above). */
export function pictureYear(p: Dated, span: Span, known?: number): number {
	if (known !== undefined) return known;
	if (p.kind === 'flag') return span.to;
	// A full date in a file name is when the photograph was taken ("(2023-05-16 Sp 2).JPG").
	const file = p.file?.replace(/\d{4}-\d\d-\d\d/g, ' ');
	const found = yearsIn(p.alt, span)[0] ?? (file ? yearsIn(file, span)[0] : undefined);
	if (p.kind === 'era-flag') {
		if (!found || /\bsince\b/i.test(p.alt)) return span.to;
		return Math.min(found[1], span.to);
	}
	return found ? found[0] : span.to;
}

/** The pictures newest first; pictures of the same year keep their order, flags before the rest. */
export function newestFirst<T extends Dated>(
	list: T[],
	span: Span,
	known: (p: T) => number | undefined = () => undefined
): T[] {
	const flagRank = (p: T) => (p.kind === 'flag' ? 0 : p.kind === 'era-flag' ? 1 : 2);
	return list
		.map((p, i) => ({ p, i, y: pictureYear(p, span, known(p)) }))
		.sort((a, b) => b.y - a.y || flagRank(a.p) - flagRank(b.p) || a.i - b.i)
		.map((x) => x.p);
}
