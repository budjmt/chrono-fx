import { geoOrthographic } from 'd3-geo';
import { expect, it } from 'vitest';
import { clear } from './draw.js';
import { inWorld } from './flat.js';
import { around, globe, inSight, within } from './globe.js';
import { axes, dot, vector } from './sphere.js';
import type { Stage } from './stage.js';
import { Tiles, type Look, type Surface, type View } from './tiles.js';

const wide = { width: 2174, height: 1037 };
const view = (scale: number, turn: [number, number, number]): View => ({
	scale,
	home: 500,
	x: wide.width / 2,
	y: wide.height / 2,
	turn
});
/** The tile that a place is in, by the same division of the globe. */
function keyAt(scale: number, lon: number, lat: number): string {
	const bands = Math.max(6, Math.round((Math.PI * scale) / 192));
	const high = 180 / bands;
	const i = Math.min(bands - 1, Math.floor((lat + 90) / high));
	const [south, north] = [-90 + i * high, -90 + (i + 1) * high];
	const widest = south < 0 && north > 0 ? 0 : Math.min(Math.abs(south), Math.abs(north));
	const pieces = Math.max(4, Math.ceil((360 * Math.cos((widest * Math.PI) / 180)) / high));
	return `${i} ${Math.min(pieces - 1, Math.floor(((lon + 180) * pieces) / 360))}`;
}

it.each([
	[500, [0, 0, 0]],
	[900, [-100, -70, 0]],
	[3000, [-20, -10, 0]],
	[9000, [179, 60, 0]]
] as [number, [number, number, number]][])(
	'has every tile of the globe that is on the screen, at a scale of %d',
	(scale, turn) => {
		const at = view(scale, turn);
		const { near, right, up } = axes(turn);
		const keys = new Set(inSight(at, scale, wide));
		const plain = new Set(within(at, wide));
		for (let i = 0; i <= 60; i++)
			for (let j = 0; j <= 30; j++) {
				const a = ((i / 60) * wide.width - at.x) / scale;
				const b = (at.y - (j / 30) * wide.height) / scale;
				const c = 1 - a * a - b * b;
				if (c <= 0.001) continue;
				const [x, y, z] = [0, 1, 2].map(
					(k) => a * right[k]! + b * up[k]! + Math.sqrt(c) * near[k]!
				) as [number, number, number];
				const [lon, lat] = [Math.atan2(y, x), Math.asin(z)].map((v) => (v * 180) / Math.PI);
				expect(keys, `${lon} ${lat}`).toContain(keyAt(scale, lon!, lat!));
			}
		for (const key of plain) expect(keys).toContain(key);
	}
);

it('needs no tiles above and below a wide screen, and knows most of what a picture of it shows', () => {
	const at = view(4000, [-20, -10, 0]);
	const keys = inSight(at, 4000, wide);
	const circle = around(
		4000,
		[20, 10],
		Math.asin((Math.hypot(wide.width, wide.height) / 2 + 2) / 4000)
	);
	expect(keys.length).toBeLessThan(0.75 * circle.length);
	expect(within(at, wide).length).toBeGreaterThan(0.5 * keys.length);
	// All of each is on the picture.
	const { right, up } = axes(at.turn);
	const p = vector([20, 10]);
	expect(Math.hypot(dot(p, right), dot(p, up))).toBeLessThan(1e-9);
});

it('draws the whole world soon after what is on the screen, for a pan or a zoom to show', () => {
	const drawn: string[] = [];
	const surface: Surface<object> = {
		needed: (_, scale, __, around) => [
			`${scale} near`,
			...(around ? [`${scale} around ${around}`] : [])
		],
		inside: () => [],
		all: (scale) => [`${scale} world`],
		shows: () => true,
		wider: (v, scale) => ({ ...v, scale }),
		*paint(_, __, key) {
			drawn.push(key);
			yield;
			return {};
		},
		*picture(_, v) {
			drawn.push(`picture ${v.scale}`);
			yield;
			return {};
		},
		put: () => {},
		drop: () => {}
	};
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
	const look = {
		kind: 'globe',
		scene,
		colours: {},
		width: 400,
		height: 400,
		ratio: 2
	} as unknown as Look;
	const tiles = new Tiles(surface);
	const ctx = { canvas: { dataset: {} } } as unknown as CanvasRenderingContext2D;
	const at: View = { scale: 900, home: 100, x: 200, y: 200, turn: [0, 0, 0] };
	for (let i = 0; i < 40; i++) tiles.frame(ctx, at, look, i * 16, () => {});
	// One picture of it first, which is there sooner than all of its tiles.
	expect(drawn.slice(0, 4)).toEqual(['picture 900', '900 near', 'picture 100', '100 world']);
	expect(drawn).toContain('900 around 1');
	// And farther off, once there is nothing else to do.
	expect(drawn.indexOf('900 around 2')).toBeGreaterThan(drawn.indexOf('900 around 1'));
});

it("draws the side of the globe that is seen before the world's other side", () => {
	const stage = { palette: () => ({}) } as unknown as Stage;
	const { all } = globe(stage, () => geoOrthographic());
	const keys = all(500, wide as Look, view(500, [-120, -30, 0]));
	expect(keys[0]).toBe(keyAt(500, 120, 30));
	// All of them, whichever way it is turned.
	const others = all(500, wide as Look, view(500, [0, 0, 0]));
	expect(keys.toSorted()).toEqual(others.toSorted());
});

it('draws no tile of a flat map beyond the edge of the world', () => {
	// Equal Earth is 2.706 to either side at a scale of 1, and 1.317 up and down.
	const has = inWorld('equal-earth', 140, 1);
	expect(['0 0', '1 0', '-2 -1'].map(has)).toEqual([true, true, true]);
	expect(['2 0', '-3 0', '0 1', '0 -2'].map(has)).toEqual([false, false, false, false]);
	// Mercator has no poles.
	expect(inWorld('mercator', 140, 1)('0 2')).toBe(true);
	expect(inWorld('mercator', 140, 1)('0 3')).toBe(false);
});

it('clears a canvas in parts, which together are all of it', () => {
	// Cleared in one go, Chromium kept the last picture of a tile that nothing was drawn on.
	const parts: number[][] = [];
	clear({ clearRect: (...of: number[]) => void parts.push(of) }, 193, 100);
	expect(parts).toEqual([
		[0, 0, 97, 100],
		[97, 0, 96, 100]
	]);
});
