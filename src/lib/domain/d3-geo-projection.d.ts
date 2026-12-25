/** The one projection used from a package that has no types of its own. */
declare module 'd3-geo-projection' {
	import type { GeoProjection } from 'd3-geo';
	export function geoRobinson(): GeoProjection;
}
