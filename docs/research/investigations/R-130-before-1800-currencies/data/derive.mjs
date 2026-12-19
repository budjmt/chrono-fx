// R-130: derives the proposed metal values from the figures transcribed from the sources.
// Run: node derive.mjs > values.csv. Sources and pages are in ../REPORT.md.
const COLOGNE = 233.856; // g, the Cologne mark (Vereinsmark), as the app uses for German standards
const GRAIN = 0.06479891; // g
const AZEN = 246.0839 / 5120; // g, the Dutch troy mark's 5,120 azen
const LIANG = 37.3; // g, Peng 1994, p. 517 n. 54
const loth = (l, gr) => (l + gr / 18) / 16; // fineness: 16 loth of 18 grän
const marks = (m, s, d) => m + s / 16 + d / 192; // marks, schillings, pfennigs
const rows = [];
const add = (code, from, to, grams, unit, tier, source, how) =>
	rows.push([code, from, to, grams.toFixed(3), unit, tier, source, how]);
const guan = (from, to, per, tier, source) =>
	add('X-CNZ', from, to, LIANG / per, 'g silver per guan of Zhongtong notes', tier, source, `${per} guan to the liang; 37.3 / ${per}`);
guan(1260, 1278, 2, 'C', 'von Glahn 1996 p. 61; Peng 1994 p. 523');
guan(1279, 1286, 5, 'D', 'Peng 1994 p. 523');
guan(1287, 1302, 10, 'C', 'von Glahn 1996 p. 63; Peng 1994 p. 480');
guan(1309, 1311, 25, 'D', 'von Glahn 1996 p. 66; Peng 1994 p. 523');
guan(1312, 1312, 20, 'D', 'Peng 1994 p. 523');
guan(1330, 1330, 30, 'D', 'Peng 1994 p. 523');
guan(1346, 1346, 30, 'D', 'Peng 1994 p. 523');

add('X-DEI', 1566, 1621, (COLOGNE / 8) * loth(14, 4), 'g silver', 'B', 'Shaw 1895 p. 367', '8 to the mark, 14 loth 4 grän fine');
add('X-DEI', 1622, 1750, COLOGNE / (9 + 2 / 24), 'g silver', 'C', 'Shaw 1895 p. 386', '9 thalers 2 groschen to the fine mark, 24 groschen a thaler');

const shaw = { 1226: [2, 2, 0], 1255: [2, 9, 5], 1293: [2, 9, 8], 1305: [2, 15, 5], 1325: [3, 0, 9] };
for (const y in shaw) add('X-DEL', +y, +y, COLOGNE / marks(...shaw[y]), 'g silver', 'D', 'Shaw 1895 p. 384', `${shaw[y].join('-')} (m-s-d) to the mark of fine silver`);
const LSE_L = { 1350: 64.563, 1379: 53.821, 1384: 53.216, 1392: 49.239, 1398: 47.262, 1403: 45.681, 1406: 42.959, 1410: 42.1, 1411: 40.481, 1423: 33.413, 1424: 31.324, 1432: 25.423, 1433: 24.62, 1439: 23.866, 1441: 24.112, 1461: 20.048, 1467: 22.523, 1469: 20.338, 1496: 21.246, 1501: 19.067, 1506: 18.272, 1512: 16.305, 1515: 17.663 };
for (const y in LSE_L) add('X-DEL', +y, +y, LSE_L[y], 'g silver', 'C', 'LSE, The Mark of Luebeck', 'quoted');
add('X-DEL', 1539, 1562, ((COLOGNE / 8) * loth(14, 4) * 16) / 31, 'g silver', 'D', 'LSE (0.5161 taler a mark, 1539-1562); Shaw 1895 p. 367', '31 schillings to the thaler of 25.984 g');
add('X-DEL', 1725, 1875, COLOGNE / 34, 'g silver', 'C', 'Shaw 1895 pp. 385, 387', '34 marks to the mark of fine silver');

add('X-NLL', 1575, 1605, 27.68 * 0.75, 'g silver', 'C', 'JMP 49 (1962) p. 42; JMP 89 (2002) p. 55', '27.68 g at 0.750');
add('X-NLL', 1606, 1713, 428 * AZEN, 'g silver', 'B', 'Shaw 1895 pp. 356-357', '428.0 azen fine');

// Read off a chart after Żabiński 1981, p. 43 (Commons), to about 0.03 g.
for (const [a, b, g] of [[1300, 1305, 3.66], [1311, 1327, 3.39], [1328, 1340, 3.23], [1341, 1345, 3.08], [1346, 1360, 2.95], [1361, 1377, 3.29], [1380, 1383, 2.13], [1384, 1407, 1.76], [1408, 1419, 1.6], [1471, 1484, 1.68], [1485, 1526, 1.26]])
	add('X-CZG', a, b, g, 'g silver', 'D', 'Commons chart after Żabiński 1981 p. 43', 'read off the chart');

