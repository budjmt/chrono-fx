<script lang="ts">
	import { onMount } from 'svelte';
	import { asset } from '$app/paths';
	import {
		browserCan,
		languageName,
		needsTranslation,
		readerLanguage,
		translateInBrowser
	} from '#lib/format/translate.js';

	/**
	 * A quotation, one or more passages from one work in its own words, with the work's
	 * citation. One in another language can be
	 * translated for the reader on the spot (src/lib/format/translate.ts): by the browser on
	 * load when it can do so without a download, else when asked, else (and until the browser
	 * has answered) on a page of the passage alone in its language, which the browser offers to
	 * translate as it would any page (histories.ts, quotePage). That page opens in the same tab:
	 * browsers inside apps often ignore a link to a new one. The translation is shown as the
	 * machine's, under the original, and never kept.
	 */
	let {
		paragraphs,
		lang,
		page,
		source
	}: {
		paragraphs: string[];
		lang?: string;
		page?: string;
		source: { citation: string; url: string };
	} = $props();

	/** The single-file build can't open files beside it: it opens the live site's. */
	const pageUrl = (path: string) =>
		import.meta.env.MODE === 'file'
			? `${__LIVE_SITE__}/${path}`
			: asset(path as Parameters<typeof asset>[0]);

	let reader = $state('en');
	let can = $state<'ready' | 'download' | 'none' | undefined>();
	let translation = $state<string[] | undefined>();
	let working = $state(false);
	let failed = $state(false);

	const foreign = $derived(needsTranslation(lang, reader));

	async function translate() {
		if (!lang || working) return;
		working = true;
		failed = false;
		const done = await Promise.all(paragraphs.map((p) => translateInBrowser(p, lang, reader)));
		translation = done.every((t) => t !== undefined) ? done : undefined;
		failed = translation === undefined;
		working = false;
	}

	onMount(async () => {
		reader = readerLanguage(navigator.languages ?? [navigator.language]);
		if (!needsTranslation(lang, reader)) return;
		can = await browserCan(lang, reader);
		if (can === 'ready') await translate();
	});
</script>

<blockquote class="excerpt">
	{#each paragraphs as p, i (i)}<p {lang}>{p}</p>{/each}
	{#if translation}
		{#each translation as t, i (i)}<p class="translation" lang={reader}>{t}</p>{/each}
	{/if}
	<!-- eslint-disable svelte/no-navigation-without-resolve -->
	<footer class="ref">
		<a href={source.url} target="_blank" rel="noopener noreferrer">{source.citation}</a>
		{#if foreign && lang}
			<span class="translate">
				{#if translation}
					Machine translation from {languageName(lang, reader)} by your browser, not checked.
				{:else if can === 'ready' || can === 'download'}
					<button type="button" onclick={translate} disabled={working}>
						{working ? 'Translating…' : `Translate from ${languageName(lang, reader)}`}
					</button>
					{#if failed}Your browser could not translate it.{/if}
				{:else if page}
					<!-- Until the browser says it can translate here, and when it can't. -->
					<a href={pageUrl(page)}>
						Translate from {languageName(lang, reader)}
					</a>
				{/if}
			</span>
		{/if}
	</footer>
	<!-- eslint-enable svelte/no-navigation-without-resolve -->
</blockquote>

<style>
	.excerpt {
		margin: 0 0 0.75rem;
		padding-left: 0.8rem;
		border-left: 3px solid var(--border);
	}
	p {
		margin: 0 0 0.45rem;
		font-family: var(--serif);
		font-size: 1.02rem;
		line-height: 1.5;
	}
	.translation {
		font-style: italic;
		color: var(--text-muted);
	}
	.ref {
		display: flex;
		flex-wrap: wrap;
		gap: 0.2rem 0.8rem;
		overflow-wrap: anywhere;
		font-size: 0.78rem;
		color: var(--text-muted);
	}
	button {
		padding: 0;
		border: 0;
		background: none;
		font: inherit;
		color: var(--accent);
		text-decoration: underline dotted;
		text-underline-offset: 0.2em;
		cursor: pointer;
	}
	button:disabled {
		cursor: progress;
	}
</style>
