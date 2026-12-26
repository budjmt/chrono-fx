/**
 * What is said of a conversion that can't be computed (failure.ts), loaded after the page: the
 * first conversion can be (docs/spec.md N1). Reactive: “Loading…” until it is in, then what asked
 * is drawn again.
 */
import type { ConversionFailure } from '#lib/domain/types.js';
import type { FailureContext } from './failure.js';

class FailureLater {
	#module = $state.raw<typeof import('./failure.js')>();

	describe(f: ConversionFailure, ctx: FailureContext): string {
		if (this.#module) return this.#module.describeFailure(f, ctx);
		// Asked for before its turn.
		void this.load().catch(() => {});
		return 'Loading…';
	}

	async load(): Promise<void> {
		this.#module ??= await import('./failure.js');
	}
}

export const failureLater = new FailureLater();
