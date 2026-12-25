import { readFileSync } from 'node:fs';
import { geoArea } from 'd3-geo';
import type { Feature, MultiPolygon } from 'geojson';
import { isDeepStrictEqual } from 'node:util';
import { feature } from 'topojson-client';
import { filter, filterWeight, presimplify, simplify } from 'topojson-simplify';
import type { GeometryCollection, Topology } from 'topojson-specification';
import { expect, it } from 'vitest';
import { DETAILS, Levels, shapesOf, type BorderFile, type BorderProps } from './borders.js';

const read = (file: string) =>
	JSON.parse(readFileSync(`static/data/map/${file}.json`, 'utf8')) as BorderFile;

it.each([
	['today', 'territories', 't'],
	['1886', 'states', 'c'],
	['1800', 'states', 'h'],
	['1500', 'states', 'h'],
	['500', 'states', 'h'],
	['before-500', 'states', 'h']
] as const)(
	'draws each shape of %s as itself at every level of detail',
	(file, layer, kind) => {
		const wrong = shapesOf(new Levels(read(file)), layer, kind).flatMap((s) => {
			// Small ones are left out or lose their edges; none may take another's place or the globe's.
			const off = [0, 1, 2]
				.map((level) => s.outlineAt(level))
				.filter((o) => {
					const area = o ? geoArea(o) : 0;
					return s.area > 0.01 ? Math.abs(area / s.area - 1) > 0.2 : area > 0.02;
				});
			return off.length ? [s.ref] : [];
		});
		expect(wrong).toEqual([]);
	},
	30_000
);

/** As the browser once made its coarser copies, whole. */
function simplified(file: BorderFile, detail: number): Topology {
	const simple = simplify(presimplify(file as never), detail);
	return filter(simple, filterWeight(simple, detail)) as unknown as Topology;
}

it.each([
	['today', 'territories'],
	['1886', 'states'],
	['500', 'states']
])(
	'reads the levels of %s as simplifying the whole file makes them',
	(name, layer) => {
		const file = read(name);
		// Numbered, as what is too small to draw is left out.
		const numbered = structuredClone(file);
		(numbered.objects[layer] as GeometryCollection).geometries.forEach((g, i) => (g.id = i));
		const shapes = shapesOf(new Levels(file), layer, 't');
		DETAILS.forEach((detail, level) => {
			const copy = simplified(numbered, detail);
			const by = new Map(
				(copy.objects[layer] as GeometryCollection).geometries.map((g) => [g.id, g])
			);
			const wrong = shapes.filter((s, i) => {
				const g = by.get(i);
				const own = g && (feature(copy, g as never) as unknown as Feature<MultiPolygon>);
				return !isDeepStrictEqual(
					s.outlineAt(level)?.geometry.coordinates,
					own?.geometry.coordinates
				);
			});
			expect(wrong.map((s) => s.ref)).toEqual([]);
		});
	},
	30_000
);

it.each([
	['today', 'territories'],
	['today', 'disputed'],
	['today', 'regions']
])('has the area, middle and box of %s %s as they are', (name, layer) => {
	const built = read(name);
	const bare = structuredClone(built);
	for (const g of (bare.objects[layer] as GeometryCollection<BorderProps>).geometries) {
		const { id, from, to } = g.properties as BorderProps;
		g.properties = { id, from, to };
	}
	const [shapes, own] = [built, bare].map((f) => shapesOf(new Levels(f), layer, 't'));
	const wrong = shapes!.filter((s, i) => {
		const o = own![i]!;
		return (
			Math.abs(s.area - o.area) > o.area * 1e-4 ||
			s.centre.some((n, k) => Math.abs(n - o.centre[k]!) > 0.001) ||
			s.box.some((n, k) => Math.abs(n - o.box[k]!) > 0.0011)
		);
	});
	expect(wrong.map((s) => s.ref)).toEqual([]);
});
