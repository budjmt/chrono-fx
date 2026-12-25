/** The quotations behind the market rates held by hand (src/lib/data/rates/held-market.ts; R-008). */
import { book, doc } from '../cite.js';

export const HELD_MARKET_CITES = [
	doc('capital-eth-2026-12', [
		'the official exchange rate stood at 161.4 birr per U.S. dollar at the end of November',
		'compared with roughly 194 birr per dollar on the parallel market'
	]),
	book(
		'wb-mmr-2026-12',
		2,
		'By November it had weakened further to MMK 5,100 per US dollar, 22 percent weaker than a year earlier.'
	),
	doc('hronikatm-2026-11', [
		'Последние два месяца курс доллара США на черном рынке Туркменистана держится на уровне 18 манатов за один доллар.',
		'При использовании материалов ссылка на "Хронику Туркменистана" обязательна'
	]),
	book('afdb-eri-2025', 5, [
		'officially fixed to the U.S. dollar at 15.075 Nakfa per US dollar since 2016',
		'a parallel market exists, which offers higher premiums averaging around 40% above the official rate'
	]),
	// The check on Ethiopia's figure, and the gap that Burundi's official rate is noted with (rates/merge.ts).
	book('wb-mpo-eth-2026-10', 2, 'premium narrowed to 13 percent in August 2026'),
	book('wb-mpo-bdi-2026-10', 2, 'from 94.2 percent in April to 98.5 percent in July')
].map((cite, i) => ({ label: `Held market rates ${i}`, cite }));
