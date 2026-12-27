import { geoDistance } from 'd3-geo';
import { describe, expect, it } from 'vitest';
import type { Scene } from './draw.js';
import { needed } from './flat.js';
import { around } from './globe.js';
import { axes, dot, vector } from './sphere.js';
import { alike } from './tiles.js';

describe('the tiles of a flat map', () => {
	const size = { width: 800, height: 600 };
	it('cover the screen, the middle first', () => {
		const keys = needed({ scale: 200, x: 400, y: 300 }, 200, size);
		expect(keys).toHaveLength(6 * 4);
		expect(['0 0', '-1 0', '0 -1', '-1 -1']).toContain(keys[0]);
	});
	it('are fewer of a coarser drawing', () => {
		expect(needed({ scale: 800, x: 400, y: 300 }, 200, size)).toHaveLength(4);
	});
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
