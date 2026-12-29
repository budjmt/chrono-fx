/** Areas with the same money that touch are filled with one pattern, as if they were one. */
import { geoDistance } from 'd3-geo';
import type { Shape } from './borders.js';
import type { Painted } from './draw.js';
import { FLAT } from './pieces.js';

/** What a pattern is laid by: the same for all of the areas joined. */
export interface Joined {
	/** The largest of them. */
	first: Painted;
	/** Its middle, and how far from there the others go, in radians. */
	centre: [number, number];
	reach: number;
	/** How large they are together, as the root of their area on a sphere of radius 1. */
	extent: number;
}

/** How near two borders are, in degrees, to be one: each source draws the same one its own way. */
const NEAR = 0.25;
/** By borders this coarse. */
const COARSE = 1;
const edges = new WeakMap<Shape, Set<string>>();
/** The squares that a shape's borders go through. */
function edgeOf(shape: Shape): Set<string> {
	let found = edges.get(shape);
	if (!found) {
		edges.set(shape, (found = new Set()));
		for (const rings of (shape.outlineAt(COARSE) ?? shape.outline).geometry.coordinates)
			for (const ring of rings)
				for (let i = 1; i < ring.length; i++) {
					const [[ax, ay], [bx, by]] = [ring[i - 1], ring[i]] as [number, number][] as [
						[number, number],
						[number, number]
					];
					const steps = Math.ceil(Math.max(Math.abs(bx - ax), Math.abs(by - ay)) / NEAR) || 1;
					for (let k = 0; k < steps; k++)
						found.add(
							`${Math.floor((ax + ((bx - ax) * k) / steps) / NEAR)} ${Math.floor((ay + ((by - ay) * k) / steps) / NEAR)}`
						);
				}
	}
	return found;
}
const known = new WeakMap<Shape, WeakMap<Shape, boolean>>();
function touch(a: Shape, b: Shape): boolean {
	if (!a.meets(b.box)) return false;
	let of = known.get(a);
	if (!of) known.set(a, (of = new WeakMap()));
	let found = of.get(b);
	if (found === undefined) {
		const [one, two] = [edgeOf(a), edgeOf(b)];
		found =
			!one.isDisjointFrom(two) || a.contains(b.centre, COARSE) || b.contains(a.centre, COARSE);
		of.set(b, found);
	}
	return found;
}

const all = new WeakMap<readonly Painted[], Map<Painted, Joined>>();
/** The patterned areas that are joined to another, each with what it shares with that. */
export function joinedIn(painted: readonly Painted[]): Map<Painted, Joined> {
	let joined = all.get(painted);
	if (joined) return joined;
	all.set(painted, (joined = new Map()));
	const alike = Map.groupBy(
		// A plain colour has no pattern to join; one laid over half the globe is laid in parts.
		painted.filter(
			(p) => p.colours.length && (p.approximate || p.colours.length > 1) && p.shape.reach <= FLAT
		),
		(p) => [p.approximate, p.ground, ...p.colours].join()
	);
	for (const areas of alike.values()) {
		const left = new Set(areas.toSorted((a, b) => b.shape.part - a.shape.part));
		for (const first of left) {
			left.delete(first);
			const { centre } = first.shape;
			const far = ({ shape }: Painted) => geoDistance(centre, shape.centre) + shape.reach;
			const some = [first];
			// Each brings those that touch it. Farther off than that the pattern would be pulled apart.
			for (const one of some)
				for (const p of left)
					if (far(p) <= FLAT && touch(one.shape, p.shape)) {
						some.push(p);
						left.delete(p);
					}
			if (some.length < 2) continue;
			const of: Joined = {
				first,
				centre,
				reach: Math.max(...some.map(far)),
				extent: Math.sqrt(some.reduce((sum, { shape }) => sum + shape.part, 0))
			};
			for (const p of some) joined.set(p, of);
		}
	}
	return joined;
}
