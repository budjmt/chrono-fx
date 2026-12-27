/**
 * Each currency's colour, the same everywhere: on its badge, its card and its line in the
 * lineage. A line of descent shares a family of colours: its first currency has the hue of its
 * code, and each currency that takes over from the one before turns the hue a little and steps its
 * shade, so that alike as they are, no two are the same. The catalog carries the colours of those
 * successors (`Currency.colour`), worked out from the lineage when it is built.
 */
import { lineageTimeline, type LineageSpan } from './lineage-tree.js';
import type { CurrencyId, LineageLink } from './types.js';

/**
 * A hue in degrees, and a step in lightness (OKLCH) from the theme's usual one; `chroma`, where
 * given, scales the theme's usual strength of colour (silver's is near grey).
 */
export interface CurrencyColour {
	hue: number;
	shade: number;
	chroma?: number;
}

/**
 * The commodities in the colours of what they are: gold gold, silver silver, wheat, barley and rice
 * the colours of grain, and silk a dyed cloth's. They have no lineage, so nothing else colours them.
 */
const COMMODITY_COLOURS: Record<string, CurrencyColour> = {
	XAU: { hue: 95, shade: 0.1, chroma: 1 },
	XAG: { hue: 250, shade: 0.08, chroma: 0.07 },
	'X-XWT': { hue: 74, shade: 0.12, chroma: 0.6 },
	'X-XBL': { hue: 62, shade: 0.02, chroma: 0.5 },
	'X-XRI': { hue: 118, shade: 0.06, chroma: 0.4 },
	'X-XSK': { hue: 8, shade: 0.03, chroma: 0.6 },
	// Lapis blue: the hue of its code is a grain's, and barley was money beside it (the user, 2026-12-26)
	'X-XBS': { hue: 262, shade: -0.02, chroma: 0.85 }
};

/**
 * Set by hand. The hryvnia: its flag's yellow, as its line's blue was so near the rouble's that the
 * stripes of the regions with both needed another blue, which neither country had (the user, 2026-12-27).
 */
const OWN_COLOURS: Record<string, CurrencyColour> = {
	UAH: { hue: 92, shade: 0.09 }
};

/** Deterministic hue from a currency id: a line of descent's first currency has this one. */
export function hueFor(id: string): number {
	let h = 0;
	for (let i = 0; i < id.length; i++) h = (h * 31 + id.charCodeAt(i)) % 360;
	return h;
}

/** A currency's colour: a commodity's own, one set by hand, the catalog's, or its code's. */
export function colourOf(c: { id: CurrencyId; colour?: CurrencyColour }): CurrencyColour {
	return (
		COMMODITY_COLOURS[c.id] ?? OWN_COLOURS[c.id] ?? c.colour ?? { hue: hueFor(c.id), shade: 0 }
	);
}

/** How far each successor turns the hue. */
const TURN = 14;
/**
 * The shades a line of descent steps through. Mostly darker: white text on a badge keeps its
 * contrast.
 */
const SHADES = [0, -0.07, 0.035, -0.035, -0.1];

/**
 * The colours of the currencies that take over a line of descent, from the lineage as the timeline
 * draws it: one currency hands over to the next where it ends and its successor takes its lane.
 * The first currency of each line is left out, as it has its code's colour already.
 */
export function lineageColours(
	links: readonly LineageLink[],
	spans: readonly LineageSpan[]
): Map<CurrencyId, CurrencyColour> {
	const timeline = lineageTimeline(links, spans);
	const next = new Map<CurrencyId, CurrencyId>();
	const previous = new Set<CurrencyId>();
	for (const row of timeline.rows)
		for (const p of row.points)
			if (p.previous) {
				next.set(p.previous, p.currency);
				previous.add(p.currency);
			}
	const out = new Map<CurrencyId, CurrencyColour>();
	for (const s of timeline.segments) {
		if (previous.has(s.currency)) continue;
		const base = hueFor(s.currency);
		let k = 1;
		for (let c = next.get(s.currency); c; c = next.get(c), k++)
			out.set(c, { hue: (base + TURN * k) % 360, shade: SHADES[k % SHADES.length]! });
	}
	return out;
}
