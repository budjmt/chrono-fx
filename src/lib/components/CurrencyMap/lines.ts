/**
 * Every line on the map (coasts, borders, the grid, the chosen area's edge), drawn by the graphics chip
 * in every frame, at its own width on the screen. In the drawings (`draw.ts`) they were stretched with
 * them during a zoom: blurred, and wider or narrower in each.
 */
import { geoGraticule10, type GeoProjection } from 'd3-geo';
import type { Position } from 'geojson';
import type { MapProjection } from '#lib/stores/prefs.svelte.js';
import { levelFor, type Box, type Shape } from './borders.js';
import { bandOf, isDot, near, onScreen } from './draw.js';
import { tilesOf } from './pieces.js';
import { DATE_LINE, MERCATOR_EDGE, projectionAhead } from './projections.js';
import { vector, type Vector } from './sphere.js';
import { dashesAt } from './spots.js';
import type { Look } from './tiles.js';

/** Numbers to a part of a line: both of its ends, each a place on the map and how far along it is. */
const EACH = 8;
/** Longest part drawn in one go, in degrees: they are straight on the plate, not on every map. */
const STRETCH = 1;
/** How many parts are drawn at once: their corners are counted in 16 bits. */
const AT_ONCE = 16384;
/** Buffers are let go above this many bytes, those not seen of late first. */
const MOST = 48e6;
/** How long a frame may work out lines for, in milliseconds, while there are coarser ones to show. */
const PACE = 4;

const VERTEX = `attribute vec4 one, two; attribute vec2 corner;
uniform bool globe, fan; uniform mat3 turn; uniform vec2 size, origin, pivot; uniform float scale, wide, ratio;
varying vec4 on; varying vec2 along, ahead;
void main() {
	vec3 a = one.xyz, b = two.xyz;
	vec2 s = vec2(one.w, two.w);
	vec2 p, q;
	gl_Position = vec4(2., 2., 0., 1.);
	if (globe) {
		a = turn * a;
		b = turn * b;
		if (fan) {
			// What is behind the globe is on its edge.
			if (a.z < 0.) a.xy = normalize(a.xy);
			if (b.z < 0.) b.xy = normalize(b.xy);
		} else {
			if (a.z < 0. && b.z < 0.) return;
			float t = a.z / (a.z - b.z);
			if (a.z < 0.) { a = mix(a, b, t); s.x = mix(s.x, s.y, t); }
			else if (b.z < 0.) { b = mix(a, b, t); s.y = mix(s.x, s.y, t); }
		}
		p = origin + vec2(a.x, -a.y) * scale;
		q = origin + vec2(b.x, -b.y) * scale;
	} else {
		p = origin + a.xy * scale;
		q = origin + b.xy * scale;
	}
	vec2 at;
	if (fan) at = corner.y > .5 ? q : corner.x > 0. ? p : pivot;
	else {
		if (s.x < 0.) return;
		float far = distance(p, q), half_ = wide / 2. + 1. / ratio;
		vec2 way = far > 0. ? (q - p) / far : vec2(1., 0.);
		float x = corner.y > .5 ? far + half_ : -half_, y = corner.x * half_;
		at = p + way * x + vec2(-way.y, way.x) * y;
		on = vec4(x, y, far, far > 0. ? (s.y - s.x) / far : 0.);
		along = s;
		ahead = way;
	}
	gl_Position = vec4(at * vec2(2., -2.) / size + vec2(-1., 1.), 0., 1.);
}`;
const FRAGMENT = `precision highp float;
uniform highp float wide, ratio; uniform vec4 colour; uniform vec2 dash; uniform bool firm, beside; uniform float off;
uniform vec2 size; uniform sampler2D own;
varying vec4 on; varying vec2 along, ahead;
/** Whether a place is in the chosen area: so many CSS pixels right of this one, and down. */
float inOwn(vec2 by) { return texture2D(own, (gl_FragCoord.xy / ratio + vec2(by.x, -by.y)) / size).r; }
void main() {
	float x = clamp(on.x, 0., on.z);
	float cover = clamp((wide / 2. - length(vec2(on.x - x, on.y))) * ratio + .5, 0., 1.);
	if (dash.x > 0.) {
		// As dashesAt (spots.ts): a gap grows in the middle of each dash, and a dash in each gap.
		float u = mod(along.x + x * on.w, 2. * dash.x);
		bool gap = u > dash.x;
		if (gap) u -= dash.x;
		float edge = min(u, dash.x - u), inner = dash.y / 2. - abs(u - dash.x / 2.);
		float d = gap ? max(inner, -edge) : min(-inner, edge);
		cover *= clamp(d / max(on.w, 1e-9) * ratio + .5, 0., 1.);
	}
	if (beside) {
		// Only where the nearest place on the line has the area next to it, and never in the area. At a
		// corner it is on neither side of the one line or the other, but between them.
		vec2 side = vec2(-ahead.y, ahead.x), there = ahead * (x - on.x) - side * on.y;
		float next = max(inOwn(there), max(inOwn(there + side * 1.2), inOwn(there - side * 1.2)));
		next = max(next, max(inOwn(there + (ahead + side) * .9), inOwn(there + (ahead - side) * .9)));
		next = max(next, max(inOwn(there - (ahead + side) * .9), inOwn(there - (ahead - side) * .9)));
		// Nor in a pixel next to it, which the border has: a coast's may be half a pixel off.
		float h = .5 / ratio;
		float touch = max(max(inOwn(vec2(h, h)), inOwn(vec2(-h, h))), max(inOwn(vec2(h, -h)), inOwn(vec2(-h, -h))));
		cover *= step(.3, next) * (1. - min(1., 2. * touch));
		// The bright line keeps so far off it: it showed through along a coast.
		if (off > 0. && cover > 0.) {
			float e = off * .7;
			float close = max(max(inOwn(vec2(off, 0.)), inOwn(vec2(-off, 0.))), max(inOwn(vec2(0., off)), inOwn(vec2(0., -off))));
			close = max(close, max(max(inOwn(vec2(e, e)), inOwn(vec2(-e, e))), max(inOwn(vec2(e, -e)), inOwn(vec2(-e, -e)))));
			cover *= 1. - close;
		}
	}
	// To mark where a line is, not to draw it.
	if (firm && cover < .5) discard;
	gl_FragColor = colour * cover;
}`;

