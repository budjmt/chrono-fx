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
	heights?: number[],
	/** To be told whether the edges were in order all along (clipper.ts). */
	check?: { tidy: boolean }
): Path[] {
	const c = new clipper.Clipper();
	c.heights = heights;
	if (check) c.tidy = true;
	c.AddPaths(subject, PolyType.ptSubject, true);
	c.AddPaths(clip, PolyType.ptClip, true);
	const out: Path[] = [];
	c.Execute(type, out, filled, PolyFillType.pftNonZero);
	if (check) check.tidy = !!c.tidy;
	return out;
}

/**
 * The same, where only what is inside a box counts, as nothing of one or the other is outside it;
 * and of what is clipped by, only the paths that are `near`, by the squares they are in.
 */
function combineIn(
	box: Box,
	type: number,
	subject: Path[],
	clip: Path[],
	{ filled, check, near }: { filled?: number; check?: { tidy: boolean }; near?: Near } = {}
): Path[] {
	const heights: number[] = [];
	const own = type === ClipType.ctIntersection ? around(subject, box, heights) : subject;
	const by = near ? clip.filter((path) => near(runsOf(path)) || leave([path], box, heights)) : clip;
	return combine(type, own, around(by, box, heights), filled, heights, check);
}

/** Leaves out paths, but for their heights in a box (`around`). */
function leave(paths: Path[], [, south, , north]: Box, heights: number[]): void {
	for (const path of paths)
		for (const { Y } of path) if (Y >= south - 2 && Y <= north + 2) heights.push(Y);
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
const alike = (a: Path[], b: Path[]) =>
	a.length === b.length &&
	a.every((path, i) => {
		const other = b[i]!;
		return (
			path.length === other.length &&
			path.every(({ X, Y }, j) => X === other[j]!.X && Y === other[j]!.Y)
		);
	});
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
				if (++run > 4) {
					const last = kept.length - 1;
					leave(kept[last - 1]!);
					kept[last - 1] = kept[last]!;
					kept[last] = p;
					continue;
				}
			} else {
				sides = side;
				run = 1;
			}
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

const unions = new WeakMap<Shape, Path[]>();
/** `joined`, once for a shape: a colony is cut out of one state after another. */
function joinedOnce(shape: Shape): Path[] {
	let paths = unions.get(shape);
	if (!paths) unions.set(shape, (paths = joined(shape)));
	return paths;
}

