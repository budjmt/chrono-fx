/**
 * One coast for every year (docs/spec.md §4.6, W3). Each source of borders has a coast of its own,
 * by up to a third of a degree from the others', so that Britain changed shape between 1885 and
 * 1886. The map draws a state only where today's land is (draw.ts), which takes away what reaches
 * into the sea; here, what falls short of the shore is made to reach over it.
 */
import type { MultiPolygon, Polygon, Position } from 'geojson';
import type { Year } from '../../src/lib/domain/types.js';
import clipper from './clipper.js';

type Shape = Polygon | MultiPolygon;
type Point = { X: number; Y: number };
export type Path = Point[];
export type Box = [west: number, south: number, east: number, north: number];

export interface Dated {
	from: Year;
	to: Year;
	shape: Shape;
}

/** How far a coast may be off, in degrees: borders are left alone farther inland than this. */
const REACH = 0.4;
/** Whole numbers to a degree, as the clipping counts. */
const UNIT = 1e6;
/** Offsets needn't be finer than this, in degrees. */
const ROUGH = 0.02;
/** Specks left by the clipping, in square degrees: simplified, one can turn over and cover the globe. */
const SPECK = 1e-2;

/** The sea left around a place that isn't the state's, in degrees: a cut of its own size was smoothed over. */
const BERTH = 0.12;
/** But this much stays around the state's own, or its islets there would be lost. */
const SHORE = 0.04;
/** Less than this in common is no touch, in square degrees: about a square kilometre. */
const TOUCH = 1e-4;
/** A landmass, not an island whose coast a source may have beside it, is larger than this, in square degrees. */
const LANDMASS = 1;
/** A state holds some of a landmass if it has more of it than this, in square degrees: about 500 km². */
const HOLD = 0.05;

const { ClipType, PolyFillType, PolyType, JoinType, EndType } = clipper;

const pathsOf = (shape: Shape): Path[] =>
	(shape.type === 'Polygon' ? [shape.coordinates] : shape.coordinates).flatMap((rings) =>
		rings.map((ring) =>
			ring.slice(0, -1).map(([x, y]) => ({ X: Math.round(x! * UNIT), Y: Math.round(y! * UNIT) }))
		)
	);

function combine(
	type: number,
	subject: Path[],
	clip: Path[],
	filled = PolyFillType.pftEvenOdd,
	heights?: number[]
): Path[] {
	const c = new clipper.Clipper();
	c.heights = heights;
	c.AddPaths(subject, PolyType.ptSubject, true);
	c.AddPaths(clip, PolyType.ptClip, true);
	const out: Path[] = [];
	c.Execute(type, out, filled, PolyFillType.pftNonZero);
	return out;
}

/** The same, where only what is inside a box counts, as nothing of one or the other is outside it. */
function combineIn(box: Box, type: number, subject: Path[], clip: Path[]): Path[] {
	const heights: number[] = [];
	const own = type === ClipType.ctIntersection ? around(subject, box, heights) : subject;
	return combine(type, own, around(clip, box, heights), undefined, heights);
}

/** Larger or smaller all round, by a few points at most, where `offset` first makes the shape rougher. */
function grown(paths: Path[], by: number): Path[] {
	const o = new clipper.ClipperOffset(2, 0.05 * UNIT);
	o.AddPaths(paths, JoinType.jtMiter, EndType.etClosedPolygon);
	const out: Path[] = [];
	o.Execute(out, by * UNIT);
	return out;
}

function offset(paths: Path[], by: number): Path[] {
	const o = new clipper.ClipperOffset(2, 0.05 * UNIT);
	o.AddPaths(
		clipper.Clipper.CleanPolygons(paths, ROUGH * UNIT).filter((p: Path) => p.length > 2),
		JoinType.jtMiter,
		EndType.etClosedPolygon
	);
	const out: Path[] = [];
	o.Execute(out, by * UNIT);
	return out;
}