const LSE_P = { 1374: 86.074, 1380: 74.232, 1382: 78.191, 1398: 69.541, 1404: 76.353, 1408: 69.986, 1409: 66.387, 1411: 38.941, 1414: 18.146, 1416: 55.144, 1442: 48.931, 1450: 30.971, 1454: 21.295, 1467: 19.866, 1477: 16.171, 1489: 19.795, 1502: 19.003, 1513: 14.506, 1515: 14.053, 1519: 13.882, 1520: 9.066, 1528: 15.444 };
for (const y in LSE_P) add('X-PLT', +y, +y, LSE_P[y], 'g silver', 'C', 'LSE, The Mark of Prussia', 'quoted');

add('X-XAM', 1058, 1147, 4.078 * 0.904, 'g gold', 'C', 'Sci Rep 2024, doi 10.1038/s41598-024-53981-6', '4.078 g at 90.4%');
add('X-INY', 1510, 1565, 52.8 * 0.84375 * GRAIN, 'g gold', 'C', 'Codrington 1924 pp. 92-93', '52.8 grains at 84.375 touch');

const q = (v) => (/[",]/.test(String(v)) ? `"${String(v).replaceAll('"', '""')}"` : v);
console.log('code,from,to,value,unit,tier,source,how');
for (const r of rows) console.log(r.map(q).join(','));

// Cross-checks, printed to stderr. Each is derived.
const pc = (a, b) => `${((a / b - 1) * 100).toFixed(1)}%`;
const check = (what, a, b) => console.error(`${what}: ${a.toFixed(3)} against ${b.toFixed(3)}, ${pc(a, b)}`);
check('Lübeck 1353, Shaw 3-10-11 against LSE 1350', COLOGNE / marks(3, 10, 11), LSE_L[1350]);
check('Lübeck 1403, Shaw 5-1-11 against LSE', COLOGNE / marks(5, 1, 11), LSE_L[1403]);
check('Lübeck 1411, Shaw 5-12-5 against LSE', COLOGNE / marks(5, 12, 5), LSE_L[1411]);
check('Lübeck 1461, Shaw 11-8-10 against LSE', COLOGNE / marks(11, 8, 10), LSE_L[1461]);
check('Lübeck 1506, Shaw 12-8-0 against LSE', COLOGNE / 12.5, LSE_L[1506]);
check('Lübeck 1543-62, 31 schillings to the thaler against the LSE coin of 1543', ((COLOGNE / 8) * loth(14, 4) * 16) / 31, 18.272);
check('Reichsthaler, p. 367 "10 florins 12 kreutzers" at 68 kreuzer against 8 to the mark', COLOGNE / (612 / 68), (COLOGNE / 8) * loth(14, 4));
check('Reichsthaler against the rijksdaalder of 528.5 azen', (COLOGNE / 8) * loth(14, 4), 528.5 * AZEN);
check('Lion dollar, 27.68 g at 0.750 against 428 azen', 27.68 * 0.75, 428 * AZEN);
check('Lion dollar, Istanbul 1731: 144/181 of a real of 25.6 g against 428 azen', (144 / 181) * 25.6, 428 * AZEN);
check('Lion dollar, Istanbul 1600: 68/78 of a real of 25.6 g against 428 azen', (68 / 78) * 25.6, 428 * AZEN);
check('Groschen 1300, Shaw (63.5 to the mark, 15 loth) against the chart', (COLOGNE / 63.5) * (15 / 16), 3.66);
check('Groschen 1300, museum coin of 3.6 g at 0.933 against the chart', 3.6 * 0.933, 3.66);
check('Groschen 1400, museum coin of 2.8 g at 0.62 against the chart', 2.8 * 0.62, 1.76);
check('Groschen 1500, 2.9 g at 0.437 against the chart', 2.9 * 0.437, 1.26);
check('Pagoda against the Madras pagoda of 1692', 52.8 * 0.84375, 45.6);
const ratio = (what, m, g) => console.error(`${what}: gold to silver 1:${(m / g).toFixed(1)}`);
ratio('Prussia 1409, 0.538 mark to the Hungarian ducat (3.5 g gold)', 0.538 * LSE_P[1409], 3.5);
ratio('Prussia 1454, 1.607', 1.607 * LSE_P[1454], 3.5);
ratio('Prussia 1528, 3.0', 3 * LSE_P[1528], 3.5);
ratio('Lübeck 1562, 2.2396 marks to the Rhenish gulden (2.5 g gold), at the coin of 1551', 2.2396 * 17.596, 2.5);
ratio('Lübeck 1562, the same at 31 schillings to the thaler', (2.2396 * 25.984 * 16) / 31, 2.5);
