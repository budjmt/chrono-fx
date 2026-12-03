<script lang="ts">
	import type { CurrencyId } from '#lib/domain/types.js';
	import { currencyLinks } from './currency-links.js';

	/**
	 * A currency's code or name in running text, which opens its details. A button by role, as in
	 * TextButton: it stays on the page, and wraps like the words around it.
	 */
	let {
		id,
		text,
		note
	}: {
		id: CurrencyId;
		text: string;
		/** Added to the tooltip: that a code isn't an ISO one. */
		note?: string;
	} = $props();

	const links = currencyLinks();
	const open = (e: Event) => {
		e.preventDefault();
		e.stopPropagation();
		links?.open(id);
	};
</script>

<!-- On one line: a space inside would be underlined, or come before a comma. -->
<!-- prettier-ignore -->
{#if links}<span
		class="currency-link"
		role="button"
		tabindex="0"
		title="Details of {links.nameOf(id)}{note ? ` (${note})` : ''}"
		onclick={open}
		onkeydown={(e) => {
			if (e.key === 'Enter' || e.key === ' ') open(e);
		}}>{text}</span>{:else}{text}{/if}

<style>
	/* In the colour of the text it is in: pages name currencies often. */
	.currency-link {
		text-decoration: underline;
		text-decoration-color: color-mix(in srgb, currentColor 45%, transparent);
		text-decoration-thickness: 1px;
		text-underline-offset: 0.2em;
		cursor: pointer;
	}
	.currency-link:hover {
		color: var(--accent);
		text-decoration-color: currentColor;
	}
</style>
