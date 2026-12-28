import { formatPeriod, formatYears, parsePeriod, type Period } from '#lib/domain/period.js';

/** From when to when, by the day or month where it is known: “since 2 September 1990”, “1844 – 3 October 1899”. */
export function lasting({ from, to }: { from: string | number; to?: string | number }): string {
	const read = (at: string | number): Period =>
		typeof at === 'number' ? { year: at } : parsePeriod(at)!;
	const start = read(from);
	if (to === undefined) return `since ${formatPeriod(start)}`;
	const end = read(to);
	return start.month || end.month
		? `${formatPeriod(start)} – ${formatPeriod(end)}`
		: formatYears(start.year, end.year);
}
