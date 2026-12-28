import {
	geoEqualEarth,
	geoEquirectangular,
	geoMercator,
	geoNaturalEarth1,
	geoOrthographic,
	type GeoProjection,
	type GeoStream
} from 'd3-geo';
import { geoCylindricalEqualArea, geoMollweide, geoRobinson, geoWinkel3 } from 'd3-geo-projection';
import type { MapProjection } from '#lib/stores/prefs.svelte.js';

export const PROJECTIONS: {
	id: MapProjection;
	label: string;
	hint: string;
	make: () => GeoProjection;
}[] = [
	{
		id: 'equal-earth',
		label: 'Equal Earth',
		hint: 'Every country at its true relative size',
		make: geoEqualEarth
	},
	{ id: 'globe', label: 'Globe', hint: 'Drag to turn it', make: geoOrthographic },
	{
		id: 'natural-earth',
		label: 'Natural Earth',
		hint: 'A compromise with rounded corners, for maps of the whole world',
		make: geoNaturalEarth1
	},
	{
		id: 'robinson',
		label: 'Robinson',
		hint: 'A compromise between size and shape, common in atlases',
		make: geoRobinson
	},
	{
		id: 'winkel-tripel',
		label: 'Winkel Tripel',
		hint: 'A compromise that keeps distortion of size, shape and distance low',
		make: geoWinkel3
	},
	{
		id: 'mollweide',
		label: 'Mollweide',
		hint: 'True relative sizes in an oval; shapes lean near its edge',
		make: geoMollweide
	},
	{
		id: 'gall-peters',
		label: 'Gall–Peters',
		hint: 'True relative sizes in a rectangle; shapes are stretched',
		make: () => geoCylindricalEqualArea().parallel(45)
	},
	{
		id: 'plate-carree',
		label: 'Plate carrée',
		hint: 'Degrees as an even grid; land is wider the nearer the poles',
		make: geoEquirectangular
	},
	{
		id: 'mercator',
		label: 'Mercator',
		hint: 'True shapes up close; far too large near the poles',
		make: geoMercator
	}
];

/**
 * A flat map without the cut d3 makes along the date line: the border files are cut there already,
 * and looking for it took a third of the time a drawing takes. Not for a map that is turned.
 */
export function uncut(projection: GeoProjection): GeoProjection {
	return projection.preclip((stream) =>
		Object.assign(Object.create(stream) as GeoStream, {
			/** The edge of the world, as d3's own cut has it. */
			sphere() {
				const [x, y] = [Math.PI, Math.PI / 2];
				stream.polygonStart();
				stream.lineStart();
				for (const [a, b] of [
					[-x, y],
					[0, y],
					[x, y],
					[x, 0],
					[x, -y],
					[0, -y],
					[-x, -y],
					[-x, 0]
				] as const)
					stream.point(a, b);
				stream.lineEnd();
				stream.polygonEnd();
			}
		})
	);
}

/** Longest part of a border drawn in one go, in degrees. */
export const STRETCH = 1;
/**
 * The date line, a hair short of it: a longitude that rounding put past 180° comes out on the other side of the
 * world, and Russia had a band across the whole Arctic.
 */
export const DATE_LINE = 180 - 1e-9;
/** Mercator's poles are infinitely far away: nothing is drawn beyond this. */
export const MERCATOR_EDGE = 85.05;
/**
 * Borders are straight on the plate they were drawn on, but D3 joins two points by the shortest way
 * over the globe. The fewer points a level of detail keeps, the farther that way bends from the
 * border: the 49th parallel bulged into Canada, and moved as the map was zoomed. So long parts are
 * given points of their own.
 */
export function straight(projection: GeoProjection, kind: MapProjection) {
	const edge = kind === 'mercator' ? MERCATOR_EDGE : 90;
	return {
		stream(sink: GeoStream): GeoStream {
			const out = projection.stream(sink);
			let ring = false;
			let first: [number, number] | undefined;
			let last: [number, number] | undefined;
			const to = (x: number, y: number) => {
				if (last) {
					const [a, b] = last;
					const steps = Math.ceil(Math.max(Math.abs(x - a), Math.abs(y - b)) / STRETCH);
					for (let i = 1; i < steps; i++)
						out.point(a + ((x - a) * i) / steps, b + ((y - b) * i) / steps);
				}
				last = [x, y];
			};
			return {
				point(lon, y) {
					const x = Math.min(DATE_LINE, Math.max(-DATE_LINE, lon));
					const at = Math.min(edge, Math.max(-edge, y));
					to(x, at);
					first ??= [x, at];
					out.point(x, at);
				},
				lineStart() {
					first = last = undefined;
					out.lineStart();
				},
				lineEnd() {
					// D3 leaves out a ring's last point, which is its first.
					if (ring && first) to(...first);
					out.lineEnd();
				},
				polygonStart() {
					ring = true;
					out.polygonStart();
				},
				polygonEnd() {
					ring = false;
					out.polygonEnd();
				},
				sphere: () => out.sphere?.()
			};
		}
	};
}

/** A flat map around the middle, of a given scale, with nothing cut off. */
export const projectionAhead = (kind: MapProjection, scale: number): GeoProjection =>
	uncut(PROJECTIONS.find((p) => p.id === kind)!.make())
		.scale(scale)
		.translate([0, 0])
		.precision(0.5)
		.postclip((stream) => stream);
