<script lang="ts">
	import type { Snippet } from 'svelte';
	import { TIER_INFO } from '#lib/domain/reliability.js';
	import type { Tier } from '#lib/domain/types.js';
	import Flyout from './Flyout.svelte';

	/**
	 * A reliability rating. Clicking it explains the rating here: `children` says why this value
	 * has it, above what the level means in general. `compact` shows only the letter; `plain`
	 * is a label without the flyout (where the meaning is already written beside it).
	 */
	let {
		tier,
		compact = false,
		plain = false,
		subject = 'this value',
		children
	}: {
		tier: Tier;
		compact?: boolean;
		plain?: boolean;
		/** What is rated, for the button's name: "Reliability of step 2: Secondary". */
		subject?: string;
		children?: Snippet;
	} = $props();
	const info = $derived(TIER_INFO[tier]);
</script>

<!-- The letter is drawn by CSS, so a button's visible text is just the label, which its name
     contains (WCAG 2.5.3). -->
{#snippet face()}
	<span class="tier tier-{tier}" class:compact>
		<span class="letter" data-letter={tier}></span>{#if plain}<span class="visually-hidden">
				{tier}
			</span>{/if}{#if !compact}<span class="label">{info.label}</span>{/if}
	</span>
{/snippet}

{#if plain}
	{@render face()}
{:else}
	<Flyout
		label="{tier} {info.label}: reliability of {subject}. Why?"
		title="{info.label}: why this rating?"
		class="badge-button"
		trigger={face}
	>
		<p class="head">
			<span class="tier tier-{tier}">
				<span class="letter">{tier}</span><span class="label">{info.label}</span>
			</span>
		</p>
		{#if children}<div class="why">{@render children()}</div>{/if}
		<p class="general">{info.description}</p>
	</Flyout>
{/if}

<style>
	.tier {
		--tier: var(--tier-a);
		display: inline-flex;
		align-items: stretch;
		border: 1.5px solid var(--tier);
		border-radius: var(--radius-sm);
		font-family: var(--font);
		font-size: 0.72rem;
		font-weight: 600;
		font-stretch: 85%;
		letter-spacing: 0.08em;
		text-transform: uppercase;
		line-height: 1.6;
		color: var(--tier);
		background: var(--surface);
		white-space: nowrap;
		vertical-align: middle;
	}
	.letter {
		display: inline-grid;
		place-items: center;
		min-width: 1.6em;
		padding: 0 0.3em;
		background: var(--tier);
		color: var(--surface);
		font-family: var(--mono);
		letter-spacing: 0;
	}
	.letter::before {
		content: attr(data-letter);
	}
	.label {
		padding: 0 0.5em;
	}
	.compact {
		border-width: 0;
	}
	:global(.badge-button):hover .tier,
	:global(.badge-button[aria-expanded='true']) .tier {
		box-shadow: 0 0 0 2px color-mix(in srgb, var(--tier) 35%, transparent);
	}
	:global(.badge-button) .tier {
		cursor: help;
	}
	.tier-B {
		--tier: var(--tier-b);
	}
	.tier-C {
		--tier: var(--tier-c);
	}
	.tier-D {
		--tier: var(--tier-d);
	}
	/* E is no figure, only a size: hollow and dashed, where A–D are solid. Kept dashed when
	   compact, so the letter alone never passes for one of theirs. */
	.tier-E {
		--tier: var(--tier-e);
		border-style: dashed;
	}
	.tier-E .letter {
		background: color-mix(in srgb, var(--tier-e) 16%, var(--surface));
		color: var(--tier-e);
	}
	.compact.tier-E {
		border-width: 1.5px;
	}
	.head {
		margin: 0 0 0.45rem;
	}
	.why {
		margin-bottom: 0.45rem;
	}
	.why :global(p),
	.why :global(ul) {
		margin: 0 0 0.3rem;
	}
	.why :global(ul) {
		padding-left: 1.1rem;
	}
	.general {
		margin: 0;
		color: var(--text-muted);
	}
</style>
