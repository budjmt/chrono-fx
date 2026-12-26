/** Dots that lie on the globe itself, and so turn with the land under them. */
import { geoAzimuthalEqualArea, geoDistance } from 'd3-geo';

type LonLat = [number, number];
export interface Spot {
	at: LonLat;
	/** Its number on the grid, the same whatever is in view: dots of several colours take turns by it. */
	turn: number;
}

/** Which turn a dot has: along a row and from one row to the next, the next one's. */
export const turnOf = (column: number, row: number, between: number) => 2 * column + row + between;

/**
 * Where the dots of an area are: on a square grid laid flat around its middle, `apart` radians
 * wide, with a dot at each corner and one between. Of those within `reach` of that middle, only
 * the ones within `radius` of `front`, the place in the middle of the view.
 */
export function spots(
	middle: LonLat,
	reach: number,
	front: LonLat,
	radius: number,
	apart: number
): Spot[] {
	const flat = geoAzimuthalEqualArea().scale(1).translate([0, 0]).rotate([-middle[0], -middle[1]]);
	const half = 2 * Math.sin(Math.min(reach, Math.PI) / 2);
	const box = [-half, -half, half, half];
	// Far from the middle the grid is stretched, by less than half as much again within three quarters
	// of the way round.
	if (geoDistance(middle, front) + radius < 1.5) {
		const [x, y] = flat(front)!;
		box[0] = Math.max(box[0]!, x - 1.5 * radius);
		box[1] = Math.max(box[1]!, y - 1.5 * radius);
		box[2] = Math.min(box[2]!, x + 1.5 * radius);
		box[3] = Math.min(box[3]!, y + 1.5 * radius);
	}
	const [x0, y0, x1, y1] = box.map((v) => v / apart) as [number, number, number, number];
	const found: Spot[] = [];
	for (const shift of [0, 0.5])
		for (let i = Math.floor(x0); i <= x1; i++)
			for (let j = Math.floor(y0); j <= y1; j++) {
				const at: LonLat = [(i + shift) * apart, (j + shift) * apart];
				if (Math.hypot(...at) > Math.min(half, 1.99)) continue;
				const place = flat.invert!(at)!;
				if (geoDistance(place, front) < radius)
					found.push({ at: place, turn: turnOf(i, j, shift * 2) });
			}
	return found;
}
