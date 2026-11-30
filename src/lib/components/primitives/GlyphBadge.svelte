<script lang="ts" module>
	/** Deterministic hue from a currency id, so each currency keeps its colour everywhere. */
	export function hueFor(id: string): number {
		let h = 0;
		for (let i = 0; i < id.length; i++) h = (h * 31 + id.charCodeAt(i)) % 360;
		return h;
	}

	/** Badge text: the symbol if it is short, otherwise the code. */
	export function glyphFor(id: string, symbol?: string): string {
		if (symbol) {
			const graphemes = [...new Intl.Segmenter().segment(symbol)].length;
			if (graphemes <= 2) return symbol;
		}
		return id.replace(/^X-/, '').slice(0, 3);
	}
</script>

<script lang="ts">
	import type { Currency } from '#lib/domain/types.js';

	let { currency, size = '2rem' }: { currency: Currency; size?: string } = $props();

	const glyph = $derived(glyphFor(currency.id, currency.symbol));
</script>

<!-- Decorative: the code and name are always shown alongside (I2). -->
<span
	class="badge"
	class:long={glyph.length > 2}
	class:historical={currency.validTo !== undefined}
	style:--hue={hueFor(currency.id)}
	style:--size={size}
	aria-hidden="true"
>
	{glyph}
</span>

<style>
	.badge {
		display: inline-grid;
		place-items: center;
		flex: none;
		width: var(--size);
		height: var(--size);
		border-radius: var(--radius-sm);
		/* OKLCH keeps lightness (and so white-text contrast) even across hues. */
		background: oklch(var(--badge-l) var(--badge-c) var(--hue));
		box-shadow: inset 0 -3px 0 rgb(0 0 0 / 0.22);
		color: #fff;
		font-family: var(--font);
		font-weight: 600;
		font-size: calc(var(--size) * 0.48);
		line-height: 1;
		user-select: none;
	}
	.long {
		font-family: var(--mono);
		font-size: calc(var(--size) * 0.3);
		letter-spacing: -0.03em;
	}
	.historical {
		background: repeating-linear-gradient(
			-45deg,
			oklch(var(--badge-l) calc(var(--badge-c) * 0.45) var(--hue)) 0 4px,
			oklch(calc(var(--badge-l) - 0.06) calc(var(--badge-c) * 0.45) var(--hue)) 4px 8px
		);
		outline: 1.5px dashed oklch(0.7 calc(var(--badge-c) * 0.5) var(--hue));
		outline-offset: -3px;
	}
</style>
