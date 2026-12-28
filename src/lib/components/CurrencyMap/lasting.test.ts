import { expect, it } from 'vitest';
import { lasting } from './lasting';

it('says how long a dispute lasted, as closely as it is known', () => {
	expect(lasting({ from: '1990-09-02' })).toBe('since 2 September 1990');
	expect(lasting({ from: '1967-06' })).toBe('since June 1967');
	expect(lasting({ from: 1959 })).toBe('since 1959');
	expect(lasting({ from: 1844, to: '1899-10-03' })).toBe('1844 – 3 October 1899');
	expect(lasting({ from: 1854, to: 1865 })).toBe('1854–1865');
});
