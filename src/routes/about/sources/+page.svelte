<script lang="ts">
	import plex from '@fontsource-variable/ibm-plex-sans/files/ibm-plex-sans-latin-standard-normal.woff2?url';
	import newsreader from '@fontsource-variable/newsreader/files/newsreader-latin-wght-normal.woff2?url';
	import { resolve } from '$app/paths';
	import Glossary from '#lib/components/References/Glossary.svelte';
	import Methodology from '#lib/components/References/Methodology.svelte';
	import ReliabilityGuide from '#lib/components/References/ReliabilityGuide.svelte';
	import { licenceUrl } from '#lib/data/attributions.js';
	import { displayCode } from '#lib/data/catalog.js';
	import { readableDate, formatDate } from '#lib/domain/period.js';
	import { TIER_INFO } from '#lib/domain/reliability.js';
	import type { LineageLink, Source, Tier } from '#lib/domain/types.js';
	import { reference, refFor } from '#lib/format/citation.js';
	import { ratioText } from '#lib/format/ratio.js';
	import type { PageProps } from './$types';

	/** Attributions and methodology (docs/spec.md §6.3): made from the data's own lists. */
	let { data }: PageProps = $props();

	const count = $derived(data.groups.reduce((n, g) => n + g.items.length, 0));
	const num = (n: number) => n.toLocaleString('en-GB', { maximumSignificantDigits: 12 });
	const day = (date: string) => formatDate(date.slice(0, 10), 'en-GB');
	const ratio = (l: LineageLink) =>
		ratioText(l.ratio, displayCode(l.from), displayCode(l.to), num, l.tier);
	const many = (n: number, one: string) => `${num(n)} ${one}${n === 1 ? '' : 's'}`;

	const TYPEFACES = [
		{
			name: 'Newsreader',
			by: 'The Newsreader Project Authors',
			url: 'https://github.com/productiontype/Newsreader'
		},
		{ name: 'IBM Plex Sans', by: 'IBM Corp.', url: 'https://github.com/IBM/plex' },
		{
			name: 'Noto Sans and Noto Emoji (currency signs only)',
			by: 'The Noto Project Authors and Google LLC',
			url: 'https://github.com/notofonts'
		}
	];
</script>

