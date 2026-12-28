import { describe, expect, it } from 'vitest';
import type { MultiPolygon, Polygon } from 'geojson';
import { alongLakes, overTheShore } from './map-coast';

const box = (x0: number, y0: number, x1: number, y1: number): Polygon => ({
	type: 'Polygon',
	coordinates: [
		[
			[x0, y0],
			[x0, y1],
			[x1, y1],
			[x1, y0],
			[x0, y0]
		]
	]
});

/** Whether a point is inside, by how many edges a line from it to the east crosses. */
function holds(shape: Polygon | MultiPolygon, x: number, y: number): boolean {
	const polygons = shape.type === 'Polygon' ? [shape.coordinates] : shape.coordinates;
	return polygons.some((rings) => {
		let inside = false;
		for (const ring of rings)
			for (let i = 1; i < ring.length; i++) {
				const [ax, ay] = ring[i - 1] as [number, number];
				const [bx, by] = ring[i] as [number, number];
				if (ay > y !== by > y && x < ax + ((y - ay) / (by - ay)) * (bx - ax)) inside = !inside;
			}
		return inside;
	});
}

describe('overTheShore', () => {
	// Two states whose own coasts stop short of the shore, with a narrow gap between them.
	const states = [
		{ name: 'west', from: 1638, to: 1655, shape: box(0, 0.04, 4.98, 10) },
		{ name: 'east', from: 1634, to: 1776, shape: box(5.02, 0.04, 10, 10) }
	];
	const land = [box(0, 0, 10, 10)];
	const count = (year: typeof states, x: number, y: number) =>
		overTheShore(year, land).filter((s) => holds(s.shape as Polygon | MultiPolygon, x, y)).length;

	it('reaches over the shore near a state', () => {
		expect(count(states, 2.013, 0.021)).toBe(1);
		expect(count(states, 8.013, 0.021)).toBe(1);
	});

	it('reaches over no landmass of which a state holds only a speck', () => {
		// An island of two square degrees beside the state's own land, with a speck of the state on it.
		const own = box(0, 0.04, 4.98, 10);
		const speck = box(10.7, 4, 10.8, 4.1);
		const shape = {
			type: 'MultiPolygon' as const,
			coordinates: [own.coordinates, speck.coordinates]
		};
		const [state] = overTheShore(
			[{ name: 'west', from: 1402, to: 1406, shape }],
			[box(0, 0, 10, 10), box(10.6, 3, 11.6, 5)]
		);
		const drawn = state!.shape as Polygon | MultiPolygon;
		expect(holds(drawn, 2.013, 0.021)).toBe(true);
		expect(holds(drawn, 10.753, 4.053)).toBe(true);
		expect(holds(drawn, 10.653, 4.253)).toBe(false);
	});

	it('gives no land to two states of the same years', () => {
		for (let x = 4.9; x < 5.1; x += 0.0073)
			for (let y = -0.05; y < 0.1; y += 0.0073) expect(count(states, x, y)).toBeLessThan(2);
	});
});

describe('alongLakes', () => {
	// A lake with an island, and a border along its east shore that is now in the water, now beyond it.
	const lake: Polygon = {
		type: 'Polygon',
		coordinates: [
			...box(4, 1, 6, 9).coordinates,
			box(4.9, 4.9, 5.1, 5.1).coordinates[0]!.toReversed()
		]
	};
	const border = [
		[5.99, 0],
		[5.99, 3],
		[6.05, 3],
		[6.05, 7],
		[5.99, 7],
		[5.99, 10]
	];
	const states = [
		{
			from: 1886,
			to: 2011,
			shape: { type: 'Polygon' as const, coordinates: [[[0, 0], ...border, [0, 10], [0, 0]]] }
		},
		{
			from: 1919,
			to: 2011,
			shape: { type: 'Polygon' as const, coordinates: [[[10, 0], ...border, [10, 10], [10, 0]]] }
		}
	];
	const [west, east] = alongLakes(states, [lake]).map((s) => s.shape as Polygon | MultiPolygon);

	it('leaves a state nothing beyond a lake whose far shore its border follows', () => {
		expect(holds(west!, 6.03, 5.013)).toBe(false);
		expect(holds(east!, 6.03, 5.013)).toBe(true);
	});

	it('nor what a ribbon along the shore joins to it', () => {
		// Its land goes round the lake's south end, and up the east shore.
		const ribbon = [
			[7, 0],
			[7, 0.5],
			[6.02, 0.9],
			[6.02, 3],
			[6.05, 3],
			[6.05, 4],
			[5.5, 4],
			[5.5, 10]
		];
		const [round, beyond] = alongLakes(
			[
				{
					...states[0]!,
					shape: { type: 'Polygon', coordinates: [[[0, 0], ...ribbon, [0, 10], [0, 0]]] }
				},
				{
					...states[1]!,
					shape: { type: 'Polygon', coordinates: [[[10, 0], ...ribbon, [10, 10], [10, 0]]] }
				}
			],
			[lake]
		).map((s) => s.shape as Polygon | MultiPolygon);
		expect(holds(round!, 6.03, 3.513)).toBe(false);
		expect(holds(beyond!, 6.03, 3.513)).toBe(true);
		expect(holds(round!, 6.01, 2.013)).toBe(false);
		expect(holds(round!, 5.5, 0.513)).toBe(true);
	});

	it('puts the border in the water, and leaves the rest as it was', () => {
		expect(holds(west!, 5.98, 2.013)).toBe(false);
		expect(holds(east!, 5.98, 2.013)).toBe(true);
		expect(holds(west!, 5.5, 2.013)).toBe(true);
		expect(holds(west!, 3.5, 2.013)).toBe(true);
		// Its island in the lake stays, and its border away from the lake.
		expect(holds(west!, 5.013, 5.013)).toBe(true);
		expect(holds(west!, 5.98, 9.513)).toBe(true);
	});

	it('leaves states of other years, and those of no lake, alone', () => {
		const apart = [{ ...states[0]!, to: 1900 }, states[1]!];
		const [before] = alongLakes(apart, [lake]);
		expect(before).toBe(apart[0]);
	});
});
