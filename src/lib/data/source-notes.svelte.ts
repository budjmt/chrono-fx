/**
 * What each source is used for (source-context.ts), loaded after the page: it is long, and only
 * flyouts and the Sources panel show it (docs/spec.md N1). Reactive: what reads it before it is in
 * is drawn again once it is.
 */
import type { SourceId } from '#lib/domain/types.js';
import type { CONTEXT } from './source-context.js';

class SourceNotes {
	#all = $state.raw<typeof CONTEXT>();

	of(id: SourceId): (typeof CONTEXT)[SourceId] | undefined {
		return this.#all?.[id];
	}

	/** Whether the Sources panel lists it by itself: taken to, until the notes are in. */
	lists(id: SourceId): boolean {
		return !this.#all || !!this.#all[id];
	}

	async load(): Promise<void> {
		this.#all ??= (await import('./source-context.js')).CONTEXT;
	}
}

export const sourceNotes = new SourceNotes();
