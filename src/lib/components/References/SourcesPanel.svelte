<script lang="ts">
	import { displayCode, normalize } from '#lib/data/catalog.js';
	import {
		CONTEXT,
		GROUPS,
		LINEAGE_SOURCE_TIER,
		type SourceGroup
	} from '#lib/data/source-context.js';
	import { onMount, untrack } from 'svelte';
	import { SvelteSet } from 'svelte/reactivity';
	import type { History, LineageLink, Reference, Source, Tier } from '#lib/domain/types.js';
	import {
		inText,
		reference,
		refFor,
		sortKey,
		uniqueWorks,
		workKey,
		type Run
	} from '#lib/format/citation.js';
	import TierBadge from '#lib/components/primitives/TierBadge.svelte';
	import CurrencyLink from '#lib/components/primitives/CurrencyLink.svelte';
	import CurrencyText from '#lib/components/primitives/CurrencyText.svelte';
	import { readableDate } from '#lib/domain/period.js';
	import { worstTier } from '#lib/domain/reliability.js';
	import { ratioText } from '#lib/format/ratio.js';

	interface Props {
		/** For numbers in ratios: the reader's locale. */
		locale?: string;
		/** Catalog and current-rate sources (always available). */
		sources: Source[];
		/** Historical data; loaded on demand when the panel opens. */
		history?: History;
		/** Called when the panel opens, so the page can load the history data. */
		onopen?: () => void;
		/** Open from the start. */
		start?: boolean;
	}

	let { sources, history, locale, onopen, start = false }: Props = $props();

	let open = $state(false);
	let query = $state('');

	interface Entry {
		key: string;
		group: SourceGroup;
		ref?: Reference;
		name: string;
		context: string;
		/** Lineage links citing this source, shown under it. */
		links?: LineageLink[];
		/**
		 * Several citations of one source (e.g. Wikipedia articles, ISO 4217 amendments), listed
		 * under the source's heading, each with its own link and the changes it supports.
		 */
		usages?: Usage[];
		/**
		 * Several data sets or reports from one publisher in the same subsection (e.g. the World
		 * Bank's CPI and GDP series), listed under the publisher's name.
		 */
		parts?: Entry[];
		/** Confidence values from this source get, and where it differs (none for imagery). */
		tier?: Tier;
		tierNote?: string;
		/** Extra references the entry's links rest on. */
		also?: Reference[];
		/** Link for an entry shown by name rather than by a reference. */
		url?: string;
		/** Normalised text the search runs over: citation plus context. */
		haystack: string;
	}

	interface Usage {
		key: string;
		ref?: Reference;
		name: string;
		links: LineageLink[];
		also: Reference[];
		haystack: string;
	}

	/** A reference without its leading author, for an entry listed under that author. */
	const withoutAuthor = (r: Reference): Run[] => {
		const runs = reference(r);
		const head = r.author?.replace(/\.?$/, '.');
		const first = runs[0];
		if (!head || !first || first.url || !first.text.startsWith(head)) return runs;
		return [{ text: first.text.slice(head.length).trimStart() }, ...runs.slice(1)];
	};

	/** Why a changeover ratio has its level (scripts/data/lineage.ts rates each link). */
	const LINK_WHY: Record<Tier, string> = {
		A: 'The ratio is fixed by a legal instrument or an official notice, cited here.',
		B: 'The ratio is from a reference work, checked against other sources where possible.',
		C: 'Several ratios applied at once, or the source is ambiguous; this is the one used.',
		D: 'No source checked gives this ratio.',
		E: 'No law or quotation links the two; the ratio is only what each was worth in silver or gold.'
	};

	const runsText = (runs: Run[]) => runs.map((r) => r.text).join('');
	const ratio = (l: LineageLink) =>
		ratioText(
			l.ratio,
			displayCode(l.from),
			displayCode(l.to),
			(n) => n.toLocaleString(locale, { maximumSignificantDigits: 12 }),
			l.tier
		);
	const linkLine = (l: LineageLink) =>
		`${displayCode(l.from)} → ${displayCode(l.to)} (${readableDate(l.date)}): ${ratio(l)}`;

	const sameRefs = (a: Reference[], b: Reference[]) =>
		a.length === b.length && a.every((r, i) => (r.url ?? r.title) === (b[i]!.url ?? b[i]!.title));

	const entries: Entry[] = $derived.by(() => {
		const out: Entry[] = [];
		const seen = new Set<string>(); // eslint-disable-line svelte/prefer-svelte-reactivity
		const add = (s: Source) => {
			if (seen.has(s.id) || s.id === 'definition') return;
			const c = CONTEXT[s.id];
			if (!c) return; // lineage sources are listed per citation below
			seen.add(s.id);
			const ref = refFor(s);
			out.push({
				key: s.id,
				group: c.group,
				ref,
				name: s.name,
				context: c.context,
				...(c.tier ? { tier: c.tier } : {}),
				...(c.tierNote ? { tierNote: c.tierNote } : {}),
				haystack: normalize(
					`${ref ? runsText(reference(ref)) + ' ' + inText(ref) : s.name} ${c.context}`
				)
			});
		};
		for (const s of sources) add(s);
		for (const s of history?.sources ?? []) add(s);

		// Merge data sources that share a publisher within a subsection under that publisher.
		const byPublisher = new Map<string, Entry[]>(); // eslint-disable-line svelte/prefer-svelte-reactivity
		for (const e of out) {
			if (!e.ref?.author) continue;
			const k = `${e.group}:${e.ref.author}`;
			byPublisher.set(k, [...(byPublisher.get(k) ?? []), e]);
		}
		for (const [k, parts] of byPublisher) {
			if (parts.length < 2) continue;
			const author = parts[0]!.ref!.author!;
			for (const p of parts) out.splice(out.indexOf(p), 1);
			parts.sort((a, b) => a.ref!.title.localeCompare(b.ref!.title, 'en'));
			out.push({
				key: `publisher:${k}`,
				group: parts[0]!.group,
				name: author,
				context: '',
				parts,
				tier: worstTier(parts.flatMap((p) => (p.tier ? [p.tier] : []))),
				haystack: normalize(author)
			});
		}

		// Lineage citations, grouped by source: a source cited once is one entry; a source cited
		// several times (one Wikipedia article per currency) is one entry listing each citation.
		const bySource = new Map<string, Map<string, LineageLink[]>>(); // eslint-disable-line svelte/prefer-svelte-reactivity
		for (const l of history?.lineage ?? []) {
			const cites = bySource.get(l.source) ?? new Map<string, LineageLink[]>(); // eslint-disable-line svelte/prefer-svelte-reactivity
			const ref = refFor({ name: l.citation, url: l.url ?? '', ref: l.ref });
			const k = ref ? workKey(ref) : l.citation;
			cites.set(k, [...(cites.get(k) ?? []), l]);
			bySource.set(l.source, cites);
		}
		const usageOf = (k: string, links: LineageLink[]): Usage => {
			const first = links[0]!;
			const ref = refFor({ name: first.citation, url: first.url ?? '', ref: first.ref });
			const notes = links.map((l) => l.note ?? '').join(' ');
			return {
				key: k,
				ref,
				name: first.citation,
				links,
				also: uniqueWorks(links.flatMap((l) => l.seeAlso ?? [])),
				haystack: normalize(
					`${ref ? runsText(reference(ref)) + ' ' + inText(ref) : first.citation} ${links.map(linkLine).join(' ')} ${notes} ${links.map((l) => `${l.from} ${l.to}`).join(' ')}`
				)
			};
		};
		for (const [source, cites] of bySource) {
			const usages = [...cites].map(([k, links]) => usageOf(k, links));
			const tier: Tier = LINEAGE_SOURCE_TIER[source] ?? 'A';
			if (usages.length === 1) {
				const u = usages[0]!;
				const context = `Ratio and date for ${u.links.map(linkLine).join('; ')}.`;
				out.push({
					// By source too: two sources may each rest on the same book.
					key: `lineage:${source}:${u.key}`,
					group: 'lineage',
					...(u.ref ? { ref: u.ref } : {}),
					name: u.name,
					context,
					links: u.links,
					tier,
					also: u.also,
					haystack: u.haystack
				});
				continue;
			}
			const src = history?.sources.find((s) => s.id === source);
			// The source is named, not cited in full: its own citations follow, one per usage, and
			// the full reference of one of them would only repeat it.
			const ref = src ? refFor(src) : undefined;
			// A reference every citation shares is listed once, under the source.
			const shared = usages.every((u) => sameRefs(u.also, usages[0]!.also)) ? usages[0]!.also : [];
			if (shared.length) for (const u of usages) u.also = [];
			const changes = usages.reduce((n, u) => n + u.links.length, 0);
			const context = `${usages.length} works supporting ${changes} currency changes.`;
			usages.sort((a, b) =>
				(a.ref?.title ?? a.name).localeCompare(b.ref?.title ?? b.name, 'en', { numeric: true })
			);
			out.push({
				key: `lineage-source:${source}`,
				group: 'lineage',
				name: src?.name ?? source,
				...(src?.url ? { url: src.url } : {}),
				also: shared,
				context,
				usages,
				tier,
				haystack: normalize(
					`${ref ? runsText(reference(ref)) + ' ' + inText(ref) : (src?.name ?? source)}`
				)
			});
		}
		return out;
	});

	const filtered = $derived.by(() => {
		const words = normalize(query).split(/\s+/).filter(Boolean);
		const match = (text: string) => words.every((w) => text.includes(w));
		const hits = !words.length
			? entries
			: entries.flatMap((e) => {
					if (e.parts) {
						const parts = e.parts.filter((p) => match(`${e.haystack} ${p.haystack}`));
						return parts.length ? [{ ...e, parts }] : [];
					}
					if (!e.usages) return match(e.haystack) ? [e] : [];
					// Keep the citations that match, with the source heading counting for all of them.
					const usages = e.usages.filter((u) => match(`${e.haystack} ${u.haystack}`));
					return usages.length ? [{ ...e, usages }] : [];
				});
		return GROUPS.map((g) => ({
			...g,
			items: hits
				.filter((e) => e.group === g.id)
				.sort((a, b) =>
					(a.ref ? sortKey(a.ref) : a.name.toLowerCase()).localeCompare(
						b.ref ? sortKey(b.ref) : b.name.toLowerCase()
					)
				)
		})).filter((g) => g.items.length);
	});

	/**
	 * The works listed, each once: a Wikipedia article or report cited for several currencies, or
	 * in several sections, is one. A heading over its own works (Wikipedia, a publisher) is none.
	 */
	function worksOf(e: Entry): string[] {
		if (e.parts) return e.parts.flatMap(worksOf);
		const key = (x: { ref?: Reference; name: string }) => (x.ref ? workKey(x.ref) : x.name);
		const also = (e.also ?? []).map(workKey);
		if (!e.usages) return [key(e), ...also];
		return [...also, ...e.usages.flatMap((u) => [key(u), ...u.also.map(workKey)])];
	}
	/**
	 * Every time a source is relied on: once for each data set listed, once for each currency change
	 * a work supports, and once for each further reference beside it.
	 */
	function citationsOf(e: Entry): number {
		if (e.parts) return e.parts.reduce((n, p) => n + citationsOf(p), 0);
		const also = e.also?.length ?? 0;
		if (!e.usages) return also + (e.links?.length ?? 1);
		return also + e.usages.reduce((n, u) => n + u.links.length + u.also.length, 0);
	}
	const citations = $derived(
		filtered.reduce((n, g) => n + g.items.reduce((k, e) => k + citationsOf(e), 0), 0)
	);
	const total = $derived.by(() => {
		// Built and discarded here.
		// eslint-disable-next-line svelte/prefer-svelte-reactivity
		const works = new Set(filtered.flatMap((g) => g.items.flatMap(worksOf)));
		// The encyclopedia as a whole, beside its articles.
		if ([...works].some((w) => w.startsWith('en.wikipedia.org/')))
			for (const g of filtered)
				for (const e of g.items)
					if (e.key === 'wikipedia-infobox') worksOf(e).forEach((w) => works.delete(w));
		return works.size;
	});

	/**
	 * Only what is near the view is drawn: some 1,200 entries and citations, 10,000 elements in all,
	 * took about a second to draw at once. The rest are empty items of about their height, which
	 * keep their ids, so a link to `#source-…` still finds its place and draws it there. (The
	 * browser's own find sees only what is drawn; the search box above the list sees all.)
	 */
	const made = new SvelteSet<string>();
	let observer: IntersectionObserver | undefined;
	function near(key: string) {
		return (node: HTMLElement) => {
			if (untrack(() => made.has(key))) return;
			observer ??= new IntersectionObserver(
				(seen) => {
					for (const e of seen) {
						if (!e.isIntersecting) continue;
						made.add((e.target as HTMLElement).dataset.lazy!);
						observer?.unobserve(e.target);
					}
				},
				// Two screens ahead, either way, so a scroll seldom meets an empty one.
				{ rootMargin: '200% 0px' }
			);
			node.dataset.lazy = key;
			observer.observe(node);
			return () => observer?.unobserve(node);
		};
	}
	/** About the height of what isn't drawn yet, so the list is about its full length. */
	const lines = (links: number) => `${3.2 + 1.35 * links}rem`;
	const estimate = (e: Entry) => (e.links ? lines(e.links.length) : '7rem');

	let details: HTMLDetailsElement | undefined = $state();

	/** In-app citations link to `#source-…`: open the panel (and its data) to show the entry. */
	function followHash() {
		if (!location.hash.startsWith('#source-') || !details) return;
		query = '';
		details.open = true;
		// Drawn now, not at the toggle event, so the entry is there to scroll to.
		open = true;
		onopen?.();
		keepInView(location.hash.slice(1));
	}

	let stopKeeping: (() => void) | undefined;
	/**
	 * Scroll to an entry and keep it there while the list changes height: the historical data
	 * arriving, and the entries around it drawn in place of their estimates. Until the reader
	 * scrolls, or two seconds have passed.
	 */
	function keepInView(id: string) {
		stopKeeping?.();
		if (!details) return;
		const show = () => document.getElementById(id)?.scrollIntoView({ block: 'center' });
		const resized = new ResizeObserver(show);
		resized.observe(details);
		const inputs = ['wheel', 'touchstart', 'keydown', 'pointerdown'] as const;
		const stop = () => {
			resized.disconnect();
			clearTimeout(timer);
			for (const type of inputs) removeEventListener(type, stop, true);
			stopKeeping = undefined;
		};
		const timer = setTimeout(stop, 2000);
		for (const type of inputs) addEventListener(type, stop, { capture: true, passive: true });
		stopKeeping = stop;
	}
	onMount(() => {
		followHash();
		window.addEventListener('hashchange', followHash);
		return () => {
			window.removeEventListener('hashchange', followHash);
			stopKeeping?.();
		};
	});

	function toggle(e: Event) {
		open = (e.currentTarget as HTMLDetailsElement).open;
		if (open) onopen?.();
		else made.clear();
	}
