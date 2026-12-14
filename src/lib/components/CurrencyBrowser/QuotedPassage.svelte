<script lang="ts">
	import { onMount } from 'svelte';
	import {
		browserCan,
		googleTranslateUrl,
		languageName,
		needsTranslation,
		readerLanguage,
		translateInBrowser
	} from '#lib/format/translate.js';

	/**
	 * A passage in its source's own words, with its source. One in another language can be
	 * translated for the reader on the spot (src/lib/format/translate.ts): by the browser on
	 * load when it can do so without a download, else when asked, else (and until the browser
	 * has answered) in Google Translate. The translation is shown as
	 * the machine's, under the original, and never kept.
	 */
	let {
		text,
		lang,
		source
	}: { text: string; lang?: string; source: { citation: string; url: string } } = $props();

	let reader = $state('en');
	let can = $state<'ready' | 'download' | 'none' | undefined>();
	let translation = $state<string | undefined>();
	let working = $state(false);
	let failed = $state(false);

	const foreign = $derived(needsTranslation(lang, reader));

	async function translate() {
		if (!lang || working) return;
		working = true;
		failed = false;
		translation = await translateInBrowser(text, lang, reader);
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
	<p {lang}>{text}</p>
	{#if translation}
		<p class="translation" lang={reader}>{translation}</p>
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
				{:else}
					<!-- Until the browser says it can translate, and when it can't. -->
					<a
						href={googleTranslateUrl(text, lang, reader)}
						target="_blank"
						rel="noopener noreferrer"
					>
						Translate from {languageName(lang, reader)} in Google Translate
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
		margin: 0 0 0.2rem;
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
