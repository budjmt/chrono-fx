/**
 * The rows of the map's timeline (docs/spec.md §4.6, W9): for each place of today, which currencies
 * were used there and when, worked out from the areas the map draws them in.
 */
import { createRequire } from 'node:module';
import type { MultiPolygon, Polygon, Position } from 'geojson';
import type { Area, MapData, ShapeRef } from '../../src/lib/domain/map.js';
import type { Continent, PlaceUse, TimelinePlace } from '../../src/lib/domain/place-timeline.js';
import type { CurrencyId, Year } from '../../src/lib/domain/types.js';
import { sha, shapeHash, type Results } from './map-reuse.js';

type Shape = Polygon | MultiPolygon;
/** A state's borders in some years. */
export interface StateShape {
	ref: ShapeRef;
	from: Year;
	to: Year;
	shape: Shape;
}

/** Points tried in each shape. */
const POINTS = 60;
/** The share of a place that a currency's states must hold to count as all of it, */
const ALL = 0.9;
/** and to count at all, */
const SOME = 0.1;
/** unless this share of a state lies in the place: more than a rough border puts there by mistake. */
const MOST = 0.25;

const require = createRequire(import.meta.url);
/** UN M49's continents, by CLDR's containment. */
const CONTINENTS: Record<string, Continent> = {
	'002': 'Africa',
	'019': 'Americas',
	'142': 'Asia',
	'150': 'Europe',
	'009': 'Oceania'
};
/** Places that ISO 3166 doesn't have: the continent, as CLDR has none for them. */
const CONTINENT_OF: Record<string, Continent> = {
	'X-PMR': 'Europe',
	'X-SLD': 'Africa',
	'X-DONETSK': 'Europe',
	'X-LUHANSK': 'Europe',
	'X-CYPRUS-N': 'Asia',
	'X-ABKHAZIA': 'Asia',
	'X-OSSETIA-S': 'Asia',
	'X-GOLAN': 'Asia',
	'UA-40': 'Europe',
	'UA-43': 'Europe',
	'CN-XZ': 'Asia'
};

function continents(): Map<string, Continent> {
	const { territoryContainment: within } =
		require('cldr-core/supplemental/territoryContainment.json').supplemental as {
			territoryContainment: Record<string, { _contains: string[] }>;
		};
	const out = new Map(Object.entries(CONTINENT_OF));
	const add = (code: string, name: Continent) => {
		if (/^[A-Z]{2}$/.test(code) && !within[code]) out.set(code, name);
		else for (const c of within[code]?._contains ?? []) add(c, name);
	};
	for (const [code, name] of Object.entries(CONTINENTS)) add(code, name);
	return out;
}

type Box = [x0: number, y0: number, x1: number, y1: number];
interface Part {
	box: Box;
	area: number;
	first: Position;
	/** Its edges as x, y, x, y, by the bands of latitude they cross: a point meets only its band's. */
	bands: Map<number, number[]>;
}
/** A band's height in degrees. */
const BAND = 0.5;
const bandOf = (y: number) => Math.floor(y / BAND);

/** An outline without the points that hardly move it: asking about every bend of a coast took minutes. */
function thinned(ring: Position[]): Position[] {
	const xs = ring.map((p) => p[0]!);
	const ys = ring.map((p) => p[1]!);
	const span = (n: number[]) =>
		n.reduce((a, b) => Math.max(a, b)) - n.reduce((a, b) => Math.min(a, b));
	const least = Math.min(0.1, Math.max(span(xs), span(ys)) / 100);
	const out = [ring[0]!];
	for (const p of ring) {
		const [x, y] = out.at(-1)!;
		if (Math.abs(p[0]! - x!) + Math.abs(p[1]! - y!) >= least) out.push(p);
	}
	return out;
}

