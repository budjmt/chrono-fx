/** The methods on offer for a conversion across time, and why the one in use was picked. */
import { isAsset } from '#lib/domain/assets.js';
import { isQuantity, QUANTITY_MEASURES } from '#lib/domain/quantity.js';
import { compareReliability, keepsMonth, stepsAt } from '#lib/domain/reliability.js';
import {
	isAutomatic,
	type ConverterState,
	type MethodChoice
} from '#lib/stores/converter.svelte.js';

const METHODS = [
	{
		id: 'accurate',
		label: 'Most accurate',
		hint: 'Closest to what it was worth to the person paying: inflate, then convert, or another method only where that lacks good enough data'
	},
	{
		id: 'supported',
		label: 'Most supported',
		hint: 'Whichever method rests on more reliable data for this conversion, or US or British prices if neither has any'
	},
	{
		id: 'itc',
		label: 'Inflate, then convert',
		hint: 'Value in the source’s own economy, then exchanged'
	},
	{
		id: 'cti',
		label: 'Convert, then inflate',
		hint: 'Exchanged at the time, then valued in the target’s economy'
	}
] as const;

/** What the two price methods do where a side is a digital asset (R-148). */
const assetMethods = (conv: ConverterState) => {
	const selling = isAsset(conv.from);
	const itc = selling
		? {
				label: 'Keep, then sell',
				hint: 'The same holding, at its price in the target’s year or day'
			}
		: {
				label: 'Inflate, then buy',
				hint: 'What the money’s worth in its own economy would buy later'
			};
	const cti = isAsset(conv.to)
		? { label: 'Buy, then keep', hint: 'Bought at the time, and kept' }
		: {
				label: 'Sell, then inflate',
				hint: 'Sold at the time: what the proceeds would buy later, by the prices of their own economy'
			};
	return [
		{
			id: 'accurate' as const,
			label: 'Usual',
			hint: `“${itc.label}”, whatever the data: the two methods answer different questions`
		},
		{ id: 'itc' as const, ...itc },
		{ id: 'cti' as const, ...cti }
	];
};

/** "gold" or "silver": the metal of a side that is metal money (conv.metalSide). */
export const metalOf = (conv: ConverterState) => (conv.metalSide === 'XAG' ? 'silver' : 'gold');

/**
 * The methods, with "in wheat" before 1915, "in barley" before 1500, "in days of work" before
 * 1915, "in sheep", "in cattle" and "in horses" likewise, and "by weight of metal" where a side is metal money; each of those only where it
 * gives a result, and the two price methods, before 1500, only where either does (ancient money
 * has no prices to follow). The chosen method always stays, so a link that names one keeps it.
 */
const offered = (conv: ConverterState, id: string) => {
	if (conv.method === id || id === 'accurate') return true;
	// One currency across time: the two orders are the same, so there is nothing to pick between.
	if (conv.from === conv.to && ['supported', 'itc', 'cti'].includes(id)) return false;
	if (isAutomatic(id as MethodChoice)) return true;
	if (id === 'itc' || id === 'cti') return !conv.deep || conv.pricesReach;
	return conv.gives(id as Exclude<MethodChoice, 'accurate' | 'supported'>);
};

/** One product's price, for a currency against itself (R-149), told by the prices it has. */
const productsOf = (conv: ConverterState) =>
	QUANTITY_MEASURES.map((id) => {
		const q = conv.history?.quantities?.find((x) => x.measure === id && x.currency === conv.from);
		return {
			id,
			label: `In ${id}`,
			hint: q
				? `What the same quantity of ${q.product} cost: ${q.place} prices, not prices in general`
				: `What the same quantity of ${id} cost, not prices in general`
		};
	});