const boxOf = (paths: Path[]): Box => {
	const box: Box = [Infinity, Infinity, -Infinity, -Infinity];
	for (const path of paths)
		for (const { X, Y } of path) {
			box[0] = Math.min(box[0], X);
			box[1] = Math.min(box[1], Y);
			box[2] = Math.max(box[2], X);
			box[3] = Math.max(box[3], Y);
		}
	return box;
};
const meet = (a: Box, b: Box, by = 0) =>
	a[0] - by <= b[2] && b[0] - by <= a[2] && a[1] - by <= b[3] && b[1] - by <= a[3];
/** What two boxes that meet have in common. */
const common = (a: Box, b: Box): Box => [
	Math.max(a[0], b[0]),
	Math.max(a[1], b[1]),
	Math.min(a[2], b[2]),
	Math.min(a[3], b[3])
];

/**
 * Rings with what is far from a box left out, for a clipping of which only the inside of the box
 * counts: a coast is long, and what is clipped by it mostly small. Of points one after another on
 * the same side of the box, two at either end stay. The line between those is on that side too, and
 * an edge that comes near the box is as it was, so that inside nothing changes. The clipping rounds
 * to the heights of all the points it has: those of the points left out go to `heights`, for it to
 * round as it would have with them.
 */
export function around(paths: Path[], box: Box, heights: number[]): Path[] {
	const [w, s, e, n] = [box[0] - 2, box[1] - 2, box[2] + 2, box[3] + 2];
	const out: Path[] = [];
	const leave = ({ Y }: Point) => {
		if (Y >= s && Y <= n) heights.push(Y);
	};
	for (const path of paths) {
		const kept: Path = [];
		/** The sides that all points of a run are on, and how many it has. */
		let [sides, run] = [0, 0];
		for (const p of path) {
			const side = (p.X < w ? 1 : p.X > e ? 2 : 0) | (p.Y < s ? 4 : p.Y > n ? 8 : 0);
			if (sides & side) {
				sides &= side;
				// The first two and the last two so far.
				if (++run > 4) leave(kept.splice(-2, 1)[0]!);
			} else [sides, run] = [side, 1];
			kept.push(p);
		}
		// All of it on one side.
		if (sides && run === path.length) kept.forEach(leave);
		else out.push(kept);
	}
	return out;
}

/** Outer rings with their holes, from the paths of a clipping. */
function shapeOf(subject: Path[], added: Path[]): MultiPolygon {
	const c = new clipper.Clipper();
	c.AddPaths(subject, PolyType.ptSubject, true);
	c.AddPaths(added, PolyType.ptClip, true);
	const tree = new clipper.PolyTree();
	// Overlaps in a source's own polygons count once: its rings are wound every way.
	c.Execute(ClipType.ctUnion, tree, PolyFillType.pftEvenOdd, PolyFillType.pftNonZero);
	const ring = (path: Path): Position[] => {
		const out = path.map(({ X, Y }) => [
			Math.min(180, Math.max(-180, X / UNIT)),
			Math.min(90, Math.max(-90, Y / UNIT))
		]);
		return [...out, out[0]!];
	};
	const coordinates: Position[][][] = [];
	const large = (path: Path) => Math.abs(clipper.Clipper.Area(path)) > SPECK * UNIT ** 2;
	const key = ({ X, Y }: Point) => `${X},${Y}`;
	const own = new Set(subject.flat().map(key));
	type Node = { Contour(): Path; Childs(): Node[] };
	const visit = (outer: Node) => {
		const holes = outer.Childs();
		const path = outer.Contour();
		// The state's own small islands stay.
		if (!large(path) && !path.some((p) => own.has(key(p)))) return;
		coordinates.push([
			ring(path),
			// A speck between the state and what was added to it would show as a hole; its enclaves stay.
			...holes
				.map((h) => h.Contour())
				.filter((h) => large(h) || h.every((p) => own.has(key(p))))
				.map(ring)
		]);
		for (const h of holes) for (const island of h.Childs()) visit(island);
	};
	for (const outer of (tree as unknown as Node).Childs()) visit(outer);
	return { type: 'MultiPolygon', coordinates };
}

