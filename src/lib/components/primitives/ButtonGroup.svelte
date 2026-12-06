<script lang="ts" generics="T extends string">
	interface Props {
		/** Shared by the radio buttons, so unique on the page. */
		name: string;
		legend: string;
		options: readonly { id: T; label: string; hint?: string }[];
		value: T;
		onchange: (id: T) => void;
		disabled?: boolean;
		/** Another option than the chosen one that is in effect, and its colour. */
		inUse?: T;
		inUseColor?: string;
		/** An option worth noticing though another was chosen, and why. */
		suggested?: { id: T; why: string; color?: string };
	}

	let {
		name,
		legend,
		options,
		value,
		onchange,
		disabled = false,
		inUse,
		inUseColor,
		suggested
	}: Props = $props();
</script>

<!-- Radio buttons drawn as one joined row of buttons: arrow keys move between them. -->
<fieldset class="group" {disabled}>
	<legend>{legend}</legend>
	<div class="buttons">
		{#each options as o (o.id)}
			<label
				title={o.hint}
				class:in-use={inUse === o.id}
				style:--in-use={inUse === o.id ? inUseColor : undefined}
			>
				<input
					type="radio"
					{name}
					value={o.id}
					checked={value === o.id}
					onchange={() => onchange(o.id)}
				/>
				<span>{o.label}</span>{#if inUse === o.id}<span class="in-use-tag" title="In use">
						<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M4 8.4 6.8 11 12 5.2" /></svg><span
							class="visually-hidden"
						>
							(in use)
						</span>
					</span>{:else if suggested?.id === o.id}<span
						class="in-use-tag suggested"
						style:--in-use={suggested.color}
						title={suggested.why}
					>
						<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M4 8.4 6.8 11 12 5.2" /></svg><span
							class="visually-hidden"
						>
							({suggested.why})
						</span>
					</span>{/if}
			</label>
		{/each}
	</div>
</fieldset>

<style>
	.group {
		min-width: 0;
		margin: 0;
		padding: 0;
		border: 0;
		font-size: 0.88rem;
	}
	legend {
		margin-bottom: 0.35rem;
		padding: 0;
		font-size: 0.72rem;
		font-weight: 600;
		letter-spacing: 0.14em;
		text-transform: uppercase;
		color: var(--text-muted);
	}
	.buttons {
		display: flex;
		border: 1.5px solid var(--rule);
		border-radius: var(--radius-sm);
		background: var(--surface);
	}
	label {
		position: relative;
		display: flex;
		flex: 1 1 auto;
		align-items: center;
		justify-content: center;
		gap: 0.4rem;
		min-height: 2.25rem;
		padding: 0.3rem 0.7rem;
		line-height: 1.2;
		text-align: center;
		text-wrap: balance;
		cursor: pointer;
	}
	label + label {
		border-left: 1px solid var(--rule);
	}
	/* Five or six on a phone (the methods, for ancient money): two rows of three. */
	@media (max-width: 43.99rem) {
		.buttons:has(label:nth-of-type(5)) {
			flex-wrap: wrap;
		}
		.buttons:has(label:nth-of-type(5)) label {
			flex-basis: 30%;
		}
		.buttons:has(label:nth-of-type(5)) label:nth-of-type(3n + 1) {
			border-left: 0;
		}
		.buttons:has(label:nth-of-type(5)) label:nth-of-type(n + 4) {
			border-top: 1px solid var(--rule);
		}
	}
	/* Over the whole button, so it takes the click. */
	input {
		position: absolute;
		inset: 0;
		width: 100%;
		height: 100%;
		margin: 0;
		opacity: 0;
		cursor: inherit;
	}
	label:hover {
		background: var(--surface-2);
	}
	label:has(:checked) {
		background: var(--ink);
		color: var(--ink-contrast);
		font-weight: 600;
	}
	label:has(:focus-visible) {
		z-index: 1;
		outline: 2px solid var(--focus);
		outline-offset: 2px;
	}
	.group:disabled .buttons {
		opacity: 0.55;
	}
	.group:disabled label {
		cursor: default;
	}
	.in-use {
		background: color-mix(in srgb, var(--in-use, var(--accent)) 12%, transparent);
		box-shadow: inset 0 0 0 2px var(--in-use, var(--accent));
	}
	.in-use-tag {
		display: inline-grid;
		flex: none;
		place-items: center;
		width: 1.15rem;
		height: 1.15rem;
		border-radius: 50%;
		background: var(--in-use, var(--accent));
		/* As on the reliability badges. */
		color: var(--surface);
	}
	svg {
		width: 0.8rem;
		height: 0.8rem;
		fill: none;
		stroke: currentColor;
		stroke-width: 2.2;
		stroke-linecap: round;
		stroke-linejoin: round;
	}
	@media (max-width: 43.99rem) {
		.group {
			font-size: 0.84rem;
		}
		label {
			flex: 1 1 0;
			min-height: 2.75rem;
			padding: 0.3rem;
		}
		.in-use-tag {
			position: absolute;
			top: -0.5rem;
			right: -0.3rem;
			z-index: 1;
		}
	}
	@media (max-width: 22.49rem) {
		.group {
			font-size: 0.8rem;
		}
	}
</style>
