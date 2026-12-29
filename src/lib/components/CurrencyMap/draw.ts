/** Draws the map onto a canvas. Everything is in CSS pixels. */
import {
	geoDistance,
	geoGraticule10,
	geoPath,
	type GeoPermissibleObjects,
	type GeoProjection
} from 'd3-geo';
import type { MultiLineString } from 'geojson';
import type { MapProjection } from '#lib/stores/prefs.svelte.js';
import { levelFor, type Box, type Levels, type Shape } from './borders.js';
import { joinedIn } from './joined.js';
import { dashes, partsOf, tilesOf, traceNear, within, type Part } from './pieces.js';
import { projectionAhead, straight } from './projections.js';
import type { Palette } from './stage.js';
import { axes, dot } from './sphere.js';
import { bandsAt, dashesAt, gridAt, placeOn, pointsIn, SPOT, spotsBy, turnOf } from './spots.js';

export interface Painted {
	shape: Shape;
	/** One colour for each currency used there; none where the chosen currency isn't used, but others are. */
	colours: string[];
	/** Used somewhere within these borders, which are of today or of another year: dotted. */
	approximate: boolean;
	/** Under the dots: the colour of what is used all over it (`within.ts`). */
	ground?: string;
	/** Only what of it lies in this one (`within.ts`). */
	part?: Shape;
	/** Drawn over what is known, though it stands in for an older area. */
	above?: boolean;
	/** Drawn over other money, among whose dots its edge would be lost (`within.ts`). */
	over?: boolean;
	/** Covers the colour of a larger area it is part of, which would show through its gaps. */
	blank: boolean;
}

/** The line round an area over other money: how wide it is, and the light band under it. */
export const EDGED = { line: 1, halo: 3 };
/** Those that have one: a state of the year has its border, if borders are shown. */
export function edgedIn(scene: Scene): Shape[] {
	const time = new Set(scene.time);
	return [...new Set(scene.painted.flatMap((p) => (p.over ? [p.shape] : [])))].filter(
		(s) => !time.has(s)
	);
}

export interface Label {
	text: string;
	at: [number, number];
	/** The area it names, which must be wide enough on the screen to show it. */
	area?: number;
	kind: 'used' | 'state' | 'today' | 'town';
}

export interface Colours {
	sea: string;
	ice: string;
	land: string;
	/** Land of a state whose money the app doesn't have. */
	state: string;
	grid: string;
	text: string;
	halo: string;
	time: string;
	today: string;
	disputed: string;
	chosen: string;
	/** Around that. */
	casing: string;
}

export interface Scene {
	land: Shape[];
	/** Water within it, whatever is coloured around it. */
	lakes: Shape[];
	/** The Arctic's sea ice, under any land; paler where it is another time's. */
	ice: Shape[];
	iceKnown: boolean;
	/** States of the year without any money. */
	states: Shape[];
	/** The coast of this file's land. */
	coast: Levels | undefined;
	painted: Painted[];
	/** Borders of the year. */
	time: Shape[];
	/** Today's, over them. */
	today: Shape[];
	disputed: Shape[];
	labels: Label[];
	chosen: Shape | undefined;
}

/** The radius of the dot on a shape too small to see or to point at. */
export const DOT = 3.5;
/** By its largest part: islands too small to see each, however many, leave nothing on the map. */
export const isDot = (shape: Shape, projection: GeoProjection) =>
	Math.sqrt(shape.part) * projection.scale() < 1.4 * DOT;

/** An area less than this many pixels across is a speck. */
const SPECK = 14;
/**
 * The chosen area's edge, outside it: how wide each line along its border is, of which half is seen.
 * Bright, in a dark case, to stand out from every colour, and with a gap as dark next to the border,
 * which is drawn over that: a light border could not be told from the bright. As wide round every area, or
 * two next to each other had edges of two sizes (the user, 2026-12-29); only a speck has less, which it
 * would swamp.
 */
export function bandOf(chosen: { part: number }, scale: number) {
	const wide = Math.max(0.5, Math.min(1, (Math.sqrt(chosen.part) * scale) / SPECK));
	return { casing: 10.4 * wide, chosen: 7.8 * wide, gap: 2.4 * wide };
}

/** A disputed area drawn as a ring, around the dot if there is one: but not every rock at every scale. */
export const isRing = (shape: Shape, projection: GeoProjection) =>
	isDot(shape, projection) && Math.sqrt(shape.part) * projection.scale() > 0.75;
/** A ring's radius. */
export const RING = DOT + 2.5;

/**
 * A dot's corners, enough to look round. Closing an ellipse, or any shape, goes through all of the path
 * it is in, so that thousands of them took most of the globe's time; filling closes them anyway.
 */
const CORNERS = Array.from({ length: 16 }, (_, i) => [
	Math.cos((i * Math.PI) / 8),
	Math.sin((i * Math.PI) / 8)
]) as [number, number][];
let one: CanvasRenderingContext2D | undefined;
const mixed = new Map<string, string>();
/** Colours laid one over the other, each so strong, as one. */
function mixOf(colours: [colour: string, strength: number][]): string {
	const key = colours.join();
	let found = mixed.get(key);
	if (!found) {
		one ??= document.createElement('canvas').getContext('2d', { willReadFrequently: true })!;
		one.clearRect(0, 0, 1, 1);
		for (const [colour, strength] of colours) {
			one.globalAlpha = strength;
			one.fillStyle = colour;
			one.fillRect(0, 0, 1, 1);
		}
		mixed.set(
			key,
			(found = `rgb(${[...one.getImageData(0, 0, 1, 1).data.slice(0, 3)].join(' ')})`)
		);
	}
	return found;
}
/** How strong the colour is between the dots: what is dotted is seen as one area, and moves calmly. */
const BETWEEN = 0.35;

