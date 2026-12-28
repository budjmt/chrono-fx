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
type Path = Point[];
type Box = [west: number, south: number, east: number, north: number];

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

/** A shape without what others cover, nor the slivers under `least` square degrees that leaves; none if nothing is left. */
export function without(shape: Shape, others: Shape[], least: number): MultiPolygon | undefined {
	const left = combine(
		ClipType.ctDifference,
		pathsOf(shape),
		others.flatMap((o) => combine(ClipType.ctUnion, pathsOf(o), []))
	).filter((path) => {
		const area = clipper.Clipper.Area(path);
		return area < 0 || area > least * UNIT ** 2;
	});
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

/**
 * States whose borders follow a lake's far shore, or its near one, without the slivers beyond it.
 * Malawi had some of Tanzania's shore from 1886 to 2011, where the lake and the borders are from
 * different sources (the user, 2026-12-28). Those go to the state whose shore it is, and so does the
 * water near it: the border is under the lake then, also once both are simplified. Islands stay.
 */
export function alongLakes<T extends Dated>(states: T[], lakes: Shape[]): T[] {
	const all = states.map((state) => {
		const paths = pathsOf(state.shape);
		return { state, paths, box: boxOf(paths), lost: [] as Path[], won: [] as Path[] };
	});
	const { Area } = clipper.Clipper;
	for (const lake of lakes) {
		const water = combine(ClipType.ctUnion, pathsOf(lake), []);
		const [w, s, e, n] = boxOf(water);
		const by = UNIT / 2;
		const frame = [
			{ X: w - by, Y: s - by },
			{ X: e + by, Y: s - by },
			{ X: e + by, Y: n + by },
			{ X: w - by, Y: n + by }
		];
		const beside = offset(water, BESIDE);
		const here = all
			.filter((o) => meet(o.box, [w, s, e, n]))
			.map((o) => {
				const own = combineIn([w - by, s - by, e + by, n + by], ClipType.ctIntersection, o.paths, [
					frame
				]);
				const land = combine(ClipType.ctDifference, own, water);
				// A state that has no more than that is no sliver.
				const elsewhere = [
					w - by > o.box[0],
					s - by > o.box[1],
					e + by < o.box[2],
					n + by < o.box[3]
				];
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
				return { o, own, slivers, main, shore };
			});
		for (const one of here)
			for (const other of here) {
				const { state } = one.o;
				if (one === other || other.o.state.from > state.to || state.from > other.o.state.to)
					continue;
				for (const sliver of one.slivers)
					if (combine(ClipType.ctIntersection, grown([sliver], ROUGH), other.main).length) {
						one.o.lost.push(sliver);
						other.o.won.push(sliver);
					}
				const taken = combine(ClipType.ctIntersection, one.own, other.shore);
				one.o.lost.push(...taken);
				other.o.won.push(...taken);
			}
	}
	return all.map(({ state, paths, lost, won }) => {
		if (!lost.length && !won.length) return state;
		const left = combine(ClipType.ctDifference, paths, lost).filter(
			(path) => Math.abs(Area(path)) > TOUCH * UNIT ** 2
		);
		return { ...state, shape: shapeOf(left, won) };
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

/**
 * The states of a source, each reaching over today's shore where its own coast is near it, but not
 * into a state of the same years or what that has reached over, nor inland: New Sweden and Maryland
 * both had the same shore of the Delaware (the user, 2026-12-27). Nor over any of `places` that its own outline doesn't
 * touch: Dominica, which CShapes leaves out, was half Guadeloupe's and half Martinique's. Nor over a
 * landmass of which it holds next to nothing: specks of the Kalmar Union in Ireland became whole
 * counties, and Norway's Hebrides ran into Ulster (the user, 2026-12-27).
 */
export function overTheShore<T extends Dated>(
	states: T[],
	land: Shape[],
	places: Shape[] = []
): T[] {
	const apart = places.map((shape) => {
		const paths = combine(ClipType.ctUnion, pathsOf(shape), []);
		return {
			paths,
			box: boxOf(paths),
			wide: undefined as Path[] | undefined,
			shore: undefined as Path[] | undefined
		};
	});
	const whole = combine(
		ClipType.ctUnion,
		land.flatMap((shape) => combine(ClipType.ctUnion, pathsOf(shape), [])),
		[],
		PolyFillType.pftNonZero
	);
	const masses = whole
		.filter((path) => clipper.Clipper.Area(path) > LANDMASS * UNIT ** 2)
		.map((path) => ({ box: boxOf([path]), tiles: squares([path]) }));
	/** Farther than that from any shore. */
	const inland = squares(offset(whole, -REACH));
	const all = states.map((state) => {
		const paths = pathsOf(state.shape);
		return {
			state,
			paths,
			box: boxOf(paths),
			clean: undefined as Path[] | undefined,
			/** What it has reached over, once that is known. */
			added: undefined as { paths: Path[]; box: Box } | undefined
		};
	});
	/** Its rings joined, outer ones wound one way and holes the other. */
	const clean = (o: (typeof all)[number]) => (o.clean ??= combine(ClipType.ctUnion, o.paths, []));
	const by = REACH * UNIT;
	return all.map((o) => {
		const { state, paths, box } = o;
		// Rings of one state touch: together, or each would be offset into the next.
		let added = combine(
			ClipType.ctDifference,
			offset(clean(o), REACH),
			inland.filter((i) => meet(i.box, box, by)).flatMap((i) => i.paths)
		);
		if (!added.length) return state;
		const reached = boxOf(added);
		for (const other of all) {
			if (other === o || other.state.from > state.to || state.from > other.state.to) continue;
			if (meet(other.box, reached))
				added = combineIn(reached, ClipType.ctDifference, added, clean(other));
			if (added.length && other.added && meet(other.added.box, reached))
				added = combineIn(reached, ClipType.ctDifference, added, other.added.paths);
			if (!added.length) return state;
		}
		const near = apart.filter((p) => meet(p.box, reached));
		const foreign = near.filter(
			(p) =>
				!meet(p.box, box) ||
				!combineIn(common(p.box, box), ClipType.ctIntersection, clean(o), p.paths).some(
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
		}
		if (added.length) {
			const now = boxOf(added);
			// Only the rings near a square: with all of them the build took twice as long.
			const rings = clean(o).map((path) => ({ path, box: boxOf([path]) }));
			for (const { box: far, tiles } of masses) {
				if (!meet(far, now)) continue;
				let held = 0;
				for (const t of tiles) {
					if (held > HOLD * UNIT ** 2) break;
					const near = rings.filter((ring) => meet(ring.box, t.box)).map((ring) => ring.path);
					if (!near.length) continue;
					for (const path of combineIn(t.box, ClipType.ctIntersection, near, t.paths))
						held += clipper.Clipper.Area(path);
				}
				if (held > HOLD * UNIT ** 2) continue;
				const there = tiles.filter((t) => meet(t.box, now)).flatMap((t) => t.paths);
				added = combine(ClipType.ctDifference, added, there, PolyFillType.pftNonZero);
				if (!added.length) break;
			}
		}
		if (!added.length) return state;
		o.added = { paths: added, box: boxOf(added) };
		return { ...state, shape: shapeOf(paths, added) };
	});
}
