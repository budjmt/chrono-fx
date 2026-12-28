/** The border files read into shapes to draw (static/data/map/, scripts/data/build-map.ts). */
import { geoArea, geoCentroid, geoDistance } from 'd3-geo';
import type { Feature, MultiLineString, MultiPolygon, Position } from 'geojson';
import { feature, mesh, transform } from 'topojson-client';
import { planarRingArea } from 'topojson-simplify';
import type { GeometryCollection, MultiPolygon as Arcs, Topology } from 'topojson-specification';
import type { ShapeRef } from '#lib/domain/map.js';
import type { Year } from '#lib/domain/types.js';

type Outline = Feature<MultiPolygon>;
/** West, south, east, north. A shape across the date line reaches from −180 to 180. */
export type Box = [west: number, south: number, east: number, north: number];

/**
 * How far the coarser copies are simplified, in square degrees, for views in which that is less
 * than about a pixel and a half: drawing every point of the world's coast took most of a frame's time.
 */
export const DETAILS = [0.05, 0.004, 0.0004];
/** Which copy to draw at so many pixels to a degree; the last is the full one. */
export const levelFor = (pixels: number) => {
	const i = DETAILS.findIndex((d) => d * pixels ** 2 < 1.6);
	return i < 0 ? DETAILS.length : i;
};

/** A ring's area on the plate, narrowed by its latitude: near enough to tell which is the largest. */
function flatArea(ring: Position[]): number {
	let sum = 0;
	let [ax, ay] = ring.at(-1) as [number, number];
	for (const [x, y] of ring as [number, number][]) {
		sum += ax * y - x * ay;
		[ax, ay] = [x, y];
	}
	return Math.abs(sum) * Math.cos((ay * Math.PI) / 180);
}

/**
 * A shape's name and years, and for today's borders what the build works out
 * (scripts/data/map-detail.ts).
 */
export interface BorderProps {
	id: string;
	from?: Year;
	to?: Year;
	area?: number;
	/** The area of its largest part. */
	part?: number;
	at?: [number, number];
	box?: Box;
	/** A disputed area's name, and who administers and claims it (scripts/data/map-contested.ts). */
	name?: string;
	note?: string;
	/** Whose note it is, where not Natural Earth's. */
	by?: string;
	/** When the dispute began and ended (ISO, to the day, month or year), where more is known than the years. */
	since?: string;
	until?: string;
	/** The first year in which the states the note names all were states. */
	named?: Year;
}

/**
 * A border file as built: with the first level of detail each point is drawn at, a digit for each,
 * arc after arc. Working that out took longer than all the rest of opening the map.
 */
export type BorderFile = Topology & { detail: string };

type Geometry = Arcs<BorderProps>;

/**
 * Somaliland lies in a shape that has it too: its coast would be an inner edge. Not Transnistria, which
 * is cut out of Moldova's: left out here, it had a coast all round in every year (the user, 2026-12-27).
 */
const WITHIN_ANOTHER = new Set(['X-SLD']);

/** A border file at every level of detail, from the coarsest to the full one. */
export class Levels {
	static readonly count = DETAILS.length + 1;
	/** In degrees, at each level read so far; the full one first. */
	#arcs: Position[][][] = [];
	#coasts: MultiLineString[] = [];

	constructor(readonly file: BorderFile) {
		const { arcs, transform: scale } = file;
		const place = transform(scale!);
		this.#arcs[DETAILS.length] = arcs.map((arc) => arc.map((p, i) => place(p as never, i > 0)));
	}

	geometries(layer: string): Geometry[] {
		return (this.file.objects[layer] as GeometryCollection<BorderProps>).geometries as Geometry[];
	}

	#at(level: number): Topology {
		let i = 0;
		this.#arcs[level] ??= this.#arcs[DETAILS.length]!.map((arc) =>
			arc.filter(() => +this.file.detail[i++]! <= level)
		);
		return { type: 'Topology', objects: {}, arcs: this.#arcs[level] };
	}

	/** The parts of a shape that are large enough to draw. */
	#kept(level: number, shape: Geometry): Geometry {
		if (level >= DETAILS.length) return shape;
		const topology = this.#at(level);
		// Without the islands and enclaves this small: flattened, a ring could cover the globe.
		const large = (ring: number[]) => {
			const { geometry } = feature(topology, { type: 'Polygon', arcs: [ring] });
			return planarRingArea(geometry.coordinates[0] as never) >= DETAILS[level]!;
		};
		return {
			...shape,
			arcs: shape.arcs
				.filter(([outer]) => outer && large(outer))
				.map(([outer, ...holes]) => [outer!, ...holes.filter(large)])
		};
	}

	/** None where it would be too small to see. */
	outline(level: number, shape: Geometry): Outline | undefined {
		const kept = this.#kept(level, shape);
		return kept.arcs.length ? feature(this.#at(level), kept) : undefined;
	}

	/** Whether the coast at a level has been worked out, which takes a while. */
	hasCoast(level: number): boolean {
		return level in this.#coasts;
	}

	/** The coast: the edges that only one shape of these layers has. */
	coast(level: number, ...layers: string[]): MultiLineString {
		return (this.#coasts[level] ??= mesh(
			this.#at(level),
			{
				type: 'GeometryCollection',
				geometries: layers.flatMap((l) =>
					this.geometries(l)
						.filter((g) => !WITHIN_ANOTHER.has(g.properties!.id))
						.map((g) => this.#kept(level, g))
				)
			} as never,
			(a, b) => a === b
		));
	}
}

