<script lang="ts">
	import type { Snippet } from 'svelte';

	interface Props {
		/** "Month" */
		label: string;
		/** What is chosen, shown while closed too: "August", "Whole year". */
		value: string;
		open: boolean;
		children: Snippet;
	}

	let { label, value, open = $bindable(), children }: Props = $props();
</script>

<!-- F11: the months or days of a pinned year, out of the way until wanted. -->
<details bind:open>
	<summary>
		<svg viewBox="0 0 10 10" aria-hidden="true"><path d="m3 1.5 4 3.5-4 3.5" /></svg>
		<span class="label">{label}</span>
		<span class="value">{value}</span>
	</summary>
	{@render children()}
</details>

<style>
	details {
		margin-top: 0.35rem;
	}
	summary {
		display: flex;
		align-items: center;
		gap: 0.45rem;
		padding: 0.3rem 0.5rem;
		border: 1px solid var(--border);
		border-radius: var(--radius-sm);
		font-size: 0.8rem;
		list-style: none;
		cursor: pointer;
	}
	summary::-webkit-details-marker {
		display: none;
	}
	summary:hover {
		border-color: var(--rule);
	}
	svg {
		flex: none;
		width: 0.65rem;
		fill: none;
		stroke: currentColor;
		stroke-width: 1.6;
		transition: transform 0.15s;
	}
	details[open] svg {
		transform: rotate(90deg);
	}
	.label {
		color: var(--text-muted);
	}
	.value {
		font-weight: 600;
	}
	@media (pointer: coarse) {
		summary {
			min-height: 2.75rem;
		}
	}
	@media (prefers-reduced-motion: reduce) {
		svg {
			transition: none;
		}
	}
</style>
