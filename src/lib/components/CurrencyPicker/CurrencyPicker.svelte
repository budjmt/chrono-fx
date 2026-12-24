<script lang="ts">
	import { onMount, tick, type ComponentProps } from 'svelte';
	import CurrencyIcon from '#lib/components/primitives/CurrencyIcon.svelte';
	import { displayCode } from '#lib/data/catalog.js';
	import type { CurrencyId, Year } from '#lib/domain/types.js';
	import { codeNote, currencySymbol, isIsoCode } from '#lib/format/currency.js';
	import { whenIdle } from '#lib/stores/idle.js';
	import type CurrencyList from './CurrencyList.svelte';

	/** A side's currency: a button that opens the list of them, which loads after the page (N1). */
	type Props = Omit<ComponentProps<typeof CurrencyList>, 'open' | 'trigger'> & {
		/** The code in use for the side's year, when the currency had several (AFA for AFN in 1990). */
		era?: CurrencyId;
		/** The side's pinned year, for the symbol on the badge then. */
		year?: Year;
	};

	let { era, year, ...rest }: Props = $props();
	const { id, label, value, index } = $derived(rest);

	let open = $state(false);
	let root: HTMLDivElement | undefined = $state();
	let trigger: HTMLButtonElement | undefined = $state();
	let List = $state.raw<typeof CurrencyList>();
	let list = $state<ReturnType<typeof CurrencyList>>();

	const load = async () => {
		List ??= (await import('./CurrencyList.svelte')).default;
	};
	onMount(() => whenIdle(() => void load()));
	async function show() {
		if (!list) {
			await load();
			await tick();
		}
		await list?.show();
	}

	const selected = $derived(index.get(value));
	/** Whose code to show: the side's year's, for a currency known by several. */
	const shownCode = $derived((era && index.get(era)) || selected!);

	function onfocusout(e: FocusEvent) {
		if (open && root && !root.contains(e.relatedTarget as Node | null)) list?.hide(false);
	}
</script>

<div class="picker" bind:this={root} {onfocusout}>
	<span class="visually-hidden" id="{id}-label">{label}</span>
	<button
		bind:this={trigger}
		type="button"
		class="trigger"
		aria-haspopup="listbox"
		aria-expanded={open}
		aria-labelledby="{id}-label {id}-value"
		onclick={() => (open ? list?.hide() : void show())}
	>
		{#if selected}
			<!-- The currency's picture, with the symbol of the year (BYR's Br, the lira's YTL in 2006). -->
			<CurrencyIcon
				currency={shownCode === selected && year === undefined
					? selected
					: { ...selected, symbol: currencySymbol(shownCode, year), sign: undefined }}
				view="inside"
			/>
			<span class="trigger-text" id="{id}-value">
				<span class="code" class:non-iso={!isIsoCode(shownCode)} title={codeNote(shownCode)}>
					{displayCode(shownCode.id)}
				</span>
				<span class="name">{selected.name}</span>
			</span>
		{/if}
		<svg class="chevron" viewBox="0 0 20 20" aria-hidden="true">
			<path d="M5 7.5l5 5 5-5" fill="none" stroke="currentColor" stroke-width="2" />
		</svg>
	</button>

	{#if List}<List bind:this={list} {...rest} bind:open {trigger} />{/if}
</div>

<style>
	/* This app's own code for a pre-ISO currency, not an ISO 4217 one. */
	.code.non-iso {
		font-style: italic;
		text-decoration: underline dotted 1px;
		text-underline-offset: 0.15em;
	}
	.picker {
		position: relative;
	}
	.trigger {
		display: flex;
		align-items: center;
		gap: 0.7rem;
		width: 100%;
		min-height: 3.4rem;
		padding: 0.4rem 0.75rem;
		border: 1.5px solid var(--border);
		border-radius: var(--radius-sm);
		background: var(--surface);
		color: inherit;
		font: inherit;
		text-align: left;
		cursor: pointer;
		transition: border-color 0.15s;
	}
	.trigger:hover,
	.trigger[aria-expanded='true'] {
		border-color: var(--rule);
	}
	.trigger-text {
		display: flex;
		flex-direction: column;
		min-width: 0;
		flex: 1;
		/* Room between a code's dotted underline and the name. */
		gap: 0.2rem;
		line-height: 1.2;
	}
	.trigger .code {
		font-family: var(--mono);
		font-weight: 600;
		letter-spacing: 0.02em;
	}
	.trigger .name {
		font-family: var(--serif);
		font-size: 0.95rem;
		color: var(--text-muted);
		overflow: hidden;
		text-overflow: ellipsis;
		white-space: nowrap;
	}
	.chevron {
		width: 1.1rem;
		height: 1.1rem;
		flex: none;
		color: var(--text-muted);
		transition: transform 0.15s;
	}
	[aria-expanded='true'] .chevron {
		transform: rotate(180deg);
		color: var(--accent);
	}
	@media (max-width: 22.49rem) {
		.trigger {
			gap: 0.45rem;
			padding-inline: 0.5rem;
		}
	}
</style>
