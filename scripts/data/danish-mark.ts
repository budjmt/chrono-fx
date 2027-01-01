/**
 * The Danish mark's sign as a Copenhagen printer cast it, for the app's own font (derived-glyphs.ts), after
 * En ny Regnekonstis Bog (1576), archive.org/details/den-kbd-pil-130018149983-001, image 113, which has the
 * same piece of type five times. The five were laid over each other and averaged, which takes out the
 * blots and the paper's grain.
 *
 * It is drawn as a pen writes it, each stroke a path down the middle of the printed line with the width the
 * line has there. An outline of the averaged ink lost that: the clots at the joins made the "m" a blob. In
 * the sharpest of the five its downstrokes are heavy and end in points, with hairlines rising between
 * them. The swoop is read as a looped S in one stroke: up from the "m", over the top loop, down the spine,
 * round the lower bowl and out in a curl (the user's choices, 2027-01-01).
 *
 * All in the scan's pixels, y down.
 */
import clipper from 'clipper-lib';
import opentype, { type Path } from 'opentype.js';

/** The strokes: points of the middle of each, and its width there. */
const STROKES: Pen[][] = [
	// The first downstroke, from its curled head.
	[
		[17.5, 79, 7],
		[19.5, 74, 13],
		[25, 74.5, 16],
		[28.3, 84, 16],
		[30, 97, 16],
		[31, 110, 15],
		[31.3, 121, 11.5],
		[31.2, 129, 7],
		[31, 134, 2.5]
	],
	// Hairline up.
	[
		[33, 121, 5],
		[39.5, 109.5, 4.8],
		[47, 96, 4.5],
		[54, 82.5, 4],
		[59, 72, 2.5]
	],
	// The second downstroke.
	[
		[60, 60, 2.2],
		[59.8, 67, 7],
		[60.3, 77, 11.5],
		[61.8, 90, 14],
		[63.8, 103, 14],
		[65.8, 114, 11],
		[67.2, 121.5, 6.5],
		[67.6, 126.5, 2.5]
	],
	// Hairline up.
	[
		[68.5, 117, 5],
		[74.5, 105, 4.8],
		[80, 94, 4.5],
		[85, 82.5, 4],
		[87.5, 75.5, 2.5]
	],
	// The third, slanting into the swoop.
	[
		[85.8, 71, 2.2],
		[86.8, 76, 7.5],
		[90, 82.5, 14],
		[96, 91, 17.5],
		[102.5, 99.5, 16.5],
		[108, 108, 12],
		[111.5, 114.5, 8],
		[112.5, 118, 6]
	],
	// The swoop.
	[
		[110, 107, 5],
		[116, 98, 5.5],
		[126, 84.5, 5.3],
		[138, 74, 7.5],
		[148, 63, 11],
		[152.5, 50, 12.5],
		[148.5, 38.5, 10.5],
		[139, 31.5, 7.5],
		[127, 29.5, 6.5],
		[114.5, 33, 7.5],
		[106, 42, 8],
		[104, 53, 7],
		[109, 64, 5.5],
		[117, 75, 5],
		[126, 83, 5.5],
		[138, 88.5, 6],
		[150, 94, 8],
		[157.5, 101.5, 11],
		[159.5, 110.5, 12],
		[156, 119, 9.5],
		[147, 124, 6.5],
		[135, 123.5, 5.5],
		[123, 120, 5.5],
		[113.5, 118, 6.5],
		[106.5, 121.5, 8.5],
		[101.5, 130, 11],
		[100, 143, 12.5],
		[103, 156, 11],
		[110.5, 165.5, 8.5],
		[121, 171, 7],
		[133, 171, 7],
		[143, 167, 6.5],
		[149.5, 161.5, 4.5]
	]
];

