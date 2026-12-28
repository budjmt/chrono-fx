import type { Year } from '#lib/domain/types.js';

/**
 * The years to mark on a slider: each thousandth, or on a shorter one each hundredth or tenth. Before
 * the common era they are 1000 BCE, 2000 BCE and so on (−999, −1999), and 1 CE stands for a year 0.
 */
export function notches(from: Year, to: Year): Year[] {
	const years = to - from;
	const step = years > 1500 ? 1000 : years > 150 ? 100 : 10;
	const out: Year[] = [];
	for (let y = Math.ceil((from - 1) / step) * step; y <= to; y += step) {
		const year = y > 0 ? y : y + 1;
		if (from <= year && year <= to) out.push(year);
	}
	return out;
}