/** Neighbours as one shape, from their rings, without the slivers their simplified borders leave between them. */
export function united(rings: Position[][]): MultiPolygon {
	const all = combine(
		ClipType.ctUnion,
		pathsOf({ type: 'Polygon', coordinates: rings }),
		[],
		PolyFillType.pftNonZero
	);
	return shapeOf(
		all.filter((path) => {
			// Below nought for a hole.
			const area = clipper.Clipper.Area(path);
			return area > 0 || area < -SPECK * UNIT ** 2;
		}),
		[]
	);
}

const whole = new WeakMap<Shape, Path[]>();
/** A shape's rings joined: a colony is cut out of one state after another. */
function joined(shape: Shape): Path[] {
	let paths = whole.get(shape);
	if (!paths) whole.set(shape, (paths = combine(ClipType.ctUnion, pathsOf(shape), [])));
	return paths;
}

/** A shape without what others cover, nor the slivers under `least` square degrees that leaves; none if nothing is left. */
export function without(shape: Shape, others: Shape[], least: number): MultiPolygon | undefined {
	const left = combine(ClipType.ctDifference, pathsOf(shape), others.flatMap(joined)).filter(
		(path) => {
			const area = clipper.Clipper.Area(path);
			return area < 0 || area > least * UNIT ** 2;
		}
	);
	return left.some((path) => clipper.Clipper.Area(path) > 0) ? shapeOf(left, []) : undefined;
}

/** How far into a lake its water goes with the shore, in degrees, so that no border shows beside it. */
const WATER = 0.04;
/** A part of a state beyond a lake that is no larger than this, in square degrees, … */
const SLIVER = 0.3;
/** … nor reaches farther from it than this, in degrees, is there only because the two sources differ. */
const BESIDE = 0.15;
/** Half as wide as a ribbon of land that is a sliver too, in degrees: under two miles each way. */
const RIBBON = 0.015;

/** What a lake changes in a state near it. */
export interface AtLake {
	/** Taken from it. */
	lost: Path[];
	/** Added to it. */
	won: Path[];
}

/** A lake's water, its rings joined. */
export const waterOf = (lake: Shape): Path[] => combine(ClipType.ctUnion, pathsOf(lake), []);

/** The states whose boxes meet a lake's, by their place in the list. */
export const besideWater = (all: Outline[], water: Path[]): number[] => {
	const box = boxOf(water);
	return all.flatMap((o, i) => (meet(o.box, box) ? [i] : []));
};

/** What a lake changes in each of the states beside it (`alongLakes`). */
export function atLake(water: Path[], states: Outline[]): AtLake[] {
	const { Area } = clipper.Clipper;
	const [w, s, e, n] = boxOf(water);
	const by = UNIT / 2;
	const frame = [
		{ X: w - by, Y: s - by },
		{ X: e + by, Y: s - by },
		{ X: e + by, Y: n + by },
		{ X: w - by, Y: n + by }
	];
	const beside = offset(water, BESIDE);
	const here = states.map((o) => {
		const own = combineIn([w - by, s - by, e + by, n + by], ClipType.ctIntersection, o.paths, [
			frame
		]);
		const land = combine(ClipType.ctDifference, own, water);
		// A state that has no more than that is no sliver.
		const elsewhere = [w - by > o.box[0], s - by > o.box[1], e + by < o.box[2], n + by < o.box[3]];
		// Those of its own, and what joins one to it, or runs along the shore, as a ribbon.
		const broad = grown(grown(land, -RIBBON), RIBBON);
		const ribbons = combine(ClipType.ctDifference, land, broad, PolyFillType.pftNonZero);
		let slivers = [...combine(ClipType.ctIntersection, land, broad), ...ribbons].filter(
			(path) =>
				Area(path) > TOUCH * UNIT ** 2 &&
				Area(path) < SLIVER * UNIT ** 2 &&
				!combine(ClipType.ctDifference, [path], beside).length
		);
		let main = combine(ClipType.ctDifference, land, slivers);
		if (!elsewhere.includes(true) && !main.length) [main, slivers] = [land, []];
		const shore = main.length
			? combine(ClipType.ctIntersection, offset(main, WATER), water, PolyFillType.pftNonZero)
			: [];
		return { o, own, slivers, main, shore, lost: [] as Path[], won: [] as Path[] };
	});
	for (const one of here)
		for (const other of here) {
			if (one === other || other.o.from > one.o.to || one.o.from > other.o.to) continue;
			for (const sliver of one.slivers)
				if (combine(ClipType.ctIntersection, grown([sliver], ROUGH), other.main).length) {
					one.lost.push(sliver);
					other.won.push(sliver);
				}
			const taken = combine(ClipType.ctIntersection, one.own, other.shore);
			one.lost.push(...taken);
			other.won.push(...taken);
		}
	return here.map(({ lost, won }) => ({ lost, won }));
}

