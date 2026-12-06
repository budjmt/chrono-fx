import { untrack } from 'svelte';
import { goto } from '$app/navigation';
import { page } from '$app/state';

/**
 * Steps inside a popup that the browser's Back undoes, as a phone's back gesture is expected
 * to: closing the currency list, or going from one currency's details back to the last. Each
 * step is a history entry of its own with the page's URL unchanged (shallow routing), named in
 * the entry's state.
 */

const stack = (): string[] => page.state.layers ?? [];

/**
 * Adding and removing entries are both asynchronous, and one started before the last is done
 * would act on the wrong entry: they take turns.
 */
let queue: Promise<unknown> = Promise.resolve();
let pending = 0;
function next(f: () => Promise<unknown> | void) {
	// While the history is changing: a marker for tests that load another page next.
	if (pending++ === 0) document.documentElement.dataset.historyBusy = 'true';
	queue = queue
		.then(f)
		.catch(() => {})
		.finally(() => {
			if (--pending === 0) delete document.documentElement.dataset.historyBusy;
		});
	return queue;
}

/**
 * Another change to the history, in turn with the popups' own: a list closed just before would
 * otherwise step Back over it (the link "Copy link" writes, after picking a currency).
 */
export const inTurn = (f: () => Promise<unknown>) => next(f);

/** Back by `n` entries, settled once the router has applied the earlier entry's state. */
function back(n: number) {
	return new Promise<void>((resolve) => {
		const before = page.state;
		let tries = 0;
		const check = () =>
			page.state !== before || ++tries > 50 ? resolve() : void setTimeout(check, 10);
		addEventListener('popstate', () => setTimeout(check), { once: true });
		history.go(-n);
	});
}

export class Layer {
	/** This popup's entries in the current history entry's state. */
	readonly depth = $derived(stack().filter((k) => k === this.key).length);
	/** Entries this popup has added and not taken off itself. */
	#pushed = 0;

	/**
	 * @param onback Called when Back leaves fewer of this popup's entries than it added, with how
	 *   many remain.
	 */
	constructor(
		readonly key: string,
		onback: (depth: number) => void
	) {
		$effect(() => {
			const d = this.depth;
			untrack(() => {
				if (d >= this.#pushed) return;
				this.#pushed = d;
				onback(d);
			});
		});
	}

	/** A step Back should undo, if it is `still` taken by the time earlier ones are done. */
	push(still = () => true) {
		return next(async () => {
			if (!still()) return;
			// Same URL: a new entry with this step in its state.
			// eslint-disable-next-line svelte/no-navigation-without-resolve
			await goto(location.href, {
				shallow: true,
				state: { ...page.state, layers: [...stack(), this.key] }
			});
			this.#pushed++;
		});
	}

	/** Steps undone in the popup itself (its own Back button, or closing): off the history too. */
	pop(count?: number) {
		return next(() => {
			const n = Math.min(count ?? this.#pushed, this.#pushed);
			if (n <= 0) return;
			this.#pushed -= n;
			// Only entries of its own, on top: anything after them is left as it is.
			const top = stack().slice(-n);
			if (top.length === n && top.every((k) => k === this.key)) return back(n);
		});
	}
}
