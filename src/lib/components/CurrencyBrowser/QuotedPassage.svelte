<script lang="ts">
	import { onMount } from 'svelte';
	import { asset } from '$app/paths';
	import { quoteHash } from '#lib/format/quote-page.js';
	import IconButton from '#lib/components/primitives/IconButton.svelte';
	import CurrencyText from '#lib/components/primitives/CurrencyText.svelte';
	import type { CurrencyId } from '#lib/domain/types.js';
	import {
		browserCan,
		languageName,
		needsTranslation,
		readerLanguage,
		translateInBrowser
	} from '#lib/format/translate.js';

	/**
	 * A quotation, one or more passages from one work in its own words, with the work's
	 * citation. Every one can be translated, English ones too (for readers whose browser is set
	 * to English but who read better in another language). One in a language other than the
	 * reader's is translated on the spot (src/lib/format/translate.ts): by the browser on load
	 * when it can do so without a download, else when asked, else (and until the browser has
	 * answered, and always for one in the reader's own language) on a page of the quotation alone in its language (static/quote.html, given
	 * the quotation in its address), which the browser offers to translate as it would any page. It
	 * opens in the same tab: browsers inside apps often ignore a link to a new one. The
	 * translation is shown as the machine's, under the original, and never kept. Each currency
	 * the original names opens its details, as in the article.
	 */
	let {
		paragraphs,
		lang = 'en',
		source,
		context,
		except
	}: {
		paragraphs: string[];
		lang?: string;
		source: { citation: string; url: string };
		/** The app's own words on what the passage is about, under its source. */
		context?: string;
		/** The currency whose details these are: not marked. */
		except?: CurrencyId;
	} = $props();

	/** The template page; the single-file build can't open files beside it, so the live site's. */
	const page =
		import.meta.env.MODE === 'file' ? `${__LIVE_SITE__}/quote.html` : asset('quote.html');
	const pageUrl = $derived(`${page}${quoteHash(paragraphs, lang, source, context)}`);

	let reader = $state('en');
	let can = $state<'ready' | 'download' | 'none' | undefined>();
	let translation = $state<string[] | undefined>();
	let working = $state(false);
	let failed = $state(false);

	const foreign = $derived(needsTranslation(lang, reader));

	async function translate() {
		if (working) return;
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
	{#each paragraphs as p, i (i)}<p {lang}><CurrencyText text={p} {except} /></p>{/each}
	{#if translation}
		{#each translation as t, i (i)}<p class="translation" lang={reader}>{t}</p>{/each}
	{/if}
	<!-- eslint-disable svelte/no-navigation-without-resolve -->
	<footer class="ref">
		<a href={source.url} target="_blank" rel="noopener noreferrer">{source.citation}</a>
		<span class="translate">
			{#if foreign}
				{#if translation}
					Machine translation from {languageName(lang, reader)} by your browser, not checked.
				{:else if can === 'ready' || can === 'download'}
					<IconButton
						icon="translate"
						label={working ? 'Translating…' : `Translate from ${languageName(lang, reader)}`}
						busy={working}
						onclick={translate}
					/>
					{#if failed}Your browser could not translate it.{/if}
				{:else}
					<!-- Until the browser says it can translate here, and when it can't. -->
					<IconButton
						icon="translate"
						label="Translate from {languageName(lang, reader)}"
						href={pageUrl}
					/>
				{/if}
			{:else}
				<!-- In the reader's own language: the page, where the browser offers any other. -->
				<IconButton icon="translate" label="Translate" href={pageUrl} />
			{/if}
		</span>
		{#if context}<span class="context">{context}</span>{/if}
	</footer>
	<!-- eslint-enable svelte/no-navigation-without-resolve -->
</blockquote>

<style>
	/* In the article's font, so a measure in ch (CurrencyDetail) is the article's. */
	.excerpt {
		font-family: var(--serif);
		font-size: 1.02rem;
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
		align-items: center;
		gap: 0.2rem 0.8rem;
		overflow-wrap: anywhere;
		font-family: var(--font);
		font-size: 0.78rem;
		color: var(--text-muted);
	}
	/* On a line of its own. */
	.context {
		flex-basis: 100%;
	}
</style>
