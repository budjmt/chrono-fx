<script lang="ts">
	import { ASSET_LICENCE, ASSET_SOURCE } from '#lib/data/assets.js';
	import { displayCode, listName } from '#lib/data/catalog.js';
	import { readableDate, formatYear, formatYears, yearOf } from '#lib/domain/period.js';
	import type { AssetPack } from '#lib/domain/assets.js';
	import type {
		Currency,
		CurrencyId,
		CurrencySummary,
		Details,
		History,
		ImageCredit,
		LineageLink,
		Reference
	} from '#lib/domain/types.js';
	import { refFor, reference, workKey } from '#lib/format/citation.js';
	import { territoryName } from '#lib/format/coverage.js';
	import { denominationHeading } from '#lib/format/denominations.js';
	import {
		dividedInto,
		codeNote,
		isIsoCode,
		subdivisionNotes,
		symbolLang
	} from '#lib/format/currency.js';
	import { lineageOf, sourceRuns, type SourceRun } from '#lib/format/details.js';
	import CurrencyIcon from '#lib/components/primitives/CurrencyIcon.svelte';
	import { colourOf } from '#lib/domain/currency-colour.js';
	import TierBadge from '#lib/components/primitives/TierBadge.svelte';
	import TextButton from '#lib/components/primitives/TextButton.svelte';
	import CurrencyText from '#lib/components/primitives/CurrencyText.svelte';
	import { CONTEXT } from '#lib/data/source-context.js';
	import type { Side } from '#lib/stores/converter.svelte.js';
	import {
		codesOverTime,
		issuersLabel,
		KIND_LABELS,
		REGION_LABELS,
		yearsInUse
	} from './CurrencyCard.svelte';
	import { showMap } from '#lib/stores/currency-map.svelte.js';
	import { showPictures } from '#lib/stores/lightbox.svelte.js';
	import PictureViewer from './PictureViewer.svelte';
	import AssetPrices from './AssetPrices.svelte';
	import UseButtons from './UseButtons.svelte';
	import CoverageLines, { coverageLines } from './CoverageLines.svelte';
	import QuotedPassage from './QuotedPassage.svelte';
	import IconButton from '#lib/components/primitives/IconButton.svelte';
	import { ratioText } from '#lib/format/ratio.js';

	/** S5's longer view: history from Wikipedia, every changeover cited, every data source. */
	let {
		currency: c,
		summary,
		details,
		detailsError,
		history,
		territoryNames,
		assets,
		assetsError,
		imageCredits = [],
		locale,
		nameOf,
		favorite,
		selected,
		side,
		onchoose,
		onfavorite,
		onback,
		previous,
		onprevious,
		onjump,
		onissuer,
		onretry
	}: {
		currency: Currency;
		summary: CurrencySummary | undefined;
		details: Details | undefined;
		detailsError: string | undefined;
		/** For citations; loading when undefined. */
		history: History | undefined;
		territoryNames?: Record<string, string>;
		/** Digital assets' prices, for one's page; loading when undefined. */
		assets?: AssetPack;
		assetsError?: string;
		imageCredits?: ImageCredit[];
		/** For numbers: the reader's locale, as in the converter. */
		locale?: string;
		nameOf: (id: CurrencyId) => string;
		favorite: boolean;
		selected: Record<Side, CurrencyId>;
		side: Side;
		onchoose: (side: Side) => void;
		onfavorite: () => void;
		/** To the grid of every currency. */
		onback: () => void;
		/** The currency viewed before this one, if any: its name. */
		previous?: string;
		onprevious?: () => void;
		/** Show another currency's details. */
		onjump: (id: CurrencyId) => void;
		onissuer: (territory: string) => void;
		onretry: () => void;
	} = $props();

	const name = $derived(listName(c));
	/** Loaded with the pictures, whose credits say when they are in. */
	const signCite = $derived(imageCredits && c.symbolCite);
	const code = $derived(displayCode(c.id));
	const article = $derived(c.wiki && details?.articles[c.wiki]);
	const extra = $derived(details?.extra?.[c.id]);
	/** Its codes: several, for a currency whose code changed (Currency.eras). */
	const codes = $derived(c.eras ? c.eras.map((e) => e.id) : [c.id]);
	const links = $derived(history ? lineageOf(history, codes) : []);

	/** A currency it replaced, became or split into, with its code and the year of the changeover
	 * between them: "Euro (EUR, 1999)". */
	function relative(id: CurrencyId): string {
		const link = links.find(
			(l) => (l.to === id && codes.includes(l.from)) || (l.from === id && codes.includes(l.to))
		);
		const year = link ? `, ${formatYear(yearOf(link.date))}` : '';
		return `${nameOf(id)} (${displayCode(id)}${year})`;
	}
	const fxRuns = $derived(
		history ? codes.flatMap((id) => sourceRuns(history, history.fx[id])) : []
	);
	/** Points quoted in other money (silver, the pound) besides, or instead of, yearly rates. */
	const anchored = $derived(
		!!history && codes.some((id) => history.fx[id]?.anchors?.some((a) => !a.ownHub))
	);
	const cpiRuns = $derived(history && c.economy ? sourceRuns(history, history.cpi[c.economy]) : []);
	const economy = $derived(c.economy && history?.economies[c.economy]?.name);
	/** The runs of years under the work they come from, each work once, by its first year. */
	const byWork = (list: SourceRun[]): SourceRun[][] => {
		const key = (r: SourceRun) => {
			const ref = refFor(r.source);
			return ref ? workKey(ref) : r.source.id;
		};
		return [...Map.groupBy(list, key).values()];
	};
	const pictures = $derived(c.images ?? []);
	/**
	 * Any picture is shown inline, a single one that is the icon too (the user, 2026-12-31): its
	 * caption says what it is, and whether it stands in for something not pictured.
	 */
	const inlinePictures = $derived(pictures.length > 0);
	const SOURCE_SEPARATOR = '; ';
	const older = $derived(subdivisionNotes(c));
	const subunits = $derived(details?.subunits?.[c.id]);
	const divided = $derived(dividedInto(c, subunits?.units, locale));
	const denominations = $derived(details?.denominations?.[c.id]);
	/** Which of its lists of coins and notes are the infobox's: "Coins", beside notes read elsewhere. */
	const denominationsFromInfobox = $derived(
		(['banknotes', 'coins'] as const)
			.filter(
				(k) =>
					denominations?.[k]?.length &&
					!denominations.sources?.some((s) => s.of === k && !s.commemorative)
			)
			.map((k) => (k === 'coins' ? 'coins' : 'Banknotes'))
			.join(' and ')
			.replace(/^c/, 'C')
	);
	/** Series found but kept out of conversions, with why. */
	const unused = $derived(details?.unused?.[c.id] ?? []);
	const notes = $derived(details?.notes?.[c.id] ?? []);
	/** Why it has no successor, when it ended with none (sources/endings.ts). */
	const ending = $derived(summary?.successors ? undefined : details?.endings?.[c.id]);
	const story = $derived(details?.histories?.[c.id]);
	const articleFirst = $derived(!!article && !!story?.articleFirst);
	/** What a digital asset is, line by line. */
	const facts = $derived(details?.facts?.[c.id] ?? []);
	/** Every digit, as published. */
	const published = (n: number) => n.toLocaleString(locale, { maximumFractionDigits: 6 });
	const dayOf = (iso: string) =>
		new Date(`${iso}T00:00:00Z`).toLocaleDateString(locale, {
			day: 'numeric',
			month: 'short',
			year: 'numeric',
			timeZone: 'UTC'
		});
	const ended = $derived(c.validTo !== undefined);
	const articleUrl = (title: string) =>
		`https://en.wikipedia.org/wiki/${encodeURIComponent(title.replaceAll(' ', '_'))}`;
	const wikiUrl = $derived(
		c.wiki ? `https://en.wikipedia.org/wiki/${encodeURIComponent(c.wiki.replaceAll(' ', '_'))}` : ''
	);
	const ratio = (n: number) => n.toLocaleString(locale, { maximumSignificantDigits: 12 });
	/** The picture shown large inline. */
	let inlineIndex = $state(0);
	// Another currency's details start at its primary picture.
	$effect.pre(() => {
		void c.id;
		inlineIndex = 0;
	});
	/** The digital assets' map, loaded when it is first asked for. */
	let AssetMap =
		$state.raw<(typeof import('#lib/components/AssetMap/AssetMap.svelte'))['default']>();
	let assetMapOpen = $state(false);
	/** The asset on the map, which has all eight: these details stay at their own. */
	let onAssetMap = $state('');
	async function openAssetMap() {
		AssetMap ??= (await import('#lib/components/AssetMap/AssetMap.svelte')).default;
		onAssetMap = c.id;
		assetMapOpen = true;
	}
	const COVERS_OTHERS = ' The article covers this currency among others.';
	const linkRef = (l: LineageLink): Reference | undefined =>
		refFor({ name: l.citation, url: l.url ?? '', ref: l.ref });
