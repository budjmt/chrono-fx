<script lang="ts">
	import { TIER_INFO } from '#lib/domain/reliability.js';
	import type { Tier } from '#lib/domain/types.js';
	import type { MethodChoice } from '#lib/stores/converter.svelte.js';
	import { formatAmount } from '#lib/format/number.js';
	import type { Preferences, Settings, Theme } from '#lib/stores/prefs.svelte.js';
	import Dialog from '#lib/components/primitives/Dialog.svelte';

	/** U9: settings, kept in this browser (U5). */
	let {
		open = $bindable(false),
		prefs,
		browserLocale,
		onupdate
	}: {
		open?: boolean;
		prefs: Preferences;
		browserLocale: string | undefined;
		/** Apply and save a change (the page also updates the conversion). */
		onupdate: (patch: Partial<Settings>) => void;
	} = $props();

	const s = $derived(prefs.settings);
	const SAMPLE = 1234567.891;

	/** Number formats to offer: common conventions, each named and shown. */
	const LOCALES = [
		'en-US',
		'en-GB',
		'en-IN',
		'de-DE',
		'de-CH',
		'fr-FR',
		'es-ES',
		'it-IT',
		'nl-NL',
		'pt-BR',
		'pl-PL',
		'ru-RU',
		'sv-SE',
		'ja-JP',
		'zh-CN',
		'ar-EG',
		'hi-IN-u-nu-deva'
	];
	const languageNames = new Intl.DisplayNames(['en'], { type: 'language' });
	const describe = (locale: string) => {
		const base = locale.replace(/-u-.*/, '');
		const name = languageNames.of(base) ?? base;
		return `${name}${locale.includes('-nu-') ? ' (native digits)' : ''}`;
	};
	const sample = (locale: string | undefined) => formatAmount(SAMPLE, 2, locale);

	const THEMES: { id: Theme; label: string }[] = [
		{ id: 'system', label: 'Match system' },
		{ id: 'light', label: 'Light' },
		{ id: 'dark', label: 'Dark' }
	];
	const METHODS: { id: MethodChoice; label: string; hint: string }[] = [
		{
			id: 'best',
			label: 'Most reliable',
			hint: 'Whichever method rests on more reliable data, decided per conversion'
		},
		{
			id: 'itc',
			label: 'Inflate, then convert',
			hint: 'Value in the source’s own economy, then exchanged'
		},
		{
			id: 'cti',
			label: 'Convert, then inflate',
			hint: 'Exchanged at the time, then valued in the target’s economy'
		}
	];
	const MIN_TIERS: { id: Tier; label: string }[] = [
		{ id: 'D', label: 'Show all currencies' },
		{ id: 'C', label: `C (${TIER_INFO.C.label}) or better` },
		{ id: 'B', label: `B (${TIER_INFO.B.label}) or better` },
		{ id: 'A', label: `A (${TIER_INFO.A.label}) only` }
	];

	let forgotten = $state(false);
</script>

<Dialog id="settings" title="Settings" bind:open onclose={() => (forgotten = false)}>
	<form onsubmit={(e) => e.preventDefault()}>
		<fieldset>
			<legend>Theme</legend>
			<div class="options">
				{#each THEMES as t (t.id)}
					<label>
						<input
							type="radio"
							name="theme"
							value={t.id}
							checked={s.theme === t.id}
							onchange={() => onupdate({ theme: t.id })}
						/>
						{t.label}
					</label>
				{/each}
			</div>
		</fieldset>

		<label class="field">
			<span class="legend">Number format</span>
			<select
				value={s.numberLocale}
				onchange={(e) => onupdate({ numberLocale: e.currentTarget.value })}
			>
				<option value="">Browser default: {sample(browserLocale)}</option>
				{#each LOCALES as l (l)}
					<option value={l}>{describe(l)}: {sample(l)}</option>
				{/each}
			</select>
			<span class="hint">How amounts are written and read. Links always use plain digits.</span>
		</label>

		<fieldset>
			<legend>Default method</legend>
			<div class="options stacked">
				{#each METHODS as m (m.id)}
					<label>
						<input
							type="radio"
							name="method"
							value={m.id}
							checked={s.method === m.id}
							onchange={() => onupdate({ method: m.id })}
						/>
						<span>{m.label} <span class="hint">{m.hint}</span></span>
					</label>
				{/each}
			</div>
			<p class="hint">
				Used when both sides are pinned to different years. A link can override it.
			</p>
		</fieldset>

		<label class="field">
			<span class="legend">Currencies in lists</span>
			<select
				value={s.minTier}
				onchange={(e) => onupdate({ minTier: e.currentTarget.value as Tier })}
			>
				{#each MIN_TIERS as t (t.id)}<option value={t.id}>{t.label}</option>{/each}
			</select>
			<span class="hint">
				Hide currencies whose data is less reliable, in the pinned year (or at best, when no year is
				pinned). “Show all” in a list still shows them.
			</span>
		</label>

		<fieldset>
			<legend>Stored in this browser</legend>
			<p class="hint">
				Favorites ({prefs.favorites.length}), recent currencies ({prefs.recents.length}) and your
				last conversion. Nothing leaves this device.
			</p>
			<button
				type="button"
				onclick={() => {
					prefs.forgetHistory();
					forgotten = true;
				}}
			>
				Forget favorites and recent currencies
			</button>
			{#if forgotten}<p class="done" role="status">Forgotten.</p>{/if}
		</fieldset>
	</form>
</Dialog>

<style>
	form {
		display: flex;
		flex-direction: column;
		gap: 1.25rem;
	}
	fieldset {
		margin: 0;
		padding: 0;
		border: 0;
	}
	legend,
	.legend {
		display: block;
		margin-bottom: 0.4rem;
		padding: 0;
		font-size: 0.7rem;
		font-weight: 600;
		font-stretch: 85%;
		letter-spacing: 0.12em;
		text-transform: uppercase;
		color: var(--accent);
	}
	.options {
		display: flex;
		flex-wrap: wrap;
		gap: 0.5rem 1.2rem;
	}
	.options.stacked {
		flex-direction: column;
	}
	.options label {
		display: flex;
		align-items: baseline;
		gap: 0.45rem;
		font-weight: 600;
		cursor: pointer;
	}
	.options .hint {
		display: block;
		font-weight: 400;
	}
	input {
		margin: 0;
		accent-color: var(--accent);
	}
	.field {
		display: flex;
		flex-direction: column;
		gap: 0.3rem;
	}
	select {
		padding: 0.45rem 0.5rem;
		border: 1.5px solid var(--border);
		border-radius: var(--radius-sm);
		background: var(--surface);
		color: var(--text);
		font: inherit;
		font-variant-numeric: tabular-nums;
	}
	.hint {
		margin: 0.3rem 0 0;
		font-size: 0.8rem;
		color: var(--text-muted);
	}
	button {
		margin-top: 0.5rem;
		padding: 0.45rem 0.8rem;
		border: 1.5px solid var(--rule);
		border-radius: var(--radius-sm);
		background: var(--surface);
		color: inherit;
		font: inherit;
		font-weight: 600;
		cursor: pointer;
	}
	.done {
		margin: 0.4rem 0 0;
		font-size: 0.85rem;
		color: var(--positive);
	}
</style>
