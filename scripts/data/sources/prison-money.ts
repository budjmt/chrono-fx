/**
 * What prisoners use as money (R-191). None has an issuer, and none is added without a dated rate (the
 * user, 2027-01-01). The evidence is in docs/research/investigations/R-191-company-camp-money/REPORT.md.
 * Brands are left out of the quotations, and letter-writers aren't named (docs/sensitivities.md).
 */
import type { Currency } from '../../../src/lib/domain/types.js';
import { doc, read } from '../cite.js';

const FACTSHEET = (page: number, quote: string | string[]) =>
	read(
		`HM Prison and Probation Service, “Use of vaping devices in prisons: a factsheet for guidance of staff in prisons”, November 2017, p. ${page}`,
		'https://assets.publishing.service.gov.uk/media/60a3868fe90e0735727c81d5/Factsheet.pdf',
		quote
	);
const STUDY = (quote: string | string[]) => doc('jayes-2023', quote);
export const CAPSULE_MONEY = STUDY(
	'Our findings suggest that e-cigarette capsules have replaced tobacco as a form of currency in English prisons.'
);
export const CAPSULE_DEBT = STUDY(
	'resulting in the pre-filled e-cigarettes capsules becoming a new form of currency and leading to debt, bullying, and a vehicle for drug use'
);
export const CAPSULE_TRIALS = FACTSHEET(
	4,
	'During trials, vape products were absorbed into the prison economy very quickly so systems to control and manage access to vapes and mitigate the risks associated with theft, debt and the illicit economy are required.'
);
export const CAPSULE_DIARY = (quote: string | string[]) =>
	read(
		'“Diary of a Secret Prisoner: Falling in debt inside can be fatal”, The Telegraph, 23 September 2024, as carried by Yahoo News',
		'https://www.yahoo.com/news/diary-secret-prisoner-falling-debt-091500503.html',
		quote
	);
export const STAFFORD_2024 = (quote: string | string[]) =>
	read(
		'Inside Time, “Why the difference?”, letter from HMP Stafford with the editor’s note, 24 April 2024',
		'https://insidetime.org/mailbag/why-the-difference/',
		quote
	);
const PRODUCT_LIST = (season: string, url: string, quote: string | string[] = '3pk, £2.89') =>
	read(
		`HM Prison and Probation Service, Prison Retail: National Product List, ${season}`,
		url,
		quote
	);
const WINTER_2025 = (quote: string | string[]) =>
	PRODUCT_LIST(
		'winter 2025',
		'https://assets.publishing.service.gov.uk/media/694421579273c48f554cf61a/National_product_list-winter_2025.ods',
		quote
	);

// ── Federal prisons of the United States ─────────────────────────────────────
// What prisoners' own accounts say each passed for among them, not the shop's price (the user, 2027-01-01).
const account = (citation: string, url: string) => (quote: string | string[]) =>
	read(citation, url, quote);
const POSTAGE = account(
	'United States Postal Service, “Rates for Domestic Letters Since 1863”, August 2026',
	'https://about.usps.com/who/profile/history/domestic-letter-rates-since-1863.htm'
);
export const TRADE_FORBIDDEN = account(
	'28 CFR § 541.3, table 1, code 328',
	'https://www.law.cornell.edu/cfr/text/28/541.3'
)(
	'Giving money or anything of value to, or accepting money or anything of value from, another inmate or any other person without staff authorization.'
);
const MEMOIR_1 = account(
	'Wandering Steps, “Mackerel Economics”, a memoir of Fort Dix, published 13 May 2026',
	'https://wanderingsteps.substack.com/p/mackerel-economics'
);
const MEMOIR_2 = account(
	'Wandering Steps, “Mackerel Economics, Part Two”, a memoir of Fort Dix, published 10 August 2026',
	'https://wanderingsteps.substack.com/p/mackerel-economics-part-two'
);
export const WSJ_2008 = account(
	'The Wall Street Journal, “Mackerel Economics in Prison Leads to Appreciation for Oily Fillets”, 2 October 2008',
	// Read in a reprint: https://pzacad.pitzer.edu/~lyamane/mackereleconomics.pdf
	'https://www.wsj.com/articles/SB122290720439096481'
);
export const DULUTH = account(
	'“Federal Prison Economics 101: Currency”, a former prisoner’s account of Duluth, August 2013',
	'https://fpcduluth.blogspot.com/2013/08/federal-prison-economics-101-currency.html'
);
const STAMPS_2020 = account(
	'“Prison Economics”, a federal prisoner’s account, 12 August 2020',
	'https://prisondaddy.home.blog/2020/08/12/prison-economics/'
);
export const PJP_2022 = account(
	'Prison Journalism Project, “Prison Currency”, 21 January 2022',
	'https://prisonjournalismproject.org/2022/01/21/prison-currency/'
);
export const STAMPS_2024 = account(
	'More Than Our Crimes, “Prisonomics: the Economy of Necessity”, a federal prisoner’s account, 9 December 2024',
	'https://morethanourcrimes.org/?p=2328'
);
export const MORGANTOWN = account(
	'Bitcoin Magazine, “Samourai Letter #2: Notes From The Inside”, from Morgantown, written 26 December 2025',
	'https://bitcoinmagazine.com/culture/samourai-letter-2-notes-from-the-inside'
);

