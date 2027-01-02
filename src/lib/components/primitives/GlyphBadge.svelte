<script lang="ts" module>
	import { shortSymbol, symbolLang } from '#lib/format/currency.js';

	export { hueFor } from '#lib/domain/currency-colour.js';
	import { colourOf } from '#lib/domain/currency-colour.js';

	/**
	 * Badge text: the symbol if it is short (up to three characters once a closing full stop is
	 * dropped: лв, ден, د.إ, Kčs), otherwise the code. A sign the app draws is one sign, however
	 * many letters it stands for (the Danish mark's, for "Marck"), and needs all of them.
	 */
	export function glyphFor(
		id: string,
		symbol?: string,
		drawn = false
	): { text: string; code: boolean } {
		const short = drawn ? symbol : shortSymbol(symbol);
		if (short) return { text: short, code: false };
		return { text: id.replace(/^X-/, '').slice(0, 3), code: true };
	}

	/**
	 * Where to draw a glyph so its ink, not its em box, is centred and fits (all in units of the
	 * badge size). Currency symbols differ a lot: ƒ is 0.4 em wide and ℛℳ 2.1 em; Q, ₫ and Rp
	 * reach below the baseline; ؋, ֏ or ₾ come from whatever fallback font the device has. So
	 * each glyph is measured with canvas text metrics, in the badge's own font stack.
	 */
	export interface Fit {
		/** Font size. */
		k: number;
		/** Offsets of the text box's top-left from the badge centre. */
		x: number;
		y: number;
	}

	/** Largest ink box and font size (of the badge size): square badges, and round ones. */
	const LIMITS = {
		square: { w: 0.72, h: 0.56, base: 0.52 },
		// A circle's chord shrinks away from the middle; short, wide ink fits best.
		round: { w: 0.7, h: 0.6, base: 0.66 }
	};
	/**
	 * A sign less than half as wide as it is tall (៛, ؋) has room to spare at its sides, and its
	 * strokes are fine: it may stand this tall (of the badge size), whatever its font size. Not a
	 * Latin letter, which is plain enough: a large white "f" on blue looked like Facebook's logo.
	 */
	const NARROW = { ratio: 0.5, square: 0.66, round: 0.72 };
	/**
	 * A drawn sign for several letters ("Marck", "Mk.", "IS") is a flourish with fine strokes: in a
	 * round badge it is as large as the circle allows, its farthest ink this far from the centre (of
	 * the badge size).
	 */
	const REACH = 0.4;
	// A cache, invalidated through `epoch`; not itself reactive state.
	// eslint-disable-next-line svelte/prefer-svelte-reactivity
	const fits = new Map<string, { fit: Fit; metrics: string; at: number }>();
	// eslint-disable-next-line svelte/prefer-svelte-reactivity
	const families = new Map<string, string>();
	let ctx: CanvasRenderingContext2D | null | undefined;
	/** Bumped when web fonts finish loading, so glyphs are measured again in the real font. */
	let epoch = $state(0);

	if (typeof document !== 'undefined' && document.fonts) {
		const remeasure = () => {
			families.clear();
			epoch++;
		};
		void document.fonts.ready.then(remeasure);
		document.fonts.addEventListener?.('loadingdone', remeasure);
	}

	/** The app's own drawings of signs (fonts.css), as in `.drawn-sign` (app.css). */
	const DRAWN_FAMILY = "'Drawn Signs'";

	export function fitGlyph(
		text: string,
		mono: boolean,
		round = false,
		drawn = false,
		/** The symbol's language, whose shapes of its letters are measured (`symbolLang`). */
		lang = ''
	): Fit | undefined {
		const key = `${mono ? 'm' : 's'}${round ? 'r' : ''}${drawn ? 'd' : ''}${lang}:${text}`;
		const at = epoch;
		const hit = fits.get(key);
		if (hit?.at === at) return hit.fit;
		if (typeof document === 'undefined') return undefined;
		ctx ??= document.createElement('canvas').getContext('2d', { willReadFrequently: true });
		if (!ctx) return undefined;
		const name = mono ? '--mono' : '--font';
		let family = families.get(name);
		if (family === undefined) {
			family = getComputedStyle(document.documentElement).getPropertyValue(name).trim();
			families.set(name, family);
		}
		ctx.canvas.lang = lang;
		const font = `${mono ? 500 : round ? 700 : 600} 100px ${drawn ? `${DRAWN_FAMILY}, ` : ''}${family || 'sans-serif'}`;
		ctx.font = font;
		ctx.textAlign = 'left';
		ctx.direction = 'ltr';
		const m = ctx.measureText(text);
		// Measured again after other fonts came in, most glyphs are as they were: drawing them all
		// once more, to weigh their ink, held the page up for a quarter of a second on a phone.
		const metrics = [
			m.width,
			m.actualBoundingBoxLeft,
			m.actualBoundingBoxRight,
			m.actualBoundingBoxAscent,
			m.actualBoundingBoxDescent,
			m.fontBoundingBoxAscent,
			m.fontBoundingBoxDescent
		].join();
		if (hit?.metrics === metrics) {
			hit.at = at;
			return hit.fit;
		}
		const inkW = (m.actualBoundingBoxLeft + m.actualBoundingBoxRight) / 100;
		const inkH = (m.actualBoundingBoxAscent + m.actualBoundingBoxDescent) / 100;
		if (!(inkW > 0 && inkH > 0)) return undefined;
		const shape = round ? 'round' : 'square';
		const lim = LIMITS[shape];
		let k =
			inkW / inkH < NARROW.ratio && !/\p{Script=Latin}/u.test(text)
				? NARROW[shape] / inkH
				: Math.min(lim.base, lim.w / inkW, lim.h / inkH);
		// With line-height 1, the baseline sits at half-leading + ascent of the first font.
		const ascent = m.fontBoundingBoxAscent / 100;
		const descent = m.fontBoundingBoxDescent / 100;
		const baseline = (1 - (ascent + descent)) / 2 + ascent;
		// The optical centre: halfway between the ink's box and its centroid, so a thin stroke
		// reaching past the rest (the solidus of S/ and B/) or a heavy side (L, kr) doesn't pull
		// the letters off centre. A full centroid overcorrects.
		const boxX = (m.actualBoundingBoxRight - m.actualBoundingBoxLeft) / 200;
		const boxY = (m.actualBoundingBoxAscent - m.actualBoundingBoxDescent) / 200;
		const ox = Math.ceil(m.actualBoundingBoxLeft) + 2;
		const oy = Math.ceil(m.actualBoundingBoxAscent) + 2;
		const cw = Math.ceil(m.actualBoundingBoxLeft + m.actualBoundingBoxRight) + 4;
		const ch = Math.ceil(m.actualBoundingBoxAscent + m.actualBoundingBoxDescent) + 4;
		ctx.canvas.width = cw;
		ctx.canvas.height = ch;
		ctx.font = font; // resizing the canvas resets its state
		ctx.textAlign = 'left';
		ctx.direction = 'ltr';
		ctx.fillText(text, ox, oy);
		const px = ctx.getImageData(0, 0, cw, ch).data;
		let [s, sx, sy] = [0, 0, 0];
		const edge: [number, number][] = [];
		for (let y = 0; y < ch; y++) {
			let [first, last] = [-1, -1];
			for (let x = 0; x < cw; x++) {
				const a = px[(y * cw + x) * 4 + 3]!;
				s += a;
				sx += a * (x + 0.5);
				sy += a * (y + 0.5);
				if (a < 128) continue;
				if (first < 0) first = x;
				last = x;
			}
			if (first >= 0) edge.push([first + 0.5, y + 0.5], [last + 0.5, y + 0.5]);
		}
		const inkMidX = s ? (boxX + (sx / s - ox) / 100) / 2 : boxX;
		// How far above the baseline the middle is.
		let rise = s ? (boxY + (oy - sy / s) / 100) / 2 : boxY;
		const flourish = drawn && /^\p{Script=Latin}{2}/u.test(text);
		// The Danish and Lübeck marks stand on the line with a tail below it, which shouldn't lift them
		// as if it were part of the letter: halfway to the middle of what stands above the line.
		if (flourish && m.actualBoundingBoxDescent > 5)
			rise = (rise + m.actualBoundingBoxAscent / 200) / 2;
		const inkMidY = baseline - rise;
		if (round && flourish && edge.length) {
			const [midX, midY] = [ox + inkMidX * 100, oy + (inkMidY - baseline) * 100];
			k = (REACH * 100) / Math.max(...edge.map(([x, y]) => Math.hypot(x - midX, y - midY)));
		}
		const fit = { k, x: -inkMidX * k, y: -inkMidY * k };
		fits.set(key, { fit, metrics, at });
		return fit;
	}
