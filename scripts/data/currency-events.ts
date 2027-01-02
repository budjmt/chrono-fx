/**
 * Changes in how a currency was valued that made no new currency: pegs, devaluations,
 * revaluations, floats (History.events; the lineage timeline marks them on the currency's line).
 *
 * A first set of well-known events, each quoted from its Wikipedia article (tier B, as the
 * lineage's Wikipedia links are). Research task R-100 added the IMF's par values of 1946–1972 and
 * the suspensions of the gold standard in 1929–1934 (currency-events-official.ts), which correct
 * some of these: there the official date, rate and tier win, and both quotes are checked. R-117 added
 * the currencies in use that had none and the years since 2000 (currency-events-modern.ts), and R-125 the
 * European currencies that have ended (currency-events-ended-europe.ts). The events
 * before 1914 are R-116's, in currency-events-early.ts.
 */
import type { CurrencyEvent, Source } from '../../src/lib/domain/types.js';
import { BOOKS, doc, DOCS, wiki, type BookId, type Citation } from './cite.js';
import { ASIA_AFRICA_EVENTS } from './currency-events-asia-africa.js';
import { EARLY_EVENTS } from './currency-events-early.js';
import { ENDED_EUROPE_EVENTS } from './currency-events-ended-europe.js';
import { MODERN_EVENTS } from './currency-events-modern.js';
import { FIVE_GOURDES } from './sources/haiti-fx.js';
import { OFFICIAL_EVENTS as R100_EVENTS } from './currency-events-official.js';

/** R-100's, R-117's, R-125's and R-126's, which share a shape. */
const OFFICIAL_EVENTS = [
	...R100_EVENTS,
	...MODERN_EVENTS,
	...ENDED_EUROPE_EVENTS,
	...ASIA_AFRICA_EVENTS
];