/** Where the sign begins and ends, and the line its first foot stands on. */
const [LEFT, RIGHT, BASELINE] = [12.6, 165.5, 133];
/** So that the sign stands as high as the figures beside it. */
const SCALE = 6.5;
const SIDE = 40;
/** Corners where strokes join are rounded off by this much. */
const SOFT = 0.45;
/** Clipper counts in whole numbers. */
const UNIT = 100;

type Pen = [x: number, y: number, width: number];
type Ring = { X: number; Y: number }[];
const { Clipper, ClipperOffset, ClipType, EndType, JoinType, PolyFillType, PolyType } = clipper;

const at = (x: number, y: number) => ({ X: Math.round(x * UNIT), Y: Math.round(y * UNIT) });

/** Points between, on a smooth curve through them (Catmull–Rom). */
function smooth(pens: Pen[], n = 14): Pen[] {
	const pen = (i: number) => pens[Math.max(0, Math.min(pens.length - 1, i))]!;
	const out = pens.slice(1).flatMap((_, i) =>
		Array.from({ length: n }, (_, step) => {
			const t = step / n;
			const along = (k: 0 | 1 | 2) => {
				const [a, b, c, d] = [pen(i - 1)[k], pen(i)[k], pen(i + 1)[k], pen(i + 2)[k]];
				return (
					0.5 *
					(2 * b +
						(c - a) * t +
						(2 * a - 5 * b + 4 * c - d) * t * t +
						(3 * b - a - 3 * c + d) * t ** 3)
				);
			};
			return [along(0), along(1), along(2)] as Pen;
		})
	);
	return [...out, pens.at(-1)!];
}

/** Each ring moved out (or in) by `by`. */
function offset(rings: Ring[], by: number): Ring[] {
	const mover = new ClipperOffset(2, 2);
	mover.AddPaths(rings, JoinType.jtRound, EndType.etClosedPolygon);
	const out: Ring[] = [];
	mover.Execute(out, by * UNIT);
	return out;
}

export function danishMark(): { path: Path; advance: number } {
	const all = new Clipper();
	const add = (ring: Ring) =>
		all.AddPaths([Clipper.Area(ring) >= 0 ? ring : ring.reverse()], PolyType.ptSubject, true);
	for (const pens of STROKES.map((stroke) => smooth(stroke)))
		pens.forEach(([x, y, width], i) => {
			add(
				Array.from({ length: 32 }, (_, k) => {
					const turn = (k / 16) * Math.PI;
					return at(x + (width / 2) * Math.cos(turn), y + (width / 2) * Math.sin(turn));
				})
			);
			const next = pens[i + 1];
			if (!next) return;
			const [dx, dy] = [next[0] - x, next[1] - y];
			const far = Math.hypot(dx, dy);
			const [nx, ny] = [-dy / far / 2, dx / far / 2];
			add([
				at(x + nx * width, y + ny * width),
				at(next[0] + nx * next[2], next[1] + ny * next[2]),
				at(next[0] - nx * next[2], next[1] - ny * next[2]),
				at(x - nx * width, y - ny * width)
			]);
		});
	const joined: Ring[] = [];
	all.Execute(ClipType.ctUnion, joined, PolyFillType.pftNonZero, PolyFillType.pftNonZero);
	// Out, in past where it was, and out again: notches fill and burrs go, and the rest stays.
	const soft = offset(offset(offset(joined, SOFT), -2 * SOFT), SOFT);
	const path = new opentype.Path();
	for (const ring of Clipper.CleanPolygons(soft, 0.03 * UNIT)) {
		if (ring.length < 3) continue;
		ring.forEach(({ X, Y }, i) => {
			const [x, y] = [(X / UNIT - LEFT) * SCALE + SIDE, (BASELINE - Y / UNIT) * SCALE];
			if (i) path.lineTo(x, y);
			else path.moveTo(x, y);
		});
		path.closePath();
	}
	return { path, advance: Math.round((RIGHT - LEFT) * SCALE + 2 * SIDE) };
}
