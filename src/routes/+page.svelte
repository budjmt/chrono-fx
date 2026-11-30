<script lang="ts">
	import { onMount } from 'svelte';
	import { goto } from '$app/navigation';
	import { page } from '$app/state';
	import ConversionSide from '#lib/components/ConversionSide/ConversionSide.svelte';
	import { hueFor } from '#lib/components/primitives/GlyphBadge.svelte';
	import CurrencyPicker from '#lib/components/CurrencyPicker/CurrencyPicker.svelte';
	import Explanation from '#lib/components/Explanation/Explanation.svelte';
	import TierBadge from '#lib/components/primitives/TierBadge.svelte';
	import PinButton from '#lib/components/YearPin/PinButton.svelte';
	import YearPin from '#lib/components/YearPin/YearPin.svelte';
	import ReliabilityGuide from '#lib/components/References/ReliabilityGuide.svelte';
	import SourcesPanel from '#lib/components/References/SourcesPanel.svelte';
	import { CurrencyIndex, displayCode } from '#lib/data/catalog.js';
	import { coveredRange } from '#lib/domain/coverage.js';
	import { inUseAt } from '#lib/domain/lineage.js';
	import { formatDate, SLIDER_FIRST_YEAR } from '#lib/domain/period.js';
	import { TIER_INFO } from '#lib/domain/reliability.js';
	import type { Currency, RateSnapshot, Tier, Year } from '#lib/domain/types.js';
	import { isIsoCode, moneyOf, NON_ISO_NOTE, preDecimalNote } from '#lib/format/currency.js';
	import { describeFailure } from '#lib/format/failure.js';
	import { editableAmount, formatMoney, formatPercentChange } from '#lib/format/number.js';
	import { comparisonOf, describeLinkProblem, substitutionNotes } from '#lib/format/summary.js';
	import type { Side } from '#lib/stores/converter.svelte.js';
	import { AppSession } from '#lib/stores/session.svelte.js';
	import type { PageProps } from './$types';

	let { data }: PageProps = $props();

	const COMMON = ['USD', 'EUR', 'GBP', 'JPY', 'CNY', 'CHF', 'CAD', 'AUD', 'INR'];

	// The catalog is static for the page's lifetime; rates may refresh after load.
	// svelte-ignore state_referenced_locally
	const index = new CurrencyIndex(data.catalog.currencies);
	// svelte-ignore state_referenced_locally
	const session = new AppSession(index, data.rates);
	const conv = session.conv;

	const fromCurrency = $derived(index.get(conv.from));
	const toCurrency = $derived(index.get(conv.to));
	const empty = $derived(conv.text.trim() === '');
	const invalid = $derived(!empty && Number.isNaN(conv.parsed));

	/** Name the time of an unpinned side only when the other side is pinned. */
	const when = (y?: Year) =>
		y !== undefined
			? ` (${y})`
			: conv.fromYear !== undefined || conv.toYear !== undefined
				? ' (today)'
				: '';

	/** "$100.00 USD (1970)": the amount as the locale writes money, the code always. */
	const money = (c: Currency, v: number, y?: Year) => ({
		value: formatMoney(v, moneyOf(c), conv.locale),
		code: displayCode(c.id),
		iso: isIsoCode(c),
		when: when(y)
	});

	const summary = $derived.by(() => {
		const a = conv.amounts;
		if (!a || !fromCurrency || !toCurrency) return undefined;
		return {
			from: money(fromCurrency, a.from, conv.fromYear),
			to: money(toCurrency, a.to, conv.toYear)
		};
	});

	/** How an amount typed in the other decimal convention was read ("1,5" in English). */
	const readingNote = $derived.by(() => {
		const r = conv.reading;
		if (!r.guessed || Number.isNaN(r.value)) return undefined;
		return `Read “${conv.text.trim()}” as ${editableAmount(r.value, conv.locale)}.`;
	});

	// ── History (M2): loaded on demand ─────────────────────────────────────────
	$effect(() => session.syncHistory());

	/**
	 * Each side's shading depends on the other side's year. While that slider is being dragged,
	 * wait for it to settle (150 ms) instead of re-running a full sweep on every tick.
	 */
	let settledFromYear = $state<Year>();
	let settledToYear = $state<Year>();
	$effect(() => {
		const y = conv.fromYear;
		const t = setTimeout(() => (settledFromYear = y), settledFromYear === undefined ? 0 : 150);
		return () => clearTimeout(t);
	});
	$effect(() => {
		const y = conv.toYear;
		const t = setTimeout(() => (settledToYear = y), settledToYear === undefined ? 0 : 150);
		return () => clearTimeout(t);
	});

	/** Slider coverage per side (U2), from SLIDER_FIRST_YEAR to the current year. */
	function coverage(side: Side) {
		if (!conv.history || !conv.lineage) return undefined;
		const other = side === 'from' ? settledToYear : settledFromYear;
		const tiers = conv.tiersByYear(side, SLIDER_FIRST_YEAR, conv.currentYear, {
			otherYear: other
		});
		const range = coveredRange(tiers, SLIDER_FIRST_YEAR) ?? [conv.currentYear, conv.currentYear];
		return { tiers: tiers.slice(range[0] - SLIDER_FIRST_YEAR), min: range[0] };
	}
	// Depend on whether a side is pinned, not on its year, so dragging a slider doesn't recompute
	// every year's conversion (tiersByYear never reads the side's own year).
	const fromPinned = $derived(conv.fromYear !== undefined);
	const toPinned = $derived(conv.toYear !== undefined);
	const fromCoverage = $derived(fromPinned ? coverage('from') : undefined);
	const toCoverage = $derived(toPinned ? coverage('to') : undefined);

	/**
	 * S3: a pinned side lists currencies in use that year (with "Show all"); an unpinned side
	 * lists everything, grouped current / historical (S2). Historical ones convert through
	 * their successor at the fixed ratio.
	 */
	function scopeFor(year: Year | undefined) {
		return year === undefined
			? undefined
			: { label: `currencies in use in ${year}`, test: (c: Currency) => inUseAt(c, year) };
	}

	const failure = $derived(
		conv.result.ok
			? undefined
			: describeFailure(conv.result, {
					currencyName: (id) => index.get(id)?.name ?? id,
					economyName: (id) => conv.history?.economies[id]?.name ?? id
				})
	);

	/** F6: say when a side was taken as a predecessor or successor. */
	const substitutions = $derived(
		fromCurrency && toCurrency
			? substitutionNotes(conv.result, {
					from: fromCurrency,
					to: toCurrency,
					fromYear: conv.fromYear,
					toYear: conv.toYear,
					name: (id) => index.get(id)?.name ?? id
				})
			: []
	);

	/** Pre-decimal pounds are shown in decimal pounds; say so. */
	const unitNotes = $derived(
		[
			fromCurrency && preDecimalNote(fromCurrency, conv.fromYear),
			toCurrency && toCurrency.id !== fromCurrency?.id && preDecimalNote(toCurrency, conv.toYear)
		].filter((n) => !!n)
	);

	const allSources = $derived([
		...(conv.snapshot?.sources ?? []),
		...(conv.history?.sources ?? [])
	]);

	/** F9 side-by-side: the other method's answer for the derived side, and how far off it is. */
	const comparison = $derived.by(() => {
		const c = comparisonOf(conv.result, conv.alternative);
		const cur = conv.edited === 'from' ? toCurrency : fromCurrency;
		if (!c || !cur) return undefined;
		return { amount: money(cur, c.amount), diff: formatPercentChange(c.change, conv.locale) };
	});

	const linkNotices = $derived(
		session.linkProblems.map((p) =>
			describeLinkProblem(p, {
				from: fromCurrency?.name ?? conv.from,
				to: toCurrency?.name ?? conv.to
			})
		)
	);

	const METHODS = [
		{
			id: 'itc',
			label: 'Inflate, then convert',
			hint: 'Value in the source’s own economy, then exchanged'
		},
		{
			id: 'cti',
			label: 'Convert, then inflate',
			hint: 'Exchanged at the time, then valued in the target’s economy'
		}
	] as const;

	const tierNote = (t: Tier) => TIER_INFO[t].description;

	const ratesSource = $derived.by(() => {
		const snap: RateSnapshot | undefined = conv.snapshot;
		if (!snap) return undefined;
		const used = new Set(
			[conv.from, conv.to].map((c) => snap.rates[c]?.source).filter((s) => s && s !== 'definition')
		);
		const names = snap.sources.filter((s) => used.has(s.id)).map((s) => s.name.split(' (')[0]);
		return { names: names.join(' + ') || 'Frankfurter', date: snap.date };
	});

	onMount(() => session.start(page.url.searchParams, navigator.language));

	// U4: keep the URL in sync (shallow, replacing history so typing doesn't spam back-button).
	$effect(() => {
		const params = conv.toSearchParams().toString();
		// Compare with the browser's URL: after shallow navigation `page.url` still holds the URL
		// the page loaded with, so returning to those params would look like "no change".
		void page.url;
		if (!session.ready || params === new URL(location.href).searchParams.toString()) return;
		// Query-only URL keeps the current path (`/` when hosted, `.../index.html` from disk).
		// eslint-disable-next-line svelte/no-navigation-without-resolve
		goto(`?${params}`, { shallow: true, replace: true, state: {} });
	});

	function onInput(side: Side) {
		return (text: string) => conv.input(side, text);
	}
