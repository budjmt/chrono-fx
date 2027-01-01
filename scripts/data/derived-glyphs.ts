/**
 * Currency signs drawn to match the app's sans (IBM Plex Sans, weight 600 as in amounts), where
 * fonts lack them or draw them otherwise (src/lib/styles/fonts.css):
 *
 * - `$` as the cifrão: Plex's S with two vertical strokes through it, as the escudos are printed
 *   (used only for them: Currency.drawn);
 * - `₵` (U+20B5): Plex's C with a vertical stroke, Ghana's form ("GH₵"; Unicode's NamesList
 *   allows "C with a short vertical stroke");
 * - the old Israeli shekel's sign, never encoded in Unicode, as a ligature of "IS" (its usual
 *   written form), so the text stays "IS" when copied. Drawn from the public-domain
 *   reconstruction on Wikimedia Commons, "Old Sheqel sign.svg";
 * - a load of cacao with the bean on it, after the Aztec tribute lists (Matrícula de Tributos), for
 *   🫘 (U+1FAD8, beans), as Unicode has no Aztec glyphs (cacaoLoad);
 * - a sable skin, for 🐾 (U+1F43E, paw prints), as Unicode has no sable (sableSkin);
 * - Lübeck's mark, as a ligature of "Mk." (how the city's printers wrote it in letters), as Unicode has
 *   no character for the city's own joined sign, so the text stays "Mk." when copied (lubeckMark);
 * - the cowrie's character 貝 (U+8C9D) as Western Zhou bronzes write it, from the public-domain drawing on
 *   Wikimedia Commons, "貝-bronze.svg" (zhouCowrie);
 * - Ether's sign, for ⟠ (U+27E0), as Unicode has no character for it (etherSign);
 * - the deben's 𓄲𓈖 stacked as one group, for 𓄲 + VERTICAL JOINER + 𓈖 (debenGroup).
 *
 * Run: `pnpm fonts:derived` (writes src/lib/assets/fonts/derived.woff2).
 */
import { readFileSync, writeFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import clipper from 'clipper-lib';
import opentype, { type Path } from 'opentype.js';
import subsetFont from 'subset-font';
import { commonsOriginal } from './sources/wikimedia.js';

const require = createRequire(import.meta.url);
const root = resolve(dirname(fileURLToPath(import.meta.url)), '../..');
export const DERIVED_FONT_PATH = resolve(root, 'src/lib/assets/fonts/derived.woff2');
const PLEX =
	require.resolve('@fontsource-variable/ibm-plex-sans/files/ibm-plex-sans-latin-standard-normal.woff2');
export const OLD_SHEQEL_FILE = 'Old Sheqel sign.svg';
export const ZHOU_COWRIE_FILE = '貝-bronze.svg';
const HIEROGLYPHS = resolve(root, 'src/lib/assets/fonts/signs-hieroglyphs.woff2');

type Cmd = {
	type: string;
	x?: number;
	y?: number;
	x1?: number;
	y1?: number;
	x2?: number;
	y2?: number;
};

type Pt = [number, number];
/** A line, quadratic or cubic, as its 2, 3 or 4 points. */
type Curve = Pt[];
const lerp = (a: Pt, b: Pt, t: number): Pt => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];
/** Both halves of `c` at `t` (de Casteljau). */
function split(c: Curve, t: number): [Curve, Curve] {
	const [left, right]: [Pt[], Pt[]] = [[], []];
	for (let pts = c; pts.length; pts = pts.slice(1).map((p, i) => lerp(pts[i]!, p, t))) {
		left.push(pts[0]!);
		right.unshift(pts.at(-1)!);
	}
	return [left, right];
}
const pointAt = (c: Curve, t: number) => split(c, t)[1][0]!;

function curvesOf(path: Path): Curve[] {
	const out: Curve[] = [];
	let [start, at]: [Pt, Pt] = [
		[0, 0],
		[0, 0]
	];
	for (const c of path.commands as Cmd[]) {
		if (c.type === 'M') start = at = [c.x!, c.y!];
		else {
			const end: Pt = c.type === 'Z' ? start : [c.x!, c.y!];
			const curve: Curve = [at];
			if (c.x1 !== undefined) curve.push([c.x1, c.y1!]);
			if (c.x2 !== undefined) curve.push([c.x2, c.y2!]);
			curve.push(end);
			if (curve.length > 2 || at[0] !== end[0] || at[1] !== end[1]) out.push(curve);
			at = end;
		}
	}
	return out;
}

