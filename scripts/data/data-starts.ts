/**
 * Currencies whose `validFrom` is only the first year of a source's table, not the year they came
 * into use, which isn't sourced yet. Each was in use before, as its own entry's comment or its
 * source says. The lineage timeline draws a dotted lead-in into that year instead of a start.
 *
 * Once a sourced year of introduction is found, give it in VALIDITY_FIXES (lineage.ts) or the
 * entry itself, with its quotation, and take the currency off this list (R-091).
 */
export const DATA_STARTS: ReadonlySet<string> = new Set([
	// Homer is only the first to count in oxen, and a charter of 1186 the first cow-value found (R-089, R-181).
	'X-XOX', // the ox of early Greece
	'X-ISG', // Iceland's cow-value
	'X-INX', // ancient India's cow: the Rigveda is only the first text
	'X-IRO', // the Vendidad is older than the Sasanians
	// The first rating known; the pound of account is probably older (R-129).
	'X-CWP', // Curaçao peso: the first rating of the dollar (R-136)
	'X-AUC', // New South Wales currency: the first table of coins; its notes were older
	'X-PEC', // Prince Edward Island pound
	// The first sums found in them; Britain had both islands from 1763 (R-207).
	'X-DMC', // Dominica pound: a contribution of 1778
	'X-VCC', // St Vincent pound: a land commissioner's paper of 1767
	// Malanima's Italian series begin in 1252; the lira of 240 pence was reckoned long before.
	'X-ITM', // Milanese lira
	'X-XFL', // Florentine lira
	// From the first year of McCusker's table (Pennsylvania's was founded in 1681–82).
	'X-PAC',
	'X-SCC',
	// Liganda's silver standards begin in 1753 and about 1755; both scudi are centuries older (R-120).
	'X-ITR', // Roman scudo
	'X-MTS', // Maltese scudo
	// The pragmatic of 1531, the first silver standard found; onze were counted in Sicily long before (R-122, R-139).
	'X-ITO', // Sicilian onza
	// Bengal's own sultans from 1338; its governors struck Delhi's tanka before (R-139).
	'X-BDT', // Bengal Sultanate tanka
	// Afonso III's accession; Portugal's dinheiros are older, the reckoning's first year unsourced (R-139).
	'X-PTL', // Portuguese libra
	// The first year of Edvinsson's table of the silver mark in marks penningar; the mark is older (R-139).
	'X-SEM', // Swedish mark
	// Alfonso I's carlino of 1442, the first standard Galiani gives; carlini were struck from Charles I of Anjou (R-139).
	'X-ITN', // Neapolitan ducat
	// The Konbaung dynasty's first year; the kyat of silver was reckoned long before (R-139).
	'X-MMS', // Burmese kyat (silver)
	// The 18th-century standard, from a handbook of 1821; Geneva counted in florins long before (R-139).
	'X-CHG', // Genevan florin
	// King Valdemar's survey, the first count of its pennies to a mark of silver; marks are older (R-140).
	'X-DKM', // Danish mark
	// The coinage treaty of 1425, the first figure found (R-140).
	'X-CHZ', // Zurich gulden
	// About 1540, the first value in Dartevelle's table; the shells were the Kongo's money before (R-140).
	'X-AOZ', // Nzimbu
	// The first rates found; Travancore struck its own silver before (R-024).
	'X-INL', // Travancore rupee
	'X-INJ', // Kashmir chilki rupee
	'X-XRP', // Ragusan perpera
	// Toqta's reformed dangs of AH 710; the Horde struck silver from the 1260s (R-140).
	'X-XGH', // Golden Horde dang
	// The first year of LSE's table and of Shaw's; both marks were reckoned before (R-130).
	'X-PLT', // Prussian mark
	'X-DEL', // Lübeck mark
	// The first year of Pelc's table; the coin is of 1367. The edict of 1755, where Liganda begins (R-138).
	'X-PLK', // Kraków grosz
	'X-ITD', // Piedmontese lira
	// The first years its gold is sourced for; better ones were struck before (R-137).
	'X-XCB', // Crusader bezant
	// The first year with a value, and the oldest coin seen: both khanates struck silver before (R-124).
	'X-UZV', // Khivan tenga
	'X-UZQ', // Kokandi tenga
	// Series that begin in a year of the source's choosing.
	'X-ESB', // Catalan lliura: Feliu's series, 1491–1808
	'X-BEB', // Brabant groot: Van der Wee's series
	'X-ROW' // Wallachian leu: Popa's series from 1774
]);

// R-091 found the years of the others (VALIDITY_FIXES, lineage.ts). The Flemish pound's 1300 is its own
// start: “This occurred in Flanders early in the fourteenth century when the new groot penning supplanted
// both the Flemish version of the French denier parisis and the Flemish version of the English sterling”
// (Spufford, Handbook of Medieval Exchange, 1986, introduction, “Money of account”; quoted by the user's
// leave of 2026-12-15). The Frankfurt unit is now the pfennig, from about 1160 (sources/ancient.ts).