/**
 * Several currencies in one place have broad bands in full colour. A place where only wider borders
 * are known has dots on a paler ground, in the colour of each currency by turns, which looks like
 * nothing else on the map. Either lies on the map, not on the screen (`spots.ts`).
 */
const patterns = new Map<string, CanvasPattern | null>();
/** What `paint` draws, `width` by `height`, over and over: turned by `angle` around `from`. */
function repeated(
	ctx: CanvasRenderingContext2D,
	key: string,
	[width, height]: [number, number],
	ratio: number,
	from: [number, number],
	angle: number,
	paint: (t: CanvasRenderingContext2D) => void
): CanvasPattern | null {
	key = [ratio, width, height, key].join();
	let pattern = patterns.get(key);
	if (pattern === undefined) {
		const tile = document.createElement('canvas');
		tile.width = Math.max(1, Math.round(width * ratio));
		tile.height = Math.max(1, Math.round(height * ratio));
		const t = tile.getContext('2d')!;
		t.scale(tile.width / width, tile.height / height);
		paint(t);
		pattern = ctx.createPattern(tile, 'repeat');
		// Each scale has its own.
		if (patterns.size > 200) patterns.clear();
		patterns.set(key, pattern);
	}
	const [cos, sin] = [Math.cos(angle), Math.sin(angle)];
	// From the nearest repeat: far away, as when zoomed in, places are less exact.
	const rest = (v: number, of: number) => v - Math.floor(v / of) * of;
	const u = rest(from[0] * cos + from[1] * sin, width);
	const v = rest(from[1] * cos - from[0] * sin, height);
	const [w, h] = [width / Math.round(width * ratio), height / Math.round(height * ratio)];
	pattern?.setTransform(
		new DOMMatrix([cos * w, sin * w, -sin * h, cos * h, u * cos - v * sin, u * sin + v * cos])
	);
	return pattern;
}

/** Whether a point is on the side of the globe that faces the viewer (always, on a flat map). */
export function facing(projection: GeoProjection, at: [number, number], globe: boolean): boolean {
	if (!globe) return true;
	const [lambda, phi] = projection.rotate();
	return geoDistance(at, [-lambda, -phi]) < Math.PI / 2 - 0.02;
}

/** The part of the world in view, or undefined when an edge of it is: then nothing is left out. */
function viewOf(projection: GeoProjection, width: number, height: number): Box | undefined {
	const box: Box = [180, 90, -180, -90];
	for (let i = 0; i <= 8; i++)
		for (let j = 0; j <= 8; j++) {
			const xy: [number, number] = [(i / 8) * width, (j / 8) * height];
			const at = projection.invert?.(xy);
			const back = at && projection(at);
			if (!at || !back || Math.hypot(back[0] - xy[0], back[1] - xy[1]) > 1) return undefined;
			box[0] = Math.min(box[0], at[0]);
			box[1] = Math.min(box[1], at[1]);
			box[2] = Math.max(box[2], at[0]);
			box[3] = Math.max(box[3], at[1]);
		}
	// Across the date line, or round a pole on the globe.
	if (box[2] - box[0] > 180 || box[3] > 80 || box[1] < -80) return undefined;
	const margin = (box[2] - box[0]) / 8;
	return [box[0] - margin, box[1] - margin, box[2] + margin, box[3] + margin];
}

/** A shape's width on the screen, were it square. */
export const widthOnScreen = (shape: { area: number }, projection: GeoProjection) =>
	Math.sqrt(shape.area) * projection.scale();

const SPHERE: GeoPermissibleObjects = { type: 'Sphere' };
const GRATICULE = geoGraticule10();
/** The same in short pieces, for a part of the globe. */
const PIECES: { lines: MultiLineString; box: Box }[] = GRATICULE.coordinates.flatMap((line) => {
	const out = [];
	for (let i = 0; i < line.length - 1; i += 8) {
		const part = line.slice(i, i + 9);
		const [xs, ys] = [part.map((p) => p[0]!), part.map((p) => p[1]!)];
		const box: Box = [Math.min(...xs), Math.min(...ys), Math.max(...xs), Math.max(...ys)];
		out.push({ lines: { type: 'MultiLineString' as const, coordinates: [part] }, box });
	}
	return out;
});
const caps = new WeakMap<object, { at: [number, number]; reach: number }>();
/** Whether some of a box is within `radius` of a place on the globe. */
export function near(
	of: object,
	[west, south, east, north]: Box,
	to: [number, number],
	radius: number
) {
	let cap = caps.get(of);
	if (!cap) {
		const at: [number, number] = [(west + east) / 2, (south + north) / 2];
		const lat = Math.min(Math.max(0, south), north);
		const edge = [south, lat, north].map((y) => geoDistance(at, [west, y]));
		caps.set(of, (cap = { at, reach: east - west > 90 ? Math.PI : Math.max(...edge) }));
	}
	return geoDistance(cap.at, to) - cap.reach < radius;
}
const FONT = { used: '600 13px', state: '12px', today: 'italic 11px', town: '11px' };

/** The scale each level of detail is traced at ahead: about the largest it is drawn at. */
const TRACED_AT = [330, 1150, 3700, 8000];
const ahead = new Map<string, WeakMap<object, Path2D>>();
/**
 * An outline on a flat map, traced once around the middle at a scale of its own. From there it only
 * has to be moved and scaled, which takes far less time than projecting every point again.
 */
