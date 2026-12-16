/**
 * Currencies whose `validFrom` is only the first year of a source's table, not the year they came
 * into use, which isn't sourced yet. Each was in use before, as its own entry's comment or its
 * source says. The lineage timeline draws a dotted lead-in into that year instead of a start.
 *
 * Once a sourced year of introduction is found, give it in VALIDITY_FIXES (lineage.ts) or the
 * entry itself, with its quotation, and take the currency off this list (R-091).
 */
export const DATA_STARTS: ReadonlySet<string> = new Set([
	// Malanima's Italian series begin in 1252; the lira of 240 pence was reckoned long before.
	'X-ITG', // Genoese lira
	'X-ITM', // Milanese lira
	'X-ITP', // Pisan lira
	'X-XFL', // Florentine lira
	'X-XVL', // Venetian lira: "its first figure here (1200)"
	'X-XLT', // livre tournois: Wailly's tables from Saint Louis's coinage
	// The colonial pounds from the first year of McCusker's table.
	'X-NYC',
	'X-PAC',
	'X-VAC',
	'X-NJC',
	'X-MDC',
	'X-NCC',
	'X-SCC',
	// Series that begin in a year of the source's choosing.
	'X-ESB', // Catalan lliura: Feliu's series, 1491–1808
	'X-ESV', // Valencian lliura: Hamilton, then Feliu
	'X-ESY', // Majorcan lliura: Feliu's series, 1500–1800
	'X-BEB', // Brabant groot: Van der Wee's series
	'X-BEG', // Flemish pound: Munro's ordinances from 1300
	'X-ROW', // Wallachian leu: Popa's series from 1774
	'X-ATP', // Viennese pfund: Pribram's series from 1354
	'X-ESN', // Navarrese penny: Hamilton's series
	'X-DEF', // Frankfurt gulden of account: Metz's series from 1349
	'X-DEA', // Cologne albus: Ebeling and Irsigler from 1386
	'X-ESM' // Castilian maravedí: Shaw's table starts in 1312
]);