interface Lines {
	buffer: WebGLBuffer;
	count: number;
	used: number;
}

/** The parts of these lines, on a map at a scale of 1. Those that aren't to be drawn, only filled, have −1. */
export function partsIn(kind: MapProjection, lines: Position[][]): Float32Array {
	const project = kind === 'globe' ? undefined : projectionAhead(kind, 1);
	const top = kind === 'mercator' ? MERCATOR_EDGE : 90;
	const place = (lon: number, lat: number): Vector => {
		const x = Math.min(DATE_LINE, Math.max(-DATE_LINE, lon));
		const y = Math.min(top, Math.max(-top, lat));
		return project ? [...project([x, y])!, 0] : vector([x, y]);
	};
	const out: number[] = [];
	for (const line of lines) {
		let along = 0;
		let last: Vector | undefined;
		for (let i = 1; i < line.length; i++) {
			const [ax, ay] = line[i - 1] as [number, number];
			const [bx, by] = line[i] as [number, number];
			last ??= place(ax, ay);
			const steps = Math.max(
				1,
				Math.ceil(Math.max(Math.abs(bx - ax), Math.abs(by - ay)) / STRETCH)
			);
			const mid = Math.cos((((ay + by) / 2) * Math.PI) / 180);
			const each = (Math.hypot((bx - ax) * mid, by - ay) * Math.PI) / 180 / steps;
			// Where the files are cut, not a border: the date line and the poles.
			const cut =
				(Math.abs(ax) > 179.99 && Math.abs(bx) > 179.99) ||
				(Math.abs(ay) > 89.9 && Math.abs(by) > 89.9);
			for (let k = 1; k <= steps; k++) {
				const next = place(ax + ((bx - ax) * k) / steps, ay + ((by - ay) * k) / steps);
				out.push(...last, cut ? -1 : along, ...next, cut ? -1 : along + each);
				along += each;
				last = next;
			}
		}
	}
	return new Float32Array(out);
}

