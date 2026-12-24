/**
 * IMF par values for 1948–1949, to fill currencies no market-rate source covers.
 *
 * Sources (International Monetary Fund, annual reports, imf.org archive):
 *   - Annual Report 1949, Appendix XVII (i)–(ii), "Schedule of par values as of July 1, 1949":
 *     the par in force through 1948 and until September 1949 (most were set at the end of 1946;
 *     the report lists the only changes in between: Brazil, Colombia, the Djibouti franc,
 *     Mexico and Yugoslavia).
 *   - Annual Report 1950, Appendix I, "Summary of exchange rate changes, September 1949 to
 *     April 1950": old and new rates with announcement dates.
 * Values are US cents per unit, as printed. A par is an official rate, not an observed market
 * average, so even single-rate currencies are tier B; where the IMF notes multiple exchange
 * rates the par may have been "merely nominal" (Annual Report 1949, p. 23), so those are tier C.
 * The 1949 figure averages the old and new par weighted by days either side of the change.
 */
import { daysBefore } from '../../../src/lib/domain/period.js';
import type { Tier } from '../../../src/lib/domain/types.js';

interface Par {
	id: string;
	/** Par value in force throughout 1948 (and 1949 until any change), US cents per unit. */
	cents: number;
	/** September 1949 change: announcement date and new par in cents. */
	change?: [date: string, cents: number];
	tier: Tier;
	what: string;
	note?: string;
}

const MULTIPLE =
	'The IMF lists multiple exchange rates for this currency, so the par value may have been nominal for many transactions.';

const sterling = (id: string, what: string): Par => ({
	id,
	cents: 403,
	change: ['1949-09-18', 280],
	tier: 'B',
	what,
	note: 'At parity with sterling.'
});