/** The pieces of `c` between its crossings of the vertical line at `x`. */
function cutAt(c: Curve, x: number): Curve[] {
	const STEPS = 64;
	for (let i = 0; i < STEPS; i++) {
		let [a, b] = [i / STEPS, (i + 1) / STEPS];
		const below = pointAt(c, a)[0] < x;
		if (below === pointAt(c, b)[0] < x) continue;
		for (let n = 0; n < 40; n++) {
			const m = (a + b) / 2;
			if (pointAt(c, m)[0] < x === below) a = m;
			else b = m;
		}
		// At an end: nothing to cut (a piece made by an earlier cut starts on the line).
		if (b < 1e-6 || b > 1 - 1e-6) continue;
		const [left, right] = split(c, b);
		const y = left.at(-1)![1];
		left[left.length - 1] = right[0] = [x, y];
		return [left, ...cutAt(right, x)];
	}
	return [c];
}

/**
 * `path` and a vertical bar through it as one outline. Not a bar laid over the letter: Firefox on
 * Windows leaves holes where a glyph's contours overlap, at the sizes of text. The bar's ends
 * must be clear of the outline (outside the letter, or within its stroke), and its sides must not run along an edge of it.
 */
function withBar(path: Path, x: number, width: number, y0: number, y1: number): Path {
	const [x0, x1] = [x - width / 2, x + width / 2];
	const pieces = curvesOf(path).flatMap((c) => cutAt(c, x0).flatMap((p) => cutAt(p, x1)));
	const area = pieces.reduce((sum, c) => {
		const [a, b] = [c[0]!, c.at(-1)!];
		return sum + a[0] * b[1] - b[0] * a[1];
	}, 0);
	// The letter's outline, but for what the bar covers.
	const kept = pieces.filter((c) => {
		const [mx, my] = pointAt(c, 0.5);
		return !(mx > x0 && mx < x1 && my > y0 && my < y1);
	});
	// The bar's outline, but for what the letter covers: along a side, inside alternates with
	// outside at each crossing.
	const crossings = (side: number) =>
		pieces
			.filter((c) => c[0]![0] === side && c.at(-1)![0] !== side)
			.concat(pieces.filter((c) => c[0]![0] !== side && c.at(-1)![0] === side))
			.map((c) => (c[0]![0] === side ? c[0]![1] : c.at(-1)![1]))
			.filter((y, i, all) => all.indexOf(y) === i)
			.sort((a, b) => a - b);
	const bar: Curve[] = [];
	const sides = [x0, x1].map((side) => {
		const ys = crossings(side);
		const inside = (y: number) => ys.filter((v) => v < y).length % 2 === 1;
		const stops = [y0, ...ys.filter((y) => y > y0 && y < y1), y1];
		for (let i = 1; i < stops.length; i++) {
			const [a, b]: [Pt, Pt] = [
				[side, stops[i - 1]!],
				[side, stops[i]!]
			];
			if (!inside((a[1] + b[1]) / 2)) bar.push(side === x1 ? [a, b] : [b, a]);
		}
		return inside;
	});
	if (!sides[0]!(y0))
		bar.push([
			[x0, y0],
			[x1, y0]
		]);
	if (!sides[0]!(y1))
		bar.push([
			[x1, y1],
			[x0, y1]
		]);
	// Wound like the letter (above: anticlockwise), so the two outlines join end to start.
	const rest = [...kept, ...(area > 0 ? bar : bar.map((c) => c.toReversed()))];
	const out = new opentype.Path();
	while (rest.length) {
		const first = rest.shift()!;
		out.moveTo(...first[0]!);
		for (let c = first; ;) {
			const end = c.at(-1)!;
			const [p, q] = [c[1]!, c[2]!];
			if (c.length === 2) out.lineTo(...end);
			else if (c.length === 3) out.quadraticCurveTo(...p, ...end);
			else out.curveTo(...p, ...q, ...end);
			if (Math.hypot(end[0] - first[0]![0], end[1] - first[0]![1]) < 1e-3) break;
			const next = rest.findIndex((n) => Math.hypot(n[0]![0] - end[0], n[0]![1] - end[1]) < 1e-3);
			if (next < 0) throw new Error(`The bar at ${x} doesn't join the letter at ${end.join(', ')}`);
			c = rest.splice(next, 1)[0]!;
		}
		out.closePath();
	}
	return out;
}

/** "C" with several curves as one "C" each: opentype.js reads only the first of them. */
const splitCurves = (d: string) =>
	d.replace(/C([^A-Za-z]+)/g, (_, args: string) => {
		const n = args.trim().split(/[\s,]+/);
		return Array.from(
			{ length: n.length / 6 },
			(_, i) => `C ${n.slice(i * 6, i * 6 + 6).join(' ')} `
		).join('');
	});

const copy = (from: Path, to: Path) => {
	for (const c of from.commands as Cmd[]) to.commands.push({ ...c });
};

/**
 * An ellipse as four cubic quarters, anticlockwise (`ccw`) or clockwise, in font units (y up).
 * k = 0.5523 puts the control points where a circle's would be.
 */
