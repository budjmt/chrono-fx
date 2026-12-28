/** Colours for stripes: several currencies used in one area of the map (docs/spec.md §4.6). */
import type { CurrencyColour } from './currency-colour.js';

/** Hues nearer than this, in degrees, are hard to tell apart in thin stripes, */
const NEAR_HUE = 35;
/** unless their lightness differs by this much. */
const APART = 0.17;

/**
 * The colours as they are, but where two are nearly alike (two blues), the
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

/** Dots are this much lighter or darker than their ground, of whatever hue: green was lost on blue. */
const ON_GROUND = 0.13;
/** The same for dots on a ground, whose colour is that of the area around and stays as it is. */
export function dotsOn(ground: CurrencyColour, dots: readonly CurrencyColour[]): CurrencyColour[] {
	const out = setApart(dots);
	/** How far apart in lightness the two have to be. */
	const least = (a: CurrencyColour, b: CurrencyColour) => {
		const turn = Math.abs(a.hue - b.hue) % 360;
		return Math.min(turn, 360 - turn) < NEAR_HUE ? APART : b === ground ? ON_GROUND : 0;
	};
	const settled = [ground];
	for (const c of out.toSorted((a, b) => a.shade - b.shade)) {
		const near = () => settled.find((d) => Math.abs(c.shade - d.shade) < least(c, d));
		for (let d = near(); d; d = near()) c.shade = d.shade + least(c, d) + 1e-9;
		settled.push(c);
	}
	return out;
}
