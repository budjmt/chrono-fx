import { geoEqualEarth, geoMercator, geoOrthographic, type GeoProjection } from 'd3-geo';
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
