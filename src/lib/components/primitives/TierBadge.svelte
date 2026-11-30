<script lang="ts">
	import { TIER_INFO } from '#lib/domain/reliability.js';
	import type { Tier } from '#lib/domain/types.js';

	/** `compact` shows only the letter (the label stays available to screen readers). */
	let { tier, compact = false }: { tier: Tier; compact?: boolean } = $props();
	const info = $derived(TIER_INFO[tier]);
</script>

<span class="tier tier-{tier}" class:compact title="{info.label}: {info.description}">
	<span aria-hidden="true">{tier}</span>
	<span class={compact ? 'visually-hidden' : 'label'}>
		{compact ? `Reliability: ${info.label}` : info.label}
	</span>
</span>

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
	}
	.tier > span:first-child {
		display: inline-grid;
		place-items: center;
		min-width: 1.6em;
		padding: 0 0.3em;
		background: var(--tier);
		color: var(--surface);
		font-family: var(--mono);
		letter-spacing: 0;
	}
	.label {
		padding: 0 0.5em;
	}
	.compact {
		border-width: 0;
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
</style>
