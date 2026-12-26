<script lang="ts">
	import { leftOf, trackScale, widthOf, yearAt } from '#lib/components/YearPin/scale.js';
	import { displayCode, normalize, type CurrencyIndex } from '#lib/data/catalog.js';
	import type { ShapeRef } from '#lib/domain/map.js';
	import { formatYear, formatYears } from '#lib/domain/period.js';
	import {
		CONTINENTS,
		lanesOf,
		roundYears,
		usedIn,
		type Bar,
		type PlaceUse,
		type TimelinePlace
	} from '#lib/domain/place-timeline.js';
	import type { Currency, CurrencyId, Year } from '#lib/domain/types.js';

	/**
	 * Every place with the currencies used there, on one axis of years (docs/spec.md §4.6, W9): bars
	 * that overlap were in use together. The year of the map is marked across all rows.
	 */
	let {
		places,
		index,
		chosen,
		year,
		now,
		nameOf,
		colour,
		onyear,
		onchoose,
		onmap
	}: {
		places: readonly TimelinePlace[];
		index: CurrencyIndex;
		/** Only the places that used it, and it stands out. */
		chosen?: CurrencyId;
		year: Year;
		now: Year;
		nameOf: (ref: ShapeRef) => string;
		colour: (c: Currency) => string;
		onyear: (year: Year) => void;
		onchoose: (id: CurrencyId) => void;
		onmap: (ref: ShapeRef) => void;
	} = $props();

	const uid = $props.id();

	// ── The axis ─────────────────────────────────────────────────────────────
	const earliest = $derived(Math.min(...places.map((p) => p.uses[0]![1])));
	const STARTS = [1, 1000, 1500, 1800, 1900, 1945, 1990];
	let wanted = $state<Year>(1800);
	/** The start chosen, or an earlier one where the year marked would be off the axis. */
	const first = $derived(
		year >= wanted ? Math.max(wanted, earliest) : (STARTS.findLast((y) => y <= year) ?? earliest)
	);
	const edges = $derived(trackScale(first, now, Array(now - first + 1).fill('A')));
	let plotWidth = $state(0);
	const along = (y: Year) => (leftOf(edges, first, y) / 100) * plotWidth;
	const ticks = $derived(
		plotWidth ? roundYears(first, now, along, 58).filter((y) => plotWidth - along(y) > 40) : []
	);
	const mark = $derived((edges[year - first]! + edges[year - first + 1]!) / 2);

	// ── The rows ─────────────────────────────────────────────────────────────
	let query = $state('');
	let several = $state(false);
	const rows = $derived.by(() => {
		const q = normalize(query.trim());
		return places
			.filter((p) => !chosen || p.uses.some((u) => u[0] === chosen))
			.map((p) => ({ ...p, name: nameOf(p.ref), at: usedIn(p, year) }))
			.filter((p) => (!q || normalize(p.name).includes(q)) && (!several || p.at.length > 1))
			.map((p) => ({ ...p, ...lanesOf(p.uses, first, now) }))
			.sort((a, b) => a.name.localeCompare(b.name, 'en'));
	});
	const groups = $derived(
		CONTINENTS.map((name) => ({ name, rows: rows.filter((r) => r.continent === name) })).filter(
			(g) => g.rows.length
		)
	);
	let opened = $state<ShapeRef>();

	const currencyName = (id: CurrencyId) => index.get(id)?.name ?? id;
	const fill = (id: CurrencyId) => colour(index.get(id) ?? ({ id } as Currency));
	const active = (u: PlaceUse) => u[1] <= year && year <= (u[2] ?? Infinity);
	const span = ([, from, to]: PlaceUse) =>
		to === null ? `${formatYear(from)}–now` : formatYears(from, to);
	const describe = (u: PlaceUse) =>
		`${currencyName(u[0])}, ${span(u)}${u[3] ? ', in part or somewhere within' : ''}`;
	/** The name, or the code, or neither, as the bar has room. */
	const label = (b: Bar) => {
		const room = (widthOf(edges, first, b.from, b.to) / 100) * plotWidth;
		return (
			[currencyName(b.id), displayCode(b.id)].find((text) => room > text.length * 8 + 10) ?? ''
		);
	};

	function pick(e: MouseEvent & { currentTarget: HTMLElement }) {
		const { left, width } = e.currentTarget.getBoundingClientRect();
		onyear(yearAt(edges, first, Math.min(1, Math.max(0, (e.clientX - left) / width))));
	}
</script>

