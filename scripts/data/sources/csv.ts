/** CSV files: a reader, and the downloaded ones kept once read. */
import { fileURLToPath } from 'node:url';
import { cachedParsed } from './fetch.js';

/**
 * Rows of a CSV file, by column name: quoted fields may hold commas, line breaks and doubled quotes.
 * Given `columns`, only those are kept (the IMF's files have 41, of which three are used), and one
 * the file lacks is an error. The sources' files come to about 90 MB, so cells are cut whole from
 * the text, not built up by the character.
 */
export function parseCsv<C extends string = string>(
	text: string,
	columns?: readonly C[]
): Record<C, string>[] {
	const rows: Record<C, string>[] = [];
	/** Where the next cell starts, and whether the last one read ended its row. */
	let at = 0;
	let ended = false;
	const cell = (keep: boolean): string => {
		const start = at;
		/** What comes before `from`, once a quote has been met. */
		let before = '';
		let from = start;
		for (; at < text.length; at++) {
			const ch = text.charCodeAt(at);
			if (ch === COMMA || ch === LF || ch === CR) break;
			if (ch !== QUOTE) continue;
			before += text.slice(from, at);
			let close = text.indexOf('"', at + 1);
			from = at + 1;
			while (close >= 0 && text.charCodeAt(close + 1) === QUOTE) {
				before += text.slice(from, close + 1);
				from = close + 2;
				close = text.indexOf('"', from);
			}
			if (close < 0) close = text.length;
			before += text.slice(from, close);
			at = close;
			from = close + 1;
		}
		const value = keep ? before + text.slice(from, at) : '';
		ended = text.charCodeAt(at) !== COMMA;
		// A line may end in CR, LF or both.
		at += text.charCodeAt(at) === CR && text.charCodeAt(at + 1) === LF ? 2 : 1;
		return value;
	};

	const head: string[] = [];
	do head.push(cell(true));
	while (!ended);
	for (const c of columns ?? [])
		if (!head.includes(c)) throw new Error(`The CSV file has no column ${c}`);
	const names = head.map((h) => (!columns || columns.includes(h as C) ? (h as C) : undefined));

	while (at < text.length) {
		const row = {} as Record<C, string>;
		let n = 0;
		do {
			const name = names[n++];
			const value = cell(name !== undefined);
			if (name !== undefined) row[name] = value;
		} while (!ended);
		// A blank line.
		if (n === 1 && names.length > 1) continue;
		for (; n < names.length; n++) if (names[n] !== undefined) row[names[n]!] = '';
		rows.push(row);
	}
	return rows;
}

const [COMMA, QUOTE, LF, CR] = [44, 34, 10, 13];

/** Rows made in this run: several series read the same file. */
const tables = new Map<string, Promise<Record<string, string>[]>>();

/**
 * `columns` of a downloaded CSV file, kept once read (fetch.ts cachedParsed): by column, which is
 * smaller and quicker to read back than by row. The rows are shared: not to be changed.
 */
export function cachedCsv<C extends string>(
	name: string,
	url: string,
	columns: readonly C[],
	headers?: Record<string, string>,
	encoding: 'utf8' | 'latin1' = 'utf8'
): Promise<readonly Readonly<Record<C, string>>[]> {
	const how = `${encoding} ${columns.join()}`;
	const read = async () => {
		const kept = await cachedParsed(
			name,
			url,
			fileURLToPath(import.meta.url),
			how,
			(file) => {
				const rows = parseCsv(file.toString(encoding), columns);
				return columns.map((c) => pack(rows.map((r) => r[c])));
			},
			headers
		);
		const rows: Record<string, string>[] = [];
		const { length } = kept[0]!.at ?? kept[0]!.values;
		for (let i = 0; i < length; i++) {
			const row: Record<string, string> = {};
			for (let k = 0; k < columns.length; k++) {
				const { values, at } = kept[k]!;
				row[columns[k]!] = values[at ? at[i]! : i]!;
			}
			rows.push(row);
		}
		return rows;
	};
	const id = `${name} ${how}`;
	let rows = tables.get(id);
	if (!rows) tables.set(id, (rows = read()));
	return rows as Promise<Record<C, string>[]>;
}

/** A column's cells; where most repeat others (a country's code), each once, and which is where. */
interface Packed {
	values: string[];
	at?: number[];
}
function pack(cells: string[]): Packed {
	const places = new Map<string, number>();
	for (const c of cells) if (!places.has(c)) places.set(c, places.size);
	if (places.size > cells.length / 2) return { values: cells };
	return { values: [...places.keys()], at: cells.map((c) => places.get(c)!) };
}
