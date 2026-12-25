/**
 * The paper roubles of Transbaikalia and the Far Eastern Republic, 1920–1921 (R-096), by month, from
 * M. I. Pogrebetsky, _Денежное обращение и денежные знаки Дальнего Востока_ (Harbin, 1924), read from
 * the page images. Every quotation, with its date and page, is in
 * docs/research/investigations/R-096-russia-1917-1924/data/far-east-roubles-1920-1921.csv.
 *
 * - Chita (`X-RUC`): the 500- and 100-rouble notes ("голубки", "воробьи") that the State Bank's Chita
 *   branch put out for Ataman Semenov's government, 18 February to 17 August 1920. Quoted against the
 *   gold rouble by Chita's Chamber of Commerce.
 * - The Far Eastern Republic (`X-RUF`): its credit notes ("буферки"), in use from the exchange of 1
 *   July 1920. October 1920 from Blagoveshchensk, through the Chinese silver dollar (dayan); 1921 from
 *   the Chamber's table of 1,000 roubles in small silver (p. 300), through its monthly price of the
 *   gold rouble in small silver (p. 303).
 *
 * A month is the mean of its dated quotations and a year the mean of its months (derived). Each is an
 * economy of its own without prices, so it converts in its own years only.
 */
import { citeText, read } from '../cite.js';
import type { AncientSeries } from './ancient.js';
import { run, type CuratedRates } from './older-inflations.js';

const mean = (xs: readonly number[]) => xs.reduce((a, b) => a + b, 0) / xs.length;

/** Fine gold in the Russian rouble of 1897, in a troy ounce, and in the US dollar of 1900. */
const GOLD_ROUBLE_G = 0.774234;
const OZ_G = 31.1034768;
const DOLLAR_G = 1.504632;
const perOunce = (perGoldRouble: number) => perGoldRouble * (OZ_G / GOLD_ROUBLE_G);
const perDollar = (perGoldRouble: number) => perGoldRouble * (DOLLAR_G / GOLD_ROUBLE_G);

export const pogrebetsky = (page: string, quote: string | string[]) =>
	read(
		`Погребецкий, М. И. (1924). Денежное обращение и денежные знаки Дальнего Востока за период войны и революции (1914–1924). Харбин, ${/[–,]/.test(page) ? 'pp.' : 'p.'} ${page}`,
		'https://archive.org/details/denezhnoeobraschenieidenezhnyeznakidaln24',
		quote
	);

// ── Chita ─────────────────────────────────────────────────────────────────────
/** Chita notes to the gold rouble; a range is entered as its middle. */
const CHITA_QUOTES: Record<number, number[]> = {
	4: [375], // early April: 350–400 (p. 257)
	5: [1300, 2000], // the first half, and the end (p. 260)
	6: [5000, 5800, 7800], // the first half (p. 262), the 26th (p. 263), the end (p. 265, printed "July")
	// 15, 18–20, 21–22 and 23–24 July (p. 265); the 25th and 28th (p. 266); the 29th to 31st (p. 267).
	7: [14_000, 14_000, 19_000, 21_250, 33_000, 34_000, 27_000, 20_500, 16_000],
	// 1, 2, 4, 7 and 9 to 13 August (p. 267; the last five are printed "July").
	8: [16_000, 14_000, 12_000, 20_000, 40_000, 41_500, 45_000, 69_000, 97_500]
};
const CHITA_MONTHS = Object.values(CHITA_QUOTES).map(mean);

export const CHITA_APRIL = pogrebetsky('257', 'семеновские боны котировались уже в 350-400 рублей');
const CHITA_MAY = pogrebetsky(
	'260',
	'В мае курс на Читинские боны падает до 1.300 рублей в 1-ую половину и до 2.000 рублей к концу месяца.'
);
const CHITA_JUNE = pogrebetsky(
	'262',
	'В первой половине июня курс на читинские боны упал до 5.000 рублей.'
);
const CHITA_JULY = pogrebetsky('266', 'к 28-му упал до 34.000 руб. за 1 зол. руб.');
const CHITA_AUGUST = pogrebetsky('267', ['13-го', '95.000 — 100.000']);
export const CHITA_LAW = pogrebetsky('255', [
	'Выпуск этих бон производился Читинск. Отд. Госбанка с 18-го февраля по 17-ое августа 1920 года.',
	'Приказ этот остался лишь на бумаге.'
]);
export const CHITA_HALF = pogrebetsky(
	'255',
	'Курс выпущенных атаманом Семеновым бон Госбанка сразу же был установлен рынком в два раза худший, нежели на Сибирские.'
);
export const CHITA_BARRED = pogrebetsky(
	'290',
	'Денежные знаки, выпущенные правительством Семенова всех достоинств, а также денежные знаки всех видов и достоинств Сибирского Правительства к обращению не допускаются.'
);

