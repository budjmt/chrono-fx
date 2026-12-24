<script lang="ts">
	import { resolve } from '$app/paths';
	import { onMount } from 'svelte';
	import { SvelteSet } from 'svelte/reactivity';
	import { packs } from 'virtual:packs';
	import { DATA_CACHE, downloadFiles, storedFiles, type Pack, type PackFile } from './store.js';
	import { update } from './update.svelte.js';

	/** U8: what is kept for offline use, and downloading or removing it. Drawn while Settings is open. */
	let { locale }: { locale: string | undefined } = $props();

	const base = new URL(resolve('/'), location.href).href;
	const everyFile = packs.flatMap((p) => p.files);

	/** Whether this browser can: no service worker, or no storage, in some private windows. */
	let able = $state<boolean>();
	let stored = $state.raw<ReadonlySet<string>>(new Set());
	/** Optional packs the reader has ticked. */
	const ticked = new SvelteSet<string>();
	let running = $state<{ files: number; bytes: number; ofFiles: number; ofBytes: number }>();
	let message = $state<{ text: string; failed?: boolean }>();
	let abort: AbortController | undefined;

	async function look() {
		try {
			stored = await storedFiles(everyFile, base);
			able = !!navigator.serviceWorker?.controller;
		} catch {
			able = false;
		}
	}
	onMount(() => {
		void look();
		return () => abort?.abort();
	});

	const sum = (files: readonly PackFile[], of: 'bytes' | 'transfer') =>
		files.reduce((n, f) => n + f[of], 0);
	const size = (bytes: number) =>
		new Intl.NumberFormat(locale, {
			style: 'unit',
			unit: 'megabyte',
			maximumFractionDigits: bytes < 1e7 ? 1 : 0,
			// Nothing is "0 MB".
			minimumFractionDigits: 0
		}).format(Math.max(bytes / 1e6, 0.1));

	const missing = (p: Pack) => p.files.filter((f) => !stored.has(f.path));
	const wanted = $derived(
		packs.filter((p) => !p.optional || ticked.has(p.id)).flatMap((p) => missing(p))
	);
	const kept = $derived(everyFile.filter((f) => stored.has(f.path)));
	const status = (p: Pack) => {
		const left = missing(p);
		if (!left.length) return 'Kept';
		return left.length < p.files.length
			? `${p.files.length - left.length} of ${p.files.length} kept, ${size(sum(left, 'transfer'))} to download`
			: size(sum(left, 'transfer'));
	};

	const WHY = {
		network: 'Check your connection and try again.',
		full: 'There isn’t enough room for it in this browser.',
		outdated: 'ChronoFX has been updated: load the page again first.'
	};

	async function download() {
		const files = wanted;
		abort = new AbortController();
		const { signal } = abort;
		message = undefined;
		running = { files: 0, bytes: 0, ofFiles: files.length, ofBytes: sum(files, 'transfer') };
		// Asks the browser not to clear it when short of room. It may say no, and works the same.
		void navigator.storage?.persist?.().catch(() => false);
		try {
			const { failed, reason } = await downloadFiles(files, base, {
				signal,
				onfile: (f) => {
					if (!running) return;
					running.files++;
					running.bytes += f.transfer;
				}
			});
			if (reason === 'outdated') update.outdated = true;
			message = signal.aborted
				? { text: 'Stopped. What had arrived is kept.' }
				: failed.length
					? {
							failed: true,
							text: `${failed.length} of ${files.length} file${files.length === 1 ? '' : 's'} couldn’t be downloaded. ${WHY[reason ?? 'network']}`
						}
					: { text: 'Downloaded. This data now works offline.' };
		} catch {
			message = { failed: true, text: 'This browser refused to store the data.' };
		}
		running = undefined;
		await look();
	}

	async function remove() {
		const freed = size(sum(kept, 'bytes'));
		await caches.delete(DATA_CACHE).catch(() => false);
		await look();
		message = kept.length
			? { failed: true, text: 'The data couldn’t be removed.' }
			: { text: `Removed (${freed}). The converter itself still opens offline.` };
	}
