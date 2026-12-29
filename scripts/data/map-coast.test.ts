import { describe, expect, it } from 'vitest';
import type { MultiPolygon, Polygon } from 'geojson';
import clipper from './clipper.js';
import {
	alongLakes,
	around,
	Coasts,
	outlineOf,
	overTheShore,
	shoresOf,
	type Alone,
	type Beside
} from './map-coast';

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

describe('around', () => {
	it('leaves what is inside the box as it was, with fewer points outside', () => {
		// A jagged coast right round a box, in and out of it, and an island far away.
		let seed = 11;
		const next = (below: number) => (seed = (seed * 48271) % 2147483647) % below;
		const coast = Array.from({ length: 900 }, (_, i) => {
			const [turn, far] = [(i / 900) * 2 * Math.PI, 2e6 + next(9e6)];
			return { X: Math.round(Math.cos(turn) * far), Y: Math.round(Math.sin(turn) * far) };
		});
		const island = [
			{ X: 5e7, Y: 0 },
			{ X: 6e7, Y: 0 },
			{ X: 6e7, Y: 1e7 }
		];
		const [w, s, e, n] = [1e6, 1e6, 5e6, 4e6];
		const inside = (paths: { X: number; Y: number }[][], heights?: number[]) => {
			const c = new clipper.Clipper();
			c.heights = heights;
			c.AddPaths(paths, clipper.PolyType.ptSubject, true);
			c.AddPaths(
				[
					[
						{ X: w, Y: s },
						{ X: e, Y: s },
						{ X: e, Y: n },
						{ X: w, Y: n }
					]
				],
				clipper.PolyType.ptClip,
				true
			);
			const out: { X: number; Y: number }[][] = [];
			const { ctIntersection } = clipper.ClipType;
			c.Execute(
				ctIntersection,
				out,
				clipper.PolyFillType.pftEvenOdd,
				clipper.PolyFillType.pftNonZero
			);
			return out;
		};
		const heights: number[] = [];
		const near = around([coast, island], [w, s, e, n], heights);
		expect(near).toHaveLength(1);
		expect(near[0]!.length).toBeLessThan(coast.length / 2);
		expect(inside([coast]).length).toBeGreaterThan(1);
		expect(inside(near, heights)).toEqual(inside([coast, island]));
	});
});

describe('Coasts.past', () => {
	const undivided: MultiPolygon = {
		type: 'MultiPolygon',
		coordinates: [box(0, 0, 3, 9.9).coordinates]
	};
	/** With another part, just as high: the clipping gives the two in turn first and last. */
	const divided = {
		...undivided,
		coordinates: [...undivided.coordinates, box(20, 0, 23, 9.9).coordinates]
	};
	/** A state on a shore, small ones in its box but nowhere near it, and one beside it. */
	const setting = (own: MultiPolygon) => {
		const far = Array.from({ length: 6 }, (_, i) => box(1, 1 + i, 1.5, 2 + i));
		const states = [own, ...far, box(3, 0, 5, 9.9)].map((shape) => ({ from: 1, to: 2, shape }));
		const coasts = new Coasts(states.map(outlineOf));
		coasts.on(shoresOf([box(0, 0, 30, 10)]));
		const [alone, ...others] = states.map((_, i) => coasts.alone(i));
		const squares = [alone!, ...others].map((o) => o.squares);
		const start = { left: alone!.paths, settled: false, next: 0 };
		const beside = (over?: number): Beside[] =>
			others.map((_, i) => ({ at: i + 1, own: true, over: i + 1 === over }));
		return { coasts, alone: alone!, squares, start, beside };
	};

	it.each([
		['one part', undivided, true],
		['two parts that change places', divided, false]
	])('comes to the same without those that are far off: %s', (_, own, settles) => {
		const { coasts, alone, squares, start, beside } = setting(own);
		const past = (list: Beside[], others: (i: number) => Alone['squares']) =>
			coasts.past(start, alone, list, () => undefined, others);
		// None left out, as all are said to be near.
		const all = past(beside(), () => ({ own: alone.squares.over, over: alone.squares.over }));
		const some = past(beside(), (i) => squares[i]!);
		expect(some).toEqual({ ...all, settled: some.settled });
		expect(some.left).not.toEqual(alone.paths);
		expect(past(beside().slice(0, 6), (i) => squares[i]!).settled).toBe(settles);
	});

	it('stops at one whose reach is not known yet, and goes on from there', () => {
		const { coasts, alone, squares, start, beside } = setting(undivided);
		const past = (from: typeof start, over: undefined | null) =>
			coasts.past(
				from,
				alone,
				beside(7),
				() => over,
				(i) => squares[i]!
			);
		const part = past(start, null);
		expect(part.next).toBe(6);
		expect(past(part, undefined)).toEqual(past(start, undefined));
	});
});