function ellipse(path: Path, cx: number, cy: number, rx: number, ry: number, ccw: boolean) {
	const k = 0.5523;
	const [sx, sy] = [rx, ccw ? ry : -ry];
	path.moveTo(cx + sx, cy);
	path.curveTo(cx + sx, cy + sy * k, cx + sx * k, cy + sy, cx, cy + sy);
	path.curveTo(cx - sx * k, cy + sy, cx - sx, cy + sy * k, cx - sx, cy);
	path.curveTo(cx - sx, cy - sy * k, cx - sx * k, cy - sy, cx, cy - sy);
	path.curveTo(cx + sx * k, cy - sy, cx + sx, cy - sy * k, cx + sx, cy);
	path.closePath();
}

/** A closed polygon, turned anticlockwise (filled) or clockwise (a hole). */
function polygon(path: Path, pts: [number, number][], ccw: boolean) {
	let area = 0;
	pts.forEach(([x, y], i) => {
		const [u, v] = pts[(i + 1) % pts.length]!;
		area += x * v - u * y;
	});
	const ring = area > 0 === ccw ? pts : [...pts].reverse();
	path.moveTo(...ring[0]!);
	for (const p of ring.slice(1)) path.lineTo(...p);
	path.closePath();
}

/** A rectangle whose top and bottom corners are rounded by rTop and rBottom. */
function roundedBox(
	path: Path,
	[x0, y0, x1, y1]: [number, number, number, number],
	rTop: number,
	rBottom: number,
	ccw: boolean
) {
	// Drawn anticlockwise; mirrored left to right, the same box runs clockwise.
	const X = (x: number) => (ccw ? x : x0 + x1 - x);
	const k = 0.5523;
	const [t, b] = [rTop, rBottom];
	path.moveTo(X(x0 + b), y0);
	path.lineTo(X(x1 - b), y0);
	if (b) path.curveTo(X(x1 - b + b * k), y0, X(x1), y0 + b - b * k, X(x1), y0 + b);
	path.lineTo(X(x1), y1 - t);
	if (t) path.curveTo(X(x1), y1 - t + t * k, X(x1 - t + t * k), y1, X(x1 - t), y1);
	path.lineTo(X(x0 + t), y1);
	if (t) path.curveTo(X(x0 + t - t * k), y1, X(x0), y1 - t + t * k, X(x0), y1 - t);
	path.lineTo(X(x0), y0 + b);
	if (b) path.curveTo(X(x0), y0 + b - b * k, X(x0 + b - b * k), y0, X(x0 + b), y0);
	path.closePath();
}

/**
 * The cacao bean as the Aztec tribute lists draw it (Matrícula de Tributos, sheet 25): an oval
 * split by three strokes that meet near its middle, to the top, the bottom and the right. Here a
 * ring and the three strokes as one outline, stopping short of the ring so nothing overlaps.
 */
function cacaoBean(path: Path, cx: number, cy: number, rx: number, ry: number) {
	const [RING, HALF, GAP] = [24, 12, 9];
	ellipse(path, cx, cy, rx, ry, true);
	const [ix, iy] = [rx - RING, ry - RING];
	ellipse(path, cx, cy, ix, iy, false);
	const J: [number, number] = [cx - 0.12 * ix, cy - 0.08 * iy];
	const inside = ([x, y]: [number, number]) =>
		((x - cx) / (ix - GAP)) ** 2 + ((y - cy) / (iy - GAP)) ** 2 <= 1;
	const at = (u: number[], n: number[], t: number, s: number): [number, number] => [
		J[0] + t * u[0]! + s * n[0]!,
		J[1] + t * u[1]! + s * n[1]!
	];
	// Right, top and bottom, anticlockwise; each arm runs as far as its corners stay inside.
	const arms = [8, 100, 262].map((deg) => {
		const a = (deg * Math.PI) / 180;
		const u = [Math.cos(a), Math.sin(a)];
		const n = [-u[1]!, u[0]!];
		let L = 0;
		while (inside(at(u, n, L + 1, -HALF)) && inside(at(u, n, L + 1, HALF))) L++;
		return { u, n, L };
	});
	const pts: [number, number][] = [];
	arms.forEach(({ u, n, L }, i) => {
		pts.push(at(u, n, L, -HALF), at(u, n, L, HALF));
		// Where this arm's left edge meets the next arm's right edge.
		const next = arms[(i + 1) % arms.length]!;
		const p = at(u, n, 0, HALF);
		const q = at(next.u, next.n, 0, -HALF);
		const det = -u[0]! * next.u[1]! + u[1]! * next.u[0]!;
		const t = (-(q[0] - p[0]) * next.u[1]! + (q[1] - p[1]) * next.u[0]!) / det;
		pts.push([p[0] + t * u[0]!, p[1] + t * u[1]!]);
	});
	polygon(path, pts, true);
}

