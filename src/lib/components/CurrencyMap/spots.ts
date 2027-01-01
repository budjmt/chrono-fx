/**
 * The dots and bands that areas are filled with. They lie on the map and move with it, but are about the
 * same size on the screen at every scale. As it is zoomed in and dots move apart, new ones grow between
 * them, until the pattern is as it was; bands are laid anew, as wide as before (`layAt`).
 */
import { geoAzimuthalEqualArea, geoDistance } from 'd3-geo';

type LonLat = [number, number];
type Rect = [x0: number, y0: number, x1: number, y1: number];

/** How near dots of full size come to each other, in pixels, before every other one shrinks. */
export const NEAR = 11;

/** How large the dots of an area are. */
export const SPOT = 3.6;

/**
 * Dots stand at the corners of squares. New ones come in the middle of each, which makes smaller
 * squares, turned by an eighth: a grid's points are whole numbers of steps along two ways, and those
 * whose sum is odd are the new ones.
 */
export interface Grid {
	/** One step along the first way, in units of a map drawn at a scale of 1; the other is across it. */
	step: [number, number];
	/** Between the dots of full size. */
	apart: number;
	/** How the squares of those are turned. */
	angle: number;
	/** How large the new ones are, out of 1: the ink stays the same. */
	grown: number;
}

export function gridAt(scale: number): Grid {
	const level = Math.floor(2 * Math.log2(scale / NEAR));
	const apart = 2 ** (-level / 2);
	const angle = (-level * Math.PI) / 4;
	const unit = apart * Math.SQRT1_2;
	return {
		step: [unit * Math.cos(angle - Math.PI / 4), unit * Math.sin(angle - Math.PI / 4)],
		apart,
		angle,
		grown: Math.sqrt(Math.max(0, ((scale * apart) / NEAR) ** 2 - 1))
	};
}

/** Where a point of the grid is. */
export const placeOn = ({ step: [a, b] }: Grid, i: number, j: number): [number, number] => [
	i * a - j * b,
	i * b + j * a
];

/** The points in a box, and maybe some around it: the first and last along either way. */
export function pointsIn({ step: [a, b] }: Grid, [x0, y0, x1, y1]: Rect): Rect {
	const all = a * a + b * b;
	const corners = [
		[x0, y0],
		[x1, y0],
		[x0, y1],
		[x1, y1]
	].map(([x, y]) => [(x! * a + y! * b) / all, (y! * a - x! * b) / all]);
	const [is, js] = [corners.map((c) => c[0]!), corners.map((c) => c[1]!)];
	return [
		Math.floor(Math.min(...is)),
		Math.floor(Math.min(...js)),
		Math.ceil(Math.max(...is)),
		Math.ceil(Math.max(...js))
	];
}

/**
 * Which of `of` colours a dot has: those that came at the same time take turns, and it keeps the one
 * it came with. A point's numbers are taken back to the grid it was new on.
 */
export function turnOf(i: number, j: number, of: number): number {
	if (!i && !j) return 0;
	while (!((i + j) & 1)) [i, j] = [(i + j) / 2, (j - i) / 2];
	const [a, b] = [(i + j - 1) / 2, (i - j - 1) / 2];
	const turn = (a + (of < 4 ? b : 2 * b)) % of;
	return turn < 0 ? turn + of : turn;
}

/** A band's width in pixels, straight across, wherever the map rests. */
export const BAND = 15;
/** The light edge between two bands, where two colours can be nearly alike. */
export const EDGE = 1.8;

/** Where bands lie: how many there are to a unit of the map, and by how many they are moved along. */
export interface Lie {
	many: number;
	by: number;
}
/** As many others, which lie as those did at `s`: the point the map is zoomed about, where least changes then. */
export const lieAt = (was: Lie, many: number, s: number): Lie => ({
	many,
	by: was.by + s * (was.many - many)
});

/** How far a map at rest may be from the scale its bands were laid for, as a power of two: a notch of a wheel. */
const NEARLY = 0.21;
/** And one that is being zoomed: eight times closer, or 4.6 times farther, where they are 3 pixels. */
const FAR = { closer: 3, farther: 2.2 };
/**
 * The scale to lay bands for, when they were laid for another. They lie on the land and are zoomed with it:
 * standing still on the screen, they seemed to slide, as all else moved (the user, 2026-12-31). So they grow,
 * and are laid anew as wide as before once the zoom is over. In a long one that is done on the way too, but
 * seldom: it was seen again and again (the user, 2027-01-01). The new ones come through the old, in place:
 * nothing moves, and none is split.
 */
