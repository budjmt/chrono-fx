<script lang="ts">
	import { onMount } from 'svelte';
	import { anchorOf, TERMS } from '#lib/format/glossary.js';

	let details = $state<HTMLDetailsElement>();

	/** Terms link to `#glossary-…`: open the glossary to show the entry. */
	function followHash() {
		if (!location.hash.startsWith('#glossary-') || !details) return;
		details.open = true;
		const id = location.hash.slice(1);
		requestAnimationFrame(() => document.getElementById(id)?.scrollIntoView({ block: 'center' }));
	}
	onMount(() => {
		followHash();
		window.addEventListener('hashchange', followHash);
		return () => window.removeEventListener('hashchange', followHash);
	});

	/** Open from the start, on the Attributions page. */
	let { open = false }: { open?: boolean } = $props();
</script>

<!-- Beside the guide to the reliability levels, which explains those. -->
<details class="glossary disclosure" id="glossary" {open} bind:this={details}>
	<summary>
		<svg class="disclosure-chevron" viewBox="0 0 16 16" aria-hidden="true">
			<path d="M5 2.5 11 8l-6 5.5z" />
		</svg>Glossary
	</summary>
	<div class="body">
		<dl>
			{#each TERMS as { id, term, meaning } (id)}
				<div class="term" id={anchorOf(id)}>
					<dt>{term}</dt>
					<dd>{meaning}</dd>
				</div>
			{/each}
		</dl>
	</div>
</details>

<style>
	.glossary {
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
		padding: 0 0.9rem 0.5rem;
		border-top: 1px solid var(--border);
	}
	dl {
		margin: 0;
	}
	.term {
		display: grid;
		grid-template-columns: 11rem 1fr;
		gap: 0.75rem;
		padding: 0.55rem 0;
		border-top: 1px solid var(--border);
	}
	@media (max-width: 30rem) {
		.term {
			grid-template-columns: 1fr;
			gap: 0.3rem;
		}
	}
	.term:first-child {
		border-top: 0;
	}
	/* The one a link led to. */
	.term:target {
		background: var(--surface-2);
		box-shadow:
			-0.5rem 0 0 var(--surface-2),
			0.5rem 0 0 var(--surface-2);
	}
	dt {
		font-size: 0.88rem;
		font-weight: 600;
	}
	dd {
		margin: 0;
		font-size: 0.88rem;
	}
</style>
