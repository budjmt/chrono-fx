/**
 * The colours of a line of descent (currency-colour.ts), worked out when the catalog is built. Apart
 * from what the page needs to draw them, as it brings the whole lineage's drawing with it
 * (docs/spec.md N1).
 */
import { hueFor, type CurrencyColour } from './currency-colour.js';
import { lineageTimeline, type LineageSpan } from './lineage-tree.js';
import type { CurrencyId, LineageLink } from './types.js';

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