// ── The Far Eastern Republic ──────────────────────────────────────────────────
/** New notes to the dayan within a few days of 1 October 1920 at Blagoveshchensk (p. 227). */
const DAYAN = [700, 900, 1000, 1500, 2000, 2500, 3000];
/** Dayans to the gold rouble there: 3 to 5.5 for a coin of 5 roubles (p. 234; the OCR text misreads both). */
const DAYAN_TO_GOLD = [3 / 5, 5.5 / 5];
const OCTOBER_1920 = mean(DAYAN) * mean(DAYAN_TO_GOLD);

/** 1921: small silver, in roubles, for 1,000 roubles in notes (p. 300), and for a gold rouble (p. 303). */
const SILVER_1921: [notes: number[], gold: number][] = [
	[[0.15, 0.17, 0.2], 2.85],
	[[0.18, 0.17, 0.13], 3.35],
	[[0.13, 0.11, 0.1], 3.45],
	[[0.11, 0.09, 0.09, 0.08], 3.85],
	[[0.08, 0.06, 0.04, 0.03], 3.6],
	[[0.02, 0.02, 0.04, 0.04], 3.5],
	[[0.03, 0.04, 0.03, 0.04, 0.04], 3.05]
];
/** January to July from the table; August's 1 gold kopeck for 1,000 roubles is stated (p. 301). */
const FER_1921 = [...SILVER_1921.map(([notes, gold]) => (gold / mean(notes)) * 1000), 1000 / 0.01];

const FER_TABLE = pogrebetsky('300', [
	'Таблицу стоимости 1000 рублей денежными знаками Р. С. Ф. С. Р. и кредитными билетами Д. В. Р. на мелкую, биллонную разменную монету в гор. Чите в 1921 году',
	'После июля, за полным исчезновением с рынка буферных'
]);
const FER_SILVER = pogrebetsky('303', 'курса 1 золотого рубля на биллонное серебро. Рынок Читы.');
const FER_AUGUST = pogrebetsky(
	'301',
	'Понизившись к августу 21 года до 1 коп. золотом за 1000 рублей'
);
const FER_OCTOBER = pogrebetsky('226–227', [
	'стоимость 1 даяна устанавливалась в 50 рублей буферками',
	'В несколько дней даян возрос последовательно до: 700, 900, 1000, 1500, 2000, 2500, 3000 рублей новыми денежными знаками.'
]);
const DAYAN_GOLD = pogrebetsky('234', 'от 3-х до 5,5 даян за золотую монету в 5 рублей');
export const FER_EXCHANGE = pogrebetsky('283', ['1:100', 'С 1-го июля начался обмен сибзнаков.']);
export const FER_AMUR = pogrebetsky(
	'225',
	'Все перечисленные денежные знаки заменяются кредитными билетами Дальне-Восточной Республики (в Верхнеудинске) из расчета —один рубль за тысячу руб. девальвируемых.'
);
export const FER_END = pogrebetsky('302', [
	'к началу 1922 года бумажные денежные знаки в пределах Д. В. Р., без особых на этот предмет узаконений, нулифицировались в естественном процессе денежного обращения',
	'С момента введения правительством Д. В. Р. в обращение звонкой монеты (май 1921 г.) бумажных, буферных денег никто не стал брать и их стали употреблять на завертку валюты'
]);
export const FER_SOVIET = pogrebetsky(
	'290',
	'в силу особого договора от 4 сентября 1920 года, имеют хождение на равных условиях с перечисленными в пункте 1-м настоящего постановления денежными знаками'
);

const texts = (cites: Parameters<typeof citeText>[0][]) => cites.map(citeText).join(' ');

