<script lang="ts">
	import TierBadge from '#lib/components/primitives/TierBadge.svelte';
	import ReferenceList from '#lib/components/References/ReferenceList.svelte';
	import { inSentence } from '#lib/format/place.js';
	import { inText, refFor, workKey } from '#lib/format/citation.js';
	import type { LineageLink, Reference } from '#lib/domain/types.js';
	import type { EconomyId, Source, Step, Tier } from '#lib/domain/types.js';
	import { displayCode as dc } from '#lib/data/catalog.js';
	import { formatDate, formatPeriod, formatYear } from '#lib/domain/period.js';
	import { formatAmount } from '#lib/format/number.js';
	import { stepReasons, type WhyContext } from '#lib/format/why.js';
	import WhyList from '#lib/components/primitives/WhyList.svelte';
	import CurrencyLink from '#lib/components/primitives/CurrencyLink.svelte';
	import CurrencyText from '#lib/components/primitives/CurrencyText.svelte';
	import GlossaryLink from '#lib/components/primitives/GlossaryLink.svelte';

	interface Props {
		steps: Step[];
		tier: Tier;
		sources: Source[];
		/** Price-index economies by id, for naming inflation steps. */
		economies?: Record<EconomyId, { name: string }>;
		locale?: string;
		/** Name powers of ten in extreme rates rather than write an exponent. */
		numberNames?: boolean;
	}

	let { steps, tier, sources, economies = {}, locale, numberNames = false }: Props = $props();

	const why: WhyContext = {
		sourceName: (id) => sourceName(id),
		economyName: (id) => economyName(id)
	};

	const MEASURES = {
		consumer: 'consumer prices',
		wholesale: 'wholesale prices',
		'exchange-rate': 'prices, judged by the exchange rate'
	};
	const tierColor = (t: Tier) => `var(--tier-${t.toLowerCase()})`;
	/** Bold the weakest steps only when the steps' tiers actually differ. */
	const mixed = $derived(new Set(steps.map((s) => s.tier)).size > 1);
	const sourceName = (id: string) => sources.find((s) => s.id === id)?.name ?? id;

	// APA author–date citations, each linking to the reference list below the steps.
	// One entry per work, however many steps cite it.
	const anchor = (ref: Reference) => `ref-${workKey(ref).replace(/[^a-z0-9]+/gi, '-')}`;
	const sourceRef = (id: string) => {
		const s = sources.find((x) => x.id === id);
		return s && refFor(s);
	};
	const linkRef = (l: LineageLink) => refFor({ name: l.citation, url: l.url ?? '', ref: l.ref });
	const references = $derived.by(() => {
		// A local, non-reactive accumulator inside $derived.
		// eslint-disable-next-line svelte/prefer-svelte-reactivity
		const out = new Map<string, { id: string; ref: Reference }>();
		const add = (ref: Reference | undefined) => {
			if (ref && !out.has(workKey(ref))) out.set(workKey(ref), { id: anchor(ref), ref });
		};
		for (const step of steps) {
			if (
				step.operation === 'fx' ||
				step.operation === 'inflate' ||
				step.operation === 'reprice' ||
				step.operation === 'household'
			)
				for (const id of step.sources) add(sourceRef(id));
			if (step.operation === 'redenominate') {
				add(linkRef(step.link));
				for (const extra of step.link.seeAlso ?? []) add(extra);
			}
		}
		return [...out.values()];
	});
	const economyName = (id: EconomyId) => economies[id]?.name ?? id;
	/** What a hold step keeps. */
	const GOODS: Record<string, string> = {
		XAU: 'gold',
		XAG: 'silver',
		'X-XWT': 'wheat',
		'X-XBL': 'barley',
		'X-XWG': 'days of work',
		'X-XOV': 'sheep',
		'X-XCT': 'cattle',
		'X-XHO': 'horses'
	};
	const LIVESTOCK = new Set(['X-XOV', 'X-XCT', 'X-XHO']);
	/**
	 * Goods that aren't currencies, for steps that buy or sell them: "1 DENARIUS paid for 1.82
	 * days of unskilled work", "A day of unskilled work is paid 58.00 USD in 2025".
	 */
	const UNITS: Record<string, { verb: string; unit: string; one: string; cost: string }> = {
		'X-XWT': {
			verb: 'bought',
			unit: 'hectolitres of wheat',
			one: 'A hectolitre of wheat',
			cost: 'costs'
		},
		'X-XBL': {
			verb: 'bought',
			unit: 'hectolitres of barley',
			one: 'A hectolitre of barley',
			cost: 'costs'
		},
		'X-XWG': {
			verb: 'paid for',
			unit: 'days of unskilled work',
			one: 'A day of unskilled work',
			cost: 'is paid'
		},
		'X-XOV': { verb: 'bought', unit: 'sheep', one: 'A sheep', cost: 'costs' },
		'X-XCT': { verb: 'bought', unit: 'head of cattle', one: 'A head of cattle', cost: 'costs' },
		'X-XHO': { verb: 'bought', unit: 'horses', one: 'A horse', cost: 'costs' }
	};
	/** An amount of a good or money for it: to the cent, as the data's precision allows. */
	const fmtGood = (r: number) =>
		r >= 0.01 ? formatAmount(r, 2, locale, { names: numberNames }) : fmtRate(r);
	// Scientific notation for extreme factors (a 1923 mark is ~1e-12 of a dollar), never "0.0000".
	const fmtRate = (r: number) =>
		formatAmount(r, 4, locale, { scientific: true, names: numberNames });
	/** A unit price, with the decimals its source gives. */
	const fmtPrice = (v: number, digits: number) =>
		new Intl.NumberFormat(locale, {
			minimumFractionDigits: digits,
			maximumFractionDigits: digits
		}).format(v);
	const andList = (xs: (string | number)[]) =>
		new Intl.ListFormat('en', { type: 'conjunction' }).format(xs.map(String));
	/** Rates far from 1 read better the other way round (1 EUR = 1.95583 DEM). */
	/** Legal ratios are exact, so show every significant digit (1.95583, not 1.9558). */
	const fmtExact = (r: number) =>
		new Intl.NumberFormat(locale, { maximumSignificantDigits: 12 }).format(r);
	/** A digital asset's price: "its closing price of 11 March 2023" (R-148). */
	const quoteText = (step: Extract<Step, { operation: 'fx' }>) => {
		if (step.period === 'current') return 'the last closing price';
		const when = formatPeriod(step.period);
		return step.quote?.kind === 'average'
			? `the average of ${step.quote.days} closing prices in ${when}`
			: `the closing price of ${when}`;
	};
	const ratio = (from: string, to: string, rate: number) =>
		rate < 1
			? `1 ${dc(to)} = ${fmtExact(1 / rate)} ${dc(from)}`
			: `1 ${dc(from)} = ${fmtExact(rate)} ${dc(to)}`;
