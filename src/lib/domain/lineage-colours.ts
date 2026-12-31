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
 * First colours set by hand, for currencies of the Americas added in R-136: the hue of a code is
 * almost that of the next code in the alphabet, so cacao, axe-money and cotton cloaks were all one
 * violet on the map, and the pounds of the thirteen colonies nearly alike (the user, 2026-12-29). Each was chosen to stand apart, in both themes, from
 * whatever else was in use where it was, beside it, or there in the 30 years before or after. A line
 * of descent goes on from it.
 */
const FIRST: Record<CurrencyId, CurrencyColour> = {
	'X-AGS': { hue: 60, shade: -0.1 }, // Leeward Islands sugar (100 lb)
	'X-ARE': { hue: 132, shade: 0.07 }, // Argentine real
	'X-ARF': { hue: 120, shade: -0.1, chroma: 0.55 }, // Argentine peso fuerte
	'X-BBS': { hue: 12, shade: -0.1 }, // Barbados sugar (100 lb)
	'X-BCD': { hue: 270, shade: 0.07, chroma: 0.55 }, // British Columbia dollar
	'X-BOC': { hue: 0, shade: 0 }, // Potosí coca (basket)
	'X-BRA': { hue: 12, shade: 0.07 }, // Brazilian white sugar (arroba)
	'X-BRK': { hue: 36, shade: 0.07 }, // Pará cacao (arroba)
	'X-BRP': { hue: 36, shade: -0.1 }, // Maranhão cotton cloth (vara)
	'X-CLT': { hue: 192, shade: 0.07 }, // Chiloé alerce board
	'X-COB': { hue: 276, shade: 0.07 }, // Colombian paper peso (1886–1905)
	'X-COQ': { hue: 228, shade: -0.1 }, // Pasto bone-bead fathom (chaquira)
	'X-COR': { hue: 270, shade: 0.07, chroma: 0.55 }, // Colombian real
	'X-COT': { hue: 0, shade: -0.1 }, // Muisca cotton cloth (manta)
	'X-CRM': { hue: 180, shade: -0.1 }, // Costa Rican cacao peso
	'X-CRR': { hue: 60, shade: -0.1, chroma: 0.55 }, // Costa Rican real
	'X-CWP': { hue: 0, shade: -0.1, chroma: 0.55 }, // Curaçao peso
	'X-DOR': { hue: 132, shade: -0.1 }, // Dominican peso (1844–1861)
	'X-ECQ': { hue: 210, shade: 0.07 }, // Quijos bone-bead string (carato)
	'X-HNR': { hue: 330, shade: -0.1, chroma: 0.55 }, // Honduran real
	'X-MAF': { hue: 48, shade: -0.1 }, // Moroccan falus
	'X-MAI': { hue: 144, shade: -0.1 }, // Massachusetts Indian corn (bushel)
	'X-MBV': { hue: 60, shade: 0.07, chroma: 0.55 }, // Made Beaver
	'X-MDT': { hue: 132, shade: 0.07 }, // Maryland tobacco (pound)
	'X-MXH': { hue: 45, shade: 0 }, // Mesoamerican copper axe-money
	'X-MXQ': { hue: 0, shade: 0.07 }, // Aztec cotton cloak (quachtli)
	'X-PEB': { hue: 156, shade: -0.1 }, // Peruvian paper sol (1875–1887)
	'X-PEI': { hue: 180, shade: 0.07 }, // Peruvian inca
	'X-PEL': { hue: 96, shade: 0.07 }, // Peruvian libra
	'X-PMF': { hue: 108, shade: -0.1 }, // Saint Pierre and Miquelon franc
	'X-PYH': { hue: 270, shade: -0.1, chroma: 0.55 }, // Paraguayan peso hueco
	'X-SVR': { hue: 36, shade: 0.07 }, // Salvadoran real
	'X-TTB': { hue: 144, shade: -0.1 }, // Tobagonian dollar
	'X-TTS': { hue: 120, shade: 0.07, chroma: 0.55 }, // Trinidadian dollar
	'X-USB': { hue: 216, shade: 0.07 }, // California clam-shell bead
	'X-USF': { hue: 240, shade: -0.1 }, // State of Franklin pound
	'X-USH': { hue: 90, shade: -0.1, chroma: 0.55 }, // Creek chalk (Muscogee)
	'X-USK': { hue: 330, shade: 0.07, chroma: 0.55 }, // Ohio country buckskin (buck)
	'X-USL': { hue: 36, shade: -0.1 }, // Upper Louisiana deerskin (pound)
	'X-USM': { hue: 150, shade: -0.1, chroma: 0.55 }, // Chumash shell beads (hand-width)
	'X-USS': { hue: 156, shade: -0.1 }, // South Carolina trade deerskin (pound)
	'X-USY': { hue: 36, shade: -0.1 }, // Klamath River dentalium string
	'X-VAT': { hue: 330, shade: -0.1, chroma: 0.55 }, // Virginia tobacco (pound)
	'X-VER': { hue: 24, shade: 0.07 }, // Caracas pearl (rostrillo)
	'X-XWA': { hue: 270, shade: -0.1, chroma: 0.55 }, // West Indian dollar of account (1838–1951)
	// The pounds of the thirteen colonies, in different hues where they border: they were nearly alike
	'X-NHC': { hue: 310, shade: -0.1 }, // New Hampshire
	'X-MAC': { hue: 350, shade: 0.07 }, // Massachusetts
	'X-RIC': { hue: 30, shade: -0.1, chroma: 0.55 }, // Rhode Island
	'X-CTC': { hue: 80, shade: 0.07 }, // Connecticut
	'X-NYC': { hue: 210, shade: 0.07, chroma: 0.55 }, // New York
	'X-NJC': { hue: 350, shade: -0.1 }, // New Jersey
	'X-PAC': { hue: 80, shade: -0.1 }, // Pennsylvania
	'X-DEC': { hue: 300, shade: 0.07 }, // Delaware
	'X-MDC': { hue: 190, shade: -0.05 }, // Maryland
	'X-VAC': { hue: 20, shade: -0.05 }, // Virginia
	'X-NCC': { hue: 320, shade: 0 }, // North Carolina
	'X-SCC': { hue: 180, shade: 0.07 }, // South Carolina
	'X-GAC': { hue: 30, shade: 0.07, chroma: 0.55 } // Georgia
};

/**
 * The colours of the currencies that take over a line of descent, from the lineage as the timeline
 * draws it: one currency hands over to the next where it ends and its successor takes its lane.
 * The first currency of each line is left out, as it has its code's colour already, unless it has
 * one set by hand (`FIRST`).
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
		const first = FIRST[s.currency];
		if (first) out.set(s.currency, first);
		const base = first?.hue ?? hueFor(s.currency);
		let k = 1;
		for (let c = next.get(s.currency); c; c = next.get(c), k++)
			out.set(c, { hue: (base + TURN * k) % 360, shade: SHADES[k % SHADES.length]! });
	}
	return out;
}