/** A state with what all the lakes change in it. */
export const withLakes = (paths: Path[], { lost, won }: AtLake): MultiPolygon =>
	shapeOf(
		combine(ClipType.ctDifference, paths, lost).filter(
			(path) => Math.abs(clipper.Clipper.Area(path)) > TOUCH * UNIT ** 2
		),
		won
	);

/**
 * States whose borders follow a lake's far shore, or its near one, without the slivers beyond it.
 * Malawi had some of Tanzania's shore from 1886 to 2011, where the lake and the borders are from
 * different sources (the user, 2026-12-28). Those go to the state whose shore it is, and so does the
 * water near it: the border is under the lake then, also once both are simplified. Islands stay.
 */
export function alongLakes<T extends Dated>(states: T[], lakes: Shape[]): T[] {
	const all = states.map(outlineOf);
	const changes = states.map((): AtLake => ({ lost: [], won: [] }));
	for (const water of lakes.map(waterOf)) {
		const here = besideWater(all, water);
		atLake(
			water,
			here.map((i) => all[i]!)
		).forEach(({ lost, won }, at) => {
			changes[here[at]!]!.lost.push(...lost);
			changes[here[at]!]!.won.push(...won);
		});
	}
	return states.map((state, i) => {
		const { lost, won } = changes[i]!;
		return lost.length || won.length
			? { ...state, shape: withLakes(all[i]!.paths, { lost, won }) }
			: state;
	});
}

/** Whether two shapes' boxes meet. */
export const near = (a: Shape, b: Shape) => meet(boxOf(pathsOf(a)), boxOf(pathsOf(b)));

/** The part of a shape within a box. */
export function clipped(shape: Shape, [west, south, east, north]: Box): Shape {
	const box = [
		[west, south],
		[east, south],
		[east, north],
		[west, north]
	].map(([x, y]) => ({ X: x! * UNIT, Y: y! * UNIT }));
	return shapeOf(combine(ClipType.ctIntersection, pathsOf(shape), [box]), []);
}

/** Paths cut into squares of this many degrees, so that a state meets only what is near it. */
const SQUARE = 10;
function squares(paths: Path[]): { paths: Path[]; box: Box }[] {
	const boxes = paths.map((path) => boxOf([path]));
	const out: { paths: Path[]; box: Box }[] = [];
	for (let x = -180; x < 180; x += SQUARE)
		for (let y = -90; y < 90; y += SQUARE) {
			const box = [x, y, x + SQUARE, y + SQUARE].map((n) => n * UNIT) as Box;
			const [w, s, e, n] = box;
			const near = paths.filter((_, i) => meet(boxes[i]!, box));
			if (!near.length) continue;
			const square = [
				[w, s],
				[e, s],
				[e, n],
				[w, n]
			].map(([X, Y]) => ({ X: X!, Y: Y! }));
			const cut = combineIn(box, ClipType.ctIntersection, near, [square]);
			if (cut.length) out.push({ paths: cut, box });
		}
	return out;
}

/** Paths in a part of the world, and the box they are in. */
interface Tile {
	paths: Path[];
	box: Box;
}

/** Today's land, as `Coasts` asks about it. */
export interface Shores {
	/** Each landmass, in squares. */
	masses: { box: Box; tiles: Tile[] }[];
	/** Farther than `REACH` from any shore. */
	inland: Tile[];
	/** Each of its shapes, the rings joined. */
	each: Tile[];
}

