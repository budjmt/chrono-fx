/**
 * The mark's rate in Berlin, 1914–1922, marks per US dollar. Hand-transcribed and checked against
 * the page image: Statistisches Reichsamt, Zahlen zur Geldentwertung in Deutschland 1914 bis 1923
 * (1925), p. 6, table II.1 a) "Kurs des Dollars". Prices are in un-yearbooks.ts.
 *
 * Clio Infra averages the mark's value in dollars instead (its 1922 is 407, close to the 427 that
 * New York's 0.2343 cents gives), which weights the year's early, stronger months. The average price
 * of a dollar is 1,886, and it is what matches an average of monthly price levels.
 *
 * 1923 (an average of 534,914 million) is left for monthly data: README §6.4, M6.
 */
export const BERLIN_DOLLAR: Record<number, number> = {
	// August to December, the Papiermark's months: the mean of 4.19, 4.17, 4.38, 4.61 and 4.50.
	1914: 4.37,
	1915: 4.86,
	1916: 5.52,
	1917: 6.58,
	1918: 6.01,
	1919: 19.76,
	1920: 63.06,
	1921: 104.57,
	1922: 1885.78
};

/** The gold mark's last months, January to July 1914: the mean of 4.21, 4.20 (five times) and 4.19. */
export const BERLIN_DOLLAR_GOLD_1914 = 4.2;
