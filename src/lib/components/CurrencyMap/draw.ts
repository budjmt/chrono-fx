/** Draws the map onto a canvas. Everything is in CSS pixels. */
import { geoDistance, geoGraticule10, geoPath, type GeoProjection } from 'd3-geo';
import { levelFor, type Box, type Levels, type Shape } from './borders.js';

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

const FONT = { used: '600 13px', state: '12px', today: 'italic 11px', town: '11px' };

export function draw(
	ctx: CanvasRenderingContext2D,
	projection: GeoProjection,
	size: { width: number; height: number; ratio: number },
	scene: Scene,
	colours: Colours,
	options: { globe: boolean; font: string; moving: boolean }
): void {
	const { width, height, ratio } = size;
	const path = geoPath(projection, ctx);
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
	const trace = (shapes: Iterable<Shape>) => {
		ctx.beginPath();
		for (const s of shapes) {
			const outline = seen(s) && s.outlineAt(level);
			if (outline) path(outline);
		}
	};
	const line = (colour: string, thickness: number, dash: number[] = []) => {
		ctx.setLineDash(dash);
		ctx.strokeStyle = colour;
		ctx.lineWidth = thickness;
		ctx.stroke();
		ctx.setLineDash([]);
	};

	ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
	ctx.clearRect(0, 0, width, height);
	ctx.lineJoin = 'round';
	ctx.beginPath();
	path({ type: 'Sphere' });
	ctx.fillStyle = colours.sea;
	ctx.fill();
	ctx.beginPath();
	path(geoGraticule10());
	line(colours.grid, 0.5);
	trace(scene.land);
	ctx.fillStyle = colours.land;
	ctx.fill();
	if (scene.coast) {
		ctx.beginPath();
		path(scene.coast.coast(level, 'territories', 'unassigned'));
		line(colours.grid, 0.7);
	}

	/** Filled and outlined at once. */
	const outlined = new Set<Shape>();
	const time = new Set(scene.time);
	for (const { shape, colours: fills, approximate, blank } of scene.painted) {
		if (!seen(shape)) continue;
		trace([shape]);
		if (blank) {
			ctx.fillStyle = colours.land;
			ctx.fill();
		}
		if (!fills.length) continue;
		ctx.fillStyle =
			approximate || fills.length > 1 ? stripes(ctx, fills, approximate, ratio) : fills[0]!;
		ctx.fill();
		if (time.has(shape)) {
			line(colours.time, 0.9);
			outlined.add(shape);
		}
		if (widthOnScreen(shape, projection) < DOT && facing(projection, shape.centre, options.globe)) {
			const at = projection(shape.centre);
			if (!at) continue;
			ctx.beginPath();
			ctx.arc(at[0], at[1], DOT, 0, 2 * Math.PI);
			ctx.fill();
			line(colours.halo, 1);
		}
	}

	if (scene.time.length) {
		trace(scene.time.filter((s) => !outlined.has(s)));
		line(colours.time, 0.9);
	}
	if (scene.today.length) {
		trace(scene.today);
		line(colours.today, 1, [5, 3]);
	}
	if (scene.disputed.length) {
		trace(scene.disputed);
		line(colours.disputed, 1.2, [1.5, 3]);
	}
	if (scene.chosen) {
		trace([scene.chosen]);
		line(colours.chosen, 2.2);
	}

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
			line(colours.halo, 1);
		}
		ctx.strokeStyle = colours.halo;
		ctx.lineWidth = 3;
		ctx.strokeText(text, x, y);
		ctx.fillStyle = kind === 'today' ? colours.today : colours.text;
		ctx.fillText(text, x, y);
	}
}
