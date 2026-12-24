<script lang="ts">
	import type { Snippet } from 'svelte';

	/**
	 * Household purchasing power (R-063): a comparison of its own, apart from the methods, since it
	 * answers another question. What it needs once on (HouseholdPlaces) loads then.
	 */
	let {
		on,
		onchange,
		children
	}: { on: boolean; onchange: (on: boolean) => void; children: Snippet } = $props();
</script>

<div class="household">
	<label class="switch">
		<input
			type="checkbox"
			checked={on}
			aria-describedby="household-what"
			onchange={(e) => onchange(e.currentTarget.checked)}
		/>
		Household purchasing power
	</label>
	<p id="household-what">
		What buys the same household goods and services in another place, not what a bank would pay.
	</p>
	{#if on}{@render children()}{/if}
</div>

<style>
	.household {
		margin-top: 0.9rem;
		padding-top: 0.7rem;
		border-top: 1px solid var(--border);
		font-size: 0.88rem;
	}
	.switch {
		display: inline-flex;
		align-items: center;
		gap: 0.5rem;
		min-height: 1.75rem;
		font-weight: 600;
		cursor: pointer;
	}
	input {
		width: 1.1rem;
		height: 1.1rem;
		margin: 0;
		accent-color: var(--accent);
	}
	p {
		margin: 0.1rem 0 0;
		font-size: 0.82rem;
		color: var(--text-muted);
	}
	input:focus-visible {
		outline: 2px solid var(--focus);
		outline-offset: 2px;
	}
	@media (max-width: 43.99rem) {
		.switch {
			min-height: 2.75rem;
		}
	}
</style>
