/**
 * The Danish mark's sign as a Copenhagen printer cast it, for the app's own font (derived-glyphs.ts), after
 * En ny Regnekonstis Bog (1576), archive.org/details/den-kbd-pil-130018149983-001, image 113, which has the
 * same piece of type five times. The five were laid over each other and averaged, which takes out the
 * blots and the paper's grain.
 *
 * It is drawn by hand over the two sharpest of the five, since an outline of the averaged ink blurs the
 * strokes together. The "m" is as a flat nib writes it: straight downstrokes with slanting feet, and
 * hairlines that run on from the cut of each foot to the next peak. The swoop is read as an S in one
 * line, with the spine unbroken from the top of the loop into the hook (the user's choices, 2027-01-01).
 * The spine thins on its way down from the loop, as in the print, and swells again in the hook's bowl.
 *
 * All in the scan's pixels, y down.
 */
import clipper from 'clipper-lib';
import opentype, { type Path } from 'opentype.js';

/** The "m", as an outline in SVG's commands. */
const LETTER = `
	M13.4 86.4
	C11.4 81 12.2 74.5 16.2 70.4
	C19.6 66.6 25.6 65 30 67.2
	C34 69.2 35.6 74 36.3 79.5
	Q37.6 91 39.6 103.6
	Q48.5 83.5 60.6 58.6
	L64 60.4
	Q66.6 80 71.6 99
	Q77 84.5 84 67.8
	L87.2 69.4
	Q97.5 83.8 109.6 97.6
	L112.4 101.5
	L106.4 115.6
	L102.6 116.4
	Q93.5 107.5 82.4 97.4
	Q76.6 110.5 67.6 127
	L63.4 126.4
	Q59.6 109.5 55 91.6
	Q43.6 110.5 33 135.6
	L28.4 135.4
	Q23.4 112 21.6 90
	C21.4 85.4 20.8 81.6 19.2 81
	C17.6 80.6 16.6 83.4 16.4 87.2
	Z
`;

/**
 * The swoop, as one stroke: points of its middle, and its width there. From the spine round the bowl, up
 * through the crossing and over the loop, then down through the crossing again into the hook.
 */
const SWOOP: Pen[] = [
	[108, 117, 6],
	[122, 120.3, 6.2],
	[135, 123.8, 6.2],
	[147, 124.2, 7.2],
	[155.8, 119, 9.5],
	[159.5, 110.5, 11.5],
	[157.5, 101.5, 10.8],
	[150, 94, 8],
	[138, 88.5, 6.2],
	[126, 83, 5.8],
	[117, 75, 5.6],
	[109, 64, 6],
	[104, 53, 7.2],
	[106, 42, 8.2],
	[114.5, 33, 7.5],
	[127, 29.5, 7],
	[139, 31.5, 8.2],
	[148.7, 38.8, 10.6],
	[152.8, 50.3, 11.6],
	[148.6, 62.8, 9.2],
	[138, 74.2, 6.7],
	[126, 84.8, 5.6],
	[115.3, 96.3, 5.4],
	[107.4, 109, 5.7],
	[102, 123, 6.7],
	[99.4, 138, 8.7],
	[101, 152, 9.9],
	[107.8, 163.8, 9.5],
	[118.8, 170.6, 8.4],
	[131, 171.2, 7.3],
	[142, 167.2, 6.4],
	[149.5, 162, 4.6]
];

/** Where the sign begins and ends, and the line its first foot stands on. */
const [LEFT, RIGHT, BASELINE] = [12.2, 164.5, 133];
/** So that the sign stands as high as the figures beside it. */
const SCALE = 6.5;
const SIDE = 40;
/** Corners where strokes join are rounded off by this much. */
const SOFT = 0.35;
/** Clipper counts in whole numbers. */
const UNIT = 100;

export type Pen = [x: number, y: number, width: number];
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

