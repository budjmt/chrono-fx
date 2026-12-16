import { describe, expect, it } from 'vitest';
import { ratioSides, ratioText } from './ratio.js';

const num = (n: number) => n.toLocaleString('en', { maximumSignificantDigits: 12 });

describe('ratioText', () => {
	it('leaves a ratio of 1 or more as it is', () => {
		expect(ratioText(1000, 'OLD', 'NEW', num)).toBe('1,000 OLD = 1 NEW');
		expect(ratioText(1.95583, 'DEM', 'EUR', num)).toBe('1.95583 DEM = 1 EUR');
		expect(ratioText(1, 'A', 'B', num)).toBe('1 A = 1 B');
	});
	it('turns a ratio below 1 round when the inverse is short', () => {
		expect(ratioText(1 / 22, 'XVD', 'XVL', num)).toBe('1 XVD = 22 XVL');
		expect(ratioText(0.5, 'AUP', 'AUD', num)).toBe('1 AUP = 2 AUD');
		expect(ratioText(4 / 17, 'ITN', 'ITL', num)).toBe('1 ITN = 4.25 ITL');
		expect(ratioText(2 / 3, 'DEH', 'DEG', num)).toBe('1 DEH = 1.5 DEG');
	});
	it('writes a simple fraction in whole numbers', () => {
		expect(ratioText(0.375, 'PAC', 'USD', num)).toBe('3 PAC = 8 USD');
		expect(ratioText(0.3, 'MAC', 'USD', num)).toBe('3 MAC = 10 USD');
		expect(ratioText(7 / 12, 'DES', 'DEG', num)).toBe('7 DES = 12 DEG');
	});
	it('keeps a legal figure exact, with the new unit first', () => {
		expect(ratioText(0.787564, 'IEP', 'EUR', num)).toBe('1 EUR = 0.787564 IEP');
	});
	it('turns a rough figure round and rounds it', () => {
		expect(ratioText(0.06112, 'XMS', 'XFD', num, 'D')).toBe('1 XMS = 16.361 XFD');
	});
	it('never divides by zero', () => {
		expect(ratioSides(0)).toEqual({ from: 0, to: 1, toFirst: false });
	});
});
