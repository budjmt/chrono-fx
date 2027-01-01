/**
 * The chosen area's edge, outside it: a bright line in a dark case. Its place is worked out in every
 * frame from the area's own land as the screen shows it, not from its borders and the coast. Those are
 * of another level of detail than the drawing under them for a while of every zoom: the edge kept off
 * the colour, or broke up along a coast, and came back with the next drawing.
 */
import type { MapProjection } from '#lib/stores/prefs.svelte.js';
import type { Position } from 'geojson';
import { MERCATOR_EDGE, projectionAhead } from './projections.js';
import { vector } from './sphere.js';

/** The widest edge that can be drawn, in the screen's own pixels: that of a screen with three to a CSS pixel. */
const FAR = 18;
/** Numbers to an island's corner: its middle, how far it reaches and how large it is, and which corner. */
const EACH = 7;
/**
 * Islands this many pixels across have as wide an edge as the rest; a quarter of it, none, as they come and go
 * there. At 8, those north of Luzon were hardly seen to be chosen until far zoomed in (the user, 2027-01-01).
 */
const GROWN = 3;
/** Up to so many, they are marked in their middle too: of one a pixel wide, no more than half a pixel is land. */
const MARKED = 4;

/** A number as the graphics chip reads it. */
const f = (n: number) => n.toFixed(4);

const WHOLE = `attribute vec2 corner; varying vec2 v;
void main() { v = corner; gl_Position = vec4(corner * 2. - 1., 0., 1.); }`;
/** Its steps smoothed: an outline is filled without half pixels. An islet of one pixel would be lost (MARKED). */
const SMOOTH = `precision highp float;
uniform sampler2D from; uniform vec2 pixel; varying vec2 v;
void main() {
	vec2 h = pixel / 2.;
	gl_FragColor = (texture2D(from, v + h) + texture2D(from, v - h)
		+ texture2D(from, v + vec2(h.x, -h.y)) + texture2D(from, v + vec2(-h.x, h.y))) / 4.;
}`;
/** The nearest of it in this row: how far across, what to add for a part of a pixel, and how much edge it has. */
const ROW = `precision highp float;
uniform sampler2D from; uniform vec2 pixel; uniform float wide; varying vec2 v;
float best = ${FAR}.;
vec3 found = vec3(1.);
void look(float by) {
	vec2 c = texture2D(from, v + vec2(by * pixel.x, 0.)).rg;
	if (c.r < .5) return;
	float much = clamp(c.g / c.r, 0., 1.), far = abs(by) + (1. - much) * wide;
	if (far - c.r < best) { best = far - c.r; found = vec3(abs(by) / ${FAR}., 1. - c.r, much); }
}
void main() {
	look(0.);
	for (int i = 1; i < ${FAR}; i++) {
		if (float(i) >= min(best, wide + 1.)) break;
		look(float(i));
		look(-float(i));
	}
	gl_FragColor = vec4(found, 1.);
}`;
/**
 * And in any row; then what that makes it. Each is how far out it goes. `inner`: only the dark line next to
 * the area, in place of its own border.
 */
const DRAWN = `precision highp float;
uniform sampler2D from, own; uniform vec2 pixel; uniform float wide, bright, gap; uniform vec4 casing, chosen;
uniform bool inner; varying vec2 v;
float best = ${FAR}., d = ${FAR}., much = 1.;
void look(float by) {
	vec3 c = texture2D(from, v + vec2(0., by * pixel.y)).rgb;
	if (c.r > .97) return;
	// From the middle of the area's last pixel to its edge.
	float to = length(vec2(c.r * ${FAR}., by)) + c.g - .5, far = to + (1. - c.b) * wide;
	if (far < best) { best = far; d = to; much = c.b; }
}
void main() {
	float inside = texture2D(own, v).r;
	if (inside > (inner ? .98 : .8)) discard;
	look(0.);
	for (int i = 1; i < ${FAR}; i++) {
		if (float(i) >= min(best, wide) + 1.) break;
		look(float(i));
		look(-float(i));
	}
	// Narrower round a small island.
	float cover = clamp((inner ? gap : wide) * much - d + .5, 0., 1.);
	// Its place is marked, for the area's own border to be left out there.
	if (inner && (cover < .3 || much < .25)) discard;
	cover *= clamp(((inner ? .9 : .8) - inside) / .3, 0., 1.) * min(1., much * 4.);
	if (!inner && cover <= 0.) discard;
	float light = clamp(d - gap * much + .5, 0., 1.) * clamp(bright * much - d + .5, 0., 1.);
	gl_FragColor = (inner ? casing : mix(casing, chosen, light)) * cover;
}`;
/** Where small islands are, with how much of the edge they have; or, `marks`, a spot of land in their middle. */
const ISLANDS = `attribute vec3 middle; attribute vec2 large, corner;
uniform bool globe, marks; uniform mat3 turn; uniform vec2 size, origin; uniform float scale, ratio, grown;
varying float much;
void main() {
	vec3 at = globe ? turn * middle : middle;
	float across = large.y * scale;
	much = clamp((across / grown - .25) / .75, 0., 1.);
	gl_Position = vec4(2., 2., 0., 1.);
	if (at.z < 0. || (marks ? across < ${f(GROWN / 4)} || across > ${f(MARKED)} : much >= 1.)) return;
	vec2 p = origin + (globe ? vec2(at.x, -at.y) : at.xy) * scale
		+ corner * (marks ? 1.25 / ratio : large.x * scale + 1.5 / ratio);
	gl_Position = vec4(p * vec2(2., -2.) / size + vec2(-1., 1.), 0., 1.);
}`;
const MUCH = `precision highp float; varying float much;
void main() { gl_FragColor = vec4(1., much, 0., 1.); }`;