</script>

<fieldset class="offline">
	<legend>Offline use</legend>
	{#if able === false}
		<p class="hint">
			This browser isn’t keeping the site for offline use. It may be a private window, or storage
			may be turned off. If this is your first visit, load the page again.
		</p>
	{:else if able}
		<p class="hint">
			The converter opens offline, with the last rates it fetched. Other data is kept once you have
			used it.
		</p>
		<ul>
			{#each packs as p (p.id)}
				<li>
					{#if p.optional && missing(p).length}
						<label>
							<input
								type="checkbox"
								checked={ticked.has(p.id)}
								disabled={!!running}
								onchange={(e) => (e.currentTarget.checked ? ticked.add(p.id) : ticked.delete(p.id))}
							/>
							{p.label}
						</label>
					{:else}<span>{p.label}</span>{/if}
					<span class="size" class:kept={!missing(p).length}>{status(p)}</span>
				</li>
			{/each}
		</ul>
		{#if running}
			<div class="progress">
				<progress
					max={running.ofBytes}
					value={running.bytes}
					aria-label="Downloading for offline use"
				></progress>
				<span>
					{running.files} of {running.ofFiles} file{running.ofFiles === 1 ? '' : 's'}, about
					{size(running.ofBytes)} in all
				</span>
				<button type="button" onclick={() => abort?.abort()}>Stop</button>
			</div>
		{:else}
			{#if wanted.length}
				<button type="button" onclick={download}>
					Download everything for offline use (about {size(sum(wanted, 'transfer'))})
				</button>
				<p class="hint">
					Takes {size(sum(wanted, 'bytes'))} on this device. Pictures from Wikimedia Commons always need
					a connection.
				</p>
			{/if}
			{#if kept.length}
				<button type="button" onclick={remove}>
					Remove offline data ({size(sum(kept, 'bytes'))})
				</button>
			{/if}
		{/if}
		{#if message}
			<p class="message" class:failed={message.failed} role="status">{message.text}</p>
		{/if}
	{/if}
</fieldset>

<style>
	fieldset {
		margin: 0;
		padding: 0;
		border: 0;
	}
	legend {
		margin-bottom: 0.4rem;
		padding: 0;
		font-size: 0.7rem;
		font-weight: 600;
		font-stretch: 85%;
		letter-spacing: 0.12em;
		text-transform: uppercase;
		color: var(--accent);
	}
	ul {
		margin: 0.5rem 0 0;
		padding: 0;
		list-style: none;
	}
	li {
		display: flex;
		flex-wrap: wrap;
		justify-content: space-between;
		gap: 0 1rem;
		padding: 0.3rem 0;
		border-bottom: 1px solid var(--border);
		font-size: 0.88rem;
	}
	label {
		display: flex;
		align-items: baseline;
		gap: 0.45rem;
		cursor: pointer;
	}
	input {
		margin: 0;
		accent-color: var(--accent);
	}
	.size {
		margin-left: auto;
		color: var(--text-muted);
		font-variant-numeric: tabular-nums;
	}
	.kept {
		font-weight: 600;
		color: var(--positive);
	}
	.hint {
		margin: 0.3rem 0 0;
		font-size: 0.8rem;
		color: var(--text-muted);
	}
	.progress {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		gap: 0.3rem 0.8rem;
		margin-top: 0.7rem;
		font-size: 0.85rem;
	}
	progress {
		flex: 1 1 100%;
		height: 0.6rem;
		accent-color: var(--accent);
	}
	button {
		margin: 0.6rem 0.4rem 0 0;
		padding: 0.45rem 0.8rem;
		border: 1.5px solid var(--rule);
		border-radius: var(--radius-sm);
		background: var(--surface);
		color: inherit;
		font: inherit;
		font-weight: 600;
		text-align: left;
		cursor: pointer;
	}
	.progress button {
		margin: 0 0 0 auto;
	}
	.message {
		margin: 0.5rem 0 0;
		font-size: 0.85rem;
		color: var(--positive);
	}
	.failed {
		color: var(--negative);
	}
</style>