export function tracedAhead(
	kind: MapProjection,
	level: number,
	of: object,
	what: () => GeoPermissibleObjects | undefined
): Path2D {
	const key = `${kind} ${level}`;
	let paths = ahead.get(key);
	if (!paths) ahead.set(key, (paths = new WeakMap()));
	let path = paths.get(of);
	if (!path) {
		paths.set(of, (path = new Path2D()));
		const object = what();
		if (object)
			geoPath(straight(projectionAhead(kind, TRACED_AT[level]!), kind), onPath(path))(object);
	}
	return path;
}
const flat = new Map<string, WeakMap<object, Box>>();
/** Points taken along each side of a box, whose sides are curves on some maps. */
const ALONG = 8;
/** Where on a flat map a box of longitudes and latitudes lies, at a scale of 1 around the middle. */
function placeOf(kind: MapProjection, of: object, [west, south, east, north]: Box): Box {
	let boxes = flat.get(kind);
	if (!boxes) flat.set(kind, (boxes = new WeakMap()));
	let box = boxes.get(of);
	if (!box) {
		const project = projectionAhead(kind, 1);
		// Mercator's poles are infinitely far away.
		const lat = (y: number) => (kind === 'mercator' ? Math.min(85.05, Math.max(-85.05, y)) : y);
		box = [Infinity, Infinity, -Infinity, -Infinity];
		const add = (lon: number, y: number) => {
			const at = project([Math.min(179.999, Math.max(-179.999, lon)), lat(y)])!;
			box![0] = Math.min(box![0], at[0]);
			box![1] = Math.min(box![1], at[1]);
			box![2] = Math.max(box![2], at[0]);
			box![3] = Math.max(box![3], at[1]);
		};
		for (let i = 0; i <= ALONG; i++) {
			const [x, y] = [west + ((east - west) * i) / ALONG, south + ((north - south) * i) / ALONG];
			add(x, south);
			add(x, north);
			add(west, y);
			add(east, y);
		}
		// Widest at the equator, and highest at the middle meridian.
		if (south < 0 && north > 0) for (const x of [west, east]) add(x, 0);
		if (west < 0 && east > 0) for (const y of [south, north]) add(0, y);
		const more = 0.02 * Math.max(box[2] - box[0], box[3] - box[1]);
		box = [box[0] - more, box[1] - more, box[2] + more, box[3] + more];
		boxes.set(of, box);
	}
	return box;
}

/** Only what d3 calls, which is there on a Path2D too. */
const onPath = (path: Path2D) => path as unknown as CanvasRenderingContext2D;

/** Whether some of a box is on the screen of a flat map: by where it is drawn, as the edge of the world may be in view. */
export function onScreen(
	kind: MapProjection,
	projection: Pick<GeoProjection, 'scale' | 'translate'>,
	{ width, height }: { width: number; height: number },
	of: object,
	box: Box
): boolean {
	const at = placeOf(kind, of, box);
	const k = projection.scale();
	const [x, y] = projection.translate();
	// A ring's width, or a dot's.
	const near = 12;
	return (
		x + at[2] * k > -near &&
		x + at[0] * k < width + near &&
		y + at[3] * k > -near &&
		y + at[1] * k < height + near
	);
}
/** What of the globe is in view, and how to trace something on it. */
function sightOf(projection: GeoProjection, { width, height }: { width: number; height: number }) {
	const [lambda, phi] = projection.rotate();
	/** How far from its middle the corners of the view are, a line's width added. */
	const across = (Math.hypot(width, height) / 2 + 12) / projection.scale();
	const radius = across < 1 ? Math.asin(across) : Math.PI / 2;
	const front: [number, number] = [-lambda, -phi];
	const eye = axes(projection.rotate());
	const trace = (path: Path2D, object: GeoPermissibleObjects | undefined) => {
		if (!object) return;
		const seen = within(object, front, radius);
		const rest = traceNear(path, seen, eye, projection.translate(), projection.scale());
		if (rest) geoPath(straight(projection, 'globe'), onPath(path))(rest);
	};
	return { front, radius, eye, trace };
}

/** A shape's dashes at the scale they were last drawn at. */
const dashing = new WeakMap<Shape, { key: string; lines: MultiLineString | undefined }>();
function dashesOf(shape: Shape, level: number, lengths: number[]) {
	const key = [level, ...lengths].join();
	let last = dashing.get(shape);
	if (last?.key !== key) {
		const outline = shape.outlineAt(level);
		last = { key, lines: outline && dashes(outline, lengths) };
		dashing.set(shape, last);
	}
	return last.lines;
}

/**
 * Gets ready what drawing a scene at a scale needs, a little at a time: true when all of it is. Each
 * level of detail is worked out when it is first drawn, which could take several frames' time.
 */
export function readied(scene: Scene, kind: MapProjection, scale: number, until: number): boolean {
	const level = levelFor((scale * Math.PI) / 180);
	const { coast } = scene;
	const shapes = [
		...scene.land,
		...scene.lakes,
		...scene.ice,
		...scene.states,
		...scene.painted.map((p) => p.shape),
		...scene.time
	];
	for (const s of shapes) {
		if (kind === 'globe') s.outlineAt(level);
		else tracedAhead(kind, level, s, () => s.outlineAt(level));
		if (performance.now() > until) return false;
	}
	if (!coast) return true;
	for (const tile of tilesOf(coast.coast(level, 'territories', 'unassigned'))) {
		if (kind !== 'globe') tracedAhead(kind, level, tile, () => tile.lines);
		if (performance.now() > until) return false;
	}
	return true;
}

/** What is on the screen, traced once: a shape is drawn as land, in its colour and as a border. */
let traced: { key: string; paths: Map<object, Path2D> } = { key: '', paths: new Map() };

