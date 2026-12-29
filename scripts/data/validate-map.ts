/** Checks on static/data/map/ (docs/spec.md §4.6): that every area can be drawn, dated and named. */
import type { GeometryCollection, Topology } from 'topojson-specification';
import {
	areasAt,
	bordersFor,
	nameIn,
	type MapData,
	type ShapeRef
} from '../../src/lib/domain/map.js';
import type { TimelinePlace } from '../../src/lib/domain/place-timeline.js';
import type { Catalog, Year } from '../../src/lib/domain/types.js';

export function checkMap(
	map: MapData,
	files: Record<string, Topology>,
	catalog: Catalog,
	now: Year
): string[] {
	const problems: string[] = [];
	const rows = (file: string, layer: string) =>
		(
			files[file]!.objects[layer] as GeometryCollection<{ id: string; from?: Year; to?: Year }>
		).geometries.map((g) => g.properties as { id: string; from?: Year; to?: Year });
	const today = new Set([
		...rows('today', 'territories').map((r) => `t:${r.id}`),
		...rows('today', 'regions').map((r) => `r:${r.id}`)
	]);
	/** The years each state is drawn in, by shape. */
	const drawn = new Map<string, [Year, Year][]>();
	for (const { file, from } of map.borders)
		if (file !== 'today')
			for (const r of rows(file, 'states')) {
				const ref = `${from >= 1886 ? 'c' : 'h'}:${r.id}`;
				drawn.set(ref, [...(drawn.get(ref) ?? []), [r.from!, r.to!]]);
			}
	const missing = (ref: string, year: Year) =>
		today.has(ref) ? false : !drawn.get(ref)?.some(([a, b]) => a <= year && year <= b);

	for (const c of catalog.currencies) {
		// A good, unlike a unit that countries share, need not be money anywhere, with a note or without
		if (!c.issuers.length && (c.kind === 'other' || !map.notes[c.id])) continue;
		if (!map.areas[c.id]) problems.push(`map ${c.id}: no area`);
		for (let y = c.validFrom ?? now; y <= (c.validTo ?? now); y++) {
			if (!areasAt(map, c.id, y).length) {
				problems.push(`map ${c.id}: nowhere in ${y}`);
				break;
			}
		}
	}
	const ids = new Set(catalog.currencies.map((c) => c.id));
	for (const [id, areas] of Object.entries(map.areas)) {
		if (!ids.has(id)) problems.push(`map ${id}: not in the catalog`);
		for (const [ref, from, to, approximate, as] of areas) {
			if (as !== undefined) {
				if (!approximate) problems.push(`map ${id} ${ref}: borders of ${as}, not hatched`);
				// In the file of the years it is drawn in, or the map wouldn't find it.
				for (const y of [from, to ?? now]) {
					const file = bordersFor(map, y)!.file;
					if (
						!rows(file, 'states').some((r) => r.id === ref.slice(2) && r.from! <= as && as <= r.to!)
					)
						problems.push(`map ${id} ${ref}: no borders of ${as} for ${y}`);
				}
				continue;
			}
			if (to !== null && from > to) problems.push(`map ${id} ${ref}: ${from}–${to}`);
			for (const y of [from, to ?? now])
				if (missing(ref, y)) problems.push(`map ${id} ${ref}: no shape in ${y}`);
			if (ref.startsWith('c:') && !nameIn(map.states[ref.slice(2)] ?? [], from))
				problems.push(`map ${id} ${ref}: no name in ${from}`);
		}
	}
	for (const id of Object.keys(map.notes))
		if (!map.areas[id]) problems.push(`map ${id}: a note, but no area`);
	const everyArea = Object.entries(map.areas);
	for (const [ref, notes] of Object.entries(map.stateNotes))
		for (const { from, to, text, source, url } of notes) {
			const at = `map note ${ref} ${from}–${to}`;
			if (from > to) problems.push(`${at}: ends before it starts`);
			if (!text || !source || !url.startsWith('https://'))
				problems.push(`${at}: no text or source`);
			// Its ends only: some states have years without borders in between.
			for (const y of [from, to]) if (missing(ref, y)) problems.push(`${at}: no shape in ${y}`);
			// Said to have no money of its own, and drawn with some: one of the two is wrong.
			for (const [id, areas] of everyArea)
				if (areas.some(([r, a, b]) => r === (ref as ShapeRef) && a <= to && from <= (b ?? now)))
					problems.push(`${at}: ${id} is drawn there`);
		}
	for (const { file, source } of map.borders) {
		if (!files[file]) problems.push(`map: no file ${file}`);
		if (!map.sources.some((s) => s.id === source && s.license))
			problems.push(`map ${file}: no source or licence for ${source}`);
	}
	if (!bordersFor(map, now)) problems.push(`map: no borders for ${now}`);
	return problems;
}

/** The timeline's rows: every currency the map draws is in one, in every year it is drawn. */
export function checkPlaces(map: MapData, places: readonly TimelinePlace[], now: Year): string[] {
	const problems: string[] = [];
	const rows = new Map<string, [Year, Year][]>();
	for (const { ref, uses } of places) {
		if (!uses.length) problems.push(`places ${ref}: empty`);
		if (ref.startsWith('r:') && !map.regions[ref.slice(2)]) problems.push(`places ${ref}: no name`);
		for (const [id, from, to] of uses) {
			if (!map.areas[id]) problems.push(`places ${ref}: ${id} is not on the map`);
			if (to !== null && from > to) problems.push(`places ${ref} ${id}: ${from}–${to}`);
			rows.set(id, [...(rows.get(id) ?? []), [from, to ?? now]]);
		}
	}
	for (const [id, areas] of Object.entries(map.areas))
		for (const [, from, to] of areas)
			for (let y = from; y <= (to ?? now); y++)
				if (!rows.get(id)?.some(([a, b]) => a <= y && y <= b)) {
					problems.push(`places: ${id} in no row in ${y}`);
					break;
				}
	return problems;
}
