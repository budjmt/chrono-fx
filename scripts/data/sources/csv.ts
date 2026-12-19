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