const widths = new Map<string, number>();
function widthOf(ctx: CanvasRenderingContext2D, text: string): number {
	const key = `${ctx.font} ${text}`;
	let width = widths.get(key);
	if (width === undefined) {
		width = ctx.measureText(text).width;
		// Not before the app's own font is there.
		if (document.fonts.status === 'loaded') widths.set(key, width);
	}
	return width;
}

/**
 * Clears a canvas in two halves. Cleared at once, and with nothing to be seen drawn on it since, Chromium
 * gives the graphics chip what was there before: tiles beyond the edge of the world had another's picture.
 */
export function clear(
	ctx: Pick<CanvasRenderingContext2D, 'clearRect'>,
	width: number,
	height: number
): void {
	const half = Math.ceil(width / 2);
	ctx.clearRect(0, 0, half, height);
	ctx.clearRect(half, 0, width - half, height);
}

/** All of the map but what is drawn anew in every frame (`drawMarks`, `drawLabels`), at once. */
export function draw(...of: Parameters<typeof drawing>): void {
	const steps = drawing(...of);
	while (!steps.next().done);
}

/** The same in steps of a few milliseconds at most, so that a tile can be drawn over several frames. */
export function* drawing(
	ctx: CanvasRenderingContext2D,
	projection: GeoProjection,
	size: { width: number; height: number; ratio: number },
	scene: Scene,
	colours: Colours,
	/** `key`: the same while the projection and the size are. */
	options: {
		kind: MapProjection;
		key: string;
		/** The scale that dots, bands and dashes are drawn for, to grow with the map from there: its own if none. */
		pattern?: number;
		/**
		 * What of it is to have which dots or bands, for these to be drawn over it later (`stage.ts`); none:
		 * they are in the drawing. `ratio`: its own pixels to one of the screen.
		 */
		mask?: { ctx: CanvasRenderingContext2D; ratio: number; palette: Palette };
	}
): Generator<void, void> {
	const { width, height, ratio } = size;
	const { kind } = options;
	const pattern = options.pattern ?? projection.scale();
	const globe = kind === 'globe';
	// The same while it moves: a coarser one changed every coast, and lost the small islands.
	const level = levelFor((projection.scale() * Math.PI) / 180);
	const view = globe ? viewOf(projection, width, height) : undefined;
	const [x, y] = projection.translate();
	const { front, radius, eye, trace } = sightOf(projection, size);
	const seen = (s: Shape) =>
		!globe
			? onScreen(kind, projection, size, s, s.box)
			: view
				? s.meets(view)
				: geoDistance(s.centre, front) - s.reach < radius;
	const key = `${level} ${options.key}`;
	if (traced.key !== key) traced = { key, paths: new Map() };
	const { paths } = traced;
	const placed = new DOMMatrix().translate(x, y).scale(projection.scale() / TRACED_AT[level]!);
	const pathOf = (of: object, what: () => GeoPermissibleObjects | undefined): Path2D => {
		let path = paths.get(of);
		if (!path) {
			paths.set(of, (path = new Path2D()));
			if (!globe) path.addPath(tracedAhead(kind, level, of, what), placed);
			else if (of === SPHERE) geoPath(projection, onPath(path))(of as GeoPermissibleObjects);
			else trace(path, what());
		}
		return path;
	};
	const outlineOf = (s: Shape) => pathOf(s, () => s.outlineAt(level));
	const together = (shapes: Iterable<Shape>) => {
		const all = new Path2D();
		for (const s of shapes) if (seen(s)) all.addPath(outlineOf(s));
		return all;
	};
	/** Pixels to a degree, in steps of two: dashes grow with the land up to the next, as stripes do. */
	const step = (2 ** Math.round(Math.log2(pattern)) * Math.PI) / 180;
	/** `lengths`: of a dash, a gap and so on, in degrees. */
	const dashed = (shapes: Iterable<Shape>, lengths: number[]) => {
		const all = new Path2D();
		for (const s of shapes) {
			if (!seen(s)) continue;
			const lines = dashesOf(s, level, lengths);
			if (lines) all.addPath(pathOf(lines, () => lines));
		}
		return all;
	};
	const line = (path: Path2D | undefined, colour: string, thickness: number) => {
		ctx.strokeStyle = colour;
		ctx.lineWidth = thickness;
		if (path) ctx.stroke(path);
		else ctx.stroke();
	};

	for (const s of [...scene.land, ...scene.states, ...scene.time, ...scene.lakes, ...scene.ice])
		if (seen(s)) {
			outlineOf(s);
			yield;
		}
	ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
	clear(ctx, width, height);
	ctx.lineJoin = 'round';
	// The land first, then everything of the year only where there is land, and the sea behind it all:
	// each source of borders has a coast of its own, and the land would change shape with the year.
	ctx.fillStyle = colours.land;
	ctx.fill(together(scene.land));
	ctx.globalCompositeOperation = 'source-atop';
	ctx.fillStyle = colours.state;
	ctx.fill(together(scene.states));
	yield;

	const scale = projection.scale();
	const grid = gridAt(pattern);
	const spot = (SPOT * scale) / pattern;
	/** Adds a dot to a path: narrowed by `flat` along a way, towards the globe's edge. */
	const dotted = (path: Path2D, x: number, y: number, r: number, flat = 1, cos = 1, sin = 0) => {
		for (let k = 0; k < CORNERS.length; k++) {
			const [a, b] = [CORNERS[k]![0] * r * flat, CORNERS[k]![1] * r];
			const [px, py] = [x + a * cos - b * sin, y + a * sin + b * cos];
			if (k) path.lineTo(px, py);
			else path.moveTo(px, py);
		}
	};
	/** The dots of an area on the globe, seen from the side towards its edge. */
	function* spotted(shape: Part, fills: string[]): Generator<void, void> {
		const dots = fills.map(() => new Path2D());
		for (const some of spotsBy(shape.centre, shape.reach, front, radius, grid)) {
			for (const { at: place, i, j, grows } of some) {
				const at = projection(place)!;
				const [dx, dy] = [at[0] - x, at[1] - y];
				const flat = Math.sqrt(Math.max(0, 1 - (dx * dx + dy * dy) / scale ** 2));
				const away = Math.hypot(dx, dy);
				const [cos, sin] = away ? [dx / away, dy / away] : [1, 0];
				const size = grows ? spot * grid.grown : spot;
				dotted(dots[turnOf(i, j, fills.length)]!, at[0], at[1], size, flat, cos, sin);
			}
			yield;
		}
		dots.forEach((path, i) => {
			ctx.fillStyle = fills[i]!;
			ctx.fill(path);
		});
	}
	/** Those on a flat map: of several colours, which repeat too far apart for a pattern. */
	const scattered = (shape: Shape, fills: string[]) => {
		const dots = fills.map(() => new Path2D());
		const box = placeOf(kind, shape, shape.box);
		const [i0, j0, i1, j1] = pointsIn(grid, [
			Math.max(box[0], (-spot - x) / scale),
			Math.max(box[1], (-spot - y) / scale),
			Math.min(box[2], (width + spot - x) / scale),
			Math.min(box[3], (height + spot - y) / scale)
		]);
		for (let i = i0; i <= i1; i++)
			for (let j = j0; j <= j1; j++) {
				const at = placeOn(grid, i, j);
				const [px, py] = [x + at[0] * scale, y + at[1] * scale];
				if (px < -spot || py < -spot || px > width + spot || py > height + spot) continue;
				const size = (i + j) & 1 ? spot * grid.grown : spot;
				dotted(dots[turnOf(i, j, fills.length)]!, px, py, size);
			}
		dots.forEach((path, i) => {
			ctx.fillStyle = fills[i]!;
			ctx.fill(path);
		});
	};
	/** Dots of one colour on a flat map. */
	const spotty = (fill: string) => {
		const s = grid.apart * scale;
		const [cos, sin] = [Math.cos(grid.angle), Math.sin(grid.angle)];
		// A dot of full size in the middle of the tile, and new ones in its corners.
		const from: [number, number] = [x - (s / 2) * (cos - sin), y - (s / 2) * (sin + cos)];
		return repeated(ctx, `dots ${pattern} ${fill}`, [s, s], ratio, from, grid.angle, (t) => {
			t.fillStyle = fill;
			for (const [a, b, r] of [
				[s / 2, s / 2, spot],
				...[0, s].flatMap((a) => [0, s].map((b) => [a, b, spot * grid.grown]))
			]) {
				t.beginPath();
				t.arc(a!, b!, r!, 0, 2 * Math.PI);
				t.fill();
			}
		});
	};
	/** Bands on a flat map. */
	const banding = (fills: string[]) => {
		const { wide, filled } = bandsAt(fills.length, pattern);
		const size: [number, number] = [fills.length * wide * scale, 4 / ratio];
		return repeated(ctx, `${pattern} ${fills.join()}`, size, ratio, [x, y], -Math.PI / 4, (t) => {
			t.fillStyle = colours.halo;
			t.fillRect(0, 0, ...size);
			fills.forEach((fill, i) => {
				t.fillStyle = fill;
				t.fillRect(i * wide * scale, 0, filled * scale, size[1]);
			});
		});
	};
	/** The bands of an area on the globe: they bend with it, and are the same from every side. */
	const banded = (shape: Part, fills: string[]) => {
		const { wide, filled } = bandsAt(fills.length, pattern);
		// Counted from the area's middle to its north east, and each drawn along the third way.
		const { near: middle, right, up } = axes([-shape.centre[0], -shape.centre[1], 0]);
		const add = (a: number[], b: number[], m: number) =>
			a.map((v, i) => (v + m * b[i]!) * Math.SQRT1_2) as [number, number, number];
		const [across, along] = [add(right, up, 1), add(right, up, -1)];
		const here = Math.asin(Math.max(-1, Math.min(1, dot(eye.near, across))));
		const turn = Math.atan2(dot(eye.near, along), dot(eye.near, middle));
		const least = Math.cos(Math.abs(here) + radius);
		const span = radius < 0.8 && least > 0.1 ? Math.min(Math.PI, (1.5 * radius) / least) : Math.PI;
		const steps = Math.max(4, Math.ceil(span / 0.05));
		const from = Math.floor(Math.max(here - radius, -shape.reach) / wide);
		const to = Math.ceil(Math.min(here + radius, shape.reach) / wide);
		const point = (path: Path2D, s: number, t: number, first: boolean) => {
			const p = [0, 1, 2].map(
				(k) =>
					Math.sin(s) * across[k]! +
					Math.cos(s) * (Math.cos(t) * middle[k]! + Math.sin(t) * along[k]!)
			) as [number, number, number];
			const at = [
				x + dot(p, eye.right) * projection.scale(),
				y - dot(p, eye.up) * projection.scale()
			] as const;
			if (first) path.moveTo(...at);
			else path.lineTo(...at);
		};
		// How far a line is on the near side: one traced on behind the globe swapped the colours' places.
		const towards = Math.hypot(dot(eye.near, along), dot(eye.near, middle));
		const seenFor = (s: number) => {
			const edge = (-Math.tan(s) * Math.sin(here)) / Math.max(1e-9, towards);
			return Math.min(span, Math.acos(Math.max(-1, Math.min(1, edge))));
		};
		const bands = fills.map(() => new Path2D());
		for (let i = from; i < to; i++) {
			const path = bands[((i % fills.length) + fills.length) % fills.length]!;
			const [s0, s1] = [i * wide, i * wide + filled];
			const [t0, t1] = [seenFor(s0), seenFor(s1)];
			for (let j = -steps; j <= steps; j++) point(path, s0, turn + (j / steps) * t0, j === -steps);
			for (let j = steps; j >= -steps; j--) point(path, s1, turn + (j / steps) * t1, false);
		}
		bands.forEach((path, i) => {
			ctx.fillStyle = fills[i]!;
			ctx.fill(path);
		});
	};
	const joined = joinedIn(scene.painted);
	/** What the pattern of an area is laid by, on the globe: one with the same money next to it has the same. */
	const partsOnScreen = (painted: Painted) => {
		const shared = joined.get(painted);
		const parts: Part[] = shared
			? [{ centre: shared.centre, reach: shared.reach }]
			: partsOf(painted.shape, level);
		return parts.filter((p) => geoDistance(p.centre, front) - p.reach < radius);
	};
	const { mask } = options;
	const m = mask?.ctx;
	if (m) {
		m.setTransform(mask.ratio, 0, 0, mask.ratio, 0, 0);
		clear(m, width, height);
		// All of the land is in it, for the lines that aren't to leave that (`lines.ts`).
		m.fillStyle = '#000';
		m.fill(together(scene.land));
	}
	/** Filled and outlined at once. */
	const outlined = new Set<Shape>();
	const time = new Set(scene.time);
	for (const painted of scene.painted) {
		const { shape, colours: fills, approximate, blank, ground, part: only } = painted;
		if (!seen(shape) || (only && !seen(only))) continue;
		const path = outlineOf(shape);
		if (only)
			for (const c of m ? [ctx, m] : [ctx]) {
				c.save();
				c.clip(outlineOf(only));
			}
		if (m && (blank || fills.length)) {
			m.fillStyle = '#000';
			m.fill(path);
			if (approximate || fills.length > 1)
				for (const part of globe ? partsOnScreen(painted) : [undefined]) {
					const all = joined.get(painted);
					const extent = all?.extent ?? Math.sqrt(shape.part);
					m.fillStyle = mask.palette.colour(all?.first ?? painted, extent, part?.centre);
					m.fill(part?.of ? pathOf(part.of, () => part.of) : path);
				}
		}
		if (m && joined.has(painted)) {
			// As one colour, and over the seam with the next, which was a pale line.
			ctx.fillStyle = ctx.strokeStyle = !approximate
				? mixOf(fills.map((c, i) => [c, 1 / (i + 1)]))
				: mixOf([
						[ground ?? colours.land, 1],
						...(ground ? [] : fills.map((c): [string, number] => [c, BETWEEN / fills.length]))
					]);
			ctx.fill(path);
			ctx.lineWidth = 1;
			ctx.stroke(path);
			if (only) for (const c of [ctx, m]) c.restore();
			yield;
			continue;
		}
		// Dotted over the land, not over the colour of a larger area around it.
		if (blank || approximate) {
			ctx.fillStyle = ground ?? colours.land;
			ctx.fill(path);
		}
		if (!fills.length) {
			if (only) for (const c of m ? [ctx, m] : [ctx]) c.restore();
			continue;
		}
		if (approximate && !ground) {
			ctx.globalAlpha = BETWEEN / fills.length;
			for (const colour of fills) {
				ctx.fillStyle = colour;
				ctx.fill(path);
			}
			ctx.globalAlpha = 1;
		}
		if (m) {
			// Under a pattern to come: the colours mixed, or the paler ground of dots.
			if (!approximate)
				fills.forEach((colour, i) => {
					ctx.globalAlpha = 1 / (i + 1);
					ctx.fillStyle = colour;
					ctx.fill(path);
				});
			ctx.globalAlpha = 1;
		} else if (globe && (approximate || fills.length > 1)) {
			if (!approximate) {
				ctx.fillStyle = colours.halo;
				ctx.fill(path);
			}
			for (const part of partsOnScreen(painted)) {
				ctx.save();
				ctx.clip(part.of ? pathOf(part.of, () => part.of) : path);
				if (approximate) yield* spotted(part, fills);
				else banded(part, fills);
				ctx.restore();
			}
		} else if (approximate && fills.length > 1) {
			ctx.save();
			ctx.clip(path);
			scattered(shape, fills);
			ctx.restore();
		} else {
			const fill = approximate ? spotty(fills[0]!) : fills.length > 1 ? banding(fills) : fills[0]!;
			ctx.fillStyle = fill ?? fills[0]!;
			ctx.fill(path);
		}
		if (only) for (const c of m ? [ctx, m] : [ctx]) c.restore();
		if (!m && time.has(shape)) {
			line(path, colours.time, 0.9);
			outlined.add(shape);
		}
		yield;
	}
	if (!m) {
		const edged = together(edgedIn(scene).filter(seen));
		line(edged, colours.halo, EDGED.halo);
		line(edged, colours.time, EDGED.line);
	}
	if (!m && scene.time.length)
		line(together(scene.time.filter((s) => !outlined.has(s))), colours.time, 0.9);
	if (m) {
		// Only where there is land.
		m.globalCompositeOperation = 'destination-in';
		m.fillStyle = '#000';
		m.fill(together(scene.land));
		m.globalCompositeOperation = 'source-over';
	}
	const { coast, chosen } = scene;
	const lakes = together(scene.lakes);
	/** The coast on the screen: in tiles, as one long line took far longer to draw. */
	const shoreBy = (): Path2D[] => {
		if (!coast) return [];
		const whole = coast.coast(level, 'territories', 'unassigned');
		const all: Path2D[] = [];
		for (const tile of tilesOf(whole))
			if (
				globe
					? near(tile, tile.box, front, radius)
					: onScreen(kind, projection, size, tile, tile.box)
			)
				all.push(pathOf(tile, () => tile.lines));
		return all;
	};
	yield;
	// The lakes are taken out of the land, with any border across them, and the sea shows through.
	ctx.globalCompositeOperation = 'destination-out';
	ctx.fillStyle = colours.text;
	ctx.fill(lakes);
	ctx.globalCompositeOperation = 'destination-over';
	if (m) {
		m.globalCompositeOperation = 'destination-out';
		m.fill(lakes);
		m.globalCompositeOperation = 'source-over';
	} else if (globe) {
		const all = new Path2D();
		for (const piece of PIECES)
			if (near(piece, piece.box, front, radius)) all.addPath(pathOf(piece, () => piece.lines));
		line(all, colours.grid, 0.5);
	} else
		line(
			pathOf(GRATICULE, () => GRATICULE),
			colours.grid,
			0.5
		);
	// The ice's edge runs on under the land, and showed as white lakes.
	ctx.fillStyle = colours.sea;
	ctx.fill(lakes);
	ctx.fillStyle = colours.ice;
	ctx.globalAlpha = scene.iceKnown ? 1 : 0.5;
	ctx.fill(together(scene.ice));
	ctx.globalAlpha = 1;
	ctx.fillStyle = colours.sea;
	ctx.fill(pathOf(SPHERE, () => SPHERE));
	ctx.globalCompositeOperation = 'source-over';
	// The graphics chip draws the lines, in every frame.
	if (m) return;
	yield;
	// The world's own edge: the ice was hard to tell from the page around it.
	line(
		pathOf(SPHERE, () => SPHERE),
		colours.grid,
		1
	);
	const edge = scene.time.length ? colours.time : colours.grid;
	for (const path of shoreBy()) line(path, edge, 0.7);
	yield;
	line(lakes, edge, 0.7);

	yield;
	if (scene.today.length) {
		line(dashed(scene.today, [5 / step, 3 / step]), colours.today, 1);
	}
	/** Those large enough for an outline: a smaller one has a ring. */
	const disputed = scene.disputed.filter((s) => !isDot(s, projection));
	// On a light band, or it would be lost where it follows a coast or another border.
	if (disputed.length) line(together(disputed), colours.halo, 4);
	if (chosen) {
		// Beside its own land, of which it hides nothing.
		const layer = () => {
			const made = document.createElement('canvas').getContext('2d')!;
			made.canvas.width = ctx.canvas.width;
			made.canvas.height = ctx.canvas.height;
			return made;
		};
		const own = layer();
		own.setTransform(ratio, 0, 0, ratio, 0, 0);
		own.fill(outlineOf(chosen));
		own.globalCompositeOperation = 'source-in';
		own.fill(together(scene.land));
		/** What is no farther than this from what is drawn, in the canvas's own pixels. */
		const wider = (from: CanvasRenderingContext2D, by: number) => {
			let last = from;
			for (let step = 1, turn = 0; by > 0.01; by -= step, step *= 2, turn += Math.PI / 8) {
				const far = Math.min(step, by);
				const next = layer();
				next.drawImage(last.canvas, 0, 0);
				for (let i = 0; i < 8; i++) {
					const way = turn + (i * Math.PI) / 4;
					next.drawImage(last.canvas, far * Math.cos(way), far * Math.sin(way));
				}
				last = next;
			}
			return last;
		};
		const band = bandOf(chosen, scale);
		const gap = wider(own, (band.gap / 2) * ratio);
		const bright = wider(gap, ((band.chosen - band.gap) / 2) * ratio);
		const edges = wider(bright, ((band.casing - band.chosen) / 2) * ratio);
		const tint = (of: CanvasRenderingContext2D, colour: string) => {
			of.globalCompositeOperation = 'source-in';
			of.fillStyle = colour;
			of.fillRect(0, 0, of.canvas.width, of.canvas.height);
			of.globalCompositeOperation = 'source-over';
			return of.canvas;
		};
		tint(edges, colours.casing);
		edges.drawImage(tint(bright, colours.chosen), 0, 0);
		edges.drawImage(tint(gap, colours.casing), 0, 0);
		edges.globalCompositeOperation = 'destination-out';
		edges.drawImage(own.canvas, 0, 0);
		// It hides no border either: they are drawn over it again.
		edges.globalCompositeOperation = 'source-atop';
		edges.setTransform(ratio, 0, 0, ratio, 0, 0);
		const over = (path: Path2D, colour: string, thickness: number) => {
			edges.strokeStyle = colour;
			edges.lineWidth = thickness;
			edges.stroke(path);
		};
		edges.save();
		edges.clip(together(scene.land));
		if (scene.time.length) over(together(scene.time), colours.time, 0.9);
		edges.restore();
		for (const path of shoreBy()) over(path, edge, 0.7);
		// But not its own border, for the dark line next to it: pale in the dark theme, it looked like a gap.
		const inner = layer();
		inner.drawImage(own.canvas, 0, 0);
		inner.globalCompositeOperation = 'destination-in';
		for (let i = 0; i < 8; i++) {
			const way = (i * Math.PI) / 4;
			inner.drawImage(own.canvas, 0.5 * ratio * Math.cos(way), 0.5 * ratio * Math.sin(way));
		}
		gap.globalCompositeOperation = 'destination-out';
		gap.drawImage(inner.canvas, 0, 0);
		edges.globalCompositeOperation = 'source-over';
		edges.setTransform(1, 0, 0, 1, 0, 0);
		edges.drawImage(gap.canvas, 0, 0);
		edges.globalCompositeOperation = 'source-atop';
		edges.setTransform(ratio, 0, 0, ratio, 0, 0);
		over(lakes, edge, 0.7);
		if (scene.today.length) over(dashed(scene.today, [5 / step, 3 / step]), colours.today, 1);
		ctx.save();
		ctx.setTransform(1, 0, 0, 1, 0, 0);
		ctx.drawImage(edges.canvas, 0, 0);
		ctx.restore();
	}
	if (disputed.length) {
		const degrees = dashesAt(pattern).map((v) => (v * 180) / Math.PI);
		line(dashed(disputed, degrees), colours.disputed, 2);
	}
}

