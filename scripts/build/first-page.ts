/**
 * One script for all that the first page imports outright (docs/spec.md N1). Left alone, the
 * bundler makes a file of each set of modules that other parts share too: nearly thirty, which
 * the page needs all at once, and which compress worse apart. What the page loads later keeps its
 * own files.
 *
 * SvelteKit sets its version and base path before it fetches the page, so what does that (STARTS)
 * stays apart: in the page's file, all the rest would run first, and find neither.
 */
const STARTS = /\/runtime\/client\/payload\.js$|vite\/preload-helper/;
const PAGE = '/src/routes/+page.svelte';

interface Graph {
	getModuleInfo(id: string): { importedIds: readonly string[] } | null;
}

/** Whether `id` is the page, or something it imports, directly or through others. */
function firstPage() {
	let known: { graph: Graph; ids: Set<string> } | undefined;
	return (id: string, graph: Graph): string | null => {
		if (known?.graph !== graph) known = { graph, ids: new Set() };
		const { ids } = known;
		if (!ids.size) {
			const todo = [`${process.cwd()}${PAGE}`];
			for (let next = todo.pop(); next !== undefined; next = todo.pop()) {
				if (ids.has(next)) continue;
				ids.add(next);
				todo.push(...(graph.getModuleInfo(next)?.importedIds ?? []));
			}
		}
		return ids.has(id) ? 'first-page' : null;
	};
}

export const firstPageGroups = [
	{ name: 'start', test: STARTS, priority: 1 },
	{ name: firstPage() }
];