/** The islands among these rings, on a map at a scale of 1: each has six corners. Not those too large to matter. */
export function islandsIn(kind: MapProjection, rings: Position[][]): Float32Array {
	const project = kind === 'globe' ? undefined : projectionAhead(kind, 1);
	const top = kind === 'mercator' ? MERCATOR_EDGE : 90;
	const out: number[] = [];
	for (const ring of rings) {
		let [west, south, east, north] = [Infinity, Infinity, -Infinity, -Infinity];
		let twice = 0;
		const [lon, lat] = ring[0] as [number, number];
		// On the globe, on the plane that touches it there.
		const narrow = Math.cos((lat * Math.PI) / 180);
		const flat = ([a, b]: Position): [number, number] =>
			project
				? project([a!, Math.min(top, Math.max(-top, b!))])!
				: [((a! - lon) * narrow * Math.PI) / 180, ((b! - lat) * Math.PI) / 180];
		let last = flat(ring.at(-1)!);
		for (const place of ring) {
			const [x, y] = flat(place);
			twice += last[0] * y - x * last[1];
			west = Math.min(west, x);
			east = Math.max(east, x);
			south = Math.min(south, y);
			north = Math.max(north, y);
			last = [x, y];
		}
		const reach = Math.max(east - west, north - south) / 2;
		// A continent has all of the edge at any scale.
		if (reach > 0.2) continue;
		// A long and narrow one by its length: all that lies around it has less of the edge too.
		const large = Math.max(reach, Math.sqrt(Math.abs(twice) / 2));
		const [x, y] = [(west + east) / 2, (south + north) / 2];
		const middle = project
			? [x, y, 0]
			: vector([lon + (x * 180) / Math.PI / Math.max(1e-6, narrow), lat + (y * 180) / Math.PI]);
		for (const corner of [
			[-1, -1],
			[1, -1],
			[-1, 1],
			[-1, 1],
			[1, -1],
			[1, 1]
		])
			out.push(...middle, reach, large, ...corner);
	}
	return new Float32Array(out);
}

export interface Islands {
	buffer: WebGLBuffer;
	count: number;
}
/** Where the map is on the screen, in CSS pixels. */
interface Placed {
	size: [number, number];
	at: { scale: number; x: number; y: number; round?: { turn: number[] } };
	ratio: number;
}

