/** Colours for stripes: several currencies used in one area of the map (docs/spec.md §4.6). */
import type { CurrencyColour } from './currency-colour.js';

/** Hues nearer than this, in degrees, are hard to tell apart in thin stripes, */
const NEAR_HUE = 35;
/** unless their lightness differs by this much. */
const APART = 0.17;

/**
 * The colours as they are, but where two are nearly alike (the hryvnia's blue and the rouble's), the
 * lighter of them is made lighter still. Only in stripes: elsewhere each keeps its own.
 */
export function setApart(colours: readonly CurrencyColour[]): CurrencyColour[] {
	const out = colours.map((c) => ({ ...c }));
	// From the darkest up, each compared with those already settled.
	const order = [...out].sort((a, b) => a.shade - b.shade);
	order.forEach((c, i) => {
		for (const d of order.slice(0, i)) {
			const turn = Math.abs(c.hue - d.hue) % 360;
			if (Math.min(turn, 360 - turn) < NEAR_HUE && c.shade - d.shade < APART)
				c.shade = d.shade + APART;
		}
	});
	return out;
}
