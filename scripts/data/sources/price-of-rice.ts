/**
 * Rice in Hanyang, 1739–1798: Cheung, _The Price of Rice: Market Integration in Eighteenth-Century
 * China_ (Center for East Asian Studies, Western Washington University, 2008), table 4.1, p. 156,
 * "Prices of First-Grade Rice in Hanyang": taels of silver a shi, a figure a year but 1789–1791.
 * China's prices before Clio Infra's 1857, for the silver tael (`X-CNL`), a run of their own: one
 * good in one city, so rough (D); the three blank years filled geometrically between 1788 and 1792,
 * also D, with a note saying so (R-024).
 */
import { book } from '../cite.js';

const FROM = 1739;
/** Taels a shi, 1739–1798; null where the table has NIL. */
const HANYANG: (number | null)[] = [
	1.1,
	1.1,
	1.05,
	1.23,
	1.31,
	1.1,
	1.05,
	1.15,
	1.28,
	1.36,
	1.36,
	1.26,
	1.52,
	1.72,
	1.46,
	1.43,
	1.48,
	1.71,
	1.44,
	1.3,
	1.28,
	1.34,
	1.49,
	1.49,
	1.38,
	1.44,
	1.59,
	1.51,
	1.43,
	1.44,
	1.47,
	1.5,
	1.34,
	1.32,
	1.34,
	1.49,
	1.59,
	1.55,
	1.37,
	1.89,
	2.2,
	1.51,
	1.49,
	1.56,
	1.57,
	1.75,
	2.21,
	2.1,
	1.95,
	1.67,
	null,
	null,
	null,
	1.56,
	1.53,
	1.49,
	1.43,
	1.44,
	1.48,
	1.56
];
const at = (y: number) => HANYANG[y - FROM];

/** The price a year, with the blank years filled geometrically between their neighbours. */
export function hanyangRice(): { year: number; value: number; filled: boolean }[] {
	const out: { year: number; value: number; filled: boolean }[] = [];
	for (let i = 0; i < HANYANG.length; i++) {
		const v = HANYANG[i];
		if (v != null) {
			out.push({ year: FROM + i, value: v, filled: false });
			continue;
		}
		let a = i - 1;
		while (HANYANG[a] == null) a--;
		let b = i + 1;
		while (HANYANG[b] == null) b++;
		const [pa, pb] = [HANYANG[a]!, HANYANG[b]!];
		out.push({ year: FROM + i, value: pa * (pb / pa) ** ((i - a) / (b - a)), filled: true });
	}
	return out;
}

const RICE_NOTE =
	'First-grade rice in Hanyang, taels of silver a shi (Cheung, The Price of Rice, 2008, table 4.1, p. 156): one good in one city, standing in for China’s prices. No source here links them to China’s prices from 1857, so they can only be compared with each other.';
export const riceNote = (filled: boolean) =>
	filled
		? `${RICE_NOTE} The table is blank for 1789–1791; filled geometrically between 1788 and 1792 (derived).`
		: RICE_NOTE;

/** The table's rows as the text layer reads them (three columns of years), checked by `pnpm data:citations`. */
const row = (y: number) =>
	[y, y + 20, y + 40].map((x) => `${x} ${at(x) == null ? 'NIL' : String(at(x))}`).join(' ');
export const RICE_CITES = [
	{
		label: 'CN rice in Hanyang 1739–1798 (Cheung, table 4.1)',
		cite: book('price-of-rice', 156, [
			'Prices of First-Grade Rice in Hanyang, 1739-1798',
			...Array.from({ length: 20 }, (_, i) => row(FROM + i))
		])
	}
];
