/**
 * What the map says of Natural Earth's disputed areas (docs/spec.md §4.6, W3): a name, and who
 * administers and claims it by that source's own notes of 2022. The app takes no side: it repeats
 * the source, and names it beside.
 */
import { ABKHAZIA, DONETSK, GOLAN, LUHANSK, NORTH_CYPRUS, REGION_NAMES } from './map-regions.js';
import { SAHARA_EAST, SAHARA_WEST, SOUTH_OSSETIA } from './map-regions.js';

/**
 * Names that differ from Natural Earth's, by its numbers: the app's own where it has one
 * (docs/sensitivities.md), its abbreviations written out, and both names where each side has its own.
 */
const NAMES: Record<string, string> = {
	B16: REGION_NAMES[GOLAN]!,
	B19: REGION_NAMES[SAHARA_WEST]!,
	B20: REGION_NAMES[NORTH_CYPRUS]!,
	B28: REGION_NAMES[SAHARA_EAST]!,
	B35: REGION_NAMES[ABKHAZIA]!,
	B37: REGION_NAMES[SOUTH_OSSETIA]!,
	C02: REGION_NAMES[DONETSK]!,
	C03: REGION_NAMES[LUHANSK]!,
	B12: 'Falkland Islands',
	B18: 'Senkaku Islands (Diaoyu Islands)',
	B23: 'Juan de Nova Island',
	B24: 'Glorioso Islands',
	B25: 'Tromelin Island',
	B29: 'Southern Kuril Islands',
	B31: 'Rockall',
	B32: 'South Georgia',
	B33: 'South Sandwich Islands',
	B34: 'Navassa Island',
	B39: 'Liancourt Rocks (Dokdo, Takeshima)',
	B41: 'Bajo Nuevo Bank',
	B43: 'United Nations buffer zone in Cyprus',
	B46: 'Spratly Islands',
	B47: 'Paracel Islands',
	B51: 'Southern Belize',
	B56: 'Land west of the Essequibo',
	B64: 'Peñón de Alhucemas',
	B66: 'Matthew and Hunter Islands',
	B68: 'Tiran and Sanafir',
	B69: 'British Indian Ocean Territory',
	B73: 'Abu Musa',
	B74: 'Ilemi Triangle',
	C04: 'Sabah (North Borneo)'
};
const WRITTEN_OUT: [RegExp, string][] = [
	[/\bU\.K\./g, 'the United Kingdom'],
	[/\b(?:the )?U\.S\.A\.?/g, 'the United States'],
	[/\bUAE\b/g, 'the United Arab Emirates'],
	[/\bAzer\./g, 'Azerbaijan'],
	[/\bmultiple\b/g, 'several states'],
	[/^Self admin\./, 'self-administered'],
	[/^Admin\.? [Bb]y/, 'administered by'],
	[/\bClaimed\b/, 'claimed'],
	[/\bCeded\b/, 'ceded']
];

export function contested(props: Record<string, string | number | null>): {
	name: string;
	note?: string;
} {
	// Two of its names begin with a byte-order mark.
	const clean = (s: unknown) =>
		String(s ?? '')
			.replace(/\uFEFF/g, '')
			.replace(/\s+/g, ' ')
			.trim();
	const name = NAMES[String(props.BRK_A3)] ?? clean(props.BRK_NAME ?? props.NAME);
	const note = WRITTEN_OUT.reduce((s, [from, to]) => s.replace(from, to), clean(props.NOTE_BRK));
	return note ? { name, note: note.replace(/\.$/, '') } : { name };
}
