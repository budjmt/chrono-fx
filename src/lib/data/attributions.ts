/**
 * The Attributions page (docs/spec.md §6.3, src/routes/about/sources): every source in the data's
 * own lists, each once, with its licence, what it is used for and the currency changes it supports.
 * Made from the data when the site is built, so it can't fall behind it.
 */
import type { Catalog, LineageLink, RateSnapshot, Source, Tier } from '#lib/domain/types.js';
import { refFor, sortKey } from '#lib/format/citation.js';
import { CONTEXT, GROUPS, LINEAGE_SOURCE_TIER, type SourceGroup } from './source-context.js';

export interface Attribution {
	source: Source;
	/** What it is used for, where the app says so. */
	context?: string;
	tier?: Tier;
	tierNote?: string;
	/** The currency changes that cite it. */
	links: LineageLink[];
}

export interface AttributionGroup {
	id: SourceGroup;
	title: string;
	blurb: string;
	items: Attribution[];
}

export interface SourceLists {
	catalog: Pick<Catalog, 'sources'>;
	rates: Pick<RateSnapshot, 'sources'>;
	/** Rate providers asked live, whether or not the snapshot used them. */
	live: Source[];
	history: { sources: Source[]; lineage: LineageLink[] };
	monthly: { sources: Source[] };
}

/** Not a source: the dollar is 1 dollar. */
const DEFINITION = 'definition';

export function attributions(lists: SourceLists): AttributionGroup[] {
	const { catalog, rates, live, history, monthly } = lists;
	const sources = new Map<string, Source>();
	for (const s of [
		...live,
		...rates.sources,
		...catalog.sources,
		...history.sources,
		...monthly.sources
	])
		if (s.id !== DEFINITION && !sources.has(s.id)) sources.set(s.id, s);

	const links = Map.groupBy(history.lineage, (l) => l.source);
	const items = [...sources.values()].map((source): { group: SourceGroup; item: Attribution } => {
		const c = CONTEXT[source.id];
		const tier = c?.tier ?? LINEAGE_SOURCE_TIER[source.id];
		const item: Attribution = {
			source,
			links: links.get(source.id) ?? [],
			...(c && { context: c.context }),
			...(tier && { tier }),
			...(c?.tierNote && { tierNote: c.tierNote })
		};
		return { group: c?.group ?? 'lineage', item };
	});
	const key = ({ source }: Attribution) => {
		const ref = refFor(source);
		return ref ? sortKey(ref) : source.name.toLowerCase();
	};
	return GROUPS.map((g) => ({
		...g,
		items: items
			.filter((i) => i.group === g.id)
			.map((i) => i.item)
			.sort((a, b) => key(a).localeCompare(key(b), 'en'))
	})).filter((g) => g.items.length);
}

/** The licence's own page, for the licences that have one. */
export function licenceUrl(licence: string): string | undefined {
	const cc = /^CC (BY(?:-NC)?(?:-SA|-ND)?) (\d\.\d)$/.exec(licence);
	if (cc) return `https://creativecommons.org/licenses/${cc[1]!.toLowerCase()}/${cc[2]}/`;
	if (/^CC0( 1\.0|-1\.0)?$/.test(licence))
		return 'https://creativecommons.org/publicdomain/zero/1.0/';
	return undefined;
}

/** How many pictures are under each licence, the commonest first. */
export function pictureLicences(credits: NonNullable<Catalog['imageCredits']>) {
	return [...Map.groupBy(credits, (c) => c.license ?? 'Not recorded')]
		.map(([licence, of]) => ({ licence, count: of.length }))
		.sort((a, b) => b.count - a.count || a.licence.localeCompare(b.licence, 'en'));
}
