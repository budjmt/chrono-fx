import { readFileSync } from 'node:fs';
import { geoArea } from 'd3-geo';
import { expect, it } from 'vitest';
import type { Topology } from 'topojson-specification';
import { levelsOf, shapesOf } from './borders.js';

const read = (file: string) =>
	JSON.parse(readFileSync(`static/data/map/${file}.json`, 'utf8')) as Topology;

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
		const wrong = shapesOf(levelsOf(read(file)), layer, kind).flatMap((s) => {
			// Small ones are left out or lose their edges; none may take another's place or the globe's.
			const off = s.outlines.slice(0, -1).filter((o) => {
				const area = o ? geoArea(o) : 0;
				return s.area > 0.01 ? Math.abs(area / s.area - 1) > 0.2 : area > 0.02;
			});
			return off.length ? [s.ref] : [];
		});
		expect(wrong).toEqual([]);
	},
	30_000
);
