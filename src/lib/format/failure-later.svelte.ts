/**
 * What is said of a conversion that can't be computed (failure.ts), and of a link that can't be used
 * (link-problem.ts), loaded after the page: most first ones can be (docs/spec.md N1). Reactive: “Loading…” until it is in, then what asked
 * is drawn again.
 */
import type { ConversionFailure } from '#lib/domain/types.js';
import type { FailureContext } from './failure.js';
import type { LinkProblem } from './summary.js';

class FailureLater {
	#module = $state.raw<typeof import('./failure.js')>();
	#links = $state.raw<typeof import('./link-problem.js')>();

	describe(f: ConversionFailure, ctx: FailureContext): string {
		if (this.#module) return this.#module.describeFailure(f, ctx);
		// Asked for before its turn.
		void this.load().catch(() => {});
		return 'Loading…';
	}

	/** Undefined until it can be said. */
	linkProblem(p: LinkProblem, shown: { from: string; to: string }): string | undefined {
		if (this.#links) return this.#links.describeLinkProblem(p, shown);
		void this.load().catch(() => {});
		return undefined;
	}

	async load(): Promise<void> {
		this.#links ??= await import('./link-problem.js');
		this.#module ??= await import('./failure.js');
	}
}

export const failureLater = new FailureLater();