</script>

<script lang="ts">
	import type { Currency } from '#lib/domain/types.js';

	/**
	 * `compact`: a small badge beside a primary icon, which shows a short symbol but not a code
	 * (the code is always written next to the icon anyway).
	 */
	let {
		currency,
		size = '2rem',
		compact = false
	}: { currency: Currency; size?: string; compact?: boolean } = $props();

	// A sign too new for common fonts (⃁) is drawn by the app's own font (fonts.css).
	const glyph = $derived(
		currency.badge
			? { text: currency.badge.text, code: false }
			: glyphFor(currency.id, currency.sign?.char ?? currency.symbol, !!currency.drawn)
	);
	const isCode = $derived(glyph.code);
	const text = $derived(compact && isCode ? '' : glyph.text);
	// Its sign drawn by the app's font ($ as the cifrão), not for a code in its place.
	const drawn = $derived(currency.badge ? !!currency.badge.drawn : !!currency.drawn && !isCode);
	const lang = $derived(isCode ? undefined : symbolLang(currency));
	const fit = $derived(text ? fitGlyph(text, isCode, compact, drawn, lang) : undefined);
</script>

<!-- A compact badge with no symbol to show is left out: an empty dot says nothing.
     Decorative: the code and name are always shown alongside (I2). The glyph is drawn by CSS,
     so it isn't part of any control's text (WCAG 2.5.3, label in name). -->
{#if text || !compact}
	<span
		class="badge"
		class:compact
		class:code={isCode}
		class:drawn-sign={drawn}
		class:measured={!!fit}
		style:--hue={colourOf(currency).hue}
		style:--chroma={colourOf(currency).chroma ?? 1}
		style:--shade={colourOf(currency).shade}
		style:--size={size}
		style:--k={fit?.k}
		style:--x={fit?.x}
		style:--y={fit?.y}
		data-glyph={text}
		{lang}
		aria-hidden="true"
	></span>
{/if}

<style>
	.badge {
		position: relative;
		display: inline-block;
		flex: none;
		width: var(--size);
		height: var(--size);
		border-radius: var(--radius-sm);
		/* OKLCH keeps lightness (and so white-text contrast) even across hues. */
		background: oklch(
			calc(var(--badge-l) + var(--shade, 0)) calc(var(--badge-c) * var(--chroma, 1)) var(--hue)
		);
		box-shadow: inset 0 -3px 0 rgb(0 0 0 / 0.22);
		color: #fff;
		font-family: var(--font);
		font-weight: 600;
		user-select: none;
		overflow: hidden;
	}
	.badge::before {
		content: attr(data-glyph);
		position: absolute;
		left: 50%;
		top: 50%;
		line-height: 1;
		white-space: nowrap;
		/* Unmeasured (prerendered, or no canvas): centre the em box. */
		font-size: calc(var(--size) * 0.46);
		transform: translate(-50%, -50%);
	}
	.badge.code::before {
		font-family: var(--mono);
		font-weight: 500;
		font-size: calc(var(--size) * 0.3);
		letter-spacing: -0.03em;
	}
	.badge.measured::before {
		/* Laid out 8 times as large and scaled down: browsers round a line's ascent and baseline to
		   whole pixels, which at 7px of text put it visibly off centre. */
		font-size: calc(var(--size) * var(--k) * 8);
		letter-spacing: 0;
		transform-origin: 0 0;
		transform: translate(calc(var(--size) * var(--x)), calc(var(--size) * var(--y))) scale(0.125);
	}
	/* Round, in the corner of a flag or coin: a ring of the page colour separates it. */
	.compact {
		border-radius: 50%;
		box-shadow:
			0 0 0 2px var(--surface),
			0 1px 3px 2px rgb(0 0 0 / 0.18);
		font-weight: 700;
	}
	.compact::before {
		text-shadow: 0 1px 1px rgb(0 0 0 / 0.3);
	}
	.compact.measured::before {
		text-shadow: 0 8px 8px rgb(0 0 0 / 0.3);
	}
	/* The cifrão and the load of cacao as drawn for this size (derived-glyphs.ts), kept sharp. */
	.compact.measured.drawn-sign::before {
		font-feature-settings: 'ss01';
		text-shadow: none;
	}
	.compact:not(.measured)::before {
		font-size: calc(var(--size) * 0.6);
	}
</style>
