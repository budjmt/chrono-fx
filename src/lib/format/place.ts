/** Places by their CLDR names that take "the" in a sentence: "in the United States". */
const WITH_ARTICLE =
	/^(United |Netherlands|Philippines|Bahamas|Gambia|Maldives|Seychelles|Comoros|Central African|Dominican Republic|U\.S\. Virgin|.* Islands$)/;

/** A place's name as it reads in a sentence. */
export const inSentence = (name: string): string =>
	WITH_ARTICLE.test(name) ? `the ${name}` : name;

/**
 * A region's name for a small label, its compass point as a letter: "W Asia", "SE Asia". Southern
 * Africa stays in full: "S Africa" would read as the country.
 */
export const shortRegion = (name: string): string =>
	name === 'Southern Africa'
		? name
		: name
				.replace(
					/^(North|South)(east|west)(ern)? /,
					(_, a: string, b: string) => `${a[0]}${b[0]!.toUpperCase()} `
				)
				.replace(/^(North|South|East|West)(ern)? /, (_, a: string) => `${a[0]} `);