</script>

{#snippet cites(ids: string[])}
	<!-- APA: several works in one parenthetical, separated by semicolons. The US dollar's own
	     rate (1 by definition) is not a work to cite. -->
	{@const shown = ids.filter((id) => id !== 'definition')}
	{@const cited = shown.filter((id) => sourceRef(id))}
	{#if cited.length}<span class="cites">
			({#each cited as id, i (id)}{#if i > 0};&nbsp;{/if}<a
					class="cite"
					href="#{anchor(sourceRef(id)!)}"
				>
					{inText(sourceRef(id)!)}
				</a>{/each})
		</span>{/if}{#each shown.filter((id) => !sourceRef(id)) as id (id)}&nbsp;{sourceName(id)}{/each}
{/snippet}

{#snippet stepBadge(step: Step, i: number)}
	<TierBadge tier={step.tier} subject="step {i + 1}">
		<WhyList lead="Rated by:" reasons={stepReasons(step, why)} />
	</TierBadge>
{/snippet}

{#snippet adjustments(notes: string[] | undefined)}
	{#if notes?.length}
		<div class="adjusted">
			<p class="adjusted-title">Data adjusted</p>
			<ul>
				{#each notes as n (n)}<li><CurrencyText text={n} glossary /></li>{/each}
			</ul>
		</div>
	{/if}
{/snippet}

<!-- The steps, under the panel's heading (CalculationPanel.svelte). -->
<ol>
	{#each steps as step, i (i)}
		<li
			style:--step-tier={tierColor(step.tier)}
			class:weakest={mixed && step.tier === tier}
			title={step.tier === tier && mixed ? 'Lowest-confidence step' : undefined}
		>
			{#if step.operation === 'fx'}
				{@const bought = UNITS[step.to]}
				{@const sold = UNITS[step.from]}
				{@const when = step.period === 'current' ? 'now' : `in ${formatPeriod(step.period)}`}
				<p>
					{#if bought && step.average}
						On average in England over {formatYear(step.average.from)}–{formatYear(
							step.average.to
						)}, at
						{when.slice(3)} prices,
						<code>
							1 <CurrencyLink id={step.from} text={dc(step.from)} />
							{bought.verb}
							{fmtGood(step.rate)}
							{bought.unit}
						</code>
					{:else if bought}
						<!-- Wheat and work aren't currencies: say what the money paid for. -->
						{#if step.around}
							On average over {formatYear(step.around.from)}–{formatYear(step.around.to)},
						{:else}
							In {step.period === 'current' ? 'today’s prices' : formatPeriod(step.period)},
						{/if}
						<code>
							1 <CurrencyLink id={step.from} text={dc(step.from)} />
							{bought.verb}
							{fmtGood(step.rate)}
							{bought.unit}
						</code>
					{:else if sold}
						{sold.one}
						{sold.cost}
						<code>
							{fmtGood(step.rate)}
							<CurrencyLink id={step.to} text={dc(step.to)} />
						</code>
						{#if step.average}
							on average in England over {formatYear(step.average.from)}–{formatYear(
								step.average.to
							)}, at {when.slice(3)} prices
						{:else if step.around}
							on average over {formatYear(step.around.from)}–{formatYear(step.around.to)}
						{:else}{when}{/if}
					{:else}
						Convert <span class="ccy">
							<CurrencyLink id={step.from} text={dc(step.from)} />
						</span>
						→
						<span class="ccy"><CurrencyLink id={step.to} text={dc(step.to)} /></span>
						at
						{#if step.quote}
							{quoteText(step)}:
						{:else}
							{step.period === 'current'
								? 'the current'
								: `the ${formatPeriod(step.period)} average`} rate:
						{/if}
						<code>
							1 <CurrencyLink id={step.from} text={dc(step.from)} /> = {fmtRate(step.rate)}
							<CurrencyLink id={step.to} text={dc(step.to)} />
						</code>
					{/if}
					{#if step.via}<span class="muted">
							(<GlossaryLink id="cross-rate" text="cross rate" /> via <CurrencyLink
								id={step.via}
								text={step.via}
							/>)
						</span>{/if}
				</p>
				<p class="meta">
					{@render cites(step.sources)}{#if step.date}, observed <time
							datetime={step.date}
							title={step.date}
						>
							{formatDate(step.date, locale)}
						</time>{/if}
					{@render stepBadge(step, i)}
				</p>
				{#if step.around && step.period !== 'current'}
					<p class="note">
						One harvest or one doubtful price can move a single year’s price several times over, so
						the years around {formatYear(step.period.year)} are averaged, nearer and better-rated ones
						counting for more. In {formatYear(step.period.year)} alone it was {fmtGood(
							step.around.alone
						)}.
					</p>
				{/if}
				{#if step.yearly?.length && step.period !== 'current'}
					<p class="note">
						No monthly rate for <CurrencyText
							text={andList(step.yearly.map(dc))}
							near={step.yearly}
						/>: its average for {formatYear(step.period.year)} stands in.
					</p>
				{/if}
				{#if step.wholeMonth?.length && step.period !== 'current'}
					<p class="note">
						No daily rate for <CurrencyText
							text={andList(step.wholeMonth.map(dc))}
							near={step.wholeMonth}
						/>: its rate for {formatPeriod({ year: step.period.year, month: step.period.month })} stands
						in.
					</p>
				{/if}
				{#each new Set((step.quote && step.basis?.flatMap((b) => b.note ?? [])) || []) as n (n)}
					<p class="note">{n}</p>
				{/each}
				{@render adjustments(step.notes)}
			{:else if step.operation === 'inflate'}
				<!-- The latest year with prices, taken as today. -->
				{@const level =
					!!step.latest && step.fromYear === step.toYear && !step.fromMonth && !step.toMonth}
				<p>
					<GlossaryLink id="inflate" text={step.factor >= 1 ? 'Inflate' : 'Deflate'} /> by {economyName(
						step.economy
					)}
					{MEASURES[step.measures ?? 'consumer']},
					<strong>
						{#if level}{formatYear(step.toYear)}{:else}{formatPeriod({
								year: step.fromYear,
								month: step.fromMonth,
								day: step.fromDay
							})} → {formatPeriod({
								year: step.toYear,
								month: step.toMonth,
								day: step.toDay
							})}{/if}
					</strong>:
					<code>× {fmtRate(step.factor)}</code>
				</p>
				<p class="meta">
					{@render cites(step.sources)}
					{@render stepBadge(step, i)}
				</p>
				{@render adjustments(step.notes)}
				{#each step.places ?? [] as p (p.from)}
					<p class="note">
						{p.good ? `The price of ${p.good} in ${p.place} stands` : `Prices in ${p.place} stand`}
						in for {economyName(step.economy)}’s, {p.from === p.to
							? formatYear(p.from)
							: `${formatYear(p.from)}–${formatYear(p.to)}`}.
					</p>
				{/each}
				{#if step.latest}
					<p class="note">
						{formatYear(step.toYear)} is the latest year with price data{#if level}, so it stands
							for today: price changes since then are left out{/if}.
					</p>
				{/if}
				{#if step.interpolated.length}
					<p class="note">
						<GlossaryLink id="interpolated" text="Interpolated" /> across a gap in the data for {andList(
							step.interpolated
						)}.
					</p>
				{/if}
				{#if step.reference && step.economy === 'GB'}
					<p class="note">
						British prices stand in for both currencies’ own, which can’t be followed over these
						years. This is what the money’s worth in pounds would buy in England, later the United
						Kingdom, not in either currency’s own country.
					</p>
				{:else if step.reference}
					<p class="note">
						US prices stand in for both currencies’ own, which can’t be followed over these years.
						This is what the money’s worth in dollars would buy in the United States, not in either
						currency’s own country.
					</p>
				{/if}
				{#if step.proxy}
					<p class="note">
						{economyName(step.economy)} stands in for the whole currency union here.
					</p>
				{/if}
				{#if step.standIn}
					<p class="note">
						<CurrencyText text={dc(step.standIn)} near={[step.standIn]} /> has no price index of its own.
						The years before the currency it defined took over are priced with {economyName(
							step.economy
						)}’s prices.
					</p>
				{/if}
			{:else if step.operation === 'redenominate'}
				<p>
					{#if step.link.from === step.from}<GlossaryLink
							id="redenomination"
							text="Redenominate"
						/>{:else}Express in{/if}
					<span class="ccy"><CurrencyLink id={step.from} text={dc(step.from)} /></span> →
					<span class="ccy"><CurrencyLink id={step.to} text={dc(step.to)} /></span>
					at the fixed ratio
					<code>
						<CurrencyText text={ratio(step.from, step.to, step.rate)} near={[step.from, step.to]} />
					</code>
					<span class="muted">
						(<time datetime={step.link.date} title={step.link.date}>
							{formatDate(step.link.date, locale)}
						</time>)
					</span>
				</p>
				<p class="meta">
					{#if linkRef(step.link)}
						<span class="cites">
							(<a class="cite" href="#{anchor(linkRef(step.link)!)}">
								{inText(linkRef(step.link)!)}
							</a>{#each step.link.seeAlso ?? [] as extra (extra.url ?? extra.title)};&nbsp;<a
									class="cite"
									href="#{anchor(extra)}"
								>
									{inText(extra)}
								</a>{/each})
						</span>
					{:else}
						{step.link.citation}
					{/if}
					{@render stepBadge(step, i)}
				</p>
				{#if step.link.note}<p class="note">
						<CurrencyText text={step.link.note} near={[step.from, step.to]} glossary />
					</p>{/if}
			{:else if step.operation === 'hold' && step.held}
				<p>
					Keep the <span class="ccy">
						<CurrencyLink id={step.good} text={dc(step.good)} />
					</span>
					from {step.held.from ? formatPeriod(step.held.from) : 'today'} to {step.held.to
						? formatPeriod(step.held.to)
						: 'today'}: the same amount of it
					{@render stepBadge(step, i)}
				</p>
				<p class="note">
					No fees, interest or staking rewards are counted. A change in its price is not inflation
					or deflation: no economy’s prices are set in it.
				</p>
			{:else if step.operation === 'hold'}
				{@const good = GOODS[step.good] ?? step.good}
				<p>
					{#if step.good === 'X-XWG'}
						The same number of days of unskilled work, from {formatYear(step.fromYear)} to
						{formatYear(step.toYear)}, paid at the later wage
					{:else}
						Keep the {good} from {formatYear(step.fromYear)} to {formatYear(step.toYear)}: the same
						{step.good === 'X-XWT' || step.good === 'X-XBL'
							? 'amount'
							: LIVESTOCK.has(step.good)
								? 'number'
								: 'weight'}, {step.handover ? 'at England’s price' : 'sold at the later price'}
					{/if}
					{@render stepBadge(step, i)}
				</p>
				<p class="note">
					{#if step.good === 'X-XWG'}
						One wage stands in for all incomes: what the money was worth to the people who earned
						it, in days of their work. Today’s day is eight hours at the UK’s national minimum wage
						for adults.
					{:else if step.handover}
						No price index is older than England’s, so {good} stands in for all prices over these years{step.good ===
						'X-XBL'
							? ' (there is no price of wheat for the older one)'
							: ''}. It isn’t kept until today, because {good} is now very cheap beside other goods. England’s
						{good} also stands in for other countries’, so this is a rough guide only.
					{:else if step.good === 'X-XWT'}
						Wheat stands in for all prices: what the money would buy in bread, then and now. For
						most of history bread was most of what most people spent; today wheat is a small part,
						and cheap, so this makes old money look smaller than it was.
					{:else if step.good === 'X-XBL'}
						Barley stands in for all prices: in Babylon it was the staple grain, and wages and
						rations were paid in it. Today barley is mostly animal feed and malt, and cheap, so this
						makes old money look smaller still than wheat does.
					{:else if LIVESTOCK.has(step.good)}
						One animal’s price, in one place, stands in for all prices. It could be several times
						higher or lower in the next country, and by age and breed. Farm animals have also grown
						much heavier since the Middle Ages. So this gives an order of magnitude only.
					{:else}
						This follows the price of {good}, not prices in general: it says what the metal is
						worth, not what the money would buy.
					{/if}
				</p>
				{#if step.note}
					<p class="note">{step.note}</p>
				{/if}
			{:else if step.operation === 'reprice'}
				<p>
					The same quantity of {step.product},
					<strong>
						{formatYear(step.fromYear)} → {formatYear(step.toYear)}
					</strong>: a {step.unit} cost
					<code>
						{fmtPrice(step.fromPrice, step.digits)}
						<CurrencyLink id={step.currency} text={dc(step.currency)} />
					</code>, then
					<code>
						{fmtPrice(step.toPrice, step.digits)}
						<CurrencyLink id={step.currency} text={dc(step.currency)} />
					</code>
					<code>× {fmtRate(step.factor)}</code>
				</p>
				<p class="meta">
					{@render cites(step.sources)}
					{@render stepBadge(step, i)}
				</p>
				<p class="note">
					{step.place}. {step.basis} This follows the price of one product, not prices in general.
				</p>
				{#if step.latest}
					<p class="note">
						{formatYear(step.latest)} is the latest year with a full year’s price.
					</p>
				{/if}
			{:else if step.operation === 'household'}
				<p>
					What buys the same household goods and services in {inSentence(step.fromPlace)} and in {inSentence(
						step.toPlace
					)},
					<strong>{formatYear(step.year)}</strong>: spending that costs
					<code>
						{fmtRate(step.fromFactor)}
						<CurrencyLink id={step.from} text={dc(step.from)} />
					</code>
					in {inSentence(step.fromPlace)} costs
					<code>
						{fmtRate(step.toFactor)}
						<CurrencyLink id={step.to} text={dc(step.to)} />
					</code>
					in {inSentence(step.toPlace)}: <code>× {fmtRate(step.factor)}</code>
				</p>
				<p class="meta">
					{@render cites(step.sources)}
					{@render stepBadge(step, i)}
				</p>
				{#each step.basis as b (b.place)}
					<p class="note">{b.place}: {b.text}.</p>
				{/each}
				<p class="note">
					An average over all that households buy, across a whole country. It isn’t an exchange
					rate, and says nothing of one shop, town or basket.
				</p>
				{#if step.latest}
					<p class="note">
						{formatYear(step.year)} is the latest year with figures, and stands for today.
					</p>
				{/if}
				{#if step.acrossYears}
					<p class="note">
						The places are compared in the later of the two years. The other side’s own consumer
						prices carry its amount there.
					</p>
				{/if}
			{:else if step.operation === 'identity'}
				<p>
					Same currency (<span class="ccy">
						<CurrencyLink id={step.currency} text={dc(step.currency)} />
					</span>) — no conversion needed.
				</p>
			{/if}
		</li>
	{/each}
</ol>
{#if references.length}
	<div class="refs"><ReferenceList entries={references} /></div>
{/if}

<style>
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