</script>

{#snippet cite(ref: Reference | undefined, fallback: string)}
	{#if ref}
		{#each reference(ref) as run, i (i)}
			{#if run.url}
				<!-- External reference, not an app route. -->
				<!-- eslint-disable-next-line svelte/no-navigation-without-resolve -->
				<a href={run.url} target="_blank" rel="noopener noreferrer">
					{#if run.italic}<i>{run.text}</i>{:else}{run.text}{/if}
				</a>
			{:else if run.italic}<i>{run.text}</i>{:else}{run.text}{/if}
		{/each}
	{:else}{fallback}{/if}
{/snippet}

{#snippet runs(list: SourceRun[])}
	<ul class="runs">
		{#each byWork(list) as work (work[0]!.source.id)}
			<li>
				<!-- By position: a family's codes can repeat a year, source and tier (AFA and AFN in 2002). -->
				{#each work as r, i (i)}
					<span class="nowrap run">
						<span class="mono">{formatYears(r.from, r.to)}</span>
						<TierBadge tier={r.tier} compact subject="{formatYears(r.from, r.to)} data">
							<p>
								{formatYears(r.from, r.to)}: {r.source.name}.
							</p>
							{#if CONTEXT[r.source.id]?.tier !== r.tier && CONTEXT[r.source.id]?.tierNote}
								<p><CurrencyText text={CONTEXT[r.source.id]!.tierNote!} except={c.id} /></p>
							{/if}
						</TierBadge>
					</span>
				{/each}
				<span class="ref">{@render cite(refFor(work[0]!.source), work[0]!.source.name)}</span>
			</li>
		{/each}
	</ul>
{/snippet}

<div
	class="detail"
	style:--hue={colourOf(c).hue}
	style:--shade={colourOf(c).shade}
	style:--chroma={colourOf(c).chroma ?? 1}
>
	<!-- Pinned while the details scroll under it. -->
	<div class="pinned">
		<div class="nav">
			{#if previous}
				<button type="button" class="back" onclick={onprevious}>
					<span aria-hidden="true">←</span>
					<span class="visually-hidden">Back to</span>
					<span class="previous">{previous}</span>
				</button>
			{/if}
			<button type="button" class="back" onclick={onback}>
				{#if !previous}<span aria-hidden="true">←</span>{/if} All currencies
			</button>
		</div>

		<header>
			{#if c.icon}
				<button
					type="button"
					class="picture"
					aria-label="View larger: {c.icon.alt}"
					title="View larger"
					onclick={() => showPictures(c)}
				>
					<CurrencyIcon currency={c} size="3rem" />
					<svg class="zoom" viewBox="0 0 16 16" aria-hidden="true">
						<circle cx="7" cy="7" r="4.2" /><path d="M10.2 10.2 13.5 13.5M7 5v4M5 7h4" />
					</svg>
				</button>
			{:else}
				<CurrencyIcon currency={c} size="3rem" labelled />
			{/if}
			<div class="title">
				<p class="ids">
					<span class="code" class:non-iso={!isIsoCode(c)} title={codeNote(c)}>
						{code}
					</span>
					{#if c.symbol && c.symbol !== code}<span
							class="symbol"
							class:drawn-sign={!!c.drawn}
							lang={symbolLang(c)}
						>
							{c.symbol}
						</span>{/if}
				</p>
				<h3 id="detail-title" tabindex="-1">{name}</h3>
				<ul class="tags" aria-label="Classification">
					<li>{c.subregion?.name ?? REGION_LABELS[c.region]}</li>
					<li>{c.validTo === undefined ? 'Current' : 'Historical'}</li>
					<li>{KIND_LABELS[c.kind]}</li>
				</ul>
			</div>
			<button
				type="button"
				class="star"
				aria-pressed={favorite}
				aria-label="Favorite {name}"
				onclick={onfavorite}
			>
				<svg viewBox="0 0 20 20" aria-hidden="true">
					<path
						d="M10 2.2l2.4 5 5.4.6-4 3.7 1.1 5.3L10 14.1l-4.9 2.7 1.1-5.3-4-3.7 5.4-.6z"
						stroke-linejoin="round"
					/>
				</svg>
			</button>
		</header>
	</div>

	<div class="cols" class:with-pictures={inlinePictures}>
		{#if inlinePictures}
			<section class="pictures" aria-labelledby="detail-pictures">
				<h4 id="detail-pictures">{pictures.length === 1 ? 'Picture' : 'Pictures'}</h4>
				<PictureViewer
					currency={c}
					credits={imageCredits}
					bind:index={inlineIndex}
					onopen={() => showPictures(c, inlineIndex)}
				/>
			</section>
		{/if}

		<section class="facts" aria-labelledby="detail-overview">
			<h4 id="detail-overview">Overview</h4>
			<dl>
				{#if c.issuers.length}
					<dt class="level">{issuersLabel(c)}</dt>
					<dd class="level">
						{#each c.issuers as t, i (t)}<TextButton onclick={() => onissuer(t)}>
								{territoryName(t, territoryNames)}
							</TextButton>{i < c.issuers.length - 1 ? ', ' : ''}{/each}
						<IconButton icon="map" label="Show on the map" onclick={() => void showMap(c.id)} />
					</dd>
				{:else if c.kind === 'account'}
					<!-- The SDR: no country's, but its members are on the map. -->
					<dt class="level">Area</dt>
					<dd class="level">
						<IconButton icon="map" label="Show on the map" onclick={() => void showMap(c.id)} />
					</dd>
				{/if}
				{#if c.issuedBy}
					<dt>Issued by</dt>
					<dd>
						{c.issuedBy.text}
						<!-- eslint-disable svelte/no-navigation-without-resolve -->
						({#each c.issuedBy.sources as s, i (i)}{i ? SOURCE_SEPARATOR : ''}<a
								href={s.url}
								target="_blank"
								rel="noopener noreferrer"
							>
								{s.citation}
							</a>{/each})
						<!-- eslint-enable svelte/no-navigation-without-resolve -->
					</dd>
				{/if}
				<dt>In use</dt>
				<dd class="years">{yearsInUse(c)}</dd>
				{#each facts as f (f.label)}
					<dt>{f.label}</dt>
					<dd class="fact">
						{f.text}
						<!-- eslint-disable svelte/no-navigation-without-resolve -->
						<span class="ref">
							({#each f.sources as s, i (i)}{i ? SOURCE_SEPARATOR : ''}<a
									href={s.url}
									target="_blank"
									rel="noopener noreferrer"
								>
									{s.citation}
								</a>{/each})
						</span>
						<!-- eslint-enable svelte/no-navigation-without-resolve -->
					</dd>
				{/each}
				{#if c.eras}
					<dt>Codes</dt>
					<dd class="years">
						{#each codesOverTime(c) as e, i (e.code)}<span class="nowrap">
								<span class="era-code">{e.code}</span>
								{e.years}
							</span>{i < c.eras.length - 1 ? ', ' : ''}{/each}
					</dd>
				{/if}
				{#if divided.length}
					<dt>Divided into</dt>
					<dd class="units">
						{#each divided as line (line)}<span>{line}</span>{/each}
					</dd>
				{/if}
				{#each [['Banknotes', denominations?.banknotes, denominations?.banknoteArticle] as const, ['Coins', denominations?.coins, denominations?.coinArticle] as const] as [label, groups, about] (label)}
					{#if groups?.length}
						<dt>{label}</dt>
						<dd class="denominations">
							{#each groups as g, i (i)}
								{@const heading = denominationHeading(g, ended)}
								<span class:past={g.use === 'past'}>
									{#if heading}<span class="group">{`${heading}: `}</span>{/if}{g.items.join(', ')}
								</span>
							{/each}
							{#if about}<span class="more">
									<!-- eslint-disable-next-line svelte/no-navigation-without-resolve -->
									<a href={articleUrl(about)} target="_blank" rel="noopener noreferrer">{about}</a>
								</span>{/if}
						</dd>
					{/if}
				{/each}
				{#if summary?.predecessors}
					<dt>Replaced</dt>
					<dd class="links">
						{#each summary.predecessors as id, i (id)}<TextButton onclick={() => onjump(id)}>
								{relative(id)}
							</TextButton>{i < summary.predecessors.length - 1 ? ', ' : ''}{/each}
					</dd>
				{/if}
				{#if ending}
					<dt>How it ended</dt>
					<dd class="ending">
						<CurrencyText text={ending.text} near={[c.id]} except={c.id} />
						<!-- eslint-disable svelte/no-navigation-without-resolve -->
						({#each ending.sources as s, i (i)}{i ? SOURCE_SEPARATOR : ''}<a
								href={s.url}
								target="_blank"
								rel="noopener noreferrer"
							>
								{s.citation}
							</a>{/each})
						<!-- eslint-enable svelte/no-navigation-without-resolve -->
					</dd>
				{/if}
				{#if summary?.successors}
					<dt>Became</dt>
					<dd class="links">
						{#each summary.successors as id, i (id)}<TextButton onclick={() => onjump(id)}>
								{relative(id)}
							</TextButton>{i < summary.successors.length - 1 ? ', ' : ''}{/each}
					</dd>
				{/if}
				<!-- Currencies that took its place in part of where it was used, while it stayed in use:
				     sterling's Ceylon rupee. Not on the card, which lists only what it became. -->
				{#if summary?.splits}
					<dt>Split off</dt>
					<dd class="links">
						{#each summary.splits as id, i (id)}<TextButton onclick={() => onjump(id)}>
								{relative(id)}
							</TextButton>{i < summary.splits.length - 1 ? ', ' : ''}{/each}
					</dd>
				{/if}
			</dl>
			<CoverageLines currency={c} lines={coverageLines(c, summary)} loading={!summary} />
			<div class="use"><UseButtons id={c.id} {name} {selected} {side} {onchoose} /></div>
		</section>

		<section class="history" aria-labelledby="detail-history">
			<h4 id="detail-history">History</h4>
			<!-- Its sources' own words: after an article on this very currency, which introduces it;
			     before a neighbour's or a wider one, as then they say what this one was. -->
			{#snippet passages()}
				{#each story?.quotes ?? [] as q, i (i)}<QuotedPassage {...q} except={c.id} />{/each}
			{/snippet}
			{#if story && !articleFirst}
				{@render passages()}
				{#if article}<h5 class="section-name">{c.wiki}</h5>{/if}
			{/if}
			{#if article}
				{#each article.lead as p, i (i)}<p><CurrencyText text={p} except={c.id} /></p>{/each}
				{#if extra}
					<!-- A further section, for a page that was thin (docs/doc-scoring.md). -->
					{#if extra.section !== 'History'}<h5 class="section-name">{extra.section}</h5>{/if}
					{#each extra.paragraphs as p, i (i)}<p><CurrencyText text={p} except={c.id} /></p>{/each}
				{/if}
				<p class="attribution">
					From Wikipedia,
					<!-- eslint-disable-next-line svelte/no-navigation-without-resolve -->
					<a href={wikiUrl} target="_blank" rel="noopener noreferrer">“{c.wiki}”</a>
					({extra ? `lead and “${extra.section}” sections` : 'lead section'}, retrieved
					<span class="nowrap">{details!.retrieved}</span>), licensed
					<!-- eslint-disable-next-line svelte/no-navigation-without-resolve -->
					<a href={details!.license.url} target="_blank" rel="noopener noreferrer">
						{details!.license.name}
					</a>.{#if c.wiki && !c.asset && !c.wiki
							.toLowerCase()
							.includes(name.toLowerCase().split(' (')[0]!)}
						{COVERS_OTHERS}{/if}
				</p>
				{#if articleFirst}{@render passages()}{/if}
			{:else if detailsError}
				<p class="error">
					{detailsError} <button type="button" onclick={onretry}>Retry</button>
				</p>
			{:else if c.wiki}
				<p class="muted">Loading…</p>
			{:else if !story}
				<p class="muted">No article found for this currency.</p>
			{/if}
		</section>
	</div>

	{#if c.asset}
		<section aria-labelledby="detail-price">
			<h4 id="detail-price">Price in US dollars</h4>
			<p>
				No country issues it, and it has no consumer prices of its own, so a rise or fall in its
				price says nothing of inflation. Its value here is the closing price of each day{c.aliases.includes(
					'stablecoin'
				)
					? ', as observed, never assumed to be one dollar'
					: ''}.
			</p>
			<AssetPrices series={assets?.assets[c.id]} error={assetsError} {locale} {onretry} />
		</section>
		<section aria-labelledby="detail-allowed">
			<h4 id="detail-allowed">Where it was allowed</h4>
			<p>
				Where it was legal, restricted or banned in each year, and what authorities seized, sold or
				gave back.
			</p>
			<p><button type="button" class="open-map" onclick={openAssetMap}>Show on the map</button></p>
		</section>
	{:else}
		<section aria-labelledby="detail-changes">
			<h4 id="detail-changes">Changeovers</h4>
			{#if !history}
				<p class="muted">Loading citations…</p>
			{:else if links.length}
				<ol class="changes">
					{#each links as l (`${l.from}-${l.to}-${l.date}`)}
						<li>
							<p>
								<span class="mono">{readableDate(l.date)}</span>
								{#if l.alongside}
									{@const other = l.from === c.id ? l.to : l.from}
									Used alongside
									<TextButton onclick={() => onjump(other)}>{nameOf(other)}</TextButton>
								{:else if l.from === c.id}
									Became
									<TextButton onclick={() => onjump(l.to)}>{nameOf(l.to)}</TextButton>
								{:else}
									Replaced
									<TextButton onclick={() => onjump(l.from)}>{nameOf(l.from)}</TextButton>
								{/if}
								at
								<span class="mono">
									<CurrencyText
										text={ratioText(l.ratio, displayCode(l.from), displayCode(l.to), ratio, l.tier)}
										except={c.id}
									/>
								</span>
								<TierBadge tier={l.tier} compact subject="this changeover">
									<p>Ratio from {l.citation}.</p>
									{#if l.note}<p>
											<CurrencyText text={l.note} near={[l.from, l.to]} except={c.id} />
										</p>{/if}
								</TierBadge>
							</p>
							<p class="ref">{@render cite(linkRef(l), l.citation)}</p>
							{#if l.note}<p class="note">
									<CurrencyText text={l.note} near={[l.from, l.to]} except={c.id} />
								</p>{/if}
						</li>
					{/each}
				</ol>
			{:else}
				<p class="muted">None recorded.</p>
			{/if}
		</section>
	{/if}

	<section aria-labelledby="detail-data">
		<h4 id="detail-data">Data sources</h4>
		{#if c.asset}
			<h5>Prices</h5>
			<p>{@render cite(refFor(ASSET_SOURCE), ASSET_SOURCE.name)}</p>
			<p>
				<!-- eslint-disable-next-line svelte/no-navigation-without-resolve -->
				<a href={ASSET_LICENCE.url} target="_blank" rel="noopener noreferrer">
					{ASSET_LICENCE.name}
				</a>. {ASSET_LICENCE.terms}
			</p>
		{:else if !history}
			<p class="muted">Loading citations…</p>
		{:else}
			<h5>
				{anchored ? 'Exchange rate, or value in other money' : 'Exchange rate to the US dollar'}
			</h5>
			{#if c.id === 'USD'}<p class="muted">The base currency.</p>
			{:else if fxRuns.length}{@render runs(fxRuns)}
			{:else}<p class="muted">
					No annual series; converted through its successor or predecessor.
				</p>{/if}
			<h5>Prices{economy ? ` (${economy})` : ''}</h5>
			{#if cpiRuns.length}{@render runs(cpiRuns)}{:else}<p class="muted">No price index.</p>{/if}
		{/if}
		{#if notes.length}
			<h5>Notes</h5>
			{#each notes as n (n.text)}<p>
					<CurrencyText text={n.text} near={[c.id]} except={c.id} />
					<!-- eslint-disable svelte/no-navigation-without-resolve -->
					({#each n.sources as s, i (i)}{i ? SOURCE_SEPARATOR : ''}<a
							href={s.url}
							target="_blank"
							rel="noopener noreferrer"
						>
							{s.citation}
						</a>{/each})
					<!-- eslint-enable svelte/no-navigation-without-resolve -->
				</p>{/each}
		{/if}
		{#if unused.length}
			<h5>Found but not used</h5>
			{#each unused as u (u.title)}
				<p>
					{u.title}:
					<!-- eslint-disable-next-line svelte/no-navigation-without-resolve -->
					<a href={u.source.url} target="_blank" rel="noopener noreferrer">{u.source.citation}</a>,
					{u.source.license}. {u.why}
				</p>
				<details class="unused">
					<summary>The {u.points.length} published values, in {u.unit}</summary>
					<table>
						<thead><tr><th scope="col">Date</th><th scope="col">Rate</th></tr></thead>
						<tbody>
							{#each u.points as [date, value] (date)}
								<tr><td>{dayOf(date)}</td><td class="num">{published(value)}</td></tr>
							{/each}
						</tbody>
					</table>
				</details>
			{/each}
		{/if}
		{#if older.length || subunits}
			<h5>Sub-units</h5>
			{#each older as unit (unit.text)}<p>
					<CurrencyText text={unit.text} near={[c.id]} except={c.id} />
					<!-- eslint-disable svelte/no-navigation-without-resolve -->
					({#each unit.sources as s, i (i)}{i ? SOURCE_SEPARATOR : ''}<a
							href={s.url}
							target="_blank"
							rel="noopener noreferrer"
						>
							{s.citation}
						</a>{/each})
					<!-- eslint-enable svelte/no-navigation-without-resolve -->
				</p>{/each}
			{#if subunits}<p>
					{older.length ? 'Decimal ones' : 'Names, ratios and symbols'}:
					<!-- eslint-disable-next-line svelte/no-navigation-without-resolve -->
					<a href={subunits.source?.url ?? wikiUrl} target="_blank" rel="noopener noreferrer">
						{subunits.source?.citation ?? `Wikipedia, “${c.wiki}”`}
					</a>{subunits.source ? '' : ' (infobox)'}.
				</p>{/if}
		{/if}
		{#if denominations}
			<h5>Banknotes and coins</h5>
			{#if denominationsFromInfobox}
				<p>
					{denominations.sources?.length
						? `${denominationsFromInfobox}:`
						: ended
							? 'Which were used, how commonly and when:'
							: 'Which are in use, rarely used or withdrawn:'}
					<!-- eslint-disable-next-line svelte/no-navigation-without-resolve -->
					<a href={wikiUrl} target="_blank" rel="noopener noreferrer">Wikipedia, “{c.wiki}”</a>
					{ended ? '(infobox and text)' : '(infobox)'}.
				</p>
			{/if}
			{#each denominations.sources ?? [] as s, i (i)}
				<p>
					{s.commemorative ? `Commemorative ${s.of}` : s.of === 'coins' ? 'Coins' : 'Banknotes'}:
					<!-- eslint-disable-next-line svelte/no-navigation-without-resolve -->
					<a href={s.url} target="_blank" rel="noopener noreferrer">{s.citation}</a>, read {dayOf(
						s.read
					)}.
				</p>
			{/each}
		{/if}
		<h5>Pictures and catalog</h5>
		<ul class="credits">
			{#each pictures as img, i (i)}
				{@const credit = img.credit !== undefined ? imageCredits[img.credit] : undefined}
				{@const back = img.other && imageCredits[img.other.credit]}
				{#if credit}
					<li>
						{img.alt}:
						<!-- eslint-disable-next-line svelte/no-navigation-without-resolve -->
						<a href={credit.url} target="_blank" rel="noopener noreferrer">
							{credit.file}
						</a>,
						{#if credit.author}<bdi>{credit.author}</bdi>,{/if}
						{#if credit.licenseUrl}
							<!-- eslint-disable-next-line svelte/no-navigation-without-resolve -->
							<a href={credit.licenseUrl} target="_blank" rel="noopener noreferrer">
								{credit.license}
							</a>{:else}{credit.license}{/if}, via {credit.via ??
							'Wikimedia Commons'}{#if img.dated}; dated by
							<!-- eslint-disable-next-line svelte/no-navigation-without-resolve -->
							<a href={img.dated.url} target="_blank" rel="noopener noreferrer">
								{img.dated.citation}
							</a>{:else}{img.infobox
								? ', from the Wikipedia article'
								: img.kind === 'era-flag'
									? '; dated by Wikidata'
									: ''}{/if}.
						{#if back}
							Its other side:
							<!-- eslint-disable-next-line svelte/no-navigation-without-resolve -->
							<a href={back.url} target="_blank" rel="noopener noreferrer">
								{back.file}
							</a>,
							{#if back.author}<bdi>{back.author}</bdi>,{/if}
							{#if back.licenseUrl}
								<!-- eslint-disable-next-line svelte/no-navigation-without-resolve -->
								<a href={back.licenseUrl} target="_blank" rel="noopener noreferrer">
									{back.license}
								</a>{:else}{back.license}{/if}, via {back.via ?? 'Wikimedia Commons'}.
						{/if}
					</li>
				{:else}
					<li>{img.alt}: flag-icons (MIT).</li>
				{/if}
			{/each}
			<li>
				{#if c.asset}Name and code: this converter’s own entry.{:else}Name, code, issuers and years
					in use: Unicode CLDR{c.id.startsWith('X-')
						? ', and this converter’s own entry for a currency ISO 4217 doesn’t list'
						: ''}.{/if}
				{#if c.drawn}Its sign is drawn by this app’s own font: {c.drawn}.{/if}
				{#if c.symbol && signCite}
					Symbol: as written in
					<!-- eslint-disable-next-line svelte/no-navigation-without-resolve -->
					<a href={signCite.url} target="_blank" rel="noopener noreferrer">
						{signCite.citation}
					</a>{#each c.symbolAlso ?? [] as also, i (also.url)}{i ? '; ' : '; see also '}
						<!-- eslint-disable-next-line svelte/no-navigation-without-resolve -->
						<a href={also.url} target="_blank" rel="noopener noreferrer">
							{also.citation}
						</a>{/each}.
					{#if c.symbolNote}{c.symbolNote}{/if}
				{:else if c.symbol && c.symbolSource === 'document'}Symbol: as written in a document that
					hasn’t loaded yet.
				{:else if c.symbol && c.symbolSource === 'emoji'}Symbol: a pictograph chosen by this
					converter, as the unit has no sign of its own.
				{:else if c.symbol}Symbol: {c.symbolSource === 'wikidata'
						? 'Wikidata (unit symbol)'
						: c.symbolSource === 'wikipedia'
							? 'the Wikipedia article'
							: c.id.startsWith('X-')
								? 'this converter’s own entry'
								: 'Unicode CLDR'}.{/if}
			</li>
			{#if c.sign && imageCredits[c.sign.credit]}
				{@const credit = imageCredits[c.sign.credit]!}
				<li>
					Sign {c.sign.char} (too new for most fonts), drawn from
					<!-- eslint-disable-next-line svelte/no-navigation-without-resolve -->
					<a href={credit.url} target="_blank" rel="noopener noreferrer">
						{credit.file}
					</a>, {credit.license}, via Wikimedia Commons; linked to the currency by Wikidata.
				</li>
			{/if}
		</ul>
	</section>
</div>

{#if AssetMap}<AssetMap
		bind:open={assetMapOpen}
		bind:asset={onAssetMap}
		{locale}
		{territoryNames}
	/>{/if}

<style>
	.open-map {
		padding: 0.35rem 0.8rem;
		border: 1.5px solid var(--rule);
		border-radius: var(--radius-sm);
		background: var(--surface);
		color: inherit;
		font: inherit;
		cursor: pointer;
	}
	.open-map:hover {
		background: var(--surface-2);
	}
	.detail {
		--cur: oklch(
			calc(var(--badge-l) + var(--shade, 0)) calc(var(--badge-c) * var(--chroma, 1)) var(--hue)
		);
		--cur-text: oklch(var(--cur-text-l) calc(var(--badge-c) * var(--chroma, 1)) var(--hue));
		font-size: 0.92rem;
	}
	.pinned {
		position: sticky;
		/* Flush with the top of the dialog's scrolling body, over its padding. */
		top: -1rem;
		z-index: 2;
		margin-top: -1rem;
		padding-top: 1rem;
		background: var(--surface);
		box-shadow: 0 6px 6px -6px rgb(0 0 0 / 0.25);
	}
	.nav {
		display: flex;
		gap: 0.5rem;
		min-width: 0;
		margin-bottom: 0.6rem;
	}
	.back {
		display: inline-flex;
		gap: 0.35rem;
		min-width: 0;
		padding: 0.3rem 0.6rem;
		border: 1.5px solid var(--border);
		border-radius: var(--radius-sm);
		background: var(--surface);
		color: inherit;
		font: inherit;
		font-weight: 600;
		cursor: pointer;
	}
	.back:last-child {
		flex: none;
	}
	.previous {
		overflow: hidden;
		text-overflow: ellipsis;
		white-space: nowrap;
	}
	header {
		display: flex;
		align-items: flex-start;
		gap: 1rem;
		padding: 0.9rem 1rem;
		border-top: 6px solid var(--cur);
		background: color-mix(in oklab, var(--cur) var(--cur-tint), var(--surface));
	}
	.title {
		flex: 1;
		min-width: 0;
	}
	.ids {
		display: flex;
		gap: 0.5rem;
		margin: 0;
	}
	.code {
		font-family: var(--mono);
		font-weight: 600;
		color: var(--cur-text);
	}
	.code.non-iso {
		font-style: italic;
		text-decoration: underline dotted;
	}
	.symbol {
		color: var(--text-muted);
	}
	h3 {
		margin: 0.1rem 0 0.35rem;
		font-family: var(--serif);
		font-size: 1.6rem;
		line-height: 1.15;
	}
	h3:focus {
		outline: none;
	}
	.tags {
		display: flex;
		flex-wrap: wrap;
		gap: 0.3rem;
		margin: 0;
		padding: 0;
		list-style: none;
	}
	.tags li {
		padding: 0.05rem 0.4rem;
		border: 1px solid var(--border);
		border-radius: var(--radius-sm);
		background: var(--surface);
		font-size: 0.68rem;
		font-weight: 600;
		letter-spacing: 0.06em;
		text-transform: uppercase;
		color: var(--text-muted);
	}
	.star {
		display: inline-grid;
		place-items: center;
		width: 2.25rem;
		height: 2.25rem;
		border: 1.5px solid var(--border);
		border-radius: var(--radius-sm);
		background: var(--surface);
		color: var(--text-muted);
		cursor: pointer;
	}
	.star svg {
		width: 1.2rem;
		height: 1.2rem;
		fill: none;
		stroke: currentColor;
		stroke-width: 1.6;
	}
	.star[aria-pressed='true'] {
		color: var(--accent-2);
	}
	.star[aria-pressed='true'] svg {
		fill: currentColor;
	}
	.cols {
		display: grid;
		grid-template-columns: minmax(14rem, 1fr) 2fr;
		gap: 1.25rem;
		margin-top: 1rem;
	}
	@media (max-width: 44rem) {
		.cols {
			grid-template-columns: 1fr;
		}
	}
	dl {
		display: grid;
		grid-template-columns: auto 1fr;
		gap: 0.25rem 0.75rem;
		margin: 0 0 0.75rem;
	}
	dt {
		font-size: 0.68rem;
		font-weight: 600;
		letter-spacing: 0.1em;
		text-transform: uppercase;
		color: var(--text-muted);
		padding-top: 0.15rem;
	}
	/* Its button makes the first line taller: the label keeps to the name's line, not to the top. */
	.level {
		align-self: baseline;
		padding-top: 0;
	}
	dd {
		margin: 0;
		min-width: 0;
		overflow-wrap: break-word;
	}
	/* Links in running text are shorter than 24 px; lines at least that far apart keep a wrapped
	   list's targets clear of each other (WCAG 2.5.8, target size). */
	.links {
		line-height: max(1.5em, 24px);
	}
	.mono {
		font-family: var(--mono);
		font-size: 0.82rem;
	}
	h4 {
		margin: 1.25rem 0 0.5rem;
		padding-bottom: 0.25rem;
		border-bottom: 1px solid var(--rule);
		font-family: var(--serif);
		font-size: 1.15rem;
	}
	/*
	 * With pictures: the pictures beside the facts, then the history across the full width, its
	 * lines kept to a readable length.
	 */
	.cols.with-pictures {
		grid-template-columns: minmax(16rem, 1fr) minmax(15rem, 1.25fr);
		grid-template-areas: 'pictures facts' 'history history';
		align-items: start;
	}
	/* As tall as the pictures beside it, with the buttons level with the picture's foot. */
	.with-pictures .facts {
		grid-area: facts;
		align-self: stretch;
		display: flex;
		flex-direction: column;
	}
	.with-pictures .use {
		margin-top: auto;
		padding-bottom: 1.6rem;
	}
	.with-pictures .pictures {
		grid-area: pictures;
	}
	.with-pictures .history {
		grid-area: history;
	}
	.with-pictures .history p {
		max-width: 72ch;
	}
	/* A quotation (QuotedPassage), its source line too, ends where the article's lines do. */
	.with-pictures .history :global(.excerpt) {
		max-width: 72ch;
	}
	@media (max-width: 44rem) {
		.cols.with-pictures {
			grid-template-columns: 1fr;
			grid-template-areas: 'pictures' 'facts' 'history';
		}
		.with-pictures .use {
			padding-bottom: 0;
		}
	}
	.facts h4,
	.pictures h4,
	.history .section-name {
		margin-top: 0.4rem;
	}
	.history h4 {
		margin-top: 0;
	}
	h5 {
		margin: 0.75rem 0 0.3rem;
		font-size: 0.72rem;
		font-weight: 600;
		letter-spacing: 0.1em;
		text-transform: uppercase;
		color: var(--accent);
	}
	.history p {
		margin: 0 0 0.6rem;
		font-family: var(--serif);
		font-size: 1.02rem;
		line-height: 1.5;
	}
	.history .attribution {
		font-family: var(--font);
		font-size: 0.78rem;
		color: var(--text-muted);
	}
	.units span {
		display: block;
	}
	.units span + span {
		margin-top: 0.25rem;
	}
	.unused table {
		border-collapse: collapse;
		margin-block: 0.25rem 0.75rem;
	}
	.unused th,
	.unused td {
		padding: 0.1rem 0.75rem 0.1rem 0;
		text-align: start;
	}
	.unused .num {
		text-align: end;
		font-variant-numeric: tabular-nums;
	}
	.denominations > span {
		display: block;
	}
	.denominations > span + span {
		margin-top: 0.25rem;
	}
	.denominations .group {
		display: inline;
		color: var(--text-muted);
	}
	.denominations .past {
		color: var(--text-muted);
	}
	.denominations .more {
		font-size: 0.85em;
	}
	.era-code {
		font-family: var(--mono);
		font-size: 0.92em;
		font-weight: 600;
	}
	.years {
		font-variant-numeric: tabular-nums;
	}
	.nowrap {
		white-space: nowrap;
	}
	.changes,
	.run {
		margin-right: 0.4em;
	}
	.runs {
		margin: 0;
		padding: 0;
		list-style: none;
	}
	.changes li {
		padding: 0.5rem 0;
		border-bottom: 1px solid var(--border);
	}
	.changes p {
		margin: 0;
	}
	/* Running text, so punctuation stays with the link before it (as flex items it wrapped alone). */
	.credits {
		margin: 0;
		padding: 0;
		list-style: none;
	}
	.credits li {
		padding: 0.2rem 0;
		/* Long file names. */
		overflow-wrap: anywhere;
	}
	.runs li {
		display: flex;
		flex-wrap: wrap;
		align-items: baseline;
		gap: 0.2rem 0.5rem;
		padding: 0.2rem 0;
	}
	.ref {
		min-width: 0;
		overflow-wrap: anywhere;
		color: var(--text-muted);
		font-size: 0.85rem;
	}
	.changes .ref {
		margin-top: 0.15rem;
	}
	.note {
		font-size: 0.82rem;
		color: var(--text-muted);
	}
	.picture {
		position: relative;
		flex: none;
		padding: 0.25rem 0.4rem 0.4rem 0.25rem;
		border: 1.5px solid transparent;
		border-radius: var(--radius-sm);
		background: none;
		cursor: zoom-in;
	}
	.picture:hover {
		border-color: var(--cur);
		background: var(--surface);
	}
	.zoom {
		position: absolute;
		top: -0.35rem;
		left: -0.35rem;
		width: 1.2rem;
		height: 1.2rem;
		padding: 0.1rem;
		border-radius: 50%;
		background: var(--surface);
		fill: none;
		stroke: var(--text);
		stroke-width: 1.6;
		stroke-linecap: round;
		opacity: 0;
		transition: opacity 0.12s;
	}
	.picture:hover .zoom,
	.picture:focus-visible .zoom {
		opacity: 1;
	}
	@media (max-width: 44rem) {
		/* The tags get the full width, under the picture and the name. */
		header {
			display: grid;
			grid-template-columns: auto 1fr auto;
			gap: 0 0.9rem;
			padding: 0.6rem 0.75rem;
		}
		.title {
			display: contents;
		}
		.ids {
			grid-area: 1 / 2;
			align-self: end;
		}
		h3 {
			grid-area: 2 / 2;
			margin-bottom: 0;
			font-size: 1.4rem;
		}
		header > :global(:first-child) {
			grid-area: 1 / 1 / 3 / 1;
			align-self: center;
		}
		.star {
			grid-area: 1 / 3 / 3 / 3;
			width: 2.5rem;
			height: 2.5rem;
		}
		.tags {
			grid-area: 3 / 1 / 3 / -1;
			margin-top: 0.5rem;
		}
	}
	@media (max-height: 30rem) {
		.pinned {
			position: static;
			box-shadow: none;
		}
	}
	.muted {
		color: var(--text-muted);
	}
	.error {
		color: var(--negative);
	}
</style>