<svelte:head>
	<title>Attributions and methodology · ChronoFX</title>
	<!-- All of the page is text: its typefaces with it, so it doesn't move as they arrive. -->
	{#each [newsreader, plex] as href (href)}<link
			rel="preload"
			as="font"
			type="font/woff2"
			crossorigin="anonymous"
			{href}
		/>{/each}
</svelte:head>

<!-- Every link here leaves the site, but for those by `resolve`. -->
<!-- eslint-disable svelte/no-navigation-without-resolve -->
{#snippet cite(s: Source)}
	{@const ref = refFor(s)}
	{#if ref}
		{#each reference(ref) as run, i (i)}{#if run.url}<a href={run.url} rel="noopener noreferrer">
					{#if run.italic}<i>{run.text}</i>{:else}{run.text}{/if}
				</a>{:else if run.italic}<i>{run.text}</i>{:else}{run.text}{/if}{/each}
	{:else}{s.name}{/if}
{/snippet}

{#snippet licence(text: string | undefined)}
	{@const url = text && licenceUrl(text)}
	{#if url}<a href={url} rel="license noopener noreferrer">{text}</a>{:else}{text ??
			'not recorded'}{/if}
{/snippet}

{#snippet chip(tier: Tier)}
	<span class="tier-chip" data-tier={tier} title={TIER_INFO[tier].label}>{tier}</span>
{/snippet}

<main>
	<p class="back"><a href={resolve('/')} data-sveltekit-reload>← ChronoFX</a></p>
	<h1>Attributions and methodology</h1>
	<p class="intro">
		How ChronoFX works out a conversion, and the {num(count)} sources its data comes from, each with its
		licence and what it is used for. This page is made from the data itself each time the site is built.
	</p>
	<nav aria-label="On this page">
		<ul>
			<li><a href="#methodology">Methodology</a></li>
			<li><a href="#reliability">Reliability levels</a></li>
			<li><a href="#glossary">Glossary</a></li>
			{#each data.groups as g (g.id)}
				<li><a href="#{g.id}">{g.title}</a> <span class="n">{g.items.length}</span></li>
			{/each}
			<li><a href="#digital-asset-rules">Digital assets: law and seizures</a></li>
			<li><a href="#articles">Articles</a></li>
			<li><a href="#pictures">Pictures</a></li>
			<li><a href="#typefaces">Typefaces</a></li>
			<li><a href="#datasets">Data files</a></li>
		</ul>
	</nav>

	<h2 class="visually-hidden">How it works</h2>
	<div class="guides">
		<Methodology open />
		<ReliabilityGuide open />
		<Glossary open />
	</div>

	{#each data.groups as g (g.id)}
		<section id={g.id}>
			<h2>{g.title}</h2>
			<p class="blurb">{g.blurb}</p>
			<ul class="sources">
				{#each g.items as { source, context, tier, tierNote, links } (source.id)}
					<li id="source-{source.id}">
						<p class="cite">
							{@render cite(source)}
							{#if tier}{@render chip(tier)}{/if}
						</p>
						<p class="facts"><b>Licence:</b> {@render licence(source.license)}</p>
						{#if context}<p class="facts"><b>Used for:</b> {context}</p>{/if}
						{#if tierNote}<p class="facts"><b>Except:</b> {tierNote}</p>{/if}
						{#if links.length}
							<details>
								<summary>{many(links.length, 'currency change')}</summary>
								<ul>
									{#each links as l, i (i)}
										<li>
											{data.names[l.from] ?? l.from} → {data.names[l.to] ?? l.to}
											({readableDate(l.date)}): {ratio(l)}
											{@render chip(l.tier)}
											<span class="citation">
												{#if l.url}<a href={l.url} rel="noopener noreferrer">{l.citation}</a>
												{:else}{l.citation}{/if}
											</span>
											{#if l.note}<span class="note">{l.note}</span>{/if}
										</li>
									{/each}
								</ul>
							</details>
						{/if}
					</li>
				{/each}
			</ul>
		</section>
	{/each}

	<section id="digital-asset-rules">
		<h2>Digital assets: law and seizures</h2>
		<p>
			Where each digital asset was legal, restricted or banned, and the coins that authorities
			seized, sold or returned: laws, orders, court papers and official statements, or reports of
			them. They are cited for facts, in ChronoFX’s own words, and none of their text is in the
			data.
		</p>
		<details>
			<summary>
				{many(
					data.assetMap.reduce((n, p) => n + p.sources.length, 0),
					'source'
				)}, by country
			</summary>
			<ul>
				{#each data.assetMap as p (p.place)}
					<li>
						<b>{p.place}</b>
						<ul>
							{#each p.sources as s (s.source + s.url)}
								<li>
									<a href={s.url} rel="noopener noreferrer">{s.source}</a>
									{@render chip(s.tier)}
								</li>
							{/each}
						</ul>
					</li>
				{/each}
			</ul>
		</details>
	</section>

	<section id="articles">
		<h2>Articles</h2>
		<p>
			The articles in a currency’s details are the opening sections of English Wikipedia’s,
			retrieved on {day(data.articles.retrieved)}, under
			<a href={data.articles.license.url} rel="license noopener noreferrer">
				{data.articles.license.name}
			</a>. Each links to its article. Passages quoted from other works name the work and page
			beside them.
		</p>
	</section>

	<section id="pictures">
		<h2>Pictures</h2>
		<p>
			Coins, notes and flags. In a currency’s details, each picture has its licence beside it and a
			link to its file’s page, which names its author. By licence:
		</p>
		<table>
			<thead><tr><th scope="col">Licence</th><th scope="col">Pictures</th></tr></thead>
			<tbody>
				{#each data.pictures as p (p.licence)}
					<tr><td>{@render licence(p.licence)}</td><td>{num(p.count)}</td></tr>
				{/each}
			</tbody>
		</table>
	</section>

	<section id="typefaces">
		<h2>Typefaces</h2>
		<p>
			All under the
			<a href="https://scripts.sil.org/OFL" rel="license noopener noreferrer">
				SIL Open Font License 1.1
			</a>.
		</p>
		<ul>
			{#each TYPEFACES as t (t.name)}
				<li><a href={t.url} rel="noopener noreferrer">{t.name}</a>, by {t.by}</li>
			{/each}
		</ul>
	</section>

	<section id="datasets">
		<h2>Data files</h2>
		<p>When each of the site’s own files last changed, and its version.</p>
		<ul>
			{#each data.datasets as d (d.name)}
				<li>{d.name}: {day(d.date)} <code>{d.version}</code></li>
			{/each}
		</ul>
	</section>
</main>

<style>
	main {
		max-width: 58rem;
		margin: 0 auto;
		padding: max(1.25rem, env(safe-area-inset-top)) max(1rem, env(safe-area-inset-right)) 3rem
			max(1rem, env(safe-area-inset-left));
		overflow-wrap: anywhere;
	}
	.back {
		margin: 0;
		font-weight: 600;
	}
	h1 {
		margin: 0.6rem 0 0.3rem;
		padding-bottom: 0.6rem;
		border-bottom: 3px double var(--rule);
		font-family: var(--serif);
		font-size: clamp(1.6rem, 7vw, 2.4rem);
		line-height: 1.15;
	}
	h2 {
		margin: 2.2rem 0 0.2rem;
		font-family: var(--serif);
		font-size: 1.5rem;
	}
	.intro {
		font-family: var(--serif);
		font-size: 1.08rem;
	}
	nav ul {
		display: flex;
		flex-wrap: wrap;
		gap: 0.2rem 1.2rem;
		margin: 0 0 1.2rem;
		padding: 0;
		list-style: none;
	}
	nav li {
		padding: 0.2rem 0;
	}
	.n,
	.blurb {
		color: var(--text-muted);
	}
	.guides {
		display: grid;
		grid-template-columns: minmax(0, 1fr);
		gap: 0.6rem;
	}
	.sources {
		margin: 0;
		padding: 0;
		list-style: none;
	}
	.sources > li {
		padding: 0.7rem 0;
		border-top: 1px solid var(--border);
	}
	/* Not laid out until near the view: there are hundreds. */
	.sources > li {
		content-visibility: auto;
		contain-intrinsic-size: auto 7rem;
	}
	.sources > li:target {
		background: var(--surface-2);
	}
	.cite {
		margin: 0;
		font-family: var(--serif);
	}
	.facts {
		margin: 0.2rem 0 0;
		font-size: 0.85rem;
	}
	.facts b {
		font-weight: 600;
		color: var(--text-muted);
	}
	details {
		margin-top: 0.3rem;
		font-size: 0.85rem;
	}
	summary {
		padding: 0.25rem 0;
		cursor: pointer;
		font-weight: 600;
	}
	details ul {
		margin: 0.2rem 0 0;
		padding-left: 1.1rem;
	}
	details li {
		margin-bottom: 0.4rem;
	}
	.citation,
	.note {
		display: block;
		color: var(--text-muted);
	}
	table {
		border-collapse: collapse;
		font-size: 0.88rem;
	}
	th,
	td {
		padding: 0.3rem 1.5rem 0.3rem 0;
		border-bottom: 1px solid var(--border);
		text-align: left;
	}
	td:last-child {
		text-align: right;
		font-variant-numeric: tabular-nums;
	}
	code {
		font-size: 0.8rem;
		color: var(--text-muted);
	}
</style>