export const FAR_EAST_SERIES: AncientSeries[] = [
	{
		id: 'X-RUC',
		hub: 'XAU',
		reach: 0,
		anchors: [
			{
				year: 1920,
				span: 0,
				value: perOunce(mean(CHITA_MONTHS)),
				low: perOunce(350),
				high: perOunce(100_000),
				tier: 'E',
				source: 'pogrebetsky-1924',
				note: `About 13,950 Chita roubles to the gold rouble of 0.774234 g: the mean of five months, April to August 1920, each the mean of its dated quotations on Chita’s market (derived). The notes went from 350–400 to the gold rouble in early April to 95,000–100,000 on 13 August, so the year’s figure fits no one month; the months have their own. The market took them at half the Siberian notes’ value from the first day, though the law put the two at par. ${texts([CHITA_HALF, CHITA_APRIL, CHITA_MAY, CHITA_JUNE, CHITA_JULY, CHITA_AUGUST])}`
			}
		]
	},
	{
		id: 'X-RUF',
		hub: 'XAU',
		reach: 0,
		anchors: [
			{
				year: 1920,
				span: 0,
				value: perOunce(OCTOBER_1920),
				low: perOunce(DAYAN[0]! * DAYAN_TO_GOLD[0]!),
				high: perOunce(DAYAN.at(-1)! * DAYAN_TO_GOLD[1]!),
				tier: 'E',
				source: 'pogrebetsky-1924',
				note: `About 1,410 roubles to the gold rouble, from one place and a few days: at Blagoveshchensk, about the start of October 1920, the Chinese silver dollar rose from 700 to 3,000 of the republic’s roubles. The figure is the mean of the seven prices given, at 0.85 of a silver dollar to the gold rouble (derived; 3 to 5.5 were paid for 5 roubles in gold in those years). The local committee’s rate of 20 September, 50, was not the market’s. ${texts([FER_OCTOBER, DAYAN_GOLD])}`
			},
			{
				year: 1921,
				span: 0,
				value: perOunce(mean(FER_1921)),
				low: perOunce(Math.min(...FER_1921)),
				high: perOunce(Math.max(...FER_1921)),
				tier: 'E',
				source: 'pogrebetsky-1924',
				note: `About 59,900 roubles to the gold rouble: the mean of January to August 1921 (derived). Chita’s Chamber of Commerce recorded what 1,000 roubles fetched in small silver coin, from 15 kopecks on 10 January to 4 on 30 July, and what a gold rouble cost in the same coin; August’s 1 gold kopeck is the author’s statement. The notes had left the market after July. The government’s rates, 5 kopecks of small silver from 16 May and 3 from 24 September, were above it. ${texts([FER_TABLE, FER_SILVER, FER_AUGUST])}`
			}
		]
	}
];

/** The same quotations by month, in roubles to the dollar at its gold. */
export const CHITA_MONTHLY: CuratedRates = {
	currency: 'X-RUC',
	source: 'pogrebetsky-1924',
	values: run(1920, 4, CHITA_MONTHS.map(perDollar)),
	tier: 'D',
	note: 'The mean of the month’s dated quotations against the gold rouble on Chita’s market (one in April, two in May, three in June, nine in July and in August, to the 13th), taken to the dollar by gold (derived).'
};
export const FER_MONTHLY: CuratedRates[] = [
	{
		currency: 'X-RUF',
		source: 'pogrebetsky-1924',
		values: run(1920, 10, [perDollar(OCTOBER_1920)]),
		tier: 'E',
		note: 'Blagoveshchensk, a few days about the start of October 1920: the mean of seven prices of the Chinese silver dollar, 700 to 3,000 roubles, taken to the dollar through gold (derived).'
	},
	{
		currency: 'X-RUF',
		source: 'pogrebetsky-1924',
		values: run(1921, 1, FER_1921.slice(0, 7).map(perDollar)),
		tier: 'D',
		note: 'The mean of the month’s three to five quotations at Chita, in small silver coin, taken to gold by the month’s price of the gold rouble in that coin and then to the dollar (derived).'
	},
	{
		currency: 'X-RUF',
		source: 'pogrebetsky-1924',
		values: run(1921, 8, [perDollar(FER_1921[7]!)]),
		tier: 'E',
		note: 'The author’s statement that by August 1,000 roubles were worth 1 gold kopeck, taken to the dollar by gold (derived). The market had stopped quoting them.'
	}
];

export const FAR_EAST_CITES = [
	CHITA_APRIL,
	CHITA_MAY,
	CHITA_JUNE,
	CHITA_JULY,
	CHITA_AUGUST,
	CHITA_LAW,
	CHITA_HALF,
	CHITA_BARRED,
	FER_TABLE,
	FER_SILVER,
	FER_AUGUST,
	FER_OCTOBER,
	DAYAN_GOLD,
	FER_EXCHANGE,
	FER_AMUR,
	FER_END,
	FER_SOVIET
].map((cite, i) => ({ label: `Far Eastern rouble ${i}`, cite }));
