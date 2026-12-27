<script lang="ts">
	import { onMount, type ComponentProps } from 'svelte';
	import { whenIdle } from '#lib/stores/idle.js';
	import type SourcesPanel from './SourcesPanel.svelte';
	import type References from './References.svelte';

	/**
	 * The panels at the foot of the page, which load after it (docs/spec.md N1): until then, their
	 * headings alone. One opened early opens as soon as it is in.
	 */
	let props: ComponentProps<typeof SourcesPanel> = $props();

	let Panels = $state.raw<typeof References>();
	let opened = $state<string>();
	const headings: Record<string, HTMLDetailsElement | undefined> = $state({});
	const load = async () => {
		const { default: panels } = await import('./References.svelte');
		if (Panels) return;
		// As they are now: one opened before the page reads clicks, or just now, sends no event in time.
		opened = HEADINGS.find(([id]) => headings[id]?.open)?.[0];
		Panels = panels;
	};
	onMount(() => {
		// A link to an entry: the panels follow it themselves once they are in.
		if (location.hash) void load();
		return whenIdle(() => void load());
	});

	const HEADINGS = [
		['methodology', 'Methodology'],
		['reliability', 'Reliability levels'],
		['glossary', 'Glossary'],
		['sources', 'All sources']
	] as const;
</script>

{#if Panels}
	<Panels {...props} {opened} />
{:else}
	{#each HEADINGS as [id, title] (id)}
		<details
			class="disclosure"
			class:sources={id === 'sources'}
			id={id === 'sources' ? undefined : id}
			bind:this={headings[id]}
			ontoggle={(e) => e.currentTarget.open && void load()}
		>
			<summary>
				<svg class="disclosure-chevron" viewBox="0 0 16 16" aria-hidden="true">
					<path d="M5 2.5 11 8l-6 5.5z" />
				</svg>{title}
			</summary>
		</details>
	{/each}
{/if}

<style>
	/* As in each panel. */
	details {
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
</style>