const goodMethods = (conv: ConverterState, metalName: string) => [
	...(conv.wheatEra
		? [
				{
					id: 'wheat' as const,
					label: 'In wheat',
					hint: 'What the money bought in wheat then, priced in wheat later: what it would buy, measured in bread'
				}
			]
		: []),
	...(conv.deep
		? [
				{
					id: 'barley' as const,
					label: 'In barley',
					hint: 'What the money bought in barley then, priced in barley later: Babylon’s staple, where its prices are barley’s'
				}
			]
		: []),
	...(conv.labourEra
		? [
				{
					id: 'labour' as const,
					label: 'In days of work',
					hint: 'How many days of unskilled work the money paid for then, paid at a later wage: what it was worth to those who earned it'
				}
			]
		: []),
	...(conv.wheatEra
		? (['sheep', 'cattle', 'horses'] as const).map((id) => ({
				id,
				label: `In ${id}`,
				hint: `How many ${id} the money bought then, sold at a later price: a rough guide, from the few places and years with one`
			}))
		: []),
	...(conv.metalSide
		? [
				{
					id: 'metal' as const,
					label: `By weight of ${metalName}`,
					hint: `Bought as ${metalName} then, kept, and sold later: what the same ${metalName} is worth, not what it would buy`
				}
			]
		: []),
	...(conv.quantityOffered || isQuantity(conv.method) ? productsOf(conv) : [])
];

export const methodOptions = (conv: ConverterState) =>
	[
		...(conv.needsAssets
			? [
					...assetMethods(conv),
					...METHODS.filter((m) => m.id === 'supported' && conv.method === m.id)
				]
			: METHODS),
		...goodMethods(conv, metalOf(conv))
	].filter((m) => offered(conv, m.id));

export const methodLabel = (conv: ConverterState, id: string) =>
	methodOptions(conv).find((o) => o.id === id)?.label ?? id;

/** Under "Most accurate" and "Most supported": why the method in use was picked. */
export function bestReason(conv: ConverterState): string | undefined {
	if (conv.needsAssets)
		return `“${methodLabel(conv, 'itc')}” and “${methodLabel(conv, 'cti')}” answer different questions, so neither stands in for the other.`;
	if (!isAutomatic(conv.method)) return undefined;
	const metalName = metalOf(conv);
	if (conv.effectiveMethod === 'ref')
		return 'Neither method has the data here, so this goes through US prices: a rough guide only.';
	if (conv.effectiveMethod === 'gb') {
		const kept = conv.result.ok && conv.result.steps.find((s) => s.operation === 'hold');
		return kept
			? `No price index ${kept.good === 'X-XBL' ? 'or wheat price ' : ''}reaches back so far, so this goes in ${kept.good === 'X-XBL' ? 'barley' : 'wheat'} to England of about 1270, and from there through British prices: a rough guide only.`
			: 'Neither method has the data here, so this goes through British prices, the longest there are: a rough guide only.';
	}
	if (conv.effectiveMethod === 'wheat')
		return 'No price index reaches back so far, so this goes in wheat: what the money bought in wheat then, at a later price of wheat.';
	if (conv.effectiveMethod === 'barley')
		return 'No price index or wheat price reaches back so far, so this goes in barley: what the money bought in barley then, at a later price of barley.';
	if (conv.effectiveMethod === 'metal')
		return `No prices reach back so far, so this goes by weight of ${metalName}: what the same ${metalName} is worth, not what it would buy.`;
	const used = conv.result;
	const other = conv.alternative;
	const name = methodLabel(conv, conv.effectiveMethod).toLowerCase();
	if (!other) return undefined;
	if (used.ok && !other.ok) return `Using ${name}: the other method lacks the data.`;
	if (!used.ok || !other.ok) return undefined;
	if (keepsMonth(used, other))
		return `Using ${name}: the other method has no monthly prices here, so it would ignore the month chosen.`;
	if (conv.method === 'accurate') {
		if (conv.effectiveMethod === 'cti')
			return `Using ${name}: prices where the money was spent give only an order of magnitude here (rated ${other.tier}).`;
		const why = `Using ${name}: it follows prices where the money was spent.`;
		return compareReliability(other, used) < 0
			? `${why} The other method has better data here (${
					used.tier === other.tier
						? `fewer ${used.tier}-rated steps`
						: `rated ${other.tier}, against ${used.tier}`
				}).`
			: why;
	}
	if (used.tier !== other.tier)
		return `Using ${name}: rated ${used.tier}, against ${other.tier} for the other method.`;
	if (compareReliability(used, other) === 0)
		return `Both methods are equally reliable here (rated ${used.tier}). Using ${name}.`;
	const n = stepsAt(used, used.tier);
	const m = stepsAt(other, other.tier);
	return `Using ${name}: both are rated ${used.tier}, but this one has ${n} ${used.tier}-rated step${n === 1 ? '' : 's'} to the other’s ${m}.`;
}
