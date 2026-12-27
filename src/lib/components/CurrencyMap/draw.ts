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
import { dashes, partsOf, tilesOf, traceNear, within, type Part } from './pieces.js';
import { projectionAhead, straight } from './projections.js';
import { axes, dot } from './sphere.js';
import { spotsBy, turnOf } from './spots.js';

export interface Painted {
	shape: Shape;
	/** One colour for each currency used there; none where the chosen currency isn't used, but others are. */
	colours: string[];
	/** Used somewhere within these borders, which are of today or of another year: dotted. */
	approximate: boolean;
	/** Covers the colour of a larger area it is part of, which would show through its gaps. */
	blank: boolean;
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

/** A disputed area drawn as a ring, around the dot if there is one: but not every rock at every scale. */
export const isRing = (shape: Shape, projection: GeoProjection) =>
	isDot(shape, projection) && Math.sqrt(shape.part) * projection.scale() > 0.75;
/** A ring's radius. */
export const RING = DOT + 2.5;

const patterns = new Map<string, CanvasPattern | null>();
/** A band's width in pixels: narrow ones shimmered as the map moved. */
const BAND = 14;
/** The light edge between two bands, where two colours can be nearly alike. */
const EDGE = 2.5;
/** Dots stand this far apart, along either way of the grid they lie on, and are this large. */
const APART = 15;
const SPOT = 3.6;
/**
 * A dot's corners, enough to look round. Closing an ellipse, or any shape, goes through all of the path
 * it is in, so that thousands of them took most of the globe's time; filling closes them anyway.
 */
const CORNERS = Array.from({ length: 16 }, (_, i) => [
	Math.cos((i * Math.PI) / 8),
	Math.sin((i * Math.PI) / 8)
]) as [number, number][];
/** How strong the colour is between the dots: what is dotted is seen as one area, and moves calmly. */
const BETWEEN = 0.35;
/**
 * Several currencies in one place have broad bands in full colour. A place where only wider borders
 * are known has dots on a paler ground, in the colour of each currency by turns, which looks like
 * nothing else on the map.
 * Either lies on the map, not on the screen: it starts from `from`, a place on it, and grows with it,
 * to be drawn anew only when it is twice as large. On the globe it is turned by `angle` as well; an
 * area's dots are laid on the globe one by one there (`spots`).
 */
function patterned(
	ctx: CanvasRenderingContext2D,
	colours: string[],
	dotted: boolean,
	light: string,
	ratio: number,
	from: [number, number],
	scale: number,
	angle: number
) {
	const key = [ratio, dotted, light, ...colours].join();
	const size = colours.length * (dotted ? APART : BAND);
	if (!patterns.has(key)) {
		const tile = document.createElement('canvas');
		tile.width = tile.height = Math.round(size * ratio);
		const t = tile.getContext('2d')!;
		t.scale(tile.width / size, tile.width / size);
		if (dotted) {
			t.globalAlpha = BETWEEN / colours.length;
			for (const colour of colours) {
				t.fillStyle = colour;
				t.fillRect(0, 0, size, size);
			}
			t.globalAlpha = 1;
			for (let i = 0; i < colours.length; i++)
				for (let j = 0; j < colours.length; j++)
					for (const between of [0, 1]) {
						t.fillStyle = colours[turnOf(i, j, between) % colours.length]!;
						t.beginPath();
						t.arc(
							(i + 0.25 + between / 2) * APART,
							(j + 0.25 + between / 2) * APART,
							SPOT,
							0,
							2 * Math.PI
						);
						t.fill();
					}
		} else {
			t.fillStyle = light;
			t.fillRect(0, 0, size, size);
			colours.forEach((colour, i) => {
				t.fillStyle = colour;
				// The band and its repeats, so that the tiles join.
				for (const shift of [-size, 0, size]) {
					const x = i * BAND + shift;
					t.beginPath();
					t.moveTo(x, 0);
					t.lineTo(x + BAND - EDGE, 0);
					t.lineTo(x + BAND - EDGE + size, size);
					t.lineTo(x + size, size);
					t.fill();
				}
			});
		}
		patterns.set(key, ctx.createPattern(tile, 'repeat'));
	}
	const pattern = patterns.get(key);
	const grown = scale / 2 ** Math.round(Math.log2(scale));
	pattern?.setTransform(
		new DOMMatrix()
			.translate(from[0], from[1])
			.rotate((angle * 180) / Math.PI)
			.scale(grown * (size / Math.round(size * ratio)))
	);
	return pattern ?? colours[0]!;
}

/** Whether a point is on the side of the globe that faces the viewer (always, on a flat map). */
export function facing(projection: GeoProjection, at: [number, number], globe: boolean): boolean {
	if (!globe) return true;
	const [lambda, phi] = projection.rotate();
	return geoDistance(at, [-lambda, -phi]) < Math.PI / 2 - 0.02;
}

/** How far the land at a place on the globe is turned from north up, in radians. */
export function turnAt(projection: GeoProjection, [lon, lat]: [number, number]): number {
	const step = 0.01;
	const here = projection([lon, lat]);
	const east = projection([lon + step / Math.max(0.05, Math.cos((lat * Math.PI) / 180)), lat]);
	const south = projection([lon, lat - step]);
	if (!here || !east || !south) return 0;
	return Math.atan2(
		east[1] - here[1] - (south[0] - here[0]),
		east[0] - here[0] + south[1] - here[1]
	);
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
function near(of: object, [west, south, east, north]: Box, to: [number, number], radius: number) {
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

/** A shape's dashes at the scale they were last drawn at. */
const dashing = new WeakMap<Shape, { key: string; lines: MultiLineString | undefined }>();
function dashesOf(shape: Shape, level: number, dash: number, gap: number) {
	const key = [level, dash, gap].join();
	let last = dashing.get(shape);
	if (last?.key !== key) {
		const outline = shape.outlineAt(level);
		last = { key, lines: outline && dashes(outline, dash, gap) };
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

/** All of the map but its names (`drawLabels`), at once. */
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
	}
): Generator<void, void> {
	const { width, height, ratio } = size;
	const { kind } = options;
	const globe = kind === 'globe';
	// The same while it moves: a coarser one changed every coast, and lost the small islands.
	const level = levelFor((projection.scale() * Math.PI) / 180);
	const view = globe ? viewOf(projection, width, height) : undefined;
	const [lambda, phi] = projection.rotate();
	/** On the globe: how far from its middle the corners of the view are, a line's width added. */
	const across = (Math.hypot(width, height) / 2 + 12) / projection.scale();
	const radius = across < 1 ? Math.asin(across) : Math.PI / 2;
	const front: [number, number] = [-lambda, -phi];
	const [x, y] = projection.translate();
	const eye = axes(projection.rotate());
	/** Whether some of a box is on the screen of a flat map: by where it is drawn, as the edge of the world may be in view. */
	const onScreen = (of: object, box: Box) => {
		const at = placeOf(kind, of, box);
		const k = projection.scale();
		// A ring's width, or a dot's.
		const near = 12;
		return (
			x + at[2] * k > -near &&
			x + at[0] * k < width + near &&
			y + at[3] * k > -near &&
			y + at[1] * k < height + near
		);
	};
	const seen = (s: Shape) =>
		!globe
			? onScreen(s, s.box)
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
			else {
				const object = what();
				const rest =
					object && traceNear(path, within(object, front, radius), eye, [x, y], projection.scale());
				if (rest) geoPath(straight(projection, kind), onPath(path))(rest);
			}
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
	const step = (2 ** Math.round(Math.log2(projection.scale())) * Math.PI) / 180;
	const dashed = (shapes: Iterable<Shape>, dash: number, gap: number) => {
		const all = new Path2D();
		for (const s of shapes) {
			if (!seen(s)) continue;
			const lines = dashesOf(s, level, dash / step, gap / step);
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
	ctx.clearRect(0, 0, width, height);
	ctx.lineJoin = 'round';
	// The land first, then everything of the year only where there is land, and the sea behind it all:
	// each source of borders has a coast of its own, and the land would change shape with the year.
	ctx.fillStyle = colours.land;
	ctx.fill(together(scene.land));
	ctx.globalCompositeOperation = 'source-atop';
	ctx.fillStyle = colours.state;
	ctx.fill(together(scene.states));
	yield;

	/** The dots of an area on the globe, seen from the side towards its edge. */
	function* spotted(shape: Part, fills: string[]): Generator<void, void> {
		const dots = fills.map(() => new Path2D());
		const sparse = 2 ** Math.round(Math.log2(projection.scale()));
		const large = (SPOT * projection.scale()) / sparse;
		for (const some of spotsBy(shape.centre, shape.reach, front, radius, APART / sparse)) {
			for (const { at: place, turn } of some) {
				const at = projection(place)!;
				const [dx, dy] = [at[0] - x, at[1] - y];
				const flat = Math.sqrt(Math.max(0, 1 - (dx * dx + dy * dy) / projection.scale() ** 2));
				const all = dots[((turn % fills.length) + fills.length) % fills.length]!;
				// Narrowed along the way to the globe's edge.
				const away = Math.hypot(dx, dy);
				const [cos, sin] = away ? [dx / away, dy / away] : [1, 0];
				for (let k = 0; k < CORNERS.length; k++) {
					const [a, b] = [CORNERS[k]![0] * large * flat, CORNERS[k]![1] * large];
					const [px, py] = [at[0] + a * cos - b * sin, at[1] + a * sin + b * cos];
					if (k) all.lineTo(px, py);
					else all.moveTo(px, py);
				}
			}
			yield;
		}
		dots.forEach((path, i) => {
			ctx.fillStyle = fills[i]!;
			ctx.fill(path);
		});
	}
	/** The bands of an area on the globe: they bend with it, and are the same from every side. */
	const banded = (shape: Part, fills: string[]) => {
		const sparse = 2 ** Math.round(Math.log2(projection.scale()));
		const wide = BAND / Math.SQRT2 / sparse;
		const edge = EDGE / Math.SQRT2 / sparse;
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
			const [s0, s1] = [i * wide, (i + 1) * wide - edge];
			const [t0, t1] = [seenFor(s0), seenFor(s1)];
			for (let j = -steps; j <= steps; j++) point(path, s0, turn + (j / steps) * t0, j === -steps);
			for (let j = steps; j >= -steps; j--) point(path, s1, turn + (j / steps) * t1, false);
			path.closePath();
		}
		bands.forEach((path, i) => {
			ctx.fillStyle = fills[i]!;
			ctx.fill(path);
		});
	};
	const partsOnScreen = (shape: Shape) =>
		partsOf(shape, level).filter((p) => geoDistance(p.centre, front) - p.reach < radius);
	/** Filled and outlined at once. */
	const outlined = new Set<Shape>();
	const time = new Set(scene.time);
	const dots: [at: [number, number], fill: () => string | CanvasPattern][] = [];
	for (const { shape, colours: fills, approximate, blank } of scene.painted) {
		if (!seen(shape)) continue;
		const path = outlineOf(shape);
		// Dotted over the land, not over the colour of a larger area around it.
		if (blank || approximate) {
			ctx.fillStyle = colours.land;
			ctx.fill(path);
		}
		if (!fills.length) continue;
		const from = (globe && projection(shape.centre)) || [x, y];
		const fill = () =>
			approximate || fills.length > 1
				? patterned(
						ctx,
						fills,
						approximate,
						colours.halo,
						ratio,
						from as [number, number],
						projection.scale(),
						globe ? turnAt(projection, shape.centre) : 0
					)
				: fills[0]!;
		if (globe && approximate) {
			ctx.globalAlpha = BETWEEN / fills.length;
			for (const colour of fills) {
				ctx.fillStyle = colour;
				ctx.fill(path);
			}
			ctx.globalAlpha = 1;
			for (const part of partsOnScreen(shape)) {
				ctx.save();
				ctx.clip(part.of ? pathOf(part.of, () => part.of) : path);
				yield* spotted(part, fills);
				ctx.restore();
			}
		} else if (globe && fills.length > 1) {
			ctx.fillStyle = colours.halo;
			ctx.fill(path);
			for (const part of partsOnScreen(shape)) {
				ctx.save();
				ctx.clip(part.of ? pathOf(part.of, () => part.of) : path);
				banded(part, fills);
				ctx.restore();
			}
		} else {
			ctx.fillStyle = fill();
			ctx.fill(path);
		}
		if (time.has(shape)) {
			line(path, colours.time, 0.9);
			outlined.add(shape);
		}
		if (isDot(shape, projection) && facing(projection, shape.centre, globe)) {
			const at = projection(shape.centre);
			if (at) dots.push([at, fill]);
		}
		yield;
	}
	if (scene.time.length)
		line(together(scene.time.filter((s) => !outlined.has(s))), colours.time, 0.9);
	const { coast, chosen } = scene;
	const lakes = together(scene.lakes);
	/** The coast on the screen, or what of it is by one shape: in tiles, as one long line took far longer to draw. */
	const shoreBy = (shape?: Shape): Path2D[] => {
		if (!coast) return [];
		const whole = coast.coast(level, 'territories', 'unassigned');
		const all: Path2D[] = [];
		for (const tile of tilesOf(whole))
			if (
				(!shape || shape.meets(tile.box)) &&
				(globe ? near(tile, tile.box, front, radius) : onScreen(tile, tile.box))
			)
				all.push(pathOf(tile, () => tile.lines));
		return all;
	};
	yield;
	const shore = shoreBy();
	yield;
	if (chosen) {
		const path = outlineOf(chosen);
		line(path, colours.chosen, 2.2);
		if (shore.length) {
			ctx.save();
			ctx.clip(path);
			// Its pieces join without a gap.
			ctx.lineCap = 'round';
			for (const path of shoreBy(chosen)) line(path, colours.chosen, 4.4);
			line(lakes, colours.chosen, 4.4);
			ctx.restore();
		}
	}

	yield;
	// The lakes are taken out of the land, with any border across them, and the sea shows through.
	ctx.globalCompositeOperation = 'destination-out';
	ctx.fillStyle = colours.text;
	ctx.fill(lakes);
	ctx.globalCompositeOperation = 'destination-over';
	if (globe) {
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
	ctx.fillStyle = colours.ice;
	ctx.globalAlpha = scene.iceKnown ? 1 : 0.5;
	ctx.fill(together(scene.ice));
	ctx.globalAlpha = 1;
	ctx.fillStyle = colours.sea;
	ctx.fill(pathOf(SPHERE, () => SPHERE));
	ctx.globalCompositeOperation = 'source-over';
	yield;
	// The world's own edge: the ice was hard to tell from the page around it.
	line(
		pathOf(SPHERE, () => SPHERE),
		colours.grid,
		1
	);
	const edge = scene.time.length ? colours.time : colours.grid;
	for (const path of shore) line(path, edge, 0.7);
	yield;
	line(lakes, edge, 0.7);

	yield;
	if (scene.today.length) line(dashed(scene.today, 5, 3), colours.today, 1);
	const ring = (at: [number, number], radius: number, colour: string, thickness: number) => {
		ctx.beginPath();
		ctx.arc(at[0], at[1], radius, 0, 2 * Math.PI);
		line(undefined, colour, thickness);
	};
	const middle = (s: Shape) => (facing(projection, s.centre, globe) ? projection(s.centre) : null);
	if (scene.disputed.length) {
		// On a light band, or it would be lost where it follows a coast or another border.
		line(together(scene.disputed), colours.halo, 4);
		line(dashed(scene.disputed, 4, 3), colours.disputed, 2);
	}
	for (const [at, fill] of dots) {
		ctx.beginPath();
		ctx.arc(at[0], at[1], DOT, 0, 2 * Math.PI);
		ctx.fillStyle = fill();
		ctx.fill();
		line(undefined, colours.halo, 1);
	}

	for (const s of scene.disputed) {
		const at = seen(s) && isRing(s, projection) && middle(s);
		if (!at) continue;
		ring(at, RING, colours.halo, 3.4);
		ring(at, RING, colours.disputed, 1.7);
	}
	// Too small for its outline to show that it is chosen.
	const small = chosen && isDot(chosen, projection) && middle(chosen);
	if (small) ring(small, RING + 3.5, colours.chosen, 2.2);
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
