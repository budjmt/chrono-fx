/**
 * Minimal .xlsx reader: first worksheet → rows of cell values keyed by column letter.
 * Enough for the Clio Infra files (shared strings + numbers); not a general parser.
 */
import { fileURLToPath } from 'node:url';
import { inflateRawSync } from 'node:zlib';
import { cachedParsed } from './fetch.js';

function unzip(buf: Buffer): Map<string, Buffer> {
	// Locate the end-of-central-directory record, then walk the central directory.
	let eocd = buf.length - 22;
	while (eocd >= 0 && buf.readUInt32LE(eocd) !== 0x06054b50) eocd--;
	if (eocd < 0) throw new Error('Not a zip file');
	const count = buf.readUInt16LE(eocd + 10);
	let p = buf.readUInt32LE(eocd + 16);
	const files = new Map<string, Buffer>();
	for (let i = 0; i < count; i++) {
		const method = buf.readUInt16LE(p + 10);
		const size = buf.readUInt32LE(p + 20);
		const nameLen = buf.readUInt16LE(p + 28);
		const extraLen = buf.readUInt16LE(p + 30);
		const commentLen = buf.readUInt16LE(p + 32);
		const local = buf.readUInt32LE(p + 42);
		const name = buf.toString('utf8', p + 46, p + 46 + nameLen);
		const dataStart = local + 30 + buf.readUInt16LE(local + 26) + buf.readUInt16LE(local + 28);
		const raw = buf.subarray(dataStart, dataStart + size);
		files.set(name, method === 8 ? inflateRawSync(raw) : Buffer.from(raw));
		p += 46 + nameLen + extraLen + commentLen;
	}
	return files;
}

const decode = (s: string) =>
	s
		.replace(/&lt;/g, '<')
		.replace(/&gt;/g, '>')
		.replace(/&quot;/g, '"')
		.replace(/&apos;/g, "'")
		.replace(/&amp;/g, '&');

export type Row = Record<string, string>;

export const readFirstSheet = (buf: Buffer): Row[] => readSheets(buf, 1)[0]!;

/** The first `most` sheets of a downloaded workbook, kept once read (fetch.ts cachedParsed). */
export const cachedSheets = (name: string, url: string, most = Infinity): Promise<Row[][]> =>
	cachedParsed(name, url, fileURLToPath(import.meta.url), `${most}`, (file) =>
		readSheets(file, most)
	);

/** The first `most` sheets, in file order. */
export function readSheets(buf: Buffer, most = Infinity): Row[][] {
	const files = unzip(buf);
	const shared: string[] = [];
	const ss = files.get('xl/sharedStrings.xml')?.toString('utf8');
	if (ss) {
		for (const si of ss.matchAll(/<si>([\s\S]*?)<\/si>/g)) {
			shared.push(
				decode([...si[1]!.matchAll(/<t[^>]*>([\s\S]*?)<\/t>/g)].map((m) => m[1]).join(''))
			);
		}
	}
	const names = [...files.keys()].filter((n) => /^xl\/worksheets\/sheet\d+\.xml$/.test(n)).sort();
	if (!names.length) throw new Error('No worksheet');
	return names.slice(0, most).map((n) => readRows(files.get(n)!.toString('utf8'), shared));
}

function readRows(xml: string, shared: readonly string[]): Row[] {
	const rows: Row[] = [];
	for (const r of xml.matchAll(/<row[^>]*>([\s\S]*?)<\/row>/g)) {
		const row: Row = {};
		for (const c of r[1]!.matchAll(/<c r="([A-Z]+)\d+"([^>]*?)(?:\/>|>([\s\S]*?)<\/c>)/g)) {
			const v = c[3]?.match(/<v>([\s\S]*?)<\/v>/)?.[1];
			if (v === undefined) continue;
			row[c[1]!] = / t="s"/.test(c[2]!) ? (shared[Number(v)] ?? '') : decode(v);
		}
		rows.push(row);
	}
	return rows;
}
