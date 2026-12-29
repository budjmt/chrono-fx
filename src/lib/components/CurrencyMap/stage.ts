/**
 * Lays the map's drawings on the screen with the graphics chip, and draws the dots and bands of its
 * areas itself, in every frame, at the scale of that frame. A drawing is only stretched until the next
 * one of a zoom is there, and dots and bands in it changed their size with each.
 *
 * A drawing comes with a mask: what of it is to have a pattern, and which. A row of the palette says
 * what that is. Where anything lies over an area, or at its edge, the mask fits none, and the drawing
 * shows as it is.
 */
import type { Painted } from './draw.js';
import { createLines, type Place } from './lines.js';
import { EDGE, leastOf, NEAR, splits, SPOT, towards } from './spots.js';
import type { Look } from './tiles.js';

/** A drawing on its way, or its mask. */
export type Sheet = HTMLCanvasElement;
export interface Laid {
	drawn: WebGLTexture;
	mask: WebGLTexture;
	corners: WebGLBuffer;
	count: number;
	/** The mask's pixels, across and down. */
	grain: [number, number];
}

/** Rows of the palette: patterns in one year. */
const ROWS = 1024;
/** Its columns: how many colours and whether dots; six colours; the size of the area and its middle; its bands. */
const COLUMNS = 16;
/** Added to how often bands are split, which can be less than never. */
const SPLITS = 64;
/** An area less than this many pixels across for each colour has narrower bands. */
const ROOM = 28.6;
/** How wide its bands are, of the usual. */
const smallness = (extent: number, colours: number) =>
	Math.min(1, Math.max(0.4, extent / (colours * ROOM)));
/** A zoom goes on if there was a step so long before, in milliseconds, and this one is so large, as a power of two. */
const [AGO, STEP] = [250, 0.012];
/** How often bands of the usual width were split, by their colours: the same in another year, or in a map opened again. */
const usual = new Map<number, number>();
/** On a screen of more pixels than this, a tablet's, the mask has half as many to a side, to save memory. */
const LARGE = 2.5e6;

