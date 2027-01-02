import { displayCode, type CurrencyIndex } from '#lib/data/catalog.js';
import { formatPeriod, formatYear, yearOf } from '#lib/domain/period.js';
import type { CurrencyId } from '#lib/domain/types.js';
import { isIsoCode } from '#lib/format/currency.js';
import type { ConverterState } from '#lib/stores/converter.svelte.js';

/**
 * Money that people were forced to use, whose figure says little of what it could buy: said beside every
 * result, as a reader may not open its page (R-191, the sensitivity review of 2027-01-01).
 */
const FORCED: Record<CurrencyId, { text: string; citation: string; url: string }> = {
	'X-PLE': {
		// 100 marks at 600 a kilogram: 167 g (derived).
		text: 'People imprisoned in the Łódź ghetto were forced to use this money. The figure comes from what German marks cost there, not from what ghetto marks could buy. In May 1942, 100 ghetto marks bought about 170 grams of bread.',
		citation: 'derived from Trunk, Łódź Ghetto, p. 123',
		url: 'https://archive.org/details/odzghettohistory00trun/page/123'
	}
};

export const forcedNotes = (conv: ConverterState) =>
	[...new Set((['from', 'to'] as const).map((side) => conv.era(side)))].flatMap((id) =>
		id && FORCED[id] ? [FORCED[id]] : []
	);

/**
 * A side whose year falls under an earlier code of its currency: say which, and when it gave
 * way ("In 1990 the Afghan Afghani was AFA; in 2002, 1,000 AFA became 1 AFN"), cited.
 */
export function eraNotes(conv: ConverterState, index: CurrencyIndex) {
	return (['from', 'to'] as const).flatMap((side) => {
		const entry = index.get(conv[side]);
		const era = conv.era(side);
		const pin = conv.pin(side);
		if (!entry?.eras || era === entry.id || !pin) return [];
		const next = entry.eras[entry.eras.findIndex((e) => e.id === era) + 1];
		const link = conv.history?.lineage.find((l) => l.from === era && l.to === next?.id);
		if (!next || !link) return [];
		const ratio = link.ratio.toLocaleString(conv.locale);
		// A code of this app's own ("FRF-1795") is named instead; ISO codes are shown.
		const label = (id: CurrencyId) => {
			const c = index.get(id);
			return c && isIsoCode(c) ? displayCode(id) : (c?.name ?? id);
		};
		const on = /^\d{4}-\d{2}-\d{2}$/.test(link.date)
			? `on ${new Intl.DateTimeFormat(conv.locale, { dateStyle: 'long', timeZone: 'UTC' }).format(new Date(link.date))}`
			: `in ${formatYear(yearOf(link.date))}`;
		return [
			{
				text: `In ${formatPeriod(pin)} the ${entry.name} was ${label(era)}: ${on}, ${ratio} ${label(era)} became 1 ${label(next.id)}.`,
				citation: link.citation,
				url: link.url
			}
		];
	});
}
