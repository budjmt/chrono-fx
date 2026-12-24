/** Runs `f` once the browser has nothing more pressing to do. Returns what cancels it. */
export function whenIdle(f: () => void): () => void {
	if (typeof requestIdleCallback === 'function') {
		const id = requestIdleCallback(f);
		return () => cancelIdleCallback(id);
	}
	const id = setTimeout(f, 1500);
	return () => clearTimeout(id);
}

/** Likewise, to await: between pieces of work, so that none of them holds up a tap. */
export const idle = () => new Promise<void>((done) => whenIdle(done));