// ── State prisons of the United States ───────────────────────────────────────
// Two studies, both in copyright, read in the previews of archive.org's own search (2027-01-02).
export const SAN_QUENTIN = (page: number, quote: string | string[]) =>
	read(
		`Davidson, R. T. (1974). Chicano Prisoners: The Key to San Quentin. New York: Holt, Rinehart and Winston, p. ${page}`,
		`https://archive.org/details/chicanoprisoners0000davi/page/${page}`,
		quote
	);
export const INMATE_ECONOMY = (page: number, quote: string | string[]) =>
	read(
		`Kalinich, D. B. (1980). The Inmate Economy. Lexington, Mass.: Lexington Books, p. ${page}`,
		`https://archive.org/details/inmateeconomy0000kali/page/${page}`,
		quote
	);
/** The dissertation behind that book, free to read. */
export const KALINICH_1978 = (page: number, quote: string | string[]) =>
	read(
		`Kalinich, D. B. (1978). An Empirical and Theoretical Economic Analysis of the Informal Prison Market System: The Inmate Economy. Dissertation, Michigan State University, p. ${page}`,
		'https://www.ojp.gov/pdffiles1/Digitization/49265NCJRS.pdf',
		quote
	);

// ── Other countries ──────────────────────────────────────────────────────────
/** By a doctor who saw patients in the prison. In copyright: read in the previews of archive.org's own search. */
export const CARANDIRU = (page: number, quote: string | string[]) =>
	read(
		`Varella, D. (1999). Estação Carandiru. São Paulo: Companhia das Letras, p. ${page}`,
		`https://archive.org/details/estacaocarandiru00vare/page/${page}`,
		quote
	);
/** CC BY 4.0. */
export const LOPES_2025 = (page: number, quote: string | string[]) =>
	read(
		`Lopes, D. S. (2025). “Behind bars: stories, old and new, of money in prison”, Arbor 201 (813), p. ${page}`,
		'https://doi.org/10.3989/arbor.2025.813.2893',
		quote
	);

