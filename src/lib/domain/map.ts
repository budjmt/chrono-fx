/**
 * Where each currency was used, and when (docs/spec.md §4.6): lookups in what `pnpm data:map`
 * worked out. No drawing here.
 */
import type { Currency, CurrencyId, Source, Year } from './types.js';

/**
 * A shape in one of the border files:
 * - `t:DE` a territory by today's borders (catalogue code);
 * - `r:US-NY` a part of one, by today's borders (ISO 3166-2);
 * - `c:365` a state of 1886–2011 (its CShapes number);
 * - `h:Roman Empire` a state before 1886 (its name in Cliopatria);
 * - `d:B12` a disputed area (its number in Natural Earth), over the others.
 */
export type ShapeRef = `${'t' | 'r' | 'c' | 'h' | 'd'}:${string}`;

/**
 * A shape a currency was used in, from a year to a year, both included. The last is null while it
 * is in use. `approximate`: it was used somewhere within these borders, which are of today or,
 * with `as`, of the state in that other year, the nearest in which the source has it.
 */
export type Area = [shape: ShapeRef, from: Year, to: Year | null, approximate?: 1, as?: Year];

/** A name and the last year it was in use; the last has none. */
export type DatedName = [name: string, until: Year | null];

/** What a currency's area stands for, where that isn't plain, with its source. */
export interface MapNote {
	text: string;
	source: string;
	url: string;
}

/** What is known of how people paid in a state without coins, in the years given, both included. */
export interface StateNote extends MapNote {
	from: Year;
	to: Year;
}

export interface MapData {
	version: string;
	generatedAt: string;
	areas: Record<CurrencyId, Area[]>;
	/** Names of the states of 1886–2011, by CShapes number. */
	states: Record<string, DatedName[]>;
	/** Names today's countries had until lately, by code: for years after the states above. */
	renamed: Record<string, DatedName[]>;
	/** Names of the parts of countries, by ISO 3166-2 code. */
	regions: Record<string, string>;
	towns: { at: [lon: number, lat: number]; from: Year; names: DatedName[] }[];
	/** The border files, by the years they are for. */
	borders: { file: string; from: Year; to: Year | null; source: string }[];
	/** What some areas stand for, by currency: units of account shared by several countries. */
	notes: Record<CurrencyId, MapNote>;
	/** How people paid in states without coins, by shape. No note: the app doesn't have their money. */
	stateNotes: Record<ShapeRef, StateNote[]>;
	sources: Source[];
}

const within = (year: Year, from: Year, to: Year | null) =>
	from <= year && (to ?? Infinity) >= year;

/**
 * The areas a currency was used in in a year, each once: one known by several codes can have two of
 * them in the same place and year (Zimbabwe's dollars of 2008 and 2009), and what was used all over
 * a place says more than what was used within it.
 */
export function areasAt(map: MapData, id: CurrencyId, year: Year): Area[] {
	const out = new Map<ShapeRef, Area>();
	for (const area of map.areas[id] ?? []) {
		const [ref, from, to, approximate] = area;
		if (within(year, from, to) && (!out.has(ref) || !approximate)) out.set(ref, area);
	}
	return [...out.values()];
}

/**
 * The areas of currencies known by several codes, all under the one they are listed by (the Soviet
 * rouble's three, under SUR): `entry` gives it.
 */
export function byEntry(
	map: MapData,
	entry: (id: CurrencyId) => Pick<Currency, 'id'> | undefined
): MapData {
	const areas: Record<CurrencyId, Area[]> = {};
	for (const [id, list] of Object.entries(map.areas)) {
		const c = entry(id);
		if (c) areas[c.id] = [...(areas[c.id] ?? []), ...list];
	}
	for (const list of Object.values(areas)) list.sort((a, b) => a[1] - b[1]);
	return { ...map, areas };
}

/** Units of account people paid in as well, in notes, tokens or the thing itself. */
export const ALSO_PAID_IN: ReadonlySet<CurrencyId> = new Set(['X-MBV', 'X-VAT', 'X-XWA']);
/** Never paid in, but shown with the others all the same: the Chinese customs' tael (the user, 2026-12-28). */
const SHOWN_WITH_ALL: ReadonlySet<CurrencyId> = new Set([...ALSO_PAID_IN, 'X-CNK']);

/** Whether a currency is on the map, timeline and list only when chosen: most units of account (W1). */
export const onlyWhenChosen = (c: Pick<Currency, 'id' | 'kind'>) =>
	c.kind === 'account' && !SHOWN_WITH_ALL.has(c.id);

/** Every currency with an area in a year, with its areas, but for those `leftOut` (`onlyWhenChosen`). */
export function currenciesAt(
	map: MapData,
	year: Year,
	leftOut: (id: CurrencyId) => boolean = () => false
): Map<CurrencyId, Area[]> {
	const out = new Map<CurrencyId, Area[]>();
	for (const id of Object.keys(map.areas)) {
		if (leftOut(id)) continue;
		const areas = areasAt(map, id, year);
		if (areas.length) out.set(id, areas);
	}
	return out;
}

/** What is known of a state without coins in a year. */
export const stateNoteAt = (map: MapData, ref: ShapeRef, year: Year): StateNote | undefined =>
	map.stateNotes[ref]?.find((n) => within(year, n.from, n.to));

/** The first and last year a currency has an area: `now` for one in use. */
export function yearsOf(map: MapData, id: CurrencyId, now: Year): [Year, Year] | undefined {
	const areas = map.areas[id];
	if (!areas?.length) return undefined;
	return [
		Math.min(...areas.map((a) => a[1])),
		Math.min(now, Math.max(...areas.map((a) => a[2] ?? now)))
	];
}

/** The name in use in a year. */
export const nameIn = (names: readonly DatedName[], year: Year): string | undefined =>
	names.find(([, until]) => until === null || year <= until)?.[0];

/** Which border file a year's borders are in. */
export const bordersFor = (map: MapData, year: Year) =>
	map.borders.find((b) => within(year, b.from, b.to));

/**
 * What a shape is called in a year. `place` names today's territories.
 */
export function shapeName(
	map: MapData,
	ref: ShapeRef,
	year: Year,
	place: (code: string) => string
): string {
	const key = ref.slice(2);
	if (ref.startsWith('c:')) return nameIn(map.states[key] ?? [], year) ?? key;
	if (ref.startsWith('h:')) return key;
	if (ref.startsWith('r:')) return map.regions[key] ?? key;
	// Before 2012 today's borders stand in for others, and have today's name.
	return (year >= 2012 && nameIn(map.renamed[key] ?? [], year)) || place(key);
}

/** The years in which what a currency covered changed, its first among them. */
export function changesOf(map: MapData, id: CurrencyId, last: Year): Year[] {
	const years = new Set<Year>();
	const end = yearsOf(map, id, last)?.[1] ?? last;
	for (const [, from, to] of map.areas[id] ?? []) {
		years.add(from);
		if (to !== null && to < last) years.add(to + 1);
	}
	return [...years].filter((y) => y <= end).sort((a, b) => a - b);
}
