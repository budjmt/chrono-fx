<script lang="ts">
	import TierBadge from '#lib/components/primitives/TierBadge.svelte';
	import ReferenceList from '#lib/components/References/ReferenceList.svelte';
	import { inText, refFor } from '#lib/format/citation.js';
	import type { LineageLink, Reference } from '#lib/domain/types.js';
	import type { EconomyId, Source, Step, Tier } from '#lib/domain/types.js';
	import { displayCode as dc } from '#lib/data/catalog.js';
	import { formatDate } from '#lib/domain/period.js';
	import { formatAmount } from '#lib/format/number.js';

	interface Props {
		steps: Step[];
		tier: Tier;
		sources: Source[];
		/** Price-index economies by id, for naming inflation steps. */
		economies?: Record<EconomyId, { name: string }>;
		/** Shown in the header for low-reliability results (F7). */
		caution?: string;
		locale?: string;
	}

	let { steps, tier, sources, economies = {}, caution, locale }: Props = $props();

	const tierColor = (t: Tier) => `var(--tier-${t.toLowerCase()})`;
	/** Bold the weakest steps only when the steps' tiers actually differ. */
	const mixed = $derived(new Set(steps.map((s) => s.tier)).size > 1);
	const sourceName = (id: string) => sources.find((s) => s.id === id)?.name ?? id;

	// APA author–date citations, each linking to the reference list below the steps.
	const anchor = (key: string) => `ref-${key.replace(/[^a-z0-9]+/gi, '-')}`;
	const sourceRef = (id: string) => {
		const s = sources.find((x) => x.id === id);
		return s && refFor(s);
	};
	const linkKey = (l: LineageLink) => l.url ?? l.citation;
	const linkRef = (l: LineageLink) => refFor({ name: l.citation, url: l.url ?? '', ref: l.ref });
	const references = $derived.by(() => {
		// A local, non-reactive accumulator inside $derived.
		// eslint-disable-next-line svelte/prefer-svelte-reactivity
		const out = new Map<string, { id: string; ref: Reference }>();
		for (const step of steps) {
			if (step.operation === 'fx' || step.operation === 'inflate')
				for (const id of step.sources) {
					const ref = sourceRef(id);
					if (ref) out.set(id, { id: anchor(id), ref });
				}
			if (step.operation === 'redenominate') {
				const ref = linkRef(step.link);
				if (ref) out.set(linkKey(step.link), { id: anchor(linkKey(step.link)), ref });
				for (const extra of step.link.seeAlso ?? []) {
					const k = extra.url ?? extra.title;
					out.set(k, { id: anchor(k), ref: extra });
				}
			}
		}
		return [...out.values()];
	});
	const economyName = (id: EconomyId) => economies[id]?.name ?? id;
	// Scientific notation for extreme factors (a 1923 mark is ~1e-12 of a dollar), never "0.0000".
	const fmtRate = (r: number) => formatAmount(r, 4, locale, { scientific: true });
	const andList = (xs: (string | number)[]) =>
		new Intl.ListFormat('en', { type: 'conjunction' }).format(xs.map(String));
	/** Rates far from 1 read better the other way round (1 EUR = 1.95583 DEM). */
	/** Legal ratios are exact, so show every significant digit (1.95583, not 1.9558). */
	const fmtExact = (r: number) =>
		new Intl.NumberFormat(locale, { maximumSignificantDigits: 12 }).format(r);
	const ratio = (from: string, to: string, rate: number) =>
		rate < 1
			? `1 ${dc(to)} = ${fmtExact(1 / rate)} ${dc(from)}`
			: `1 ${dc(from)} = ${fmtExact(rate)} ${dc(to)}`;
</script>

{#snippet cites(ids: string[])}
	<!-- APA: several works in one parenthetical, separated by semicolons. -->
	{@const cited = ids.filter((id) => sourceRef(id))}
	{#if cited.length}({#each cited as id, i (id)}{#if i > 0};&nbsp;{/if}<a
				class="cite"
				href="#{anchor(id)}"
			>
				{inText(sourceRef(id)!)}
			</a>{/each}){/if}{#each ids.filter((id) => !sourceRef(id)) as id (id)}&nbsp;{sourceName(
			id
		)}{/each}
{/snippet}

