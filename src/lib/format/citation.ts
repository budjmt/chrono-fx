/**
 * APA 7th edition references and in-text citations for `Reference` (docs/spec.md §6.3).
 *
 * APA was chosen because it has explicit, widely adopted forms for every kind of source the
 * app cites (data sets, web pages, encyclopedia entries, software, reports, legislation and
 * print), and its online-resource rules are first-class rather than adapted from print.
 */
import { formatYear, readableDate, yearOf } from '#lib/domain/period.js';
import type { Reference, Source } from '#lib/domain/types.js';

/**
 * A source's reference, or one synthesised from its name and URL so every cited source with a
 * URL still gets a linked entry.
 */
export function refFor(s: Pick<Source, 'name' | 'url' | 'ref'>): Reference | undefined {
	if (s.ref) return s.ref;
	return s.url ? { type: 'webpage', title: s.name, url: s.url } : undefined;
}

/** A run of reference text; `italic` marks titles, `url` marks the link. */
export interface Run {
	text: string;
	italic?: boolean;
	url?: string;
}

const MONTHS = [
	'January',
	'February',
	'March',
	'April',
	'May',
	'June',
	'July',
	'August',
	'September',
	'October',
	'November',
	'December'
];

/** "(2026)", "(2005, June 1)" or "(n.d.)". */
function dateOf(date?: string): string {
	if (!date) return 'n.d.';
	const [y, m, d] = date.split('-');
	if (!y || !m) return readableDate(date);
	return `${y}, ${MONTHS[Number(m) - 1]}${d ? ` ${Number(d)}` : ''}`;
}

function longDate(date: string): string {
	const [y, m, d] = date.split('-');
	return `${MONTHS[Number(m) - 1]} ${Number(d)}, ${y}`;
}

const end = (s: string) => (/[.?!]$/.test(s) ? s : `${s}.`);

const LABEL: Partial<Record<Reference['type'], string>> = {
	dataset: 'Data set',
	software: 'Computer software'
};

/** Full reference-list entry. */
export function reference(r: Reference): Run[] {
	if (r.type === 'legislation') {
		return [
			{ text: end(r.legal ?? r.title), url: r.url },
			...(r.url ? [{ text: ' ' }, { text: r.url, url: r.url }] : [])
		];
	}
	const runs: Run[] = [];
	const date = `(${dateOf(r.date)}).`;
	const detail = r.detail ? ` (${r.detail})` : '';
	const label = LABEL[r.type] ? ` [${LABEL[r.type]}]` : '';
	if (r.type === 'article' || r.type === 'chapter') {
		// The work itself in plain type; the journal or book it is in, in italics.
		runs.push({ text: `${end(r.author ?? r.title)} ${date} ` });
		if (r.author) runs.push({ text: end(r.title), url: r.url }, { text: ' ' });
		if (r.type === 'article') {
			runs.push({ text: r.container ?? '', italic: true });
			if (r.volume) {
				const m = /^(\d+)(\(.*\))?$/.exec(r.volume);
				const [vol, issue] = m ? [m[1]!, m[2] ?? ''] : [r.volume, ''];
				runs.push({ text: ', ' }, { text: vol, italic: true }, { text: issue });
			}
			runs.push({ text: end(r.pages ? `, ${r.pages}` : '') + ' ' });
		} else {
			const eds = r.editor ? `${r.editor} (${/&|,/.test(r.editor) ? 'Eds.' : 'Ed.'}), ` : '';
			runs.push({ text: `In ${eds}` });
			runs.push({ text: r.container ?? '', italic: true });
			const pp = [r.detail, r.pages && `pp. ${r.pages}`].filter(Boolean).join(', ');
			runs.push({ text: end(pp ? ` (${pp})` : '') + ' ' });
			if (r.publisher) runs.push({ text: end(r.publisher) + ' ' });
		}
	} else if (r.type === 'encyclopedia') {
		// Unsigned entry: title in the author position, then "In Container".
		runs.push({ text: r.title, url: r.url });
		runs.push({ text: `. ${date} In ` });
		runs.push({ text: r.container ?? 'Wikipedia', italic: true });
		runs.push({ text: '. ' });
	} else if (!r.author) {
		// No author: the (linked) title moves to the author position.
		runs.push({ text: r.title, italic: true, url: r.url });
		runs.push({ text: end(`${detail}${label}`) + ` ${date} ` });
	} else {
		runs.push({ text: `${end(r.author)} ${date} ` });
		// The title is linked text; the URL is still given in full, as APA requires.
		runs.push({ text: r.title, italic: true, url: r.url });
		runs.push({ text: end(`${detail}${label}`) + ' ' });
		const site = r.container && r.container !== r.author ? r.container : undefined;
		const pub = r.publisher && r.publisher !== r.author ? r.publisher : undefined;
		if (site) runs.push({ text: end(site) + ' ' });
		if (pub && pub !== site) runs.push({ text: end(pub) + ' ' });
	}
	// In-app anchors (#…) link the title only; there is no URL to print.
	if (r.url && !r.url.startsWith('#')) {
		if (r.retrieved) runs.push({ text: `Retrieved ${longDate(r.retrieved)}, from ` });
		runs.push({ text: r.url, url: r.url });
	}
	return runs;
}

/** Parenthetical in-text citation without the parentheses: "World Bank, 2026". */
export function inText(r: Reference): string {
	const year = r.date ? formatYear(yearOf(r.date)) : 'n.d.';
	if (r.type === 'legislation') return `${r.title}, ${year}`;
	if (!r.author) return `“${r.title},” ${year}`;
	// "Bosch, R." → "Bosch"; "Butcher, K., & Ponting, M." → "Butcher & Ponting"; three or more,
	// "Wood et al.". An organisation's name is kept whole.
	const people = r.author.split(/,?\s+&\s+/).flatMap((p) => p.split(/(?<=\.),\s+/));
	const surname = (p: string) => (p.includes(', ') ? p.split(',')[0]! : p);
	const names = people.map(surname);
	const author =
		names.length > 2 ? `${names[0]} et al.` : names.length === 2 ? names.join(' & ') : names[0]!;
	return `${author}, ${year}`;
}

/** Sort key for an alphabetical reference list. */
export function sortKey(r: Reference): string {
	return (r.author ?? r.title).replace(/^The /, '').toLowerCase();
}

/**
 * What makes two references the same work, however they are cited: the article or file they link
 * to, whatever its section or page; or the author and title, for a site's front page (several
 * data sets are cited with one) and for works not online.
 */
export function workKey(r: Reference): string {
	const url = r.url && !r.url.startsWith('#') ? new URL(r.url) : undefined;
	if (url && (url.pathname.length > 1 || url.search))
		return `${url.hostname.replace(/^www\./, '')}${decodeURIComponent(url.pathname).replace(/\/$/, '')}${url.search}`;
	return `${r.author ?? ''}|${r.title}`.toLowerCase();
}

/** The references without repeats of a work; the first citation of each stands. */
export const uniqueWorks = (refs: readonly Reference[]): Reference[] =>
	[...new Map([...refs].reverse().map((r) => [workKey(r), r] as const)).values()].reverse();
