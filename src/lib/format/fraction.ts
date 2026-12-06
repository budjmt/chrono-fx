/**
 * Fractions in text, as Wikipedia writes them with the fraction slash ("1⁄10"). Its plain-text
 * extracts drop the hidden "+" between a whole number and its fraction, so "4 21⁄96" (a mixed
 * number, as {{frac|4|21|96}}) comes as "421⁄96"; a few keep it ("13+1⁄3"). Prose has no
 * fractions over 1 written that way, so a numerator not under its denominator is split: the
 * fraction is the most digits that make a proper one ("421⁄96": 4 and 21⁄96).
 */
export interface Fraction {
	whole?: string;
	num: string;
	den: string;
}
export type FractionPart = string | Fraction;

const FRACTION = /(?:(\d+)\+)?(\d+)⁄(\d+)/g;

function mixed(num: string, den: string): Fraction {
	const d = Number(den);
	if (Number(num) < d) return { num, den };
	for (let k = num.length - 1; k >= 1; k--) {
		const tail = num.slice(-k);
		if (!tail.startsWith('0') && Number(tail) < d)
			return { whole: num.slice(0, -k), num: tail, den };
	}
	return { num, den };
}

/** The text in runs, each fraction on its own. */
export function splitFractions(text: string): FractionPart[] {
	if (!text.includes('⁄')) return [text];
	const out: FractionPart[] = [];
	let last = 0;
	for (const m of text.matchAll(FRACTION)) {
		if (m.index > last) out.push(text.slice(last, m.index));
		const [, whole, num, den] = m as unknown as [string, string | undefined, string, string];
		out.push(whole ? { whole, num, den } : mixed(num, den));
		last = m.index + m[0].length;
	}
	if (last < text.length) out.push(text.slice(last));
	return out;
}