export function layAt(laid: number, scale: number, zooming: boolean): number {
	const closer = Math.log2(scale / laid);
	const [far, near] = zooming ? [FAR.farther, FAR.closer] : [NEARLY, NEARLY];
	return closer > near || closer < -far ? scale : laid;
}

/**
 * The bands where the browser has no WebGL: how wide each is, and how much of that has its colour. They
 * are part of a drawing that is stretched until the next, so they grow with it, and are halved when they
 * are twice as wide.
 */
export function bandsAt(scale: number) {
	const wide = 2 ** -Math.floor(Math.log2((scale / BAND) * Math.SQRT2));
	return { wide, filled: wide - EDGE / scale };
}

/** The least length of a dash, and of a gap, in pixels: they are at most as long again. */
const DASH = 4;
/**
 * The lengths of a dash, a gap and so on along a line, at a scale of 1. As with bands, a gap grows in
 * the middle of each dash and a dash in each gap, until there are three times as many.
 */
export function dashesAt(scale: number): number[] {
	const long = 3 ** -Math.floor(Math.log(scale / DASH) / Math.log(3));
	const grown = Math.max(0, (long - DASH / scale) / 2);
	const side = (long - grown) / 2;
	return [side, grown, side, side, grown, side];
}

export interface Spot {
	at: LonLat;
	/** Its numbers on the grid, for its colour (`turnOf`), and whether it is one of the new ones. */
	i: number;
	j: number;
	grows: boolean;
}

/**
 * The dots of an area on the globe, which turn with the land under them: on a grid laid flat around
 * its middle. Of those within `reach` of that middle, only the ones within `radius` of `front`, the
 * place in the middle of the view.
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
	grid: Grid
): Generator<Spot[]> {
	const flat = geoAzimuthalEqualArea().scale(1).translate([0, 0]).rotate([-middle[0], -middle[1]]);
	const half = 2 * Math.sin(Math.min(reach, Math.PI) / 2);
	const box: Rect = [-half, -half, half, half];
	// Far from the middle the grid is stretched around it: without this bound, a close view of a wide
	// area went through all of its dots, millions of them.
	const far = geoDistance(middle, front);
	if (far - radius > reach) return;
	const most = Math.min(far + radius, 2.94);
	const wide = (1.05 * radius) / Math.cos(most / 2);
	if (far < 2.94) {
		const [x, y] = flat(front)!;
		box[0] = Math.max(box[0], x - wide);
		box[1] = Math.max(box[1], y - wide);
		box[2] = Math.min(box[2], x + wide);
		box[3] = Math.min(box[3], y + wide);
	}
	const [i0, j0, i1, j1] = pointsIn(grid, box);
	// Seen from the middle, the view is this far away and in this direction, more or less.
	const least = 2 * Math.sin(Math.max(0, far - radius) / 2);
	const furthest = Math.min(half, 1.99, 2 * Math.sin(Math.min(Math.PI, far + radius) / 2));
	const [fx, fy] = flat(front)!;
	const towards = Math.hypot(fx, fy) || 1;
	const aside = radius < far && far + radius < Math.PI ? Math.sin(radius) / Math.sin(far) : 1;
	const straight = aside < 1 ? Math.sqrt(1 - aside * aside) - 1e-9 : -1;
	let found: Spot[] = [];
	let tried = 0;
	for (let i = i0; i <= i1; i++)
		for (let j = j0; j <= j1; j++) {
			if (++tried % 20000 === 0) yield [];
			const at = placeOn(grid, i, j);
			const out = Math.hypot(at[0], at[1]);
			if (out > furthest || out < least) continue;
			if (at[0] * fx + at[1] * fy < straight * out * towards) continue;
			const place = flat.invert!(at)!;
			if (geoDistance(place, front) >= radius) continue;
			found.push({ at: place, i, j, grows: ((i + j) & 1) === 1 });
			if (found.length < 400) continue;
			yield found;
			found = [];
		}
	yield found;
}
