/**
 * The load of cacao in B. E. Dahlgren's Cacao (Field Museum, Chicago, 1923), fig. 1, a line drawing of
 * the Aztec tribute list's glyph, traced stroke by stroke for the app's own font (derived-glyphs.ts).
 *
 * The bale only: the four pennants over it are the number, 80, and the flower at its side is, as the
 * caption says, the painter's addition "to the usual glyph". Every stroke stays where the drawing has
 * it. Signs are shown at 20 to 50 px, where its fine lines would all fade to one grey, so the strokes
 * that carry the picture (the outline, the three ropes, the crossed bean) are made heavier, and the
 * weave is left as fine as it is. For the smallest badges the weave is left out.
 */
import sharp from 'sharp';

export const CACAO_FILE = 'Cacao - Fig 1. Aztec glyph or pictograph for 80 bales of cacao.png';

type Pt = [x: number, y: number];
/** Ink where the value is under this (0 black, 255 white). */
const INK = 128;
/** Traced at twice the drawing's size, for smooth edges. */
const SCALE = 2;
/** The bale in the drawing, without the pennants' stem above and the flower to the right. */
const BOX = { left: 146, top: 262, width: 330, height: 578 };
/** White kept round it, so that heavier strokes don't run off the edge. */
const PAD = 14;

/** The ropes' upper and lower edges, and the bean (centre and half-axes), in the drawing's pixels. */
const ROPES: [Pt[], Pt[]][] = (
	[
		[
			[20, 305, 310, 350, 560, 378, 760, 358, 960, 330],
			[20, 360, 380, 422, 560, 420, 760, 410, 970, 383]
		],
		[
			[20, 830, 390, 895, 620, 905, 995, 877],
			[20, 905, 310, 978, 600, 988, 830, 968, 995, 925]
		],
		[
			[20, 1305, 250, 1368, 520, 1380, 800, 1370, 995, 1325],
			[20, 1375, 250, 1458, 520, 1473, 760, 1453, 995, 1400]
		]
	] as const
).map(
	(rope) =>
		rope.map((edge) => {
			const pts: Pt[] = [];
			// Measured on an enlargement (three times) that began at 145, 255.
			for (let i = 0; i < edge.length; i += 2)
				pts.push([145 + edge[i]! / 3, 255 + edge[i + 1]! / 3]);
			return pts;
		}) as [Pt[], Pt[]]
);
const BEAN = { x: 301.7, y: 485.7, rx: 43, ry: 64 };

/** An edge's height at `x`, along its straight pieces. */
function heightAt(edge: Pt[], x: number): number {
	let i = 1;
	while (i < edge.length - 1 && x > edge[i]![0]) i++;
	const [a, b] = [edge[i - 1]!, edge[i]!];
	return a[1] + ((b[1] - a[1]) * (x - a[0])) / (b[0] - a[0]);
}

interface Grey {
	px: Float32Array;
	w: number;
	h: number;
}

/** The pixels outside the bale: white reached from the picture's edge. */
function outside({ px, w, h }: Grey): Uint8Array {
	const out = new Uint8Array(w * h);
	const queue: number[] = [0];
	for (let i; (i = queue.pop()) !== undefined;) {
		if (out[i] || px[i]! < INK) continue;
		out[i] = 1;
		const x = i % w;
		if (x > 0) queue.push(i - 1);
		if (x < w - 1) queue.push(i + 1);
		if (i >= w) queue.push(i - w);
		if (i < w * (h - 1)) queue.push(i + w);
	}
	return out;
}

/** Which pixels belong to the outline, the ropes or the bean. */
function mainStrokes(g: Grey): Uint8Array {
	const { px, w, h } = g;
	const out = outside(g);
	const REACH = 11; // the outline's thickness
	const mask = new Uint8Array(w * h);
	const nearOutside = (x: number, y: number) => {
		for (let b = -REACH; b <= REACH; b++)
			for (let a = -REACH; a <= REACH; a++)
				if (a * a + b * b <= REACH * REACH && out[(y + b) * w + x + a]) return true;
		return false;
	};
	for (let y = PAD; y < h - PAD; y++)
		for (let x = PAD; x < w - PAD; x++) {
			if (px[y * w + x]! >= INK) continue;
			const [X, Y] = [BOX.left + (x - PAD) / SCALE, BOX.top + (y - PAD) / SCALE];
			const onRope = ROPES.some(
				([upper, lower]) => Y >= heightAt(upper, X) - 2.5 && Y <= heightAt(lower, X) + 2.5
			);
			const onBean = ((X - BEAN.x) / BEAN.rx) ** 2 + ((Y - BEAN.y) / BEAN.ry) ** 2 <= 1.02;
			if (onRope || onBean || nearOutside(x, y)) mask[y * w + x] = 1;
		}
	return mask;
}