/**
 * The cacao bean on its load, as the Aztec tribute lists draw a load of cacao (Matrícula de
 * Tributos, sheet 25, “Carga de Cacao”; the Codex Mendoza copies it): a bale with rounded ends,
 * tied round with two bands, woven in herringbone, with the bean on its middle. Drawn here after
 * that page, not traced. The bale is one outline with three openings (the bands are what is left
 * between them); the weave is rows of chevrons in each opening, round the bean in the middle one,
 * and nothing touches.
 */
function cacaoLoad(): Path {
	const path = new opentype.Path();
	const [X0, X1, Y0, Y1, R, B, BAND] = [70, 530, 0, 720, 150, 44, 36];
	roundedBox(path, [X0, Y0, X1, Y1], R, R, true);
	const [x0, x1] = [X0 + B, X1 - B];
	const r = R - B;
	const [lo, hi] = [222, 498]; // the bands' inner edges
	const top: [number, number, number, number] = [x0, hi + BAND, x1, Y1 - B];
	const bottom: [number, number, number, number] = [x0, Y0 + B, x1, lo - BAND];
	roundedBox(path, top, r, 0, false);
	roundedBox(path, [x0, lo, x1, hi], 0, 0, false);
	roundedBox(path, bottom, 0, r, false);
	// The weave: rows of chevrons pointing down, kept clear of the openings' edges and the bean.
	const weave = ([a, b, c, d]: [number, number, number, number], cols: number, rows: number) => {
		const PAD = 16;
		const [w, h] = [(c - a - 2 * PAD) / cols, (d - b - 2 * PAD) / rows];
		const T = Math.min(18, w * 0.3); // narrow chevrons get thinner strokes, so they stay open
		for (let j = 0; j < rows; j++)
			for (let i = 0; i < cols; i++) {
				const [l, rr] = [a + PAD + i * w + 5, a + PAD + (i + 1) * w - 5];
				const [yTip, yTop] = [b + PAD + j * h + 4, b + PAD + (j + 1) * h - 4];
				const m = (l + rr) / 2;
				polygon(
					path,
					[
						[l, yTop],
						[m, yTip],
						[rr, yTop],
						[rr - T, yTop],
						[m, yTip + T * 1.8],
						[l + T, yTop]
					],
					true
				);
			}
	};
	const [beanX, beanY, beanRx, beanRy] = [(x0 + x1) / 2, (lo + hi) / 2, 86, 122];
	weave([top[0] + 30, top[1], top[2] - 30, top[3]], 3, 2);
	weave([bottom[0] + 30, bottom[1], bottom[2] - 30, bottom[3]], 3, 2);
	weave([x0, lo, beanX - beanRx - 6, hi], 1, 3);
	weave([beanX + beanRx + 6, lo, x1, hi], 1, 3);
	cacaoBean(path, beanX, beanY, beanRx, beanRy);
	return path;
}

/**
 * A sable skin, the money of the Sibir khanate: a dark pelt laid flat, with its ears, short legs and
 * bushy tail. Its right half is listed from the snout to the tail's tip and mirrored; a smooth curve
 * runs through the points. Three slits part the hairs of the tail. Drawn for this app.
 */
function sableSkin(): Path {
	const path = new opentype.Path();
	// Wider than it is drawn, and as tall as Noto's pictographs beside it.
	const [KX, KY, MID, UP] = [1.4, 1.15, 310, -60];
	const at = ([x, y]: Pt): Pt => [MID + x * KX, UP + y * KY];
	const half: Pt[] = [
		...([
			[0, 770],
			[26, 752],
			[48, 715],
			[92, 748],
			[114, 708],
			[84, 660],
			[88, 628]
		] as Pt[]),
		...([
			[150, 590],
			[186, 540],
			[168, 512],
			[120, 524],
			[108, 470],
			[108, 390]
		] as Pt[]),
		...([
			[120, 310],
			[142, 262],
			[184, 212],
			[172, 180],
			[132, 196],
			[82, 222]
		] as Pt[]),
		...([
			[40, 222],
			[72, 170],
			[92, 90],
			[78, 10],
			[36, -50],
			[0, -72]
		] as Pt[])
	];
	// Anticlockwise from the snout: down the left side, then up the right.
	const left = half.slice(1, -1).map(([x, y]): Pt => [-x, y]);
	const ring = [half[0]!, ...left, ...half.slice(1).reverse()].map(at);
	const p = (i: number) => ring[(i + ring.length) % ring.length]!;
	path.moveTo(...p(0));
	ring.forEach((b, i) => {
		const [a, c, d] = [p(i - 1), p(i + 1), p(i + 2)];
		path.curveTo(
			b[0] + (c[0] - a[0]) / 6,
			b[1] + (c[1] - a[1]) / 6,
			c[0] - (d[0] - b[0]) / 6,
			c[1] - (d[1] - b[1]) / 6,
			...c
		);
	});
	path.closePath();
	const slits: [Pt, Pt][] = [
		[
			[0, 160],
			[0, 10]
		],
		[
			[-32, 130],
			[-24, 70]
		],
		[
			[32, 130],
			[24, 70]
		]
	];
	for (const [[x0, y0], [x1, y1]] of slits)
		polygon(
			path,
			(
				[
					[x0 - 7, y0],
					[x0 + 7, y0],
					[x1 + 7, y1],
					[x1 - 7, y1]
				] as Pt[]
			).map(at),
			false
		);
	return path;
}

