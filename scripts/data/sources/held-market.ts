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
	])
].map((cite, i) => ({ label: `Held market rates ${i}`, cite }));