/** The ink made heavier by `main` pixels all round on the main strokes; the weave as it is, or none. */
function heavier(g: Grey, mask: Uint8Array, main: number, weave: boolean): Grey {
	const { px, w, h } = g;
	const out = new Float32Array(w * h).fill(255);
	for (let y = PAD; y < h - PAD; y++)
		for (let x = PAD; x < w - PAD; x++) {
			const i = y * w + x;
			if (!mask[i]) {
				if (weave) out[i] = Math.min(out[i]!, px[i]!);
				continue;
			}
			const reach = Math.ceil(main);
			for (let b = -reach; b <= reach; b++)
				for (let a = -reach; a <= reach; a++) {
					const v = px[i]! + Math.max(0, Math.hypot(a, b) - main) * 255;
					const k = (y + b) * w + x + a;
					if (v < out[k]!) out[k] = v;
				}
		}
	return { px: out, w, h };
}

/** The ink's outlines (marching squares), each closed, with the ink on the same side throughout. */
function outlines({ px, w, h }: Grey): Pt[][] {
	const next = new Map<string, string>();
	const at = new Map<string, Pt>();
	for (let y = 0; y < h - 1; y++)
		for (let x = 0; x < w - 1; x++) {
			const corner: Pt[] = [
				[x, y],
				[x + 1, y],
				[x + 1, y + 1],
				[x, y + 1]
			];
			const v = corner.map(([a, b]) => px[b * w + a]!);
			const sides = [`h${x},${y}`, `v${x + 1},${y}`, `h${x},${y + 1}`, `v${x},${y}`];
			const [into, from]: [number[], number[]] = [[], []];
			for (let i = 0; i < 4; i++) {
				const j = (i + 1) % 4;
				if (v[i]! < INK === v[j]! < INK) continue;
				const t = (INK - v[i]!) / (v[j]! - v[i]!);
				const [p, q] = [corner[i]!, corner[j]!];
				at.set(sides[i]!, [p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t]);
				(v[i]! < INK ? from : into).push(i);
			}
			if (from.length === 1) next.set(sides[from[0]!]!, sides[into[0]!]!);
			// Two corners of ink across from each other: joined if the middle is ink too.
			else if (from.length === 2) {
				const joined = v.reduce((a, b) => a + b) / 4 < INK;
				for (const i of from) next.set(sides[i]!, sides[(i + (joined ? 1 : 3)) % 4]!);
			}
		}
	const found: Pt[][] = [];
	const seen = new Set<string>();
	for (const start of next.keys()) {
		const ring: Pt[] = [];
		for (let k = start; !seen.has(k); k = next.get(k)!) {
			seen.add(k);
			ring.push(at.get(k)!);
		}
		if (ring.length) found.push(ring);
	}
	return found;
}

const areaOf = (ring: Pt[]) =>
	ring.reduce((sum, [x, y], i) => {
		const [a, b] = ring[(i + 1) % ring.length]!;
		return sum + x * b - a * y;
	}, 0) / 2;

/** The ring with the points left out that lie within `tolerance` of a line (Douglas–Peucker). */
function simplified(ring: Pt[], tolerance: number): Pt[] {
	const part = (a: number, b: number): Pt[] => {
		const [p, q] = [ring[a]!, ring[b % ring.length]!];
		const length = Math.hypot(q[0] - p[0], q[1] - p[1]) || 1e-9;
		let [most, k] = [0, -1];
		for (let i = a + 1; i < b; i++) {
			const [x, y] = ring[i]!;
			const off = Math.abs((q[0] - p[0]) * (p[1] - y) - (p[0] - x) * (q[1] - p[1])) / length;
			if (off > most) [most, k] = [off, i];
		}
		return most > tolerance ? [...part(a, k), ...part(k, b)] : [p];
	};
	const from = ring[0]!;
	const far = ring.reduce(
		(best, p, i) =>
			Math.hypot(p[0] - from[0], p[1] - from[1]) >
			Math.hypot(ring[best]![0] - from[0], ring[best]![1] - from[1])
				? i
				: best,
		0
	);
	return [...part(0, far), ...part(far, ring.length)];
}

/** The bale's outlines, y down, for text and, without the weave and heavier still, for small badges. */
export async function cacaoBale(drawing: Buffer): Promise<{ text: Pt[][]; small: Pt[][] }> {
	const { data, info } = await sharp(drawing)
		.extract(BOX)
		.resize({ width: BOX.width * SCALE, kernel: 'cubic' })
		.extend({ top: PAD, bottom: PAD, left: PAD, right: PAD, background: '#fff' })
		.grayscale()
		.raw()
		.toBuffer({ resolveWithObject: true });
	const [w, h] = [info.width, info.height];
	const px = new Float32Array(w * h);
	for (let i = 0; i < px.length; i++) px[i] = data[i * info.channels]!;
	const grey = { px, w, h };
	const mask = mainStrokes(grey);
	const trace = (main: number, weave: boolean, specks: number, tolerance: number) =>
		outlines(heavier(grey, mask, main, weave))
			.filter((ring) => Math.abs(areaOf(ring)) > specks)
			.map((ring) => simplified(ring, tolerance));
	return { text: trace(3, true, 16, 0.6), small: trace(8, false, 400, 1) };
}
