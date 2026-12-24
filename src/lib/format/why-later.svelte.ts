/**
 * Why a result has its rating (why.ts), loaded after the page: only flyouts say it (docs/spec.md
 * N1). Reactive: no reasons until it is in, then what asked is drawn again.
 */
import type { ConversionResult } from '#lib/domain/types.js';
import type { Reason, WhyContext } from './why.js';

class WhyLater {
	#module = $state.raw<typeof import('./why.js')>();

	resultSummary(r: ConversionResult, ctx: WhyContext): Reason[] {
		return this.#module?.resultSummary(r, ctx) ?? [];
	}

	async load(): Promise<void> {
		this.#module ??= await import('./why.js');
	}
}

export const whyLater = new WhyLater();
