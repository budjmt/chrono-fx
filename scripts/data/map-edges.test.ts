import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import type { Topology } from 'topojson-specification';
import { describe, expect, it } from 'vitest';
import { type BorderFile, Levels } from '../../src/lib/components/CurrencyMap/borders.js';
import { closed, shared } from './map-edges.js';

describe('the edges of the map’s shapes', () => {
	it('puts the pieces of a ring together, whichever way they run', () => {
		const pieces = [
			[
				[0, 0],
				[0, 2],
				[2, 2]
			],
			[
				[0, 0],
				[2, 0],
				[2, 2]
			]
		];
		const hole = [
			[0.5, 0.5],
			[1, 0.5],
			[1, 1],
			[0.5, 0.5]
		];
		const { coordinates } = closed({ type: 'MultiPolygon', coordinates: [[...pieces, hole]] });
		expect(coordinates).toEqual([
			[
				hole,
				[
					[0, 0],
					[0, 2],
					[2, 2],
					[2, 0],
					[0, 0]
				]
			]
		]);
		expect(() => closed({ type: 'MultiPolygon', coordinates: [[pieces[0]!]] })).toThrow('no way');
	});

	it('makes one edge of two that have the same points', () => {
		const topo = {
			type: 'Topology',
			transform: { scale: [1, 1], translate: [0, 0] },
			arcs: [
				[
					[0, 0],
					[3, 0]
				],
				[
					[3, 0],
					[0, 3],
					[-3, -3]
				],
				[
					[3, 0],
					[-3, 0]
				],
				[
					[0, 0],
					[0, -3],
					[3, 3]
				]
			],
			objects: {
				all: {
					type: 'GeometryCollection',
					geometries: [
						{ type: 'Polygon', arcs: [[0, 1]] },
						{ type: 'Polygon', arcs: [[2, 3]] },
						{ type: 'Polygon', arcs: [[~3, ~2]] }
					]
				}
			}
		} as unknown as Topology;
		const { arcs, objects } = shared(topo);
		expect(arcs).toHaveLength(3);
		expect((objects.all as unknown as { geometries: { arcs: number[][] }[] }).geometries).toEqual([
			{ type: 'Polygon', arcs: [[0, 1]] },
			{ type: 'Polygon', arcs: [[~0, 2]] },
			{ type: 'Polygon', arcs: [[~2, 0]] }
		]);
	});

	it('draws no border inland as a coast', () => {
		const levels = new Levels(
			JSON.parse(readFileSync(resolve('static/data/map/today.json'), 'utf8')) as BorderFile
		);
		/** How often the coast crosses a line from a point to another, both far inland. */
		const crossings = (level: number, [ax, ay]: number[], [bx, by]: number[]) => {
			const side = (px: number, py: number, qx: number, qy: number, x: number, y: number) =>
				(qx - px) * (y - py) - (qy - py) * (x - px) > 0;
			return levels
				.coast(level, 'territories', 'unassigned')
				.coordinates.flatMap((line) => line.slice(1).map((q, i) => [line[i]!, q] as const))
				.filter(
					([[px, py], [qx, qy]]) =>
						side(px!, py!, qx!, qy!, ax!, ay!) !== side(px!, py!, qx!, qy!, bx!, by!) &&
						side(ax!, ay!, bx!, by!, px!, py!) !== side(ax!, ay!, bx!, by!, qx!, qy!)
				).length;
		};
		for (const level of [0, 1, 2, 3]) {
			// Morocco to Western Sahara, across the sand wall to Mauritania; Sudan to Bir Tawil and Egypt;
			// Moldova to Transnistria and Ukraine; Pakistan to India in Kashmir.
			expect(crossings(level, [-10, 28.4], [-10, 25])).toBe(0);
			expect(crossings(level, [33.7, 21.3], [33.7, 22.5])).toBe(0);
			expect(crossings(level, [28.5, 47.2], [30.3, 47.6])).toBe(0);
			expect(crossings(level, [72, 33.5], [76, 33.5])).toBe(0);
			// A line that does leave the land.
			expect(crossings(level, [-10, 28.4], [-14, 30])).toBe(1);
		}
	});
});