/** `path` scaled by `k` and moved by (dx, dy), as a new path. */
function placed(path: Path, k: number, dx: number, dy: number): Path {
	const out = new opentype.Path();
	for (const c of path.commands as Cmd[]) {
		const t = { ...c };
		for (const [x, y] of [
			['x', 'y'],
			['x1', 'y1'],
			['x2', 'y2']
		] as const)
			if (t[x] !== undefined) {
				t[x] = t[x]! * k + dx;
				t[y] = t[y]! * k + dy;
			}
		out.commands.push(t as never);
	}
	return out;
}

/**
 * The deben's dbn as one group, the intestine (F 46) over water (N 35), as hieroglyphs stack in
 * a square: Noto Sans Egyptian Hieroglyphs' two signs (the app's subset), scaled to the same
 * width, water on the baseline. Unicode writes the stacking with VERTICAL JOINER (U+13430),
 * which Noto's font does not lay out, so the app's font draws the group as a ligature.
 */
async function debenGroup(): Promise<{ path: Path; advance: number }> {
	const src = await subsetFont(readFileSync(HIEROGLYPHS), '\u{13132}\u{13216}', {
		targetFormat: 'truetype'
	});
	const eg = opentype.parse(src.buffer.slice(src.byteOffset, src.byteOffset + src.byteLength));
	const [K, GAP, SIDE] = [1.05, 100, 40]; // about the digits' height
	const path = new opentype.Path();
	let top = 0;
	for (const [ch, at] of [
		['\u{13216}', 0],
		['\u{13132}', null]
	] as const) {
		const g = eg.charToGlyph(ch);
		const b = g.getBoundingBox();
		const y = at ?? top + GAP;
		for (const c of placed(g.path, K, SIDE - b.x1 * K, y - b.y1 * K).commands)
			path.commands.push(c);
		top = y + (b.y2 - b.y1) * K;
	}
	const widest = Math.max(
		...['\u{13132}', '\u{13216}'].map((ch) => {
			const b = eg.charToGlyph(ch).getBoundingBox();
			return (b.x2 - b.x1) * K;
		})
	);
	return { path, advance: Math.round(widest + 2 * SIDE) };
}

/**
 * The Ethereum symbol in one colour, a kite over a chevron, in the proportions of the figure in the
 * proposal to encode it (Unicode L2/24-023, p. 1). The gap is a little wider, to show in small text.
 */
function etherSign(): Path {
	const path = new opentype.Path();
	const [L, M, R] = [40, 292, 544];
	for (const shape of [
		[
			[M, 760],
			[R, 350],
			[M, 205],
			[L, 350]
		],
		[
			[M, 138],
			[R, 283],
			[M, -60],
			[L, 283]
		]
	] as Pt[][]) {
		shape.forEach(([x, y], i) => (i ? path.lineTo(x, y) : path.moveTo(x, y)));
		path.closePath();
	}
	return path;
}

/**
 * Lübeck's sign for its mark, as the city's printers set it before "ß" for the schilling: a bar along the
 * baseline, then in one stroke from its right end up a thin diagonal, round a small loop, down a heavy
 * slanted stem, round the foot and up a thin line. The character is the "old flourish mark sign" of the
 * Medieval Unicode Font Initiative (U+F2F1, private use), which Cardo and Junicode have, with wide loops and a light stem.
 * This is the city's own cut: the strokes were fitted to the three on pp. 80–81 of Geschichte der
 * lübeckischen Gesellschaft (1859), averaged, with the thin ones
 * lighter, as the scan's blur swells them. They are joined into one outline, as overlapping ones leave
 * holes (withBar).
 */
