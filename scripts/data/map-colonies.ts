/**
 * The British colonies of North America that became the United States, each with money of its own, and
 * the states they became, to the dollar: by their counties of each year (Newberry Library, Atlas of
 * Historical County Boundaries). Not the land that a charter gave them beyond the counties, which the
 * atlas has as “non-county areas”: Georgia's reached the Mississippi.
 */
import type { MultiPolygon } from 'geojson';
import type { Year } from '../../src/lib/domain/types.js';
import { near, united, without, type Dated } from './map-coast.js';
import type { ShapeRecord } from './shapefile.js';

export const COLONIES = [
	'Connecticut',
	'Delaware',
	'Georgia',
	'Maryland',
	'Massachusetts',
	'New Hampshire',
	'New Jersey',
	'New York',
	'North Carolina',
	'Pennsylvania',
	'Rhode Island',
	'South Carolina',
	'Virginia'
];
/** Land in no county; and Georgia's county on the Mississippi (1785–88), in land that Spain held. */
const NOT_SETTLED = /\bNCA\b|^BOURBON \(Ga/;
/** Named apart from a state of the Old World. */
const NAMES: Record<string, string> = { Georgia: 'Georgia (America)' };
/** The last year of the last colony's money. */
const TO: Year = 1793;
/** A change of less than this part of a colony isn't drawn: the borders moved every few years. */
const LEAST = 0.1;

export interface Colony {
	name: string;
	from: Year;
	to: Year;
	shape: MultiPolygon;
}

export function colonies(counties: ShapeRecord[]): Colony[] {
	return COLONIES.flatMap((name) => {
		const mine = counties.filter(
			({ props: p }) =>
				(p.STATE_TERR === name || p.STATE_TERR === `${name} Colony`) && !NOT_SETTLED.test(p.NAME!)
		);
		const runs: { from: Year; to: Year; size: number; of: ShapeRecord[] }[] = [];
		const first = Math.min(...mine.map(({ props }) => +props.START_N!.slice(0, 4)));
		for (let year = first; year <= TO; year++) {
			const day = `${year}0701`;
			const of = mine.filter(({ props: p }) => p.START_N! <= day && day <= p.END_N!);
			if (!of.length) {
				// New York had none for some years before 1684: as it was, until it has some again.
				if (runs.length) runs.at(-1)!.to = year;
				continue;
			}
			const size = of.reduce((sum, { props }) => sum + +props.AREA_SQMI!, 0);
			const last = runs.at(-1);
			if (last?.to === year - 1 && Math.abs(size - last.size) < LEAST * last.size) last.to = year;
			else runs.push({ from: year, to: year, size, of });
		}
		return runs.map(({ from, to, of }) => ({
			name: NAMES[name] ?? name,
			from,
			to,
			shape: united(of.flatMap((c) => c.parts))
		}));
	});
}

/** Whose borders are cut to the colonies', as the colonies stand for them there. */
const RULERS = new Set([
	'English Colonial Empire',
	'British Colonial Empire',
	'United States of America',
	'New Netherland'
]);
/** A strip of an empire beside its colonies, by the source's rougher borders, in square degrees. */
const STRIP = 2;

/** Shapes without what others of the same years cover, in runs of years with the same others. */
function cut<T extends Dated>(shapes: T[], others: Dated[], least: number): T[] {
	return shapes.flatMap((s) => {
		const by = others.filter((o) => o.from <= s.to && s.from <= o.to && near(o.shape, s.shape));
		if (!by.length) return [s];
		const starts = [s.from, ...by.flatMap((o) => [o.from, o.to + 1])]
			.filter((y, i, all) => s.from <= y && y <= s.to && all.indexOf(y) === i)
			.toSorted((a, b) => a - b);
		return starts.flatMap((from, i) => {
			const now = by.filter((o) => o.from <= from && from <= o.to);
			const shape = now.length
				? without(
						s.shape,
						now.map((o) => o.shape),
						least
					)
				: s.shape;
			return shape ? [{ ...s, from, to: (starts[i + 1] ?? s.to + 1) - 1, shape }] : [];
		});
	});
}

/**
 * The states of the past with the colonies among them, none over another: two sources drew the same border
 * twice, some way apart. The Haudenosaunee keep their land, which New York and Pennsylvania counted
 * in counties of theirs.
 */
export function withColonies<T extends Dated & { name: string }>(states: T[], colonies: Colony[]) {
	const theirs = cut(
		colonies,
		states.filter((s) => s.name === 'Haudenosaunee'),
		0.05
	);
	const rulers = states.filter((s) => RULERS.has(s.name));
	return [...states.filter((s) => !RULERS.has(s.name)), ...cut(rulers, theirs, STRIP), ...theirs];
}