/** On the plate, which is enough to ask whether a point is inside: no border here crosses a pole. */
function partsOf(shape: Shape): Part[] {
	const polygons = shape.type === 'Polygon' ? [shape.coordinates] : shape.coordinates;
	return polygons.map((full) => {
		const rings = full.map(thinned);
		const box: Box = [Infinity, Infinity, -Infinity, -Infinity];
		let twice = 0;
		const outer = rings[0]!;
		outer.forEach(([x, y], i) => {
			box[0] = Math.min(box[0], x!);
			box[1] = Math.min(box[1], y!);
			box[2] = Math.max(box[2], x!);
			box[3] = Math.max(box[3], y!);
			const [nx, ny] = outer[(i + 1) % outer.length]!;
			twice += x! * ny! - nx! * y!;
		});
		const bands: Part['bands'] = new Map();
		for (const ring of rings)
			for (let i = 0, j = ring.length - 1; i < ring.length; j = i++) {
				const [xi, yi] = ring[i]! as [number, number];
				const [xj, yj] = ring[j]! as [number, number];
				if (yi === yj) continue;
				const last = bandOf(Math.max(yi, yj));
				for (let b = bandOf(Math.min(yi, yj)); b <= last; b++) {
					const edges = bands.get(b);
					if (edges) edges.push(xi, yi, xj, yj);
					else bands.set(b, [xi, yi, xj, yj]);
				}
			}
		const squeeze = Math.cos((((box[1] + box[3]) / 2) * Math.PI) / 180);
		return { box, area: (Math.abs(twice) / 2) * squeeze, first: outer[0]!, bands };
	});
}

function holds({ box, bands }: Part, point: Position): boolean {
	const [x, y] = point as [number, number];
	if (x < box[0] || x > box[2] || y < box[1] || y > box[3]) return false;
	const e = bands.get(bandOf(y));
	if (!e) return false;
	let odd = false;
	for (let i = 0; i < e.length; i += 4)
		if (
			e[i + 1]! > y !== e[i + 3]! > y &&
			x < ((e[i + 2]! - e[i]!) * (y - e[i + 1]!)) / (e[i + 3]! - e[i + 1]!) + e[i]!
		)
			odd = !odd;
	return odd;
}

/** Points spread evenly over a shape: at least one, in its largest part. */
function pointsIn(parts: Part[]): Position[] {
	const total = parts.reduce((sum, p) => sum + p.area, 0);
	const grid = (part: Part, step: number) => {
		const out: Position[] = [];
		const [x0, y0, x1, y1] = part.box;
		for (let y = y0 + step / 2; y < y1; y += step) {
			const across = step / Math.max(0.05, Math.cos((y * Math.PI) / 180));
			for (let x = x0 + across / 2; x < x1; x += across) if (holds(part, [x, y])) out.push([x, y]);
		}
		return out;
	};
	const step = Math.sqrt(total / POINTS);
	const out = parts.filter((p) => p.area > total / POINTS).flatMap((p) => grid(p, step));
	if (out.length) return out;
	const largest = parts.reduce((a, b) => (b.area > a.area ? b : a));
	for (let s = Math.sqrt(largest.area); s > 1e-6; s /= 2) {
		const found = grid(largest, s);
		if (found.length) return found;
	}
	return [largest.first];
}

const shareOf = (points: Position[], parts: Part[]) =>
	points.filter((p) => parts.some((part) => holds(part, p))).length / points.length;
const meets = (a: Box, b: Box) => a[0] <= b[2] && b[0] <= a[2] && a[1] <= b[3] && b[1] <= a[3];
const boxOf = (parts: Part[]): Box => [
	Math.min(...parts.map((p) => p.box[0])),
	Math.min(...parts.map((p) => p.box[1])),
	Math.max(...parts.map((p) => p.box[2])),
	Math.max(...parts.map((p) => p.box[3]))
];

/** What a shape holds of a place, and whether a good part of the shape lies there. */
export interface Cover {
	share: number;
	mostly: boolean;
}

