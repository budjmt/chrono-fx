/**
 * Market rates held by hand (R-008; docs/spec.md §6.5): currencies whose market rate is published only in
 * reports and in the press, with no file to read. Each figure is written here with its own date and never
 * fetched. It is bundled like the monthly rates and counts for 100 days, or for its own `maxAgeDays`; after that
 * the official rate is used.
 *
 * To renew one, change `perUsd`, `date`, `what` and its source, and the quotation in
 * scripts/data/sources/held-market.ts. Then run `pnpm data:rates`, which says when a figure is too old.
 */
// Relative, not #lib: this module also runs in the Node build scripts.
import { daysBetween } from '../../domain/period.js';
import type { CurrencyId, CurrentRate, Source, Tier } from '#lib/domain/types.js';

export interface HeldRate {
	/** Units per US dollar on the market. */
	perUsd: number;
	/** The day the figure stands for. */
	date: string;
	tier: Tier;
	/** What the figure is, for the note; the official rate is added to it. */
	what: string;
	source: Source;
	/** Where the figure isn't of one day but an estimate for some years: how long it counts, in place of 100 days. */
	maxAgeDays?: number;
}

export const HELD_MARKET: Readonly<Record<CurrencyId, HeldRate>> = {
	// Checked against the Ethiopian Economics Association's 187 on 30 September 2026 and the World Bank's
	// premium of 13% in August. The UNDP's own page answers 403, so its figure is read in the newspaper.
	ETB: {
		perUsd: 194,
		date: '2026-11-30',
		tier: 'C',
		what: 'About what a dollar cost on the parallel market in Ethiopia at the end of November 2026, from the UN Development Programme’s economic profile, as the newspaper Capital reports it.',
		source: {
			id: 'undp-eth-market',
			name: 'UNDP Ethiopia, Quarterly Economic Profile, as reported by Capital',
			url: 'https://capitalethiopia.com/2026/12/23/ethiopias-parallel-market-premium-drops-from-60-6-to-10-edges-up-to-20-in-late-2026/',
			license: '© Capital; a single figure is cited as a fact',
			ref: {
				type: 'webpage',
				author: 'Capital',
				date: '2026-12-23',
				title:
					'Ethiopia’s parallel market premium drops from 60.6% to 10%, edges up to 20% in late 2026',
				container: 'Capital (Addis Ababa)',
				detail:
					'after the United Nations Development Programme, Quarterly Economic Profile, December 2026',
				url: 'https://capitalethiopia.com/2026/12/23/ethiopias-parallel-market-premium-drops-from-60-6-to-10-edges-up-to-20-in-late-2026/'
			}
		}
	},
	// Checked against the exiled broadcaster DVB's 5,390 on 18 December 2026 and about 4,850–5,400 in
	// November. The World Bank's chart ends on about 23 November, at 5,110.
	MMK: {
		perUsd: 5100,
		date: '2026-11-23',
		tier: 'C',
		what: 'What a dollar cost on the parallel market in Burma in November 2026, from the World Bank’s economic monitor.',
		source: {
			id: 'wb-mmr-market',
			name: 'World Bank, Myanmar Economic Monitor (December 2026)',
			url: 'https://thedocs.worldbank.org/en/doc/fc82143cf50037870501ff7cec5cc7f3-0070062026/original/MEM-DEC-2026-Report.pdf',
			license: '© World Bank; a single figure is cited as a fact',
			ref: {
				type: 'report',
				author: 'World Bank',
				date: '2026',
				title: 'Navigating a higher-cost economy: Myanmar economic monitor, December 2026',
				detail: 'the parallel-market rate in November 2026, p. 2',
				url: 'https://thedocs.worldbank.org/en/doc/fc82143cf50037870501ff7cec5cc7f3-0070062026/original/MEM-DEC-2026-Report.pdf'
			}
		}
	},
	// The bank gives no date for its 40%; the user accepted it on 2026-12-25, at D. An opposition paper of July 2026
	// reckons with 80 to 100 nakfa and names no source. The date is that of the paper's own currency table.
	ERN: {
		perUsd: 21.1,
		date: '2025-09-30',
		tier: 'D',
		maxAgeDays: 730,
		what: 'About what a dollar cost on the parallel market in Eritrea in 2025: the official 15.075 raised by “around 40%”, the African Development Bank’s estimate, given without a date.',
		source: {
			id: 'afdb-eri-market',
			name: 'African Development Bank, Eritrea: Interim Country Strategy Paper 2025–2027',
			url: 'https://www.afdb.org/sites/default/files/documents/projects-and-operations/eritrea_interim_country_strategy_paper_2025-2027.pdf',
			license: '© African Development Bank; a single figure is cited as a fact',
			ref: {
				type: 'report',
				author: 'African Development Bank Group',
				date: '2025',
				title: 'State of Eritrea: Interim country strategy paper (2025–2027)',
				detail: 'the parallel market’s premium, p. 5',
				url: 'https://www.afdb.org/sites/default/files/documents/projects-and-operations/eritrea_interim_country_strategy_paper_2025-2027.pdf'
			}
		}
	},
	// Checked against Radio Azatlyk's 16.50 (buying) and 17.50 (selling), and 18 in places, in mid-September 2026.
	TMT: {
		perUsd: 18,
		date: '2026-11-26',
		tier: 'C',
		what: 'What a dollar cost on the black market in Turkmenistan in October and November 2026, from the exile news site Chronicles of Turkmenistan.',
		source: {
			id: 'hronikatm-market',
			name: 'Chronicles of Turkmenistan, the dollar on the black market',
			url: 'https://www.hronikatm.com/2026/11/the-black-market-exchange-rate-for-the-dollar-has-stabilized-at-18-manats/',
			license: 'Free to use with a link to Chronicles of Turkmenistan',
			ref: {
				type: 'webpage',
				author: 'Хроника Туркменистана',
				date: '2026-11-26',
				title: 'Курс доллара на черном рынке стабилизировался на отметке 18 манатов',
				container: 'hronikatm.com',
				url: 'https://www.hronikatm.com/2026/11/the-black-market-exchange-rate-for-the-dollar-has-stabilized-at-18-manats/'
			}
		}
	}
};

export const HELD_SOURCES: Source[] = Object.values(HELD_MARKET).map((h) => h.source);

/** A held figure older than this many days, or dated after today, isn't used. */
const HELD_MAX_AGE_DAYS = 100;

/** The rate to bundle, with the official one in its note; throws once the figure is too old. */
export function heldRate(
	code: CurrencyId,
	today: string,
	official: CurrentRate,
	held: HeldRate = HELD_MARKET[code]!
): CurrentRate {
	const age = daysBetween(held.date, today);
	if (age < 0 || age > (held.maxAgeDays ?? HELD_MAX_AGE_DAYS))
		throw new Error(`the figure held by hand is of ${held.date}; look for a newer one`);
	const figure = official.perUsd.toLocaleString('en', {
		maximumFractionDigits: official.perUsd < 100 ? 2 : 0
	});
	return {
		perUsd: held.perUsd,
		date: held.date,
		source: held.source.id,
		tier: held.tier,
		note: `${held.what} The official rate was ${figure} on ${official.date}.`
	};
}
