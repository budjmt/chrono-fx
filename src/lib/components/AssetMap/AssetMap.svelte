<script lang="ts">
	import { untrack } from 'svelte';
	import Dialog from '#lib/components/primitives/Dialog.svelte';
	import TierBadge from '#lib/components/primitives/TierBadge.svelte';
	import { DIGITAL_ASSETS } from '#lib/data/assets.js';
	import { loadAssetMap } from '#lib/data/loader.js';
	import {
		bandsIn,
		dayText,
		firstMapYear,
		midYear,
		NAMED_UNDATED,
		SEIZURE_KINDS,
		seizedBy,
		spanText,
		STATUS_INFO,
		STATUSES,
		statusesIn,
		symbolsFor,
		UNIT,
		type AssetMapData,
		type AssetRule,
		type AssetStatus,
		type Quarters,
		type Seizure
	} from '#lib/domain/asset-map.js';
	import type { CurrencyId, Tier, Year } from '#lib/domain/types.js';
	import { territoryName } from '#lib/format/coverage.js';
	import { Layer } from '#lib/stores/layers.svelte.js';
	import AssetMapView from './AssetMapView.svelte';
	import { heightOf, MARK_NAMES, SYMBOLS, WHOLE, type MarkKind } from './clusters.js';

	/**
	 * Where a digital asset was allowed in a year, and what authorities seized, sold or gave back
	 * (docs/spec.md §4.6, R-176). The list beside the map says the same in words, with the sources.
	 */
	let {
		open = $bindable(false),
		asset = $bindable(),
		locale,
		territoryNames
	}: {
		open?: boolean;
		asset: CurrencyId;
		locale?: string;
		territoryNames?: Record<string, string>;
	} = $props();

	const layer = new Layer('asset-map', () => (open = false));
	$effect(() => {
		if (open) untrack(() => void layer.push(() => open));
	});

	let data = $state.raw<AssetMapData>();
	let failed = $state(false);
	function load() {
		failed = false;
		loadAssetMap(fetch).then(
			(d) => (data = d),
			() => (failed = true)
		);
	}
	$effect(() => {
		if (open && !untrack(() => data)) load();
	});

	let shows = $state<'rules' | 'seizures'>('rules');
	const chosen = $derived(DIGITAL_ASSETS.find((c) => c.id === asset)!);
	const last = $derived(data ? Number(data.through.slice(0, 4)) : 0);
	const first = $derived(firstMapYear(chosen.asset!.pricesFrom));
	/** Kept from one asset to the next; the last year at first. */
	let wanted = $state<Year>();
	const year = $derived(Math.min(last, Math.max(first, wanted ?? last)));

	const place = (code: string) => data?.unions[code]?.name ?? territoryName(code, territoryNames);
	const byName = (a: string, b: string) => place(a).localeCompare(place(b), 'en');
	const number = (n: number) =>
		n.toLocaleString(locale, { maximumFractionDigits: n < 100 ? 2 : 0 });

	const statuses = $derived(data && statusesIn(data, asset, year));
	const seized = $derived(data && seizedBy(data, asset, year));
	const seizedPlaces = $derived(
		seized ? [...seized.seizures.keys()].toSorted((a, b) => byName(a, b)) : []
	);
	const namedPlaces = $derived(
		seized ? [...seized.named.keys()].toSorted((a, b) => byName(a, b)) : []
	);

	const KINDS: MarkKind[] = [...SEIZURE_KINDS, 'named'];
	const amount = (s: Seizure) => `${s.approximate ? 'about ' : ''}${number(s.amount)} ${asset}`;
	const title = $derived(
		shows === 'rules'
			? `Was ${chosen.name} allowed in ${year}?`
			: `What authorities did with ${chosen.name}, to the end of ${year}`
	);
</script>