<div class="timeline">
	<div class="controls">
		<label>
			<span class="visually-hidden">Find a place</span>
			<input type="search" placeholder="Find a place" bind:value={query} autocomplete="off" />
		</label>
		<label>
			From
			<select value={first} onchange={(e) => (wanted = Number(e.currentTarget.value))}>
				<option value={earliest}>{formatYear(earliest)}</option>
				{#each STARTS.filter((y) => y > earliest) as y (y)}
					<option value={y} disabled={y > year}>{formatYear(y)}</option>
				{/each}
			</select>
		</label>
		<label>
			<input type="checkbox" bind:checked={several} /> Several at once in {formatYear(year)}
		</label>
		<span class="count" role="status">{rows.length} {rows.length === 1 ? 'place' : 'places'}</span>
	</div>

	<!-- Scrolls, so it takes the focus for the keyboard. -->
	<!-- svelte-ignore a11y_no_noninteractive_tabindex -->
	<div class="scroll" role="region" aria-label="Places and their currencies" tabindex="0">
		<div class="axis" aria-hidden="true">
			<span></span>
			<!-- svelte-ignore a11y_click_events_have_key_events, a11y_no_static_element_interactions -->
			<div class="plot" bind:clientWidth={plotWidth} onclick={pick}>
				{#each ticks as y (y)}
					<span class="tick" style:left="{leftOf(edges, first, y)}%">{formatYear(y)}</span>
				{/each}
				<span class="now" style:left="{mark * 100}%" class:late={mark > 0.9}>
					{formatYear(year)}
				</span>
			</div>
		</div>
		<div class="body">
			<div class="over" aria-hidden="true">
				{#each ticks as y (y)}<i style:left="{leftOf(edges, first, y)}%"></i>{/each}
			</div>
			<div class="over marked" aria-hidden="true"><b style:left="{mark * 100}%"></b></div>
			{#each groups as g (g.name)}
				<section aria-labelledby="{uid}-{g.name}">
					<h3 id="{uid}-{g.name}">{g.name}</h3>
					<ul>
						{#each g.rows as p (p.ref)}
							<li>
								<button
									type="button"
									class="place"
									aria-expanded={opened === p.ref}
									onclick={() => (opened = opened === p.ref ? undefined : p.ref)}
								>
									{p.name}
									<small>
										<span class="visually-hidden">In {formatYear(year)}:</span>
										{p.at
											.slice(0, 4)
											.map((u) => displayCode(u[0]))
											.join(' · ') || 'none in the app’s data'}{p.at.length > 4
											? ` and ${p.at.length - 4} more`
											: ''}
									</small>
								</button>
								<!-- The same in words opens under the name. -->
								<div class="plot bars" aria-hidden="true" style:--lanes={p.lanes} onclick={pick}>
									{#each p.bars as b (`${b.id}${b.from}`)}
										<button
											type="button"
											tabindex="-1"
											class="bar"
											class:part={b.use[3]}
											class:active={active(b.use)}
											class:quiet={chosen && b.id !== chosen}
											title={describe(b.use)}
											style:--fill={fill(b.id)}
											style:--lane={b.lane}
											style:left="{leftOf(edges, first, b.from)}%"
											style:width="{widthOf(edges, first, b.from, b.to)}%"
											onclick={(e) => {
												e.stopPropagation();
												onchoose(b.id);
											}}
										>
											{#if label(b)}<span>{label(b)}</span>{/if}
										</button>
									{/each}
								</div>
								{#if opened === p.ref}
									<div class="words">
										<button type="button" class="map" onclick={() => onmap(p.ref)}>
											Show on the map in {formatYear(year)}
										</button>
										<ul>
											{#each p.uses as u (`${u[0]}${u[1]}`)}
												<li class:active={active(u)}>
													<i
														class="key"
														class:part={u[3]}
														style:--fill={fill(u[0])}
														aria-hidden="true"
													></i>
													<span>
														<button type="button" class="link" onclick={() => onchoose(u[0])}>
															{currencyName(u[0])}
														</button>
														{span(u)}{u[3] ? '; in part or somewhere within' : ''}
													</span>
												</li>
											{/each}
										</ul>
									</div>
								{/if}
							</li>
						{/each}
					</ul>
				</section>
			{:else}
				<p class="none">
					No place matches{several ? ` with several currencies in ${formatYear(year)}` : ''}.
				</p>
			{/each}
		</div>
	</div>
</div>

<style>
	.timeline {
		--names: 11rem;
		height: 100%;
		display: flex;
		flex-direction: column;
		background: var(--surface);
	}
	.controls {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		gap: 0.4rem 1rem;
		padding: 0.45rem 0.6rem;
		border-bottom: 1px solid var(--border);
	}
	.controls label {
		display: inline-flex;
		align-items: center;
		gap: 0.4rem;
	}
	.controls input[type='search'],
	select {
		font: inherit;
		color: inherit;
		background: var(--surface);
		border: 1.5px solid var(--border);
		border-radius: var(--radius-sm);
		padding: 0.3rem 0.45rem;
	}
	.controls input[type='search'] {
		width: 11rem;
	}
	.count,
	small {
		color: var(--text-muted);
		font-size: 0.8125rem;
	}
	.count {
		margin-left: auto;
	}
	.scroll {
		flex: 1;
		min-height: 0;
		overflow-y: auto;
		scrollbar-gutter: stable;
	}
	.axis,
	section > ul > li {
		display: grid;
		grid-template-columns: var(--names) minmax(0, 1fr);
	}
	.axis {
		position: sticky;
		top: 0;
		z-index: 3;
		background: var(--surface);
		border-bottom: 1.5px solid var(--rule);
	}
	.axis .plot {
		height: 1.7rem;
		overflow: hidden;
	}
	.plot {
		position: relative;
		cursor: crosshair;
	}
	.tick,
	.now {
		position: absolute;
		bottom: 0.15rem;
		padding-left: 0.25rem;
		font-size: 0.75rem;
		white-space: nowrap;
	}
	.tick {
		color: var(--text-muted);
		border-left: 1px solid var(--border);
	}
	.now {
		padding: 0 0.3rem;
		background: var(--accent);
		color: var(--accent-contrast);
		font-weight: 600;
	}
	.now.late {
		transform: translateX(-100%);
	}
	.body {
		position: relative;
	}
	/* The years' lines and the year marked, across every row. */
	.over {
		position: absolute;
		inset: 0 0 0 var(--names);
		pointer-events: none;
	}
	/* Behind the bars; the year marked, before them. */
	.marked {
		z-index: 1;
	}
	.over i,
	.over b {
		position: absolute;
		inset-block: 0;
		border-left: 1px solid var(--border);
		opacity: 0.6;
	}
	.over b {
		border-left: 2px solid var(--accent);
		opacity: 1;
	}
	h3 {
		margin: 0;
		padding: 0.6rem 0.6rem 0.25rem;
		font-size: 1rem;
	}
	ul {
		margin: 0;
		padding: 0;
		list-style: none;
	}
	section > ul > li {
		border-top: 1px solid var(--border);
	}
	button {
		font: inherit;
		color: inherit;
		cursor: pointer;
	}
	.place {
		align-self: start;
		padding: 0.25rem 0.6rem;
		border: 0;
		background: none;
		text-align: left;
		overflow-wrap: anywhere;
	}
	.place:hover {
		background: var(--surface-2);
	}
	.place small {
		display: block;
	}
	.bars {
		min-height: calc(var(--lanes) * 1.3rem + 0.5rem);
	}
	.bar {
		position: absolute;
		top: calc(var(--lane) * 1.3rem + 0.3rem);
		height: 1.15rem;
		min-width: 3px;
		padding: 0;
		border: 0;
		background: var(--fill);
		box-shadow: inset -1px 0 0 var(--surface);
		color: #fff;
		font-size: 0.75rem;
		font-weight: 600;
		line-height: 1.15rem;
		text-align: left;
		white-space: nowrap;
		overflow: hidden;
	}
	.bar span {
		padding: 0 0.3rem;
	}
	.part {
		background:
			radial-gradient(circle at 25% 25%, var(--fill) 1.1px, transparent 1.4px) 0 0 / 5px 5px,
			radial-gradient(circle at 75% 75%, var(--fill) 1.1px, transparent 1.4px) 0 0 / 5px 5px,
			color-mix(in srgb, var(--fill) 35%, var(--surface-2));
	}
	.bar.part span {
		display: inline-block;
		background: var(--fill);
	}
	.bar.active {
		outline: 1.5px solid var(--text);
		outline-offset: -1.5px;
	}
	.bar.quiet {
		opacity: 0.4;
	}
	.bar:hover {
		opacity: 1;
		z-index: 2;
		outline: 2px solid var(--text);
	}
	.words {
		grid-column: 1 / -1;
		position: relative;
		z-index: 2;
		padding: 0.4rem 0.6rem 0.7rem;
		background: var(--surface-2);
	}
	.words ul {
		columns: 19rem;
		margin-top: 0.5rem;
	}
	.words li {
		display: flex;
		gap: 0.5rem;
		padding: 0.15rem 0;
		break-inside: avoid;
	}
	.words li.active {
		font-weight: 600;
	}
	.words .map {
		padding: 0.35rem 0.7rem;
		border: 1.5px solid var(--border);
		border-radius: var(--radius-sm);
		background: var(--surface);
	}
	.link {
		padding: 0;
		border: 0;
		background: none;
		text-align: left;
		font-weight: inherit;
		text-decoration: underline;
	}
	.key {
		flex: none;
		width: 1rem;
		height: 1rem;
		margin-top: 0.2rem;
		border: 1px solid var(--border);
	}
	.key:not(.part) {
		background: var(--fill);
	}
	.none {
		padding: 1rem;
	}
	@media (max-width: 50rem) {
		.timeline {
			--names: 6.6rem;
		}
		.place {
			padding-inline: 0.35rem;
			font-size: 0.875rem;
		}
		.count {
			margin-left: 0;
		}
	}
</style>