export function timelinePlaces(
	areas: MapData['areas'],
	territories: Map<string, Shape>,
	regions: Map<string, Shape>,
	/** Regions with a row of their own. */
	apart: Iterable<string>,
	states: StateShape[],
	now: Year,
	/** How shapes covered the rows before. */
	before?: Results<[ShapeRef, Cover][]>
): TimelinePlace[] {
	const measured = (shape: Shape) => {
		const parts = partsOf(shape);
		return { parts, box: boxOf(parts), points: pointsIn(parts) };
	};
	const continent = continents();
	const listed = [
		...[...territories].map(([code, shape]) => ({ ref: `t:${code}` as ShapeRef, shape })),
		...[...apart].map((r) => ({ ref: `r:${r}` as ShapeRef, shape: regions.get(r)! }))
	];
	const rowsHash = sha(...listed.flatMap(({ ref, shape }) => [ref, shapeHash(shape)]));
	const rows = listed.map(({ ref }) => ({ ref }));
	let measuredRows: ({ ref: ShapeRef } & ReturnType<typeof measured>)[] | undefined;

	/** How each shape of the map covers each row, where it does. */
	const covers = (shape: Shape): Map<ShapeRef, Cover> => {
		const key = sha(rowsHash, shapeHash(shape));
		const had = before?.get(key);
		if (had) return new Map(had);
		const found = coversOf(shape);
		before?.set(key, [...found]);
		return found;
	};
	const coversOf = (shape: Shape): Map<ShapeRef, Cover> => {
		measuredRows ??= listed.map(({ ref, shape }) => ({ ref, ...measured(shape) }));
		const parts = partsOf(shape);
		let points: Position[] | undefined;
		const out = new Map<ShapeRef, Cover>();
		for (const row of measuredRows) {
			const near = parts.filter((p) => meets(p.box, row.box));
			if (!near.length) continue;
			const share = shareOf(row.points, near);
			const mostly = share < ALL && shareOf((points ??= pointsIn(parts)), row.parts) >= MOST;
			if (share || mostly) out.set(row.ref, { share, mostly });
		}
		return out;
	};
	const byRef = new Map<ShapeRef, { from: Year; to: Year; covers: Map<ShapeRef, Cover> }[]>();
	/** The years in which some currency is drawn in a shape. */
	const used = new Map<ShapeRef, [Year, Year][]>();
	for (const [ref, from, to, , as] of Object.values(areas).flat())
		used.set(ref, [...(used.get(ref) ?? []), as === undefined ? [from, to ?? now] : [as, as]]);
	const add = (ref: ShapeRef, from: Year, to: Year, shape: Shape) => {
		if (used.get(ref)?.some(([a, b]) => a <= to && from <= b))
			byRef.set(ref, [...(byRef.get(ref) ?? []), { from, to, covers: covers(shape) }]);
	};
	for (const s of states) add(s.ref, s.from, s.to, s.shape);
	for (const [code, shape] of territories) add(`t:${code}`, -Infinity, Infinity, shape);
	for (const [code, shape] of regions) add(`r:${code}`, -Infinity, Infinity, shape);

	/** What one currency covered of a row in a year: `near`, by the row's own shape or a region's. */
	interface Held {
		/** By its own shape or a region of today; by the states of the time. */
		near: number;
		states: number;
		/** Somewhere within it, or a small state inside it. */
		nearPart: boolean;
		statesPart: boolean;
		/** Said to be only somewhere within it: the dirham in Western Sahara, whatever Morocco's borders say. */
		rough: boolean;
		/** The most that any one shape has of it. */
		most: number;
	}
	const found = new Map(rows.map((r) => [r.ref, new Map<CurrencyId, Map<Year, Held>>()]));
	const ownYears = new Map(rows.map((r) => [r.ref, new Set<Year>()]));
	/** Years in which a place named apart had its own money somewhere within it: Tibet's, beside China's. */
	const roughYears = new Map(rows.map((r) => [r.ref, new Set<Year>()]));
	const each = (id: CurrencyId, [ref, from, to, approximate, as]: Area) => {
		const shapes = (byRef.get(ref) ?? []).flatMap((s) =>
			// In the borders of another year: for the area's own years.
			as === undefined ? [s] : s.from <= as && as <= s.to ? [{ ...s, from, to: to ?? now }] : []
		);
		for (const shape of shapes)
			for (const [row, { share, mostly }] of shape.covers) {
				// Today's countries don't lie in each other, whatever a rough border says; and somewhere in
				// a country is not known to be in the part of it that has a row of its own.
				if (ref.startsWith('t:') && row !== ref && (approximate || row.startsWith('t:'))) continue;
				if (approximate && row !== ref && row.startsWith('r:')) continue;
				// A country counts like a state of the time for a part of it with money of its own.
				const own = row === ref || ref.startsWith('r:');
				const years = found.get(row)!;
				if (!years.has(id)) years.set(id, new Map());
				const at = years.get(id)!;
				for (let y = Math.max(from, shape.from); y <= Math.min(to ?? now, shape.to); y++) {
					if (row === ref && !approximate) ownYears.get(row)!.add(y);
					else if (row === ref && row.startsWith('r:')) roughYears.get(row)!.add(y);
					if (!at.has(y))
						at.set(y, {
							near: 0,
							states: 0,
							nearPart: false,
							statesPart: false,
							rough: false,
							most: 0
						});
					const held = at.get(y)!;
					held.most = Math.max(held.most, share);
					held.rough ||= row === ref && !!approximate;
					if (own) {
						if (approximate) held.nearPart ||= row === ref || share >= SOME;
						else held.near += share;
						held.nearPart ||= mostly;
					} else {
						if (approximate) held.statesPart ||= share >= SOME;
						else held.states += share;
						held.statesPart ||= mostly;
					}
				}
			}
	};
	for (const [id, list] of Object.entries(areas)) for (const area of list) each(id, area);

	/** Where the row has an area of its own that year, not by a larger state's: Hong Kong's dollar. */
	const coverOf = (held: Held, own: boolean, rough: boolean): 'all' | 'part' | undefined => {
		const share = held.near + (own ? 0 : held.states);
		if (share >= ALL && !((rough || held.rough) && held.near < ALL)) return 'all';
		return share >= SOME || held.nearPart || (!own && held.statesPart) ? 'part' : undefined;
	};

	const covered = (ref: ShapeRef, y: Year, held: Held) =>
		coverOf(held, ownYears.get(ref)!.has(y), roughYears.get(ref)!.has(y));
	/** The row for a currency that covers too little of any that year: Greek cities, strewn along the coasts. */
	const instead = new Map<CurrencyId, Map<Year, { ref: ShapeRef; most: number }>>();
	const inRow = new Set<string>();
	for (const [ref, currencies] of found)
		for (const [id, years] of currencies)
			for (const [y, held] of years) {
				if (covered(ref, y, held)) inRow.add(`${id} ${y}`);
				if (!instead.has(id)) instead.set(id, new Map());
				const best = instead.get(id)!;
				if (held.most > (best.get(y)?.most ?? 0)) best.set(y, { ref, most: held.most });
			}

	return rows
		.map(({ ref }): TimelinePlace => {
			const uses: PlaceUse[] = [];
			for (const [id, years] of found.get(ref)!) {
				const open = areas[id]!.some(([, , to]) => to === null);
				let run: PlaceUse | undefined;
				for (const [y, held] of [...years].sort((a, b) => a[0] - b[0])) {
					const cover =
						covered(ref, y, held) ??
						(!inRow.has(`${id} ${y}`) && instead.get(id)?.get(y)?.ref === ref ? 'part' : undefined);
					if (!cover) continue;
					if (run && run[2] === y - 1 && !!run[3] === (cover === 'part')) run[2] = y;
					else uses.push((run = cover === 'part' ? [id, y, y, 1] : [id, y, y]));
				}
				if (run && run[2] === now && open) run[2] = null;
			}
			const code = ref.slice(2);
			const where = continent.get(code);
			if (!where) throw new Error(`map-places.ts: no continent for ${code}`);
			return {
				ref,
				continent: where,
				uses: uses.sort((a, b) => a[1] - b[1] || a[0].localeCompare(b[0], 'en'))
			};
		})
		.filter((p) => p.uses.length)
		.sort((a, b) => a.ref.localeCompare(b.ref, 'en'));
}
