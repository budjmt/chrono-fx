import {
	geoEqualEarth,
	geoMercator,
	geoOrthographic,
	type GeoProjection,
	type GeoStream
} from 'd3-geo';
import { geoRobinson } from 'd3-geo-projection';
import type { MapProjection } from '#lib/stores/prefs.svelte.js';

export const PROJECTIONS: {
	id: MapProjection;
	label: string;
	hint: string;
	make: () => GeoProjection;
}[] = [
	{
		id: 'equal-earth',
		label: 'Equal Earth',
		hint: 'Every country at its true relative size',
		make: geoEqualEarth
	},
	{ id: 'globe', label: 'Globe', hint: 'Drag to turn it', make: geoOrthographic },
	{
		id: 'robinson',
		label: 'Robinson',
		hint: 'A compromise between size and shape, common in atlases',
		make: geoRobinson
	},
	{
		id: 'mercator',
		label: 'Mercator',
		hint: 'True shapes up close; far too large near the poles',
		make: geoMercator
	}
];

/**
 * A flat map without the cut d3 makes along the date line: the border files are cut there already,
 * and looking for it took a third of the time a drawing takes. Not for a map that is turned.
 */
export function uncut(projection: GeoProjection): GeoProjection {
	return projection.preclip((stream) =>
		Object.assign(Object.create(stream) as GeoStream, {
			/** The edge of the world, as d3's own cut has it. */
			sphere() {
				const [x, y] = [Math.PI, Math.PI / 2];
				stream.polygonStart();
				stream.lineStart();
				for (const [a, b] of [
					[-x, y],
					[0, y],
					[x, y],
					[x, 0],
					[x, -y],
					[0, -y],
					[-x, -y],
					[-x, 0]
				] as const)
					stream.point(a, b);
				stream.lineEnd();
				stream.polygonEnd();
			}
		})
	);
}

/** A flat map around the middle, of a given scale, with nothing cut off. */
export const projectionAhead = (kind: MapProjection, scale: number): GeoProjection =>
	uncut(PROJECTIONS.find((p) => p.id === kind)!.make())
		.scale(scale)
		.translate([0, 0])
		.precision(0.5)
		.postclip((stream) => stream);
