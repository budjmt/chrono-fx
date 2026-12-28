/** What is said of a shared link that couldn't be used as it is (U4). Loaded after the page (N1). */
import { formatPeriod, formatYear } from '#lib/domain/period.js';
import type { LinkProblem } from './summary.js';

const sideName = (s: 'from' | 'to') => (s === 'from' ? 'source' : 'target');

/** One sentence per problem, naming what is shown instead. */
export function describeLinkProblem(p: LinkProblem, shown: { from: string; to: string }): string {
	switch (p.kind) {
		case 'unknown-currency':
			return `This link’s ${sideName(p.side)} currency “${p.code}” isn’t in this converter, so ${shown[p.side]} is shown instead.`;
		case 'invalid-amount':
			return `This link’s amount “${p.text}” couldn’t be read, so the default amount is shown.`;
		case 'invalid-year':
			return `This link’s ${sideName(p.side)} year “${p.text}” is outside what this converter covers, so that side shows today.`;
		case 'no-month':
			return `There is no monthly data for ${formatPeriod(p)} here, so that side shows ${formatYear(p.year)} as a whole.`;
		case 'no-day':
			return `There is no exchange rate for ${formatPeriod(p)} here, so that side shows ${formatPeriod({ year: p.year, month: p.month })} as a whole.`;
		case 'code-year':
			return `This link’s ${sideName(p.side)} currency ${p.code} was in use in ${p.years}, not ${formatYear(p.asked)}, so that side shows ${formatYear(p.used)}.`;
	}
}
