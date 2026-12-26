/**
 * The sea ice of the Arctic, for the map to show the ocean as it is (docs/spec.md §4.6, W3): its edge in a
 * typical September, when there is least of it, 1981–2010 (NSIDC, Sea Ice Index). The same in every
 * year of the map: no source has its edge for the years before satellites.
 */
import type { Polygon, Position } from 'geojson';

/** NSIDC's north polar stereographic grid: Hughes 1980, true at 70° N, 45° W pointing down. */
const RADIUS = 6378273;
const E = Math.sqrt(1 - (1 - 1 / 298.279411123064) ** 2);
const conformal = (lat: number) =>
	Math.tan(Math.PI / 4 - lat / 2) * ((1 + E * Math.sin(lat)) / (1 - E * Math.sin(lat))) ** (E / 2);

/** Metres on that grid to degrees. */
export function fromPolar([x, y]: Position): [lon: number, lat: number] {
	const at = (70 * Math.PI) / 180;
	const scale = Math.cos(at) / Math.sqrt(1 - (E * Math.sin(at)) ** 2) / conformal(at);
	const t = Math.hypot(x!, y!) / (RADIUS * scale);
	let lat = Math.PI / 2 - 2 * Math.atan(t);
	for (let i = 0; i < 8; i++)
		lat =
			Math.PI / 2 -
			2 * Math.atan(t * ((1 - E * Math.sin(lat)) / (1 + E * Math.sin(lat))) ** (E / 2));
	const lon = -45 + (Math.atan2(x!, -y!) * 180) / Math.PI;
	return [((lon + 540) % 360) - 180, (lat * 180) / Math.PI];
}

/**
 * All within the ice's edge. The source gives the edge as lines from shore to shore; they are joined
 * across the land between, which is drawn over the ice. On the plate it is a strip along the top.
 */
export function iceWithin(edge: Position[][]): Polygon {
	const parts = edge
		.map((line) => line.map(fromPolar))
		// A bay of the Canadian mainland, apart from the rest.
		.filter((line) => Math.max(...line.map(([, lat]) => lat)) > 70.5)
		.map((line) => {
			const east = line.at(-1)![0] - line[0]![0];
			return (Math.abs(east) > 180 ? -east : east) < 0 ? line.toReversed() : line;
		});
	/** From the date line eastwards: the line that crosses it is cut there. */
	const pieces: Position[][] = [];
	for (const line of parts) {
		const cut = line.findIndex(([lon], i) => i > 0 && Math.abs(lon - line[i - 1]![0]) > 180);
		if (cut < 0) pieces.push(line);
		else {
			const [[a, south], [b, north]] = [line[cut - 1]!, line[cut]!];
			const lat = south + ((north - south) * (180 - a)) / (b + 360 - a);
			pieces.push([...line.slice(0, cut), [180, lat]], [[-180, lat], ...line.slice(cut)]);
		}
	}
	const south = pieces.toSorted((a, b) => a[0]![0]! - b[0]![0]!).flat();
	if (south[0]![0] !== -180 || south.at(-1)![0] !== 180)
		throw new Error('the edge of the ice does not go round the pole');
	return { type: 'Polygon', coordinates: [[...south, [180, 90], [-180, 90], south[0]!]] };
}
