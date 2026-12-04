/**
 * Names of large powers of ten, as an alternative to an exponent: 1.23E20 is "123 Qi", 1E30 is
 * "1 QaQa" (a quadrillion quadrillion), and 1.23E-11 is "0.0123 Bth" (billionths). Short scale.
 */
export interface NumberName {
	power: number;
	abbr: string;
	name: string;
}

export const NUMBER_NAMES: readonly NumberName[] = [
	// For fractions (0.05 Kth); amounts in the thousands are written out.
	{ power: 3, abbr: 'K', name: 'thousand' },
	{ power: 6, abbr: 'M', name: 'million' },
	{ power: 9, abbr: 'B', name: 'billion' },
	{ power: 12, abbr: 'T', name: 'trillion' },
	{ power: 15, abbr: 'Qa', name: 'quadrillion' },
	{ power: 18, abbr: 'Qi', name: 'quintillion' }
];
const LARGEST = NUMBER_NAMES.at(-1)!.power;
/** Names multiplied together are trillions and up, so each power has one short spelling. */
const SMALLEST_IN_PRODUCT = 12;
/** More names than this are no easier to read than an exponent. */
const MAX_NAMES = 3;

const nameFor = (power: number) => NUMBER_NAMES.find((n) => n.power === power)!;

/**
 * The names whose product is 10^power, or the nearest power below that has any: the fewest, and as
 * alike as possible (30: Qa Qa; 27: T Qa). Nothing makes 21, so it is 1000 Qi.
 */
function namesFor(power: number, least: number): NumberName[] | undefined {
	const p = 3 * Math.floor(power / 3);
	if (p < least) return undefined;
	if (p <= LARGEST) return [nameFor(p)];
	const count = Math.ceil(p / LARGEST);
	if (count > MAX_NAMES) return undefined;
	if (p < count * SMALLEST_IN_PRODUCT) return namesFor(LARGEST * (count - 1), least);
	const each = 3 * Math.floor(p / 3 / count);
	const larger = (p - each * count) / 3;
	return Array.from({ length: count }, (_, i) => nameFor(i < count - larger ? each : each + 3));
}

export interface NamedNumber {
	/** What stands before the names: 1 or more, or under 1 for a fraction. */
	coefficient: number;
	names: NumberName[];
	/** Millionths, billionths…: the names divide. */
	fraction: boolean;
}

/** `value`, rounded to `digits` significant figures, as a number of named powers of ten. */
export function nameNumber(value: number, digits: number): NamedNumber | undefined {
	if (!Number.isFinite(value) || value === 0) return undefined;
	// Rounded first, so 999.96 quadrillion is 1 Qi and not 1000 Qa. By its digits, not logarithms,
	// which are off by one near powers of ten.
	const [mantissa, exponent] = value.toExponential(digits - 1).split('e') as [string, string];
	const power = Number(exponent);
	const fraction = power < 0;
	// A fraction's whole part stays zero: 0.0123 Bth, not 12.3 Tth.
	const names = fraction ? namesFor(-power - 1, 3) : namesFor(power, 6);
	if (!names) return undefined;
	const total = names.reduce((sum, n) => sum + n.power, 0);
	const coefficient = Number(`${mantissa}e${fraction ? power + total : power - total}`);
	return { coefficient, names, fraction };
}

export const abbreviationOf = (n: NamedNumber): string =>
	n.names.map((x) => x.abbr).join('') + (n.fraction ? 'th' : '');

const SUPERSCRIPTS = '⁰¹²³⁴⁵⁶⁷⁸⁹';
export const powerOfTen = (power: number): string =>
	`10${power < 0 ? '⁻' : ''}${[...String(Math.abs(power))].map((d) => SUPERSCRIPTS[Number(d)]).join('')}`;

/** "QaQa: quadrillion quadrillion (10³⁰)". */
export function explainName(n: NamedNumber): string {
	const power = n.names.reduce((sum, x) => sum + x.power, 0) * (n.fraction ? -1 : 1);
	const words = n.names.map((x) => x.name).join(' ') + (n.fraction ? 'ths' : '');
	return `${abbreviationOf(n)}: ${words} (${powerOfTen(power)})`;
}

const ONE = NUMBER_NAMES.toReversed()
	.flatMap((n) => [n.name, n.abbr])
	.sort((a, b) => b.length - a.length)
	.join('|');
const NAMED = new RegExp(`^(.*[\\p{Nd}.,٫])\\s*((?:(?:${ONE})\\s*)+?)(ths?)?$`, 'iu');

/** An amount typed with names ("1.5 QaQa", "3 million", "0.2 Bth"), as digits and a power of ten. */
export function splitNamed(text: string): { mantissa: string; power: number } | undefined {
	const m = NAMED.exec(text);
	if (!m) return undefined;
	let power = 0;
	for (const [word] of m[2]!.matchAll(new RegExp(ONE, 'gi'))) {
		const w = word.toLowerCase();
		power += NUMBER_NAMES.find((n) => n.name === w || n.abbr.toLowerCase() === w)!.power;
	}
	return { mantissa: m[1]!, power: m[3] ? -power : power };
}
