/**
 * The drachma's sign as Roman Egypt's scribes wrote it, for the app's own font (derived-glyphs.ts). Unicode
 * has only the older Ptolemaic sign, 𐅂, and a sign of weight, 𐅻.
 *
 * One stroke of the pen, fitted by eye to line 6 of BGU XV 2501 (P. 25524, receipts for the beer tax,
 * Bakchias, 183 CE) on the Berlin museum's photograph, berlpap.smb.museum/05304, where it stands between
 * the slash for "total" and the figure 4. BGU XV 2539 (149–151 CE) and BGU III 791 (205–206 CE) have
 * the same sign in other hands, and Kenyon lists it among the Roman ones in The Palaeography of Greek
 * Papyri (1899), p. 154. It is a little heavier than the ink, to stand beside the app's figures.
 */
import type { Path } from 'opentype.js';
import { inked, type Pen } from './danish-mark.js';

/** Points of the stroke's middle, and its width there, in the enlarged photograph's pixels, y down. */
const STROKE: Pen[] = [
	[588, 134, 62],
	[548, 174, 84],
	[492, 210, 62],
	[436, 260, 50],
	[388, 308, 46],
	[362, 338, 52],
	[372, 364, 60],
	[420, 374, 64],
	[476, 392, 68],
	[528, 436, 70],
	[572, 500, 70],
	[604, 564, 68],
	[616, 626, 62],
	[610, 686, 58],
	[570, 726, 52],
	[500, 756, 52],
	[432, 776, 56],
	[382, 774, 62],
	[352, 742, 66],
	[358, 700, 56]
];
const HEAVIER = 1.2;

export function egyptianDrachma(): { path: Path; advance: number } {
	return inked(
		[],
		STROKE.map(([x, y, width]) => [x, y, width * HEAVIER]),
		{
			left: 312,
			right: 655,
			baseline: 785,
			scale: 1.04,
			side: 40,
			soft: 2
		}
	);
}
