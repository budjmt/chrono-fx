<script lang="ts">
	import TierBadge from '#lib/components/primitives/TierBadge.svelte';
	import { TIER_INFO, TIERS } from '#lib/domain/reliability.js';

	/** Open from the start, on the Attributions page. */
	let { open = false }: { open?: boolean } = $props();
</script>

<!-- What the A–D badges mean and where each level is applied (docs/spec.md §6.3). -->
<details class="guide disclosure" id="reliability" {open}>
	<summary>
		<svg class="disclosure-chevron" viewBox="0 0 16 16" aria-hidden="true">
			<path d="M5 2.5 11 8l-6 5.5z" />
		</svg>Reliability levels
	</summary>
	<div class="body">
		<p class="intro">
			Every value, currency change and adjustment carries a level. A conversion takes the lowest
			level of any step it uses, and the year slider is shaded by the same levels. Sources are
			labelled with the level their values usually get in “All sources”.
		</p>
		<dl>
			{#each TIERS as t (t)}
				<div class="tier">
					<dt><TierBadge tier={t} plain /></dt>
					<dd>
						<p>{TIER_INFO[t].description}</p>
						<ul>
							{#each TIER_INFO[t].usedFor as use (use)}<li>{use}</li>{/each}
						</ul>
					</dd>
				</div>
			{/each}
		</dl>
	</div>
</details>

<style>
	.guide {
		border: 1px solid var(--border);
		border-radius: var(--radius-sm);
		background: var(--surface);
	}
	summary {
		padding: 0.55rem 0.9rem;
		cursor: pointer;
		font-family: var(--serif);
		font-size: 1.05rem;
		font-weight: 600;
	}
	.body {
		padding: 0.6rem 0.9rem 0.9rem;
		border-top: 1px solid var(--border);
	}
	.intro {
		margin: 0 0 0.6rem;
		font-size: 0.88rem;
		color: var(--text-muted);
	}
	dl {
		margin: 0;
	}
	.tier {
		display: grid;
		grid-template-columns: 8.5rem 1fr;
		gap: 0.75rem;
		padding: 0.55rem 0;
		border-top: 1px solid var(--border);
	}
	@media (max-width: 30rem) {
		.tier {
			grid-template-columns: 1fr;
			gap: 0.3rem;
		}
	}
	dd {
		margin: 0;
		font-size: 0.88rem;
	}
	dd p {
		margin: 0;
		font-weight: 600;
	}
	ul {
		margin: 0.25rem 0 0;
		padding-left: 1.1rem;
		color: var(--text-muted);
	}
</style>
