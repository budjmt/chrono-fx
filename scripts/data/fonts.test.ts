import { readFileSync } from 'node:fs';
import opentype from 'opentype.js';
import subsetFont from 'subset-font';
import { describe, expect, it } from 'vitest';

type Cmd = Record<'x' | 'y' | 'x1' | 'y1' | 'x2' | 'y2', number | undefined> & { type: string };
type Edge = [x0: number, y0: number, x1: number, y1: number];

/** A glyph's outline as short straight edges. */
function edgesOf(commands: Cmd[]): Edge[] {
	const out: Edge[] = [];
	let [sx, sy, x, y] = [0, 0, 0, 0];
	const to = (nx: number, ny: number) => {
		out.push([x, y, nx, ny]);
		[x, y] = [nx, ny];
	};
	for (const c of commands) {
		if (c.type === 'M') [sx, sy, x, y] = [c.x!, c.y!, c.x!, c.y!];
		else if (c.type === 'Z') to(sx, sy);
		else if (c.type === 'L') to(c.x!, c.y!);
		else {
			// A quadratic as the cubic it equals.
			const [x0, y0] = [x, y];
			const cubic = c.x2 !== undefined;
			const a = cubic ? c.x1! : x0 + (2 / 3) * (c.x1! - x0);
			const b = cubic ? c.y1! : y0 + (2 / 3) * (c.y1! - y0);
			const d = cubic ? c.x2! : c.x! + (2 / 3) * (c.x1! - c.x!);
			const e = cubic ? c.y2! : c.y! + (2 / 3) * (c.y1! - c.y!);
			for (let i = 1; i <= 12; i++) {
				const t = i / 12;
				const u = 1 - t;
				const at = (p: number, q: number, r: number, s: number) =>
					u ** 3 * p + 3 * u * u * t * q + 3 * u * t * t * r + t ** 3 * s;
				to(at(x0, a, d, c.x!), at(y0, b, e, c.y!));
			}
		}
	}
	return out;
}

/** Where the outline crosses a height, and whether upward (1) or downward (-1). */
const crossings = (edges: Edge[], py: number) =>
	edges
		.filter(([, y0, , y1]) => y0 <= py !== y1 <= py)
		.map(([x0, y0, x1, y1]) => [x0 + ((py - y0) / (y1 - y0)) * (x1 - x0), y1 > y0 ? 1 : -1]);

/** How often the outline goes round a point at that height: 2 where contours lie over each other. */
const winding = (crossed: number[][], px: number) =>
	crossed.reduce((n, [x, way]) => (x! > px ? n + way! : n), 0);

describe('the app’s own sign fonts', () => {
	// Firefox on Windows leaves holes where a glyph's contours overlap, at the sizes of text.
	it.each(['derived', 'signs-new'])('%s: no glyph has overlapping contours', async (name) => {
		const file = readFileSync(new URL(`../../src/lib/assets/fonts/${name}.woff2`, import.meta.url));
		const text = name === 'derived' ? '$₵ISMk.arc—⁄🫘⟠🐾貝' : '\u20c1\u20c2\u20c3\u20c4\u20c5';
		const sfnt = await subsetFont(file, text, {
			targetFormat: 'sfnt',
			keepFeatures: ['liga', 'ss01']
		});
		const font = opentype.parse(
			sfnt.buffer.slice(sfnt.byteOffset, sfnt.byteOffset + sfnt.byteLength)
		);
		let drawn = 0;
		for (let i = 0; i < font.glyphs.length; i++) {
			const edges = edgesOf(font.glyphs.get(i).path.commands as Cmd[]);
			if (!edges.length) continue;
			drawn++;
			const xs = edges.map((e) => e[0]);
			const ys = edges.map((e) => e[1]);
			let most = 0;
			// Off whole units, so a sample never lies on an edge.
			const [left, right, top] = [Math.min(...xs) + 2.37, Math.max(...xs), Math.max(...ys)];
			for (let y = Math.min(...ys) + 2.41; y < top; y += 9) {
				const crossed = crossings(edges, y);
				for (let x = left; x < right; x += 9) most = Math.max(most, Math.abs(winding(crossed, x)));
			}
			expect(most, `glyph ${i}`).toBe(1);
		}
		expect(drawn).toBeGreaterThan(2);
	});

	// A sign drawn but left out of unicode-range shows as an empty box.
	it('are used for every sign the app draws itself', () => {
		const css = readFileSync(new URL('../../src/lib/styles/fonts.css', import.meta.url), 'utf8');
		const face = css.split('@font-face').find((f) => f.includes("'Drawn Signs'"))!;
		const range = /unicode-range:([^;]+);/
			.exec(face)![1]!
			.trim()
			.split(/[,\s]+/);
		const { currencies } = JSON.parse(
			readFileSync(new URL('../../static/data/core/catalog.json', import.meta.url), 'utf8')
		) as {
			currencies: {
				id: string;
				symbol?: string;
				drawn?: string;
				badge?: { text: string; drawn?: true };
			}[];
		};
		const drawn = currencies.flatMap(({ id, symbol, drawn, badge }) => [
			...(drawn ? [{ id, symbol }] : []),
			...(badge?.drawn ? [{ id, symbol: badge.text }] : [])
		]);
		expect(drawn.length).toBeGreaterThan(10);
		for (const { id, symbol } of drawn)
			for (const ch of symbol!)
				expect(range, id).toContain(
					`U+${ch.codePointAt(0)!.toString(16).toUpperCase().padStart(4, '0')}`
				);
	});
});