const GRID = { coordinates: geoGraticule10().coordinates };
/** The world's edge on a flat map. */
const EDGE = {
	coordinates: [-1, 1].flatMap((s) => [
		Array.from({ length: 181 }, (_, i) => [s * 179.98, i - 90]),
		Array.from({ length: 361 }, (_, i) => [i - 180, s * 89.89])
	])
};

/** Where a frame is drawn. */
export interface Place {
	scale: number;
	x: number;
	y: number;
	/** The globe's: by columns, and which way is nearest. */
	round?: { turn: number[]; near: readonly number[] };
}

/** Undefined where the browser can't run its program. */
export function createLines(gl: WebGLRenderingContext, drawLand: () => void) {
	const program = gl.createProgram();
	for (const [type, source] of [
		[gl.VERTEX_SHADER, VERTEX],
		[gl.FRAGMENT_SHADER, FRAGMENT]
	] as const) {
		const shader = gl.createShader(type)!;
		gl.shaderSource(shader, source);
		gl.compileShader(shader);
		gl.attachShader(program, shader);
	}
	gl.linkProgram(program);
	if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return undefined;
	const [one, two, corner] = ['one', 'two', 'corner'].map((n) => gl.getAttribLocation(program, n));
	const uniform = Object.fromEntries(
		'globe fan turn size origin pivot scale wide ratio colour dash firm beside own off'
			.split(' ')
			.map((name) => [name, gl.getUniformLocation(program, name)])
	);
	const filled = (kind: number, data: Int8Array | Uint16Array) => {
		const buffer = gl.createBuffer();
		gl.bindBuffer(kind, buffer);
		gl.bufferData(kind, data, gl.STATIC_DRAW);
		return buffer;
	};
	const quads = Array.from({ length: AT_ONCE }, (_, i) => 4 * i);
	const corners = filled(
		gl.ARRAY_BUFFER,
		new Int8Array(quads.flatMap(() => [-1, 0, 1, 0, -1, 1, 1, 1]))
	);
	const both = (i: number) => [i, i + 1, i + 2, i + 2, i + 1, i + 3];
	const strokes = filled(gl.ELEMENT_ARRAY_BUFFER, new Uint16Array(quads.flatMap(both)));
	/** One triangle for each part: with the pivot. */
	const fans = filled(
		gl.ELEMENT_ARRAY_BUFFER,
		new Uint16Array(quads.flatMap((i) => [i, i + 1, i + 2]))
	);

	let kept = new Map<object, Map<number, Lines>>();
	let kind: MapProjection | undefined;
	let bytes = 0;
	let frame = 0;
	/** A picture of the chosen area's own land, as large as the screen: made when one is first chosen. */
	let own:
		| { size: string; picture: WebGLTexture; frame: WebGLFramebuffer; stencil: WebGLRenderbuffer }
		| undefined;
	const pictureOf = (width: number, height: number) => {
		const size = `${width} ${height}`;
		gl.activeTexture(gl.TEXTURE3);
		if (own?.size === size) return own;
		if (own) {
			gl.deleteTexture(own.picture);
			gl.deleteFramebuffer(own.frame);
			gl.deleteRenderbuffer(own.stencil);
		}
		const picture = gl.createTexture();
		gl.bindTexture(gl.TEXTURE_2D, picture);
		for (const name of [gl.TEXTURE_MIN_FILTER, gl.TEXTURE_MAG_FILTER])
			gl.texParameteri(gl.TEXTURE_2D, name, gl.LINEAR);
		for (const name of [gl.TEXTURE_WRAP_S, gl.TEXTURE_WRAP_T])
			gl.texParameteri(gl.TEXTURE_2D, name, gl.CLAMP_TO_EDGE);
		gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, width, height, 0, gl.RGBA, gl.UNSIGNED_BYTE, null);
		const frame = gl.createFramebuffer();
		const stencil = gl.createRenderbuffer();
		gl.bindFramebuffer(gl.FRAMEBUFFER, frame);
		gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, picture, 0);
		gl.bindRenderbuffer(gl.RENDERBUFFER, stencil);
		gl.renderbufferStorage(gl.RENDERBUFFER, gl.STENCIL_INDEX8, width, height);
		gl.framebufferRenderbuffer(gl.FRAMEBUFFER, gl.STENCIL_ATTACHMENT, gl.RENDERBUFFER, stencil);
		gl.bindFramebuffer(gl.FRAMEBUFFER, null);
		return (own = { size, picture, frame, stencil });
	};
	/** The level of detail that the coast was last drawn at. */
	let shoreLevel = -1;
	const drop = (l: Lines) => {
		gl.deleteBuffer(l.buffer);
		bytes -= l.count * EACH * 16;
	};
	const clear = () => {
		for (const levels of kept.values()) for (const l of levels.values()) drop(l);
		kept = new Map();
	};

	/** Draws all lines; true if some are coarser than they should be, for want of time. */
	function draw(look: Look, at: Place, colour: (name: string) => number[]): boolean {
		const { scene, colours, width, height, ratio } = look;
		if (kind !== look.kind) clear();
		kind = look.kind;
		frame++;
		const globe = look.kind === 'globe';
		const level = levelFor((at.scale * Math.PI) / 180);
		const until = performance.now() + PACE;
		let coarse = false;
		/** An object's lines at this level, or for now at another. */
		const linesOf = (of: object, coordinates: (level: number) => Position[][], one = false) => {
			let levels = kept.get(of);
			if (!levels) kept.set(of, (levels = new Map()));
			const want = one ? 0 : level;
			let found = levels.get(want);
			if (!found) {
				if (levels.size && performance.now() > until) {
					coarse = true;
					const others = [...levels.keys()].sort((a, b) => Math.abs(a - want) - Math.abs(b - want));
					found = levels.get(others[0]!)!;
				} else {
					const data = partsIn(look.kind, coordinates(want));
					const buffer = gl.createBuffer();
					gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
					// The same for each of a part's four corners: drawn as one thing many times over, they
					// took a browser without a graphics chip most of a second.
					const all = new Float32Array(data.length * 4);
					for (let i = 0; i < data.length; i += EACH)
						for (let k = 0; k < 4; k++) all.set(data.subarray(i, i + EACH), 4 * i + k * EACH);
					gl.bufferData(gl.ARRAY_BUFFER, all, gl.STATIC_DRAW);
					bytes += all.byteLength;
					found = { buffer, count: data.length / EACH, used: 0 };
					levels.set(want, found);
				}
			}
			found.used = frame;
			return found;
		};
		const across = (Math.hypot(width, height) / 2 + 8) / at.scale;
		const radius = across < 1 ? Math.asin(across) : Math.PI / 2;
		const [nx, ny, nz] = at.round?.near ?? [1, 0, 0];
		const front = [Math.atan2(ny!, nx!), Math.asin(nz!)].map((v) => (v * 180) / Math.PI) as [
			number,
			number
		];
		const view = { scale: () => at.scale, translate: () => [at.x, at.y] } as Pick<
			GeoProjection,
			'scale' | 'translate'
		>;
		const inView = (of: object, box: Box) =>
			globe ? near(of, box, front, radius) : onScreen(look.kind, view, look, of, box);
		const outline = (s: Shape) =>
			linesOf(s, (l) => s.outlineAt(l)?.geometry.coordinates.flat() ?? []);
		const outlines = (shapes: Iterable<Shape>) =>
			[...new Set(shapes)].filter((s) => inView(s, s.box)).map(outline);
		/** The coast in view at a level: undefined if there is no time to work it out. */
		const coastAt = (l: number, wait: boolean): Lines[] | undefined => {
			const { coast } = scene;
			if (!coast) return [];
			if (!wait && !coast.hasCoast(l)) return undefined;
			const out: Lines[] = [];
			for (const tile of tilesOf(coast.coast(l, 'territories', 'unassigned'))) {
				if (!inView(tile, tile.box)) continue;
				if (!wait && !kept.has(tile) && performance.now() > until) return undefined;
				out.push(linesOf(tile, () => tile.lines.coordinates, true));
			}
			return out;
		};

		gl.useProgram(program);
		gl.enable(gl.BLEND);
		gl.disable(gl.CULL_FACE);
		gl.uniform1i(uniform.globe!, globe ? 1 : 0);
		if (at.round) gl.uniformMatrix3fv(uniform.turn!, false, at.round.turn);
		gl.uniform2f(uniform.size!, width, height);
		gl.uniform2f(uniform.origin!, at.x, at.y);
		gl.uniform1f(uniform.scale!, at.scale);
		gl.uniform1f(uniform.ratio!, ratio);
		gl.uniform1i(uniform.own!, 3);
		gl.uniform1i(uniform.beside!, 0);
		gl.uniform1i(uniform.firm!, 0);
		gl.uniform1f(uniform.off!, 0);
		const ready = () => {
			gl.enableVertexAttribArray(corner!);
			gl.bindBuffer(gl.ARRAY_BUFFER, corners);
			gl.vertexAttribPointer(corner!, 2, gl.BYTE, false, 0, 0);
			gl.enableVertexAttribArray(one!);
			gl.enableVertexAttribArray(two!);
		};
		ready();
		const each = (all: Lines[], indices = strokes, of = 6) => {
			gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, indices);
			for (const l of all) {
				gl.bindBuffer(gl.ARRAY_BUFFER, l.buffer);
				for (let from = 0; from < l.count; from += AT_ONCE) {
					const start = from * EACH * 16;
					gl.vertexAttribPointer(one!, 4, gl.FLOAT, false, EACH * 4, start);
					gl.vertexAttribPointer(two!, 4, gl.FLOAT, false, EACH * 4, start + 16);
					const count = Math.min(AT_ONCE, l.count - from);
					gl.drawElements(gl.TRIANGLES, count * of, gl.UNSIGNED_SHORT, 0);
				}
			}
		};
		const [side, grown] = dashesAt(at.scale) as [number, number];
		const line = (all: Lines[], name: string, wide: number, dashed = false) => {
			gl.uniform4fv(uniform.colour!, colour(name));
			gl.uniform1f(uniform.wide!, wide);
			gl.uniform2f(uniform.dash!, dashed ? 2 * side + grown : 0, grown);
			each(all);
		};
		const { chosen } = scene;
		const banded = !!chosen && inView(chosen, chosen.box);
		if (banded) {
			const { picture, frame } = pictureOf(gl.drawingBufferWidth, gl.drawingBufferHeight);
			// It can't be read while it is drawn.
			gl.bindTexture(gl.TEXTURE_2D, null);
			gl.bindFramebuffer(gl.FRAMEBUFFER, frame);
			gl.clear(gl.COLOR_BUFFER_BIT | gl.STENCIL_BUFFER_BIT);
			gl.enable(gl.STENCIL_TEST);
			// What lies in it: every part of its outline makes a triangle with one place, and what an odd
			// number of them cover is inside.
			gl.colorMask(false, false, false, false);
			gl.stencilFunc(gl.ALWAYS, 0, 1);
			gl.stencilOp(gl.KEEP, gl.KEEP, gl.INVERT);
			gl.uniform1i(uniform.fan!, 1);
			gl.uniform2f(uniform.pivot!, width / 2, height / 2);
			each([outline(chosen)], fans, 3);
			gl.colorMask(true, true, true, true);
			// Of that, only the land: each source has a coast of its own.
			gl.stencilFunc(gl.EQUAL, 1, 1);
			gl.stencilOp(gl.KEEP, gl.KEEP, gl.KEEP);
			for (const a of [one, two, corner]) gl.disableVertexAttribArray(a!);
			drawLand();
			gl.bindFramebuffer(gl.FRAMEBUFFER, null);
			gl.disable(gl.STENCIL_TEST);
			gl.activeTexture(gl.TEXTURE3);
			gl.bindTexture(gl.TEXTURE_2D, picture);
			gl.useProgram(program);
			ready();
		}
		gl.uniform1i(uniform.fan!, 0);
		let shore = coastAt(level, !scene.coast?.hasCoast(shoreLevel));
		if (shore) shoreLevel = level;
		else {
			coarse = true;
			shore = coastAt(shoreLevel, true)!;
		}
		gl.enable(gl.STENCIL_TEST);
		gl.stencilOp(gl.KEEP, gl.KEEP, gl.KEEP);
		// The grid under the land, and the borders of the year only on it: each source has a coast of its own.
		gl.stencilFunc(gl.EQUAL, 0, 1);
		line([linesOf(GRID, () => GRID.coordinates, true)], colours.grid, 0.5);
		if (banded) {
			// Under every border and coast, and beside its own land, of which it hides nothing.
			const along = [outline(chosen), ...shore];
			const band = bandOf(chosen, at.scale);
			gl.uniform1i(uniform.beside!, 1);
			gl.colorMask(false, false, false, false);
			gl.stencilMask(4);
			gl.stencilFunc(gl.ALWAYS, 4, 4);
			gl.stencilOp(gl.KEEP, gl.KEEP, gl.REPLACE);
			gl.uniform1i(uniform.firm!, 1);
			line(along, colours.casing, band.casing);
			gl.uniform1i(uniform.firm!, 0);
			gl.colorMask(true, true, true, true);
			gl.stencilMask(255);
			gl.stencilOp(gl.KEEP, gl.KEEP, gl.KEEP);
			line(along, colours.casing, band.casing);
			gl.uniform1f(uniform.off!, band.gap / 2);
			line(along, colours.chosen, band.chosen);
			gl.uniform1f(uniform.off!, 0);
			line(along, colours.casing, band.gap);
			gl.uniform1i(uniform.beside!, 0);
		}
		gl.stencilFunc(gl.EQUAL, 1, 1);
		line(outlines(scene.time), colours.time, 0.9);
		gl.disable(gl.STENCIL_TEST);
		const edge = scene.time.length ? colours.time : colours.grid;
		line(shore, edge, 0.7);
		line(outlines(scene.lakes), edge, 0.7);
		if (!globe) line([linesOf(EDGE, () => EDGE.coordinates, true)], colours.grid, 1);
		line(outlines(scene.today), colours.today, 1, true);
		const disputed = outlines(scene.disputed.filter((s) => !isDot(s, view as GeoProjection)));
		// On a light band, or it would be lost where it follows a coast or another border.
		// The chosen area's edge is a band of its own.
		if (banded) gl.enable(gl.STENCIL_TEST);
		gl.stencilFunc(gl.EQUAL, 0, 4);
		line(disputed, colours.halo, 4);
		gl.disable(gl.STENCIL_TEST);
		line(disputed, colours.disputed, 2, true);
		gl.disableVertexAttribArray(one!);
		gl.disableVertexAttribArray(two!);
		gl.disableVertexAttribArray(corner!);
		if (bytes > MOST)
			for (const [of, levels] of kept) {
				for (const [l, lines] of levels)
					if (lines.used < frame - 30) {
						drop(lines);
						levels.delete(l);
					}
				if (!levels.size) kept.delete(of);
			}
		return coarse;
	}
	return { draw, clear };
}
