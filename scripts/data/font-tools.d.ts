/** Just what the font scripts here use of these untyped font tools. */
declare module 'svg2ttf' {
	export default function svg2ttf(svgFont: string, options?: object): { buffer: Uint8Array };
}

declare module 'subset-font' {
	export default function subsetFont(
		font: Buffer,
		text: string,
		options?: {
			targetFormat?: 'woff2' | 'woff' | 'truetype' | 'sfnt';
			variationAxes?: Record<string, number>;
			keepFeatures?: string[];
		}
	): Promise<Buffer>;
}

declare module 'opentype.js' {
	export class Path {
		static fromSVG(d: string, options?: { flipY?: boolean }): Path;
		commands: object[];
		moveTo(x: number, y: number): void;
		lineTo(x: number, y: number): void;
		quadraticCurveTo(x1: number, y1: number, x: number, y: number): void;
		curveTo(x1: number, y1: number, x2: number, y2: number, x: number, y: number): void;
		closePath(): void;
	}
	interface GlyphOptions {
		name: string;
		unicode?: number;
		advanceWidth: number;
		path: Path;
	}
	class Glyph {
		constructor(options: GlyphOptions);
		unicode?: number;
		advanceWidth?: number;
		path: Path;
		getBoundingBox(): { x1: number; y1: number; x2: number; y2: number };
	}
	interface FontOptions {
		familyName: string;
		styleName: string;
		unitsPerEm: number;
		ascender: number;
		descender: number;
		glyphs: Glyph[];
	}
	class Font {
		constructor(options: FontOptions);
		unitsPerEm: number;
		ascender: number;
		descender: number;
		glyphs: { length: number; get(index: number): Glyph };
		substitution: { add(feature: string, rule: { sub: number | number[]; by: number }): void };
		toArrayBuffer(): ArrayBuffer;
		charToGlyph(char: string): Glyph;
		charToGlyphIndex(char: string): number;
	}
	const opentype: {
		parse(buffer: ArrayBufferLike): Font;
		Path: typeof Path;
		Glyph: typeof Glyph;
		Font: typeof Font;
	};
	export default opentype;
}
