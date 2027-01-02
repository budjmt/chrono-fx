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
const PRODUCT_LIST = (season: string, url: string) =>
	read(
		`HM Prison and Probation Service, Prison Retail: National Product List, ${season}`,
		url,
		'3pk, £2.89'
	);

export const PRISON_MONEY: Currency[] = [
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
	'This is what a capsule cost at the prison shop, a third of a box of three. No source was found for what one passes for between prisoners, which may differ.';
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
		tier: 'D' as const,
		source: 'hmpps-capsules',
		how: `In April 2024 a box of three, by then of another brand, was £2.89 in every public prison of England and Wales, so 96p each (derived). A Scottish prison asked £2.20. ${SHOP} That September an anonymous prisoner, whose prison isn’t named, wrote in The Telegraph that a haircut cost a box of three, and a week’s ration of milk one capsule.`,
		cites: [
			STAFFORD_2024('capsules priced at £2.89.'),
			CAPSULE_DIARY([
				'They serve as the basic unit of currency for almost all transactions in a jail.',
				'An innocent transaction would be a box (three vape caps) for a haircut.'
			])
		]
	},
	{
		years: [2025, 2025] as [number, number],
		value: 3 / 2.89,
		low: 3 / 2.89,
		high: 3 / 2,
		tier: 'D' as const,
		source: 'hmpps-capsules',
		how: `The national list of winter 2025 has most boxes of three at £2.89, so 96p a capsule (derived), and two flavours at £2.00, which give the range. ${SHOP}`,
		cites: [
			PRODUCT_LIST(
				'winter 2025',
				'https://assets.publishing.service.gov.uk/media/694421579273c48f554cf61a/National_product_list-winter_2025.ods'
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