export const PRISON_MONEY: Currency[] = [
	{
		id: 'X-BRC',
		// No comma: the links in texts don't join words across one (currency-links.ts).
		name: 'Pack of cigarettes (Carandiru prison)',
		aliases: [
			'cigarette',
			'cigarettes',
			'maço',
			'maço de cigarro',
			'cigarro',
			'Brazil',
			'São Paulo',
			'Casa de Detenção',
			'prison',
			'jail'
		],
		minorUnits: 2,
		issuers: [],
		region: 'americas',
		// The years the undated price can be of: whole years in reais, up to the book.
		validFrom: 1995,
		validTo: 1999,
		kind: 'private'
	},
	{
		id: 'X-PTT',
		name: 'Ounce of tobacco (Portuguese prisons)',
		aliases: [
			'tobacco',
			'tabaco',
			'onça',
			'rolling tobacco',
			'Portugal',
			'prison',
			'jail',
			'canteen'
		],
		minorUnits: 2,
		issuers: [],
		region: 'europe',
		// 2023 is the one year with a value.
		validFrom: 2023,
		validTo: 2023,
		kind: 'private'
	},
	{
		id: 'X-USG',
		name: 'Pack of cigarettes (US prisons)',
		aliases: ['cigarette', 'cigarettes', 'smokes', 'carton', 'tobacco', 'prison', 'jail'],
		minorUnits: 2,
		issuers: [],
		region: 'americas',
		// The first and last years with a value; they were money in prisons before and after.
		validFrom: 1966,
		validTo: 1977,
		kind: 'private'
	},
	{
		id: 'X-USR',
		name: 'Mackerel pouch (US federal prisons)',
		aliases: ['mack', 'macks', 'mackerel', 'fish', 'prison', 'jail', 'commissary'],
		minorUnits: 2,
		issuers: [],
		region: 'americas',
		// Still in use. 2025 is the last year with a value.
		validFrom: 2004,
		validTo: 2025,
		kind: 'private'
	},
	{
		id: 'X-USP',
		name: 'Postage stamp (US federal prisons)',
		aliases: ['stamp', 'stamps', 'compound stamp', 'forever stamp', 'prison', 'jail'],
		minorUnits: 2,
		issuers: [],
		region: 'americas',
		// Still in use. 2024 is the last year with a value.
		validFrom: 2004,
		validTo: 2024,
		kind: 'private'
	},
	{
		id: 'X-GBV',
		name: 'Vape capsule (prisons of England and Wales)',
		aliases: [
			'vape',
			'vape cap',
			'caps',
			'e-cigarette',
			'vape refill',
			'pod',
			'prison',
			'jail',
			'canteen',
			'HMP',
			'England',
			'Wales'
		],
		minorUnits: 2,
		issuers: [],
		region: 'europe',
		// Still in use. 2026 is the last year with a price, as there is no daily rate for it.
		validFrom: 2017,
		validTo: 2026,
		// No state issues it, and it must never be taken for Britain's own money.
		kind: 'private'
	}
];

/** What the shop's price is, and is not. */
const SHOP =
	'This is what a capsule cost at the prison shop, a third of a box of three. Between prisoners it can pass for more or less: in 2024, when its trades are known, for goods worth about 68p to £2.08 at the shop.';
/** What one bought in 2024, at the shop's prices of the next year: the earliest national list. */
const MILK = 1.75 * 1.19;
const SUGAR = 1.35;
/** Capsules to the pound: three for the price of a box. */
export const CAPSULES = [
	{
		years: [2017, 2017] as [number, number],
		value: 3 / 3.99,
		tier: 'D' as const,
		source: 'hmpps-capsules',
		how: `In November 2017 the prison service listed a box of three capsules at £3.99, in tobacco or menthol, so £1.33 each (derived). ${SHOP}`,
		cites: [FACTSHEET(2, ['Capsules 3pk', '£3.99']), CAPSULE_TRIALS]
	},
	{
		years: [2018, 2018] as [number, number],
		value: 3 / 3.99,
		tier: 'D' as const,
		source: 'hmpps-capsules',
		how: `In April 2018 a prisoner’s letter in Inside Time said that a box of three was still £3.99, so £1.33 each (derived). ${SHOP}`,
		cites: [
			read(
				'Inside Time, “Rip-off vape capsules”, letter from HMP Lewes, 30 April 2018',
				'https://insidetime.org/mailbag/rip-off-vape-capsules/',
				'We are charged £3.99 for a box containing 3 of these capsules, each capsule containing 1.5ml of vape liquid.'
			)
		]
	},
	{
		years: [2024, 2024] as [number, number],
		value: 3 / 2.89,
		low: 1 / MILK,
		high: 2 / SUGAR,
		tier: 'D' as const,
		source: 'hmpps-capsules',
		how: `In April 2024 a box of three, by then of another brand, was £2.89 in every public prison of England and Wales, so 96p each (derived). A Scottish prison asked £2.20. The range is what one bought between prisoners. That September an anonymous prisoner, whose prison isn’t named, wrote in The Telegraph that a week’s milk ration, 1.75 litres, went for one capsule, which he thought a bargain, and a kilo of sugar for “a vape or two”. At the shop’s prices of winter 2025 (£1.19 a litre, £1.35 a kilo), that makes a capsule worth £2.08 in milk, and 68p to £1.35 in sugar (derived). A haircut cost a box of three. A box owed this week was two boxes the next.`,
		cites: [
			STAFFORD_2024('capsules priced at £2.89.'),
			CAPSULE_DIARY([
				'They serve as the basic unit of currency for almost all transactions in a jail.',
				'An innocent transaction would be a box (three vape caps) for a haircut.',
				"(a week's milk ration – seven-quarter-litre UHT cartons – seems a bargain for the going price of just one cap)",
				'someone has agreed to give them a vape or two for a kilo of sugar',
				'If you do owe a box this week, the price next week is two boxes.'
			]),
			WINTER_2025(['UHT Whole Milk', '1ltr', '£1.19', 'Sugar Granulated', '1kg', '£1.35'])
		]
	},
	{
		years: [2025, 2025] as [number, number],
		value: 3 / 2.89,
		low: 3 / 2.89,
		high: 3 / 2,
		tier: 'D' as const,
		source: 'hmpps-capsules',
		how: `The national list of winter 2025 has most boxes of three at £2.89, so 96p a capsule (derived), and two flavours at £2.00, which give the range. ${SHOP} In July 2025 a prisoner’s letter in Inside Time said that some charge up to five times the price for a box: about £4.80 a capsule (derived), which is the price of being short of one, and is left out of the range.`,
		cites: [
			WINTER_2025('3pk, £2.89'),
			read(
				'Inside Time, “Refillable vapes”, letter from HMP Wandsworth, 7 July 2025',
				'https://insidetime.org/mailbag/refillable-vapes/',
				'charge as much as five times the original price for a box of caps.'
			)
		]
	},
	{
		years: [2026, 2026] as [number, number],
		value: 3 / 2.89,
		low: 3 / 2.89,
		high: 3 / 2,
		tier: 'D' as const,
		source: 'hmpps-capsules',
		how: `The national lists of spring and winter 2026 have most boxes of three at £2.89, so 96p a capsule (derived), and two flavours at £2.00, which give the range. ${SHOP}`,
		cites: [
			PRODUCT_LIST(
				'spring 2026',
				'https://assets.publishing.service.gov.uk/media/69b2d94b912f3f96bf687b1a/National_product_list-spring_2026.ods'
			),
			PRODUCT_LIST(
				'winter 2026',
				'https://assets.publishing.service.gov.uk/media/6b250cbf151adcdc01d0cabb/National_product_list-winter_2026.ods'
			)
		]
	}
];