const f = (v: number) => v.toFixed(4);
const VERTEX = `attribute vec3 at; attribute vec2 on;
uniform bool globe; uniform mat3 turn; uniform highp vec2 size; uniform vec2 origin; uniform highp float scale;
varying vec2 v; varying highp vec3 place;
void main() {
	v = on;
	place = at;
	vec2 p = globe ? (turn * at).xy * scale * 2. / size : (origin + at.xy * scale) * vec2(2., -2.) / size + vec2(-1., 1.);
	gl_Position = vec4(p, 0., 1.);
}`;
const FRAGMENT = `precision highp float;
uniform sampler2D drawn, mask, palette;
uniform bool globe, land, firm; uniform vec2 grain; uniform float strength, scale, ratio; uniform vec3 light, eye;
varying vec2 v; varying vec3 place;
const float HALF = .70710678, PI = 3.14159265;

vec4 cell(float row, float column) {
	return texture2D(palette, vec2((column + .5) / ${f(COLUMNS)}, (row + .5) / ${f(ROWS)}));
}
float number(vec4 c) { return (floor(c.r * 255. + .5) * 256. + floor(c.g * 255. + .5)) / 65535.; }

/**
 * As bandsAt (spots.ts), \`s\` along the way across them. While each is split, those of the other colours
 * grow in its middle: \`cell\` 10 says how often they were, and how far on that is.
 */
vec3 bands(float row, float n, float s, float small, float soft) {
	vec4 split = floor(cell(row, 10.) * 255. + .5);
	float across = pow(n + 1., ${f(SPLITS)} - split.r), on = split.g / 255.;
	float i = floor(s / across), wide = across * scale, edge = ${f(EDGE)} * small;
	float at = (s / across - i) * wide, grown = wide / (n + 1.) * on, side = (wide - (n - 1.) * grown) / 2.;
	float turn = at < side ? 0. : at >= wide - side ? n : 1. + floor((at - side) / grown);
	// As much of the light edge as there is in this pixel: each colour ends in one.
	float low = at - .5 / soft, high = at + .5 / soft;
	float lit = max(0., min(0., high) - max(-edge, low)) + max(0., min(wide, high) - max(wide - edge, low));
	float thin = min(edge, grown / 2.);
	for (int j = 0; j < 6; j++) {
		if (float(j) >= n || on <= 0.) break;
		float end = side + float(j) * grown;
		lit += max(0., min(end, high) - max(end - thin, low));
	}
	return mix(light, cell(row, 1. + mod(i + turn, n)).rgb, 1. - clamp(lit * soft, 0., 1.));
}

/** As gridAt and turnOf there. */
vec3 dots(float row, float n, vec2 q, float small, float soft, vec3 ground) {
	float near = ${f(NEAR)} * small;
	float level = floor(2. * log2(scale / near));
	float apart = exp2(-level / 2.), unit = apart * HALF;
	float angle = -mod(level + 1., 8.) * PI / 4.;
	vec2 way = vec2(cos(angle), sin(angle));
	vec2 on = vec2(dot(q, way), dot(q, vec2(-way.y, way.x))) / unit;
	vec2 ij = floor(on + .5);
	float grown = sqrt(max(0., pow(scale * apart / near, 2.) - 1.));
	float size = ${f(SPOT)} * small * (mod(ij.x + ij.y, 2.) > .5 ? grown : 1.);
	float cover = clamp((size - length(on - ij) * unit * scale) * soft + .5, 0., 1.) * min(1., size * 4.);
	if (cover <= 0.) return ground;
	float turn = 0.;
	if (n > 1.5 && (ij.x != 0. || ij.y != 0.)) {
		for (int k = 0; k < 40; k++) {
			if (mod(ij.x + ij.y, 2.) > .5) break;
			ij = vec2(ij.x + ij.y, ij.y - ij.x) / 2.;
		}
		float a = (ij.x + ij.y - 1.) / 2., b = (ij.x - ij.y - 1.) / 2.;
		turn = mod(a + (n < 3.5 ? b : 2. * b), n);
	}
	return mix(ground, cell(row, 1. + turn).rgb, cover);
}

vec3 patterned(float row, vec3 ground) {
	vec4 head = cell(row, 0.);
	float n = floor(head.r * 255. + .5);
	float extent = number(cell(row, 7.)) * 4. * scale;
	vec2 q = place.xy;
	float s = (q.x - q.y) * HALF;
	float soft = ratio;
	if (globe) {
		float lon = (number(cell(row, 8.)) - .5) * 2. * PI, lat = (number(cell(row, 9.)) - .5) * PI;
		vec3 p = normalize(place);
		float a = dot(p, vec3(-sin(lon), cos(lon), 0.));
		float b = dot(p, vec3(-sin(lat) * cos(lon), -sin(lat) * sin(lon), cos(lat)));
		float c = dot(p, vec3(cos(lat) * cos(lon), cos(lat) * sin(lon), sin(lat)));
		q = vec2(a, -b) * sqrt(2. / max(.01, 1. + c));
		s = asin(clamp((a + b) * HALF, -1., 1.));
		soft *= max(.2, dot(p, eye));
	}
	// Finer in an area too small for two of its bands, or a few dots: it had one colour, or none.
	return head.g > .5
		? dots(row, n, q, clamp(extent / 60., .5, 1.), soft, ground)
		: bands(row, n, s, clamp(extent / (n * ${f(ROOM)}), .4, 1.), soft);
}

/** Which pattern a pixel of the mask has: 0 where it has none, or a mixture of two. */
float rowIn(vec4 m) {
	float high = mod(m.g, 4.), row = m.r + 256. * high;
	bool whole = m.a > 254.5 && m.b == mod(m.r * (m.r * 3. + 5.) + high * 83. + 37., 256.) && (m.g - high) / 4. == mod(m.r * (m.r * 5. + 11.) + high * 5. + 7., 64.);
	return whole ? row : 0.;
}
vec4 maskAt(vec2 at) { return floor(texture2D(mask, at) * 255. + .5); }
/** That on both sides of a pixel, so far off; 0 if they differ. */
float across(vec2 by) {
	float row = rowIn(maskAt(v + by / grain));
	return row > .5 && row == rowIn(maskAt(v - by / grain)) ? row : 0.;
}

void main() {
	// A picture of the globe is laid on a circle around the screen: past its own edge there is none of it, and
	// its last pixels were drawn out into stripes, seen once the globe was zoomed out.
	if (v.x < 0. || v.y < 0. || v.x > 1. || v.y > 1.) discard;
	if (land) {
		// How much of this place is land: between the mask's pixels, which may be larger than the screen's.
		vec2 q = v * grain - .5, f = fract(q), o = (floor(q) + .5) / grain, d = 1. / grain;
		float a = mix(
			mix(texture2D(mask, o).a, texture2D(mask, o + vec2(d.x, 0.)).a, f.x),
			mix(texture2D(mask, o + vec2(0., d.y)).a, texture2D(mask, o + d).a, f.x), f.y);
		// Only where it is, for the lines that aren't to leave it.
		if (firm && a < .5) discard;
		gl_FragColor = vec4(a, a, 0., 1.);
		return;
	}
	vec4 m = maskAt(v);
	vec4 c = texture2D(drawn, v);
	float row = rowIn(m);
	if (row < .5 && m.a > 254.5 && m.r + m.g + m.b > .5) {
		// The seam of two areas with one pattern, where the pixels are mixtures: it goes on over it.
		for (float far = 1.; far < 2.5; far++) {
			if (row < .5) row = across(vec2(far, 0.));
			if (row < .5) row = across(vec2(0., far));
			if (row < .5) row = across(vec2(far, far));
			if (row < .5) row = across(vec2(far, -far));
		}
	}
	if (row > .5) c = vec4(patterned(row, c.rgb), 1.);
	gl_FragColor = c * strength;
}`;

