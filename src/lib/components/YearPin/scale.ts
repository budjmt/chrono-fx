/**
 * Where each year sits along a slider's track. Short tracks are linear. Long ones give recent
 * centuries more room and squeeze long runs without data, so a finger can still pick a modern
 * year (docs/research/m5/slider-design.md). The scale depends only on the range and its data,
 * never on the year chosen, so the track doesn't shift under the user.
 */
import type { Tier, Year } from '#lib/domain/types.js';

/** A year's reliability; 'months': none for the year, but for its months; null: no data. */
export type YearData = Tier | 'months' | null;

/** Tracks of this many years or fewer stay linear. */
export const LINEAR_YEARS = 300;
/** Where the scale changes density, and each era's weight per year: before, between, after. */
export const EDGE_ERAS = [1500, 1900] as const;
export const ERA_WEIGHTS = [1, 2, 6] as const;
/** A run of years without data this long or longer is squeezed to a fixed total weight. */
export const GAP_YEARS = 50;
export const GAP_WEIGHT = 24;

/** Whether a track gets the weighted scale (otherwise it is linear). */
export const weighted = (min: Year, max: Year, tiers?: YearData[]) =>
	tiers !== undefined && max - min + 1 > LINEAR_YEARS;

/** The runs of years without data squeezed on a weighted track, as [first, last] years. */
export function squeezedGaps(min: Year, max: Year, tiers?: YearData[]): [Year, Year][] {
	if (!weighted(min, max, tiers)) return [];
	const out: [Year, Year][] = [];
	let y = min;
	while (y <= max) {
		if ((tiers![y - min] ?? null) !== null) {
			y++;
			continue;
		}
		let z = y;
		while (z + 1 <= max && (tiers![z + 1 - min] ?? null) === null) z++;
		// A track without any data has nothing to make room for.
		if (z - y + 1 >= GAP_YEARS && !(y === min && z === max)) out.push([y, z]);
		y = z + 1;
	}
	return out;
}

const eraWeight = (y: Year) =>
	y < EDGE_ERAS[0] ? ERA_WEIGHTS[0] : y < EDGE_ERAS[1] ? ERA_WEIGHTS[1] : ERA_WEIGHTS[2];

/**
 * Fractions 0..1 along the track: year y occupies [edges[y-min], edges[y-min+1]). Linear while
 * `tiers` is loading or the track is short.
 */
export function trackScale(min: Year, max: Year, tiers?: YearData[]): number[] {
	const n = max - min + 1;
	if (!weighted(min, max, tiers)) return Array.from({ length: n + 1 }, (_, i) => i / n);
	const weights: number[] = Array.from({ length: n }, (_, i) => eraWeight(min + i));
	for (const [a, b] of squeezedGaps(min, max, tiers))
		for (let y = a; y <= b; y++) weights[y - min] = GAP_WEIGHT / (b - a + 1);
	const edges = [0];
	let sum = 0;
	for (const w of weights) edges.push((sum += w));
	return edges.map((e) => e / sum);
}

/** The year at fraction f (0..1) of the track, kept within it. */
export function yearAt(edges: number[], min: Year, f: number): Year {
	const n = edges.length - 1;
	// The last edge at or before f.
	let [lo, hi] = [0, n - 1];
	while (lo < hi) {
		const mid = (lo + hi + 1) >> 1;
		if (edges[mid]! <= f) lo = mid;
		else hi = mid - 1;
	}
	return min + lo;
}

/** A year's start, the width of years y0..y1, and a year's middle, in percent of the track. */
export const leftOf = (edges: number[], min: Year, y: Year) => edges[y - min]! * 100;
export const widthOf = (edges: number[], min: Year, y0: Year, y1: Year) =>
	(edges[y1 - min + 1]! - edges[y0 - min]!) * 100;
export const centreOf = (edges: number[], min: Year, y: Year) =>
	(edges[y - min]! + edges[y - min + 1]!) * 50;

export interface Band {
	tier: YearData;
	/** Position and width along the track, in percent. */
	left: number;
	width: number;
	/** The band's first year, counted from the track's start, and how many years it covers. */
	start: number;
	years: number;
}

/**
 * The slider track as bands, one per run of years with the same tier (U2). Each tier is drawn
 * with its own pattern as well as its colour, so the shading doesn't rely on colour alone.
 */
export function trackBands(tiers: YearData[], edges?: number[]): Band[] {
	const e = edges ?? Array.from({ length: tiers.length + 1 }, (_, i) => i / tiers.length);
	const out: Band[] = [];
	let i = 0;
	while (i < tiers.length) {
		let j = i;
		while (j + 1 < tiers.length && tiers[j + 1] === tiers[i]) j++;
		out.push({
			tier: tiers[i] ?? null,
			left: e[i]! * 100,
			width: (e[j + 1]! - e[i]!) * 100,
			start: i,
			years: j + 1 - i
		});
		i = j + 1;
	}
	return out;
}

export interface Tick {
	year: Year;
	/** Middle of the year, in percent of the track: where its label is centred. */
	at: number;
	/** Whether the year is written; an era boundary too near another label keeps only its seam. */
	label: boolean;
	/** Where the scale changes density, at the year's start (an era boundary), in percent. */
	seam?: number;
	/** The track's first or last year, its label set against that end. */
	end?: 'start' | 'end';
	/** Which label gives way when two crowd each other: the higher rank. */
	rank: number;
}

/** Labels kept apart by this share of the track; the ends' labels hang inward, so more there. */
const TICK_GAP = 0.12;
const END_GAP = 0.15;

/**
 * Labelled years under a weighted track: its ends, each era boundary inside it, and the first year
 * after each squeezed gap. A label too near one already kept is dropped (ends first, then
 * 1900, then the rest). Era boundaries in a squeezed gap get neither a label nor a seam.
 */
export function trackTicks(min: Year, max: Year, tiers?: YearData[]): Tick[] {
	if (!weighted(min, max, tiers)) return [];
	const edges = trackScale(min, max, tiers);
	const gaps = squeezedGaps(min, max, tiers);
	const inGap = (y: Year) => gaps.some(([a, b]) => a < y && y <= b);
	const at = (y: Year) => centreOf(edges, min, y);
	const out: Tick[] = [
		{ year: min, at: at(min), label: true, end: 'start', rank: 0 },
		{ year: max, at: at(max), label: true, end: 'end', rank: 1 }
	];
	const eras = EDGE_ERAS.filter((y) => y > min && y < max && !inGap(y)).sort(
		(a, b) => Number(b === 1900) - Number(a === 1900)
	);
	const candidates: Tick[] = [
		...eras.map((y) => ({ year: y, seam: leftOf(edges, min, y) })),
		...gaps.map(([, b]) => ({ year: b + 1 })).filter(({ year: y }) => y > min && y < max)
	].map((t, i) => ({ ...t, at: at(t.year), label: true, rank: i + 2 }));
	for (const t of candidates) {
		const same = out.find((k) => k.year === t.year);
		if (same) {
			same.seam ??= t.seam;
			continue;
		}
		t.label = out.every(
			(k) => !k.label || Math.abs(k.at - t.at) >= (k.end ? END_GAP : TICK_GAP) * 100 - 1e-9
		);
		if (t.label || t.seam !== undefined) out.push(t);
	}
	return out.sort((a, b) => a.at - b.at);
}
