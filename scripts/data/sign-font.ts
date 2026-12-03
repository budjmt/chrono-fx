/**
 * A font of the currency signs too new for common fonts (the Saudi riyal's ⃁, the rufiyaa's ⃂,
 * the Omani rial's ⃄, the Belarusian ruble's ⃅), drawn from their pictures on Commons. Text then
 * holds the real character: it can be selected and copied, and is drawn wherever the app's font
 * stacks are used (src/lib/styles/fonts.css, family "Currency Signs").
 *
 * Each sign is drawn as tall as a capital (714 of 1000 units, as in Noto Sans) on the baseline,
 * with a little space either side.
 */
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { Readable } from 'node:stream';
import { fileURLToPath } from 'node:url';
import opentype from 'opentype.js';
import subsetFont from 'subset-font';
import svg2ttf from 'svg2ttf';
import { SVGIcons2SVGFontStream } from 'svgicons2svgfont';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '../..');
export const SIGN_FONT_PATH = resolve(root, 'src/lib/assets/fonts/signs-new.woff2');

const CAP = 714;
/** Space either side of a sign, in font units. */
const SIDE = 70;

/** The font as WOFF2, from each sign's character and SVG source. */
export async function buildSignFont(signs: { char: string; svg: string }[]): Promise<Buffer> {
	const stream = new SVGIcons2SVGFontStream({
		fontName: 'Currency Signs',
		fontHeight: CAP,
		descent: 0,
		normalize: true,
		centerHorizontally: true
	});
	let svgFont = '';
	stream.on('data', (d: Buffer | string) => (svgFont += d.toString()));
	const done = new Promise<void>((r) => stream.on('end', () => r()));
	for (const s of signs) {
		const glyph = Object.assign(Readable.from([Buffer.from(s.svg)]), {
			metadata: { unicode: [s.char], name: `u${s.char.codePointAt(0)!.toString(16)}` }
		});
		stream.write(glyph);
	}
	stream.end();
	await done;
	// Drawn CAP high in a 1000-unit em, with Noto Sans's line metrics.
	svgFont = svgFont
		.replace(/units-per-em="[\d.]+"/, 'units-per-em="1000"')
		.replace(/ascent="[\d.]+"/, 'ascent="1069"')
		.replace(/descent="[-\d.]+"/, 'descent="-293"');
	const ttf = Buffer.from(svg2ttf(svgFont, {}).buffer);

	// Side bearings: shift each outline right and widen its advance.
	const font = opentype.parse(ttf.buffer.slice(ttf.byteOffset, ttf.byteOffset + ttf.byteLength));
	for (let i = 0; i < font.glyphs.length; i++) {
		const g = font.glyphs.get(i);
		if (!g.unicode) continue;
		for (const c of g.path.commands as Record<string, number>[])
			for (const k of ['x', 'x1', 'x2']) if (c[k] !== undefined) c[k] += SIDE;
		g.advanceWidth = (g.advanceWidth ?? 0) + 2 * SIDE;
	}
	const otf = Buffer.from(font.toArrayBuffer());
	return subsetFont(otf, signs.map((s) => s.char).join(''), { targetFormat: 'woff2' });
}

/** Write the font, if it changed. */
export async function writeSignFont(signs: { char: string; svg: string }[]): Promise<void> {
	const font = await buildSignFont(signs);
	const old = existsSync(SIGN_FONT_PATH) ? readFileSync(SIGN_FONT_PATH) : undefined;
	if (!old?.equals(font)) writeFileSync(SIGN_FONT_PATH, font);
}
