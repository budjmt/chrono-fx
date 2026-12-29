import { expect, it } from 'vitest';
import { olderLanguage } from './histories.js';

it('marks each older passage with its own language, not its page’s', () => {
	const cite = (quote: string, article?: string) => ({ citation: 'x', quote, article }) as never;
	expect(olderLanguage('X-XBD', cite('один бодо равен одной лошади'))).toBe('ru');
	expect(olderLanguage('X-XBD', cite('Bodo is an economic term'))).toBeUndefined();
	expect(olderLanguage('X-XYP', cite('初以五十普尔为一腾格'))).toBe('zh');
	expect(olderLanguage('X-XYP', cite('Junggar pul circulated'))).toBeUndefined();
	expect(olderLanguage('X-XDF', cite('Le toukkiyéh est une pièce'))).toBe('fr');
});
