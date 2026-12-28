/**
 * Edges the way the map reads them: a coast is an edge that only one shape has, so two neighbours have
 * to have the very same one, or their border is drawn as a shore.
 */
import type { MultiPolygon, Position } from 'geojson';
import type { GeometryCollection, Topology } from 'topojson-specification';

const same = (a: Position, b: Position) => a[0] === b[0] && a[1] === b[1];

/**
 * A shape whose rings all end where they start. Cutting a part out of a larger shape leaves the old
 * edge and the new one as two pieces, which can run opposite ways: Morocco's border with Western
 * Sahara was a ring of its own, of no area, and drawn as a coast (the user, 2026-12-27).
 */
export function closed(shape: MultiPolygon): MultiPolygon {
	const whole = (rings: Position[][]): Position[][] => {
		const done: Position[][] = [];
		const open = rings.filter((ring) => !same(ring[0]!, ring.at(-1)!) || !done.push(ring));
		for (let ring = open.shift(); ring; ring = open.shift()) {
			while (!same(ring[0]!, ring.at(-1)!)) {
				const end: Position = ring.at(-1)!;
				const next = open.findIndex((o) => same(o[0]!, end) || same(o.at(-1)!, end));
				if (next < 0) throw new Error(`a ring that ends at ${end.join(', ')} has no way back`);
				const [piece] = open.splice(next, 1);
				ring = [...ring, ...(same(piece![0]!, end) ? piece! : piece!.toReversed()).slice(1)];
			}
			done.push(ring);
		}
		return done;
	};
	return { type: 'MultiPolygon', coordinates: shape.coordinates.map(whole) };
}

/**
 * Edges that have become the same by simplifying, as one: the border between Sudan and Bir Tawil has
 * a point more on one side at its source, and without it the two sides were still two edges.
 */
export function shared(topo: Topology): Topology {
	const arcs: Topology['arcs'] = [];
	const known = new Map<string, number>();
	const at = topo.arcs.map((arc) => {
		let [x, y] = [0, 0];
		const points = arc.map(([dx, dy]) => [(x += dx!), (y += dy!)].join());
		const found = known.get(points.join(' '));
		if (found !== undefined) return found;
		const index = arcs.push(arc) - 1;
		known.set(points.toReversed().join(' '), ~index);
		known.set(points.join(' '), index);
		return index;
	});
	const moved = (a: unknown): unknown =>
		typeof a === 'number' ? (a < 0 ? ~at[~a]! : at[a]) : (a as unknown[]).map(moved);
	for (const object of Object.values(topo.objects))
		for (const g of (object as GeometryCollection).geometries as { arcs?: unknown }[])
			if (g.arcs) g.arcs = moved(g.arcs);
	return { ...topo, arcs };
}
