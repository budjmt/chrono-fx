/**
 * The sea ice of the Arctic, for the map to show the ocean as it was (docs/spec.md §4.6, W3): where there was
 * ice in half of a decade's Septembers or more, the month with the least of it. From 1850 by Walsh et al.'s
 * reconstruction from ships' logs, charts and, from 1979, satellites (NSIDC G10010); after its last
 * year by NSIDC's Sea Ice Index. Nothing gives its edge before 1850.
 */
import { contours } from 'd3-contour';
import type { MultiPolygon, Position } from 'geojson';
import type { Year } from '../../src/lib/domain/types.js';

/** The reconstruction's grid, cut at 50° N: quarters of a degree, from the pole down and 0° east. */
export const COLUMNS = 1440;
export const ROWS = 160;
const STEP = 0.25;
/** Percent of a cell under ice for it to count, as NSIDC's extent does. */
const ICE = 15;
/** What the grid has for land. */
const LAND = 120;
/** A smaller patch, in square degrees, isn't drawn. */
const LEAST = 6;

/** A September: the percent of ice in each cell, or `LAND`. */
export type September = Uint8Array;

/** NSIDC's north polar stereographic grid: Hughes 1980, true at 70° N, 45° W pointing down. */
const RADIUS = 6378273;
const E = Math.sqrt(1 - (1 - 1 / 298.279411123064) ** 2);
const conformal = (lat: number) =>
	Math.tan(Math.PI / 4 - lat / 2) * ((1 + E * Math.sin(lat)) / (1 - E * Math.sin(lat))) ** (E / 2);
const TRUE_AT = (70 * Math.PI) / 180;
const SCALE =
	(RADIUS * Math.cos(TRUE_AT)) / Math.sqrt(1 - (E * Math.sin(TRUE_AT)) ** 2) / conformal(TRUE_AT);

/** Degrees to metres on that grid. */
export function toPolar(lon: number, lat: number): [x: number, y: number] {
	const from = SCALE * conformal((lat * Math.PI) / 180);
	const turn = ((lon + 45) * Math.PI) / 180;
	return [from * Math.sin(turn), -from * Math.cos(turn)];
}

/** A September of the Sea Ice Index, whose rings are in metres, on the reconstruction's grid. */
export function gridded(rings: Position[][], land: September): September {
	const out = new Uint8Array(land.length);
	const boxes = rings.map((ring) => {
		const ys = ring.map(([, y]) => y!);
		return { ring, low: Math.min(...ys), high: Math.max(...ys) };
	});
	for (let row = 0; row < ROWS; row++)
		for (let column = 0; column < COLUMNS; column++) {
			const i = row * COLUMNS + column;
			if (land[i] === LAND) {
				out[i] = LAND;
				continue;
			}
			const [x, y] = toPolar((column + 0.5) * STEP, 90 - (row + 0.5) * STEP);
			let odd = false;
			for (const { ring, low, high } of boxes) {
				if (y < low || y > high) continue;
				for (let a = 0, b = ring.length - 1; a < ring.length; b = a++) {
					const [[xa, ya], [xb, yb]] = [ring[a] as [number, number], ring[b] as [number, number]];
					if (ya > y !== yb > y && x < ((xb - xa) * (y - ya)) / (yb - ya) + xa) odd = !odd;
				}
			}
			out[i] = odd ? 100 : 0;
		}
	return out;
}

/** The cells beside one: round the world, but not over the pole. */
const beside = (i: number) => {
	const [row, column] = [Math.floor(i / COLUMNS), i % COLUMNS];
	const at = (r: number, c: number) => r * COLUMNS + ((c + COLUMNS) % COLUMNS);
	return [
		at(row, column - 1),
		at(row, column + 1),
		...(row > 0 ? [at(row - 1, column)] : []),
		...(row < ROWS - 1 ? [at(row + 1, column)] : [])
	];
};

/** Where ice was in half of these Septembers or more. On the plate it is a strip along the top. */
export function usualIce(years: September[]): MultiPolygon {
	const land = years[0]!;
	let share = new Float64Array(land.length);
	for (const year of years)
		year.forEach((v, i) => {
			if (v !== LAND && v >= ICE) share[i]! += 1 / years.length;
		});
	// Land takes on the sea around it, so that the edge runs on under it, where it isn't seen.
	const known = new Uint8Array(land.map((v) => +(v !== LAND)));
	for (let left = known.filter((k) => !k).length; left > 0;) {
		const found: [number, number][] = [];
		known.forEach((k, i) => {
			if (k) return;
			const near = beside(i).filter((n) => known[n]);
			if (near.length) found.push([i, near.reduce((sum, n) => sum + share[n]!, 0) / near.length]);
		});
		if (!found.length) break;
		for (const [i, v] of found) [share[i], known[i]] = [v, 1];
		left -= found.length;
	}
	for (let pass = 0; pass < 3; pass++)
		share = share.map((v, i) => {
			const near = beside(i);
			return (v + near.reduce((sum, n) => sum + share[n]!, 0)) / (near.length + 1);
		});
	// A column more on either side and a row more on top, for the shape to reach the edges of the map.
	const [width, height] = [COLUMNS + 2, ROWS + 1];
	const values = Array.from({ length: width * height }, (_, i) => {
		const [row, column] = [Math.max(0, Math.floor(i / width) - 1), (i % width) - 1];
		return share[row * COLUMNS + ((column + COLUMNS / 2 + COLUMNS) % COLUMNS)]!;
	});
	const [shape] = contours().size([width, height]).thresholds([0.5])(values);
	const place = ([x, y]: Position): Position => [
		Math.min(180, Math.max(-180, (x! - 1) * STEP - 180)),
		Math.min(90, 90 - (y! - 1) * STEP)
	];
	const area = (ring: Position[]) =>
		Math.abs(
			ring.reduce((sum, [x, y], i) => {
				const [nx, ny] = ring[(i + 1) % ring.length]!;
				return sum + x! * ny! - nx! * y!;
			}, 0)
		) / 2;
	return {
		type: 'MultiPolygon',
		coordinates: shape!.coordinates
			.map((rings) =>
				rings
					.map((ring) =>
						ring.map(place).filter(([x, y], i, all) => {
							const last = all[i - 1];
							return !last || last[0] !== x || last[1] !== y;
						})
					)
					.filter((ring) => ring.length > 3 && area(ring) > LEAST)
			)
			.filter((rings) => rings.length)
	};
}

export interface Decade {
	from: Year;
	to: Year;
	shape: MultiPolygon;
}

/** By decade, the last to the last year there is. */
export function iceByDecade(septembers: Map<Year, September>): Decade[] {
	return [...Map.groupBy(septembers, ([year]) => Math.floor(year / 10) * 10)]
		.toSorted(([a], [b]) => a - b)
		.map(([from, years]) => ({ from, to: from + 9, shape: usualIce(years.map(([, s]) => s)) }));
}