{#snippet adjustments(notes: string[] | undefined)}
	{#if notes?.length}
		<div class="adjusted">
			<p class="adjusted-title">Data adjusted</p>
			<ul>
				{#each notes as n (n)}<li>{n}</li>{/each}
			</ul>
		</div>
	{/if}
{/snippet}

<details class="explanation" style:--tier-c-acc={tierColor(tier)}>
	<summary>
		<span class="title">How this was calculated</span>
		<span class="status">
			{#if caution}<span class="caution" style:--t="var(--tier-{tier.toLowerCase()})">
					{caution}
				</span>{/if}
			<TierBadge {tier} />
		</span>
	</summary>
	<ol>
		{#each steps as step, i (i)}
			<li
				style:--step-tier={tierColor(step.tier)}
				class:weakest={mixed && step.tier === tier}
				title={step.tier === tier && mixed ? 'Lowest-confidence step' : undefined}
			>
				{#if step.operation === 'fx'}
					<p>
						Convert <span class="ccy">{dc(step.from)}</span> →
						<span class="ccy">{dc(step.to)}</span>
						at
						{step.period === 'current' ? 'the current' : `the ${step.period.year} average`} rate:
						<code>1 {dc(step.from)} = {fmtRate(step.rate)} {dc(step.to)}</code>
						{#if step.via}<span class="muted">(cross rate via {step.via})</span>{/if}
					</p>
					<p class="meta">
						{@render cites(step.sources)}{#if step.date}, observed <time
								datetime={step.date}
								title={step.date}
							>
								{formatDate(step.date, locale)}
							</time>{/if}
						<TierBadge tier={step.tier} />
					</p>
					{@render adjustments(step.notes)}
				{:else if step.operation === 'inflate'}
					<p>
						{step.factor >= 1 ? 'Inflate' : 'Deflate'} by {economyName(step.economy)} consumer prices,
						<strong>{step.fromYear} → {step.toYear}</strong>:
						<code>× {fmtRate(step.factor)}</code>
					</p>
					<p class="meta">
						{@render cites(step.sources)}
						<TierBadge tier={step.tier} />
					</p>
					{@render adjustments(step.notes)}
					{#if step.latest}
						<p class="note">{step.toYear} is the latest year with price data.</p>
					{/if}
					{#if step.interpolated.length}
						<p class="note">
							Interpolated across a gap in the data for {andList(step.interpolated)}.
						</p>
					{/if}
					{#if step.proxy}
						<p class="note">
							{economyName(step.economy)} stands in for the whole currency union here.
						</p>
					{/if}
				{:else if step.operation === 'redenominate'}
					<p>
						{step.link.from === step.from ? 'Redenominate' : 'Express in'}
						<span class="ccy">{dc(step.from)}</span> → <span class="ccy">{dc(step.to)}</span> at the
						fixed ratio
						<code>{ratio(step.from, step.to, step.rate)}</code>
						<span class="muted">
							(<time datetime={step.link.date} title={step.link.date}>
								{formatDate(step.link.date, locale)}
							</time>)
						</span>
					</p>
					<p class="meta">
						{#if linkRef(step.link)}
							(<a class="cite" href="#{anchor(linkKey(step.link))}">
								{inText(linkRef(step.link)!)}
							</a>{#each step.link.seeAlso ?? [] as extra (extra.url ?? extra.title)};&nbsp;<a
									class="cite"
									href="#{anchor(extra.url ?? extra.title)}"
								>
									{inText(extra)}
								</a>{/each})
						{:else}
							{step.link.citation}
						{/if}
						<TierBadge tier={step.tier} />
					</p>
					{#if step.link.note}<p class="note">{step.link.note}</p>{/if}
				{:else if step.operation === 'identity'}
					<p>
						Same currency (<span class="ccy">{dc(step.currency)}</span>) — no conversion needed.
					</p>
				{/if}
			</li>
		{/each}
	</ol>
	{#if references.length}
		<div class="refs"><ReferenceList entries={references} /></div>
	{/if}
</details>

<style>
	.explanation {
		border: 1px solid var(--border);
		border-left: 3px solid var(--tier-c-acc, var(--accent-2));
		border-radius: var(--radius-sm);
		background: var(--surface-2);
	}
	summary {
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: 0.5rem;
		padding: 0.6rem 0.9rem;
		cursor: pointer;
		font-family: var(--serif);
		font-size: 1.05rem;
		font-weight: 600;
		list-style: none;
	}
	summary::-webkit-details-marker {
		display: none;
	}
	/* The status sits beside the title and takes the remaining width; a long caution wraps inside
	   its own box rather than pushing the whole status onto a new line. */
	.status {
		display: flex;
		flex: 1 1 0;
		justify-content: flex-end;
		align-items: center;
		gap: 0.6rem;
		min-width: 0;
	}
	.title {
		flex: none;
	}
	summary {
		flex-wrap: wrap;
	}
	@media (max-width: 36rem) {
		/* Title and badge share the first row; the caution takes a row of its own. */
		.status {
			display: contents;
		}
		.caution {
			order: 3;
			flex-basis: 100%;
			text-align: left;
		}
	}
	.caution {
		font-family: var(--font);
		font-size: 0.78rem;
		font-weight: 500;
		/* In the result's tier colour, like the badge beside it. */
		color: var(--t, var(--tier-c));
		background: color-mix(in srgb, var(--t, var(--tier-c)) 12%, var(--surface));
		padding: 0.1rem 0.45rem;
		border-left: 3px solid var(--t, var(--tier-c));
		max-width: 28rem;
		text-wrap: balance;
		text-align: left;
	}
	.cite {
		color: inherit;
		text-decoration: underline dotted;
		text-underline-offset: 0.15em;
	}
	.refs {
		padding: 0.5rem 0.9rem 0.8rem;
		border-top: 1px solid var(--border);
	}
	.adjusted {
		margin-top: 0.35rem;
		padding: 0.3rem 0.6rem;
		border-left: 2px solid var(--border);
		font-family: var(--font);
		font-size: 0.78rem;
		color: var(--text-muted);
	}
	.adjusted-title {
		font-weight: 600;
		letter-spacing: 0.08em;
		text-transform: uppercase;
		font-size: 0.68rem;
	}
	.adjusted ul {
		margin: 0.15rem 0 0;
		padding-left: 1rem;
	}
	summary > span:first-child::before {
		content: '▸';
		display: inline-block;
		width: 1.1em;
		color: var(--tier-c-acc, var(--accent-2));
		font-family: var(--font);
		transition: transform 0.15s;
	}
	details[open] summary > span:first-child::before {
		transform: rotate(90deg);
	}
	summary:hover > span:first-child {
		color: var(--accent);
	}
	ol {
		margin: 0;
		padding: 0.1rem 0.9rem 0.8rem 2.3rem;
		border-top: 1px solid var(--border);
		font-family: var(--serif);
		font-size: 1.02rem;
	}
	li {
		padding-top: 0.6rem;
	}
	li::marker {
		font-family: var(--mono);
		font-size: 0.85rem;
		font-weight: 700;
		color: var(--step-tier, var(--accent-2));
	}
	li.weakest > p:first-child {
		font-weight: 650;
	}
	.ccy {
		font-family: var(--mono);
		font-size: 0.8em;
		font-weight: 600;
		letter-spacing: 0.02em;
	}
	p {
		margin: 0;
	}
	code {
		font-family: var(--mono);
		font-size: 0.85em;
		background: var(--surface);
		border: 1px solid var(--border);
		padding: 0.05em 0.4em;
		border-radius: var(--radius-sm);
		white-space: nowrap;
		font-variant-numeric: slashed-zero;
	}
	.meta {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		gap: 0.4rem;
		margin-top: 0.25rem;
		font-family: var(--font);
		font-size: 0.82rem;
		color: var(--text-muted);
	}
	.muted {
		color: var(--text-muted);
	}
	.note {
		margin-top: 0.2rem;
		font-family: var(--font);
		font-size: 0.8rem;
		font-style: italic;
		color: var(--text-muted);
	}
	.meta a {
		color: inherit;
		text-decoration-color: var(--accent-2);
	}
</style>
