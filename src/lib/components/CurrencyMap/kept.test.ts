import { geoDistance, geoOrthographic } from 'd3-geo';
import { describe, expect, it } from 'vitest';
import type { Scene } from './draw.js';
import { flat, needed } from './flat.js';
import { around } from './globe.js';
import { traceNear } from './pieces.js';
import { axes, dot, vector } from './sphere.js';
import {
	ahead,
	alike,
	patternAt,
	sharpest,
	Tiles,
	type Look,
	type Surface,
	type View
} from './tiles.js';

describe('the tiles of a flat map', () => {
	const size = { width: 800, height: 600, ratio: 2 };
	it('cover the screen, the middle first', () => {
		const keys = needed({ scale: 200, x: 400, y: 300 }, 200, size);
		expect(keys).toHaveLength(6 * 4);
		expect(['0 0', '-1 0', '0 -1', '-1 -1']).toContain(keys[0]);
	});
	it('are fewer of a coarser drawing', () => {
		expect(needed({ scale: 800, x: 400, y: 300 }, 200, size)).toHaveLength(4);
	});
});

it('draws a zoom where it will be, as far along as its scale', () => {
	const at = (scale: number, x: number, at: number) =>
		({ scale, home: 100, x, y: 0, turn: [0, 0, 0], at }) as const;
	const view = (v: ReturnType<typeof at>) => ({
		...v,
		turn: [...v.turn] as [number, number, number]
	});
	// Zoomed in around the screen's left edge, the middle goes as far as the scale does.
	const to = ahead(view(at(200, 400, 0)), view(at(220, 440, 16)), 50);
	expect(to.scale).toBeGreaterThan(220);
	expect(to.x / to.scale).toBeCloseTo(2);
	// Never smaller than the whole world.
	expect(ahead(view(at(120, 0, 0)), view(at(105, 0, 16)), 100).scale).toBe(100);
});

it('knows whether a picture has all that a view shows, so that none is stretched at the edges alone', () => {
	const { shows, wider } = flat(() => undefined as never);
	const look = { width: 800, height: 600, ratio: 2 } as unknown as Look;
	const view: View = { scale: 1000, home: 100, x: 200, y: -300, turn: [0, 0, 0] };
	const out = wider(view, 500, look);
	expect(shows(out, view, look)).toBe(true);
	expect(shows(view, out, look)).toBe(false);
	// Moved by more than it has to spare.
	expect(shows(out, { ...view, x: 200 + 390 }, look)).toBe(true);
	expect(shows(out, { ...view, x: 200 + 410 }, look)).toBe(false);
	// The whole world, whatever is around it.
	expect(shows({ ...view, scale: 100 }, view, look)).toBe(true);
});

describe('the tiles of the globe', () => {
	it.each([286, 2000])(
		'are the whole world’s within reach of everywhere, at a scale of %d',
		(scale) => {
			const all = around(scale, [0, 0], Math.PI);
			expect(new Set(all).size).toBe(all.length);
			// About as many as the sphere has room for.
			const room = (4 * Math.PI * scale ** 2) / 192 ** 2;
			expect(all.length).toBeGreaterThan(room * 0.9);
			expect(all.length).toBeLessThan(room * 1.6 + 30);
		}
	);
	it('leave out none that is in view, over a pole and the date line too', () => {
		const scale = 1000;
		const all = around(scale, [0, 0], Math.PI);
		for (const at of [
			[0, 0],
			[179, 10],
			[-179, -60],
			[30, 85],
			[-100, -89]
		] as [number, number][]) {
			const near = new Set(around(scale, at, 0.4));
			// The nearest to any place in view is one of them.
			for (const key of all) {
				const [i, j] = key.split(' ').map(Number) as [number, number];
				const [bands, high] = [
					Math.round((Math.PI * scale) / 192),
					180 / Math.round((Math.PI * scale) / 192)
				];
				expect(i).toBeLessThan(bands);
				const south = -90 + i * high;
				const widest =
					south < 0 && south + high > 0 ? 0 : Math.min(Math.abs(south), Math.abs(south + high));
				const pieces = Math.max(4, Math.ceil((360 * Math.cos((widest * Math.PI) / 180)) / high));
				const middle: [number, number] = [-180 + ((j + 0.5) * 360) / pieces, south + high / 2];
				if (geoDistance(middle, at) < 0.4) expect(near, `${key} from ${at.join()}`).toContain(key);
			}
		}
	});
});

it('turns the globe as the projection does', () => {
	const { near, right, up } = axes([-20, -50, 0]);
	expect(dot(near, vector([20, 50]))).toBeCloseTo(1);
	expect(dot(right, vector([110, 0]))).toBeCloseTo(1);
	expect(dot(up, vector([20, 50]))).toBeCloseTo(0);
	expect(dot(up, vector([20, 80]))).toBeGreaterThan(0);
});

it('draws a scene anew when something of it but its names has changed', () => {
	const scene = { land: [], painted: [], labels: [], iceKnown: true } as unknown as Scene;
	expect(alike(scene, { ...scene, land: [], labels: [{}] } as unknown as Scene)).toBe(true);
	expect(alike(scene, { ...scene, iceKnown: false })).toBe(false);
	expect(alike(scene, { ...scene, land: [{}] } as unknown as Scene)).toBe(false);
});