/**
 * What keeps its size on the screen, over a map drawn before: the dots of areas too small to see and the
 * rings around them. In every frame, as the names are: a map that is zoomed is
 * stretched until the next is drawn, and they jittered with it.
 */
export function drawMarks(
	ctx: CanvasRenderingContext2D,
	projection: GeoProjection,
	size: { width: number; height: number; ratio: number },
	scene: Scene,
	colours: Colours,
	kind: MapProjection
): void {
	const globe = kind === 'globe';
	const line = (colour: string, thickness: number) => {
		ctx.strokeStyle = colour;
		ctx.lineWidth = thickness;
		ctx.stroke();
	};
	const ring = (at: [number, number], radius: number, colour: string, thickness: number) => {
		ctx.beginPath();
		ctx.arc(at[0], at[1], radius, 0, 2 * Math.PI);
		line(colour, thickness);
	};
	/** Where an area's middle is, if it is in view. */
	const middle = (s: Shape) => {
		const at = facing(projection, s.centre, globe) ? projection(s.centre) : null;
		const far = 12;
		return at &&
			at[0] > -far &&
			at[1] > -far &&
			at[0] < size.width + far &&
			at[1] < size.height + far
			? at
			: null;
	};
	ctx.lineJoin = 'round';
	ctx.lineCap = 'butt';
	/** A part of a circle for each colour: a pattern would slide about in one so small. */
	const shared = (at: [number, number], radius: number, fills: string[]) => {
		const each = (2 * Math.PI) / fills.length;
		fills.forEach((colour, i) => {
			ctx.beginPath();
			if (fills.length > 1) ctx.moveTo(at[0], at[1]);
			ctx.arc(at[0], at[1], radius, i * each, (i + 1) * each);
			ctx.fillStyle = colour;
			ctx.fill();
		});
	};
	for (const { shape, colours: fills, approximate, ground } of scene.painted) {
		const at = fills.length && isDot(shape, projection) && middle(shape);
		if (!at) continue;
		if (approximate) {
			shared(at, DOT, [ground ?? colours.land]);
			ctx.globalAlpha = BETWEEN;
			if (!ground) shared(at, DOT, fills);
			ctx.globalAlpha = 1;
		}
		shared(at, approximate ? DOT / 2 : DOT, fills);
		ring(at, DOT, colours.halo, 1);
	}
	for (const s of scene.disputed) {
		const at = isRing(s, projection) && middle(s);
		if (!at) continue;
		ring(at, RING, colours.halo, 3.4);
		ring(at, RING, colours.disputed, 1.7);
	}
	// Too small for its outline to show that it is chosen.
	const { chosen } = scene;
	const small = chosen && isDot(chosen, projection) && middle(chosen);
	if (small) {
		ring(small, RING + 4, colours.casing, 6);
		ring(small, RING + 4, colours.chosen, 3);
	}
}