export class Shape {
	#outlines: (Outline | undefined)[] = [];
	#area?: number;
	#part?: number;
	#centre?: [number, number];
	#box?: Box;
	#reach?: number;
	readonly ref: ShapeRef;
	readonly from: Year;
	readonly to: Year;

	constructor(
		kind: 't' | 'r' | 'c' | 'h' | 'd',
		readonly levels: Levels,
		readonly geometry: Geometry
	) {
		const props = geometry.properties!;
		this.ref = `${kind}:${props.id}`;
		this.from = props.from ?? -Infinity;
		this.to = props.to ?? Infinity;
		this.#area = props.area;
		this.#part = props.part;
		this.#centre = props.at;
		this.#box = props.box;
	}

	get props(): BorderProps {
		return this.geometry.properties!;
	}

	/** At a level of detail, 0 the coarsest; none where it would be too small to see. */
	outlineAt(level: number): Outline | undefined {
		if (!(level in this.#outlines))
			this.#outlines[level] = this.levels.outline(level, this.geometry);
		return this.#outlines[level];
	}

	get outline() {
		return this.outlineAt(Levels.count - 1)!;
	}

	/** Its area on a sphere of radius 1. */
	get area() {
		return (this.#area ??= geoArea(this.outline));
	}

	#largest(): [rings: Position[][], area: number] {
		let largest: Position[][] = [];
		let size = -1;
		for (const rings of this.outline.geometry.coordinates) {
			const area = flatArea(rings[0]!);
			if (area > size) [largest, size] = [rings, area];
		}
		return [largest, size];
	}

	/** The area of its largest part, as `area`: a country of small islands can be seen only by that. */
	get part(): number {
		// The rings' area is twice their own, in square degrees.
		return (this.#part ??= (this.#largest()[1] / 2) * (Math.PI / 180) ** 2);
	}

	/** Where its name goes: the middle of its largest part. */
	get centre(): [number, number] {
		if (this.#centre) return this.#centre;
		const [largest] = this.#largest();
		const at = geoCentroid({ type: 'Polygon', coordinates: largest });
		// A place too small to have an area: any point of it.
		return (this.#centre = Number.isFinite(at[0]) ? at : (largest[0]![0] as never));
	}

	get box(): Box {
		if (this.#box) return this.#box;
		const box: Box = [180, 90, -180, -90];
		for (const [ring] of this.outline.geometry.coordinates)
			for (const [x, y] of ring as [number, number][]) {
				if (x < box[0]) box[0] = x;
				if (y < box[1]) box[1] = y;
				if (x > box[2]) box[2] = x;
				if (y > box[3]) box[3] = y;
			}
		return (this.#box = box);
	}

	/** No point of it is farther than this from its centre, in radians. */
	get reach(): number {
		if (this.#reach !== undefined) return this.#reach;
		const [west, south, east, north] = this.box;
		// Too wide for its corners to tell: Russia, or islands on both sides of the date line.
		if (east - west > 90) return (this.#reach = Math.PI);
		const xs = [west, (west + east) / 2, east];
		const ys = [south, Math.min(Math.max(0, south), north), north];
		return (this.#reach = Math.max(
			...xs.flatMap((x) => ys.map((y) => geoDistance(this.centre, [x, y])))
		));
	}

	meets([west, south, east, north]: Box): boolean {
		const b = this.box;
		return b[0] <= east && b[2] >= west && b[1] <= north && b[3] >= south;
	}

	/**
	 * Whether a place is in it, with its borders straight on the plate, as they are drawn; by a coarser
	 * copy of them if a level is given and has it.
	 */
	contains([x, y]: [number, number], level = DETAILS.length): boolean {
		if (!this.meets([x, y, x, y])) return false;
		let odd = false;
		const { geometry } = this.outlineAt(level) ?? this.outline;
		for (const rings of geometry.coordinates)
			for (const ring of rings as [number, number][][])
				for (let i = 0, j = ring.length - 1; i < ring.length; j = i++) {
					const [[xi, yi], [xj, yj]] = [ring[i]!, ring[j]!];
					if (yi > y !== yj > y && x < ((xj - xi) * (y - yi)) / (yj - yi) + xi) odd = !odd;
				}
		return odd;
	}
}

/** A layer of a border file. */
export const shapesOf = (
	levels: Levels,
	layer: string,
	kind: 't' | 'r' | 'c' | 'h' | 'd'
): Shape[] => levels.geometries(layer).map((g) => new Shape(kind, levels, g));
