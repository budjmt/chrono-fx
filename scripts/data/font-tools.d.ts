/** Just what scripts/data/sign-font.ts uses of these untyped font tools. */
declare module 'svg2ttf' {
	export default function svg2ttf(svgFont: string, options?: object): { buffer: Uint8Array };
}

declare module 'subset-font' {
	export default function subsetFont(
		font: Buffer,
		text: string,
		options?: { targetFormat?: 'woff2' | 'woff' | 'truetype' | 'sfnt' }
	): Promise<Buffer>;
}

declare module 'opentype.js' {
	interface Glyph {
		unicode?: number;
		advanceWidth?: number;
		path: { commands: object[] };
	}
	interface Font {
		glyphs: { length: number; get(index: number): Glyph };
		toArrayBuffer(): ArrayBuffer;
		charToGlyphIndex(char: string): number;
	}
	const opentype: { parse(buffer: ArrayBufferLike): Font };
	export default opentype;
}
