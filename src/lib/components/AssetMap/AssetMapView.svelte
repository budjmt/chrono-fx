<script lang="ts">
	import { select } from 'd3-selection';
	import { zoom, zoomIdentity, type D3ZoomEvent, type ZoomTransform } from 'd3-zoom';
	import type { Snippet } from 'svelte';
	import {
		bandsIn,
		disputedRules,
		midYear,
		ruleAt,
		seizedBy,
		spanText,
		STATUS_INFO,
		STATUSES,
		type AssetMapData,
		type AssetRule,
		type AssetStatus,
		type DisputedPlace,
		type Naming,
		type Seizure
	} from '#lib/domain/asset-map.js';
	import type { CurrencyId, Year } from '#lib/domain/types.js';
	import {
		blockOf,
		heightOf,
		keepApart,
		MARK_NAMES,
		SYMBOLS,
		type Mark,
		type Placed
	} from './clusters.js';

	/** The drawing: countries coloured by their rules, or the coins that authorities took. */
	let {
		data,
		asset,
		year,
		shows,
		place,
		amount,
		label,
		pattern
	}: {
		data: AssetMapData;
		asset: CurrencyId;
		year: Year;
		shows: 'rules' | 'seizures';
		place: (code: string) => string;
		amount: (s: Seizure) => string;
		/** What it shows, in words: the list beside it has the rest. */
		label: string;
		pattern: Snippet<[id: string, status: AssetStatus, scale: number]>;
	} = $props();

	// ── The view ─────────────────────────────────────────────────────────────
	let svg: SVGSVGElement | undefined = $state();
	let width = $state(0);
	let height = $state(0);
	let view = $state.raw<ZoomTransform>(zoomIdentity);
	/** The whole world in view, in its middle. */
	const fit = $derived(Math.min(width / data.width, height / data.height) || 1);
	const offX = $derived((width - data.width * fit) / 2);
	const offY = $derived((height - data.height * fit) / 2);
	const scale = $derived(fit * view.k);
	const screenX = (x: number) => view.applyX(offX + x * fit);
	const screenY = (y: number) => view.applyY(offY + y * fit);

	const FARTHEST = 24;
	const STEP = 1.8;
	const behaviour = zoom<SVGSVGElement, unknown>()
		.scaleExtent([1, FARTHEST])
		.on('zoom', (e: D3ZoomEvent<SVGSVGElement, unknown>) => (view = e.transform));
	$effect(() => {
		if (!svg) return;
		const s = select(svg).call(behaviour);
		return () => void s.on('.zoom', null);
	});
	$effect(() => {
		behaviour
			.extent([
				[0, 0],
				[width, height]
			])
			.translateExtent([
				[0, 0],
				[width, height]
			]);
	});
	const by = (k: number) => svg && select(svg).call(behaviour.scaleBy, k);
	const reset = () => svg && select(svg).call(behaviour.transform, zoomIdentity);

	let buttonsWidth = $state(0);
	let buttonsHeight = $state(0);
	/** From the map's corner to its buttons. */
	const INSET = 10;

	// ── What it shows ────────────────────────────────────────────────────────
	const day = $derived(midYear(year));
	const rules = $derived(
		new Map(Object.keys(data.shapes).map((c) => [c, ruleAt(data, asset, c, day)]))
	);
	const fill = (rule: AssetRule | undefined) =>
		shows === 'seizures' ? 'var(--land)' : `url(#asset-map-${rule?.status ?? 'unknown'})`;
	/** Bands where two hold a part each and their rules differ. */
	const fillOf = (d: DisputedPlace) => {
		const [a, b] = disputedRules(data, asset, d, day);
		const [one, other] = [a?.rule?.status ?? 'unknown', b?.rule?.status ?? 'unknown'];
		return b && one !== other && shows === 'rules'
			? `url(#asset-map-bands-${one}-${other})`
			: fill(a?.rule);
	};
	const bands = $derived(bandsIn(data, asset, day));

	/** Every symbol is drawn smaller on a narrow map, so that the crowds have room. */
	const size = $derived(width < 600 ? 0.65 : 1);

	const blocks = $derived.by(() => {
		if (shows === 'rules' || !width) return [];
		const { seizures, named } = seizedBy(data, asset, year);
		const codes = new Set([...seizures.keys(), ...named.keys()]);
		const NAME = 11;
		const all = [...codes].flatMap((code) => {
			// A union has no shape: its mark goes to Brussels', or to its first member's.
			const shape = data.shapes[code] ?? data.shapes[code === 'EU' ? 'BE' : ''];
			if (!shape) return [];
			const [, x, y] = shape;
			const [anchorX, anchorY] = [screenX(x), screenY(y)];
			// Out of view once the map is enlarged.
			if (anchorX < 0 || anchorX > width || anchorY < 0 || anchorY > height) return [];
			const { marks, ...half } = blockOf(seizures.get(code) ?? [], named.get(code) ?? []);
			const block = {
				marks,
				halfWidth: half.halfWidth * size,
				halfHeight: half.halfHeight * size
			};
			const name = place(code);
			return [
				{
					code,
					name,
					block,
					anchorX,
					anchorY,
					x: anchorX,
					y: anchorY,
					halfWidth: Math.max(block.halfWidth, name.length * 3.4) + 3,
					halfHeight: block.halfHeight + NAME
				}
			];
		});
		// The buttons lie over the map, so no block goes under them.
		const buttons: Placed = {
			anchorX: width - INSET - buttonsWidth / 2,
			anchorY: INSET + buttonsHeight / 2,
			x: width - INSET - buttonsWidth / 2,
			y: INSET + buttonsHeight / 2,
			halfWidth: buttonsWidth / 2 + INSET,
			halfHeight: buttonsHeight / 2 + INSET,
			fixed: true
		};
		keepApart([...all, buttons], width, height);
		return all;
	});

	// ── What is pointed at ───────────────────────────────────────────────────
	type Here =
		| { kind: 'country'; code: string }
		| { kind: 'disputed'; place: DisputedPlace }
		| { kind: 'event'; code: string; mark: Mark };
	let here = $state.raw<Here>();
	$effect.pre(() => {
		void [asset, year, shows];
		here = undefined;
	});
	const point = (h: Here) => ({
		onpointerenter: () => (here = h),
		onpointerdown: () => (here = h)
	});
	const sentence = (s: string) => `${s[0]!.toUpperCase()}${s.slice(1)}.`;
	const possessive = (name: string) => `${name}${name.endsWith('s') ? '’' : '’s'}`;
	const isSeizure = (e: Seizure | Naming): e is Seizure => 'kind' in e;