/** A shape without what others cover, nor the slivers under `least` square degrees that leaves; none if nothing is left. */
export function without(shape: Shape, others: Shape[], least: number): MultiPolygon | undefined {
	const left = combine(ClipType.ctDifference, pathsOf(shape), others.flatMap(joinedOnce)).filter(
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
export const waterOf = (lake: Shape): Path[] => joined(lake);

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
	/** What there is of a state: the same for those that have the same there, as in one year after another. */
	const parts = (own: Path[], whole: boolean) => {
		const land = combine(ClipType.ctDifference, own, water);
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
		// A state that has no more than that is no sliver.
		if (whole && !main.length) [main, slivers] = [land, []];
		const shore = main.length
			? combine(ClipType.ctIntersection, offset(main, WATER), water, PolyFillType.pftNonZero)
			: [];
		return { own, slivers, main, shore, by: new Map<unknown, { theirs: Path[]; taken: Path[] }>() };
	};
	const known = new Map<string, ReturnType<typeof parts>>();
	const here = states.map((o) => {
		const own = combineIn([w - by, s - by, e + by, n + by], ClipType.ctIntersection, o.paths, [
			frame
		]);
		const whole = !(
			w - by > o.box[0] ||
			s - by > o.box[1] ||
			e + by < o.box[2] ||
			n + by < o.box[3]
		);
		const key = `${whole} ${JSON.stringify(own)}`;
		let part = known.get(key);
		if (!part) known.set(key, (part = parts(own, whole)));
		return { o, part, lost: [] as Path[], won: [] as Path[] };
	});
	for (const one of here)
		for (const other of here) {
			if (one === other || other.o.from > one.o.to || one.o.from > other.o.to) continue;
			const [mine, its] = [one.part, other.part];
			let between = mine.by.get(its);
			if (!between) {
				const theirs = mine.slivers.filter(
					(sliver) => combine(ClipType.ctIntersection, grown([sliver], ROUGH), its.main).length
				);
				const taken = combine(ClipType.ctIntersection, mine.own, its.shore);
				mine.by.set(its, (between = { theirs, taken }));
			}
			one.lost.push(...between.theirs, ...between.taken);
			other.won.push(...between.theirs, ...between.taken);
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
function squares(paths: Path[], [west, east] = [-180, 180]): Tile[] {
	const boxes = paths.map((path) => boxOf([path]));
	const out: Tile[] = [];
	for (let x = west!; x < east!; x += SQUARE)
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

/** A side of the squares of a `Grid`, in degrees: one is more than `HOLD`, and so than `TOUCH`. */
const CELL = 0.25;
/** What a square of a grid is to a shape. */
const OUT = 0;
const EDGE = 1;
const IN = 2;

/**
 * Where a shape is, by squares: mostly enough to tell whether two have something in common, without
 * clipping one by the other.
 */
export class Grid {
	private west: number;
	private south: number;
	private across: number;
	private cells: Uint8Array;

	constructor(paths: Path[], [w, s, e, n]: Box) {
		const size = CELL * UNIT;
		const cell = (v: number) => Math.floor(v / size);
		this.west = cell(w) - 1;
		this.south = cell(s) - 1;
		this.across = cell(e) + 2 - this.west;
		const up = cell(n) + 2 - this.south;
		this.cells = new Uint8Array(this.across * up);
		/** Where edges cross the middle of each row. */
		const crossings: number[][] = Array.from({ length: up }, () => []);
		for (const path of paths) {
			let a = path.at(-1)!;
			for (const b of path) {
				const [low, high] = a.Y < b.Y ? [a, b] : [b, a];
				const slope = low.Y === high.Y ? 0 : (high.X - low.X) / (high.Y - low.Y);
				// Two units more all round, so that rounding misses none.
				const last = cell(high.Y + 2);
				for (let y = cell(low.Y - 2); y <= last; y++) {
					const row = y - this.south;
					const x0 = low.X + slope * (Math.max(low.Y, y * size - 2) - low.Y);
					const x1 =
						low.Y === high.Y
							? high.X
							: low.X + slope * (Math.min(high.Y, (y + 1) * size + 2) - low.Y);
					const end = cell(Math.max(x0, x1) + 2);
					for (let x = cell(Math.min(x0, x1) - 2); x <= end; x++)
						this.cells[row * this.across + x - this.west] = EDGE;
					const middle = (y + 0.5) * size;
					if (low.Y <= middle && middle < high.Y)
						crossings[row]!.push(low.X + slope * (middle - low.Y));
				}
				a = b;
			}
		}
		crossings.forEach((xs, row) => {
			xs.sort((a, b) => a - b);
			for (let i = 1; i < xs.length; i += 2) {
				const end = cell(xs[i]!);
				for (let x = cell(xs[i - 1]!); x <= end; x++) {
					const at = row * this.across + x - this.west;
					if (this.cells[at] === OUT) this.cells[at] = IN;
				}
			}
		});
	}

	/** The squares that a shape is in, as runs along a row: row, first, last. */
	runs(): Int32Array {
		const out: number[] = [];
		for (let i = 0; i < this.cells.length; i++) {
			if (this.cells[i] === OUT) continue;
			const row = Math.floor(i / this.across);
			const first = i - row * this.across + this.west;
			// The last column is empty.
			while (this.cells[i + 1] !== OUT) i++;
			out.push(row + this.south, first, i - row * this.across + this.west);
		}
		return Int32Array.from(out);
	}

	/** Whether two shapes have a whole square in common, or can have nothing; or neither is certain. */
	shares(o: Grid): boolean | undefined {
		const west = Math.max(this.west, o.west);
		const columns = Math.min(this.west + this.across, o.west + o.across) - west;
		const south = Math.max(this.south, o.south);
		const north = Math.min(
			this.south + this.cells.length / this.across,
			o.south + o.cells.length / o.across
		);
		let some = false;
		for (let y = south; y < north; y++) {
			const mine = (y - this.south) * this.across + west - this.west;
			const theirs = (y - o.south) * o.across + west - o.west;
			for (let x = 0; x < columns; x++) {
				const both = this.cells[mine + x]! * o.cells[theirs + x]!;
				if (both === IN * IN) return true;
				if (both) some = true;
			}
		}
		return some ? undefined : false;
	}
}

const runs = new WeakMap<Path, Int32Array>();
/** The squares of one path, of those that are clipped by again and again. */
function runsOf(path: Path): Int32Array {
	let found = runs.get(path);
	if (!found) runs.set(path, (found = new Grid([path], boxOf([path])).runs()));
	return found;
}

/** Whether other squares are among some, as `Grid.runs` gives them. */
type Near = (others: Int32Array) => boolean;
function among(runs: Int32Array): Near {
	let [west, east, south, north] = [Infinity, -Infinity, Infinity, -Infinity];
	for (let i = 0; i < runs.length; i += 3) {
		south = Math.min(south, runs[i]!);
		north = Math.max(north, runs[i]!);
		west = Math.min(west, runs[i + 1]!);
		east = Math.max(east, runs[i + 2]!);
	}
	const across = east - west + 1;
	const cells = new Uint8Array(runs.length ? across * (north - south + 1) : 0);
	for (let i = 0; i < runs.length; i += 3) {
		const row = (runs[i]! - south) * across - west;
		cells.fill(1, row + runs[i + 1]!, row + runs[i + 2]! + 1);
	}
	return (others) => {
		for (let i = 0; i < others.length; i += 3) {
			if (others[i]! < south || others[i]! > north) continue;
			const row = (others[i]! - south) * across - west;
			const last = Math.min(east, others[i + 2]!);
			for (let x = Math.max(west, others[i + 1]!); x <= last; x++) if (cells[row + x]) return true;
		}
		return false;
	};
}

/** Paths in a part of the world, and the box they are in. */
export interface Tile {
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

/** A shape's rings joined, outer ones wound one way and holes the other. */
export const joined = (shape: Shape): Path[] => combine(ClipType.ctUnion, pathsOf(shape), []);
export const boxed = (paths: Path[]): Tile => ({ paths, box: boxOf(paths) });

/** All the land as one, and the paths of it that are landmasses. */
export function wholeOf(each: Path[][]): { whole: Path[]; masses: Path[] } {
	const whole = combine(ClipType.ctUnion, each.flat(), [], PolyFillType.pftNonZero);
	return {
		whole,
		masses: whole.filter((path) => clipper.Clipper.Area(path) > LANDMASS * UNIT ** 2)
	};
}
/** A landmass in squares, or those between two meridians. */
export const massOf = (path: Path, between?: [west: number, east: number]): Tile[] =>
	squares([path], between);
export const inlandOf = (whole: Path[]): Tile[] => squares(offset(whole, -REACH));

export function shoresOf(land: Shape[]): Shores {
	const each = land.map(joined);
	const { whole, masses } = wholeOf(each);
	return {
		masses: masses.map((path) => ({ box: boxOf([path]), tiles: massOf(path) })),
		inland: inlandOf(whole),
		each: each.map(boxed)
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
	/** The squares that its own land is in, and that those are in (`Grid.runs`). */
	squares: { own: Int32Array; over: Int32Array };
}

/** Points to keep of what can be had again: some 25 MB. Every thread keeps its own. */
const KEEP = 5e5;
export const countOf = (paths: Path[]) => paths.reduce((n, path) => n + path.length, 0);
/** What was asked for last, by number, as far as `KEEP` goes. */
export class Recent<T> {
	private kept = new Map<number, T>();
	private size = 0;

	constructor(private sizeOf: (value: T) => number) {}

	get(i: number, make: () => T): T {
		let value = this.kept.get(i);
		if (value === undefined) {
			value = make();
			this.size += this.sizeOf(value);
			for (const [old, had] of this.kept) {
				if (this.size <= KEEP) break;
				this.kept.delete(old);
				this.size -= this.sizeOf(had);
			}
		} else this.kept.delete(i);
		this.kept.set(i, value);
		return value;
	}
}

/** How far the others of the same years have been taken away from what a state reaches over. */
export interface Left {
	left: Path[];
	/** Whether another that is far off would change nothing. */
	settled: boolean;
	/** The next of those beside it. */
	next: number;
}

/** A state that another may meet: its own land, what it reaches over, or both. */
export interface Beside {
	at: number;
	own: boolean;
	over: boolean;
}

/** For each state, those of the same years whose boxes meet that of what it may reach over. */
export function besides(all: Omit<Outline, 'paths'>[], alone: Pick<Alone, 'box'>[]): Beside[][] {
	return all.map(({ from, to }, k) => {
		const first = alone[k]!.box;
		const out: Beside[] = [];
		if (!first) return out;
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
	/** Of each, its rings joined. */
	private cleaned = new Recent<Path[]>(countOf);
	/** Of what each has reached over. */
	private boxes: (Box | undefined)[] = [];
	private apart: (Tile & { wide?: Path[]; shore?: Path[]; grid?: Grid })[] = [];
	/** Of the state last asked for: an empire's can be large. */
	private own: { of: number; grid: Grid } | undefined;
	/** Of the landmasses' squares. */
	private masses = new Map<Tile, Grid>();
	private shores: Shores = { masses: [], inland: [], each: [] };

	constructor(
		private all: Outline[],
		/** Those joined before, on another thread. */
		private before: (i: number) => Path[] | undefined = () => undefined
	) {}

	/** Sets the land; and which of its shapes no state reaches over unless its outline touches them. */
	on(shores: Shores, places: number[] = []): void {
		this.shores = shores;
		this.apart = places.map((i) => {
			const { paths, box } = shores.each[i]!;
			return { paths, box };
		});
	}

	clean(i: number): Path[] {
		return this.cleaned.get(
			i,
			() => this.before(i) ?? combine(ClipType.ctUnion, this.all[i]!.paths, [])
		);
	}

	/** All within `REACH` of state `k`: what takes longest of `alone`, and needs no land. */
	wide(k: number): Path[] {
		// Rings of one state touch: together, or each would be offset into the next.
		return offset(this.clean(k), REACH);
	}

	/** What state `k` would reach over if there were no others. */
	alone(k: number, wide = this.wide(k)): Alone {
		const { box } = this.all[k]!;
		const paths = combine(
			ClipType.ctDifference,
			wide,
			this.shores.inland.filter((i) => meet(i.box, box, REACH * UNIT)).flatMap((i) => i.paths)
		);
		const first = paths.length ? boxOf(paths) : undefined;
		return {
			paths,
			box: first,
			barred: first ? this.barred(k, first) : [],
			squares: {
				own: this.grid(k).runs(),
				over: first ? new Grid(paths, first).runs() : new Int32Array()
			}
		};
	}

	private grid(k: number): Grid {
		if (this.own?.of !== k) this.own = { of: k, grid: new Grid(this.clean(k), this.all[k]!.box) };
		return this.own.grid;
	}

	/** Whether state `k` has something of a place. */
	private touches(k: number, p: (typeof this.apart)[number]): boolean {
		const { box } = this.all[k]!;
		if (!meet(p.box, box)) return false;
		return (
			(p.grid ??= new Grid(p.paths, p.box)).shares(this.grid(k)) ??
			combineIn(common(p.box, box), ClipType.ctIntersection, this.clean(k), p.paths).some(
				(path) => clipper.Clipper.Area(path) > TOUCH * UNIT ** 2
			)
		);
	}

	/** The landmasses there of which state `k` holds next to nothing. */
	private barred(k: number, box: Box): number[] {
		// Only the rings near a square: with all of them the build took twice as long.
		const rings = this.clean(k).map((path) => ({ path, box: boxOf([path]) }));
		return this.shores.masses.flatMap(({ box: far, tiles }, m) => {
			if (!meet(far, box)) return [];
			let held = 0;
			const unclear: Tile[] = [];
			for (const t of tiles) {
				if (!meet(t.box, this.all[k]!.box)) continue;
				let grid = this.masses.get(t);
				if (!grid) this.masses.set(t, (grid = new Grid(t.paths, t.box)));
				const shares = grid.shares(this.grid(k));
				if (shares) return [];
				if (shares === undefined) unclear.push(t);
			}
			for (const t of unclear) {
				if (held > HOLD * UNIT ** 2) return [];
				const near = rings.filter((ring) => meet(ring.box, t.box)).map((ring) => ring.path);
				if (!near.length) continue;
				for (const path of combineIn(t.box, ClipType.ctIntersection, near, t.paths))
					held += clipper.Clipper.Area(path);
			}
			return held > HOLD * UNIT ** 2 ? [] : [m];
		});
	}

	/**
	 * What is left by others' own land and by what they reach over, as far as that is known (null:
	 * not yet). Most of an empire's are nowhere near. The clipping by such a one only rounds, orders
	 * and starts the paths its own way; and not even that once it has given them back as they were
	 * with their edges in order all along: then any other as far away would do so too.
	 */
	past(
		{ left, settled, next }: Left,
		{ box, squares }: Pick<Alone, 'box' | 'squares'>,
		beside: Beside[],
		over: (i: number) => Reach | null,
		/** Of another, the squares it is in: whether those are far off, though its box is not. */
		others: (i: number) => Alone['squares']
	): Left {
		if (!box) return { left, settled, next: beside.length };
		const near = among(squares.over);
		const by = (paths: Path[], far: boolean): Pick<Left, 'left' | 'settled'> => {
			const check = far ? { tidy: false } : undefined;
			const now = combineIn(box, ClipType.ctDifference, left, paths, { check, near });
			return { left: now, settled: alike(now, left) && (settled || !!check?.tidy) };
		};
		for (; next < beside.length && left.length; next++) {
			const { at, own, over: also } = beside[next]!;
			const there = others(at);
			const [ownFar, overFar] = [own && !near(there.own), also && !near(there.over)];
			if (settled && (!own || ownFar) && (!also || overFar)) continue;
			const theirs = also ? over(at) : undefined;
			const before = { left, settled, next };
			if (theirs === null && !overFar) return before;
			if (own && !(settled && ownFar)) ({ left, settled } = by(this.clean(at), ownFar));
			if (!left.length || (settled && overFar)) continue;
			if (theirs === null) {
				// Whatever it is, it changes nothing if nothing at all does not.
				({ settled } = by([], true));
				if (!settled) return before;
			} else if (theirs && meet((this.boxes[at] ??= boxOf(theirs)), box))
				({ left, settled } = by(theirs, overFar));
		}
		return { left, settled, next: beside.length };
	}

	/** Those beside a state that it has to wait for: that may reach over what it does. */
	awaited(
		{ squares }: Pick<Alone, 'squares'>,
		beside: Beside[],
		others: (i: number) => Alone['squares']
	): number[] {
		const near = among(squares.over);
		return beside.filter(({ at, over }) => over && near(others(at).over)).map(({ at }) => at);
	}

	/** What state `k` reaches over, of what the others left of it. */
	reach(k: number, added: Path[], { box: reached, barred, squares }: Omit<Alone, 'paths'>): Reach {
		if (!added.length || !reached) return undefined;
		const near = among(squares.over);
		const there = this.apart.filter((p) => meet(p.box, reached));
		const foreign = there.filter((p) => !this.touches(k, p));
		// An outline so far off that it touches nothing is still some place's own.
		if (foreign.length && foreign.length < there.length) {
			const own = there
				.filter((p) => !foreign.includes(p))
				.flatMap((p) => (p.shore ??= offset(p.paths, SHORE)));
			const wide = foreign.flatMap((p) => (p.wide ??= offset(p.paths, BERTH)));
			// The sea around them too, but nothing of the places it does touch.
			const sea = combine(ClipType.ctDifference, wide, own, PolyFillType.pftNonZero);
			added = combineIn(
				reached,
				ClipType.ctDifference,
				added,
				[...foreign.flatMap((p) => p.paths), ...sea],
				{ near }
			);
			if (!added.length) return undefined;
		}
		const now = boxOf(added);
		for (const m of barred) {
			const { box: far, tiles } = this.shores.masses[m]!;
			if (!meet(far, now)) continue;
			const by = tiles.filter((t) => meet(t.box, now)).flatMap((t) => t.paths);
			added = combineIn(now, ClipType.ctDifference, added, by, {
				filled: PolyFillType.pftNonZero,
				near
			});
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
	const coasts = new Coasts(outlines);
	coasts.on(shoresOf(land), places);
	const over: Reach[] = [];
	const alone = states.map((_, k) => coasts.alone(k));
	const beside = besides(outlines, alone);
	return states.map((state, k) => {
		const start = { left: alone[k]!.paths, settled: false, next: 0 };
		const { left } = coasts.past(
			start,
			alone[k]!,
			beside[k]!,
			(i) => over[i],
			(i) => alone[i]!.squares
		);
		const reach = (over[k] = coasts.reach(k, left, alone[k]!));
		return reach ? { ...state, shape: coasts.with(k, reach) } : state;
	});
}
