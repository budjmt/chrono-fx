/**
 * The shilling used in Somaliland: the official rate last read (R-165). No provider the app may use has
 * it, so it is written here by hand and never fetched. Its own date is shown with it.
 *
 * To renew it, change `perUsd`, `date` and the source below, then run `pnpm data:rates`. FEWS NET has a
 * monthly series, but its robots.txt closes the site to programs.
 */
// Relative, not #lib: this module also runs in the Node build scripts.
import { daysBetween } from '../../domain/period.js';
import type { CurrentRate, RateSnapshot, Source } from '#lib/domain/types.js';

export const SOMALILAND_SHILLING = 'X-SOH';

export const SOMALILAND_RATE_SOURCE: Source = {
	id: 'sl-official-rate',
	name: 'Somaliland’s official rate, as Horn Diplomat and Radio Ergo give it',
	url: 'https://allafrica.com/stories/202612240509.html',
	license: '© Horn Diplomat; a single figure is cited as a fact',
	ref: {
		type: 'webpage',
		author: 'Horn Diplomat',
		date: '2026-12-24',
		title: 'Somaliland Cabinet Approves $463.4 Million Budget for 2027',
		container: 'allAfrica',
		detail: 'the middle of the Bank of Somaliland’s buying and selling rates of 6 August 2026',
		url: 'https://allafrica.com/stories/202612240509.html'
	}
};

export const SOMALILAND_RATE: CurrentRate = {
	perUsd: 11_050,
	date: '2026-08-06',
	source: SOMALILAND_RATE_SOURCE.id,
	tier: 'C',
	note: 'The last official rate found, of 6 August 2026: the middle of 11,000 (buying) and 11,100 (selling). Unlicensed money changers had been giving other rates.'
};

/** After this many days the build says that a newer rate should be looked for. */
const LOOK_AGAIN_DAYS = 180;

/** Changes `snapshot`; returns a warning once the rate is old. */
export function addSomaliland(snapshot: RateSnapshot, today: string): string | undefined {
	snapshot.rates[SOMALILAND_SHILLING] = SOMALILAND_RATE;
	if (!snapshot.sources.some((s) => s.id === SOMALILAND_RATE_SOURCE.id))
		snapshot.sources.push(SOMALILAND_RATE_SOURCE);
	const age = daysBetween(SOMALILAND_RATE.date, today);
	return age > LOOK_AGAIN_DAYS
		? `${SOMALILAND_SHILLING}: the rate is ${age} days old; look for a newer one`
		: undefined;
}
