import type { CurrencyIcon, CurrencyId } from '#lib/domain/types.js';

/** The sprite's cells that the first page's own small sheet repeats, in its order, each once. */
export const firstCells = (
	ids: readonly CurrencyId[],
	iconOf: (id: CurrencyId) => CurrencyIcon | undefined
): number[] => [...new Set(ids.flatMap((id) => iconOf(id)?.cell ?? []))];