/** Undefined where the browser can't run its programs. */
export function createRim(gl: WebGLRenderingContext) {
	const programOf = (vertex: string, fragment: string) => {
		const program = gl.createProgram();
		for (const [type, source] of [
			[gl.VERTEX_SHADER, vertex],
			[gl.FRAGMENT_SHADER, fragment]
		] as const) {
			const shader = gl.createShader(type)!;
			gl.shaderSource(shader, source);
			gl.compileShader(shader);
			gl.attachShader(program, shader);
		}
		gl.linkProgram(program);
		if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return undefined;
		const places = new Map<string, WebGLUniformLocation | null>();
		return {
			program,
			attribute: (name: string) => gl.getAttribLocation(program, name),
			uniform(name: string) {
				if (!places.has(name)) places.set(name, gl.getUniformLocation(program, name));
				return places.get(name)!;
			}
		};
	};
	const smooth = programOf(WHOLE, SMOOTH);
	const row = programOf(WHOLE, ROW);
	const drawn = programOf(WHOLE, DRAWN);
	const islands = programOf(ISLANDS, MUCH);
	if (!smooth || !row || !drawn || !islands) return undefined;
	const screen = gl.createBuffer();
	gl.bindBuffer(gl.ARRAY_BUFFER, screen);
	gl.bufferData(gl.ARRAY_BUFFER, new Int8Array([0, 0, 1, 0, 0, 1, 1, 1]), gl.STATIC_DRAW);

	/** Two pictures as large as the screen, made when an area is first chosen. */
	let pages:
		| {
				size: string;
				pictures: WebGLTexture[];
				frames: WebGLFramebuffer[];
				stencil: WebGLRenderbuffer;
		  }
		| undefined;
	const pagesFor = (width: number, height: number) => {
		const size = `${width} ${height}`;
		if (pages?.size === size) return pages;
		if (pages) {
			pages.pictures.forEach((p) => gl.deleteTexture(p));
			pages.frames.forEach((f) => gl.deleteFramebuffer(f));
			gl.deleteRenderbuffer(pages.stencil);
		}
		const stencil = gl.createRenderbuffer();
		gl.bindRenderbuffer(gl.RENDERBUFFER, stencil);
		gl.renderbufferStorage(gl.RENDERBUFFER, gl.STENCIL_INDEX8, width, height);
		const pictures = [0, 1].map(() => {
			const picture = gl.createTexture();
			gl.bindTexture(gl.TEXTURE_2D, picture);
			for (const name of [gl.TEXTURE_MIN_FILTER, gl.TEXTURE_MAG_FILTER])
				gl.texParameteri(gl.TEXTURE_2D, name, gl.LINEAR);
			for (const name of [gl.TEXTURE_WRAP_S, gl.TEXTURE_WRAP_T])
				gl.texParameteri(gl.TEXTURE_2D, name, gl.CLAMP_TO_EDGE);
			gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, width, height, 0, gl.RGBA, gl.UNSIGNED_BYTE, null);
			return picture;
		});
		const frames = pictures.map((picture, i) => {
			const frame = gl.createFramebuffer();
			gl.bindFramebuffer(gl.FRAMEBUFFER, frame);
			gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, picture, 0);
			if (!i)
				gl.framebufferRenderbuffer(gl.FRAMEBUFFER, gl.STENCIL_ATTACHMENT, gl.RENDERBUFFER, stencil);
			return frame;
		});
		return (pages = { size, pictures, frames, stencil });
	};
	const over = (p: NonNullable<ReturnType<typeof programOf>>) => {
		gl.uniform2f(p.uniform('pixel'), 1 / gl.drawingBufferWidth, 1 / gl.drawingBufferHeight);
		const corner = p.attribute('corner');
		gl.bindBuffer(gl.ARRAY_BUFFER, screen);
		gl.enableVertexAttribArray(corner);
		gl.vertexAttribPointer(corner, 2, gl.BYTE, false, 0, 0);
		gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
		gl.disableVertexAttribArray(corner);
	};

	return {
		/** Clears the picture that the area's own land is drawn in, red, and green for all of the edge. */
		begin() {
			const { frames } = pagesFor(gl.drawingBufferWidth, gl.drawingBufferHeight);
			gl.activeTexture(gl.TEXTURE3);
			// It can't be read while it is drawn.
			gl.bindTexture(gl.TEXTURE_2D, null);
			gl.bindFramebuffer(gl.FRAMEBUFFER, frames[0]!);
			gl.disable(gl.BLEND);
			gl.clear(gl.COLOR_BUFFER_BIT | gl.STENCIL_BUFFER_BIT);
		},
		/** On that: small ones have less of the edge, and it grows with them. The first are the
		 * area's own, and then those of the land it has. `largest`: its largest part. */
		islands(all: Islands[], { size, at, ratio }: Placed, largest: number) {
			gl.useProgram(islands.program);
			gl.uniform1i(islands.uniform('globe'), at.round ? 1 : 0);
			if (at.round) gl.uniformMatrix3fv(islands.uniform('turn'), false, at.round.turn);
			gl.uniform2f(islands.uniform('size'), ...size);
			gl.uniform2f(islands.uniform('origin'), at.x, at.y);
			gl.uniform1f(islands.uniform('scale'), at.scale);
			gl.uniform1f(islands.uniform('ratio'), ratio);
			// An area of nothing but small islands is still seen to be chosen.
			gl.uniform1f(islands.uniform('grown'), Math.max(0.01, Math.min(GROWN, largest * at.scale)));
			const parts = [
				[islands.attribute('middle'), 3, 0],
				[islands.attribute('large'), 2, 12],
				[islands.attribute('corner'), 2, 20]
			] as const;
			for (const [a] of parts) gl.enableVertexAttribArray(a);
			for (const marks of [false, true]) {
				gl.uniform1i(islands.uniform('marks'), marks ? 1 : 0);
				gl.colorMask(marks, true, false, false);
				for (const [i, { buffer, count }] of all.entries()) {
					// A sliver may have no pixel of its own; but another area's has no mark.
					if (marks && !i) gl.disable(gl.STENCIL_TEST);
					else gl.enable(gl.STENCIL_TEST);
					gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
					for (const [a, n, from] of parts)
						gl.vertexAttribPointer(a, n, gl.FLOAT, false, EACH * 4, from);
					gl.drawArrays(gl.TRIANGLES, 0, count);
				}
			}
			for (const [a] of parts) gl.disableVertexAttribArray(a);
			gl.colorMask(true, true, true, true);
		},
		/**
		 * Draws the edge on the screen, and marks it in the stencil's third bit. The fourth marks the dark line
		 * next to the area, which stands for its own border: that is pale in the dark theme, and looked like a
		 * ragged gap between the colour and the edge.
		 */
		draw(
			band: { casing: number; chosen: number; gap: number },
			ratio: number,
			colours: { casing: number[]; chosen: number[] }
		) {
			const { pictures, frames } = pages!;
			const half = (v: number) => (v / 2) * ratio;
			const wide = Math.min(FAR - 2, half(band.casing));
			gl.disable(gl.STENCIL_TEST);
			// Each in place of the last frame's.
			gl.disable(gl.BLEND);
			gl.activeTexture(gl.TEXTURE3);

			gl.useProgram(smooth.program);
			gl.uniform1i(smooth.uniform('from'), 3);
			gl.bindFramebuffer(gl.FRAMEBUFFER, frames[1]!);
			gl.bindTexture(gl.TEXTURE_2D, pictures[0]!);
			over(smooth);

			gl.useProgram(row.program);
			gl.uniform1i(row.uniform('from'), 3);
			gl.uniform1f(row.uniform('wide'), wide);
			gl.bindTexture(gl.TEXTURE_2D, pictures[1]!);
			gl.bindFramebuffer(gl.FRAMEBUFFER, frames[0]!);
			over(row);

			gl.bindFramebuffer(gl.FRAMEBUFFER, null);
			gl.useProgram(drawn.program);
			gl.uniform1i(drawn.uniform('from'), 3);
			gl.bindTexture(gl.TEXTURE_2D, pictures[0]!);
			gl.uniform1i(drawn.uniform('own'), 4);
			gl.activeTexture(gl.TEXTURE4);
			gl.bindTexture(gl.TEXTURE_2D, pictures[1]!);
			gl.uniform1f(drawn.uniform('wide'), wide);
			gl.uniform1f(drawn.uniform('bright'), Math.min(wide, half(band.chosen)));
			gl.uniform1f(drawn.uniform('gap'), half(band.gap));
			gl.uniform4fv(drawn.uniform('casing'), colours.casing);
			gl.uniform4fv(drawn.uniform('chosen'), colours.chosen);
			gl.uniform1i(drawn.uniform('inner'), 0);
			gl.enable(gl.STENCIL_TEST);
			gl.stencilMask(4);
			gl.stencilFunc(gl.ALWAYS, 4, 4);
			gl.stencilOp(gl.KEEP, gl.KEEP, gl.REPLACE);
			gl.enable(gl.BLEND);
			// Only on the map: an area goes on behind the globe, and beyond the date line.
			gl.blendFunc(gl.DST_ALPHA, gl.ONE_MINUS_SRC_ALPHA);
			over(drawn);
			gl.uniform1i(drawn.uniform('inner'), 1);
			gl.stencilMask(8);
			gl.stencilFunc(gl.ALWAYS, 8, 8);
			over(drawn);
			gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
			gl.stencilMask(255);
			gl.stencilOp(gl.KEEP, gl.KEEP, gl.KEEP);
			gl.disable(gl.STENCIL_TEST);
		}
	};
}
