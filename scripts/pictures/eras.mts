import { FLAG_ERAS } from '../data/overrides.js';
import { writeFileSync } from 'node:fs';
writeFileSync(process.argv[2], JSON.stringify(FLAG_ERAS, null, 1));
console.log(Object.keys(FLAG_ERAS).length, 'currencies');