export interface Palette {
	/** What to paint an area with in the mask. */
	colour(painted: Painted, extent: number, middle?: [number, number]): string;
	clear(): void;
	/** Splits the bands that have become too wide at this scale; true if that is still going on. */
	step(scale: number): boolean;
	/** On the graphics chip, as it is now. */
	ready(): void;
}

/** Undefined where the browser has no WebGL. */
export function createStage() {
	const canvas = document.createElement('canvas');
	const gl = canvas.getContext('webgl', { antialias: false, alpha: true, stencil: true });
	if (!gl) return undefined;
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
	/** What was laid in this frame, for where its land is. */
	let laid: [Laid, number][] = [];
	const lines = createLines(gl, () => {
		gl.useProgram(program);
		gl.enableVertexAttribArray(at);
		gl.enableVertexAttribArray(on);
		gl.uniform1i(uniform.land!, 1);
		// Each over those before it, sea too: under a sharper drawing there is a coarser coast.
		gl.uniform1i(uniform.firm!, 0);
		if (rounded) gl.enable(gl.CULL_FACE);
		for (const [t, count] of laid) {
			bind(t);
			gl.drawArrays(gl.TRIANGLES, 0, count);
		}
		gl.disable(gl.CULL_FACE);
		gl.uniform1i(uniform.land!, 0);
		gl.disableVertexAttribArray(at);
		gl.disableVertexAttribArray(on);
	});
	let rounded = false;
	if (!lines) return undefined;
	gl.useProgram(program);
	const [at, on] = [gl.getAttribLocation(program, 'at'), gl.getAttribLocation(program, 'on')];
	const uniform = Object.fromEntries(
		'globe land firm grain turn size origin scale strength ratio light eye drawn mask palette'
			.split(' ')
			.map((name) => [name, gl.getUniformLocation(program, name)])
	);
	const bind = (t: Laid) => {
		gl.activeTexture(gl.TEXTURE0);
		gl.bindTexture(gl.TEXTURE_2D, t.drawn);
		gl.activeTexture(gl.TEXTURE1);
		gl.bindTexture(gl.TEXTURE_2D, t.mask);
		gl.uniform2f(uniform.grain!, ...t.grain);
		gl.bindBuffer(gl.ARRAY_BUFFER, t.corners);
		gl.vertexAttribPointer(at, 3, gl.FLOAT, false, 20, 0);
		gl.vertexAttribPointer(on, 2, gl.FLOAT, false, 20, 12);
	};
	gl.uniform1i(uniform.drawn!, 0);
	gl.uniform1i(uniform.mask!, 1);
	gl.uniform1i(uniform.palette!, 2);
	// What faces away is behind the globe.
	gl.cullFace(gl.BACK);
	gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
	gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true);
	// The mask's numbers as they were drawn.
	gl.pixelStorei(gl.UNPACK_COLORSPACE_CONVERSION_WEBGL, gl.NONE);

	const texture = (from: HTMLCanvasElement, filter: number) => {
		const made = gl.createTexture();
		gl.bindTexture(gl.TEXTURE_2D, made);
		for (const [name, value] of [
			[gl.TEXTURE_MIN_FILTER, filter],
			[gl.TEXTURE_MAG_FILTER, filter],
			[gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE],
			[gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE]
		] as const)
			gl.texParameteri(gl.TEXTURE_2D, name, value);
		gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, from);
		return made;
	};
	/** Canvases to draw on, used again and again: a new one each time takes the browser a while. */
	const spare: HTMLCanvasElement[] = [];
	const take = (width: number, height: number): Sheet => {
		const i = spare.findIndex((c) => c.width === width && c.height === height);
		if (i >= 0) return spare.splice(i, 1)[0]!;
		const made = document.createElement('canvas');
		made.width = width;
		made.height = height;
		return made;
	};
	const give = (sheet: Sheet) => {
		spare.push(sheet);
		// Safari holds on to a canvas's memory for a while otherwise.
		if (spare.length > 6) {
			const old = spare.shift()!;
			old.width = old.height = 0;
		}
	};

	return {
		canvas,
		lost: () => gl.isContextLost(),
		end: () => gl.getExtension('WEBGL_lose_context')?.loseContext(),
		/** A drawing of a size in CSS pixels, and its mask. */
		sheets(width: number, height: number, ratio: number) {
			const coarse = width * height * ratio ** 2 > LARGE ? ratio / 2 : ratio;
			return {
				drawn: take(Math.round(width * ratio), Math.round(height * ratio)),
				mask: take(Math.round(width * coarse), Math.round(height * coarse)),
				coarse
			};
		},
		/** `corners`: of triangles, each a place on the map and one on the drawing. */
		upload({ drawn, mask }: { drawn: Sheet; mask: Sheet }, corners: Float32Array): Laid {
			gl.activeTexture(gl.TEXTURE0);
			const made = {
				drawn: texture(drawn, gl.LINEAR),
				mask: texture(mask, gl.NEAREST),
				corners: gl.createBuffer(),
				count: corners.length / 5,
				grain: [mask.width, mask.height] as [number, number]
			};
			give(drawn);
			give(mask);
			gl.bindBuffer(gl.ARRAY_BUFFER, made.corners);
			gl.bufferData(gl.ARRAY_BUFFER, corners, gl.STATIC_DRAW);
			return made;
		},
		drop(t: Laid) {
			gl.deleteTexture(t.drawn);
			gl.deleteTexture(t.mask);
			gl.deleteBuffer(t.corners);
		},
		/**
		 * Clears the screen for a frame. `turn`: the globe's, by columns, and what of it is nearest. True if its
		 * bands are being split, and will be other in the next.
		 */
		begin(
			look: Look,
			palette: Palette,
			view: { scale: number; x: number; y: number },
			round?: { turn: number[]; near: readonly number[] }
		): boolean {
			const more = palette.step(view.scale);
			const [width, height] = [
				Math.round(look.width * look.ratio),
				Math.round(look.height * look.ratio)
			];
			if (canvas.width !== width || canvas.height !== height) {
				canvas.width = width;
				canvas.height = height;
				gl.viewport(0, 0, width, height);
			}
			laid = [];
			rounded = !!round;
			gl.useProgram(program);
			gl.enableVertexAttribArray(at);
			gl.enableVertexAttribArray(on);
			gl.activeTexture(gl.TEXTURE2);
			palette.ready();
			gl.uniform1i(uniform.land!, 0);
			gl.uniform1i(uniform.globe!, round ? 1 : 0);
			if (round) {
				gl.enable(gl.CULL_FACE);
				gl.uniformMatrix3fv(uniform.turn!, false, round.turn);
				gl.uniform3fv(uniform.eye!, round.near as number[]);
			} else gl.disable(gl.CULL_FACE);
			gl.uniform2f(uniform.size!, look.width, look.height);
			gl.uniform2f(uniform.origin!, view.x, view.y);
			gl.uniform1f(uniform.scale!, view.scale);
			gl.uniform1f(uniform.ratio!, look.ratio);
			gl.uniform3fv(uniform.light!, rgb(look.colours.halo));
			gl.clear(gl.COLOR_BUFFER_BIT | gl.STENCIL_BUFFER_BIT);
			return more;
		},
		lay(t: Laid, count: number, strength = 1) {
			if (strength < 1) gl.enable(gl.BLEND);
			else gl.disable(gl.BLEND);
			gl.uniform1f(uniform.strength!, strength);
			bind(t);
			if (strength < 1) {
				gl.drawArrays(gl.TRIANGLES, 0, count);
				return;
			}
			laid.push([t, count]);
			// Where its land is, in place of that of any drawing under it.
			gl.enable(gl.STENCIL_TEST);
			gl.stencilOp(gl.KEEP, gl.KEEP, gl.REPLACE);
			gl.stencilFunc(gl.ALWAYS, 0, 1);
			gl.drawArrays(gl.TRIANGLES, 0, count);
			gl.uniform1i(uniform.land!, 1);
			gl.uniform1i(uniform.firm!, 1);
			gl.colorMask(false, false, false, false);
			gl.stencilFunc(gl.ALWAYS, 1, 1);
			gl.drawArrays(gl.TRIANGLES, 0, count);
			gl.disable(gl.STENCIL_TEST);
			gl.colorMask(true, true, true, true);
			gl.uniform1i(uniform.land!, 0);
		},
		/** The lines over what was laid; true if some will be finer in the next frame. */
		lines(look: Look, place: Place): boolean {
			gl.disableVertexAttribArray(at);
			gl.disableVertexAttribArray(on);
			return lines.draw(look, place, rgba);
		},
		/** One for each kind of map: its rows are used anew when its tiles are let go. */
		palette(): Palette {
			const page = document.createElement('canvas');
			page.width = COLUMNS;
			page.height = ROWS;
			const ctx = page.getContext('2d', { willReadFrequently: true })!;
			const kept = texture(page, gl.NEAREST);
			let rows = new Map<Painted, Map<string, string>>();
			let next = 1;
			let changed = false;
			/** Those with bands: how often they were split, and are to be. */
			let banded: { row: number; colours: number; extent: number; now?: number; to?: number }[] =
				[];
			let last = { at: 0, scale: 0, zoomed: 0 };
			const calm = matchMedia('(prefers-reduced-motion: reduce)');
			const put = (column: number, colour: string, row = next) => {
				ctx.fillStyle = colour;
				ctx.fillRect(column, row, 1, 1);
			};
			const number = (column: number, v: number) => {
				const whole = Math.round(Math.min(1, Math.max(0, v)) * 65535);
				put(column, `rgb(${whole >> 8} ${whole & 255} 0)`);
			};
			return {
				colour(painted, extent, middle = [0, 0]) {
					const key = middle.join();
					let known = rows.get(painted);
					if (!known) rows.set(painted, (known = new Map()));
					let colour = known.get(key);
					if (!colour) {
						if (next >= ROWS) return '#000';
						put(0, `rgb(${painted.colours.length} ${painted.approximate ? 255 : 0} 0)`);
						painted.colours.slice(0, 6).forEach((c, i) => put(1 + i, c));
						number(7, extent / 4);
						number(8, middle[0] / 360 + 0.5);
						number(9, middle[1] / 180 + 0.5);
						// The row, and two numbers made of it: those of a mixture of two rows don't fit it, for which they are squares: a sum's mixture is the sum of a mixture.
						const [low, high] = [next & 255, next >> 8];
						const [g, b] = [
							high + 4 * ((low * (low * 5 + 11) + high * 5 + 7) % 64),
							(low * (low * 3 + 5) + high * 83 + 37) % 256
						];
						if (painted.colours.length > 1 && !painted.approximate)
							banded.push({ row: next, colours: painted.colours.length, extent });
						known.set(key, (colour = `rgb(${low} ${g} ${b})`));
						next++;
						changed = true;
					}
					return colour;
				},
				clear() {
					if (next === 1) return;
					rows = new Map();
					banded = [];
					next = 1;
				},
				step(scale) {
					const at = performance.now();
					const ms = Math.min(34, at - last.at);
					// To somewhere else at once: nothing goes on on the way.
					const step = Math.abs(Math.log2(scale / last.scale));
					const jumps = calm.matches || step > 0.6;
					const zooming = step >= STEP && at - last.zoomed < AGO;
					last = { at, scale, zoomed: step > 0 ? at : last.zoomed };
					let more = false;
					for (const b of banded) {
						const small = smallness(b.extent * scale, b.colours);
						const was = b.now;
						const room = scale / (leastOf(b.colours) * small);
						// All of the usual width together; a small area's by the scale alone, as nothing keeps them.
						if (small === 1) {
							b.to = splits(room, b.colours, usual.get(b.colours), zooming);
							usual.set(b.colours, b.to);
						} else b.to = splits(room, b.colours);
						b.now = was === undefined || jumps ? b.to : towards(was, b.to, ms, step);
						more ||= b.now !== b.to;
						if (b.now === was) continue;
						const whole = Math.floor(b.now);
						put(10, `rgb(${whole + SPLITS} ${Math.round((b.now - whole) * 255)} 0)`, b.row);
						changed = true;
					}
					return more;
				},
				ready() {
					gl.bindTexture(gl.TEXTURE_2D, kept);
					if (changed) gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, page);
					changed = false;
				}
			};
		}
	};
}
export type Stage = NonNullable<ReturnType<typeof createStage>>;

const rgb = (colour: string) => rgba(colour).slice(0, 3);
const known = new Map<string, number[]>();
let one: CanvasRenderingContext2D | undefined;
/** A CSS colour's red, green, blue and strength, out of 1; the first three times the last. */
function rgba(colour: string): number[] {
	let found = known.get(colour);
	if (!found) {
		if (!one) {
			const canvas = document.createElement('canvas');
			canvas.width = canvas.height = 1;
			one = canvas.getContext('2d', { willReadFrequently: true })!;
		}
		one.clearRect(0, 0, 1, 1);
		one.fillStyle = colour;
		one.fillRect(0, 0, 1, 1);
		const [r, g, b, a] = [...one.getImageData(0, 0, 1, 1).data].map((v) => v / 255) as [
			number,
			number,
			number,
			number
		];
		found = [r * a, g * a, b * a, a];
		known.set(colour, found);
	}
	return found;
}