export function shoresOf(land: Shape[]): Shores {
	const each = land.map((shape) => {
		const paths = combine(ClipType.ctUnion, pathsOf(shape), []);
		return { paths, box: boxOf(paths) };
	});
	const whole = combine(
		ClipType.ctUnion,
		each.flatMap(({ paths }) => paths),
		[],
		PolyFillType.pftNonZero
	);
	return {
		masses: whole
			.filter((path) => clipper.Clipper.Area(path) > LANDMASS * UNIT ** 2)
			.map((path) => ({ box: boxOf([path]), tiles: squares([path]) })),
		inland: squares(offset(whole, -REACH)),
		each
	};
}

/** A state's borders in the clipping's numbers, and its years. */
export interface Outline {
	from: Year;
	to: Year;
	paths: Path[];
	box: Box;
}
export function outlineOf({ from, to, shape }: Dated): Outline {
	const paths = pathsOf(shape);
	return { from, to, paths, box: boxOf(paths) };
}

/** What a state has reached over, if anything. */
export type Reach = Path[] | undefined;

/** What a state would reach over if there were no others. */
export interface Alone {
	paths: Path[];
	/** Of those, if there are any. */
	box: Box | undefined;
	/** The landmasses there of which it holds next to nothing. */
	barred: number[];
}

/** A state that another may meet: its own land, what it reaches over, or both. */
export interface Beside {
	at: number;
	own: boolean;
	over: boolean;
}

/** For each state, those of the same years whose boxes meet that of what it may reach over. */
export function besides(
	all: Omit<Outline, 'paths'>[],
	alone: { box: Box | undefined }[]
): Beside[][] {
	return all.map(({ from, to }, k) => {
		const first = alone[k]!.box;
		const out: Beside[] = [];
		if (first)
			all.forEach((o, at) => {
				if (at === k || o.from > to || from > o.to) return;
				const own = meet(o.box, first);
				// Those after it take what it leaves.
				const theirs = at < k ? alone[at]!.box : undefined;
				const over = !!theirs && meet(theirs, first);
				if (own || over) out.push({ at, own, over });
			});
		return out;
	});
}

/**
 * The states of a source, each reaching over today's shore where its own coast is near it, but not
 * into a state of the same years or what that has reached over, nor inland: New Sweden and Maryland
 * both had the same shore of the Delaware (the user, 2026-12-27). Nor over any of `places` that its own outline doesn't
 * touch: Dominica, which CShapes leaves out, was half Guadeloupe's and half Martinique's. Nor over a
 * landmass of which it holds next to nothing: specks of the Kalmar Union in Ireland became whole
 * counties, and Norway's Hebrides ran into Ulster (the user, 2026-12-27).
 */
export class Coasts {
	private joined: (Path[] | undefined)[] = [];
	/** Of what each has reached over. */
	private boxes: (Box | undefined)[] = [];
	private apart: (Tile & { wide?: Path[]; shore?: Path[] })[];

	constructor(
		private all: Outline[],
		private shores: Shores,
		/** Which shapes of the land no state reaches over unless its outline touches them. */
		places: number[] = []
	) {
		this.apart = places.map((i) => ({ ...shores.each[i]! }));
	}

	/** Its rings joined, outer ones wound one way and holes the other. */
	private clean(i: number): Path[] {
		return (this.joined[i] ??= combine(ClipType.ctUnion, this.all[i]!.paths, []));
	}

	/** What state `k` would reach over if there were no others. */
	alone(k: number): Alone {
		const { box } = this.all[k]!;
		// Rings of one state touch: together, or each would be offset into the next.
		const paths = combine(
			ClipType.ctDifference,
			offset(this.clean(k), REACH),
			this.shores.inland.filter((i) => meet(i.box, box, REACH * UNIT)).flatMap((i) => i.paths)
		);
		const first = paths.length ? boxOf(paths) : undefined;
		return { paths, box: first, barred: first ? this.barred(k, first) : [] };
	}