/** The names, over a map drawn before, each in its own size. */
export function drawLabels(
	ctx: CanvasRenderingContext2D,
	projection: GeoProjection,
	{ width, height }: { width: number; height: number },
	scene: Scene,
	colours: Colours,
	options: { kind: MapProjection; font: string }
): void {
	const globe = options.kind === 'globe';
	ctx.lineJoin = 'round';
	const line = (colour: string, thickness: number) => {
		ctx.strokeStyle = colour;
		ctx.lineWidth = thickness;
		ctx.stroke();
	};
	// Names, the most telling first; one that would cover another is left out.
	const taken: [number, number, number, number][] = [];
	ctx.textAlign = 'center';
	for (const { text, at, area, kind } of scene.labels) {
		if (!facing(projection, at, globe)) continue;
		const point = projection(at);
		if (!point) continue;
		const [x, y] = [point[0], point[1] - (kind === 'town' ? 7 : 0)];
		if (x < 0 || y < 0 || x > width || y > height) continue;
		ctx.font = `${FONT[kind]} ${options.font}`;
		const half = widthOf(ctx, text) / 2;
		if (area !== undefined) {
			const room = widthOnScreen({ area }, projection);
			if (room < (kind === 'used' ? 0.5 : 1.1) * half) continue;
		}
		const box: [number, number, number, number] = [x - half - 3, y - 11, x + half + 3, y + 4];
		if (taken.some((o) => box[0] < o[2] && box[2] > o[0] && box[1] < o[3] && box[3] > o[1]))
			continue;
		taken.push(box);
		if (kind === 'town') {
			ctx.beginPath();
			ctx.arc(point[0], point[1], 2.4, 0, 2 * Math.PI);
			ctx.fillStyle = colours.text;
			ctx.fill();
			line(colours.halo, 1);
		}
		ctx.strokeStyle = colours.halo;
		ctx.lineWidth = 3;
		ctx.strokeText(text, x, y);
		ctx.fillStyle = kind === 'today' ? colours.today : colours.text;
		ctx.fillText(text, x, y);
	}
}
