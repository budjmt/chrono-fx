import { describe, expect, it } from 'vitest';
import { splitFractions } from './fraction.js';

describe('splitFractions', () => {
	it('finds proper fractions in text', () => {
		expect(splitFractions('the kak (1⁄10 riel) and the sen (1⁄100)')).toEqual([
			'the kak (',
			{ num: '1', den: '10' },
			' riel) and the sen (',
			{ num: '1', den: '100' },
			')'
		]);
	});
	it('takes a whole number its plus sign was kept for', () => {
		expect(splitFractions('£1 = 13+1⁄3 rupees')).toEqual([
			'£1 = ',
			{ whole: '13', num: '1', den: '3' },
			' rupees'
		]);
	});
	it('splits a mixed number run together', () => {
		expect(splitFractions('421⁄96 zolotnik')).toEqual([
			{ whole: '4', num: '21', den: '96' },
			' zolotnik'
		]);
		expect(splitFractions('772⁄3 dolya')[0]).toEqual({ whole: '77', num: '2', den: '3' });
	});
	it('leaves text without fractions alone', () => {
		expect(splitFractions('$+m⁄c 25')).toEqual(['$+m⁄c 25']);
		expect(splitFractions('no fraction')).toEqual(['no fraction']);
	});
});
