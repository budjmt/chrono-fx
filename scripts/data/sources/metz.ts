/**
 * Cologne's albus of account, 1704–1815, from Metz, Geld, Währung und Preisentwicklung: Der
 * Niederrheinraum im europäischen Vergleich, 1350–1800 (Frankfurt am Main, 1990), as GESIS gives
 * his tables (study ZA8055, read from a copy in the user's cache):
 *   - Table A.3.g (pp. 381 f.): the albus's silver in grams, 1704–1790, "berechnet aus verschiedenen
 *     Silbermünzen, teilweise geschätzt".
 *   - Table 01, "Kurs des Talers" (pp. 82 ff.): the thaler's yearly average rate in albus, "aus
 *     verschiedenen Quellen zusammengestellt", which runs to 1815: 147 to 1789, 154 for 1790–1814,
 *     147 in 1815. The albus therefore holds 1790's silver to 1814 and gains 154/147 in 1815
 *     (derived). It shows the albus still Cologne's money of account under France (1794–1814).
 * Metz and Ebeling–Irsigler (Allen–Unger, allen-unger.ts) agree about 1700 (0.244 g and 0.246 g);
 * after it Ebeling and Irsigler's equal yearly steps run 18% below Metz by 1777, so Metz takes over
 * from 1704, where his table begins. D throughout: coin valuations, partly estimated, and a rate
 * held unchanged for 25 years.
 */
import { read, citeText } from '../cite.js';
import { TROY_OUNCE } from './bullion.js';
import type { AncientAnchor } from './ancient.js';

export const METZ_ALBUS_CITES = [
	read(
		'Metz, R. (1990). Geld, Währung und Preisentwicklung: Der Niederrheinraum im europäischen Vergleich, 1350–1800, table A.3.g, pp. 381 f., as GESIS gives it (data file ZA8055)',
		'https://search.gesis.org/research_data/ZA8055',
		'Silberfeingewicht des Rechenalbus in Gramm; berechnet aus verschiedenen Silbermünzen, teilweise geschätzt'
	),
	read(
		'Metz, R. (1990), table “Kurs des Talers” (Köln), pp. 82 ff., as GESIS gives it (data file ZA8055, table 01)',
		'https://search.gesis.org/research_data/ZA8055',
		'Bei den Angaben handelt es sich um jährliche Durchschnittskurse, die aus verschiedenen Quellen zusammengestellt wurden.'
	)
];

/** Grams of silver in the albus of account (table A.3.g), as runs of equal values. */
const A3G: [from: number, to: number, grams: number][] = [
	[1704, 1714, 0.245],
	[1715, 1715, 0.244],
	[1716, 1740, 0.241],
	[1741, 1746, 0.222],
	[1747, 1750, 0.218],
	[1751, 1753, 0.217],
	[1754, 1755, 0.208],
	[1756, 1757, 0.195],
	[1758, 1783, 0.19],
	[1784, 1790, 0.176]
];

/** 1790's silver held while the thaler stood at 154 albus; 1815 at 147 (derived). */
const HELD: [from: number, to: number, grams: number, how: string][] = [
	[
		1791,
		1814,
		0.176,
		'1790’s silver, held: the thaler stood at 154 albus every year from 1790 to 1814, through the French years (1794–1814)'
	],
	[
		1815,
		1815,
		(0.176 * 154) / 147,
		'1790’s 0.176 g × 154/147 (derived): the thaler fell from 154 albus to 147 in 1815'
	]
];

export function metzCologneAlbus(): AncientAnchor[] {
	const sources = METZ_ALBUS_CITES.map(citeText).join(' ');
	const out: AncientAnchor[] = [];
	const push = (from: number, to: number, grams: number, how: string) => {
		const pieces: [number, number][] =
			(to - from) % 2 === 0
				? [[from, to]]
				: [
						[from, from],
						[from + 1, to]
					];
		const years = from === to ? `${from}` : `${from}–${to}`;
		for (const [a, b] of pieces)
			out.push({
				year: (a + b) / 2,
				span: (b - a) / 2,
				value: TROY_OUNCE / grams,
				tier: 'D',
				source: 'metz-1990',
				note: `Cologne’s albus of account held ${grams.toFixed(3)} g of silver, ${years}: ${how}. Rated D: Metz builds it from the valuations of several silver coins, partly estimated. ${sources}`
			});
	};
	for (const [from, to, grams] of A3G) push(from, to, grams, 'Metz (1990), table A.3.g');
	for (const [from, to, grams, how] of HELD) push(from, to, grams, how);
	return out;
}