const RECALLED =
	'The year is inferred from its 37-cent stamp, used until January 2006, and the new smoking ban.';
const ONE_ACCOUNT =
	'This is one prisoner’s account of one prison, and the value differed between prisons.';
const ONE_PRISON =
	'This is one study of one prison, and the value differed between prisons. Prisoners were not allowed cash, but it passed among them.';
/** Packs to the dollar in cash, ten to the carton. */
export const CIGARETTES = [
	{
		years: [1966, 1968] as [number, number],
		value: 10 / 3.5,
		low: 10 / 7,
		high: 10 / 1.75,
		tier: 'D' as const,
		source: 'us-prison-cigarettes',
		how: `At San Quentin, California, prisoners took a carton of ten packs as $3.50 in cash, the prison shop’s price too, so 35 cents a pack. A group of prisoners who held most of the money could push a carton to $7 or down to $1.75, which gives the range (derived). The author’s field work ran from June 1966 to 1968. ${ONE_PRISON}`,
		cites: [
			SAN_QUENTIN(119, [
				'Normally, there is a definite exchange rate between cash and cigarette money.',
				'ten cartons of cigarettes worth $3.50 a carton'
			]),
			SAN_QUENTIN(144, 'a pack of cigarettes (35 cents)'),
			SAN_QUENTIN(120, 'now is worth only $1.75 when exchanged back into cash money'),
			SAN_QUENTIN(114, 'Possession of cash (legal tender) is illegal inside.'),
			SAN_QUENTIN(1, 'My field work among prisoners at San Quentin began in June 1966')
		]
	},
	{
		years: [1976, 1977] as [number, number],
		value: 10 / 2.25,
		low: 10 / 2.5,
		high: 10 / 2,
		tier: 'D' as const,
		source: 'us-prison-cigarettes',
		how: `At the State Prison of Southern Michigan $5 in cash bought two and a half cartons, and six ounces of liquor distilled in the prison sold for $5 or two cartons. So a carton was $2 to $2.50 and a pack 20 to 25 cents; the middle is used (derived). At the prison shop a carton cost $4, paid in the prison’s own scrip, which was worth about half as much as cash. The interviews were held from March 1976 to August 1977. ${ONE_PRISON}`,
		cites: [
			INMATE_ECONOMY(
				36,
				'Typically $5 green will buy 2½ cartons of cigarettes, a $10 value when bought with scrip at the resident store.'
			),
			KALINICH_1978(
				83,
				'Six ounces of this product sells for five dollars green or two cartons of cigarettes.'
			),
			INMATE_ECONOMY(7, 'The interviews took place between March 12, 1976, and August 19, 1977.')
		]
	}
];
/** Packs to the real. */
export const CARANDIRU_PACKS = [
	{
		years: [1995, 1999] as [number, number],
		value: 1 / 0.5,
		tier: 'D' as const,
		source: 'varella-carandiru',
		how: 'Inside Carandiru a pack of the cheapest brand was worth 50 centavos. Outside the gates ten packs sold for 7 reais, so 70 centavos each (derived). Two other brands cost double. The book gives no year: 1995 to 1999 is inferred, from Brazil’s change to the real in July 1994 and the book’s date. This is one writer’s account of one prison.',
		cites: [CARANDIRU(53, ['Lá dentro, cada maço vale 50 centavos', 'a 7 reais o pacote de dez'])]
	}
];
/** Ounces to the euro. */
export const PORTUGUESE_TOBACCO = [
	{
		years: [2023, 2023] as [number, number],
		value: 1 / 7.75,
		low: 1 / 8.5,
		high: 1 / 7,
		tier: 'D' as const,
		source: 'lopes-prison-money',
		how: 'In five Portuguese prisons in 2023 an ounce of tobacco counted in exchange for its price at the prison shop, about €7.00 to €8.50; the middle is used (derived). One prisoner who had paid two ounces for a jacket put them at €14. What an ounce bought was settled case by case, and the study found no steady system of prices in tobacco.',
		cites: [
			LOPES_2025(
				8,
				'what counts as exchange value is the price of an ounce in euros (roughly €7.00–€8.50)'
			),
			LOPES_2025(7, [
				'‘How much is two ounces?’ And I told her: ‘€14.’',
				'with equivalences always established on a case-by-case basis'
			]),
			LOPES_2025(3, 'Between June and November 2023, I visited five Portuguese prisons')
		]
	}
];
/** Pouches to the dollar. */
export const MACKEREL = [
	{
		years: [2004, 2005] as [number, number],
		value: 1 / 0.7,
		low: 1,
		high: 2,
		tier: 'D' as const,
		source: 'us-prison-accounts',
		how: `At Fort Dix a prisoner who acted as banker gave $70 for 100 pouches, so 70 cents each (derived). The shop charged $1.05. In trade a pouch passed for about a dollar, and 200 could be had for $100, which give the range. ${RECALLED} ${ONE_ACCOUNT}`,
		cites: [
			MEMOIR_1([
				'at par value with the dollar, the mack replaced the cigarette as clandestine inmate currency',
				'One hundred mack are converted to $70 in the inmate’s ITS account.'
			]),
			MEMOIR_2(['Alternatively, the same $100 buys two hundred mack.', '(37 cents, first class)']),
			POSTAGE(['June 30, 2002', '37', 'January 8, 2006', '39'])
		]
	},
	{
		years: [2007, 2008] as [number, number],
		value: 1,
		low: 1,
		high: 1 / 0.7,
		tier: 'D' as const,
		source: 'us-prison-accounts',
		how: 'About a dollar a pouch: former federal prisoners told a reporter in 2008 that it stood in well for the dollar bill, as each cost about $1. A banker’s 70 cents of 2004–05 gives the low end. The accounts are from several prisons, and the value differed between them.',
		cites: [
			read(
				'Scheck, J. “Mackerel Economics in Prison Leads to Appreciation for Oily Fillets”, The Wall Street Journal, 2 October 2008 (read as a consultancy reprints it)',
				'https://www.wsj.com/articles/SB122290720439096481',
				'a good stand-in for the greenback because each can (or pouch) costs about $1'
			)
		]
	},
	{
		years: [2022, 2022] as [number, number],
		value: 1 / (3.5 * 0.35),
		low: 1 / (4 * 0.35),
		high: 1 / (3 * 0.35),
		tier: 'D' as const,
		source: 'us-prison-accounts',
		how: `In January 2022 a pouch was worth three to four worn stamps, at 35 cents each, so $1.05 to $1.40 (derived); the middle is used. Shops charged $1.05 to $1.25 in 2021. ${ONE_ACCOUNT}`,
		cites: [
			PJP_2022([
				'which are currently valued at 35 cents each',
				'Mackerels have a value of three to four stamps, and soups a stamp or so.'
			])
		]
	},
	{
		years: [2025, 2025] as [number, number],
		value: 1,
		tier: 'D' as const,
		source: 'us-prison-accounts',
		how: `In December 2025 a pouch passed for about a dollar at Morgantown, where the shop charged $1.40. The writer was new there and says he had taken no real part in the trade. ${ONE_ACCOUNT}`,
		cites: [MORGANTOWN(['they are worth roughly $1.00', 'One pouch goes for $1.40'])]
	}
];
/** Stamps to the dollar: a used or loose one, as it passed from hand to hand. */
export const PRISON_STAMPS = [
	{
		years: [2004, 2005] as [number, number],
		value: 20 / 5,
		low: 20 / 8.4,
		high: 20 / 5,
		tier: 'D' as const,
		source: 'us-prison-accounts',
		how: `At Fort Dix $100 bought twenty books of 20 stamps, so 25 cents a stamp (derived). In the football season, when gamblers needed them, a book fetched eight pouches of mackerel, $8.40 at the shop, or 42 cents a stamp (derived), which gives the range. ${RECALLED} ${ONE_ACCOUNT}`,
		cites: [
			MEMOIR_2([
				'For $100 you can buy twenty books of stamps, $5 per book rather than $6.40.',
				'One $6.40 book now commands a price of eight mack.'
			]),
			POSTAGE(['June 30, 2002', '37', 'January 8, 2006', '39'])
		]
	},
	{
		years: [2012, 2012] as [number, number],
		value: 1 / 0.3,
		low: 20 / 8,
		high: 1 / 0.3,
		tier: 'D' as const,
		source: 'us-prison-accounts',
		how: `At Duluth a stamp was worth 30 cents among prisoners and cost 45 at the shop, the postage of January 2012 to January 2013, which gives the year. A book of 20 rose from $6 to $8 on football Sundays, which gives the range (derived). ${ONE_ACCOUNT}`,
		cites: [
			DULUTH([
				'the value of a 1st class "forever" stamp was pegged at 30 cents',
				"you may be paying $8 for a flat book on Sunday that you could've had for $6 if you bought it on Wednesday"
			]),
			POSTAGE(['January 22, 2012', '45', 'January 27, 2013', '46'])
		]
	},
	{
		years: [2020, 2020] as [number, number],
		value: 1 / 0.3,
		low: 1 / 0.4,
		high: 1 / 0.25,
		tier: 'D' as const,
		source: 'us-prison-accounts',
		how: `In August 2020 a loose stamp was worth 30 cents and cost 55 at the shop. The range runs from 25 cents, when bought 20 books at a time, to 40 cents in an unbroken book. ${ONE_ACCOUNT}`,
		cites: [
			STAMPS_2020([
				'At my prison, the value given to a single stamp is 30 cents.',
				'This drops the purchase price to 25 cents per stamp',
				'Where you may have retained up to 40 cents per stamp by keeping the flat book intact'
			])
		]
	},
	{
		years: [2022, 2022] as [number, number],
		value: 1 / 0.35,
		low: 20 / 8.75,
		high: 1 / 0.35,
		tier: 'D' as const,
		source: 'us-prison-accounts',
		how: `In January 2022 a used stamp was worth 35 cents. A new book of 20, $11 at the shop, was worth $8.75, or 44 cents a stamp (derived), which gives the range. ${ONE_ACCOUNT}`,
		cites: [
			PJP_2022([
				'which are currently valued at 35 cents each',
				'The typical value of a book of stamps in here is $8.75 (or 25 compound stamps)'
			])
		]
	},
	{
		years: [2024, 2024] as [number, number],
		value: 25 / 5,
		tier: 'D' as const,
		source: 'us-prison-accounts',
		how: `In December 2024 a few onions or peppers cost about $5, or 25 stamps, so 20 cents each (derived). ${ONE_ACCOUNT}`,
		cites: [
			STAMPS_2024(
				'cost an average of $5 dollars each, which converts into 25 stamps (traded in books of five)'
			)
		]
	}
];