function lubeckMark(): Path {
	// In the scan's pixels, y down: a point of the stroke's middle, and its width there.
	type Pen = [x: number, y: number, width: number];
	const bar: Pen[] = [
		[126, 381, 15],
		[322, 380, 16]
	];
	const flourish: Pen[] = [
		[324, 376, 16],
		[285, 304, 15],
		[245, 234, 16],
		[226, 208, 18],
		[211, 186, 17],
		[229, 174, 17],
		[250, 189, 31],
		[236, 248, 40],
		[212, 349, 45],
		[197, 424, 37],
		[224, 455, 25],
		[256, 425, 18],
		[283, 322, 17],
		[319, 184, 16]
	];
	/** The loop's opening. */
	const eye = { at: [229, 191], across: 9.5, down: 10.5 };
	const [LEFT, BASELINE, K, SIDE, SCALE] = [126, 386, 3.2, 40, 1000];
	/** Points between, on a smooth curve through them (Catmull–Rom). */
	const smooth = (pens: Pen[], n = 16): Pen[] => {
		const at = (i: number) => pens[Math.max(0, Math.min(pens.length - 1, i))]!;
		const out = pens.slice(1).flatMap((_, i) =>
			Array.from({ length: n }, (_, step) => {
				const s = step / n;
				const [a, b, c, d] = [at(i - 1), at(i), at(i + 1), at(i + 2)];
				return [0, 1, 2].map(
					(j) =>
						0.5 *
						(2 * b[j]! +
							(c[j]! - a[j]!) * s +
							(2 * a[j]! - 5 * b[j]! + 4 * c[j]! - d[j]!) * s * s +
							(3 * b[j]! - a[j]! - 3 * c[j]! + d[j]!) * s ** 3)
				) as Pen;
			})
		);
		return [...out, pens.at(-1)!];
	};
	const point = (x: number, y: number) => ({
		X: Math.round(((x - LEFT) * K + SIDE) * SCALE),
		Y: Math.round((BASELINE - y) * K * SCALE)
	});
	const round = (x: number, y: number, across: number, down: number) =>
		Array.from({ length: 40 }, (_, i) => {
			const turn = (i / 40) * 2 * Math.PI;
			return point(x + across * Math.cos(turn), y + down * Math.sin(turn));
		});
	const { Clipper, PolyFillType, PolyType, ClipType } = clipper;
	type Ring = { X: number; Y: number }[];
	const all = new Clipper();
	const add = (ring: Ring) =>
		all.AddPaths([Clipper.Area(ring) >= 0 ? ring : ring.reverse()], PolyType.ptSubject, true);
	for (const pens of [bar, smooth(flourish)])
		pens.forEach(([x, y, width], i) => {
			// Cut straight at both ends of the sign, and rounded where a stroke turns.
			if (i && i < pens.length - 6) add(round(x, y, width / 2, width / 2));
			const next = pens[i + 1];
			if (!next) return;
			const [dx, dy] = [next[0] - x, next[1] - y];
			const far = Math.hypot(dx, dy);
			const [nx, ny] = [-dy / far / 2, dx / far / 2];
			add([
				point(x + nx * width, y + ny * width),
				point(next[0] + nx * next[2], next[1] + ny * next[2]),
				point(next[0] - nx * next[2], next[1] - ny * next[2]),
				point(x - nx * width, y - ny * width)
			]);
		});
	// The corner where the bar and the diagonal meet.
	add(round(323, 379, 9, 9));
	const strokes: Ring[] = [];
	all.Execute(ClipType.ctUnion, strokes, PolyFillType.pftNonZero, PolyFillType.pftNonZero);
	const open = new Clipper();
	open.AddPaths(strokes, PolyType.ptSubject, true);
	open.AddPaths([round(eye.at[0]!, eye.at[1]!, eye.across, eye.down)], PolyType.ptClip, true);
	const joined: Ring[] = [];
	open.Execute(ClipType.ctDifference, joined, PolyFillType.pftNonZero, PolyFillType.pftNonZero);
	const path = new opentype.Path();
	for (const ring of Clipper.CleanPolygons(joined, 0.12 * SCALE)) {
		if (ring.length < 3) continue;
		ring.forEach(({ X, Y }, i) => {
			if (i) path.lineTo(X / SCALE, Y / SCALE);
			else path.moveTo(X / SCALE, Y / SCALE);
		});
		path.closePath();
	}
	return path;
}

/** An SVG path of lines and cubics, relative or not (opentype.js loses its place after a "z"). */
function pathOf(d: string): Path {
	const path = new opentype.Path();
	const SIZE: Record<string, number> = { M: 2, L: 2, H: 1, V: 1, C: 6, Z: 0 };
	let [start, at]: [Pt, Pt] = [
		[0, 0],
		[0, 0]
	];
	for (const [, letter, args] of d.matchAll(/([MLHVCZ])([^MLHVCZ]*)/gi)) {
		const kind = letter!.toUpperCase();
		const n = (args!.match(/-?(?:\d+\.?\d*|\.\d+)(?:e-?\d+)?/gi) ?? []).map(Number);
		if (kind === 'Z') {
			path.closePath();
			at = start;
			continue;
		}
		for (let i = 0; i < n.length; i += SIZE[kind]!) {
			const [ox, oy] = letter === kind ? [0, 0] : at;
			if (kind === 'H') at = [ox + n[i]!, at[1]];
			else if (kind === 'V') at = [at[0], oy + n[i]!];
			else at = [ox + n[i + SIZE[kind]! - 2]!, oy + n[i + SIZE[kind]! - 1]!];
			if (kind === 'M' && !i) path.moveTo(...(start = at));
			else if (kind === 'C')
				path.curveTo(ox + n[i]!, oy + n[i + 1]!, ox + n[i + 2]!, oy + n[i + 3]!, ...at);
			else path.lineTo(...at);
		}
	}
	return path;
}