</script>

{#snippet ruling(rule: AssetRule | undefined, whose?: string)}
	<p>
		<strong>{STATUS_INFO[rule?.status ?? 'unknown'].name}</strong>{#if whose}: {whose}{/if}
	</p>
	{#if rule}<p>{rule.what}</p>{/if}
{/snippet}

<div class="view" bind:clientWidth={width} bind:clientHeight={height}>
	<svg
		bind:this={svg}
		{width}
		{height}
		role="img"
		aria-label="{label} The list beside the map says the same."
		onpointerleave={(e) => e.pointerType === 'mouse' && (here = undefined)}
	>
		<defs>
			{#each STATUSES as s (s)}
				{@render pattern(`asset-map-${s}`, s, 1 / scale)}
			{/each}
			{#each bands as [one, other] (`${one}-${other}`)}
				<pattern
					id="asset-map-bands-{one}-{other}"
					width="8"
					height="8"
					patternUnits="userSpaceOnUse"
					patternTransform="scale({1 / scale}) rotate(45)"
				>
					<rect width="8" height="8" style:fill="var(--{other})" />
					<rect width="4" height="8" style:fill="var(--{one})" />
				</pattern>
			{/each}
		</defs>
		<g
			transform="translate({view.x + offX * view.k} {view.y + offY * view.k}) scale({scale})"
			class:rules={shows === 'rules'}
		>
			{#each Object.entries(data.shapes) as [code, [path]] (code)}
				{@const rule = rules.get(code)}
				<!-- The list has all of it for the keyboard and screen readers. -->
				<path
					role="presentation"
					d={path}
					class:known={!!rule}
					data-place={code}
					style:fill={fill(rule)}
					{...point({ kind: 'country', code })}
				/>
			{/each}
			<path d={data.rest} style:fill={fill(undefined)} />
			{#each data.disputed as d (d.name)}
				<path
					role="presentation"
					d={d.path}
					class="disputed"
					data-disputed={d.name}
					style:fill={fillOf(d)}
					{...point({ kind: 'disputed', place: d })}
				/>
			{/each}
		</g>
		{#each blocks as b (b.code)}
			{#if Math.abs(b.x - b.anchorX) > b.block.halfWidth || Math.abs(b.y - b.anchorY) > b.block.halfHeight}
				<path class="leader" d="M{b.anchorX} {b.anchorY}L{b.x} {b.y}" />
				<circle class="leader" cx={b.anchorX} cy={b.anchorY} r="2" />
			{/if}
		{/each}
		{#each blocks as b (b.code)}
			<g class="block" data-block={b.code} transform="translate({b.x} {b.y})">
				<rect
					x={-b.block.halfWidth}
					y={-b.block.halfHeight}
					width={2 * b.block.halfWidth}
					height={2 * b.block.halfHeight}
					rx="2"
				/>
				{#each b.block.marks as m, i (i)}
					{@const s = SYMBOLS[m.kind]}
					{@const shape = s.shape(heightOf(m.quarters))}
					<g
						role="presentation"
						class="mark"
						class:open={s.open}
						style:--ev="var({s.colour})"
						transform="translate({m.x * size} {m.y * size}) scale({size})"
						{...point({ kind: 'event', code: b.code, mark: m })}
					>
						<path class="edge" d={shape.path} />
						<path d={shape.path} />
						<path class="detail" d={shape.detail} />
					</g>
				{/each}
				<text y={b.block.halfHeight + 10}>{b.name}</text>
			</g>
		{/each}
	</svg>

	<div class="zoom" bind:offsetWidth={buttonsWidth} bind:offsetHeight={buttonsHeight}>
		<button type="button" aria-label="Zoom in" title="Zoom in" onclick={() => by(STEP)}>
			<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M10 4v12M4 10h12" /></svg>
		</button>
		<button
			type="button"
			aria-label="Zoom out"
			title="Zoom out"
			disabled={view.k <= 1}
			onclick={() => by(1 / STEP)}
		>
			<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M4 10h12" /></svg>
		</button>
		{#if view.k > 1}
			<button type="button" aria-label="Whole world" title="Whole world" onclick={reset}>
				<svg viewBox="0 0 20 20" aria-hidden="true">
					<path d="M3.5 7.5v-4h4M16.5 7.5v-4h-4M3.5 12.5v4h4M16.5 12.5v4h-4" />
				</svg>
			</button>
		{/if}
	</div>

	{#if here}
		<div class="here" role="status">
			{#if here.kind === 'country'}
				<p><strong>{place(here.code)}</strong></p>
				{#if shows === 'rules'}{@render ruling(rules.get(here.code))}{/if}
			{:else if here.kind === 'disputed'}
				{@const d = here.place}
				{@const held = disputedRules(data, asset, d, day)}
				{@const since = !d.from || d.from <= day}
				<p><strong>{d.name}</strong></p>
				<p class="note">{sentence(since ? d.note : (d.before ?? d.note))}</p>
				{#if shows === 'rules'}
					{#each held as { by, rule } (by)}
						{@render ruling(
							rule,
							`${possessive(place(by))} rule${held.length > 1 ? ', in the part it holds' : ''}`
						)}
					{:else}{@render ruling(undefined)}{/each}
					{#if !d.by}<p class="note">No rule of its own was found.</p>{/if}
				{/if}
			{:else}
				{@const e = here.mark.event}
				<p><strong>{place(here.code)}</strong></p>
				{#if isSeizure(e)}
					<p>{MARK_NAMES[e.kind]}: {amount(e)}</p>
					<p class="note">
						{spanText(e.from, e.to)}{e.part ? `, ${e.part}` : ''}{e.case ? `. ${e.case}` : ''}.
						{#if e.standing}{e.standing}.{/if}
					</p>
				{:else}<p>{e.what}.</p>{/if}
			{/if}
		</div>
	{/if}
</div>

<style>
	.view {
		position: absolute;
		inset: 0;
	}
	svg {
		display: block;
	}
	.view > svg {
		cursor: grab;
		touch-action: none;
	}
	.view > svg:active {
		cursor: grabbing;
	}
	g > path {
		stroke: var(--surface);
		stroke-width: 0.6;
		vector-effect: non-scaling-stroke;
	}
	.rules > path.known {
		stroke: var(--text);
		stroke-width: 0.8;
	}
	.rules > path.disputed {
		stroke: var(--text);
		stroke-width: 1.1;
		stroke-dasharray: 3 2;
	}
	.leader {
		fill: var(--text);
		stroke: var(--text);
		stroke-width: 0.8;
	}
	.block rect {
		fill: var(--surface);
		fill-opacity: 0.9;
		stroke: var(--text-muted);
		stroke-width: 0.7;
	}
	.mark path {
		fill: var(--ev);
		stroke: none;
	}
	/* Parts a symbol from the one that it lies over. */
	.mark .edge {
		stroke: var(--surface);
		stroke-width: 2;
		stroke-linejoin: round;
	}
	.mark .detail {
		fill: var(--surface);
	}
	.mark.open path:not(.edge) {
		fill: var(--surface);
		stroke: var(--ev);
		stroke-width: 1.2;
		stroke-dasharray: 2.2 1.1;
	}
	text {
		fill: var(--text);
		stroke: var(--sea);
		stroke-width: 3px;
		paint-order: stroke;
		font-size: 11px;
		font-weight: 600;
		text-anchor: middle;
		pointer-events: none;
	}
	.zoom {
		position: absolute;
		top: 0.6rem;
		right: 0.6rem;
		display: grid;
		border: 1.5px solid var(--rule);
		background: var(--surface);
	}
	.zoom button {
		display: grid;
		place-items: center;
		width: 2.4rem;
		height: 2.4rem;
		padding: 0;
		border: 0;
		background: none;
		color: inherit;
		cursor: pointer;
		touch-action: manipulation;
	}
	.zoom button + button {
		border-top: 1px solid var(--border);
	}
	.zoom button:hover:enabled {
		background: var(--surface-2);
	}
	.zoom button:disabled {
		opacity: 0.4;
		cursor: default;
	}
	.zoom svg {
		width: 1.2rem;
		height: 1.2rem;
		fill: none;
		stroke: currentColor;
		stroke-width: 1.8;
	}
	.here {
		position: absolute;
		left: 0.6rem;
		bottom: 0.6rem;
		max-width: min(24rem, calc(100% - 1.2rem));
		padding: 0.45rem 0.7rem;
		border: 1.5px solid var(--border);
		background: var(--surface);
		font-size: 0.875rem;
		pointer-events: none;
	}
	.here p {
		margin: 0;
	}
	.note {
		color: var(--text-muted);
	}
</style>
