/**
 * Italy's consumer prices for 1895–1902, where Clio Infra is blank: Istat's index for the households
 * of workers and employees (FOI), 1913 = 1 (Il valore della moneta in Italia dal 1861 al 2025,
 * Prospetto 1, p. 2; the 1861–2020 edition gives the same figures; R-020). CC BY 4.0.
 */
export const ISTAT_FOI: Record<number, number> = {
	1895: 0.892,
	1896: 0.888,
	1897: 0.886,
	1898: 0.892,
	1899: 0.878,
	1900: 0.882,
	1901: 0.883,
	1902: 0.877
};

/** The years Istat fills; 1902 is Clio Infra's and only sets the scale. */
export const ISTAT_FILL: [number, number] = [1895, 1901];

export const ISTAT_NOTE =
	'Istat’s consumer price index for the households of workers and employees (FOI), which fills a gap in Clio Infra; scaled to Clio Infra’s level in 1902. Clio Infra’s annual rates carry it back from 1895.';
