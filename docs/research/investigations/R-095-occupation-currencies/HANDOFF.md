# R-095: handoff

## Proposed

Two currencies built like the occupation złoty (`X-PLG`): an entry in `older-currencies.ts`, a peg in
`FX_PEGS` (`curation.ts`), and two links in `lineage.ts`.

1. **The koruna of Bohemia and Moravia**: 1939–1945, issuer CZ. Peg to `X-DER`, 10, 1939–1944, C. Cite the League
   (1945) for October 1940 on and Wikipedia for March 1939 – September 1940. Links `X-CSO` → it (1939-03-15, 1)
   and it → `X-CSR` (1945, 1).
2. **The Slovak koruna**: 1939–1945, issuer SK. Peg to `X-DER`, 10 for 1939, and for 1940 the year's mean of 10
   (January to September) and 11.62 (October to December), which is 10.407 (derived, by days). Then 11.62 for 1941–1944. Tier C,
   from Wikipedia alone. Links as above.

## For the user to decide

- Codes: `X-CZB` (Bohemia and Moravia) and `X-SKS` (Slovakia), following the convention of a living country's
  code plus a letter.
- Whether official pegs are worth showing at all for 1939–44. The occupation złoty set the precedent: yes, at C.
- Whether `X-MMR`'s rate of 3.32 for 1942–44 should be removed, as `X-MYD`'s and `PHP`'s were: in occupied
  Burma the Japanese rupee circulated.

## Checks for integration

- Golden test: 100 korun of 1942 (both) to Reichsmarks and to dollars, with tier C.
- `pnpm data:citations` for the League quote (register `dli.ernet.29662` in `cite.ts`).
