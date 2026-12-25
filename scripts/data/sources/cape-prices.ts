/**
 * South Africa's prices to 1911, moved a year later (R-007, 2026-12-24). Clio Infra credits 1653–1912 to De Zwart. Its
 * changes match his own Cape basket (the GPIH file, 1837–1913) one year later, not in the same year: the
 * correlation over 1840–1908 is 0.97, against 0.14 unmoved. Before 1837 there is nothing to check it against.
 */
import type { Tier } from '../../../src/lib/domain/types.js';

type Points = Map<number, { value: number; source: string; tier: Tier; note?: string }>;

/** The last year of De Zwart's run once moved; the official index stands from 1912. */
const LAST = 1911;
const CHECKED_FROM = 1837;

/** Each year's change now belongs to the year after; 1912's level stands, and 1652 falls away. */
export function moveCapePrices(base: Points): void {
	const old = new Map(base);
	const scale = old.get(LAST + 1)!.value / old.get(LAST)!.value;
	const first = Math.min(...old.keys());
	for (let y = first + 1; y <= LAST; y++) {
		const p = old.get(y - 1)!;
		base.set(y, {
			...p,
			value: p.value * scale,
			tier: y === 1903 ? 'D' : 'C',
			note: [
				p.note,
				'Moved a year later: Clio Infra’s changes match those of its source, a basket of goods at the Cape, only one year on.',
				y < CHECKED_FROM
					? 'No basket was found to check years before 1837, so the move is inferred for them.'
					: undefined
			]
				.filter(Boolean)
				.join(' ')
		});
	}
	base.delete(first);
}