it('traces what is on the globe’s near side where its projection has it, and leaves the rest', () => {
	const turn: [number, number, number] = [-20, -40, 0];
	const project = geoOrthographic().scale(500).translate([300, 200]).rotate(turn);
	const ring = [
		[10, 40],
		[30, 45],
		[25, 60],
		[10, 40]
	];
	const behind = [
		[
			[100, 0],
			[140, 0],
			[120, -20],
			[100, 0]
		]
	];
	const points: number[][] = [];
	let closed = 0;
	const add = (x: number, y: number) => void points.push([x, y]);
	const rest = traceNear(
		{ moveTo: add, lineTo: add, closePath: () => void closed++ },
		{ type: 'MultiPolygon', coordinates: [[ring], behind] },
		axes(turn),
		[300, 200],
		500
	);
	expect(rest).toEqual({ type: 'MultiPolygon', coordinates: [behind] });
	expect(closed).toBe(1);
	const nearest = (at: [number, number]) =>
		Math.min(...points.map(([x, y]) => Math.hypot(x! - at[0], y! - at[1])));
	for (const at of ring) expect(nearest(project(at as [number, number])!)).toBeLessThan(0.01);
	// Straight on the plate, not by the shortest way.
	for (const at of [
		[20, 42.5],
		[17.5, 50]
	])
		expect(nearest(project(at as [number, number])!)).toBeLessThan(0.01);
});

it('lets dots and bands grow with a zoom for a while', () => {
	expect(patternAt(undefined, 300)).toBe(300);
	expect(patternAt(300, 400)).toBe(300);
	expect(patternAt(300, 220)).toBe(300);
	expect(patternAt(300, 430)).toBe(430);
	expect(patternAt(300, 200)).toBe(200);
});

it('fades from one picture of a zoom to the next, and lets each go once', () => {
	interface Drawn {
		view: View;
		dropped: number;
	}
	const all: Drawn[] = [];
	const shown: { front: Drawn; strength: number; from?: Drawn }[] = [];
	const surface: Surface<Drawn> = {
		needed: () => [],
		inside: () => [],
		all: () => [],
		shows: () => true,
		wider: (view, scale) => ({ ...view, scale }),
		*paint() {
			yield;
			return {} as Drawn;
		},
		// It takes a few frames to draw.
		*picture(_, view) {
			for (let i = 0; i < 4; i++) {
				const until = performance.now() + 11;
				while (performance.now() < until);
				yield;
			}
			all.push({ view, dropped: 0 });
			return all.at(-1)!;
		},
		put(_, __, ___, tiles, fading) {
			const front = [...tiles].at(-1)!;
			shown.push({ front, strength: fading?.strength ?? 0, from: fading?.tile });
			for (const t of [front, fading?.tile]) expect(t?.dropped ?? 0).toBe(0);
		},
		drop: (t) => void t.dropped++
	};
	const tiles = new Tiles(surface);
	const ctx = { canvas: { dataset: {} } } as unknown as CanvasRenderingContext2D;
	const scene = {
		land: [],
		lakes: [],
		ice: [],
		states: [],
		painted: [],
		time: [],
		disputed: [],
		labels: []
	};
	const look = { kind: 'globe', scene, colours: {}, width: 400, height: 400, ratio: 2 };
	let now = 0;
	const frame = (scale: number) => {
		const view: View = { scale, home: 150, x: 0, y: 0, turn: [0, 0, 0] };
		tiles.frame(ctx, view, look as unknown as Look, (now += 16), () => {});
	};
	const [from, to] = [200, 780];
	for (let i = 0; i <= 30; i++) frame(from * (to / from) ** (i / 30));
	for (let i = 0; i <= 30; i++) frame(to * (from / to) ** (i / 30));
	for (let i = 0; i < 60; i++) frame(from);
	let changes = 0;
	shown.slice(1).forEach((s, i) => {
		const last = shown[i]!;
		if (s.front === last.front || s.front.view.scale === last.front.view.scale) return;
		changes++;
		expect(s.from).toBe(last.front);
		expect(s.strength).toBeGreaterThan(0.7);
	});
	expect(changes).toBeGreaterThan(3);
	expect(Math.max(...all.map((d) => d.dropped))).toBe(1);
	// The last fades out, and is let go.
	expect(shown.at(-1)!.strength).toBe(0);
	expect(all.filter((d) => !d.dropped).length).toBeLessThanOrEqual(6);
});

it('draws with all the pixels of a phone, and no more than two to a point of a large screen', () => {
	expect(sharpest(367, 391, 3)).toBe(3);
	expect(sharpest(1180, 820, 2)).toBe(2);
	expect(sharpest(1180, 820, 3)).toBeCloseTo(2.08, 1);
	expect(sharpest(2500, 1300, 3)).toBe(2);
	expect(sharpest(2500, 1300, 1)).toBe(1);
});
