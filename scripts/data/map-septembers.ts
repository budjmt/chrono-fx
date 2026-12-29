/** The Arctic's sea ice each September, from the files of the National Snow and Ice Data Center. */
import h5wasm, { type Dataset } from 'h5wasm/node';
import type { Year } from '../../src/lib/domain/types.js';
import { COLUMNS, gridded, iceByDecade, ROWS, type Decade, type September } from './map-ice.js';
import { readShapefile } from './shapefile.js';

/** Every September from 1850, on one grid. */
export async function septembers(
	/** The reconstruction, unzipped. */
	path: string,
	/** The Sea Ice Index's shapefile of each later year. */
	later: [Year, Buffer][]
): Promise<Map<Year, September>> {
	await h5wasm.ready;
	const ice = new h5wasm.File(path, 'r').get('seaice_conc') as Dataset;
	const out = new Map<Year, September>();
	for (let month = 8; month < ice.shape![0]!; month += 12)
		out.set(
			1850 + (month - 8) / 12,
			ice.slice([
				[month, month + 1],
				[0, ROWS],
				[0, COLUMNS]
			]) as September
		);
	const land = out.get(1850)!;
	for (const [year, zip] of later) {
		const rings = readShapefile(zip).flatMap((r) => r.parts);
		out.set(year, gridded(rings, land));
	}
	return out;
}

/** Its usual extent, decade by decade. */
export const iceOf = async (path: string, later: [Year, Buffer][]): Promise<Decade[]> =>
	iceByDecade(await septembers(path, later));