</script>

{#snippet runLink(run: Run)}
	{#if run.url}
		<!-- External reference, not an app route. -->
		<!-- eslint-disable svelte/no-navigation-without-resolve -->
		<a
			href={run.url}
			target={run.url.startsWith('#') ? undefined : '_blank'}
			rel="noopener noreferrer"
		>
			{#if run.italic}<i>{run.text}</i>{:else}{run.text}{/if}
		</a>
		<!-- eslint-enable svelte/no-navigation-without-resolve -->
	{:else if run.italic}<i>{run.text}</i>{:else}{run.text}{/if}
{/snippet}

<!-- A citation under its source's heading: just its own linked title (and date, if any). -->
{#snippet title(u: Usage)}
	{@const runs = u.ref ? reference(u.ref) : []}
	{@const linked = runs.find((r) => r.url && !r.url.startsWith('#') && r.text !== r.url)}
	{#if linked}
		{@render runLink({ ...linked, text: linked.text.replace(/[.\s]+$/, '') })}{u.ref?.date &&
		u.ref.type !== 'encyclopedia' &&
		u.ref.type !== 'legislation'
			? ` (${readableDate(u.ref.date)})`
			: ''}
	{:else if u.ref}
		{#each runs as run, i (i)}{@render runLink(run)}{/each}
	{:else}
		{u.name}
	{/if}
{/snippet}

{#snippet sourceWhy(e: Entry)}
	<p>The level values from this source usually get.</p>
	{#if e.tierNote}<p>Except: <CurrencyText text={e.tierNote} /></p>{/if}
{/snippet}

{#snippet linkWhy(l: LineageLink)}
	<p>{LINK_WHY[l.tier]}</p>
	{#if l.note}<p><CurrencyText text={l.note} near={[l.from, l.to]} /></p>{/if}
{/snippet}

{#snippet changes(links: LineageLink[])}
	<ul class="links">
		{#each links as l (l.from + l.to)}
			<li>
				<span class="ccy">
					<CurrencyLink id={l.from} text={displayCode(l.from)} /> →
					<CurrencyLink id={l.to} text={displayCode(l.to)} />
				</span>
				({readableDate(l.date)}): {ratio(l)}
				<TierBadge tier={l.tier} compact subject="{displayCode(l.from)} → {displayCode(l.to)}">
					{@render linkWhy(l)}
				</TierBadge>
				{#if l.note}<span class="note">
						<CurrencyText text={l.note} near={[l.from, l.to]} />
					</span>{/if}
			</li>
		{/each}
	</ul>
{/snippet}

<details class="sources disclosure" open={start} bind:this={details} ontoggle={toggle}>
	<summary>
		<svg class="disclosure-chevron" viewBox="0 0 16 16" aria-hidden="true">
			<path d="M5 2.5 11 8l-6 5.5z" />
		</svg><span class="title">All sources</span>
	</summary>
	<!-- Drawn only while open: hundreds of entries, drawn again whenever the historical data
	     arrives, which held up the page when the details of a currency asked for it. -->
	{#if open}<div class="body">
			<label class="search">
				<span class="visually-hidden">Search sources</span>
				<input
					type="search"
					bind:value={query}
					placeholder="Search sources, e.g. “Ghana”, “ISO 4217”, “1958”, “price index”"
					autocomplete="off"
					spellcheck="false"
				/>
			</label>
			<p class="count" aria-live="polite">
				{total} unique source{total === 1 ? '' : 's'}, {citations} citation{citations === 1
					? ''
					: 's'}{query.trim() ? ` matching “${query.trim()}”` : ''}{#if !history}
					· loading historical sources…{/if}
			</p>
			{#each filtered as group (group.id)}
				<section>
					<h3>{group.title}</h3>
					<p class="blurb">{group.blurb}</p>
					<ul>
						{#each group.items as e (e.key)}
							{@const lazy = !e.parts && !e.usages}
							<li
								id="source-{e.key.replace(/[^a-z0-9]+/gi, '-')}"
								{@attach lazy && near(e.key)}
								style:height={lazy && !made.has(e.key) ? estimate(e) : undefined}
							>
								{#if lazy && !made.has(e.key)}<!-- Drawn when near the view. -->
								{:else if e.parts}
									<p class="cite publisher">{e.name}</p>
									<ul class="usages">
										{#each e.parts as part (part.key)}
											{@const key = `${e.key} ${part.key}`}
											<li
												id="source-{part.key.replace(/[^a-z0-9]+/gi, '-')}"
												{@attach near(key)}
												style:height={made.has(key) ? undefined : '4.5rem'}
											>
												{#if made.has(key)}<p class="usage">
														{#each part.ref ? withoutAuthor(part.ref) : [] as run, i (i)}{@render runLink(
																run
															)}{/each}
														{#if part.tier}<TierBadge tier={part.tier} subject={part.name}>
																{@render sourceWhy(part)}
															</TierBadge>{/if}
													</p>
													{#if part.tierNote}<p class="context part">
															<CurrencyText text={part.tierNote} />
														</p>{/if}
													<p class="context part"><CurrencyText text={part.context} /></p>{/if}
											</li>
										{/each}
									</ul>
								{:else}
									<p class="cite">
										{#if e.ref}
											{#each reference(e.ref) as run, i (i)}
												{#if run.url}
													<!-- External reference, not an app route. -->
													<!-- eslint-disable svelte/no-navigation-without-resolve -->
													<a href={run.url} target="_blank" rel="noopener noreferrer">
														{#if run.italic}<i>{run.text}</i>{:else}{run.text}{/if}
													</a>
													<!-- eslint-enable svelte/no-navigation-without-resolve -->
												{:else if run.italic}<i>{run.text}</i>{:else}{run.text}{/if}
											{/each}
										{:else if e.url}
											<!-- eslint-disable-next-line svelte/no-navigation-without-resolve -->
											<a href={e.url} target="_blank" rel="noopener noreferrer">{e.name}</a>
										{:else}
											{e.name}
										{/if}
										{#if e.tier}<TierBadge tier={e.tier} subject={e.name}>
												{@render sourceWhy(e)}
											</TierBadge>{/if}
									</p>
									{#each e.also ?? [] as extra, k (k)}
										<p class="cite also">
											See also {#each reference(extra) as run, i (i)}
												{#if run.url}
													<!-- External reference, not an app route. -->
													<!-- eslint-disable svelte/no-navigation-without-resolve -->
													<a
														href={run.url}
														target={run.url.startsWith('#') ? undefined : '_blank'}
														rel="noopener noreferrer"
													>
														{#if run.italic}<i>{run.text}</i>{:else}{run.text}{/if}
													</a>
													<!-- eslint-enable svelte/no-navigation-without-resolve -->
												{:else if run.italic}<i>{run.text}</i>{:else}{run.text}{/if}
											{/each}
										</p>
									{/each}
									{#if e.tierNote}<p class="context"><CurrencyText text={e.tierNote} /></p>{/if}
									{#if e.usages}
										{@const n = e.usages.reduce((k, u) => k + u.links.length, 0)}
										<p class="context">
											{e.usages.length} work{e.usages.length === 1 ? '' : 's'}, supporting {n} currency
											change{n === 1 ? '' : 's'}{query.trim() ? ' (matching the search)' : ''}.
										</p>
										<ul class="usages">
											{#each e.usages as u (u.key)}
												{@const key = `${e.key} ${u.key}`}
												<li
													id="source-lineage-{u.key.replace(/[^a-z0-9]+/gi, '-')}"
													{@attach near(key)}
													style:height={made.has(key) ? undefined : lines(u.links.length)}
												>
													{#if made.has(key)}<p class="usage">
															{@render title(u)}
															{#each u.also as extra, k (k)}
																<span class="see-also">
																	see also {#each reference(extra) as run, i (i)}{@render runLink(
																			run
																		)}{/each}
																</span>
															{/each}
														</p>
														{@render changes(u.links)}{/if}
												</li>
											{/each}
										</ul>
									{:else if e.links}
										{@render changes(e.links)}
									{:else}
										<p class="context"><CurrencyText text={e.context} /></p>
									{/if}
								{/if}
							</li>
						{/each}
					</ul>
				</section>
			{:else}
				<p class="empty">No sources match “{query}”.</p>
			{/each}
		</div>{/if}
</details>

<style>
	.sources {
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
	.body {
		padding: 0 0.9rem 0.9rem;
		border-top: 1px solid var(--border);
	}
	.search input {
		width: 100%;
		margin-top: 0.75rem;
		padding: 0.5rem 0.7rem;
		border: 1.5px solid var(--border);
		border-radius: var(--radius-sm);
		background: var(--surface-2);
		color: inherit;
		font: inherit;
	}
	.search input:focus-visible {
		outline: none;
		border-color: var(--accent);
	}
	.count {
		margin: 0.35rem 0 0;
		font-size: 0.8rem;
		color: var(--text-muted);
	}
	h3 {
		margin: 1.6rem 0 0;
		padding-bottom: 0.2rem;
		border-bottom: 2px solid var(--accent);
		font-family: var(--serif);
		font-size: 1.2rem;
		font-weight: 700;
		line-height: 1.25;
		color: var(--text);
	}
	section:first-of-type h3 {
		margin-top: 1.1rem;
	}
	.blurb {
		margin: 0.3rem 0 0.5rem;
		font-size: 0.82rem;
		color: var(--text-muted);
	}
	ul {
		list-style: none;
		margin: 0;
		padding: 0;
	}
	section > ul > li {
		padding: 0.45rem 0;
		border-top: 1px solid var(--border);
	}
	.cite {
		margin: 0;
		padding-left: 1.6em;
		text-indent: -1.6em;
		font-family: var(--serif);
		font-size: 0.92rem;
		line-height: 1.45;
		overflow-wrap: anywhere;
	}
	/* The badge in the line, not the one in its flyout. */
	.cite :global(.trigger .tier) {
		margin-left: 0.4rem;
		text-indent: 0;
		vertical-align: 0.1em;
	}
	.also {
		margin-top: 0.15rem;
	}
	li:target {
		background: color-mix(in srgb, var(--accent) 12%, transparent);
	}
	.cite a {
		color: inherit;
		text-decoration-color: var(--accent-2);
	}
	.context,
	.links {
		margin: 0.2rem 0 0 1.6em;
		font-size: 0.82rem;
		color: var(--text-muted);
	}
	.publisher {
		font-weight: 600;
	}
	.usages .context.part {
		margin-left: 0;
	}
	.usages {
		margin: 0.3rem 0 0 1.6em;
	}
	.usages > li {
		padding: 0.3rem 0;
		border-top: 1px dashed var(--border);
	}
	.usage {
		margin: 0;
		font-family: var(--serif);
		font-size: 0.88rem;
		overflow-wrap: anywhere;
	}
	.usage a {
		color: inherit;
		text-decoration-color: var(--accent-2);
	}
	.usages .links {
		margin-left: 0;
	}
	.see-also {
		font-size: 0.92em;
		color: var(--text-muted);
	}
	.links li {
		padding: 0.1rem 0;
	}
	.ccy {
		font-family: var(--mono);
		font-size: 0.85em;
		font-weight: 600;
	}
	.note {
		display: block;
		font-style: italic;
	}
	.empty {
		margin: 0.75rem 0 0;
		color: var(--text-muted);
	}
</style>