// A letter missing from the small font would be set in another one, in the middle of its word.
it.each([
	['devanagari', /[\u0900-\u097f]/g, 'द'],
	['myanmar', /[\u1000-\u109f]/g, 'က'],
	['phoenician', /[\u{10900}-\u{1091f}]/gu, '𐤔'],
	['lycian', /[\u{10280}-\u{1029f}]/gu, '𐊀'],
	['brahmi', /[\u{11000}-\u{1107f}]/gu, '𑀓'],
	['aramaic', /[\u{10840}-\u{1085f}]/gu, '𐡔'],
	['nabataean', /[\u{10880}-\u{108af}]/gu, '𐢖'],
	['south-arabian', /[\u{10a60}-\u{10a7f}]/gu, '𐩬']
])('the %s sign font has every letter of its script in the catalogue', (name, script, one) => {
	const css = readFileSync(new URL('../../src/lib/styles/fonts.css', import.meta.url), 'utf8');
	const face = css.split('@font-face').find((f) => f.includes(`signs-${name}.woff2`))!;
	const has = /unicode-range:([^;]+);/
		.exec(face)![1]!
		.split(',')
		.map((r) => r.trim().slice(2).split('-'))
		.map(([a, b]) => [parseInt(a!, 16), parseInt(b ?? a!, 16)] as const);
	const catalog = readFileSync(
		new URL('../../static/data/core/catalog.json', import.meta.url),
		'utf8'
	);
	const letters = [...new Set(catalog.match(script))];
	expect(letters).toContain(one);
	for (const ch of letters) {
		const code = ch.codePointAt(0)!;
		expect(
			has.some(([a, b]) => code >= a && code <= b),
			ch
		).toBe(true);
	}
});

// Faces of one family that differ in weight or width compete: the browser takes the nearest and leaves
// the others' letters to the next font. Alike, they share the characters out by unicode-range.
it('the faces of each text font have the same weights and widths', () => {
	const css = readFileSync(new URL('../../src/lib/styles/fonts.css', import.meta.url), 'utf8');
	const faces = css.split('@font-face').slice(1);
	const of = (face: string, name: string) => new RegExp(`${name}:\\s*([^;]+);`).exec(face)?.[1];
	for (const family of ["'IBM Plex Sans'", "'Newsreader'"]) {
		const own = faces.filter((f) => of(f, 'font-family') === family);
		expect(own.length, family).toBeGreaterThan(1);
		const kinds = own.map((f) => `${of(f, 'font-weight')} ${of(f, 'font-stretch')}`);
		expect(new Set(kinds).size, family).toBe(1);
	}
});
