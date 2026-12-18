# Data files for R-022

| File                     | What it is                                                                                                             |
| ------------------------ | ---------------------------------------------------------------------------------------------------------------------- |
| `weo-cpi-joins.csv`      | Each economy and year near the join: app, World Bank, WEO, IMF months, the independent figure, and the verdict         |
| `compare.py`             | Makes that file from `history.json`, the cached datasets and the figures transcribed in it                             |
| `proposed.patch`         | The proposed entries as a patch against `1aac62f5` (`git apply --check` passes)                                        |
| `conversion-effects.csv` | Sample conversions before and after the patch                                                                          |
| `conversion-effects.ts`  | Prints one side of that file: `npx tsx conversion-effects.ts <repository root>`, run on an unpatched and a patched copy |
