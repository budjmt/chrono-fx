<script lang="ts" module>
	import { firstYear } from '#lib/data/catalog.js';
	import { formatPeriod, formatYear, formatYears, parsePeriod } from '#lib/domain/period.js';
	import type { Currency, CurrencyKind, Region } from '#lib/domain/types.js';

	export const REGION_LABELS: Record<Region, string> = {
		africa: 'Africa',
		americas: 'Americas',
		asia: 'Asia',
		europe: 'Europe',
		oceania: 'Oceania',
		international: 'International'
	};
	export const KIND_LABELS: Record<CurrencyKind, string> = {
		national: 'National',
		union: 'Monetary union',
		colonial: 'Colonial',
		private: 'Company or private money',
		camp: 'Ghetto or camp money',
		account: 'Unit of account',
		other: 'Other',
		digital: 'Digital asset'
	};

	/** What its countries are: who issued it, where it was used, or today's name for the place. */
	export function issuersLabel(c: Currency): string {
		// A company's or a people's own money isn't issued by the country it was used in.
		if (c.issuers.length > 1 || c.kind === 'private') return 'Used in';
		return c.placeToday ? 'Place today' : 'Issuer';
	}

	/** "1948–2002", "Since 1999", "Current". */
	export function yearsInUse(c: Currency): string {
		// When it began isn't what its data says.
		if (c.asset) return `Prices from ${formatPeriod(parsePeriod(c.asset.pricesFrom)!)}`;
		const from = firstYear(c);
		return c.validTo !== undefined
			? formatYears(from, c.validTo)
			: from !== undefined
				? `Since ${formatYear(from)}`
				: 'Current';
	}

	/**
	 * A currency's codes over time (Currency.eras), each with its years: "AFA 1927–2002,
	 * AFN since 2003".
	 */
	export function codesOverTime(c: Currency): { code: string; years: string }[] {
		const eras = c.eras ?? [];
		return eras.map((e, i) => {
			const next = eras[i + 1]?.from;
			const end = next !== undefined ? next - 1 : c.validTo;
			return {
				code: e.id.startsWith('X-') ? e.id.slice(2) : e.id,
				years:
					end !== undefined
						? formatYears(e.from, end)
						: e.from !== undefined
							? `since ${formatYear(e.from)}`
							: 'current'
			};
		});
	}
</script>

<script lang="ts">
	import { displayCode, listName } from '#lib/data/catalog.js';
	import type { CurrencyId, CurrencySummary } from '#lib/domain/types.js';
	import { codeNote, isIsoCode, symbolLang } from '#lib/format/currency.js';
	import { territoryName } from '#lib/format/coverage.js';
	import CoverageLines, { coverageLines } from './CoverageLines.svelte';
	import CurrencyIcon from '#lib/components/primitives/CurrencyIcon.svelte';
	import type { Side } from '#lib/stores/converter.svelte.js';
	import UseButtons from './UseButtons.svelte';
	import TextButton from '#lib/components/primitives/TextButton.svelte';
	import { colourOf } from '#lib/domain/currency-colour.js';

	/**
	 * S5: one currency, with what the converter has for it. Only the "As source" and "As target" buttons pick it; issuers
	 * filter the list to that country, and predecessors and successors jump to their own card.
	 */
	let {
		currency: c,
		summary,
		loading = false,
		territoryNames,
		nameOf,
		favorite,
		selected,
		side,
		onchoose,
		onfavorite,
		ondetails,
		onjump,
		onissuer
	}: {
		currency: Currency;
		summary: CurrencySummary | undefined;
		/** The summary is still loading (as opposed to absent). */
		loading?: boolean;
		territoryNames?: Record<string, string>;
		nameOf: (id: CurrencyId) => string;
		favorite: boolean;
		selected: Record<Side, CurrencyId>;
		/** The side the browser was opened for. */
		side: Side;
		onchoose: (side: Side) => void;
		onfavorite: () => void;
		ondetails: () => void;
		onjump: (id: CurrencyId) => void;
		onissuer: (territory: string) => void;
	} = $props();

	const MAX_ISSUERS = 3;
	const issuers = $derived(
		c.issuers.map((t) => ({ code: t, name: territoryName(t, territoryNames) }))
	);
	const shownIssuers = $derived(issuers.slice(0, MAX_ISSUERS));
	const lines = $derived(coverageLines(c, summary));
	const code = $derived(displayCode(c.id));
	const name = $derived(listName(c));
	const headingId = $derived(`card-${c.id}`);
	const chosen = $derived(selected[side] === c.id);
