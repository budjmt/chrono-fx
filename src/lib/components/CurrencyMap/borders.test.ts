import { readFileSync } from 'node:fs';
import { geoArea, geoPath } from 'd3-geo';
import type { Feature, MultiPolygon } from 'geojson';
import { isDeepStrictEqual } from 'node:util';
import { feature } from 'topojson-client';
import { filter, filterWeight, presimplify, simplify } from 'topojson-simplify';
import type { GeometryCollection, Topology } from 'topojson-specification';
import { expect, it } from 'vitest';
import { PROJECTIONS, projectionAhead, straight } from './projections.js';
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

it('has each state reach over today’s shore, whichever source its borders are from', () => {
	const today = shapesOf(new Levels(read('today')), 'territories', 't');
	const [britain, ireland] = ['t:GB', 't:IE'].map((ref) => today.find((s) => s.ref === ref)!);
	// Points of land all over Great Britain and Ireland: the United Kingdom of 1880 and 1890.
	const land: [number, number][] = [];
	for (let x = -10.5; x < 2; x += 0.1)
		for (let y = 49.9; y < 58.7; y += 0.1)
			if (britain!.contains([x, y]) || ireland!.contains([x, y])) land.push([x, y]);
	expect(land.length).toBeGreaterThan(3000);
	for (const [file, kind, ref, year] of [
		['1800', 'h', 'h:United Kingdom', 1880],
		['1886', 'c', 'c:200', 1890]
	] as const) {
		const state = shapesOf(new Levels(read(file)), 'states', kind).find(
			(s) => s.ref === ref && s.from <= year && year <= s.to
		)!;
		const missed = land.filter((at) => !state.contains(at));
		expect(missed.length / land.length, file).toBeLessThan(0.015);
	}
}, 30_000);

it('draws a border along a parallel straight, however few points it has', () => {
	const drawn = (coordinates: [number, number][]) =>
		geoPath(straight(projectionAhead('equal-earth', 1000), 'equal-earth')).bounds({
			type: 'LineString',
			coordinates
		});
	const [[, top], [, bottom]] = drawn([
		[-123, 49],
		[-95, 49]
	]);
	expect(bottom - top).toBeLessThan(1);
});

it('keeps what reaches the date line on its own side of the world', () => {
	const russia = shapesOf(new Levels(read('1500')), 'states', 'h').find(
		(s) => s.ref === 'h:Tsardom of Russia' && s.from <= 1700 && 1700 <= s.to
	)!;
	for (const { id: kind } of PROJECTIONS.filter((p) => p.id !== 'globe')) {
		const path = geoPath(straight(projectionAhead(kind, 100), kind));
		// By rounding, a point of it may lie just past 180°.
		const past = structuredClone(russia.outline);
		for (const ring of past.geometry.coordinates.flat())
			for (const point of ring) if (point[0]! > 179.9) point[0] = 180.00000000000003;
		for (const outline of [russia.outline, past]) {
			const wide = outline.geometry.coordinates.filter((rings) => {
				const [[left], [right]] = path.bounds({ type: 'Polygon', coordinates: rings });
				return right - left > 350;
			});
			expect(wide, kind).toHaveLength(0);
		}
	}
});

it('leaves to Spain what France had left to it in the Sahara by 1904', () => {
	const states = shapesOf(new Levels(read('1886')), 'states', 'c');
	const holds = (ref: string, year: number, at: [number, number]) =>
		states.some((s) => s.ref === ref && s.from <= year && year <= s.to && s.contains(at));
	const [smara, atar] = [
		[-11.67, 26.74],
		[-13.05, 20.52]
	] as [number, number][];
	for (const year of [1905, 1912, 1913]) {
		expect(holds('c:435', year, smara!), String(year)).toBe(false);
		expect(holds('c:610', year, smara!), String(year)).toBe(true);
		expect(holds('c:435', year, atar!), String(year)).toBe(true);
	}
	expect(holds('c:610', 1904, smara!)).toBe(false);
});

it('has each colony’s borders of the year', () => {
	const states = shapesOf(new Levels(read('1500')), 'states', 'h');
	const holds = (name: string, year: number, at: [number, number]) =>
		states.some((s) => s.ref === `h:${name}` && s.from <= year && year <= s.to && s.contains(at));
	const [williamsburg, kentucky, maine, alabama]: [number, number][] = [
		[-76.75, 37.3],
		[-84.5, 38],
		[-69.8, 44.3],
		[-86.8, 33.5]
	];
	expect(holds('Virginia', 1700, williamsburg!)).toBe(true);
	expect(holds('Virginia', 1700, kentucky!)).toBe(false);
	expect(holds('Virginia', 1785, kentucky!)).toBe(true);
	expect(holds('Virginia', 1793, kentucky!)).toBe(false);
	expect(holds('Massachusetts', 1770, maine!)).toBe(true);
	expect(holds('Georgia (America)', 1785, [-91.2, 31.8])).toBe(false);
	expect(holds('Georgia (America)', 1785, alabama!)).toBe(false); // claimed, but in no county
});

it('has the Arctic’s sea ice of each decade, less of it now', () => {
	const ice = shapesOf(new Levels(read('today')), 'ice', 't');
	expect(ice.map((s) => s.from)).toEqual(Array.from({ length: 18 }, (_, i) => 1850 + 10 * i));
	const of = (year: number) => ice.find((s) => s.from <= year && year <= s.to)!;
	for (const year of [1850, 1920, 1985, 2026]) {
		for (const lon of [-150, -60, 0, 60, 150])
			expect(of(year).contains([lon, 87]), `${year} ${lon}`).toBe(true);
		expect(of(year).contains([-18, 64])).toBe(false);
	}
	// North of Alaska: ice every summer once, open sea in most now.
	expect(of(1985).contains([-160, 74])).toBe(true);
	expect(of(2024).contains([-160, 74])).toBe(false);
	expect(of(2024).area).toBeLessThan(0.75 * of(1985).area);
});

it('draws no empire over its colonies', () => {
	const states = shapesOf(new Levels(read('1500')), 'states', 'h');
	for (const [year, at] of [
		[1700, [-77.4, 37.5]],
		[1770, [-78.5, 38]],
		[1770, [-74.8, 40.2]],
		[1785, [-80.8, 34]]
	] as [number, [number, number]][]) {
		const over = states.filter((s) => s.from <= year && year <= s.to && s.contains(at));
		expect(
			over.map((s) => s.ref),
			`${year} ${at}`
		).toHaveLength(1);
	}
});
