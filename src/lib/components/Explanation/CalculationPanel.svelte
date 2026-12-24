<script lang="ts">
	import { onMount, type ComponentProps } from 'svelte';
	import TierBadge from '#lib/components/primitives/TierBadge.svelte';
	import WhyList from '#lib/components/primitives/WhyList.svelte';
	import type { Tier } from '#lib/domain/types.js';
	import type { WhyContext } from '#lib/format/why.js';
	import { whyLater } from '#lib/format/why-later.svelte.js';
	import { whenIdle } from '#lib/stores/idle.js';
	import type ExplanationSteps from './ExplanationSteps.svelte';

	/**
	 * How the result was calculated (F5): the heading, with its rating, over the steps, which are
	 * closed at first and so load after the page (N1).
	 */
	type Props = ComponentProps<typeof ExplanationSteps> & {
		/** Shown in the header for low-reliability results (F7). */
		caution?: string;
	};

	let { steps, tier, sources, economies = {}, caution, locale, numberNames }: Props = $props();

	let open = $state(false);
	let Steps = $state.raw<typeof ExplanationSteps>();
	const load = async () => {
		Steps ??= (await import('./ExplanationSteps.svelte')).default;
	};
	onMount(() => whenIdle(() => void load()));

	const why: WhyContext = {
		sourceName: (id) => sources.find((s) => s.id === id)?.name ?? id,
		economyName: (id) => economies[id]?.name ?? id
	};
	const asResult = $derived({ ok: true as const, amount: 0, factor: 1, steps, tier });
	const weakest = $derived(
		steps.flatMap((s, i) => (s.tier === tier && s.operation !== 'identity' ? [i + 1] : []))
	);
	const summary = $derived(whyLater.resultSummary(asResult, why));
	const tierColor = (t: Tier) => `var(--tier-${t.toLowerCase()})`;
</script>

<section class="explanation" style:--tier-c-acc={tierColor(tier)}>
	<!-- A disclosure button rather than <details>: the rating beside it is a button too, and
	     buttons can't nest. -->
	<div class="header">
		<h2 class="title">
			<button
				type="button"
				class="toggle"
				aria-expanded={open}
				aria-controls="explanation-steps"
				onclick={() => {
					open = !open;
					void load();
				}}
			>
				<svg class="chevron" viewBox="0 0 16 16" aria-hidden="true">
					<path d="M5 2.5 11 8l-6 5.5z" />
				</svg>
				<span class="label">How this was calculated</span>
			</button>
		</h2>
		<span class="status">
			{#if caution}<span class="caution" style:--t="var(--tier-{tier.toLowerCase()})">
					{caution}
				</span>{/if}
			<TierBadge {tier} subject="this result">
				<WhyList
					lead="A result is only as reliable as its weakest step{weakest.length > 1
						? 's'
						: ''} (here {weakest.join(', ')}):"
					reasons={summary}
				/>
			</TierBadge>
		</span>
	</div>
	<div id="explanation-steps" hidden={!open}>
		{#if Steps}<Steps {steps} {tier} {sources} {economies} {locale} {numberNames} />{/if}
	</div>
</section>

<style>
	.explanation {
		border: 1px solid var(--border);
		border-left: 3px solid var(--tier-c-acc, var(--accent-2));
		border-radius: var(--radius-sm);
		background: var(--surface-2);
	}
	.header {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		justify-content: space-between;
		gap: 0.5rem;
		padding: 0.35rem 0.9rem 0.35rem 0.4rem;
	}
	.title {
		flex: none;
		margin: 0;
		font: inherit;
	}
	.toggle {
		display: inline-flex;
		align-items: center;
		gap: 0.45rem;
		padding: 0.25rem 0.5rem;
		border: 0;
		background: none;
		color: inherit;
		font-family: var(--serif);
		font-size: 1.05rem;
		font-weight: 600;
		cursor: pointer;
	}
	/* Centre the words by their capitals, not the serif's tall line box. */
	.toggle .label {
		line-height: 1;
		text-box: trim-both cap alphabetic;
	}
	.toggle:hover {
		color: var(--accent);
	}
	.chevron {
		width: 1.15rem;
		height: 1.15rem;
		flex: none;
		fill: var(--tier-c-acc, var(--accent-2));
		transition: transform 0.15s;
	}
	.toggle[aria-expanded='true'] .chevron {
		transform: rotate(90deg);
	}
	/* The status sits beside the title and takes the remaining width; a long caution wraps inside
	   its own box rather than pushing the whole status onto a new line. */
	.status {
		display: flex;
		flex: 1 1 0;
		justify-content: flex-end;
		align-items: center;
		gap: 0.6rem;
		min-width: 0;
	}
	@media (max-width: 36rem) {
		/* Title and badge share the first row; the caution takes a row of its own. */
		.header {
			gap: 0.35rem;
			padding-right: 0.5rem;
		}
		.toggle {
			min-height: 2.25rem;
			gap: 0.3rem;
			padding-inline: 0.2rem;
			font-size: 1rem;
		}
		.status {
			display: contents;
		}
		.caution {
			order: 3;
			flex-basis: 100%;
			text-align: left;
		}
	}
	@media (max-width: 23.99rem) {
		/* The letter alone, beside the title; the button's name still says the level. */
		.status :global(.badge-button .label) {
			display: none;
		}
	}
	.caution {
		font-family: var(--font);
		font-size: 0.78rem;
		font-weight: 500;
		/* In the result's tier colour, like the badge beside it, darker to read on its tint. */
		color: color-mix(in srgb, var(--t, var(--tier-c)) 85%, var(--text));
		background: color-mix(in srgb, var(--t, var(--tier-c)) 12%, var(--surface));
		padding: 0.1rem 0.45rem;
		border-left: 3px solid var(--t, var(--tier-c));
		white-space: nowrap;
		text-align: left;
	}
</style>