{#snippet swatch(status: AssetStatus)}
	<svg class="swatch" viewBox="0 0 20 14" aria-hidden="true">
		<rect width="20" height="14" fill="url(#asset-key-{status})" />
	</svg>
{/snippet}

{#snippet symbol(kind: MarkKind, quarters: Quarters = 4)}
	{@const s = SYMBOLS[kind]}
	{@const shape = s.shape(heightOf(quarters))}
	<svg
		class="symbol"
		class:open={s.open}
		viewBox="-6 {-WHOLE - 1} 12 {WHOLE + 2}"
		style:--ev="var({s.colour})"
		aria-hidden="true"
	>
		<path d={shape.path} />
		<path class="detail" d={shape.detail} />
	</svg>
{/snippet}

{#snippet from(r: { source: string; url: string; tier: Tier }, subject: string)}
	<span class="from">
		<TierBadge tier={r.tier} compact {subject}>
			<p>From {r.source}.</p>
		</TierBadge>
		<!-- eslint-disable-next-line svelte/no-navigation-without-resolve -->
		<a href={r.url} target="_blank" rel="noopener noreferrer">{r.source}</a>
	</span>
{/snippet}

{#snippet about(rule: AssetRule, name: string)}
	<small>{rule.what}</small>
	{@render from(rule, `the rule in ${name}`)}
{/snippet}

<Dialog id="asset-map" title="Digital assets by country" note={chosen.name} bind:open fill>
	{#if failed}
		<p class="message">
			The map couldn’t be loaded. <button type="button" onclick={load}>Try again</button>
		</p>
	{:else if !data || !statuses || !seized}
		<p class="message" role="status">Loading the map…</p>
	{:else}
		<div class="layout">
			<!-- The key's patterns, apart from the map's own, which keep their size as it is enlarged. -->
			<svg class="patterns" aria-hidden="true">
				<defs>
					{#each STATUSES as s (s)}{@render pattern(`asset-key-${s}`, s, 1)}{/each}
				</defs>
			</svg>
			<header>
				<div class="choices" role="group" aria-label="Digital asset">
					{#each DIGITAL_ASSETS as c (c.id)}
						<button type="button" aria-pressed={c.id === asset} onclick={() => (asset = c.id)}>
							{c.name}
						</button>
					{/each}
				</div>
				<div class="choices" role="group" aria-label="What the map shows">
					<button type="button" aria-pressed={shows === 'rules'} onclick={() => (shows = 'rules')}>
						Is it allowed?
					</button>
					<button
						type="button"
						aria-pressed={shows === 'seizures'}
						onclick={() => (shows = 'seizures')}
					>
						Seized, sold and returned
					</button>
				</div>
				<h3 aria-live="polite">{title}</h3>
				<p class="hint">
					{#if shows === 'rules'}
						Rules on 1 July. A ban doesn’t mean that nobody used it. Places in dispute (dashed) show
						their administrator’s rules, not whose land it is.
					{:else}
						One whole symbol is about {number(UNIT[asset]!)}
						{asset}, and a shorter one a part of that. The same coins can appear twice, seized and
						then sold, so they don’t add up. A seizure is not a conviction.
					{/if}
				</p>
			</header>

			<div class="stage">
				<AssetMapView {data} {asset} {year} {shows} {place} {amount} label={title} {pattern} />
			</div>

			<div class="time">
				<button
					type="button"
					class="step"
					aria-label="The year before"
					title="The year before"
					disabled={year <= first}
					onclick={() => (wanted = year - 1)}
				>
					<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M12.5 4.5 7 10l5.5 5.5" /></svg>
				</button>
				<output class="year">{year}</output>
				<button
					type="button"
					class="step"
					aria-label="The next year"
					title="The next year"
					disabled={year >= last}
					onclick={() => (wanted = year + 1)}
				>
					<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M7.5 4.5 13 10l-5.5 5.5" /></svg>
				</button>
				<span class="end">{first}</span>
				<input
					type="range"
					min={first}
					max={last}
					step="1"
					value={year}
					aria-label="Year on the map"
					oninput={(e) => (wanted = +e.currentTarget.value)}
				/>
				<span class="end">{last}</span>
			</div>

			<!-- Scrolls by itself beside the map, so the keyboard must reach it. -->
			<!-- svelte-ignore a11y_no_noninteractive_tabindex -->
			<div class="list" role="region" aria-label="The same in words" tabindex="0">
				{#if shows === 'rules'}
					{#each STATUSES.filter((s) => statuses.has(s)) as s (s)}
						{@const places = statuses.get(s)!.toSorted((a, b) => byName(a.place, b.place))}
						<h4>
							{@render swatch(s)}
							{STATUS_INFO[s].name} <span class="count">{places.length}</span>
						</h4>
						<ul>
							{#each places as p (p.place)}
								<li>
									<strong>{place(p.place)}</strong>
									{#if p.rule}
										<span class="since">since {dayText(p.rule.from)}</span>
										{@render about(p.rule, place(p.place))}
									{/if}
									{#if p.also.length}
										<small>
											Also shown in {p.also
												.map((d) => (d.rest ? `part of ${d.name}` : d.name))
												.join('; ')}.
										</small>
									{/if}
									{#if p.later}
										<div class="later">
											{@render swatch(p.later.status)}
											From {dayText(p.later.from)}: <b>{STATUS_INFO[p.later.status].name}</b>
											{@render about(p.later, place(p.place))}
										</div>
									{/if}
								</li>
							{/each}
						</ul>
					{:else}
						<h4>Nothing known for {year}</h4>
						<p class="hint">No source read for this project gives a rule for that year.</p>
					{/each}
				{:else}
					{#each seizedPlaces as code (code)}
						<h4>{place(code)}</h4>
						<ul>
							{#each seized.seizures.get(code)! as e (e)}
								<li class="event">
									{@render symbol(e.kind, symbolsFor(asset, e.amount)[0])}
									<div>
										<strong>{MARK_NAMES[e.kind]}</strong>: {amount(e)}
										<small>
											{spanText(e.from, e.to)}{e.part ? `, ${e.part}` : ''}{e.case
												? `. ${e.case}`
												: ''}.{e.standing ? ` ${e.standing}.` : ''}
										</small>
										{@render from(e, `this figure for ${place(code)}`)}
									</div>
								</li>
							{/each}
						</ul>
					{:else}
						<h4>No coins on record</h4>
						<p class="hint">That isn’t the same as none seized.</p>
					{/each}
					{#if namedPlaces.length}
						<h4>{@render symbol('named')} Named by a regulator</h4>
						<ul>
							{#each namedPlaces as code (code)}
								{#each seized.named.get(code)! as n (n)}
									<li>
										<strong>{place(code)}</strong>
										<span class="since">
											{n.from
												? dayText(n.from)
												: `listed by ${NAMED_UNDATED}; since when isn’t known`}
										</span>
										<small>{n.what}.</small>
										{@render from(n, `what ${place(code)} says`)}
									</li>
								{/each}
							{/each}
						</ul>
					{/if}
				{/if}
			</div>

			<footer>
				<ul class="key" aria-label="Key">
					{#if shows === 'rules'}
						{#each STATUSES as s (s)}
							<li>
								{@render swatch(s)}
								<span><b>{STATUS_INFO[s].name}</b>: {STATUS_INFO[s].means}</span>
							</li>
						{/each}
						{#if bandsIn(data, asset, midYear(year)).length}
							<li>
								<i class="bands" aria-hidden="true"></i>
								<span><b>Bands</b>: two authorities each hold a part, and their rules differ</span>
							</li>
						{/if}
					{:else}
						{#each KINDS as k (k)}<li>{@render symbol(k)} <b>{MARK_NAMES[k]}</b></li>{/each}
						<li>
							<span class="heights">
								{#each [1, 2, 3, 4] as const as q (q)}{@render symbol('held', q)}{/each}
							</span>
							<span>
								<b>Height</b>: a quarter or less, a half, three quarters or all of {number(
									UNIT[asset]!
								)}
								{asset}
							</span>
						</li>
					{/if}
				</ul>
				<p class="hint">
					Read to {dayText(data.through)}.
					{#if shows === 'rules'}
						Many countries haven’t been read yet and are “not known”. The work began from a survey’s
						lists of bans, so bans are more complete here than permissions. It isn’t legal advice.
					{:else}
						A country without symbols has none on record here, which isn’t the same as none seized.
						Cases still open are marked in the list.
					{/if}
					Borders are today’s, from Natural Earth.
				</p>
			</footer>
		</div>
	{/if}
</Dialog>

<!-- A status's colour and, where it needs one, its hatching: never told apart by colour alone. -->
{#snippet pattern(id: string, status: AssetStatus, scale: number)}
	<pattern
		{id}
		width="6"
		height="6"
		patternUnits="userSpaceOnUse"
		patternTransform="scale({scale})"
	>
		<rect width="6" height="6" style:fill="var(--{status})" />
		{#if status === 'hold'}
			<path d="M-1 7 7 -1M-1 -1 7 7" style:stroke="var(--hold-line)" stroke-width="0.7" />
		{:else if status === 'use'}
			<path d="M-1 7 7 -1" style:stroke="var(--use-line)" stroke-width="0.9" />
		{:else if status === 'restricted'}
			<path d="M0 3H6" stroke="#16181f" stroke-opacity="0.55" stroke-width="0.9" />
		{:else if status === 'unclear'}
			<path d="M3 0V6" stroke="#16181f" stroke-opacity="0.55" stroke-width="0.9" />
		{/if}
	</pattern>
{/snippet}

<style>
	/* The reds are bans and the blues what is legal (the user, 2026-12-31 and 2027-01-01): dark red
	   for a ban even on holding, red for one on use or trade. Measured apart in ordinary and
	   colour-blind sight and in grey (docs/research/investigations/R-176-…/TASK.md). */
	.layout {
		--hold: light-dark(#700a13, #a01a28);
		--hold-line: light-dark(#943038, #c8505c);
		--use: light-dark(#d9231f, #f4483e);
		--use-line: light-dark(#8f120f, #a81c14);
		--restricted: #f0a92e;
		--unclear: #a77fc0;
		--tender: #1d5fbf;
		--legal: #8cc4f4;
		--nofound: #cfc8b4;
		--unknown: light-dark(#f8f6f0, #2e2c27);
		--sea: light-dark(#e3ebf0, #12161b);
		--land: light-dark(#dcd8cb, #45423a);
		--ev-seized: light-dark(#5a2a94, #a981f0);
		--ev-forfeited: light-dark(#e56db1, #ff9fd6);
		--ev-held: light-dark(#b08a5b, #a07c4c);
		--ev-sold: light-dark(#0a6a48, #2fa37c);
		--ev-returned: light-dark(#1797a8, #5fd3e0);
		--ev-named: var(--text);
		flex: 1;
		min-height: 0;
		display: grid;
		grid-template:
			'head head' auto 'stage list' minmax(0, 1fr) 'time list' auto 'foot foot' auto / minmax(
				0,
				1fr
			)
			21rem;
		gap: 0.5rem 0.9rem;
	}
	.patterns {
		position: absolute;
		width: 0;
		height: 0;
	}
	.message {
		padding: 1.5rem;
	}
	header {
		grid-area: head;
		display: flex;
		flex-wrap: wrap;
		gap: 0.4rem 1rem;
	}
	header h3,
	header .hint {
		flex-basis: 100%;
	}
	h3 {
		margin: 0.2rem 0 0;
		font-size: 1.15rem;
	}
	.hint {
		margin: 0;
		color: var(--text-muted);
		font-size: 0.8125rem;
	}
	.choices {
		display: flex;
		flex-wrap: wrap;
		gap: 0.3rem;
	}
	button {
		font: inherit;
		color: inherit;
		touch-action: manipulation;
	}
	.choices button,
	.message button {
		padding: 0.3rem 0.7rem;
		border: 1.5px solid var(--border);
		border-radius: var(--radius-sm);
		background: var(--surface);
		cursor: pointer;
	}
	.choices button:hover {
		border-color: var(--rule);
	}
	.choices button[aria-pressed='true'] {
		border-color: var(--ink);
		background: var(--ink);
		color: var(--ink-contrast);
	}
	.stage {
		grid-area: stage;
		position: relative;
		min-height: 0;
		border: 1.5px solid var(--border);
		background: var(--sea);
		overflow: hidden;
	}
	.time {
		grid-area: time;
		display: flex;
		align-items: center;
		gap: 0.4rem;
	}
	.step {
		display: grid;
		place-items: center;
		width: 2.4rem;
		height: 2.4rem;
		padding: 0;
		border: 1.5px solid var(--border);
		border-radius: var(--radius-sm);
		background: none;
		cursor: pointer;
	}
	.step:hover:enabled {
		background: var(--surface-2);
	}
	.step:disabled {
		opacity: 0.4;
		cursor: default;
	}
	.step svg {
		width: 1.2rem;
		height: 1.2rem;
		fill: none;
		stroke: currentColor;
		stroke-width: 1.8;
	}
	.year {
		min-width: 3.2rem;
		text-align: center;
		font-weight: 600;
		font-variant-numeric: tabular-nums;
	}
	.end {
		color: var(--text-muted);
		font-size: 0.8125rem;
	}
	.time input {
		flex: 1;
		min-width: 0;
		height: 1.9rem;
		accent-color: var(--accent);
	}
	.list {
		grid-area: list;
		min-height: 0;
		overflow: auto;
	}
	.list:focus-visible {
		outline: 2px solid var(--focus);
		outline-offset: -2px;
	}
	h4 {
		display: flex;
		align-items: center;
		gap: 0.45rem;
		margin: 0.9rem 0 0.2rem;
		font-size: 1rem;
	}
	h4:first-child {
		margin-top: 0;
	}
	.count {
		color: var(--text-muted);
		font-weight: 400;
	}
	ul {
		margin: 0;
		padding: 0;
		list-style: none;
	}
	.list li {
		padding: 0.45rem 0;
		border-top: 1px solid var(--border);
	}
	.list li.event {
		display: flex;
		gap: 0.45rem;
	}
	.event > div {
		min-width: 0;
	}
	small {
		display: block;
		font-size: 0.875rem;
	}
	.since {
		color: var(--text-muted);
		font-size: 0.8125rem;
	}
	.from {
		display: flex;
		align-items: flex-start;
		gap: 0.4rem;
		margin-top: 0.2rem;
		font-size: 0.8125rem;
	}
	.from a {
		min-width: 0;
		overflow-wrap: anywhere;
	}
	.later {
		margin-top: 0.4rem;
		padding-left: 0.6rem;
		border-left: 2px solid var(--border);
	}
	.swatch {
		flex: none;
		width: 20px;
		height: 14px;
		vertical-align: -2px;
		border: 1px solid var(--text-muted);
	}
	.symbol {
		flex: none;
		width: 0.9rem;
		height: 1.5rem;
	}
	.symbol path {
		fill: var(--ev);
	}
	.symbol .detail {
		fill: var(--surface);
	}
	.symbol.open path {
		fill: none;
		stroke: var(--ev);
		stroke-width: 1.2;
		stroke-dasharray: 2.2 1.1;
	}
	.heights {
		display: inline-flex;
	}
	footer {
		grid-area: foot;
		padding-top: 0.4rem;
		border-top: 1px solid var(--border);
	}
	.key {
		display: flex;
		flex-wrap: wrap;
		gap: 0.25rem 1.1rem;
		margin-bottom: 0.3rem;
		font-size: 0.8125rem;
	}
	.key li {
		display: inline-flex;
		align-items: center;
		gap: 0.4rem;
	}
	.bands {
		flex: none;
		width: 20px;
		height: 14px;
		border: 1px solid var(--text-muted);
		background: repeating-linear-gradient(45deg, var(--restricted) 0 4px, var(--unknown) 4px 8px);
	}
	@media (max-width: 80rem) {
		.layout {
			grid-template-columns: minmax(0, 1fr) 17rem;
		}
	}
	/* A phone, or a tablet held upright: the map first, then the year, then the lists, all scrolling together. */
	@media (max-width: 50rem), (max-width: 70rem) and (orientation: portrait), (max-height: 34rem) {
		.layout {
			display: flex;
			flex-direction: column;
			overflow: auto;
		}
		header,
		.stage,
		.list,
		footer {
			flex: none;
		}
		.stage {
			height: max(15rem, min(56dvh, 62vw));
		}
		.list {
			overflow: visible;
		}
		.time input {
			height: 2.4rem;
		}
		footer {
			order: 1;
		}
		.list {
			order: 2;
		}
	}
	@media (forced-colors: active) {
		.stage,
		.swatch,
		.symbol,
		.bands {
			forced-color-adjust: none;
		}
	}
</style>
