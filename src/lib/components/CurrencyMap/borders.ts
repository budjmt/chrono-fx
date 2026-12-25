/** The border files read into shapes to draw (static/data/map/, scripts/data/build-map.ts). */
import { geoArea, geoCentroid, geoDistance } from 'd3-geo';
import type { Feature, MultiLineString, MultiPolygon, Position } from 'geojson';
import { feature, mesh } from 'topojson-client';
import { filter, filterWeight, presimplify, simplify } from 'topojson-simplify';
import type { GeometryCollection, Topology } from 'topojson-specification';
import type { ShapeRef } from '#lib/domain/map.js';
import type { Year } from '#lib/domain/types.js';

type Outline = Feature<MultiPolygon>;
/** West, south, east, north. A shape across the date line reaches from −180 to 180. */
export type Box = [west: number, south: number, east: number, north: number];

/**
 * How far the coarser copies are simplified, in square degrees, for views in which that is less
 * than about a pixel and a half: drawing every point of the world's coast took most of a frame's time.
 */
const DETAILS = [0.05, 0.004, 0.0004];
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

export class Shape {
	#area?: number;
	#centre?: [number, number];
	#box?: Box;
	#reach?: number;

	constructor(
		readonly ref: ShapeRef,
		/** From the coarsest to the full one; none where it would be too small to see. */
		readonly outlines: (Outline | undefined)[],
		readonly from: Year,
		readonly to: Year
	) {}

	get outline() {
		return this.outlines.at(-1)!;
	}

	/** Its area on a sphere of radius 1. */
	get area() {
		return (this.#area ??= geoArea(this.outline));
	}

	/** Where its name goes: the middle of its largest part. */
	get centre(): [number, number] {
		if (this.#centre) return this.#centre;
		let largest: Position[][] = [];
		let size = -1;
		for (const rings of this.outline.geometry.coordinates) {
			const area = flatArea(rings[0]!);
			if (area > size) [largest, size] = [rings, area];
		}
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
}

const layerOf = (topology: Topology, layer: string) =>
	topology.objects[layer] as GeometryCollection<{ id: string; from?: Year; to?: Year }>;

/** A border file at every level of detail. */
export function levelsOf(topology: Topology): Topology[] {
	// Numbered, as the copies leave out what is too small to draw.
	for (const object of Object.values(topology.objects))
		(object as GeometryCollection).geometries.forEach((g, i) => (g.id = i));
	const weighed = presimplify(topology as never) as unknown as Topology;
	return [
		...DETAILS.map((d) => {
			const simple = simplify(weighed as never, d);
			// Without the islands and enclaves this small: flattened, a ring could cover the globe.
			return filter(simple, filterWeight(simple, d)) as unknown as Topology;
		}),
		topology
	];
}

/** The coast at each level: the edges that only one shape of these layers has. */
export const coastOf = (levels: Topology[], ...layers: string[]): MultiLineString[] =>
	levels.map((t) =>
		mesh(
			t,
			{
				type: 'GeometryCollection',
				geometries: layers.flatMap((l) => layerOf(t, l).geometries)
			} as never,
			(a, b) => a === b
		)
	);

export function shapesOf(levels: Topology[], layer: string, kind: 't' | 'r' | 'c' | 'h'): Shape[] {
	const copies = levels.map(
		(t) => new Map(feature(t, layerOf(t, layer)).features.map((f) => [f.id, f as Outline]))
	);
	return [...copies.at(-1)!.values()].map((full) => {
		const p = full.properties as { id: string; from?: Year; to?: Year };
		return new Shape(
			`${kind}:${p.id}`,
			copies.map((c) => c.get(full.id)),
			p.from ?? -Infinity,
			p.to ?? Infinity
		);
	});
}
