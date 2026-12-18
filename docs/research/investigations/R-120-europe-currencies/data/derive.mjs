// R-120: derives the proposed yearly values from the figures transcribed here. Run: node derive.mjs
// Writes nothing; prints CSV. Sources and pages are in ../REPORT.md.
const mean = (a) => a.reduce((x, y) => x + y, 0) / a.length;
// League of Nations, Memorandum on Currency 1913–1925, p. 116: gulden per dollar, monthly means.
const DEC_1923 = 5.73;
const M1924 = [5.87, 5.8, 5.81, 5.74, 5.73, 5.78, 5.73, 5.57, 5.59, 5.57, 5.46, 5.35];
// League of Nations, Statistical Year-Book 1942/44, p. 210: % of the gold parity of 1929 (19.47 cents).
const PCT = { 1929: 99.5, 1930: 99.7, 1931: 99.9, 1932: 100.3, 1933: 100.0, 1934: 99.7, 1935: 71.5, 1936: 57.3, 1937: 57.4, 1938: 57.2, 1939: 57.0 };
// The dollar's own percentage (scripts/data/sources/lon-fx.ts, DOLLAR).
const DOLLAR = { 1929: 100, 1930: 100, 1931: 100, 1932: 100, 1933: 80.7, 1934: 59.6, 1935: 59.4, 1936: 59.2, 1937: 59.1, 1938: 59.1, 1939: 59.1 };
console.log('currency,year,value,unit,tier');
console.log(`X-PLD,1923,${DEC_1923},gulden per USD (December only),C`);
console.log(`X-PLD,1924,${mean(M1924).toFixed(4)},gulden per USD,B`);
for (const y of [1925, 1926, 1927, 1928]) console.log(`X-PLD,${y},25,gulden per GBP (fixed rate),C`);
for (const y in PCT) console.log(`X-PLD,${y},${(DOLLAR[y] / (0.1947 * PCT[y])).toFixed(4)},gulden per USD,B`);
// Danzig cost of living, 1913–14 = 100 (Year-Book 1934/35, p. 231), joined at 1934 to 1929 = 100 (1938/39, p. 235).
const COL = { 1925: 141, 1926: 134, 1927: 140, 1928: 141, 1929: 142, 1930: 135, 1931: 124, 1932: 113, 1933: 110, 1934: 108 };
const COL29 = { 1934: 76.2, 1935: 84.6, 1936: 93.0, 1937: 97.3, 1938: 97.2 };
for (const y in COL) console.log(`DZ-prices,${y},${COL[y]},1913-14 = 100,B`);
for (const y in COL29) if (y > 1934) console.log(`DZ-prices,${y},${((COL29[y] * COL[1934]) / COL29[1934]).toFixed(1)},1913-14 = 100 (derived),B`);
