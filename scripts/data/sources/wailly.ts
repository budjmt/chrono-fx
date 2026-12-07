/**
 * The livre tournois in silver, 1258–1513, from Wailly's Table V (1857): each standard's silver
 * pied, as transcribed in wailly-1857.txt, made grams of fine silver in a livre, averaged over
 * each year by how long each standard held.
 *
 * Wailly's Table IV gives the livre in francs for each pied: at pied 12, 17.374436744 francs, so
 * a livre is 208.49 / pied francs; and his franc is the decimal franc of 4.5 g of fine silver.
 */
import { readFileSync } from 'node:fs';
import type { Tier, Year } from '../../../src/lib/domain/types.js';
import { book, citeText, wiki } from '../cite.js';
import type { AncientAnchor } from './ancient.js';
import { TROY_OUNCE } from './bullion.js';

const FRANCS_AT_PIED_12 = 17.374436744;
const FRANC_GRAMS = 4.5;
export const LIVRE_GRAMS_PIED = FRANCS_AT_PIED_12 * 12 * FRANC_GRAMS;

export const WAILLY_CITES = [
	book('wailly-1857', 204, '86 8721837 17 37 4436744 Philippe VI'),
	wiki(
		'French franc',
		'a decimal unit (1 franc = 10 décimes = 100 centimes) of 4.5 g of fine silver'
	)
];

export interface Standard {
	/** When it took effect, as a fractional year. */
	from: number;
	date: string;
	pied: number;
	calculated: boolean;
	grams: number;
}

/** "1355-01-17" → 1355.04: a year, month or day; a bare year is its start. */
function when(date: string): number {
	const [y, m = 1, d = 1] = date.split('-').map(Number);
	return y! + ((m! - 1) * 30.44 + (d! - 1)) / 365.25;
}

export function standards(
	text = readFileSync(new URL('./wailly-1857.txt', import.meta.url), 'utf8')
): Standard[] {
	const out: Standard[] = [];
	for (const line of text.split('\n')) {
		if (!/^\d{4}/.test(line)) continue;
		const [date, rest] = line.split('|') as [string, string];
		const m = /^(\d+)(?: (\d+)\/(\d+))?( C)?$/.exec(rest.trim());
		if (!m) throw new Error(`Wailly: can't read "${line}"`);
		const pied = Number(m[1]) + (m[2] ? Number(m[2]) / Number(m[3]) : 0);
		const grams = LIVRE_GRAMS_PIED / pied;
		// "Idem" (a date ending in b): a second standard from the same day, both struck at once,
		// so the livre is their average in livres per ounce.
		const prev = out.at(-1);
		if (date.endsWith('b') && prev && prev.date === date.slice(0, -1)) {
			prev.grams = 2 / (1 / prev.grams + 1 / grams);
			prev.calculated ||= !!m[4];
			continue;
		}
		out.push({ from: when(date), date, pied, calculated: !!m[4], grams });
	}
	for (let i = 1; i < out.length; i++)
		if (out[i]!.from < out[i - 1]!.from) throw new Error(`Wailly: ${out[i]!.date} out of order`);
	return out;
}

/** Years of quick changes, when the law ran ahead of the coins: Wailly's standards are C there. */
const UNSETTLED: [Year, Year][] = [
	[1352, 1360],
	[1417, 1438]
];
export const LAST = 1513;

/** A point a year, 1258–1513: livres per ounce of silver, averaged over the year's standards. */
export function livreAnchors(list = standards()): AncientAnchor[] {
	const note = (tier: Tier) =>
		`The livre tournois in silver, from the standard of its silver coins in Wailly’s tables (1857), averaged over the year${tier === 'B' ? '' : '; standards changed often, or Wailly calculated them'}. ${WAILLY_CITES.map(citeText).join(' ')}`;
	const out: AncientAnchor[] = [];
	for (let year = Math.floor(list[0]!.from); year <= LAST; year++) {
		let sum = 0;
		let calculated = false;
		for (let i = 0; i < list.length; i++) {
			const s = list[i]!;
			const end = list[i + 1]?.from ?? Infinity;
			const held = Math.min(end, year + 1) - Math.max(s.from, year);
			if (held <= 0) continue;
			sum += held * (TROY_OUNCE / s.grams);
			calculated ||= s.calculated;
		}
		const unsettled = UNSETTLED.some(([a, b]) => a <= year && year <= b);
		const tier: Tier = calculated || unsettled ? 'C' : 'B';
		out.push({ year, span: 0, value: sum, tier, source: 'wailly-1857', note: note(tier) });
	}
	return out;
}
