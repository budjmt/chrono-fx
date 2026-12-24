/** The sources one result rests on, in brief, for the line under it. */
import { formatPeriod } from '#lib/domain/period.js';
import type { Source, Step } from '#lib/domain/types.js';

export interface UsedPart {
	/** Publishers, each once, with the source to show for it. */
	names: { name: string; id: string }[];
	/** The year, month or day a past rate is for. */
	when?: string;
	/** The day a current rate was observed (ISO). */
	date?: string;
}

export interface UsedSources {
	label: 'Rates' | 'Prices' | 'Currency changes';
	parts: UsedPart[];
}

/** "World Bank, Official exchange rate (PA.NUS.FCRF)" → "World Bank". */
const publisher = (name: string) => name.replace(/ \([^()]*\)$/, '').split(', ')[0]!;

export function usedSources(steps: readonly Step[], sources: readonly Source[]): UsedSources[] {
	const named = (ids: readonly string[]) => {
		const out = new Map<string, string>();
		for (const id of ids) {
			// The US dollar's own rate is 1 by definition.
			if (id === 'definition') continue;
			const name = publisher(sources.find((s) => s.id === id)?.name ?? id);
			if (!out.has(name)) out.set(name, id);
		}
		return [...out].map(([name, id]) => ({ name, id }));
	};
	const rates = steps.flatMap((s): UsedPart[] =>
		s.operation !== 'fx'
			? []
			: [
					{
						names: named(s.sources),
						...(s.period === 'current' ? { date: s.date } : { when: formatPeriod(s.period) })
					}
				]
	);
	const prices = named(
		steps.flatMap((s) =>
			s.operation === 'inflate' || s.operation === 'reprice' || s.operation === 'household'
				? s.sources
				: []
		)
	);
	const changes = named(
		steps.flatMap((s) => (s.operation === 'redenominate' ? [s.link.source] : []))
	);
	const all: UsedSources[] = [
		{ label: 'Rates', parts: rates },
		{ label: 'Prices', parts: [{ names: prices }] },
		{ label: 'Currency changes', parts: [{ names: changes }] }
	];
	return all
		.map((u) => ({ ...u, parts: u.parts.filter((p) => p.names.length) }))
		.filter((u) => u.parts.length);
}
