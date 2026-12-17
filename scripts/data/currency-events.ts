/**
 * Changes in how a currency was valued that made no new currency: pegs, devaluations,
 * revaluations, floats (History.events; the lineage timeline marks them on the currency's line).
 *
 * A first set of well-known events, each quoted from its Wikipedia article (tier B, as the
 * lineage's Wikipedia links are). The rest is research task R-100.
 */
import type { CurrencyEvent } from '../../src/lib/domain/types.js';
import { wiki, type Citation } from './cite.js';

const event = (e: Omit<CurrencyEvent, 'source' | 'citation' | 'url'>, cite: Citation) => ({
	event: {
		...e,
		source: 'wikipedia',
		citation: cite.citation,
		url: cite.url
	} satisfies CurrencyEvent,
	cite
});

const CFA_1994 = wiki(
	'CFA franc',
	'12 January 1994 to 31 December 1998– F.CFA 1 = F 0.01. An overnight 50% devaluation.'
);

const EVENTS = [
	event(
		{
			currency: 'GBP',
			date: '1949-09-19',
			kind: 'devaluation',
			rate: 1 / 2.8,
			against: 'USD',
			text: 'Sterling devalued by 30.5%.',
			tier: 'B'
		},
		wiki(
			'Pound sterling',
			'on 19 September 1949 the government devalued the pound by 30.5% to US$2.80.'
		)
	),
	event(
		{
			currency: 'GBP',
			date: '1967-11-18',
			kind: 'devaluation',
			rate: 1 / 2.4,
			against: 'USD',
			text: 'Sterling devalued by 14.3%.',
			tier: 'B'
		},
		wiki('Pound sterling', 'Sterling was devalued by 14.3% to £1 = US$2.40 on 18 November 1967.')
	),
	event(
		{
			currency: 'JPY',
			date: '1949',
			kind: 'peg',
			rate: 360,
			against: 'USD',
			text: 'The yen fixed at 360 to the US dollar, a rate kept until 1971.',
			tier: 'B'
		},
		wiki(
			'Japanese yen',
			'Eventually, the peg was officially moved to ¥270/US$ in 1948 before being adjusted again from 1949 to 1971 to ¥360/US$.'
		)
	),
	event(
		{
			currency: 'FRF',
			date: '1969',
			kind: 'devaluation',
			text: 'The franc devalued by 11%, in August.',
			tier: 'B'
		},
		wiki(
			'French franc',
			'Only one further major devaluation occurred (11% in August 1969) before the Bretton Woods system was replaced by free-floating exchange rates.'
		)
	),
	event(
		{
			currency: 'INR',
			date: '1966-06-06',
			kind: 'devaluation',
			rate: 7.5,
			against: 'USD',
			text: 'The rupee devalued by 57% against the US dollar, and pegged to it.',
			tier: 'B'
		},
		wiki('Indian rupee', [
			'In 1966, the Indian rupee was devalued by 57% against United States dollar',
			'to its devaluation and pegging to the US dollar, at $1:₹7.50, in 1966.',
			'After India devalued the rupee on 6 June 1966'
		])
	),
	event(
		{
			currency: 'USD',
			date: '1971-08-15',
			kind: 'inconvertible',
			text: 'The United States ended the dollar’s convertibility into gold, which brought the Bretton Woods system to an end.',
			tier: 'B'
		},
		wiki(
			'Bretton Woods system',
			'On 15 August 1971, the United States ended the convertibility of the US dollar to gold, effectively bringing the Bretton Woods system to an end and rendering the dollar a fiat currency.'
		)
	),
	event(
		{
			currency: 'JPY',
			date: '1971',
			kind: 'revaluation',
			rate: 308,
			against: 'USD',
			text: 'The yen revalued to 308 to the US dollar under the Smithsonian Agreement, signed at the end of the year.',
			tier: 'B'
		},
		wiki('Japanese yen', [
			'the Japanese government agreed to a new, fixed exchange rate as part of the Smithsonian Agreement, signed at the end of the year.',
			"In light of the USD's reduction in value from ¥360 to ¥308"
		])
	),
	event(
		{
			currency: 'JPY',
			date: '1973',
			kind: 'float',
			text: 'The yen floats.',
			tier: 'B'
		},
		wiki(
			'Japanese yen',
			'setting in motion changes that eventually led to floating exchange rates in 1973.'
		)
	),
	event(
		{
			currency: 'HKD',
			date: '1983-10-17',
			kind: 'peg',
			rate: 7.8,
			against: 'USD',
			text: 'The Hong Kong dollar pegged to the US dollar, under a currency board.',
			tier: 'B'
		},
		wiki(
			'Hong Kong dollar',
			'dollar at a rate of HK$7.80 to US$1 in a currency board fashion on 17 October 1983.'
		)
	),
	event(
		{
			currency: 'THB',
			date: '1984',
			kind: 'peg',
			rate: 25,
			against: 'USD',
			text: 'The baht pegged at 25 to the US dollar.',
			tier: 'B'
		},
		wiki(
			'Thai baht',
			'A strengthening US economy caused Thailand to re-peg its currency at 25 to the US$ from 1984 until 2 July 1997'
		)
	),
	event(
		{
			currency: 'THB',
			date: '1997-07-02',
			kind: 'float',
			text: 'The baht floats, and halves in value by January 1998: the start of the Asian financial crisis.',
			tier: 'B'
		},
		wiki('Thai baht', [
			're-peg its currency at 25 to the US$ from 1984 until 2 July 1997, when the country was affected by the 1997 Asian financial crisis.',
			'The baht was floated and halved in value, reaching its lowest rate of 56 to the US$ in January 1998.'
		])
	),
	event(
		{
			currency: 'INR',
			date: '1991',
			kind: 'devaluation',
			text: 'The rupee devalued by about 18% in July, after the balance of payments crisis.',
			tier: 'B'
		},
		wiki(
			'Indian rupee',
			'The next major change that occurred was the devaluation of the rupee by about 18% in July 1991 following the balance of payments crisis.'
		)
	),
	event(
		{
			currency: 'XAF',
			date: '1994-01-12',
			kind: 'devaluation',
			rate: 100,
			against: 'FRF',
			text: 'The Central African CFA franc devalued by half against the French franc overnight.',
			tier: 'B'
		},
		CFA_1994
	),
	event(
		{
			currency: 'XOF',
			date: '1994-01-12',
			kind: 'devaluation',
			rate: 100,
			against: 'FRF',
			text: 'The West African CFA franc devalued by half against the French franc overnight.',
			tier: 'B'
		},
		CFA_1994
	),
	event(
		{
			currency: 'CNY',
			date: '1997',
			kind: 'peg',
			rate: 8.27,
			against: 'USD',
			text: 'The renminbi held at 8.27 to the US dollar, until 2005.',
			tier: 'B'
		},
		wiki(
			'Renminbi',
			'Improving current account balance during the latter half of the 1990s enabled the Chinese government to maintain a peg of ¥8.27 per US$1 from 1997 to 2005.'
		)
	),
	event(
		{
			currency: 'CNY',
			date: '2005-07-21',
			kind: 'revaluation',
			rate: 8.11,
			against: 'USD',
			text: 'The renminbi’s peg to the US dollar lifted, with a one-time revaluation.',
			tier: 'B'
		},
		wiki(
			'Renminbi',
			'On 21 July 2005, the peg was finally lifted, which saw an immediate one-time renminbi revaluation to ¥8.11 per dollar.'
		)
	),
	event(
		{
			currency: 'CHF',
			date: '2011-09-06',
			kind: 'floor',
			rate: 1.2,
			against: 'EUR',
			text: 'The Swiss National Bank set a minimum rate of 1.20 francs to the euro, capping the franc’s rise.',
			tier: 'B'
		},
		wiki('Swiss franc', 'the SNB set a minimum exchange rate of 1.20 CHF to the euro')
	),
	event(
		{
			currency: 'CHF',
			date: '2015-01-15',
			kind: 'float',
			text: 'The Swiss National Bank abandoned the minimum rate, and the franc rose by about 30% against the euro.',
			tier: 'B'
		},
		wiki(
			'Swiss franc',
			'the Swiss National Bank abandoned the ceiling on 15 January 2015, and the franc promptly increased in value compared with the euro by 30%'
		)
	),
	event(
		{
			currency: 'TRL',
			date: '1946',
			kind: 'peg',
			rate: 2.8,
			against: 'USD',
			text: 'The lira pegged at 2.8 to the US dollar, until 1960.',
			tier: 'B'
		},
		wiki(
			'Turkish lira',
			'After periods of the lira pegged to sterling and the franc, a peg of TL 2.8 = US$1 was adopted in 1946 and maintained until 1960, when the currency was devalued to TL 9 = US$1.'
		)
	),
	event(
		{
			currency: 'TRL',
			date: '1960',
			kind: 'devaluation',
			rate: 9,
			against: 'USD',
			text: 'The lira devalued to 9 to the US dollar.',
			tier: 'B'
		},
		wiki(
			'Turkish lira',
			'a peg of TL 2.8 = US$1 was adopted in 1946 and maintained until 1960, when the currency was devalued to TL 9 = US$1.'
		)
	),
	event(
		{
			currency: 'ITL',
			date: '1947',
			kind: 'peg',
			rate: 575,
			against: 'USD',
			text: 'The lira pegged at 575 to the US dollar, in November, under Bretton Woods.',
			tier: 'B'
		},
		wiki(
			'Italian lira',
			'Italy set a peg of $1 = Lit 575 within the Bretton Woods system in November 1947.'
		)
	),
	event(
		{
			currency: 'ITL',
			date: '1949-09-21',
			kind: 'devaluation',
			rate: 625,
			against: 'USD',
			text: 'The lira devalued after sterling.',
			tier: 'B'
		},
		wiki(
			'Italian lira',
			'Following the devaluation of the pound, Italy devalued to $1 = Lit 625 on 21 September 1949.'
		)
	),
	event(
		{
			currency: 'CAD',
			date: '1949',
			kind: 'devaluation',
			rate: 1.1,
			against: 'USD',
			text: 'The Canadian dollar devalued after sterling, back to a peg of 1.10 to the US dollar.',
			tier: 'B'
		},
		wiki(
			'Canadian dollar',
			'In 1949, the British pound was devalued, and Canada followed suit, returning to a peg of Can$1.10 = US$1.00.'
		)
	),
	event(
		{
			currency: 'CAD',
			date: '1950',
			kind: 'float',
			text: 'The Canadian dollar floats, unlike the other currencies of Bretton Woods, until 1962.',
			tier: 'B'
		},
		wiki(
			'Canadian dollar',
			'Unlike other currencies in the Bretton Woods system, whose values were fixed, the Canadian dollar was allowed to float from 1950 to 1962.'
		)
	),
	event(
		{
			currency: 'CAD',
			date: '1962',
			kind: 'peg',
			rate: 1.081081081081081,
			against: 'USD',
			text: 'The Canadian dollar pegged again, at 92.5 US cents, until 1970.',
			tier: 'B'
		},
		wiki(
			'Canadian dollar',
			'The Canadian dollar returned to a fixed exchange rate regime in 1962 when its value was set at US$0.925, where it remained until 1970.'
		)
	),
	event(
		{
			currency: 'CAD',
			date: '1970',
			kind: 'float',
			text: 'The Canadian dollar floats, as a measure against inflation.',
			tier: 'B'
		},
		wiki(
			'Canadian dollar',
			'As an inflation-fighting measure, the Canadian dollar was allowed to float in 1970.'
		)
	),
	event(
		{
			currency: 'ESP',
			date: '1959',
			kind: 'peg',
			rate: 60,
			against: 'USD',
			text: 'The peseta pegged at 60 to the US dollar, as Spain joined Bretton Woods.',
			tier: 'B'
		},
		wiki(
			'Spanish peseta',
			'In 1959, Spain became part of the Bretton Woods System, pegging the peseta at a value of Pts 60 = US$1.'
		)
	),
	event(
		{
			currency: 'ESP',
			date: '1967',
			kind: 'devaluation',
			rate: 168,
			against: 'GBP',
			text: 'The peseta devalued with sterling, keeping its rate to the pound.',
			tier: 'B'
		},
		wiki(
			'Spanish peseta',
			'In 1967, the peseta followed the devaluation of sterling, maintaining the exchange rate of Pts 168 = £1 stg.'
		)
	),
	event(
		{
			currency: 'KRW',
			date: '1962',
			kind: 'peg',
			rate: 125,
			against: 'USD',
			text: 'The won, reintroduced, pegged at 125 to the US dollar.',
			tier: 'B'
		},
		wiki(
			'South Korean won',
			'At the reintroduction of the won in 1962, its value was pegged at 125 won = US$1.'
		)
	),
	event(
		{
			currency: 'KRW',
			date: '1997-12-24',
			kind: 'float',
			text: 'The won floats, under an agreement with the IMF, and soon loses almost half its value.',
			tier: 'B'
		},
		wiki('South Korean won', [
			'The won was allowed to float on December 24, 1997, when an agreement was signed with the International Monetary Fund.',
			'Shortly after, the won was devalued by almost half, as part of the 1997 Asian financial crisis.'
		])
	),
	event(
		{
			currency: 'ARS',
			date: '1992',
			kind: 'peg',
			rate: 1,
			against: 'USD',
			text: 'The peso convertible fixed at one US dollar, a rate kept until early 2002.',
			tier: 'B'
		},
		wiki('Argentine peso', [
			'the international exchange rate was fixed by the Central Bank at 1 peso to 1 U.S. dollar',
			'valued the peso convertible de curso legal at one US dollar at its introduction in 1992, which was maintained until early 2002.'
		])
	),
	event(
		{
			currency: 'ARS',
			date: '2002',
			kind: 'float',
			text: 'The peso’s fixed rate abandoned in January, after the crisis of 2001: it fell to four to the dollar.',
			tier: 'B'
		},
		wiki(
			'Argentine peso',
			'After the financial crisis of 2001, the fixed exchange rate system was abandoned in January 2002, and the exchange rate fluctuated, up to a peak of four pesos to one dollar (a 75% devaluation) at the time.'
		)
	),
	event(
		{
			currency: 'ARS',
			date: '2023-12-12',
			kind: 'devaluation',
			rate: 800,
			against: 'USD',
			text: 'The official rate devalued by 54%, from 366.5 pesos to the dollar.',
			tier: 'B'
		},
		wiki(
			'Argentine peso',
			'economy minister Luis Caputo changed the official exchange rate to 800 pesos to the dollar from the previous 366.5, a devaluation of 54%.'
		)
	),
	event(
		{
			currency: 'MYR',
			date: '1998',
			kind: 'peg',
			rate: 3.8,
			against: 'USD',
			text: 'The ringgit pegged at 3.80 to the US dollar, in September, during the Asian financial crisis.',
			tier: 'B'
		},
		wiki(
			'Malaysian ringgit',
			'before the Central Bank of Malaysia moved to peg the ringgit to the dollar in September 1998, maintaining its 3.80 ringgit value while remaining floated against other currencies.'
		)
	),
	event(
		{
			currency: 'MYR',
			date: '2005-07-21',
			kind: 'float',
			text: 'The ringgit’s peg to the US dollar ended, straight after the renminbi’s.',
			tier: 'B'
		},
		wiki(
			'Malaysian ringgit',
			"On 21 July 2005, Central Bank of Malaysia announced the end of the peg to the US dollar immediately after China's announcement of the end of the renminbi peg to the dollar."
		)
	)
];

/** Oldest first. */
export const CURRENCY_EVENTS: CurrencyEvent[] = EVENTS.map((e) => e.event).sort((a, b) =>
	a.date.localeCompare(b.date)
);

/** The quotes behind them, for the citation check (citations.ts). */
export const EVENT_CITES = EVENTS.map(({ event: e, cite }) => ({
	label: `EVENTS ${e.currency} ${e.date} ${e.kind}`,
	cite
}));
