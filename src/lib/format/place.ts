/** Places by their CLDR names that take "the" in a sentence: "in the United States". */
const WITH_ARTICLE =
	/^(United |Netherlands|Philippines|Bahamas|Gambia|Maldives|Seychelles|Comoros|Central African|Dominican Republic|U\.S\. Virgin|.* Islands$)/;

/** A place's name as it reads in a sentence. */
export const inSentence = (name: string): string =>
	WITH_ARTICLE.test(name) ? `the ${name}` : name;
