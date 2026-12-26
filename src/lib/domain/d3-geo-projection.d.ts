/** The projections used from a package that has no types of its own. */
declare module 'd3-geo-projection' {
	import type { GeoProjection } from 'd3-geo';
	export function geoRobinson(): GeoProjection;
	export function geoMollweide(): GeoProjection;
	export function geoWinkel3(): GeoProjection;
	export function geoCylindricalEqualArea(): GeoProjection & {
		parallel(degrees: number): GeoProjection;
	};
}