const event = (e: Omit<CurrencyEvent, 'source' | 'citation' | 'url'>, cite: Citation) => ({
	event: {
		...e,
		// A document's own source entry (build-history.ts lists it), else Wikipedia's.
		source: cite.doc ? `event-${cite.doc}` : 'wikipedia',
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
	// From official histories, in place of Wikipedia's later or wrong years (R-100).
	event(
		{
			currency: 'IEP',
			date: '1993-02-01',
			kind: 'devaluation',
			text: 'The Irish pound devalued by 10% in the European Exchange Rate Mechanism.',
			tier: 'A'
		},
		doc('hansard-erm-1993', ['the Irish punt was devalued by 10 per cent. on 1 February 1993'])
	),
	event(
		{
			currency: 'HKD',
			date: '1972',
			kind: 'peg',
			rate: 5.65,
			against: 'USD',
			text: 'The Hong Kong dollar pegged to the US dollar instead of sterling, in July.',
			tier: 'A'
		},
		doc('hkma-fx-history', [
			'The Hong Kong dollar was pegged to the US dollar at US$1 to HK$5.65',
			'Dec 1935 - Jun 1972'
		])
	),
	event(
		{
			currency: 'HKD',
			date: '1973',
			kind: 'revaluation',
			rate: 5.085,
			against: 'USD',
			text: 'The official rate raised in February, from 5.65 to 5.085 to the US dollar.',
			tier: 'A'
		},
		doc('hkma-fx-history', [
			'The official rate of the Hong Kong dollar was changed to US$1 to HK$5.085'
		])
	),
	event(
		{
			currency: 'HKD',
			date: '1974',
			kind: 'float',
			text: 'The Hong Kong dollar left to float, in November.',
			tier: 'A'
		},
		doc('hkma-fx-history', [
			'Nov 1974 - Oct 1983',
			'The Hong Kong dollar became a floating currency'
		])
	),
	event(
		{
			currency: 'BZD',
			date: '1976-05-11',
			kind: 'peg',
			rate: 2,
			against: 'USD',
			text: 'The Belize dollar pegged to the US dollar instead of sterling.',
			tier: 'A'
		},
		doc('cbbelize-peg-50', [
			'pegged to the United States (U.S.) dollar at a fixed rate of BZ$2 to US$1',
			'Adopted on 11 May 1976'
		])
	),
	event(
		{
			currency: 'BWP',
			date: '1976',
			kind: 'peg',
			rate: 1 / 1.15,
			against: 'USD',
			text: 'The pula introduced in August, pegged at US$1.15.',
			tier: 'A'
		},
		doc('bob-fx-chronology', ['Pula introduced and pegged to the USD, at P1=USD1.15'])
	),
	// R-024 (2026-12-17, by the user's decision): the mon's official rate to the ryō, shown on its
	// line only. The mon converts at the market's rate (EDO_MON, sources/ancient.ts).
	event(
		{
			currency: 'X-JPC',
			date: '1609',
			kind: 'peg',
			rate: 4000,
			against: 'X-JPR',
			text: 'The shogunate set the official rate at 4,000 copper mon (and 50 monme of silver) to the gold ryō. The market rate floated; the app converts the mon by it.',
			tier: 'B'
		},
		wiki(
			'Ryō (Japanese coin)',
			'The official rate was set in 1609 at one ryō equal to 50 monme (approx 187 grams) of silver, or 4000 brass coins.'
		)
	),
	event(
		{
			currency: 'X-JPC',
			date: '1700',
			kind: 'peg',
			rate: 4000,
			against: 'X-JPR',
			text: 'The official rate was restated at 4,000 copper mon to the ryō, with silver raised to 60 monme. The market rate floated; the app converts the mon by it.',
			tier: 'B'
		},
		wiki(
			'Ryō (Japanese coin)',
			'In 1700 the official exchange rate was adjusted to 1 ryō equal to 60 monme silver (225 grams) or 4000 brass coins.'
		)
	),
	event(
		{
			currency: 'X-JPC',
			date: '1869-08-17',
			kind: 'peg',
			rate: 10_000,
			against: 'X-JPR',
			text: 'The new government set the official rate at 10,000 mon to the gold ryō. Money-changers went on dealing at their own rates.',
			tier: 'A'
		},
		doc('dajokan-nisshi-1869-81', ['天下一般銭相場、金一両ニ付十貫文ニ、御定ニ相成候間'])
	),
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
	),
	event(
		{
			currency: 'GBP',
			date: '1931-09-21',
			kind: 'float',
			text: 'Sterling left the gold standard, in the Great Depression, and lost some 25% at first.',
			tier: 'B'
		},
		wiki(
			'Pound sterling',
			'On 21 September 1931, this was abandoned during the Great Depression, and sterling suffered an initial devaluation of some 25%.'
		)
	),
	event(
		{
			currency: 'BEF',
			date: '1935',
			kind: 'devaluation',
			text: 'The Belgian franc devalued by 28%.',
			tier: 'B'
		},
		wiki(
			'Belgian franc',
			'In 1935, the Belgian franc was devalued by 28% to 150.632 mg fine gold per Belga'
		)
	),
	event(
		{
			currency: 'GBP',
			date: '1940',
			kind: 'peg',
			rate: 0.24813895781637715,
			against: 'USD',
			text: 'Sterling pegged to the US dollar, by agreement with the United States.',
			tier: 'B'
		},
		wiki(
			'Pound sterling',
			'In 1940, an agreement with the US pegged sterling to the US dollar at a rate of £1 = US$4.03.'
		)
	),
	event(
		{
			currency: 'NLG',
			date: '1949',
			kind: 'devaluation',
			rate: 3.8,
			against: 'USD',
			text: 'The guilder devalued, roughly as sterling did.',
			tier: 'B'
		},
		wiki(
			'Dutch guilder',
			'In 1949, the peg was changed to 3.8 guilders = 1 dollar, approximately matching the devaluation of the British pound.'
		)
	),
	event(
		{
			currency: 'BEF',
			date: '1949',
			kind: 'devaluation',
			rate: 50,
			against: 'USD',
			text: 'The Belgian franc devalued after sterling, in September.',
			tier: 'B'
		},
		wiki(
			'Belgian franc',
			'This was changed to 43.8275 in 1946 and then to 50 following the devaluation of sterling in September 1949.'
		)
	),
	event(
		{
			currency: 'NLG',
			date: '1961',
			kind: 'revaluation',
			rate: 3.62,
			against: 'USD',
			text: 'The guilder revalued, roughly as the Deutsche Mark did.',
			tier: 'B'
		},
		wiki(
			'Dutch guilder',
			'In 1961, the guilder was revalued to 3.62 guilders = 1 dollar, a change approximately in line with that of the German mark.'
		)
	),
	event(
		{
			currency: 'PHP',
			date: '1962',
			kind: 'devaluation',
			rate: 3.9,
			against: 'USD',
			text: 'The peso devalued, ending its peg of 2 to the US dollar, held since 1946.',
			tier: 'B'
		},
		wiki(
			'Philippine peso',
			'dollar from 1946 to 1962, devalued to ₱3.90 in 1962, and devalued again to ₱6.43 in 1970.'
		)
	),
	event(
		{
			currency: 'FIM',
			date: '1967',
			kind: 'devaluation',
			rate: 4.2,
			against: 'USD',
			text: 'The markka devalued.',
			tier: 'B'
		},
		wiki(
			'Finnish markka',
			'The value of the markka was pegged to the dollar at 320 mk = US$1, which became New 3.20 mk = US$1 in 1963 and devalued to 4.20 mk = US$1 in 1967.'
		)
	),
	event(
		{
			currency: 'NZD',
			date: '1967-11-21',
			kind: 'devaluation',
			rate: 0.8928571428571428,
			against: 'USD',
			text: 'The New Zealand dollar devalued further than sterling, to match the Australian dollar.',
			tier: 'B'
		},
		wiki(
			'New Zealand dollar',
			'On 21 November 1967 sterling was devalued from UK£1 = US$2.80 to US$2.40 (see Bretton Woods system), but the New Zealand dollar was devalued even more from NZ$1 = US$1.40 to US$1.12, to match the value of the Australian dollar.'
		)
	),
	event(
		{
			currency: 'PHP',
			date: '1970',
			kind: 'devaluation',
			rate: 6.43,
			against: 'USD',
			text: 'The peso devalued again, and from then on was managed, without a fixed parity.',
			tier: 'B'
		},
		wiki('Philippine peso', [
			'devalued again to ₱6.43 in 1970.',
			'The CBP\'s final era from 1970 until the BSP\'s reestablishment in 1993 involved a "managed float system" with no more fixed parity commitments versus the dollar.'
		])
	),
	event(
		{
			currency: 'NZD',
			date: '1971-12-23',
			kind: 'peg',
			rate: 0.8366800535475234,
			against: 'USD',
			text: 'The New Zealand dollar pegged anew, keeping its gold value as the US dollar was devalued.',
			tier: 'B'
		},
		wiki(
			'New Zealand dollar',
			'In 1971, the US devalued its dollar relative to gold, leading New Zealand on 23 December 1971 to peg its dollar at US$1.1952, keeping the same gold value.'
		)
	),
	event(
		{
			currency: 'PKR',
			date: '1972-05-11',
			kind: 'devaluation',
			rate: 11,
			against: 'USD',
			text: 'The rupee devalued, ending the fixed rate kept since 1955.',
			tier: 'B'
		},
		wiki(
			'Pakistani rupee',
			'This fixed exchange rate was maintained until 11 May 1972, in which the rupee was devalued to Rs.11/- per dollar.'
		)
	),
	event(
		{
			currency: 'KWD',
			date: '1975-03-18',
			kind: 'peg',
			text: 'The dinar pegged to a weighted basket of currencies, until 2003.',
			tier: 'B'
		},
		wiki(
			'Kuwaiti dinar',
			'From 18 March 1975 to 4 January 2003, the dinar was pegged to a weighted currency basket.'
		)
	),
	event(
		{
			currency: 'IEP',
			date: '1979-03-30',
			kind: 'float',
			text: 'The Irish pound’s one-for-one link with sterling broken, under the European Exchange Rate Mechanism.',
			tier: 'B'
		},
		wiki(
			'Irish pound',
			'The European Exchange Rate Mechanism finally broke the one-for-one link that existed between the Irish pound and the pound sterling; by 30 March 1979 an exchange rate was introduced.'
		)
	),
	event(
		{
			currency: 'CLP',
			date: '1979',
			kind: 'peg',
			text: 'The peso pegged to the US dollar, in June, until 1982.',
			tier: 'B'
		},
		wiki(
			'Chilean peso',
			'From June 1979 to 1982 the peso was pegged to the United States dollar at a fixed exchange rate.'
		)
	),
	event(
		{
			currency: 'PKR',
			date: '1982',
			kind: 'float',
			text: 'The rupee’s peg to sterling replaced by a managed float.',
			tier: 'B'
		},
		wiki(
			'Pakistani rupee',
			'The rupee was pegged to the Pound Sterling until 1982 when the government of General Zia-ul-Haq changed to a managed float.'
		)
	),
	event(
		{
			currency: 'CLP',
			date: '1982',
			kind: 'devaluation',
			text: 'The peso devalued in June, in that year’s economic crisis.',
			tier: 'B'
		},
		wiki(
			'Chilean peso',
			"In June 1982, during that year's economic crisis, the peso was devalued and different exchange rate regimes were used."
		)
	),
	event(
		{
			currency: 'BEF',
			date: '1982',
			kind: 'devaluation',
			text: 'The Belgian franc devalued again.',
			tier: 'B'
		},
		wiki('Belgian franc', 'The Belgian franc was devalued again in 1982.')
	),
	event(
		{
			currency: 'IDR',
			date: '1983-03-30',
			kind: 'devaluation',
			rate: 970,
			against: 'USD',
			text: 'The rupiah devalued, as oil revenue fell.',
			tier: 'B'
		},
		wiki(
			'Indonesian rupiah',
			'Falling oil revenue and pressure on the balance of payments led to another devaluation on 30 March 1983, from about Rp703 to Rp970 per dollar.'
		)
	),
	event(
		{
			currency: 'NZD',
			date: '1985-03-04',
			kind: 'float',
			text: 'The New Zealand dollar floats.',
			tier: 'B'
		},
		wiki(
			'New Zealand dollar',
			'On 4 March 1985, the NZ$ was floated at the initial rate of US$0.4444.'
		)
	),
	event(
		{
			currency: 'IDR',
			date: '1986-09-12',
			kind: 'devaluation',
			rate: 1660,
			against: 'USD',
			text: 'The rupiah devalued, after the collapse in oil prices, to about 1,660 to the US dollar; then a managed float.',
			tier: 'B'
		},
		wiki('Indonesian rupiah', [
			'The collapse in oil prices prompted a further devaluation on 12 September 1986, from Rp1,134 to about Rp1,660 per dollar',
			'After the 1986 devaluation, Bank Indonesia allowed the rupiah to depreciate gradually under a managed float rather than maintaining another fixed parity.'
		])
	),
	event(
		{
			currency: 'GBP',
			date: '1990-10-08',
			kind: 'peg',
			rate: 0.3389830508474576,
			against: 'DEM',
			text: 'Sterling joined the European Exchange Rate Mechanism.',
			tier: 'B'
		},
		wiki(
			'Pound sterling',
			'On 8 October 1990 the Conservative government (Third Thatcher ministry) decided to join the European Exchange Rate Mechanism (ERM), with £1 set at DM 2.95.'
		)
	),
	event(
		{
			currency: 'GBP',
			date: '1992-09-16',
			kind: 'float',
			text: 'Black Wednesday: sterling forced out of the European Exchange Rate Mechanism.',
			tier: 'B'
		},
		wiki(
			'Black Wednesday',
			'Black Wednesday, or the 1992 sterling crisis, was a financial crisis that occurred on 16 September 1992 when the UK Government was forced to withdraw pound sterling (GBP) from the (first) European Exchange Rate Mechanism (ERM I)'
		)
	),
	event(
		{
			currency: 'IDR',
			date: '1997-08-14',
			kind: 'float',
			text: 'The rupiah floats, in the Asian financial crisis.',
			tier: 'B'
		},
		wiki(
			'Indonesian rupiah',
			'declining foreign-exchange reserves led it to abandon the band and allow the rupiah to float on 14 August.'
		)
	),
	event(
		{
			currency: 'RUB',
			date: '1998-08-17',
			kind: 'devaluation',
			text: 'The rouble devalued, with a default on domestic debt.',
			tier: 'B'
		},
		wiki(
			'Russian financial crisis (1998)',
			'On 17 August 1998, the Russian government devalued the ruble, defaulted on domestic debt, and declared a moratorium on repayment of foreign debt.'
		)
	),
	event(
		{
			currency: 'BRL',
			date: '1999',
			kind: 'float',
			text: 'The real floats, in January, after the Russian default.',
			tier: 'B'
		},
		wiki(
			'Brazilian real',
			'In January 1999 the deterioration of the international markets, disrupted by the Russian default, forced the Central Bank, under its new president Arminio Fraga, to float the exchange rate.'
		)
	),
	event(
		{
			currency: 'CLP',
			date: '1999',
			kind: 'float',
			text: 'The peso floats freely, from September, for the first time.',
			tier: 'B'
		},
		wiki(
			'Chilean peso',
			'Starting in September 1999, the Chilean peso was allowed to float freely against the United States dollar for the first time.'
		)
	),
	event(
		{
			currency: 'KWD',
			date: '2007-06-16',
			kind: 'peg',
			text: 'The dinar pegged to a basket of currencies again.',
			tier: 'B'
		},
		wiki(
			'Kuwaiti dinar',
			'From 16 June 2007, the Kuwaiti dinar was re-pegged to a basket of currencies'
		)
	),
	event(
		{
			currency: 'KZT',
			date: '2014-02-11',
			kind: 'devaluation',
			text: 'The tenge devalued by 19% against the US dollar, as the rouble weakened.',
			tier: 'B'
		},
		wiki(
			'Kazakhstani tenge',
			'On 11 February 2014, the Kazakh National Bank chose to devalue the tenge by 19% against the U.S. dollar in response to a weakening of the Russian ruble.'
		)
	),
	event(
		{
			currency: 'KZT',
			date: '2015-08-20',
			kind: 'float',
			text: 'The tenge floats freely: its band ended.',
			tier: 'B'
		},
		wiki(
			'Kazakhstani tenge',
			'On 20 August 2015, the Kazakhstan National Bank did away with the currency band with respect to conversion rate of tenge.'
		)
	),
	event(
		{
			currency: 'NGN',
			date: '2016-06-20',
			kind: 'float',
			text: 'The naira floats, after more than a year pegged at 197 to the US dollar.',
			tier: 'B'
		},
		wiki(
			'Nigerian naira',
			'From 20 June 2016, the naira was allowed to float, after being pegged at ₦197 to US$1 for more than a year (since March 2015).'
		)
	),
	event(
		{
			currency: 'NGN',
			date: '2023-06-14',
			kind: 'float',
			rate: 600,
			against: 'USD',
			text: 'The naira fell 23% in a day, as the central bank gave up its peg.',
			tier: 'B'
		},
		wiki(
			'Nigerian naira',
			'On 14 June 2023, the naira fell 23% in a day, to a rate of ₦600 to US$1, as the central bank abandoned its currency peg (that started in 2017) and allowed the naira to trade freely.'
		)
	),
	event(
		{
			currency: 'CHF',
			date: '1936-09-27',
			kind: 'devaluation',
			text: 'The Swiss franc devalued, its only devaluation of the Great Depression, and left the gold standard.',
			tier: 'B'
		},
		wiki(
			'Swiss franc',
			'the Swiss franc remained on that standard until 27 September 1936, when it suffered its sole devaluation during the  Great Depression.'
		)
	),
	event(
		{
			currency: 'JPY',
			date: '1931',
			kind: 'inconvertible',
			text: 'Japan left the gold standard, in December; the yen fell to 30 US cents by July 1932.',
			tier: 'B'
		},
		wiki(
			'Japanese yen',
			'This exchange rate remained in place until Japan left the gold standard in December 1931, after which the yen fell to US$0.30 by July 1932 and to US$0.20 by 1933.'
		)
	),
	event(
		{
			currency: 'NOK',
			date: '1931',
			kind: 'inconvertible',
			text: 'The krone’s gold standard suspended for good.',
			tier: 'B'
		},
		wiki(
			'Norwegian krone',
			'The gold standard was suspended from 1914 to 1916 and from 1920 to 1928, and in 1931 it was permanently suspended.'
		)
	),
	event(
		{
			currency: 'NOK',
			date: '1933',
			kind: 'peg',
			rate: 19.9,
			against: 'GBP',
			text: 'The krone pegged to sterling.',
			tier: 'B'
		},
		wiki(
			'Norwegian krone',
			'In 1933 the krone was pegged to the pound sterling at 1 pound = 19.9 kroner'
		)
	),
	event(
		{
			currency: 'NOK',
			date: '1946',
			kind: 'peg',
			rate: 20,
			against: 'GBP',
			text: 'The krone pegged to sterling again, after the war.',
			tier: 'B'
		},
		wiki('Norwegian krone', 'After the war, a peg of 1 pound = 20 kroner was established in 1946')
	),
	event(
		{
			currency: 'NOK',
			date: '1949',
			kind: 'devaluation',
			rate: 7.142,
			against: 'USD',
			text: 'The krone devalued with sterling.',
			tier: 'B'
		},
		wiki(
			'Norwegian krone',
			'equivalent to US$1 = 4.963 kroner before the 1949 devaluation of sterling revised it to US$1 = 7.142 kroner.'
		)
	),
	event(
		{
			currency: 'NOK',
			date: '1992',
			kind: 'float',
			text: 'The krone floats, in December, after heavy speculation against it.',
			tier: 'B'
		},
		wiki(
			'Norwegian krone',
			'In December 1992, the Central Bank of Norway abandoned the fixed exchange rate system in favor of floating exchange rates (managed float)'
		)
	),
	event(
		{
			currency: 'IRR',
			date: '1932',
			kind: 'peg',
			rate: 59.75,
			against: 'GBP',
			text: 'The rial pegged to sterling.',
			tier: 'B'
		},
		wiki('Iranian rial', 'In 1932, the rial was pegged to sterling at a rate of £1 = Rls 59.75.')
	),
	event(
		{
			currency: 'IRR',
			date: '1975',
			kind: 'float',
			text: 'The rial’s peg to the US dollar dropped.',
			tier: 'B'
		},
		wiki('Iranian rial', 'The dollar peg was dropped in 1975.')
	),
	event(
		{
			currency: 'ILP',
			date: '1954-01-01',
			kind: 'float',
			text: 'The Israeli pound’s peg to sterling abolished.',
			tier: 'B'
		},
		wiki('Israeli pound', 'The peg to sterling was abolished on 1 January 1954')
	),
	event(
		{
			currency: 'COP',
			date: '1931',
			kind: 'peg',
			rate: 1.05,
			against: 'USD',
			text: 'The peso’s peg moved from sterling to the US dollar, as Britain left gold: a slight devaluation, held until 1949.',
			tier: 'B'
		},
		wiki(
			'Colombian peso',
			'In 1931, the United Kingdom left the gold standard and the peso shifted its peg to the United States dollar, at a rate of 1.05 pesos = 1 dollar, a slight devaluation from its previous peg, this until 1949.'
		)
	),
	event(
		{
			currency: 'SVC',
			date: '1931',
			kind: 'float',
			text: 'El Salvador left the gold standard, and the colón floated.',
			tier: 'B'
		},
		wiki('Salvadoran colón', 'El Salvador left the gold standard in 1931 and its value floated.')
	),
	event(
		{
			currency: 'ECS',
			date: '1932-02-08',
			kind: 'inconvertible',
			text: 'The sucre’s gold standard suspended; exchange controls followed in April.',
			tier: 'B'
		},
		wiki(
			'Ecuadorian sucre',
			'Following the suspension of the gold standard on February 8, 1932, foreign exchange controls were adopted on April 30'
		)
	),
	event(
		{
			currency: 'X-EER',
			date: '1933',
			kind: 'devaluation',
			rate: 18.35,
			against: 'GBP',
			text: 'The kroon left the gold standard, devalued by 35%, and was pegged to sterling.',
			tier: 'B'
		},
		wiki(
			'Estonian kroon',
			'During the Great Depression in 1933, the kroon went off the gold standard, devalued 35% and obtained a currency peg with sterling at £1 stg = 18.35 KR.'
		)
	),
	event(
		{
			currency: 'X-LVT',
			date: '1936-09-28',
			kind: 'peg',
			rate: 25.22,
			against: 'GBP',
			text: 'The lats moved from gold to a peg to sterling.',
			tier: 'B'
		},
		wiki(
			'Latvian lats',
			'The lats was pegged against the gold standard from its introduction until 28 September 1936, when it was pegged against the British pound sterling  at a rate of 1 £ = 25,22'
		)
	),
	event(
		{
			currency: 'X-ROE',
			date: '1929-02-07',
			kind: 'peg',
			rate: 167.2,
			against: 'USD',
			text: 'The leu pegged to the US dollar.',
			tier: 'B'
		},
		wiki('Romanian leu', 'The exchange rate was pegged at 167.20 lei to US$1 on 7 February 1929')
	),
	event(
		{
			currency: 'ECS',
			date: '1940-06-04',
			kind: 'devaluation',
			rate: 14.77,
			against: 'USD',
			text: 'The sucre devalued, and exchange controls returned.',
			tier: 'B'
		},
		wiki(
			'Ecuadorian sucre',
			'On June 4, 1940, the sucre was finally devalued to 14.77 sucre per USD, and controls were put back in place.'
		)
	),
	event(
		{
			currency: 'HTG',
			date: '1919-04-12',
			kind: 'peg',
			rate: 5,
			against: 'USD',
			text: 'The gourde made exchangeable at 5 to the US dollar.',
			tier: 'A'
		},
		FIVE_GOURDES
	),
	event(
		{
			currency: 'PYG',
			date: '1960',
			kind: 'peg',
			rate: 126,
			against: 'USD',
			text: 'The guaraní pegged at 126 to the US dollar, until 1985.',
			tier: 'B'
		},
		wiki(
			'Paraguayan guaraní',
			'Between 1960 and 1985, the guaraní was pegged to the United States dollar at ₲126 = US$1.'
		)
	),
	event(
		{
			currency: 'NPR',
			date: '1960',
			kind: 'peg',
			rate: 1.6,
			against: 'INR',
			text: 'A hard peg of 1.60 Nepalese rupees to the Indian rupee.',
			tier: 'B'
		},
		wiki('Nepalese rupee', 'A hard peg of रु1.60 = ₹1 was instituted in 1960')
	),
	event(
		{
			currency: 'TND',
			date: '1964',
			kind: 'devaluation',
			rate: 0.5263157894736842,
			against: 'USD',
			text: 'The dinar devalued against the US dollar.',
			tier: 'B'
		},
		wiki(
			'Tunisian dinar',
			'Instead a peg to the United States dollar of 1 dinar = US$2.38 was established which was maintained until 1964, when the dinar devalued to 1 dinar = $1.90.'
		)
	),
	event(
		{
			currency: 'NPR',
			date: '1966-06-06',
			kind: 'revaluation',
			rate: 1.0155,
			against: 'INR',
			text: 'The Nepalese rupee revalued against the Indian rupee, as India devalued.',
			tier: 'B'
		},
		wiki(
			'Nepalese rupee',
			'which was revalued to रु1.0155 = ₹1 when the Indian rupee was sharply devalued on 6 June 1966.'
		)
	),
	event(
		{
			currency: 'ANG',
			date: '1971',
			kind: 'peg',
			rate: 1.79,
			against: 'USD',
			text: 'The Netherlands Antillean guilder’s peg to the US dollar adjusted.',
			tier: 'B'
		},
		wiki(
			'Netherlands Antillean guilder',
			'The peg was adjusted to 1.79 guilders = 1 dollar in 1971.'
		)
	),
	event(
		{
			currency: 'ZMK',
			date: '1971',
			kind: 'peg',
			text: 'The kwacha’s ties to sterling broken, and the kwacha pegged to the US dollar.',
			tier: 'B'
		},
		wiki(
			'Zambian kwacha',
			"after the devaluation of the US dollar on August 15, 1971, Zambia broke all its currency's ties to the British monetary unit, and pegged the kwacha to the American monetary unit."
		)
	),
	event(
		{
			currency: 'LYD',
			date: '1973',
			kind: 'peg',
			rate: 0.29679,
			against: 'USD',
			text: 'The dinar pegged to the US dollar, in February, until 1986.',
			tier: 'B'
		},
		wiki(
			'Libyan dinar',
			'In February 1973, the dinar was pegged to the US dollar at a rate of 0.29679 dinar per dollar (LD 1 = US$3.37), which was maintained until 1986.'
		)
	),
	event(
		{
			currency: 'BSD',
			date: '1973',
			kind: 'peg',
			rate: 1,
			against: 'USD',
			text: 'The Bahamian dollar pegged one to one to the US dollar.',
			tier: 'B'
		},
		wiki(
			'Bahamian dollar',
			'In 1973, the Bahamian government re-established the parity between the two currencies, and the Bahamian dollar has been pegged to US dollar on a one-to-one exchange rate ever since.'
		)
	),
	event(
		{
			currency: 'BBD',
			date: '1975-07-05',
			kind: 'peg',
			text: 'The Barbados dollar pegged to the US dollar.',
			tier: 'B'
		},
		wiki(
			'Barbadian dollar',
			'Since 5 July 1975, the Barbados dollar has been pegged to the US dollar.'
		)
	),
	event(
		{
			currency: 'XCD',
			date: '1976-07-07',
			kind: 'peg',
			rate: 2.7,
			against: 'USD',
			text: 'The East Caribbean dollar pegged to the US dollar.',
			tier: 'B'
		},
		wiki(
			'Eastern Caribbean dollar',
			'It has been pegged to the United States dollar since 7 July 1976, at the exchange rate of US$1 = EC$2.70.'
		)
	),
	event(
		{
			currency: 'AED',
			date: '1978-01-28',
			kind: 'peg',
			text: 'The dirham pegged to the IMF’s special drawing rights.',
			tier: 'B'
		},
		wiki(
			'United Arab Emirates dirham',
			"On 28 January 1978, the dirham was officially pegged to the IMF's special drawing rights (SDRs)."
		)
	),
	event(
		{
			currency: 'GHC',
			date: '1978',
			kind: 'float',
			text: 'The cedi floats.',
			tier: 'B'
		},
		wiki('Ghanaian cedi', 'before the currency was floated in 1978.')
	),
	event(
		{
			currency: 'BWP',
			date: '1980',
			kind: 'peg',
			text: 'The pula pegged to a basket of the rand and the IMF’s special drawing rights, from June.',
			tier: 'B'
		},
		wiki(
			'Botswana pula',
			"Since June 1980, it has been pegged to a basket of currencies that reflects the country's trading patterns, comprising the South African rand and the International Monetary Fund's special drawing rights."
		)
	),
	event(
		{
			currency: 'BHD',
			date: '1980',
			kind: 'peg',
			text: 'The dinar pegged to the IMF’s special drawing rights, in December.',
			tier: 'B'
		},
		wiki(
			'Bahraini dinar',
			"In December 1980, the dinar was officially pegged to the IMF's special drawing rights (SDRs)."
		)
	),
	event(
		{
			currency: 'ECS',
			date: '1983',
			kind: 'devaluation',
			rate: 42,
			against: 'USD',
			text: 'The sucre devalued, and a crawling peg adopted.',
			tier: 'B'
		},
		wiki(
			'Ecuadorian sucre',
			'dollar until 1983, when it was devalued to 42 per USD and a crawling peg was adopted.'
		)
	),
	event(
		{
			currency: 'OMR',
			date: '1986',
			kind: 'devaluation',
			rate: 0.38449707782220854,
			against: 'USD',
			text: 'The rial devalued by about 9% against the US dollar.',
			tier: 'B'
		},
		wiki(
			'Omani rial',
			'a rate that would continue until 1986, when it was devalued by about 9% to 1 Omani rial = US$2.6008.'
		)
	),
	event(
		{
			currency: 'LYD',
			date: '1986-03-18',
			kind: 'peg',
			text: 'The dinar’s peg moved to the IMF’s special drawing rights.',
			tier: 'B'
		},
		wiki(
			'Libyan dinar',
			'The peg was switched to the special drawing rights on 18 March 1986, with 1 dinar = 2.80 SDRs.'
		)
	),
	event(
		{
			currency: 'HTG',
			date: '1989',
			kind: 'float',
			text: 'The gourde’s peg abandoned: it floats.',
			tier: 'B'
		},
		wiki(
			'Haitian gourde',
			'However this peg was also abandoned in 1989, and the currency now floats.'
		)
	),
	event(
		{
			currency: 'HNL',
			date: '1990',
			kind: 'devaluation',
			text: 'The lempira devalued in March, from 2 to the US dollar.',
			tier: 'B'
		},
		wiki(
			'Honduran lempira',
			'Until the March 1990 devaluation, the official exchange rate was two lempiras to the United States dollar'
		)
	),
	event(
		{
			currency: 'ETB',
			date: '1992-10-01',
			kind: 'devaluation',
			rate: 5,
			against: 'USD',
			text: 'The birr devalued against the US dollar.',
			tier: 'B'
		},
		wiki(
			'Ethiopian birr',
			'On 1 October 1992, the Transitional Government of Ethiopia devalued the birr from 2.07 to 5 per U.S.'
		)
	),
	event(
		{
			currency: 'TTD',
			date: '1993',
			kind: 'float',
			text: 'The Trinidad and Tobago dollar moved from a fixed rate to a managed float.',
			tier: 'B'
		},
		wiki(
			'Trinidad and Tobago dollar',
			'the dollar was switched from a fixed rate to a managed float regime on Easter Weekend, 1993.'
		)
	),
	event(
		{
			currency: 'LTL',
			date: '1994-04-01',
			kind: 'peg',
			text: 'The litas pegged to the US dollar, until February 2002.',
			tier: 'B'
		},
		wiki(
			'Lithuanian litas',
			'From 1 April 1994 to 1 February 2002, the litas was pegged to the U.S.'
		)
	),
	event(
		{
			currency: 'NPR',
			date: '1994',
			kind: 'peg',
			rate: 1.6,
			against: 'INR',
			text: 'The Nepalese rupee pegged at 1.60 to the Indian rupee, from 1.45.',
			tier: 'B'
		},
		wiki(
			'Nepalese rupee',
			'Since 1994, it has been officially pegged to the Indian rupee at a rate of रु1.60 = ₹1, having previously been pegged at रु1.45 = ₹1.'
		)
	),
	event(
		{
			currency: 'MXN',
			date: '1994-12-20',
			kind: 'devaluation',
			text: 'The peso devalued by 13 to 15%, starting the Mexican peso crisis.',
			tier: 'B'
		},
		wiki(
			'Mexican peso crisis',
			"On December 20, 1994, nineteen days after his inauguration, President Ernesto Zedillo announced the Mexican central bank's devaluation of the peso between 13% and 15%."
		)
	),
	event(
		{
			currency: 'BGL',
			date: '1997',
			kind: 'peg',
			rate: 1000,
			against: 'DEM',
			text: 'The lev pegged to the Deutsche Mark under a currency board.',
			tier: 'B'
		},
		wiki(
			'Bulgarian lev',
			'In order to change this, in 1997, the lev was pegged to the Deutsche Mark, with 1,000 leva equal to 1 DM'
		)
	),
	event(
		{
			currency: 'AED',
			date: '1997',
			kind: 'peg',
			rate: 3.6725,
			against: 'USD',
			text: 'The dirham pegged to the US dollar, in November.',
			tier: 'B'
		},
		wiki(
			'United Arab Emirates dirham',
			'Since November 1997, the dirham has been pegged to the US dollar at a rate of US$1 = Dhs 3.6725'
		)
	),
	event(
		{
			currency: 'LBP',
			date: '1997',
			kind: 'peg',
			rate: 1507.5,
			against: 'USD',
			text: 'The Lebanese pound fixed at 1,507.50 to the US dollar, from December, until January 2023.',
			tier: 'B'
		},
		wiki(
			'Lebanese pound',
			'From December 1997 through January 2023, the exchange rate was fixed at LL 1,507.50 per US dollar.'
		)
	),
	event(
		{
			currency: 'UAH',
			date: '2000',
			kind: 'devaluation',
			rate: 5.6,
			against: 'USD',
			text: 'The hryvnia devalued, in February, after the Asian financial crisis.',
			tier: 'B'
		},
		wiki(
			'Ukrainian hryvnia',
			'Following the 1997 Asian financial crisis, the currency was devalued to UAH 5.6 = USD 1.00 in February 2000.'
		)
	),
	event(
		{
			currency: 'LTL',
			date: '2002-02-02',
			kind: 'peg',
			rate: 3.4528,
			against: 'EUR',
			text: 'The litas’ peg moved from the US dollar to the euro.',
			tier: 'B'
		},
		wiki(
			'Lithuanian litas',
			'On 2 February 2002, the litas was pegged to the euro at a rate of 3.4528 to 1'
		)
	),
	event(
		{
			currency: 'UYU',
			date: '2002',
			kind: 'float',
			text: 'The peso floats again after a banking crisis, and loses almost half its value in weeks.',
			tier: 'B'
		},
		wiki(
			'Uruguayan peso',
			'In 2002, after a banking crisis and amid a huge budget deficit, the currency was again allowed to float, losing almost 50% of its value in a couple of weeks'
		)
	),
	event(
		{
			currency: 'LYD',
			date: '2002',
			kind: 'devaluation',
			rate: 1.2987012987012987,
			against: 'USD',
			text: 'The dinar devalued by half.',
			tier: 'B'
		},
		wiki('Libyan dinar', 'The dinar was devalued by 50% to US$0.77 in 2002.')
	),
	event(
		{
			currency: 'EEK',
			date: '2004-06-28',
			kind: 'peg',
			rate: 15.6466,
			against: 'EUR',
			text: 'The kroon entered ERM II, its central parity to the euro revalued by less than 0.001%.',
			tier: 'B'
		},
		wiki(
			'Estonian kroon',
			'On 28 June 2004, as Estonia joined the ERM II-system, the central parity of the Estonian kroon was revalued (by less than 0.001%) to 15.6466 KR per euro.'
		)
	),
	event(
		{
			currency: 'SCR',
			date: '2008',
			kind: 'devaluation',
			rate: 14.24,
			against: 'USD',
			text: 'The rupee devalued, in November.',
			tier: 'B'
		},
		wiki(
			'Seychellois rupee',
			'In November 2008, the Seychellois rupee was devalued to R14.24 per U.S.'
		)
	),
	event(
		{
			currency: 'VND',
			date: '2010-02-11',
			kind: 'devaluation',
			rate: 18544,
			against: 'USD',
			text: 'The dong devalued by 3.25%.',
			tier: 'B'
		},
		wiki(
			'Vietnamese đồng',
			'On 11 February 2010, the State Bank of Vietnam (SBV) adjusted the interbank exchange rate between the Vietnamese dong (VND) and the US dollar (USD) to 18,544 VND/USD, a devaluation of 3.25% from the previous rate of 17,941 VND/USD.'
		)
	),
	event(
		{
			currency: 'VND',
			date: '2010-08-17',
			kind: 'devaluation',
			rate: 18932,
			against: 'USD',
			text: 'The dong devalued by 2.04%.',
			tier: 'B'
		},
		wiki(
			'Vietnamese đồng',
			'17 August 2010, The SBV further devalued the VND by 2.04% to 18,932 VND/USD'
		)
	),
	event(
		{
			currency: 'VEF',
			date: '2011-01-04',
			kind: 'peg',
			rate: 4.3,
			against: 'USD',
			text: 'The bolívar fuerte unified at 4.30 to the US dollar.',
			tier: 'B'
		},
		wiki(
			'Venezuelan bolívar',
			'On 4 January 2011, the fixed exchange rate became Bs.F 4.30 for US$1.00 for both sides of the economy.'
		)
	),
	event(
		{
			currency: 'BYR',
			date: '2011-10-20',
			kind: 'float',
			rate: 8680,
			against: 'USD',
			text: 'The rouble floated fully, and fell 42%.',
			tier: 'B'
		},
		wiki(
			'Belarusian ruble',
			'On 20 October 2011, the exchange rate of the ruble dropped 42% (from Rbl 5,712 to Rbl 8,680 per US$) when it was fully floated following demands to do so by Russia and the IMF.'
		)
	),
	event(
		{
			currency: 'MWK',
			date: '2012',
			kind: 'devaluation',
			text: 'The kwacha devalued by 34%, in May, and unpegged from the US dollar.',
			tier: 'B'
		},
		wiki(
			'Malawian kwacha',
			'In May 2012, the Reserve Bank of Malawi devalued the kwacha by 34% and unpegged it from the United States dollar.'
		)
	),
	event(
		{
			currency: 'VEF',
			date: '2013-02-13',
			kind: 'devaluation',
			rate: 6.3,
			against: 'USD',
			text: 'The bolívar fuerte devalued.',
			tier: 'B'
		},
		wiki(
			'Venezuelan bolívar',
			'On 13 February 2013 the hard bolívar was devalued to Bs.F 6.30 per US$1 in an attempt to counter budget deficits.'
		)
	),
	event(
		{
			currency: 'BYR',
			date: '2015',
			kind: 'devaluation',
			text: 'The rouble devalued by 23% against the US dollar, in January.',
			tier: 'B'
		},
		wiki(
			'Belarusian ruble',
			'In January 2015, the National Bank of the Republic of Belarus devalued its currency by 23% against the US dollar'
		)
	),
	event(
		{
			currency: 'VEF',
			date: '2016-02-18',
			kind: 'devaluation',
			rate: 10,
			against: 'USD',
			text: 'The bolívar fuerte’s official rate devalued by 37%.',
			tier: 'B'
		},
		wiki(
			'Venezuelan bolívar',
			'On 18 February 2016, Nicolás Maduro used his newly granted economic powers to devalue the official exchange rate of the hard bolívar from Bs.F 6.30 per US$1 to Bs.F 10 per US$1, which was a 37% depreciation against the US dollar.'
		)
	),
	event(
		{
			currency: 'VEF',
			date: '2018-02-05',
			kind: 'devaluation',
			rate: 25000,
			against: 'USD',
			text: 'The bolívar fuerte devalued to 25,000 to the US dollar.',
			tier: 'B'
		},
		wiki(
			'Venezuelan bolívar',
			'On February 5, 2018, the Central Bank of Venezuela announced a 99.6% [sic] devaluation, with the exchange rate going to Bs.F 25,000 per US$.'
		)
	),
	event(
		{
			currency: 'LYD',
			date: '2021-01-03',
			kind: 'devaluation',
			rate: 4.48,
			against: 'USD',
			text: 'The dinar devalued, unifying the official and black market rates.',
			tier: 'B'
		},
		wiki(
			'Libyan dinar',
			'On 3 January 2021, the dinar was devalued to US$1 = LD 4.48 for all transactions following exchange rate unification'
		)
	),
	event(
		{
			currency: 'SDG',
			date: '2021-02-23',
			kind: 'devaluation',
			rate: 375.08,
			against: 'USD',
			text: 'The pound devalued, from a fixed 55 to the US dollar, closing the gap with the black market.',
			tier: 'B'
		},
		wiki(
			'Sudanese pound',
			'The Sudanese pound was devalued on 23 February 2021, with the official (indicative) exchange rate set to LS 375.08 per US dollar (from the previous fixed rate of LS 55)'
		)
	),
	event(
		{
			currency: 'UAH',
			date: '2022-07-21',
			kind: 'devaluation',
			rate: 36.5686,
			against: 'USD',
			text: 'The hryvnia devalued to match the black market.',
			tier: 'B'
		},
		wiki(
			'Ukrainian hryvnia',
			'On 21 July 2022, it was devalued to ₴36.5686 per US dollar, to bring it into alignment with the black market.'
		)
	),
	event(
		{
			currency: 'LBP',
			date: '2023-02-01',
			kind: 'devaluation',
			rate: 15000,
			against: 'USD',
			text: 'The Lebanese pound’s official rate cut by 90%, the first change in 25 years.',
			tier: 'B'
		},
		wiki('Lebanese pound', [
			'On 1 February 2023, the Central Bank reset the currency peg at LL 15,000 per US dollar.',
			'On 1 February 2023, Lebanon lowered its official exchange rate for the first time in 25 years, reducing it by 90%.'
		])
	),
	event(
		{
			currency: 'NIO',
			date: '2024',
			kind: 'peg',
			rate: 36.6243,
			against: 'USD',
			text: 'The córdoba fixed at 36.6243 to the US dollar, from January.',
			tier: 'B'
		},
		wiki(
			'Nicaraguan córdoba',
			'Since January 2024 the Nicaraguan Central Bank has maintained a fixed exchange rate of 36.6243 córdobas to one US dollar.'
		)
	),
	event(
		{
			currency: 'BDT',
			date: '2024-05-08',
			kind: 'peg',
			rate: 117,
			against: 'USD',
			text: 'The taka placed in a crawling peg to the US dollar.',
			tier: 'B'
		},
		wiki(
			'Bangladeshi taka',
			'On 8 May 2024, the central bank placed the taka in a crawling peg to the US dollar, with a rate of 117 takas per US dollar.'
		)
	),
	event(
		{
			currency: 'DEM',
			date: '1961-03-06',
			kind: 'revaluation',
			rate: 4,
			against: 'USD',
			text: 'The Deutsche Mark revalued by 4.75%, to dampen the boom and the export surpluses.',
			tier: 'B'
		},
		doc('bpb-chronik-1961-03-06', [
			'DM-Aufwertung um 4,75 Prozent: Die Bundesregierung will damit die Hochkonjunktur mit ihren Preissteigerungen dämpfen und die Exportüberschüsse mit ihren hohen Devisenzuflüssen einschränken (Dollarparität DM 4 statt DM 4,20).'
		])
	),
	event(
		{
			currency: 'DEM',
			date: '1969-10-24',
			kind: 'revaluation',
			rate: 3.66,
			against: 'USD',
			text: 'The Deutsche Mark revalued by 8.5%, after a short float with the exchanges closed.',
			tier: 'B'
		},
		doc('bpb-chronik-1969-10-24', [
			'DM-Aufwertung um 8,5 Prozent durch die sozialliberale Bundesregierung (Dollarparität: 3,66 statt 4 DM).',
			'Vorübergehend waren die Devisenbörsen geschlossen und die DM-Wechselkurse freigegeben worden (Floating), um Devisenspekulationen vorzubeugen.'
		])
	),
	event(
		{
			currency: 'DEM',
			date: '1971-12-17',
			kind: 'revaluation',
			text: 'The Deutsche Mark revalued again: by 13.8% against the US dollar, 4.6% against gold.',
			tier: 'B'
		},
		doc(
			'bpb-chronik-1969-10-24',
			'Am 17. 12. 1971 wird die DM erneut aufgewertet. Ihr Wert steigt, bezogen auf den US-Dollar, um 13,8 Prozent (Gold: 4,6 Prozent).'
		)
	),
	event(
		{
			currency: 'BEF',
			date: '1926',
			kind: 'peg',
			rate: 175,
			against: 'GBP',
			text: 'The Belgian franc stabilised: the belga, of 5 francs, tied to sterling and so to gold.',
			tier: 'B'
		},
		wiki(
			'Belgian franc',
			'The Belga was tied to sterling at a rate of 35 belgas (175 francs) = £1 stg and was thus put on a gold standard of 1 Belga = 209.211 mg fine gold.'
		)
	),
	event(
		{
			currency: 'ITL',
			date: '1927',
			kind: 'peg',
			rate: 19,
			against: 'USD',
			text: 'The lira pegged to the US dollar, until 1934.',
			tier: 'B'
		},
		wiki(
			'Italian lira',
			'In 1927, the lira was pegged to the U.S. dollar at a rate of $1 = Lit 19. This rate lasted until 1934'
		)
	),
	event(
		{
			currency: 'X-FRR',
			date: '1928',
			kind: 'peg',
			text: 'The franc back on the gold standard, as the franc Poincaré, until 1936.',
			tier: 'B'
		},
		wiki('French franc', 'After a brief return to the gold standard between 1928 and 1936')
	),
	event(
		{
			currency: 'USD',
			date: '1934',
			kind: 'devaluation',
			rate: 35,
			against: 'XAU',
			text: 'The dollar devalued against gold: the statutory price of gold raised from $20.67 an ounce to $35, under the Gold Reserve Act.',
			tier: 'B'
		},
		wiki('Gold Reserve Act', [
			'changed the statutory price of gold from $20.67 per troy ounce to $35.',
			'Immediately following passage of the Act, the President revalued the price of gold to $35 per troy ounce.'
		])
	),
	event(
		{
			currency: 'X-FRR',
			date: '1936',
			kind: 'devaluation',
			text: 'France devalued the franc under the Tripartite Agreement with Britain and the United States.',
			tier: 'B'
		},
		wiki('Tripartite Agreement (1936)', 'France devalued its currency as part of the agreement.')
	),
	event(
		{
			currency: 'X-FRR',
			date: '1945',
			kind: 'peg',
			rate: 119.1,
			against: 'USD',
			text: 'The franc set at 480 to the pound, 119.1 to the US dollar.',
			tier: 'B'
		},
		wiki(
			'French franc',
			'Beginning in 1945 at a rate of 480 francs to the British pound (119.1 to the U.S. dollar)'
		)
	),
	event(
		{
			currency: 'X-FRR',
			date: '1949',
			kind: 'devaluation',
			rate: 350,
			against: 'USD',
			text: 'The franc at 350 to the US dollar, 980 to the pound.',
			tier: 'B'
		},
		wiki('French franc', 'by 1949 the rate was 980 to the pound (350 to the dollar).')
	),
	event(
		{
			currency: 'X-FRR',
			date: '1958',
			kind: 'devaluation',
			rate: 493.7,
			against: 'USD',
			text: 'The franc devalued again, after 1957, to 493.7 to the US dollar, before the new franc of 1960.',
			tier: 'B'
		},
		wiki(
			'French franc',
			'This was reduced further in 1957 and 1958, reaching 1382.3 to the pound (493.7 to the dollar'
		)
	),
	event(
		{
			currency: 'GBP',
			date: '1925',
			kind: 'peg',
			text: 'Sterling back on gold at its pre-war parity, as a gold bullion standard.',
			tier: 'B'
		},
		wiki(
			'Pound sterling',
			'a version of the gold standard was reintroduced in 1925, under which the currency was fixed to gold at its pre-war peg'
		)
	),
	event(
		{
			currency: 'X-AUP',
			date: '1925',
			kind: 'peg',
			text: 'The Australian pound back on gold, with sterling.',
			tier: 'B'
		},
		wiki('Australian pound', 'When it was returned to the gold standard in 1925')
	),
	event(
		{
			currency: 'X-ZAP',
			date: '1925',
			kind: 'peg',
			text: 'The South African pound back on gold, with sterling.',
			tier: 'B'
		},
		wiki(
			'Gold standard',
			'It was only in 1925, when Britain returned to the gold standard in conjunction with Australia and South Africa'
		)
	),
	event(
		{
			currency: 'ATS',
			date: '1976',
			kind: 'peg',
			text: 'The schilling tied to the Deutsche Mark, in July, after a basket of currencies from 1971.',
			tier: 'B'
		},
		wiki(
			'Austrian schilling',
			'Following the breakdown of the Bretton Woods system in 1971, the schilling was initially tied to a basket of currencies until July 1976, when it was coupled to the German mark.'
		)
	),
	event(
		{
			currency: 'AUD',
			date: '1967',
			kind: 'peg',
			rate: 0.8928571428571429,
			against: 'USD',
			text: 'The Australian dollar kept to the US dollar, at US$1.12, when sterling was devalued: no longer tied to sterling.',
			tier: 'B'
		},
		wiki(
			'Australian dollar',
			'In 1967, Australia did not follow the pound sterling devaluation and remained fixed to the U.S. dollar at A$1 = US$1.12 = 9s 4d sterling.'
		)
	),
	event(
		{
			currency: 'AUD',
			date: '1973-09-09',
			kind: 'revaluation',
			rate: 0.6722689075630253,
			against: 'USD',
			text: 'Revalued to US$1.4875.',
			tier: 'B'
		},
		wiki(
			'Australian dollar',
			'On 9 September 1973, the peg was adjusted to US$1.4875, the fluctuation limits being changed to US$1.485–US$1.490'
		)
	),
	event(
		{
			currency: 'AUD',
			date: '1983-12-09',
			kind: 'float',
			text: 'The Australian dollar floated, as announced on 9 December, in place of the managed rate.',
			tier: 'B'
		},
		wiki(
			'Australian dollar',
			'ended the managed exchange rate scheme in favour of a floating exchange rate set by supply and demand on international money markets. The decision was made on 8 December 1983 and announced on 9 December 1983.'
		)
	),
	event(
		{
			currency: 'JOD',
			date: '1995-10-23',
			kind: 'peg',
			rate: 0.709,
			against: 'USD',
			text: 'Pegged to the IMF’s SDR officially; in practice 0.709 to the US dollar.',
			tier: 'B'
		},
		wiki(
			'Jordanian dinar',
			"Since October 23, 1995, the dinar has officially been pegged to the IMF's special drawing rights (SDRs), while in practice it was fixed at 1 U.S. dollar = 0.709 dinar most of the time"
		)
	),
	event(
		{
			currency: 'SKK',
			date: '2005-11-28',
			kind: 'peg',
			rate: 38.455,
			against: 'EUR',
			text: 'Joined ERM II at 38.4550 to the euro, with a 15% band.',
			tier: 'B'
		},
		wiki(
			'Slovak koruna',
			'The koruna joined the ERM II on 28 November 2005 at the rate of € = 38.4550 Sk with a 15% band.'
		)
	),
	event(
		{
			currency: 'SKK',
			date: '2007-03-17',
			kind: 'revaluation',
			rate: 35.4424,
			against: 'EUR',
			text: 'Its ERM II central rate raised 8.5%, to 35.4424 to the euro.',
			tier: 'B'
		},
		wiki(
			'Slovak koruna',
			'On 17 March 2007, this rate was readjusted to 35.4424 Sk with the same band, an 8.5% increase in the value of the koruna.'
		)
	),
	event(
		{
			currency: 'SKK',
			date: '2008-05-28',
			kind: 'revaluation',
			rate: 33.8545,
			against: 'EUR',
			text: 'Its ERM II central rate raised again, to 33.8545 to the euro.',
			tier: 'B'
		},
		wiki(
			'Slovak koruna',
			'The central rate of koruna was then adjusted once more on 28 May 2008 to 33.8545 with no change in the band.'
		)
	),
	event(
		{
			currency: 'ISK',
			date: '2008-10-07',
			kind: 'peg',
			rate: 131,
			against: 'EUR',
			text: 'The central bank tried to peg the króna at 131 to the euro, in the banking crisis.',
			tier: 'B'
		},
		wiki(
			'Icelandic króna',
			'on 7 October 2008 the Icelandic Central Bank attempted to peg it at 131 against the euro.'
		)
	),
	event(
		{
			currency: 'ISK',
			date: '2008-10-08',
			kind: 'float',
			text: 'The peg of the day before given up.',
			tier: 'B'
		},
		wiki('Icelandic króna', 'This peg was abandoned the next day.')
	),
	event(
		{
			currency: 'SAR',
			date: '1986',
			kind: 'peg',
			rate: 3.75,
			against: 'USD',
			text: 'Pegged to the IMF’s SDR in June; in practice 3.75 to the US dollar.',
			tier: 'B'
		},
		wiki(
			'Saudi riyal',
			"In June 1986, the riyal was officially pegged to the IMF's special drawing rights (SDRs). In practice, it is fixed at 1 U.S. dollar = 3.75 riyals"
		)
	),
	event(
		{
			currency: 'SAR',
			date: '2003-01-01',
			kind: 'peg',
			rate: 3.75,
			against: 'USD',
			text: 'The rate of 3.75 to the US dollar made official.',
			tier: 'B'
		},
		wiki('Saudi riyal', 'This rate was made official on January 1, 2003.')
	),
	event(
		{
			currency: 'FIM',
			date: '1991',
			kind: 'peg',
			text: 'Pegged to the ECU, the European currency basket.',
			tier: 'B'
		},
		wiki('Finnish markka', 'In 1991, the markka was pegged to the currency basket ECU')
	),
	event(
		{
			currency: 'FIM',
			date: '1991',
			kind: 'devaluation',
			text: 'Devalued by 12%, two months after the ECU peg, which was given up.',
			tier: 'B'
		},
		wiki(
			'Finnish markka',
			'but the peg had to be withdrawn after two months with a devaluation of 12%.'
		)
	),
	event(
		{
			currency: 'FIM',
			date: '1992',
			kind: 'float',
			text: 'The markka floats.',
			tier: 'B'
		},
		wiki(
			'Finnish markka',
			"Inflation was low during the markka's independent existence as a floating currency (1992–1999)"
		)
	),
	event(
		{
			currency: 'FIM',
			date: '1996',
			kind: 'peg',
			text: 'The markka joined the European Exchange Rate Mechanism.',
			tier: 'B'
		},
		wiki('Finnish markka', 'The markka was added into the ERM system in 1996')
	),
	event(
		{
			currency: 'MXP',
			date: '1988',
			kind: 'peg',
			text: 'Fixed to the US dollar by the Bank of Mexico.',
			tier: 'B'
		},
		wiki(
			'Mexican peso crisis',
			"Mexico's central bank deviated from standard central banking policy when it fixed the peso to the dollar in 1988."
		)
	),
	event(
		{
			currency: 'LTL',
			date: '2004-06-28',
			kind: 'peg',
			text: 'The litas joined ERM II, ahead of the euro.',
			tier: 'B'
		},
		wiki(
			'European Exchange Rate Mechanism',
			'The Estonian kroon, Lithuanian litas, and Slovenian tolar were included in the ERM II on 28 June 2004'
		)
	),
	event(
		{
			currency: 'SIT',
			date: '2004-06-28',
			kind: 'peg',
			text: 'The tolar joined ERM II, ahead of the euro.',
			tier: 'B'
		},
		wiki(
			'European Exchange Rate Mechanism',
			'The Estonian kroon, Lithuanian litas, and Slovenian tolar were included in the ERM II on 28 June 2004'
		)
	),
	event(
		{
			currency: 'CYP',
			date: '2005-05-02',
			kind: 'peg',
			text: 'The Cypriot pound joined ERM II, ahead of the euro.',
			tier: 'B'
		},
		wiki(
			'European Exchange Rate Mechanism',
			'the Cypriot pound, the Latvian lats and the Maltese lira on 2 May 2005'
		)
	),
	event(
		{
			currency: 'LVL',
			date: '2005-05-02',
			kind: 'peg',
			text: 'The lats joined ERM II, ahead of the euro.',
			tier: 'B'
		},
		wiki(
			'European Exchange Rate Mechanism',
			'the Cypriot pound, the Latvian lats and the Maltese lira on 2 May 2005'
		)
	),
	event(
		{
			currency: 'MTL',
			date: '2005-05-02',
			kind: 'peg',
			text: 'The Maltese lira joined ERM II, ahead of the euro.',
			tier: 'B'
		},
		wiki(
			'European Exchange Rate Mechanism',
			'the Cypriot pound, the Latvian lats and the Maltese lira on 2 May 2005'
		)
	),
	event(
		{
			currency: 'BGN',
			date: '2020-07-10',
			kind: 'peg',
			text: 'The lev included in ERM II, ahead of the euro.',
			tier: 'B'
		},
		wiki(
			'European Exchange Rate Mechanism',
			'On 10 July 2020 it was announced that the Bulgarian lev (which had joined the EU on 1 January 2007) and Croatian kuna (which had joined the EU on 1 July 2013) would be included in the ERM II.'
		)
	),
	event(
		{
			currency: 'HRK',
			date: '2020-07-10',
			kind: 'peg',
			text: 'The kuna included in ERM II, ahead of the euro.',
			tier: 'B'
		},
		wiki(
			'European Exchange Rate Mechanism',
			'On 10 July 2020 it was announced that the Bulgarian lev (which had joined the EU on 1 January 2007) and Croatian kuna (which had joined the EU on 1 July 2013) would be included in the ERM II.'
		)
	),
	event(
		{
			currency: 'ARS',
			date: '2023-08-14',
			kind: 'devaluation',
			rate: 350,
			against: 'USD',
			text: 'The official rate fixed at 350 to the US dollar; the free market gave 665.',
			tier: 'B'
		},
		wiki(
			'Argentine peso',
			'On 14 August 2023, the official exchange rate was fixed at ARS$350 to one US dollar'
		)
	),
	event(
		{
			currency: 'ARS',
			date: '2023-11-15',
			kind: 'peg',
			text: 'The crawling peg restored.',
			tier: 'B'
		},
		wiki('Argentine peso', 'On 15 November 2023, the crawling peg was restored.')
	),
	event(
		{
			currency: 'ARS',
			date: '2025-04-14',
			kind: 'float',
			text: 'Floats within a band of 1,000 to 1,400 to the US dollar, under an IMF agreement.',
			tier: 'B'
		},
		wiki(
			'Argentine peso',
			'From 14 April 2025 on, the official peso is set to freely float within a currency band of 1,000 to 1,400 pesos per dollar'
		)
	),
	event(
		{
			currency: 'KZT',
			date: '2013-09-02',
			kind: 'peg',
			text: 'Pegged to the US dollar and the Russian rouble, in place of a managed float.',
			tier: 'B'
		},
		wiki(
			'Kazakhstani tenge',
			'On 2 September 2013, the National Bank of Kazakhstan moved the tenge from a managed float and pegged it to the US dollar and the Russian ruble.'
		)
	),
	event(
		{
			currency: 'UAH',
			date: '2014-02-07',
			kind: 'float',
			text: 'The hryvnia floats, to meet the IMF’s terms.',
			tier: 'B'
		},
		wiki(
			'Ukrainian hryvnia',
			'As from 7 February 2014, following political instability in Ukraine, the National Bank of Ukraine changed the hryvnia into a fluctuating/floating currency'
		)
	),
	event(
		{
			currency: 'IQD',
			date: '2020-12-19',
			kind: 'devaluation',
			text: 'Devalued by 24%, with oil revenue down.',
			tier: 'B'
		},
		wiki('Iraqi dinar', "On 19 December 2020, Iraq's Central Bank devalued the dinar by 24%")
	),
	event(
		{
			currency: 'NGN',
			date: '1993',
			kind: 'peg',
			text: 'Pegged to the US dollar, until 1998.',
			tier: 'B'
		},
		wiki('Nigerian naira', 'The naira was pegged to the US$ between 1993 and 1998.')
	),
	event(
		{
			currency: 'NGN',
			date: '2015',
			kind: 'peg',
			rate: 197,
			against: 'USD',
			text: 'Pegged at 197 to the US dollar, from March.',
			tier: 'B'
		},
		wiki(
			'Nigerian naira',
			'after being pegged at ₦197 to US$1 for more than a year (since March 2015)'
		)
	),
	event(
		{
			currency: 'GHC',
			date: '1990',
			kind: 'float',
			text: 'The cedi floats, after years of gradual devaluation.',
			tier: 'B'
		},
		wiki(
			'Ghanaian cedi',
			'This process ended in 1990 with a free float of the cedi against foreign currencies.'
		)
	),
	event(
		{
			currency: 'VND',
			date: '2009',
			kind: 'devaluation',
			text: 'Devalued by 5%, in November.',
			tier: 'B'
		},
		wiki(
			'Vietnamese đồng',
			'In November 2009, the Vietnamese government decided to devalue the Vietnamese dong by 5%'
		)
	),
	event(
		{
			currency: 'X-SYL',
			date: '2007',
			kind: 'peg',
			text: 'Pegged to the IMF’s SDR, in July.',
			tier: 'B'
		},
		wiki(
			'Syrian pound',
			'In July 2007, the currency was pegged to the IMF SDR (Special Drawing Rights).'
		)
	)
];

/** Oldest first. */
const keyOf = (e: { currency: string; date: string; kind: string }) =>
	`${e.currency} ${e.date} ${e.kind}`;

/** The official sources, one entry for each publisher; an event's citation names the volume and page. */
const OFFICIAL_SOURCES: Record<string, Source> = {
	imf: {
		id: 'event-imf',
		name: 'International Monetary Fund, Annual Reports, 1947–1980, Annual Reports on Exchange Arrangements and Exchange Restrictions, 1981–1999 and 2012–2016, country reports since 2000, and press releases of September 1949',
		url: 'https://www.imf.org/external/pubs/ft/ar/archive/',
		ref: {
			type: 'report',
			author: 'International Monetary Fund',
			date: '1947',
			title: 'Annual report',
			detail:
				'fiscal years 1947–1980; and Annual Report on Exchange Arrangements and Exchange Restrictions, 1981–1999 and 2012–2016; and country reports since 2000',
			url: 'https://www.imf.org/external/pubs/ft/ar/archive/'
		}
	},
	'fed-bms': {
		id: 'event-fed-bms',
		name: 'Board of Governors of the Federal Reserve System, Banking and Monetary Statistics, 1914–1941 and 1941–1970',
		url: 'https://fraser.stlouisfed.org/title/banking-monetary-statistics-1941-1970-41',
		ref: {
			type: 'book',
			author: 'Board of Governors of the Federal Reserve System',
			date: '1976',
			title: 'Banking and monetary statistics, 1941–1970',
			detail: 'and its 1914–1941 volume (1943)',
			url: 'https://fraser.stlouisfed.org/title/banking-monetary-statistics-1941-1970-41'
		}
	},
	mof: {
		id: 'event-mof-japan',
		name: 'Ministry of Finance, Japan, Japanese fiscal and monetary policy, 1972–1990',
		url: 'https://www.mof.go.jp/english/pri/publication/policy_1972-1990/Chapter1-3.pdf',
		ref: {
			type: 'report',
			author: 'Ministry of Finance, Japan, Policy Research Institute',
			title: 'Japanese fiscal and monetary policy, 1972–1990',
			detail: 'chapter 1.3',
			url: 'https://www.mof.go.jp/english/pri/publication/policy_1972-1990/Chapter1-3.pdf'
		}
	},
	bundesbank: {
		id: 'event-bundesbank',
		name: 'Deutsche Bundesbank, Metadata on the Exchange rate statistics (each country’s exchange-rate arrangement as the IMF classed it)',
		url: BOOKS['bundesbank-metadata'].url,
		ref: {
			type: 'report',
			author: 'Deutsche Bundesbank',
			date: '2025',
			title: 'Metadata on the exchange rate statistics',
			url: BOOKS['bundesbank-metadata'].url
		}
	},
	releases: {
		id: 'event-central-banks',
		name: 'Documents on single changes: central banks’ and governments’ releases, laws and histories, the BIS’s annual reports, and a few studies (each event names its own)',
		url: 'https://www.bis.org/cbanks.htm',
		ref: {
			type: 'webpage',
			title:
				'Documents on single changes: central banks’ and governments’ releases, laws and histories, the BIS’s annual reports, and a few studies',
			detail: 'each event names and links its own; the central banks’ sites are listed by the BIS',
			url: 'https://www.bis.org/cbanks.htm',
			retrieved: '2026-12-18'
		}
	},
	worldBank: {
		id: 'event-world-bank',
		name: 'World Bank, country and project documents (each event names its own)',
		url: 'https://documents.worldbank.org/',
		ref: {
			type: 'webpage',
			author: 'World Bank',
			title: 'Documents and reports',
			url: 'https://documents.worldbank.org/',
			retrieved: '2026-12-18'
		}
	},
	schuler: {
		id: 'event-schuler',
		name: 'Schuler, K., Tables of modern monetary history: Africa and Asia (2005, work in progress)',
		url: DOCS['schuler-africa-2005']!.url,
		ref: {
			type: 'webpage',
			author: 'Schuler, K.',
			date: '2005',
			title: 'Tables of modern monetary history: Africa; Asia',
			detail: '3rd version, work in progress; read in the Wayback Machine',
			url: DOCS['schuler-africa-2005']!.url,
			retrieved: '2026-12-19'
		}
	},
	nbs: {
		id: 'event-nbs-official',
		name: 'National Bank of Serbia, official exchange rates 1990–2001',
		url: DOCS['nbs-official-1990-2001']!.url,
		ref: {
			type: 'report',
			author: 'National Bank of Serbia',
			title: 'Званични курсеви 1990–2001',
			detail: 'official rates of the Deutsche Mark and the US dollar by the day each took effect',
			url: DOCS['nbs-official-1990-2001']!.url,
			retrieved: '2026-12-24'
		}
	},
	motta: {
		id: 'event-motta-1893',
		name: 'Motta, Documenti visconteo-sforzeschi per la storia della zecca di Milano (1893)',
		url: DOCS['itwikisource-motta-1893']!.url,
		ref: {
			type: 'article',
			author: 'Motta, E.',
			date: '1893',
			title: 'Documenti visconteo-sforzeschi per la storia della zecca di Milano',
			container: 'Rivista italiana di numismatica',
			url: DOCS['itwikisource-motta-1893']!.url,
			retrieved: '2026-12-24'
		}
	},
	ligne: {
		id: 'event-gridario-ligne-1678',
		name: 'Edicts of the prince de Ligne, governor of Milan (1678)',
		url: BOOKS['gridario-ligne-1678'].url,
		ref: {
			type: 'book',
			author: 'State of Milan',
			date: '1678',
			title: 'Gridario dell’eccellentissimo signor Claudio Lamoraldo principe de Ligne',
			url: BOOKS['gridario-ligne-1678'].url,
			retrieved: '2026-12-24'
		}
	},
	osuna: {
		id: 'event-gridario-osuna-1672',
		name: 'Edicts of the duke of Osuna, governor of Milan (1672)',
		url: BOOKS['gridario-osuna-1672'].url,
		ref: {
			type: 'book',
			author: 'State of Milan',
			date: '1672',
			title: 'Gridario dell’eccellentissimo signor Don Gaspar Tellez Giron duca d’Ossuna',
			url: BOOKS['gridario-osuna-1672'].url,
			retrieved: '2026-12-25'
		}
	},
	mulazzani: {
		id: 'event-mulazzani-1888',
		name: 'Mulazzani, Studii economici sulle monete di Milano (1888)',
		url: DOCS['itwikisource-mulazzani-1888']!.url,
		ref: {
			type: 'article',
			author: 'Mulazzani, G.',
			date: '1888',
			title: 'Studii economici sulle monete di Milano',
			container: 'Rivista italiana di numismatica',
			url: DOCS['itwikisource-mulazzani-1888']!.url,
			retrieved: '2026-12-24'
		}
	},
	infobiro: {
		id: 'event-infobiro',
		name: 'Infobiro, Mediacentar Sarajevo: the wartime press',
		url: 'https://www.infobiro.ba/',
		ref: {
			type: 'webpage',
			author: 'Mediacentar Sarajevo',
			title: 'Infobiro: digital archive of the press',
			detail: 'Male ratne novine and Front slobode, 1992–93; each event names its own',
			url: 'https://www.infobiro.ba/',
			retrieved: '2026-12-25'
		}
	},
	league: {
		id: 'event-league',
		name: 'League of Nations, Statistical Year-Books 1929 to 1942/44',
		url: 'https://deriv.nls.uk/dcn23/1912/5386/191253860.23.pdf',
		ref: {
			type: 'book',
			author: 'League of Nations',
			date: '1935',
			title: 'Statistical year-book of the League of Nations',
			detail: 'the editions from 1929 to 1942/44; each event names its own',
			url: 'https://deriv.nls.uk/dcn23/1912/5386/191253860.23.pdf'
		}
	}
};
const officialSource = (cite: Citation): string => {
	if (cite.article) return 'wikipedia';
	const id = cite.doc ?? cite.book ?? '';
	if (id.startsWith('wikipedia-') || /^[a-z]{2}wiki-/.test(id)) return 'wikipedia';
	if (id.startsWith('itwikisource-motta-')) return OFFICIAL_SOURCES.motta!.id;
	if (id.startsWith('infobiro-')) return OFFICIAL_SOURCES.infobiro!.id;
	if (id === 'gridario-ligne-1678') return OFFICIAL_SOURCES.ligne!.id;
	if (id === 'gridario-osuna-1672') return OFFICIAL_SOURCES.osuna!.id;
	if (id === 'itwikisource-mulazzani-1888') return OFFICIAL_SOURCES.mulazzani!.id;
	if (
		[
			'arnold-1937',
			'conant-1915',
			'feliu-1991',
			'mateos-royo-2011',
			'metz-1991',
			'shaw-1895',
			'volpi-2019'
		].includes(id)
	)
		return `event-${id}`;
	if (id === 'kursna-yu') return 'nby-lists';
	if (id === 'nbs-official-1990-2001') return OFFICIAL_SOURCES.nbs!.id;
	if (id === 'mof-policy-1972') return OFFICIAL_SOURCES.mof!.id;
	if (id.startsWith('bundesbank-metadata')) return OFFICIAL_SOURCES.bundesbank!.id;
	if (id.startsWith('imf-')) return OFFICIAL_SOURCES.imf!.id;
	if (id.startsWith('schuler-')) return OFFICIAL_SOURCES.schuler!.id;
	if (id.startsWith('fed-bms')) return OFFICIAL_SOURCES['fed-bms']!.id;
	if (id.startsWith('lon-')) return OFFICIAL_SOURCES.league!.id;
	if (/^(wb|world-bank)-/.test(id)) return OFFICIAL_SOURCES.worldBank!.id;
	return OFFICIAL_SOURCES.releases!.id;
};

/**
 * Records that overturn the Wikipedia event they replace, whose quote goes too: the Philippines kept
 * their par value in 1962; the koruna’s ERM II rate of 2008 was 30.1260; Ukraine confirmed a float in
 * 2000 and devalued nothing.
 */
const OVERTURNS = new Set(['IMF62-PHP', 'R117-SKK-2008-05-29', 'R117-UAH-2000-02-22']);

/** The histories behind the events before 1914 (R-116), each a source of its own. */
const EARLY_SOURCES: Source[] = (
	[
		[
			'bde-estudios-66',
			'Martínez-Ruiz, E., & Nogues-Marco, P.',
			'2014',
			'Crisis cambiarias y políticas de intervención en España, 1880–1975'
		],
		['arnold-1937', 'Arnold, A. Z.', '1937', 'Banks, credit, and money in Soviet Russia'],
		['cannan-1919-intro', 'Cannan, E. (Ed.)', '1919', 'The paper pound of 1797–1821'],
		['conant-1915', 'Conant, C. A.', '1915', 'A history of modern banks of issue'],
		['feliu-1991', 'Feliu, G.', '1991', 'L’equivalent metàl·lic d’algunes monedes de compte'],
		[
			'hubmann-jobst-maier-2020',
			'Hubmann, G., Jobst, C., & Maier, M.',
			'2020',
			'A new long-run consumer price index for Austria (1800–2018)'
		],
		['kemmerer-1916-text', 'Kemmerer, E. W.', '1916', 'Modern currency reforms'],
		['laughlin-1895', 'Laughlin, J. L.', '1895', 'The history of bimetallism in the United States'],
		[
			'mateos-royo-2011',
			'Mateos Royo, J. A.',
			'2011',
			'Política estatal y circulación monetaria en la Corona de Aragón durante el siglo XVII'
		],
		['metz-1991', 'Metz, R.', '1991', 'Coins, moneys of account and price movements'],
		['muhleman-1895', 'Muhleman, M. L.', '1895', 'Monetary systems of the world'],
		['shaw-1895', 'Shaw, W. A.', '1895', 'The history of currency, 1252 to 1894'],
		['subercaseaux-1922', 'Subercaseaux, G.', '1922', 'Monetary and banking policy of Chile'],
		[
			'volpi-2019',
			'Volpi, A.',
			'2019',
			'Come finanziare il debito pubblico. Discussioni e operazioni nella Toscana del 1849'
		],
		['willis-1901', 'Willis, H. P.', '1901', 'A history of the Latin Monetary Union']
	] as const satisfies [BookId, string, string, string][]
).map(([id, author, date, title]) => ({
	id: `event-${id}`,
	name: BOOKS[id].citation,
	url: BOOKS[id].url,
	ref: { type: 'book' as const, author, date, title, url: BOOKS[id].url }
}));

const replaced = new Map(OFFICIAL_EVENTS.flatMap((o) => (o.replaces ? [[o.replaces, o]] : [])));
const MERGED = [
	...EVENTS.filter(({ event: e }) => !replaced.has(keyOf(e))).map(({ event, cite }) => ({
		event,
		cites: [cite]
	})),
	...OFFICIAL_EVENTS.map((o) => {
		const old = o.replaces ? EVENTS.find(({ event: e }) => keyOf(e) === o.replaces) : undefined;
		if (o.replaces && !old) throw new Error(`${o.record}: no event ${o.replaces} to replace`);
		const cite = o.cites[0]!;
		const keep = old && !OVERTURNS.has(o.record) ? [old.cite] : [];
		const event = {
			...(keep.length ? old?.event : {}),
			...o.event,
			source: officialSource(cite),
			citation: cite.citation,
			url: cite.url
		} as CurrencyEvent;
		if (!event.kind || !event.text) throw new Error(`${o.record}: no kind or text`);
		return { event, cites: [...o.cites, ...keep] };
	}),
	...EARLY_EVENTS.map(({ event, cites }) => {
		const cite = cites[0];
		const source = cite.book ? `event-${cite.book}` : 'wikipedia';
		return { event: { ...event, source, citation: cite.citation, url: cite.url }, cites };
	})
];

export const CURRENCY_EVENTS: CurrencyEvent[] = MERGED.map((e) => e.event).sort((a, b) =>
	a.date.localeCompare(b.date)
);

/** The documents cited, other than Wikipedia, each a source of its own (build-history.ts). */
export const EVENT_SOURCES: Source[] = [
	...[...new Set(EVENTS.flatMap(({ cite }) => (cite.doc ? [cite.doc] : [])))].map((d) => {
		const src = DOCS[d]!;
		return {
			id: `event-${d}`,
			name: src.citation,
			url: src.url,
			ref: {
				type: 'webpage' as const,
				title: src.citation,
				url: src.url,
				retrieved: '2026-12-16'
			}
		};
	}),
	...Object.values(OFFICIAL_SOURCES),
	...EARLY_SOURCES
].filter((src) => CURRENCY_EVENTS.some((e) => e.source === src.id));

/** The quotes behind them, for the citation check (citations.ts). */
export const EVENT_CITES = MERGED.flatMap(({ event: e, cites }) =>
	cites.map((cite) => ({ label: `EVENTS ${keyOf(e)}`, cite }))
);
