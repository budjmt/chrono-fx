<script lang="ts">
	import { onMount, type Snippet } from 'svelte';
	import { colourOf } from '#lib/domain/currency-colour.js';
	import type { Currency, Year } from '#lib/domain/types.js';
	import { currencySymbol, symbolLang, type AmountStyle } from '#lib/format/currency.js';
	import { symbolSide } from '#lib/format/number.js';
	import { subunitsOf } from '#lib/format/subunits.js';

	interface Props {
		id: string;
		heading: string;
		amount: string;
		amountLabel: string;
		invalid?: boolean;
		oninput: (text: string) => void;
		picker: Snippet;
		/** F2: optional year pin, under the amount. */
		pin?: Snippet;
		/** F2: the pin toggle, beside the picker. */
		pinButton?: Snippet;
		/** Favourite and details buttons, between the picker and the pin toggle. */
		actions?: Snippet;
		/** When this side is: "today" or a pinned year, shown next to the heading. */
		when?: string;
		/** This amount is calculated from the other side (the other one was typed). */
		calculated?: boolean;
		/** Colours the amount with the currency's badge colour and shows its symbol. */
		currency?: Currency;
		/** Places the symbol before or after the amount, as this locale writes money. */
		locale?: string;
		/** The side's pinned year, for the symbol in use then (YTL for the lira in 2006). */
		year?: Year;
		amountStyle?: AmountStyle;
	}

	let {
		id,
		heading,
		amount,
		amountLabel,
		invalid = false,
		oninput,
		picker,
		pin,
		pinButton,
		actions,
		when,
		calculated = false,
		currency,
		locale,
		year,
		amountStyle = 'currency'
	}: Props = $props();

	/**
	 * Read-only until the app has started: the pre-rendered page shows the default currencies,
	 * not a link's, so a number typed before then would land on the wrong side.
	 */
	let started = $state(false);
	onMount(() => (started = true));

	const subunits = $derived(subunitsOf(currency, year));
	/** "7s 6d" and "7/6" have no pounds for the sign to stand by. */
	const minorOnly = $derived(
		!!subunits &&
			(/^\s*[\p{Nd}¼½¾]+\s?\p{L}/u.test(amount) ||
				(subunits.pairIsMinor && /^[^/]+\/[^/]*$/.test(amount)))
	);
	const symbol = $derived(minorOnly ? undefined : currencySymbol(currency, year));
	/** The symbol's drawn width, so the amount starts just past it, whatever its script. */
	let symbolWidth = $state(0);
	// As the currency's home writes it, else as the reader's locale does.
	const symbolAfter = $derived(
		symbolSide(amountStyle === 'currency' ? currency?.notation : undefined, locale) === 'right'
	);
</script>

<section
	class="side"
	aria-labelledby="{id}-heading"
	style:--hue={currency ? colourOf(currency).hue : undefined}
	style:--chroma={currency ? (colourOf(currency).chroma ?? 1) : undefined}
	style:--shade={currency ? colourOf(currency).shade : undefined}
