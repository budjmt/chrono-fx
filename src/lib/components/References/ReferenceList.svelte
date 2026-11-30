<script lang="ts">
	import type { Reference } from '#lib/domain/types.js';
	import { reference, sortKey } from '#lib/format/citation.js';

	interface Props {
		/** Entries to list; `id` is the anchor in-text citations link to. */
		entries: { id: string; ref: Reference }[];
		heading?: string;
	}

	let { entries, heading = 'References' }: Props = $props();

	const sorted = $derived(
		[...entries].sort((a, b) => sortKey(a.ref).localeCompare(sortKey(b.ref)))
	);
</script>

<!-- APA 7 reference list: alphabetical, hanging indent. -->
<section class="references">
	<h3>{heading}</h3>
	<ul>
		{#each sorted as e (e.id)}
			<li id={e.id}>
				{#each reference(e.ref) as run, i (i)}
					{#if run.url}
						<!-- External reference, not an app route. -->
						<!-- eslint-disable svelte/no-navigation-without-resolve -->
						<a
							href={run.url}
							target={run.url.startsWith('#') ? undefined : '_blank'}
							rel="noopener noreferrer"
						>
							{#if run.italic}<i>{run.text}</i>{:else}{run.text}{/if}
						</a>
						<!-- eslint-enable svelte/no-navigation-without-resolve -->
					{:else if run.italic}<i>{run.text}</i>{:else}{run.text}{/if}
				{/each}
			</li>
		{/each}
	</ul>
</section>

<style>
	.references h3 {
		margin: 0 0 0.3rem;
		font-family: var(--font);
		font-size: 0.72rem;
		font-weight: 600;
		letter-spacing: 0.14em;
		text-transform: uppercase;
		color: var(--text-muted);
	}
	ul {
		list-style: none;
		margin: 0;
		padding: 0;
		font-family: var(--serif);
		font-size: 0.92rem;
		line-height: 1.45;
	}
	li {
		padding-left: 1.6em;
		text-indent: -1.6em;
		margin-bottom: 0.3rem;
		overflow-wrap: anywhere;
	}
	li:target {
		background: color-mix(in srgb, var(--accent) 12%, transparent);
	}
	a {
		color: inherit;
		text-decoration-color: var(--accent-2);
	}
</style>