	/** The landmasses there of which state `k` holds next to nothing. */
	private barred(k: number, box: Box): number[] {
		// Only the rings near a square: with all of them the build took twice as long.
		const rings = this.clean(k).map((path) => ({ path, box: boxOf([path]) }));
		return this.shores.masses.flatMap(({ box: far, tiles }, m) => {
			if (!meet(far, box)) return [];
			let held = 0;
			for (const t of tiles) {
				if (held > HOLD * UNIT ** 2) return [];
				const near = rings.filter((ring) => meet(ring.box, t.box)).map((ring) => ring.path);
				if (!near.length) continue;
				for (const path of combineIn(t.box, ClipType.ctIntersection, near, t.paths))
					held += clipper.Clipper.Area(path);
			}
			return held > HOLD * UNIT ** 2 ? [] : [m];
		});
	}

	/** What is left of `added`, in `box`, by others' own land and what they reach over. */
	past(added: Path[], box: Box, beside: Beside[], over: (i: number) => Reach): Path[] {
		for (const { at, own, over: also } of beside) {
			if (!added.length) break;
			if (own) added = combineIn(box, ClipType.ctDifference, added, this.clean(at));
			const theirs = also ? over(at) : undefined;
			if (added.length && theirs && meet((this.boxes[at] ??= boxOf(theirs)), box))
				added = combineIn(box, ClipType.ctDifference, added, theirs);
		}
		return added;
	}

	/** What state `k` reaches over, of what the others left of it. */
	reach(k: number, added: Path[], { box: reached, barred }: Omit<Alone, 'paths'>): Reach {
		if (!added.length || !reached) return undefined;
		const { box } = this.all[k]!;
		const near = this.apart.filter((p) => meet(p.box, reached));
		const foreign = near.filter(
			(p) =>
				!meet(p.box, box) ||
				!combineIn(common(p.box, box), ClipType.ctIntersection, this.clean(k), p.paths).some(
					(path) => clipper.Clipper.Area(path) > TOUCH * UNIT ** 2
				)
		);
		// An outline so far off that it touches nothing is still some place's own.
		if (foreign.length && foreign.length < near.length) {
			const own = near
				.filter((p) => !foreign.includes(p))
				.flatMap((p) => (p.shore ??= offset(p.paths, SHORE)));
			const wide = foreign.flatMap((p) => (p.wide ??= offset(p.paths, BERTH)));
			// The sea around them too, but nothing of the places it does touch.
			const sea = combine(ClipType.ctDifference, wide, own, PolyFillType.pftNonZero);
			added = combineIn(reached, ClipType.ctDifference, added, [
				...foreign.flatMap((p) => p.paths),
				...sea
			]);
			if (!added.length) return undefined;
		}
		const now = boxOf(added);
		for (const m of barred) {
			const { box: far, tiles } = this.shores.masses[m]!;
			if (!meet(far, now)) continue;
			const there = tiles.filter((t) => meet(t.box, now)).flatMap((t) => t.paths);
			added = combine(ClipType.ctDifference, added, there, PolyFillType.pftNonZero);
			if (!added.length) return undefined;
		}
		return added;
	}

	/** State `k` with what it reaches over. */
	with(k: number, over: Path[]): MultiPolygon {
		return shapeOf(this.all[k]!.paths, over);
	}
}

/** Every state over the shore, one after another (`Coasts`). */
export function overTheShore<T extends Dated>(
	states: T[],
	land: Shape[],
	places: number[] = []
): T[] {
	const outlines = states.map(outlineOf);
	const coasts = new Coasts(outlines, shoresOf(land), places);
	const over: Reach[] = [];
	const alone = states.map((_, k) => coasts.alone(k));
	const beside = besides(outlines, alone);
	return states.map((state, k) => {
		const { paths, box } = alone[k]!;
		const left = box ? coasts.past(paths, box, beside[k]!, (i) => over[i]) : [];
		const reach = (over[k] = coasts.reach(k, left, alone[k]!));
		return reach ? { ...state, shape: coasts.with(k, reach) } : state;
	});
}
