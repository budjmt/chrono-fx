/**
 * A changeover's ratio as people write one. A link's ratio is old units per new unit ("24 X = 1 Y").
 * Below 1 that reads badly ("0.0416667 X = 1 Y"), so it is turned round: "1 X = 24 Y" when the
 * inverse is short; whole numbers when the ratio is a simple fraction ("3 X = 8 Y" for 0.375); and
 * otherwise, for a legal figure stated that way, with the new unit first ("1 EUR = 0.787564 IEP"),
 * which keeps the law's exact number. A rough derived figure is turned round and rounded.
 */
export interface RatioSides {
	/** Units of the old currency. */
	from: number;
	/** Units of the new currency. */
	to: number;
	/** Write the new currency first ("1 EUR = 0.787564 IEP"). */
	toFirst: boolean;
}

/** Significant digits of a number, ignoring float noise past the twelfth. */
function digits(n: number): number {
	const s = Number(n.toPrecision(12))
		.toExponential()
		.replace(/e.*$/, '')
		.replace('.', '')
		.replace(/^0+/, '');
	return s.length;
}

const close = (a: number, b: number) => Math.abs(a - b) <= 1e-9 * Math.max(1, Math.abs(b));

/** The two sides of a link's ratio, for "from X = to Y". `exact`: a legal or official figure. */
export function ratioSides(ratio: number, exact = true): RatioSides {
	if (!(ratio > 0) || ratio >= 1) return { from: ratio, to: 1, toFirst: false };
	const inverse = 1 / ratio;
	const short = Number(inverse.toPrecision(6));
	if (close(inverse, short) && digits(short) <= 4) return { from: 1, to: short, toFirst: false };
	for (let q = 2; q <= 20; q++) {
		const p = Math.round(ratio * q);
		if (p >= 1 && close(ratio, p / q)) return { from: p, to: q, toFirst: false };
	}
	if (exact) return { from: ratio, to: 1, toFirst: true };
	return { from: 1, to: Number(inverse.toPrecision(5)), toFirst: false };
}

/**
 * "24 X = 1 Y", "1 X = 24 Y", "3 X = 8 Y" or "1 Y = 0.787564 X", with `num` formatting each figure.
 * `tier`: the link's rating; A and B are legal or official figures, kept exact.
 */
export function ratioText(
	ratio: number,
	from: string,
	to: string,
	num: (n: number) => string,
	tier = 'A'
): string {
	const s = ratioSides(ratio, tier === 'A' || tier === 'B');
	return s.toFirst
		? `${num(s.to)} ${to} = ${num(s.from)} ${from}`
		: `${num(s.from)} ${from} = ${num(s.to)} ${to}`;
}
