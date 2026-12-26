/** Turning the globe by dragging it. */
import { geoRotation } from 'd3-geo';

/** Longitude, latitude and roll, in degrees, as D3 has a projection's rotation. */
export type Turn = [lambda: number, phi: number, gamma: number];

const RADIANS = Math.PI / 180;
/** North is kept up as far as this from the equator, and left to lie anywhere beyond the second. */
const [LEVEL, FREE] = [55, 72];
/** The drag, in pixels, over which a tilt is taken back where north is kept up. */
const STRAIGHTEN = 20;

/**
 * The globe after its middle was dragged by so many pixels, `scale` being its radius. The ground
 * follows the finger as far at a pole as at the equator, and over the pole: turning it by degrees
 * of longitude hardly moved it there, and stopped at the pole. That tilts it, which is taken back
 * away from the poles.
 */
export function turned(from: Turn, dx: number, dy: number, scale: number): Turn {
	const [a, b] = [dx / scale, -dy / scale];
	const angle = Math.hypot(a, b);
	if (!angle) return from;
	const [sin, cos] = [Math.sin(angle), Math.cos(angle)];
	const now = geoRotation(from);
	/** Where on the globe something seen from the front is: towards the viewer, right, up. */
	const place = (x: number, y: number, z: number) =>
		now.invert!([Math.atan2(y, x) / RADIANS, Math.asin(Math.max(-1, Math.min(1, z))) / RADIANS]);
	const middle = place(cos, (-a / angle) * sin, (-b / angle) * sin);
	const up = place(
		(b / angle) * sin,
		((-a * b) / angle ** 2) * (1 - cos),
		cos + (a / angle) ** 2 * (1 - cos)
	);
	// How far that is from north, with the new middle in front.
	const [lon, lat] = geoRotation([-middle[0], -middle[1]])(up);
	let gamma =
		Math.atan2(Math.cos(lat * RADIANS) * Math.sin(lon * RADIANS), Math.sin(lat * RADIANS)) /
		RADIANS;
	const level = Math.min(1, Math.max(0, (FREE - Math.abs(middle[1])) / (FREE - LEVEL)));
	gamma *= Math.exp((-level * Math.hypot(dx, dy)) / STRAIGHTEN);
	return [-middle[0], -middle[1], gamma];
}