/** The cowrie as Western Zhou bronzes draw it: the Commons drawing (y down), scaled to a letter's height. */
function zhouCowrie(svg: string): { path: Path; advance: number } {
	const d = /\sd="([^"]+)"/.exec(svg)?.[1];
	if (!d) throw new Error(`${ZHOU_COWRIE_FILE}: no path`);
	const raw = pathOf(d);
	const b = new opentype.Glyph({ name: 'raw', advanceWidth: 0, path: raw }).getBoundingBox();
	const [HEIGHT, LOW, SIDE] = [820, -70, 50];
	const k = HEIGHT / (b.y2 - b.y1);
	const path = placed(raw, k, SIDE - b.x1 * k, 0);
	for (const c of path.commands as Cmd[])
		for (const y of ['y', 'y1', 'y2'] as const)
			if (c[y] !== undefined) c[y] = b.y2 * k - c[y]! + LOW;
	return { path, advance: Math.round((b.x2 - b.x1) * k + 2 * SIDE) };
}

export async function buildDerivedFont(
	oldSheqelSvg: string,
	zhouCowrieSvg: string
): Promise<Buffer> {
	const src = await subsetFont(readFileSync(PLEX), 'SCI$', {
		targetFormat: 'truetype',
		variationAxes: { wght: 600 }
	});
	const plex = opentype.parse(src.buffer.slice(src.byteOffset, src.byteOffset + src.byteLength));
	const glyph = (ch: string) => plex.charToGlyph(ch);
	const S = glyph('S');
	const C = glyph('C');
	const I = glyph('I');
	// Strokes lighter than the letters' stems, as Plex's own $ has.
	const [OVER, THIN, STROKE, SIDE] = [84, 50, 74, 24];

	// Cifrão: S with two full strokes, reaching a little above and below it, as $ does.
	const sBox = S.getBoundingBox();
	const shiftedS = () => {
		const path = new opentype.Path();
		copy(S.path, path);
		for (const c of path.commands as Cmd[])
			for (const k of ['x', 'x1', 'x2'] as const) if (c[k] !== undefined) c[k] += SIDE;
		return path;
	};
	let cifrao = shiftedS();
	const mid = (sBox.x1 + sBox.x2) / 2 + SIDE;
	for (const x of [mid - THIN * 1.15, mid + THIN * 1.15])
		cifrao = withBar(cifrao, x, THIN, sBox.y1 - OVER, sBox.y2 + OVER);

	// For badges, about 12px tall (feature ss01), where those strokes are under a pixel wide and
	// smear the S: heavier, wider apart, and only where they stand clear of it.
	let small = shiftedS();
	for (const x of [mid - 90, mid + 90]) {
		small = withBar(small, x, 84, sBox.y1 - 150, sBox.y1 + 50);
		// A hair wider, so its sides don't run along the other's; the font rounds it away.
		small = withBar(small, x, 84.2, sBox.y2 - 50, sBox.y2 + 150);
	}

	// Cedi: C with one upright stroke.
	const cBox = C.getBoundingBox();
	const cedi = withBar(
		C.path,
		(cBox.x1 + cBox.x2) / 2 + 10,
		STROKE,
		cBox.y1 - OVER,
		cBox.y2 + OVER
	);

	// Old shekel: the Commons drawing (85.9 × 22.1 units, y down), scaled to 1250 wide and
	// raised to the middle of the digits' height, as so low a sign would sit under them.
	const d = /\sd="([^"]+)"/.exec(oldSheqelSvg)?.[1];
	if (!d) throw new Error(`${OLD_SHEQEL_FILE}: no path`);
	const raw = opentype.Path.fromSVG(splitCurves(d), { flipY: false });
	const k = 1250 / 85.910157;
	const raise = (S.getBoundingBox().y2 - 22.147726 * k) / 2;
	const sheqel = new opentype.Path();
	for (const c of raw.commands as Cmd[]) {
		const t = { ...c };
		for (const [x, y] of [
			['x', 'y'],
			['x1', 'y1'],
			['x2', 'y2']
		] as const)
			if (t[x] !== undefined) {
				t[x] = t[x]! * k + 40;
				t[y] = (22.147726 - t[y]!) * k + raise;
			}
		sheqel.commands.push(t);
	}

	const deben = await debenGroup();
	const cowrie = zhouCowrie(zhouCowrieSvg);
	const notdef = new opentype.Glyph({
		name: '.notdef',
		advanceWidth: 600,
		path: new opentype.Path()
	});
	const glyphs = [
		notdef,
		new opentype.Glyph({
			name: 'dollar.cifrao',
			unicode: 0x24,
			// Digits stand on both sides of it, and the strokes reach closer to them than the S does.
			advanceWidth: S.advanceWidth! + 2 * SIDE,
			path: cifrao
		}),
		new opentype.Glyph({
			name: 'uni20B5',
			unicode: 0x20b5,
			advanceWidth: C.advanceWidth!,
			path: cedi
		}),
		new opentype.Glyph({
			name: 'I',
			unicode: 0x49,
			advanceWidth: I.advanceWidth!,
			path: I.path
		}),
		new opentype.Glyph({
			name: 'S',
			unicode: 0x53,
			advanceWidth: S.advanceWidth!,
			path: S.path
		}),
		new opentype.Glyph({ name: 'sheqel', advanceWidth: 1330, path: sheqel }),
		new opentype.Glyph({
			name: 'dollar.small',
			advanceWidth: S.advanceWidth! + 2 * SIDE,
			path: small
		}),
		new opentype.Glyph({ name: 'u1FAD8', unicode: 0x1fad8, advanceWidth: 600, path: cacaoLoad() }),
		// The deben: its two signs and the joiner, which the ligature below replaces.
		new opentype.Glyph({
			name: 'u13132',
			unicode: 0x13132,
			advanceWidth: deben.advance,
			path: new opentype.Path()
		}),
		new opentype.Glyph({
			name: 'u13430',
			unicode: 0x13430,
			advanceWidth: 0,
			path: new opentype.Path()
		}),
		new opentype.Glyph({
			name: 'u13216',
			unicode: 0x13216,
			advanceWidth: 0,
			path: new opentype.Path()
		}),
		new opentype.Glyph({ name: 'dbn', advanceWidth: deben.advance, path: deben.path }),
		new opentype.Glyph({ name: 'uni27E0', unicode: 0x27e0, advanceWidth: 584, path: etherSign() }),
		new opentype.Glyph({ name: 'u1F43E', unicode: 0x1f43e, advanceWidth: 620, path: sableSkin() }),
		new opentype.Glyph({ name: 'lubeckMark', advanceWidth: 740, path: lubeckMark() }),
		new opentype.Glyph({
			name: 'uni8C9D',
			unicode: 0x8c9d,
			advanceWidth: cowrie.advance,
			path: cowrie.path
		}),
		// The letters of "Mk.", which the ligature below replaces.
		...['M', 'k', '.'].map((letter) => {
			const { advanceWidth, path } = plex.charToGlyph(letter);
			return new opentype.Glyph({
				name: letter === '.' ? 'period' : letter,
				unicode: letter.codePointAt(0)!,
				advanceWidth: advanceWidth!,
				path
			});
		})
	];
	const font = new opentype.Font({
		familyName: 'Chrono Derived Signs',
		styleName: 'SemiBold',
		unitsPerEm: plex.unitsPerEm,
		ascender: plex.ascender,
		descender: plex.descender,
		glyphs
	});
	// "IS" → the old shekel sign.
	font.substitution.add('liga', { sub: [3, 4], by: 5 });
	font.substitution.add('ss01', { sub: 1, by: 6 });
	// 𓄲, the vertical joiner and 𓈖 → the stacked group.
	font.substitution.add('liga', { sub: [8, 9, 10], by: 11 });
	// "Mk." → Lübeck's mark.
	const at = (name: string) => glyphs.findIndex((g) => g.name === name);
	font.substitution.add('liga', { sub: ['M', 'k', 'period'].map(at), by: at('lubeckMark') });
	const otf = Buffer.from(font.toArrayBuffer());
	return subsetFont(otf, '$₵ISMk.🫘⟠🐾貝\u{13132}\u{13430}\u{13216}', {
		targetFormat: 'woff2',
		keepFeatures: ['liga', 'ss01']
	});
}

if (import.meta.url === `file://${process.argv[1]}`) {
	const svg = (await commonsOriginal(OLD_SHEQEL_FILE)).toString('utf8');
	const cowrie = (await commonsOriginal(ZHOU_COWRIE_FILE)).toString('utf8');
	const font = await buildDerivedFont(svg, cowrie);
	writeFileSync(DERIVED_FONT_PATH, font);
	console.log(`Wrote ${DERIVED_FONT_PATH.replace(root + '/', '')} (${font.length} bytes)`);
}
