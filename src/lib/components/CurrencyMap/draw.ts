/** Draws the map onto a canvas. Everything is in CSS pixels. */
import {
	geoDistance,
	geoGraticule10,
	geoPath,
	type GeoPermissibleObjects,
	type GeoProjection
} from 'd3-geo';
import type { MapProjection } from '#lib/stores/prefs.svelte.js';
import { levelFor, type Box, type Levels, type Shape } from './borders.js';
import { projectionAhead } from './projections.js';

export interface Painted {
	shape: Shape;
	/** One colour for each currency used there; none where the chosen currency isn't used, but others are. */
	colours: string[];
	/** Used somewhere within these borders of today: hatched. */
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
	land: string;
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

/** Where a shape is drawn as a dot, being too small to see: its place and radius. */
export const DOT = 3.5;

const patterns = new Map<string, CanvasPattern | null>();
/** Diagonal stripes: with gaps for a place known only roughly, without for several currencies. */
function stripes(ctx: CanvasRenderingContext2D, colours: string[], gaps: boolean, ratio: number) {
	const key = [ratio, gaps, ...colours].join();
	if (!patterns.has(key)) {
		const bands = gaps ? colours.flatMap((c) => [c, undefined]) : colours;
		const width = gaps ? 3 : 6;
		const size = bands.length * width;
		const tile = document.createElement('canvas');
		tile.width = tile.height = Math.round(size * ratio);
		const t = tile.getContext('2d')!;
		t.scale(tile.width / size, tile.width / size);
		bands.forEach((colour, i) => {
			if (!colour) return;
			t.fillStyle = colour;
			// The band and its repeats, so that the tiles join.
			for (const shift of [-size, 0, size]) {
				const x = i * width + shift;
				t.beginPath();
				t.moveTo(x, 0);
				t.lineTo(x + width, 0);
				t.lineTo(x + width + size, size);
				t.lineTo(x + size, size);
				t.fill();
			}
		});
		const pattern = ctx.createPattern(tile, 'repeat');
		pattern?.setTransform(new DOMMatrix().scale(1 / ratio));
		patterns.set(key, pattern);
	}
	return patterns.get(key) ?? colours[0]!;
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
const NO_DASH: number[] = [];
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
		if (object) geoPath(projectionAhead(kind, TRACED_AT[level]!), onPath(path))(object);
	}
	return path;
}
/** Only what d3 calls, which is there on a Path2D too. */
const onPath = (path: Path2D) => path as unknown as CanvasRenderingContext2D;

/** What is on the screen, traced once: a shape is drawn as land, in its colour and as a border. */
let traced: { key: string; paths: Map<object, Path2D> } = { key: '', paths: new Map() };

export function draw(
	ctx: CanvasRenderingContext2D,
	projection: GeoProjection,
	size: { width: number; height: number; ratio: number },
	scene: Scene,
	colours: Colours,
	/** `key`: the same while the projection and the size are. */
	options: {
		globe: boolean;
		font: string;
		moving: boolean;
		key: string;
		/** On a flat map not zoomed in far: which, to use what was traced ahead. */
		flat?: MapProjection;
	}
): void {
	const { width, height, ratio } = size;
	// A step coarser while it moves, to keep up; drawn again when it stops.
	const level = Math.max(
		0,
		levelFor((projection.scale() * Math.PI) / 180) - (options.moving ? 1 : 0)
	);
	const view = viewOf(projection, width, height);
	const [lambda, phi] = projection.rotate();
	const seen = (s: Shape) =>
		view
			? s.meets(view)
			: !options.globe || geoDistance(s.centre, [-lambda, -phi]) - s.reach < Math.PI / 2;
	const key = `${level} ${options.key}`;
	if (traced.key !== key) traced = { key, paths: new Map() };
	const { paths } = traced;
	const [x, y] = projection.translate();
	const place = new DOMMatrix().translate(x, y).scale(projection.scale() / TRACED_AT[level]!);
	const pathOf = (of: object, what: () => GeoPermissibleObjects | undefined): Path2D => {
		let path = paths.get(of);
		if (!path) {
			paths.set(of, (path = new Path2D()));
			if (options.flat && of !== SPHERE && of !== GRATICULE)
				path.addPath(tracedAhead(options.flat, level, of, what), place);
			else {
				const object = what();
				if (object) geoPath(projection, onPath(path))(object);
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
	const line = (path: Path2D | undefined, colour: string, thickness: number, dash = NO_DASH) => {
		ctx.setLineDash(dash);
		ctx.strokeStyle = colour;
		ctx.lineWidth = thickness;
		if (path) ctx.stroke(path);
		else ctx.stroke();
		ctx.setLineDash(NO_DASH);
	};

	ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
	ctx.clearRect(0, 0, width, height);
	ctx.lineJoin = 'round';
	ctx.fillStyle = colours.sea;
	ctx.fill(pathOf(SPHERE, () => SPHERE));
	line(
		pathOf(GRATICULE, () => GRATICULE),
		colours.grid,
		0.5
	);
	ctx.fillStyle = colours.land;
	ctx.fill(together(scene.land));
	const { coast } = scene;
	if (coast)
		line(
			pathOf(coast, () => coast.coast(level, 'territories', 'unassigned')),
			colours.grid,
			0.7
		);

	/** Filled and outlined at once. */
	const outlined = new Set<Shape>();
	const time = new Set(scene.time);
	for (const { shape, colours: fills, approximate, blank } of scene.painted) {
		if (!seen(shape)) continue;
		const path = outlineOf(shape);
		if (blank) {
			ctx.fillStyle = colours.land;
			ctx.fill(path);
		}
		if (!fills.length) continue;
		ctx.fillStyle =
			approximate || fills.length > 1 ? stripes(ctx, fills, approximate, ratio) : fills[0]!;
		ctx.fill(path);
		if (time.has(shape)) {
			line(path, colours.time, 0.9);
			outlined.add(shape);
		}
		if (widthOnScreen(shape, projection) < DOT && facing(projection, shape.centre, options.globe)) {
			const at = projection(shape.centre);
			if (!at) continue;
			ctx.beginPath();
			ctx.arc(at[0], at[1], DOT, 0, 2 * Math.PI);
			ctx.fill();
			line(undefined, colours.halo, 1);
		}
	}

	if (scene.time.length)
		line(together(scene.time.filter((s) => !outlined.has(s))), colours.time, 0.9);
	if (scene.today.length) line(together(scene.today), colours.today, 1, [5, 3]);
	if (scene.disputed.length) line(together(scene.disputed), colours.disputed, 1.2, [1.5, 3]);
	if (scene.chosen) line(together([scene.chosen]), colours.chosen, 2.2);

	// Names, the most telling first; one that would cover another is left out.
	const taken: [number, number, number, number][] = [];
	ctx.textAlign = 'center';
	for (const { text, at, area, kind } of scene.labels) {
		if (!facing(projection, at, options.globe)) continue;
		const point = projection(at);
		if (!point) continue;
		const [x, y] = [point[0], point[1] - (kind === 'town' ? 7 : 0)];
		if (x < 0 || y < 0 || x > width || y > height) continue;
		ctx.font = `${FONT[kind]} ${options.font}`;
		const half = ctx.measureText(text).width / 2;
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
			line(undefined, colours.halo, 1);
		}
		ctx.strokeStyle = colours.halo;
		ctx.lineWidth = 3;
		ctx.strokeText(text, x, y);
		ctx.fillStyle = kind === 'today' ? colours.today : colours.text;
		ctx.fillText(text, x, y);
	}
}
