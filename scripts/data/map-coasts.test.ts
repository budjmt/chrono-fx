import { mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import type { MultiPolygon, Polygon } from 'geojson';
import { afterEach, beforeEach, expect, it } from 'vitest';
import { alongLakes, overTheShore, type Dated } from './map-coast.js';
import { coastsOf, landOf, pack, Team, unpack } from './map-coasts.js';
import type { Store } from './map-reuse.js';

const box = (w: number, s: number, e: number, n: number): Polygon => ({
	type: 'Polygon',
	coordinates: [
		[
			[w, s],
			[w, n],
			[e, n],
			[e, s],
			[w, s]
		]
	]
});
const state = (from: number, to: number, shape: Polygon | MultiPolygon): Dated => ({
	from,
	to,
	shape
});

// A coast at 10° N with states a little short of it, an island, and a lake between two of them.
const land = [box(0, 0, 12, 10), box(3, 10.1, 3.3, 10.2)];
const lakes = [box(5.5, 4, 6.5, 6)];
const states = [
	state(1, 9, box(0, 0, 3, 9.9)),
	state(1, 5, box(3, 0, 6.4, 9.9)),
	state(4, 9, box(6.4, 0, 9, 9.95)),
	state(6, 9, box(3.1, 0, 6.4, 9.8)),
	state(20, 30, box(1, 1, 8, 9.9))
];

let store: Store;
beforeEach(() => {
	store = { dir: mkdtempSync(join(tmpdir(), 'coasts-')) };
});
afterEach(() => rmSync(store.dir, { recursive: true }));

const plain = (list: Dated[]) => alongLakes(overTheShore(list, land, [1]), lakes);
/** On this thread only. */
const team = () => new Team(Infinity);
const built = async (list: Dated[], at = store, by = team()) =>
	coastsOf(at, by, 'test', list, landOf(at, by, land), [land[1]!], lakes);

it('packs paths as numbers and back', () => {
	const paths = [
		[
			{ X: 1, Y: -2 },
			{ X: 180e6, Y: 90e6 }
		],
		[],
		[{ X: 0, Y: 0 }]
	];
	expect(unpack(pack(paths))).toEqual(paths);
});

it('gives the same coasts as one state after another, the first time and after', async () => {
	const expected = plain(states);
	expect(expected).not.toEqual(states);
	expect(await built(states)).toEqual(expected);
	expect(await built(states)).toEqual(expected);
});

it('works out again what a change moves, and only takes the rest as it was', async () => {
	await built(states);
	for (const changed of [
		states.with(0, state(1, 9, box(0, 0, 3.05, 9.9))),
		states.with(2, state(7, 9, states[2]!.shape)),
		states.slice(1),
		[states[3]!, ...states.slice(0, 3)]
	])
		expect(await built(changed)).toEqual(plain(changed));
});