>
	<h2 id="{id}-heading">
		{heading}{#if when}<span class="when">· {when}</span>{/if}
	</h2>
	<div class="picker-row">
		<div class="picker-cell">{@render picker()}</div>
		{@render actions?.()}
		{@render pinButton?.()}
	</div>
	<div class="amount-row">
		<label class="visually-hidden" for="{id}-amount">{amountLabel}</label>
		{#if symbol}<span
				class="symbol"
				class:drawn-sign={!!currency?.drawn}
				lang={symbolLang(currency)}
				class:after={symbolAfter}
				aria-hidden="true"
				bind:offsetWidth={symbolWidth}
			>
				{symbol}
			</span>{/if}
		<input
			id="{id}-amount"
			class="amount"
			class:has-symbol={!!symbol}
			class:symbol-after={!!symbol && symbolAfter}
			style:--chars={Math.max(amount.length, 6)}
			style:--sym-len={symbol ? [...new Intl.Segmenter().segment(symbol)].length : 0}
			style:--sym-w={symbolWidth ? `${symbolWidth}px` : undefined}
			type="text"
			inputmode={subunits ? 'text' : 'decimal'}
			autocomplete="off"
			spellcheck="false"
			aria-invalid={invalid}
			readonly={!started}
			value={amount}
			oninput={(e) => oninput(e.currentTarget.value)}
			onfocus={(e) => e.currentTarget.select()}
			aria-describedby={calculated ? `${id}-derived` : undefined}
		/>
		<span class="derived" id="{id}-derived" class:shown={calculated}>
			{calculated ? 'Calculated' : 'Entered'}
		</span>
	</div>
	<div class="pin-slot">{@render pin?.()}</div>
</section>

<style>
	/* Four rows (heading, picker, amount, pin) shared with the other side via subgrid, so the two
	   sides line up. The pin comes last: however tall, it leaves the amount by its currency. */
	.side {
		display: grid;
		grid-row: span 4;
		grid-template-rows: subgrid;
		/* Never wider than its place: a pin's contents would otherwise stretch the column, and the
		   currency and amount with it, past the panel's edge. */
		grid-template-columns: minmax(0, 1fr);
		row-gap: 0.6rem;
		min-width: 0;
	}
	.picker-row {
		display: flex;
		gap: 0.5rem;
		min-width: 0;
	}
	.picker-cell {
		flex: 1;
		min-width: 0;
	}
	.pin-slot {
		display: flex;
		flex-direction: column;
		align-self: start;
	}
	.amount-row {
		position: relative;
		align-self: end;
		/* Room for the tag on its top edge. */
		margin-top: 0.25rem;
		container-type: inline-size;
	}
	.derived {
		/* On the field's top edge, like a legend, so a long amount never runs under it. */
		position: absolute;
		top: 0;
		right: 0.5rem;
		padding: 0 0.35rem;
		transform: translateY(-50%);
		background: linear-gradient(var(--surface) 50%, var(--surface-2) 50%);
		font-size: 0.68rem;
		line-height: 1.2;
		font-weight: 600;
		letter-spacing: 0.12em;
		text-transform: uppercase;
		color: var(--text-muted);
		visibility: hidden;
	}
	.derived.shown {
		/* Not `visible`, which would show it while app.html hides the page (data-pending). */
		visibility: inherit;
	}
	.when {
		margin-left: 0.4em;
		color: var(--accent);
		letter-spacing: 0.08em;
	}
	h2 {
		display: flex;
		align-items: center;
		gap: 0.6rem;
		margin: 0;
		font-size: 0.72rem;
		font-weight: 600;
		font-stretch: 85%;
		letter-spacing: 0.14em;
		text-transform: uppercase;
		color: var(--text-muted);
	}
	h2::after {
		content: '';
		flex: 1;
		height: 1px;
		background: var(--border);
	}
	.side {
		--cur: oklch(
			calc(var(--badge-l) + var(--shade, 0)) calc(var(--badge-c) * var(--chroma, 1)) var(--hue, 250)
		);
	}
	.symbol {
		position: absolute;
		left: 0.75rem;
		top: 50%;
		transform: translateY(-50%);
		font-size: clamp(1.3rem, 4vw, 1.75rem);
		font-weight: 600;
		/* Text, so the theme's text lightness (AA on the input), not the badge's. */
		color: oklch(var(--cur-text-l) calc(var(--badge-c) * var(--chroma, 1)) var(--hue, 250));
		pointer-events: none;
	}
	.symbol.after {
		left: auto;
		right: 0.75rem;
	}
	/*
	 * Clear of the symbol: its measured width once drawn; until then an estimate from its length,
	 * wide enough for script symbols like ℛℳ, not just $ or €.
	 */
	.has-symbol {
		padding-left: calc(1.25rem + var(--sym-w, calc(var(--sym-len) * 0.95em))) !important;
	}
	.has-symbol.symbol-after {
		padding-left: 0.75rem !important;
		padding-right: calc(1.25rem + var(--sym-w, calc(var(--sym-len) * 0.95em)));
	}
	.amount {
		width: 100%;
		padding: 0.55rem 0.75rem 0.5rem;
		border: 1.5px solid var(--border);
		border-bottom: 3px solid var(--cur);
		border-radius: var(--radius-sm);
		background: var(--surface-2);
		color: inherit;
		font: inherit;
		/* Smaller for a long amount, so every digit shows; never under 16px. */
		font-size: max(
			1rem,
			min(clamp(1.6rem, 5vw, 2.15rem), (100cqi - 2.2rem - var(--sym-w, 1rem)) / var(--chars) / 0.6)
		);
		font-variant-numeric: tabular-nums slashed-zero;
		font-weight: 600;
		letter-spacing: -0.01em;
		transition:
			border-color 0.15s,
			background-color 0.15s;
	}
	/* Where a side is too narrow for everything on one line, the two small buttons go on the
	   heading's: the picker keeps its width, and together they are as wide as the pin toggle below. */
	@media (max-width: 59.99rem) {
		.side {
			row-gap: 0.5rem;
		}
		h2 {
			min-height: 2rem;
			padding-right: 4rem;
		}
		.picker-row :global(.actions) {
			position: absolute;
			bottom: calc(100% + 0.5rem);
			right: 0;
			grid-template: 2rem / 1fr 1fr;
			gap: 0.25rem;
			/* PinButton's width. */
			width: 3.4rem;
		}
		/* The list opens across the whole side, not just under the picker. */
		.picker-row {
			position: relative;
		}
		.picker-row :global(.picker) {
			position: static;
		}
	}
	.amount:hover {
		border-color: var(--text-muted);
		border-bottom-color: var(--cur);
	}
	.amount:focus-visible {
		outline: none;
		border-color: var(--accent);
		background: var(--surface);
		box-shadow: 0 0 0 1px var(--accent);
	}
	.amount[aria-invalid='true'] {
		border-color: var(--negative);
	}
</style>
