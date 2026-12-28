<script lang="ts">
	import { displayCode, normalize, type CurrencyIndex } from '#lib/data/catalog.js';
	import type { ShapeRef } from '#lib/domain/map.js';
	import { formatYear } from '#lib/domain/period.js';
	import {
		CONTINENTS,
		usedIn,
		type PlaceUse,
		type TimelinePlace
	} from '#lib/domain/place-timeline.js';
	import type { Currency, CurrencyId, Year } from '#lib/domain/types.js';

	/**
	 * Every place with the money used there in one year, in words (docs/spec.md §4.6, W10): the
	 * timeline's rows, without the bars.
	 */
	let {
		places,
		index,
		chosen,
		year,
		nameOf,
		colour,
		onchoose,
		onmap
	}: {
		places: readonly TimelinePlace[];
		index: CurrencyIndex;
		/** Only the places that used it that year, and it stands out. */
		chosen?: CurrencyId;
		year: Year;
		nameOf: (ref: ShapeRef) => string;
		colour: (c: Currency) => string;
		onchoose: (id: CurrencyId) => void;
		onmap: (ref: ShapeRef) => void;
	} = $props();

	const uid = $props.id();
	let query = $state('');
	let several = $state(false);

	const currencyName = (id: CurrencyId) => index.get(id)?.name ?? id;
	const fill = (id: CurrencyId) => colour(index.get(id) ?? ({ id } as Currency));
	/** What was used all over the place first. */
	const inOrder = (uses: PlaceUse[]) => uses.toSorted((a, b) => (a[3] ?? 0) - (b[3] ?? 0));

	const all = $derived(
		places
			.map((p) => ({ ...p, name: nameOf(p.ref), at: inOrder(usedIn(p, year)) }))
			.sort((a, b) => a.name.localeCompare(b.name, 'en'))
	);
	const groups = $derived.by(() => {
		const q = normalize(query.trim());
		const found = all.filter(
			(p) =>
				(!chosen || p.at.some((u) => u[0] === chosen)) &&
				(!several || p.at.length > 1) &&
				(!q ||
					normalize(p.name).includes(q) ||
					p.at.some(
						(u) => normalize(currencyName(u[0])).includes(q) || normalize(displayCode(u[0])) === q
					))
		);
		return CONTINENTS.map((name) => {
			const here = found.filter((p) => p.continent === name);
			return {
				name,
				rows: here.filter((p) => p.at.length),
				none: here.filter((p) => !p.at.length)
			};
		}).filter((g) => g.rows.length || g.none.length);
	});
	const count = $derived(groups.reduce((n, g) => n + g.rows.length, 0));
</script>

<div class="places">
	<div class="controls">
		<label>
			<span class="visually-hidden">Find a place or a currency</span>
			<input
				type="search"
				placeholder="Find a place or a currency"
				bind:value={query}
				autocomplete="off"
			/>
		</label>
		<label>
			<input type="checkbox" bind:checked={several} /> Several at once in {formatYear(year)}
		</label>
		<span class="count" role="status">{count} {count === 1 ? 'place' : 'places'} with money</span>
	</div>

	<!-- Scrolls, so it takes the focus for the keyboard. -->
	<!-- svelte-ignore a11y_no_noninteractive_tabindex -->
	<div
		class="scroll"
		role="region"
		aria-label="Places and their money in {formatYear(year)}"
		tabindex="0"
	>
		{#each groups as g (g.name)}
			<section aria-labelledby="{uid}-{g.name}">
				<h3 id="{uid}-{g.name}">{g.name}</h3>
				{#if g.rows.length}
					<ul>
						{#each g.rows as p (p.ref)}
							<li>
								<button
									type="button"
									class="place"
									title="Show on the map in {formatYear(year)}"
									onclick={() => onmap(p.ref)}
								>
									{p.name}
								</button>
								<span class="money">
									{#each p.at as u (`${u[0]}${u[1]}`)}
										<span class="one" class:chosen={u[0] === chosen}>
											<i class="key" class:part={u[3]} style:--fill={fill(u[0])} aria-hidden="true"
											></i>
											<span>
												<button type="button" onclick={() => onchoose(u[0])}>
													{currencyName(u[0])}
												</button>
												<span class="code">{displayCode(u[0])}</span>{#if u[3]}<small>
														in part
													</small>{/if}
											</span>
										</span>
									{/each}
								</span>
							</li>
						{/each}
					</ul>
				{/if}
				{#if g.none.length}
					<p class="none">
						None in the app’s data for {formatYear(year)}: {g.none.map((p) => p.name).join(', ')}.
					</p>
				{/if}
			</section>
		{:else}
			<p class="none">
				No place matches{several ? ` with several currencies in ${formatYear(year)}` : ''}.
			</p>
		{/each}
	</div>
</div>

<style>
	.places {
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
	.controls input[type='search'] {
		width: 16rem;
		max-width: 100%;
		font: inherit;
		color: inherit;
		background: var(--surface);
		border: 1.5px solid var(--border);
		border-radius: var(--radius-sm);
		padding: 0.3rem 0.45rem;
	}
	.count,
	.none,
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
		padding: 0 0.6rem 0.6rem;
	}
	h3 {
		margin: 0;
		padding: 0.7rem 0 0.3rem;
		font-size: 1rem;
	}
	ul {
		margin: 0;
		padding: 0;
		list-style: none;
		columns: 22rem;
		column-gap: 1.5rem;
	}
	li {
		display: grid;
		grid-template-columns: minmax(0, 2fr) minmax(0, 3fr);
		gap: 0.75rem;
		padding: 0.25rem 0;
		border-top: 1px solid var(--border);
		break-inside: avoid;
	}
	button {
		padding: 0;
		border: 0;
		background: none;
		color: inherit;
		font: inherit;
		text-align: left;
		overflow-wrap: anywhere;
		cursor: pointer;
	}
	button:hover {
		text-decoration: underline;
	}
	.place {
		align-self: start;
		font-weight: 600;
	}
	.one {
		display: flex;
		gap: 0.45rem;
	}
	.one small {
		margin-left: 0.35rem;
		white-space: nowrap;
	}
	.code {
		font-family: var(--mono);
		font-size: 0.85rem;
		font-weight: 600;
		white-space: nowrap;
	}
	.chosen {
		font-weight: 600;
	}
	.key {
		flex: none;
		width: 0.9rem;
		height: 0.9rem;
		margin-top: 0.3rem;
		border: 1px solid var(--border);
		background: var(--fill);
	}
	.key.part {
		background:
			radial-gradient(circle at 25% 25%, var(--fill) 1.1px, transparent 1.4px) 0 0 / 5px 5px,
			radial-gradient(circle at 75% 75%, var(--fill) 1.1px, transparent 1.4px) 0 0 / 5px 5px,
			color-mix(in srgb, var(--fill) 35%, var(--surface-2));
	}
	.none {
		margin: 0;
		padding: 0.5rem 0;
		border-top: 1px solid var(--border);
	}
	@media (max-width: 50rem) {
		.count {
			margin-left: 0;
		}
	}
</style>
