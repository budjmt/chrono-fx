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
 * - a load of cacao with the bean on it, as the Aztec tribute lists have it, traced from a drawing of
 *   1923, for 🫘 (U+1FAD8, beans), as Unicode has no Aztec glyphs (cacao-bale.ts);
 * - a sable skin, for 🐾 (U+1F43E, paw prints), as Unicode has no sable (sableSkin);
 * - Lübeck's mark, as a ligature of "Mk." (how the city's printers wrote it in letters), as Unicode has
 *   no character for the city's own joined sign, so the text stays "Mk." when copied (lubeckMark);
 * - the Danish mark, as a ligature of "Marck" (the word as printed in its time), from Junicode, as Unicode
 *   has no character for it (danishMark);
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
import { CACAO_FILE, cacaoBale } from './cacao-bale.js';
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

/** `path` with contours that lie over each other joined (withBar says why), its curves as short lines. */
function united(path: Path): Path {
	const { Clipper, PolyFillType, PolyType, ClipType } = clipper;
	const [STEPS, SCALE] = [10, 100];
	const rings: { X: number; Y: number }[][] = [];
	let end: Pt | undefined;
	for (const c of curvesOf(path)) {
		const from = c[0]!;
		if (!end || end[0] !== from[0] || end[1] !== from[1]) rings.push([]);
		const steps = c.length > 2 ? STEPS : 1;
		for (let i = 0; i < steps; i++) {
			const [x, y] = pointAt(c, i / steps);
			rings.at(-1)!.push({ X: Math.round(x * SCALE), Y: Math.round(y * SCALE) });
		}
		end = c.at(-1)!;
	}
	const all = new Clipper();
	all.AddPaths(rings, PolyType.ptSubject, true);
	const joined: typeof rings = [];
	all.Execute(ClipType.ctUnion, joined, PolyFillType.pftNonZero, PolyFillType.pftNonZero);
	const out = new opentype.Path();
	for (const ring of joined) {
		ring.forEach(({ X, Y }, i) => {
			if (i) out.lineTo(X / SCALE, Y / SCALE);
			else out.moveTo(X / SCALE, Y / SCALE);
		});
		out.closePath();
	}
	return out;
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

/** The traced bale's advance: its own width and a little space on both sides. */
const BALE_WIDTH = 660;
/** The traced load of cacao (cacao-bale.ts), as tall as the digits and a little over, like a pictograph. */
function cacaoLoad(rings: Pt[][]): Path {
	const path = new opentype.Path();
	const all = rings.flat();
	const [xs, ys] = [all.map((p) => p[0]), all.map((p) => p[1])];
	const [HEIGHT, LOW] = [860, -90];
	const bottom = Math.max(...ys);
	const k = HEIGHT / (bottom - Math.min(...ys));
	const mid = (Math.min(...xs) + Math.max(...xs)) / 2;
	for (const ring of rings) {
		ring.forEach(([x, y], i) => {
			const [X, Y] = [BALE_WIDTH / 2 + (x - mid) * k, LOW + (bottom - y) * k];
			if (i) path.lineTo(X, Y);
			else path.moveTo(X, Y);
		});
		path.closePath();
	}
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

/**
 * Junicode Bold's "m" with a looped flourish (version 2.226; SIL Open Font License), the Medieval Unicode
 * Font Initiative's U+F2F2 (private use), in units of a 1000th of the type's size, y up.
 */
const DANISH_MARK =
	'M871 -220C978 -220 1067 -58 1092 -11L1409 -10C1432 -10 1473 26 1473 47C1473 50 1471 53 1467 55' +
	'L1220 211C1244 263 1275 340 1315 441C1316 444 1316 446 1316 448C1316 456 1313 462 1304 462' +
	'C1284 462 1249 435 1242 415C1226 369 1189 283 1172 241L1004 347C1026 402 1038 438 1038 502' +
	'C1038 575 970 661 863 661C804 661 725 597 725 516C725 469 759 399 808 368' +
	'C832 352 871 328 922 296C902 231 856 113 835 68L622 68C614 68 610 71 610 76' +
	'C610 81 613 91 620 113L667 267C676 298 681 325 681 347C681 393 658 416 612 416' +
	'C548 416 483 359 417 244L413 246L415 255C428 300 433 332 433 351C433 395 412 416 369 416' +
	'C305 416 233 337 181 244L176 246L201 330C204 341 206 352 206 363C206 398 191 416 162 416' +
	'C124 416 80 382 25 320C21 315 24 312 32 303C41 293 46 290 51 296C73 322 86 336 94 336' +
	'C102 336 105 333 105 324C105 321 104 313 100 300L7 1C4 -8 20 -13 51 -13C82 -13 99 -9 103 -2' +
	'C140 80 169 145 192 189C219 245 244 279 273 314C294 340 316 363 336 363C344 363 348 357 348 345' +
	'C348 334 341 307 327 261L247 0C243 -11 267 -16 292 -16C315 -16 340 -11 343 -4' +
	'C386 104 424 177 447 218C470 259 493 293 516 321C538 348 551 363 574 363C583 363 587 356 587 343' +
	'C587 330 583 310 575 283L513 82C509 69 507 60 507 43C507 9 522 -13 554 -13L805 -12' +
	'C791 -52 784 -86 784 -116C784 -171 813 -220 871 -220Z' +
	'M945 379C831 452 803 492 803 547C803 568 814 588 834 588C898 588 951 537 951 446' +
	'C951 425 949 403 945 379Z' +
	'M901 68C925 122 953 194 976 258L1137 159C1118 120 1105 96 1089 68Z' +
	'M1146 68C1160 89 1170 108 1182 130L1281 68Z' +
	'M922 -158C880 -158 861 -118 861 -76C861 -58 864 -39 870 -18L1034 -17C1018 -45 952 -158 922 -158Z';

/**
 * The Danish mark's sign, as Junicode has it. A Copenhagen arithmetic of 1576 prints the same sign, an "m"
 * joined to a looped flourish, with a rounder flourish that ends in a curl.
 */
function danishMark(): { path: Path; advance: number } {
	// Junicode's figures (663 high) to the height of Plex's (698).
	const k = 698 / 663;
	return { path: placed(pathOf(DANISH_MARK), k, 20, 0), advance: 1590 };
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
	zhouCowrieSvg: string,
	cacaoDrawing: Buffer
): Promise<Buffer> {
	const src = await subsetFont(readFileSync(PLEX), 'SCI$Mk.arc', {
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
	const bale = await cacaoBale(cacaoDrawing);
	const danish = danishMark();
	const notdef = new opentype.Glyph({
		name: '.notdef',
		advanceWidth: 600,
		path: new opentype.Path()
	});
	/** A letter under a sign, as Plex draws it. */
	const letterOf = (letter: string) => {
		const { advanceWidth, path } = plex.charToGlyph(letter);
		return new opentype.Glyph({
			name: letter === '.' ? 'period' : letter,
			unicode: letter.codePointAt(0)!,
			advanceWidth: advanceWidth!,
			// Plex builds its "a" of contours that overlap.
			path: letter === 'a' ? united(path) : path
		});
	};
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
		new opentype.Glyph({
			name: 'u1FAD8',
			unicode: 0x1fad8,
			advanceWidth: 600,
			path: cacaoLoad(bale.text)
		}),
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
		...['M', 'k', '.'].map(letterOf),
		new opentype.Glyph({
			name: 'cacao.small',
			advanceWidth: BALE_WIDTH,
			path: cacaoLoad(bale.small)
		}),
		// The rest of the letters of "Marck", which the ligature below replaces.
		...['a', 'r', 'c'].map(letterOf),
		new opentype.Glyph({ name: 'danishMark', advanceWidth: danish.advance, path: danish.path })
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
	font.substitution.add('ss01', { sub: 7, by: 19 });
	// 𓄲, the vertical joiner and 𓈖 → the stacked group.
	font.substitution.add('liga', { sub: [8, 9, 10], by: 11 });
	// "Mk." → Lübeck's mark.
	font.substitution.add('liga', { sub: [16, 17, 18], by: 14 });
	// "Marck" → the Danish mark.
	font.substitution.add('liga', { sub: [16, 20, 21, 22, 17], by: 23 });
	const otf = Buffer.from(font.toArrayBuffer());
	return subsetFont(otf, '$₵ISMk.arc🫘⟠🐾貝\u{13132}\u{13430}\u{13216}', {
		targetFormat: 'woff2',
		keepFeatures: ['liga', 'ss01']
	});
}

if (import.meta.url === `file://${process.argv[1]}`) {
	const svg = (await commonsOriginal(OLD_SHEQEL_FILE)).toString('utf8');
	const cowrie = (await commonsOriginal(ZHOU_COWRIE_FILE)).toString('utf8');
	const cacao = await commonsOriginal(CACAO_FILE);
	const font = await buildDerivedFont(svg, cowrie, cacao);
	writeFileSync(DERIVED_FONT_PATH, font);
	console.log(`Wrote ${DERIVED_FONT_PATH.replace(root + '/', '')} (${font.length} bytes)`);
}
