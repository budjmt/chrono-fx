/** What drawing a border file needs worked out, so that the browser needn't (borders.ts reads it). */
import { presimplify } from 'topojson-simplify';
import type { GeometryCollection, Topology } from 'topojson-specification';
import {
	DETAILS,
	Levels,
	shapesOf,
	type BorderFile,
	type BorderProps
} from '../../src/lib/components/CurrencyMap/borders.js';

/** The first level of detail each point is drawn at, a digit for each, arc after arc. */
export function detailOf(topology: Topology): string {
	const weighed = presimplify(topology as never) as unknown as Topology;
	return weighed.arcs
		.flatMap((arc) =>
			arc.map((point) => {
				const level = DETAILS.findIndex((d) => point[2]! >= d);
				return level < 0 ? DETAILS.length : level;
			})
		)
		.join('');
}

export const withDetail = (topology: Topology): BorderFile => ({
	...topology,
	detail: detailOf(topology)
});

/**
 * Each shape's area, middle and box as well. For today's borders, all drawn as the map opens; the
 * other files hold thousands of shapes, of which one year needs few.
 */
export function withMeasures(topology: Topology): BorderFile {
	const file = withDetail(topology);
	const levels = new Levels(file);
	const round = (n: number, to: (n: number) => number) => to(n * 1000) / 1000;
	for (const [layer, object] of Object.entries(file.objects)) {
		const shapes = shapesOf(levels, layer, 't');
		(object as GeometryCollection<BorderProps>).geometries.forEach((g, i) => {
			const { area, part, centre, box } = shapes[i]!;
			Object.assign(g.properties!, {
				area: +area.toPrecision(5),
				part: +part.toPrecision(3),
				at: centre.map((n) => round(n, Math.round)),
				// Outwards, so that nothing is left out of view.
				box: box.map((n, k) => round(n, k < 2 ? Math.floor : Math.ceil))
			});
		});
	}
	return file;
}
