import { expect, it } from 'vitest';
import { dotsOn } from './stripe-colours.js';

it('sets dots apart from their ground and each other, and leaves the ground', () => {
	const ground = { hue: 250, shade: 0 };
	const [alike, other, far] = dotsOn(ground, [
		{ hue: 255, shade: 0.02 },
		{ hue: 140, shade: -0.05 },
		{ hue: 30, shade: 0.3 }
	]);
	expect(alike!.shade).toBeGreaterThanOrEqual(0.17);
	expect(other!.shade).toBeGreaterThanOrEqual(0.13);
	expect(far!.shade).toBe(0.3);
	expect(ground.shade).toBe(0);
});
