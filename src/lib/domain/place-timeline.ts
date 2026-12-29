/**
 * The map's timeline (docs/spec.md §4.6, W9): each place of today with the currencies used there,
 * laid out in lanes so that those in use together are side by side. No drawing here.
 */
import { onlyWhenChosen, type ShapeRef } from './map.js';
import type { Currency, CurrencyId, Year } from './types.js';

export const CONTINENTS = ['Africa', 'Americas', 'Asia', 'Europe', 'Oceania'] as const;
export type Continent = (typeof CONTINENTS)[number];

/**
 * A currency used in a place from a year to a year, both included; null while it is in use.
 * `part`: in a part of the place, or somewhere within it.
 */
export type PlaceUse = [id: CurrencyId, from: Year, to: Year | null, part?: 1];

export interface TimelinePlace {
	/** One of the map's shapes: `t:` a territory, `r:` a place named apart. */
	ref: ShapeRef;
	continent: Continent;
	uses: PlaceUse[];
}

export interface PlacesData {
	version: string;
	generatedAt: string;
	places: TimelinePlace[];
}

const end = (to: Year | null) => to ?? Infinity;

/** The uses of one currency, joined where they meet or overlap; all over counts before in part. */
function joined(id: CurrencyId, uses: PlaceUse[]): PlaceUse[] {
	const edges = [...new Set(uses.flatMap((u) => [u[1], end(u[2]) + 1]))].sort((a, b) => a - b);
	const out: PlaceUse[] = [];
	edges.slice(0, -1).forEach((from, i) => {
		const at = uses.filter((u) => u[1] <= from && from <= end(u[2]));
		if (!at.length) return;
		const part = at.every((u) => u[3]);
		const to = edges[i + 1]! === Infinity ? null : edges[i + 1]! - 1;
		const last = out.at(-1);
		if (last && end(last[2]) === from - 1 && !!last[3] === part) last[2] = to;
		else out.push(part ? [id, from, to, 1] : [id, from, to]);
	});
	return out;
}

/**
 * The places with the currencies known by several codes under the one they are listed by, as
 * `byEntry` has them on the map. Those shown `onlyWhenChosen` are left out, but for the one `chosen`,
 * and so are places left with nothing.
 */
export function placesByEntry(
	places: readonly TimelinePlace[],
	entry: (id: CurrencyId) => Pick<Currency, 'id' | 'kind'> | undefined,
	chosen?: CurrencyId
): TimelinePlace[] {
	return places
		.map((p) => {
			const byId = new Map<CurrencyId, PlaceUse[]>();
			for (const use of p.uses) {
				const c = entry(use[0]);
				if (c && (!onlyWhenChosen(c) || c.id === chosen))
					byId.set(c.id, [...(byId.get(c.id) ?? []), use]);
			}
			const uses = [...byId].flatMap(([id, list]) => joined(id, list));
			return { ...p, uses: uses.sort((a, b) => a[1] - b[1] || end(b[2]) - end(a[2])) };
		})
		.filter((p) => p.uses.length);
}

/** What was in use in a place in a year. */
export const usedIn = (place: TimelinePlace, year: Year): PlaceUse[] =>
	place.uses.filter(([, from, to]) => from <= year && year <= end(to));

export interface Bar {
	id: CurrencyId;
	from: Year;
	/** The last year drawn. */
	to: Year;
	/** The use it stands for. */
	use: PlaceUse;
	lane: number;
}

/**
 * The bars of a row from `first` to `last`, each currency keeping to one lane. A currency that ends
 * in the year another begins hands its lane over, and its bar stops short of that year.
 */
export function lanesOf(
	uses: readonly PlaceUse[],
	first: Year,
	last: Year
): { bars: Bar[]; lanes: number } {
	const byId = Map.groupBy(
		uses.filter(([, from, to]) => from <= last && end(to) >= first),
		(u) => u[0]
	);
	/** The last bar in each lane. */
	const ends: Bar[] = [];
	const bars: Bar[] = [];
	for (const [id, list] of byId) {
		const from = Math.max(first, list[0]![1]);
		let lane = ends.findIndex((b) => b.to < from || (b.to === from && b.from < from));
		if (lane < 0) lane = ends.length;
		const before = ends[lane];
		if (before?.to === from) before.to = from - 1;
		for (const use of list) {
			const bar = {
				id,
				from: Math.max(first, use[1]),
				to: Math.min(last, end(use[2])),
				use,
				lane
			};
			bars.push(bar);
			ends[lane] = bar;
		}
	}
	return { bars, lanes: ends.length };
}

const ROUND = [1000, 500, 100, 50, 25, 10, 5];
/**
 * Years to mark on an axis, the roundest first, none nearer to another than `gap`. `at`: where a
 * year is, in the same unit.
 */
export function roundYears(
	first: Year,
	last: Year,
	at: (year: Year) => number,
	gap: number
): Year[] {
	const out: Year[] = [];
	for (const step of ROUND)
		for (let y = Math.floor(first / step) * step; y <= last; y += step) {
			// 500 BCE is year −499; and as there was no year 0, 1 CE is marked in its place.
			const year = y <= 0 ? y + 1 : y;
			if (year < first || year > last) continue;
			if (out.every((o) => Math.abs(at(o) - at(year)) >= gap)) out.push(year);
		}
	return out.sort((a, b) => a - b);
}
