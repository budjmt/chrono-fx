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
export function spots(...of: Parameters<typeof spotsBy>): Spot[] {
	return [...spotsBy(...of)].flat();
}

/** The same, a few hundred at a time: a wide area has thousands on the screen. */
export function* spotsBy(
	middle: LonLat,
	reach: number,
	front: LonLat,
	radius: number,
	apart: number
): Generator<Spot[]> {
	const flat = geoAzimuthalEqualArea().scale(1).translate([0, 0]).rotate([-middle[0], -middle[1]]);
	const half = 2 * Math.sin(Math.min(reach, Math.PI) / 2);
	const box = [-half, -half, half, half];
	// Far from the middle the grid is stretched around it: without this bound, a close view of a wide
	// area went through all of its dots, millions of them.
	const far = geoDistance(middle, front);
	if (far - radius > reach) return;
	const most = Math.min(far + radius, 2.94);
	const wide = (1.05 * radius) / Math.cos(most / 2);
	if (far < 2.94) {
		const [x, y] = flat(front)!;
		box[0] = Math.max(box[0]!, x - wide);
		box[1] = Math.max(box[1]!, y - wide);
		box[2] = Math.min(box[2]!, x + wide);
		box[3] = Math.min(box[3]!, y + wide);
	}
	const [x0, y0, x1, y1] = box.map((v) => v / apart) as [number, number, number, number];
	// Seen from the middle, the view is this far away and in this direction, more or less.
	const least = 2 * Math.sin(Math.max(0, far - radius) / 2);
	const furthest = Math.min(half, 1.99, 2 * Math.sin(Math.min(Math.PI, far + radius) / 2));
	const [fx, fy] = flat(front)!;
	const towards = Math.hypot(fx, fy) || 1;
	const aside = radius < far && far + radius < Math.PI ? Math.sin(radius) / Math.sin(far) : 1;
	const straight = aside < 1 ? Math.sqrt(1 - aside * aside) - 1e-9 : -1;
	let found: Spot[] = [];
	let tried = 0;
	for (const shift of [0, 0.5])
		for (let i = Math.floor(x0); i <= x1; i++)
			for (let j = Math.floor(y0); j <= y1; j++) {
				if (++tried % 20000 === 0) yield [];
				const at: LonLat = [(i + shift) * apart, (j + shift) * apart];
				const out = Math.hypot(...at);
				if (out > furthest || out < least) continue;
				if (at[0] * fx + at[1] * fy < straight * out * towards) continue;
				const place = flat.invert!(at)!;
				if (geoDistance(place, front) >= radius) continue;
				found.push({ at: place, turn: turnOf(i, j, shift * 2) });
				if (found.length < 400) continue;
				yield found;
				found = [];
			}
	yield found;
}