export const PARS: Par[] = [
	{ id: 'CUP', cents: 100, tier: 'B', what: 'Cuban peso' },
	{ id: 'DOP', cents: 100, tier: 'B', what: 'Dominican peso' },
	{ id: 'GTQ', cents: 100, tier: 'B', what: 'Guatemalan quetzal' },
	{ id: 'HNL', cents: 50, tier: 'B', what: 'Honduran lempira' },
	{ id: 'SVC', cents: 40, tier: 'B', what: 'Salvadoran colón' },
	{ id: 'VEB', cents: 29.8507, tier: 'B', what: 'Venezuelan bolívar' },
	{ id: 'TRL', cents: 35.7143, tier: 'B', what: 'Turkish lira' },
	{ id: 'ETB', cents: 40.25, tier: 'B', what: 'Ethiopian dollar' },
	{ id: 'ANG', cents: 53.0264, tier: 'B', what: 'Netherlands Antilles guilder' },
	{ id: 'SRG', cents: 53.0264, tier: 'B', what: 'Surinam guilder' },
	{ id: 'ISJ', cents: 15.4111, change: ['1949-09-20', 10.705], tier: 'B', what: 'Icelandic króna' },
	{ id: 'EGP', cents: 413.3, change: ['1949-09-19', 287.156], tier: 'B', what: 'Egyptian pound' },
	{ id: 'IQD', cents: 403, change: ['1949-09-20', 280], tier: 'B', what: 'Iraqi dinar' },
	// The Israeli pound was here, cited to Appendix XVII, but the schedule doesn't list Israel
	// (a member only from 1954). Left out until a source for its 1948–49 par is found.
	{ id: 'LUF', cents: 2.28167, change: ['1949-09-23', 2], tier: 'B', what: 'Luxembourg franc' },
	{
		id: 'X-BCF',
		cents: 2.28167,
		change: ['1949-09-21', 2],
		tier: 'B',
		what: 'Belgian Congo franc',
		note: 'At parity with the Belgian franc.'
	},
	{
		id: 'HKD',
		cents: 25.1875,
		change: ['1949-09-18', 17.5],
		tier: 'B',
		what: 'Hong Kong dollar',
		note: '16 dollars per pound sterling.'
	},
	{ id: 'MUR', cents: 30.225, change: ['1949-09-18', 21], tier: 'B', what: 'Mauritius rupee' },
	{ id: 'SCR', cents: 30.225, change: ['1949-09-18', 21], tier: 'B', what: 'Seychelles rupee' },
	{
		id: 'X-EAS',
		cents: 20.15,
		change: ['1949-09-18', 14],
		tier: 'B',
		what: 'East African shilling',
		note: '20 shillings per pound sterling.'
	},
	{
		// The colonies' own dollars then; the currency board's dollar came on 1 August 1951 (R-113).
		id: 'X-TTD',
		cents: 83.9583,
		change: ['1949-09-18', 58.3333],
		tier: 'B',
		what: 'British West Indian dollar',
		note: '4.80 dollars per pound sterling.'
	},
	sterling('IEP', 'Irish pound'),
	sterling('CYP', 'Cyprus pound'),
	sterling('GIP', 'Gibraltar pound'),
	sterling('MTP', 'Maltese pound'),
	sterling('FKP', 'Falkland Islands pound'),
	sterling('X-XWP', 'West African pound'),
	sterling('X-SRP', 'Southern Rhodesian pound'),
	sterling('X-JMP', 'Jamaican pound'),
	{ id: 'X-CSR', cents: 2, tier: 'B', what: 'Czechoslovak koruna' },
	{ id: 'MUR', cents: 30.225, change: ['1949-09-18', 21], tier: 'B', what: 'Mauritian rupee' },
	// Multiple-rate systems.
	{ id: 'CRC', cents: 17.8094, tier: 'C', what: 'Costa Rican colón', note: MULTIPLE },
	{ id: 'BOL', cents: 2.38095, tier: 'C', what: 'Bolivian boliviano', note: MULTIPLE },
	{ id: 'PYG', cents: 32.3625, tier: 'C', what: 'Paraguayan guaraní', note: MULTIPLE },
	{ id: 'IRR', cents: 3.10078, tier: 'C', what: 'Iranian rial', note: MULTIPLE },
	{ id: 'LBP', cents: 45.6313, tier: 'C', what: 'Lebanese pound', note: MULTIPLE },
	{ id: 'X-SYL', cents: 45.6313, tier: 'C', what: 'Syrian pound', note: MULTIPLE },
	{
		id: 'COP',
		cents: 51.2825,
		tier: 'C',
		what: 'Colombian peso',
		note: `Par of 1.95 pesos per dollar from Dec. 17, 1948 (Annual Report 1949, Appendix I). ${MULTIPLE}`
	}
];

/** Annual figures in units per US dollar, with a note explaining each. */
export function imfPars(): { id: string; year: number; value: number; tier: Tier; note: string }[] {
	const out: { id: string; year: number; value: number; tier: Tier; note: string }[] = [];
	for (const p of PARS) {
		const base = `IMF par value for the ${p.what}: ${p.cents} US cents per unit (Annual Report 1949, Appendix XVII).`;
		const extra = p.note ? ` ${p.note}` : '';
		if (p.id !== 'COP')
			out.push({
				id: p.id,
				year: 1948,
				value: 100 / p.cents,
				tier: p.tier,
				note: `${base}${extra}`
			});
		if (!p.change) {
			out.push({
				id: p.id,
				year: 1949,
				value: 100 / p.cents,
				tier: p.tier,
				note: `${base}${extra}`
			});
			continue;
		}
		const [date, cents] = p.change;
		const before = daysBefore(date);
		// Average US cents per unit, weighted by days, then invert: the same convention as the
		// Federal Reserve's annual averages, so cross rates between the two sources hold.
		const value = 100 / (p.cents * (before / 365) + cents * ((365 - before) / 365));
		out.push({
			id: p.id,
			year: 1949,
			value,
			tier: p.tier,
			note: `${base} Changed to ${cents} cents on ${date} (Annual Report 1950, Appendix I); the 1949 figure weights the two pars by days in force (averaging US cents per unit, as the Federal Reserve does).${extra}`
		});
	}
	return out;
}
