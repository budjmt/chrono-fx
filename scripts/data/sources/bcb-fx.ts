/**
 * Brazil's exchange rate from its central bank: the yearly average selling rate for the US dollar
 * (SGS series 3694, "Taxa de câmbio - Livre - Dólar americano (venda) - Média de período - anual"),
 * in the currency of each year. The series's documentation (that of 3692, its year-end twin):
 * administered rates until January 1953, the free market's to October 1961, administered again
 * until February 1990, free from March 1990.
 *
 * Used for 1960–1994 because the IMF's series, and the World Bank's and the UN's taken from it, is
 * 19% too high in every year before June 1994: it converts the old currencies into reais at about
 * 2,311 cruzeiros reais where the law fixed 2,750 (see m0-data-sources.md, "Data backlog, eighth
 * pass"). The series number isn't in the open-data catalogue; 3691–3694 are the year-end buying and
 * selling rates and the average buying and selling rates (1966: 2,200, 2,220, 2,200, 2,220).
 */
import type { CurrencyId } from '../../../src/lib/domain/types.js';
import { cachedJson } from './fetch.js';

const URL =
	'https://api.bcb.gov.br/dados/serie/bcdata.sgs.3694/dados?formato=json&dataInicial=01/01/1960&dataFinal=31/12/1994';

/** The currency each year's figure is in: the one in use at the end of the year. */
const UNITS: [from: number, id: CurrencyId][] = [
	[1960, 'BRZ'],
	[1967, 'BRB'],
	[1986, 'BRC'],
	[1989, 'BRN'],
	[1990, 'BRE'],
	[1993, 'BRR'],
	[1994, 'BRL']
];

export async function bcbFx() {
	const rows = await cachedJson<{ data: string; valor: string }[]>('bcb-sgs-3694.json', URL);
	if (rows.length !== 35) throw new Error(`Banco Central: ${rows.length} years, expected 35`);
	return rows.map((r) => {
		const year = Number(r.data.slice(6));
		const id = [...UNITS].reverse().find(([from]) => year >= from)![1];
		return { id, year, value: Number(r.valor) };
	});
}