/** The corners and curves of an outline in M, L, Q and C commands, as points. */
function points(outline: string, n = 12): [number, number][] {
	const out: [number, number][] = [];
	for (const [, command, rest] of outline.matchAll(/([MLQC])([^MLQCZ]*)/g)) {
		const xs = rest!.trim().split(/\s+/).map(Number);
		const given = xs.flatMap((x, i): [number, number][] => (i % 2 ? [] : [[x, xs[i + 1]!]]));
		if (command === 'M' || command === 'L') {
			out.push(...given);
			continue;
		}
		const all = [out.at(-1)!, ...given];
		for (let step = 1; step <= n; step++) {
			const t = step / n;
			// De Casteljau: points between, until one is left.
			let level = all;
			while (level.length > 1)
				level = level
					.slice(1)
					.map(([x, y], i) => [level[i]![0] * (1 - t) + x * t, level[i]![1] * (1 - t) + y * t]);
			out.push(level[0]!);
		}
	}
	return out;
}

/** The round nib at one place. */
const disc = ([x, y, width]: Pen, n = 48) =>
	Array.from({ length: n }, (_, k) => {
		const turn = (k / n) * 2 * Math.PI;
		return at(x + (width / 2) * Math.cos(turn), y + (width / 2) * Math.sin(turn));
	});

/** The smallest outline with no hollows around `ring`'s points. */
function around(ring: Ring): Ring {
	const sorted = ring.toSorted((a, b) => a.X - b.X || a.Y - b.Y);
	const half = (points: Ring) => {
		const out: Ring = [];
		for (const p of points) {
			for (let n = out.length; n > 1; n = out.length) {
				const [a, b] = [out[n - 2]!, out[n - 1]!];
				if ((b.X - a.X) * (p.Y - a.Y) - (b.Y - a.Y) * (p.X - a.X) > 0) break;
				out.pop();
			}
			out.push(p);
		}
		return out.slice(0, -1);
	};
	return [...half(sorted), ...half(sorted.toReversed())];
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
	return inked([points(LETTER)], SWOOP, {
		left: LEFT,
		right: RIGHT,
		baseline: BASELINE,
		scale: SCALE,
		side: SIDE,
		soft: SOFT
	});
}

/** Where a drawing lies in its picture, and how large it becomes in the font. */
interface Frame {
	left: number;
	right: number;
	baseline: number;
	scale: number;
	side: number;
	/** How far corners where strokes join are rounded off. */
	soft: number;
}

/** Outlines and one pen stroke, joined into one drawing for the font. */
export function inked(
	outlines: [number, number][][],
	stroke: Pen[],
	frame: Frame
): { path: Path; advance: number } {
	const { left, right, baseline, scale, side, soft: by } = frame;
	const all = new Clipper();
	const add = (ring: Ring) =>
		all.AddPaths([Clipper.Area(ring) >= 0 ? ring : ring.reverse()], PolyType.ptSubject, true);
	for (const outline of outlines) add(outline.map(([x, y]) => at(x, y)));
	// A round nib from each point to the next: the outline around both of its places.
	const pens = smooth(stroke);
	pens.slice(1).forEach((to, i) => add(around([...disc(pens[i]!), ...disc(to)])));
	const joined: Ring[] = [];
	all.Execute(ClipType.ctUnion, joined, PolyFillType.pftNonZero, PolyFillType.pftNonZero);
	// Out, in past where it was, and out again: notches fill and burrs go, and the rest stays.
	const soft = offset(offset(offset(joined, by), -2 * by), by);
	const path = new opentype.Path();
	for (const ring of Clipper.CleanPolygons(soft, 0.03 * UNIT)) {
		if (ring.length < 3) continue;
		ring.forEach(({ X, Y }, i) => {
			const [x, y] = [(X / UNIT - left) * scale + side, (baseline - Y / UNIT) * scale];
			if (i) path.lineTo(x, y);
			else path.moveTo(x, y);
		});
		path.closePath();
	}
	return { path, advance: Math.round((right - left) * scale + 2 * side) };
}
