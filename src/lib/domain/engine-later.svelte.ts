/**
 * Conversions across time (engine.ts), loaded with the history: nothing on the first page needs them
 * before (docs/spec.md N1). Reactive: what converted at today's rates is worked out again.
 */
class EngineLater {
	#module = $state.raw<typeof import('./engine.js')>();

	get in(): typeof import('./engine.js') | undefined {
		return this.#module;
	}

	async load(): Promise<void> {
		this.#module ??= await import('./engine.js');
	}
}

export const engine = new EngineLater();