</script>

<!-- Lists in running text: each separator follows its item with no break between them, and
     names wrap like words (TextButton). -->
{#snippet codes(ids: CurrencyId[] | undefined)}
	{#each ids ?? [] as id, i (id)}<TextButton title="Show {nameOf(id)}" onclick={() => onjump(id)}>
			{displayCode(id)}
		</TextButton>{i < (ids?.length ?? 0) - 1 ? ', ' : ''}{/each}
{/snippet}

<article
	class="card"
	class:chosen
	class:historical={c.validTo !== undefined}
	style:--hue={colourOf(c).hue}
	style:--chroma={colourOf(c).chroma ?? 1}
	style:--shade={colourOf(c).shade}
	aria-labelledby={headingId}
	data-id={c.id}
	tabindex="-1"
>
	<div class="head">
		<CurrencyIcon currency={c} size="2rem" labelled view="button" />
		<div class="ids">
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
		</div>
		<button
			type="button"
			class="tool"
			aria-label="Details of {name}"
			title="History, sources and citations"
			onclick={ondetails}
		>
			<svg viewBox="0 0 20 20" aria-hidden="true">
				<circle cx="10" cy="10" r="7.5" />
				<path d="M10 9v5M10 6.2v.1" />
			</svg>
		</button>
		<button
			type="button"
			class="tool star"
			aria-pressed={favorite}
			aria-label="Favorite {name}"
			title={favorite ? 'Remove from favorites' : 'Add to favorites'}
			onclick={onfavorite}
		>
			<svg viewBox="0 0 20 20" aria-hidden="true">
				<path
					d="M10 2.2l2.4 5 5.4.6-4 3.7 1.1 5.3L10 14.1l-4.9 2.7 1.1-5.3-4-3.7 5.4-.6z"
					stroke-linejoin="round"
				/>
			</svg>
		</button>
	</div>
	<h3 id={headingId}>{name}</h3>
	<ul class="tags" aria-label="Classification">
		<li>{c.subregion?.name ?? REGION_LABELS[c.region]}</li>
		<li>{c.validTo === undefined ? 'Current' : 'Historical'}</li>
		<li>{KIND_LABELS[c.kind]}</li>
	</ul>
	<dl>
		<!-- None for gold and silver, which no one issues. -->
		{#if issuers.length}<dt>{issuersLabel(c)}</dt>
			<dd>
				{#each shownIssuers as t, i (t.code)}<TextButton
						title="Show currencies of {t.name}"
						onclick={() => onissuer(t.code)}
					>
						{t.name}
					</TextButton>{i < shownIssuers.length - 1
						? ', '
						: ''}{/each}{#if issuers.length > MAX_ISSUERS}<span
						title={issuers
							.slice(MAX_ISSUERS)
							.map((t) => t.name)
							.join(', ')}
					>
						{` and ${issuers.length - MAX_ISSUERS} more`}
					</span>{/if}
			</dd>{/if}
		<dt>In use</dt>
		<dd class="years">{yearsInUse(c)}</dd>
		{#if c.eras}
			<dt>Codes</dt>
			<dd class="years">
				{#each codesOverTime(c) as e, i (e.code)}<span class="nowrap">
						<span class="era-code">{e.code}</span>
						{e.years}
					</span>{i < c.eras.length - 1 ? ', ' : ''}{/each}
			</dd>
		{/if}
		{#if summary?.predecessors}
			<dt>Replaced</dt>
			<dd class="links">{@render codes(summary.predecessors)}</dd>
		{/if}
		{#if summary?.successors}
			<dt>Became</dt>
			<dd class="links">{@render codes(summary.successors)}</dd>
		{/if}
	</dl>
	<CoverageLines currency={c} {lines} {loading} />
	<div class="actions">
		<UseButtons id={c.id} {name} {selected} {side} {onchoose} />
	</div>
</article>

<style>
	.card {
		--cur: oklch(
			calc(var(--badge-l) + var(--shade, 0)) calc(var(--badge-c) * var(--chroma, 1)) var(--hue)
		);
		--cur-text: oklch(var(--cur-text-l) calc(var(--badge-c) * var(--chroma, 1)) var(--hue));
		display: flex;
		flex-direction: column;
		gap: 0.45rem;
		height: 100%;
		padding: 0 0.8rem 0.75rem;
		border: 1.5px solid var(--border);
		border-top: 5px solid var(--cur);
		border-radius: var(--radius-sm);
		background: linear-gradient(
			to bottom,
			color-mix(in oklab, var(--cur) var(--cur-tint), var(--surface)) 0 3.4rem,
			var(--surface) 3.4rem
		);
		transition: border-color 0.12s;
	}
	.card:hover,
	.card:focus-within {
		border-color: var(--cur);
	}
	.card.chosen {
		border-color: var(--accent);
		box-shadow: inset 0 0 0 1.5px var(--accent);
	}
	.card:global(.flash) {
		animation: flash 1.4s ease-out;
	}
	@keyframes flash {
		from {
			box-shadow: 0 0 0 4px var(--cur);
		}
	}
	.head {
		display: flex;
		align-items: center;
		gap: 0.5rem;
		min-height: 3.4rem;
	}
	.ids {
		display: flex;
		align-items: baseline;
		gap: 0.45rem;
		flex: 1;
		min-width: 0;
		margin-left: 0.4rem;
	}
	.code {
		font-family: var(--mono);
		font-weight: 600;
		letter-spacing: 0.02em;
		color: var(--cur-text);
	}
	.code.non-iso {
		font-style: italic;
		text-decoration: underline dotted;
		text-underline-offset: 0.2em;
	}
	.symbol {
		color: var(--text-muted);
	}
	h3 {
		margin: 0;
		font-family: var(--serif);
		font-size: 1.12rem;
		font-weight: 600;
		line-height: 1.2;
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
		font-size: 0.68rem;
		font-weight: 600;
		font-stretch: 85%;
		letter-spacing: 0.06em;
		text-transform: uppercase;
		color: var(--text-muted);
	}
	.tool {
		display: inline-grid;
		place-items: center;
		width: 2rem;
		height: 2rem;
		flex: none;
		border: 1.5px solid transparent;
		border-radius: var(--radius-sm);
		background: none;
		color: var(--text-muted);
		cursor: pointer;
	}
	.tool:hover {
		border-color: var(--border);
		color: var(--text);
	}
	.tool svg {
		width: 1.15rem;
		height: 1.15rem;
		fill: none;
		stroke: currentColor;
		stroke-width: 1.6;
		stroke-linecap: round;
	}
	.star[aria-pressed='true'] {
		color: var(--accent-2);
	}
	.star[aria-pressed='true'] svg {
		fill: currentColor;
	}
	dl {
		display: grid;
		grid-template-columns: auto 1fr;
		gap: 0.15rem 0.7rem;
		margin: 0;
		font-size: 0.82rem;
	}
	dt {
		font-size: 0.68rem;
		font-weight: 600;
		font-stretch: 85%;
		letter-spacing: 0.1em;
		text-transform: uppercase;
		color: var(--text-muted);
		padding-top: 0.12rem;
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
	.nowrap {
		white-space: nowrap;
	}
	.era-code {
		font-family: var(--mono);
		font-size: 0.92em;
		font-weight: 600;
	}
	.years {
		font-variant-numeric: tabular-nums;
	}
	/* The coverage and buttons at the foot, level across a row of cards. */
	.card > :global(.coverage) {
		margin-top: auto;
	}
	.actions {
		padding-top: 0.35rem;
	}
</style>