</script>

{#snippet moneyText(m: { value: string; code: string; iso: boolean; when: string })}
	<bdi>{m.value}</bdi>&nbsp;<span
		class="ccy"
		class:non-iso={!m.iso}
		title={m.iso ? undefined : NON_ISO_NOTE}
	>
		{m.code}
	</span>{m.when}
{/snippet}

<svelte:head>
	<title>Temporal Currency Converter</title>
</svelte:head>

<main>
	<header>
		<p class="kicker" aria-hidden="true">
			<span>Reference</span><span>/</span><span>Exchange</span>
		</p>
		<h1>Temporal Currency Converter</h1>
		<p class="tagline">Convert money between currencies and across time.</p>
	</header>

	{#if session.noTemporal}
		<p class="browser-warning" role="alert">
			<strong>Your browser is missing the JavaScript Temporal API.</strong>
			Conversions still work, but live rates and date features are off — showing rates from
			{data.rates.date}. Update your browser to get them.
		</p>
	{/if}

	{#each linkNotices as notice (notice)}
		<p class="notice link-notice" role="status">{notice}</p>
	{/each}

	<div class="card">
		<div class="sides">
			<ConversionSide
				id="from"
				heading="From"
				currency={fromCurrency}
				locale={conv.locale}
				when={conv.fromYear === undefined ? 'today' : String(conv.fromYear)}
				calculated={conv.edited === 'to'}
				amount={conv.display('from')}
				amountLabel="Amount in {fromCurrency?.name ?? conv.from}"
				invalid={conv.edited === 'from' && invalid}
				oninput={onInput('from')}
			>
				{#snippet picker()}
					<CurrencyPicker
						id="from-picker"
						label="Source currency"
						value={conv.from}
						{index}
						scope={scopeFor(conv.fromYear)}
						common={COMMON}
						onchange={(id) => conv.setCurrency('from', id)}
					/>
				{/snippet}
				{#snippet pinButton()}
					<PinButton
						side="source"
						pinned={conv.fromYear !== undefined}
						onpin={() => conv.setYear('from', 1990)}
						onunpin={() => conv.setYear('from', undefined)}
					/>
				{/snippet}
				{#snippet pin()}
					<YearPin
						id="from-pin"
						side="source"
						year={conv.fromYear}
						min={fromCoverage?.min ?? 1900}
						max={conv.currentYear}
						tiers={fromCoverage?.tiers}
						onchange={(y) => conv.setYear('from', y)}
					/>
				{/snippet}
			</ConversionSide>

			<div class="direction">
				<span class="arrow" aria-hidden="true">
					<span class="wide">→</span><span class="narrow">↓</span>
				</span>
				<button
					type="button"
					class="swap"
					onclick={() => conv.swap()}
					aria-label="Swap source and target"
					title="Swap source and target"
				>
					<svg viewBox="0 0 24 24" aria-hidden="true">
						<path
							d="M7 4 3 8l4 4M3 8h14M17 20l4-4-4-4M21 16H7"
							fill="none"
							stroke="currentColor"
							stroke-width="2"
							stroke-linecap="round"
							stroke-linejoin="round"
						/>
					</svg>
					<span>Swap</span>
				</button>
			</div>

			<ConversionSide
				id="to"
				heading="To"
				currency={toCurrency}
				locale={conv.locale}
				when={conv.toYear === undefined ? 'today' : String(conv.toYear)}
				calculated={conv.edited === 'from'}
				amount={conv.display('to')}
				amountLabel="Amount in {toCurrency?.name ?? conv.to}"
				invalid={conv.edited === 'to' && invalid}
				oninput={onInput('to')}
			>
				{#snippet picker()}
					<CurrencyPicker
						id="to-picker"
						label="Target currency"
						value={conv.to}
						{index}
						scope={scopeFor(conv.toYear)}
						common={COMMON}
						onchange={(id) => conv.setCurrency('to', id)}
					/>
				{/snippet}
				{#snippet pinButton()}
					<PinButton
						side="target"
						pinned={conv.toYear !== undefined}
						onpin={() => conv.setYear('to', 1990)}
						onunpin={() => conv.setYear('to', undefined)}
					/>
				{/snippet}
				{#snippet pin()}
					<YearPin
						id="to-pin"
						side="target"
						year={conv.toYear}
						min={toCoverage?.min ?? 1900}
						max={conv.currentYear}
						tiers={toCoverage?.tiers}
						onchange={(y) => conv.setYear('to', y)}
					/>
				{/snippet}
			</ConversionSide>
		</div>

		{#if conv.methodMatters}
			<fieldset class="method">
				<legend>Method</legend>
				{#each METHODS as m (m.id)}
					<label title={m.hint}>
						<input type="radio" name="method" value={m.id} bind:group={conv.method} />
						{m.label}
					</label>
				{/each}
			</fieldset>
		{/if}

		<div class="result" aria-live="polite">
			{#if summary}
				{@const tier = conv.result.ok ? conv.result.tier : 'A'}
				<p class="summary">
					<span class="from" style:--hue={fromCurrency ? hueFor(fromCurrency.id) : undefined}>
						{@render moneyText(summary.from)}
					</span>
					<!-- Conversions are estimates: ≈, in the result's reliability colour. -->
					<span class="approx" style:color="var(--tier-{tier.toLowerCase()})">
						<span aria-hidden="true">≈</span><span class="visually-hidden">approximately</span>
					</span>
					<strong
						class="to tier-{tier}"
						style:--hue={toCurrency ? hueFor(toCurrency.id) : undefined}
					>
						{@render moneyText(summary.to)}
					</strong>
					<TierBadge {tier} compact />
				</p>
				{#each substitutions as note (note)}<p class="substitution">{note}</p>{/each}
				{#each unitNotes as note (note.text)}<p class="substitution">
						{note.text}
						<!-- External source, not an app route. -->
						<!-- eslint-disable-next-line svelte/no-navigation-without-resolve -->
						<a href={note.url} target="_blank" rel="noopener">({note.citation})</a>
					</p>{/each}
				{#if readingNote}<p class="substitution">{readingNote}</p>{/if}
				{#if comparison}
					<p class="compare">
						The other method gives {@render moneyText(comparison.amount)} ({comparison.diff}).
					</p>
				{/if}
			{:else if empty}
				<!-- Nothing to convert yet; no error for an amount being typed. -->
			{:else if invalid}
				<p class="summary error">Enter a valid amount.</p>
			{:else if session.historyBlocking}
				<p class="summary error">
					{session.historyError}
					<button type="button" class="retry" onclick={() => session.retryHistory()}>Retry</button>
				</p>
			{:else if failure}
				<p
					class="summary {conv.result.ok || conv.result.reason !== 'history-loading'
						? 'error'
						: 'loading'}"
				>
					{failure}
				</p>
			{/if}
		</div>

		{#if conv.result.ok}
			<Explanation
				steps={conv.result.steps}
				tier={conv.result.tier}
				sources={allSources}
				economies={conv.history?.economies}
				caution={conv.result.tier === 'C' || conv.result.tier === 'D'
					? tierNote(conv.result.tier)
					: undefined}
				locale={conv.locale}
			/>
		{/if}
	</div>

	<footer>
		<h2>Sources</h2>
		{#if ratesSource}
			<p class="rates">
				Rates: {ratesSource.names},
				<time datetime={ratesSource.date} title={ratesSource.date}>
					{formatDate(ratesSource.date, conv.locale)}
				</time>
			</p>
		{/if}
		{#if session.ratesNotice ?? session.staleNotice}<p class="notice" role="status">
				{session.ratesNotice ?? session.staleNotice}
			</p>{/if}
		<p class="muted">
			Reference rates for information only. Each redenomination cites its source in “How this was
			calculated”; citations follow APA (7th ed.).
		</p>
		<ReliabilityGuide />
		<SourcesPanel
			sources={[...data.catalog.sources, ...(conv.snapshot?.sources ?? [])]}
			history={conv.history}
			onopen={() => (session.wantHistory = true)}
		/>
	</footer>
</main>

<style>
	main {
		max-width: 58rem;
		margin: 0 auto;
		padding: max(1.75rem, env(safe-area-inset-top)) max(1rem, env(safe-area-inset-right))
			max(2.5rem, env(safe-area-inset-bottom)) max(1rem, env(safe-area-inset-left));
	}

	/* Masthead: encyclopedia-style serif title over a double rule. */
	header {
		margin-bottom: 1.5rem;
		padding-bottom: 0.9rem;
		border-bottom: 3px double var(--rule);
	}
	.kicker {
		display: flex;
		gap: 0.45rem;
		margin: 0 0 0.35rem;
		font-size: 0.72rem;
		font-weight: 600;
		font-stretch: 85%;
		letter-spacing: 0.14em;
		text-transform: uppercase;
		color: var(--accent);
	}
	.kicker span:nth-child(2) {
		color: var(--accent-2);
	}
	h1 {
		margin: 0;
		font-family: var(--serif);
		font-size: clamp(1.85rem, 5.5vw, 2.75rem);
		font-weight: 500;
		line-height: 1.05;
		letter-spacing: -0.015em;
	}
	.tagline {
		margin: 0.4rem 0 0;
		font-family: var(--serif);
		font-size: 1.1rem;
		font-style: italic;
		color: var(--text-muted);
	}

	/* Ledger panel: hard edges, accent top rule, offset block shadow. */
	.card {
		display: flex;
		flex-direction: column;
		gap: 1.1rem;
		padding: clamp(1rem, 3vw, 1.75rem);
		border: 1.5px solid var(--rule);
		border-top: 6px solid var(--accent);
		border-radius: var(--radius);
		background: var(--surface);
		box-shadow: var(--shadow);
	}
	.sides {
		display: grid;
		grid-template-columns: 1fr;
		column-gap: 1.25rem;
		row-gap: 0.6rem;
	}
	.sides > :global(.side:last-child) {
		margin-top: 0.4rem;
	}
	@media (min-width: 44rem) {
		.sides {
			grid-template-columns: 1fr auto 1fr;
		}
		.sides > :global(.side:first-child) {
			grid-column: 1;
			grid-row: 1 / span 4;
		}
		.sides > :global(.side:last-child) {
			grid-column: 3;
			grid-row: 1 / span 4;
			margin-top: 0;
		}
		.direction {
			grid-column: 2;
			grid-row: 1 / span 4;
			align-self: center;
		}
	}
	/* The conversion runs From → To; Swap is a separate, labelled action under the arrow. */
	.direction {
		display: flex;
		flex-direction: column;
		align-items: center;
		justify-content: center;
		gap: 0.5rem;
		padding-block: 0.25rem;
	}
	.arrow {
		font-family: var(--serif);
		font-size: 3.4rem;
		font-weight: 500;
		line-height: 0.8;
		color: var(--accent);
	}
	.arrow .narrow {
		display: none;
	}
	@media (max-width: 43.99rem) {
		.arrow .wide {
			display: none;
		}
		.arrow .narrow {
			display: inline;
		}
	}
	.swap {
		display: inline-flex;
		align-items: center;
		gap: 0.35rem;
		padding: 0.35rem 0.7rem;
		border: 1.5px solid var(--border);
		border-radius: var(--radius);
		background: var(--surface);
		color: var(--text-muted);
		font: inherit;
		font-size: 0.85rem;
		font-weight: 600;
		cursor: pointer;
		transition:
			color 0.15s,
			border-color 0.15s;
	}
	.swap:hover,
	.swap:focus-visible {
		border-color: var(--accent-2);
		color: var(--accent-2);
	}
	.swap svg {
		width: 1.1rem;
		height: 1.1rem;
	}
	@media (max-width: 43.99rem) {
		.swap svg {
			transform: rotate(90deg);
		}
	}

	/* Result line: serif statement with tabular figures, like a ledger entry. */
	.result {
		min-height: 2.75rem;
		padding-top: 0.9rem;
		border-top: 1px solid var(--border);
	}
	.summary {
		display: flex;
		flex-wrap: wrap;
		align-items: baseline;
		gap: 0.2rem 0.6rem;
		margin: 0;
		font-family: var(--serif);
		font-size: clamp(1.3rem, 4vw, 1.85rem);
		font-variant-numeric: lining-nums tabular-nums;
		line-height: 1.2;
		overflow-wrap: anywhere;
	}
	/*
	 * The result sits on its own panel so currency colours stay legible in both themes: text
	 * uses each currency's hue at a lightness tuned per theme (--cur-text-l). The underline
	 * takes the result's tier colour and sits below descenders rather than through them.
	 */
	.summary {
		padding: 0.55rem 0.8rem 0.7rem;
		border: 1px solid var(--border);
		border-radius: var(--radius-sm);
		background: var(--result-bg);
	}
	.summary .from {
		color: oklch(var(--cur-text-l) calc(var(--badge-c) * 0.8) var(--hue, 250));
	}
	.summary .to {
		font-weight: 650;
		color: oklch(var(--cur-text-l) var(--badge-c) var(--hue, 250));
		text-decoration: underline 2px var(--tier-a);
		text-underline-position: under;
		text-underline-offset: 0.12em;
		text-decoration-skip-ink: none;
	}
	.approx {
		font-weight: 700;
	}
	.summary .to.tier-B {
		text-decoration-color: var(--tier-b);
	}
	.summary .to.tier-C {
		text-decoration-color: var(--tier-c);
	}
	.summary .to.tier-D {
		text-decoration-color: var(--tier-d);
	}
	.ccy {
		font-family: var(--mono);
		font-size: 0.62em;
		font-weight: 600;
		letter-spacing: 0.04em;
		vertical-align: 0.12em;
	}
	/* This app's own code for a pre-ISO currency, not an ISO 4217 one. */
	.ccy.non-iso {
		font-style: italic;
		text-decoration: underline dotted;
		text-underline-offset: 0.2em;
		cursor: help;
	}
	.retry {
		margin-left: 0.5rem;
		padding: 0.15rem 0.6rem;
		border: 1.5px solid currentColor;
		border-radius: var(--radius-sm);
		background: transparent;
		color: inherit;
		font: inherit;
		font-weight: 600;
		cursor: pointer;
	}
	.summary :global(.tier) {
		align-self: center;
		font-size: 0.9rem;
	}
	.summary.loading {
		font-family: var(--font);
		font-size: 1rem;
		color: var(--text-muted);
	}
	.reliability {
		align-self: center;
		font-size: 1rem;
	}
	.substitution,
	.compare {
		margin: 0.35rem 0 0;
		font-size: 0.88rem;
		color: var(--text-muted);
	}
	.method {
		display: flex;
		flex-wrap: wrap;
		gap: 0.35rem 1rem;
		margin: 0;
		padding: 0.5rem 0.75rem 0.6rem;
		border: 1px solid var(--border);
		border-radius: var(--radius-sm);
		font-size: 0.9rem;
	}
	.method legend {
		padding: 0 0.3rem;
		font-size: 0.72rem;
		font-weight: 600;
		letter-spacing: 0.14em;
		text-transform: uppercase;
		color: var(--text-muted);
	}
	.method label {
		display: inline-flex;
		align-items: center;
		gap: 0.35rem;
		cursor: pointer;
	}
	.summary.error {
		font-family: var(--font);
		color: var(--negative);
		font-size: 1rem;
		font-weight: 600;
	}

	/* Footer reads like a reference section. */
	footer {
		margin-top: 2rem;
		padding-top: 0.6rem;
		border-top: 1px solid var(--rule);
		font-family: var(--serif);
		font-size: 0.95rem;
	}
	footer > :global(details) {
		margin-top: 0.6rem;
	}
	footer h2 {
		margin: 0 0 0.35rem;
		font-family: var(--font);
		font-size: 0.72rem;
		font-weight: 600;
		font-stretch: 85%;
		letter-spacing: 0.14em;
		text-transform: uppercase;
		color: var(--text-muted);
	}
	footer p {
		margin: 0.25rem 0;
	}
	.rates {
		font-variant-numeric: lining-nums tabular-nums;
	}
	.muted {
		color: var(--text-muted);
	}
	.browser-warning {
		margin: 0 0 1.25rem;
		padding: 0.7rem 0.9rem;
		border: 1.5px solid var(--negative);
		border-left-width: 6px;
		border-radius: var(--radius-sm);
		background: var(--surface);
		color: var(--text);
		font-family: var(--serif);
		font-size: 1rem;
	}
	.browser-warning strong {
		display: block;
		font-family: var(--font);
		font-size: 0.95rem;
		color: var(--negative);
	}
	.notice {
		padding: 0.5rem 0.75rem;
		border-left: 4px solid var(--tier-c);
		border-radius: var(--radius-sm);
		background: var(--warn-bg);
		color: var(--warn-text);
		font-family: var(--font);
	}
	.link-notice {
		margin: 0 0 1rem;
	}
</style>
