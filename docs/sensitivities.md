# Sensitive and contested subjects

What in the app could be controversial, offensive or legally restricted, where in the world that matters, and what
was decided. Started on 2026-12-24 at the user's request. The [cultural-sensitivity-reviewer](../.claude/agents/cultural-sensitivity-reviewer.md)
checks the app against it; the user decides.

**Rules so far**

- Listing a currency says that it was used as money. It says nothing about whether its issuer was lawful or recognised.
- Name the issuer and the conditions plainly: "issued by the Japanese army", not "wartime money".
- Treat like cases alike. If one occupation is labelled, label the others.
- Don't drop a currency because its history is painful.

**Adding a row:** when a currency, name, picture or note touches a dispute, occupation or atrocity, add it here in the same
commit. _State_ is one of `to review` (nobody has checked the wording), `needs a decision` (the user's) or `settled` (with the date).
The regions in rows marked `to review` are a starting list, not findings: no sources have been gathered for them yet.

| Subject                         | Where in the app                                             | What the app shows now                                             | Regions where it may matter                              | Kind           | State                              |
| ------------------------------- | ------------------------------------------------------------ | ------------------------------------------------------------------ | -------------------------------------------------------- | -------------- | ---------------------------------- |
| Transnistria                    | not in the app yet ([R-162](research/BACKLOG.md#r-162))      | nothing                                                            | Moldova, Ukraine, Russia, Romania                        | dispute        | settled 2026-12-24: add, neutrally |
| Taiwan                          | `TWD`, `X-TWY` and others                                    | filed under Taiwan (`TW`)                                          | China, Taiwan                                            | dispute        | to review                          |
| Israel and Palestine            | `ILS`, `JOD`, `X-PAP`                                        | `IL` and `PS`; `JO` and `PS`; `PS`, `IL` and `JO`                  | Israel, Palestine, Arab states                           | dispute        | to review                          |
| Western Sahara                  | `MAD`                                                        | users are Morocco (`MA`) and Western Sahara (`EH`)                 | Morocco, Western Sahara, Algeria                         | dispute        | to review                          |
| Crimea and occupied Ukraine     | `RUB`                                                        | user is Russia (`RU`) only                                         | Ukraine, Russia                                          | dispute        | to review                          |
| Falkland Islands / Malvinas     | `FKP`                                                        | "Falkland Islands Pound"                                           | Argentina, United Kingdom                                | dispute, name  | to review                          |
| Tibet                           | `X-XTB`                                                      | an issuer of its own (`X-TIB`)                                     | China, Tibetan communities                               | dispute        | to review                          |
| Kashmir                         | `X-INJ`                                                      | filed under India (`IN`)                                           | India, Pakistan                                          | dispute        | to review                          |
| Danzig / Gdańsk                 | `X-PLD`, `X-PLF`                                             | "Danzig", filed under Poland                                       | Poland, Germany                                          | name           | to review                          |
| Myanmar / Burma                 | `MMK` and earlier                                            | "Myanmar Kyat"                                                     | Myanmar                                                  | name           | to review                          |
| North Macedonia                 | `MKD`, `MKN`                                                 | "Macedonian Denar"                                                 | Greece, North Macedonia, Bulgaria                        | name           | to review                          |
| Manchukuo                       | `X-CNM`                                                      | "Manchukuo yuan", filed under China                                | China, Japan                                             | occupation     | to review                          |
| Japanese occupation money       | `X-HKJ`, `X-IDJ`, `X-MMJ`, `X-PHJ`                           | two are "Japanese military", two "Japanese occupation"             | China, Hong Kong, Indonesia, Myanmar, Philippines, Japan | occupation     | to review                          |
| Wartime Croatia and Slovakia    | `X-HRN`, `X-SKS`                                             | the plain name with its years                                      | Croatia, Serbia, Slovakia, Jewish and Roma communities   | occupation     | to review                          |
| German occupiers' forced rates  | Belgium 1915–18, Romania 1917–18, Luxembourg 1941 and others | the notes call them forced or nominal                              | the countries occupied                                   | occupation     | to review                          |
| Nazi emblems on notes and coins | pictures of the Reichsmark and occupation money              | not checked                                                        | Germany, Austria and others with such laws               | law            | to review                          |
| Confederate dollar              | `X-XCD`                                                      | "Confederate States dollar"; its notes may picture enslaved people | United States                                            | offence        | to review                          |
| Rhodesia                        | `X-RHP`, `RHD`                                               | "Rhodesian", filed under Zimbabwe                                  | Zimbabwe, southern Africa                                | name, colonial | to review                          |
| CFA franc and colonial money    | `XOF`, `XAF` and earlier colonial currencies                 | not checked                                                        | West and Central Africa, France                          | colonial       | to review                          |
| Cowries and the slave trade     | `X-NGC`, `X-INW`, `X-MLC`, `X-CNB`                           | not checked                                                        | West Africa, the Americas, Europe                        | slavery        | to review                          |
