/** The files of borders that the map draws: shapes with their shared edges once, and simplified. */
import type { Feature, FeatureCollection, MultiPolygon, Polygon } from 'geojson';
import { feature, quantize } from 'topojson-client';
import { topology } from 'topojson-server';
import { planarRingArea, presimplify, simplify } from 'topojson-simplify';
import type { GeometryCollection, Topology } from 'topojson-specification';
import { shared } from './map-edges.js';
import { wound } from './map-rings.js';

export interface Border {
	shape: Polygon | MultiPolygon;
	props: Record<string, string | number>;
}

/** The area of a shape on the plate, in square degrees. */
function planarArea(topo: Topology, object: GeometryCollection['geometries'][number]): number {
	const shape = (feature(topo, object as never) as unknown as Feature<MultiPolygon>).geometry;
	return shape.coordinates.reduce((sum, [ring]) => sum + planarRingArea(ring as never), 0);
}

/** Borders as TopoJSON, simplified: triangles under `detail` square degrees are flattened. */
export function borders(layers: Record<string, Border[]>, detail: number, steps = 1e5): Topology {
	const collection = (list: Border[]): FeatureCollection<MultiPolygon> => ({
		type: 'FeatureCollection',
		features: list.map(({ shape, props }) => ({
			type: 'Feature',
			properties: props,
			geometry: wound(shape)
		}))
	});
	const full = topology(
		Object.fromEntries(Object.entries(layers).map(([k, v]) => [k, collection(v)])),
		1e6
	);
	const weighed = presimplify(full as never) as Topology;
	// A small country or island keeps more of its points, or it would shrink to nothing.
	const size = new Map<number, number>();
	const arcsOf = (a: unknown): number[] =>
		typeof a === 'number' ? [a < 0 ? ~a : a] : (a as unknown[]).flatMap(arcsOf);
	for (const object of Object.values(weighed.objects))
		for (const g of (object as GeometryCollection).geometries) {
			const area = planarArea(weighed, g as never);
			for (const i of arcsOf((g as { arcs: unknown }).arcs))
				size.set(i, Math.min(size.get(i) ?? 1, area));
		}
	weighed.arcs.forEach((arc, i) => {
		for (const point of arc) point[2]! /= Math.max(1e-6, size.get(i) ?? 1);
	});
	return unturned(shared(quantize(simplify(weighed as never, detail) as never, steps) as Topology));
}

/**
 * Without the specks that simplifying turned over: their few points left lie the other way round,
 * and D3 would take one for the rest of the world.
 */
function unturned(topo: Topology): Topology {
	/** Which way a ring goes on the plate: outer ones clockwise, holes the other way. */
	const clockwise = (arcs: number[]) => {
		const { geometry } = feature(topo, { type: 'Polygon', arcs: [arcs] } as never) as never as {
			geometry: Polygon;
		};
		const ring = geometry.coordinates[0]!;
		const twice = ring.reduce((sum, [x, y], i) => {
			const [nx, ny] = ring[(i + 1) % ring.length]!;
			return sum + (x! * ny! - nx! * y!);
		}, 0);
		return twice < 0;
	};
	for (const object of Object.values(topo.objects))
		for (const g of (object as GeometryCollection).geometries as { arcs: number[][][] }[]) {
			const kept = g.arcs
				.filter(([outer]) => clockwise(outer!))
				.map(([outer, ...holes]) => [outer!, ...holes.filter((h) => !clockwise(h))]);
			if (kept.length) g.arcs = kept;
		}
	return topo;
}
