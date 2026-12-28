// In place of `devalue` in the browser (leave-out.ts): what a history entry keeps, as JSON.

/** @param {unknown} state */
export const stringify = (state) => JSON.stringify(state);

/**
 * Also reads what `devalue` wrote, for a tab open since before 2026-12-28: a list of every value,
 * the state first, each naming those it holds by their place in the list. The state itself is never a list.
 * @param {string} text
 */
export function parse(text) {
	const read = JSON.parse(text);
	if (!Array.isArray(read)) return read;
	/** @type {(i: number) => unknown} */
	const at = (i) => {
		const v = read[i];
		if (Array.isArray(v)) return v.map(at);
		if (v && typeof v === 'object')
			return Object.fromEntries(Object.entries(v).map(([k, j]) => [k, at(j)]));
		return v;
	};
	return at(0);
}

export class DevalueError extends Error {}
