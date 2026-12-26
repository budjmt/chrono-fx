/** Reads what the map needs of a zipped ESRI shapefile: its records' lines or rings, and their columns. */
import { inflateRawSync } from 'node:zlib';
import type { Position } from 'geojson';

export interface ShapeRecord {
	/** Rings of a polygon, outer ones clockwise and holes the other way, or the parts of a line. */
	parts: Position[][];
	props: Record<string, string>;
}

/** The files in a zip archive, by the end of their names. */
export function unzipped(zip: Buffer): (ending: string) => Buffer {
	const end = zip.lastIndexOf(Buffer.from([0x50, 0x4b, 5, 6]));
	// Counted back from the end: the Newberry Library's archives give the wrong place for their index.
	let entry = end - zip.readUInt32LE(end + 12);
	const files = new Map<string, () => Buffer>();
	for (let n = zip.readUInt16LE(end + 10); n > 0; n--) {
		const [method, size] = [zip.readUInt16LE(entry + 10), zip.readUInt32LE(entry + 20)];
		const [name, extra, comment] = [28, 30, 32].map((o) => zip.readUInt16LE(entry + o)) as [
			number,
			number,
			number
		];
		const at = zip.readUInt32LE(entry + 42);
		files.set(zip.toString('latin1', entry + 46, entry + 46 + name), () => {
			const body = at + 30 + zip.readUInt16LE(at + 26) + zip.readUInt16LE(at + 28);
			const packed = zip.subarray(body, body + size);
			return method ? inflateRawSync(packed) : packed;
		});
		entry += 46 + name + extra + comment;
	}
	return (ending) => {
		const found = [...files].find(([name]) => name.toLowerCase().endsWith(ending));
		if (!found) throw new Error(`no ${ending} in the archive`);
		return found[1]();
	};
}

function columns(dbf: Buffer): Record<string, string>[] {
	const [count, header, length] = [dbf.readUInt32LE(4), dbf.readUInt16LE(8), dbf.readUInt16LE(10)];
	const fields: [name: string, width: number][] = [];
	for (let i = 32; dbf[i] !== 13; i += 32)
		fields.push([dbf.toString('latin1', i, i + 11).split('\0')[0]!, dbf[i + 16]!]);
	return Array.from({ length: count }, (_, k) => {
		let at = header + k * length + 1;
		return Object.fromEntries(
			fields.map(([name, width]) => [name, dbf.toString('latin1', at, (at += width)).trim()])
		);
	});
}

export function readShapefile(zip: Buffer): ShapeRecord[] {
	const file = unzipped(zip);
	const [shp, props] = [file('.shp'), columns(file('.dbf'))];
	const out: ShapeRecord[] = [];
	for (let at = 100, k = 0; at < shp.length; k++) {
		const start = at + 8;
		at = start + shp.readInt32BE(at + 4) * 2;
		const type = shp.readInt32LE(start);
		if (type === 0) continue;
		if (type !== 3 && type !== 5) throw new Error(`a shapefile of type ${type}`);
		const [parts, points] = [shp.readInt32LE(start + 36), shp.readInt32LE(start + 40)];
		const from = Array.from({ length: parts }, (_, i) => shp.readInt32LE(start + 44 + 4 * i));
		const first = start + 44 + 4 * parts;
		out.push({
			props: props[k]!,
			parts: from.map((a, i) =>
				Array.from({ length: (from[i + 1] ?? points) - a }, (_, j) => [
					shp.readDoubleLE(first + 16 * (a + j)),
					shp.readDoubleLE(first + 16 * (a + j) + 8)
				])
			)
		});
	}
	return out;
}
